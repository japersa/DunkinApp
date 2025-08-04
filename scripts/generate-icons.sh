#!/bin/bash

set -e

# === CONFIG ===
ICON_PATH="./assets/icon.webp"
ANDROID_RES="./android/app/src/main/res"
IOS_ICONSET="./ios/Dunkin/Assets.xcassets/AppIcon.appiconset"
TMP="./tmp-icon.png"

# === CHECKS ===
if [ ! -f "$ICON_PATH" ]; then
  echo "❌ icon.webp not found in $ICON_PATH"
  exit 1
fi

if ! command -v magick &> /dev/null; then
  echo "❌ 'magick' command not found. Please install ImageMagick."
  exit 1
fi

mkdir -p "$IOS_ICONSET"

# Convert .webp to .png first (in case resize fails on webp)
magick "$ICON_PATH" "$TMP"

echo "🔧 Generating Android icons..."

# Manual loop for Android dpi sizes
for entry in \
  "mipmap-mdpi 48" \
  "mipmap-hdpi 72" \
  "mipmap-xhdpi 96" \
  "mipmap-xxhdpi 144" \
  "mipmap-xxxhdpi 192"
do
  folder=$(echo $entry | cut -d' ' -f1)
  size=$(echo $entry | cut -d' ' -f2)
  dir="$ANDROID_RES/$folder"
  mkdir -p "$dir"
  magick "$TMP" -resize ${size}x${size} "$dir/ic_launcher.png"
done

echo "🎨 Generating iOS icons..."

# Manual loop for iOS sizes
for entry in \
  "Icon-App-20x20@2x 40" \
  "Icon-App-20x20@3x 60" \
  "Icon-App-29x29@2x 58" \
  "Icon-App-29x29@3x 87" \
  "Icon-App-40x40@2x 80" \
  "Icon-App-40x40@3x 120" \
  "Icon-App-60x60@2x 120" \
  "Icon-App-60x60@3x 180" \
  "Icon-App-76x76@1x 76" \
  "Icon-App-76x76@2x 152" \
  "Icon-App-83.5x83.5@2x 167" \
  "Icon-App-1024x1024@1x 1024"
do
  name=$(echo $entry | cut -d' ' -f1)
  size=$(echo $entry | cut -d' ' -f2)
  magick "$TMP" -resize ${size}x${size} "$IOS_ICONSET/${name}.png"
done

rm "$TMP"

echo "✅ App icons generated for Android and iOS."
