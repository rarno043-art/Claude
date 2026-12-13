#!/usr/bin/env python3
"""Builds engine/src/videos/baker-street-1971/timeline.json from words.json (voice = clock)."""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(f'{H}/words.json')); W = W['words'] if isinstance(W, dict) else W
def w(word, n=1):  # n-th occurrence start time
    k = 0
    for x in W:
        if x['word'].lower().strip('.,') == word.lower():
            k += 1
            if k == n: return round(x['start'], 3)
    raise KeyError(word)
DUR = round(W[-1]['end'] + 1.1, 2)
ev = {}
def typ(k, t, text, cps=22): ev[k] = {'kind': 'type', 't': round(t, 3), 'cps': cps, 'text': text}
def roll(k, t, t2, a, b): ev[k] = {'kind': 'roll', 't': round(t, 3), 't2': round(t2, 3), 'from': a, 'to': b}
# S1 radio opener
typ('L_d1', w('saturday') + 0.05, 'SATURDAY', 12)
typ('L_d2', w('eleventh'), '11 SEPTEMBER', 12)
typ('L_d3', w('nineteen') + 0.1, '1971', 8)
# S2 Wimpole Street
typ('L_wim', w('wimpole'), 'WIMPOLE STREET · LONDON', 22)
typ('L_ro', w('robert') + 0.2, 'R. ROWLANDS · 5TH FLOOR', 24)
# S3 plan
typ('L_pv', w('vault') - 0.15, 'LLOYDS BANK', 22)
typ('L_pw', w('they') + 0.6, 'WIMPOLE ST', 22)
roll('R_dist', w('half'), w('away') + 0.3, 0, 800)
# S4 cross-section
typ('L_x1', w('tunnel') - 0.2, 'SECTION A-A · LOOKING NORTH', 30)
roll('R_ft', w('forty'), w('long'), 0, 40)
typ('L_bank', w('lloyds'), 'LLOYDS BANK · VAULT', 26)
typ('L_addr', w('baker', 1), 'BAKER STREET · MARYLEBONE', 28)
# S5 rooftop
typ('L_look', w('lookout'), 'LOOKOUT · ROOFTOP', 22)
typ('L_wt', w('walkie-talkie'), 'WALKIE-TALKIE', 24)
# S6 police + record
typ('L_rr', w('rowlands', 2) + 0.15, 'ROBERT ROWLANDS · RADIO AMATEUR', 30)
typ('L_log', w('police', 1) - 0.1, 'REPORT: BANK RAID HEARD ON RADIO', 30)
typ('L_nb', w('believe') + 0.05, 'NOT BELIEVED', 20)
typ('L_rec', w('record') + 0.15, 'RECORDING', 20)
# S7 banks
typ('L_bk', w('seven') - 0.4, 'BANKS CHECKED', 22)
roll('R_banks', w('seven'), w('banks') + 0.2, 0, 750)
# S8 the door
typ('L_c', w('they', 3) + 0.05, '185 BAKER STREET · NIGHT', 26)
typ('L_lock', w('locked', 1), 'LOCKED', 14)
# S9 vault
typ('L_v', w('behind') + 0.3, 'SAFE-DEPOSIT VAULT', 24)
roll('R_box', w('two'), w('boxes') + 0.1, 0, 268)
# S10 money + files
typ('L_taken', w('most') + 0.05, 'TAKEN: £1.25M - £3M (EST.)', 30)
typ('L_found', w('never') + 0.05, 'RECOVERED: £231,000', 28)
typ('L_file', w('files') + 0.1, 'BAKER STREET · 1971', 26)
# S11 ending: no typing (pen only)
T = {
  'radio_land': w('nineteen') + 0.45, 'whipA': w('in') - 0.15, 'carA': w('instead') - 0.4, 'redRings': w('hears'),
  'plan': w('they', 1) - 0.08, 'route': w('half'),
  'xsec': w('gang') - 0.25, 'dig0': w('tunnel'), 'dig1': w('long') + 0.25, 'sac': w('leather'), 'chk': w('chicken'), 'bank': w('lloyds'),
  'roof': w('lookout') - 0.35, 'wt': w('walkie-talkie'), 'bus': w('lookout') + 0.1,
  'desk6': w('rowlands', 2) - 0.25, 'log': w('police', 1) - 0.35, 'strike': w('not'), 'rec': w('record'),
  'london': w('within') - 0.15, 'clock0': w('within'), 'clock1': w('officers') + 0.5, 'pins0': w('checking') - 0.3,
  'whipC': w('they', 3) - 0.25, 'carIn': w('they', 3), 'try': w('tried'), 'locked': w('locked', 1), 'away': w('walked'),
  'vault': w('behind') - 0.08, 'flip0': w('two'), 'flip1': w('emptied') + 0.1,
  'money': w('most') - 0.2, 'folder': w('files') - 0.1, 'string': w('sealed'), 'stamp': w('seventy-one', 2),
  'end': w('one', 1) - 0.2, 'heard': w('heard'), 'lockedEnd': w('locked', 2), 'truth': w('truth'),
}
T = {k: round(v, 3) for k, v in T.items()}
sfx = []
def fx(n, t, g=-20, **kw): sfx.append({'name': n, 't': round(t, 3), 'gain': g, **kw})
# radio dial detents while the needle sweeps
t = 0.25
while t < T['radio_land'] - 0.1: fx('tick', t, -22); t += 0.14
fx('pin', T['radio_land'], -18)
# A: rings drawn from the aerial, passing car
fx('pen', w('radio') + 0.05, -22); fx('pen', T['redRings'], -20); fx('car', T['carA'], -22)
# plan: streets ink in, pins, route
fx('paper', T['plan'] + 0.05, -22); fx('pen', T['plan'] + 0.15, -20); fx('pen', T['plan'] + 0.75, -21)
fx('pin', w('vault') - 0.15, -18); fx('pin', w('they') + 0.6, -18); fx('pen', T['route'], -19)
# cross-section
fx('paper', T['xsec'], -20); fx('pen', T['xsec'] + 0.25, -21); fx('pen', T['dig0'], -19); fx('pen', T['dig0'] + 0.8, -21)
fx('ink', T['bank'] + 0.1, -18); fx('pen', T['sac'] + 0.05, -21); fx('pen', T['chk'] + 0.05, -21)
# rooftop: walkie rings, bus passing
fx('pen', T['wt'], -21); fx('car', T['bus'], -24)
# desk 6
fx('paper', T['desk6'], -20); fx('paper', T['log'], -21); fx('pen', T['strike'], -18); fx('pin', T['rec'], -16); fx('pen', T['rec'] + 0.1, -20)
# London: clock time-lapse ticks, pins popping (thinned), counter roll automatic
t = T['clock0']
while t < T['clock1']: fx('clock', t, -22); t += 0.2
t = T['pins0']; k = 0
while t < w('banks') + 0.2: fx('pin', t, -26 + (k % 3)); t += 0.16; k += 1
# C: police car arrives, latch tried, leaves
fx('car', T['carIn'] - 0.6, -18); fx('latch', T['try'] + 0.2, -16); fx('car2', T['away'] - 0.1, -18)
# vault: box doors flip (cap ~10/s)
t = T['flip0']; k = 0
while t < T['flip1']: fx(f'flap{k % 3}', t, -22); t += 0.1; k += 1
# money + files
fx('paper', T['money'], -20); fx('pen', w('most') + 0.6, -20); fx('pen', w('never') + 0.6, -19)
fx('paper', T['folder'], -19); fx('string', T['string'], -18); fx('stamp', T['stamp'], -14); fx('sub', T['stamp'], -16)
# ending
fx('pen', T['heard'], -20); fx('pen', T['lockedEnd'], -18)
out = {'duration': DUR, 'T': T, 'ev': ev, 'flips': {'ff': {'t0': 0, 't1': 0}}, 'sfx': sorted(sfx, key=lambda s: s['t'])}
p = os.path.join(H, '../../00-setup/engine/src/videos/baker-street-1971/timeline.json')
json.dump(out, open(p, 'w'), indent=1); print('timeline ok', DUR, len(ev), 'labels', len(sfx), 'sfx')
