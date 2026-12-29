'use strict';
/**
 * Quick screenshot helper for smoke-testing v2 pages.
 * Usage: node scripts/rebuild/shot.js <path-or-url> <outfile> [--base=http://localhost:3200]
 *          [--viewport=375x667|1280x800|WxH] [--theme=dark|light] [--full] [--login=teacher]
 *          [--frontend=v2] [--wait=300]
 */
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { login } = require('./login-helper');

const arg = (name, fallback) => {
  const hit = process.argv.find(a => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};
const target = process.argv[2];
const out = process.argv[3];
if (!target || !out) { console.error('Usage: node scripts/rebuild/shot.js <path> <outfile> [options]'); process.exit(1); }

(async () => {
  const base = arg('base', 'http://localhost:3200');
  const [w, h] = arg('viewport', '375x667').split('x').map(Number);
  const theme = arg('theme', '');
  const username = arg('login', '');
  const wait = Number(arg('wait', '350'));
  const url = /^https?:/.test(target) ? target : base + target;
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: w, height: h },
    isMobile: w < 768,
    hasTouch: w < 768,
    deviceScaleFactor: 1,
    locale: 'en-KE',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text().slice(0, 200)); });
  page.on('pageerror', err => errors.push('pageerror: ' + String(err.message).slice(0, 200)));
  if (theme) await context.addCookies([{ name: 'mrs-theme', value: theme, url: base }]);
  if (username) await login(page, username, { base });
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
  await page.waitForTimeout(wait);
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  await page.screenshot({ path: path.resolve(out), type: 'jpeg', quality: 78, fullPage: process.argv.includes('--full') });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth).catch(() => 0);
  console.log(`SHOT ${url} => ${response ? response.status() : 0} final=${page.url().replace(base, '')} overflow=${overflow} errors=${errors.length}${errors.length ? ' :: ' + errors.join(' | ') : ''}`);
  await browser.close();
})().catch(err => { console.error(err); process.exit(1); });
