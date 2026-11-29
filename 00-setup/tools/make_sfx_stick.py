#!/usr/bin/env python3
"""make_sfx_stick.py <outdir> : smooth, stereo, reverb-treated SFX set for the Stick Story style (synthesized, no downloads).
48 kHz stereo 16-bit, peak -3 dBFS. Names: whoosh, whip, pop, click, tick, sparkle, freeze, marker, riser, boom, boing, womp, error, beam, blip, powerup, roomtone, swoosh_up, thud."""
import numpy as np, wave, sys, os
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(21)
t = lambda d: np.arange(int(SR * d)) / SR
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + ((f / hi) ** 4)) * (1 - 1 / (1 + ((f / max(lo, 1)) ** 4))); return np.fft.irfft(X, len(x))
def env(n, a, d, curve=2.0):
    x = np.linspace(0, 1, n); A = np.clip(x / max(a, 1e-4), 0, 1); D = np.clip((1 - x) / max(d, 1e-4), 0, 1) ** curve; return A * D
IR = rng.standard_normal(int(SR * 0.9)) * np.exp(-np.linspace(0, 7, int(SR * 0.9))); IR = bp(IR, 300, 7000); IR /= np.abs(IR).sum() / 6
def verb(x, mix=0.18):
    y = np.convolve(x, IR)[:len(x) + len(IR) - 1]; x2 = np.r_[x, np.zeros(len(IR) - 1)]; return x2 * (1 - mix) + y * mix
def save(name, x, pan=0.0, width=0.25, mix=0.18):
    x = verb(x, mix); d = int(SR * 0.012 * width)
    L = x * (1 - max(0, pan)); R = np.r_[np.zeros(d), x[:len(x) - d]] * (1 + min(0, pan))
    st = np.stack([L, R], 1); st /= np.abs(st).max() + 1e-9; st *= 0.708
    n = int(0.004 * SR); st[:n] *= np.linspace(0, 1, n)[:, None]; st[-n:] *= np.linspace(1, 0, n)[:, None]
    w = wave.open(f'{out}/{name}.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes()); w.close()
def sweep_noise(d, f0, f1, q=0.6):
    x = rng.standard_normal(int(SR * d)); segs = 24; out_ = np.zeros_like(x); L = len(x) // segs
    for i in range(segs):
        fc = f0 * (f1 / f0) ** (i / (segs - 1)); seg = np.r_[x[max(0, i * L - 400):(i + 1) * L]]; y = bp(seg, fc * (1 - q), fc * (1 + q)); out_[i * L:(i + 1) * L] = y[-L:]
    return out_
# soft whoosh (camera glides) and fast whip (transitions)
x = sweep_noise(0.7, 400, 2600); save('whoosh', x * env(len(x), 0.55, 0.45, 2.5), width=1, mix=0.25)
x = sweep_noise(0.32, 900, 5200, 0.8); save('whip', x * env(len(x), 0.4, 0.6, 3), width=1, mix=0.12)
x = sweep_noise(0.5, 300, 3000); save('swoosh_up', x * env(len(x), 0.7, 0.3, 2), width=0.8)
# pop (UI element appears)
x = t(0.18); f = 380 + 700 * np.exp(-x * 40); ph = 2 * np.pi * np.cumsum(f) / SR; save('pop', np.sin(ph) * np.exp(-x * 28) + 0.2 * np.sin(2 * ph) * np.exp(-x * 40), mix=0.12)
# click / tick (UI, counters)
x = t(0.05); save('click', bp(rng.standard_normal(len(x)), 1500, 7000) * np.exp(-x * 160) + 0.6 * np.sin(2 * np.pi * 2200 * x) * np.exp(-x * 220), mix=0.08)
x = t(0.03); save('tick', np.sin(2 * np.pi * 3100 * x) * np.exp(-x * 260), mix=0.05)
# sparkle (glint)
x = t(1.0); sp = sum(np.sin(2 * np.pi * fr * x + i) * np.exp(-x * (5 + i)) * (x > i * 0.04) for i, fr in enumerate([2637, 3136, 3951, 4699, 5274])); save('sparkle', sp, mix=0.35)
# freeze (camera shutter + air)
x = t(0.5); sh = bp(rng.standard_normal(len(x)), 1200, 8000) * (np.exp(-x * 70) + 0.6 * np.exp(-np.maximum(0, x - 0.06) * 80) * (x > 0.06)); save('freeze', sh + 0.3 * np.sin(2 * np.pi * 180 * x) * np.exp(-x * 30), mix=0.3)
# marker scribble (highlight circle)
x = t(0.45); m = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 9 * x)); save('marker', bp(rng.standard_normal(len(x)), 1800, 6500) * m * env(len(x), 0.1, 0.3), mix=0.1)
# riser (tension into a reveal)
x = t(1.0); f = 200 * 2 ** (x * 3); ph = 2 * np.pi * np.cumsum(f) / SR; save('riser', (0.5 * np.sin(ph) + sweep_noise(1.0, 500, 6000)) * (x / 1.0) ** 2, width=1, mix=0.3)
# boom (cinematic impact)
x = t(2.0); f = 42 + 80 * np.exp(-x * 9); ph = 2 * np.pi * np.cumsum(f) / SR
save('boom', np.sin(ph) * np.exp(-x * 2.6) + 0.5 * bp(rng.standard_normal(len(x)), 60, 1800) * np.exp(-x * 5) + 0.35 * bp(rng.standard_normal(len(x)), 2000, 8000) * np.exp(-x * 30), width=1, mix=0.35)
x = t(0.35); f = 70 + 120 * np.exp(-x * 30); ph = 2 * np.pi * np.cumsum(f) / SR; save('thud', np.sin(ph) * np.exp(-x * 14), mix=0.15)
# boing (cartoon shock)
x = t(0.6); f = 320 + 160 * np.sin(2 * np.pi * 14 * x) * np.exp(-x * 4); ph = 2 * np.pi * np.cumsum(f) / SR; save('boing', np.sin(ph) * np.exp(-x * 5), mix=0.2)
# womp (sad descending)
x = t(1.1); f = 330 * 2 ** (-x * 0.9); ph = 2 * np.pi * np.cumsum(f) / SR; vib = 1 + 0.06 * np.sin(2 * np.pi * 5 * x)
save('womp', (np.sin(ph * vib) + 0.3 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * env(len(x), 0.05, 0.6), mix=0.3)
# error (UI denial)
x = t(0.35); save('error', (np.sign(np.sin(2 * np.pi * 220 * x)) * 0.3 + np.sin(2 * np.pi * 233 * x)) * (np.sin(2 * np.pi * 9 * x) > -0.3) * env(len(x), 0.02, 0.2), mix=0.12)
# beam (light pillar rising)
x = t(1.2); f = 300 * 2 ** (x * 1.6); ph = 2 * np.pi * np.cumsum(f) / SR; save('beam', (np.sin(ph) * 0.4 + 0.25 * np.sin(1.5 * ph) + 0.6 * sweep_noise(1.2, 1500, 7000)) * env(len(x), 0.25, 0.6), width=1, mix=0.35)
# blip (chip flying / data)
x = t(0.12); f = 900 + 1400 * x / 0.12; ph = 2 * np.pi * np.cumsum(f) / SR; save('blip', np.sin(ph) * env(len(x), 0.05, 0.6), mix=0.15)
# power up
x = t(1.2); f = 120 * 2 ** (x * 2.5); ph = 2 * np.pi * np.cumsum(f) / SR; save('powerup', (np.sin(ph) + 0.4 * np.sign(np.sin(ph * 2)) * 0.3) * env(len(x), 0.6, 0.3), width=1, mix=0.3)
# room tone (subtle bed)
x = t(6.0); save('roomtone', bp(rng.standard_normal(len(x)), 80, 900) * 0.6 + 0.05 * np.sin(2 * np.pi * 60 * x), width=1, mix=0.0)
print('stick sfx ok:', sorted(os.listdir(out)))
