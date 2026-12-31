# Tarn multiplatform development

Every platform is independent. Shared files contain only common assets; playback, storage, profiles and native integration remain platform-specific.

| Client | Project | Development build |
|---|---|---|
| Android / Google TV / Fire TV | `platforms/android/` | `./gradlew -PdebugKey testDebugUnitTest packageTarnDebug` |
| LG webOS | `platforms/webos/` | `npm install && npm run audit` |
| Windows | `platforms/desktop/` | `npm install && npm run dist:win` |
| Linux | `platforms/desktop/` | `npm install && npm run dist:linux` |

Run commands inside the selected project. Android Studio opens platforms/android (JDK 17, Android SDK 36); the web clients use Node.js 22.13+. On Windows use gradlew.bat. Android debug builds keep their separate dev application ID. Never publish an APK signed with -PdebugKey.

## Build only one platform

A full clone works, but a shallow sparse clone avoids checking out other clients and fetching their blobs:

```sh
git clone --depth 1 --filter=blob:none --sparse --branch main https://github.com/alexx2k/Tarn.git
cd Tarn
git sparse-checkout set platforms/desktop shared
cd platforms/desktop
npm install
npm run dist:win
```

For LG or Android substitute the corresponding platform directory in both commands and use its build commands above. Root LICENSE and CHANGELOG.md are included automatically by cone mode. Use `git sparse-checkout disable` for a complete checkout.

The source-archives workflow creates one ZIP per platform from committed source, with the shared assets, license, changelog and build guide. Download the Actions artifact, extract, and use the platform commands; no Git required to build. For Android use gradlew.bat on Windows or chmod +x gradlew on Unix if required. Production release maintainers can attach the source ZIP to an existing matching release with the explicit manual workflow. No automatic public releases on a PR.

## Shared assets

`shared/assets/` contains avatar JSON and font files/notices; `shared/res/drawable-nodpi/` contains the launcher icon and banner. Gradle includes these directories as additional source sets, preserving Android asset/resource names. The TypeScript builds import the same files directly, and the static site uses shared branding. Do not duplicate shared files into individual projects.

## Android migration and signing

Open platforms/android in Android Studio. Recreate local.properties there if necessary. Existing keystore.properties at repository root is accepted as a fallback; prefer placing a local copy in platforms/android. Use an absolute storeFile path pointing to the existing keystore. Never change application ID, production signing identity or version code just for repository relocation. Existing installed apps must receive same-key updates. Historical feature branches/scripts retain their old layout.

## Branch and release policy

Use main as the canonical source tree; create short-lived feature/android-*, feature/webos-*, feature/desktop-* and feature/shared-* branches, then merge with relevant checks. Keep old platform branches until all local changes are reconciled.

Each platform owns its version and release schedule. Tags and assets:

| Platform | Tag example | Asset example |
|---|---|---|
| Android | android-v2.0.1 (legacy numeric and v-prefixed tags supported by new updater) | Tarn-2.0.1.apk |
| webOS | webos-v0.6.1 | dev.tarn.webos.dev_0.6.1_all.ipk |
| Desktop | desktop-v0.2.0 | Tarn-Desktop-0.2.0-win-x64.exe, Tarn-Desktop-0.2.0-linux-x64.AppImage + one SHA256SUMS.txt covering both |

Desktop preview tags use desktop-vX.Y.Z-dev.N and must be marked prerelease. Windows and webOS build gates include typecheck, unit tests and bundling. Windows additionally builds an unsigned x64 installer. webOS requires LG CLI packaging and physical TV testing. Android needs production signing for real releases.

**Compatibility gate:** installed Android 2.0.0 still uses GitHub's repository-wide latest endpoint. Keep Android the repository-wide latest stable release and retain its numeric tag convention until a compatible Android update is distributed. New Android source selects the highest stable matching production APK across the latest 100 releases and supports platform-prefixed tags. Do not mark desktop/LG releases latest while legacy clients remain. The website must select each platform independently. Never publish CI-signed APKs or automatically release from a PR.

## Validation

Build all three clients after changing shared assets; verify actual TV and Windows playback, profile persistence, and update behavior. No release should be published merely because the source builds. Before stable npm releases, commit validated lockfiles and switch CI to npm ci. For desktop source archives and Windows installer, use the same tagged commit. See platform READMEs for device-specific instructions.
