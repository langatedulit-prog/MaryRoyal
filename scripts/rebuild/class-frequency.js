'use strict';
// Frequency of CSS class names used in legacy page templates (content blocks only, rough).
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..', '..', 'src', 'views');
function walk(d) {
  let out = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (p.endsWith('.njk')) out.push(p);
  }
  return out;
}
const counts = new Map();
const skip = /^(layouts|partials)[\\/]/;
for (const f of walk(root)) {
  const rel = path.relative(root, f).replace(/\\/g, '/');
  if (skip.test(rel)) continue;
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/class="([^"{}]+)"/g)) {
    for (const c of m[1].split(/\s+/)) {
      if (!c || c.length > 40) continue;
      counts.set(c, (counts.get(c) || 0) + 1);
    }
  }
  // class="... {{ cond ? 'a b' : 'c' }}" fragments
  for (const m of src.matchAll(/'([a-z][a-z0-9_ -]{1,60})'/g)) {
    for (const c of m[1].split(/\s+/)) {
      if (/^[a-z][a-z0-9_-]*$/.test(c) && (c.includes('-') || /^(active|btn|card|badge|chip|pill|tag|table|form|list|grid|row|col|stat|tab|nav|page|hero|empty|alert|modal|sheet|toast|kpi|dash)/.test(c))) {
        counts.set(c, (counts.get(c) || 0) + 1);
      }
    }
  }
}
const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
console.log('distinct classes:', sorted.length);
console.log(sorted.slice(0, 400).map(([c, n]) => `${c}:${n}`).join(' '));
