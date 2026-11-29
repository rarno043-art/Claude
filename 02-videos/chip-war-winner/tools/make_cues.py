#!/usr/bin/env python3
"""Generate cues.json for chip-war-winner from the word clock + shot table (same anchors as the scene code)."""
import json, re, os
E = '/home/user/Claude/00-setup/engine/src/videos/chip-war-winner'
W = json.load(open(f'{E}/words.json')); ws = [re.sub(r"[^a-z0-9']", "", w['word'].lower()) for w in W]
def T(ph, after=0):
    p = [re.sub(r"[^a-z0-9']", "", x.lower()) for x in ph.split()]
    for i in range(len(ws)):
        if W[i]['start'] >= after and ws[i:i + len(p)] == p: return W[i]['start']
    raise SystemExit('missing ' + ph)
DUR = 558.07
ends = {}
for f in ['ScenesA.tsx', 'ScenesB.tsx', 'ScenesC.tsx']:
    for m in re.finditer(r'export const (\w+)_END = T\("([^"]+)"\) - ([\d.]+)', open(f'{E}/{f}').read()): ends[m.group(1)] = T(m.group(2)) - float(m.group(3))
rows = re.findall(r'\["(\w+)", \w+\.(\w+), [^,]+, "(\w+)"', open(f'{E}/Video.tsx').read())
cues = [{"t": 0.0, "name": "roomtone", "gain": -34, "loop": True}]
def c(t, n, g, pan=0.0): cues.append({"t": round(t, 3), "name": n, "gain": g, **({"pan": pan} if pan else {})})
for sid, comp, tr in rows:
    if comp not in ends: continue
    b = ends[comp]
    if tr == "whip": c(b - 0.3, "whip", -15)
    elif tr == "zoom": c(b - 0.35, "swoosh_up", -18)
    else: c(b - 0.05, "click", -26)
ticks = []
# --- cold open
c(T("a new American rule"), "beam", -20); c(T("kicked in"), "whoosh", -20); c(T("Thursday") + 0.05, "pop", -24)
c(T("stop"), "thud", -14); c(T("stop"), "boing", -18); c(T("No more advanced"), "freeze", -16); c(T("No more advanced") + 0.05, "marker", -19); c(T("from Washington"), "thud", -16)
c(T("six hundred thousand"), "boom", -13); c(T("America says"), "pop", -21); c(T("China won't let"), "error", -20)
for k, ph in enumerate(["Three players", "Four years", "Tens of billions"]): c(T(ph), "pop", -22)
for k in range(6): c(T("Tens of billions") + k * 0.18, "blip", -26)
c(T("Who is actually") - 0.6, "riser", -21); c(T("Who is actually") + 0.3, "boom", -12)
for ph in ["The United States", "Taiwan", "China"]: c(T(ph, T("Today we score")), "pop", -21)
c(T("And the ending") + 0.4, "sparkle", -22)
# --- how it started
c(T("Chips are the brains"), "pop", -22); c(T("Your phone"), "pop", -23); c(T("Your car"), "pop", -23); c(T("The giant servers"), "pop", -23); c(T("nanometres", T("we measure them in")), "boom", -16)
c(T("A human hair"), "whoosh", -22); c(T("Smaller usually") - 0.2, "swoosh_up", -17); c(T("And only a few"), "sparkle", -21)
c(T("On October seventh"), "thud", -17); c(T("blocked China from") + 0.3, "thud", -15); c(T("and from buying many") + 0.6, "thud", -15)
c(T("Keep China a few") + 0.3, "marker", -21); c(T("took off") - 0.6, "riser", -21); c(T("took off"), "powerup", -21)
c(T("Huawei launched"), "pop", -22); c(T("Engineers opened") + 0.2, "whoosh", -20); c(T("seven-nanometre chip"), "freeze", -16); c(T("seven-nanometre chip") + 0.05, "marker", -19); c(T("Made in China"), "pop", -22)
c(T("that was a shock") + 0.2, "boing", -16); c(T("that was a shock") + 0.2, "thud", -18)
c(T("forty-seven"), "boom", -13); ticks.append({"t": T("forty-seven"), "t2": T("forty-seven") + 0.7, "n": 12, "gain": -25})
for ph in ["Chipmaking tools", "Materials", "Advanced packaging", "Even the special memory"]: c(T(ph), "pop", -22); c(T(ph) + 0.15, "blip", -26)
c(T("Time to score"), "sparkle", -21)
# --- round 1
c(T("Round one"), "boom", -12); c(T("Round one") + 0.05, "powerup", -22)
c(T("is design"), "beam", -20)
for ph in ["Nvidia", "A M D", "Apple", "Qualcomm"]: c(T(ph, T("is design") - 1), "pop", -24)
c(T("The blueprints"), "whoosh", -22); c(T("The software"), "pop", -22); c(T("many of the machines used to build"), "pop", -22)
c(T("extreme ultraviolet"), "powerup", -20); c(T("China can't buy"), "freeze", -16); c(T("China can't buy") + 0.05, "marker", -19); c(T("China can't buy") + 0.4, "error", -21)
c(T("a bill called") + 0.6, "thud", -16); c(T("older A S M L"), "pop", -22); c(T("servicing"), "error", -21)
c(T("One estimate says"), "riser", -21); c(T("twenty-one and"), "boom", -12); c(T("knockout"), "pop", -21)
c(T("Not so fast"), "freeze", -16); c(T("weak spot"), "womp", -19); c(T("barely makes them"), "error", -22)
c(T("first factory in Arizona"), "pop", -23); c(T("A second factory") + 0.1, "whoosh", -21); c(T("takes years"), "click", -24); c(T("costs billions"), "blip", -24)
c(T("says that one day"), "swoosh_up", -21); ticks.append({"t": T("says that one day") + 0.2, "t2": T("says that one day") + 1.4, "n": 12, "gain": -26})
c(T("Washington wants"), "pop", -22); ticks.append({"t": T("Washington wants") + 0.2, "t2": T("Washington wants") + 1.4, "n": 14, "gain": -26})
c(T("ten thousand kilometres"), "pop", -21)
c(T("America wins the frontier"), "sparkle", -19); c(T("But it depends"), "womp", -21)
# --- round 2
c(T("Round two"), "boom", -12); c(T("Round two") + 0.05, "powerup", -22)
c(T("smaller than the Netherlands"), "pop", -22); c(T("T S M C", T("smaller than the Netherlands")), "beam", -19)
for ph in ["Nvidia", "Apple", "A M D"]: c(T(ph, T("It builds them for others") - 1), "whoosh", -24)
c(T("very very good"), "sparkle", -19)
c(T("seventy-two"), "boom", -12); c(T("Samsung"), "pop", -22); c(T("Under six"), "pop", -21)
c(T("more than ninety percent"), "freeze", -16); c(T("more than ninety percent") + 0.1, "marker", -19); c(T("more than ninety percent") + 0.2, "boom", -15)
c(T("The silicon shield"), "powerup", -19); c(T("Tsai Ing-wen"), "pop", -24); c(T("The idea is simple") + 0.2, "whoosh", -22); c(T("stay safe"), "sparkle", -21)
c(T("champion did"), "pop", -21)
c(T("halted orders"), "thud", -14); c(T("halted orders") + 0.1, "error", -21); c(T("unless they get"), "thud", -16)
c(T("now being checked"), "error", -20); c(T("older processes"), "pop", -22); c(T("twenty-eight and forty") + 0.4, "pop", -22)
c(T("barely felt it"), "pop", -22); c(T("about five percent"), "boom", -15); c(T("about eight"), "click", -23)
c(T("Counting every kind") + 0.3, "sparkle", -22); c(T("concentrated at the very top"), "beam", -19); c(T("puts a lot of pressure"), "riser", -20)
c(T("Taiwan wins the factory"), "sparkle", -19)
# --- round 3
c(T("Round three"), "boom", -12); c(T("Round three") + 0.05, "powerup", -22)
for ph in ["No top A I chips", "No advanced machines", "no advanced factory"]: c(T(ph) + 0.35, "thud", -15)
c(T("Jensen Huang"), "pop", -22); c(T("ninety-five percent"), "pop", -20); ticks.append({"t": T("to zero") - 0.2, "t2": T("to zero") + 0.6, "n": 14, "gain": -25}); c(T("to zero") + 0.6, "womp", -19)
c(T("thirty-four") - 0.2, "riser", -22); c(T("thirty-four"), "boom", -14); c(T("twenty-eight percent"), "boom", -14)
for k in range(6): c(T("Either way") + 0.3 + k * 0.18, "blip", -26)
c(T("one hundred million"), "boom", -12); c(T("S M I C is making") - 0.2, "whoosh", -21); c(T("five-nanometre class"), "click", -22); c(T("not confirmed"), "thud", -16)
c(T("America decided to allow") + 0.4, "thud", -16); c(T("no thanks"), "boing", -17); c(T("no thanks") + 0.1, "whoosh", -20)
c(T("block the chips") + 0.3, "thud", -14); c(T("Later only a few") + 0.3, "powerup", -23); c(T("not a single one"), "error", -18)
c(T("closing the door") + 0.1, "thud", -15); c(T("every Nvidia chip") + 0.2, "blip", -23); c(T("is one Huawei chip"), "beam", -20); c(T("money to stay at home"), "sparkle", -21)
for k in range(5): c(T("money to stay at home") + 0.1 + k * 0.2, "blip", -27)
c(T("come out of the factory broken") - 1, "error", -22); c(T("twenty to fifty"), "boom", -14)
c(T("fourteen to thirty-three"), "pop", -22); c(T("The target is"), "sparkle", -20)
c(T("China wins its own"), "sparkle", -19); c(T("Slowly and expensively"), "womp", -22)
# --- verdict
c(T("The United States wins"), "pop", -20); c(T("Taiwan wins the factory", T("The United States wins")), "pop", -20); c(T("China wins its home"), "pop", -20)
c(T("Three rounds", T("China wins its home")), "boom", -14); c(T("still needs something"), "whoosh", -21)
c(T("meant to stop China"), "thud", -16); c(T("slowed it down"), "womp", -22); c(T("build everything itself") - 0.6, "riser", -20)
for k in range(12): c(T("build everything itself") - 0.6 + k * 0.12, "beam", -27)
c(T("Today they are being pushed"), "pop", -21)
c(T("America is ahead"), "beam", -19); c(T("Taiwan is irreplaceable"), "beam", -19); c(T("And China is catching"), "beam", -19)
c(T("twenty thirty", T("The real question")), "boom", -12)
c(T("help write the rules"), "sparkle", -20); c(T("So who do you"), "pop", -21); c(T("Tell me in the comments"), "pop", -22)
cues.sort(key=lambda x: x['t'])
out = {"duration": DUR, "cues": cues, "ticks": ticks}
json.dump(out, open(f'{E}/cues.json', 'w'), indent=0)
print(len(cues), 'cues', len(ticks), 'tick runs')
