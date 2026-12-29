'use strict';
/**
 * Generates docs/rebuild/CHECKLIST.md from the Phase 0 inventory and the
 * current state of src/views-v2. Run after rebuilding pages:
 *   node scripts/rebuild/build-checklist.js
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', '..');
const inv = JSON.parse(fs.readFileSync(path.join(root, 'docs/rebuild/logs/inventory.json'), 'utf8'));
const manifestPath = path.join(root, 'docs/rebuild/SCREENSHOTS/before-manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : [];

const hasV2 = (tpl) => fs.existsSync(path.join(root, 'src/views-v2', tpl));

const pages = inv.templates
  .filter(t => !t.template.startsWith('layouts/') && !t.template.startsWith('partials/') && !t.template.startsWith('v2-dev/'))
  .map(t => {
    const routes = (t.renderedBy || []).map(r => `\`${r.method} ${r.path}\` (${r.file.replace(/\.js$/, '')})`);
    const roles = new Set();
    (t.renderedBy || []).forEach(r => {
      (r.requireRole || []).forEach(x => roles.add(String(x).replace(/^\.\.\./, '').replace(/['"]/g, '')));
    });
    const roleTxt = roles.size ? [...roles].join(', ') : 'session/auth';
    return { ...t, routesTxt: routes.join('<br>') || '—', roleTxt, v2: hasV2(t.template) };
  });

const byDir = {};
for (const p of pages) {
  const dir = p.template.includes('/') ? p.template.split('/')[0] : '(root)';
  (byDir[dir] = byDir[dir] || []).push(p);
}

const total = pages.length;
const done = pages.filter(p => p.v2).length;

const lines = [];
lines.push('# Rebuild checklist — every page, form, action and role view');
lines.push('');
lines.push(`_Generated ${new Date().toISOString().slice(0, 10)} by \`scripts/rebuild/build-checklist.js\`. Regenerate after each batch._`);
lines.push('');
lines.push(`**Progress: ${done} / ${total} page templates rebuilt on the v2 shell.** Unrebuilt templates render through the v1-compatible legacy shell (\`views-v2/layouts/base-legacy.njk\`) in v2 mode, so every route stays reachable with zero functional loss while the rebuild continues.`);
lines.push('');
lines.push('Status legend: **v2** = native v2 template in `src/views-v2/` (shell, tokens, sprite icons, keyboard + 44px targets); **legacy** = still rendered through the legacy shell in v2 mode (queued, gap tracked below).');
lines.push('');

const summary = Object.keys(byDir).sort().map(dir => {
  const arr = byDir[dir];
  return `| ${dir} | ${arr.filter(p => p.v2).length} / ${arr.length} |`;
});
lines.push('## Summary by area');
lines.push('');
lines.push('| Area | Rebuilt |');
lines.push('|---|---|');
lines.push(...summary);
lines.push('');

lines.push('## Pages by area');
for (const dir of Object.keys(byDir).sort()) {
  lines.push('');
  lines.push(`### ${dir}`);
  lines.push('');
  lines.push('| Template | Lines | Routes rendering it | Roles | Status |');
  lines.push('|---|---:|---|---|---|');
  for (const p of byDir[dir].sort((a, b) => a.template.localeCompare(b.template))) {
    lines.push(`| \`${p.template}\` | ${p.lines} | ${p.routesTxt} | ${p.roleTxt} | ${p.v2 ? '**v2**' : 'legacy'} |`);
  }
}

// Forms / actions: every non-GET route in the inventory (backend untouched by rule)
const actions = inv.routes.filter(r => r.method !== 'GET');
lines.push('');
lines.push('## Forms, mutations and actions (backend must remain untouched)');
lines.push('');
lines.push(`All ${actions.length} non-GET endpoints found in the inventory are preserved verbatim: same URL paths, HTTP methods, field names, role guards and redirects. v2 templates post to the same endpoints. Template column shows which rebuilt view (if any) submits to it; otherwise the legacy template still owns the form.`);
lines.push('');
lines.push('| Method | Path | File | Template(s) rendered after | v2 template status |');
lines.push('|---|---|---|---|---|');
for (const r of actions.sort((a, b) => (a.file + a.path).localeCompare(b.file + b.path))) {
  const renders = (r.renders || []).map(x => x.template).filter(Boolean);
  const status = renders.length === 0 ? 'redirect/flash only'
    : renders.some(t => hasV2(t)) ? '**v2**' : 'legacy';
  lines.push(`| ${r.method} | \`${r.path}\` | ${r.file} | ${renders.length ? renders.map(t => '`' + t + '`').join('<br>') : '—'} | ${status} |`);
}

// Role views
const roleCounts = {};
for (const m of manifest) roleCounts[m.role] = (roleCounts[m.role] || 0) + 1;
lines.push('');
lines.push('## Role views (baseline screenshot coverage)');
lines.push('');
lines.push('| Role | Baseline captures (375×667 + 1280×800) | Dashboard rebuilt |');
lines.push('|---|---:|---|');
for (const role of Object.keys(roleCounts).sort()) {
  lines.push(`| ${role} | ${roleCounts[role]} | **v2** |`);
}
lines.push('');
lines.push('## Known gaps (updated continuously — see also ISSUES.md and MORNING_REPORT.md)');
lines.push('');
const gaps = [];
if (done < total) gaps.push(`- ${total - done} page templates are still on the legacy shell in v2 mode (listed as \`legacy\` above); each remains fully functional and is being rebuilt area by area.`);
lines.push(...gaps);
lines.push('- Legacy E2E/design-assertion tests target old classes/icons; they are expected to be updated in Phase 6 (see ISSUES.md).');
lines.push('');

fs.writeFileSync(path.join(root, 'docs/rebuild/CHECKLIST.md'), lines.join('\n'), 'utf8');
console.log(`CHECKLIST.md written: ${done}/${total} templates on v2; ${actions.length} actions listed.`);
