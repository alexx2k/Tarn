#!/usr/bin/env bash
set -euo pipefail
platform="${1:?Usage: scripts/source-archive.sh android|webos|desktop [output-directory] [git-ref]}"
case "$platform" in android|webos|desktop) ;; *) echo "Unknown platform" >&2; exit 2;; esac
root="$(git rev-parse --show-toplevel)"
cd "$root"
ref="${3:-HEAD}"
commit="$(git rev-parse --verify "$ref^{commit}")"
out="${2:-source-archives}"
mkdir -p "$out"
archive="$out/Tarn-$platform-source.zip"
git archive --format=zip --prefix="Tarn-$platform/" -o "$archive" "$commit" -- "platforms/$platform" shared LICENSE CHANGELOG.md docs/multiplatform.md
echo "$archive"
