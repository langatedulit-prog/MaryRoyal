'use strict';
/**
 * Read-only UI screenshot crawler for the frontend rebuild.
 * Logs in as every seeded role and captures each reachable page at 375x667 and 1280x800.
 * Nothing is submitted: only GET navigation. Screenshots are written to
 * docs/rebuild/SCREENSHOTS/<before|after>/ and a manifest is written alongside.
 *
 * Usage: node scripts/rebuild/capture-ui.js <before|after> [--roles=teacher,parent] [--viewport=mobile|desktop] [--max=40]
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { chromium } = require('playwright');
const OTPAuth = require('otpauth');
const { Pool } = require('pg');

require('dotenv').config({ path: '.env.local' });

const phase = process.argv[2] === 'after' ? 'after' : 'before';
const arg = (name, fallback) => {
  const hit = process.argv.find(a => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};
const base = arg('base', process.env.CAPTURE_BASE || 'http://localhost:3100');
const maxPages = Number(arg('max', '40'));
const rolesFilter = arg('roles', '');
const viewportFilter = arg('viewport', '');
const outRoot = path.resolve(__dirname, '..', '..', 'docs', 'rebuild', 'SCREENSHOTS', phase);
fs.mkdirSync(outRoot, { recursive: true });

const { decryptTotpSecret } = require(path.resolve(__dirname, '..', '..', 'src', 'lib', 'totp-secrets'));
const pool = new Pool({ connectionString: process.env.DATABASE_URL, allowExitOnIdle: true });

const ROLES = [
  ['teacher', 'teacher'],
  ['senior_teacher', 'seniorteacher'],
  ['head_teacher', 'headteacher'],
  ['deputy', 'deputy'],
  ['director', 'director'],
  ['secretary', 'secretary'],
  ['accountant', 'accountant'],
  ['non_teaching_staff', 'staff'],
  ['developer', 'dev'],
  ['learner', 'learner'],
  ['parent', 'parent'],
];
const VIEWPORTS = [
  { name: 'mobile', width: 375, height: 667, isMobile: true, hasTouch: true, deviceScaleFactor: 1 },
  { name: 'desktop', width: 1280, height: 800, isMobile: false, hasTouch: false, deviceScaleFactor: 1 },
];

function slugFor(urlPath) {
  const [p, q] = urlPath.split('?');
  const slug = p.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9]+/g, '-') || 'root';
  if (!q) return slug;
  return slug + '--' + crypto.createHash('sha1').update(q).digest('hex').slice(0, 6);
}

function normalizeUrl(raw, current) {
  let u;
  try { u = new URL(raw, base); } catch { return null; }
  if (u.origin !== new URL(base).origin) return null;
  const p = u.pathname;
  if (p.startsWith('/static/') || p.startsWith('/uploads/') || p.startsWith('/api/')) return null;
  if (/\.(pdf|docx?|xlsx?|csv|png|jpe?g|webp|svg|zip|mp4)$/i.test(p)) return null;
  if (/(\/logout|\/login|\/verify-2fa|\/setup-2fa|\/privacy\/accept|\/reset-2fa)$/.test(p)) return null;
  if (/\/(download|pdf|template)(\/|$)/i.test(p) || /\.pdf$/i.test(p)) return null;
  // skip destructive GET actions that mutate state
  if (/\/(delete|remove|archive|reset|approve|reject|generate|confirm)(\/|$)/i.test(p)) return null;
  for (const k of ['success', 'error', 'notice', 'message']) u.searchParams.delete(k);
  return p + u.search;
}

async function login(page, username) {
  await page.goto(base + '/login', { waitUntil: 'domcontentloaded' });
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', 'password');
  await page.click('button[type="submit"]');
  await page.waitForURL(url => !url.pathname.startsWith('/login'), { timeout: 15000 }).catch(() => {});
  if (page.url().includes('/privacy/accept')) {
    const ack = page.locator('#privacy-acknowledged, input[type="checkbox"]').first();
    if (await ack.count()) {
      const label = page.locator('label[for="privacy-acknowledged"]').first();
      if (await label.count()) await label.click({ timeout: 5000 }).catch(() => {});
      if (!(await ack.isChecked().catch(() => false))) {
        await ack.evaluate(el => {
          el.checked = true;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }).catch(() => {});
      }
    }
    await page.locator('form[action="/privacy/accept"] button[type="submit"]').first().click().catch(async () => {
      await page.locator('button[type="submit"]').first().click();
    });
    await page.waitForURL(url => !url.pathname.includes('/privacy/accept'), { timeout: 15000 }).catch(() => {});
  }
  if (page.url().includes('/setup-2fa')) {
    const secret = (await page.locator('#totp-manual-key').textContent())?.trim();
    if (secret) {
      const totp = new OTPAuth.TOTP({ secret: OTPAuth.Secret.fromBase32(secret.replace(/\s+/g, '')) });
      await page.fill('input[name="token"]', totp.generate());
      await page.click('form[action="/setup-2fa"] button[type="submit"]');
      await page.waitForURL(url => !url.pathname.includes('/setup-2fa'), { timeout: 15000 }).catch(() => {});
    }
  }
  if (page.url().includes('/verify-2fa')) {
    const result = await pool.query('SELECT totp_secret FROM profiles WHERE username=$1', [username]);
    const encrypted = result.rows[0]?.totp_secret;
    if (encrypted) {
      const totp = new OTPAuth.TOTP({ secret: OTPAuth.Secret.fromBase32(decryptTotpSecret(encrypted)) });
      await page.fill('input[name="token"]', totp.generate());
      await page.click('form[action="/verify-2fa"] button[type="submit"]');
      await page.waitForURL(url => !url.pathname.includes('/verify-2fa'), { timeout: 15000 }).catch(() => {});
    }
  }
  if (page.url().includes('/accounts/change-password')) {
    throw new Error('Seeded account is forced to change password');
  }
}

async function collectLinks(page) {
  return page.evaluate((base) => {
    const out = [];
    for (const el of document.querySelectorAll('a[href]')) {
      const href = el.getAttribute('href');
      if (!href) continue;
      try {
        const u = new URL(href, location.href);
        if (u.origin !== new URL(base).origin) continue;
        out.push(u.pathname + u.search);
      } catch {}
    }
    return out;
  }, base);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const manifestPath = path.join(outRoot, '..', `${phase}-manifest.json`);
  const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : [];
  const seenKeys = new Set(manifest.map(m => `${m.role}|${m.viewport}|${m.url}`));
  const roles = ROLES.filter(([r]) => !rolesFilter || rolesFilter.split(',').includes(r));
  const viewports = VIEWPORTS.filter(v => !viewportFilter || viewportFilter === v.name);

  for (const viewport of viewports) {
    for (const [role, username] of roles) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        isMobile: viewport.isMobile,
        hasTouch: viewport.hasTouch,
        deviceScaleFactor: 1,
        locale: 'en-KE',
      });
      const page = await context.newPage();
      const consoleErrors = [];
      page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text().slice(0, 300)); });
      page.on('pageerror', err => consoleErrors.push('pageerror: ' + String(err.message).slice(0, 300)));
      let loggedIn = false;
      try {
        await login(page, username);
        loggedIn = true;
      } catch (error) {
        console.error(`LOGIN FAILED ${role}@${viewport.name}: ${error.message}`);
        manifest.push({ role, viewport: viewport.name, url: '/login', file: null, error: 'login: ' + error.message, phase });
      }
      if (loggedIn) {
        const landing = new URL(page.url());
        const startPath = normalizeUrl(landing.pathname + landing.search, '/') || '/dashboard';
        const queue = [{ url: startPath, depth: 0 }];
        const visited = new Set();
        let count = 0;
        while (queue.length && count < maxPages) {
          const item = queue.shift();
          const key = `${role}|${viewport.name}|${item.url}`;
          if (visited.has(item.url)) continue;
          visited.add(item.url);
          if (seenKeys.has(key)) { count++; continue; }
          let response;
          const errorsBefore = consoleErrors.length;
          try {
            response = await page.goto(base + item.url, { waitUntil: 'domcontentloaded', timeout: 20000 });
            await page.waitForTimeout(120);
          } catch (error) {
            manifest.push({ role, viewport: viewport.name, url: item.url, file: null, error: 'nav: ' + error.message, phase });
            continue;
          }
          const status = response ? response.status() : 0;
          const finalUrl = new URL(page.url());
          const finalPath = finalUrl.pathname + finalUrl.search;
          const title = await page.title().catch(() => '');
          const viewportMeta = await page.evaluate(() => ({
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            bodyText: (document.body.innerText || '').trim().slice(0, 80),
          })).catch(() => ({ overflow: 0, bodyText: '' }));
          const fileName = `${role}__${viewport.name}__${slugFor(item.url)}.jpg`;
          let saved = null;
          if (status > 0 && status < 500) {
            try {
              await page.screenshot({ path: path.join(outRoot, fileName), type: 'jpeg', quality: 72, fullPage: false, timeout: 15000 });
              saved = `${phase}/${fileName}`;
            } catch (error) { /* screenshot best effort */ }
          }
          manifest.push({
            role, username, viewport: viewport.name, width: viewport.width, height: viewport.height,
            url: item.url, finalPath, status, title, file: saved, phase,
            overflow: viewportMeta.overflow, consoleErrors: consoleErrors.slice(errorsBefore),
            timestamp: new Date().toISOString(),
          });
          seenKeys.add(key);
          count++;
          if (status >= 400 || /\/error/.test(finalPath)) continue;
          if (item.depth < 3) {
            const links = await collectLinks(page).catch(() => []);
            for (const raw of links) {
              const next = normalizeUrl(raw, base + item.url);
              if (!next || visited.has(next) || queue.some(q => q.url === next)) continue;
              queue.push({ url: next, depth: item.depth + 1 });
            }
          }
          // refresh manifest incrementally
          fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
        }
        console.log(`CAPTURED ${role}@${viewport.name}: ${count} pages (console errors: ${consoleErrors.length})`);
      }
      await context.close();
    }
  }
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`Manifest: ${manifestPath} entries=${manifest.length}`);
  await pool.end();
  await browser.close();
}

main().catch(error => { console.error(error); process.exit(1); });
