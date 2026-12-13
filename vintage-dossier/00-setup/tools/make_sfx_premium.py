#!/usr/bin/env python3
"""make_sfx_premium.py <outdir> [--seed N] : "Premium Foley" SFX library, built 100 % in code (no AI generators, no downloads).

Different approach from make_sfx_studio.py: each sound is a small physical model driven by an excitation, then placed in
a small convolved space and "recorded" through a warm mic/preamp chain.
  - modal synthesis (banks of damped resonators with measured-style mode ratios) for typebars, stamps, pins, clocks, flaps
  - Karplus-Strong / waveguide string for the red thread
  - granular friction (filtered grain clouds with a velocity curve) for paper slides and pen strokes
  - shaped-noise + resonant body + debris grains for explosions; Doppler + air absorption for jets, rotors, missiles
  - additive harmonic horn with formant body; FM-chirped gull calls
Every file: 48 kHz stereo float, 28 Hz HPF, nothing harsh in 2-9 kHz (gentle shelving), peak -3 dBFS.
Names follow 00-setup/tools/sfx_prompts.json so import_sfx.py can bring them into engine/public/sfx."""
import os, sys, numpy as np, soundfile as sf
from scipy import signal

SR = 48000
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SEED = int(sys.argv[sys.argv.index('--seed') + 1]) if '--seed' in sys.argv else 2026
rng = np.random.default_rng(SEED)


# ---------- DSP helpers ----------
def sos(kind, f, order=2): return signal.butter(order, f, btype=kind, fs=SR, output='sos')
def lp(x, f, o=2): return signal.sosfilt(sos('lowpass', min(f, SR / 2 - 100), o), x, axis=0)
def hp(x, f, o=2): return signal.sosfilt(sos('highpass', f, o), x, axis=0)
def bp(x, a, b, o=2): return signal.sosfilt(sos('bandpass', [a, b], o), x, axis=0)
def n_(d): return int(SR * d)
def t_(d): return np.arange(n_(d)) / SR
def noise(n): return rng.standard_normal(n)
def norm(x): return x / (np.abs(x).max() + 1e-12)
def sat(x, k=1.6): return np.tanh(k * x) / np.tanh(k)


def peq(x, f0, gain_db, q=0.9):
    """RBJ peaking EQ"""
    A = 10 ** (gain_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]
    return signal.lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0)


def shelf(x, f0, gain_db, high=True):
    A = 10 ** (gain_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / 2 * np.sqrt(2); c = np.cos(w); s = 2 * np.sqrt(A) * al
    if high:
        b = [A * ((A + 1) + (A - 1) * c + s), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - s)]
        a = [(A + 1) - (A - 1) * c + s, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - s]
    else:
        b = [A * ((A + 1) - (A - 1) * c + s), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - s)]
        a = [(A + 1) + (A - 1) * c + s, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - s]
    return signal.lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0)


def modal(n, modes, exc=None):
    """modes: list of (freq, decay_s, amp). Excitation convolved with the resonator bank (impulse response sum)."""
    t = np.arange(n) / SR; ir = np.zeros(n)
    for f, d, a in modes:
        if f < SR / 2 - 200: ir += a * np.sin(2 * np.pi * f * t + rng.random() * 0.3) * np.exp(-t / d)
    if exc is None: return ir
    return signal.fftconvolve(exc, ir)[:n]


def click(dur=0.002, bright=6000):
    e = noise(n_(dur)) * np.hanning(n_(dur)); return lp(e, bright)


def grains(n, rate, dur_ms, band, env, jitter=0.6, amp_var=0.5):
    """granular friction: grains (short filtered noise bursts) scattered by a rate curve"""
    out = np.zeros(n); g = n_(dur_ms / 1000); win = np.hanning(g); pos = 0.0
    rate = np.broadcast_to(rate, (n,))
    while True:
        r = max(rate[min(int(pos), n - 1)], 1.0); pos += SR / r * (1 + jitter * (rng.random() - 0.5))
        p = int(pos)
        if p + g >= n: break
        lo, hi = band; f0 = lo * (hi / lo) ** rng.random()
        gr = bp(noise(g), f0 * 0.75, min(f0 * 1.33, SR / 2 - 500)) * win
        out[p:p + g] += gr * (1 - amp_var * rng.random()) * env[p]
    return out


def karplus(f, dur, damp=0.996, bright=0.5, pluck_pos=0.2):
    N = int(SR / f); buf = noise(N) * np.hanning(N) ** 0.3
    buf = buf - np.roll(buf, int(N * pluck_pos))  # pluck-position comb
    out = np.zeros(n_(dur)); y = buf.copy(); i = 0
    for k in range(len(out)):
        out[k] = y[i]; j = (i + 1) % N
        y[i] = damp * ((1 - bright) * 0.5 * (y[i] + y[j]) + bright * y[i]); i = j
    return out


def make_ir(rt, pre=0.006, bright=6500, er=True, seed=1):
    r = np.random.default_rng(seed); n = n_(rt * 1.4 + pre); t = np.arange(n) / SR; ir = np.zeros((n, 2))
    for ch in range(2):
        nz = r.standard_normal(n) * np.exp(-6.9 * t / rt) * (t > pre)
        nz = lp(nz, bright); dark = lp(nz, bright * 0.3); w = np.clip(t / rt, 0, 1) ** 0.7; nz = nz * (1 - w) + dark * w * 1.6
        if er:
            for k in range(8):
                d = n_(pre + 0.002 + r.random() * 0.025); nz[d] += (0.7 - k * 0.07) * r.choice([-1, 1])
        ir[:, ch] = nz
    return ir / np.sqrt((ir ** 2).sum(0)).max()


DESK = make_ir(0.22, pre=0.003, bright=7000, seed=11)   # small study room, wooden desk
OFFICE = make_ir(0.5, pre=0.008, bright=5500, seed=12)
OUTSIDE = make_ir(1.6, pre=0.06, bright=3000, er=False, seed=13)
HARBOUR = make_ir(2.6, pre=0.09, bright=2600, er=False, seed=14)


def space(x, ir, wet):
    st = np.stack([x, x], 1) if x.ndim == 1 else x
    y = np.stack([signal.fftconvolve(st[:, c], ir[:, c])[:len(st)] for c in range(2)], 1)
    y *= np.sqrt((st ** 2).mean() / max(1e-15, (y ** 2).mean()))
    return st * (1 - wet) + y * wet


def pan(x, p):
    x = x if x.ndim == 1 else x.mean(1); p = np.broadcast_to(p, x.shape); a = (np.clip(p, -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], 1)


def width(x, ms=7, amt=0.25):
    x = x if x.ndim == 1 else x.mean(1); d = n_(ms / 1000); r = np.concatenate([np.zeros(d), x[:-d]])
    return np.stack([x * (1 - amt) + amt * lp(r, 5000), x * (1 - amt) - amt * lp(r, 5000) * 0.6 + amt * 0.4 * x], 1)


def doppler(x, path_x, dist=30.0, c=343.0):
    """moving source on a line at closest distance `dist`; returns stereo with delay-Doppler, 1/r gain, air absorption, pan"""
    n = len(x); t = np.arange(n) / SR; px = np.interp(t, np.linspace(0, t[-1], len(path_x)), path_x)
    r = np.sqrt(px ** 2 + dist ** 2); delay = r / c; src_t = t - (delay - delay.min())
    y = np.interp(src_t * SR, np.arange(n), x, left=0, right=0)
    g = dist / r; y = y * g
    far = lp(y, 900); mix = np.clip((r - dist) / (4 * dist), 0, 1)  # air absorption: far = darker
    y = y * (1 - mix) + far * mix
    return pan(y, np.clip(px / (2.5 * dist), -0.9, 0.9))


def mic(x, warmth=2.0, air_cut=-3.5, drive=1.3):
    """'recording chain': proximity warmth, gentle 2-9 kHz taming, preamp saturation"""
    x = shelf(x, 160, warmth, high=False); x = peq(x, 4200, air_cut, 0.7); x = shelf(x, 9000, -4, high=True)
    return sat(x * 0.9, drive)


def fade(x, a=0.0015, b=0.015):
    n = len(x); fa, fb = min(n_(a), n // 4), min(n_(b), n // 3); e = np.ones(n)
    e[:fa] = np.linspace(0, 1, fa); e[n - fb:] = np.linspace(1, 0, fb) ** 2
    return x * (e[:, None] if x.ndim == 2 else e)


made = []
def save(name, x, sec=None, peak_db=-3.0):
    x = x if x.ndim == 2 else np.stack([x, x], 1)
    if sec: x = x[:n_(sec)] if len(x) > n_(sec) else np.concatenate([x, np.zeros((n_(sec) - len(x), 2))])
    x = hp(x, 28); x = fade(x); x = x / (np.abs(x).max() + 1e-12) * 10 ** (peak_db / 20)
    sf.write(os.path.join(OUT, name + '.wav'), x.astype(np.float32), SR, subtype='FLOAT'); made.append(name)


# ---------- FOLEY: desk ----------
def typekey(v):
    n = n_(0.32); x = np.zeros(n)
    # 1 finger on key top (soft thud), 2 typebar strike on platen (bright modal clack), 3 carriage escapement (tiny tick)
    thud = modal(n, [(140 + 25 * v, 0.03, 1.0), (310, 0.02, 0.5)], np.hanning(n_(0.004)) * 0.9)
    bar_t = n_(0.014 + 0.004 * v)
    fb = 1900 + 260 * v + rng.normal(0, 60)
    bar = modal(n - bar_t, [(fb, 0.012, 1), (fb * 1.47, 0.008, 0.6), (fb * 2.31, 0.005, 0.35), (620 + 40 * v, 0.03, 0.45), (230, 0.04, 0.18)],
                click(0.0015, 7000))
    x += thud * 0.22; x[bar_t:] += bar * (1.3 + 0.1 * v)
    esc_t = n_(0.05 + 0.006 * v); esc = modal(n - esc_t, [(3100 + 300 * v, 0.004, 1), (1250, 0.01, 0.4)], click(0.001))
    x[esc_t:] += esc * 0.18
    x = lp(x, 7500 - 600 * v)
    return mic(space(x, DESK, 0.16), warmth=2.5, drive=1.2)

for v in range(4): save(f'key{v}', typekey(v), 0.3)


def carriage():
    n = n_(1.25); x = np.zeros(n)
    # ratchet: 9 accelerating pawl clicks, then the return slide (friction) and a soft small bell (inharmonic, damped)
    tt = np.cumsum(np.linspace(0.045, 0.022, 9));
    for i, tk in enumerate(tt):
        p = n_(tk); c = modal(n - p, [(2300 + 50 * i, 0.006, 1), (900, 0.015, 0.5)], click(0.001, 6000)); x[p:] += c * 0.35
    s0 = n_(0.05); s1 = n_(0.42); env = np.zeros(n); env[s0:s1] = np.sin(np.linspace(0, np.pi, s1 - s0)) ** 1.5
    x += bp(noise(n), 300, 2200) * env * 0.12
    stop = n_(0.43); x[stop:] += modal(n - stop, [(180, 0.06, 1), (410, 0.04, 0.6)], np.hanning(n_(0.005))) * 0.7
    bell_t = n_(0.47); bf = 2350
    bell = modal(n - bell_t, [(bf, 0.55, 1), (bf * 2.76, 0.2, 0.35), (bf * 5.4, 0.08, 0.12), (bf * 0.5, 0.3, 0.15)], click(0.0008, 9000))
    x[bell_t:] += lp(bell, 6000) * 0.32
    return mic(space(x, DESK, 0.2))

save('carriage', carriage(), 1.2)


def flap(v):
    n = n_(0.25); x = np.zeros(n)
    # card leaves its catch (light tick) then slaps the stop (plastic modal clack) + a small air puff
    rel = modal(n, [(2600 + 150 * v, 0.003, 1), (1300, 0.006, 0.4)], click(0.0008, 4500)); x += rel * 0.15
    hit_t = n_(0.022 + 0.006 * v)
    f0 = 1150 + 140 * v
    hit = modal(n - hit_t, [(f0, 0.018, 1), (f0 * 1.8, 0.01, 0.5), (f0 * 2.9, 0.006, 0.25), (420 + 30 * v, 0.03, 0.6)], click(0.0012, 6500))
    x[hit_t:] += hit
    puff = lp(noise(n), 1800) * np.exp(-np.arange(n) / n_(0.012)) * 0.15; x += np.roll(puff, hit_t)
    return mic(space(x, DESK, 0.12), warmth=1.5, drive=1.15)

for v in range(3): save(f'flap{v}', flap(v), 0.25)


def paper():
    n = n_(0.85); t = np.arange(n) / SR
    vel = np.interp(t, [0, 0.05, 0.35, 0.6, 0.85], [0, 1, 0.8, 0.15, 0])     # slide speed
    env = vel ** 1.2
    fr = grains(n, 1800 * vel + 50, 6, (600, 3800), env, amp_var=0.7)          # paper fibre friction
    body = bp(noise(n), 250, 1200) * env * 0.35                                        # air / soft swish body
    x = fr * 0.9 + body
    land = n_(0.58); x[land:] += modal(n - land, [(120, 0.05, 1), (260, 0.03, 0.5), (900, 0.01, 0.2)], np.hanning(n_(0.01))) * 0.025
    st = pan(x, np.interp(t, [0, 0.6], [-0.35, 0.1]))
    return mic(space(st, DESK, 0.18), warmth=2.5)

save('paper', paper(), 0.8)


def pen():
    n = n_(0.72); t = np.arange(n) / SR
    # a circle: speed varies with curvature (two slowdowns), felt tip = soft mid grains, paper tooth = sparse grains
    speed = 0.55 + 0.45 * np.abs(np.sin(2 * np.pi * t / 0.33)); env = np.interp(t, [0, 0.03, 0.62, 0.7], [0, 1, 0.9, 0]) * speed
    felt = grains(n, 2600 * speed, 4, (600, 2200), env, amp_var=0.6)
    tooth = grains(n, 260 * speed, 2, (1200, 3200), env, amp_var=0.9) * 0.3
    body = bp(noise(n), 200, 800) * env * 0.4
    x = felt + tooth + body
    st = pan(x, 0.25 * np.sin(2 * np.pi * t / 0.33))
    return mic(space(st, DESK, 0.12), warmth=2.0, air_cut=-5)

save('pen', pen(), 0.7)


def string_():
    n = n_(0.62); x = np.zeros(n)
    pull = n_(0.12); env = np.linspace(0, 1, pull) ** 2
    x[:pull] += grains(pull, 900, 5, (500, 2000), env) * 0.35                   # thread sliding through fingers
    tw = karplus(196.0, 0.5, damp=0.9935, bright=0.25, pluck_pos=0.13)          # taut red thread: soft low twang
    tw += 0.35 * karplus(294.5, 0.5, damp=0.992, bright=0.2)                    # slight second string (pin side)
    x[pull:pull + len(tw)] += lp(tw, 2000)[:n - pull] * 0.9
    x[pull:] += modal(n - pull, [(1900, 0.004, 1)], click(0.0008, 4000)) * 0.08        # snap against the pin
    return mic(space(x, DESK, 0.18), warmth=2.0)

save('string', string_(), 0.6)


def stamp():
    n = n_(0.95); x = np.zeros(n)
    # rubber pad hits paper on wood: low body thump (desk modes) + rubber squash (lp noise) + handle wood knock
    hit = np.hanning(n_(0.006))
    desk = modal(n, [(78, 0.12, 1), (132, 0.09, 0.8), (205, 0.06, 0.55), (340, 0.04, 0.35), (610, 0.02, 0.2)], hit)
    squash = lp(noise(n), 900) * np.exp(-np.arange(n) / n_(0.02)) * 0.4
    knock = modal(n, [(980, 0.015, 1), (1700, 0.008, 0.4)], click(0.001, 4000)) * 0.15
    x = desk + squash + knock
    lift = n_(0.42); x[lift:] += lp(noise(n - lift), 1500) * np.exp(-np.arange(n - lift) / n_(0.03)) * 0.05  # pad lifting off
    return mic(space(sat(x * 1.4, 1.8), OFFICE, 0.14), warmth=3.0, drive=1.5)

save('stamp', stamp(), 0.9)


def pin():
    n = n_(0.3)
    push = grains(n_(0.06), 900, 3, (700, 2500), np.linspace(0.2, 1, n_(0.06)))   # point entering cork
    x = np.zeros(n); x[:len(push)] += push * 0.3
    seat = n_(0.06); x[seat:] += modal(n - seat, [(1450, 0.01, 1), (2900, 0.005, 0.4), (520, 0.02, 0.5)], click(0.001, 5000))
    return mic(space(x, DESK, 0.12))

save('pin', pin(), 0.3)


def tick():
    n = n_(0.15)
    x = modal(n, [(1650, 0.008, 1), (3300, 0.004, 0.3), (600, 0.015, 0.5)], click(0.0007, 6000))
    return mic(space(x, DESK, 0.1), warmth=1.5, drive=1.1)

save('tick', tick(), 0.15)


def clock():
    n = n_(0.22)
    # pendulum clock escapement: two close clicks + wooden case resonance
    x = modal(n, [(1150, 0.012, 1), (2350, 0.006, 0.45), (370, 0.05, 0.6), (190, 0.07, 0.4)], click(0.001, 5000))
    d = n_(0.009); x[d:] += 0.45 * modal(n - d, [(1380, 0.008, 1), (310, 0.04, 0.5)], click(0.0008, 5000))
    return mic(space(x, OFFICE, 0.2), warmth=2.0)

save('clock', clock(), 0.2)


def ink():
    n = n_(1.2); t = np.arange(n) / SR
    env = np.interp(t, [0, 0.35, 0.8, 1.2], [0, 1, 0.55, 0]) ** 1.5
    # wet bloom: slowly opening low-pass sweep over pink-ish noise + a few liquid micro-bubbles
    nz = lp(noise(n), 3000); f, tt, Z = signal.stft(nz, SR, nperseg=2048, noverlap=1536)
    cut = np.interp(np.linspace(0, 1, Z.shape[1]), [0, 0.4, 1], [180, 1100, 400])
    m = 1 / (1 + (f[:, None] / cut[None, :]) ** 4); _, y = signal.istft(Z * m, SR, nperseg=2048, noverlap=1536)
    y = np.pad(y[:n], (0, max(0, n - len(y)))) * env
    for k in range(7):
        p = n_(0.1 + rng.random() * 0.8); f0 = 500 + rng.random() * 500; seg = n_(0.03)
        if p + seg < n: y[p:p + seg] += 0.08 * np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f0 * 1.6, seg)) / SR) * np.hanning(seg)
    return mic(space(width(y, 11, 0.35), DESK, 0.3), warmth=2.0)

save('ink', ink(), 1.2)


# ---------- BIG: hits ----------
def explosion(dur, size, dist, debris=True, space_ir=OUTSIDE, wet=0.35):
    n = n_(dur); t = np.arange(n) / SR
    # blast: shaped noise burst whose bandwidth collapses (close = bright crack, far = muffled), sub body, rumble tail, debris
    crack = lp(noise(n), 5000 / dist) * np.exp(-t / 0.035)
    body_e = np.exp(-t / (0.35 * size)); body = lp(noise(n), 260) * body_e * 2.4
    sub = np.sin(2 * np.pi * np.cumsum(55 * np.exp(-t / 0.4) + 28) / SR) * np.exp(-t / (0.5 * size)) * 1.3
    rumble = lp(noise(n), 140) * np.interp(t, [0, 0.15, dur * 0.6, dur], [0, 1, 0.35, 0]) * 1.6
    mid = bp(noise(n), 250, 1600) * np.exp(-t / (0.18 * size)) * 0.9 / dist ** 0.5
    x = crack * (1.2 / dist) + mid + body + sub + rumble
    if debris:
        dn = int(30 * size);
        for k in range(dn):
            p = n_(0.25 + rng.random() * dur * 0.55); g = n_(0.004 + rng.random() * 0.01)
            if p + g < n: x[p:p + g] += bp(noise(g), 700, 2600) * np.hanning(g) * 0.15 * np.exp(-p / SR / (dur * 0.4))
    st = width(sat(x * 0.9, 1.6), 13, 0.3)
    return mic(space(st, space_ir, wet), warmth=3.0, air_cut=-4, drive=1.4)

save('impact', explosion(3.6, 1.4, 1.0), 3.5)
save('boom', explosion(3.1, 1.1, 3.0, debris=False, wet=0.5), 3.0)
save('burst', explosion(1.6, 0.45, 2.0, wet=0.3), 1.5)


def sub():
    n = n_(1.85); t = np.arange(n) / SR
    f = 62 * np.exp(-t / 0.35) + 31
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.55)
    x += 0.25 * lp(noise(n), 120) * np.exp(-t / 0.2)
    x += 0.15 * np.roll(modal(n, [(95, 0.08, 1), (160, 0.05, 0.5)], np.hanning(n_(0.004))), 0)
    return mic(width(sat(x, 1.8), 9, 0.15), warmth=1.0, drive=1.6)

save('sub', sub(), 1.8)


# ---------- VEHICLES & NATURE ----------
def jet():
    n = n_(3.3); t = np.arange(n) / SR
    # turbofan: broadband roar (low + mid) + blade-pass whine (harmonic stack) + crackle at the back; then Doppler fly-by
    roar = lp(noise(n), 1200) * 1.0 + bp(noise(n), 300, 2400) * 0.5
    whine = sum(np.sin(2 * np.pi * (1300 * k) * t + rng.random()) / k for k in (1, 2, 3)) * 0.08
    crackle = grains(n, 140, 3, (300, 1500), np.ones(n), amp_var=0.9) * 0.4
    src = sat(roar + whine + crackle, 1.3)
    st = doppler(src, np.linspace(-260, 260, 50), dist=60)
    env = np.interp(t, [0, 0.4, 3.0, 3.3], [0, 1, 1, 0])[:, None]
    return mic(space(st * env, OUTSIDE, 0.3), warmth=2.5, air_cut=-4.5)

save('jet', jet(), 3.2)


def missile():
    n = n_(1.7); t = np.arange(n) / SR
    ign = lp(noise(n), 2500) * np.exp(-t / 0.05) * 1.3                              # ignition pop
    motor = (lp(noise(n), 1800) + 0.4 * bp(noise(n), 500, 1500)) * np.interp(t, [0, 0.05, 1.7], [0, 1, 0.8])
    src = sat(ign + motor, 1.5)
    st = doppler(src, np.linspace(-20, 340, 40), dist=18)
    env = np.interp(t, [0, 0.02, 1.4, 1.7], [0, 1, 0.6, 0])[:, None]
    return mic(space(st * env, OUTSIDE, 0.28), warmth=2.0, air_cut=-4.5)

save('missile', missile(), 1.6)


def rotor():
    n = n_(3.3); t = np.arange(n) / SR
    bpf = 18.5                                                                         # blade-pass ~ 4 blades x 4.6 Hz
    phase = (t * bpf) % 1.0; slap = np.exp(-phase / 0.06)                              # blade-vortex "thwop"
    thwop = lp(noise(n), 700) * slap * 1.4 + np.sin(2 * np.pi * bpf * t) * 0.3
    turb = lp(noise(n), 2200) * 0.25 + np.sin(2 * np.pi * 410 * t) * 0.03              # turbine + tail rotor hint
    st = doppler(sat(thwop + turb, 1.3), np.linspace(-150, 150, 50), dist=45)
    env = np.interp(t, [0, 0.5, 2.8, 3.3], [0, 1, 1, 0])[:, None]
    return mic(space(st * env, OUTSIDE, 0.25), warmth=3.0, air_cut=-4)

save('rotor', rotor(), 3.2)


def horn():
    n = n_(2.9); t = np.arange(n) / SR
    f0 = 92 * (1 + 0.004 * np.sin(2 * np.pi * 4.2 * t))                               # big ship whistle: low, rich, slight wobble
    env = np.interp(t, [0, 0.18, 2.0, 2.5, 2.9], [0, 1, 0.95, 0.0, 0])
    ph = 2 * np.pi * np.cumsum(f0) / SR
    x = sum((1 / k ** 0.9) * np.sin(k * ph + rng.random()) for k in range(1, 16))
    x = peq(peq(x, 380, 6, 1.4), 820, 4, 1.8)                                          # pipe formants
    x = lp(sat(x * 0.6, 1.4), 2200) * env + lp(noise(n), 600) * env * 0.04
    return mic(space(width(x, 15, 0.3), HARBOUR, 0.55), warmth=2.0, air_cut=-5)

save('horn', horn(), 2.8)


def gull():
    n = n_(1.35); x = np.zeros(n)
    for k, (st, du, f0, p) in enumerate([(0.05, 0.28, 1700, -0.4), (0.42, 0.22, 1950, -0.3), (0.78, 0.34, 1600, 0.35)]):
        m = n_(du); tt = np.arange(m) / SR
        f = f0 * (1 + 0.35 * np.sin(np.pi * tt / du)) * (1 - 0.25 * tt / du)            # rising-falling "kyaa"
        car = np.sin(2 * np.pi * np.cumsum(f) / SR + 1.6 * np.sin(2 * np.pi * np.cumsum(f * 0.5) / SR))
        e = np.sin(np.pi * np.clip(tt / du, 0, 1)) ** 0.7 * (1 + 0.3 * np.sin(2 * np.pi * 38 * tt))
        c = lp(car * e, 4200) * 0.5; c = pan(c, p)
        a = n_(st); x_ = np.zeros((n, 2)); x_[a:a + m] += c[:n - a]
        x = x_ if np.ndim(x) == 1 else x + x_
    return mic(space(x, HARBOUR, 0.35), warmth=0.5, air_cut=-5)

save('gull', gull(), 1.3)


# ---------- added for baker-street-1971: car arriving / leaving, door latch rattle ----------
def car(arrive=True):
    n = n_(3.0); t = np.arange(n) / SR
    rpm = np.interp(t, [0, 1.2, 1.6, 3.0], [32, 26, 18, 18]) if arrive else np.interp(t, [0, 0.4, 1.6, 3.0], [16, 26, 38, 40])
    ph = 2 * np.pi * np.cumsum(rpm) / SR
    eng = sum(np.sin(k * ph + rng.random()) / k for k in (1, 2, 3, 4, 6)) * 0.6       # 4-cyl engine: firing harmonics
    eng = sat(lp(eng, 900) * (1 + 0.3 * np.sin(ph * 0.5)), 1.4)
    tyre = lp(noise(n), 1400) * 0.35                                                    # tyres on wet road
    hiss = bp(noise(n), 400, 2500) * 0.25                                               # wet spray
    env = np.interp(t, [0, 0.3, 1.5, 2.2, 3.0], [0, 0.9, 1, 0.5, 0.2]) if arrive else np.interp(t, [0, 0.4, 1.4, 3.0], [0.4, 1, 0.8, 0])
    x = (eng + tyre + hiss * env) * env
    path = np.linspace(-120, 0, 30) if arrive else np.linspace(0, 160, 30)
    st = doppler(x, path, dist=12)
    return mic(space(st, OUTSIDE, 0.25), warmth=2.5, air_cut=-5)

save('car', car(True), 2.9)
save('car2', car(False), 2.9)

def latch():
    n = n_(0.8); x = np.zeros(n)
    # brass handle tried 3 times: lever click + door rattling in its frame against the lock bolt
    for k, tk in enumerate([0.02, 0.24, 0.47]):
        p = n_(tk); g = 1 - 0.15 * k
        x[p:] += modal(n - p, [(1350 + 60 * k, 0.012, 1), (2650, 0.006, 0.35), (520, 0.03, 0.5)], click(0.001, 5000)) * 0.45 * g
        q = p + n_(0.05); x[q:] += modal(n - q, [(160, 0.05, 1), (300, 0.04, 0.6), (780, 0.015, 0.3)], np.hanning(n_(0.006))) * 0.25 * g
    return mic(space(x, OFFICE, 0.25), warmth=2.0)

save('latch', latch(), 0.8)
print('extra:', 'car car2 latch')

print('premium foley library built:', len(made), 'files ->', OUT)
print(' '.join(made))
