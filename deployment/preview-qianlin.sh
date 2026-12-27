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
