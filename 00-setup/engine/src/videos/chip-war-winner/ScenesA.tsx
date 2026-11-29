// chip-war-winner scenes: cold open + "how it started" (0 s .. Round one). Absolute times = voice seconds.
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, Flash, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { BeamUp, BigNum, C, Car, Card, Chip, Coin, Crate, FlagCN, FlagUS, G, GR, Label, MAPW, MapView, MK, OFFICIAL, Pennant, Phone, PLACES, R, Route, Server, slam, Src, Stamp, StandSvg, T, TE, TW_GOLD, US_BLUE, CN_RED, useSpr, V, wxy, q2 } from "./common";
import { Arena, FabSet, plate, WarehouseSet } from "./Sets";
import { Standee } from "../../styles/stickstory/fx2";

const W_WASH = wxy(...(PLACES.wash as unknown as [number, number])), W_TW = wxy(...(PLACES.hsinchu as unknown as [number, number])), W_HK = wxy(...(PLACES.hk as unknown as [number, number]));

// ================= 1. map: new US rule on Thursday → line to Taiwan =================
export const A1_END = T("Within hours") - 0.1;
export const A1: React.FC = () => {
  const { s } = useSec(); const tRule = T("a new American rule"), tKick = T("kicked in");
  const keys: MK[] = [{ t: -0.3, x: 4500, y: 980, z: 0.34, tilt: 22 }, { t: 1.6, x: 4600, y: 960, z: 0.38, tilt: 26 }, { t: 3.0, x: 3600, y: 1000, z: 0.42, tilt: 32 }, { t: A1_END + 0.3, x: 2900, y: 1100, z: 0.9, tilt: 44, rz: -3 }];
  const svg = <>
    <circle cx={W_WASH[0]} cy={W_WASH[1]} r={70 * prog(s, tRule, 0.5)} fill="none" stroke={US_BLUE} strokeWidth={10} />
    <Route a={W_WASH} b={W_TW} bend={-520} t={tKick} color={R} w={12} />
    <circle cx={W_TW[0]} cy={W_TW[1]} r={60 * prog(s, tKick + 0.8, 0.4)} fill="none" stroke={TW_GOLD} strokeWidth={10} />
  </>;
  const stand = <>
    <Standee x={W_WASH[0]} y={W_WASH[1]}><BeamUp t={tRule} h={520} color={US_BLUE} w={60} /></Standee>
    <Standee x={W_TW[0]} y={W_TW[1]}><BeamUp t={tKick + 0.8} h={420} color={TW_GOLD} w={50} /></Standee>
  </>;
  return <AbsoluteFill>
    <MapView map={MAPW} keys={keys} svg={svg} stand={stand} />
    <Tag x={70} y={70} text="THURSDAY · NOV 19, 2026" t={T("Thursday") + 0.05} cps={22} color={R} size={42} />
    <Tag x={70} y={880} text="NEW US RULE" sub="WASHINGTON" t={tRule} cps={20} color={US_BLUE} size={40} />
  </AbsoluteFill>;
};

// ================= 2. fab: the order line to Chinese customers gets a STOP gate =================
export const A2_END = T("Meanwhile") - 0.1;
export const A2: React.FC = () => {
  const { s } = useSec(); const tStop = T("stop"), tNo = T("No more advanced"), tLic = T("Not without a license"), tFrom = T("from Washington");
  const gate = useSpr(tStop, 260, 11);
  const pos = (t: number, i: number) => ((t - A1_END) * 190 + i * 230) % 2070 - 200;
  const blocked = Array.from({ length: 9 }, (_, i) => i).filter((i) => pos(tStop, i) < 1180).sort((a, b) => pos(tStop, b) - pos(tStop, a));
  const crates = Array.from({ length: 9 }, (_, i) => { const xs = pos(tStop, i); let x = pos(s, i);
    if (s > tStop) { const k = blocked.indexOf(i); x = k >= 0 ? interpolate(s, [tStop, tStop + 0.35], [xs, 1150 - k * 135], { ...clamp, easing: Easing.out(Easing.cubic) }) : xs + (s - tStop) * 190; } // blocked crates queue at the gate, passed ones leave
    const bounce = s > tStop && xs < 1180 && xs > 1000 ? Math.abs(Math.sin((s - tStop) * 9)) * 22 * Math.max(0, 1 - (s - tStop)) : 0;
    return <g key={i} transform={`translate(${x},${788 - bounce})`}><Crate w={118} color={C} label="≤16nm" /></g>; });
  const cam = [{ t: A1_END - 0.3, x: 960, y: 540, z: 1.0 }, { t: tStop - 0.4, x: 1000, y: 560, z: 1.06 }, { t: tStop + 0.3, x: 1180, y: 640, z: 1.35 }, { t: tNo + 0.1, x: 1120, y: 700, z: 1.75 }, { t: tLic - 0.2, x: 1120, y: 700, z: 1.78 }, { t: tLic + 0.5, x: 1060, y: 600, z: 1.25 }, { t: A2_END + 0.3, x: 1040, y: 590, z: 1.3 }];
  // ring target (crate label nearest the gate) in world coords at freeze
  const RB = { x: 1091, y: 741, w: 118, h: 94 }; // crate (w 118, body ±0.4w) queued at x=1150, y=788
  return <FabSet cam={cam} shake={[{ t: tStop, amp: 18 }]}
    hud={<>
      <FreezeLook t={tNo} t2={tNo + 0.95} />
      <Tag x={70} y={70} text="CHIP FACTORY · TAIWAN" t={A1_END + 0.2} cps={22} color={TW_GOLD} size={40} />
      {s > tLic && <div style={{ position: "absolute", left: 1220, top: 160 }}><Stamp text="US LICENSE" sub="REQUIRED" t={tFrom} color={R} size={72} rot={-7} /></div>}
    </>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {crates}
      {/* exit to Chinese customers */}
      <g transform="translate(1460,610)"><rect x={0} y={0} width={420} height={210} rx={10} fill="#1b0f14" stroke={S.ink} strokeWidth={6} /><rect x={14} y={14} width={392} height={60} rx={6} fill={CN_RED} /><text x={210} y={56} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#fff">TO CHINESE DESIGNERS</text></g>
      {/* gate slams down */}
      {gate > 0 && <g transform={`translate(1270,${560 + 260 * Math.min(1, gate)})`}><rect x={-26} y={-260} width={52} height={260} fill="url(#gstripe)" stroke={S.ink} strokeWidth={6} />
        <defs><pattern id="gstripe" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="20" height="40" fill="#ff3b30" /><rect x="20" width="20" height="40" fill="#2a0606" /></pattern></defs>
        <rect x={-90} y={-300} width={180} height={60} rx={10} fill="#ff3b30" stroke={S.ink} strokeWidth={6} style={{ filter: "drop-shadow(0 0 20px #ff3b30)" }} /><text x={0} y={-258} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">STOP</text></g>}
      <Shock x={1270} y={800} t={tStop} r={320} color={R} />
      <RingBox {...RB} t={tNo + 0.05} pad={6} sw={6} />
    </svg>
    {s >= tNo + 0.2 && s < tNo + 1.6 && <div style={{ position: "absolute", left: 920, top: 640, fontFamily: S.hand, fontWeight: 700, fontSize: 30, color: "#fff", textShadow: "0 3px 10px #000", opacity: prog(s, tNo + 0.2, 0.15), whiteSpace: "nowrap" }}>ADVANCED CHIPS</div>}
  </FabSet>;
};

// ================= 3. Hong Kong warehouse: 600,000 chips, tug of war =================
export const A3_END = T("This is the chip war") - 0.1;
export const A3: React.FC = () => {
  const { s } = useSec(); const tNum = T("six hundred thousand"), tUS = T("America says"), tCN = T("China won't let");
  const pull = s < tUS ? 0 : s < tCN ? interpolate(s, [tUS, tUS + 0.6], [0, -80], { ...clamp, easing: Easing.out(Easing.back(1.5)) }) : interpolate(s, [tCN, tCN + 0.5, tCN + 1.2], [-80, 70, 40], clamp) + Math.sin(s * 7) * 6;
  const cam = [{ t: A2_END - 0.3, x: 900, y: 520, z: 1.0 }, { t: tNum, x: 900, y: 520, z: 1.06 }, { t: tUS - 0.2, x: 960, y: 560, z: 1.08 }, { t: tUS + 0.6, x: 960, y: 620, z: 1.2 }, { t: A3_END + 0.3, x: 960, y: 630, z: 1.26 }];
  return <WarehouseSet cam={cam} glow={1 + prog(s, tNum, 0.4)}
    hud={<>
      <Tag x={70} y={70} text="HONG KONG" sub="WAREHOUSE" t={A2_END + 0.5} cps={22} color={C} size={42} />
      {s >= tNum && s < tUS + 0.2 && <><BigNum x={960} y={200} t={tNum} text={<span style={{ color: GR }}>600,000</span>} size={150} /><Label x={960} y={370} text="NVIDIA AI CHIPS (Reuters)" t={tNum + 0.4} t2={tUS + 0.2} size={40} align="center" /></>}
    </>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {s >= tUS && <g transform={`translate(${960 + pull},800)`}><g transform={`scale(${slam(s, tUS)})`}><Crate w={260} color={GR} label="AI CHIPS" /></g></g>}
      {s >= tUS && <g transform={`translate(${430 + pull * 0.4},640) scale(${slam(s, tUS)})`}><FlagUS w={170} wave={s * 3} /><path d={`M${200},${260} L${360 + pull},${260}`} stroke={GR} strokeWidth={16} strokeLinecap="round" /><path d={`M${350 + pull},${236} L${380 + pull},${260} L${350 + pull},${284}`} stroke={GR} strokeWidth={14} fill="none" strokeLinecap="round" /></g>}
      {s >= tCN && <g transform={`translate(${1360 + pull * 0.4},640) scale(${slam(s, tCN)})`}><FlagCN w={170} wave={s * 3 + 1} /><path d={`M${-30},${260} L${-190 + pull},${260}`} stroke={R} strokeWidth={16} strokeLinecap="round" /><rect x={-60} y={150} width={24} height={220} fill={R} stroke={S.ink} strokeWidth={4} /></g>}
      {s >= tUS && <text x={960} y={1000} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">{s < tCN ? "US: \"YOU CAN BUY SOME\"" : "CHINA: \"NOT LETTING THEM IN\""}</text>}
    </svg>
  </WarehouseSet>;
};

// ================= 4. black card: this is the chip war =================
export const A4_END = T("Today we score") - 0.1;
export const A4: React.FC = () => {
  const { s } = useSec(); const t3 = T("Three players"), t4 = T("Four years"), tB = T("Tens of billions"), tQ = T("Who is actually");
  const fade = interpolate(s, [tQ - 0.25, tQ], [1, 0], clamp);
  return <Card tint="#1d1438">
    <Cam keys={[{ t: A3_END - 0.3, x: 960, y: 540, z: 1 }, { t: A4_END + 0.3, x: 960, y: 560, z: 1.07 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={60} color="rgba(155,107,255,0.35)" seed="a4" rise={30} /></svg>
      <div style={{ opacity: fade }}>
        <HandText x={960} y={170} text="This is the chip war." t={A3_END + 0.15} wps={4} size={84} align="center" />
        <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
          {s >= t3 && <g transform={`translate(520,430) scale(${slam(s, t3)})`}><FlagUS w={200} wave={s * 3} /></g>}
          {s >= t3 + 0.25 && <g transform={`translate(860,430) scale(${slam(s, t3 + 0.25)})`}><Pennant w={230} color={TW_GOLD} text="TAIWAN" /></g>}
          {s >= t3 + 0.5 && <g transform={`translate(1240,430) scale(${slam(s, t3 + 0.5)})`}><FlagCN w={200} wave={s * 3 + 2} /></g>}
          {s >= tB && Array.from({ length: 26 }, (_, i) => { const st = tB + (i % 13) * 0.07; const u = (s - st) / 1.4; if (u < 0) return null; const x = 200 + (i * 137) % 1520, y = -60 + u * 1300; return <g key={i} transform={`translate(${x},${y}) rotate(${i * 40 + s * 200})`}><Coin r={30} /></g>; })}
        </svg>
        {s >= t4 && <BigNum x={960} y={800} t={t4} text={<><span style={{ color: C }}>2022</span> → <span style={{ color: R }}>2026</span></>} size={96} rot={0} />}
      </div>
      {s >= tQ && <HandText x={960} y={380} text="WHO IS WINNING?" t={tQ} wps={6} size={150} align="center" color={G} glow={G} />}
      <svg width={1920} height={1080} style={{ position: "absolute" }}><Shock x={960} y={480} t={tQ + 0.3} r={900} color={G} /></svg>
    </Cam>
  </Card>;
};

// ================= 5. arena intro: three rounds, three contenders =================
export const A5_END = T("First how did") - 0.1;
export const A5: React.FC = () => {
  const { s } = useSec(); const tUS = T("The United States", A4_END), tTW = T("Taiwan", tUS), tCN = T("China", tTW), tEnd = T("And the ending");
  const pop = (t: number) => [{ t: A4_END - 1, p: "idle" }, { t, p: "cheer", stiff: 220 }, { t: t + 0.9, p: "fold" }];
  const cam = [{ t: A4_END - 0.3, x: 960, y: 520, z: 1.0 }, { t: tUS - 0.3, x: 960, y: 540, z: 1.02 }, { t: tUS + 0.2, x: 560, y: 600, z: 1.35 }, { t: tTW + 0.2, x: 960, y: 620, z: 1.35 }, { t: tCN + 0.2, x: 1360, y: 600, z: 1.35 }, { t: tEnd + 0.1, x: 960, y: 560, z: 1.05 }, { t: A5_END + 0.3, x: 960, y: 560, z: 1.12 }];
  return <Arena cam={cam} spot={(t) => t < tUS ? "all" : t < tTW ? "ace" : t < tCN ? "mei" : t < tEnd ? "wei" : "all"}
    cast={{ ace: { pose: pop(tUS), expr: [{ t: 0, e: "smirk" }, { t: tUS, e: "laugh" }, { t: tUS + 1, e: "smirk" }, { t: tEnd, e: "focused" }] },
      mei: { pose: pop(tTW), expr: [{ t: 0, e: "neutral" }, { t: tTW, e: "happy" }, { t: tEnd, e: "focused" }] },
      wei: { pose: pop(tCN), expr: [{ t: 0, e: "neutral" }, { t: tCN, e: "smirk" }, { t: tEnd, e: "focused" }] } }}
    hud={<>
      <HandText x={960} y={70} text="Three rounds." t={T("Three rounds")} wps={4} size={70} align="center" color="#fff" />
      <svg width={1920} height={1080} style={{ position: "absolute" }}><Sparkle x={960} y={420} t={tEnd + 0.4} size={60} color={G} /></svg>
    </>} />;
};

// ================= 6. chips are the brains: phone, car, servers =================
export const A6_END = T("A human hair") - 0.1;
export const A6: React.FC = () => {
  const { s } = useSec(); const tB = T("Chips are the brains"), tP = T("Your phone"), tC = T("Your car"), tS = T("The giant servers"), tN = T("we measure them in"), tNm = T("nanometres", tN);
  const items: [number, number, React.ReactNode][] = [[tP, 460, <Phone w={150} />], [tC, 960, <Car w={360} />], [tS, 1460, <Server w={200} blink={s} />]];
  const out = interpolate(s, [tN - 0.3, tN], [1, 0], clamp);
  return <Card tint="#102a3a">
    <Cam keys={[{ t: A5_END - 0.3, x: 960, y: 540, z: 1 }, { t: A6_END + 0.3, x: 960, y: 540, z: 1.06 }]}>
      <div style={{ position: "absolute", left: 0, top: 640, width: 1920, height: 440, background: "linear-gradient(rgba(71,215,255,0.12), rgba(0,0,0,0))" }} />
      <HandText x={960} y={60} text="How did we get here?" t={T("First how did") + 0.1} wps={4} size={64} align="center" color="#cfe9ff" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g opacity={out}>{s >= tB && <g transform={`translate(960,330) scale(${slam(s, tB) * (1 - prog(s, tP, 0.4) * 0.45)})`}><Chip w={170} color={C} label="CHIP" /></g>}
          {items.map(([t, x, el], i) => s >= t && <g key={i}><g transform={`translate(${x},640) scale(${slam(s, t)})`}>{el}</g>
            <g transform={`translate(${x + (i === 1 ? 20 : 0)},${i === 1 ? 600 : 640}) scale(${0.25 * prog(s, t + 0.3, 0.3)})`}><Chip w={140} color={C} /></g>
            <ellipse cx={x} cy={830} rx={150} ry={18} fill={C} opacity={0.2} /></g>)}</g>
        {s >= tN && <g opacity={prog(s, tN, 0.3)}><line x1={360} y1={600} x2={1560} y2={600} stroke="#fff" strokeWidth={8} />{Array.from({ length: 41 }, (_, i) => <line key={i} x1={360 + i * 30} y1={600} x2={360 + i * 30} y2={i % 10 === 0 ? 540 : i % 5 === 0 ? 560 : 575} stroke="#fff" strokeWidth={i % 5 === 0 ? 6 : 3} />)}</g>}
      </svg>
      {s >= tNm && <BigNum x={960} y={330} t={tNm} text={<span style={{ color: C }}>NANOMETRES</span>} size={120} rot={-2} />}
      {s >= tNm + 0.4 && <Label x={960} y={660} text="1 nm = one billionth of a metre" t={tNm + 0.4} size={42} align="center" />}
    </Cam>
  </Card>;
};

// ================= 7. hair → transistors → only a few companies =================
export const A7_END = T("On October seventh") - 0.1;
export const A7: React.FC = () => {
  const { s } = useSec(); const tH = T("A human hair"), tSm = T("Smaller usually"), tFew = T("And only a few");
  const zoom = interpolate(s, [tSm - 0.2, tSm + 0.6], [1, 7], { ...clamp, easing: Easing.in(Easing.cubic) }); const showGrid = s >= tSm + 0.45;
  return <Card tint="#14203a">
    {!showGrid && <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "960px 540px" }}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <defs><linearGradient id="hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7a4a28" /><stop offset="50%" stopColor="#c98a52" /><stop offset="100%" stopColor="#5a3418" /></linearGradient></defs>
        <path d={`M-100,${620 - prog(s, tH, 0.6) * 0} C400,420 1500,760 2100,480`} stroke="url(#hair)" strokeWidth={170} fill="none" strokeLinecap="round" opacity={prog(s, tH, 0.5)} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 150 - 60},${560 + Math.sin(i) * 30} q30,-30 60,0`} stroke="#e8b27a" strokeWidth={6} fill="none" opacity={0.45 * prog(s, tH, 0.5)} />)}
      </svg>
      {s >= tH + 0.5 && <Label x={960} y={200} text="HUMAN HAIR ≈ 80,000 nm WIDE" t={tH + 0.5} size={64} align="center" />}
    </AbsoluteFill>}
    {showGrid && <AbsoluteFill style={{ transform: `scale(${interpolate(s, [tSm + 0.45, tSm + 1.2], [1.6, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})` }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 18 * 10 }, (_, i) => { const x = 150 + (i % 18) * 92, y = 120 + Math.floor(i / 18) * 86; const lit = [41, 95, 132].includes(i); const few = s >= tFew;
          return <g key={i}><rect x={x} y={y} width={64} height={58} rx={8} fill={few ? (lit ? G : "#1a2440") : "#2a5d8a"} opacity={few ? (lit ? 1 : 0.6) : 0.55 + 0.35 * Math.sin(i + s * 3)} stroke={lit && few ? "#fff" : "#0b1530"} strokeWidth={3} style={lit && few ? { filter: `drop-shadow(0 0 16px ${G})` } : undefined} /></g>; })}
      </svg>
      <Tag x={70} y={900} text="TRANSISTORS" sub="SMALLER = FASTER + MORE EFFICIENT" t={tSm + 0.6} cps={22} color={C} size={42} />
      {s >= tFew && <Label x={1300} y={930} text="ONLY A FEW CAN MAKE THE SMALLEST" t={tFew + 0.2} size={40} color={G} align="center" />}
    </AbsoluteFill>}
    <Flash t={tSm + 0.45} d={0.3} max={0.7} />
  </Card>;
};

// ================= 8. Washington office: Oct 7 2022, two BLOCKED stamps =================
const OfficeOfficial: React.FC<{ pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: any }[]; x?: number }> = ({ pose, expr, x = 760 }) => {
  const P = usePose2(pose); const E = useExpr2(expr);
  return <Character id="off" x={x} y={560} R={98} L={OFFICIAL} pose={P.pose} impact={P.impact} expr={E} clipY={722} rim="#ffd9a0" />;
};
export const A8_END = T("The goal was simple") - 0.1;
export const A8: React.FC = () => {
  const { s } = useSec(); const tD = T("On October seventh"), tCD = T("The Commerce Department"), tB1 = T("blocked China from"), tB2 = T("and from buying many");
  const cam = [{ t: A7_END - 0.3, x: 960, y: 540, z: 1.0 }, { t: tCD, x: 900, y: 540, z: 1.06 }, { t: tB1 - 0.2, x: 1080, y: 600, z: 1.3 }, { t: A8_END + 0.3, x: 1100, y: 610, z: 1.36 }];
  return <AbsoluteFill style={{ background: "#150d0a" }}>
    <Cam keys={cam} shake={[{ t: tB1 + 0.3, amp: 10 }, { t: tB2 + 0.6, amp: 10 }]}>
      {plate("Office")}
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform="translate(1720,330)"><FlagUS w={170} wave={s * 2} /></g>
        <OfficeOfficial pose={[{ t: 0, p: "fold" }, { t: tCD, p: "present2" }, { t: tB1 - 0.1, p: "stampUp", stiff: 220 }, { t: tB1 + 0.3, p: "stampDown", stiff: 300 }, { t: tB2 + 0.2, p: "stampUp", stiff: 220 }, { t: tB2 + 0.6, p: "stampDown", stiff: 300 }, { t: tB2 + 1.6, p: "fold" }]}
          expr={[{ t: 0, e: "focused" }, { t: tB1, e: "angry" }, { t: tB2 + 1.6, e: "smirk" }]} />
        {s >= tB1 - 0.2 && <g transform={`translate(1060,660) scale(${slam(s, tB1 - 0.2)})`}><Crate w={170} color={GR} label="AI CHIPS" /></g>}
        {s >= tB2 && <g transform={`translate(1290,660) scale(${slam(s, tB2)})`}><Crate w={170} color={V} label="MACHINES" /></g>}
      </svg>
      {s >= tB1 + 0.3 && <div style={{ position: "absolute", left: 960, top: 560 }}><Stamp text="BLOCKED" t={tB1 + 0.3} size={46} rot={-10} /></div>}
      {s >= tB2 + 0.6 && <div style={{ position: "absolute", left: 1200, top: 560 }}><Stamp text="BLOCKED" t={tB2 + 0.6} size={46} rot={6} /></div>}
    </Cam>
    {s >= tD && <div style={{ position: "absolute", left: 70, top: 60, transform: `scale(${slam(s, tD)}) rotate(-4deg)`, transformOrigin: "0 0", background: "#f4efe4", border: "6px solid #111", borderRadius: 14, width: 260, textAlign: "center", boxShadow: "0 14px 30px rgba(0,0,0,0.6)" }}>
      <div style={{ background: R, color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 34, padding: "6px 0", borderRadius: "8px 8px 0 0" }}>OCT 2022</div>
      <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 120, color: "#151515", lineHeight: 1.1 }}>7</div></div>}
    <Tag x={70} y={900} text="US COMMERCE DEPARTMENT" sub="EXPORT CONTROLS" t={tCD} cps={22} color={US_BLUE} size={38} />
  </AbsoluteFill>;
};

// ================= 9. keep China a few generations behind (steps) + AI takes off =================
export const A9_END = T("Then in August") - 0.1;
export const A9: React.FC = () => {
  const { s } = useSec(); const tK = T("Keep China a few"), tNF = T("Not forever"), tAI = T("took off");
  const steps = [0, 1, 2, 3, 4]; const sx = (i: number) => 360 + i * 270, sy = (i: number) => 860 - i * 120;
  const usI = 4, cnI = prog(s, tK, 0.6) * 1.0 + 0.6;
  return <Card tint="#1a1440">
    <Cam keys={[{ t: A8_END - 0.3, x: 960, y: 540, z: 1 }, { t: tNF, x: 960, y: 540, z: 1.04 }, { t: A9_END + 0.3, x: 1060, y: 480, z: 1.1 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {steps.map((i) => <g key={i}><rect x={sx(i) - 135} y={sy(i)} width={270} height={1080 - sy(i)} fill={`hsl(${250 - i * 12},45%,${22 + i * 4}%)`} stroke={S.ink} strokeWidth={6} /><rect x={sx(i) - 135} y={sy(i)} width={270} height={14} fill="#fff" opacity={0.18} />
          <text x={sx(i)} y={sy(i) + 70} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="rgba(255,255,255,0.35)">GEN {i + 1}</text></g>)}
        <g transform={`translate(${sx(usI) - 40},${sy(usI) - 241}) scale(${slam(s, A8_END + 0.2)})`}><FlagUS w={130} wave={s * 3} /></g>
        <g transform={`translate(${sx(Math.round(cnI)) - 40},${sy(Math.round(cnI)) - 241}) scale(${slam(s, A8_END + 0.4)})`}><FlagCN w={130} wave={s * 3 + 1} /></g>
        {s >= tK + 0.3 && <g opacity={prog(s, tK + 0.3, 0.3)}><path d={`M${sx(1) + 60},${sy(1) - 200} L${sx(4) - 80},${sy(4) - 180}`} stroke={G} strokeWidth={8} strokeDasharray="18 14" /><path d={`M${sx(4) - 110},${sy(4) - 200} l30,20 l-34,14`} stroke={G} strokeWidth={8} fill="none" /></g>}
        {s >= tAI - 0.6 && <path d={`M300,1000 C900,980 1300,800 1500,${380 - prog(s, tAI - 0.6, 1.0) * 280}`} pathLength={1} strokeDasharray={`${prog(s, tAI - 0.6, 1.0)} 1`} stroke={GR} strokeWidth={14} fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 14px ${GR})` }} />}
      </svg>
      <Label x={960} y={140} text="A FEW GENERATIONS BEHIND" t={tK + 0.3} size={58} color={G} align="center" />
      {s >= tAI - 0.2 && <Label x={1560} y={60} text="A.I. BOOM" t={tAI - 0.2} size={52} color={GR} align="center" />}
    </Cam>
  </Card>;
};

// ================= 10. Huawei Mate 60 Pro: opened up, 7 nm chip made by SMIC =================
export const A10_END = T("In Washington that") - 0.1;
export const A10: React.FC = () => {
  const { s } = useSec(); const tL = T("Huawei launched"), tO = T("Engineers opened"), t7 = T("seven-nanometre chip"), tM = T("Made in China"), tSM = T("S M I C");
  const open = prog(s, tO + 0.2, 0.7, Easing.inOut(Easing.cubic)); const rise = interpolate(s, [A9_END, A9_END + 0.9], [380, 0], { ...clamp, easing: Easing.out(Easing.back(1.2)) });
  const fz = s >= t7 && s < t7 + 0.95;
  const cam = [{ t: A9_END - 0.3, x: 960, y: 540, z: 1.0 }, { t: tO, x: 960, y: 520, z: 1.04 }, { t: t7 - 0.3, x: 960, y: 520, z: 1.5 }, { t: t7 + 1.0, x: 960, y: 520, z: 1.55 }, { t: A10_END + 0.3, x: 960, y: 540, z: 1.12 }];
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #3b1820 0%, #0c0507 70%)" }}>
    <Cam keys={cam}>
      <div style={{ position: "absolute", left: 560, top: -100, width: 800, height: 1100, background: "linear-gradient(rgba(255,240,220,0.22), rgba(255,240,220,0))", clipPath: "polygon(35% 0, 65% 0, 100% 100%, 0 100%)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <ellipse cx={960} cy={880} rx={330} ry={50} fill="#2a1418" stroke="#5a2a30" strokeWidth={6} /><rect x={630} y={880} width={660} height={200} fill="#1a0b0e" />
        <g transform={`translate(960,${560 + rise})`}>
          <g transform={`translate(${-open * 230},0)`}><Phone w={170} screen="#200a10" /></g>
          <g transform={`translate(${open * 230},0)`}><rect x={-85} y={-170} width={170} height={340} rx={27} fill="#d8cfc4" stroke={S.ink} strokeWidth={7} /><circle cx={-30} cy={-110} r={34} fill="#2a2a2a" stroke={S.ink} strokeWidth={5} /><circle cx={-30} cy={-110} r={16} fill="#47506a" /></g>
          {open > 0.05 && <g opacity={open}><rect x={-150} y={-200} width={300} height={400} rx={20} fill="#0f3b2a" stroke={S.ink} strokeWidth={5} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-130,${-170 + i * 36} h${80 + (i * 37) % 120}`} stroke="#3fa86f" strokeWidth={3} />)}
            <g transform={`scale(${0.5 + 0.5 * open})`}><Chip w={150} color={R} label="7nm" /></g></g>}
        </g>
        <RingBox x={960 - 88} y={560 - 88} w={176} h={176} t={t7 + 0.05} pad={8} sw={7} color={G} />
      </svg>
      {s >= t7 + 0.25 && s < A10_END && <Label x={1100} y={330} text="7 nm · MADE IN CHINA" t={t7 + 0.25} size={36} color={G} />}
    </Cam>
    {fz && <FreezeLook t={t7} t2={t7 + 0.95} />}
    <Tag x={70} y={70} text="AUGUST 2023" sub="HUAWEI MATE 60 PRO" t={tL} cps={22} color={CN_RED} size={42} />
    {s >= tM && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(1520,600) scale(${slam(s, tM)})`}><FlagCN w={170} wave={s * 3} /></g></svg>}
    <Tag x={70} y={900} text="SMIC" sub="CHINA'S BIGGEST CHIPMAKER" t={tSM} cps={22} color={CN_RED} size={42} />
  </AbsoluteFill>;
};

// ================= 11. Washington shock =================
export const A11_END = T("And China doubled") - 0.1;
export const A11: React.FC = () => {
  const { s } = useSec(); const tS = T("that was a shock"), tB = T("The bans were supposed");
  const cam = [{ t: A10_END - 0.3, x: 900, y: 520, z: 1.05 }, { t: tS - 0.1, x: 900, y: 520, z: 1.08 }, { t: tS + 0.25, x: 790, y: 470, z: 1.9 }, { t: A11_END + 0.3, x: 800, y: 480, z: 1.96 }];
  return <AbsoluteFill style={{ background: "#150d0a" }}>
    <Cam keys={cam} shake={[{ t: tS + 0.2, amp: 16 }]}>
      {plate("Office")}
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform="translate(1720,330)"><FlagUS w={170} wave={s * 2} /></g>
        <OfficeOfficial pose={[{ t: 0, p: "fold" }, { t: tS, p: "headGrab", stiff: 260 }, { t: tB + 0.4, p: "shrug" }]} expr={[{ t: 0, e: "focused" }, { t: tS, e: "shock" }, { t: tB + 0.4, e: "worried" }]} />
        {s > tS && Array.from({ length: 7 }, (_, i) => { const u = (s - tS) / 1.6; if (u > 1) return null; return <rect key={i} x={760 + Math.cos(i * 1.3) * 380 * u - 30} y={600 - Math.sin(1 + i) * 300 * u + u * u * 200} width={60} height={78} fill="#f6f1e6" stroke={S.ink} strokeWidth={3} transform={`rotate(${i * 50 + u * 200} ${760 + Math.cos(i * 1.3) * 380 * u} ${600 - Math.sin(1 + i) * 300 * u + u * u * 200})`} />; })}
      </svg>
    </Cam>
    <Label x={960} y={80} text="WASHINGTON: “HOW?!”" t={tS + 0.15} size={64} color="#fff" align="center" />
  </AbsoluteFill>;
};

// ================= 12. China doubles down: Big Fund III, money to the missing parts =================
export const A12_END = T("So the war") - 0.1;
const Icon4: React.FC<{ k: number }> = ({ k }) => k === 0 ? <g><rect x={-60} y={-40} width={120} height={80} rx={10} fill="#cfcbe6" stroke={S.ink} strokeWidth={5} /><rect x={-40} y={-24} width={50} height={30} fill="#1d1a3c" /><rect x={30} y={-60} width={14} height={30} fill="#8a86ad" /></g>
  : k === 1 ? <g><path d="M-30,-60 L30,-60 L30,-20 L60,50 L-60,50 L-30,-20Z" fill="#9fe7ff" opacity={0.85} stroke={S.ink} strokeWidth={5} strokeLinejoin="round" /><rect x={-40} y={10} width={80} height={36} fill={C} opacity={0.7} /></g>
  : k === 2 ? <g><rect x={-60} y={-20} width={120} height={50} rx={6} fill="#2a2f40" stroke={S.ink} strokeWidth={5} /><rect x={-40} y={-50} width={80} height={36} rx={4} fill={G} stroke={S.ink} strokeWidth={4} /></g>
  : <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={-50} y={30 - i * 22} width={100} height={18} rx={3} fill={i % 2 ? "#ffcf5a" : "#f0b23a"} stroke={S.ink} strokeWidth={4} />)}</g>;
export const A12: React.FC = () => {
  const { s } = useSec(); const tF = T("it launched a new state"), tN = T("forty-seven"), tM = T("That money was"), tw = [T("Chipmaking tools"), T("Materials"), T("Advanced packaging"), T("Even the special memory")];
  const names = ["TOOLS", "MATERIALS", "PACKAGING", "AI MEMORY"]; const stack = Math.min(24, Math.floor(prog(s, A11_END, 2.5) * 24));
  const cam = [{ t: A11_END - 0.3, x: 960, y: 560, z: 1.0 }, { t: tN, x: 960, y: 560, z: 1.08 }, { t: tM - 0.1, x: 960, y: 560, z: 1.08 }, { t: tM + 0.6, x: 960, y: 620, z: 0.96 }, { t: A12_END + 0.3, x: 960, y: 620, z: 1.0 }];
  return <Card tint="#3a1214">
    <Cam keys={cam}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Particles w={1920} h={1080} n={50} color="rgba(255,194,61,0.35)" seed="a12" rise={20} />
        <g transform={`translate(960,${s < tM ? 820 : 600}) scale(${s < tM ? 1.6 : 1.1})`}>{Array.from({ length: stack }, (_, i) => <g key={i} transform={`translate(${(i % 4 - 1.5) * 90 + (Math.floor(i / 4) % 2) * 45},${-Math.floor(i / 4) * 26})`}><Coin r={46} /></g>)}</g>
        {s >= tM && tw.map((t, i) => { const x = 330 + i * 420; return <g key={i}>{s >= t && <g transform={`translate(${x},840) scale(${slam(s, t)})`}><Icon4 k={i} /></g>}
          {s >= t && Array.from({ length: 6 }, (_, j) => { const st = t + j * 0.12, u = (s - st) / 0.7; if (u < 0 || u > 1) return null; const p = q2([960, 560], [(960 + x) / 2, 360], [x, 800], u); return <g key={j} transform={`translate(${p[0]},${p[1]})`}><Coin r={18} /></g>; })}
          {s >= t && <text x={x} y={960} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">{names[i]}</text>}</g>; })}
      </svg>
      {s >= tN && s < tM + 0.4 && <BigNum x={960} y={230} t={tN} text={<span style={{ color: G }}>$47.5 BILLION</span>} size={130} />}
    </Cam>
    <Tag x={70} y={70} text="BIG FUND III · 2024" sub="CHINA'S STATE CHIP FUND" t={tF} cps={22} color={G} size={42} />
    <Src text="Source: SCMP / Fortune (344B yuan ≈ $47.5B, May 2024)" t={tN + 0.5} />
  </Card>;
};

// ================= 13. arena: the war was on =================
export const A13_END = T("Round one") - 0.05;
export const A13: React.FC = () => {
  const { s } = useSec(); const tS = T("Time to score");
  return <Arena cam={[{ t: A12_END - 0.3, x: 960, y: 500, z: 1.15 }, { t: A13_END + 0.3, x: 960, y: 560, z: 1.0 }]}
    cast={{ ace: { pose: [{ t: 0, p: "fold" }, { t: tS, p: "flex" }], expr: [{ t: 0, e: "focused" }] }, mei: { pose: [{ t: 0, p: "idle" }, { t: tS, p: "think" }], expr: [{ t: 0, e: "focused" }] }, wei: { pose: [{ t: 0, p: "fold" }, { t: tS, p: "flex" }], expr: [{ t: 0, e: "angry" }] } }}
    hud={<Label x={960} y={90} text="TIME TO SCORE IT" t={tS} size={70} color={G} align="center" />} />;
};
