// ssd-prices: timing helpers (voice-driven), looks, poses, icons, generic stage pieces.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Look2, P2 } from "../../styles/stickstory/rig2";
import LINES from "./lines.json";

// ---------- timing: every beat is anchored to a spoken word ----------
type Line = { t: number; t2: number; w: [string, number][] };
const LS = LINES as unknown as Line[];
export const DUR = 643.68;
export const T = (k: number) => LS[k].t;
export const TE = (k: number) => LS[k].t2;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
/** start time of the n-th occurrence of `word` (prefix match) in line k */
export const W = (k: number, word: string, n = 0) => { const q = norm(word); let c = 0;
  for (const [w, t] of LS[k].w) if (norm(w).startsWith(q)) { if (c === n) return t; c++; }
  throw new Error(`word ${word}#${n} not in line ${k}`); };

export const G = S.accent.gold, R = S.accent.red, C = S.accent.cyan, GR = S.accent.green, V = S.accent.violet;

// ---------- poses / looks (all fictional) ----------
P2.shake = { ls: 14, le: -10, rs: 80, re: -6, rh: "open", lookX: 0.9 };
P2.present = { ls: 14, le: -10, rs: 118, re: -18, rh: "open", lookX: 0.9, lean: 3 };
P2.cheer = { ls: 150, le: 10, rs: 150, re: 10, lh: "fist", rh: "fist", dy: -8 };
P2.think = { ls: 14, le: -10, rs: 40, re: -140, rh: "fist", lookX: 0.4, lookY: -0.6, tilt: 6 };
P2.hold = { ls: 30, le: -80, rs: 30, re: -80, lh: "open", rh: "open", lookY: 0.4 };
P2.pat = { ls: 14, le: -10, rs: 52, re: -70, rh: "open", lookX: 0.6, lookY: 0.6, lean: 4 };
P2.lookL = { ls: 14, le: -10, rs: 14, re: -10, lookX: -0.9 };
P2.lookR = { ls: 14, le: -10, rs: 14, re: -10, lookX: 0.9 };
P2.slumpS = { ls: 10, le: -20, rs: 10, re: -20, tilt: -6, dy: 10, lookY: 0.4 };
export const LEO: Look2 = { hair: "swoop", hairColor: "#3a2416", hairLight: "#7a5236", glasses: "round", hoodie: ["#a3243b", "#5e0f20", "#e0546c"], print: "#47d7ff", brow: "#2a180e" };
export const EXEC: Look2 = { hair: "side", hairColor: "#a7a9b2", hairLight: "#e3e4ea", outfit: "suit", hoodie: ["#2b2f3d", "#161923", "#4a5066"], shirt: "#eef0f4", tie: "#47d7ff", wrinkles: true, brow: "#8c8e97" };
export const TRADER: Look2 = { hair: "bald", hairColor: "#3a2a1e", hairLight: "#6a5040", outfit: "tshirt", hoodie: ["#2f9e55", "#1a5c31", "#6bd88f"], mustache: true, brow: "#3a2a1e", skin: ["#f2c49b", "#d99b6c", "#a8673e"] };
export const ANA: Look2 = { hair: "bob", hairColor: "#1e1b2e", hairLight: "#4f4a72", outfit: "jacket", hoodie: ["#167a86", "#0b4950", "#4fc7d4"], shirt: "#101418", brow: "#1e1b2e", skin: ["#e9b892", "#cf9268", "#9c5f3a"] };
export const RAJ: Look2 = { hair: "spiky", hairColor: "#141018", hairLight: "#4a4058", glasses: "rect", outfit: "suit", hoodie: ["#26345e", "#141c38", "#41569a"], shirt: "#f2f2f2", tie: "#ffc23d", brow: "#141018", skin: ["#d9a17a", "#b97a52", "#86502f"] };

// ---------- small helpers ----------
export const ease = Easing.bezier(0.65, 0, 0.35, 1);
export const slam = (s: number, t: number) => interpolate(s, [t, t + 0.12, t + 0.28], [0.3, 1.14, 1], clamp);
export const fadeWin = (s: number, a: number, b: number, d = 0.2) => interpolate(s, [a, a + d, b - d, b], [0, 1, 1, 0], clamp);
export const useSpr = (t: number, stiffness = 170, damping = 12) => { const { f, fr, fps } = useSec(); return f < fr(t) ? 0 : spring({ frame: f - fr(t), fps, config: { damping, stiffness, mass: 0.7 } }); };
/** SVG pop-in item (springy), optional fade out at t2, gentle float */
export const At: React.FC<{ t: number; t2?: number; x: number; y: number; s?: number; rot?: number; float?: number; children: React.ReactNode }> = ({ t, t2 = 9999, x, y, s = 1, rot = 0, float = 4, children }) => {
  const { s: now } = useSec(); const p = useSpr(t, 200, 11); if (p <= 0 || now > t2) return null; const o = interpolate(now, [t2 - 0.25, t2], [1, 0], clamp);
  return <g transform={`translate(${x},${y + Math.sin(now * 2 + x) * float}) rotate(${rot}) scale(${s * p})`} opacity={o}>{children}</g>; };
/** HTML pop-in box */
export const AtH: React.FC<{ t: number; t2?: number; x: number; y: number; s?: number; rot?: number; children: React.ReactNode; w?: number; center?: boolean }> = ({ t, t2 = 9999, x, y, s = 1, rot = 0, children, w, center = true }) => {
  const { s: now } = useSec(); const p = useSpr(t, 200, 11); if (p <= 0 || now > t2) return null; const o = interpolate(now, [t2 - 0.25, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: x, top: y, width: w, transform: `${center ? "translate(-50%,-50%) " : ""}rotate(${rot}deg) scale(${s * p})`, opacity: o, transformOrigin: center ? "50% 50%" : "0 0" }}>{children}</div>; };
export const Src: React.FC<{ text: string; t: number }> = ({ text, t }) => { const { s } = useSec();
  return <div style={{ position: "absolute", left: 70, bottom: 30, fontFamily: S.bold, fontWeight: 800, fontSize: 18, color: "rgba(255,255,255,0.55)", opacity: prog(s, t, 0.4) }}>{text}</div>; };
export const Label: React.FC<{ x: number; y: number; text: string; t: number; t2?: number; size?: number; color?: string; align?: "left" | "center" }> = ({ x, y, text, t, t2 = 9999, size = 44, color = "#fff", align = "center" }) => {
  const { s } = useSec(); if (s < t || s > t2) return null; const o = fadeWin(s, t, t2, 0.15);
  return <div style={{ position: "absolute", left: align === "center" ? x - 700 : x, top: y, width: align === "center" ? 1400 : undefined, textAlign: align, fontFamily: S.hand, fontWeight: 700, fontSize: size, color, textShadow: "0 3px 10px #000, 0 0 2px #000", opacity: o, whiteSpace: "nowrap", transform: `translateY(${(1 - prog(s, t, 0.2)) * 10}px)` }}>{text}</div>; };
/** big Montserrat number (HTML) */
export const Big: React.FC<{ x: number; y: number; t: number; t2?: number; text: string; color?: string; size?: number; rot?: number }> = ({ x, y, t, t2 = 9999, text, color = "#fff", size = 140, rot = -4 }) => {
  const { s } = useSec(); if (s < t || s > t2) return null; const o = interpolate(s, [t2 - 0.25, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${slam(s, t)})`, opacity: o, fontFamily: S.bold, fontWeight: 900, fontSize: size, color, WebkitTextStroke: `${size * 0.05}px #000`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.06}px 0 #000, 0 0 ${size * 0.25}px ${color}88`, whiteSpace: "nowrap" }}>{text}</div>; };
export const countTo = (s: number, t: number, d: number, a: number, b: number) => a + (b - a) * interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
export const money = (v: number, dec = 0) => "$" + v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
/** viewer-painted backdrop (2576x1438 → 2080 wide, margin for camera) */
/** no per-frame CSS filters (slow): blur>=2 uses a pre-blurred file, sat<1 a pre-desaturated one, brightness = black overlay */
export const Backdrop: React.FC<{ src: string; blur?: number; bright?: number; sat?: number }> = ({ src, blur = 0, bright = 1, sat = 1 }) => {
  const file = blur >= 2 ? src.replace(".jpg", "_blur.jpg") : sat < 1 ? src.replace(".jpg", "_ds.jpg") : src;
  return <><Img src={staticFile(`ssd-prices/${file}`)} style={{ position: "absolute", left: -80, top: -45, width: 2080, height: 1161 }} />
    {bright < 1 && <div style={{ position: "absolute", left: -80, top: -45, width: 2080, height: 1161, background: `rgba(0,0,0,${1 - bright})` }} />}</>; };
/** dark stage with floor glow + particles (SVG world 1920x1080, extended margins) */
export const Stage: React.FC<{ a: string; b: string; floor?: string; w?: number; seed?: string; dust?: string }> = ({ a, b, floor = "rgba(71,215,255,0.25)", w = 1920, seed = "st", dust = "rgba(255,255,255,0.25)" }) => {
  const { s } = useSec();
  return <><div style={{ position: "absolute", left: -1200, top: -800, width: w + 2400, height: 2700, background: `radial-gradient(ellipse at 50% 40%, ${a} 0%, ${b} 70%)` }} />
    <div style={{ position: "absolute", left: -1200, top: 820, width: w + 2400, height: 1200, background: `linear-gradient(${floor}, rgba(0,0,0,0) 40%)`, borderTop: `2px solid ${floor}` }} />
    <svg width={w} height={1080} style={{ position: "absolute", overflow: "visible" }}>{Array.from({ length: Math.round(w / 40) }, (_, i) => { const x = random(seed + i) * w, y0 = random(seed + "y" + i) * 1080, sp = 0.3 + random(seed + "s" + i);
      return <circle key={i} cx={x} cy={((y0 - s * 18 * sp) % 1080 + 1080) % 1080} r={1.5 + random(seed + "r" + i) * 2.5} fill={dust} />; })}</svg></>; };

// ---------- icons (SVG, centred) ----------
/** M.2 SSD stick: w = length. explode 0..1 lifts parts apart */
export const M2: React.FC<{ w?: number; explode?: number; glowNand?: number; glowCtrl?: number; label?: string; id: string }> = ({ w = 900, explode = 0, glowNand = 0, glowCtrl = 0, label = "2TB", id }) => {
  const h = w * 0.27, e = explode * h * 0.9;
  return <g>
    <defs><linearGradient id={`pcb${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1f5a3a" /><stop offset="100%" stopColor="#0d2c1c" /></linearGradient>
      <linearGradient id={`lbl${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#2a2d36" /><stop offset="100%" stopColor="#14161c" /></linearGradient></defs>
    <ellipse cx={0} cy={h * 0.75} rx={w * 0.5} ry={h * 0.12} fill="#000" opacity={0.35} style={{ filter: "blur(8px)" }} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.08} fill={`url(#pcb${id})`} stroke={S.ink} strokeWidth={6} />
    {Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${-w * 0.42 + i * w * 0.025},${-h * 0.42} v${h * 0.1 + (i % 4) * 4} h${8}`} stroke="#3c8a5c" strokeWidth={2} fill="none" opacity={0.6} />)}
    {/* gold fingers + notch */}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={w / 2 - 6} y={-h * 0.4 + i * h * 0.068} width={14} height={h * 0.05} fill="#e9b949" />)}
    <circle cx={-w / 2 + h * 0.18} cy={0} r={h * 0.1} fill="#0a0a0a" stroke="#c9a14a" strokeWidth={4} />
    {/* controller */}
    <g transform={`translate(${-w * 0.26},${-e * 0.6})`} style={glowCtrl > 0 ? { filter: `drop-shadow(0 0 ${24 * glowCtrl}px ${C})` } : undefined}>
      <rect x={-h * 0.34} y={-h * 0.34} width={h * 0.68} height={h * 0.68} rx={8} fill="#1b1e26" stroke={glowCtrl > 0 ? C : S.ink} strokeWidth={5} />
      <rect x={-h * 0.2} y={-h * 0.2} width={h * 0.4} height={h * 0.4} rx={4} fill={C} opacity={0.15 + 0.5 * glowCtrl} /></g>
    {/* NAND packages */}
    {[0, 1].map((i) => <g key={i} transform={`translate(${w * (0.02 + i * 0.25)},${-e * (1 + i * 0.25)})`} style={glowNand > 0 ? { filter: `drop-shadow(0 0 ${26 * glowNand}px ${G})` } : undefined}>
      <rect x={-w * 0.11} y={-h * 0.38} width={w * 0.22} height={h * 0.76} rx={8} fill="#121318" stroke={glowNand > 0 ? G : S.ink} strokeWidth={5} />
      <rect x={-w * 0.11} y={-h * 0.38} width={w * 0.22} height={h * 0.76} rx={8} fill={G} opacity={0.22 * glowNand} />
      <circle cx={-w * 0.085} cy={-h * 0.28} r={5} fill="#555" /></g>)}
    {/* label sticker (fades as it explodes) */}
    <g opacity={1 - explode}><rect x={-w * 0.36} y={-h * 0.42} width={w * 0.72} height={h * 0.84} rx={10} fill={`url(#lbl${id})`} stroke={S.ink} strokeWidth={4} />
      <text x={-w * 0.32} y={h * 0.08} fontFamily={S.bold} fontWeight={900} fontSize={h * 0.3} fill="#e7e9ef">PRO SSD</text>
      <text x={w * 0.3} y={h * 0.08} textAnchor="end" fontFamily={S.bold} fontWeight={900} fontSize={h * 0.3} fill={C}>{label}</text>
      <rect x={-w * 0.36} y={-h * 0.42} width={w * 0.24} height={h * 0.84} fill="#fff" opacity={0.06} /></g>
  </g>; };
export const NandChip: React.FC<{ w?: number; glow?: number; label?: string }> = ({ w = 160, glow = 1, label = "NAND" }) => <g style={{ filter: `drop-shadow(0 0 ${20 * glow}px ${G})` }}>
  <rect x={-w / 2} y={-w * 0.35} width={w} height={w * 0.7} rx={w * 0.06} fill="#15161c" stroke={G} strokeWidth={Math.max(3, w * 0.03)} />
  {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-w / 2 + w * 0.08 + i * w * 0.15} y={w * 0.35} width={w * 0.07} height={w * 0.08} fill="#e9b949" />)}
  <text x={0} y={w * 0.08} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.2} fill={G}>{label}</text></g>;
export const Gpu: React.FC<{ w?: number }> = ({ w = 360 }) => { const { f } = useSec(); const h = w * 0.42;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="#1d222d" stroke={S.ink} strokeWidth={6} /><rect x={-w / 2} y={-h / 2} width={w} height={10} fill={GR} opacity={0.8} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * w * 0.24},0)`}><circle r={h * 0.36} fill="#0b0d12" stroke="#3a4152" strokeWidth={4} /><g transform={`rotate(${f * 20 * sd})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M0,0 Q${h * 0.2},${-h * 0.08} ${h * 0.32},0 Q${h * 0.15},${h * 0.1} 0,0`} fill="#4a5470" transform={`rotate(${a})`} />)}</g></g>)}
    <rect x={-w * 0.3} y={h / 2} width={w * 0.6} height={12} fill="#e9b949" /></g>; };
export const Rack: React.FC<{ w?: number; h?: number; seed?: string }> = ({ w = 220, h = 520, seed = "rk" }) => { const { s } = useSec();
  return <g><rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="#141a26" stroke={S.ink} strokeWidth={6} />
    {Array.from({ length: Math.floor(h / 34) }, (_, i) => <g key={i}><rect x={-w / 2 + 12} y={-h + 14 + i * 34} width={w - 24} height={26} rx={4} fill="#1d2534" stroke="#2c3850" strokeWidth={2} />
      {Array.from({ length: 4 }, (_, j) => <circle key={j} cx={-w / 2 + 28 + j * 14} cy={-h + 27 + i * 34} r={3.5} fill={random(seed + i + j + Math.floor(s * 4)) > 0.4 ? (j % 2 ? GR : C) : "#203040"} />)}</g>)}</g>; };
export const Hdd: React.FC<{ w?: number; spin?: number; red?: boolean }> = ({ w = 300, spin = 1, red = false }) => { const { s } = useSec(); const h = w * 1.3;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#8a93a6" stroke={S.ink} strokeWidth={6} /><circle cx={0} cy={-h * 0.08} r={w * 0.4} fill="#dfe5ef" stroke={S.ink} strokeWidth={5} />
    <circle cx={0} cy={-h * 0.08} r={w * 0.4} fill="none" stroke="#fff" strokeWidth={14} strokeDasharray={`${w * 0.3} ${w * 3}`} transform={`rotate(${s * 500 * spin} 0 ${-h * 0.08})`} opacity={0.7} />
    <circle cx={0} cy={-h * 0.08} r={w * 0.08} fill="#9aa3b5" stroke={S.ink} strokeWidth={4} /><path d={`M${w * 0.32},${h * 0.36} L${w * 0.06},${-h * 0.02}`} stroke="#3a4152" strokeWidth={14} strokeLinecap="round" />
    <circle cx={w * 0.32} cy={h * 0.36} r={w * 0.06} fill="#3a4152" /><circle cx={-w * 0.34} cy={h * 0.42} r={10} fill={red ? R : GR} style={{ filter: `drop-shadow(0 0 10px ${red ? R : GR})` }} /></g>; };
export const PriceTag: React.FC<{ price: string; color?: string; w?: number; strike?: boolean; sub?: string }> = ({ price, color = "#fff6ea", w = 360, strike, sub }) => { const h = w * 0.46;
  return <g><path d={`M${-w / 2},${-h / 2} L${w * 0.32},${-h / 2} L${w / 2},0 L${w * 0.32},${h / 2} L${-w / 2},${h / 2} Z`} fill={color} stroke="#000" strokeWidth={w * 0.03} strokeLinejoin="round" />
    <circle cx={w * 0.33} cy={0} r={w * 0.045} fill="#1a1a1a" />
    <text x={-w * 0.06} y={sub ? h * 0.06 : h * 0.15} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={h * 0.46} fill="#111">{price}</text>
    {sub && <text x={-w * 0.06} y={h * 0.36} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={h * 0.2} fill="#333">{sub}</text>}
    {strike && <line x1={-w * 0.42} y1={-h * 0.02} x2={w * 0.3} y2={-h * 0.02} stroke={R} strokeWidth={w * 0.04} strokeLinecap="round" />}</g>; };
export const Calendar: React.FC<{ top: string; big: string; w?: number; color?: string }> = ({ top, big, w = 260, color = R }) => <g>
  <rect x={-w / 2} y={-w * 0.6} width={w} height={w * 1.15} rx={w * 0.08} fill="#f4f1ea" stroke="#000" strokeWidth={6} /><path d={`M${-w / 2},${-w * 0.6 + w * 0.08} q0,${-w * 0.08} ${w * 0.08},${-w * 0.08} h${w * 0.84} q${w * 0.08},0 ${w * 0.08},${w * 0.08} v${w * 0.24} h${-w} Z`} fill={color} />
  <text x={0} y={-w * 0.36} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.17} fill="#fff">{top}</text>
  <text x={0} y={w * 0.32} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={Math.min(w * 0.4, (w * 1.45) / big.length)} fill="#1a1a1a">{big}</text></g>;
export const Coin: React.FC<{ r?: number }> = ({ r = 30 }) => <g><circle r={r} fill="#ffcf4a" stroke="#000" strokeWidth={4} /><circle r={r * 0.7} fill="none" stroke="#c99a1e" strokeWidth={3} /><text y={r * 0.35} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={r} fill="#9c7410">$</text></g>;
export const Scroll: React.FC<{ w?: number; open?: number; years?: string[] }> = ({ w = 700, open = 1, years = [] }) => { const ww = w * open;
  return <g><rect x={-ww / 2} y={-90} width={ww} height={180} fill="#f3e6c4" stroke="#000" strokeWidth={5} />{years.map((y, i) => { const x = -ww / 2 + (i + 0.5) * ww / years.length; return <g key={y} opacity={open > (i + 0.5) / years.length ? 1 : 0}><line x1={x - ww / years.length / 2} y1={-90} x2={x - ww / years.length / 2} y2={90} stroke="#c9b48a" strokeWidth={3} /><text x={x} y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#5a4320">{y}</text></g>; })}
    {[-1, 1].map((sd) => <rect key={sd} x={sd * ww / 2 - 22} y={-108} width={44} height={216} rx={20} fill="#c9a46a" stroke="#000" strokeWidth={5} />)}</g>; };
export const Ruler: React.FC<{ h: number }> = ({ h }) => <g><rect x={-30} y={-h} width={60} height={h} fill="#ffd36a" stroke="#000" strokeWidth={5} />{Array.from({ length: Math.floor(h / 24) }, (_, i) => <line key={i} x1={-30} y1={-i * 24} x2={i % 5 ? -10 : 6} y2={-i * 24} stroke="#000" strokeWidth={3} />)}</g>;
export const Console: React.FC<{ w?: number }> = ({ w = 260 }) => <g><path d={`M${-w * 0.18},${w * 0.6} L${-w * 0.3},${-w * 0.6} Q0,${-w * 0.7} ${w * 0.3},${-w * 0.6} L${w * 0.18},${w * 0.6} Z`} fill="#f2f4f8" stroke="#000" strokeWidth={6} />
  <path d={`M${-w * 0.06},${w * 0.6} L${-w * 0.1},${-w * 0.62} L${w * 0.1},${-w * 0.62} L${w * 0.06},${w * 0.6} Z`} fill="#16181f" /><circle cx={0} cy={-w * 0.4} r={6} fill={C} /></g>;
export const Phone: React.FC<{ w?: number; xray?: number }> = ({ w = 140, xray = 0 }) => <g><rect x={-w / 2} y={-w} width={w} height={w * 2} rx={w * 0.16} fill="#1b1e27" stroke="#000" strokeWidth={6} /><rect x={-w * 0.42} y={-w * 0.88} width={w * 0.84} height={w * 1.76} rx={w * 0.08} fill={`rgba(71,215,255,${0.25 + xray * 0.25})`} />
  {xray > 0 && <g opacity={xray}><rect x={-w * 0.25} y={-w * 0.2} width={w * 0.5} height={w * 0.34} rx={6} fill="#15161c" stroke={G} strokeWidth={4} style={{ filter: `drop-shadow(0 0 12px ${G})` }} /></g>}</g>;
export const Laptop: React.FC<{ w?: number; xray?: number }> = ({ w = 300, xray = 0 }) => <g><rect x={-w * 0.42} y={-w * 0.56} width={w * 0.84} height={w * 0.54} rx={12} fill="#1b1e27" stroke="#000" strokeWidth={6} /><rect x={-w * 0.38} y={-w * 0.52} width={w * 0.76} height={w * 0.46} fill={`rgba(71,215,255,${0.25 + xray * 0.2})`} />
  <path d={`M${-w / 2},0 L${w / 2},0 L${w * 0.44},${w * 0.06} L${-w * 0.44},${w * 0.06} Z`} fill="#9aa3b5" stroke="#000" strokeWidth={5} />
  {xray > 0 && <rect x={-w * 0.12} y={-w * 0.36} width={w * 0.24} height={w * 0.14} rx={6} fill="#15161c" stroke={G} strokeWidth={4} opacity={xray} style={{ filter: `drop-shadow(0 0 12px ${G})` }} />}</g>;
export const Clock: React.FC<{ r?: number; speed?: number }> = ({ r = 150, speed = 1 }) => { const { s } = useSec();
  return <g style={{ filter: `drop-shadow(0 0 24px ${G})` }}><circle r={r} fill="#f4f1ea" stroke="#000" strokeWidth={r * 0.06} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-4} y={-r * 0.92} width={8} height={r * 0.14} fill="#000" transform={`rotate(${i * 30})`} />)}
    <rect x={-6} y={-r * 0.55} width={12} height={r * 0.6} rx={6} fill="#000" transform={`rotate(${s * 6 * speed})`} /><rect x={-4} y={-r * 0.82} width={8} height={r * 0.88} rx={4} fill={R} transform={`rotate(${s * 72 * speed})`} /><circle r={r * 0.08} fill="#000" /></g>; };
export const Crack: React.FC<{ p: number }> = ({ p }) => p <= 0 ? null : <g opacity={Math.min(1, p * 2)} stroke="#fff" strokeWidth={6} fill="none" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 8px #fff)" }}>
  <path d="M960,540 L800,380 L700,420 L560,250 M960,540 L1120,420 L1300,460 L1460,300 M960,540 L1000,760 L900,900 L960,1080 M960,540 L760,640 L520,620" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} /></g>;
