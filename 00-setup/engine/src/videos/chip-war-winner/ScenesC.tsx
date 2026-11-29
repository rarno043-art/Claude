// chip-war-winner scenes: Round three (China) + the verdict + ending.
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, Depth, Flash, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox, Standee } from "../../styles/stickstory/fx2";
import { axy, BeamUp, BigNum, C, Card, Chip, CN_RED, Coin, Crate, DUR, FlagCN, FlagUS, G, GR, JENSEN, Label, MAPA, MAPW, MapView, MK, Pennant, PLACES, q2, R, Route, slam, Src, Stamp, StandSvg, T, TW_GOLD, US_BLUE, Wafer, WEI, wxy } from "./common";
import { B22_END, SCORE_ROWS } from "./ScenesB";
import { Arena, Bar3D, ChartFloor, CORNERS, FabSet, FloorLabel, grow, plate, RoundCard, Scorecard, WarehouseSet } from "./Sets";

const P = (k: keyof typeof PLACES) => PLACES[k] as unknown as [number, number];
const A_HK = axy(...P("hk")), A_SZ = axy(...P("shenzhen")), A_BJ = axy(...P("beijing")), A_SH = axy(...P("shanghai"));
const W_WASH = wxy(...P("wash")), W_TW = wxy(...P("hsinchu")), W_BJ = wxy(...P("beijing"));

// ================= 36. ROUND 3 =================
export const C1_END = T("On paper") - 0.1;
export const C1: React.FC = () => {
  const tR = T("Round three"), tC = T("China", tR);
  return <Arena cam={[{ t: B22_END - 0.3, x: 960, y: 560, z: 1.0 }, { t: tR + 0.3, x: 1340, y: 600, z: 1.3 }, { t: C1_END + 0.3, x: 1360, y: 600, z: 1.36 }]} spot={() => "wei"}
    cast={{ ace: { pose: [{ t: 0, p: "fold" }], expr: [{ t: 0, e: "focused" }] }, mei: { pose: [{ t: 0, p: "idle" }], expr: [{ t: 0, e: "neutral" }] }, wei: { pose: [{ t: 0, p: "fold" }, { t: tC, p: "flex", stiff: 220 }], expr: [{ t: 0, e: "focused" }, { t: tC, e: "smirk" }] } }}
    hud={<><RoundCard n={3} t={tR} t2={C1_END + 0.3} color={CN_RED} who="CHINA" /><Flash t={tR} d={0.25} max={0.4} /></>} />;
};

// ================= 37. three doors slam shut =================
export const C2_END = T("But look at") - 0.1;
const Door: React.FC<{ x: number; t: number; label: string; icon: React.ReactNode; color: string }> = ({ x, t, label, icon, color }) => { const { s } = useSec(); const shut = prog(s, t, 0.35, Easing.in(Easing.cubic));
  return <g transform={`translate(${x},560)`}>
    <rect x={-190} y={-280} width={380} height={520} rx={12} fill="#120d18" stroke="#3a2f48" strokeWidth={10} />
    <g opacity={1 - shut * 0.6}>{icon}</g>
    <g transform={`scale(${shut},1)`} style={{ transformOrigin: "-180px 0" }}><rect x={-180} y={-270} width={180} height={500} fill="#4a3a28" stroke={S.ink} strokeWidth={6} /></g>
    <g transform={`translate(180,0) scale(${shut},1) translate(-180,0)`}><rect x={0} y={-270} width={180} height={500} fill="#4a3a28" stroke={S.ink} strokeWidth={6} /></g>
    {shut > 0.98 && <g transform={`scale(${slam(s, t + 0.35)})`}><path d="M-120,-150 L120,110 M120,-150 L-120,110" stroke={R} strokeWidth={26} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 14px ${R})` }} /></g>}
    <text x={0} y={320} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill={color} stroke="#000" strokeWidth={6} paintOrder="stroke">{label}</text></g>; };
export const C2: React.FC = () => {
  const { s } = useSec(); const t1 = T("No top A I chips"), t2 = T("No advanced machines"), t3 = T("no advanced factory");
  return <Card tint="#2a0e12">
    <Cam keys={[{ t: C1_END - 0.3, x: 960, y: 560, z: 1.0 }, { t: C2_END + 0.3, x: 960, y: 560, z: 1.05 }]} shake={[{ t: t1 + 0.35, amp: 10 }, { t: t2 + 0.35, amp: 10 }, { t: t3 + 0.35, amp: 12 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Door x={460} t={t1} label="US AI CHIPS" color="#9fc0ff" icon={<Chip w={170} color={GR} label="AI" />} />
        <Door x={960} t={t2} label="DUTCH MACHINES" color="#d6c8ff" icon={<g><rect x={-130} y={-80} width={260} height={160} rx={12} fill="#dcd8ee" stroke={S.ink} strokeWidth={6} /><rect x={-30} y={-64} width={60} height={128} fill="#1d1a3c" /></g>} />
        <Door x={1460} t={t3} label="TAIWAN FACTORY" color={TW_GOLD} icon={<Wafer r={110} tint={TW_GOLD} />} />
      </svg>
    </Cam>
    <Label x={960} y={70} text="ON PAPER: CHINA SHOULD BE LOSING" t={C1_END + 0.2} size={56} color="#fff" align="center" />
  </Card>;
};

// ================= 38. Jensen Huang: "95% to zero" =================
export const C3_END = T("Analysts count") - 0.1;
const Jensen: React.FC<{ pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: any }[] }> = ({ pose, expr }) => { const Pp = usePose2(pose); const E = useExpr2(expr);
  return <Character id="jh" x={470} y={555} R={100} L={JENSEN} pose={Pp.pose} impact={Pp.impact} expr={E} rim="#b8ff9a" />; };
export const C3: React.FC = () => {
  const { s } = useSec(); const tR = T("used to rule"), tJ = T("Jensen Huang"), t95 = T("ninety-five percent"), tZ = T("to zero");
  const pct = s < t95 ? 95 : interpolate(s, [tZ - 0.2, tZ + 0.6], [95, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cam = [{ t: C2_END - 0.3, x: 960, y: 480, z: 1.0 }, { t: tJ, x: 860, y: 470, z: 1.1 }, { t: t95 - 0.2, x: 960, y: 400, z: 1.2 }, { t: tZ + 0.2, x: 1000, y: 390, z: 1.32 }, { t: C3_END + 0.3, x: 820, y: 450, z: 1.36 }];
  return <AbsoluteFill style={{ background: "#040604" }}>
    <Cam keys={cam}>
      {plate("Stage")}
      <div style={{ position: "absolute", left: 512, top: 112, width: 896, height: 516, borderRadius: 6, background: "radial-gradient(ellipse at 50% 40%, #0f2a10, #050a05)", overflow: "hidden", fontFamily: S.bold, color: "#fff", textAlign: "center" }}>
        <div style={{ marginTop: 40, fontSize: 40, fontWeight: 900, letterSpacing: "0.1em", color: "#a8ff7a" }}>NVIDIA · CHINA AI-CHIP SHARE</div>
        {s >= tR && <div style={{ marginTop: 30, fontSize: 230, fontWeight: 900, lineHeight: 1, color: pct > 50 ? GR : R, textShadow: `0 0 40px ${pct > 50 ? GR : R}` }}>{Math.round(pct)}%</div>}
        {s >= tZ + 0.4 && <div style={{ fontFamily: S.hand, fontSize: 44, fontWeight: 700, color: "#fff", opacity: prog(s, tZ + 0.4, 0.3) }}>— his words</div>}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Jensen pose={[{ t: 0, p: "idle" }, { t: tR, p: "present2" }, { t: t95, p: "point", stiff: 200 }, { t: tZ + 0.3, p: "shrug" }]} expr={[{ t: 0, e: "happy" }, { t: tR, e: "happy" }, { t: t95, e: "focused" }, { t: tZ + 0.3, e: "sad" }]} />
      </svg>
      <Depth d={0.7}>{plate("Crowd")}</Depth>
    </Cam>
    <Tag x={70} y={70} text="JENSEN HUANG" sub="NVIDIA CO-FOUNDER, LONGTIME CEO" t={tJ} cps={22} color={GR} size={42} />
    <Src text="Huang's own description of Nvidia's China share (counting chips it can legally sell)" t={tZ + 0.5} />
  </AbsoluteFill>;
};

// ================= 39. IDC: Nvidia 34% vs Huawei 28%; buyers switching =================
export const C4_END = T("And China is making") - 0.1;
export const C4: React.FC = () => {
  const { s } = useSec(); const t34 = T("thirty-four"), t28 = T("twenty-eight percent"), tE = T("Either way"), tSw = T("switching to Chinese");
  const hN = 34 * 15 * grow(s, t34 - 0.2), hH = 28 * 15 * grow(s, t28 - 0.2);
  return <AbsoluteFill>
    <ChartFloor tilt={interpolate(s, [C3_END, C4_END], [62, 54], clamp)} z={interpolate(s, [C3_END, C4_END], [0.9, 1.0], clamp)} color="#8fe36a" bg="radial-gradient(ellipse at 50% 20%, #1d2e14 0%, #070c05 55%, #020301 100%)">
      <Bar3D x={-340} h={hN} c1="#5fd13a" c2="#163a0c" top="#c9ffaa" glow="rgba(118,255,58,0.5)" />
      <Bar3D x={340} h={hH} c1="#ff4234" c2="#6a0e08" top="#ffb0a6" glow="rgba(255,66,52,0.5)" />
      <FloorLabel x={-340} text="NVIDIA" color="#c9ffaa" o={grow(s, t34 - 0.2, 0.3)} />
      <FloorLabel x={340} text="HUAWEI" color="#ffb0a6" o={grow(s, t28 - 0.2, 0.3)} />
    </ChartFloor>
    {s >= tE && <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 10 }, (_, i) => { const st = tE + 0.3 + i * 0.18, u = (s - st) / 0.9; if (u < 0 || u > 1) return null; const p = q2([700, 360], [960, 140], [1240, 420], Easing.inOut(Easing.quad)(u)); return <g key={i} transform={`translate(${p[0]},${p[1]})`}><Coin r={24} /></g>; })}</svg>}
    <Tag x={70} y={70} text="CHINA DATA-CENTRE AI CHIPS" sub="H1 2026 · IDC" t={C3_END + 0.3} cps={24} color={GR} size={40} />
    {s >= t34 && <BigNum x={560} y={170} t={t34} text={<span style={{ color: GR }}>34%</span>} size={130} />}
    {s >= t28 && <BigNum x={1360} y={300} t={t28} text={<span style={{ color: CN_RED }}>28%</span>} size={130} />}
    {s >= tSw && <Label x={960} y={940} text="BUYERS ARE SWITCHING →" t={tSw} size={58} color={G} align="center" />}
    <Src text="Source: IDC via The Standard (2026). Huang's 0% counts only chips Nvidia can legally sell." t={t34 + 0.5} />
  </AbsoluteFill>;
};

// ================= 40. Huawei Kirin 100M+ · SMIC 7 nm (5 nm?) =================
export const C5_END = T("But that's not") - 0.1;
export const C5: React.FC = () => {
  const { s } = useSec(); const tK = T("one hundred million"), tS = T("S M I C is making"), t5 = T("five-nanometre class"), tNC = T("not confirmed");
  const n = Math.min(40, Math.floor(prog(s, C4_END + 0.2, tK - C4_END + 0.3) * 40));
  const showSmic = s >= tS - 0.2; const flip = interpolate(s, [t5, t5 + 0.15, t5 + 0.3], [1, 0, 1], clamp); const is5 = s >= t5 + 0.15;
  return <FabSet hue={-28} cam={[{ t: C4_END - 0.3, x: 960, y: 520, z: 1.0 }, { t: tK, x: 960, y: 500, z: 1.06 }, { t: tS - 0.2, x: 960, y: 520, z: 1.0 }, { t: C5_END + 0.3, x: 960, y: 520, z: 1.08 }]} belt={false}
    hud={<><Tag x={70} y={70} text={showSmic ? "SMIC" : "HUAWEI · KIRIN CHIPS"} sub={showSmic ? "CHINA'S BIGGEST CHIPMAKER" : "PHONE CHIPS MADE IN CHINA"} t={showSmic ? tS : C4_END + 0.3} cps={24} color={CN_RED} size={40} />
      {s >= tK && !showSmic && <BigNum x={960} y={120} t={tK} text={<span style={{ color: G }}>100,000,000+</span>} size={120} />}
      {s >= tNC && <div style={{ position: "absolute", left: 1200, top: 640 }}><Stamp text="NOT CONFIRMED" t={tNC} size={60} color={G} rot={-8} /></div>}
      {!showSmic && <Src text="Source: The Star, Oct 13 2026" t={tK + 0.4} />}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {!showSmic && Array.from({ length: n }, (_, i) => { const col = i % 8, row = Math.floor(i / 8); return <g key={i} transform={`translate(${600 + col * 92 + (row % 2) * 46},${900 - row * 70})`}><Chip w={78} color={CN_RED} glow={0.3} /></g>; })}
      {!showSmic && s < tK && Array.from({ length: 4 }, (_, i) => { const ph = ((s * 1.6 + i / 4) % 1); return <g key={i} transform={`translate(${780 + i * 120},${-80 + ph * 700})`}><Chip w={70} color={CN_RED} glow={0.3} /></g>; })}
      {showSmic && <g transform={`translate(960,560) scale(${slam(s, tS - 0.2) * flip},${slam(s, tS - 0.2)})`}><Chip w={300} color={CN_RED} label={is5 ? "5nm?" : "7nm"} /></g>}
      {showSmic && <ellipse cx={960} cy={780} rx={260} ry={34} fill={CN_RED} opacity={0.25} />}
    </svg>
  </FabSet>;
};

// ================= 41. card: not the most surprising part =================
export const C6_END = T("Now remember") - 0.1;
export const C6: React.FC = () => <Card tint="#2a1030"><HandText x={960} y={440} text="But that's not the most surprising part…" t={C5_END + 0.15} wps={5} size={78} align="center" color="#fff" /></Card>;

// ================= 42. warehouse: US allows H200 sales, China says no thanks =================
export const C7_END = T("Back in January") - 0.1;
const WeiActor: React.FC<{ t: number }> = ({ t }) => { const Pp = usePose2([{ t: 0, p: "fold" }, { t, p: "push", stiff: 240 }, { t: t + 1.2, p: "nope" }]); const E = useExpr2([{ t: 0, e: "focused" }, { t, e: "angry" }, { t: t + 1.2, e: "smirk" }]);
  return <Character id="wei2" x={1500} y={640} R={110} L={WEI} pose={Pp.pose} impact={Pp.impact} expr={E} rim="#ffb0a6" />; };
export const C7: React.FC = () => {
  const { s } = useSec(); const tA = T("America decided to allow"), tH = T("the H two hundred"), tN = T("no thanks");
  const push = s < tN ? 0 : interpolate(s, [tN, tN + 0.5], [0, -520], { ...clamp, easing: Easing.out(Easing.cubic) });
  const cam = [{ t: C6_END - 0.3, x: 900, y: 520, z: 1.0 }, { t: tA, x: 960, y: 560, z: 1.06 }, { t: tN - 0.1, x: 1100, y: 600, z: 1.2 }, { t: C7_END + 0.3, x: 1000, y: 600, z: 1.15 }];
  return <WarehouseSet cam={cam} glow={1.4}
    hud={<>{s < tA && <BigNum x={960} y={200} t={C6_END + 0.4} text={<span style={{ color: GR }}>600,000</span>} size={130} />}
      {s >= tA && <div style={{ position: "absolute", left: 120, top: 150 }}><Stamp text="US: ALLOWED" sub="CASE BY CASE" t={tA + 0.4} size={62} color={GR} rot={-6} /></div>}
      {s >= tN && <Label x={1300} y={180} text="CHINA: “NO THANKS.”" t={tN} size={70} color={CN_RED} align="center" />}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {s >= tA - 0.3 && <g transform={`translate(${1060 + push},${790 - (push ? Math.sin(Math.min(1, (s - tN) * 2) * Math.PI) * 60 : 0)}) rotate(${push * 0.03})`}><g transform={`scale(${slam(s, tA - 0.3)})`}><Crate w={280} color={GR} label="H200" /></g></g>}
      {s >= tH && <Sparkle x={1060} y={700} t={tH} size={50} color={GR} />}
      <WeiActor t={tN} />
    </svg>
  </WarehouseSet>;
};

// ================= 43. customs: blocked, a few pass, zero sold =================
export const C8_END = T("China is now the one") - 0.1;
export const C8: React.FC = () => {
  const { s } = useSec(); const tB = T("block the chips"), tF = T("Later only a few"), tZ = T("not a single one");
  const up = s >= tF + 0.3 && s < tF + 2.4 ? prog(s, tF + 0.3, 0.4) * (1 - prog(s, tF + 2.0, 0.4)) : 0; const ang = -up * 80;
  const crates = Array.from({ length: 4 }, (_, i) => { const st = C7_END + i * 0.6; let x = -200 + (s - st) * 360; const pass = i < 2; const stopX = 880 - i * 170;
    if (!pass || s < tF + 0.6) x = Math.min(x, stopX); else { const go = s - (tF + 0.6 + i * 0.4); x = go > 0 ? stopX + go * 600 : stopX; }
    return s >= st ? <g key={i} transform={`translate(${x},780)`}><Crate w={i < 2 ? 120 : 150} color={GR} label="H200" /></g> : null; });
  return <AbsoluteFill style={{ background: "#060a1f" }}>
    <Cam keys={[{ t: C7_END - 0.3, x: 960, y: 520, z: 1.0 }, { t: tB, x: 980, y: 560, z: 1.12 }, { t: tZ - 0.2, x: 980, y: 560, z: 1.12 }, { t: C8_END + 0.3, x: 960, y: 540, z: 1.04 }]} shake={[{ t: tB + 0.3, amp: 10 }]}>
      {plate("Border")}
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {crates}
        <g transform={`translate(1090,650) rotate(${ang})`}><rect x={0} y={-14} width={720} height={28} rx={8} fill="url(#barr)" stroke={S.ink} strokeWidth={5} />
          <defs><pattern id="barr" width="80" height="28" patternUnits="userSpaceOnUse"><rect width="40" height="28" fill="#ff3b30" /><rect x="40" width="40" height="28" fill="#f4f4f4" /></pattern></defs></g>
        <circle cx={1090} cy={650} r={18} fill="#222" stroke={S.ink} strokeWidth={4} />
      </svg>
      {s >= tB + 0.3 && s < tF && <div style={{ position: "absolute", left: 1200, top: 360 }}><Stamp text="BLOCKED" t={tB + 0.3} size={70} rot={-8} /></div>}
    </Cam>
    <Tag x={70} y={70} text="JANUARY 2026" sub="BEIJING TELLS CUSTOMS TO BLOCK H200s (REPORTED)" t={C7_END + 0.3} cps={26} color={CN_RED} size={40} />
    {s >= tF && s < tZ && <Label x={960} y={210} text="A FEW BUYERS: CASE-BY-CASE APPROVAL" t={tF + 0.2} size={48} color={G} align="center" />}
    {s >= tZ && <BigNum x={1380} y={220} t={tZ} text={<>H200s SOLD: <span style={{ color: R }}>0</span></>} size={90} rot={-3} />}
    {s >= tZ && <Src text="US Commerce Secretary to lawmakers, as reported by Bloomberg Law (2026)" t={tZ + 0.4} />}
  </AbsoluteFill>;
};

// ================= 44. map: China closes the door; money stays home =================
export const C9_END = T("But there is a price") - 0.1;
export const C9: React.FC = () => {
  const { s } = useSec(); const tD = T("closing the door"), tW = T("every Nvidia chip"), tHu = T("is one Huawei chip"), tM = T("money to stay at home");
  const keys: MK[] = [{ t: C8_END - 0.3, x: 1600, y: 1500, z: 0.9, tilt: 40, rz: -4 }, { t: tW, x: 1560, y: 1600, z: 1.2, tilt: 48, rz: -6 }, { t: tM - 0.2, x: 1650, y: 1250, z: 0.7, tilt: 40 }, { t: C9_END + 0.3, x: 1660, y: 1200, z: 0.74, tilt: 42 }];
  const door = prog(s, tD + 0.1, 0.4, Easing.out(Easing.bounce));
  const coin = (() => { if (s < tW + 0.2) return null; const u = Math.min(1, (s - tW - 0.2) / 1.6); const start = [A_HK[0] + 260, A_HK[1] + 120]; const toNv = [A_HK[0] + 40, A_HK[1] - 40];
    const p = u < 0.5 ? q2(start, [A_HK[0] + 200, A_HK[1] - 120], toNv, u * 2) : q2(toNv, [A_HK[0] - 60, A_HK[1] - 260], [A_SZ[0], A_SZ[1] - 20], (u - 0.5) * 2); return <g transform={`translate(${p[0]},${p[1]})`}><Coin r={34} /></g>; })();
  const pile = Math.floor(prog(s, tM, 1.0) * 18);
  const svg = <>{coin}{Array.from({ length: pile }, (_, i) => <g key={i} transform={`translate(${A_BJ[0] - 100 + (i % 6) * 40 + Math.floor(i / 6) * 20},${(A_BJ[1] + A_SH[1]) / 2 + 200 - Math.floor(i / 6) * 22})`}><Coin r={30} /></g>)}</>;
  const stand = <>
    <Standee x={A_HK[0] + 40} y={A_HK[1] - 20}><StandSvg w={260} h={260}><g transform="scale(1)"><rect x={-110} y={-120} width={220} height={230} rx={8} fill="#1a1a22" stroke={S.ink} strokeWidth={6} /><rect x={-100} y={-110} width={100 * door} height={210} fill="#7a1d18" stroke={S.ink} strokeWidth={5} /><rect x={100 - 100 * door} y={-110} width={100 * door} height={210} fill="#7a1d18" stroke={S.ink} strokeWidth={5} /></g></StandSvg></Standee>
    <Standee x={A_SZ[0]} y={A_SZ[1]}><BeamUp t={tHu} h={300} color={CN_RED} w={36} /></Standee>
  </>;
  return <AbsoluteFill>
    <MapView map={MAPA} keys={keys} svg={svg} stand={stand} />
    <Label x={960} y={110} text="CHINA CLOSES THE DOOR" t={tD} t2={tW} size={64} color={CN_RED} align="center" />
    {s >= tW && s < tM && <Label x={960} y={110} text="EVERY NVIDIA CHIP = ONE LESS HUAWEI CHIP" t={tW} size={52} color="#fff" align="center" />}
    {s >= tM && <Label x={960} y={110} text="KEEP THE MONEY AT HOME" t={tM} size={64} color={G} align="center" />}
    <Tag x={70} y={880} text="SHENZHEN" sub="HUAWEI HQ" t={tHu} cps={22} color={CN_RED} size={40} />
  </AbsoluteFill>;
};

// ================= 45. the price: lower yields, 20-50% more cost =================
export const C10_END = T("And China still") - 0.1;
export const C10: React.FC = () => {
  const { s } = useSec(); const tC = T("cost more to make"), tN = T("twenty to fifty"), tBr = T("come out of the factory broken");
  const wafers = Array.from({ length: 9 }, (_, i) => { const x = ((s - C9_END) * 170 + i * 240) % 2160 - 120; const bad = i % 3 === 1; const drop = bad && x > 1000 ? (x - 1000) : 0;
    return <g key={i} transform={`translate(${x},${770 + Math.min(300, drop * 1.5)}) rotate(${drop * 0.4})`} opacity={drop > 160 ? 0.3 : 1}><Wafer r={62} tint={CN_RED} crack={bad && s > tBr - 1} /></g>; });
  return <FabSet hue={-28} cam={[{ t: C9_END - 0.3, x: 960, y: 560, z: 1.0 }, { t: C10_END + 0.3, x: 1020, y: 580, z: 1.1 }]}
    hud={<><Tag x={70} y={70} text="THE PRICE" sub="MORE CHIPS COME OUT BROKEN" t={tC} cps={22} color={CN_RED} size={42} />
      {s >= tN && <div style={{ position: "absolute", left: 1060, top: 230, transform: `rotate(-6deg) scale(${slam(s, tN)})`, transformOrigin: "50% 50%", background: "#fff6ea", border: "10px solid #000", borderRadius: 18, padding: "10px 30px", fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: R, boxShadow: "0 0 40px rgba(255,59,48,0.6)" }}>+20–50%<div style={{ fontSize: 30, color: "#222" }}>COST PER CHIP</div></div>}
      <Src text="Estimate: TechInsights via 3DNews (2026)" t={tN + 0.5} /></>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <rect x={1080} y={880} width={360} height={200} fill="#1d1012" stroke={S.ink} strokeWidth={6} /><text x={1260} y={990} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill={R}>REJECTS</text>
      {wafers}
    </svg>
  </FabSet>;
};

// ================= 46. self-sufficiency tube: 14-33% now, 80% target 2030 =================
export const C11_END = T("Round three score") - 0.1;
export const C11: React.FC = () => {
  const { s } = useSec(); const tE = T("Estimates for"), t14 = T("fourteen to thirty-three"), tT = T("The target is");
  const lvl = s < t14 ? 0 : 14 + (33 - 14) * (0.5 + 0.5 * Math.sin((s - t14) * 2.2)) * prog(s, t14, 0.6);
  const X = 760, Y0 = 940, H = 800; const y = (p: number) => Y0 - H * p / 100;
  return <Card tint="#2a1012">
    <Cam keys={[{ t: C10_END - 0.3, x: 960, y: 540, z: 1.0 }, { t: tT, x: 900, y: 520, z: 1.04 }, { t: C11_END + 0.3, x: 880, y: 420, z: 1.12 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <rect x={X - 110} y={y(100)} width={220} height={H} rx={110} fill="rgba(255,255,255,0.06)" stroke="#d9dbe8" strokeWidth={8} />
        <rect x={X - 96} y={y(lvl)} width={192} height={Y0 - y(lvl) - 10} rx={40} fill={CN_RED} style={{ filter: `drop-shadow(0 0 20px ${CN_RED})` }} />
        {[14, 33].map((p) => s >= t14 && <g key={p}><line x1={X - 140} y1={y(p)} x2={X + 140} y2={y(p)} stroke="#fff" strokeWidth={5} strokeDasharray="14 10" /><text x={X + 160} y={y(p) + 14} fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">{p}%</text></g>)}
        {s >= tT && <g transform={`translate(${X + 140},${y(80)}) scale(${slam(s, tT)})`}><line x1={-280} y1={0} x2={0} y2={0} stroke={G} strokeWidth={8} /><g transform="translate(10,-150)"><Pennant w={170} color={G} text="2030" /></g></g>}
      </svg>
      {s >= t14 && <Label x={1300} y={720} text="SUPPLIED BY CHINA ITSELF (2024)" t={t14 + 0.2} size={46} align="center" />}
      {s >= tT && <Label x={1300} y={300} text="TARGET: 80% BY 2030" t={tT + 0.3} size={60} color={G} align="center" />}
    </Cam>
    <Tag x={70} y={70} text="HOW MUCH CHINA MAKES ITSELF" sub="ESTIMATES DIFFER BY METHOD" t={tE} cps={24} color={CN_RED} size={40} />
    <Src text="Goldman Sachs (14%, by value) · Nikkei (33%) · target: Nikkei / TrendForce" t={t14 + 0.6} />
  </Card>;
};

// ================= 47. score round 3 =================
export const C12_END = T("So who wins") - 0.1;
export const C12: React.FC = () => {
  const tS = T("Round three score"), tW = T("China wins its own"), tSl = T("Slowly and expensively");
  return <Arena cam={[{ t: C11_END - 0.3, x: 1100, y: 560, z: 1.1 }, { t: C12_END + 0.3, x: 1160, y: 580, z: 1.18 }]} spot={() => "wei"}
    cast={{ ace: { pose: [{ t: 0, p: "fold" }], expr: [{ t: 0, e: "focused" }] }, mei: { pose: [{ t: 0, p: "idle" }, { t: tW, p: "think" }], expr: [{ t: 0, e: "neutral" }] }, wei: { pose: [{ t: 0, p: "fold" }, { t: tW, p: "cheer", stiff: 220 }, { t: tSl, p: "shrug" }], expr: [{ t: 0, e: "focused" }, { t: tW, e: "laugh" }, { t: tSl, e: "worried" }] } }}
    hud={<><Scorecard t={tS - 0.1} x={70} y={130} rows={SCORE_ROWS(0, 0, tW)} />{C12_END && <Label x={1420} y={90} text="slowly · expensively" t={tSl} size={46} color={CN_RED} align="center" />}</>} />;
};

// ================= 48. verdict: three winners; each needs the others =================
export const C13_END = T("And here is the twist") - 0.1;
export const C13: React.FC = () => {
  const { s } = useSec(); const tUS = T("The United States wins"), tTW = T("Taiwan wins the factory", tUS), tCN = T("China wins its home"), t3 = T("Three rounds", tCN), tN = T("still needs something");
  const tri = [[CORNERS.ace[0], CORNERS.ace[1] - 120], [CORNERS.mei[0], CORNERS.mei[1] - 120], [CORNERS.wei[0], CORNERS.wei[1] - 120]];
  return <Arena cam={[{ t: C12_END - 0.3, x: 960, y: 520, z: 1.0 }, { t: t3, x: 960, y: 540, z: 1.0 }, { t: C13_END + 0.3, x: 960, y: 560, z: 1.06 }]}
    spot={(t) => t < tUS ? "all" : t < tTW ? "ace" : t < tCN ? "mei" : t < t3 ? "wei" : "all"}
    cast={{ ace: { pose: [{ t: 0, p: "fold" }, { t: tUS, p: "flex" }, { t: t3, p: "cheer" }, { t: tN, p: "presentL" }], expr: [{ t: 0, e: "focused" }, { t: tUS, e: "laugh" }, { t: tN, e: "happy" }] },
      mei: { pose: [{ t: 0, p: "idle" }, { t: tTW, p: "flex" }, { t: t3, p: "cheer" }, { t: tN, p: "shrug" }], expr: [{ t: 0, e: "focused" }, { t: tTW, e: "laugh" }, { t: tN, e: "happy" }] },
      wei: { pose: [{ t: 0, p: "fold" }, { t: tCN, p: "flex" }, { t: t3, p: "cheer" }, { t: tN, p: "present2" }], expr: [{ t: 0, e: "focused" }, { t: tCN, e: "laugh" }, { t: tN, e: "happy" }] } }}
    hud={<>{s < tN && <Scorecard t={C12_END + 0.2} x={660} y={30} scale={1} rows={SCORE_ROWS(tUS, tTW, tCN, 0)} />}
      {s >= tN && <svg width={1920} height={1080} style={{ position: "absolute" }}>{[[0, 1], [1, 2], [2, 0]].map(([a, b], i) => <Route key={i} a={tri[a]} b={tri[b]} bend={i === 2 ? 220 : -160} t={tN + i * 0.2} color={G} w={8} />)}</svg>}
      {s >= tN && <Label x={960} y={60} text="EACH ONE STILL NEEDS THE OTHERS" t={tN + 0.2} size={60} color={G} align="center" />}</>} />;
};

// ================= 49. twist map: bans slowed China... and pushed it to build =================
export const C14_END = T("Before twenty twenty-two") - 0.1;
export const C14: React.FC = () => {
  const { s } = useSec(); const tM = T("meant to stop China"), tSl = T("slowed it down"), tR = T("strongest reason"), tB = T("build everything itself");
  const cities: [number, number][] = [[116.4, 39.9], [121.47, 31.23], [114.06, 22.54], [113.26, 23.13], [104.07, 30.67], [114.3, 30.59], [108.94, 34.34], [118.8, 32.06], [120.15, 30.27], [117.2, 39.13], [106.55, 29.56], [113.63, 34.75]];
  const keys: MK[] = [{ t: C13_END - 0.3, x: 1600, y: 1000, z: 0.62, tilt: 34 }, { t: tR, x: 1600, y: 1000, z: 0.66, tilt: 38 }, { t: C14_END + 0.3, x: 1560, y: 1040, z: 0.78, tilt: 46, rz: -4 }];
  const wall = prog(s, tM, 0.5, Easing.out(Easing.back(1.3)));
  const stand = <>
    <Standee x={2260} y={1300}>{wall > 0 && <div style={{ position: "absolute", left: -700, top: -220 * wall, width: 1400, height: 220 * wall, background: "repeating-linear-gradient(90deg, #5a1a16 0 120px, #3a0e0c 120px 126px)", border: "8px solid #1a0505", boxShadow: "0 0 40px rgba(255,59,48,0.5)", opacity: 1 - prog(s, tR, 0.6) * 0.5 }}><div style={{ textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: "#ffb0a6", marginTop: 50 }}>BANS</div></div>}</Standee>
    {cities.map(([lo, la], i) => { const p = axy(lo, la); return <Standee key={i} x={p[0]} y={p[1]}><BeamUp t={tB - 0.6 + i * 0.12} h={260} color={CN_RED} w={30} /></Standee>; })}
  </>;
  return <AbsoluteFill>
    <MapView map={MAPA} keys={keys} stand={stand} />
    <Label x={960} y={110} text="THE TWIST" t={C13_END + 0.2} t2={tSl} size={72} color={G} align="center" />
    {s >= tSl && s < tR && <Label x={960} y={110} text="AT THE CUTTING EDGE: SLOWED DOWN" t={tSl} size={56} color="#fff" align="center" />}
    {s >= tR && <Label x={960} y={110} text="BUT: THE BIGGEST REASON TO BUILD ITS OWN" t={tR} size={52} color={CN_RED} align="center" />}
  </AbsoluteFill>;
};

// ================= 50. carts: before 2022 vs today =================
export const C15_END = T("So right now") - 0.1;
const Cart: React.FC<{ color: string; n: number }> = ({ color, n }) => <g><path d="M-200,-120 L-160,60 L180,60 L210,-120Z" fill="none" stroke="#d9dbe8" strokeWidth={12} strokeLinejoin="round" /><path d="M-260,-170 L-200,-120" stroke="#d9dbe8" strokeWidth={12} strokeLinecap="round" />
  {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${-120 + (i % 4) * 85},${-40 - Math.floor(i / 4) * 70})`}><Chip w={66} color={color} glow={0.5} /></g>)}
  <circle cx={-130} cy={100} r={26} fill="#2a2a36" stroke="#d9dbe8" strokeWidth={6} /><circle cx={150} cy={100} r={26} fill="#2a2a36" stroke="#d9dbe8" strokeWidth={6} /></g>;
export const C15: React.FC = () => {
  const { s } = useSec(); const tT = T("Today they are being pushed");
  return <Card tint="#16162a">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <line x1={960} y1={140} x2={960} y2={1000} stroke="rgba(255,255,255,0.2)" strokeWidth={6} strokeDasharray="20 16" />
      <g transform={`translate(480,640) scale(${slam(s, C14_END + 0.2)})`}><Cart color={US_BLUE} n={8} /></g>
      {s >= tT && <g transform={`translate(1440,640) scale(${slam(s, tT)})`}><Cart color={CN_RED} n={8} /></g>}
    </svg>
    <Label x={480} y={180} text="BEFORE 2022" t={C14_END + 0.2} size={70} color="#9fc0ff" align="center" />
    <Label x={480} y={860} text="happily buying American chips" t={C14_END + 0.6} size={44} color="#fff" align="center" />
    {s >= tT && <><Label x={1440} y={180} text="TODAY" t={tT} size={70} color={CN_RED} align="center" /><Label x={1440} y={860} text="pushed to buy Chinese" t={tT + 0.3} size={44} color="#fff" align="center" /></>}
  </Card>;
};

// ================= 51. world: nobody has won yet... who wins in 2030? =================
export const C16_END = T("Because the next") - 0.1;
export const C16: React.FC = () => {
  const { s } = useSec(); const tN = T("nobody has won"), tA = T("America is ahead"), tI = T("Taiwan is irreplaceable"), tC = T("And China is catching"), tQ = T("The real question"), t30 = T("twenty thirty", tQ);
  const W_AZ = wxy(-112.07, 33.45);
  const keys: MK[] = [{ t: C15_END - 0.3, x: 4400, y: 1150, z: 0.42, tilt: 30 }, { t: tQ, x: 4420, y: 1150, z: 0.4, tilt: 28 }, { t: C16_END + 0.3, x: 4420, y: 1150, z: 0.39, tilt: 27 }];
  const stand = <>
    <Standee x={W_WASH[0]} y={W_WASH[1]}><BeamUp t={tA} h={700} color={US_BLUE} w={70} /></Standee>
    <Standee x={W_TW[0]} y={W_TW[1]}><BeamUp t={tI} h={700} color={TW_GOLD} w={70} /></Standee>
    <Standee x={W_BJ[0]} y={W_BJ[1]}><BeamUp t={tC} h={560 + 140 * prog(s, tC + 0.6, 2.5)} color={CN_RED} w={70} /></Standee>
  </>;
  return <AbsoluteFill>
    <MapView map={MAPW} keys={keys} stand={stand} />
    <Label x={960} y={110} text="NOBODY HAS WON. YET." t={tN} t2={tQ} size={64} color="#fff" align="center" />
    {s >= tA && s < tQ && <Tag x={70} y={760} text="USA: AHEAD" t={tA} cps={22} color={US_BLUE} size={40} />}
    {s >= tI && s < tQ && <Tag x={70} y={860} text="TAIWAN: IRREPLACEABLE" t={tI} cps={22} color={TW_GOLD} size={40} />}
    {s >= tC && s < tQ && <Tag x={70} y={960} text="CHINA: CATCHING UP" t={tC} cps={22} color={CN_RED} size={40} />}
    {s >= t30 && <BigNum x={960} y={380} t={t30} text={<span style={{ color: G }}>2030?</span>} size={220} rot={-3} />}
  </AbsoluteFill>;
};

// ================= 52. end card: whoever makes the chips writes the rules =================
export const C17: React.FC = () => {
  const { s } = useSec(); const tR = T("help write the rules"), tW = T("So who do you"), tC = T("Tell me in the comments");
  return <Card tint="#14203a">
    <Cam keys={[{ t: C16_END - 0.3, x: 960, y: 540, z: 1 }, { t: DUR, x: 960, y: 540, z: 1.08 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Particles w={1920} h={1080} n={70} color="rgba(71,215,255,0.35)" seed="end" rise={30} />
        <g transform={`translate(960,${s < tW ? 450 : 380}) scale(${slam(s, C16_END + 0.2) * (s < tW ? 1 : 0.55)})`}><Chip w={300} color={C} label="AI" glow={0.8 + 0.3 * Math.sin(s * 4)} /></g>
      </svg>
      {s >= tR && s < tW && <HandText x={960} y={760} text="…writes the rules." t={tR} wps={4} size={90} align="center" color={G} glow={G} />}
      {s >= tC && <Label x={960} y={800} text="Tell me in the comments" t={tC} size={64} color="#fff" align="center" />}
    </Cam>
      {s >= tW && <div style={{ position: "absolute", left: 0, right: 0, top: 600, display: "flex", justifyContent: "center", gap: 40 }}>
        {([["USA", US_BLUE], ["TAIWAN", TW_GOLD], ["CHINA", CN_RED]] as const).map(([n, c], i) => <div key={n} style={{ transform: `scale(${slam(s, tW + i * 0.15)})`, padding: "20px 50px", borderRadius: 20, background: "rgba(10,10,16,0.85)", border: `6px solid ${c}`, fontFamily: S.bold, fontWeight: 900, fontSize: 60, color: "#fff", boxShadow: `0 0 30px ${c}88` }}>{n}?</div>)}</div>}
    {s >= tW && <HandText x={960} y={90} text="Who wins the chip war?" t={tW} wps={5} size={90} align="center" />}
  </Card>;
};
