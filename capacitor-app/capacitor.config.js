const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, 'scripts', 'local-url.txt');
const url = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim() : 'http://127.0.0.1:3187';
module.exports = {
  appId: 'com.maryroyal.school.local',
  appName: 'MRS Local',
  webDir: 'www',
  server: { url, cleartext: url.startsWith('http://') }
};
