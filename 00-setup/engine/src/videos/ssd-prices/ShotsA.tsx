// ssd-prices shots 1-11 (script lines 0-33). Absolute times = voice seconds; beats via T(k)/W(k,word).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { Cam, clamp, FreezeLook, K, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, Expr } from "../../styles/stickstory/rig2";
import { HandText, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox, Standee } from "../../styles/stickstory/fx2";
import { mxy, MK, mk } from "../china-metals/common";
import { At, Backdrop, Big, C, Calendar, Coin, countTo, ease, EXEC, ANA, fadeWin, G, GR, Label, Laptop, LEO, M2, money, NandChip, R, slam, Src, Stage, T, TE, TRADER, useSpr, W } from "./kit";

// ================= Leo's room with live monitor (shots 1, 9, 23) =================
const MON = { x: 488, y: 366, w: 416, h: 343 }; // monitor screen in world coords (bg_room scaled)
type CardState = { price: string; priceColor: string; tag: string; sticker?: number; ticks?: number[]; note?: string; noteT?: number };
const ShopCard: React.FC<{ st: CardState }> = ({ st }) => { const { s } = useSec(); const k = MON.w / 1280; // card drawn at ~3x then scaled
  return <div style={{ position: "absolute", left: MON.x, top: MON.y, width: MON.w / k, height: MON.h / k, transform: `scale(${k})`, transformOrigin: "0 0", background: "linear-gradient(160deg,#0f1a33,#070c1c)", fontFamily: S.bold, color: "#fff", overflow: "hidden" }}>
    <div style={{ height: 120, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", padding: "0 50px", gap: 30 }}><div style={{ fontWeight: 900, fontSize: 64, color: C }}>TECH<span style={{ color: "#fff" }}>MART</span></div><div style={{ flex: 1, height: 52, borderRadius: 26, background: "rgba(255,255,255,0.1)" }} /></div>
    <svg width={600} height={420} style={{ position: "absolute", left: 30, top: 200, overflow: "visible" }}><g transform="translate(300,210) rotate(-12)"><M2 w={520} id="shop" /></g></svg>
    <div style={{ position: "absolute", left: 660, top: 190, fontSize: 62, fontWeight: 900, lineHeight: 1.05 }}>SAMSUNG<br />990 PRO 2TB</div>
    <div style={{ position: "absolute", left: 660, top: 345, fontSize: 34, fontWeight: 800, color: "#9fb3d9" }}>NVMe SSD · PCIe 4.0</div>
    <div style={{ position: "absolute", left: 650, top: 420, fontSize: 200, fontWeight: 900, lineHeight: 1, color: st.priceColor, textShadow: `0 0 40px ${st.priceColor}66` }}>{st.price}</div>
    <div style={{ position: "absolute", left: 660, top: 650, padding: "10px 26px", borderRadius: 12, background: st.priceColor === R ? "#5a1a1a" : "#173d17", color: st.priceColor, fontSize: 44, fontWeight: 900 }}>{st.tag}</div>
    {st.sticker !== undefined && s >= st.sticker && <div style={{ position: "absolute", left: 1050 - 150, top: 200 - 150, width: 300, height: 300, transform: `rotate(-14deg) scale(${slam(s, st.sticker)})`, background: "radial-gradient(circle,#ffe14a,#ffb300)", borderRadius: "50%", border: "10px solid #000", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: 66, fontWeight: 900, color: "#b00000", lineHeight: 0.95, boxShadow: "0 10px 0 #000" }}>$255<br />OFF!</div>}
    {(st.ticks ?? []).map((t, i) => s >= t ? <div key={i} style={{ position: "absolute", left: 60, top: 660 + i * 110, fontFamily: S.hand, fontWeight: 700, fontSize: 70, color: GR, opacity: prog(s, t, 0.15) }}>✓ {["SAME BOX", "SAME SPEED", "SAME 2TB"][i]}</div> : null)}
    {st.note && s >= (st.noteT ?? 0) && <div style={{ position: "absolute", left: 660, top: 760, fontFamily: S.hand, fontWeight: 700, fontSize: 64, color: "#ffe14a", opacity: prog(s, st.noteT ?? 0, 0.2) }}>{st.note}</div>}
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 35%)" }} />
  </div>; };
const KC = MON.w / 1280; const STICK_RING = { x: MON.x + (1050 - 160) * KC, y: MON.y + (200 - 160) * KC, w: 320 * KC, h: 320 * KC };
export const Room: React.FC<{ cam: K[]; card: CardState; leo: { pose: string; t: number; stiff?: number }[]; expr: { t: number; e: Expr }[]; children?: React.ReactNode; freeze?: [number, number]; ring?: number; prop?: React.ReactNode }> = ({ cam, card, leo, expr, children, freeze, ring, prop }) => {
  const { s, f } = useSec(); const { pose, impact } = usePose2(leo.map((l) => ({ t: l.t, p: l.pose, stiff: l.stiff }))); const ex = useExpr2(expr);
  const fz = freeze && s >= freeze[0] && s < freeze[1];
  return <AbsoluteFill style={{ background: "#120c10" }}>
    <Cam keys={cam}>
      <div style={{ filter: fz ? "saturate(0.6)" : undefined }}>
        <Backdrop src="bg_room.jpg" blur={0.6} />
        <ShopCard st={card} />
        <div style={{ position: "absolute", left: MON.x - 40, top: MON.y - 40, width: MON.w + 80, height: MON.h + 80, background: "radial-gradient(ellipse, rgba(71,215,255,0.18), rgba(71,215,255,0) 70%)", mixBlendMode: "screen" }} />
        <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
          {[0, 1, 2].map((i) => { const ph = (s * 0.4 + i / 3) % 1; return <path key={i} d={`M${784 + Math.sin(ph * 6 + i) * 5},${770 - ph * 60} q6,-10 0,-20`} stroke="#fff" strokeWidth={4} fill="none" opacity={(1 - ph) * 0.3} strokeLinecap="round" />; })}
          <g transform="translate(1330,0) scale(-1,1)"><Character id={`leo${Math.round(cam[0].t)}`} x={0} y={600} R={118} L={LEO} pose={pose} impact={impact} expr={ex} sweat={ex.e === "shock" || ex.e === "worried"} rim="#ffb070" prop={prop} /></g>
          {ring !== undefined && <RingBox {...STICK_RING} t={ring} pad={6} sw={4} color={R} />}
        </svg>
        <div style={{ position: "absolute", left: 1000, top: 200, width: 700, height: 700, background: "radial-gradient(ellipse at 30% 40%, rgba(255,170,90,0.12), rgba(0,0,0,0) 60%)", mixBlendMode: "screen", opacity: 0.8 + 0.2 * Math.sin(f / 9) }} />
        {children}
      </div>
    </Cam>
    {freeze && <FreezeLook t={freeze[0]} t2={freeze[1]} />}
  </AbsoluteFill>; };

// 1. cold open (lines 0-4)
const Crossed: React.FC<{ text: string; t: number; t2: number }> = ({ text, t, t2 }) => { const { s } = useSec(); if (s < t || s > t2) return null; const st = prog(s, t + 0.35, 0.3);
  return <div style={{ position: "absolute", left: 960 - 600, width: 1200, top: 150, textAlign: "center", opacity: fadeWin(s, t, t2, 0.12), transform: `scale(${slam(s, t)})` }}>
    <span style={{ position: "relative", fontFamily: S.hand, fontWeight: 700, fontSize: 96, color: "#fff", textShadow: "0 4px 12px #000" }}>{text}
      <span style={{ position: "absolute", left: -10, top: "52%", height: 14, width: `${st * 104}%`, background: R, borderRadius: 7, transform: "rotate(-4deg)", boxShadow: `0 0 16px ${R}` }} /></span></div>; };
export const Shot1: React.FC = () => {
  const { s } = useSec(); const tUp = W(1, "three"), tStk = W(1, "sale"), fz0 = TE(1) - 0.05;
  const p = s < tUp ? 149 : countTo(s, tUp, TE(1) - tUp, 149, 384.99); const red = s >= tUp;
  const cam: K[] = [{ t: 0, x: 960, y: 540, z: 1.0 }, { t: 1.0, x: 920, y: 520, z: 1.12 }, { t: 2.2, x: 696, y: 537, z: 2.25 }, { t: 13.9, x: 700, y: 537, z: 2.32 }, { t: W(3, "who") - 0.1, x: 1220, y: 470, z: 1.75 }, { t: 16.6, x: 1215, y: 470, z: 1.8 }, { t: 17.2, x: 1000, y: 460, z: 1.25 }, { t: 21.2, x: 990, y: 460, z: 1.3 }];
  return <AbsoluteFill>
    <Room cam={cam} freeze={[fz0, fz0 + 0.9]} ring={fz0 + 0.02}
      card={{ price: red ? money(p, 2) : "$149", priceColor: red ? R : GR, tag: red ? "BLACK FRIDAY 2026" : "NOV 2024", sticker: tStk, ticks: [W(2, "same", 0), W(2, "same", 1), W(2, "same", 2)] }}
      leo={[{ t: 0, pose: "idle" }, { t: tUp, pose: "headGrab", stiff: 240 }, { t: T(2), pose: "idle" }, { t: T(3), pose: "think" }, { t: W(4, "wasnt", 0), pose: "shrug", stiff: 200 }, { t: W(4, "wasnt", 1), pose: "idle" }, { t: W(4, "wasnt", 2), pose: "shrug", stiff: 200 }]}
      expr={[{ t: 0, e: "happy" }, { t: tUp, e: "shock" }, { t: T(2), e: "worried" }, { t: T(3), e: "focused" }, { t: T(4), e: "smirk" }]} />
    <Crossed text="THE STORE" t={W(4, "wasnt", 0)} t2={W(4, "wasnt", 1) - 0.05} />
    <Crossed text="INFLATION" t={W(4, "wasnt", 1)} t2={W(4, "wasnt", 2) - 0.05} />
    <Crossed text="A NEW FEATURE" t={W(4, "wasnt", 2)} t2={T(5)} />
    {s < T(3) && <Tag x={70} y={900} text="SAME SSD" sub={red ? "BLACK FRIDAY 2026" : "NOVEMBER 2024"} t={0.3} subT={red ? tUp : 0.8} cps={20} color={red ? R : GR} size={40} />}
  </AbsoluteFill>;
};
// 2. title over the data centre (line 5)
export const Shot2: React.FC = () => { const { s } = useSec(); const t = W(5, "biggest");
  return <AbsoluteFill style={{ background: "#05080f" }}>
    <Cam keys={[{ t: T(5) - 0.3, x: 960, y: 540, z: 1.0 }, { t: TE(5) + 0.3, x: 960, y: 520, z: 1.18 }]}><Backdrop src="bg_datacenter.jpg" blur={1.2} bright={0.75} /></Cam>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.1), rgba(0,0,0,0.7))" }} />
    <HandText x={960} y={200} text="The answer is inside the drive." t={W(5, "answer")} wps={4} size={64} align="center" glow="#4f7dff" />
    {s >= t && <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", transform: `scale(${slam(s, t)})`, fontFamily: S.bold, fontWeight: 900, fontSize: 104, lineHeight: 1.08, color: "#fff", WebkitTextStroke: "6px #000", paintOrder: "stroke fill", textShadow: "0 8px 0 #000" }}>
      WHY YOUR SSD NOW<br /><span style={{ color: R }}>COSTS 2.5× MORE</span></div>}
  </AbsoluteFill>; };

// ================= 3. SSD anatomy (lines 6-8) =================
export const Shot3: React.FC = () => {
  const { s } = useSec(); const ex = prog(s, W(6, "two"), 0.7, ease); const gc = prog(s, W(7, "controller"), 0.3), gn = prog(s, W(7, "nand"), 0.3);
  const tIn = W(8, "inside"); const zin = interpolate(s, [tIn - 0.1, tIn + 0.7], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }); const grid = prog(s, tIn + 0.55, 0.3);
  const e = ex * 1100 * 0.27 * 0.9; const NX = 960 + 1100 * 0.02, NY = 520 - e;
  const cam: K[] = [{ t: T(6) - 0.3, x: 960, y: 520, z: 0.95 }, { t: T(7), x: 960, y: 470, z: 1.0 }, { t: tIn - 0.1, x: 960, y: 450, z: 1.05 }, { t: tIn + 0.7, x: NX, y: NY, z: 5.5 }, { t: TE(8) + 0.3, x: NX, y: NY, z: 5.6 }];
  return <AbsoluteFill style={{ background: "#05070f" }}>
    <Cam keys={cam}>
      <Stage a="#13234a" b="#04060d" seed="s3" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><g transform="translate(960,520)"><M2 w={1100} explode={ex} glowCtrl={gc} glowNand={gn} id="a3" /></g></svg>
      {zin < 0.6 && <><Label x={960 - 286} y={520 - e * 0.6 - 190} text="CONTROLLER = THE BRAIN" t={W(7, "controller")} t2={tIn} size={40} color={C} />
        <Label x={1120} y={520 - e * 1.1 - 200} text="NAND FLASH = YOUR FILES" t={W(7, "nand")} t2={tIn} size={40} color={G} /></>}
    </Cam>
    {grid > 0 && <AbsoluteFill style={{ background: "#07050f", opacity: grid }}>
      <svg width={1920} height={1080}>{Array.from({ length: 12 * 7 }, (_, i) => { const cx = 150 + (i % 12) * 148, cy = 140 + Math.floor(i / 12) * 132; const on = ((i * 37 + Math.floor(s * 3)) % 5) > 1;
        const charge = s >= W(8, "charge") ? 1 : 0.3; return <g key={i}><rect x={cx - 58} y={cy - 52} width={116} height={104} rx={16} fill="#13122a" stroke="#3a3466" strokeWidth={4} />
          {on && <circle cx={cx} cy={cy} r={34} fill={G} opacity={0.25 + 0.6 * charge} style={{ filter: `drop-shadow(0 0 ${14 * charge}px ${G})` }} />}
          <text x={cx} y={cy + 16} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={46} fill={on ? "#1a1200" : "#6a64a0"}>{on ? 1 : 0}</text></g>; })}</svg>
      <Label x={960} y={960} text="CHARGE = 1 · NO CHARGE = 0" t={W(8, "one")} size={52} color={G} />
    </AbsoluteFill>}
  </AbsoluteFill>;
};

// ================= 4. bits per cell + layer tower (lines 9-12) =================
const Dial: React.FC<{ x: number; y: number; v: number; label: string; color: string }> = ({ x, y, v, label, color }) => <g transform={`translate(${x},${y})`}>
  <path d="M-120,0 A120,120 0 0 1 120,0" stroke="#2a2846" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M-120,0 A120,120 0 0 1 120,0" stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${v} 1`} />
  <line x1={0} y1={0} x2={Math.cos(Math.PI * (1 - v)) * 100} y2={-Math.sin(Math.PI * (1 - v)) * 100} stroke="#fff" strokeWidth={8} strokeLinecap="round" /><circle r={14} fill="#fff" />
  <text y={70} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={44} fill={color}>{label}</text></g>;
export const Shot4: React.FC = () => {
  const { s } = useSec(); const n = s >= W(9, "four") ? 4 : s >= W(9, "three") ? 3 : 1; const lab = s >= W(10, "qlc") ? "QLC = 4 BITS" : s >= W(10, "tlc") ? "TLC = 3 BITS" : n > 1 ? `${n} BITS PER CELL` : "1 BIT PER CELL";
  const speed = interpolate(s, [W(10, "slower") - 0.1, W(10, "slower") + 0.5], [0.8, 0.68], clamp), price = interpolate(s, [W(10, "cheaper") - 0.1, W(10, "cheaper") + 0.6], [0.8, 0.3], clamp);
  const tT = T(12); const layers = Math.round(countTo(s, W(12, "stack"), W(12, "tall") - W(12, "stack") + 0.3, 1, 218)); const nl = Math.min(36, Math.ceil(layers / 6));
  const cam: K[] = [{ t: T(9) - 0.3, x: 900, y: 520, z: 1.0 }, { t: T(11) - 0.2, x: 930, y: 520, z: 1.06 }, { t: T(11) + 0.4, x: 700, y: 480, z: 1.35 }, { t: tT - 0.3, x: 710, y: 480, z: 1.38 }, { t: tT + 0.5, x: 2500, y: 520, z: 1.0 }, { t: TE(12) + 0.4, x: 2500, y: 520, z: 1.05 }];
  return <AbsoluteFill style={{ background: "#06050f" }}>
    <Cam keys={cam}>
      <Stage a="#2a1e55" b="#06050f" w={3200} seed="s4" floor="rgba(155,107,255,0.3)" />
      <svg width={3200} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform="translate(700,470)"><rect x={-210} y={-210} width={420} height={420} rx={40} fill="#15122c" stroke={G} strokeWidth={10} style={{ filter: `drop-shadow(0 0 30px ${G}66)` }} />
          {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2, rr = n === 1 ? 0 : 95; return <g key={`${n}${i}`} transform={`translate(${Math.cos(a) * rr},${Math.sin(a) * rr}) scale(${slam(s, n === 1 ? -9 : n === 3 ? W(9, "three") : W(9, "four"))})`}><circle r={62} fill={G} style={{ filter: `drop-shadow(0 0 16px ${G})` }} /><text y={22} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill="#2a1a00">{i % 2 ? 0 : 1}</text></g>; })}</g>
        <text x={700} y={790} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill="#fff">{lab}</text>
        {s >= W(10, "more") && <g opacity={prog(s, W(10, "more"), 0.3)}><Dial x={1330} y={380} v={speed} label="SPEED" color={C} /><Dial x={1330} y={720} v={price} label="PRICE" color={GR} /></g>}
        {s >= T(11) && <g><text x={700} y={250 - 0} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={110} fill={G} transform={`rotate(-6 700 220) scale(1)`} style={{ filter: `drop-shadow(0 0 16px ${G})` }} opacity={prog(s, T(11), 0.2)}>QLC!</text>
          <RingBox x={590} y={160} w={220} h={110} t={T(11) + 0.2} pad={8} color={G} sw={7} /><Sparkle x={850} y={140} t={T(11) + 0.4} size={50} color={G} /></g>}
        {/* layer tower */}
        <g transform="translate(2400,860)">{Array.from({ length: nl }, (_, i) => <g key={i} transform={`translate(0,${-i * 16})`}><path d="M-200,0 L0,-50 L200,0 L0,50 Z" fill={i % 2 ? "#ffcf5a" : "#e0a83a"} stroke={S.ink} strokeWidth={3} /><path d="M-200,0 L0,50 L0,62 L-200,12 Z" fill="#a0701a" /><path d="M200,0 L0,50 L0,62 L200,12 Z" fill="#7a5410" /></g>)}</g>
        {s >= W(12, "stack") && <text x={2400} y={180} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={110} fill="#fff" stroke="#000" strokeWidth={8} paintOrder="stroke">{layers} LAYERS</text>}
        <At t={W(12, "skyscraper")} x={2800} y={700}><ellipse rx={70} ry={90} fill="#f2c4a0" stroke={S.ink} strokeWidth={6} /><ellipse rx={50} ry={64} cy={-10} fill="#ffe3d0" opacity={0.8} /></At>
      </svg>
      <Label x={2800} y={830} text="FINGERNAIL" t={W(12, "skyscraper") + 0.2} size={40} color="#ffd9c4" />
    </Cam>
  </AbsoluteFill>;
};

// ================= 5. map of the NAND makers (lines 13-16) =================
const FABS = [{ n: "SAMSUNG", p: mxy(127.11, 36.99), dx: -26, t: () => W(15, "samsung") }, { n: "SK HYNIX", p: mxy(127.44, 37.27), dx: 28, t: () => W(15, "hynix") }, { n: "KIOXIA", p: mxy(136.62, 34.97), dx: 0, t: () => W(15, "kioxia") },
  { n: "MICRON", p: mxy(-116.2, 43.62), dx: 0, t: () => W(15, "micron") }, { n: "YMTC", p: mxy(114.3, 30.59), dx: 0, t: () => W(15, "ymtc") }];
const SHOPS = [mxy(-118.24, 34.05), mxy(-87.63, 41.88), mxy(-74.0, 40.71), mxy(151.21, -33.87), mxy(77.1, 28.7), mxy(139.69, 35.69), mxy(-99.13, 19.43), mxy(-46.63, -23.55), mxy(103.82, 1.35)];
export const Shot5: React.FC = () => {
  const { s } = useSec(); const tK = W(15, "samsung"), tJ = W(15, "kioxia"), tU = W(15, "micron"), tC = W(15, "ymtc"), tR = T(16);
  const keys: MK[] = [{ t: T(13) - 0.3, x: 1250, y: 640, z: 0.62, tilt: 30 }, { t: T(15) - 0.6, x: 1150, y: 640, z: 0.75, tilt: 34 }, { t: tK - 0.05, x: 1080, y: 610, z: 1.6, tilt: 46, rz: -4 }, { t: tJ - 0.4, x: 1090, y: 612, z: 1.62, tilt: 46, rz: -4 },
    { t: tJ + 0.1, x: 1215, y: 625, z: 1.6, tilt: 46, rz: -4 }, { t: tU - 0.5, x: 1240, y: 620, z: 1.4, tilt: 44 }, { t: tU + 0.15, x: 2930, y: 520, z: 1.3, tilt: 44 }, { t: tC - 0.5, x: 2900, y: 520, z: 1.2, tilt: 42 }, { t: tC + 0.15, x: 880, y: 690, z: 1.4, tilt: 44 },
    { t: tR - 0.2, x: 890, y: 690, z: 1.42, tilt: 44 }, { t: tR + 0.8, x: 1900, y: 760, z: 0.5, tilt: 26 }, { t: TE(16) + 0.4, x: 1900, y: 760, z: 0.52, tilt: 26 }];
  const route = (a: number[], b: number[]) => `M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.min(a[1], b[1]) - 220} ${b[0]},${b[1]}`;
  const svg = <>{s >= tR && FABS.flatMap((fb, i) => SHOPS.map((sh, j) => (i + j) % 2 ? null : <path key={`${i}-${j}`} d={route(fb.p, sh)} stroke={G} strokeWidth={4} fill="none" strokeDasharray="10 14" strokeDashoffset={-s * 80} opacity={0.65 * prog(s, tR + (i + j) * 0.05, 0.4)} style={{ filter: `drop-shadow(0 0 6px ${G})` }} />))}
    {SHOPS.map((sh, j) => <circle key={j} cx={sh[0]} cy={sh[1]} r={16 * prog(s, tR + 0.4 + j * 0.05, 0.3)} fill={C} opacity={0.8} />)}
    {FABS.map((fb, i) => <circle key={i} cx={fb.p[0] + fb.dx} cy={fb.p[1]} r={26 * prog(s, fb.t(), 0.4)} fill="none" stroke={G} strokeWidth={4} />)}</>;
  const stand = <>{FABS.map((fb, i) => <Standee key={i} x={fb.p[0] + fb.dx} y={fb.p[1]}><BeamUpL t={fb.t()} h={200} /></Standee>)}</>;
  const cur = [...FABS].reverse().find((fb) => s >= fb.t());
  const where: Record<string, string> = { SAMSUNG: "KOREA", "SK HYNIX": "KOREA", KIOXIA: "JAPAN (WITH SANDISK)", MICRON: "USA", YMTC: "CHINA" };
  return <AbsoluteFill>
    <MapViewS keys={keys} svg={svg} stand={stand} />
    {s < T(15) && <Tag x={70} y={70} text="ONE CHIP FACTORY" sub="MANY $ BILLIONS · YEARS TO BUILD" t={W(14, "single")} subT={W(14, "billions")} cps={22} color={G} size={42} />}
    {cur && s < tR && <Tag key={cur.n} x={70} y={880} text={cur.n} sub={where[cur.n]} t={cur.t()} cps={22} color={G} size={44} />}
    {s >= tR && <Label x={960} y={130} text="EVERY SSD ON EARTH" t={tR + 0.6} size={60} color={G} />}
  </AbsoluteFill>;
};
const BeamUpL: React.FC<{ t: number; h: number }> = ({ t, h }) => { const { s } = useSec(); const p = prog(s, t, 0.6, Easing.out(Easing.back(1.3))); if (p <= 0) return null;
  return <div style={{ position: "absolute", left: -14, top: -h * p, width: 28, height: h * p, background: `linear-gradient(to top, ${G}, rgba(255,255,255,0))`, boxShadow: `0 0 40px ${G}` }} />; };
/** tilted night map using this video's plate */
export const MapViewS: React.FC<{ keys: MK[]; svg?: React.ReactNode; stand?: React.ReactNode }> = ({ keys, svg, stand }) => {
  const { s } = useSec(); const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #0b1f45 0%, #040b1e 70%)", perspective: 1500, perspectiveOrigin: "50% 32%" }}>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(960px,600px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      <div style={{ position: "absolute", left: -3000, top: -3000, width: 9840, height: 8160, background: "#03102a" }} />
      <Img src={staticFile("ssd-prices/map.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 3840, height: 2160 }} />
      <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{svg}</svg>
      {stand}
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 340, background: "linear-gradient(#040b1e 0%, rgba(4,11,30,0.8) 35%, rgba(4,11,30,0) 100%)" }} />
  </AbsoluteFill>; };

// ================= 6. how the price is set (lines 17-21) =================
export const Shot6: React.FC = () => {
  const { s, f } = useSec(); const card = interpolate(s, [T(18) - 0.35, T(18) - 0.05], [1, 0], clamp);
  const ap = usePose2([{ t: T(17), p: "idle" }, { t: W(18, "sign") - 0.2, p: "shake" }, { t: W(18, "contract", 1), p: "idle" }]); const ae = useExpr2([{ t: T(17), e: "neutral" }, { t: W(18, "sign"), e: "happy" }]);
  const tp = usePose2([{ t: T(17), p: "idle" }, { t: W(19, "everyone"), p: "shrug" }, { t: W(19, "spot"), p: "present" }]); const te = useExpr2([{ t: T(17), e: "neutral" }, { t: W(19, "everyone"), e: "smirk" }]);
  const pile = interpolate(s, [W(19, "buys"), TE(19)], [1, 0.35], clamp);
  const drop = (i: number) => interpolate(s, [W(20, "buy") + i * 0.12, W(20, "buy") + i * 0.12 + 0.4], [-300, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const boxX = interpolate(s, [W(20, "sell") - 0.1, W(20, "sell") + 0.5], [3000, 3330], { ...clamp, easing: ease });
  const bolt = W(21, "jumps"), shake = s > W(21, "follows") && s < W(21, "follows") + 0.6 ? Math.sin(f * 2.4) * 10 : 0; const priceUp = s >= W(21, "follows");
  const cam: K[] = [{ t: T(17), x: 700, y: 540, z: 1.0 }, { t: T(19) - 0.5, x: 720, y: 540, z: 1.04 }, { t: T(19), x: 1850, y: 540, z: 1.0 }, { t: T(20) - 0.5, x: 1860, y: 540, z: 1.04 }, { t: T(20), x: 3050, y: 540, z: 1.0 }, { t: T(21) - 0.2, x: 3080, y: 540, z: 1.03 }, { t: T(21) + 0.4, x: 2850, y: 520, z: 0.82 }, { t: TE(21) + 0.4, x: 2850, y: 520, z: 0.84 }];
  return <AbsoluteFill style={{ background: "#07060f" }}>
    <Cam keys={cam} shake={[{ t: W(21, "follows"), amp: 10 }]}>
      <Stage a="#22183f" b="#07060f" w={3800} seed="s6" floor="rgba(255,194,61,0.25)" />
      <svg width={3800} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {/* zone A: contract */}
        <rect x={380} y={760} width={640} height={40} rx={8} fill="#5a3a24" stroke={S.ink} strokeWidth={5} /><rect x={420} y={800} width={30} height={160} fill="#3a2414" /><rect x={950} y={800} width={30} height={160} fill="#3a2414" />
        <Character id="ana6" x={520} y={560} R={100} L={ANA} pose={ap.pose} impact={ap.impact} expr={ae} clipY={762} />
        <g transform="translate(880,0) scale(-1,1)"><Character id="ex6" x={0} y={560} R={100} L={EXEC} pose={ap.pose} impact={ap.impact} expr={ae} clipY={762} /></g>
        <At t={W(18, "sign")} x={700} y={735}><rect x={-70} y={-20} width={140} height={40} rx={4} fill="#f3e6c4" stroke="#000" strokeWidth={4} /><path d="M-50,0 h70" stroke="#5a4320" strokeWidth={4} /></At>
        <At t={W(18, "every")} x={260} y={380}><Calendar top="EVERY" big="QTR" w={200} color={V2} /></At>
        {/* zone B: spot market stall */}
        <rect x={1640} y={640} width={420} height={180} rx={10} fill="#3a2a1e" stroke={S.ink} strokeWidth={6} /><path d="M1600,520 L2100,520 L2060,600 L1640,600 Z" fill="#c0392b" stroke={S.ink} strokeWidth={6} /><path d="M1700,520 L1680,600 M1800,520 L1790,600 M1900,520 L1900,600 M2000,520 L2010,600" stroke="#fff" strokeWidth={14} opacity={0.6} />
        <g transform={`translate(1850,640) scale(1,${pile})`}>{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${(i % 3) * 64 - 64},${-Math.floor(i / 3) * 40 - 20})`}><NandChip w={60} glow={0.4} label="" /></g>)}</g>
        <Character id="tr6" x={1600} y={600} R={96} L={TRADER} pose={tp.pose} impact={tp.impact} expr={te} clipY={652} />
        {/* zone C: brand box + shelf + factory */}
        <g transform="translate(2560,620)"><rect x={-120} y={-160} width={240} height={160} fill="#3a4152" stroke={S.ink} strokeWidth={6} /><path d="M-120,-160 L-80,-240 L-40,-160 M-40,-160 L0,-240 L40,-160" fill="#4a5163" stroke={S.ink} strokeWidth={6} /><rect x={60} y={-280} width={40} height={120} fill="#3a4152" stroke={S.ink} strokeWidth={6} />
          <text y={-60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#cfd8ff">NAND FAB</text></g>
        {s >= bolt && s < bolt + 0.5 && <path d="M2620,120 L2560,300 L2610,300 L2540,470" stroke="#fff6a8" strokeWidth={16} fill="none" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 20px #fff6a8)" }} />}
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${2950 + (i % 2) * 70},${520 + drop(i)})`} opacity={s >= W(20, "buy") + i * 0.12 && s < W(20, "sell") ? 1 : 0}><NandChip w={60} glow={0.6} label="" /></g>)}
        <g transform={`translate(${3500},${700 + shake})`}><rect x={-260} y={0} width={520} height={20} fill="#9aa3b5" stroke={S.ink} strokeWidth={4} /><rect x={-260} y={-200} width={520} height={20} fill="#9aa3b5" stroke={S.ink} strokeWidth={4} />
          {[-180, -60].map((x) => <rect key={x} x={x} y={-150} width={100} height={150} fill="#2a3a6a" stroke={S.ink} strokeWidth={4} />)}</g>
        <g transform={`translate(${boxX},${520})`}><rect x={-60} y={-80} width={120} height={160} rx={8} fill="#1f5fbf" stroke={S.ink} strokeWidth={5} /><text y={10} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#fff">SSD</text></g>
        {s >= W(20, "brands") && <g transform={`translate(3560,${470 + shake})`}><PriceTagS price={priceUp ? "$$$" : "$"} up={priceUp} t={W(21, "follows")} /></g>}
      </svg>
      <Label x={700} y={150} text="CONTRACT PRICE" t={W(18, "contract", 1)} size={58} color={G} />
      <Label x={1850} y={150} text="SPOT MARKET" t={W(19, "spot")} size={58} color={G} />
      <Label x={3050} y={150} text="BRANDS: KINGSTON · SANDISK · PNY" t={W(20, "brands")} t2={T(21)} size={46} color={C} />
      <Label x={2850} y={150} text="LIGHTNING… THEN THUNDER" t={W(21, "thunder")} size={58} color="#fff6a8" />
    </Cam>
    {card > 0 && <AbsoluteFill style={{ background: "#000", opacity: card }}><HandText x={960} y={460} text="HOW THE PRICE IS SET" t={T(17) + 0.2} wps={4} size={96} align="center" glow={G} /></AbsoluteFill>}
  </AbsoluteFill>;
};
const V2 = "#7a4dd8";
const PriceTagS: React.FC<{ price: string; up: boolean; t: number }> = ({ price, up, t }) => { const { s } = useSec(); const k = up ? slam(s, t) : 1;
  return <g transform={`scale(${k}) rotate(-10)`}><path d="M-90,-40 L60,-40 L100,0 L60,40 L-90,40 Z" fill={up ? R : "#fff6ea"} stroke="#000" strokeWidth={5} /><text x={-10} y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill={up ? "#fff" : "#111"}>{price}</text></g>; };

// ================= 7. rewind to 2023 (line 22) =================
export const Shot7: React.FC = () => { const { s } = useSec(); const t = W(22, "twenty"); const yrs = ["2026", "2025", "2024", "2023"]; const i = Math.min(3, Math.max(0, Math.floor((s - t + 0.6) / 0.22)));
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, #1a1a22, #050507)" }}>
    <HandText x={960} y={120} text="REWIND" t={W(22, "rewind")} wps={4} size={80} align="center" glow="#fff" />
    <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(960,600) rotate(${Math.sin(i) * 3})`}><Calendar top="YEAR" big={yrs[i]} w={380} color="#555" /></g></svg>
    <AbsoluteFill style={{ background: "rgba(120,110,90,0.15)", mixBlendMode: "color" }} />
  </AbsoluteFill>; };

// ================= 8. the glut, 2023 (lines 23-27) =================
export const Shot8: React.FC = () => {
  const { s } = useSec(); const tc = W(24, "collapsed"); const p = prog(s, tc - 0.1, 0.7, Easing.in(Easing.cubic));
  const d1 = interpolate(s, [W(27, "hynix") - 0.1, W(27, "hynix") + 0.6], [0.85, 0.5], clamp), d2 = interpolate(s, [W(27, "samsung") - 0.1, W(27, "samsung") + 0.6], [0.85, 0.5], clamp);
  const cam: K[] = [{ t: T(23) - 0.3, x: 960, y: 540, z: 1.0 }, { t: TE(27) + 0.3, x: 1000, y: 520, z: 1.14 }];
  return <AbsoluteFill style={{ background: "#120e0a" }}>
    <Cam keys={cam} shake={[{ t: tc + 0.5, amp: 12 }]}><Backdrop src="bg_warehouse.jpg" blur={1.0} bright={0.85} sat={0.7} /></Cam>
    <Label x={960} y={90} text="PANDEMIC BOOM: OVER" t={W(23, "pandemic")} t2={W(23, "warehouses")} size={58} />
    <Label x={960} y={90} text="WAREHOUSES FULL OF CHIPS" t={W(23, "warehouses")} t2={tc - 0.1} size={58} color={G} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <At t={W(23, "nobody")} t2={W(23, "warehouses")} x={1500} y={620} s={1.1}><Laptop w={300} /><path d="M-110,-150 L110,40 M110,-150 L-110,40" stroke={R} strokeWidth={18} strokeLinecap="round" /></At>
      {s >= tc - 0.2 && s < W(25, "sixteen") && <g transform="translate(560,250)" opacity={fadeWin(s, tc - 0.2, W(25, "sixteen"), 0.2)}><rect x={0} y={0} width={800} height={420} rx={20} fill="rgba(10,8,6,0.88)" stroke={R} strokeWidth={4} />
        <text x={30} y={60} fontFamily={S.hand} fontWeight={700} fontSize={44} fill="#fff">MEMORY CHIP PRICES</text>
        <path d={`M60,${130} L${60 + 680 * Math.min(1, p * 1.2)},${130 + 240 * p}`} stroke={R} strokeWidth={12} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${R})` }} /></g>}
    </svg>
    <Big x={960} y={720} t={W(25, "sixteen")} t2={T(26)} text="-$16 BILLION" color={R} size={130} />
    <Label x={960} y={830} text="SAMSUNG + SK HYNIX · FIRST 9 MONTHS OF 2023" t={W(25, "sixteen") + 0.3} t2={T(26)} size={40} />
    {s >= W(26, "cut") && <svg width={1920} height={1080} style={{ position: "absolute" }}><g opacity={prog(s, W(26, "cut"), 0.3)}>
      <rect x={420} y={300} width={1080} height={480} rx={24} fill="rgba(10,8,6,0.85)" stroke={G} strokeWidth={4} />
      <OutDial x={720} y={560} v={d1} label="SK HYNIX" /><OutDial x={1200} y={560} v={d2} label="SAMSUNG" /></g></svg>}
    <Label x={960} y={160} text="PRODUCTION CUT" t={W(26, "cut")} size={64} color={G} />
    <Src text="Sources: Korea JoongAng Daily (2023 chip losses), The Register (production cuts, Apr 2023)" t={T(25)} />
  </AbsoluteFill>;
};
const OutDial: React.FC<{ x: number; y: number; v: number; label: string }> = ({ x, y, v, label }) => <g transform={`translate(${x},${y})`}>
  <circle r={150} fill="#1a1510" stroke="#4a3a22" strokeWidth={10} />{Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (0.75 + i * 0.15); return <line key={i} x1={Math.cos(a) * 120} y1={Math.sin(a) * 120} x2={Math.cos(a) * 140} y2={Math.sin(a) * 140} stroke="#c9a46a" strokeWidth={5} />; })}
  <line x1={0} y1={0} x2={Math.cos(Math.PI * (0.75 + v * 1.5)) * 110} y2={Math.sin(Math.PI * (0.75 + v * 1.5)) * 110} stroke={R} strokeWidth={12} strokeLinecap="round" /><circle r={18} fill="#fff" />
  <text y={200} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={44} fill="#fff">{label}</text><text y={-170} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={26} fill="#c9a46a">OUTPUT</text></g>;

// ================= 9. the crash was a gift (lines 28-29) =================
export const Shot9: React.FC = () => { const tB = W(29, "best");
  const cam: K[] = [{ t: T(28) - 0.3, x: 1150, y: 470, z: 1.5 }, { t: W(29, "november") - 0.2, x: 1100, y: 470, z: 1.45 }, { t: W(29, "november") + 0.5, x: 696, y: 537, z: 2.25 }, { t: TE(29) + 0.3, x: 700, y: 537, z: 2.32 }];
  return <AbsoluteFill>
    <Room cam={cam} card={{ price: "$149", priceColor: GR, tag: "NOV 2024", note: "BEST DEAL EVER?", noteT: tB }}
      leo={[{ t: T(28), pose: "cheer", stiff: 220 }, { t: W(29, "november"), pose: "idle" }]} expr={[{ t: T(28), e: "laugh" }, { t: W(29, "november"), e: "happy" }]} />
    <AbsoluteFill><svg width={1920} height={1080}><Sparkle x={1200} y={300} t={W(29, "forty")} size={60} color={GR} /></svg></AbsoluteFill>
    <Tag x={70} y={900} text="NOVEMBER 2024" sub="SAMSUNG 990 PRO 2TB · $149" t={W(29, "november")} cps={22} color={GR} size={40} />
    <Src text="Source: Tom's Hardware (Nov 2024 deal)" t={W(29, "forty")} />
  </AbsoluteFill>; };

// ================= 10. boom-bust rollercoaster (lines 30-32) =================
const CURVE = [[0, 700], [200, 260], [420, 300], [620, 800], [820, 860], [1020, 520], [1180, 380], [1340, 640], [1500, 560]];
const curvePt = (u: number) => { const n = CURVE.length - 1, x = u * n, i = Math.min(n - 1, Math.floor(x)), f = x - i; return [CURVE[i][0] + (CURVE[i + 1][0] - CURVE[i][0]) * f, CURVE[i][1] + (CURVE[i + 1][1] - CURVE[i][1]) * f]; };
export const Shot10: React.FC = () => {
  const { s } = useSec(); const draw = interpolate(s, [T(30) - 0.2, W(30, "slid") + 0.6], [0.55, 1], clamp); const pts = Array.from({ length: 80 }, (_, i) => curvePt((i / 79) * draw));
  const cart = s >= W(32, "boom") ? curvePt(interpolate(s, [W(32, "boom"), W(32, "bust") + 0.5], [0.2, 0.46], { ...clamp, easing: Easing.in(Easing.quad) })) : null;
  const cam: K[] = [{ t: T(30) - 0.3, x: 1000, y: 520, z: 1.0 }, { t: T(31) - 0.2, x: 1080, y: 520, z: 1.05 }, { t: T(32) - 0.3, x: 1000, y: 520, z: 1.0 }, { t: TE(32) + 0.3, x: 900, y: 560, z: 1.15 }];
  return <AbsoluteFill style={{ background: "#07060f" }}>
    <Cam keys={cam}><Stage a="#1a2040" b="#06070f" seed="s10" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><g transform="translate(220,40)">
        {["2022", "2023", "2024", "2025"].map((y, i) => <text key={y} x={150 + i * 400} y={960} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#cfd8ff">{y}</text>)}
        <path d={"M" + pts.map((p) => p.join(",")).join(" L")} stroke={G} strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${G})` }} />
        {s >= W(30, "slid") && <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={16} fill={R} />}
        {cart && <g transform={`translate(${cart[0]},${cart[1] - 40})`}><rect x={-60} y={-40} width={120} height={60} rx={12} fill={R} stroke={S.ink} strokeWidth={5} /><circle cx={-35} cy={26} r={14} fill="#333" /><circle cx={35} cy={26} r={14} fill="#333" /></g>}
        {s >= W(32, "billions") && Array.from({ length: 10 }, (_, i) => { const u = prog(s, W(32, "billions") + i * 0.05, 0.8, Easing.in(Easing.quad)); return <g key={i} transform={`translate(${700 + i * 26},${800 + u * 300})`} opacity={1 - u * 0.5}><Coin r={22} /></g>; })}
      </g></svg>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><At t={W(31, "build") - 0.1} x={1550} y={330} rot={-6}><rect x={-170} y={-90} width={340} height={180} fill="#ffcf2a" stroke="#000" strokeWidth={8} /><path d="M-170,-90 l40,0 l-40,40 Z M170,90 l-40,0 l40,-40 Z" fill="#000" /><text y={22} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill="#000">ON HOLD</text><rect x={-150} y={90} width={14} height={160} fill="#555" /><rect x={136} y={90} width={14} height={160} fill="#555" /></At></svg>
    </Cam>
    <Tag x={70} y={70} text="MEMORY PRICES" sub="BOOM AND BUST (ILLUSTRATIVE)" t={T(30)} cps={22} color={G} size={42} />
    <Label x={960} y={160} text="DON'T BUILD TOO FAST" t={W(31, "build")} t2={T(32)} size={60} color={G} />
    <Big x={620} y={250} t={W(32, "boom")} t2={W(32, "bust")} text="BOOM" color={GR} size={130} />
    <Big x={620} y={250} t={W(32, "bust")} text="BUST" color={R} size={130} />
  </AbsoluteFill>;
};

// ================= 11. a new customer walks in (line 33) =================
export const Shot11: React.FC = () => { const { s } = useSec(); const t = W(33, "customer"); const door = prog(s, t - 0.3, 0.6); const sh = prog(s, t, 1.2, Easing.inOut(Easing.cubic));
  return <AbsoluteFill style={{ background: "#000" }}>
    <Cam keys={[{ t: T(33) - 0.3, x: 960, y: 540, z: 1.05 }, { t: TE(33) + 0.3, x: 960, y: 540, z: 1.15 }]}><Backdrop src="bg_warehouse.jpg" blur={1.2} bright={0.45} sat={0.5} />
      <div style={{ position: "absolute", left: 1500, top: 180, width: 320 * door, height: 760, background: "linear-gradient(90deg, rgba(200,240,255,0.95), rgba(140,220,255,0.6))", boxShadow: "0 0 120px rgba(140,220,255,0.9)" }} />
      <div style={{ position: "absolute", left: 1500 - 1400 * sh, top: 160, width: 1300, height: 1000, opacity: 0.85 * door, background: "radial-gradient(ellipse at 60% 40%, rgba(0,0,0,0.95) 30%, rgba(0,0,0,0) 70%)", filter: "blur(6px)" }} />
    </Cam>
    <Label x={960} y={140} text="…A NEW CUSTOMER" t={t} size={70} color={C} />
  </AbsoluteFill>; };
