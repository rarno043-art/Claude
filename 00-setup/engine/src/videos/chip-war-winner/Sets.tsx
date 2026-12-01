// chip-war-winner: reusable locations (arena, fab, warehouse, office, chart floor) + HUD pieces.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { Cam, clamp, Depth, K, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, Expr, Look2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { Particles } from "../../styles/stickstory/fx";
import { Box3D, Standee } from "../../styles/stickstory/fx2";
import { ACE, Backdrop, CN_RED, G, MEI, Pennant, slam, Star, TW_GOLD, US_BLUE, WEI } from "./common";

export const plate = (n: string) => <Img src={staticFile(`chip-war-winner/plate_CwPlate${n}.png`)} style={{ position: "absolute", left: -240, top: -160, width: 2400, height: 1400 }} />;

// ---------------- ARENA (viewer bg) with three corner mascots ----------------
type PK = { t: number; p: string; stiff?: number }[]; type EK = { t: number; e: Expr }[];
export type ArenaCast = { ace?: { pose: PK; expr: EK }; mei?: { pose: PK; expr: EK }; wei?: { pose: PK; expr: EK } };
const Mascot: React.FC<{ id: string; x: number; y: number; L: Look2; pose: PK; expr: EK; rim: string; R?: number; dim?: number }> = ({ id, x, y, L, pose, expr, rim, R = 92, dim = 1 }) => {
  const P = usePose2(pose); const E = useExpr2(expr);
  return <g opacity={dim}><Character id={id} x={x} y={y} R={R} L={L} pose={P.pose} impact={P.impact} expr={E} rim={rim} /></g>;
};
export const CORNERS = { ace: [470, 700], mei: [960, 742], wei: [1450, 700] } as const;
/** spot = which mascot is lit (others dim) */
export const Arena: React.FC<{ cam: K[]; cast: ArenaCast; spot?: (s: number) => ("ace" | "mei" | "wei" | "all"); shake?: { t: number; amp: number }[]; children?: React.ReactNode; hud?: React.ReactNode }> = ({ cam, cast, spot = () => "all", shake, children, hud }) => {
  const { s } = useSec(); const sp = spot(s); const dim = (k: string) => sp === "all" || sp === k ? 1 : 0.45;
  return <AbsoluteFill style={{ background: "#07060c" }}>
    <Cam keys={cam} shake={shake}>
      <Depth d={1.6}><Backdrop src="bg_arena.jpg" bright={0.9} /></Depth>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Particles w={1920} h={1080} n={40} color="rgba(255,230,190,0.35)" seed="ar" rise={12} size={2.5} />
        {([["ace", US_BLUE, "USA"], ["mei", TW_GOLD, "TAIWAN"], ["wei", CN_RED, "CHINA"]] as const).map(([k, c, t]) => { const [x, y] = CORNERS[k]; return <g key={k} transform={`translate(${x + (k === "mei" ? 150 : k === "ace" ? -150 : 150)},${y - 330})`} opacity={dim(k)}><Pennant w={170} color={c} text={t} /></g>; })}
        {([["ace", US_BLUE], ["mei", TW_GOLD], ["wei", CN_RED]] as const).map(([k, c]) => { const [x, y] = CORNERS[k]; return <ellipse key={k} cx={x} cy={y + 190} rx={150} ry={26} fill={c} opacity={0.18 * dim(k)} />; })}
        {cast.ace && <Mascot id="ace" x={CORNERS.ace[0]} y={CORNERS.ace[1]} L={ACE} {...cast.ace} rim="#9fc0ff" dim={dim("ace")} />}
        {cast.mei && <Mascot id="mei" x={CORNERS.mei[0]} y={CORNERS.mei[1]} L={MEI} {...cast.mei} rim="#ffe08a" dim={dim("mei")} />}
        {cast.wei && <Mascot id="wei" x={CORNERS.wei[0]} y={CORNERS.wei[1]} L={WEI} {...cast.wei} rim="#ffb0a6" dim={dim("wei")} />}
      </svg>
      {children}
    </Cam>
    {hud}
  </AbsoluteFill>;
};
/** ROUND N slam card (HUD) */
export const RoundCard: React.FC<{ n: number; t: number; t2: number; color: string; who: string }> = ({ n, t, t2, color, who }) => { const { s } = useSec(); if (s < t || s > t2) return null; const o = interpolate(s, [t2 - 0.25, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", opacity: o }}>
    <div style={{ display: "inline-block", transform: `scale(${slam(s, t)}) rotate(-3deg)`, fontFamily: S.bold, fontWeight: 900, fontSize: 150, color: "#fff", WebkitTextStroke: "12px #000", paintOrder: "stroke fill", textShadow: `0 10px 0 #000, 0 0 40px ${color}`, letterSpacing: "0.02em" }}>ROUND {n}</div>
    <div style={{ marginTop: 6, fontFamily: S.hand, fontWeight: 700, fontSize: 64, color, textShadow: "0 4px 10px #000", opacity: prog(s, t + 0.35, 0.3) }}>{who}</div></div>; };
/** scorecard HUD: rows appear at t_i; star at star_i; note under row */
export const Scorecard: React.FC<{ rows: { name: string; color: string; t: number; win?: string; tw?: number; note?: string; tn?: number }[]; t: number; x?: number; y?: number; scale?: number }> = ({ rows, t, x = 1220, y = 150, scale = 1 }) => {
  const { s } = useSec(); if (s < t) return null; const p = prog(s, t, 0.35);
  return <div style={{ position: "absolute", left: x, top: y, width: 600, transform: `translateY(${(1 - p) * 40}px) scale(${scale})`, transformOrigin: "0 0", opacity: p, background: "rgba(10,10,16,0.88)", border: "3px solid rgba(255,255,255,0.18)", borderRadius: 18, padding: "18px 26px", boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }}>
    <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: "#fff", letterSpacing: "0.12em", marginBottom: 8 }}>SCORECARD</div>
    {rows.map((r) => { const on = s >= r.t; const won = r.tw !== undefined && s >= r.tw;
      return <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 0", borderTop: "2px solid rgba(255,255,255,0.08)", opacity: on ? 1 : 0.35 }}>
        <div style={{ width: 14, height: 46, background: r.color, borderRadius: 4 }} />
        <div style={{ width: 150, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: "#fff" }}>{r.name}</div>
        <div style={{ flex: 1, fontFamily: S.hand, fontWeight: 700, fontSize: 32, color: r.color }}>{won ? r.win : ""}
          {r.note && r.tn !== undefined && s >= r.tn && <div style={{ fontSize: 24, color: "#fff", opacity: prog(s, r.tn, 0.3) }}>{r.note}</div>}</div>
        {won && <svg width={60} height={60} style={{ overflow: "visible" }}><g transform={`translate(30,30) scale(${slam(s, r.tw!)})`}><Star r={26} /></g></svg>}
      </div>; })}
  </div>; };

// ---------------- FAB interior (viewer bg) + conveyor ----------------
export const FabSet: React.FC<{ cam: K[]; hue?: number; children?: React.ReactNode; hud?: React.ReactNode; shake?: { t: number; amp: number }[]; belt?: boolean }> = ({ cam, hue = 0, children, hud, shake, belt = true }) => {
  const { s } = useSec();
  return <AbsoluteFill style={{ background: "#0a0d1c" }}>
    <Cam keys={cam} shake={shake}>
      <Depth d={1.5}><Backdrop src="bg_fab.jpg" hue={hue} bright={0.92} /></Depth>
      {belt && <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <defs><linearGradient id="belt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a3f55" /><stop offset="100%" stopColor="#14161f" /></linearGradient></defs>
        <rect x={-200} y={820} width={2320} height={70} fill="url(#belt)" stroke={S.ink} strokeWidth={6} />
        {Array.from({ length: 40 }, (_, i) => <rect key={i} x={((i * 70 - s * 120) % 2800 + 2800) % 2800 - 300} y={826} width={6} height={58} fill="#555b75" />)}
        <rect x={-200} y={890} width={2320} height={240} fill="#0c0e16" /><rect x={-200} y={888} width={2320} height={6} fill="#ffb84a" opacity={0.6} />
      </svg>}
      {children}
    </Cam>
    {hud}
  </AbsoluteFill>;
};

// ---------------- WAREHOUSE (viewer bg) ----------------
export const WarehouseSet: React.FC<{ cam: K[]; children?: React.ReactNode; hud?: React.ReactNode; glow?: number }> = ({ cam, children, hud, glow = 1 }) => {
  const { s } = useSec();
  return <AbsoluteFill style={{ background: "#050a18" }}>
    <Cam keys={cam}>
      <Depth d={1.4}><Backdrop src="bg_warehouse.jpg" bright={0.85 + 0.1 * glow} /></Depth>
      <div style={{ position: "absolute", left: 0, top: 300, width: 1500, height: 700, background: `radial-gradient(ellipse at 40% 50%, rgba(71,140,255,${0.18 * glow * (0.85 + 0.15 * Math.sin(s * 2))}), rgba(0,0,0,0) 60%)`, mixBlendMode: "screen" }} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={50} color="rgba(170,210,255,0.4)" seed="wh" rise={8} size={2} /></svg>
      {children}
    </Cam>
    {hud}
  </AbsoluteFill>;
};

// ---------------- glossy 3D chart floor ----------------
export const ChartFloor: React.FC<{ tilt: number; z: number; x?: number; y?: number; color: string; bg: string; children: React.ReactNode; shake?: number }> = ({ tilt, z, x = 0, y = 0, color, bg, children, shake = 0 }) =>
  <AbsoluteFill style={{ background: bg, perspective: 1400, perspectiveOrigin: "50% 30%" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={45} color={`${color}66`} seed={`cf${color}`} rise={22} /></svg>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(${960 + shake}px,720px) rotateX(${tilt}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      <div style={{ position: "absolute", left: -1600, top: -900, width: 3200, height: 1800, background: `radial-gradient(ellipse at 50% 50%, ${color}38, rgba(0,0,0,0) 60%), repeating-linear-gradient(0deg, ${color}40 0 2px, transparent 2px 120px), repeating-linear-gradient(90deg, ${color}40 0 2px, transparent 2px 120px)` }} />
      {children}
    </div>
  </AbsoluteFill>;
export const Bar3D: React.FC<{ x: number; h: number; c1: string; c2: string; top: string; glow?: string; w?: number }> = ({ x, h, c1, c2, top, glow, w = 190 }) =>
  <Standee x={x} y={0}>{h > 2 && <Box3D w={w} dpt={w} h={h} glow={glow} front={`linear-gradient(to top, ${c2}, ${c1} 75%, ${top})`} side={`linear-gradient(to top, #00000099, ${c2})`} top={top}>
    <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "linear-gradient(100deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 40%)" }} /></Box3D>}</Standee>;
export const FloorLabel: React.FC<{ x: number; text: string; color: string; o?: number; y?: number; size?: number }> = ({ x, text, color, o = 1, y = 150, size = 46 }) =>
  <div style={{ position: "absolute", left: x - 200, top: y, width: 400, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: size, color, opacity: o }}>{text}</div>;
export const grow = (s: number, t: number, d = 0.7) => prog(s, t, d, Easing.out(Easing.cubic));
export { G };
