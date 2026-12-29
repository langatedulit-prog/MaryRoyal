'use strict';
/**
 * Read-only inventory extractor for the frontend rebuild (Phase 0).
 * Parses src/routes/*.js for route registrations, role guards and res.render calls.
 * Output: docs/rebuild/logs/inventory.json + docs/rebuild/logs/inventory.md
 * Does not touch application code or data.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', '..');
const routesDir = path.join(root, 'src', 'routes');
const viewsDir = path.join(root, 'src', 'views');
const outDir = path.join(root, 'docs', 'rebuild', 'logs');
fs.mkdirSync(outDir, { recursive: true });

function listFiles(dir, ext) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full, ext));
    else if (entry.name.endsWith(ext)) out.push(full);
  }
  return out.sort();
}

const routes = [];
for (const file of fs.readdirSync(routesDir).filter(f => f.endsWith('.js')).sort()) {
  const source = fs.readFileSync(path.join(routesDir, file), 'utf8');
  const lines = source.split(/\r?\n/);
  const mountMatch = source.match(/module\.exports\s*=\s*router/);
  // find each router.<method>('path', ...handlers) with balanced parentheses
  const re = /router\.(get|post|put|patch|delete)\(\s*(['"`])([\s\S]*?)\2/g;
  let m;
  while ((m = re.exec(source))) {
    const method = m[1].toUpperCase();
    const routePath = m[3];
    // balanced paren capture for the arguments
    let i = re.lastIndex;
    let depth = 1;
    let inStr = null;
    let esc = false;
    for (; i < source.length && depth > 0; i++) {
      const ch = source[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === '\\') esc = true;
        else if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === "'" || ch === '"' || ch === '`') { inStr = ch; continue; }
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
    }
    const args = source.slice(re.lastIndex, i - 1);
    const lineNo = source.slice(0, m.index).split(/\r?\n/).length;
    // role guards in the handler arguments
    const roleMatches = [...args.matchAll(/\[\s*((?:'[a-z_]+'\s*,?\s*)+)\]/g)]
      .flatMap(x => [...x[1].matchAll(/'([a-z_]+)'/g)].map(y => y[1]))
      .filter(r => ['developer', 'director', 'head_teacher', 'deputy', 'senior_teacher', 'teacher', 'accountant', 'secretary', 'non_teaching_staff', 'learner', 'parent'].includes(r));
    const guards = [...new Set(roleMatches)];
    const requireRole = [...args.matchAll(/require(?:Any)?Role\(([^)]*)\)/g)].map(x => x[1].replace(/\s+/g, ' ').trim());
    const privGuards = [...args.matchAll(/requirePrivilege\(([^)]*)\)/g)].map(x => x[1].replace(/\s+/g, ' ').trim());
    // res.render('template', { ... }) calls
    const renders = [];
    const renderRe = /res\.render\(\s*['"`]([^'"`]+)['"`]\s*(?:,\s*\{)?/g;
    let rm;
    while ((rm = renderRe.exec(args))) {
      let start = renderRe.lastIndex;
      if (args[start - 1] !== '{') {
        renders.push({ template: rm[1], keys: null });
        continue;
      }
      // capture balanced object literal
      let d = 1; let j = start; let s = null; let e = false;
      for (; j < args.length && d > 0; j++) {
        const ch = args[j];
        if (s) { if (e) e = false; else if (ch === '\\') e = true; else if (ch === s) s = null; continue; }
        if (ch === "'" || ch === '"' || ch === '`') { s = ch; continue; }
        if (ch === '{') d++;
        else if (ch === '}') d--;
      }
      const obj = args.slice(start, j - 1);
      const keys = [];
      // top-level keys only
      let dd = 0; let k = null; let ks = null; let ke = false; let token = '';
      const flush = () => {
        const t = token.trim();
        const km = t.match(/^([A-Za-z_$][\w$]*)\s*:/) || t.match(/^['"]([^'"]+)['"]\s*:/);
        if (km) keys.push(km[1]);
        token = '';
      };
      for (let q = 0; q < obj.length; q++) {
        const ch = obj[q];
        if (ks) { token += ch; if (ke) ke = false; else if (ch === '\\') ke = true; else if (ch === ks) ks = null; continue; }
        if (ch === "'" || ch === '"' || ch === '`') { ks = ch; token += ch; continue; }
        if (ch === '{' || ch === '[' || ch === '(') { dd++; token += ch; continue; }
        if (ch === '}' || ch === ']' || ch === ')') { dd--; token += ch; continue; }
        if (dd === 0 && ch === ',') { flush(); continue; }
        if (dd === 0 && ch === '.' && obj.slice(q, q + 3) === '...') { flush(); token = ''; q += 2; continue; }
        token += ch;
      }
      flush();
      renders.push({ template: rm[1], keys });
    }
    routes.push({
      file,
      method,
      path: routePath,
      line: lineNo,
      guards,
      requireRole,
      privGuards,
      renders,
      redirect: /res\.redirect\(/.test(args),
    });
  }
}

const templates = listFiles(viewsDir, '.njk').map(f => ({
  template: path.relative(viewsDir, f).replace(/\\/g, '/'),
  lines: fs.readFileSync(f, 'utf8').split(/\r?\n/).length,
  renderedBy: [],
}));
const templateIndex = new Map(templates.map(t => [t.template, t]));
for (const r of routes) {
  for (const rd of r.renders) {
    const key = rd.template.replace(/\.njk$/, '') + '.njk';
    if (templateIndex.has(key) && !templateIndex.get(key).renderedBy.includes(r)) templateIndex.get(key).renderedBy.push(r);
  }
}

const result = { generatedAt: new Date().toISOString(), routeCount: routes.length, templateCount: templates.length, routes, templates };
fs.writeFileSync(path.join(outDir, 'inventory.json'), JSON.stringify(result, null, 2));

// markdown route map
let md = `# Route and template inventory (generated)\n\nRoutes: ${routes.length} · Templates: ${templates.length}\n\n`;
const byFile = {};
for (const r of routes) (byFile[r.file] ||= []).push(r);
for (const [file, list] of Object.entries(byFile)) {
  md += `\n## src/routes/${file}\n\n| Method | Path | Guards | Renders |\n|---|---|---|---|\n`;
  for (const r of list) {
    const guard = [r.guards.length ? 'roles: ' + r.guards.join(', ') : '', ...r.requireRole.map(g => 'requireRole(' + g + ')'), ...r.privGuards.map(g => 'privilege(' + g + ')')].filter(Boolean).join('; ');
    const renders = r.renders.map(x => '`' + x.template + '`').join(', ') || (r.redirect ? '(redirect)' : '(json/other)');
    md += `| ${r.method} | \`${r.path}\` | ${guard || '—'} | ${renders} |\n`;
  }
}
md += `\n\n## Templates\n\n| Template | Lines | Rendered by routes |\n|---|---|---|\n`;
for (const t of templates) {
  const by = t.renderedBy.map(r => `${r.method} ${r.path} (${r.file})`).join('<br>');
  md += `| \`${t.template}\` | ${t.lines} | ${by || '—'} |\n`;
}
fs.writeFileSync(path.join(outDir, 'inventory.md'), md);
console.log(`routes=${routes.length} templates=${templates.length} -> ${outDir}`);
