#!/usr/bin/env python3
"""mix_stick.py <cues.json> <voice> <sfx_dir> <out.wav> : stereo 48k mix. cues.json = {"duration":s,"cues":[{"t","name","gain","loop"?,"pan"?}],"ticks":[{"t","t2","n","gain"}]}
Voice is ducked-free (SFX are placed under it at the given gains); output normalised to about -16 LUFS-ish peak-safe."""
import json, sys, wave, subprocess, numpy as np
C = json.load(open(sys.argv[1])); vo, sd, out = sys.argv[2:5]; SR = 48000; N = int(C['duration'] * SR)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vo, '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.int16).astype(np.float32).reshape(-1, 2) / 32768; mix = np.zeros((N, 2), np.float32); mix[:min(N, len(v))] += v[:N] * 1.0
cache = {}
def load(n):
    if n not in cache:
        w = wave.open(f'{sd}/{n}.wav'); ch = w.getnchannels(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        cache[n] = a.reshape(-1, ch) if ch == 2 else np.repeat(a[:, None], 2, 1)
    return cache[n]
def put(n, t, db, loop=False, pan=0.0):
    x = load(n); a = max(0, int(t * SR)); g = 10 ** (db / 20)
    if loop: x = np.tile(x, (int(np.ceil((N - a) / len(x))) + 1, 1))
    x = x[:max(0, N - a)] * g; x = x * np.array([1 - max(0, pan), 1 + min(0, pan)]); mix[a:a + len(x)] += x
for c in C['cues']: put(c['name'], c['t'], c['gain'], c.get('loop', False), c.get('pan', 0.0))
for k in C.get('ticks', []):
    for i in range(k['n']): u = i / max(1, k['n'] - 1); put('tick', k['t'] + (k['t2'] - k['t']) * (1 - (1 - u) ** 2), k.get('gain', -24))
fade = int(0.45 * SR); mix[-fade:] *= (np.linspace(1, 0, fade) ** 2)[:, None]
pk = np.abs(mix).max(); mix = mix / pk * 0.89 if pk > 0.89 else mix
w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close(); print('mix ok', C['duration'], 's peak', round(float(pk), 2))
