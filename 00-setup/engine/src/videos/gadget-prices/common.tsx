// gadget-prices: word clock, cast, sets, receipt, icons. Times are voice seconds (trimmed vo.wav).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { Cam, clamp, Depth, K, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, Expr, Look2, P2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { Particles } from "../../styles/stickstory/fx";
import { slam } from "../chip-war-winner/common";
import WORDS from "./words.json";

export const DUR = 524.4; // voice 523.4 + 1.0
export const G = S.accent.gold, R = S.accent.red, C = S.accent.cyan, V = S.accent.violet, GR = S.accent.green;

const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, "");
const WS = (WORDS as { word: string; start: number }[]).map((w) => norm(w.word));
export const T = (ph: string, after = 0): number => {
  const p = ph.split(/\s+/).map(norm);
  for (let i = 0; i < WS.length; i++) { if ((WORDS as any)[i].start < after) continue; let ok = true; for (let j = 0; j < p.length; j++) if (WS[i + j] !== p[j]) { ok = false; break; } if (ok) return (WORDS as any)[i].start; }
  throw new Error("phrase not found: " + ph + " after " + after);
};

// ---------- cast: LEO, the shopper (fictional) ----------
export const LEO: Look2 = { hair: "swoop", hairColor: "#a8461f", hairLight: "#e07a45", glasses: "round", outfit: "jacket", hoodie: ["#17a38c", "#0b5f52", "#5fe8cf"], shirt: "#f2efe6", brow: "#7a2f12", skin: ["#ffe0c2", "#f2bd92", "#c7845a"] };
P2.holdUp = { ls: 14, le: -10, rs: 120, re: -70, rh: "fist", lookX: 0.6, lookY: -0.5 };
P2.controller = { ls: 40, le: -100, rs: 40, re: -100, lookX: 0.3, lookY: 0.3, dy: 4 };
P2.cheer2 = { ls: 160, le: 10, rs: 160, re: 10, dy: -8, lh: "open", rh: "open" };
P2.think2 = { ls: 30, le: -60, rs: 38, re: -146, rh: "fist", tilt: 6, lookX: 0.4, lookY: -0.4 };
P2.present3 = { ls: 14, le: -10, rs: 112, re: -16, rh: "open", lookX: 0.9, lean: 3 };
P2.walk = { ls: 30, le: -20, rs: -10, re: -20, lookX: 0.5 };
P2.fold2 = { ls: 58, le: -142, rs: 58, re: -142, lookX: 0.5, dy: 2 };
export const Leo: React.FC<{ id: string; x: number; y: number; R?: number; pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[]; prop?: React.ReactNode; sweat?: boolean; clipY?: number }> = ({ id, x, y, R = 100, pose, expr, prop, sweat, clipY }) => {
  const P = usePose2(pose); const E = useExpr2(expr);
  return <Character id={id} x={x} y={y} R={R} L={LEO} pose={P.pose} impact={P.impact} expr={E} prop={prop} sweat={sweat} clipY={clipY} rim="#9ff5e4" />;
};

// ---------- sets ----------
export const Backdrop: React.FC<{ src: string; blur?: number; bright?: number; hue?: number; sat?: number }> = ({ src, blur = 0, bright = 1, hue = 0, sat = 1 }) =>
  <Img src={staticFile(`gadget-prices/${src}`)} style={{ position: "absolute", left: -110, top: -62, width: 2140, height: 1194, filter: `blur(${blur}px) brightness(${bright}) saturate(${sat})${hue ? ` hue-rotate(${hue}deg)` : ""}` }} />;
/** viewer-painted location + camera + world content + HUD */
export const Place: React.FC<{ bg: string; cam: K[]; bright?: number; hue?: number; dust?: string; children?: React.ReactNode; hud?: React.ReactNode; shake?: { t: number; amp: number }[] }> = ({ bg, cam, bright = 0.92, hue = 0, dust = "rgba(255,230,190,0.3)", children, hud, shake }) =>
  <AbsoluteFill style={{ background: "#07080f" }}>
    <Cam keys={cam} shake={shake}>
      <Depth d={1.45}><Backdrop src={bg} bright={bright} hue={hue} /></Depth>
      <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={35} color={dust} seed={bg} rise={10} size={2.2} /></svg>
      {children}
    </Cam>
    {hud}
  </AbsoluteFill>;

// ---------- the receipt (HTML). lines appear at t_i; `hi` = index highlighted ----------
export const RECEIPT = ["1. MEMORY (AI CRUNCH)", "2. CHIP WAR: PAUSED SHIPMENTS", "3. TARIFFS", "4. RARE METALS"];
export const Receipt: React.FC<{ x: number; y: number; t0: number; lines: number[]; hi?: number; total?: number; scale?: number; w?: number }> = ({ x, y, t0, lines, hi = -1, total, scale = 1, w = 620 }) => {
  const { s } = useSec(); if (s < t0) return null; const feed = prog(s, t0, 0.8, Easing.out(Easing.cubic));
  const shown = lines.filter((t) => s >= t).length;
  return <div style={{ position: "absolute", left: x - (w * scale) / 2, top: y, width: w, transform: `scale(${scale})`, transformOrigin: "0 0", clipPath: `inset(0 0 ${(1 - feed) * 100}% 0)` }}>
    <div style={{ background: "#fbf7ee", padding: "30px 36px 40px", boxShadow: "0 24px 60px rgba(0,0,0,0.6)", fontFamily: S.bold, color: "#1d1d24", position: "relative",
      WebkitMaskImage: "linear-gradient(#000 0 0)" }}>
      <div style={{ textAlign: "center", fontWeight: 900, fontSize: 40, letterSpacing: "0.08em" }}>THE HIDDEN COST</div>
      <div style={{ textAlign: "center", fontWeight: 800, fontSize: 20, color: "#7a7a86", marginBottom: 14 }}>YOUR GADGET RECEIPT · 2026</div>
      <div style={{ borderTop: "4px dashed #b9b4a6", margin: "6px 0 10px" }} />
      {RECEIPT.map((l, i) => { const on = i < shown; const n = on ? Math.min(l.length, Math.floor((s - lines[i]) * 30) + 1) : 0; const isHi = i === hi;
        return <div key={l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 900, fontSize: 30, padding: "10px 12px", margin: "4px -12px", borderRadius: 8, background: isHi ? "rgba(255,59,48,0.14)" : "transparent", color: on ? (isHi ? "#c0201a" : "#1d1d24") : "#d8d3c6", minHeight: 40 }}>
          <span>{on ? l.slice(0, n) : "· · · · · · · · · ·"}</span><span style={{ color: on ? "#c0201a" : "#d8d3c6" }}>{on && n >= l.length ? (i === 0 ? "+$$$" : "+$") : ""}</span></div>; })}
      <div style={{ borderTop: "4px dashed #b9b4a6", margin: "12px 0 8px" }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 38 }}><span>TOTAL</span><span style={{ color: "#c0201a", transform: total !== undefined && s >= total ? `scale(${slam(s, total)})` : undefined, display: "inline-block" }}>{total !== undefined && s >= total ? "MORE." : "???"}</span></div>
      {/* zig-zag bottom edge */}
      <svg width={w} height={22} style={{ position: "absolute", left: 0, bottom: -21 }}><path d={`M0,0 ${Array.from({ length: Math.ceil(w / 22) + 1 }, (_, i) => `L${i * 22 + 11},20 L${(i + 1) * 22},0`).join(" ")} L${w},0Z`} fill="#fbf7ee" /></svg>
    </div>
  </div>;
};

// ---------- icons (SVG, centred) ----------
export const Laptop: React.FC<{ w?: number; screen?: string }> = ({ w = 300, screen = "#173a6a" }) => { const k = w / 300;
  return <g transform={`scale(${k})`}><rect x={-130} y={-170} width={260} height={170} rx={10} fill="#2a2f3c" stroke={S.ink} strokeWidth={7} /><rect x={-118} y={-158} width={236} height={146} rx={4} fill={screen} />
    <path d="M-100,-140 L-20,-150" stroke="#fff" strokeWidth={8} opacity={0.25} strokeLinecap="round" /><path d="M-160,0 L160,0 L140,26 L-140,26Z" fill="#c9ccd6" stroke={S.ink} strokeWidth={7} strokeLinejoin="round" /><rect x={-30} y={2} width={60} height={8} rx={4} fill="#9aa0b0" /></g>; };
export const Console: React.FC<{ w?: number; color?: string }> = ({ w = 220, color = "#f2f3f7" }) => { const k = w / 220;
  return <g transform={`scale(${k})`}><path d="M-60,-140 Q-90,-130 -80,0 Q-80,120 -60,140 L60,140 Q80,120 80,0 Q90,-130 60,-140Z" fill={color} stroke={S.ink} strokeWidth={7} /><rect x={-26} y={-150} width={52} height={300} rx={14} fill="#1b1d24" stroke={S.ink} strokeWidth={6} /><circle cx={0} cy={110} r={9} fill={C} /></g>; };
export const Pad: React.FC<{ w?: number }> = ({ w = 200 }) => { const k = w / 200;
  return <g transform={`scale(${k})`}><path d="M-90,-30 Q-100,-60 -60,-60 L60,-60 Q100,-60 90,-30 L100,50 Q100,80 70,70 L40,30 L-40,30 L-70,70 Q-100,80 -100,50Z" fill="#2a2e3a" stroke={S.ink} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={-50} cy={-20} r={16} fill="#555b70" /><g fill="#ff5a6a"><circle cx={50} cy={-34} r={8} /></g><g fill={C}><circle cx={66} cy={-18} r={8} /></g><g fill={GR}><circle cx={34} cy={-18} r={8} /></g><g fill={G}><circle cx={50} cy={-2} r={8} /></g></g>; };
export const RamStick: React.FC<{ w?: number; color?: string }> = ({ w = 280, color = G }) => { const h = w * 0.28;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#14532a" stroke={S.ink} strokeWidth={5} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-w / 2 + 14 + i * (w - 28) / 6} y={-h * 0.32} width={(w - 28) / 6 - 8} height={h * 0.5} rx={3} fill="#111" stroke={color} strokeWidth={2} />)}
    {Array.from({ length: 22 }, (_, i) => <rect key={`p${i}`} x={-w / 2 + 8 + i * (w - 16) / 22} y={h / 2 - 9} width={(w - 16) / 22 - 3} height={9} fill="#e9b949" />)}</g>; };
export const Arrow: React.FC<{ up?: boolean; color?: string; s?: number }> = ({ up = true, color = R, s = 1 }) => <path d="M0,-60 L44,0 L18,0 L18,60 L-18,60 L-18,0 L-44,0Z" transform={`scale(${s},${up ? s : -s})`} fill={color} stroke={S.ink} strokeWidth={6} strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 12px ${color})` }} />;
export const Flame: React.FC<{ k?: number; c?: string }> = ({ k = 1, c = "#ff7a2a" }) => { const { s } = useSec(); const f = 1 + 0.06 * Math.sin(s * 14);
  return <g transform={`scale(${k * f},${k / f})`}><path d="M0,0 C-90,0 -100,-130 -30,-220 C-30,-140 10,-130 18,-190 C90,-120 100,-20 0,0Z" fill={c} stroke="#3a0e00" strokeWidth={6} style={{ filter: `drop-shadow(0 0 30px ${c})` }} /><path d="M0,-10 C-40,-10 -44,-80 -10,-120 C0,-80 20,-80 22,-110 C50,-70 46,-10 0,-10Z" fill="#ffd25a" /></g>; };
export const Calendar: React.FC<{ top: string; big: string; color?: string; w?: number }> = ({ top, big, color = R, w = 260 }) =>
  <div style={{ background: "#f4efe4", border: "6px solid #111", borderRadius: 14, width: w, textAlign: "center", boxShadow: "0 14px 30px rgba(0,0,0,0.6)" }}>
    <div style={{ background: color, color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: w * 0.13, padding: "6px 0", borderRadius: "8px 8px 0 0" }}>{top}</div>
    <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: Math.min(w * 0.42, (w * 0.86) / (big.length * 0.68)), color: "#151515", lineHeight: 1.3 }}>{big}</div></div>;
export const PriceTag: React.FC<{ text: React.ReactNode; sub?: string; color?: string; size?: number; rot?: number }> = ({ text, sub, color = R, size = 80, rot = -6 }) =>
  <div style={{ display: "inline-block", transform: `rotate(${rot}deg)`, background: "#fff6ea", border: `${size * 0.1}px solid #000`, borderRadius: size * 0.2, padding: `${size * 0.1}px ${size * 0.35}px`, fontFamily: S.bold, fontWeight: 900, fontSize: size, color, boxShadow: `0 0 ${size * 0.4}px ${color}88`, whiteSpace: "nowrap", lineHeight: 1.05 }}>
    {text}{sub && <div style={{ fontSize: size * 0.32, color: "#222" }}>{sub}</div>}</div>;
export const fade = (s: number, a: number, b: number, d = 0.25) => interpolate(s, [a, a + d, b - d, b], [0, 1, 1, 0], clamp);
