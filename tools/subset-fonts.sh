#!/usr/bin/env bash
set -euo pipefail
src=node_modules/@fontsource-variable
out=src/assets/fonts
mkdir -p "$out"
sub() { python -m fontTools.subset "$1" --text="$2" --layout-features='*' --flavor=woff2 --output-file="$3"; }
sub "$src/archivo/files/archivo-latin-standard-normal.woff2" "Sri Venkateshwara Trust ABCDEFGHIJKLMNOPQRSTUVWXYZ·-" "$out/archivo-logo.woff2"
sub "$src/anek-kannada/files/anek-kannada-kannada-wght-normal.woff2" "ಕನ್ನಡ ಕ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್ ಭಾಷೆ ಟ್ರಸ್ಟ್" "$out/anek-kn-mini.woff2"
sub "$src/anek-tamil/files/anek-tamil-tamil-wght-normal.woff2" "தமிழ் த ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ் மொழி டிரஸ்ட்" "$out/anek-ta-mini.woff2"
ls -l "$out"
