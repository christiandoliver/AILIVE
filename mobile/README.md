# AILIVE Mobile Wrapper

This folder contains a native Xcode wrapper for the AILIVE web app.
The iOS app loads the bundled web build inside a standard `WKWebView` and does not require Capacitor or CocoaPods to build.

## Quick iOS prep

Run this from the `mobile` folder to build the web app and copy it into the Xcode project bundle:

```bash
npm run prepare:ios
```

If you are on macOS with Xcode installed, you can then open the project with:

```bash
npm run open:ios
```

This opens [ios/App/App.xcodeproj](ios/App/App.xcodeproj), which can be built directly in Xcode.

## Fastlane release flow

Install Ruby gems and use Fastlane to automate TestFlight/App Store steps:

```bash
npm run fastlane:install
npm run fastlane:beta
```

For App Store submission, use:

```bash
npm run fastlane:submit
```

Fastlane still requires macOS, Xcode, signing credentials, and App Store Connect access.

## Fastlane App Store Connect API key

Set these environment variables before running Fastlane:

- `APP_STORE_CONNECT_KEY_ID`
- `APP_STORE_CONNECT_ISSUER_ID`
- `APP_STORE_CONNECT_KEY_PATH` or `APP_STORE_CONNECT_KEY_CONTENT`

If you use a local `.p8` file, point `APP_STORE_CONNECT_KEY_PATH` to it.
If you use CI secrets, put the raw key in `APP_STORE_CONNECT_KEY_CONTENT`.

## Next steps
- Configure signing, bundle identifier, and App Store metadata in Xcode
- Keep `frontend/out` current before building the iOS app
- Build and sign for iOS distribution with Xcode and App Store Connect
