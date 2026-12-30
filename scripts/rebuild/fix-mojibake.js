'use strict';
// One-off repair for mojibake introduced by earlier encoding mix-ups in v2 templates.
const fs = require('fs');
const path = require('path');
const fixes = [
  ['\u00C2\u00B7', '\u00B7'],            // A? -> middle dot
  ['\u00E2\u20AC\u201D', '\u2014'],      // a€" -> em dash
  ['\u00E2\u20AC\u201C', '\u2013'],      // a€" -> en dash
  ['\u00E2\u20AC\u2122', '\u2019'],
  ['\u00E2\u20AC\u02DC', '\u2018'],
  ['\u00E2\u20AC\u0153', '\u201C'],
  ['\u00E2\u20AC\u009D', '\u201D'],
  ['\u00E2\u20AC\u00A6', '\u2026']
];
function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (/\.(njk|js|css)$/.test(p)) out.push(p);
  }
  return out;
}
let changed = 0;
for (const f of walk('src/views-v2')) {
  let t = fs.readFileSync(f, 'utf8');
  const before = t;
  for (const [a, b] of fixes) t = t.split(a).join(b);
  if (t !== before) {
    fs.writeFileSync(f, t, 'utf8');
    console.log('fixed', f);
    changed += 1;
  }
}
console.log('done', changed);
