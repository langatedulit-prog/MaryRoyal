'use strict';
/**
 * Reusable page verifier for the v2 frontend rebuild.
 *
 * Usage:
 *   node scripts/rebuild/verify-pages.js --role teacher --urls /learning,/learning/assignments
 *   node scripts/rebuild/verify-pages.js --role learner --urls-file urls.txt --themes light,dark
 *
 * Checks every URL at mobile (375x667) and desktop (1280x800) in the requested
 * themes: HTTP status, horizontal overflow, console errors, page errors and
 * whether the v2 shell (templates + CSS) rendered the page.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { login } = require('./login-helper');

function parseArgs(argv) {
  const out = { role: process.env.VERIFY_ROLE || 'teacher', urls: [], themes: ['light'], viewports: ['mobile', 'desktop'], base: process.env.CAPTURE_BASE || 'http://localhost:3200' };
  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--role') out.role = argv[++i];
    else if (arg === '--urls') out.urls = argv[++i].split(',').map(s => s.trim()).filter(Boolean);
    else if (arg === '--urls-file') out.urls = fs.readFileSync(argv[++i], 'utf8').split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith('#'));
    else if (arg === '--themes') out.themes = argv[++i].split(',').map(s => s.trim()).filter(Boolean);
    else if (arg === '--viewports') out.viewports = argv[++i].split(',').map(s => s.trim()).filter(Boolean);
    else if (arg === '--base') out.base = argv[++i];
  }
  return out;
}

const VIEWPORTS = {
  mobile: { width: 375, height: 667 },
  desktop: { width: 1280, height: 800 }
};

(async () => {
  const args = parseArgs(process.argv);
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: VIEWPORTS.mobile });
  const page = await context.newPage();
  let failures = 0;

  try {
    await login(page, args.role, { base: args.base });
  } catch (error) {
    console.error('LOGIN FAILED for ' + args.role + ': ' + error.message);
    await browser.close();
    process.exit(2);
  }

  for (const theme of args.themes) {
    await context.addCookies([{ name: 'mrs-theme', value: theme, url: args.base }]);
    for (const vpName of args.viewports) {
      const vp = VIEWPORTS[vpName] || VIEWPORTS.mobile;
      await page.setViewportSize(vp);
      for (const url of args.urls) {
        const consoleErrors = [];
        const pageErrors = [];
        const onConsole = msg => { if (msg.type() === 'error') consoleErrors.push(msg.text().slice(0, 180)); };
        const onPageError = err => pageErrors.push(String(err.message || err).slice(0, 180));
        page.on('console', onConsole);
        page.on('pageerror', onPageError);
        let status = 0;
        let overflow = 0;
        let shell = 'unknown';
        let finalUrl = url;
        try {
          const response = await page.goto(args.base + url, { waitUntil: 'domcontentloaded', timeout: 20000 });
          await page.waitForTimeout(350);
          status = response ? response.status() : 0;
          finalUrl = new URL(page.url()).pathname + new URL(page.url()).search;
          const info = await page.evaluate(() => {
            const doc = document.documentElement;
            return {
              overflow: Math.max(0, doc.scrollWidth - doc.clientWidth),
              v2: Boolean(document.querySelector('link[href*="/static/v2/css/app.css"]')) && Boolean(document.querySelector('.v2-body')),
              bodyClass: document.body ? document.body.className.slice(0, 60) : ''
            };
          });
          overflow = info.overflow;
          shell = info.v2 ? 'v2' : 'legacy';
        } catch (error) {
          status = -1;
          pageErrors.push(String(error.message || error).slice(0, 180));
        }
        page.off('console', onConsole);
        page.off('pageerror', onPageError);
        const bad = status !== 200 || overflow > 0 || shell !== 'v2' || consoleErrors.length > 0 || pageErrors.length > 0;
        if (bad) failures += 1;
        const line = [
          bad ? 'FAIL' : 'ok  ',
          args.role.padEnd(13),
          theme.padEnd(5),
          vpName.padEnd(7),
          String(status).padEnd(4),
          shell.padEnd(6),
          ('ovf=' + overflow).padEnd(8),
          url,
          finalUrl !== url ? ('-> ' + finalUrl) : '',
          consoleErrors.length ? ('console=[' + consoleErrors.join(' | ') + ']') : '',
          pageErrors.length ? ('errors=[' + pageErrors.join(' | ') + ']') : ''
        ].filter(Boolean).join(' ');
        console.log(line);
      }
    }
  }

  await browser.close();
  console.log(failures ? ('FAILURES: ' + failures) : 'ALL OK');
  process.exit(failures ? 1 : 0);
})().catch(error => { console.error(error); process.exit(1); });
