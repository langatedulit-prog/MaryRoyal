const appJson = require('./app.json');

const appUrl =
  process.env.EXPO_PUBLIC_APP_URL || 'http://192.168.100.39:3000';
const usesCleartextTraffic = /^http:\/\//i.test(appUrl);

module.exports = {
  ...appJson.expo,
  name: 'Mary Royal School',
  slug: 'mary-royal-school',
  android: {
    ...appJson.expo.android,
    package: 'com.maryroyal.school',
    usesCleartextTraffic,
    permissions: [
      'INTERNET',
      'CAMERA',
      'READ_EXTERNAL_STORAGE',
      'READ_MEDIA_IMAGES',
    ],
  },
  extra: {
    ...appJson.expo.extra,
    appUrl,
  },
};
