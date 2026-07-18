# App Store Preparation Checklist

1. Confirm the app branding, name, and icon assets.
2. Keep the native Xcode wrapper aligned with the latest exported web build.
3. Configure app signing and provisioning for iOS.
4. Prepare privacy policy, support URL, and app metadata.
5. Submit to App Store Connect for review.
6. Use `npm run prepare:ios` before opening Xcode to refresh the web build and copy bundled assets.
7. Use Fastlane (`npm run fastlane:beta` and `npm run fastlane:submit`) on macOS to automate build upload and submission.

## Fastlane access setup

For Fastlane automation, set:

- `APP_STORE_CONNECT_KEY_ID`
- `APP_STORE_CONNECT_ISSUER_ID`
- `APP_STORE_CONNECT_KEY_PATH` or `APP_STORE_CONNECT_KEY_CONTENT`

These values let Fastlane authenticate with App Store Connect without an interactive Apple login.
