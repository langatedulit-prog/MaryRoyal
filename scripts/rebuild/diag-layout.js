'use strict';
// Geometry diagnostics for the v2 shell at a given path/viewport/role.
const { chromium } = require('playwright');
const { login } = require('./login-helper');
const arg = (name, fallback) => {
  const hit = process.argv.find(a => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};
(async () => {
  const base = arg('base', 'http://localhost:3200');
  const target = process.argv[2] || '/dashboard';
  const [w, h] = arg('viewport', '1280x800').split('x').map(Number);
  const username = arg('login', '');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768 });
  const page = await context.newPage();
  if (username) await login(page, username, { base });
  await page.goto(base + target, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);
  const data = await page.evaluate(() => {
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
    };
    const cs = (sel, props) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const s = getComputedStyle(el);
      return Object.fromEntries(props.map(p => [p, s.getPropertyValue(p)]));
    };
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      sidebar: rect('.v2-sidebar'),
      main: rect('.v2-main'),
      container: rect('.v2-main .v2-container'),
      hero: rect('.v2-hero'),
      topbar: rect('.v2-topbar'),
      mainStyle: cs('.v2-main', ['margin-left', 'padding-left', 'padding-right']),
      sidebarStyle: cs('.v2-sidebar', ['width', 'position']),
      rootVars: {
        sidebarW: getComputedStyle(document.documentElement).getPropertyValue('--sidebar-w'),
      },
    };
  });
  console.log(JSON.stringify(data, null, 2));
  await browser.close();
})().catch(err => { console.error(err); process.exit(1); });
