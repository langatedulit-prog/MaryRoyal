'use strict';
// Audits var(--token) references in v2 CSS/templates/JS against tokens.css definitions.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..', '..');
const tokens = fs.readFileSync(path.join(root, 'public/v2/css/tokens.css'), 'utf8');
const defined = new Set([...tokens.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map(m => m[1]));
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(css|njk|js|html)$/.test(p)) out.push(p);
  }
  return out;
}
const files = [path.join(root, 'public/v2/css/app.css'), path.join(root, 'public/v2/js/app.js'), path.join(root, 'public/v2/offline.html'), ...walk(path.join(root, 'src/views-v2'))];
const missing = new Map();
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  for (const m of src.matchAll(/var\((--[a-z0-9-]+)/gi)) {
    const name = m[1];
    if (defined.has(name) || name.startsWith('--v2') || name.startsWith('--offline')) continue;
    if (!missing.has(name)) missing.set(name, new Set());
    missing.get(name).add(path.relative(root, file));
  }
}
if (!missing.size) { console.log('All CSS variables resolve against tokens.css'); }
for (const [name, where] of missing) console.log('UNDEFINED', name, '<-', [...where].join(', '));
