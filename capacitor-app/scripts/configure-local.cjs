const fs = require('node:fs');
const path = require('node:path');
const raw = process.argv[2];
if (!raw) {
  console.error('Usage: npm run configure:local -- http://YOUR_COMPUTER_IP:3187');
  process.exit(1);
}
const url = new URL(raw);
if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
  throw new Error('Enter a local HTTP or HTTPS address without credentials.');
}
fs.writeFileSync(path.join(__dirname, 'local-url.txt'), url.origin);
console.log('Local test address:', url.origin, '- rebuild the debug APK to apply.');
