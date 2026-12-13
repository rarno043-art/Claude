// BAKER STREET 1971 - the three LIVING ILLUSTRATIONS (engraved side-view plates, night, rain, parallax).
// A: Wimpole Street flats, Rowlands' lit 5th-floor window, aerial sending radio rings, a car passing.
// B: Baker Street rooftops - lookout silhouette with walkie-talkie, chimney smoke, a double-decker below.
// C: police car at the bank - spotlight sweeps the locked door, handle tried, car leaves; cutaway: the gang still below.
import React from "react";
import { interpolate, random, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { clamp, useSec } from "../../styles/dossier/kit";
import { EZ, INK, Leader, P2, PaperCard, SvgTape } from "../../styles/dossier/pro";
import { CloudPuff, Wisps } from "../../styles/dossier/anim";
import { Moon, Rain, SkyEngraved, Skyline, StreetLamp, VintageCar } from "../../styles/dossier/env";
import TL from "./timeline.json";

const E = TL.ev; const TT = TL.T;
export const PW = 1700, PH = 960;
export const ILA = { x: 2150, y: -450 }, ILB = { x: 3950, y: 330 }, ILC = { x: -1500, y: -260 };
const RED = T.color.red;

/** plate frame: paper multiply + double ink rule (on top of the scene) */
const PlateTop: React.FC<{ id: string }> = ({ id }) => <>
  <defs><pattern id={`pp${id}`} width={1400} height={1400} patternUnits="userSpaceOnUse"><image href={staticFile("paper_fiber.jpg")} width={1400} height={1400} /></pattern></defs>
  <rect width={PW} height={PH} fill={`url(#pp${id})`} opacity={0.42} style={{ mixBlendMode: "multiply" }} />
  <rect x={18} y={18} width={PW - 36} height={PH - 36} fill="none" stroke={INK} strokeWidth={3} /><rect x={28} y={28} width={PW - 56} height={PH - 56} fill="none" stroke={INK} strokeWidth={1.2} />
</>;
/** expanding radio rings from a point; red after tRed */
const Rings: React.FC<{ x: number; y: number; s: number; t0: number; tRed?: number; n?: number; r?: number; period?: number }> = ({ x, y, s, t0, tRed = 999, n = 4, r = 260, period = 0.95 }) => {
  if (s < t0) return null; const red = s >= tRed;
  return <g>{Array.from({ length: n }, (_, i) => { const ph = ((s - t0) / period + i / n) % 1; const born = (s - t0) / period - i / n; if (born < 0) return null;
    return <path key={i} d={`M${x - ph * r},${y - ph * r * 0.15} A${ph * r},${ph * r * 0.55} 0 0 1 ${x + ph * r},${y - ph * r * 0.15}`} fill="none"
      stroke={red ? RED : "rgba(250,240,215,0.95)"} strokeWidth={red ? 4.5 - ph * 3 : 3.5 - ph * 2.5} opacity={(1 - ph) * 0.95} strokeLinecap="round" />; })}</g>;
};
const WetRoad: React.FC<{ y: number; h: number; s: number; xs: number[] }> = ({ y, h, s, xs }) => <g>
  <rect x={0} y={y} width={PW} height={h} fill="#2a241d" />
  {Array.from({ length: 14 }, (_, i) => <line key={i} x1={0} y1={y + 8 + i * (h / 14)} x2={PW} y2={y + 8 + i * (h / 14)} stroke="rgba(0,0,0,0.25)" strokeWidth={1.2} />)}
  {xs.map((x, i) => <rect key={i} x={x - 6 + Math.sin(s * 3 + i) * 2} y={y + 6} width={12} height={h * 0.7} fill={`rgba(255,214,140,${0.12 + 0.05 * Math.sin(s * 5 + i * 2)})`} style={{ filter: "blur(3px)" }} />)}
  {Array.from({ length: 30 }, (_, i) => { const ph = (s * 1.6 + random(`spl${i}`)) % 1; return <ellipse key={`s${i}`} cx={random(`sx${i}`) * PW} cy={y + 10 + random(`sy${i}`) * (h - 20)} rx={4 + ph * 14} ry={1 + ph * 3} fill="none" stroke={`rgba(235,228,212,${0.4 * (1 - ph)})`} strokeWidth={1.2} />; })}
</g>;

// ===================================================================== A: Wimpole Street
const Terrace: React.FC<{ s: number; x0: number }> = ({ s, x0 }) => {
  const top = 260, ground = 760, cols = 6, rows = 6, ww = 74, wh = 56, gx = 130, gy = 74;
  const lit = (c: number, r: number) => c === 4 && r === 0;
  return <g transform={`translate(${x0},0)`}>
    <rect x={-20} y={top} width={cols * gx + 60} height={ground - top} fill="#3a3229" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 18 }, (_, i) => <line key={i} x1={-20} y1={top + 22 + i * 27} x2={cols * gx + 40} y2={top + 22 + i * 27} stroke="rgba(0,0,0,0.25)" strokeWidth={1.2} />)}
    <rect x={-34} y={top - 18} width={cols * gx + 88} height={22} fill="#2a241d" stroke={INK} strokeWidth={2} />
    {[120, 470, 720].map((cx, i) => <g key={i}><rect x={cx} y={top - 70} width={70} height={52} fill="#2e2720" stroke={INK} strokeWidth={2} />{[0, 1, 2].map((k) => <rect key={k} x={cx + 8 + k * 20} y={top - 86} width={12} height={18} fill="#4a3f33" stroke={INK} strokeWidth={1.5} />)}
      <Wisps x={cx + 35} y={top - 90} n={2} height={180} width={8} drift={-60} seed={`chA${i}`} color="200,196,186" /></g>)}
    {Array.from({ length: cols * rows }, (_, k) => { const c = k % cols, r = Math.floor(k / cols); const x = 20 + c * gx, y = top + 40 + r * gy;
      const on = lit(c, r) ? 0.85 + 0.12 * Math.sin(s * 9) * Math.sin(s * 3.1) : random(`wa${k}-${Math.floor(s / 3 + random(`wp${k}`) * 3)}`) > 0.86 ? 0.5 : 0;
      if (r === rows - 1 && (c === 2 || c === 3)) return null;
      return <g key={k}><rect x={x} y={y} width={ww} height={wh} fill={on ? `rgba(255,208,130,${on})` : "#1d1813"} stroke={INK} strokeWidth={2.5} />
        <line x1={x + ww / 2} y1={y} x2={x + ww / 2} y2={y + wh} stroke={INK} strokeWidth={2} /><line x1={x} y1={y + wh / 2} x2={x + ww} y2={y + wh / 2} stroke={INK} strokeWidth={2} />
        <rect x={x - 6} y={y + wh} width={ww + 12} height={7} fill="#5b4f40" />
        {lit(c, r) ? <><rect x={x + 8} y={y + wh - 26} width={34} height={20} fill="#2a2118" /><circle cx={x + 20} cy={y + wh - 16} r={4} fill="#ffcf7a" /><rect x={x - 30} y={y - 30} width={ww + 60} height={wh + 60} fill={`rgba(255,200,120,${0.14 * on})`} style={{ filter: "blur(10px)" }} /></> : null}</g>; })}
    <rect x={cols * gx / 2 - 40} y={ground - 120} width={90} height={120} fill="#1d1813" stroke={INK} strokeWidth={3} /><path d={`M${cols * gx / 2 - 50},${ground - 120} A55,40 0 0 1 ${cols * gx / 2 + 60},${ground - 120}`} fill="none" stroke={INK} strokeWidth={3} />
    {/* aerial */}
    <line x1={640} y1={top - 18} x2={640} y2={top - 110} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <line key={i} x1={640 - 46 + i * 10} y1={top - 100 + i * 20} x2={640 + 46 - i * 10} y2={top - 100 + i * 20} stroke={INK} strokeWidth={4} />)}
  </g>;
};
export const PlateA: React.FC = () => {
  const { s } = useSec(); const live = s > TT.whipA - 0.4 && s < TT.plan + 0.3; const ss = live ? s : 7.6;
  const x0 = 260 - (ss - 4) * 7; const aer: P2 = [x0 + 640, 260 - 112];
  const carX = interpolate(ss, [TT.carA, TT.carA + 2.8], [-260, 1980], clamp);
  return <PaperCard x={ILA.x} y={ILA.y} w={PW} h={PH} rot={-1.1} t0={0} tape>
    <svg width={PW} height={PH} style={{ position: "absolute", overflow: "hidden" }}>
      <SkyEngraved w={PW} hz={760} night />
      <Moon x={1380} y={170} r={62} s={ss} />
      <g opacity={0.75}><CloudPuff x={1150 + ss * 14} y={120} sc={1.1} seed="ca1" /><CloudPuff x={120 + ss * 9} y={150} sc={0.8} seed="ca2" /></g>
      <Skyline w={PW} hz={650} s={ss} seed="fa" speed={4} scale={0.7} tone="#6a6052" />
      <Skyline w={PW} hz={700} s={ss} seed="ma" speed={10} scale={0.95} tone="#4a4136" />
      <Terrace s={ss} x0={x0} />
      <Rings x={aer[0]} y={aer[1]} s={ss} t0={E.L_wim.t + 1.6} tRed={TT.redRings} n={4} r={420} />
      <rect x={0} y={760} width={PW} height={34} fill="#4f463a" stroke={INK} strokeWidth={2} />
      <WetRoad y={794} h={166} s={ss} xs={[x0 + 580, x0 + 300, 1250]} />
      <StreetLamp x={1250} y={790} s={ss} h={300} />
      <VintageCar x={carX} y={905} s={ss} sc={1.05} speed={520} />
      <Rain w={PW} h={PH} s={ss} n={170} angle={14} op={0.9} />
      <PlateTop id="a" />
      <SvgTape x={60} y={84} text={E.L_wim.text} t={E.L_wim.t} cps={E.L_wim.cps} size={32} />
      <Leader a={[x0 + 20 + 4 * 130 + 37, 260 + 40 + 28]} b={[x0 + 20 + 4 * 130 + 250, 190]} t={E.L_ro.t} text={E.L_ro.text} size={26} cps={E.L_ro.cps} />
    </svg>
  </PaperCard>;
};

// ===================================================================== B: rooftops above Baker Street
const Lookout: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const b = Math.sin(s * 2.2) * 2; const arm = Math.sin(s * 1.3) * 2;
  return <g transform={`translate(${x},${y + b})`}>
    <ellipse cx={0} cy={6} rx={90} ry={10} fill="rgba(0,0,0,0.35)" />
    <path d="M-60,0 Q-70,-60 -30,-110 Q0,-130 30,-108 Q52,-80 40,-30 L48,0 Z" fill="#14110d" />
    <path d="M30,-40 L70,-22 L84,0 L60,0 L50,-14 Z" fill="#14110d" />
    <circle cx={10} cy={-142} r={26} fill="#14110d" />
    <path d="M-30,-150 L52,-150 L44,-140 L-22,-140 Z" fill="#14110d" /><path d="M-14,-150 Q10,-182 34,-150 Z" fill="#14110d" />
    <g transform={`translate(30,${-118 + arm}) rotate(-24)`}><path d="M0,0 L34,-6" stroke="#14110d" strokeWidth={18} strokeLinecap="round" />
      <rect x={30} y={-28} width={16} height={34} rx={3} fill="#2a241d" stroke="#000" strokeWidth={2} /><line x1={40} y1={-28} x2={46} y2={-92} stroke="#14110d" strokeWidth={3} /></g>
  </g>;
};
const Bus: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x},${y})`}>
  <ellipse cx={0} cy={4} rx={200} ry={9} fill="rgba(0,0,0,0.35)" />
  <path d="M-190,-10 L-190,-196 Q-190,-212 -170,-212 L170,-212 Q192,-212 192,-190 L192,-10 Z" fill="#3a2a22" stroke={INK} strokeWidth={3} />
  {[0, 1].map((r) => Array.from({ length: 7 }, (_, i) => <rect key={`${r}${i}`} x={-172 + i * 50} y={r ? -96 : -186} width={38} height={50} fill={`rgba(255,212,140,${0.55 + 0.2 * Math.sin(s * 4 + i + r)})`} stroke={INK} strokeWidth={2} />))}
  <line x1={-190} y1={-112} x2={192} y2={-112} stroke={INK} strokeWidth={3} />
  {[-120, 128].map((wx, i) => <g key={i} transform={`translate(${wx},-12) rotate(${-s * 400})`}><circle r={24} fill="#1d1813" stroke={INK} strokeWidth={3} /><line x1={-24} y1={0} x2={24} y2={0} stroke="#8f7f62" strokeWidth={2} /><line x1={0} y1={-24} x2={0} y2={24} stroke="#8f7f62" strokeWidth={2} /></g>)}
  <polygon points="-190,-40 -560,-80 -560,10" fill="rgba(255,230,170,0.18)" /><circle cx={-186} cy={-40} r={7} fill="#f6e2a8" />
</g>;
export const PlateB: React.FC = () => {
  const { s } = useSec(); const live = s > TT.roof - 0.4 && s < TT.desk6 + 0.3; const ss = live ? s : 23.4;
  const busX = interpolate(ss, [TT.bus, TT.bus + 3.6], [2000, 820], clamp);
  return <PaperCard x={ILB.x} y={ILB.y} w={PW} h={PH} rot={0.8} t0={0} tape>
    <svg width={PW} height={PH} style={{ position: "absolute", overflow: "hidden" }}>
      <SkyEngraved w={PW} hz={900} night />
      <Moon x={260} y={150} r={54} s={ss} />
      <g opacity={0.75}><CloudPuff x={200 + ss * 12} y={120} sc={1.0} seed="cb1" /><CloudPuff x={900 + ss * 8} y={200} sc={1.3} seed="cb2" /></g>
      <Skyline w={PW} hz={520} s={ss} seed="fb" speed={3} scale={0.6} tone="#6a6052" />
      {/* the Post Office Tower on the skyline (opened 1965) */}
      <g transform={`translate(${1320 - ss * 3},520)`} fill="#5c5347"><rect x={-14} y={-300} width={28} height={300} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-26} y={-290 + i * 22} width={52} height={12} />)}<rect x={-3} y={-350} width={6} height={50} />
        <circle cx={0} cy={-352} r={4} fill={`rgba(255,80,60,${0.5 + 0.5 * Math.sin(ss * 4)})`} /></g>
      {/* far side of Baker Street */}
      {[0, 1, 2].map((i) => <g key={i}><rect x={1020 + i * 230} y={420 - i * 20} width={220} height={480} fill="#40382e" stroke={INK} strokeWidth={2} />
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={1040 + i * 230 + (k % 3) * 66} y={450 - i * 20 + Math.floor(k / 3) * 90} width={40} height={52} fill={random(`fb${i}${k}${Math.floor(ss / 3)}`) > 0.78 ? "rgba(255,208,130,0.6)" : "#1d1813"} stroke={INK} strokeWidth={1.5} />)}</g>)}
      <rect x={1000} y={900} width={700} height={60} fill="#2a241d" />
      <StreetLamp x={1450} y={900} s={ss} h={240} />
      <Bus x={busX} y={905} s={ss} />
      {/* our roof */}
      <path d="M0,560 L1010,560 L1010,960 L0,960 Z" fill="#3a3229" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 16 }, (_, i) => <line key={i} x1={0} y1={580 + i * 24} x2={1010} y2={580 + i * 24} stroke="rgba(0,0,0,0.28)" strokeWidth={1.4} />)}
      <rect x={-10} y={540} width={1030} height={26} fill="#2a241d" stroke={INK} strokeWidth={2} />
      {[140, 420].map((cx, i) => <g key={i}><rect x={cx} y={440} width={90} height={100} fill="#2e2720" stroke={INK} strokeWidth={2} />{[0, 1, 2].map((k) => <rect key={k} x={cx + 10 + k * 26} y={420} width={16} height={22} fill="#4a3f33" stroke={INK} strokeWidth={1.5} />)}
        <Wisps x={cx + 45} y={418} n={2} height={220} width={9} drift={-80} seed={`chB${i}`} color="200,196,186" /></g>)}
      <g><path d="M560,560 L620,520 L700,520 L740,560 Z" fill="#2e2720" stroke={INK} strokeWidth={2} /><rect x={600} y={528} width={110} height={24} fill={`rgba(255,208,130,${0.35 + 0.1 * Math.sin(ss * 5)})`} /></g>
      <rect x={280} y={500} width={34} height={60} fill="#2e2720" stroke={INK} strokeWidth={2} /><path d="M270,500 L324,500 L297,480 Z" fill="#2e2720" stroke={INK} strokeWidth={2} />
      <Lookout x={800} y={540} s={ss} />
      <Rings x={800 + 30 + 46 * 0.91 + 40} y={540 - 118 - 92} s={ss} t0={TT.wt} n={3} r={220} period={0.8} tRed={TT.wt} />
      <Rain w={PW} h={PH} s={ss} n={170} angle={-10} op={0.9} />
      <PlateTop id="b" />
      <SvgTape x={60} y={84} text={E.L_look.text} t={E.L_look.t} cps={E.L_look.cps} size={32} />
      <Leader a={[878, 330]} b={[560, 250]} t={E.L_wt.t} text={E.L_wt.text} size={26} anchor="end" cps={E.L_wt.cps} />
    </svg>
  </PaperCard>;
};

// ===================================================================== C: the vault door is tried
const PoliceCar: React.FC<{ x: number; y: number; s: number; moving: boolean; lamp: boolean }> = ({ x, y, s, moving, lamp }) => {
  const blink = 0.5 + 0.5 * Math.sin(s * 14); return <g>
    <VintageCar x={x} y={y} s={moving ? s : 0} sc={1.15} speed={420} lights />
    <g transform={`translate(${x + 10},${y - 112})`}><rect x={-12} y={-18} width={24} height={20} rx={4} fill={lamp ? `rgba(90,150,255,${0.5 + 0.5 * blink})` : "#334"} stroke={INK} strokeWidth={2} />
      {lamp ? <circle r={70} cy={-8} fill={`rgba(90,150,255,${0.22 * blink})`} style={{ filter: "blur(8px)" }} /> : null}</g>
    <text x={x - 60} y={y - 48} fontFamily={T.font.mono} fontWeight={700} fontSize={20} fill="#d8ccb0">POLICE</text>
  </g>;
};
export const PlateC: React.FC = () => {
  const { s } = useSec(); const live = s > TT.whipC - 0.4 && s < TT.vault + 0.2; const ss = live ? s : 35.8;
  const arrive = interpolate(ss, [TT.carIn - 0.5, TT.try - 0.05], [-300, 560], { ...clamp, easing: EZ.out });
  const leave = interpolate(ss, [TT.away, TT.away + 1.3], [0, 1500], { ...clamp, easing: EZ.in }); const carX = arrive + leave;
  const moving = ss < TT.try - 0.1 || ss > TT.away;
  const door: P2 = [900, 600];
  // spotlight: sweeps the facade then rests on the door
  const aim = interpolate(ss, [TT.try - 0.3, TT.try + 0.4, TT.try + 1.0, TT.locked - 0.3], [300, 1300, 1100, door[0]], { ...clamp, easing: EZ.io });
  const beamOn = ss > TT.try - 0.3 && ss < TT.away + 0.4; const src: P2 = [carX + 60, 680];
  const rattle = ss > TT.try + 0.2 && ss < TT.try + 0.95 ? Math.sin((ss - TT.try) * 40) * 14 : 0;
  return <PaperCard x={ILC.x} y={ILC.y} w={PW} h={PH} rot={1.3} t0={0} tape>
    <svg width={PW} height={PH} style={{ position: "absolute", overflow: "hidden" }}>
      <SkyEngraved w={PW} hz={700} night />
      <Moon x={1500} y={130} r={50} s={ss} />
      <g opacity={0.75}><CloudPuff x={1300 + ss * 10} y={100} sc={1} seed="cc1" /><CloudPuff x={160 + ss * 7} y={150} sc={0.8} seed="cc2" /></g>
      <Skyline w={PW} hz={560} s={ss} seed="fc" speed={3} scale={0.7} tone="#5f574a" />
      {/* the bank */}
      <rect x={420} y={180} width={960} height={520} fill="#4a4134" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 18 }, (_, i) => <line key={i} x1={420} y1={200 + i * 28} x2={1380} y2={200 + i * 28} stroke="rgba(0,0,0,0.2)" strokeWidth={1.2} />)}
      <rect x={400} y={160} width={1000} height={30} fill="#5b5141" stroke={INK} strokeWidth={2} />
      <rect x={560} y={222} width={680} height={64} fill="#2a241d" stroke={INK} strokeWidth={2} />
      <text x={900} y={268} textAnchor="middle" fontFamily={T.font.serif} fontWeight={700} fontSize={44} letterSpacing="0.3em" fill="#d8ccb0">LLOYDS BANK</text>
      {[470, 640, 1100, 1270].map((x, i) => <g key={i}><rect x={x} y={330} width={90} height={200} fill="#1d1813" stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((k) => <line key={k} x1={x + 18 + k * 18} y1={330} x2={x + 18 + k * 18} y2={530} stroke="#6b5d48" strokeWidth={3} />)}</g>)}
      {[440, 800, 1000, 1340].map((x, i) => <rect key={i} x={x - 14} y={300} width={28} height={400} fill="#5b5141" stroke={INK} strokeWidth={2} />)}
      <g><rect x={830} y={470} width={140} height={230} fill="#2a2118" stroke={INK} strokeWidth={4} /><line x1={900} y1={470} x2={900} y2={700} stroke={INK} strokeWidth={3} />
        <g transform={`translate(${door[0] + 22},${door[1]}) rotate(${rattle})`}><rect x={-4} y={-4} width={30} height={8} rx={3} fill="#c9a24a" /><circle r={7} fill="#c9a24a" /></g></g>
      {/* street + cutaway below: the gang is still working */}
      <rect x={0} y={700} width={PW} height={22} fill="#4f463a" stroke={INK} strokeWidth={2} />
      <rect x={0} y={722} width={PW} height={70} fill="#2a241d" />
      <rect x={0} y={792} width={PW} height={168} fill="#5a4a36" />
      {Array.from({ length: 40 }, (_, i) => <line key={i} x1={i * 46} y1={800} x2={i * 46 - 30} y2={960} stroke="rgba(30,20,10,0.35)" strokeWidth={1.4} />)}
      <line x1={0} y1={792} x2={PW} y2={792} stroke={INK} strokeWidth={3} />
      <rect x={760} y={815} width={520} height={130} fill="#1d1813" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 30 }, (_, k) => <rect key={k} x={780 + (k % 10) * 49} y={828 + Math.floor(k / 10) * 36} width={40} height={28} fill={random(`vbx${k}`) > 0.5 && ss > TT.whipC ? "#0b0907" : "#5b5141"} stroke={INK} strokeWidth={1.5} />)}
      <circle cx={1020} cy={880} r={140} fill={`rgba(255,200,120,${0.16 + 0.06 * Math.sin(ss * 11) * Math.sin(ss * 3)})`} style={{ filter: "blur(12px)" }} />
      <path d="M760,900 L120,900" stroke="#1d1813" strokeWidth={26} /><path d="M120,900 L120,800" stroke="#1d1813" strokeWidth={26} />
      {beamOn ? <polygon points={`${src[0]},${src[1]} ${aim - 70},${430} ${aim + 70},${470} `} fill="rgba(255,236,190,0.22)" style={{ mixBlendMode: "screen" }} /> : null}
      {beamOn ? <ellipse cx={aim} cy={450} rx={90} ry={60} fill="rgba(255,236,190,0.25)" style={{ filter: "blur(6px)", mixBlendMode: "screen" }} /> : null}
      <PoliceCar x={carX} y={770} s={ss} moving={moving} lamp={ss > TT.carIn - 0.5} />
      <StreetLamp x={1540} y={712} s={ss} h={300} />
      <Rain w={PW} h={790} s={ss} n={150} angle={12} op={0.9} />
      <PlateTop id="c" />
      <SvgTape x={60} y={84} text={E.L_c.text} t={E.L_c.t} cps={E.L_c.cps} size={32} />
      {ss >= E.L_lock.t ? <SvgTape x={900} y={430} text={E.L_lock.text} t={E.L_lock.t} cps={E.L_lock.cps} size={40} red anchor="middle" /> : null}
    </svg>
  </PaperCard>;
};
