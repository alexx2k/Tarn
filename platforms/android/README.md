# Tarn Android TV

Android TV, Google TV and Android-based Fire TV. Open this directory in Android Studio, or use JDK 17 and SDK 36.

```sh
./gradlew -PdebugKey testDebugUnitTest lintDebug packageTarnDebug
```

On Windows use gradlew.bat. The named development APK is at app/build/outputs/tarn/Tarn-dev.apk. It installs as dev.tarn.dev alongside production. Production: configure the existing release key in keystore.properties (absolute storeFile path) and run packageTarnRelease **without** -PdebugKey. Never distribute a CI-signed release APK.

This project requires ../../shared and ../../CHANGELOG.md; a platform source ZIP or sparse checkout includes them. See ../../docs/multiplatform.md.
