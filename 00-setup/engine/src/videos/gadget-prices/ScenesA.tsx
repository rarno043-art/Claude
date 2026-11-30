// gadget-prices scenes 1-24: cold open, suspects, line one (memory), phones. Each scene gets its window a..b (voice seconds).
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, Flash, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox, Standee } from "../../styles/stickstory/fx2";
import { BeamUp, BigNum, Card, Chip, CN_RED, Coin, FlagCN, FlagUS, Label, MAPW, MapView, MK, Phone, Route, Server, slam, Src, StandSvg, US_BLUE, wxy } from "../chip-war-winner/common";
import { Bar3D, ChartFloor, FloorLabel, grow } from "../chip-war-winner/Sets";
import { Arrow, C, Console, fade, G, GR, Laptop, Leo, Place, PriceTag, R, RamStick, Receipt, T, V } from "./common";

export type W = { a: number; b: number };
const cam2 = (a: number, b: number, k0: { x: number; y: number; z: number }, k1: { x: number; y: number; z: number }) => [{ t: a - 0.3, ...k0 }, { t: b + 0.3, ...k1 }];

// 1. store: Leo walks in happy
export const G1: React.FC<W> = ({ a, b }) => { const { s } = useSec();
  return <Place bg="bg_store.jpg" cam={cam2(a, b, { x: 960, y: 520, z: 1.0 }, { x: 960, y: 560, z: 1.08 })}
    hud={<Tag x={70} y={70} text="ANY ELECTRONICS STORE" sub="2026" t={a + 0.4} cps={22} color={C} size={40} />}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <g transform={`translate(${interpolate(s, [a, a + 1.6], [-200, 0], { ...clamp, easing: Easing.out(Easing.cubic) })},0)`}>
        <Leo id="l1" x={760} y={640} R={110} pose={[{ t: 0, p: "walk" }, { t: a + 1.6, p: "wave", stiff: 200 }]} expr={[{ t: 0, e: "happy" }, { t: a + 1.6, e: "laugh" }]} /></g>
    </svg>
  </Place>; };

// 2. store: same phone, higher price tag
export const G2: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tP = T("But the price tag"), tH = T("Higher");
  const price = s < tH ? 799 : Math.round(interpolate(s, [tH, tH + 0.6], [799, 899], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <Place bg="bg_store.jpg" cam={[{ t: a - 0.3, x: 760, y: 600, z: 1.35 }, { t: tP - 0.2, x: 760, y: 600, z: 1.42 }, { t: tP + 0.4, x: 860, y: 600, z: 1.6 }, { t: b + 0.3, x: 860, y: 600, z: 1.66 }]} shake={[{ t: tH, amp: 12 }]}
    hud={<>{s >= tP && <div style={{ position: "absolute", left: 1150, top: 240, transform: `scale(${slam(s, tP)})` }}><PriceTag text={`$${price}`} sub={s >= tH ? "SAME PHONE, NEW PRICE" : "NEW PHONE"} color={s >= tH ? R : "#222"} size={110} /></div>}
      {s >= tH && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(1700,300) scale(${slam(s, tH)})`}><Arrow /></g></svg>}
      <Src text="Illustrative prices" t={tP + 0.3} /></>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <Leo id="l2" x={560} y={660} R={110} pose={[{ t: 0, p: "holdUp" }, { t: tH, p: "recoil", stiff: 260 }]} expr={[{ t: 0, e: "happy" }, { t: tP, e: "focused" }, { t: tH, e: "shock" }]} sweat={s > tH}
        prop={<g transform="translate(0,-60) rotate(-10)"><Phone w={70} screen="#1d4a8a" /></g>} />
    </svg>
  </Place>; };

// 3. card: laptops, consoles, memory — all up
export const G3: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t = [T("Laptops"), T("Game consoles", a), T("Even the memory")];
  const items = [<Laptop w={330} />, <Console w={200} />, <RamStick w={300} />];
  return <Card tint="#2a1020">
    <Cam keys={cam2(a, b, { x: 960, y: 540, z: 1 }, { x: 960, y: 540, z: 1.05 })}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {t.map((ti, i) => s >= ti && <g key={i}><g transform={`translate(${420 + i * 540},${600}) scale(${slam(s, ti)})`}>{items[i]}</g>
          <g transform={`translate(${560 + i * 540},${380}) scale(${0.7 * slam(s, ti + 0.2)})`}><Arrow /></g></g>)}
      </svg>
      <Label x={960} y={110} text="IT'S NOT JUST PHONES" t={a + 0.2} size={70} color="#fff" align="center" />
    </Cam>
  </Card>; };

// 4. map: price tags pop up everywhere
const CITIES: [number, number][] = [[-74, 40.7], [-118.2, 34], [-87.6, 41.9], [-0.1, 51.5], [2.35, 48.86], [13.4, 52.5], [77.1, 28.7], [72.9, 19.1], [139.7, 35.7], [127, 37.6], [121.5, 31.2], [116.4, 39.9], [103.8, 1.35], [151.2, -33.9], [-46.6, -23.5], [-99.1, 19.4], [28.98, 41], [100.5, 13.8], [106.8, -6.2], [55.3, 25.2]];
export const G4: React.FC<W> = ({ a, b }) => { const { s } = useSec();
  const keys: MK[] = [{ t: a - 0.3, x: 3300, y: 1300, z: 0.34, tilt: 26 }, { t: b + 0.3, x: 3300, y: 1250, z: 0.37, tilt: 30 }];
  const stand = <>{CITIES.map(([lo, la], i) => { const p = wxy(lo, la); const t = a + 0.3 + i * 0.2; return <Standee key={i} x={p[0]} y={p[1]}>{s >= t && <StandSvg w={260} h={260}><g transform={`scale(${slam(s, t) * 1.6})`}><path d="M-60,-40 L40,-40 L70,0 L40,40 L-60,40Z" fill="#fff6ea" stroke="#000" strokeWidth={8} /><circle cx={40} cy={0} r={9} fill="#222" /><text x={-12} y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill={R}>↑$</text></g></StandSvg>}</Standee>; })}</>;
  return <AbsoluteFill><MapView map={MAPW} keys={keys} stand={stand} /><Label x={960} y={110} text="2026: AGAIN AND AGAIN" t={a + 0.4} size={64} color="#fff" align="center" /></AbsoluteFill>; };

// 5. card: chip war? or something else? → shadowy third suspect
export const G5: React.FC<W> = ({ a, b }) => { const { s, f } = useSec(); const tA = T("The answer is"), tE = T("something else");
  const third = prog(s, tE, 0.6);
  return <Card tint="#141428">
    <Cam keys={cam2(a, b, { x: 960, y: 540, z: 1 }, { x: 960, y: 520, z: 1.08 })}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform={`translate(380,380) scale(${slam(s, a + 0.2)})`}><FlagUS w={220} wave={f / 10} /></g>
        <text x={960} y={560} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={90} fill="#fff" opacity={1 - third * 0.6}>VS</text>
        <g transform={`translate(1320,380) scale(${slam(s, a + 0.4)})`}><FlagCN w={220} wave={f / 10 + 1} /></g>
        {third > 0 && <g opacity={third} transform="translate(960,620)"><ellipse cx={0} cy={330} rx={300} ry={40} fill="#000" opacity={0.6} /><path d="M-260,320 Q-250,-40 0,-60 Q250,-40 260,320Z" fill="#05060d" /><circle cx={0} cy={-170} r={150} fill="#05060d" />
          <ellipse cx={-55} cy={-180} rx={34} ry={20} fill={C} style={{ filter: `drop-shadow(0 0 20px ${C})` }} opacity={0.6 + 0.4 * Math.sin(f / 4)} /><ellipse cx={55} cy={-180} rx={34} ry={20} fill={C} style={{ filter: `drop-shadow(0 0 20px ${C})` }} opacity={0.6 + 0.4 * Math.sin(f / 4)} /></g>}
      </svg>
      <Label x={960} y={90} text="WHO IS CHARGING YOU MORE?" t={a + 0.2} t2={tE} size={66} color="#fff" align="center" />
      {s >= tA && <Label x={960} y={90} text="…OR SOMEONE ELSE?" t={tE} size={70} color={C} align="center" />}
    </Cam>
  </Card>; };

// 6. card: the receipt prints
export const G6: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tR = T("Let's read the receipt");
  return <Card tint="#24170c">
    <Cam keys={[{ t: a - 0.3, x: 960, y: 560, z: 1.0 }, { t: tR, x: 960, y: 520, z: 1.1 }, { t: b + 0.3, x: 960, y: 460, z: 1.3 }]}>
      <div style={{ position: "absolute", left: 610, top: 120, width: 700, height: 120, borderRadius: 20, background: "linear-gradient(#3a3f52,#1a1d26)", border: "6px solid #000" }}><div style={{ margin: "26px auto", width: 520, height: 20, borderRadius: 10, background: "#05060a" }} /></div>
      <Receipt x={960} y={190} t0={a + 0.3} lines={[]} scale={0.95} />
      <Label x={960} y={60} text="FOLLOW THE MONEY" t={a + 0.2} t2={tR} size={60} color={G} align="center" />
    </Cam>
  </Card>; };

// 7. card: phone x-ray — processor + memory
export const G7: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tP = T("called the processor"), tM = T("And memory chips");
  return <Card tint="#0e2033">
    <Cam keys={cam2(a, b, { x: 960, y: 540, z: 1 }, { x: 960, y: 540, z: 1.1 })}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform="translate(960,560)"><rect x={-180} y={-380} width={360} height={760} rx={60} fill="#0c1a2a" stroke="#7fd6ff" strokeWidth={8} opacity={0.9} /><rect x={-150} y={-340} width={300} height={680} rx={40} fill="#0f2a3a" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-130,${-300 + i * 55} h${100 + (i * 37) % 140}`} stroke="#1f5a6a" strokeWidth={4} />)}
          {s >= tP && <g transform={`translate(0,-80) scale(${slam(s, tP)})`}><Chip w={150} color={C} label="CPU" /></g>}
          {s >= tM && [0, 1].map((i) => <g key={i} transform={`translate(${-60 + i * 120},120) scale(${slam(s, tM + i * 0.15)})`}><Chip w={95} color={G} /></g>)}</g>
      </svg>
      {s >= tP && <Label x={1240} y={420} text="← THE BRAIN (PROCESSOR)" t={tP + 0.2} size={42} color={C} />}
      {s >= tM && <Label x={1240} y={640} text="← MEMORY CHIPS" t={tM + 0.2} size={42} color={G} />}
    </Cam>
    <Tag x={70} y={70} text="INSIDE EVERY GADGET" t={a + 0.3} cps={22} color={C} size={40} />
  </Card>; };

// 8. map: the chip war (rules) — US vs China
export const G8: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tW = T("On one side"), tR = T("Those rules decide");
  const WA = wxy(-77.04, 38.9), BJ = wxy(116.4, 39.9);
  const keys: MK[] = [{ t: a - 0.3, x: 4300, y: 1050, z: 0.36, tilt: 28 }, { t: b + 0.3, x: 4300, y: 1000, z: 0.4, tilt: 32 }];
  const stand = <><Standee x={WA[0]} y={WA[1]}><BeamUp t={tW} h={520} color={US_BLUE} w={60} /></Standee><Standee x={BJ[0]} y={BJ[1]}><BeamUp t={tW + 0.3} h={520} color={CN_RED} w={60} /></Standee></>;
  const svg = <>{[0, 1, 2].map((i) => <Route key={i} a={[BJ[0] + 200, BJ[1] + i * 120]} b={[WA[0] - 200, WA[1] + i * 120]} bend={-300 + i * 60} t={tW + 1 + i * 0.3} color={R} w={14} />)}</>;
  return <AbsoluteFill><MapView map={MAPW} keys={keys} stand={stand} svg={svg} />
    <Label x={960} y={110} text="SIDE 1: THE CHIP WAR" t={tW} t2={tR} size={64} color={R} align="center" />
    {s >= tR && <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center", gap: 30 }}>{["EXPORT RULES", "TARIFFS", "METAL BANS"].map((t, i) => <div key={t} style={{ transform: `scale(${slam(s, tR + i * 0.25)})`, padding: "14px 30px", background: "rgba(10,8,14,0.85)", border: `5px solid ${R}`, borderRadius: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: "#fff" }}>{t}</div>)}</div>}
  </AbsoluteFill>; };

// 9. datacenter: the hungry new customer
export const G9: React.FC<W> = ({ a, b }) => { const { s, f } = useSec();
  return <Place bg="bg_datacenter.jpg" cam={cam2(a, b, { x: 960, y: 560, z: 1.0 }, { x: 960, y: 540, z: 1.2 })} dust="rgba(170,220,255,0.35)"
    hud={<><Label x={960} y={110} text="SIDE 2: ARTIFICIAL INTELLIGENCE" t={a + 0.3} size={64} color={C} align="center" /><Tag x={70} y={900} text="AI DATA CENTRES" sub="A HUNGRY NEW CUSTOMER" t={a + 0.6} cps={22} color={C} size={40} /></>}>
    <div style={{ position: "absolute", left: 660, top: 300, width: 600, height: 500, background: `radial-gradient(ellipse, rgba(71,215,255,${0.25 + 0.1 * Math.sin(f / 5)}), rgba(0,0,0,0) 65%)`, mixBlendMode: "screen" }} />
  </Place>; };

// 10. card: the twist — line one comes from AI
export const G10: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tA = T("It comes from"), tAI = T("A I", tA);
  return <Card tint="#24170c">
    <Cam keys={[{ t: a - 0.3, x: 960, y: 520, z: 1.05 }, { t: b + 0.3, x: 960, y: 500, z: 1.12 }]}>
      <Receipt x={960} y={140} t0={a - 5} lines={[a + 0.6]} hi={0} scale={0.95} />
      {/* ring: first receipt line. receipt left = 960-620*0.95/2 = 665; line box y ≈ 140 + (30+48+34+24)*0.95 */}
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><RingBox x={665 + 24 * 0.95} y={140 + 132 * 0.95} w={572 * 0.95} h={60 * 0.95} t={a + 1.2} pad={10} sw={7} /></svg>
    </Cam>
    <FreezeLook t={a + 1.2} t2={a + 2.1} />
    {s >= tAI && <BigNum x={960} y={760} t={tAI} text={<span style={{ color: C }}>IT'S A.I.</span>} size={150} />}
  </Card>; };

// 11. map: who makes memory (Korea + USA)
export const G11: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tS = T("Samsung"), tH = T("S K Hynix"), tM = T("Micron");
  const KO = wxy(127.0, 36.99), KO2 = wxy(127.44, 37.27), ID = wxy(-116.2, 43.62);
  const keys: MK[] = [{ t: a - 0.3, x: 4000, y: 1000, z: 0.38, tilt: 28 }, { t: b + 0.3, x: 4050, y: 950, z: 0.42, tilt: 34 }];
  const stand = <><Standee x={KO[0] - 40} y={KO[1]}><BeamUp t={tS} h={460} color={G} w={50} /></Standee><Standee x={KO2[0] + 60} y={KO2[1]}><BeamUp t={tH} h={460} color={G} w={50} /></Standee><Standee x={ID[0]} y={ID[1]}><BeamUp t={tM} h={460} color={G} w={50} /></Standee></>;
  return <AbsoluteFill><MapView map={MAPW} keys={keys} stand={stand} />
    <Label x={960} y={110} text="LINE 1: MEMORY" t={a + 0.1} size={70} color={G} align="center" />
    <Tag x={70} y={760} text="SAMSUNG" sub="SOUTH KOREA" t={tS} cps={22} color={G} size={38} /><Tag x={70} y={862} text="SK HYNIX" sub="SOUTH KOREA" t={tH} cps={22} color={G} size={38} /><Tag x={70} y={964} text="MICRON" sub="USA" t={tM} cps={22} color={G} size={38} />
  </AbsoluteFill>; };

// 12. datacenter: memory flows mostly to AI, a trickle to phones
export const G12: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tP = T("It's more profitable");
  const chips = Array.from({ length: 24 }, (_, i) => { const st = a + 0.2 + i * 0.33, u = (s - st) / 1.6; if (u < 0 || u > 1) return null; const toPhone = i % 6 === 5;
    const end = toPhone ? [1620, 800] : [820, 470]; const p = [interpolate(u, [0, 1], [180, end[0]]), interpolate(u, [0, 1], [880, end[1]]) - Math.sin(u * Math.PI) * 160];
    return <g key={i} transform={`translate(${p[0]},${p[1]})`}><RamStick w={90} /></g>; });
  return <Place bg="bg_datacenter.jpg" cam={cam2(a, b, { x: 960, y: 540, z: 1.05 }, { x: 960, y: 560, z: 1.12 })} dust="rgba(170,220,255,0.35)"
    hud={<>{s >= tP && <Label x={960} y={110} text="AI MEMORY = MORE PROFIT" t={tP} size={60} color={G} align="center" />}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <g transform="translate(820,520)"><Server w={260} blink={s} /></g><ellipse cx={820} cy={760} rx={260} ry={40} fill={C} opacity={0.25} />
      <g transform="translate(1620,800)"><Phone w={110} /></g>
      {chips}
      <text x={820} y={840} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff" stroke="#000" strokeWidth={8} paintOrder="stroke">AI SERVERS</text>
      <text x={1620} y={620} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#fff" stroke="#000" strokeWidth={8} paintOrder="stroke">YOUR PHONE</text>
    </svg>
  </Place>; };

// 13. card: HBM tower + factories take years
export const G13: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tY = T("And building brand");
  const n = Math.min(8, Math.floor(prog(s, a + 0.3, 2.4) * 8));
  return <Card tint="#2a2208">
    <Cam keys={cam2(a, b, { x: 960, y: 540, z: 1 }, { x: 960, y: 520, z: 1.06 })}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g opacity={s < tY ? 1 : 0.25}><g transform="translate(700,600)"><Chip w={260} color={GR} label="AI" /></g>
          {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(1100,${780 - i * 52})`}><path d="M-120,0 L0,-40 L120,0 L0,40Z" fill={i % 2 ? "#ffcf5a" : "#f0b23a"} stroke={S.ink} strokeWidth={5} /><path d="M-120,0 L0,40 L0,58 L-120,18Z" fill="#b97d16" stroke={S.ink} strokeWidth={4} /><path d="M120,0 L0,40 L0,58 L120,18Z" fill="#8e5d0d" stroke={S.ink} strokeWidth={4} /></g>)}</g>
        {s >= tY && <g transform={`translate(1460,620) scale(${slam(s, tY)})`}><rect x={-200} y={-40} width={400} height={180} fill="none" stroke="#f2b21f" strokeWidth={8} strokeDasharray="20 14" /><path d="M-160,140 L-160,-160 L160,-160" stroke="#f2b21f" strokeWidth={12} fill="none" /><rect x={110} y={-140} width={40} height={30} fill="#f2b21f" /></g>}
      </svg>
      <Label x={960} y={110} text="HBM: HIGH BANDWIDTH MEMORY" t={a + 0.2} t2={tY} size={58} color={G} align="center" />
      {s >= tY && <Label x={1460} y={860} text="NEW FACTORIES TAKE YEARS" t={tY + 0.2} size={50} color="#fff" align="center" />}
    </Cam>
  </Card>; };

// 14. card: supply/demand seesaw
export const G14: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tW = T("And when there");
  const tilt = interpolate(s, [a + 0.5, a + 1.5, tW, tW + 0.6], [0, 6, 6, 15], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return <Card tint="#14203a">
    <Cam keys={cam2(a, b, { x: 960, y: 560, z: 1 }, { x: 960, y: 540, z: 1.06 })}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <path d="M960,700 L900,820 L1020,820Z" fill="#c9ccd9" stroke={S.ink} strokeWidth={6} />
        <g transform={`rotate(${tilt} 960 700)`}><rect x={460} y={684} width={1000} height={28} rx={8} fill="#8a8fa6" stroke={S.ink} strokeWidth={6} />
          <g transform="translate(560,640)">{Array.from({ length: 3 }, (_, i) => <g key={i} transform={`translate(${i * 60 - 60},0)`}><RamStick w={70} /></g>)}<text x={0} y={-60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">SUPPLY</text></g>
          <g transform="translate(1360,620)">{[[-90, 0], [0, 0], [90, 0], [-45, -70], [45, -70]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}><Phone w={50} screen="#2a6fd6" /></g>)}<text x={0} y={-150} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">DEMAND</text></g></g>
      </svg>
      {s >= tW + 0.4 && <div style={{ position: "absolute", left: 1300, top: 200, transform: `scale(${slam(s, tW + 0.4)})` }}><PriceTag text="PRICE ↑" color={R} size={80} /></div>}
    </Cam>
    <Label x={960} y={110} text="LESS MEMORY LEFT FOR GADGETS" t={a + 0.2} size={56} color="#fff" align="center" />
  </Card>; };

// 15. chart: +90% in Q1, +10-15% forecast Q4
export const G15: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t90 = T("about ninety percent"), tQ = T("another ten to fifteen");
  const h0 = 180 * grow(s, a + 0.3), h1 = 180 * grow(s, a + 0.3) + 160 * grow(s, t90 - 0.4, 0.7), h2 = 40 * grow(s, tQ);
  return <AbsoluteFill>
    <ChartFloor tilt={interpolate(s, [a, b], [62, 54], clamp)} z={interpolate(s, [a, b], [0.92, 1.0], clamp)} color="#ffc23d" bg="radial-gradient(ellipse at 50% 20%, #3a2a10 0%, #120c03 60%, #050301 100%)">
      <Bar3D x={-380} h={h0} c1="#8a7cff" c2="#2a1d6a" top="#cfc8ff" /><Bar3D x={60} h={h1} c1="#ff4234" c2="#6a0e08" top="#ffb0a6" glow="rgba(255,66,52,0.6)" />
      {s >= tQ && <div style={{ transformStyle: "preserve-3d" }}><Bar3D x={60} h={h1 + h2} c1="#ffc23d" c2="#8a5a08" top="#ffe9a8" /></div>}
      <FloorLabel x={-380} text="END 2025" color="#cfc8ff" o={grow(s, a + 0.3, 0.3)} /><FloorLabel x={60} text="2026" color="#ffb0a6" o={grow(s, a + 0.3, 0.3)} />
    </ChartFloor>
    <Tag x={70} y={70} text="MEMORY CHIP PRICES" t={a + 0.2} cps={22} color={G} size={40} />
    {s >= t90 && <BigNum x={1460} y={260} t={t90} text={<span style={{ color: R }}>+90%</span>} size={150} />}
    {s >= t90 && <Label x={1460} y={430} text="Q1 2026 ALONE" t={t90 + 0.2} size={44} align="center" />}
    {s >= tQ && <Label x={1460} y={520} text="+10–15% MORE · Q4 (FORECAST)" t={tQ} size={44} color={G} align="center" />}
    <Src text="Sources: ITIF (Q1 2026 DRAM prices) · TrendForce 4Q26 contract forecast · bars illustrative" t={t90 + 0.5} />
  </AbsoluteFill>; };

// 16. card: PC memory pipe narrows, server pipe widens (reported plan 2027)
export const G16: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const n = prog(s, a + 1.5, 2.0, Easing.inOut(Easing.cubic));
  return <Card tint="#1a1440">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <rect x={200} y={420} width={300} height={240} rx={20} fill="#2a2f3c" stroke={S.ink} strokeWidth={8} /><text x={350} y={560} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">MEMORY FAB</text>
      <path d={`M500,${470} C800,${470} 900,${300} 1300,${300 - 40 * n}`} stroke={C} strokeWidth={60 + 50 * n} fill="none" opacity={0.85} />
      <path d={`M500,${610} C800,${610} 900,${780} 1300,${780}`} stroke={G} strokeWidth={60 - 36 * n} fill="none" opacity={0.85} />
      <g transform="translate(1440,280)"><Server w={150} blink={s} /></g><text x={1640} y={300} fontFamily={S.bold} fontWeight={900} fontSize={42} fill={C}>SERVERS</text>
      <g transform="translate(1440,780)"><Laptop w={220} /></g><text x={1640} y={800} fontFamily={S.bold} fontWeight={900} fontSize={42} fill={G}>PCs</text>
    </svg>
    {s >= a + 1.5 && <BigNum x={1000} y={860} t={a + 1.5} text={<span style={{ color: G }}>PC MEMORY −20%+</span>} size={80} rot={0} />}
    <Tag x={70} y={70} text="KOREAN MAKERS' PLAN FOR 2027" sub="REPORTED BY TRENDFORCE" t={a + 0.3} cps={24} color={G} size={40} />
  </Card>; };

// 17. store: three spotlights (phone, laptop, console)
export const G17: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tT = T("Let's look at three");
  return <Place bg="bg_store.jpg" cam={cam2(a, b, { x: 960, y: 560, z: 1.0 }, { x: 960, y: 560, z: 1.05 })} bright={0.6}
    hud={<Label x={960} y={110} text="HOW DOES IT REACH YOUR WALLET?" t={a + 0.3} size={58} color="#fff" align="center" />}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {[[480, <Phone w={120} />], [960, <Laptop w={300} />], [1440, <Console w={170} />]].map(([x, el], i) => { const t = tT + i * 0.3; if (s < t) return null; return <g key={i}><polygon points={`${(x as number) - 60},0 ${(x as number) + 60},0 ${(x as number) + 230},900 ${(x as number) - 230},900`} fill="#fff4d6" opacity={0.18} /><ellipse cx={x as number} cy={900} rx={230} ry={36} fill="#fff4d6" opacity={0.25} /><g transform={`translate(${x},${700}) scale(${slam(s, t)})`}>{el as React.ReactNode}</g></g>; })}
    </svg>
  </Place>; };

// 18. store: phones +6.9%
export const G18: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t69 = T("six point nine");
  return <Place bg="bg_store.jpg" cam={cam2(a, b, { x: 700, y: 600, z: 1.3 }, { x: 680, y: 620, z: 1.42 })}
    hud={<>{s >= t69 && <div style={{ position: "absolute", left: 1150, top: 220, transform: `scale(${slam(s, t69)})` }}><PriceTag text="+6.9%" sub="AVERAGE PHONE PRICE · 2026" size={110} /></div>}
      <Tag x={70} y={70} text="PHONES" sub="COUNTERPOINT ESTIMATE" t={a + 0.3} cps={22} color={C} size={44} /><Src text="Source: Counterpoint Research via Android Authority (2026 forecast)" t={t69 + 0.4} /></>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <Leo id="l18" x={520} y={680} R={110} pose={[{ t: 0, p: "holdUp" }, { t: t69, p: "think2" }]} expr={[{ t: 0, e: "focused" }, { t: t69, e: "worried" }]} prop={<g transform="translate(0,-60) rotate(-10)"><Phone w={70} /></g>} />
    </svg>
  </Place>; };

// 19. card: IDC flips forecast; TrendForce: ~10% fewer phones
export const G19: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t2 = T("about two percent more"), t10 = T("ten percent fewer");
  const flip = interpolate(s, [t2 - 0.3, t2 + 0.3], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const shrink = prog(s, t10, 0.6);
  return <Card tint="#0e2033">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <g transform={`translate(520,560) rotate(${180 - flip * 180})`}><Arrow color={flip > 0.5 ? R : GR} s={2} /></g>
      <text x={520} y={850} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={56} fill="#fff">{flip > 0.5 ? "+2%" : "SLIGHTLY CHEAPER"}</text>
      {s >= t10 - 0.4 && <g>{Array.from({ length: 10 }, (_, i) => <g key={i} opacity={i === 9 ? 1 - shrink : 1} transform={`translate(${1200 + (i % 5) * 110},${480 + Math.floor(i / 5) * 230 + (i === 9 ? shrink * 200 : 0)})`}><Phone w={70} /></g>)}</g>}
      {s >= t10 && <text x={1420} y={900} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={56} fill={R}>≈ −10% SHIPPED</text>}
    </svg>
    <Tag x={70} y={70} text="IDC FORECAST" sub="AVERAGE PHONE PRICE" t={a + 0.2} cps={22} color={C} size={40} />
    {s >= t10 && <Tag x={1200} y={70} text="TRENDFORCE" sub="2026 SHIPMENTS" t={t10} cps={22} color={R} size={40} />}
  </Card>; };

// 20. budget phone on a scale: build cost up to +30%
export const G20: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t30 = T("up to thirty percent");
  const needle = interpolate(s, [a + 0.3, t30, t30 + 0.6], [-60, -60, 50], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
  return <Card tint="#2a1020">
    <Cam keys={cam2(a, b, { x: 960, y: 560, z: 1 }, { x: 960, y: 540, z: 1.06 })}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <rect x={660} y={700} width={600} height={160} rx={30} fill="#e9eaf0" stroke={S.ink} strokeWidth={8} /><rect x={700} y={680} width={520} height={30} rx={10} fill="#c9ccd9" stroke={S.ink} strokeWidth={6} />
        <circle cx={960} cy={790} r={60} fill="#fff" stroke={S.ink} strokeWidth={6} /><line x1={960} y1={790} x2={960 + Math.sin(needle * Math.PI / 180) * 50} y2={790 - Math.cos(needle * Math.PI / 180) * 50} stroke={needle > 0 ? R : "#333"} strokeWidth={8} strokeLinecap="round" />
        <g transform="translate(960,520)"><Phone w={120} /></g>
        <text x={960} y={330} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={48} fill="#fff">PHONE UNDER $200</text>
      </svg>
      {s >= t30 && <BigNum x={1500} y={480} t={t30} text={<span style={{ color: R }}>+30%</span>} size={150} />}
      {s >= t30 && <Label x={1500} y={650} text="COST TO BUILD (UP TO)" t={t30 + 0.2} size={44} align="center" />}
    </Cam>
    <Tag x={70} y={70} text="CHEAPEST PHONES HIT HARDEST" t={a + 0.3} cps={22} color={R} size={40} />
    <Src text="Source: Counterpoint via Android Authority" t={t30 + 0.4} />
  </Card>; };

// 21. pie: memory slice of a cheap phone swells
export const G21: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const tD = T("When memory doubles");
  const pct = interpolate(s, [tD, tD + 0.8], [0.2, 0.4], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const A = pct * Math.PI * 2, R0 = 280, cx = 960, cy = 580;
  return <Card tint="#14203a">
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <circle cx={cx} cy={cy} r={R0} fill="#3a3f5a" stroke={S.ink} strokeWidth={8} />
      <path d={`M${cx},${cy} L${cx},${cy - R0} A${R0},${R0} 0 ${A > Math.PI ? 1 : 0} 1 ${cx + Math.sin(A) * R0},${cy - Math.cos(A) * R0} Z`} fill={G} stroke={S.ink} strokeWidth={8} style={{ filter: `drop-shadow(0 0 18px ${G})` }} />
      <text x={cx - 90} y={cy + 90} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#cfd2ea">EVERYTHING ELSE</text>
      <text x={cx + 130} y={cy - 100} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#1d1406">MEMORY</text>
    </svg>
    <Label x={960} y={110} text="A CHEAP PHONE'S COST (ILLUSTRATIVE)" t={a + 0.2} size={54} color="#fff" align="center" />
    {s >= tD && <Label x={1550} y={540} text="NO ROOM TO HIDE IT" t={tD + 0.6} size={50} color={R} align="center" />}
  </Card>; };

// 22. premium phone: build cost +38%, memory x4 (freeze + ring)
export const G22: React.FC<W> = ({ a, b }) => { const { s, f } = useSec(); const t38 = T("thirty-eight percent"), t4 = T("roughly four times");
  const spin = Math.cos(f / 12); const big = 1 + 1.2 * prog(s, t4, 0.6);
  return <Card tint="#1a1030">
    <Cam keys={[{ t: a - 0.3, x: 960, y: 540, z: 1 }, { t: t4 - 0.2, x: 960, y: 540, z: 1.04 }, { t: t4 + 0.6, x: 1320, y: 560, z: 1.3 }, { t: b + 0.3, x: 1320, y: 560, z: 1.32 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform={`translate(620,560) scale(${spin},1)`}><Phone w={250} screen={spin > 0 ? "#2a1a4a" : "#d8cfc4"} /></g>
        {s >= t4 - 0.2 && <g transform={`translate(1320,560) scale(${big})`}><Chip w={100} color={G} /></g>}
        <RingBox x={1320 - 57 * 2.2} y={560 - 57 * 2.2} w={114 * 2.2} h={114 * 2.2} t={t4 + 0.6} pad={10} sw={7} />
      </svg>
      {s >= t4 + 0.7 && <Label x={1320} y={260} text="MEMORY COST ≈ ×4 IN A YEAR" t={t4 + 0.7} size={44} color={G} align="center" />}
    </Cam>
    <FreezeLook t={t4 + 0.6} t2={t4 + 1.5} />
    <Tag x={70} y={70} text="iPHONE 18 PRO" sub="COST TO BUILD · TRENDFORCE ESTIMATE" t={a + 0.3} cps={22} color={V} size={42} />
    {s >= t38 && s < t4 && <BigNum x={1300} y={420} t={t38} text={<span style={{ color: R }}>+38%</span>} size={170} />}
    <Src text="Source: TrendForce via HotHardware / The Standard (256GB model vs iPhone 17 Pro)" t={t38 + 0.4} />
  </Card>; };

// 23. price range slider $50 → $300 + Nothing CEO quote card
export const G23: React.FC<W> = ({ a, b }) => { const { s } = useSec(); const t50 = T("about fifty dollars"), t300 = T("three hundred dollars"), tAb = T("absorbing part"), tN = T("Some brands"), tQ = T("Nothing's boss");
  const v = s < t50 ? 0 : interpolate(s, [t50, t300 + 0.4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return <Card tint="#14203a">
    {s < tN && <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <rect x={360} y={520} width={1200} height={30} rx={15} fill="#2a2f45" stroke="#fff" strokeWidth={4} /><rect x={360} y={520} width={1200 * v} height={30} rx={15} fill={`url(#sl)`} />
      <defs><linearGradient id="sl"><stop offset="0%" stopColor={GR} /><stop offset="100%" stopColor={R} /></linearGradient></defs>
      <circle cx={360 + 1200 * v} cy={535} r={40} fill="#fff" stroke={S.ink} strokeWidth={6} />
      <text x={360} y={640} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill={GR}>+$50</text><text x={1560} y={640} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill={R}>+$300</text>
    </svg>}
    {s < tN && <Label x={960} y={240} text="RETAIL PRICE FORECASTS" t={a + 0.2} size={58} color="#fff" align="center" />}
    {s >= tAb && s < tN && <Label x={960} y={760} text="APPLE REPORTEDLY ABSORBING PART OF IT" t={tAb} size={46} color={G} align="center" />}
    {s >= tQ && <div style={{ position: "absolute", left: 360, top: 300, width: 1200, padding: "40px 60px", background: "#f6f1e6", border: "8px solid #000", borderRadius: 24, transform: `rotate(-2deg) scale(${slam(s, tQ)})`, boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }}>
      <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 64, color: "#1d1d24" }}>“Our phones will cost more in 2026.”</div>
      <div style={{ fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: "#666", marginTop: 16 }}>— CEO of phone maker Nothing (paraphrased, Android Central)</div></div>}
    {s >= tN && s < tQ && <Label x={960} y={500} text="SOME BRANDS SWALLOW IT. OTHERS DON'T." t={tN} size={58} color="#fff" align="center" />}
  </Card>; };
export { HandText, Particles, Shock, Sparkle, Flash, R };
