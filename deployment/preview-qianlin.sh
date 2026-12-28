#!/usr/bin/env bash
# Build the approved portfolio for local previews and GitHub Pages.
set -eu
dir=$(cd "$(dirname "$0")" && pwd)
out=${1:?Pass an empty folder path for the preview}
mkdir -p "$out"
if [ -n "$(ls -A "$out")" ]; then
  echo 'Choose an empty output directory.' >&2
  exit 1
fi
zip=${2:-"$out/base.zip"}
if [ ! -f "$zip" ]; then
  curl -fsSL --retry 3 --max-time 180 https://github.com/hjahadjkshdkwjqdho/kay-works/releases/download/v2026.12.07.1/pages-site-mobile.zip -o "$zip"
fi
printf '%s  %s\n' 0d4aee6c3f596100dd988d6b7c6071e3c01063f799ae667c2bc89fa1c7359e16 "$zip" | sha256sum --check
printf '%s  %s\n' 6c4624f3ad2080c971bd3dfae0e992ed0b840f424d17f5faf2bb5e0c791f94bc "$dir/explore-motion.patch" | sha256sum --check
unzip -q "$zip" -d "$out"
if [ "$zip" = "$out/base.zip" ]; then unlink "$zip"; fi
for change in explore-motion qianlin; do
  patch --batch --fuzz=0 -d "$out" -p1 -i "$dir/$change.patch"
done
cp -R "$dir/qianlin/." "$out/"

# Keep the versioned artwork and case layouts. Add optimized display assets
# separately, so no image processing tools are needed on GitHub Actions.
patch --batch --fuzz=0 -d "$out" -p1 -i "$dir/performance.patch"
cp -R "$dir/performance/." "$out/"

# Apply the reviewed cases on top of the optimized home and case loader.
patch --batch --fuzz=0 -d "$out" -p1 -i "$dir/case-interactions.patch"
cp -R "$dir/case-interactions/." "$out/"
patch --batch --fuzz=0 -d "$out" -p1 -i "$dir/smooth-home.patch"
patch --batch --fuzz=0 -d "$out" -p1 -i "$dir/artwork-guard.patch"
patch --batch --fuzz=0 -d "$out" -p1 -i "$dir/visits.patch"
for product in lotion essence cream; do
  test -s "$out/assets/unfinished/$product.svg"
done
for file in "$out"/*.js; do node --check "$file"; done
for file in "$out"/assets/poster-archive/[0-9][0-9].webp; do
  test -s "$out/assets/poster-archive/depth/$(basename "$file")"
done
for key in qianlin chroma near-normal nul-cafe easytone unfinished form-else; do
  test -s "$out/assets/home/$key.webp"
done
test -s "$out/assets/home/poster-cover-motion.mp4"
for key in black-maca glp nmn egt white-tomato meshima creatine; do
  test -s "$out/easytone-fronts/$key.webp"
done
