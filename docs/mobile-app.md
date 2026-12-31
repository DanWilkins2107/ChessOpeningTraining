# Mobile app prototype

[Capacitor](https://capacitorjs.com/docs/v8) wraps the built site in an Android and an iOS app. The site's files ship inside the app.

## Commands

| Command                                | Does                                                     |
| -------------------------------------- | -------------------------------------------------------- |
| `npm run mobile:sync`                  | Builds the site and copies it into `android/` and `ios/` |
| `npm run mobile:sync-and-open:android` | The same, then opens Android Studio                      |
| `npm run mobile:sync-and-open:ios`     | The same, then opens Xcode (Mac only)                    |

- Rerun one after every change to `web/`: the apps don't hot reload.
- They build with `web/.env.dev-site`, so the app uses the hosted dev Supabase project. `.env.local` points at `127.0.0.1`, which on a phone is the phone.
- Don't run `cap sync` straight after `npm run build`, which bundles that local URL.

## Android

Works on Windows, macOS or Linux.

1. Install [Android Studio](https://developer.android.com/studio) 2025.2.1 or newer, with the Android 16 (API 36) SDK.
2. `npm ci`, then `npm run mobile:sync-and-open:android`.
3. Pick an emulator, or a phone with USB debugging on, and press Run.

To build an APK without Android Studio, set `JAVA_HOME` to JDK 21 and `ANDROID_HOME` to the SDK, then run `./gradlew assembleDebug` in `android/`. It lands in `android/app/build/outputs/apk/debug/`.

## iOS

Needs a Mac, or see [Without a Mac](#without-a-mac).

1. Install Xcode 26 or newer.
2. `npm ci`, then `npm run mobile:sync-and-open:ios`. Xcode downloads the Swift packages; CocoaPods isn't used.
3. Under App > Signing & Capabilities, choose your team. A free Apple ID is enough for your own phone.
4. Pick a simulator or phone and press Run.

### Without a Mac

Nothing here has been tried yet. Prices checked December 2026.

| Option                                                                                               | Gives you                                                | Cost                                                   |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------ |
| [GitHub's macOS runners](https://docs.github.com/en/actions/reference/runners/github-hosted-runners) | Proof that it builds, and screenshots from a simulator   | Free, as this repo is public                           |
| [Appetize](https://appetize.io/pricing)                                                              | The runner's simulator build, clickable in a browser     | Free for 30 minutes a month, 3 per session             |
| TestFlight, from a cloud build                                                                       | The app on a real iPhone                                 | Apple Developer Program, $99 a year                    |
| [Sideloadly](https://sideloadly.io/)                                                                 | A cloud build on your own iPhone, installed from Windows | Free, but unofficial, and the app expires after 7 days |

Start with a runner build and Appetize. Before release, test on a real iPhone: a simulator doesn't show true speed or touch.

## Known gaps

- **Training results don't save.** `train-moves` only accepts requests from `ALLOWED_ORIGIN`, the website. The app's origin is `https://localhost` on Android and `capacitor://localhost` on iOS, so the function must allow those too.
- **Email links don't open the app.** Sign-up, password reset and email change send the app's own origin as the return address, which isn't an allowed redirect. They need deep links.
- **Stockfish may not run.** Its permission to compile WebAssembly comes from `web/public/_headers`, which only Cloudflare reads.
- **Placeholders.** The icon and splash screen are Capacitor's. Settle the app ID, `com.chesstrees.app`, before the first store upload, because it can't change afterwards.
- **Capacitor 8, not 9.** Version 9 needs Node 24, and this repo uses 22.

## Verified so far

- On Windows: `cap sync` for both platforms, and a debug APK built with Gradle. Both bundles point at the hosted dev Supabase project.
- Not run: the APK on an emulator or phone, and `cap open` for either platform.
- Not built: iOS, which needs a Mac or a cloud build.
