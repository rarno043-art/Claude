#!/usr/bin/env bash
# Stick Story - one-command setup. Run from the pack root:  bash 00-setup/setup.sh   (idempotent; CPU-only is fine)
set -u; ROOT="$(cd "$(dirname "$0")/.." && pwd)"; S="$ROOT/00-setup"; E="$S/engine"; cd "$ROOT"; fail=0
say() { printf "\n== %s\n" "$*"; }; need() { command -v "$1" >/dev/null 2>&1; }
say "1/8 system tools"
SUDO=""; [ "$(id -u)" != "0" ] && need sudo && SUDO="sudo"
if ! need ffmpeg && need apt-get; then $SUDO apt-get update -qq && $SUDO apt-get install -y -qq ffmpeg >/dev/null; fi
if ! need ffmpeg && need brew; then brew install ffmpeg; fi
for c in node npm python3 ffmpeg ffprobe; do need $c && echo "ok $c" || { echo "MISSING $c"; fail=1; }; done
NODEV=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0); [ "$NODEV" -ge 18 ] || { echo "Node >= 18 required"; fail=1; }
say "2/8 python libs (numpy, pillow, pocketsphinx aligner)"
PIPF=""; python3 -m pip install --help 2>/dev/null | grep -q break-system-packages && PIPF="--break-system-packages"
python3 -c "import numpy, PIL" 2>/dev/null || python3 -m pip install -q $PIPF numpy pillow
python3 -c "import pocketsphinx" 2>/dev/null || python3 -m pip install -q $PIPF pocketsphinx || echo "WARN aligner missing -> silence-based timing fallback"
say "3/8 engine (Remotion + fonts, pinned)"
( cd "$E" && npm install --no-audit --no-fund --loglevel=error ) || fail=1
say "4/8 SFX library (synthesized, stereo, no downloads)"
python3 "$S/tools/make_sfx_stick.py" "$E/public/sfx" | tail -1
say "5/8 optional offline voice (Kokoro TTS) - only used if the viewer asks Claude to voice the script"
KD="$ROOT/01-assets/tts"; mkdir -p "$KD"
if [ ! -s "$KD/kokoro-v1.0.int8.onnx" ]; then for f in kokoro-v1.0.int8.onnx voices-v1.0.bin; do curl -sSL -m 300 -o "$KD/$f" "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f" || true; done; fi
python3 -c "import kokoro_onnx" 2>/dev/null || python3 -m pip install -q $PIPF kokoro-onnx soundfile 2>/dev/null || true
python3 -c "import kokoro_onnx" 2>/dev/null && [ -s "$KD/kokoro-v1.0.int8.onnx" ] && echo "ok kokoro TTS" || echo "WARN Kokoro TTS unavailable (viewer must supply the voiceover)"
say "6/8 environment report"
bash "$S/tools/env_report.sh" "$ROOT/ENV-REPORT.md" >/dev/null && sed -n '1,12p' "$ROOT/ENV-REPORT.md"
say "7/8 world basemap (for map scenes)"
bash "$S/tools/fetch_basemap.sh" 2010 "$ROOT/01-assets/maps" || echo "WARN basemap host unreachable -> maps drawn from user-supplied map image"
say "8/8 self-test (typecheck, still, 2-second render, speed)"
cd "$E"; npx tsc -p . || fail=1
npx remotion still SelfTest "$ROOT/99-exports/selftest.jpg" --frame=90 --log=error && echo "still -> 99-exports/selftest.jpg" || fail=1
t0=$(date +%s); npx remotion render SelfTest "$ROOT/99-exports/selftest.mp4" --frames=0-59 --concurrency=$(nproc 2>/dev/null || echo 2) --log=error || fail=1; t1=$(date +%s)
SPF=$(python3 -c "print(round(($t1-$t0)/60,3))"); echo "render speed ~${SPF}s/frame (incl. bundling); rich scenes are ~2x slower -> 10-min video ~ $(python3 -c "print(round($SPF*2*18000/60))") min"
echo "render_s_per_frame=$SPF" >> "$ROOT/ENV-REPORT.md"
[ $fail = 0 ] && { echo "SETUP OK" | tee "$ROOT/00-setup/SETUP-OK"; } || echo "SETUP FINISHED WITH ERRORS (see above)"
