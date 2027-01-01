#!/usr/bin/env bash
# Optional local Android build. Set BUILD_TOOLS and ANDROID_JAR for a nonstandard SDK.
set -euo pipefail
cd "$(dirname "$0")/.."
tools="${BUILD_TOOLS:-${ANDROID_HOME:-}/build-tools/35.0.0}"
platform="${ANDROID_JAR:-${ANDROID_HOME:-}/platforms/android-35/android.jar}"
if [[ ! -x "$tools/aapt2" || ! -f "$platform" ]]; then
 echo 'Set ANDROID_HOME to an SDK with Android 35 and build tools 35.0.0.' >&2
 exit 1
fi
python3 bundle.py
mkdir -p build
stage="$(mktemp -d "$PWD/build/tmp.XXXXXXXX")"
trap 'rm -rf "$stage"' EXIT
mkdir "$stage/classes" "$stage/dex" "$stage/assets"
cp index.html "$stage/assets/"
java -m jdk.compiler/com.sun.tools.javac.Main -source 8 -target 8 -bootclasspath "$platform" -d "$stage/classes" android/src/pk/ayansgames/lahoredash/RunActivity.java
"$tools/d8" --release --min-api 26 --lib "$platform" --output "$stage/dex" "$stage"/classes/pk/ayansgames/lahoredash/*.class
"$tools/aapt2" compile --dir android/res -o "$stage/res.zip"
"$tools/aapt2" link -o "$stage/game.apk" -I "$platform" --min-sdk-version 26 --target-sdk-version 35 --manifest android/AndroidManifest.xml -A "$stage/assets" "$stage/res.zip"
(cd "$stage/dex" && zip -q -0 ../game.apk classes.dex)
"$tools/zipalign" -f -p 4 "$stage/game.apk" build/LahoreDash-unsigned.apk
if [[ -n "${DASH_KEYSTORE:-}" ]]; then
 "$tools/apksigner" sign --ks "$DASH_KEYSTORE" --out build/LahoreDash.apk build/LahoreDash-unsigned.apk
 "$tools/apksigner" verify --verbose build/LahoreDash.apk
else
 echo 'Unsigned build ready at build/LahoreDash-unsigned.apk'
fi
