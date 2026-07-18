#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mobile_dir="$(cd "$script_dir/.." && pwd)"
ios_public_dir="$mobile_dir/ios/App/App/public"
ios_bundle_dir="$ios_public_dir/AILIVE"
frontend_out_dir="$mobile_dir/../frontend/out"

echo "Building AILIVE web app..."
npm --prefix "$mobile_dir/../frontend" run build

echo "Copying web assets into the native iOS bundle..."
rm -rf "$ios_bundle_dir"
mkdir -p "$ios_bundle_dir"
cp -R "$frontend_out_dir"/. "$ios_bundle_dir"

if [[ "$(uname -s)" == "Darwin" ]]; then
  if command -v xcodebuild >/dev/null 2>&1; then
    echo "Opening iOS project in Xcode..."
    npm run open:ios
  else
    echo "Xcode is not installed or not on PATH yet. Install Xcode to open the iOS project."
  fi
else
  echo "iOS project prepared. Open it on macOS with: npm run open:ios"
fi