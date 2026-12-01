// ssd-prices shots 12-19 (script lines 34-75)
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, FreezeLook, K, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Stamp } from "../china-metals/common";
import { At, AtH, Backdrop, Big, C, Coin, countTo, Crack, ease, EXEC, fadeWin, G, Gpu, GR, Hdd, Label, LEO, M2, money, NandChip, Phone, PriceTag, R, Rack, Scroll, slam, Src, Stage, T, TE, useSpr, W, Calendar } from "./kit";

// generic holo panel over a blurred data-centre backdrop
const DcBg: React.FC<{ cam: K[]; bright?: number; children?: React.ReactNode }> = ({ cam, bright = 0.6, children }) => <Cam keys={cam}><Backdrop src="bg_datacenter.jpg" blur={2.2} bright={bright} />{children}</Cam>;
const Holo: React.FC<{ x: number; y: number; w: number; h: number; t: number; t2?: number; color?: string }> = ({ x, y, w, h, t, t2 = 9999, color = C }) => { const { s } = useSec(); const o = fadeWin(s, t, t2, 0.25); if (o <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 28, border: `4px solid ${color}88`, background: `linear-gradient(160deg, ${color}22, rgba(4,10,20,0.78))`, boxShadow: `0 0 40px ${color}44`, opacity: o, transform: `scaleY(${0.8 + 0.2 * prog(s, t, 0.3)})` }} />; };

// ================= 12. AI needs storage (lines 34-36) =================
const DbIcon = () => <g><ellipse cx={0} cy={-60} rx={80} ry={26} fill="#47d7ff" stroke="#000" strokeWidth={5} /><path d="M-80,-60 V60 A80,26 0 0 0 80,60 V-60" fill="#1f6f9a" stroke="#000" strokeWidth={5} /><path d="M-80,-10 A80,26 0 0 0 80,-10 M-80,30 A80,26 0 0 0 80,30" stroke="#000" strokeWidth={4} fill="none" /></g>;
const SaveIcon = () => <g><rect x={-80} y={-80} width={160} height={160} rx={14} fill="#3a4bd8" stroke="#000" strokeWidth={5} /><rect x={-48} y={-80} width={96} height={56} fill="#cfd8ff" stroke="#000" strokeWidth={4} /><rect x={-56} y={10} width={112} height={70} rx={6} fill="#fff" stroke="#000" strokeWidth={4} /></g>;
const PagesIcon = () => <g>{[2, 1, 0].map((i) => <g key={i} transform={`translate(${i * 18},${-i * 18})`}><rect x={-70} y={-90} width={140} height={180} rx={10} fill="#f4f1ea" stroke="#000" strokeWidth={5} /><path d="M-44,-50 h88 M-44,-20 h88 M-44,10 h60" stroke="#999" strokeWidth={6} /></g>)}</g>;
export const Shot12: React.FC = () => {
  const { s } = useSec(); const items = [{ t: W(36, "training"), C: DbIcon, lab: "TRAINING DATA" }, { t: W(36, "saved"), C: SaveIcon, lab: "SAVED CHECKPOINTS" }, { t: W(36, "copies"), C: PagesIcon, lab: "COPIES OF COPIES" }];
  const cur = [...items].reverse().find((i) => s >= i.t);
  const cam: K[] = [{ t: T(34) - 0.3, x: 960, y: 540, z: 1.0 }, { t: TE(36) + 0.3, x: 960, y: 520, z: 1.12 }];
  return <AbsoluteFill style={{ background: "#05080f" }}>
    <DcBg cam={cam} bright={s < T(35) ? 0.95 : 0.55} />
    <Label x={960} y={420} text="ARTIFICIAL INTELLIGENCE" t={W(34, "artificial")} t2={T(35)} size={96} color={C} />
    <Holo x={260} y={240} w={1400} h={600} t={W(35, "graphics") - 0.2} t2={T(36) - 0.05} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <At t={W(35, "graphics")} t2={T(36) - 0.05} x={640} y={540} s={1.3}><Gpu w={380} /></At>
      <At t={W(35, "mountain")} t2={T(36) - 0.05} x={1300} y={800} s={1}><Rack w={260} h={480} seed="r12" /></At>
      {s >= T(36) && <g>{items.map((it, i) => <At key={i} t={it.t} x={560 + i * 400} y={520} s={cur === it ? 1.25 : 0.9}><circle r={150} fill="rgba(4,10,20,0.85)" stroke={cur === it ? C : "#2c4a66"} strokeWidth={6} /><it.C /></At>)}</g>}
    </svg>
    <Label x={640} y={760} text="GPU" t={W(35, "graphics")} t2={T(36) - 0.05} size={50} color={GR} />
    <Label x={1300} y={240} text="STORAGE" t={W(35, "mountain")} t2={T(36) - 0.05} size={50} color={C} />
    {cur && <Label key={cur.lab} x={960} y={800} text={cur.lab} t={cur.t} size={60} color="#fff" />}
  </AbsoluteFill>;
};

// ================= 13. the KV cache spills onto SSDs; NVIDIA numbers (lines 37-42) =================
export const Shot13: React.FC = () => {
  const { s } = useSec(); const swell = interpolate(s, [W(38, "huge") - 0.2, W(38, "huge") + 0.8], [1, 2.1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const slide = interpolate(s, [W(39, "spills") - 0.1, W(39, "spills") + 0.6], [0, 1], { ...clamp, easing: ease }); const blockX = 960 + slide * 520, blockY = 520 + slide * 120, blockS = s >= T(39) ? interpolate(slide, [0, 1], [swell, 0.6]) : swell;
  const pA = s < T(40) - 0.1; const pB = s >= T(40) - 0.1 && s < T(41) - 0.1; const pC = s >= T(41) - 0.1;
  const cam: K[] = [{ t: T(37) - 0.3, x: 960, y: 540, z: 1.0 }, { t: T(40) - 0.3, x: 1000, y: 540, z: 1.08 }, { t: T(40) + 0.2, x: 960, y: 540, z: 1.0 }, { t: T(42) - 0.3, x: 960, y: 540, z: 1.06 }, { t: T(42) + 0.4, x: 960, y: 520, z: 0.92 }, { t: TE(42) + 0.3, x: 960, y: 520, z: 0.95 }];
  const tb = (n: number) => Math.round(countTo(s, W(42, "thousand") - 0.2, 0.8, 0, n));
  return <AbsoluteFill style={{ background: "#05080f" }}>
    <DcBg cam={cam} bright={0.45}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {pA && <g>
          <At t={W(37, "chat")} x={480} y={420}><path d="M-220,-120 h440 a30,30 0 0 1 30,30 v170 a30,30 0 0 1 -30,30 h-300 l-60,60 v-60 h-80 a30,30 0 0 1 -30,-30 v-170 a30,30 0 0 1 30,-30Z" fill="#f4f6fb" stroke="#000" strokeWidth={6} />
            {[0, 1, 2].map((i) => <rect key={i} x={-180} y={-80 + i * 50} width={300 - i * 60} height={22} rx={11} fill="#9aa3b5" />)}</At>
          {s >= T(38) - 0.1 && <At t={W(38, "expensive")} x={960} y={520}><rect x={-200} y={-160} width={400} height={320} rx={24} fill="#11161f" stroke={GR} strokeWidth={8} /><text y={-180} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={44} fill={GR}>GPU MEMORY</text></At>}
          {s >= W(37, "memory") && <g transform={`translate(${s >= T(39) ? blockX : 960},${s >= T(39) ? blockY : 520}) scale(${blockS * prog(s, W(37, "memory"), 0.3)})`}><rect x={-80} y={-60} width={160} height={120} rx={16} fill={G} stroke="#000" strokeWidth={6} style={{ filter: `drop-shadow(0 0 24px ${G})` }} /><text y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#2a1a00">KV</text></g>}
          {s >= T(39) - 0.2 && <At t={T(39) - 0.2} x={1480} y={660}><M2 w={420} glowNand={slide} id="kv" label="SSD" /></At>}
        </g>}
        {pC && <g>
          <At t={W(41, "vera")} t2={T(42) - 0.05} x={640} y={560} s={1.3}><Gpu w={380} /></At>
          {s >= W(41, "sixteen") && s < T(42) && Array.from({ length: 16 }, (_, i) => <At key={i} t={W(41, "sixteen") + i * 0.04} x={1150 + (i % 4) * 110} y={380 + Math.floor(i / 4) * 90}><NandChip w={92} glow={0.5} label="1TB" /></At>)}
          {s >= T(42) && <g><At t={T(42)} x={720} y={900}><Rack w={300} h={680} seed="r13" /></At><At t={W(42, "storage")} x={1240} y={900}><rect x={-200} y={-680} width={400} height={680} rx={14} fill="#1b1508" stroke={G} strokeWidth={8} />
            {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-176 + (i % 4) * 88} y={-650 + Math.floor(i / 4) * 128} width={76} height={110} rx={8} fill="#2a2010" stroke="#6a5020" strokeWidth={3} />)}</At></g>}
        </g>}
      </svg>
    </DcBg>
    {pA && <Label x={960} y={120} text="KV CACHE = THE AI'S SHORT-TERM MEMORY" t={W(37, "kv")} t2={T(40) - 0.1} size={56} color={G} />}
    {pB && <AbsoluteFill style={{ background: "rgba(2,6,14,0.55)" }}><svg width={1920} height={1080} style={{ position: "absolute" }}><At t={T(40)} x={520} y={820}><M2 w={420} id="loc" label="SSD" glowNand={1} /></At>
      <At t={T(40) + 0.3} x={1420} y={800}><path d="M-150,40 a70,70 0 0 1 40,-120 a90,90 0 0 1 170,10 a60,60 0 0 1 40,110 Z" fill="#3a4152" stroke="#000" strokeWidth={6} /><path d="M-40,80 v60 M40,80 v60 M0,80 v80" stroke="#5b6478" strokeWidth={10} /></At></svg>
      <Big x={960} y={420} t={W(40, "fourteen")} text="14× FASTER" color={GR} size={170} /><Label x={960} y={580} text="LOCAL SSD vs MEMORY OVER THE NETWORK" t={T(40) + 0.4} size={50} /></AbsoluteFill>}
    {pB && <Tag x={70} y={70} text="NVIDIA CLAIM" sub="KV CACHE ON LOCAL SSDs" t={T(40)} cps={20} color={GR} size={42} />}
    {pC && s < T(42) && <Label x={960} y={110} text="VERA RUBIN: 16 TB OF NAND PER GPU" t={W(41, "sixteen")} size={56} color={G} />}
    {s >= T(42) && <Big x={1240} y={170} t={W(42, "thousand") - 0.2} text={`${tb(1152).toLocaleString("en-US")} TB`} color={G} size={120} />}
    {pC && <Src text="Sources: NVIDIA via TechTarget (16 TB/GPU), Creative Strategies (1,152 TB storage cabinet)" t={T(41)} />}
  </AbsoluteFill>;
};

// ================= 14. absurd drives (lines 43-47) =================
const BigDrive: React.FC<{ w: number; tb: string; color?: string; sold?: number; id: string }> = ({ w, tb, color = C, sold }) => { const { s } = useSec(); const h = w * 1.35;
  return <g><rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.06} fill="#1a1f2a" stroke="#000" strokeWidth={Math.max(4, w * 0.02)} /><rect x={-w / 2} y={-h} width={w} height={h * 0.12} rx={w * 0.04} fill={color} opacity={0.9} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-w * 0.4 + (i % 4) * w * 0.2} y={-h * 0.8 + Math.floor(i / 4) * h * 0.25} width={w * 0.16} height={h * 0.2} rx={w * 0.02} fill="#15161c" stroke={G} strokeWidth={Math.max(2, w * 0.01)} />)}
    <text y={-h * 0.18} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.24} fill="#fff">{tb}</text>
    {sold !== undefined && s >= sold && <g transform={`translate(${w * 0.18},${-h * 0.62}) rotate(-16) scale(${slam(s, sold)})`}><rect x={-w * 0.42} y={-w * 0.11} width={w * 0.84} height={w * 0.22} rx={w * 0.03} fill={R} stroke="#000" strokeWidth={Math.max(3, w * 0.015)} /><text y={w * 0.07} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.14} fill="#fff">SOLD OUT</text></g>}</g>; };
export const Shot14: React.FC = () => {
  const { s, f } = useSec(); const land = useSpr(W(43, "kioxia"), 160, 12); const dvdT = W(43, "fifty"); const dvd = Math.round(countTo(s, dvdT - 0.1, 1.2, 0, 52000));
  const fam = s >= T(46) - 0.1; const tiny = s >= W(45, "laptop") && !fam;
  const cam: K[] = [{ t: T(43) - 0.3, x: 960, y: 540, z: 1.0 }, { t: T(44) - 0.2, x: 960, y: 540, z: 1.04 }, { t: W(44, "qlc") - 0.3, x: 880, y: 470, z: 1.7 }, { t: T(45) - 0.3, x: 890, y: 470, z: 1.72 }, { t: T(45) + 0.2, x: 1000, y: 560, z: 1.0 }, { t: T(46) - 0.3, x: 1000, y: 560, z: 1.02 }, { t: T(46) + 0.3, x: 960, y: 560, z: 0.95 }, { t: TE(47) + 0.3, x: 960, y: 560, z: 1.02 }];
  return <AbsoluteFill style={{ background: "#05070f" }}>
    <Cam keys={cam} shake={[{ t: W(43, "kioxia") + 0.15, amp: 14 }]}>
      <Stage a="#10284a" b="#04060d" seed="s14" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {!fam && <g transform={`translate(880,${interpolate(land, [0, 1], [-700, 900])})`}><BigDrive w={460} tb="245 TB" id="g" /></g>}
        {!fam && s >= dvdT && s < T(45) && Array.from({ length: 28 }, (_, i) => { const ph = ((s - dvdT) * 0.9 + i / 28) % 1; return <g key={i} transform={`translate(${1150 + (i % 5) * 40 + ph * 300},${300 + ph * 650}) rotate(${(f * 6 + i * 40) % 360})`} opacity={1 - ph}><circle r={34} fill="#dfe6f2" stroke="#000" strokeWidth={3} /><circle r={9} fill="#9aa3b5" /><circle r={34} fill="none" stroke="#b28cff" strokeWidth={4} opacity={0.6} /></g>; })}
        {!fam && s >= T(44) && <RingBox x={696} y={403} w={74} h={124} t={W(44, "qlc")} pad={6} color={G} sw={5} />}
        {tiny && <g transform={`translate(1420,820) scale(${slam(s, W(45, "laptop"))})`}><M2 w={300} id="tiny" label="1TB" glowNand={1} /></g>}
        {fam && [{ x: 430, w: 300, tb: "245 TB", c: C, n: "KIOXIA", sold: W(47, "favourites") }, { x: 960, w: 330, tb: "256 TB", c: GR, n: "SANDISK 2026", sold: W(47, "moment") }, { x: 1520, w: 440, tb: "512 TB", c: G, n: "SANDISK 2027", sold: W(47, "launched") }].map((d, i) =>
          <g key={i}><At t={W(46, i === 0 ? "kioxia" : i === 1 ? "two" : "five")} x={d.x} y={900} float={0}><BigDrive w={d.w} tb={d.tb} color={d.c} sold={d.sold} id={`f${i}`} /></At>
            {s >= W(46, i === 0 ? "kioxia" : i === 1 ? "two" : "five") && <text x={d.x} y={970} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill={d.c}>{d.n}</text>}</g>)}
      </svg>
      {!fam && s >= T(44) && <Label x={880} y={190} text="SAME QLC CHIPS" t={W(44, "qlc")} t2={T(45)} size={46} color={G} />}
    </Cam>
    {s < W(43, "kioxia") && <Label x={960} y={420} text="DRIVES GOT ABSURD" t={W(43, "absurd") - 0.1} size={96} color={C} />}
    {!fam && s < T(44) && <Big x={1400} y={180} t={W(43, "two")} text="245 TB" color={C} size={130} />}
    {!fam && s >= dvdT && s < T(44) && <Label x={1400} y={300} text={`≈ ${dvd.toLocaleString("en-US")} DVD MOVIES`} t={dvdT} size={52} />}
    {tiny && <Big x={1450} y={420} t={W(45, "two")} text="×245" color={GR} size={150} />}
    {tiny && <Label x={1450} y={880} text="YOUR LAPTOP SSD" t={W(45, "laptop") + 0.2} size={44} color={GR} />}
    {s >= T(47) && <Label x={960} y={90} text="SOLIDIGM: GIANT DRIVES = INSTANT CUSTOMER FAVOURITES" t={W(47, "solidigm")} size={42} color="#fff" />}
    <Src text="Sources: Kioxia LC9 (StorageReview, TechRadar), Sandisk roadmap (TechRadar), Solidigm (Tom's Hardware)" t={T(43) + 1} />
  </AbsoluteFill>;
};

// ================= 15. data centres take the chips (lines 48-50) =================
export const Shot15: React.FC = () => {
  const { s, f } = useSec(); const suck = (i: number) => prog(s, W(48, "swallows") + i * 0.12, 0.9, Easing.in(Easing.quad)); const pie = prog(s, T(49) + 0.2, Math.max(0.6, W(49, "half") - T(49)), Easing.inOut(Easing.cubic));
  const shrink = interpolate(s, [W(50, "biggest") - 0.1, W(50, "biggest") + 0.8], [1, 0.45], clamp); const grow = interpolate(s, [W(50, "server") - 0.2, W(50, "server") + 0.8], [0.4, 1.25], { ...clamp, easing: Easing.out(Easing.back(1.2)) });
  const cam: K[] = [{ t: T(48) - 0.3, x: 960, y: 540, z: 1.0 }, { t: TE(50) + 0.3, x: 960, y: 540, z: 1.08 }];
  return <AbsoluteFill style={{ background: "#05080f" }}>
    <DcBg cam={cam} bright={0.5} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      {s < T(49) && <g>
        <g transform="translate(420,700)"><rect x={-260} y={0} width={520} height={18} fill="#9aa3b5" stroke="#000" strokeWidth={4} />{Array.from({ length: 8 }, (_, i) => { const u = suck(i); const x = -200 + (i % 4) * 130 + u * (1050 - (-200 + (i % 4) * 130)) * 1, y = -50 - Math.floor(i / 4) * 80 + u * (-300);
          return u < 1 ? <g key={i} transform={`translate(${x},${y}) rotate(${u * 200}) scale(${1 - u * 0.6})`}><NandChip w={100} glow={0.5} label="" /></g> : null; })}
          <text x={0} y={70} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#fff">GAMING SSD SHELF</text></g>
        <path d={`M1480,${430 + Math.sin(f / 4) * 6} C1300,300 1100,520 760,560`} stroke="#5b6478" strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M760,560 l-40,-60 l-30,140 Z" fill="#3a4152" stroke="#000" strokeWidth={5} />
        <At t={T(48) - 0.1} x={1560} y={900}><g transform="scale(0.8)"><rect x={-180} y={-560} width={360} height={560} rx={20} fill="#1a1f2a" stroke="#000" strokeWidth={8} /><rect x={-180} y={-560} width={360} height={60} rx={18} fill={C} /><text y={-200} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={80} fill="#fff">245TB</text></g></At>
      </g>}
      {s >= T(49) && s < T(50) && <g transform="translate(960,540)"><circle r={260} fill="#2a3346" stroke="#000" strokeWidth={8} />
        <path d={`M0,0 L0,-260 A260,260 0 ${pie * 0.53 > 0.5 ? 1 : 0} 1 ${Math.sin(pie * 0.53 * Math.PI * 2) * 260},${-Math.cos(pie * 0.53 * Math.PI * 2) * 260} Z`} fill={C} stroke="#000" strokeWidth={6} style={{ filter: `drop-shadow(0 0 20px ${C})` }} />
        <text x={110} y={-40} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill="#04121c">{pie > 0.9 ? ">50%" : ""}</text><text x={-120} y={90} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#cfd8ff">EVERYTHING ELSE</text></g>}
      {s >= T(50) && <g><g transform={`translate(1300,980) scale(${grow})`}><Rack w={300} h={760} seed="r15" /></g>
        <g transform={`translate(560,860) scale(${shrink})`}><Phone w={110} /></g></g>}
    </svg>
    {s >= T(50) && <svg width={1920} height={1080} style={{ position: "absolute" }}><Character id="leo15" x={780} y={900 - 300 * shrink} R={110 * shrink} L={LEO} pose={{ ls: 14, le: -10, rs: 14, re: -10, lookX: 0.8, lookY: -0.8 }} expr={{ e: "worried", at: W(50, "biggest") }} /></svg>}
    {s >= T(49) && s < T(50) && <><Label x={960} y={110} text="DATA CENTRES: MORE THAN HALF OF ALL NAND" t={W(49, "half")} size={54} color={C} /><Tag x={70} y={880} text="ANALYST ESTIMATE" sub="2026 · CREATIVE STRATEGIES" t={T(49)} cps={22} color={C} size={40} /></>}
    {s >= T(50) && <Label x={960} y={110} text="THE BIGGEST BUYER: A SERVER YOU'LL NEVER SEE" t={W(50, "server")} size={54} color={C} />}
  </AbsoluteFill>;
};

// ================= 16. hard drives run out (lines 51-54) =================
export const Shot16: React.FC = () => {
  const { s } = useSec(); const spin = interpolate(s, [T(51), W(51, "ran") + 0.8], [1, 0.05], clamp); const red = s >= W(51, "ran");
  const pages = s >= W(53, "wait") - 0.2 && s < T(54); const lock = useSpr(W(54, "twenty"), 220, 11);
  const cam: K[] = [{ t: T(51) - 0.3, x: 960, y: 540, z: 1.0 }, { t: T(53) - 0.3, x: 980, y: 540, z: 1.06 }, { t: T(53) + 0.2, x: 960, y: 540, z: 1.0 }, { t: TE(54) + 0.3, x: 960, y: 540, z: 1.06 }];
  return <AbsoluteFill style={{ background: "#07070c" }}>
    <Cam keys={cam}><Stage a="#2a2030" b="#07070c" seed="s16" floor="rgba(255,59,48,0.25)" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {s < T(53) && <g transform={`translate(${s >= T(52) ? 520 : 960},560)`}><Hdd w={320} spin={spin} red={red} /></g>}
        {pages && Array.from({ length: 12 }, (_, i) => { const ph = ((s - W(53, "wait")) * 1.2 + i / 12) % 1; return <g key={i} transform={`translate(${300 + i * 120},${-80 + ph * 1200}) rotate(${ph * 300 + i * 30})`} opacity={0.85 - ph * 0.6}><Calendar top="WEEK" big={`${i + 41}`} w={120} color={R} /></g>; })}
        {s >= T(54) && <g><rect x={300} y={500} width={1320 * prog(s, T(54), 1.2, ease)} height={90} rx={20} fill="#2b3b66" stroke="#000" strokeWidth={5} />
          {["2026", "2027", "2028", "2029"].map((y, i) => s >= T(54) + i * 0.3 ? <text key={y} x={420 + i * 330} y={562} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill="#fff">{y}</text> : null)}
          {lock > 0 && <g transform={`translate(1660,545) scale(${lock})`}><rect x={-60} y={-20} width={120} height={100} rx={14} fill={G} stroke="#000" strokeWidth={6} /><path d="M-36,-20 v-30 a36,36 0 0 1 72,0 v30" stroke="#000" strokeWidth={14} fill="none" /></g>}</g>}
      </svg>
    </Cam>
    {s >= T(52) && s < T(53) && <><div style={{ position: "absolute", left: 980, top: 300 }}><Stamp text="SOLD OUT 2026" sub="WESTERN DIGITAL" t={W(52, "western")} color={R} size={70} rot={-6} /></div>
      <div style={{ position: "absolute", left: 1040, top: 560 }}><Stamp text="SOLD OUT 2026" sub="SEAGATE" t={W(52, "seagate")} color={R} size={70} rot={5} /></div></>}
    {pages && <Big x={960} y={540} t={W(53, "wait")} text="52+ WEEKS" color={R} size={170} />}
    {s >= T(54) && <Label x={960} y={300} text="WESTERN DIGITAL: DEALS UNTIL 2029" t={W(54, "western")} size={60} color={G} />}
    <Tag x={70} y={70} text="HARD DRIVES" sub="AI DATA CENTRES BOUGHT THEM OUT" t={T(51)} cps={22} color={R} size={42} />
    <Src text="Sources: The Register (Feb 2026), TrendForce via Yahoo (lead times), TweakTown (long-term deals)" t={T(52)} />
  </AbsoluteFill>;
};

// ================= 17. cold storage on flash (lines 55-59) =================
export const Shot17: React.FC = () => {
  const { s } = useSec(); const fly = (t: number) => prog(s, t, 0.8, Easing.in(Easing.quad)); const merge = interpolate(s, [W(58, "feeding") - 0.4, W(58, "feeding") + 0.5], [0, 1], { ...clamp, easing: ease });
  const crack = prog(s, W(59, "squeeze"), 0.5);
  const cam: K[] = [{ t: T(55) - 0.3, x: 960, y: 540, z: 1.0 }, { t: T(57) - 0.3, x: 900, y: 540, z: 1.08 }, { t: T(57) + 0.2, x: 960, y: 540, z: 1.0 }, { t: TE(59) + 0.3, x: 960, y: 540, z: 1.1 }];
  const icons = [{ t: W(56, "photos"), lab: "PHOTOS", c: "#ffb0c8" }, { t: W(56, "backups"), lab: "BACKUPS", c: "#9fe8ff" }, { t: W(56, "logs"), lab: "LOGS", c: "#ffe08a" }];
  return <AbsoluteFill style={{ background: "#040a12" }}>
    <Cam keys={cam} shake={[{ t: W(59, "squeeze"), amp: 18 }]}><Stage a="#123a5a" b="#040a12" seed="s17" floor="rgba(160,230,255,0.35)" dust="rgba(220,245,255,0.45)" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {s < T(57) && <g transform="translate(1250,900)"><rect x={-260} y={-700} width={520} height={700} rx={30} fill="#eef6ff" stroke="#000" strokeWidth={8} /><rect x={-230} y={-670} width={460} height={640} rx={20} fill="#bfe6ff" />
          {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${-150 + (i % 3) * 150},${-590 + Math.floor(i / 3) * 150})`} opacity={s >= T(55) + i * 0.08 ? 1 : 0}><rect x={-55} y={-55} width={110} height={110} rx={12} fill="#1a1f2a" stroke="#000" strokeWidth={4} /><rect x={-55} y={-55} width={110} height={18} fill={C} /><text y={30} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#fff">SSD</text></g>)}
          {[0, 1, 2].map((i) => { const ph = (s * 0.4 + i / 3) % 1; return <ellipse key={i} cx={-100 + i * 100} cy={-720 - ph * 120} rx={60 + ph * 40} ry={20} fill="#fff" opacity={(1 - ph) * 0.35} />; })}</g>}
        {s >= T(56) && s < T(57) && icons.map((ic, i) => { const u = fly(ic.t); return s >= ic.t ? <g key={i} transform={`translate(${300 + u * 950},${300 + i * 160 + u * 100}) scale(${1 - u * 0.6})`} opacity={1 - u * 0.8}><rect x={-90} y={-60} width={180} height={120} rx={16} fill={ic.c} stroke="#000" strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={32} fill="#111">{ic.lab}</text></g> : null; })}
        {s >= T(57) && s < T(58) && <g><At t={T(57)} x={560} y={540}><M2 w={520} id="srv" label="" glowNand={1} /></At><At t={T(57) + 0.3} x={1360} y={540}><M2 w={520} id="leo" label="" glowNand={1} /></At><text x={560} y={720} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={48} fill={C}>SERVER SSD</text><text x={1360} y={720} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={48} fill={GR}>YOUR SSD</text>
          <At t={W(57, "same")} x={960} y={540}><text textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={110} fill={G} stroke="#000" strokeWidth={8} paintOrder="stroke">=</text></At></g>}
        {s >= T(58) && [-1, 1].map((sd) => <g key={sd} transform={`translate(${960 + sd * 360 * (1 - merge)},560) rotate(${s * 160 * sd})`}>{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M0,0 m${-40 - i * 40},0 a${40 + i * 40},${40 + i * 40} 0 1 1 ${80 + i * 80},0`} stroke={sd < 0 ? R : C} strokeWidth={12 - i} fill="none" opacity={0.85 - i * 0.12} />)}</g>)}
        <Crack p={crack} />
      </svg>
    </Cam>
    {s < T(57) && <Label x={960} y={100} text="COLD STORAGE: NOW ON FLASH" t={T(55) + 0.5} size={58} color={C} />}
    {s >= T(57) && s < T(58) && <Label x={960} y={160} text="SAME NAND" t={W(57, "same")} size={70} color={G} />}
    {s >= T(58) && s < T(59) && <Label x={960} y={140} text="TWO SHORTAGES, FEEDING EACH OTHER" t={W(58, "two")} size={58} />}
    {s >= T(59) && <Big x={960} y={880} t={W(59, "squeeze")} text="THE SQUEEZE" color={R} size={130} />}
  </AbsoluteFill>;
};

// ================= 18. the factory owner's choice (lines 60-65) =================
export const Shot18: React.FC = () => {
  const { s } = useSec();
  const ep = usePose2([{ t: T(60) - 0.2, p: "idle" }, { t: W(62, "who"), p: "lookL" }, { t: W(62, "sell"), p: "lookR" }, { t: T(63), p: "present", stiff: 220 }, { t: T(64), p: "idle" }]);
  const ee = useExpr2([{ t: T(60) - 0.2, e: "neutral" }, { t: W(62, "who"), e: "focused" }, { t: T(63), e: "smirk" }]);
  const split = s >= W(61, "side") - 0.2 && s < T(63) + 0.6; const scroll = prog(s, W(64, "five") - 0.2, 1.4, ease); const auction = s >= T(65);
  const cam: K[] = [{ t: T(60) - 0.3, x: 960, y: 520, z: 1.0 }, { t: T(61) - 0.2, x: 960, y: 520, z: 1.1 }, { t: T(62) - 0.3, x: 960, y: 520, z: 1.12 }, { t: T(62) + 0.2, x: 960, y: 500, z: 1.7 }, { t: T(64) - 0.3, x: 960, y: 500, z: 1.75 }, { t: T(64) + 0.3, x: 960, y: 540, z: 1.0 }, { t: TE(65) + 0.3, x: 960, y: 540, z: 1.06 }];
  return <AbsoluteFill style={{ background: "#0a0818" }}>
    <Cam keys={cam}><Backdrop src="bg_boardroom.jpg" blur={0.8} bright={0.9} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><Character id="ex18" x={960} y={540} R={72} L={EXEC} pose={ep.pose} impact={ep.impact} expr={ee} clipY={662} rim="#9fc6ff" /></svg>
    </Cam>
    {split && <AbsoluteFill style={{ opacity: fadeWin(s, W(61, "side") - 0.2, T(63) + 0.6, 0.25) }}>
      <div style={{ position: "absolute", left: 40, top: 180, width: 560, height: 620, borderRadius: 30, background: "rgba(10,8,30,0.85)", border: `4px solid ${GR}` }} />
      <div style={{ position: "absolute", left: 1320, top: 180, width: 560, height: 620, borderRadius: 30, background: "rgba(10,8,30,0.85)", border: `4px solid ${C}` }} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <Character id="leo18" x={320} y={560} R={95} L={LEO} pose={{ ls: 14, le: -10, rs: 70, re: -100, rh: "open", lookX: 0.6 }} expr={{ e: "happy", at: W(61, "gamer") }} />
        {[0, 1, 2].map((i) => <At key={i} t={W(61, "cheap") + i * 0.1} x={440 + i * 30} y={500 - i * 20}><Coin r={26} /></At>)}
        <At t={W(61, "cloud")} x={1600} y={520}><path d="M-150,120 C-160,0 -120,-80 -40,-90 L140,-90 C180,-90 180,-40 140,-40 L40,-40 L160,-40 C200,-40 200,10 160,10 L60,10 L150,10 C190,10 190,60 150,60 L-10,120 Z" fill="#c9d4f0" stroke="#000" strokeWidth={6} /><g transform="translate(40,-150) scale(0.42)"><Scroll w={600} years={["2026", "2027", "2028"]} /></g></At>
      </svg>
      <Label x={320} y={720} text="A GAMER · 1 TB" t={W(61, "gamer")} size={44} color={GR} />
      <Label x={1600} y={720} text="A CLOUD GIANT · MILLIONS OF TB" t={W(61, "cloud")} size={40} color={C} />
    </AbsoluteFill>}
    {s >= T(63) && s < T(64) + 0.3 && <div style={{ position: "absolute", left: 560, width: 800, top: 120, textAlign: "center" }}><Stamp text="PRIORITY: AI" t={T(63)} color={R} size={90} rot={-6} /></div>}
    {s >= W(64, "five") - 0.2 && !auction && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform="translate(960,230)"><Scroll w={1500} open={scroll} years={["2026", "2027", "2028", "2029", "2030"]} /></g></svg>}
    {s >= T(64) && !auction && <Label x={960} y={390} text="5-YEAR SUPPLY DEALS" t={W(64, "five")} size={56} color={G} />}
    {s >= T(64) && s < W(64, "five") - 0.2 && <Label x={960} y={160} text="THEY BUY EARLIER" t={W(64, "earlier")} size={64} color={C} />}
    {auction && <svg width={1920} height={1080} style={{ position: "absolute" }}><rect x={760} y={760} width={400} height={60} fill="#5a3a24" stroke="#000" strokeWidth={5} />
      {[0, 1, 2].map((i) => <At key={i} t={T(65) + i * 0.15} x={860 + i * 100} y={730}><NandChip w={80} glow={0.8} label="" /></At>)}
      <At t={W(65, "auctioned") - 0.1} x={1340} y={560} rot={-30}><rect x={-30} y={-110} width={60} height={220} rx={10} fill="#7a4a24" stroke="#000" strokeWidth={5} /><rect x={-90} y={-160} width={180} height={80} rx={20} fill="#5a3418" stroke="#000" strokeWidth={6} /></At>
      {[0, 1, 2].map((i) => <At key={i} t={W(65, "auctioned") + 0.3 + i * 0.25} x={600 - i * 10} y={600 - i * 120} rot={-8}><PriceTag price={["$90", "$180", "$400"][i]} w={260} color={i === 2 ? R : "#fff6ea"} /></At>)}</svg>}
    {auction && <Label x={960} y={140} text="WHAT'S LEFT GOES TO THE HIGHEST BIDDER" t={W(65, "auctioned")} size={54} />}
    <Src text="Source: TweakTown (5-year HDD and SSD supply agreements)" t={T(64)} />
  </AbsoluteFill>;
};

// ================= 19. the evidence wall (lines 66-75) =================
const SX = (i: number) => 960 + i * 1500;
export const Shot19: React.FC = () => {
  const { s } = useSec(); const st = [T(66), T(67), T(68), T(69), T(71), T(72), T(73), T(74), T(75)];
  const keys: K[] = [{ t: T(66) - 0.3, x: SX(0), y: 540, z: 1.0 }]; st.forEach((t, i) => { if (i > 0) { keys.push({ t: t - 0.5, x: SX(i - 1) + 30, y: 540, z: 1.04 }); keys.push({ t: t + 0.05, x: SX(i), y: 540, z: 1.0 }); } }); keys.push({ t: TE(75) + 0.3, x: SX(8) + 30, y: 540, z: 1.05 });
  const tFz = W(74, "hundred") + 0.55; keys.splice(keys.length - 1, 0, { t: tFz - 0.6, x: SX(7) + 20, y: 540, z: 1.04 }, { t: tFz, x: SX(7) + 210, y: 335, z: 1.9 }, { t: tFz + 1.0, x: SX(7) + 210, y: 335, z: 1.92 });
  keys.sort((a, b) => a.t - b.t);
  const kgs = countTo(s, W(66, "two"), 0.8, 0, 246); const p8 = countTo(s, W(73, "around") - 0.1, 0.9, 999, 2573); const line = prog(s, W(74, "thirty") - 0.1, W(74, "hundred") - W(74, "thirty") + 0.6, Easing.inOut(Easing.cubic));
  const fall = prog(s, W(69, "suspended"), 0.8, Easing.in(Easing.quad)); const tilt = interpolate(s, [W(73, "high") - 0.2, W(73, "high") + 0.5], [0, 14], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return <AbsoluteFill style={{ background: "#08060c" }}>
    <Cam keys={keys}>
      <div style={{ position: "absolute", left: -1000, top: -600, width: 16000, height: 2300, background: "linear-gradient(#1a1222, #0a0810)" }} />
      <div style={{ position: "absolute", left: -1000, top: 860, width: 16000, height: 600, background: "linear-gradient(#2a1a10, #0a0604)", borderTop: "4px solid #4a3020" }} />
      <svg width={14000} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={SX(i) - 620} y={150} width={1240} height={700} rx={20} fill="rgba(255,255,255,0.03)" stroke="rgba(255,194,61,0.25)" strokeWidth={4} /><circle cx={SX(i)} cy={170} r={12} fill={R} /></g>)}
        {/* 0 Kingston */}<At t={T(66)} x={SX(0) - 280} y={520}><circle r={200} fill="#2b2f3d" stroke="#000" strokeWidth={8} />{Array.from({ length: 40 }, (_, i) => <rect key={i} x={-160 + (i % 8) * 40} y={-100 + Math.floor(i / 8) * 40} width={34} height={34} fill={G} opacity={0.5} />)}<circle r={200} fill="none" stroke={G} strokeWidth={6} /></At>
        {/* 1 Phison */}<At t={T(67)} x={SX(1) - 250} y={520}><rect x={-160} y={-160} width={320} height={320} rx={24} fill="#1b1e26" stroke={C} strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={56} fill={C}>CTRL</text></At>
        {/* 2 gravestone */}<At t={W(68, "era")} x={SX(2) + 280} y={760}><path d="M-170,0 V-330 A170,170 0 0 1 170,-330 V0 Z" fill="#7d8494" stroke="#000" strokeWidth={8} /><text y={-380} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill="#2a2f3a">R.I.P.</text><text y={-280} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#1a1d24">THE CHEAP</text><text y={-230} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#1a1d24">1TB SSD</text><rect x={-220} y={0} width={440} height={30} fill="#3a5a2a" /></At>
        {/* 3 PNY banner */}<g transform={`translate(${SX(3)},${300 + fall * 520}) rotate(${fall * 30})`} opacity={s >= T(69) ? 1 : 0}><rect x={-400} y={-80} width={800} height={160} rx={10} fill={R} stroke="#000" strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={80} fill="#fff">BLACK FRIDAY SALE</text></g>
        {s >= T(70) && [0, 1, 2].map((i) => <At key={i} t={T(70) + 0.3 + i * 0.4} x={SX(3) - 300 + i * 300} y={760}><text textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={44} fill="#8a8a8a">chirp…</text></At>)}
        {/* 4 Crucial box → server */}<g opacity={s >= T(71) ? 1 : 0}><g transform={`translate(${SX(4) - 300},540)`} opacity={1 - prog(s, W(71, "data") - 0.2, 0.6)}><rect x={-150} y={-200} width={300} height={400} rx={14} fill="#2a5bd8" stroke="#000" strokeWidth={7} /><text y={-90} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill="#fff">CRUCIAL</text><text y={-40} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={34} fill="#cfe0ff">RAM · SSD</text></g>
          {s >= W(71, "data") - 0.2 && <path d={`M${SX(4) - 120},540 L${SX(4) + 160},540`} stroke={C} strokeWidth={14} markerEnd="" style={{ filter: `drop-shadow(0 0 8px ${C})` }} />}<At t={W(71, "data")} x={SX(4) + 330} y={820}><Rack w={240} h={520} seed="r19" /></At></g>
        {/* 5 tags multiply */}{s >= T(72) && Array.from({ length: 6 }, (_, i) => <At key={i} t={W(72, "raised") + i * 0.12} x={SX(5) - 380 + (i % 3) * 260} y={420 + Math.floor(i / 3) * 220} rot={-8 + i * 3}><PriceTag price={i < 3 ? "$" : "$$$"} w={220} color={i < 3 ? "#fff6ea" : R} /></At>)}
        {/* 6 8TB vs PC scale */}<g opacity={s >= T(73) ? 1 : 0} transform={`translate(${SX(6)},640)`}><path d="M-30,220 L30,220 L10,0 L-10,0 Z" fill="#9aa3b5" stroke="#000" strokeWidth={5} /><g transform={`rotate(${-tilt})`}><rect x={-460} y={-10} width={920} height={20} rx={8} fill="#c9d1e0" stroke="#000" strokeWidth={5} />
          <g transform="translate(-360,-10)"><rect x={-90} y={-250} width={180} height={250} rx={12} fill="#1a1f2a" stroke={C} strokeWidth={6} /><text y={-110} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill="#fff">8TB</text></g>
          <g transform="translate(360,-10)"><rect x={-130} y={-300} width={260} height={300} rx={14} fill="#22262f" stroke="#000" strokeWidth={6} /><circle cx={0} cy={-200} r={60} fill="none" stroke={V2} strokeWidth={8} /><circle cx={0} cy={-80} r={40} fill="none" stroke={GR} strokeWidth={8} /><text y={40} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#fff">GAMING PC</text></g></g></g>
        {/* 7 factory price chart */}<g opacity={s >= T(74) ? 1 : 0} transform={`translate(${SX(7) - 520},800)`}><line x1={0} y1={0} x2={1040} y2={0} stroke="#555" strokeWidth={4} /><line x1={0} y1={0} x2={0} y2={-560} stroke="#555" strokeWidth={4} />
          <text x={40} y={50} fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#cfd8ff">Q3 2025</text><text x={1000} y={50} textAnchor="end" fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#cfd8ff">Q3 2026</text>
          <path d={`M60,${-33 * 3.4} L${60 + 840 * line},${-(33 + (134 - 33) * Math.pow(line, 1.6)) * 3.4}`} stroke={R} strokeWidth={12} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${R})` }} />
          <circle cx={60} cy={-33 * 3.4} r={14} fill="#fff" /><text x={90} y={-33 * 3.4 - 26} fontFamily={S.bold} fontWeight={900} fontSize={56} fill="#fff">$33</text>
          {line >= 1 && <g><circle cx={900} cy={-134 * 3.4} r={16} fill="#fff" stroke={R} strokeWidth={5} /><text x={830} y={-134 * 3.4 + 16} textAnchor="end" fontFamily={S.bold} fontWeight={900} fontSize={80} fill={R}>$134</text></g>}</g>
        {s >= T(74) && <RingBox x={SX(7) - 520 + 830 - 205} y={800 - 134 * 3.4 - 50} w={205} h={74} t={tFz} pad={8} color="#fff" sw={6} />}
        {/* 8 press clipping */}<At t={W(75, "reports")} x={SX(8)} y={520} rot={-3}><rect x={-460} y={-260} width={920} height={520} fill="#efe9da" stroke="#000" strokeWidth={6} /><text x={-410} y={-170} fontFamily={S.bold} fontWeight={900} fontSize={58} fill="#111">NAND OUTPUT CUTS</text><rect x={-410} y={-140} width={820} height={6} fill="#111" />
          <text x={-410} y={-60} fontFamily={S.bold} fontWeight={800} fontSize={44} fill="#333">SAMSUNG  −4.5%</text><text x={-410} y={10} fontFamily={S.bold} fontWeight={800} fontSize={44} fill="#333">SK HYNIX  −10.5%</text>
          {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-410} y={60 + i * 40} width={820 - i * 120} height={16} fill="#bbb" />)}</At>
      </svg>
      <Big x={SX(0) + 300} y={480} t={W(66, "two")} text={`+${Math.round(kgs)}%`} color={R} size={150} />
      <Label x={SX(0)} y={200} text="KINGSTON: NAND COST vs EARLY 2025" t={T(66)} size={46} />
      {s >= W(67, "sold") && <div style={{ position: "absolute", left: SX(1) + 60, top: 380 }}><Stamp text="SOLD OUT" sub="ALL OF 2026" t={W(67, "sold")} color={R} size={90} rot={-8} /></div>}
      <Label x={SX(1)} y={200} text="PHISON: NAND PRICES MORE THAN DOUBLED" t={W(67, "doubled") - 0.3} size={44} />
      <Label x={SX(2) - 260} y={300} text={"KIOXIA: \"THE ERA OF THE CHEAP"} t={W(68, "bluntly")} size={44} color={G} />
      <Label x={SX(2) - 260} y={360} text={"1TB SSD IS OVER\""} t={W(68, "bluntly") + 0.4} size={44} color={G} />
      <Label x={SX(3)} y={200} text="PNY · BLACK FRIDAY 2025: DEALS SUSPENDED" t={W(69, "last")} size={46} />
      <Label x={SX(4)} y={200} text="MICRON CLOSES CRUCIAL (DEC 2025)" t={W(71, "micron")} size={46} />
      <Big x={SX(5)} y={280} t={W(72, "two")} text="UP TO ×2.8" color={R} size={130} />
      <Big x={SX(6)} y={250} t={W(73, "thousand") - 0.2} text={money(s < W(73, "around") - 0.1 ? 999 : p8)} color={s < W(73, "around") ? "#fff" : R} size={120} />
      <Label x={SX(6)} y={360} text="SANDISK WD BLACK 8TB" t={T(73)} size={44} />
      <Label x={SX(7)} y={190} text="FACTORY PRICE · 256GB SSD" t={T(74)} size={50} color={G} />
      <Label x={SX(8)} y={150} text="REPORTED (KOREAN PRESS)" t={W(75, "reports")} size={46} color="#ffd9a0" />
    </Cam>
    <FreezeLook t={tFz} t2={tFz + 0.9} />
    <Src text="Sources: Kingston (PC Gamer), Phison & Kioxia (Tom's Hardware), PNY (Tom's Hardware), Micron (TechRadar), Sandisk (Tom's Hardware, ixbt), Notebookcheck, Chosun Biz via Notebookcheck" t={T(66) + 1} />
  </AbsoluteFill>;
};
const V2 = "#9b6bff";
