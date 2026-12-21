#!/bin/bash
# Raida APK build. Usage: ./build.sh <versionCode> <versionName> <out.apk>
# The four flags on the aapt2 link line are load-bearing: without
# --min-sdk-version and --target-sdk-version the APK ships with no uses-sdk,
# Android reads targetSdk as 1 and the installer refuses it as incompatible.
set -e
VC="${1:?versionCode}"; VN="${2:?versionName}"; OUT="${3:?out apk}"
export JAVA_HOME="${JAVA_HOME:-/usr/lib/jvm/java-17-openjdk}"
export PATH=$JAVA_HOME/bin:$PATH
SDK="${ANDROID_SDK:-$HOME/Android/Sdk}"; BT=$SDK/build-tools/34.0.0; AJ=$SDK/platforms/android-34/android.jar
KS="${RAIDA_KEYSTORE:?set RAIDA_KEYSTORE to your keystore path}"
KSPASS="${RAIDA_KEYSTORE_PASS:?set RAIDA_KEYSTORE_PASS}"
ALIAS="${RAIDA_KEY_ALIAS:-raida2}"
cd "$(dirname "$0")"
rm -rf build_run && mkdir -p build_run/gen build_run/classes build_run/dex
$BT/aapt2 compile --dir res -o build_run/res.zip
$BT/aapt2 link -o build_run/base.apk -I $AJ --manifest AndroidManifest.xml -A assets \
  --java build_run/gen --min-sdk-version 26 --target-sdk-version 34 \
  --version-code "$VC" --version-name "$VN" build_run/res.zip
javac -source 8 -target 8 -bootclasspath $AJ -d build_run/classes \
  build_run/gen/ma/raida2/app/R.java src/ma/raida2/app/MainActivity.java
$BT/d8 --lib $AJ --min-api 26 --output build_run/dex build_run/classes/ma/raida2/app/*.class
cd build_run && cp base.apk unsigned.apk && zip -q -j unsigned.apk dex/classes.dex
$BT/zipalign -f 4 unsigned.apk aligned.apk
$BT/apksigner sign --ks $KS --ks-pass pass:$KSPASS --ks-key-alias $ALIAS --out "$OUT" aligned.apk
echo "--- badging ---"
$BT/aapt2 dump badging "$OUT" | grep -iE "package:|sdkVersion"
$BT/apksigner verify --print-certs "$OUT" | head -2
