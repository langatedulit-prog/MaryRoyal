const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, 'scripts', 'local-url.txt');
const url = process.env.MRS_APP_URL || (fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim() : 'http://127.0.0.1:3187');
if (process.env.MRS_APP_URL && new URL(url).protocol !== 'https:') {
  throw new Error('Live builds require an HTTPS application URL.');
}
module.exports = {
  appId: process.env.MRS_LIVE_BUILD === '1' ? 'com.maryroyal.school' : 'com.maryroyal.school.local',
  appName: process.env.MRS_LIVE_BUILD === '1' ? 'Mary Royal' : 'MRS Local',
  webDir: 'www',
  server: { url, cleartext: url.startsWith('http://') }
};
