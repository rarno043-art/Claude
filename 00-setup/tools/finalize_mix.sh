#!/usr/bin/env bash
# usage: finalize_mix.sh <cues.json> <voice> <out_mix.wav>   (run from the pack root) -> stereo mix normalised to -16 LUFS / -1.5 dBTP
set -e; D="$(cd "$(dirname "$0")" && pwd)"; python3 "$D/mix_stick.py" "$1" "$2" "$D/../engine/public/sfx" "$3.tmp.wav"
ffmpeg -v error -y -i "$3.tmp.wav" -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 "$3" && rm -f "$3.tmp.wav" && echo "mix -> $3"
