// Channel branding: logo (2 options), banner (2560x1440, safe area 1546x423), watermark (150x150).
import "@fontsource/anton/400.css";
import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { S } from "../styles/stickstory/core";
import { Character, P2 } from "../styles/stickstory/rig2";
import { neon } from "../styles/stickstory/thumb";
import { LEO } from "../videos/ssd-prices/kit";

export const BRAND = { name: "SILICON SCRIBBLE", a: "SILICON", b: "SCRIBBLE", tagline: "Tech news, drawn simple.", sub: "CHIPS · AI · PRICES · BIG TECH", schedule: "NEW VIDEOS EVERY TUESDAY & FRIDAY" };
const GOLD = "#ffc23d", CYAN = "#47d7ff", INK = "#0a0f1e";

/** gold chip with pencil-stroke "S" mark (scalable, centred at 0,0, size = chip width) */
export const ChipMark: React.FC<{ w: number }> = ({ w }) => { const pins = Array.from({ length: 6 }, (_, i) => -w * 0.36 + i * w * 0.144);
  return <g style={{ filter: `drop-shadow(0 0 ${w * 0.08}px ${GOLD})` }}>
    {pins.map((p, i) => <g key={i} fill="#e9b949" stroke="#000" strokeWidth={w * 0.012}><rect x={p - w * 0.035} y={-w * 0.62} width={w * 0.07} height={w * 0.13} rx={w * 0.015} /><rect x={p - w * 0.035} y={w * 0.49} width={w * 0.07} height={w * 0.13} rx={w * 0.015} />
      <rect x={-w * 0.62} y={p - w * 0.035} width={w * 0.13} height={w * 0.07} rx={w * 0.015} /><rect x={w * 0.49} y={p - w * 0.035} width={w * 0.13} height={w * 0.07} rx={w * 0.015} /></g>)}
    <rect x={-w / 2} y={-w / 2} width={w} height={w} rx={w * 0.12} fill="#141a2e" stroke="#000" strokeWidth={w * 0.03} />
    <rect x={-w * 0.4} y={-w * 0.4} width={w * 0.8} height={w * 0.8} rx={w * 0.08} fill={GOLD} stroke="#000" strokeWidth={w * 0.02} />
    <rect x={-w * 0.4} y={-w * 0.4} width={w * 0.8} height={w * 0.25} rx={w * 0.08} fill="#fff" opacity={0.25} />
    {/* hand-drawn S, like a marker stroke */}
    <path d={`M${w * 0.2},${-w * 0.2} C${w * 0.12},${-w * 0.32} ${-w * 0.26},${-w * 0.3} ${-w * 0.22},${-w * 0.08} C${-w * 0.18},${w * 0.08} ${w * 0.24},${-w * 0.02} ${w * 0.22},${w * 0.17} C${w * 0.2},${w * 0.34} ${-w * 0.16},${w * 0.34} ${-w * 0.23},${w * 0.2}`}
      stroke={INK} strokeWidth={w * 0.13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${w * 0.2},${-w * 0.2} C${w * 0.12},${-w * 0.32} ${-w * 0.26},${-w * 0.3} ${-w * 0.22},${-w * 0.08} C${-w * 0.18},${w * 0.08} ${w * 0.24},${-w * 0.02} ${w * 0.22},${w * 0.17} C${w * 0.2},${w * 0.34} ${-w * 0.16},${w * 0.34} ${-w * 0.23},${w * 0.2}`}
      stroke={CYAN} strokeWidth={w * 0.035} fill="none" strokeLinecap="round" opacity={0.85} transform={`translate(${-w * 0.015},${-w * 0.02})`} /></g>; };

const Glow: React.FC<{ seed: string; n?: number; w: number; h: number }> = ({ seed, n = 60, w, h }) => <svg width={w} height={h} style={{ position: "absolute" }}>
  {Array.from({ length: n }, (_, i) => <circle key={i} cx={random(seed + i) * w} cy={random(seed + "y" + i) * h} r={1 + random(seed + "r" + i) * 3} fill={i % 3 ? CYAN : GOLD} opacity={0.25 + random(seed + "o" + i) * 0.5} />)}</svg>;

// ---------- logo A: chip mark (reads at 98 px) ----------
export const LogoChip: React.FC = () => <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, #1d2a5a 0%, ${INK} 70%)` }}>
  <Glow seed="la" w={800} h={800} />
  <svg width={800} height={800} style={{ position: "absolute" }}><g transform="translate(400,400)"><ChipMark w={440} /></g></svg>
</AbsoluteFill>;

// ---------- logo B: mascot Leo on the chip (personality, matches thumbnails) ----------
export const LogoLeo: React.FC = () => <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #2a1d5a 0%, ${INK} 70%)` }}>
  <svg width={800} height={800} style={{ position: "absolute" }}>
    <g transform="translate(560,560) rotate(12)" opacity={0.95}><ChipMark w={260} /></g>
    <g transform="translate(360,600)" style={neon(CYAN, 18)}><Character id="logoleo" x={0} y={0} R={190} L={LEO} pose={{ ...P2.idle, rs: 150, re: 10, rh: "point", dx: 0, dy: 0, lookX: 0.6 }} expr={{ e: "happy", at: -9 }} /></g>
  </svg>
</AbsoluteFill>;

// ---------- banner 2560x1440 (all text inside the 1546x423 safe area, centred) ----------
export const Banner: React.FC = () => <AbsoluteFill style={{ background: INK }}>
  <Img src={staticFile("ssd-prices/map.jpg")} style={{ position: "absolute", left: -200, top: -100, width: 2960, height: 1665, filter: "blur(6px) brightness(0.55) saturate(1.2)" }} />
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 40% at 50% 50%, rgba(255,194,61,0.22), rgba(0,0,0,0) 70%), linear-gradient(90deg, ${INK}ee 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, ${INK}ee 100%)` }} />
  <Glow seed="bn" n={140} w={2560} h={1440} />
  {/* safe-area guide is invisible; content block centred at y 720 */}
  <svg width={2560} height={1440} style={{ position: "absolute" }}>
    <g transform="translate(650,720)"><ChipMark w={200} /></g>
    <g transform="translate(1925,770)" style={neon(CYAN, 14)}><Character id="bnleo" x={0} y={0} R={84} L={LEO} pose={{ ...P2.idle, ls: 150, le: 10, lh: "open", dx: 0, dy: 0, lookX: -0.7 }} expr={{ e: "happy", at: -9 }} /></g>
  </svg>
  <div style={{ position: "absolute", left: 0, right: 0, top: 568, textAlign: "center", fontFamily: "Anton, Impact, sans-serif", fontSize: 150, lineHeight: 1, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
    {[[BRAND.a, "#ffffff"], [BRAND.b, GOLD]].map(([t, c]) => <span key={t} style={{ color: c, WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: Array.from({ length: 12 }, (_, i) => `${i + 1}px ${i + 1}px 0 #000`).join(", "), marginRight: 40 }}>{t}</span>)}
  </div>
  <div style={{ position: "absolute", left: 0, right: 0, top: 742, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 56, color: "#fff", textShadow: "0 4px 12px #000" }}>{BRAND.tagline}</div>
  <div style={{ position: "absolute", left: 0, right: 0, top: 822, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 28, letterSpacing: "0.12em", color: CYAN }}>{BRAND.sub}</div>
  <div style={{ position: "absolute", left: 0, right: 0, top: 866, textAlign: "center", fontFamily: S.bold, fontWeight: 800, fontSize: 24, letterSpacing: "0.1em", color: GOLD }}>{BRAND.schedule}</div>
</AbsoluteFill>;

// ---------- watermark 150x150 (subscribe button overlay) ----------
export const Watermark: React.FC = () => <AbsoluteFill style={{ background: "transparent" }}>
  <svg width={300} height={300}><circle cx={150} cy={150} r={146} fill={INK} stroke={GOLD} strokeWidth={8} /><g transform="translate(150,150)"><ChipMark w={150} /></g></svg>
</AbsoluteFill>;
