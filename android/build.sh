#!/usr/bin/env bash
# Builds the Android app. Works on Ubuntu 24.04 with no Android Studio and no Android SDK:
#   sudo apt-get install -y apksigner zipalign aapt android-framework-res dalvik-exchange openjdk-21-jdk-headless
# Real release:  AOC_KEYSTORE=/path/age-of-crowns.p12 AOC_KEYPASS_FILE=/path/password.txt android/build.sh
# Test only:     android/build.sh        (throwaway key; cannot update the real installed app)
set -euo pipefail
cd "$(dirname "$0")"
VERSION_CODE=1        # must go up by one for every APK handed out
VERSION_NAME=1.0
MIN_SDK=26
TARGET_SDK=35

# The Android 15 class library, from Maven Central.
V=15-robolectric-12650502
JAR=.cache/android-all-$V.jar
if [ ! -f "$JAR" ]; then
  mkdir -p .cache
  U=https://repo1.maven.org/maven2/org/robolectric/android-all/$V/android-all-$V.jar
  curl -fsSL "$U" -o "$JAR.part"
  echo "$(curl -fsSL "$U.sha1")  $JAR.part" | sha1sum -c - >/dev/null
  mv "$JAR.part" "$JAR"
fi

rm -rf out; mkdir -p out/gen out/classes
# The test build opens the WebView debugging port, which tools/emulator-check.mjs reads.
DEBUG=(); [ -n "${AOC_KEYSTORE:-}" ] || DEBUG=(--debug-mode)
FRAMEWORK=/usr/share/android-framework-res/framework-res.apk
aapt2 compile --dir res -o out/res.zip
aapt2 link -I "$FRAMEWORK" --manifest AndroidManifest.xml --java out/gen -o out/base.apk \
  --min-sdk-version $MIN_SDK --target-sdk-version $TARGET_SDK \
  --version-code $VERSION_CODE --version-name $VERSION_NAME ${DEBUG[@]+"${DEBUG[@]}"} out/res.zip
javac -nowarn --release 8 -cp "$JAR" -d out/classes \
  out/gen/com/nabeel/ageofcrowns/R.java src/com/nabeel/ageofcrowns/*.java
dalvik-exchange --dex --min-sdk-version=$MIN_SDK --output=out/classes.dex out/classes
(cd out && aapt add base.apk classes.dex >/dev/null)
zipalign -f 4 out/base.apk out/aligned.apk

if [ -n "${AOC_KEYSTORE:-}" ]; then
  KS=$AOC_KEYSTORE; PASS=file:$AOC_KEYPASS_FILE
else
  KS=out/test.p12; PASS=pass:testtest
  keytool -genkeypair -keystore $KS -storetype PKCS12 -storepass testtest -alias aoc \
    -keyalg RSA -keysize 2048 -validity 30 -dname "CN=Test only" 2>/dev/null
fi
apksigner sign --ks "$KS" --ks-key-alias aoc --ks-pass "$PASS" \
  --min-sdk-version $MIN_SDK --out out/age-of-crowns.apk out/aligned.apk
apksigner verify --min-sdk-version $MIN_SDK --print-certs out/age-of-crowns.apk
ls -l out/age-of-crowns.apk
