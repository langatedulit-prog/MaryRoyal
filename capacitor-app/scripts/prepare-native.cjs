const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '..', 'node_modules', '@capacitor', 'android', 'capacitor', 'build.gradle');
const text = fs.readFileSync(file, 'utf8');
fs.writeFileSync(file, text.replaceAll("proguard-android.txt", "proguard-android-optimize.txt"));
