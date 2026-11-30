#!/usr/bin/env python3
"""cues.json for gadget-prices from the word clock + shot table."""
import json, re
E = '/home/user/Claude/00-setup/engine/src/videos/gadget-prices'
W = json.load(open(f'{E}/words.json')); ws = [re.sub(r"[^a-z0-9']", "", w['word'].lower()) for w in W]
def T(ph, after=0):
    p = [re.sub(r"[^a-z0-9']", "", x.lower()) for x in ph.split()]
    for i in range(len(ws)):
        if W[i]['start'] >= after and ws[i:i + len(p)] == p: return W[i]['start']
    raise SystemExit('missing ' + ph)
DUR = 524.4
rows = re.findall(r'\["(\w+)", (null|"[^"]+"), \w+\.\w+, "(\w+)"\]', open(f'{E}/Video.tsx').read())
starts = [0 if p == 'null' else T(p.strip('"')) - 0.1 for _, p, _ in rows]
cues = [{"t": 0.0, "name": "roomtone", "gain": -34, "loop": True}]
def c(t, n, g): cues.append({"t": round(t, 3), "name": n, "gain": g})
for i, (_, _, tr) in enumerate(rows[:-1]):
    b = starts[i + 1]
    if tr == "whip": c(b - 0.3, "whip", -15)
    elif tr == "zoom": c(b - 0.35, "swoosh_up", -18)
    else: c(b - 0.05, "click", -26)
ticks = []
def tk(t, d=0.7, n=12): ticks.append({"t": t, "t2": t + d, "n": n, "gain": -25})
# cold open
c(1.0, "whoosh", -22); c(T("But the price tag"), "pop", -21); c(T("Higher"), "boing", -16); c(T("Higher"), "error", -21); tk(T("Higher"), 0.6)
for ph in ["Laptops", "Game consoles", "Even the memory"]: c(T(ph), "thud", -18)
for k in range(10): c(T("In twenty twenty-six this") + 0.3 + k * 0.2, "pop", -27)
c(T("something else"), "riser", -21); c(T("something else") + 0.6, "boom", -14)
c(T("Today we follow"), "powerup", -22); for_ = [c(T("Today we follow") + 0.4 + k * 0.08, "tick", -26) for k in range(10)]
c(T("called the processor"), "pop", -22); c(T("And memory chips"), "pop", -22)
c(T("On one side"), "beam", -19); c(T("Those rules decide"), "thud", -17); c(T("On the other side"), "powerup", -20)
c(T("And here's the twist") + 0.6, "marker", -21); c(T("And here's the twist") + 1.2, "freeze", -16); c(T("A I", T("It comes from")), "boom", -12)
# line one
c(T("Line one"), "thud", -15); c(T("Samsung"), "beam", -20); c(T("S K Hynix"), "beam", -21); c(T("Micron"), "beam", -20)
for k in range(8): c(T("And right now") + 0.4 + k * 0.33, "blip", -27)
c(T("It's called") + 0.3, "sparkle", -22); c(T("And building brand"), "thud", -19)
c(T("And when there") + 0.4, "pop", -20)
c(T("about ninety percent") - 0.4, "riser", -20); c(T("about ninety percent"), "boom", -12); c(T("another ten to fifteen"), "pop", -21)
c(T("There's more") + 1.5, "womp", -21)
for k in range(3): c(T("Let's look at three") + k * 0.3, "click", -22)
# phones
c(T("six point nine"), "boom", -15); tk(T("six point nine"), 0.6); c(T("about two percent more"), "whoosh", -20); c(T("ten percent fewer"), "womp", -21)
c(T("up to thirty percent"), "boom", -13); c(T("When memory doubles"), "swoosh_up", -21)
c(T("thirty-eight percent"), "boom", -13); c(T("roughly four times") + 0.6, "freeze", -16); c(T("roughly four times") + 0.62, "marker", -19)
c(T("about fifty dollars"), "swoosh_up", -21); c(T("Nothing's boss"), "pop", -20)
# laptops
for k in range(4): c(T("warned customers") + k * 0.35 + 0.2, "thud", -18)
c(T("roughly double"), "riser", -21); c(T("roughly double") + 0.4, "pop", -20)
c(T("six to eight percent"), "boom", -15); c(T("fifteen to thirty"), "error", -21)
c(T("without any memory") + 0.1, "freeze", -16); c(T("without any memory") + 0.15, "marker", -19); c(T("You buy the memory"), "pop", -22)
# consoles
c(T("Not this time"), "boing", -17); for_ = [c(T(p), "pop", -20) for p in ["Sony raised", "Nintendo raised", "Microsoft raised"]]
c(T("five hundred ninety-nine"), "boom", -15); c(T("five hundred twenty-nine"), "pop", -20); tk(T("twenty-six percent more"), 0.6)
c(T("Nintendo says") + 0.5, "boom", -15)
for k in range(8): c(T("Nintendo says") + 0.4 + k * 0.2, "blip", -27)
c(T("Sony says") + 0.3, "pop", -21); c(T("thirteen years"), "womp", -19); c(T("thirteen years") + 0.05, "thud", -17)
# line two
c(T("Line two"), "thud", -15); c(T("On November nineteenth"), "beam", -19); c(T("paused some chip shipments"), "thud", -14); c(T("paused some chip shipments") + 0.05, "error", -20)
for k in range(3): c(T("Xiaomi") + k * 0.35, "pop", -23)
c(T("caught in the net") - 0.3, "whoosh", -19); c(T("caught in the net") + 0.2, "thud", -17)
c(T("The good news") + 0.5, "powerup", -21); c(T("December twenty-first"), "pop", -20); c(T("The bad news"), "womp", -21)
# line three
c(T("Line three"), "thud", -15); c(T("A tariff is") + 1.2, "blip", -22); c(T("travels down to you"), "error", -21)
c(T("Since January") + 1.0, "thud", -14); c(T("weighing a bigger round") + 0.3, "thud", -17)
c(T("How much could") + 0.3, "marker", -21); c(T("more than twenty percent"), "boom", -15)
c(T("But here's a clue") + 1.6, "thud", -15); c(T("kept rising anyway"), "pop", -20); c(T("They add to"), "whoosh", -20)
# line four
c(T("Line four"), "thud", -15)
for k in range(4): c(T("China controls exports") + 0.3 + k * 0.25, "pop", -23)
c(T("in its speakers"), "sparkle", -22); c(T("makes it vibrate"), "boing", -22); c(T("Gallium shows up"), "pop", -22)
c(T("two thousand three hundred"), "boom", -15); c(T("According to S") + 0.5, "womp", -22); c(T("These metals"), "pop", -22)
# total
c(T("So let's add") + 0.8, "boom", -14); c(T("Line one A I") + 0.2, "marker", -21)
for p in ["Memory is getting", "Shipments are getting", "Imports are getting", "key metals are getting"]: c(T(p), "pop", -21)
c(T("until twenty twenty-eight"), "thud", -16); c(T("burn hotter") - 1.4, "whoosh", -20); c(T("burn hotter") - 0.6, "riser", -20)
for p in ["last year's models", "Storage upgrades", "a repair can beat", "keep an eye on prices"]:
    c(T(p), "click", -20); c(T(p) + 0.05, "sparkle", -24)
c(T("So will you"), "pop", -20); c(T("So will you") + 0.2, "pop", -21); c(T("So will you") + 1.0, "sparkle", -22)
cues.sort(key=lambda x: x['t'])
json.dump({"duration": DUR, "cues": cues, "ticks": ticks}, open(f'{E}/cues.json', 'w'), indent=0)
print(len(cues), 'cues')
