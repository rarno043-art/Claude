// Channel trailer (~44 s): real clips of the 3 videos (their own voice) + fast montage + branded end card.
// Rendered MUTED; the audio track is assembled separately with ffmpeg (clips' mixes + SFX), so montage clips stay silent.
import React from "react";
import { AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, Flash, prog, S, useSec } from "../styles/stickstory/core";
import { Character, P2 } from "../styles/stickstory/rig2";
import { HandText } from "../styles/stickstory/fx";
import { neon } from "../styles/stickstory/thumb";
import { LEO } from "../videos/ssd-prices/kit";
import { SsdVideo } from "../videos/ssd-prices/ShotsC";
import { GadgetPrices } from "../videos/gadget-prices/Video";
import { ChipWarWinner } from "../videos/chip-war-winner/Video";
import { BRAND, ChipMark } from "./Brand";

type Seg = { C: React.FC; src: number; dur: number; label?: string; word?: string };
export const SEGS: Seg[] = [
  { C: SsdVideo, src: 0.0, dur: 11.2, label: "WHY YOUR SSD NOW COSTS 2.5× MORE" },
  { C: GadgetPrices, src: 3.3, dur: 9.15, label: "WILL YOUR GADGETS GET MORE EXPENSIVE?" },
  { C: ChipWarWinner, src: 0.0, dur: 10.15, label: "WHO WINS THE CHIP WAR?" },
  { C: ChipWarWinner, src: 33.8, dur: 1.9 },
  { C: ChipWarWinner, src: 400, dur: 0.75, word: "CHIPS" }, { C: GadgetPrices, src: 250, dur: 0.75, word: "GADGETS" }, { C: ChipWarWinner, src: 150, dur: 0.75, word: "THE CHIP WAR" },
  { C: GadgetPrices, src: 330, dur: 0.75, word: "BIG TECH" }, { C: SsdVideo, src: 246, dur: 0.75, word: "AI" }, { C: ChipWarWinner, src: 470, dur: 0.75, word: "PRICES" },
];
export const END_DUR = 7.0;
const starts = SEGS.reduce<number[]>((a, s, i) => [...a, i ? a[i - 1] + SEGS[i - 1].dur : 0], []);
export const TRAILER_DUR = starts[starts.length - 1] + SEGS[SEGS.length - 1].dur + END_DUR;
const F = (t: number) => Math.round(t * 30);
const GOLD = "#ffc23d", CYAN = "#47d7ff";

const Pill: React.FC<{ text: string; dur: number }> = ({ text, dur }) => { const f = useCurrentFrame(); const s = f / 30; const o = interpolate(s, [0.2, 0.5, Math.min(3.2, dur - 0.3), Math.min(3.5, dur)], [0, 1, 1, 0], clamp);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 34, display: "flex", justifyContent: "center", opacity: o }}><div style={{ padding: "10px 26px", borderRadius: 40, background: "rgba(6,10,24,0.82)", border: `3px solid ${GOLD}`, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: "#fff", letterSpacing: "0.04em", transform: `translateY(${(1 - o) * -20}px)` }}>▶ {text}</div></div>; };
const Word: React.FC<{ text: string }> = ({ text }) => { const f = useCurrentFrame(); const k = interpolate(f, [0, 4, 8], [0.4, 1.12, 1], clamp);
  return <AbsoluteFill style={{ background: "rgba(0,0,0,0.25)", alignItems: "center", justifyContent: "center" }}><div style={{ fontFamily: "Anton, Impact, sans-serif", fontSize: 200, color: text === "PRICES" ? "#ff3b30" : GOLD, WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: Array.from({ length: 12 }, (_, i) => `${i + 1}px ${i + 1}px 0 #000`).join(", "), transform: `scale(${k}) rotate(-3deg)` }}>{text}</div></AbsoluteFill>; };

const EndCard: React.FC = () => { const { s, f } = useSec(); const pop = (t: number) => interpolate(s, [t, t + 0.15, t + 0.32], [0, 1.15, 1], clamp);
  return <AbsoluteFill style={{ background: "#0a0f1e" }}>
    <Img src={staticFile("ssd-prices/map.jpg")} style={{ position: "absolute", left: -300, top: -200, width: 2600, height: 1462, filter: "blur(6px) brightness(0.5)", transform: `scale(${1 + s * 0.02})` }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 45% at 50% 45%, rgba(255,194,61,0.25), rgba(0,0,0,0) 70%)" }} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <g transform={`translate(960,250) scale(${pop(0.1)})`}><ChipMark w={200} /></g>
      <g transform={`translate(1700,${800 + (1 - prog(s, 2.2, 0.5)) * 400})`} style={neon(CYAN, 16)}><Character id="trleo" x={0} y={0} R={120} L={LEO} pose={{ ...P2.idle, ls: 150 + Math.sin(s * 8) * 15, le: 10, lh: "open", dx: 0, dy: 0, lookX: -0.7 }} expr={{ e: "happy", at: -9 }} /></g>
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: "Anton, Impact, sans-serif", fontSize: 170, whiteSpace: "nowrap", transform: `scale(${pop(0.45)})` }}>
      {[[BRAND.a, "#fff"], [BRAND.b, GOLD]].map(([t, c]) => <span key={t} style={{ color: c, WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: Array.from({ length: 12 }, (_, i) => `${i + 1}px ${i + 1}px 0 #000`).join(", "), marginRight: 36 }}>{t}</span>)}</div>
    <HandText x={960} y={590} text={BRAND.tagline} t={1.1} wps={4} size={70} align="center" glow={GOLD} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 34, letterSpacing: "0.12em", color: CYAN, opacity: prog(s, 2.0, 0.4) }}>{BRAND.sub}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontFamily: S.bold, fontWeight: 800, fontSize: 30, letterSpacing: "0.1em", color: GOLD, opacity: prog(s, 2.4, 0.4) }}>{BRAND.schedule}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 850, display: "flex", justifyContent: "center" }}><div style={{ transform: `scale(${pop(3.0) * (1 + 0.04 * Math.sin(f / 4))})`, background: "#e62117", color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 48, padding: "16px 44px", borderRadius: 14, border: "5px solid #000", boxShadow: "0 8px 0 #000" }}>SUBSCRIBE 🔔</div></div>
    <AbsoluteFill style={{ background: "#000", opacity: interpolate(s, [END_DUR - 0.5, END_DUR], [0, 1], clamp) }} />
  </AbsoluteFill>; };

export const Trailer: React.FC = () => { const { s } = useSec(); const endAt = starts[starts.length - 1] + SEGS[SEGS.length - 1].dur;
  return <AbsoluteFill style={{ background: "#000" }}>
    {SEGS.map((g, i) => <Sequence key={i} from={F(starts[i])} durationInFrames={F(g.dur)}>
      <Sequence from={-F(g.src)}><g.C /></Sequence>
      {g.label && <Pill text={g.label} dur={g.dur} />}
      {g.word && <Word text={g.word} />}
    </Sequence>)}
    {starts.slice(1).map((t, i) => <Flash key={i} t={t} d={0.18} max={i >= 3 ? 0.35 : 0.6} />)}
    <Sequence from={F(endAt)}><EndCard /></Sequence>
    {s < endAt && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform="translate(1835,85)" opacity={0.85}><ChipMark w={62} /></g></svg>}
  </AbsoluteFill>; };
