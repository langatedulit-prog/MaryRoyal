'use strict';
/**
 * Shared Playwright login helper for the rebuild scripts.
 * Walks the real login flow: /login → privacy consent (first login) →
 * 2FA setup or verify → lands on the role dashboard. Read-only apart from
 * accepting the privacy notice and completing the account's own 2FA.
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const OTPAuth = require('otpauth');
const { Pool } = require('pg');

// Cache authenticated browser cookies per username to avoid hitting the login
// rate limiter when many screenshots/tests run back-to-back.
const cacheDir = process.env.V2_SESSION_CACHE || path.join(os.tmpdir(), 'mrs-v2-sessions');

const { decryptTotpSecret } = require(path.resolve(__dirname, '..', '..', 'src', 'lib', 'totp-secrets'));

let pool = null;
function getPool() {
  if (!pool) pool = new Pool({ connectionString: process.env.DATABASE_URL, allowExitOnIdle: true });
  return pool;
}

async function login(page, username, options = {}) {
  const base = options.base || process.env.CAPTURE_BASE || 'http://localhost:3200';
  const password = options.password || 'password';
  const cacheFile = path.join(cacheDir, username + '.json');
  if (!options.fresh && fs.existsSync(cacheFile)) {
    try {
      const cached = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
      if (cached.base === base && Array.isArray(cached.cookies) && cached.cookies.length) {
        await page.context().addCookies(cached.cookies);
        await page.goto(base + '/dashboard', { waitUntil: 'domcontentloaded' });
        const landed = new URL(page.url()).pathname;
        if (!landed.startsWith('/login') && !landed.startsWith('/privacy') && !landed.includes('2fa') && !landed.includes('change-password')) {
          return page.url();
        }
        await page.context().clearCookies();
      }
    } catch (e) { /* fall through to a fresh login */ }
  }
  await page.goto(base + '/login', { waitUntil: 'domcontentloaded' });
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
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
    const result = await getPool().query('SELECT totp_secret FROM profiles WHERE username=$1', [username]);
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
  try {
    const cookies = await page.context().cookies();
    fs.mkdirSync(cacheDir, { recursive: true });
    fs.writeFileSync(cacheFile, JSON.stringify({ base, cookies }));
  } catch (e) { /* caching is best-effort */ }
  return page.url();
}

module.exports = { login, getPool };
