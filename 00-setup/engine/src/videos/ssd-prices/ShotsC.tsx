// ssd-prices shots 20-23 (lines 76-111) + main composition
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile } from "remotion";
import { Cam, clamp, Finish, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { At, AtH, Backdrop, Big, C, Calendar, Clock, Coin, Console, DUR, EXEC, ANA, RAJ, fadeWin, G, Gpu, GR, Label, Laptop, LEO, M2, NandChip, Phone, PriceTag, R, Rack, slam, Src, Stage, T, TE, W } from "./kit";
import { Room, Shot1, Shot2, Shot3, Shot4, Shot5, Shot6, Shot7, Shot8, Shot9, Shot10, Shot11 } from "./ShotsA";
import { Shot12, Shot13, Shot14, Shot15, Shot16, Shot17, Shot18, Shot19 } from "./ShotsB";

// ================= 20. Black Friday 2026 in the store (lines 76-86) =================
export const Shot20: React.FC = () => {
  const { s, f } = useSec();
  const lp = usePose2([{ t: T(83) - 0.2, p: "idle" }, { t: W(83, "new"), p: "slumpS", stiff: 100 }, { t: T(84), p: "idle" }, { t: T(85), p: "recoil", stiff: 240 }, { t: T(85) + 0.8, p: "idle" }]);
  const le = useExpr2([{ t: T(83) - 0.2, e: "neutral" }, { t: W(83, "new"), e: "sad" }, { t: T(84), e: "focused" }, { t: T(85), e: "shock" }, { t: T(86), e: "worried" }]);
  const tip = interpolate(s, [W(84, "three") - 0.1, W(84, "three") + 0.5], [0, -16], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const ruler = prog(s, W(81, "starts") - 0.2, 1.0, Easing.inOut(Easing.cubic));
  const cam: K[] = [{ t: T(76) - 0.3, x: 960, y: 540, z: 1.0 }, { t: T(79) - 0.3, x: 970, y: 540, z: 1.06 }, { t: T(79) + 0.5, x: 1420, y: 420, z: 1.55 }, { t: T(83) - 0.4, x: 1430, y: 420, z: 1.6 }, { t: T(83) + 0.2, x: 960, y: 540, z: 1.0 }, { t: TE(86) + 0.3, x: 960, y: 540, z: 1.05 }];
  const zoomed = s >= T(79) + 0.3 && s < T(83) - 0.2;
  return <AbsoluteFill style={{ background: "#120808" }}>
    <Cam keys={cam}><Backdrop src="bg_store.jpg" bright={s >= T(83) ? 0.6 : 0.95} /><div style={{ opacity: fadeWin(s, T(79) + 0.1, T(83) - 0.1, 0.4) }}><Backdrop src="bg_store.jpg" blur={3} bright={0.95} /></div></Cam>
    {s < T(79) && <>
      {s >= T(77) && <AtH t={W(77, "adobe")} x={1480} y={300}><div style={{ width: 640, padding: "26px 34px", borderRadius: 24, background: "rgba(8,8,16,0.88)", border: `4px solid ${C}`, fontFamily: S.bold, color: "#fff" }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: C }}>ADOBE FORECAST · 2026</div><div style={{ fontSize: 96, fontWeight: 900, lineHeight: 1 }}>~30%</div><div style={{ fontFamily: S.hand, fontSize: 40 }}>peak electronics discount</div></div></AtH>}
      {s >= T(78) && <Big x={520} y={420} t={W(78, "thirty")} text="-30%" color={R} size={200 + Math.sin(f / 3) * 6} />}
      {s >= W(78, "countdown") && <AtH t={W(78, "countdown")} x={520} y={680}><div style={{ padding: "16px 30px", borderRadius: 16, background: "#000", border: `4px solid ${R}`, fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: R, letterSpacing: 6 }}>{`02:1${3 - Math.floor((s % 40) / 10)}:${String(59 - Math.floor(s % 60)).padStart(2, "0")}`}</div></AtH>}
      <Label x={960} y={90} text="BLACK FRIDAY 2026" t={T(76)} size={70} color={R} />
    </>}
    {zoomed && <>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <At t={W(80, "list") - 0.2} t2={T(81) + 0.2} x={760} y={460} s={1.6} rot={-6}><PriceTag price="$639.99" w={420} strike sub="LIST PRICE" /></At>
        <At t={W(80, "two")} t2={T(81) + 0.2} x={1300} y={640} s={1.4} rot={5}><PriceTag price="$384.99" w={420} color={G} sub="$255 OFF!" /></At>
        {s >= T(81) && s < T(82) && <g><text x={960} y={120} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={60} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">THE DISCOUNT IS REAL…</text><rect x={300} y={140} width={1320} height={800} rx={30} fill="rgba(8,8,16,0.88)" stroke={G} strokeWidth={4} opacity={prog(s, T(81), 0.3)} />
          <line x1={760} y1={860} x2={760} y2={860 - 640 * ruler} stroke="#ffd36a" strokeWidth={50} />{Array.from({ length: Math.floor(26 * ruler) }, (_, i) => <line key={i} x1={735} y1={860 - i * 24.6} x2={i % 5 ? 750 : 770} y2={860 - i * 24.6} stroke="#000" strokeWidth={3} />)}
          <g opacity={prog(s, W(81, "starts"), 0.3)}><line x1={700} y1={860 - 149} x2={1500} y2={860 - 149} stroke={GR} strokeWidth={6} strokeDasharray="14 10" /><text x={820} y={860 - 165} fontFamily={S.bold} fontWeight={900} fontSize={50} fill={GR}>$149 · THE REAL BASELINE (NOV 2024)</text></g>
          {ruler > 0.95 && <g><line x1={700} y1={860 - 640} x2={1500} y2={860 - 640} stroke={R} strokeWidth={6} strokeDasharray="14 10" /><text x={820} y={860 - 656} fontFamily={S.bold} fontWeight={900} fontSize={50} fill={R}>$639.99 · TODAY'S LIST PRICE</text></g>}</g>}
        {s >= T(82) && Array.from({ length: 8 }, (_, i) => { const cheap = i === 5; return <At key={i} t={T(82) + i * 0.08} x={420 + (i % 4) * 360} y={360 + Math.floor(i / 4) * 300} rot={-6 + (i * 5) % 12} s={cheap && s >= W(82, "around") ? 1.25 : 1}>
          <PriceTag price={["$399", "$349", "$429", "$319", "$459", "$279.99", "$389", "$339"][i]} w={300} color={cheap && s >= W(82, "around") ? G : "#fff6ea"} sub="2TB SSD" /></At>; })}
      </svg>
      {s >= T(82) && <Label x={960} y={70} text="CHEAPEST 2TB BEFORE BLACK FRIDAY: ~$280" t={W(82, "around")} size={52} color={G} />}
      {s >= T(80) && s < T(81) && <Label x={960} y={80} text="DISCOUNT FROM WHAT?" t={W(80, "list")} size={60} />}
    </>}
    {s >= T(83) && <>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <Character id="leo20" x={430} y={700} R={130} L={LEO} pose={lp.pose} impact={lp.impact} expr={le} sweat={s >= T(85)} />
        {s >= T(84) && s < T(86) && <g transform="translate(1250,640)"><path d="M-30,260 L30,260 L10,0 L-10,0 Z" fill="#9aa3b5" stroke="#000" strokeWidth={5} /><g transform={`rotate(${tip})`}><rect x={-420} y={-10} width={840} height={20} rx={8} fill="#c9d1e0" stroke="#000" strokeWidth={5} />
          <At t={T(84)} x={-300} y={-160} float={0}><Console w={230} /></At>{s >= W(84, "eight") && <At t={W(84, "eight")} x={300} y={-60} float={0}><M2 w={240} id="ps" label="8TB" /></At>}</g></g>}
        {s >= T(86) && [{ t: W(86, "consoles"), x: 900, C: Console }, { t: W(86, "laptops"), x: 1300, C: Laptop }, { t: W(86, "phones"), x: 1640, C: Phone }].map((d, i) =>
          <At key={i} t={d.t} x={d.x} y={560}>{i === 0 ? <g><Console w={230} /><rect x={-40} y={-30} width={80} height={56} rx={6} fill="#15161c" stroke={G} strokeWidth={4} opacity={prog(s, d.t + 0.3, 0.3)} style={{ filter: `drop-shadow(0 0 12px ${G})` }} /></g> : i === 1 ? <Laptop w={330} xray={prog(s, d.t + 0.3, 0.3)} /> : <Phone w={120} xray={prog(s, d.t + 0.3, 0.3)} />}</At>)}
      </svg>
      {s >= T(84) && s < T(86) && <Big x={1320} y={260} t={W(84, "three")} text="×3 THE PS5 PRO" color={R} size={90} />}
      {s >= T(84) && s < T(86) && <Label x={1250} y={950} text="SANDISK 8TB PS5 SSD vs THE CONSOLE (ENGADGET)" t={W(84, "sandisk")} size={40} />}
      {s >= T(86) && <Label x={1270} y={180} text="THE SAME NAND, INSIDE EVERYTHING" t={W(86, "same")} size={56} color={G} />}
      {s >= W(86, "less") && <Label x={1270} y={830} text="SOME LAPTOPS: LESS STORAGE, SAME PRICE" t={W(86, "less")} size={44} />}
    </>}
    <Src text="Sources: Adobe (forecast, Sep 2026), Yahoo deals (Black Friday 2026), TechFuel (Nov 20 2026), Tom's Hardware (Nov 2024), Engadget" t={T(77)} />
  </AbsoluteFill>;
};

// ================= 21. when does it end? (lines 87-99) =================
const Arrow: React.FC<{ up: boolean; color: string }> = ({ up, color }) => <g transform={up ? "" : "scale(1,-1)"}><path d="M-40,60 L-40,-10 L-80,-10 L0,-90 L80,-10 L40,-10 L40,60 Z" fill={color} stroke="#000" strokeWidth={6} style={{ filter: `drop-shadow(0 0 14px ${color})` }} /></g>;
const Ball: React.FC<{ cracked?: boolean }> = ({ cracked }) => { const { s } = useSec(); return <g><path d="M-70,90 L70,90 L50,60 L-50,60 Z" fill="#6a4a2a" stroke="#000" strokeWidth={5} /><circle r={80} fill="rgba(160,140,255,0.35)" stroke="#d8ccff" strokeWidth={5} />
  <circle r={60} fill="rgba(255,255,255,0.15)" style={{ filter: "blur(6px)" }} transform={`translate(${Math.sin(s * 2) * 14},${Math.cos(s * 1.6) * 10})`} />{cracked && <path d="M-30,-70 L-6,-20 L-36,10 L4,50" stroke="#fff" strokeWidth={5} fill="none" />}</g>; };
const ZA = 960, ZB = 3300, ZC = 5700;
export const Shot21: React.FC = () => {
  const { s } = useSec();
  const ep = usePose2([{ t: T(88) - 0.2, p: "idle" }, { t: W(88, "making"), p: "hold" }, { t: W(88, "best"), p: "shrug", stiff: 200 }]); const ee = useExpr2([{ t: T(88), e: "happy" }, { t: W(88, "best"), e: "smirk" }]);
  const lp = usePose2([{ t: T(89) - 0.2, p: "hold" }, { t: T(90), p: "idle" }, { t: W(99, "cools"), p: "cheer", stiff: 200 }]); const lx = useExpr2([{ t: T(89) - 0.2, e: "sad" }, { t: W(99, "cools"), e: "happy" }]);
  const ap = usePose2([{ t: T(90), p: "idle" }, { t: W(91, "trendforce"), p: "present" }, { t: T(93) + 1, p: "idle" }]); const rp = usePose2([{ t: T(90), p: "idle" }, { t: W(94, "phison"), p: "present" }, { t: T(96), p: "shrug" }]);
  const dom = (i: number) => interpolate(s, [W(93, "spreads") + i * 0.12, W(93, "spreads") + i * 0.12 + 0.3], [0, 80], clamp);
  const cam: K[] = [{ t: T(87) - 0.3, x: ZA, y: 540, z: 1.0 }, { t: T(90) - 0.4, x: ZA + 20, y: 540, z: 1.04 }, { t: T(90) + 0.3, x: ZB, y: 540, z: 1.0 }, { t: T(91) - 0.2, x: ZB, y: 540, z: 1.0 }, { t: T(91) + 0.4, x: ZB - 420, y: 520, z: 1.35 }, { t: T(93) - 0.3, x: ZB - 410, y: 520, z: 1.38 },
    { t: T(93) + 0.3, x: ZB, y: 600, z: 1.0 }, { t: T(94) - 0.3, x: ZB, y: 600, z: 1.02 }, { t: T(94) + 0.4, x: ZB + 420, y: 520, z: 1.35 }, { t: T(96) - 0.3, x: ZB + 410, y: 520, z: 1.38 }, { t: T(96) + 0.3, x: ZB, y: 540, z: 1.0 }, { t: T(97) - 0.4, x: ZB + 20, y: 540, z: 1.03 }, { t: T(97) + 0.3, x: ZC, y: 540, z: 1.0 }, { t: TE(99) + 0.3, x: ZC + 30, y: 540, z: 1.06 }];
  return <AbsoluteFill style={{ background: "#07060f" }}>
    <Cam keys={cam}><Stage a="#241a4d" b="#07060f" w={7000} seed="s21" floor="rgba(155,107,255,0.3)" />
      <svg width={7000} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {/* zone A */}
        {s < T(88) - 0.2 && <At t={T(87)} t2={T(88) - 0.2} x={ZA} y={560}><Clock r={190} /></At>}
        {s >= T(88) - 0.2 && s < T(89) && <g><Character id="ex21" x={ZA - 100} y={560} R={110} L={EXEC} pose={ep.pose} impact={ep.impact} expr={ee} />{Array.from({ length: 6 }, (_, i) => <At key={i} t={W(88, "making") + i * 0.1} x={ZA + 160 + (i % 3) * 60} y={720 - Math.floor(i / 3) * 40}><Coin r={30} /></At>)}</g>}
        {s >= T(89) - 0.2 && s < T(90) && <g><Character id="leo21a" x={ZA - 60} y={560} R={110} L={LEO} pose={lp.pose} impact={lp.impact} expr={lx} />
          <At t={W(89, "paying")} x={ZA + 190} y={640}><rect x={-90} y={-60} width={180} height={120} rx={16} fill="#6a4020" stroke="#000" strokeWidth={6} /><rect x={-90} y={-60} width={180} height={50} rx={16} fill="#8a5a30" stroke="#000" strokeWidth={5} /></At>
          {s >= W(89, "paying") + 0.3 && <g transform={`translate(${ZA + 190 + (s - W(89, "paying")) * 60},${560 - (s - W(89, "paying")) * 140})`}><ellipse rx={8} ry={14} fill="#8a8070" /><ellipse cx={-14} rx={14} ry={8} fill="#cfc6b0" transform={`rotate(${Math.sin(s * 30) * 30})`} /><ellipse cx={14} rx={14} ry={8} fill="#cfc6b0" transform={`rotate(${-Math.sin(s * 30) * 30})`} /></g>}</g>}
        {/* zone B: two forecasts */}
        <rect x={ZB - 6} y={150} width={12} height={760} fill="#fff" opacity={0.25} />
        <Character id="ana21" x={ZB - 620} y={560} R={100} L={ANA} pose={ap.pose} impact={ap.impact} expr={{ e: "focused", at: T(90) }} />
        <g transform={`translate(${ZB + 620},0) scale(-1,1)`}><Character id="raj21" x={0} y={560} R={100} L={RAJ} pose={rp.pose} impact={rp.impact} expr={{ e: s >= T(96) ? "worried" : "focused", at: T(90) }} /></g>
        <At t={W(91, "second")} t2={T(96)} x={ZB - 300} y={470}><Calendar top="RELIEF?" big="Q2 2027" w={260} color={GR} /></At><At t={W(91, "second") + 0.2} t2={T(96)} x={ZB - 300} y={760}><Arrow up={false} color={GR} /></At>
        {s >= T(92) && s < T(93) && [{ t: W(92, "short"), lab: "SHORT ON GPUs" }, { t: W(92, "inventory"), lab: "HIGH INVENTORY" }, { t: W(92, "money"), lab: "WEAK AI MONEY" }].map((d, i) => <At key={i} t={d.t} x={ZB - 40} y={330 + i * 130}><rect x={-100} y={-50} width={200} height={100} rx={16} fill="rgba(8,8,16,0.9)" stroke={GR} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={26} fill="#fff">{d.lab}</text></At>)}
        {s >= T(93) && s < T(94) + 0.4 && <g>{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${ZB - 600 + i * 150},880) rotate(${dom(i)})`}><rect x={-22} y={-140} width={44} height={140} rx={6} fill={i < 4 ? "#ffb0a0" : "#a0c8ff"} stroke="#000" strokeWidth={5} /></g>)}
          <text x={ZB - 600} y={950} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#ffb0a0">CHINA CLOUD</text><text x={ZB + 600} y={950} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#a0c8ff">US CLOUD?</text></g>}
        <At t={W(94, "four")} t2={T(96)} x={ZB + 300} y={470}><Calendar top="CATCH-UP?" big="~2030" w={260} color={R} /></At><At t={W(94, "four") + 0.2} t2={T(96)} x={ZB + 300} y={760}><Arrow up color={R} /></At>
        {s >= T(95) && s < T(96) && <At t={W(95, "factories")} x={ZB + 780} y={300} rot={-6}><rect x={-160} y={-80} width={320} height={160} fill="#ffcf2a" stroke="#000" strokeWidth={8} /><text y={22} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={58} fill="#000">ON HOLD</text></At>}
        {s >= T(96) && s < T(97) && <g><At t={T(96)} x={ZB - 140} y={300}><Ball /></At><At t={T(96) + 0.25} x={ZB + 140} y={300}><Ball cracked /></At></g>}
        {/* zone C */}
        {s >= T(98) && <g transform={`translate(${ZC},470)`} opacity={prog(s, W(98, "cycles") - 0.3, 0.4)}><g transform={`rotate(${(s - T(98)) * 40})`}><path d="M-220,0 A220,220 0 0 1 220,0" stroke={GR} strokeWidth={30} fill="none" /><path d="M220,0 A220,220 0 0 1 -220,0" stroke={R} strokeWidth={30} fill="none" /><path d="M220,-30 l30,60 l-60,0 Z" fill={GR} /><path d="M-220,30 l-30,-60 l60,0 Z" fill={R} /></g>
          <text y={-30} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill={GR}>BOOM</text><text y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill={R}>BUST</text></g>}
        {s >= W(99, "cools") - 0.3 && <g><path d={`M${ZC - 700},400 Q${ZC - 400},300 ${ZC - 300},560 T${ZC - 60},${600 + 160 * prog(s, W(99, "cools"), 0.8)}`} stroke={GR} strokeWidth={10} fill="none" style={{ filter: `drop-shadow(0 0 10px ${GR})` }} />
          <Character id="leo21b" x={ZC + 520} y={600} R={110} L={LEO} pose={lp.pose} impact={lp.impact} expr={lx} /></g>}
      </svg>
      <Label x={ZB - 620} y={150} text="FORECAST A: TRENDFORCE" t={T(90)} size={44} color={GR} />
      <Label x={ZB + 620} y={150} text="FORECAST B: PHISON" t={T(90) + 0.3} size={44} color={R} />
      {s >= T(96) && s < T(97) && <Label x={ZB} y={560} text="BOTH ARE FORECASTS" t={T(96)} size={64} />}
    </Cam>
    {s < T(88) && <HandText x={960} y={170} text="When do prices come back down?" t={T(87)} wps={4} size={70} align="center" glow={G} />}
    {s >= T(88) && s < T(89) && <Label x={960} y={130} text="CHIP MAKERS: PROFITABLE AGAIN" t={W(88, "making")} size={56} color={G} />}
    {s >= T(97) && s < T(98) && <><Big x={960} y={420} t={W(97, "fifteen")} text="+15–20%" color={R} size={170} /><Label x={960} y={580} text="FACTORY NAND PRICES · Q4 2026 (TRENDFORCE)" t={W(97, "fifteen") + 0.3} size={46} /></>}
    {s >= T(99) && <Label x={960} y={130} text="IF AI SPENDING COOLS, FACTORIES NEED YOU AGAIN" t={W(99, "cools")} size={50} color={GR} />}
    <Src text="Sources: TrendForce / Evertiq (Nov 19 2026, forecast), Phison CEO via PC Gamer (forecast), TrendForce Q4 2026 contract forecast" t={T(91)} />
  </AbsoluteFill>;
};

// ================= 22. what you can do (lines 100-105) =================
const TIPS = ["Ignore the crossed-out price", "Buy the size you need", "Mid-range is plenty for games", "Reuse your old drive", "Wait if you can"];
export const Shot22: React.FC = () => {
  const { s, f } = useSec(); const cur = [101, 102, 103, 104, 105].filter((k) => s >= T(k) - 0.1).length - 1;
  return <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Cam keys={[{ t: T(100) - 0.3, x: 960, y: 540, z: 1.0 }, { t: TE(105) + 0.3, x: 960, y: 540, z: 1.05 }]}>
      <div style={{ position: "absolute", left: 100, top: 90, width: 900, height: 900, borderRadius: 20, background: "repeating-linear-gradient(#f6f1e4 0 58px, #d9e4f2 58px 60px)", boxShadow: "0 20px 60px rgba(0,0,0,0.6)", transform: "rotate(-1.5deg)" }}>
        <div style={{ position: "absolute", left: 60, top: 30, fontFamily: S.hand, fontWeight: 700, fontSize: 62, color: "#c0392b" }}>How to stop overpaying</div>
        {TIPS.map((t, i) => s >= T(101 + i) - 0.1 ? <div key={i} style={{ position: "absolute", left: 60, top: 170 + i * 140, fontFamily: S.hand, fontWeight: 700, fontSize: 52, color: "#1a1a2a", opacity: prog(s, T(101 + i) - 0.1, 0.2) }}>
          <span style={{ color: i === cur ? "#c0392b" : GR.replace("#76ff3a", "#2e8b3a"), marginRight: 18 }}>{i < cur ? "✓" : `${i + 1}.`}</span>{t}</div> : null)}
      </div>
      <div style={{ position: "absolute", left: 1080, top: 140, width: 760, height: 800, borderRadius: 30, background: "radial-gradient(ellipse at 50% 40%, #1d2a4a, #0b0d14)", border: "4px solid rgba(71,215,255,0.4)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {s < T(101) - 0.1 && <At t={T(100)} x={1460} y={540}><PriceTag price="$$$" w={360} color={R} /></At>}
        {cur === 0 && <At t={T(101)} x={1460} y={560}><Phone w={190} /><path d="M-60,40 L-30,10 L0,30 L30,-40 L60,-60" stroke={GR} strokeWidth={8} fill="none" transform="translate(0,-60)" /><circle cx={-30} cy={-50} r={10} fill={GR} /><text y={260} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#fff">price history</text></At>}
        {cur === 1 && <g><At t={T(102)} x={1300} y={540}><M2 w={260} id="t1" label="1TB" /></At><At t={T(102) + 0.2} x={1620} y={540}><M2 w={260} id="t2" label="2TB" /></At>
          <rect x={1210} y={660} width={180} height={30} rx={8} fill="#333" /><rect x={1210} y={660} width={170} height={30} rx={8} fill={GR} /><rect x={1530} y={660} width={180} height={30} rx={8} fill="#333" /><rect x={1530} y={660} width={40} height={30} rx={8} fill={R} />
          <text x={1300} y={740} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={34} fill={GR}>FULL</text><text x={1620} y={740} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={34} fill={R}>MOSTLY EMPTY</text></g>}
        {cur === 2 && <g>{[0, 1].map((i) => <g key={i} transform={`translate(1160,${460 + i * 140})`}><rect width={600} height={50} rx={25} fill="#222" /><rect width={600 * Math.min(1, (s - T(103)) / (i ? 2.2 : 2.0))} height={50} rx={25} fill={i ? C : G} /><text x={0} y={-14} fontFamily={S.hand} fontWeight={700} fontSize={34} fill="#fff">{i ? "MID-RANGE SSD" : "TOP SSD"}</text></g>)}</g>}
        {cur === 3 && <g><At t={T(104)} x={1460} y={420}><rect x={-160} y={-60} width={320} height={120} rx={30} fill="#3a4152" stroke="#000" strokeWidth={6} /><g transform={`translate(${interpolate(s, [W(104, "put"), W(104, "put") + 0.6], [-260, 0], clamp)},0)`}><M2 w={220} id="old" label="OLD" /></g></At>
          <At t={W(104, "storage")} x={1460} y={700}><Laptop w={300} /></At></g>}
        {cur === 4 && <g><At t={T(105)} x={1360} y={520}><circle cx={-50} r={60} fill="#1a1a1a" stroke="#000" strokeWidth={6} /><circle cx={50} r={60} fill="#1a1a1a" stroke="#000" strokeWidth={6} /><circle cx={-50} r={34} fill={C} opacity={0.6} /><circle cx={50} r={34} fill={C} opacity={0.6} /></At>
          <At t={W(105, "signal") - 0.4} x={1640} y={540}><rect x={-60} y={-150} width={120} height={300} rx={20} fill="#222" stroke="#000" strokeWidth={6} /><circle cy={-90} r={36} fill={s < W(105, "signal") ? R : "#4a1a1a"} /><circle cy={0} r={36} fill={s >= W(105, "signal") ? "#ffcf2a" : "#4a4a1a"} style={s >= W(105, "signal") ? { filter: "drop-shadow(0 0 16px #ffcf2a)" } : undefined} /><circle cy={90} r={36} fill="#1a4a1a" /></At></g>}
        <Sparkle x={1460} y={260} t={T(101 + Math.max(0, cur))} size={40} color={G} />
      </svg>
    </Cam>
  </AbsoluteFill>;
};

// ================= 23. payoff in Leo's room (lines 106-111) =================
export const Shot23: React.FC = () => {
  const { s } = useSec(); const flip = s >= W(109, "what") - 0.1; const end = s >= T(111);
  const cam: K[] = [{ t: T(106) - 0.3, x: 900, y: 500, z: 1.15 }, { t: T(107) - 0.2, x: 920, y: 500, z: 1.2 }, { t: T(107) + 0.4, x: 1150, y: 480, z: 1.45 }, { t: T(109) - 0.3, x: 1150, y: 480, z: 1.5 }, { t: T(109) + 0.3, x: 696, y: 537, z: 2.25 }, { t: T(110) - 0.2, x: 700, y: 537, z: 2.3 }, { t: T(110) + 0.4, x: 1150, y: 470, z: 1.55 }, { t: T(111) - 0.2, x: 1140, y: 470, z: 1.6 }, { t: T(111) + 0.6, x: 960, y: 540, z: 1.0 }, { t: DUR + 0.5, x: 960, y: 540, z: 1.05 }];
  const chips = s >= T(107) && s < T(108) + 0.5;
  return <AbsoluteFill>
    <Room cam={cam} card={{ price: flip ? "$149" : "$384.99", priceColor: flip ? GR : R, tag: flip ? "NOV 2024" : "BLACK FRIDAY 2026", ticks: [W(106, "doesnt"), W(106, "two"), W(106, "better")], note: flip ? "DISCOUNT FROM WHAT?" : undefined, noteT: W(109, "what") }}
      leo={[{ t: T(106) - 0.3, pose: "idle" }, { t: T(107), pose: "shrug" }, { t: T(108), pose: "idle" }, { t: T(110), pose: "pat", stiff: 140 }, { t: T(111), pose: "present" }]}
      expr={[{ t: T(106) - 0.3, e: "focused" }, { t: T(107), e: "worried" }, { t: T(109), e: "smirk" }, { t: T(110), e: "happy" }, { t: T(111), e: "laugh" }]}
      prop={s >= T(110) - 0.2 ? <g transform="translate(0,-30) rotate(-20)"><M2 w={150} id="pat" label="OLD" /></g> : undefined}>
      {chips && <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>{Array.from({ length: 8 }, (_, i) => { const u = prog(s, T(107) + 0.3 + i * 0.12, 1.2, Easing.inOut(Easing.quad)); if (u <= 0 || u >= 1) return null;
        return <g key={i} transform={`translate(${1000 + u * 760},${700 - Math.sin(u * Math.PI) * 420 + i * 6}) scale(${1 - u * 0.4})`}><NandChip w={60} glow={0.7} label="" /></g>; })}<At t={T(107) + 0.4} x={1760} y={700} s={0.6}><Rack w={200} h={460} seed="r23" /></At></svg>}
    </Room>
    {s >= T(108) && s < T(109) && <AbsoluteFill><div style={{ position: "absolute", left: 160, right: 160, top: 760, height: 220, borderRadius: 30, background: "rgba(8,8,16,0.85)", border: `4px solid ${C}` }} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}><At t={T(108)} x={360} y={960} s={0.45}><Rack w={240} h={520} seed="q" /></At>
        {[0, 1, 2, 3].map((i) => <At key={i} t={T(108) + 0.1 * i} x={620 + i * 220} y={880}><circle r={34} fill="#5b6478" /><rect x={-40} y={20} width={80} height={60} rx={20} fill="#5b6478" /></At>)}
        <At t={W(108, "buyer")} x={1620} y={880}><circle r={40} fill="#a3243b" stroke="#000" strokeWidth={4} /><rect x={-46} y={24} width={92} height={70} rx={24} fill="#a3243b" stroke="#000" strokeWidth={4} /></At></svg>
      <Label x={360} y={770} text="AI" t={T(108)} size={44} color={C} /><Label x={1620} y={770} text="YOU" t={W(108, "buyer")} size={44} color="#ff8aa0" /></AbsoluteFill>}
    {s >= T(106) && s < T(107) && <Label x={960} y={110} text="NOT BETTER. JUST WANTED MORE." t={W(106, "better")} size={56} color="#fff" />}
    {s >= T(107) && s < T(108) && <Label x={960} y={110} text="THE CHIPS FOUND A RICHER CUSTOMER" t={W(107, "richer")} size={56} color={C} />}
    {s >= T(110) && s < T(111) && <Label x={960} y={110} text="THE BEST DEAL: THE DRIVE YOU ALREADY OWN" t={W(110, "drive")} size={56} color={GR} />}
    {end && <AbsoluteFill style={{ background: `rgba(4,4,10,${0.75 * prog(s, T(111) + 0.3, 0.5)})` }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>{[{ x: 420, y: 360, t: "$149 in 2024", c: GR }, { x: 1500, y: 330, t: "$90 for 1TB", c: "#fff" }, { x: 560, y: 700, t: "I'll wait…", c: "#ffcf2a" }, { x: 1420, y: 720, t: "$385 :(", c: R }].map((b, i) =>
        <At key={i} t={T(111) + 0.4 + i * 0.35} x={b.x} y={b.y}><rect x={-190} y={-60} width={380} height={120} rx={30} fill="#f4f6fb" stroke="#000" strokeWidth={5} /><path d="M-120,58 l-20,40 l50,-40" fill="#f4f6fb" stroke="#000" strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={46} fill={b.c === "#fff" ? "#222" : b.c}>{b.t}</text></At>)}</svg>
      <HandText x={960} y={470} text="What did you pay for your last SSD?" t={W(111, "what")} wps={4} size={72} align="center" glow={G} />
    </AbsoluteFill>}
  </AbsoluteFill>;
};

// ================= main =================
const B = (k: number) => T(k) - 0.12;
export const SsdVideo: React.FC = () => {
  const { s } = useSec(); const end = interpolate(s, [DUR - 0.6, DUR], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Shot id="d1" a={0} b={B(5)} outTr="zoom"><Shot1 /></Shot>
    <Shot id="d2" a={B(5)} b={B(6)} inTr="zoom" outTr="whip"><Shot2 /></Shot>
    <Shot id="d3" a={B(6)} b={B(9)} inTr="whip" outTr="cut"><Shot3 /></Shot>
    <Shot id="d4" a={B(9)} b={B(13)} inTr="cut" outTr="whip"><Shot4 /></Shot>
    <Shot id="d5" a={B(13)} b={B(17)} inTr="whip" outTr="zoom"><Shot5 /></Shot>
    <Shot id="d6" a={B(17)} b={B(22)} inTr="zoom" outTr="whip"><Shot6 /></Shot>
    <Shot id="d7" a={B(22)} b={B(23)} inTr="whip" outTr="zoom"><Shot7 /></Shot>
    <Shot id="d8" a={B(23)} b={B(28)} inTr="zoom" outTr="whip"><Shot8 /></Shot>
    <Shot id="d9" a={B(28)} b={B(30)} inTr="whip" outTr="whip" dir={-1}><Shot9 /></Shot>
    <Shot id="d10" a={B(30)} b={B(33)} inTr="whip" outTr="cut" dir={-1}><Shot10 /></Shot>
    <Shot id="d11" a={B(33)} b={B(34)} inTr="cut" outTr="zoom"><Shot11 /></Shot>
    <Shot id="d12" a={B(34)} b={B(37)} inTr="zoom" outTr="cut"><Shot12 /></Shot>
    <Shot id="d13" a={B(37)} b={B(43)} inTr="cut" outTr="whip"><Shot13 /></Shot>
    <Shot id="d14" a={B(43)} b={B(48)} inTr="whip" outTr="whip"><Shot14 /></Shot>
    <Shot id="d15" a={B(48)} b={B(51)} inTr="whip" outTr="whip" dir={-1}><Shot15 /></Shot>
    <Shot id="d16" a={B(51)} b={B(55)} inTr="whip" outTr="whip" dir={-1}><Shot16 /></Shot>
    <Shot id="d17" a={B(55)} b={B(60)} inTr="whip" outTr="whip"><Shot17 /></Shot>
    <Shot id="d18" a={B(60)} b={B(66)} inTr="whip" outTr="zoom"><Shot18 /></Shot>
    <Shot id="d19" a={B(66)} b={B(76)} inTr="zoom" outTr="whip"><Shot19 /></Shot>
    <Shot id="d20" a={B(76)} b={B(87)} inTr="whip" outTr="zoom"><Shot20 /></Shot>
    <Shot id="d21" a={B(87)} b={B(100)} inTr="zoom" outTr="whip"><Shot21 /></Shot>
    <Shot id="d22" a={B(100)} b={B(106)} inTr="whip" outTr="whip" dir={-1}><Shot22 /></Shot>
    <Shot id="d23" a={B(106)} b={DUR + 1} inTr="whip" dir={-1}><Shot23 /></Shot>
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("ssd-prices/mix.wav")} />
  </AbsoluteFill>;
};
