// china-metals scenes 1-7 (absolute times = voice seconds)
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, FreezeLook, K, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox, Standee } from "../../styles/stickstory/fx2";
import { BeamUp, Boat, C, Crate, Drive, Fan, G, GanChip, Ingots, Jet, Label, Magnet, MapView, MIA, MK, Motor, mxy, R, Radar, Charger, slam, Src, Tile, Tower5G, useSpr } from "./common";

const WASH = mxy(-77.04, 38.9), BEIJ = mxy(116.4, 39.9), BAYAN = mxy(109.97, 41.77);
const q = (a: number[], c: number[], b: number[], u: number) => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];

// ================= 1. map hook: US cuts China off from chips; China holds a smaller weapon =================
export const Shot1: React.FC = () => {
  const { s } = useSec(); const CTRL = [(WASH[0] + BEIJ[0]) / 2, 100]; const GATE = q(WASH, CTRL, BEIJ, 0.5); const TG = 1.91;
  const keys: MK[] = [{ t: -0.3, x: 2240, y: 640, z: 0.52, tilt: 22 }, { t: 1.8, x: 2240, y: 610, z: 0.56, tilt: 26 }, { t: 4.6, x: 2200, y: 600, z: 0.6, tilt: 28 },
    { t: 5.5, x: 930, y: 600, z: 1.35, tilt: 46, rz: -4 }, { t: 6.7, x: 880, y: 570, z: 1.5, tilt: 50, rz: -5 }, { t: 8.1, x: 810, y: 530, z: 2.4, tilt: 56, rz: -6 }];
  const chips = Array.from({ length: 22 }, (_, i) => { const ti = -0.4 + i * 0.27, d = 2.4; let u = (s - ti) / d; if (u < 0 || u > 1) return null; const uG = (TG - ti) / d;
    let o = 1; if (s >= TG && uG < 0.48) { u = Math.min(u, 0.46 - (i % 5) * 0.012); o = interpolate(s, [4.2, 4.8], [1, 0], clamp); }
    const p = q(WASH, CTRL, BEIJ, u); return <g key={i} opacity={o}><circle cx={p[0]} cy={p[1]} r={20} fill={C} opacity={0.3} /><rect x={p[0] - 11} y={p[1] - 11} width={22} height={22} rx={4} fill={C} stroke={S.ink} strokeWidth={3} /></g>; });
  const gate = useSpr(TG, 260, 11);
  const svg = <>
    <path d={`M${WASH[0]},${WASH[1]} Q${CTRL[0]},${CTRL[1]} ${BEIJ[0]},${BEIJ[1]}`} stroke={C} strokeWidth={5} strokeDasharray="14 14" strokeDashoffset={-s * 70} fill="none" opacity={0.75 * prog(s, 0.3, 0.5)} style={{ filter: `drop-shadow(0 0 8px ${C})` }} />
    {chips}
    <circle cx={WASH[0]} cy={WASH[1]} r={34 * prog(s, 0.81, 0.4)} fill="none" stroke={C} strokeWidth={5} />
    <circle cx={BEIJ[0]} cy={BEIJ[1]} r={40 * prog(s, 5.0, 0.4)} fill="none" stroke={G} strokeWidth={5} />
    <Shock x={GATE[0]} y={GATE[1]} t={TG} r={260} color={R} />
  </>;
  const stand = <>
    <Standee x={WASH[0]} y={WASH[1]}><BeamUp t={0.81} h={260} color={C} w={34} /></Standee>
    <Standee x={GATE[0]} y={GATE[1]}>{gate > 0 && <div style={{ position: "absolute", left: -170, top: -230 * gate, width: 340, height: 230 * gate, background: "repeating-linear-gradient(135deg, #ff3b30 0 30px, #2a0606 30px 60px)", border: "8px solid #1a0303", boxShadow: "0 0 60px #ff3b30", borderRadius: 8 }} />}</Standee>
    <Standee x={BAYAN[0]} y={BAYAN[1]}><BeamUp t={6.79} h={200} color={G} w={26} />{s >= 6.79 && <svg width={300} height={300} style={{ position: "absolute", left: -150, top: -330, overflow: "visible" }}><g transform={`translate(150,150) scale(${0.42 * slam(s, 6.79)})`}><Ingots w={120} /></g></svg>}</Standee>
  </>;
  return <AbsoluteFill>
    <MapView keys={keys} svg={svg} stand={stand} shake={s > TG && s < TG + 0.4 ? 10 * (TG + 0.4 - s) : 0} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Sparkle x={960} y={420} t={7.0} size={56} color={G} /></svg>
    {s < 4.85 ? <Tag x={70} y={880} text="USA" sub="CUTTING OFF CHIPS" t={0.81} cps={18} color={C} size={40} /> : <Tag x={70} y={880} text="CHINA" sub="HOLDS THE METALS" t={5.01} cps={18} color={G} size={40} />}
  </AbsoluteFill>;
};

// ================= 2. black card: 17 rare earths + 3 chip metals =================
const REE: [string, number][] = [["La", 57], ["Ce", 58], ["Pr", 59], ["Nd", 60], ["Pm", 61], ["Sm", 62], ["Eu", 63], ["Gd", 64], ["Tb", 65], ["Dy", 66], ["Ho", 67], ["Er", 68], ["Tm", 69], ["Yb", 70], ["Lu", 71], ["Sc", 21], ["Y", 39]];
const CHIPM: [string, number, string, number][] = [["Ga", 31, "GALLIUM", 12.31], ["Ge", 32, "GERMANIUM", 12.91], ["Sb", 51, "ANTIMONY", 13.84]];
export const Shot2: React.FC = () => {
  const { s, f, fr, fps } = useSec(); const dimP = interpolate(s, [10.57, 10.9], [1, 0.35], clamp); const lift = interpolate(s, [10.57, 11.0], [0, -90], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, #141a33 0%, #05060d 72%)" }}>
    <Cam keys={[{ t: 8.0, x: 960, y: 540, z: 1 }, { t: 14.5, x: 960, y: 560, z: 1.06 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={60} color="rgba(255,194,61,0.35)" seed="c2" rise={30} /></svg>
      <AbsoluteFill style={{ perspective: 1400 }}>
        {REE.map(([sym, n], i) => { const row = i < 9 ? 0 : 1, col = row ? i - 9 : i; const rowN = row ? 8 : 9; const x = (1920 - (rowN * 128 + (rowN - 1) * 20)) / 2 + col * 148, y = 300 + row * 163 + lift;
          const t = 8.21 + i * 0.075; const p = f < fr(t) ? 0 : Math.min(1, interpolate(f - fr(t), [0, 0.35 * fps], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) }));
          return <div key={sym} style={{ position: "absolute", left: x, top: y, transform: `rotateY(${(1 - p) * 90}deg)`, opacity: p > 0 ? 1 : 0 }}><Tile sym={sym} n={n} w={128} color="#8fb4ff" dim={dimP} /></div>; })}
        {CHIPM.map(([sym, n, name, t], i) => { if (s < t) return null; const k = slam(s, t); return <div key={sym} style={{ position: "absolute", left: 960 + (i - 1) * 280 - 95, top: 600, transform: `scale(${k})` }}><Tile sym={sym} n={n} name={name} w={190} color={G} /></div>; })}
      </AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>{CHIPM.map(([, , , t], i) => <Shock key={i} x={960 + (i - 1) * 280} y={706} t={t} r={260} color={G} />)}</svg>
    </Cam>
    <div style={{ opacity: interpolate(s, [10.4, 10.7], [1, 0], clamp) }}><HandText x={960} y={110} text="17 RARE EARTHS" t={8.4} wps={4} size={72} align="center" glow="#4f7dff" /></div>
    {s >= 10.7 && <HandText x={960} y={110} text="+ 3 CHIP METALS" t={10.75} wps={4} size={72} align="center" color={G} glow={G} />}
  </AbsoluteFill>;
};

// ================= 3. gauges: China's share =================
const GAUGES: { x: number; pct: number; lab: string; t: number; upTo?: boolean; hot?: boolean }[] = [
  { x: 330, pct: 60, lab: "MINING", t: 15.71 }, { x: 750, pct: 90, lab: "REFINING", t: 19.34, upTo: true }, { x: 1170, pct: 95, lab: "MAGNETS", t: 21.23 }, { x: 1590, pct: 99, lab: "GALLIUM", t: 24.18, hot: true }];
const GY = 500, GR = 150;
export const Shot3: React.FC = () => {
  const { s } = useSec();
  const cam: K[] = [{ t: 14.2, x: 330, y: 560, z: 1.5 }, { t: 18.85, x: 345, y: 560, z: 1.56 }, { t: 19.35, x: 750, y: 560, z: 1.5 }, { t: 20.7, x: 760, y: 560, z: 1.54 }, { t: 21.2, x: 1170, y: 560, z: 1.5 },
    { t: 23.0, x: 1180, y: 560, z: 1.54 }, { t: 23.5, x: 1590, y: 560, z: 1.48 }, { t: 25.7, x: 1595, y: 560, z: 1.55 }];
  const fz = s >= 24.95 && s < 25.6;
  return <AbsoluteFill style={{ background: "#07060f" }}>
    <Cam keys={cam}>
      <div style={{ position: "absolute", left: -800, top: -400, width: 3600, height: 1900, background: "radial-gradient(ellipse at 50% 40%, #2a1e05 0%, #0e0a18 45%, #05040a 80%)" }} />
      <div style={{ position: "absolute", left: -800, top: 700, width: 3600, height: 800, background: "linear-gradient(#1a1408, #06050a)", borderTop: "2px solid rgba(255,194,61,0.25)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible", filter: fz ? "saturate(0.6)" : undefined }}>
        <Particles w={1920} h={1080} n={40} color="rgba(255,194,61,0.35)" seed="g3" rise={20} />
        {GAUGES.map((g, i) => { const p = prog(s, g.t, 0.8, Easing.out(Easing.cubic)); const v = Math.round(g.pct * p); const col = g.hot ? R : G; const L = 2 * Math.PI * GR;
          return <g key={i}>
            <ellipse cx={g.x} cy={GY + 230} rx={170} ry={26} fill={col} opacity={0.12 + 0.2 * p} style={{ filter: "blur(10px)" }} />
            <circle cx={g.x} cy={GY} r={GR} fill="#0d0b16" stroke="#241f38" strokeWidth={28} />
            {Array.from({ length: 40 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 20; return <line key={k} x1={g.x + Math.cos(a) * (GR - 30)} y1={GY + Math.sin(a) * (GR - 30)} x2={g.x + Math.cos(a) * (GR - 40)} y2={GY + Math.sin(a) * (GR - 40)} stroke="rgba(255,255,255,0.18)" strokeWidth={3} />; })}
            {p > 0 && <circle cx={g.x} cy={GY} r={GR} fill="none" stroke={col} strokeWidth={28} strokeLinecap="round" strokeDasharray={`${L * g.pct / 100 * p} ${L}`} transform={`rotate(-90 ${g.x} ${GY})`} style={{ filter: `drop-shadow(0 0 14px ${col})` }} />}
            {g.upTo && <text x={g.x} y={GY - 52} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={26} fill="rgba(255,255,255,0.7)" opacity={p > 0 ? 1 : 0.4}>UP TO</text>}
            <text x={g.x} y={GY + 32} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={88} fill={p > 0 ? "#fff" : "rgba(255,255,255,0.25)"}>{v}%</text>
            <text x={g.x} y={GY + 222} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={48} fill={p > 0 ? col : "rgba(255,255,255,0.3)"}>{g.lab}</text>
          </g>; })}
        <RingBox x={1590 - GR} y={GY - GR} w={2 * GR} h={2 * GR + 255} t={24.98} pad={10} color="#fff" sw={7} />
      </svg>
    </Cam>
    <FreezeLook t={24.95} t2={25.6} />
    <Tag x={70} y={70} text="CHINA'S SHARE" sub="OF THE WORLD" t={14.65} cps={18} color={G} size={42} />
    <Src text="Sources: IEA (mining, refining, magnets) · USGS (gallium, 2024)" t={15.2} />
  </AbsoluteFill>;
};

// ================= 4. lab: what the metals do =================
const ICONS_A = [{ C: Motor, x: 1040, y: 700, t: 28.41, lab: "EV MOTORS" }, { C: Drive, x: 1300, y: 740, t: 29.40, lab: "HARD DRIVES" }, { C: Fan, x: 1560, y: 700, t: 30.59, lab: "AI SERVER FANS" }];
const ICONS_B = [{ C: Radar, x: 1040, y: 700, t: 33.86, lab: "RADAR" }, { C: Tower5G, x: 1300, y: 740, t: 34.49, lab: "5G NETWORKS" }, { C: Charger, x: 1560, y: 700, t: 35.53, lab: "FAST CHARGERS" }];
const Lab: React.FC = () => <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
  <defs><linearGradient id="lw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0d2a33" /><stop offset="100%" stopColor="#081419" /></linearGradient>
    <linearGradient id="lb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a4558" /><stop offset="100%" stopColor="#151a24" /></linearGradient></defs>
  <rect x={-400} y={-300} width={2800} height={1700} fill="url(#lw)" />
  {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300 + i * 300} y={-300} width={4} height={1100} fill="#0f3540" />)}
  <g opacity={0.9}>{[[90, 230], [90, 420]].map(([x, y], j) => <g key={j}><rect x={x} y={y} width={300} height={12} fill="#24404a" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={x + 14 + i * 46} y={y - 50 - (i % 3) * 10} width={30} height={50 + (i % 3) * 10} rx={6} fill={["#1f8a80", "#c98f1e", "#3b6fd0"][i % 3]} opacity={0.6} />)}</g>)}</g>
  <rect x={-400} y={790} width={2800} height={30} fill="#5a677c" stroke={S.ink} strokeWidth={5} /><rect x={-400} y={820} width={2800} height={400} fill="url(#lb)" />
  <rect x={-400} y={790} width={2800} height={6} fill="#9fe8ff" opacity={0.4} />
</svg>;
export const Shot4: React.FC = () => {
  const { s } = useSec();
  const { pose, impact } = usePose2([{ t: 25.5, p: "deskRest" }, { t: 25.82, p: "shrug", stiff: 200 }, { t: 26.9, p: "present" }, { t: 32.55, p: "point", stiff: 180 }, { t: 33.8, p: "present" }]);
  const expr = useExpr2([{ t: 25.5, e: "focused" }, { t: 25.82, e: "smirk" }, { t: 26.95, e: "happy" }, { t: 32.71, e: "focused" }, { t: 34.4, e: "happy" }]);
  const cam: K[] = [{ t: 25.4, x: 960, y: 540, z: 1.0 }, { t: 26.5, x: 975, y: 540, z: 1.04 }, { t: 27.1, x: 1160, y: 520, z: 1.2 }, { t: 32.3, x: 1175, y: 520, z: 1.25 }, { t: 32.8, x: 1200, y: 515, z: 1.28 }, { t: 36.6, x: 1215, y: 515, z: 1.34 }];
  const A = interpolate(s, [32.4, 32.75], [1, 0], clamp), B = interpolate(s, [32.6, 32.9], [0, 1], clamp);
  const cur = [...ICONS_A, ...ICONS_B].filter((i) => s >= i.t).pop();
  const set = (icons: typeof ICONS_A, op: number, key: string) => op <= 0 ? null : <g key={key} opacity={op}>{icons.map((ic, i) => { if (s < ic.t) return null; const k = slam(s, ic.t); const active = cur === ic;
    return <g key={i}><path d={`M1300,430 L${ic.x},${ic.y}`} stroke={G} strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-s * 40} opacity={0.6} />
      <g transform={`translate(${ic.x},${ic.y}) scale(${0.82 * k})`} opacity={active ? 1 : 0.55}><circle r={112} fill="#0b1f26" stroke={active ? G : "#2c5b66"} strokeWidth={5} style={active ? { filter: `drop-shadow(0 0 16px ${G})` } : undefined} /><ic.C /></g></g>; })}</g>;
  return <AbsoluteFill style={{ background: "#081419" }}>
    <Cam keys={cam}>
      <Lab />
      <div style={{ position: "absolute", left: 860, top: 160, width: 880, height: 760, borderRadius: 28, border: "4px solid rgba(71,215,255,0.45)", background: "linear-gradient(160deg, rgba(71,215,255,0.10), rgba(71,215,255,0.02))", boxShadow: "0 0 40px rgba(71,215,255,0.25)", opacity: prog(s, 26.6, 0.4) }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {set(ICONS_A, A, "a")}{set(ICONS_B, B, "b")}
        {s >= 26.95 && A > 0 && <g transform={`translate(1300,430) scale(${slam(s, 26.95)})`} opacity={A}><Magnet w={240} /></g>}
        {s >= 32.71 && <g transform={`translate(1300,430) scale(${slam(s, 32.71)})`} opacity={B}><GanChip w={190} /></g>}
        <Sparkle x={1420} y={330} t={27.0} size={44} color={G} /><Sparkle x={1400} y={340} t={32.8} size={44} color={G} />
        <Character id="mia" x={600} y={600} R={118} L={MIA} pose={pose} impact={impact} expr={expr} clipY={792} talk={0} />
      </svg>
    </Cam>
    {s < 32.71 ? <Tag x={70} y={70} text="RARE EARTH MAGNETS" t={26.95} cps={20} color={G} size={40} /> : <Tag x={70} y={70} text="GALLIUM CHIPS" t={32.71} cps={20} color={G} size={40} />}
    {cur && <Label key={cur.lab} x={1300} y={930} text={cur.lab} t={cur.t} align="center" size={54} color="#fff" />}
  </AbsoluteFill>;
};

// ================= 5. F-35 on the scale =================
export const Shot5: React.FC = () => {
  const { s } = useSec(); const drop = useSpr(36.92, 150, 13); const jy = interpolate(drop, [0, 1], [-520, 640]);
  const v = Math.round(interpolate(s, [39.19, 39.95], [0, 417], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const cam: K[] = [{ t: 36.2, x: 960, y: 540, z: 0.96 }, { t: 39.3, x: 960, y: 560, z: 1.04 }, { t: 39.9, x: 960, y: 800, z: 1.5 }, { t: 41.7, x: 960, y: 800, z: 1.56 }];
  return <AbsoluteFill style={{ background: "#070a12" }}>
    <Cam keys={cam} shake={[{ t: 37.05, amp: 18 }]}>
      <div style={{ position: "absolute", left: -600, top: -500, width: 3100, height: 2100, background: "radial-gradient(ellipse at 50% 30%, #1d2740 0%, #0a0e18 55%, #04060b 100%)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {[560, 960, 1360].map((x) => <polygon key={x} points={`${x - 30},-200 ${x + 30},-200 ${x + 260},760 ${x - 260},760`} fill="#cfe0ff" opacity={0.05} style={{ filter: "blur(10px)" }} />)}
        <rect x={-600} y={790} width={3100} height={600} fill="#0d1220" /><line x1={-600} y1={790} x2={2500} y2={790} stroke="#26324f" strokeWidth={4} />
        <rect x={540} y={740} width={840} height={52} rx={8} fill="#5b6478" stroke={S.ink} strokeWidth={6} /><rect x={540} y={740} width={840} height={10} fill="#c9d1e0" opacity={0.6} />
        <rect x={760} y={830} width={400} height={120} rx={14} fill="#0b120c" stroke={S.ink} strokeWidth={6} />
        <text x={960} y={914} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill={S.accent.green} style={{ filter: `drop-shadow(0 0 10px ${S.accent.green})` }}>{s < 39.19 ? "--- KG" : `≈${v} KG`}</text>
        <ellipse cx={960} cy={742} rx={360 * drop} ry={16} fill="#000" opacity={0.4} style={{ filter: "blur(6px)" }} />
        <g transform={`translate(960,${jy})`}><Jet w={760} /></g>
        <RingBox x={760} y={830} w={400} h={120} t={40.15} pad={10} color={R} sw={7} />
      </svg>
    </Cam>
    <Tag x={70} y={70} text="F-35 FIGHTER JET" sub="RARE EARTHS INSIDE" t={37.22} cps={20} color={C} size={40} />
    <Src text="≈417 kg (920 lb) of rare earths per jet · widely cited estimate (2012 Pentagon study)" t={39.5} />
  </AbsoluteFill>;
};

// ================= 6. 2010: trawler + coast guard, shipments to Japan dry up =================
const SENK = mxy(123.5, 25.75), SHANG = mxy(121.47, 31.23), OSAKA = mxy(135.5, 34.69);
export const Shot6: React.FC = () => {
  const { s } = useSec(); const TC = 45.44;
  const keys: MK[] = [{ t: 41.2, x: 1090, y: 660, z: 1.1, tilt: 38, rz: -3 }, { t: 43.3, x: 1030, y: 750, z: 1.9, tilt: 48, rz: -6 }, { t: 45.5, x: 1020, y: 765, z: 2.2, tilt: 50, rz: -6 }, { t: 47.6, x: 1022, y: 765, z: 2.24, tilt: 50, rz: -6 },
    { t: 48.4, x: 1100, y: 670, z: 1.45, tilt: 44, rz: -3 }, { t: 54.5, x: 1110, y: 660, z: 1.6, tilt: 46, rz: -3 }];
  const meet = interpolate(s, [42.6, TC], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) }); const back = interpolate(s, [TC, TC + 0.5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const trX = SENK[0] - 150 + 112 * meet - 22 * back, gdX = SENK[0] + 150 - 112 * meet + 22 * back; const bob = (k: number) => Math.sin(s * 3 + k) * 3;
  const CTRL = [1110, 720]; const dry = 50.48; const routeCol = s < dry ? G : R; const routeOp = s < 47.9 ? prog(s, 47.4, 0.5) : s < dry ? 1 : interpolate(s, [dry, dry + 0.9], [1, 0.25], clamp);
  const crates = Array.from({ length: 10 }, (_, i) => { const ti = 47.7 + i * 0.33; if (ti > dry) return null; const u = (s - ti) / 1.5; if (u < 0 || u > 1) return null; const p = q(SHANG, CTRL, OSAKA, u);
    return <g key={i} transform={`translate(${p[0]},${p[1]})`}><Crate w={20} /></g>; });
  const svg = <>
    <path d={`M${SHANG[0]},${SHANG[1]} Q${CTRL[0]},${CTRL[1]} ${OSAKA[0]},${OSAKA[1]}`} stroke={routeCol} strokeWidth={5} strokeDasharray="12 12" strokeDashoffset={s < dry ? -s * 50 : -dry * 50} fill="none" opacity={routeOp} style={{ filter: `drop-shadow(0 0 6px ${routeCol})` }} />
    {crates}
    {s > dry && <g transform={`translate(${q(SHANG, CTRL, OSAKA, 0.5).join(",")}) scale(${slam(s, dry + 0.1)})`} opacity={prog(s, dry + 0.1, 0.2)}><path d="M-22,-22 L22,22 M22,-22 L-22,22" stroke={R} strokeWidth={10} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${R})` }} /></g>}
    <circle cx={SENK[0]} cy={SENK[1]} r={14} fill="none" stroke="#fff" strokeWidth={3} opacity={prog(s, 43.4, 0.4) * (s < 47.6 ? 1 : 0.3)} />
    <Shock x={SENK[0]} y={SENK[1]} t={TC} r={90} color={R} />
  </>;
  const stand = <>
    <Standee x={trX} y={SENK[1] + 6 + bob(1)} scale={0.8}><svg width={240} height={160} style={{ position: "absolute", left: -120, top: -130, overflow: "visible" }}><g transform="translate(120,100)"><Boat kind="trawler" /></g></svg></Standee>
    <Standee x={gdX} y={SENK[1] - 4 + bob(2)} scale={0.8}><svg width={240} height={160} style={{ position: "absolute", left: -120, top: -130, overflow: "visible" }}><g transform="translate(120,100) scale(-1,1)"><Boat kind="guard" /></g></svg></Standee>
  </>;
  return <AbsoluteFill>
    <MapView keys={keys} svg={svg} stand={stand} shake={s > TC && s < TC + 0.35 ? 8 * (TC + 0.35 - s) : 0} />
    <Tag x={70} y={70} text="2010" sub="EAST CHINA SEA" t={43.46} cps={16} color={G} size={44} />
    <Label x={1180} y={250} text="REAL EMBARGO?" t={53.66} size={56} color="#fff" />
  </AbsoluteFill>;
};

// ================= 7. line chart: cerium oxide price, 2010 =================
const PTS = [4.7, 6, 9, 14, 20, 26, 36]; const px = (i: number) => 380 + i * 190; const py = (v: number) => 850 - v * 14;
export const Shot7: React.FC = () => {
  const { s } = useSec(); const p = prog(s, 55.45, 0.9, Easing.inOut(Easing.cubic)); const seg = p * (PTS.length - 1); const n = Math.floor(seg); const fr = seg - n;
  const tipV = n >= PTS.length - 1 ? PTS[PTS.length - 1] : PTS[n] + (PTS[n + 1] - PTS[n]) * fr; const tipX = n >= PTS.length - 1 ? px(PTS.length - 1) : px(n) + (px(n + 1) - px(n)) * fr; const tipY = py(tipV);
  const line = PTS.slice(0, Math.min(PTS.length, n + 1)).map((v, i) => `${px(i)},${py(v)}`).concat(n < PTS.length - 1 ? [`${tipX},${tipY}`] : []).join(" L");
  const cam: K[] = [{ t: 54.0, x: 960, y: 540, z: 1.0 }, { t: 58.8, x: 1000, y: 520, z: 1.08 }];
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 60% 30%, #2a0b0b 0%, #0c0608 60%, #050304 100%)" }}>
    <Cam keys={cam} shake={[{ t: 56.75, amp: 12 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {[0, 10, 20, 30, 40].map((v) => <g key={v}><line x1={360} y1={py(v)} x2={1560} y2={py(v)} stroke="rgba(255,255,255,0.1)" strokeWidth={2} /><text x={340} y={py(v) + 8} textAnchor="end" fontFamily={S.bold} fontWeight={800} fontSize={24} fill="rgba(255,255,255,0.45)">${v}</text></g>)}
        <text x={px(0)} y={905} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#cfd8ff">APR 2010</text><text x={px(6)} y={905} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#cfd8ff">OCT 2010</text>
        {p > 0 && <><path d={`M${line} L${tipX},850 L${px(0)},850 Z`} fill={R} opacity={0.12} /><path d={`M${line}`} stroke={R} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${R})` }} /></>}
        <circle cx={px(0)} cy={py(4.7)} r={12} fill="#fff" stroke={S.ink} strokeWidth={4} opacity={prog(s, 54.6, 0.3)} />
        {p > 0 && <circle cx={tipX} cy={tipY} r={14} fill="#fff" stroke={R} strokeWidth={5} />}
        <text x={px(0) + 26} y={py(4.7) - 22} fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff" opacity={prog(s, 54.6, 0.3)}>$4.7</text>
        {p > 0 && <text x={tipX - 24} y={tipY - 30} textAnchor="end" fontFamily={S.bold} fontWeight={900} fontSize={64} fill={p >= 1 ? R : "#fff"}>${tipV.toFixed(tipV < 10 ? 1 : 0)}</text>}
      </svg>
      {s >= 56.75 && <div style={{ position: "absolute", left: 1180, top: 330, fontFamily: S.bold, fontWeight: 900, fontSize: 150, color: R, WebkitTextStroke: "8px #2a0303", paintOrder: "stroke fill", textShadow: `0 0 40px ${R}`, transform: `rotate(-6deg) scale(${slam(s, 56.75)})` }}>≈8×</div>}
    </Cam>
    <Tag x={70} y={70} text="CERIUM OXIDE" sub="PRICE PER KG · 2010" t={54.55} cps={20} color={R} size={42} />
    <Src text="Source: East Asia Forum (2013): $4.7/kg (Apr 2010) → $36/kg (Oct 2010) · in-between path illustrative" t={55.0} />
  </AbsoluteFill>;
};
