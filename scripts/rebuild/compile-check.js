'use strict';
/**
 * Compile-checks every v2 Nunjucks template (syntax / tag balance / filter
 * usage that Nunjucks validates at compile time).
 *
 * Usage: node scripts/rebuild/compile-check.js
 */
const fs = require('fs');
const path = require('path');
const nunjucks = require('nunjucks');

const root = path.resolve(__dirname, '..', '..');
const v2Dir = path.join(root, 'src', 'views-v2');
const legacyDir = path.join(root, 'src', 'views');

const env = new nunjucks.Environment(
  [new nunjucks.FileSystemLoader(v2Dir, { noCache: true, watch: false }), new nunjucks.FileSystemLoader(legacyDir, { noCache: true, watch: false })],
  { autoescape: true }
);

function noop() { return ''; }
['date', 'dateTime', 'currency', 'capitalize', 'truncate', 'max', 'min', 'gradeLabel', 'lines', 'dump', 'safe'].forEach((name) => env.addFilter(name, noop));
['icon', 'v2nav'].forEach((name) => env.addGlobal(name, noop));

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.njk')) out.push(full);
  }
  return out;
}

const files = walk(v2Dir, []);
let failures = 0;
let checked = 0;
for (const file of files) {
  const rel = path.relative(v2Dir, file).replace(/\\/g, '/');
  const source = fs.readFileSync(file, 'utf8');
  try {
    // new Template compiles the source immediately (parse + codegen).
    // eslint-disable-next-line no-new
    new nunjucks.Template(source, env, rel, true);
    checked += 1;
  } catch (error) {
    failures += 1;
    console.log('FAIL ' + rel + ' :: ' + String(error.message || error).split('\n')[0]);
  }
}
console.log('compiled ' + checked + ' templates, failures: ' + failures);
process.exit(failures ? 1 : 0);
