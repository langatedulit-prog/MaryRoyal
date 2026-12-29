'use strict';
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
const by = {};
const EXT = /extends\s+"layouts\/base.njk"/;
for (const f of walk(root)) {
  const rel = path.relative(root, f).replace(/\\/g, '/');
  const lines = fs.readFileSync(f, 'utf8').split('\n').length;
  const dir = rel.includes('/') ? rel.split('/')[0] : '(root)';
  (by[dir] = by[dir] || []).push({ rel, lines, ext: EXT.test(fs.readFileSync(f, 'utf8')) });
}
let totalPages = 0;
for (const [d, files] of Object.entries(by)) {
  const pages = files.filter(x => x.ext);
  totalPages += pages.length;
  console.log(`## ${d}  files=${files.length} lines=${files.reduce((a, b) => a + b.lines, 0)} pages=${pages.length}`);
  console.log(files.map(x => `${x.ext ? '' : '['}${x.rel.slice(d.length + 1)}:${x.lines}${x.ext ? '' : ']'}`).join(' '));
}
console.log('TOTAL pages', totalPages);
