// chip-war-winner: word clock, cast, poses, icons, map views. Times are voice seconds (trimmed vo.wav).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Look2, P2 } from "../../styles/stickstory/rig2";
import WORDS from "./words.json";

export const DUR = 558.07; // voice 557.07 + 1.0
export const G = S.accent.gold, R = S.accent.red, C = S.accent.cyan, V = S.accent.violet, GR = S.accent.green;
export const US_BLUE = "#3d7bff", CN_RED = "#ff4234", TW_GOLD = "#ffc23d";

// ---------- word clock: T("phrase", after) = start second of the first match after `after` ----------
const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, "");
const WS = (WORDS as { word: string; start: number }[]).map((w) => norm(w.word));
export const T = (ph: string, after = 0): number => {
  const p = ph.split(/\s+/).map(norm);
  for (let i = 0; i < WS.length; i++) { if ((WORDS as any)[i].start < after) continue; let ok = true; for (let j = 0; j < p.length; j++) if (WS[i + j] !== p[j]) { ok = false; break; } if (ok) return (WORDS as any)[i].start; }
  throw new Error("phrase not found: " + ph + " after " + after);
};
/** end second of the last word of the phrase */
export const TE = (ph: string, after = 0): number => { const t0 = T(ph, after); const n = ph.split(/\s+/).length; const i = (WORDS as any[]).findIndex((w) => w.start === t0); return (WORDS as any)[i + n - 1].end; };

// ---------- cast (generic mascots + one caricature) ----------
export const ACE: Look2 = { hair: "swoop", hairColor: "#4a2e1a", hairLight: "#8f6440", hoodie: ["#2f6bff", "#16399c", "#86a8ff"], print: "#ff4234", brow: "#3a2414", skin: ["#ffdcbc", "#f0b98e", "#c27e52"] };
export const MEI: Look2 = { hair: "bob", hairColor: "#16121a", hairLight: "#4c4258", hoodie: ["#f0ad18", "#a26e06", "#ffd975"], print: "#47d7ff", brow: "#16121a", skin: ["#ffe2c4", "#f2c196", "#c98e5e"], lips: "#d9616b" };
export const WEI: Look2 = { hair: "side", hairColor: "#141214", hairLight: "#4a454e", hoodie: ["#e0332a", "#8c1510", "#ff7f72"], print: "#ffc23d", brow: "#141214", skin: ["#ffe3c6", "#f1c194", "#c88c5c"] };
export const OFFICIAL: Look2 = { hair: "bald", hairColor: "#6b6b72", hairLight: "#a4a4ab", outfit: "suit", hoodie: ["#3a4256", "#1d2230", "#5a6680"], shirt: "#f4f4f4", tie: "#2f6bff", mustache: true, wrinkles: true, brow: "#5a5a60", skin: ["#ffd9b8", "#efb48a", "#bf7d55"] };
// Jensen Huang caricature from the viewer's photos: swept-back salt-and-pepper hair, thin rectangular rimless glasses, black leather jacket over black tee.
export const JENSEN: Look2 = { hair: "side", hairColor: "#3d3c42", hairLight: "#a3a3ab", glasses: "rect", outfit: "jacket", hoodie: ["#232328", "#0c0c0f", "#55555f"], shirt: "#111114", brow: "#2e2d33", skin: ["#f9d6ae", "#e3ad7c", "#b3744a"] };

P2.flex = { ls: 118, le: -112, rs: 118, re: -112, dy: -4, lookX: 0.2 };
P2.cheer = { ls: 160, le: 10, rs: 160, re: 10, dy: -8, lh: "fist", rh: "fist" };
P2.present2 = { ls: 14, le: -10, rs: 112, re: -16, rh: "open", lookX: 0.9, lean: 3 };
P2.presentL = { ls: 112, le: -16, rs: 14, re: -10, lh: "open", lookX: -0.9, lean: -3 };
P2.think = { ls: 30, le: -60, rs: 38, re: -146, rh: "fist", tilt: 6, lookX: 0.4, lookY: -0.4 };
P2.fold = { ls: 58, le: -142, rs: 58, re: -142, lookX: 0.5, dy: 2 };
P2.stampUp = { ls: 14, le: -10, rs: 165, re: -20, rh: "fist", lookX: 0.6, lookY: 0.6 };
P2.stampDown = { ls: 14, le: -10, rs: 70, re: -40, rh: "fist", lookX: 0.6, lookY: 0.9, dy: 6, lean: 4 };
P2.wave = { ls: 14, le: -10, rs: 150, re: -40, rh: "open" };
P2.punch = { ls: 40, le: -100, rs: 92, re: 0, rh: "fist", lean: 8, dx: 20, lookX: 0.9 };
P2.lookL = { ls: 14, le: -10, rs: 14, re: -10, lookX: -0.9 };
P2.lookR = { ls: 14, le: -10, rs: 14, re: -10, lookX: 0.9 };
P2.push = { ls: 80, le: -20, rs: 80, re: -20, lh: "open", rh: "open", lean: 7, dx: 12, lookX: 0.8 };
P2.nope = { ls: 70, le: -20, rs: 14, re: -10, lh: "open", lookX: -0.8, lean: -4 };

// ---------- small helpers ----------
export const ease = Easing.bezier(0.65, 0, 0.35, 1);
export const slam = (s: number, t: number) => interpolate(s, [t, t + 0.12, t + 0.28], [0.3, 1.14, 1], clamp);
export const useSpr = (t: number, stiffness = 170, damping = 12) => { const { f, fr, fps } = useSec(); return f < fr(t) ? 0 : spring({ frame: f - fr(t), fps, config: { damping, stiffness, mass: 0.7 } }); };
export const fadeWin = (s: number, a: number, b: number, d = 0.2) => interpolate(s, [a, a + d, b - d, b], [0, 1, 1, 0], clamp);
export const q2 = (a: number[], c: number[], b: number[], u: number) => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
export const Src: React.FC<{ text: string; t: number }> = ({ text, t }) => { const { s } = useSec();
  return <div style={{ position: "absolute", left: 70, bottom: 34, fontFamily: S.bold, fontWeight: 800, fontSize: 18, color: "rgba(255,255,255,0.58)", opacity: prog(s, t, 0.4), textShadow: "0 2px 4px #000" }}>{text}</div>; };
export const Label: React.FC<{ x: number; y: number; text: string; t: number; t2?: number; size?: number; color?: string; align?: "left" | "center" | "right" }> = ({ x, y, text, t, t2 = 9999, size = 40, color = "#fff", align = "left" }) => {
  const { s } = useSec(); if (s < t || s > t2) return null; const o = fadeWin(s, t, t2, 0.15);
  const w = 1400; const left = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
  return <div style={{ position: "absolute", left, top: y, width: align === "left" ? undefined : w, textAlign: align, fontFamily: S.hand, fontWeight: 700, fontSize: size, color, textShadow: "0 3px 10px #000, 0 0 2px #000", opacity: o, whiteSpace: "nowrap", transform: `translateY(${(1 - prog(s, t, 0.2)) * 10}px)` }}>{text}</div>; };
/** big rubber stamp (HTML) */
export const Stamp: React.FC<{ text: string; sub?: string; t: number; color?: string; rot?: number; size?: number }> = ({ text, sub, t, color = R, rot = -8, size = 64 }) => {
  const { s } = useSec(); if (s < t) return null; const k = slam(s, t);
  return <div style={{ display: "inline-block", transform: `rotate(${rot}deg) scale(${k})`, border: `${size * 0.1}px solid ${color}`, borderRadius: size * 0.16, padding: `${size * 0.1}px ${size * 0.3}px`, color, fontFamily: S.bold, fontWeight: 900, fontSize: size, lineHeight: 1.05, textAlign: "center", background: "rgba(10,6,8,0.6)", boxShadow: `0 0 30px ${color}66`, whiteSpace: "nowrap" }}>
    {text}{sub && <div style={{ fontSize: size * 0.38, fontWeight: 800 }}>{sub}</div>}</div>;
};
/** big number slam (HTML, Montserrat 900, stroked) */
export const BigNum: React.FC<{ x: number; y: number; t: number; text: React.ReactNode; color?: string; size?: number; rot?: number; align?: "left" | "center" }> = ({ x, y, t, text, color = "#fff", size = 120, rot = -4, align = "center" }) => {
  const { s } = useSec(); if (s < t) return null;
  return <div style={{ position: "absolute", left: align === "center" ? x - 700 : x, top: y, width: align === "center" ? 1400 : undefined, textAlign: align, fontFamily: S.bold, fontWeight: 900, fontSize: size, color, WebkitTextStroke: `${size * 0.08}px #000`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.06}px 0 #000, 0 0 ${size * 0.3}px ${color}88`, transform: `rotate(${rot}deg) scale(${slam(s, t)})`, whiteSpace: "nowrap", lineHeight: 1 }}>{text}</div>; };
/** black caption card background */
export const Card: React.FC<{ tint?: string; children?: React.ReactNode }> = ({ tint = "#141a33", children }) =>
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, ${tint} 0%, #05060c 72%)` }}>{children}</AbsoluteFill>;
/** viewer-supplied painted background with margin for camera moves */
export const Backdrop: React.FC<{ src: string; blur?: number; bright?: number; hue?: number; sat?: number }> = ({ src, blur = 0, bright = 1, hue = 0, sat = 1 }) =>
  <Img src={staticFile(`chip-war-winner/${src}`)} style={{ position: "absolute", left: -110, top: -62, width: 2140, height: 1194, filter: `blur(${blur}px) brightness(${bright}) saturate(${sat})${hue ? ` hue-rotate(${hue}deg)` : ""}` }} />;

// ---------- icons (SVG, centred at 0,0) ----------
export const Chip: React.FC<{ w?: number; color?: string; label?: string; glow?: number; crack?: boolean }> = ({ w = 200, color = C, label = "", glow = 1, crack }) => { const pins = Array.from({ length: 8 }, (_, i) => -w * 0.38 + i * w * 0.108);
  return <g><rect x={-w / 2} y={-w / 2} width={w} height={w} rx={w * 0.08} fill="#11161f" stroke={S.ink} strokeWidth={Math.max(3, w * 0.03)} style={glow ? { filter: `drop-shadow(0 0 ${18 * glow}px ${color})` } : undefined} />
    {pins.map((p, i) => <g key={i} fill="#e9b949"><rect x={p} y={-w / 2 - w * 0.07} width={w * 0.05} height={w * 0.06} /><rect x={p} y={w / 2 + w * 0.01} width={w * 0.05} height={w * 0.06} /><rect x={-w / 2 - w * 0.07} y={p} width={w * 0.06} height={w * 0.05} /><rect x={w / 2 + w * 0.01} y={p} width={w * 0.06} height={w * 0.05} /></g>)}
    <rect x={-w * 0.32} y={-w * 0.32} width={w * 0.64} height={w * 0.64} rx={w * 0.04} fill={color} opacity={0.5} />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-w * 0.28 + (i % 4) * w * 0.145} y={-w * 0.28 + Math.floor(i / 4) * w * 0.145} width={w * 0.12} height={w * 0.12} fill="#ffffff" opacity={0.22} />)}
    {label && <text x={0} y={w * 0.1} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.26} fill="#071018" stroke="#fff" strokeWidth={w * 0.012} paintOrder="stroke">{label}</text>}
    {crack && <path d={`M${-w * 0.45},${-w * 0.2} L${-w * 0.1},${-w * 0.02} L${-w * 0.2},${w * 0.12} L${w * 0.15},${w * 0.3} L${w * 0.05},${w * 0.45}`} stroke="#0a0a0a" strokeWidth={w * 0.03} fill="none" />}
    <rect x={-w / 2 + w * 0.06} y={-w / 2 + w * 0.05} width={w * 0.5} height={w * 0.04} rx={w * 0.02} fill="#fff" opacity={0.35} /></g>; };
export const Wafer: React.FC<{ r?: number; tint?: string; crack?: boolean }> = ({ r = 90, tint = "#7fd6ff", crack }) =>
  <g><circle r={r} fill="#2b3140" stroke={S.ink} strokeWidth={Math.max(3, r * 0.05)} /><circle r={r * 0.92} fill={tint} opacity={0.35} />
    {Array.from({ length: 49 }, (_, i) => { const gx = (i % 7) - 3, gy = Math.floor(i / 7) - 3; if (gx * gx + gy * gy > 11) return null; return <rect key={i} x={gx * r * 0.24 - r * 0.1} y={gy * r * 0.24 - r * 0.1} width={r * 0.2} height={r * 0.2} fill={tint} opacity={0.55} stroke="#0b1422" strokeWidth={1.5} />; })}
    <path d={`M${-r * 0.6},${-r * 0.55} A${r * 0.85},${r * 0.85} 0 0 1 ${r * 0.3},${-r * 0.8}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" opacity={0.55} strokeLinecap="round" />
    {crack && <path d={`M${-r * 0.7},${-r * 0.3} L${-r * 0.1},${0} L${-r * 0.25},${r * 0.3} L${r * 0.4},${r * 0.6}`} stroke="#0a0a0a" strokeWidth={r * 0.06} fill="none" />}</g>;
export const Phone: React.FC<{ w?: number; screen?: string }> = ({ w = 160, screen = "#0d2a4a" }) => { const h = w * 2;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.16} fill="#1b1d24" stroke={S.ink} strokeWidth={w * 0.04} /><rect x={-w / 2 + w * 0.07} y={-h / 2 + w * 0.08} width={w * 0.86} height={h - w * 0.16} rx={w * 0.1} fill={screen} />
    <rect x={-w * 0.12} y={-h / 2 + w * 0.12} width={w * 0.24} height={w * 0.05} rx={w * 0.025} fill="#000" /><path d={`M${-w * 0.3},${-h * 0.3} L${w * 0.1},${-h * 0.42}`} stroke="#fff" strokeWidth={w * 0.05} opacity={0.25} strokeLinecap="round" /></g>; };
export const Car: React.FC<{ w?: number }> = ({ w = 300 }) => { const k = w / 300;
  return <g transform={`scale(${k})`}><path d="M-150,20 L-140,-20 Q-120,-30 -90,-34 L-60,-70 Q-40,-84 10,-84 L60,-84 Q90,-80 110,-40 L140,-30 Q154,-20 150,20 Z" fill="#ff4f6d" stroke={S.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-50,-40 L-30,-70 L10,-72 L10,-40 Z M24,-40 L24,-72 L58,-72 L90,-40 Z" fill="#9fd8ff" stroke={S.ink} strokeWidth={5} />{[-90, 90].map((x) => <g key={x}><circle cx={x} cy={22} r={30} fill="#1b1d24" stroke={S.ink} strokeWidth={6} /><circle cx={x} cy={22} r={12} fill="#9aa3b5" /></g>)}
    <rect x={130} y={-20} width={18} height={10} rx={4} fill="#fff2a8" /></g>; };
export const Server: React.FC<{ w?: number; blink?: number }> = ({ w = 220, blink = 0 }) => { const h = w * 1.5;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.05} fill="#1c2230" stroke={S.ink} strokeWidth={w * 0.03} />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={-w * 0.42} y={-h / 2 + w * 0.08 + i * h * 0.155} width={w * 0.84} height={h * 0.12} rx={w * 0.02} fill="#283044" stroke="#0a0d14" strokeWidth={2} />
      {[0, 1, 2].map((j) => <circle key={j} cx={w * 0.25 + j * w * 0.06} cy={-h / 2 + w * 0.08 + i * h * 0.155 + h * 0.06} r={w * 0.018} fill={(Math.floor(blink * 6) + i + j) % 3 === 0 ? GR : "#2f5a2f"} />)}
      <rect x={-w * 0.36} y={-h / 2 + w * 0.08 + i * h * 0.155 + h * 0.045} width={w * 0.4} height={h * 0.025} fill="#3d4760" /></g>)}</g>; };
export const Coin: React.FC<{ r?: number }> = ({ r = 26 }) => <g><ellipse cx={0} cy={r * 0.25} rx={r} ry={r * 0.5} fill="#b9800f" stroke={S.ink} strokeWidth={3} /><ellipse cx={0} cy={0} rx={r} ry={r * 0.5} fill="#ffd25a" stroke={S.ink} strokeWidth={3} /><ellipse cx={0} cy={0} rx={r * 0.6} ry={r * 0.28} fill="none" stroke="#e8a920" strokeWidth={2.5} /></g>;
export const Doc: React.FC<{ w?: number; title?: string }> = ({ w = 300, title = "" }) => { const h = w * 1.3;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#f6f1e6" stroke={S.ink} strokeWidth={6} /><path d={`M${w / 2 - 50},${-h / 2} L${w / 2},${-h / 2 + 50} L${w / 2 - 50},${-h / 2 + 50} Z`} fill="#d9d1c0" stroke={S.ink} strokeWidth={4} />
    <text x={0} y={-h / 2 + 70} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.13} fill="#1d2330">{title}</text>
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-w * 0.38} y={-h / 2 + 110 + i * 30} width={w * (i % 3 === 2 ? 0.5 : 0.76)} height={8} rx={4} fill="#a9b0bf" />)}</g>; };
export const Crate: React.FC<{ w?: number; color?: string; label?: string }> = ({ w = 120, color = "#2a6fd6", label = "" }) =>
  <g><rect x={-w / 2} y={-w * 0.4} width={w} height={w * 0.8} rx={6} fill="#3a2c1c" stroke={S.ink} strokeWidth={5} />
    {[-0.25, 0.05].map((u) => <rect key={u} x={-w / 2} y={u * w} width={w} height={w * 0.08} fill="#5b452b" />)}
    <rect x={-w * 0.3} y={-w * 0.22} width={w * 0.6} height={w * 0.36} rx={4} fill={color} stroke={S.ink} strokeWidth={3} style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
    {label && <text x={0} y={w * 0.03} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.17} fill="#fff" stroke={S.ink} strokeWidth={3} paintOrder="stroke">{label}</text>}</g>;
export const FlagUS: React.FC<{ w?: number; wave?: number }> = ({ w = 150, wave = 0 }) => { const h = w * 0.58;
  return <g><line x1={0} y1={0} x2={0} y2={h * 3.2} stroke="#c9a14a" strokeWidth={8} /><g transform={`skewY(${Math.sin(wave) * 3})`}>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={4} y={i * h / 6.5} width={w} height={h / 13} fill="#c8102e" />)}
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={4} y={(i + 0.5) * h / 6.5} width={w} height={h / 13} fill="#fff" />)}<rect x={4} y={0} width={w * 0.42} height={h * 0.54} fill="#0a3161" />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={4 + w * 0.06 + (i % 4) * w * 0.1} cy={h * 0.08 + Math.floor(i / 4) * h * 0.17} r={w * 0.018} fill="#fff" />)}</g></g>; };
export const FlagCN: React.FC<{ w?: number; wave?: number }> = ({ w = 150, wave = 0 }) => { const h = w * 0.66; const star = (cx: number, cy: number, r: number, k: string) => <polygon key={k} fill="#ffde00" points={Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.4 : r; return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`; }).join(" ")} />;
  return <g><line x1={0} y1={0} x2={0} y2={h * 2.85} stroke="#c9a14a" strokeWidth={8} /><g transform={`skewY(${Math.sin(wave) * 3})`}><rect x={4} y={0} width={w} height={h} fill="#de2910" />
    {star(4 + w * 0.17, h * 0.27, w * 0.1, "a")}{[[0.33, 0.1], [0.4, 0.2], [0.4, 0.35], [0.33, 0.45]].map(([x, y], i) => star(4 + w * x, h * y, w * 0.035, `s${i}`))}</g></g>; };
/** neutral corner pennant (used for all three corners: USA blue, TAIWAN gold, CHINA red) */
export const Pennant: React.FC<{ w?: number; color: string; text: string }> = ({ w = 200, color, text }) =>
  <g><line x1={0} y1={-10} x2={0} y2={w * 1.3} stroke="#c9a14a" strokeWidth={8} /><path d={`M4,0 L${w},${w * 0.2} L4,${w * 0.4} Z`} fill={color} stroke={S.ink} strokeWidth={5} strokeLinejoin="round" />
    <text x={w * 0.38} y={w * 0.25} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.11} fill="#0b0b10">{text}</text></g>;
export const Star: React.FC<{ r?: number; color?: string }> = ({ r = 40, color = G }) => <polygon points={Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return `${Math.cos(a) * rr},${Math.sin(a) * rr}`; }).join(" ")} fill={color} stroke={S.ink} strokeWidth={r * 0.12} strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 ${r * 0.4}px ${color})` }} />;

// ---------- maps ----------
type Proj = { lon0: number; latTop: number; c: number; k: number; wrap?: boolean };
const PW: Proj = { lon0: -15, latTop: 75, c: 0.9063077870366499, k: 22.41783708368237, wrap: true };
const PA: Proj = { lon0: 92, latTop: 45, c: 0.882947592858927, k: 77.66194633296269 };
const pxy = (P: Proj) => (lon: number, lat: number): [number, number] => { const l = P.wrap && lon < P.lon0 ? lon + 360 : lon; return [(l - P.lon0) * P.c * P.k, (P.latTop - lat) * P.k]; };
export const wxy = pxy(PW); export const axy = pxy(PA);
export const MAPW = { img: "map_world.jpg", w: 6400, h: 3600 }, MAPA = { img: "map_asia.jpg", w: 3840, h: 2160 };
export const PLACES = {
  wash: [-77.04, 38.9], arizona: [-112.07, 33.45], clara: [-121.96, 37.37], hsinchu: [120.97, 24.8], tainan: [120.27, 23.0], shanghai: [121.6, 31.2], shenzhen: [114.06, 22.54], hk: [114.17, 22.32], beijing: [116.4, 39.9], veld: [5.4, 51.42],
} as const;
export type MK = { t: number; x: number; y: number; z: number; tilt: number; rz?: number };
export const mk = (keys: MK[], s: number, p: keyof MK) => keys.length === 1 ? ((keys[0][p] as number) ?? 0) : interpolate(s, keys.map((k) => k.t), keys.map((k) => (k[p] as number) ?? 0), { ...clamp, easing: ease });
/** tilted CSS-3D map: plate image + SVG layer (svg) + standees (stand). */
export const MapView: React.FC<{ map: { img: string; w: number; h: number }; keys: MK[]; svg?: React.ReactNode; stand?: React.ReactNode; desat?: boolean; shake?: number; bg?: string }> = ({ map, keys, svg, stand, desat, shake = 0, bg = "#03102a" }) => {
  const { s, f } = useSec(); const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const sx = shake ? Math.sin(f * 2.3) * shake : 0, sy = shake ? Math.cos(f * 3.1) * shake * 0.7 : 0;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #13183d 0%, #05071a 70%)", perspective: 1500, perspectiveOrigin: "50% 32%" }}>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(${960 + sx}px,${600 + sy}px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      <div style={{ position: "absolute", left: -1600, top: -1600, width: map.w + 3200, height: map.h + 3200, background: bg }} />
      <Img src={staticFile(`chip-war-winner/${map.img}`)} style={{ position: "absolute", left: 0, top: 0, width: map.w, height: map.h, filter: desat ? "saturate(0.55) brightness(0.85)" : undefined }} />
      <svg width={map.w} height={map.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{svg}</svg>
      {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", left: (i * 571 + s * 16) % (map.w + 400) - 460, top: 80 + (i * 397) % (map.h - 300), width: 560, height: 180, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(216,228,255,0.07), rgba(216,228,255,0) 70%)", transform: "translateZ(150px)" }} />)}
      {stand}
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 340, background: "linear-gradient(#05071a 0%, rgba(5,7,26,0.8) 35%, rgba(5,7,26,0) 100%)" }} />
  </AbsoluteFill>;
};
/** light pillar for standees (HTML, grows upward) */
export const BeamUp: React.FC<{ t: number; h: number; color: string; w?: number }> = ({ t, h, color, w = 30 }) => { const { s } = useSec(); const p = prog(s, t, 0.6, Easing.out(Easing.back(1.3))); if (p <= 0) return null;
  return <div style={{ position: "absolute", left: -w / 2, top: -h * p, width: w, height: h * p, background: `linear-gradient(to top, ${color}, rgba(255,255,255,0))`, boxShadow: `0 0 40px ${color}`, opacity: 0.9 }}>
    <div style={{ position: "absolute", left: w / 3, top: 0, width: w / 3, height: "100%", background: "linear-gradient(to top, rgba(255,255,255,0.8), rgba(255,255,255,0))" }} /></div>; };
/** SVG icon standing on the map (centred x, bottom at the ground) */
export const StandSvg: React.FC<{ w: number; h: number; lift?: number; scale?: number; children: React.ReactNode }> = ({ w, h, lift = 0, scale = 1, children }) =>
  <svg width={w} height={h} style={{ position: "absolute", left: -w / 2, top: -h - lift, overflow: "visible" }}><g transform={`translate(${w / 2},${h / 2}) scale(${scale})`}>{children}</g></svg>;
/** dashed animated route (SVG on map) */
export const Route: React.FC<{ a: number[]; b: number[]; bend?: number; t: number; color?: string; w?: number; t2?: number }> = ({ a, b, bend = -300, t, color = C, w = 6, t2 = 1e9 }) => { const { s } = useSec(); if (s < t || s > t2) return null;
  const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + bend]; const p = prog(s, t, 0.8);
  return <path d={`M${a[0]},${a[1]} Q${c[0]},${c[1]} ${b[0]},${b[1]}`} pathLength={1} strokeDasharray={`${p} 1`} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${color})` }} />; };
export const rnd = random;
