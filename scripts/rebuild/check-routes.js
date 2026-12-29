'use strict';
// Quick route status checker: node scripts/rebuild/check-routes.js <base> <path> [<path> ...]
const http = require('http');
const base = process.argv[2] || 'http://localhost:3200';
const paths = process.argv.slice(3);
function get(path) {
  return new Promise(resolve => {
    const url = new URL(path, base);
    const req = http.get(url, res => {
      let len = 0;
      res.on('data', chunk => { len += chunk.length; });
      res.on('end', () => resolve({ path, status: res.statusCode, location: res.headers.location || '', type: res.headers['content-type'] || '', len }));
    });
    req.on('error', err => resolve({ path, status: 0, error: err.message }));
    req.setTimeout(20000, () => { req.destroy(); resolve({ path, status: 0, error: 'timeout' }); });
  });
}
(async () => {
  for (const p of paths) {
    const r = await get(p);
    console.log(`${String(r.status).padEnd(4)} ${p}${r.location ? ' -> ' + r.location : ''}${r.error ? ' ERR ' + r.error : ''} (${r.len || 0}b)`);
  }
})();
