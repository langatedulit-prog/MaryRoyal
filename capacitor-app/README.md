# MRS Local Android test

This project opens the local MRS web application. The APK requires the local server to be running. Web changes appear on refresh without rebuilding the APK. It does not work offline.

## Build

From this folder, run `npm install` once and `npm run build:local`. The build script uses the Android Studio JDK and the Android SDK under the current Windows user.

The APK is at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Test over USB

Start the MRS local preview on port 3187. Connect the Android phone with USB debugging enabled. In PowerShell, use the Android SDK's platform-tools folder:

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" devices
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" reverse tcp:3187 tcp:3187
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" install -r .\android\app\build\outputs\apk\debug\app-debug.apk
```

Open MRS Local on the phone. Repeat the reverse command after reconnecting USB.

## Emulator

Configure the emulator address with `npm run configure:local -- http://10.0.2.2:3187` and rebuild. To return to USB testing, configure `http://127.0.0.1:3187` and rebuild.

## Build a live-connected test APK

After the web application is deployed, run the following from this folder,
substituting its HTTPS origin.

```powershell
npm run build:live -- -AppUrl https://YOUR-APP.vercel.app
```

The output is `artifacts/MRS-Live-debug.apk`. It uses the Mary Royal name and
logo and opens the deployed application. Database access stays on the server.
This is a debug-signed test APK. A store release needs a release build and
signing. The live app requires an internet connection.
