#!/usr/bin/env python3
"""align_words_es.py voice.wav script.txt words.json
Word timestamps for non-English voiceovers (Spanish and other Latin-script languages); pocketsphinx only knows English.
Method: speech/silence detection -> sentence ends snap to the longest pauses (in order) -> commas snap to the
remaining pauses inside each sentence -> words inside a phrase are spread over speech-only time by syllable weight.
Numbers are weighted by their spoken form from spoken.json (same folder as script.txt). Accuracy ~0.1-0.2 s.
Output: [{"word","start","end"}] seconds, one entry per script word (script words are kept exactly)."""
import sys, os, re, json, wave, subprocess
import numpy as np
wav, scr, out = sys.argv[1:4]
text = open(scr, encoding='utf-8').read()
spoken = json.load(open(os.path.join(os.path.dirname(os.path.abspath(scr)), 'spoken.json'))) if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(scr)), 'spoken.json')) else {}
toks = re.findall(r"[^\W_][\w'’.\-]*[,.;:!?]*", text)          # unicode letters (á, é, ñ ...)
words = [re.sub(r"[,.;:!?\-]+$", '', t) for t in toks]
punct = [('.' if re.search(r'[.!?]$', t) else (',' if re.search(r'[,;:]$', t) else '')) for t in toks]
def syl(w):
    s = spoken.get(w, w).lower()
    return max(1, len(re.findall(r'[aeiouyáéíóúü]+', s)))
# --- audio energy (10 ms hops)
tmp = out + '.16k.wav'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-ar', '16000', '-ac', '1', tmp], check=True)
raw = np.frombuffer(wave.open(tmp).readframes(10 ** 9), np.int16).astype(np.float32); os.remove(tmp)
hop = 160; n = len(raw) // hop
e = np.sqrt(np.mean(raw[:n * hop].reshape(n, hop) ** 2, axis=1))
thr = max(80.0, np.percentile(e, 95) * .06); sp = e > thr
idx = np.nonzero(sp)[0]; T0, T1 = idx[0] / 100, (idx[-1] + 1) / 100
pauses = []; i = 0
while i < n:
    if not sp[i]:
        j = i
        while j < n and not sp[j]: j += 1
        if j - i >= 12 and i / 100 > T0 and j / 100 < T1: pauses.append([i / 100, j / 100])
        i = j
    else: i += 1
# --- sentence ends -> longest pauses (kept in time order)
n_sent = sum(1 for p in punct[:-1] if p == '.')
longest = sorted(sorted(pauses, key=lambda p: p[0] - p[1])[:n_sent])
if len(longest) < n_sent: print(f'WARN only {len(longest)} pauses for {n_sent} sentence ends - timing will be rougher')
sent_bounds = [T0] + [x for p in longest for x in p] + [T1]
# phrases per sentence
sents = []; cur = []
for k in range(len(words)):
    cur.append(k)
    if punct[k] == '.' or k == len(words) - 1: sents.append(cur); cur = []
res = [None] * len(words)
speech_cum = np.r_[0, np.cumsum(sp)] / 100.0          # speech seconds up to frame
def st_at(t): return speech_cum[int(np.clip(round(t * 100), 0, n))]
def t_at(s, a, b):  # time where speech-seconds reaches s, within [a,b]
    ia, ib = int(a * 100), int(b * 100); k = np.searchsorted(speech_cum[ia:ib + 1], s); return (ia + k) / 100
for si, sw in enumerate(sents):
    if si * 2 + 1 >= len(sent_bounds): a, b = sent_bounds[-2], sent_bounds[-1]
    else: a, b = sent_bounds[si * 2], sent_bounds[si * 2 + 1]
    if si * 2 + 1 < len(sent_bounds) and si < len(sents) - 1: b = sent_bounds[si * 2 + 1]
    if si == len(sents) - 1: b = T1
    # phrases split at commas
    phr = []; c = []
    for k in sw:
        c.append(k)
        if punct[k] == ',': phr.append(c); c = []
    if c: phr.append(c)
    inner = [p for p in pauses if p[0] > a + .2 and p[1] < b - .2]
    pb = [a]
    if len(phr) > 1:
        wts = np.array([sum(syl(words[k]) for k in p) for p in phr], float); cum = np.cumsum(wts)[:-1] / wts.sum()
        used = set()
        for f in cum:
            guess = a + f * (b - a); best = None
            for pi, p in enumerate(inner):
                if pi in used: continue
                d = abs((p[0] + p[1]) / 2 - guess)
                if d < .9 and (best is None or d < best[0]): best = (d, pi)
            if best: used.add(best[1]); pb += [inner[best[1]][0], inner[best[1]][1]]
            else: pb += [guess, guess]
    pb.append(b)
    for pi, p in enumerate(phr):
        pa, pz = pb[pi * 2], pb[pi * 2 + 1]
        wts = np.array([syl(words[k]) for k in p], float); cum = np.r_[0, np.cumsum(wts)] / wts.sum()
        s0, s1 = st_at(pa), st_at(pz)
        for j, k in enumerate(p):
            ws = t_at(s0 + cum[j] * (s1 - s0), pa, pz); we = t_at(s0 + cum[j + 1] * (s1 - s0), pa, pz)
            res[k] = {'word': words[k], 'start': round(ws, 3), 'end': round(max(we, ws + .05), 3)}
json.dump(res, open(out, 'w'), indent=0, ensure_ascii=False)
print(f'aligned {len(res)} words ({len(sents)} sentences, {len(pauses)} pauses); speech {T0:.2f}-{T1:.2f}s, last end {res[-1]["end"]}s')
