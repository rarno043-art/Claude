// china-metals: shared looks, poses, icons and the tilted night-map view.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Look2, P2 } from "../../styles/stickstory/rig2";

export const DUR = 121.11;
export const G = S.accent.gold, R = S.accent.red, C = S.accent.cyan;

// ---------- extra poses ----------
P2.shake = { ls: 14, le: -10, rs: 80, re: -6, rh: "open", lookX: 0.9 };
P2.fold = { ls: 58, le: -142, rs: 58, re: -142, lookX: 0.5, dy: 2 };
P2.present = { ls: 14, le: -10, rs: 118, re: -18, rh: "open", lookX: 0.9, lean: 3 };
P2.peek = { ls: 40, le: -60, rs: 40, re: -60, lean: 8, dx: 10, dy: 8, lookX: -0.6, lookY: 0.9, lh: "open", rh: "open" };

// ---------- looks (caricatures from the viewer's photos: hair shape/colour, suit, tie) ----------
export const TRUMP: Look2 = { hair: "swoop", hairColor: "#e3b867", hairLight: "#f7e0a6", outfit: "suit", hoodie: ["#22305a", "#121a34", "#3a4c80"], shirt: "#f6f6f6", tie: "#d8202a",
  skin: ["#ffd3a3", "#efa978", "#bf6e42"], brow: "#d9b07a", wrinkles: true };
export const XI: Look2 = { hair: "side", hairColor: "#1c1c21", hairLight: "#4d4d58", outfit: "suit", hoodie: ["#1d2436", "#0f1320", "#334058"], shirt: "#f6f6f6", tie: "#7d1f35",
  skin: ["#ffe1c0", "#f0bf90", "#c48a5c"], brow: "#1c1c21" };
export const MIA: Look2 = { hair: "bob", hairColor: "#4a2b1f", hairLight: "#8a5a3e", hoodie: ["#14a39a", "#0a5f5a", "#5fe0d6"], print: "#ffc23d", skin: ["#ffd9b8", "#efb48a", "#bf7d55"], brow: "#3a2016" };
export const WORKER: Look2 = { hair: "spiky", hairColor: "#2a2018", hairLight: "#6a5644", outfit: "tshirt", hoodie: ["#ff8a1f", "#b85500", "#ffc070"], brow: "#2a2018", beard: false, mustache: true };

// ---------- small helpers ----------
export const ease = Easing.bezier(0.65, 0, 0.35, 1);
export const slam = (s: number, t: number) => interpolate(s, [t, t + 0.12, t + 0.28], [0.3, 1.14, 1], clamp);
export const useSpr = (t: number, stiffness = 170, damping = 12) => { const { f, fr, fps } = useSec(); return f < fr(t) ? 0 : spring({ frame: f - fr(t), fps, config: { damping, stiffness, mass: 0.7 } }); };
export const fadeWin = (s: number, a: number, b: number, d = 0.2) => interpolate(s, [a, a + d, b - d, b], [0, 1, 1, 0], clamp);
export const Src: React.FC<{ text: string; t: number }> = ({ text, t }) => { const { s } = useSec();
  return <div style={{ position: "absolute", left: 70, bottom: 34, fontFamily: S.bold, fontWeight: 800, fontSize: 18, color: "rgba(255,255,255,0.55)", opacity: prog(s, t, 0.4) }}>{text}</div>; };
export const Label: React.FC<{ x: number; y: number; text: string; t: number; t2?: number; size?: number; color?: string; align?: "left" | "center" }> = ({ x, y, text, t, t2 = 999, size = 40, color = "#fff", align = "left" }) => {
  const { s } = useSec(); if (s < t || s > t2) return null; const o = fadeWin(s, t, t2, 0.15);
  return <div style={{ position: "absolute", left: align === "center" ? x - 600 : x, top: y, width: align === "center" ? 1200 : undefined, textAlign: align, fontFamily: S.hand, fontWeight: 700, fontSize: size, color, textShadow: "0 3px 10px #000, 0 0 2px #000", opacity: o, whiteSpace: "nowrap", transform: `translateY(${(1 - prog(s, t, 0.2)) * 10}px)` }}>{text}</div>; };
/** viewer-supplied painted background (16:9) with margin for camera moves and soft depth blur */
export const Backdrop: React.FC<{ src: string; blur?: number; bright?: number }> = ({ src, blur = 1.2, bright = 1 }) =>
  <Img src={staticFile(`china-metals/${src}`)} style={{ position: "absolute", left: -80, top: -45, width: 2080, height: 1170, filter: `blur(${blur}px) brightness(${bright})` }} />;

// ---------- icons (SVG, centred at 0,0) ----------
export const Magnet: React.FC<{ w?: number; glow?: number }> = ({ w = 220, glow = 1 }) => { const { s } = useSec(); const h = w * 0.5;
  return <g>
    {[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={0} rx={w * (0.62 + i * 0.16)} ry={h * (0.95 + i * 0.3)} fill="none" stroke={G} strokeWidth={3} strokeDasharray="10 12" strokeDashoffset={-s * 40 * (i % 2 ? 1 : -1)} opacity={0.35 * glow} />)}
    <defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f4f6fb" /><stop offset="45%" stopColor="#a9b1c2" /><stop offset="100%" stopColor="#5b6273" /></linearGradient></defs>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="url(#mg)" stroke={S.ink} strokeWidth={6} style={{ filter: `drop-shadow(0 0 ${24 * glow}px ${G})` }} />
    <rect x={-w / 2} y={-h / 2} width={w / 2} height={h} rx={12} fill="#ff3b30" opacity={0.25} />
    <text x={-w * 0.25} y={h * 0.14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={h * 0.42} fill={S.ink}>N</text>
    <text x={w * 0.25} y={h * 0.14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={h * 0.42} fill={S.ink}>S</text>
    <rect x={-w / 2 + 10} y={-h / 2 + 8} width={w - 20} height={8} rx={4} fill="#fff" opacity={0.7} />
  </g>; };
export const Motor: React.FC = () => { const { s } = useSec();
  return <g><circle r={78} fill="#2b3142" stroke={S.ink} strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-10} y={-74} width={20} height={26} rx={4} fill="#d9823b" stroke={S.ink} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
    <g transform={`rotate(${s * 220})`}><circle r={40} fill="#7d8599" stroke={S.ink} strokeWidth={5} /><rect x={-6} y={-40} width={12} height={80} fill="#4a5163" /></g><circle r={10} fill={G} stroke={S.ink} strokeWidth={3} /></g>; };
export const Drive: React.FC = () => { const { s } = useSec();
  return <g><rect x={-80} y={-100} width={160} height={200} rx={12} fill="#3a4152" stroke={S.ink} strokeWidth={6} /><circle cx={0} cy={-14} r={64} fill="#c9d1e0" stroke={S.ink} strokeWidth={4} />
    <circle cx={0} cy={-14} r={64} fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="20 380" transform={`rotate(${s * 400} 0 -14)`} opacity={0.6} /><circle cx={0} cy={-14} r={12} fill="#6b7386" />
    <path d="M58,70 L18,6" stroke="#e9ecf3" strokeWidth={10} strokeLinecap="round" /><circle cx={58} cy={70} r={12} fill={G} stroke={S.ink} strokeWidth={3} /></g>; };
export const Fan: React.FC<{ color?: string }> = ({ color = C }) => { const { f } = useSec();
  return <g><rect x={-86} y={-86} width={172} height={172} rx={18} fill="#1d2230" stroke={S.ink} strokeWidth={6} /><circle r={72} fill="#0c0f16" stroke={color} strokeWidth={4} style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
    <g transform={`rotate(${f * 24})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0,0 Q36,-16 62,-4 Q30,20 0,0" fill="#4a5470" stroke={S.ink} strokeWidth={2} transform={`rotate(${a})`} />)}</g><circle r={14} fill={color} /></g>; };
export const Radar: React.FC = () => { const { s } = useSec();
  return <g><path d="M-70,30 Q0,-70 70,30 Z" fill="#c9d1e0" stroke={S.ink} strokeWidth={6} transform="rotate(-25)" /><line x1={-6} y1={0} x2={30} y2={-46} stroke={S.ink} strokeWidth={6} /><rect x={-22} y={34} width={44} height={50} fill="#5b6273" stroke={S.ink} strokeWidth={5} />
    {[0, 1, 2].map((i) => { const p = (s * 0.9 + i / 3) % 1; return <path key={i} d={`M${40 + p * 60},${-90 - p * 40} q${30},${30} ${0},${60}`} stroke={C} strokeWidth={6} fill="none" opacity={1 - p} transform="rotate(-20)" />; })}</g>; };
export const Tower5G: React.FC = () => { const { s } = useSec();
  return <g><path d="M0,-80 L-44,90 M0,-80 L44,90 M-30,30 L30,30 M-18,-20 L18,-20" stroke="#c9d1e0" strokeWidth={9} strokeLinecap="round" />
    {[1, 2].map((i) => <g key={i} opacity={0.4 + 0.6 * ((Math.sin(s * 5 - i) + 1) / 2)}><path d={`M${-22 - i * 18},${-104 + i * 2} q${-14},${24} 0,${48}`} stroke={C} strokeWidth={6} fill="none" /><path d={`M${22 + i * 18},${-104 + i * 2} q${14},${24} 0,${48}`} stroke={C} strokeWidth={6} fill="none" /></g>)}
    <text x={0} y={-104} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#fff" stroke={S.ink} strokeWidth={6} paintOrder="stroke">5G</text></g>; };
export const Charger: React.FC = () => <g><rect x={-60} y={-80} width={120} height={150} rx={22} fill="#f2f4f8" stroke={S.ink} strokeWidth={6} /><path d="M10,-46 L-22,8 L4,8 L-8,48 L26,-8 L0,-8 Z" fill={G} stroke={S.ink} strokeWidth={4} strokeLinejoin="round" />
  <rect x={-34} y={-104} width={16} height={26} fill="#9aa3b5" stroke={S.ink} strokeWidth={4} /><rect x={18} y={-104} width={16} height={26} fill="#9aa3b5" stroke={S.ink} strokeWidth={4} /></g>;
export const GanChip: React.FC<{ w?: number; glow?: number }> = ({ w = 200, glow = 1 }) => { const pins = Array.from({ length: 8 }, (_, i) => -w * 0.38 + i * w * 0.108);
  return <g><rect x={-w / 2} y={-w / 2} width={w} height={w} rx={w * 0.08} fill="#1d1a12" stroke={S.ink} strokeWidth={6} style={{ filter: `drop-shadow(0 0 ${26 * glow}px ${G})` }} />
    {pins.map((p, i) => <g key={i} fill="#e9b949"><rect x={p} y={-w / 2 - 14} width={w * 0.05} height={12} /><rect x={p} y={w / 2 + 2} width={w * 0.05} height={12} /><rect x={-w / 2 - 14} y={p} width={12} height={w * 0.05} /><rect x={w / 2 + 2} y={p} width={12} height={w * 0.05} /></g>)}
    <rect x={-w * 0.32} y={-w * 0.32} width={w * 0.64} height={w * 0.64} rx={w * 0.04} fill={G} opacity={0.35 + 0.4 * glow} />
    <text x={0} y={w * 0.11} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.3} fill="#2a1a00">GaN</text></g>; };
export const UsChip: React.FC<{ w?: number }> = ({ w = 300 }) => { const pins = Array.from({ length: 10 }, (_, i) => -w * 0.4 + i * w * 0.089);
  return <g><rect x={-w / 2} y={-w / 2} width={w} height={w} rx={w * 0.08} fill="#101a2a" stroke={S.ink} strokeWidth={7} style={{ filter: `drop-shadow(0 0 30px ${C})` }} />
    {pins.map((p, i) => <g key={i} fill="#e9b949"><rect x={p} y={-w / 2 - 16} width={w * 0.05} height={14} /><rect x={p} y={w / 2 + 2} width={w * 0.05} height={14} /><rect x={-w / 2 - 16} y={p} width={14} height={w * 0.05} /><rect x={w / 2 + 2} y={p} width={14} height={w * 0.05} /></g>)}
    <rect x={-w * 0.32} y={-w * 0.32} width={w * 0.64} height={w * 0.64} rx={w * 0.04} fill={C} opacity={0.45} />
    {Array.from({ length: 25 }, (_, i) => <rect key={i} x={-w * 0.28 + (i % 5) * w * 0.115} y={-w * 0.28 + Math.floor(i / 5) * w * 0.115} width={w * 0.095} height={w * 0.095} fill="#d6f3ff" opacity={0.35} />)}</g>; };
export const Ingots: React.FC<{ w?: number }> = ({ w = 120 }) => { const bar = (x: number, y: number, k: string) => <g key={k} transform={`translate(${x},${y})`}>
    <path d={`M${-w / 2},0 L${-w * 0.38},${-w * 0.3} L${w * 0.38},${-w * 0.3} L${w / 2},0 Z`} fill="#ffd36a" stroke={S.ink} strokeWidth={5} /><path d={`M${-w / 2},0 L${w / 2},0 L${w / 2},${w * 0.12} L${-w / 2},${w * 0.12} Z`} fill="#c98f1e" stroke={S.ink} strokeWidth={5} /><path d={`M${-w * 0.3},${-w * 0.24} L${w * 0.1},${-w * 0.24}`} stroke="#fff6c8" strokeWidth={5} strokeLinecap="round" /></g>;
  return <g style={{ filter: `drop-shadow(0 0 26px ${G})` }}>{[[-w * 1.05, 0], [0, 0], [w * 1.05, 0], [-w * 0.52, -w * 0.42], [w * 0.52, -w * 0.42], [0, -w * 0.84]].map(([x, y], i) => bar(x, y, `${i}`))}</g>; };
export const Jet: React.FC<{ w?: number }> = ({ w = 760 }) => { const k = w / 760;
  return <g transform={`scale(${k})`}><path d="M-380,10 L-300,-6 L-120,-22 L60,-26 L170,-40 L250,-34 L300,-14 L372,0 L300,14 L180,22 L-80,28 L-300,26 Z" fill="#8b95a8" stroke={S.ink} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-60,-20 L40,-110 L110,-110 L80,-24 Z" fill="#6f7a8e" stroke={S.ink} strokeWidth={7} strokeLinejoin="round" /><path d="M-330,-4 L-360,-86 L-300,-86 L-260,-10 Z" fill="#6f7a8e" stroke={S.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-40,20 L60,92 L120,92 L90,24 Z" fill="#5c6679" stroke={S.ink} strokeWidth={7} strokeLinejoin="round" /><path d="M190,-36 Q236,-62 270,-30 Z" fill="#ffcf5a" stroke={S.ink} strokeWidth={6} opacity={0.9} />
    <path d="M-280,-2 L240,-24" stroke="#c5ccda" strokeWidth={5} opacity={0.6} /><circle cx={-372} cy={18} r={14} fill="#ff8a3a" style={{ filter: "drop-shadow(0 0 14px #ff8a3a)" }} />
    <rect x={-40} y={28} width={16} height={46} fill="#2b3142" /><circle cx={-32} cy={78} r={14} fill="#1a1d26" stroke={S.ink} strokeWidth={4} /><rect x={220} y={18} width={12} height={40} fill="#2b3142" /><circle cx={226} cy={62} r={12} fill="#1a1d26" stroke={S.ink} strokeWidth={4} /></g>; };
export const Boat: React.FC<{ kind: "trawler" | "guard"; w?: number }> = ({ kind, w = 150 }) => { const k = w / 150; const hull = kind === "trawler" ? "#b8322a" : "#f1f4fa", cab = kind === "trawler" ? "#e9e2d0" : "#1f5fbf";
  return <g transform={`scale(${k})`}><path d="M-75,0 L75,0 L58,30 L-62,30 Z" fill={hull} stroke={S.ink} strokeWidth={6} strokeLinejoin="round" />{kind === "guard" && <path d="M-40,8 L-10,8 L-24,26 Z" fill="#1f5fbf" />}
    <rect x={kind === "trawler" ? -10 : -36} y={-34} width={kind === "trawler" ? 48 : 64} height={34} rx={4} fill={cab} stroke={S.ink} strokeWidth={5} /><rect x={kind === "trawler" ? -2 : -26} y={-26} width={kind === "trawler" ? 32 : 44} height={10} fill="#9fd8ff" />
    {kind === "trawler" ? <path d="M-50,0 L-50,-70 L-20,0" stroke={S.ink} strokeWidth={5} fill="none" /> : <rect x={-8} y={-56} width={8} height={22} fill={S.ink} />}</g>; };
export const Hourglass: React.FC<{ fill: number; rot?: number }> = ({ fill, rot = 0 }) => { const top = 1 - fill;
  return <g transform={`rotate(${rot})`}><rect x={-70} y={-110} width={140} height={16} rx={6} fill="#a06a35" stroke={S.ink} strokeWidth={5} /><rect x={-70} y={94} width={140} height={16} rx={6} fill="#a06a35" stroke={S.ink} strokeWidth={5} />
    <path d="M-54,-94 L54,-94 Q54,-30 8,0 Q54,30 54,94 L-54,94 Q-54,30 -8,0 Q-54,-30 -54,-94 Z" fill="rgba(200,230,255,0.18)" stroke="#dfe8f5" strokeWidth={5} />
    {top > 0.02 && <path d={`M${-46 * top},${-8 - 70 * top} L${46 * top},${-8 - 70 * top} L4,-6 L-4,-6 Z`} fill={G} />}
    {fill > 0.02 && <path d={`M-48,88 L48,88 L${30 * (1 - fill) + 6},${88 - 70 * fill} L${-30 * (1 - fill) - 6},${88 - 70 * fill} Z`} fill={G} />}
    {fill < 0.98 && fill > 0.02 && <line x1={0} y1={-4} x2={0} y2={88 - 70 * fill} stroke={G} strokeWidth={3} />}</g>; };
export const FlagUS: React.FC<{ w?: number; wave?: number }> = ({ w = 150, wave = 0 }) => { const h = w * 0.58;
  return <g><line x1={0} y1={0} x2={0} y2={h * 3.2} stroke="#c9a14a" strokeWidth={8} /><g transform={`skewY(${Math.sin(wave) * 3})`}>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={4} y={i * h / 6.5} width={w} height={h / 13} fill="#c8102e" />)}
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={4} y={(i + 0.5) * h / 6.5} width={w} height={h / 13} fill="#fff" />)}<rect x={4} y={0} width={w * 0.42} height={h * 0.54} fill="#0a3161" />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={4 + w * 0.06 + (i % 4) * w * 0.1} cy={h * 0.08 + Math.floor(i / 4) * h * 0.17} r={w * 0.018} fill="#fff" />)}</g></g>; };
export const FlagCN: React.FC<{ w?: number; wave?: number }> = ({ w = 150, wave = 0 }) => { const h = w * 0.66; const star = (cx: number, cy: number, r: number, k: string) => <polygon key={k} fill="#ffde00" points={Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.4 : r; return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`; }).join(" ")} />;
  return <g><line x1={0} y1={0} x2={0} y2={h * 2.85} stroke="#c9a14a" strokeWidth={8} /><g transform={`skewY(${Math.sin(wave) * 3})`}><rect x={4} y={0} width={w} height={h} fill="#de2910" />
    {star(4 + w * 0.17, h * 0.27, w * 0.1, "a")}{[[0.33, 0.1], [0.4, 0.2], [0.4, 0.35], [0.33, 0.45]].map(([x, y], i) => star(4 + w * x, h * y, w * 0.035, `s${i}`))}</g></g>; };
export const PentagonBadge: React.FC<{ w?: number }> = ({ w = 220 }) => { const pts = (r: number) => Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return `${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(" ");
  return <g style={{ filter: `drop-shadow(0 0 20px ${C})` }}><polygon points={pts(w / 2)} fill="#1b2c4f" stroke={S.ink} strokeWidth={8} /><polygon points={pts(w * 0.38)} fill="none" stroke="#9fc6ff" strokeWidth={6} /><polygon points={pts(w * 0.2)} fill="#9fc6ff" stroke={S.ink} strokeWidth={4} /></g>; };
export const Crate: React.FC<{ w?: number; color?: string }> = ({ w = 26, color = G }) => <g><rect x={-w / 2} y={-w / 2} width={w} height={w} rx={3} fill={color} stroke={S.ink} strokeWidth={3} /><path d={`M${-w / 2},0 L${w / 2},0`} stroke={S.ink} strokeWidth={2} /></g>;

/** element tile (HTML) */
export const Tile: React.FC<{ sym: string; n: number; name?: string; w?: number; color?: string; dim?: number }> = ({ sym, n, name, w = 120, color = "#9fb6e8", dim = 1 }) =>
  <div style={{ width: w, height: w * 1.12, borderRadius: w * 0.08, background: `linear-gradient(160deg, ${color}33, #0b1124 70%)`, border: `${Math.max(3, w * 0.03)}px solid ${color}`, boxShadow: `0 0 ${w * 0.18}px ${color}88, inset 0 0 ${w * 0.15}px ${color}33`, position: "relative", opacity: dim, fontFamily: S.bold, color: "#fff" }}>
    <div style={{ position: "absolute", left: w * 0.09, top: w * 0.06, fontSize: w * 0.17, fontWeight: 800, color }}>{n}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: w * 0.26, textAlign: "center", fontSize: w * 0.44, fontWeight: 900, lineHeight: 1 }}>{sym}</div>
    {name && <div style={{ position: "absolute", left: 0, right: 0, bottom: w * 0.09, textAlign: "center", fontSize: w * 0.12, fontWeight: 800, color: "#c9d4f0", letterSpacing: "0.02em" }}>{name}</div>}
  </div>;

/** big rubber stamp (HTML) */
export const Stamp: React.FC<{ text: string; sub?: string; t: number; color?: string; rot?: number; size?: number }> = ({ text, sub, t, color = R, rot = -8, size = 64 }) => {
  const { s } = useSec(); if (s < t) return null; const k = slam(s, t);
  return <div style={{ display: "inline-block", transform: `rotate(${rot}deg) scale(${k})`, border: `${size * 0.1}px solid ${color}`, borderRadius: size * 0.16, padding: `${size * 0.1}px ${size * 0.3}px`, color, fontFamily: S.bold, fontWeight: 900, fontSize: size, lineHeight: 1.05, textAlign: "center", background: "rgba(10,6,8,0.55)", boxShadow: `0 0 30px ${color}66`, whiteSpace: "nowrap" }}>
    {text}{sub && <div style={{ fontSize: size * 0.38, fontWeight: 800 }}>{sub}</div>}</div>;
};

// ---------- tilted map view ----------
export const mxy = (lon: number, lat: number): [number, number] => { const l = lon < 60 ? lon + 360 : lon; return [(l - 60) * 16, (74 - lat) * 16]; };
export type MK = { t: number; x: number; y: number; z: number; tilt: number; rz?: number };
export const mk = (keys: MK[], s: number, p: keyof MK) => interpolate(s, keys.map((k) => k.t), keys.map((k) => (k[p] as number) ?? 0), { ...clamp, easing: ease });
/** world-plane content: plate image + SVG layer (children) + standees (stand) */
export const MapView: React.FC<{ keys: MK[]; svg?: React.ReactNode; stand?: React.ReactNode; desat?: boolean; shake?: number }> = ({ keys, svg, stand, desat, shake = 0 }) => {
  const { s, f } = useSec(); const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const sx = shake ? Math.sin(f * 2.3) * shake : 0, sy = shake ? Math.cos(f * 3.1) * shake * 0.7 : 0;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #0b1f45 0%, #040b1e 70%)", perspective: 1500, perspectiveOrigin: "50% 32%" }}>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(${960 + sx}px,${600 + sy}px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      <div style={{ position: "absolute", left: -3000, top: -3000, width: 9840, height: 8160, background: "#03102a" }} />
      <Img src={staticFile("china-metals/map.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 3840, height: 2160, filter: desat ? "saturate(0.55) brightness(0.85)" : undefined }} />
      <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{svg}</svg>
      <div style={{ position: "absolute", left: 0, top: 0, transform: "translateZ(140px)", transformStyle: "preserve-3d" }}>
        <svg width={3840} height={2160} style={{ position: "absolute", overflow: "visible" }}>{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={(i * 431 + s * 16) % 4200 - 200} cy={160 + (i * 197) % 1800} rx={230 + (i % 4) * 60} ry={70 + (i % 3) * 22} fill="#cfe2ff" opacity={0.05} style={{ filter: "blur(30px)" }} />)}</svg>
      </div>
      {stand}
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 360, background: "linear-gradient(#040b1e 0%, rgba(4,11,30,0.85) 35%, rgba(4,11,30,0) 100%)" }} />
  </AbsoluteFill>;
};
/** light pillar for standees (HTML, grows upward) */
export const BeamUp: React.FC<{ t: number; h: number; color: string; w?: number }> = ({ t, h, color, w = 30 }) => { const { s } = useSec(); const p = prog(s, t, 0.6, Easing.out(Easing.back(1.3))); if (p <= 0) return null;
  return <div style={{ position: "absolute", left: -w / 2, top: -h * p, width: w, height: h * p, background: `linear-gradient(to top, ${color}, rgba(255,255,255,0))`, boxShadow: `0 0 40px ${color}`, opacity: 0.9 }}>
    <div style={{ position: "absolute", left: w / 3, top: 0, width: w / 3, height: "100%", background: "linear-gradient(to top, rgba(255,255,255,0.8), rgba(255,255,255,0))" }} /></div>; };
