// gadget-prices scenes 24-52: laptops, consoles, lines two-four, the total, tips, ending.
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox, Standee } from "../../styles/stickstory/fx2";
import { BeamUp, BigNum, Card, Chip, CN_RED, Coin, Crate, Doc, Label, MAPW, MapView, MK, Phone, Route, slam, Src, Stamp, StandSvg, TW_GOLD, US_BLUE, wxy } from "../chip-war-winner/common";
import { Bar3D, ChartFloor, FloorLabel, grow } from "../chip-war-winner/Sets";
import { Arrow, C, Calendar, Console, Flame, G, GR, Laptop, Leo, Pad, Place, PriceTag, R, RamStick, Receipt, T, V } from "./common";
import { W } from "./ScenesA";

const cam2 = (a: number, b: number, k0: { x: number; y: number; z: number }, k1: { x: number; y: number; z: number }) => [{ t: a - 0.3, ...k0 }, { t: b + 0.3, ...k1 }];
// receipt line times (used by every receipt scene)
const L1 = () => T("Line one"), L2 = () => T("Line two"), L3 = () => T("Line three"), L4 = () => T("Line four");

// 24. office: four letters stamped +15-20%
export const H1: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tW = T("warned customers");
  const names = ["DELL", "LENOVO", "HP", "ASUS"];
  return <Place bg="bg_office.jpg" cam={cam2(a, b, { x: 960, y: 560, z: 1.0 }, { x: 960, y: 600, z: 1.1 })}
    hud={<>{names.map((n, i) => { const t = tW + i * 0.35; if (s < t) return null; return <div key={n} style={{ position: "absolute", left: 250 + i * 370, top: 640, transform: `rotate(${(i % 2 ? 4 : -4)}deg) scale(${slam(s, t)})` }}>
      <div style={{ width: 300, height: 190, background: "#f6f1e6", border: "6px solid #000", borderRadius: 10, padding: 16, boxShadow: "0 12px 30px rgba(0,0,0,0.6)" }}><div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: "#1d1d24" }}>{n}</div><div style={{ height: 10, background: "#bbb", margin: "12px 0 8px", borderRadius: 5 }} /><div style={{ height: 10, background: "#bbb", width: "70%", borderRadius: 5 }} /></div>
      <div style={{ position: "absolute", left: 60, top: 90 }}><Stamp text="+15–20%" t={t + 0.2} size={46} rot={-10} /></div></div>; })}
      <Tag x={70} y={70} text="LAPTOPS & PCs" sub="LATE 2025: PRICE WARNINGS" t={a + 0.3} cps={22} color={G} size={42} /></>} />; };

// 25. memory share of a PC doubles (exploded laptop + gauge)
export const H2: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t15 = T("fifteen to eighteen"), tD = T("roughly double");
  const sh = s < tD ? 8 : interpolate(s, [tD, tD + 0.8], [8, 16.5], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return <Card tint="#14203a">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <g transform="translate(560,620)"><Laptop w={460} /></g>
      <g transform={`translate(560,${380 - 40 * prog(s, a + 0.4, 0.6)})`}><RamStick w={260} /></g>
      <rect x={1100} y={300} width={140} height={560} rx={70} fill="rgba(255,255,255,0.06)" stroke="#d9dbe8" strokeWidth={8} />
      <rect x={1112} y={860 - 548 * sh / 30} width={116} height={548 * sh / 30 - 12} rx={40} fill={G} style={{ filter: `drop-shadow(0 0 16px ${G})` }} />
      <text x={1290} y={870 - 548 * sh / 30} fontFamily={S.bold} fontWeight={900} fontSize={60} fill="#fff">{s >= t15 ? (s >= tD ? "15–18%" : "15–18%") : ""}</text>
      {s >= tD && <text x={1290} y={870 - 548 * 8 / 30} fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#9aa0b5">a year ago: ~half</text>}
    </svg>
    <Tag x={70} y={70} text="HP'S CEO" sub="MEMORY SHARE OF A PC'S COST" t={a + 0.2} cps={22} color={G} size={40} />
    {s >= tD && <Label x={1300} y={160} text="≈ DOUBLE" t={tD + 0.3} size={70} color={R} align="center" />}
    <Src text="Source: HP CEO Enrique Lores via PCWorld / Tom's Guide" t={t15 + 0.4} />
  </Card>; };

// 26. line chart: PC prices +6-8% average; some +15-30%
export const H3: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t68 = T("six to eight percent"), tS = T("fifteen to thirty");
  const p = prog(s, a + 0.4, 1.6, Easing.inOut(Easing.cubic)); const pts = [[300, 760], [700, 740], [1000, 700], [1300, 620], [1560, 560]];
  return <Card tint="#101a2c">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={260} y1={300 + i * 130} x2={1640} y2={300 + i * 130} stroke="rgba(255,255,255,0.08)" strokeWidth={3} />)}
      <path d={"M" + pts.map((q) => q.join(",")).join(" L")} pathLength={1} strokeDasharray={`${p} 1`} stroke={C} strokeWidth={12} fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${C})` }} />
      {s >= tS && <g opacity={prog(s, tS, 0.4)}><rect x={1520} y={260} width={80} height={300} fill={R} opacity={0.25} /><path d="M1500,260 h120 M1560,260 v300 M1500,560 h120" stroke={R} strokeWidth={8} /></g>}
      <text x={300} y={830} fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#9aa0b5">2025</text><text x={1500} y={830} fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#9aa0b5">2026</text>
    </svg>
    <Tag x={70} y={70} text="AVERAGE PC PRICE" sub="IDC FORECAST" t={a + 0.2} cps={22} color={C} size={40} />
    {s >= t68 && <BigNum x={1100} y={360} t={t68} text={<span style={{ color: C }}>+6–8%</span>} size={130} />}
    {s >= tS && <Label x={1300} y={170} text="SOME MODELS: +15–30% (ANALYST ESTIMATES)" t={tS} size={42} color={R} align="center" />}
    <Src text="Sources: IDC via Tom's Hardware · analysts via Gulf News" t={t68 + 0.4} />
  </Card>; };

// 27. office: desktop sold without memory (empty slots + ring)
export const H4: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tW = T("without any memory"), tY = T("You buy the memory");
  // PC case in bg_office ≈ world x 1142..1538, y 398..783; slots drawn at x 1300..1372, y 520..640
  const SL = { x: 1296, y: 514, w: 80, h: 132 };
  return <Place bg="bg_office.jpg" cam={[{ t: a - 0.3, x: 1100, y: 560, z: 1.2 }, { t: tW - 0.3, x: 1300, y: 580, z: 1.8 }, { t: b + 0.3, x: 1320, y: 580, z: 2.0 }]}
    hud={<><FreezeLook t={tW + 0.1} t2={tW + 1.0} /><Tag x={70} y={70} text="SOME DESKTOPS NOW SHIP" sub="WITHOUT MEMORY" t={a + 0.3} cps={22} color={R} size={42} />
      {s >= tY && <Label x={960} y={940} text="BUY THE MEMORY YOURSELF" t={tY} size={56} color={G} align="center" />}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <rect x={SL.x - 10} y={SL.y - 10} width={SL.w + 20} height={SL.h + 20} rx={6} fill="#0b0b10" opacity={0.85} />
      {[0, 1, 2, 3].map((i) => { const bl = 0.5 + 0.5 * Math.sin(s * 9); return <rect key={i} x={SL.x + i * 22} y={SL.y} width={14} height={SL.h} rx={3} fill="#06060a" stroke={`rgba(255,59,48,${s >= tW ? 0.5 + 0.5 * bl : 0.3})`} strokeWidth={3} />; })}
      <RingBox {...SL} t={tW + 0.15} pad={6} sw={5} />
    </svg>
  </Place>; };

// 28. living room: consoles used to get cheaper
export const H5: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tN = T("Not this time");
  const p = prog(s, a + 1.2, 1.4, Easing.inOut(Easing.cubic)); const up = prog(s, tN, 0.8, Easing.out(Easing.cubic));
  return <Place bg="bg_living.jpg" cam={cam2(a, b, { x: 960, y: 560, z: 1.0 }, { x: 960, y: 560, z: 1.06 })}
    hud={<><svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><rect x={1080} y={160} width={720} height={420} rx={20} fill="rgba(8,8,16,0.82)" stroke="rgba(255,255,255,0.2)" strokeWidth={4} />
      <path d={`M1130,260 L1430,${260 + 220 * p}`} stroke={GR} strokeWidth={12} fill="none" strokeLinecap="round" />{s >= tN && <path d={`M1430,480 L${1430 + 320 * up},${480 - 300 * up}`} stroke={R} strokeWidth={14} fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${R})` }} />}
      <text x={1140} y={560} fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#cfd2ea">CONSOLE PRICE OVER ITS LIFE</text></svg>
      <Tag x={70} y={70} text="GAME CONSOLES" t={a + 0.3} cps={22} color={V} size={44} /></>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <Leo id="l28" x={520} y={700} R={110} pose={[{ t: 0, p: "controller" }, { t: tN, p: "recoil", stiff: 240 }]} expr={[{ t: 0, e: "happy" }, { t: tN, e: "shock" }]} prop={<g transform="translate(-30,-10) scale(0.5)"><Pad /></g>} />
    </svg>
  </Place>; };

// 29. card: Sony, Nintendo, Microsoft price tags flip up
export const H6: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t = [T("Sony raised"), T("Nintendo raised"), T("Microsoft raised")]; const t150 = T("one hundred fifty dollars");
  const names = ["PLAYSTATION 5", "SWITCH 2", "XBOX"], cols = ["#f2f3f7", "#e8344a", "#1f8f3a"];
  return <Card tint="#1a1030">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {t.map((ti, i) => s >= ti && <g key={i} transform={`translate(${420 + i * 540},600) scale(${slam(s, ti)})`}><Console w={180} color={cols[i]} /><text x={0} y={250} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">{names[i]}</text>
        <g transform="translate(120,-170) scale(0.6)"><Arrow /></g></g>)}
    </svg>
    <Label x={960} y={110} text="2026: ALL THREE RAISED PRICES" t={a + 0.2} size={60} color="#fff" align="center" />
    {s >= t150 && <Label x={1500} y={940} text="XBOX: UP TO +$150 (AUG 1)" t={t150} size={46} color={R} align="center" />}
    <Src text="Sources: Washington Times · Quartz · Game Developer" t={t[0] + 0.5} />
  </Card>; };

// 30. living room: $599 + $529 (+26%)
export const H7: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t599 = T("five hundred ninety-nine"), t529 = T("five hundred twenty-nine"), t26 = T("twenty-six percent more");
  return <Place bg="bg_living.jpg" cam={[{ t: a - 0.3, x: 760, y: 620, z: 1.4 }, { t: b + 0.3, x: 760, y: 640, z: 1.5 }]}
    hud={<>{s >= t599 && <div style={{ position: "absolute", left: 1080, top: 180, transform: `scale(${slam(s, t599)})` }}><PriceTag text="$599" sub="PS5 DIGITAL · STARTING PRICE (REPORTED)" size={100} rot={-5} /></div>}
      {s >= t529 && <div style={{ position: "absolute", left: 1120, top: 560, transform: `scale(${slam(s, t529)})` }}><PriceTag text={s >= t26 ? "$529 (+26%)" : "$529"} sub="AVERAGE PRICE PAID FOR AN XBOX" size={90} rot={4} /></div>}
      <Src text="Sources: SlashGear / Washington Times · Circana via Tech-Insider" t={t529 + 0.4} /></>} />; };

// 31. card: yen piles (Nintendo ¥100B, Sony ¥30B)
export const H8: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tS = T("Sony says");
  const n1 = Math.floor(prog(s, a + 0.4, 1.6) * 30), n2 = Math.floor(prog(s, tS + 0.3, 1.2) * 10);
  const pile = (n: number, x: number) => Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${x + (i % 5 - 2) * 70 + (Math.floor(i / 5) % 2) * 35},${820 - Math.floor(i / 5) * 30})`}><Coin r={44} /></g>);
  return <Card tint="#2a2208">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>{pile(n1, 560)}{pile(n2, 1360)}</svg>
    <BigNum x={560} y={260} t={a + 0.6} text={<span style={{ color: G }}>≈ ¥100B</span>} size={110} />
    <Label x={560} y={400} text="NINTENDO: MEMORY + TARIFFS, ONE YEAR" t={a + 0.9} size={36} align="center" />
    {s >= tS && <><BigNum x={1360} y={440} t={tS + 0.3} text={<span style={{ color: G }}>≈ ¥30B</span>} size={90} /><Label x={1360} y={560} text="SONY: MEMORY (~$192M)" t={tS + 0.6} size={36} align="center" /></>}
    <Src text="Sources: Quartz / Inside Retail (Nintendo) · Yahoo Finance (Sony)" t={a + 1} />
  </Card>; };

// 32. chart: US console sales 13-year low
export const H9: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tL = T("thirteen years");
  const hs = [300, 340, 380, 320, 360, 120]; const yrs = ["'21", "'22", "'23", "'24", "'25", "'26"];
  return <AbsoluteFill>
    <ChartFloor tilt={58} z={0.95} color="#9b6bff" bg="radial-gradient(ellipse at 50% 20%, #241a55 0%, #0b0820 55%, #04030c 100%)">
      {hs.map((h, i) => <React.Fragment key={i}><Bar3D x={-600 + i * 240} w={150} h={h * grow(s, a + 0.3 + i * 0.15)} c1={i === 5 ? "#ff4234" : "#8a7cff"} c2={i === 5 ? "#6a0e08" : "#2a1d6a"} top={i === 5 ? "#ffb0a6" : "#cfc8ff"} /><FloorLabel x={-600 + i * 240} text={yrs[i]} color="#cfc8ff" o={grow(s, a + 0.3, 0.3)} /></React.Fragment>)}
    </ChartFloor>
    <Tag x={70} y={70} text="US GAME HARDWARE SALES" sub="CIRCANA (BARS ILLUSTRATIVE)" t={a + 0.2} cps={22} color={V} size={40} />
    {s >= tL && <BigNum x={1380} y={180} t={tL} text={<span style={{ color: R }}>13-YEAR LOW</span>} size={100} />}
  </AbsoluteFill>; };

// receipt scenes (line 2/3/4 + scroll)
const ReceiptScene: React.FC<W & { hi: number; lines: number[]; title?: string; total?: number; zoom?: number }> = ({ a, b, hi, lines, title, total, zoom = 1.05 }) =>
  <Card tint="#24170c"><Cam keys={cam2(a, b, { x: 960, y: 540, z: zoom }, { x: 960, y: 520, z: zoom + 0.06 })}>
    <Receipt x={960} y={150} t0={a - 5} lines={lines} hi={hi} scale={1.35} total={total} />{title && <Label x={960} y={40} text={title} t={a + 0.2} size={56} color={G} align="center" />}</Cam></Card>;
export const H10: React.FC<W> = (w) => <ReceiptScene {...w} hi={1} lines={[w.a - 9, L2() + 0.3]} title="WHERE'S THE CHIP WAR?" />;

// 33. map: Nov 19 rule — Washington → Taiwan + Korea
export const H11: React.FC<W> = ({ a, b }) => { const WA = wxy(-77.04, 38.9), TWN = wxy(120.97, 24.8), KO = wxy(127.0, 36.99);
  const keys: MK[] = [{ t: a - 0.3, x: 4300, y: 1050, z: 0.38, tilt: 28 }, { t: b + 0.3, x: 4100, y: 1050, z: 0.42, tilt: 32 }];
  return <AbsoluteFill><MapView map={MAPW} keys={keys} svg={<><Route a={WA} b={TWN} bend={-520} t={a + 0.3} color={R} w={12} /><Route a={WA} b={KO} bend={-620} t={a + 0.5} color={R} w={12} /></>}
    stand={<><Standee x={WA[0]} y={WA[1]}><BeamUp t={a + 0.1} h={480} color={US_BLUE} w={56} /></Standee></>} />
    <Tag x={70} y={70} text="NOV 19, 2026" sub="NEW US EXPORT RULE" t={a + 0.2} cps={22} color={R} size={42} /></AbsoluteFill>; };

// 34. port: gate slams on phone-chip crates; Xiaomi/Oppo/Vivo waiting
export const H12: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tP = T("paused some chip shipments"), tX = T("Xiaomi");
  const gate = prog(s, tP, 0.3, Easing.out(Easing.bounce));
  return <Place bg="bg_port.jpg" cam={[{ t: a - 0.3, x: 960, y: 560, z: 1.0 }, { t: tP - 0.2, x: 960, y: 600, z: 1.08 }, { t: b + 0.3, x: 1000, y: 640, z: 1.2 }]} shake={[{ t: tP + 0.2, amp: 12 }]}
    hud={<><Tag x={70} y={70} text="FINANCIAL TIMES" sub="TSMC + SAMSUNG PAUSE SOME CHINA SHIPMENTS" t={a + 0.3} cps={26} color={R} size={40} />
      {s >= tX && <div style={{ position: "absolute", left: 1220, top: 200, display: "flex", gap: 16 }}>{["XIAOMI", "OPPO", "VIVO"].map((n, i) => <div key={n} style={{ transform: `scale(${slam(s, tX + i * 0.35)})`, padding: "10px 20px", background: "rgba(10,8,14,0.85)", border: `4px solid ${CN_RED}`, borderRadius: 12, fontFamily: S.bold, fontWeight: 900, fontSize: 32, color: "#fff" }}>{n}</div>)}</div>}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${620 + i * 190},${900})`}><Crate w={170} color={C} label="CHIPS" /></g>)}
      <text x={810} y={780} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={44} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">PHONE CHIPS</text>
      {gate > 0 && <g transform={`translate(1130,${560 + 340 * gate})`}><rect x={-26} y={-340} width={52} height={340} fill="url(#gp)" stroke={S.ink} strokeWidth={6} /><defs><pattern id="gp" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="20" height="40" fill="#ff3b30" /><rect x="20" width="20" height="40" fill="#2a0606" /></pattern></defs>
        <rect x={-120} y={-390} width={240} height={64} rx={10} fill="#ff3b30" stroke={S.ink} strokeWidth={6} /><text x={0} y={-345} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">PAUSED</text></g>}
      <Shock x={1130} y={900} t={tP} r={300} color={R} />
    </svg>
  </Place>; };

// 35. port: the same rule — a net drops over the phone chips
export const H13: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tN = T("caught in the net");
  const drop = prog(s, tN - 0.3, 0.6, Easing.out(Easing.bounce));
  return <Place bg="bg_port.jpg" cam={cam2(a, b, { x: 900, y: 700, z: 1.3 }, { x: 900, y: 720, z: 1.4 })}
    hud={<><Label x={960} y={110} text="SAME RULE AS THE AI-CHIP CUTOFF" t={a + 0.2} t2={tN} size={56} color="#fff" align="center" />{s >= tN && <Label x={960} y={110} text="EVERYDAY PHONE CHIPS CAUGHT TOO" t={tN} size={56} color={R} align="center" />}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${720 + i * 190},${900})`}><Crate w={170} color={C} label="CHIPS" /></g>)}
      {drop > 0 && <g transform={`translate(910,${-200 + 1000 * drop})`} opacity={0.95}>{Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={-320 + i * 80} y1={-200} x2={-320 + i * 80} y2={60} stroke="#d9d0b8" strokeWidth={5} />)}{Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1={-330} y1={-200 + i * 65} x2={330} y2={-200 + i * 65} stroke="#d9d0b8" strokeWidth={5} />)}</g>}
    </svg>
  </Place>; };

// 36. card: good news — likely approval; in transit until Dec 21
export const H14: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tD = T("December twenty-first");
  return <Card tint="#0e2a1a">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <g transform={`translate(560,560) scale(${slam(s, a + 0.5)})`}><rect x={-90} y={-220} width={180} height={440} rx={40} fill="#1a1d26" stroke={S.ink} strokeWidth={8} />{[-130, 0, 130].map((y, i) => <circle key={y} cx={0} cy={y} r={52} fill={i === 2 ? GR : "#2a2f3c"} style={i === 2 ? { filter: `drop-shadow(0 0 30px ${GR})` } : undefined} />)}</g>
    </svg>
    <Label x={1250} y={300} text="US LIKELY TO APPROVE PHONE CHIPS" t={a + 0.4} size={48} color={GR} align="center" />
    <Label x={1250} y={370} text="(FT sources)" t={a + 0.8} size={36} color="#cfd2ea" align="center" />
    {s >= tD && <div style={{ position: "absolute", left: 1120, top: 470, transform: `rotate(-4deg) scale(${slam(s, tD)})` }}><Calendar top="IN TRANSIT OK UNTIL" big="DEC 21" color={GR} w={300} /></div>}
  </Card>; };

// 37. store: bad news — approvals take time, shelf gaps
export const H15: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tF = T("fewer phones can mean"), tN = T("For now nobody");
  return <Place bg="bg_store.jpg" bright={0.75} cam={cam2(a, b, { x: 700, y: 580, z: 1.3 }, { x: 760, y: 600, z: 1.4 })}
    hud={<><Label x={960} y={110} text="APPROVALS TAKE TIME" t={a + 0.2} t2={tF} size={60} color="#fff" align="center" />{s >= tF && <Label x={960} y={110} text="FEWER PHONES → HIGHER PRICES?" t={tF} size={58} color={R} align="center" />}
      {s >= tN && <Label x={960} y={940} text="HOW LONG? NOBODY KNOWS YET." t={tN} size={52} color={G} align="center" />}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <g transform={`translate(1240,560) rotate(${interpolate(s, [a, b], [0, 180], clamp)})`}><path d="M-70,-110 L70,-110 Q70,-40 10,0 Q70,40 70,110 L-70,110 Q-70,40 -10,0 Q-70,-40 -70,-110Z" fill="rgba(200,230,255,0.25)" stroke="#e8eefc" strokeWidth={8} /><rect x={-90} y={-130} width={180} height={22} rx={8} fill="#a06a35" stroke={S.ink} strokeWidth={5} /><rect x={-90} y={108} width={180} height={22} rx={8} fill="#a06a35" stroke={S.ink} strokeWidth={5} /></g>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={360 + i * 90} y={640} width={60} height={110} rx={10} fill={i % 2 ? "rgba(0,0,0,0.5)" : "transparent"} stroke={i % 2 ? R : "transparent"} strokeWidth={4} strokeDasharray="10 8" />)}
    </svg>
  </Place>; };

// 38. port: line three — a tariff is a tax on imports
export const H16: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tT = T("A tariff is"), tD = T("travels down to you");
  const x = interpolate(s, [tT, tT + 2.2], [200, 1100], clamp); const coin = prog(s, tT + 1.2, 0.6);
  return <Place bg="bg_port.jpg" cam={cam2(a, b, { x: 960, y: 620, z: 1.1 }, { x: 960, y: 620, z: 1.16 })}
    hud={<><div style={{ position: "absolute", left: 1350, top: 60 }}><Receipt x={0} y={0} t0={a - 5} lines={[a - 9, a - 8, L3() + 0.3]} hi={2} scale={0.55} /></div>
      {s >= tD && <div style={{ position: "absolute", left: 120, top: 160, transform: `scale(${slam(s, tD)})` }}><PriceTag text="PRICE ↑" sub="THE COST TRAVELS DOWN TO YOU" size={70} /></div>}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <line x1={760} y1={760} x2={760} y2={1080} stroke={R} strokeWidth={10} strokeDasharray="30 20" /><text x={760} y={740} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">BORDER</text>
      {s >= tT && <g transform={`translate(${x},900)`}><Crate w={170} color={C} label="IMPORT" /></g>}
      {coin > 0 && coin < 1 && <g transform={`translate(${760 + coin * 40},${860 - coin * 260})`}><Coin r={34} /></g>}
    </svg>
  </Place>; };

// 39. port customs: 25% stamp + "MORE?"
export const H17: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tB = T("weighing a bigger round");
  return <Place bg="bg_port.jpg" bright={0.8} cam={cam2(a, b, { x: 960, y: 560, z: 1.0 }, { x: 960, y: 560, z: 1.08 })}
    hud={<><Tag x={70} y={70} text="SINCE JAN 15, 2026" sub="US TARIFF ON CERTAIN ADVANCED CHIPS" t={a + 0.2} cps={24} color={US_BLUE} size={40} />
      <div style={{ position: "absolute", left: 560, top: 330 }}><Stamp text="25%" t={a + 1.0} size={150} color={R} rot={-8} /></div>
      {s >= tB && <div style={{ position: "absolute", left: 1120, top: 420 }}><Stamp text="MORE?" sub="LAPTOPS · GAME HARDWARE" t={tB + 0.3} size={90} color={G} rot={6} /></div>}
      <Src text="Sources: White & Case · KPMG · EY (Section 232, Jan 2026)" t={a + 1.2} /></>} />; };

// 40. chart: modelled +22.6% (labelled as a model)
export const H18: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t20 = T("more than twenty percent");
  return <AbsoluteFill>
    <ChartFloor tilt={60} z={0.95} color="#47d7ff" bg="repeating-linear-gradient(45deg, #0b1424 0 40px, #0d1828 40px 80px)">
      <Bar3D x={-300} h={200 * grow(s, a + 0.4)} c1="#5b6b8a" c2="#1d2436" top="#aab6d0" /><Bar3D x={300} h={200 * grow(s, a + 0.4) + 160 * grow(s, t20 - 0.3)} c1="#47d7ff" c2="#0d3a5a" top="#bff0ff" />
      <FloorLabel x={-300} text="NO TARIFF" color="#aab6d0" o={grow(s, a + 0.4, 0.3)} /><FloorLabel x={300} text="25% CHIP TARIFF" color="#bff0ff" o={grow(s, a + 0.4, 0.3)} />
    </ChartFloor>
    <div style={{ position: "absolute", left: 1220, top: 80 }}><Stamp text="A MODEL" sub="NOT REAL PRICES" t={a + 0.3} color={G} size={60} rot={6} /></div>
    {s >= t20 && <BigNum x={1500} y={240} t={t20} text={<span style={{ color: C }}>+22.6%</span>} size={120} />}
    <Tag x={70} y={70} text="THINK TANK ESTIMATE" sub="ITIF · OPPOSES THESE TARIFFS" t={a + 0.2} cps={22} color={C} size={40} />
  </AbsoluteFill>; };

// 41. card: Supreme Court → prices still up; tariffs only part (spark vs flame)
export const H19: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tK = T("kept rising anyway"), tF = T("They add to");
  const gav = interpolate(s, [a + 1.4, a + 1.6, a + 1.8], [-40, 10, 0], clamp);
  return <Card tint="#1a1428">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {s < tF && <><g transform={`translate(560,520) rotate(${gav})`}><rect x={-40} y={-30} width={260} height={50} rx={14} fill="#7a4a28" stroke={S.ink} strokeWidth={6} transform="rotate(-30)" /><rect x={-120} y={-80} width={140} height={110} rx={18} fill="#9a5e34" stroke={S.ink} strokeWidth={7} /></g><rect x={380} y={640} width={300} height={40} rx={10} fill="#5a3418" stroke={S.ink} strokeWidth={6} /><text x={530} y={760} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff">FEB 20, 2026</text>
        {s >= tK && <g transform={`translate(1360,560) scale(${slam(s, tK)})`}><Console w={170} /><g transform="translate(130,-160) scale(0.7)"><Arrow /></g></g>}</>}
      {s >= tF && <><g transform="translate(620,760)"><Flame k={0.35} c="#ffb84a" /></g><g transform="translate(1260,800)"><Flame k={1.4} /></g>
        <text x={620} y={860} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">TARIFFS</text><text x={1260} y={900} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">AI MEMORY CRUNCH</text></>}
    </svg>
    {s < tF && <Label x={960} y={110} text="SUPREME COURT STRIKES DOWN ONE TARIFF PROGRAM…" t={a + 0.3} t2={tK} size={50} color="#fff" align="center" />}
    {s >= tK && s < tF && <Label x={960} y={110} text="…CONSOLE PRICES KEEP RISING" t={tK} size={56} color={R} align="center" />}
    {s >= tF && <Label x={960} y={110} text="TARIFFS ADD TO THE BILL. THEY DIDN'T START THE FIRE." t={tF} size={48} color={G} align="center" />}
  </Card>; };

// 42. card: line four — metals (element tiles)
const Tile: React.FC<{ sym: string; name: string; w?: number; color?: string }> = ({ sym, name, w = 170, color = "#ffc23d" }) =>
  <div style={{ width: w, height: w * 1.12, borderRadius: w * 0.08, background: `linear-gradient(160deg, ${color}33, #0b1124 70%)`, border: `5px solid ${color}`, boxShadow: `0 0 ${w * 0.18}px ${color}88`, position: "relative", fontFamily: S.bold, color: "#fff" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: w * 0.2, textAlign: "center", fontSize: w * 0.44, fontWeight: 900 }}>{sym}</div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: w * 0.1, textAlign: "center", fontSize: w * 0.11, fontWeight: 800, color: "#c9d4f0" }}>{name}</div></div>;
export const H20: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tC = T("China controls exports");
  const tiles: [string, string][] = [["Dy", "DYSPROSIUM"], ["Nd", "NEODYMIUM"], ["Ga", "GALLIUM"], ["Ge", "GERMANIUM"]];
  return <Card tint="#2a0e12">
    <div style={{ position: "absolute", left: 1350, top: 60 }}><Receipt x={0} y={0} t0={a - 5} lines={[a - 9, a - 8, a - 7, T("Line four") + 0.3]} hi={3} scale={0.5} /></div>
    <div style={{ position: "absolute", left: 140, top: 380, display: "flex", gap: 40, perspective: 1200 }}>{tiles.map(([sym, n], i) => { const t = tC + 0.3 + i * 0.25; const p = prog(s, t, 0.4, Easing.out(Easing.back(1.4))); return <div key={sym} style={{ transform: `rotateY(${(1 - p) * 90}deg)`, opacity: p > 0 ? 1 : 0 }}><Tile sym={sym} name={n} color={i < 2 ? "#ffc23d" : "#47d7ff"} /></div>; })}</div>
    <Label x={560} y={250} text="CHINA CONTROLS THE EXPORTS" t={tC} size={52} color={CN_RED} align="center" />
  </Card>; };

// 43. card: phone exploded — speaker magnet + vibration motor + RF chip
export const H21: React.FC<W> = ({ a, b }) => { const { s, f } = useSec(); const tS = T("in its speakers"), tV = T("makes it vibrate"), tG = T("Gallium shows up");
  const ex = prog(s, a + 0.3, 0.8, Easing.inOut(Easing.cubic));
  return <Card tint="#0e2033">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <g transform={`translate(${960 - ex * 380},560)`}><Phone w={200} /></g>
      <g transform={`translate(${960 + ex * 120},${360})`} opacity={ex}><circle r={70} fill="#3a3f52" stroke={S.ink} strokeWidth={6} /><circle r={36} fill={s >= tS ? G : "#6a6f82"} stroke={S.ink} strokeWidth={5} style={s >= tS ? { filter: `drop-shadow(0 0 16px ${G})` } : undefined} />{s >= tS && [1, 2].map((i) => <circle key={i} r={80 + i * 22 + (f % 20)} fill="none" stroke={G} strokeWidth={4} opacity={0.4} />)}</g>
      <g transform={`translate(${960 + ex * 120},${600}) rotate(${s >= tV ? Math.sin(f * 2) * 6 : 0})`} opacity={ex}><rect x={-60} y={-34} width={120} height={68} rx={34} fill="#9aa3b5" stroke={S.ink} strokeWidth={6} /><circle cx={50} cy={0} r={22} fill={s >= tV ? G : "#6a6f82"} stroke={S.ink} strokeWidth={5} /></g>
      <g transform={`translate(${960 + ex * 120},${820})`} opacity={ex}><Chip w={90} color={s >= tG ? C : "#6a6f82"} label="RF" /></g>
    </svg>
    {s >= tS && <Label x={1300} y={340} text="← MAGNET (SPEAKER)" t={tS} size={38} color={G} />}
    {s >= tV && <Label x={1300} y={580} text="← VIBRATION MOTOR" t={tV} size={38} color={G} />}
    {s >= tG && <Label x={1300} y={800} text="← GALLIUM: POWER + RADIO CHIPS" t={tG} size={38} color={C} />}
  </Card>; };

// 44. card: delays, paperwork; dysprosium $2,300/kg
export const H22: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tP = T("two thousand three hundred");
  return <Card tint="#2a1a0a">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {Array.from({ length: 6 }, (_, i) => s >= a + 0.3 + i * 0.25 && <g key={i} transform={`translate(${380 + (i % 3) * 60},${700 - i * 30}) rotate(${-8 + i * 4})`}><Doc w={200} title="FORM" /></g>)}
      <g transform="translate(1300,620)"><rect x={-70} y={-150} width={140} height={260} rx={30} fill="rgba(220,240,255,0.2)" stroke="#e8eefc" strokeWidth={8} /><rect x={-60} y={-30} width={120} height={130} rx={24} fill="#d9c8a8" /><rect x={-50} y={-190} width={100} height={46} rx={8} fill="#5a6278" stroke={S.ink} strokeWidth={5} /><text x={0} y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#3a2a10">Dy₂O₃</text></g>
    </svg>
    <Label x={480} y={160} text="DELAYS + EXTRA PAPERWORK" t={a + 0.3} size={52} color="#fff" align="center" />
    {s >= tP && <div style={{ position: "absolute", left: 1080, top: 140, transform: `scale(${slam(s, tP)})` }}><PriceTag text="$2,300 / kg" sub="DYSPROSIUM OXIDE · AUG 2026 · N. AMERICA" size={80} /></div>}
    <Src text="Source: S&P Global Platts factbox (Sep 2026)" t={tP + 0.4} />
  </Card>; };

// 45. chart: exports fell and stayed down; metals = small part of cost
export const H23: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tSm = T("These metals");
  const p = prog(s, a + 0.4, 1.6, Easing.inOut(Easing.cubic)); const pts = [[300, 380], [600, 400], [800, 700], [1100, 720], [1400, 710], [1600, 715]];
  return <Card tint="#14101a">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <path d={"M" + pts.map((q) => q.join(",")).join(" L")} pathLength={1} strokeDasharray={`${p} 1`} stroke={CN_RED} strokeWidth={12} fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${CN_RED})` }} />
      {s >= tSm && <g transform={`translate(960,880) scale(${slam(s, tSm)})`}><circle r={100} fill="#3a3f5a" stroke={S.ink} strokeWidth={6} /><path d="M0,0 L0,-100 A100,100 0 0 1 30,-95Z" fill={G} stroke={S.ink} strokeWidth={4} /></g>}
    </svg>
    <Tag x={70} y={70} text="CHINA'S RARE EARTH + MAGNET EXPORTS" sub="S&P GLOBAL · SHAPE ILLUSTRATIVE" t={a + 0.2} cps={26} color={CN_RED} size={38} />
    <Label x={1350} y={560} text="STILL DOWN IN JULY" t={a + 1.8} t2={tSm} size={48} color={R} align="center" />
    {s >= tSm && <Label x={1400} y={840} text="SMALL SLICE OF A PHONE'S COST" t={tSm + 0.2} size={44} color={G} align="center" />}
  </Card>; };

// 46. receipt total
export const H24: React.FC<W> = ({ a, b }) => { const tT = T("Line one A I");
  return <ReceiptScene a={a} b={b} hi={-1} lines={[a - 9, a - 8, a - 7, a - 6]} total={a + 0.8} zoom={1.0} title={undefined} />; };
export const H24b: React.FC<W> = ({ a, b }) => { const { s } = useSec();
  return <Card tint="#24170c"><Cam keys={cam2(a, b, { x: 960, y: 540, z: 1.0 }, { x: 960, y: 520, z: 1.06 })}>
    <Receipt x={960} y={150} t0={a - 5} lines={[a - 9, a - 8, a - 7, a - 6]} hi={0} scale={1.35} total={a - 3} />
    <Label x={960} y={40} text="BIGGEST LINE: AI MEMORY · THE REST: CHIP WAR" t={a + 0.3} size={46} color={G} align="center" />
  </Cam></Card>; };

// 47. card: four icons row (memory, pause, customs, metal)
export const H25: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t = [T("Memory is getting"), T("Shipments are getting"), T("Imports are getting"), T("key metals are getting")];
  const labels = ["MORE EXPENSIVE", "SLOWER", "TAXED", "HARDER TO BUY"]; const cols = [G, R, US_BLUE, CN_RED];
  const icons = [<RamStick w={220} />, <g><rect x={-70} y={-90} width={50} height={180} rx={10} fill={R} stroke={S.ink} strokeWidth={6} /><rect x={20} y={-90} width={50} height={180} rx={10} fill={R} stroke={S.ink} strokeWidth={6} /></g>,
    <g><rect x={-100} y={-70} width={200} height={140} rx={16} fill="none" stroke={US_BLUE} strokeWidth={14} /><text x={0} y={22} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill={US_BLUE}>TAX</text></g>,
    <g><rect x={-50} y={-110} width={100} height={200} rx={24} fill="rgba(220,240,255,0.2)" stroke="#e8eefc" strokeWidth={8} /><rect x={-42} y={-10} width={84} height={90} rx={18} fill="#d9c8a8" /></g>];
  return <Card tint="#16162a"><svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
    {t.map((ti, i) => s >= ti && <g key={i} transform={`translate(${300 + i * 440},520)`}><g transform={`scale(${1.5 * slam(s, ti)})`}>{icons[i]}</g><text x={0} y={260} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={44} fill={cols[i]} stroke="#000" strokeWidth={6} paintOrder="stroke">{labels[i]}</text></g>)}
  </svg></Card>; };

// 48. card: relief? calendar flips to 2028
export const H26: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t28 = T("until twenty twenty-eight");
  const yr = s < a + 1 ? 2026 : s < t28 ? 2027 : 2028;
  return <Card tint="#141a2a">
    <div style={{ position: "absolute", left: 750, top: 260, transform: `rotate(-3deg) scale(${slam(s, a + 0.2)})` }}><Calendar top="RELIEF?" big={`${yr}`} color={yr === 2028 ? R : "#555"} w={420} /></div>
    {s >= t28 && <Label x={960} y={760} text="“NO RELIEF UNTIL 2028” — INTEL CEO (REPORTED)" t={t28 + 0.2} size={48} color="#fff" align="center" />}
  </Card>; };

// 49. card: fuel on the fire
export const H27: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tH = T("burn hotter");
  const grow2 = 0.8 + 0.9 * prog(s, tH - 0.6, 1.0); const pour = prog(s, tH - 1.4, 0.6);
  return <Card tint="#2a1206">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <g transform="translate(960,860)"><Flame k={grow2} /></g>
      <g transform={`translate(1360,${360}) rotate(${-pour * 50})`}><rect x={-80} y={-110} width={160} height={220} rx={16} fill="#c9342a" stroke={S.ink} strokeWidth={7} /><rect x={20} y={-150} width={50} height={44} rx={8} fill="#8a1c14" stroke={S.ink} strokeWidth={6} /><text x={0} y={20} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#fff">CHIP</text><text x={0} y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#fff">WAR</text></g>
      {pour > 0.5 && <path d={`M1300,240 Q1150,400 ${1000},${700}`} stroke="#ffb84a" strokeWidth={10} strokeDasharray="12 14" strokeDashoffset={-s * 80} fill="none" />}
      <text x={960} y={1000} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">AI MEMORY CRUNCH</text>
    </svg>
    <Label x={960} y={80} text="THE FIRE: AI. THE FUEL: THE CHIP WAR." t={a + 0.4} size={56} color={G} align="center" />
  </Card>; };

// 50. store: three tips
export const H28: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t = [T("last year's models"), T("Storage upgrades"), T("a repair can beat"), T("keep an eye on prices")], tG = T("These are general");
  const tips = ["LAST YEAR'S MODEL = OFTEN THE BETTER DEAL", "PICK ONLY THE STORAGE YOU'LL USE", "REPAIR CAN BEAT REPLACE", "WATCH PRICES FOR A FEW WEEKS"];
  return <Place bg="bg_store.jpg" bright={0.55} cam={cam2(a, b, { x: 960, y: 560, z: 1.0 }, { x: 960, y: 560, z: 1.05 })}
    hud={<><div style={{ position: "absolute", left: 760, top: 210, width: 1080, background: "rgba(10,10,16,0.86)", border: "3px solid rgba(255,255,255,0.2)", borderRadius: 20, padding: "26px 34px" }}>
      <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 34, color: "#fff", letterSpacing: "0.1em", marginBottom: 10 }}>BE SMART, NOT SCARED</div>
      {tips.map((tp, i) => <div key={tp} style={{ display: "flex", alignItems: "center", gap: 20, padding: "12px 0", opacity: s >= t[i] ? 1 : 0.25 }}>
        <div style={{ width: 46, height: 46, borderRadius: 10, border: `5px solid ${GR}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 34, color: GR }}>{s >= t[i] ? "✓" : ""}</div>
        <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#fff" }}>{tp}</div></div>)}</div>
      {s >= tG && <Label x={1300} y={880} text="General tips, not financial advice" t={tG} size={40} color="#cfd2ea" align="center" />}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <Leo id="l50" x={400} y={680} R={115} pose={[{ t: 0, p: "fold2" }, { t: t[0], p: "present3" }, { t: t[2], p: "think2" }, { t: t[3], p: "present3" }]} expr={[{ t: 0, e: "smirk" }, { t: t[0], e: "happy" }, { t: t[2], e: "focused" }, { t: t[3], e: "happy" }]} />
    </svg>
  </Place>; };

// 51. ending: datacenter glow + buy now or wait?
export const H29: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tW = T("So will you");
  return <Place bg="bg_datacenter.jpg" bright={0.7} cam={cam2(a, b, { x: 960, y: 540, z: 1.25 }, { x: 960, y: 540, z: 1.0 })} dust="rgba(170,220,255,0.35)"
    hud={<><HandText x={960} y={120} text="The hidden cost comes from AI's hunger for memory." t={a + 0.3} wps={5} size={60} align="center" color="#fff" />
      {s >= tW && <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 50 }}>{[["BUY NOW", GR], ["WAIT", G]].map(([n, c], i) => <div key={n} style={{ transform: `scale(${slam(s, tW + i * 0.2)})`, padding: "22px 60px", borderRadius: 22, background: "rgba(10,10,16,0.88)", border: `6px solid ${c}`, fontFamily: S.bold, fontWeight: 900, fontSize: 70, color: "#fff", boxShadow: `0 0 30px ${c}88` }}>{n}?</div>)}</div>}
      {s >= tW + 1 && <Label x={960} y={780} text="Tell me in the comments" t={tW + 1} size={60} color="#fff" align="center" />}</>} />; };
export { HandText, Particles, Sparkle, V, GR, TW_GOLD };
