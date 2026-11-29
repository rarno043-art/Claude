#!/usr/bin/env bash
# usage (from 00-setup/engine): render_plates.sh <slug> <CompId...>
# Renders heavy static background plates ONCE to transparent PNG at 1.6x (sharp under camera zoom). Output: public/<slug>/plate_<CompId>.png
set -e; SLUG="$1"; shift; mkdir -p "public/$SLUG"
for C in "$@"; do npx remotion still "$C" "public/$SLUG/plate_$C.png" --image-format=png --scale=1.6 --log=error && echo "plate $C ok"; done
