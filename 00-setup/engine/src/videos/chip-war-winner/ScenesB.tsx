// chip-war-winner scenes: Round one (USA) + Round two (Taiwan).
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, Flash, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox, Standee } from "../../styles/stickstory/fx2";
import { axy, BeamUp, BigNum, C, Card, Chip, CN_RED, Coin, Crate, Doc, FlagCN, G, GR, Label, MAPA, MAPW, MapView, MK, PLACES, q2, R, Route, slam, Src, Stamp, StandSvg, T, TW_GOLD, US_BLUE, V, Wafer, wxy } from "./common";
import { A13_END } from "./ScenesA";
import { Arena, Bar3D, ChartFloor, FabSet, FloorLabel, grow, plate, RoundCard, Scorecard } from "./Sets";

const P = (k: keyof typeof PLACES) => PLACES[k] as unknown as [number, number];
const W_CLARA = wxy(...P("clara")), W_AZ = wxy(...P("arizona")), W_TW = wxy(...P("hsinchu")), W_VELD = wxy(...P("veld")), W_SH = wxy(...P("shanghai")), W_WASH = wxy(...P("wash"));
const A_HS = axy(...P("hsinchu")), A_TN = axy(...P("tainan"));
export const SCORE_ROWS = (tUS: number, tTW: number, tCN: number, t0 = 0) => [
  { name: "USA", color: US_BLUE, t: t0, win: "THE FRONTIER", tw: tUS, note: "* needs someone else's factory", tn: tUS + 0.8 },
  { name: "TAIWAN", color: TW_GOLD, t: t0, win: "THE FACTORY", tw: tTW },
  { name: "CHINA", color: CN_RED, t: t0, win: "ITS OWN MARKET", tw: tCN }];

// ================= 14. ROUND 1 =================
export const B1_END = T("America's superpower") - 0.1;
export const B1: React.FC = () => {
  const tR = T("Round one");
  return <Arena cam={[{ t: A13_END - 0.3, x: 960, y: 560, z: 1.0 }, { t: tR + 0.3, x: 620, y: 600, z: 1.3 }, { t: B1_END + 0.3, x: 600, y: 600, z: 1.36 }]} spot={() => "ace"}
    cast={{ ace: { pose: [{ t: 0, p: "fold" }, { t: tR + 0.5, p: "flex", stiff: 220 }], expr: [{ t: 0, e: "focused" }, { t: tR + 0.5, e: "laugh" }] }, mei: { pose: [{ t: 0, p: "idle" }], expr: [{ t: 0, e: "neutral" }] }, wei: { pose: [{ t: 0, p: "fold" }], expr: [{ t: 0, e: "focused" }] } }}
    hud={<><RoundCard n={1} t={tR} t2={B1_END + 0.3} color={US_BLUE} who="THE UNITED STATES" /><Flash t={tR} d={0.25} max={0.4} /></>} />;
};

// ================= 15. design: California blueprints + the tools =================
export const B2_END = T("The most famous") - 0.1;
const Blueprint: React.FC<{ t: number }> = ({ t }) => { const { s } = useSec(); const u = prog(s, t, 0.7);
  return <g><rect x={-200} y={-150} width={400 * u} height={300} fill="#1c4fa8" stroke="#bcd4ff" strokeWidth={6} />{u > 0.3 && <g opacity={u}>{Array.from({ length: 6 }, (_, i) => <line key={i} x1={-180} y1={-120 + i * 50} x2={-180 + 360 * u} y2={-120 + i * 50} stroke="#7fa8ff" strokeWidth={2} />)}
    <rect x={-120} y={-90} width={120 * u} height={120} fill="none" stroke="#fff" strokeWidth={5} /><rect x={20} y={-60} width={140 * u} height={60} fill="none" stroke="#fff" strokeWidth={5} /><circle cx={80} cy={60} r={36 * u} fill="none" stroke="#fff" strokeWidth={5} /></g>}
    <rect x={-216} y={-160} width={26} height={320} rx={12} fill="#e8eefc" stroke={S.ink} strokeWidth={5} /></g>; };
export const B2: React.FC = () => {
  const { s } = useSec(); const tD = T("is design"), tN = [T("Nvidia", B1_END), T("A M D", B1_END), T("Apple", B1_END), T("Qualcomm")], tBP = T("The blueprints"), tCal = T("in California"), tTools = T("America also controls"), tSW = T("The software"), tMach = T("many of the machines used to build");
  const keys: MK[] = [{ t: B1_END - 0.3, x: 4800, y: 900, z: 0.45, tilt: 30 }, { t: tD, x: 5150, y: 860, z: 1.0, tilt: 46, rz: -4 }, { t: tTools - 0.2, x: 5200, y: 850, z: 1.05, tilt: 48, rz: -4 }, { t: tTools + 0.6, x: 5500, y: 900, z: 0.7, tilt: 40, rz: -2 }, { t: B2_END + 0.3, x: 5520, y: 900, z: 0.74, tilt: 40 }];
  const names = ["NVIDIA", "AMD", "APPLE", "QUALCOMM"];
  const stand = <>
    <Standee x={W_CLARA[0]} y={W_CLARA[1]}><BeamUp t={tD} h={380} color={US_BLUE} w={44} />{s >= tBP && <StandSvg w={500} h={360} lift={150}><Blueprint t={tBP} /></StandSvg>}</Standee>
    <Standee x={W_CLARA[0] + 520} y={W_CLARA[1] + 160}>{s >= tSW && <StandSvg w={360} h={300}><g transform={`scale(${slam(s, tSW)})`}><rect x={-140} y={-110} width={280} height={180} rx={14} fill="#1a1f2e" stroke={S.ink} strokeWidth={8} /><rect x={-122} y={-92} width={244} height={144} fill="#2a6fd6" /><path d="M-100,-60 h80 v60 h-80Z M10,-60 h90 M10,-30 h70 M10,0 h90" stroke="#cfe2ff" strokeWidth={6} fill="none" /><rect x={-30} y={70} width={60} height={40} fill="#3a4152" /></g></StandSvg>}</Standee>
    <Standee x={W_CLARA[0] + 980} y={W_CLARA[1] + 60}>{s >= tMach && <StandSvg w={380} h={300}><g transform={`scale(${slam(s, tMach)})`}><rect x={-150} y={-100} width={300} height={190} rx={14} fill="#e9e6f6" stroke={S.ink} strokeWidth={8} /><rect x={-40} y={-80} width={80} height={140} rx={6} fill="#1d1a3c" /><rect x={-130} y={-70} width={70} height={50} fill="#1d1a3c" /><rect x={60} y={-70} width={70} height={50} fill="#1d1a3c" /></g></StandSvg>}</Standee>
  </>;
  return <AbsoluteFill>
    <MapView map={MAPW} keys={keys} stand={stand} svg={<circle cx={W_CLARA[0]} cy={W_CLARA[1]} r={50 * prog(s, tD, 0.4)} fill="none" stroke={US_BLUE} strokeWidth={8} />} />
    <Tag x={70} y={70} text="SILICON VALLEY" sub="CHIP DESIGN" t={tD} cps={22} color={US_BLUE} size={42} />
    {s < tTools && names.map((n, i) => s >= tN[i] && <div key={n} style={{ position: "absolute", left: 1450, top: 560 + i * 92, transform: `scale(${slam(s, tN[i])})`, transformOrigin: "0 50%", fontFamily: S.bold, fontWeight: 900, fontSize: 56, color: "#fff", WebkitTextStroke: "6px #000", paintOrder: "stroke fill" }}>{n}</div>)}
    {s >= tCal && s < tTools && <Label x={960} y={150} text="BLUEPRINTS: CALIFORNIA" t={tCal} size={52} color="#cfe0ff" align="center" />}
    {s >= tSW && <Tag x={70} y={800} text="DESIGN SOFTWARE" t={tSW} cps={22} color={C} size={38} />}
    {s >= tMach && <Tag x={70} y={900} text="CHIPMAKING MACHINES" sub="US + CLOSE ALLIES" t={tMach} cps={22} color={V} size={38} />}
  </AbsoluteFill>;
};

// ================= 16. ASML: the EUV machine China can't buy =================
export const B3_END = T("And in Congress") - 0.1;
export const B3: React.FC = () => {
  const { s, f } = useSec(); const tA = T("A company called A S M L"), tE = T("extreme ultraviolet"), tNo = T("China can't buy");
  const cam = [{ t: B2_END - 0.3, x: 960, y: 520, z: 1.0 }, { t: tA + 0.4, x: 960, y: 480, z: 1.08 }, { t: tE - 0.2, x: 960, y: 400, z: 1.45 }, { t: tNo - 0.3, x: 960, y: 470, z: 1.06 }, { t: B3_END + 0.3, x: 960, y: 470, z: 1.1 }];
  const beam = prog(s, tE, 0.5);
  return <AbsoluteFill style={{ background: "#120f2a" }}>
    <Cam keys={cam}>
      {plate("Hall")}
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {beam > 0 && <g><rect x={900} y={340} width={120 * beam} height={270} fill={V} opacity={0.5 + 0.2 * Math.sin(f / 2)} style={{ filter: `drop-shadow(0 0 30px ${V})` }} transform={`translate(${60 * (1 - beam)},0)`} />
          {Array.from({ length: 8 }, (_, i) => <line key={i} x1={910 + i * 14} y1={340} x2={910 + i * 14} y2={610} stroke="#e7dcff" strokeWidth={2} opacity={0.6 * Math.abs(Math.sin(f / 3 + i))} />)}
          <ellipse cx={960} cy={470} rx={300} ry={220} fill={V} opacity={0.12 * beam} /></g>}
        <RingBox x={880} y={330} w={160} h={300} t={tNo + 0.05} pad={14} sw={8} />
      </svg>
    </Cam>
    <FreezeLook t={tNo} t2={tNo + 0.95} />
    <Tag x={70} y={70} text="ASML" sub="VELDHOVEN · NETHERLANDS" t={B2_END + 0.3} cps={22} color={V} size={44} />
    {s >= tE && s < tNo && <Label x={960} y={940} text="EUV = EXTREME ULTRAVIOLET LIGHT" t={tE + 0.3} size={46} color="#e3d6ff" align="center" />}
    {s >= tNo + 0.25 && <><Label x={960} y={930} text="CHINA CAN'T BUY THEM" t={tNo + 0.25} size={56} color={R} align="center" />
      <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(1600,700) scale(${slam(s, tNo + 0.4)})`}><FlagCN w={150} /><path d="M-10,-10 L170,110 M170,-10 L-10,110" stroke={R} strokeWidth={18} strokeLinecap="round" /></g></svg></>}
  </AbsoluteFill>;
};

// ================= 17. MATCH Act bill =================
export const B4_END = T("So how far") - 0.1;
export const B4: React.FC = () => {
  const { s } = useSec(); const tB = T("a bill called"), tO = T("older A S M L"), tSv = T("servicing");
  const slide = interpolate(s, [B3_END, B3_END + 0.7], [-900, 0], { ...clamp, easing: Easing.out(Easing.back(1.2)) });
  return <Card tint="#26173f">
    <Cam keys={[{ t: B3_END - 0.3, x: 960, y: 540, z: 1 }, { t: tO - 0.2, x: 860, y: 540, z: 1.05 }, { t: B4_END + 0.3, x: 1060, y: 560, z: 1.1 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Particles w={1920} h={1080} n={50} color="rgba(155,107,255,0.35)" seed="b4" rise={20} />
        <g transform={`translate(${560 + slide},540) rotate(-4)`}><Doc w={380} title="MATCH ACT" /></g>
        {s >= tO && <g transform={`translate(1200,450) scale(${slam(s, tO)})`}><rect x={-140} y={-90} width={280} height={170} rx={14} fill="#dcd8ee" stroke={S.ink} strokeWidth={7} /><rect x={-30} y={-70} width={60} height={120} rx={6} fill="#1d1a3c" /><text x={0} y={120} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#fff">OLDER DUV</text>
          <g transform="translate(110,-80)"><rect x={-34} y={-10} width={68} height={56} rx={8} fill={G} stroke={S.ink} strokeWidth={5} /><path d="M-20,-10 L-20,-30 Q-20,-52 0,-52 Q20,-52 20,-30 L20,-10" stroke={S.ink} strokeWidth={8} fill="none" /></g></g>}
        {s >= tSv && <g transform={`translate(1560,520) scale(${slam(s, tSv)}) rotate(-30)`}><path d="M-90,0 L60,0" stroke="#c9ccd9" strokeWidth={30} strokeLinecap="round" /><path d="M60,-34 A40,40 0 1 1 60,34 L40,10 L40,-10Z" fill="#c9ccd9" stroke={S.ink} strokeWidth={5} /><path d="M-110,-110 L110,110 M110,-110 L-110,110" stroke={R} strokeWidth={20} strokeLinecap="round" /></g>}
      </svg>
      {s >= tB + 0.6 && <div style={{ position: "absolute", left: 420, top: 760 }}><Stamp text="PROPOSED" sub="BILL IN CONGRESS" t={tB + 0.6} color={G} size={58} rot={-10} /></div>}
      {s >= tSv && <Label x={1560} y={700} text="NO SERVICING" t={tSv + 0.2} size={44} color={R} align="center" />}
    </Cam>
    <Tag x={70} y={70} text="US CONGRESS" sub="BILL · NOT LAW (YET)" t={tB} cps={22} color={US_BLUE} size={42} />
  </Card>;
};

// ================= 18. compute: 21-49x (3D bars) =================
export const B5_END = T("Not so fast") - 0.1;
export const B5: React.FC = () => {
  const { s } = useSec(); const tQ = T("So how far"), tE = T("One estimate says"), tN = T("twenty-one and"), tK = T("knockout");
  const keys: MK[] = [{ t: B4_END - 0.2, x: 0, y: 0, z: 0.9, tilt: 62 }, { t: tN, x: 40, y: -40, z: 0.98, tilt: 56 }, { t: B5_END + 0.3, x: 60, y: -40, z: 1.02, tilt: 52 }];
  const z = interpolate(s, keys.map((k) => k.t), keys.map((k) => k.z), clamp), tilt = interpolate(s, keys.map((k) => k.t), keys.map((k) => k.tilt), clamp);
  const hUS = 620 * grow(s, tE, 1.0) + 0 * grow(s, tN), hCN = 22 * grow(s, tE + 0.4);
  return <AbsoluteFill>
    <ChartFloor tilt={tilt} z={z} color="#4f7dff" bg="radial-gradient(ellipse at 50% 20%, #1b2a6a 0%, #080b22 55%, #03040c 100%)" shake={s > tN && s < tN + 0.3 ? Math.sin(s * 90) * 8 : 0}>
      <Bar3D x={-360} h={hUS} c1="#3d63ff" c2="#14206a" top="#a9c1ff" glow="rgba(79,125,255,0.7)" />
      <Bar3D x={360} h={hCN} c1="#ff4234" c2="#6a0e08" top="#ffb0a6" />
      <FloorLabel x={-360} text="USA" color="#cfe0ff" o={grow(s, tE, 0.3)} />
      <FloorLabel x={360} text="CHINA" color="#ffb0a6" o={grow(s, tE + 0.3, 0.3)} />
    </ChartFloor>
    <Tag x={70} y={70} text="AI COMPUTING POWER · 2026" sub="ESTIMATE" t={tQ + 0.3} cps={22} color={US_BLUE} size={40} />
    {s >= tN && <BigNum x={1380} y={250} t={tN} text={<span style={{ color: "#7fa8ff" }}>21–49×</span>} size={160} />}
    {s >= tK && <Label x={1380} y={450} text="KNOCKOUT?" t={tK} size={70} color={G} align="center" />}
    <Src text="Estimate cited in CSIS-linked analysis (2026); range depends on how performance is measured · bars illustrative" t={tN + 0.6} />
  </AbsoluteFill>;
};

// ================= 19. arena: the weak spot =================
export const B6_END = T("T S M C's first") - 0.1;
export const B6: React.FC = () => {
  const { s } = useSec(); const tNF = T("Not so fast"), tW = T("weak spot"), tD = T("It designs the best"), tBM = T("barely makes them");
  return <Arena cam={[{ t: B5_END - 0.3, x: 560, y: 560, z: 1.5 }, { t: tNF + 0.1, x: 560, y: 560, z: 1.55 }, { t: tW, x: 520, y: 560, z: 1.85 }, { t: B6_END + 0.3, x: 560, y: 560, z: 1.6 }]} spot={() => "ace"}
    cast={{ ace: { pose: [{ t: 0, p: "flex" }, { t: tNF, p: "idle", stiff: 120 }, { t: tW, p: "headGrab", stiff: 240 }, { t: tBM, p: "shrug" }], expr: [{ t: 0, e: "laugh" }, { t: tNF, e: "neutral" }, { t: tW, e: "worried" }, { t: tBM, e: "sad" }] }, mei: { pose: [{ t: 0, p: "idle" }], expr: [{ t: 0, e: "neutral" }] }, wei: { pose: [{ t: 0, p: "fold" }], expr: [{ t: 0, e: "smirk" }] } }}
    hud={<><FreezeLook t={tNF} t2={tNF + 0.85} />
      {s >= tD && <Label x={1040} y={260} text="DESIGNS THE BEST: YES" t={tD} size={60} color={GR} />}
      {s >= tBM && <Label x={1040} y={360} text="MAKES THEM: BARELY" t={tBM} size={60} color={R} />}</>} />;
};

// ================= 20. Arizona: Fab 1, Fab 2, factories take years, 30% / 40% =================
export const B7_END = T("For now the brains") - 0.1;
const Bar: React.FC<{ y: number; label: string; t: number; to: number; color: string; note: string; tn: number }> = ({ y, label, t, to, color, note, tn }) => { const { s } = useSec(); if (s < t) return null; const p = prog(s, t + 0.2, 1.2, Easing.inOut(Easing.cubic));
  return <div style={{ position: "absolute", left: 220, top: y, width: 1480, opacity: prog(s, t, 0.3) }}>
    <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 34, color: "#fff", marginBottom: 10, textShadow: "0 2px 6px #000" }}>{label}</div>
    <div style={{ position: "relative", height: 70, borderRadius: 35, background: "rgba(10,10,20,0.78)", border: "4px solid rgba(255,255,255,0.3)", overflow: "hidden" }}>
      <div style={{ width: `${to * p}%`, height: "100%", background: `linear-gradient(90deg, ${color}aa, ${color})`, boxShadow: `0 0 30px ${color}` }} />
      <div style={{ position: "absolute", left: `${to * p}%`, top: 6, marginLeft: 16, fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: "#fff" }}>{Math.round(to * p)}%</div></div>
    {s >= tn && <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 36, color, marginTop: 6, opacity: prog(s, tn, 0.3) }}>{note}</div>}</div>; };
export const B7: React.FC = () => {
  const { s } = useSec(); const tF1 = T("first factory in Arizona"), t4 = T("four-nanometre-class"), tF2 = T("A second factory"), tP = T("That's the problem"), tY = T("takes years"), tBn = T("costs billions"), t30 = T("says that one day"), tOD = T("One day", t30 + 2), tWW = T("Washington wants"), tJ = T("big jump");
  const hud = s >= t30 - 0.2;
  const cam = [{ t: B6_END - 0.3, x: 960, y: 520, z: 1.0 }, { t: tF1 + 0.2, x: 620, y: 440, z: 1.45 }, { t: tF2 - 0.3, x: 620, y: 440, z: 1.5 }, { t: tF2 + 0.5, x: 1460, y: 420, z: 1.5 }, { t: tP + 0.2, x: 1460, y: 420, z: 1.55 }, { t: tP + 1.0, x: 1060, y: 460, z: 1.05 }, { t: B7_END + 0.3, x: 1000, y: 480, z: 1.0 }];
  const hook = 420 + Math.sin(s * 1.5) * 40 * (s > tP ? 1 : 0);
  return <AbsoluteFill style={{ background: "#1b1446" }}>
    <Cam keys={cam}>
      {plate("Arizona")}
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={262 + i * 59} y={470} width={44} height={28} fill="#fff2b0" opacity={0.25 + 0.25 * Math.sin(s * 3 + i)} />)}
        {s >= tP && <line x1={1640} y1={220} x2={1640} y2={hook} stroke="#2a1d33" strokeWidth={3} />}
        {s >= tP && <rect x={1615} y={hook} width={50} height={30} fill="#f2b21f" stroke="#130e14" strokeWidth={4} />}
        {s >= tF2 && Array.from({ length: 5 }, (_, i) => <circle key={i} cx={1180 + i * 130} cy={470} r={6} fill="#ffcf3a" opacity={0.5 + 0.5 * Math.sin(s * 8 + i)} />)}
      </svg>
      {s >= t4 && s < tF2 && <Label x={610} y={230} text="4 nm-CLASS · RUNNING SINCE END 2024" t={t4} size={36} color="#fff" align="center" />}
      {s >= tF2 + 0.4 && s < tP + 0.8 && <Label x={1450} y={250} text="FAB 2 · 3 nm · ~2027" t={tF2 + 0.4} size={40} color={G} align="center" />}
    </Cam>
    {hud && <div style={{ position: "absolute", inset: 0, background: `rgba(6,5,16,${0.72 * prog(s, t30 - 0.2, 0.4)})` }} />}
    <Tag x={70} y={70} text="ARIZONA, USA" sub="TSMC FAB 1" t={tF1} cps={22} color={US_BLUE} size={42} />
    {s >= tY && s < t30 - 0.2 && <Label x={560} y={880} text="YEARS" t={tY} size={64} color="#fff" align="center" />}
    {s >= tBn && s < t30 - 0.2 && <Label x={1360} y={880} text="$ BILLIONS" t={tBn} size={64} color={G} align="center" />}
    {hud && <><Bar y={260} label="TSMC'S MOST ADVANCED CAPACITY IN ARIZONA" t={t30} to={30} color={C} note={s >= tOD ? "...one day." : "(eventually)"} tn={t30 + 1.2} />
      <Bar y={560} label="US GOAL: SHARE OF US ADVANCED-CHIP DEMAND MADE AT HOME" t={tWW} to={40} color={US_BLUE} note={s >= tJ ? "by end of this presidential term · a big jump" : "by end of this presidential term"} tn={tWW + 1.5} />
      <Src text="Sources: TSMC (C.C. Wei) · Stimson Center 2026" t={t30 + 0.6} /></>}
  </AbsoluteFill>;
};

// ================= 21. map: the brains still come from one island =================
export const B8_END = T("Round one score") - 0.1;
export const B8: React.FC = () => {
  const { s } = useSec(); const tK = T("ten thousand kilometres"), tI = T("on one island");
  const keys: MK[] = [{ t: B7_END - 0.3, x: 4000, y: 1000, z: 0.42, tilt: 30 }, { t: tK, x: 4100, y: 980, z: 0.45, tilt: 34 }, { t: tI, x: 3000, y: 1100, z: 0.62, tilt: 40, rz: -2 }, { t: B8_END + 0.3, x: 2900, y: 1100, z: 0.7, tilt: 42, rz: -3 }];
  const svg = <><Route a={W_TW} b={W_AZ} bend={-460} t={B7_END + 0.2} color={TW_GOLD} w={12} />
    {Array.from({ length: 6 }, (_, i) => { const st = B7_END + 0.6 + i * 0.6, u = (s - st) / 1.8; if (u < 0 || u > 1) return null; const c = [(W_TW[0] + W_AZ[0]) / 2, (W_TW[1] + W_AZ[1]) / 2 - 460]; const p = q2(W_TW, c, W_AZ, u); return <g key={i} transform={`translate(${p[0]},${p[1]})`}><Chip w={60} color={TW_GOLD} glow={0.6} /></g>; })}</>;
  const stand = <><Standee x={W_TW[0]} y={W_TW[1]}><BeamUp t={B7_END + 0.2} h={420} color={TW_GOLD} w={50} /></Standee><Standee x={W_AZ[0]} y={W_AZ[1]}><BeamUp t={B7_END + 0.4} h={300} color={US_BLUE} w={40} /></Standee></>;
  return <AbsoluteFill>
    <MapView map={MAPW} keys={keys} svg={svg} stand={stand} />
    <Label x={960} y={160} text="10,000+ km" t={tK} size={80} color={TW_GOLD} align="center" />
    <Tag x={70} y={880} text="TAIWAN" sub="WHERE AMERICA'S AI CHIPS ARE MADE" t={tI} cps={22} color={TW_GOLD} size={42} />
  </AbsoluteFill>;
};

// ================= 22. score round 1 =================
export const B9_END = T("Round two") - 0.1;
export const B9: React.FC = () => {
  const tS = T("Round one score"), tW = T("America wins the frontier"), tB = T("But it depends");
  return <Arena cam={[{ t: B8_END - 0.3, x: 900, y: 560, z: 1.08 }, { t: B9_END + 0.3, x: 820, y: 560, z: 1.16 }]} spot={() => "ace"}
    cast={{ ace: { pose: [{ t: 0, p: "idle" }, { t: tW, p: "cheer", stiff: 220 }, { t: tB, p: "shrug" }], expr: [{ t: 0, e: "focused" }, { t: tW, e: "laugh" }, { t: tB, e: "worried" }] }, mei: { pose: [{ t: 0, p: "idle" }, { t: tB, p: "wave" }], expr: [{ t: 0, e: "neutral" }, { t: tB, e: "smirk" }] }, wei: { pose: [{ t: 0, p: "fold" }], expr: [{ t: 0, e: "focused" }] } }}
    hud={<Scorecard t={tS} rows={SCORE_ROWS(tW, 1e9, 1e9).map((r, i) => i === 0 ? { ...r, tn: tB + 0.2 } : r)} />} />;
};

// ================= 23. ROUND 2 =================
export const B10_END = T("An island") - 0.1;
export const B10: React.FC = () => {
  const tR = T("Round two"), tT = T("Taiwan", tR);
  return <Arena cam={[{ t: B9_END - 0.3, x: 960, y: 560, z: 1.0 }, { t: tR + 0.3, x: 960, y: 620, z: 1.35 }, { t: B10_END + 0.3, x: 960, y: 620, z: 1.42 }]} spot={() => "mei"}
    cast={{ ace: { pose: [{ t: 0, p: "fold" }], expr: [{ t: 0, e: "focused" }] }, mei: { pose: [{ t: 0, p: "idle" }, { t: tT, p: "cheer", stiff: 220 }], expr: [{ t: 0, e: "focused" }, { t: tT, e: "laugh" }] }, wei: { pose: [{ t: 0, p: "fold" }], expr: [{ t: 0, e: "focused" }] } }}
    hud={<><RoundCard n={2} t={tR} t2={B10_END + 0.3} color={TW_GOLD} who="TAIWAN" /><Flash t={tR} d={0.25} max={0.4} /></>} />;
};

// ================= 24. map: Taiwan, home of TSMC =================
export const B11_END = T("T S M C doesn't") - 0.1;
export const B11: React.FC = () => {
  const { s } = useSec(); const tN = T("smaller than the Netherlands"), tT = T("T S M C", tN);
  const keys: MK[] = [{ t: B10_END - 0.3, x: 1900, y: 1300, z: 0.55, tilt: 30 }, { t: tN, x: 1960, y: 1560, z: 1.05, tilt: 44, rz: -6 }, { t: B11_END + 0.3, x: 1975, y: 1620, z: 1.3, tilt: 50, rz: -8 }];
  const stand = <><Standee x={A_HS[0]} y={A_HS[1]}><BeamUp t={tT} h={360} color={TW_GOLD} w={42} />{s >= tT && <StandSvg w={300} h={300} lift={330}><g transform={`scale(${slam(s, tT)})`}><Chip w={140} color={TW_GOLD} label="TSMC" /></g></StandSvg>}</Standee>
    <Standee x={A_TN[0]} y={A_TN[1]}><BeamUp t={tT + 0.3} h={260} color={TW_GOLD} w={32} /></Standee></>;
  return <AbsoluteFill>
    <MapView map={MAPA} keys={keys} stand={stand} />
    <Label x={960} y={120} text="SMALLER THAN THE NETHERLANDS" t={tN} size={56} color="#fff" align="center" />
    <Tag x={70} y={880} text="TSMC" sub="HSINCHU · TAINAN" t={tT} cps={22} color={TW_GOLD} size={44} />
  </AbsoluteFill>;
};

// ================= 25. fab: designs in, wafers out =================
export const B12_END = T("In the second quarter") - 0.1;
export const B12: React.FC = () => {
  const { s } = useSec(); const tB = T("It builds them for others"), tN = [T("Nvidia", B11_END), T("Apple", B11_END), T("A M D", B11_END)], tH = T("hundreds more"), tG = T("very very good");
  const names = ["NVIDIA", "APPLE", "AMD"];
  const fly = (t: number, i: number, label: string) => { const u = (s - t) / 1.0; if (u < 0) return null; const uu = Math.min(1, u); const p = q2([-150, 300 + i * 120], [500, 150], [880, 560], Easing.inOut(Easing.quad)(uu)); const fade = interpolate(u, [0.9, 1.2], [1, 0], clamp);
    return <g key={`${label}${i}`} opacity={fade} transform={`translate(${p[0]},${p[1]}) rotate(${(1 - uu) * -20})`}><rect x={-90} y={-60} width={180} height={120} fill="#1c4fa8" stroke="#bcd4ff" strokeWidth={5} /><path d="M-70,-30 h80 M-70,0 h120 M-70,30 h60" stroke="#9fc0ff" strokeWidth={5} />{label && <text x={0} y={-74} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">{label}</text>}</g>; };
  const wafers = Array.from({ length: 8 }, (_, i) => { const st = tB + 0.6 + i * 0.5, u = (s - st) / 1.4; if (u < 0 || u > 1) return null; return <g key={i} transform={`translate(${1000 + u * 1100},${560 - Math.sin(u * Math.PI) * 120}) rotate(${u * 200})`}><Wafer r={60} tint={TW_GOLD} /></g>; });
  return <FabSet cam={[{ t: B11_END - 0.3, x: 960, y: 540, z: 1.0 }, { t: B12_END + 0.3, x: 980, y: 540, z: 1.08 }]} belt={false}
    hud={<><Tag x={70} y={70} text="TSMC = A CONTRACT CHIPMAKER" sub="BUILDS OTHER COMPANIES' DESIGNS" t={B11_END + 0.3} cps={24} color={TW_GOLD} size={40} />
      {s >= tG && <Label x={960} y={900} text="VERY, VERY GOOD AT IT" t={tG} size={64} color={G} align="center" />}
      <svg width={1920} height={1080} style={{ position: "absolute" }}><Sparkle x={1300} y={420} t={tG + 0.1} size={70} color={G} /><Sparkle x={700} y={380} t={tG + 0.3} size={46} color="#fff" /></svg></>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <circle cx={940} cy={560} r={150} fill={TW_GOLD} opacity={0.12 + 0.05 * Math.sin(s * 4)} />
      {tN.map((t, i) => fly(t, i, names[i]))}
      {s >= tH && Array.from({ length: 14 }, (_, i) => fly(tH + i * 0.09, i % 5, ""))}
      {wafers}
    </svg>
  </FabSet>;
};

// ================= 26. money towers: TSMC 72.5% vs Samsung 5.9% =================
export const B13_END = T("And when it comes") - 0.1;
const Tower: React.FC<{ n: number; x: number }> = ({ n, x }) => <Standee x={x} y={0}><svg width={260} height={1400} style={{ position: "absolute", left: -130, top: -1380, overflow: "visible" }}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(130,${1360 - i * 22})`}><Coin r={100} /></g>)}</svg></Standee>;
export const B13: React.FC = () => {
  const { s } = useSec(); const t72 = T("seventy-two"), tSa = T("Samsung"), tU = T("Under six");
  const nT = Math.round(36 * grow(s, B12_END + 0.3, 1.6)), nS = Math.round(3 * grow(s, tSa, 0.5));
  return <AbsoluteFill>
    <ChartFloor tilt={60} z={interpolate(s, [B12_END, B13_END], [0.82, 0.92], clamp)} y={-60} color="#ffc23d" bg="radial-gradient(ellipse at 50% 20%, #4a3410 0%, #140c03 60%, #050301 100%)">
      <Tower n={nT} x={-300} /><Tower n={nS} x={360} />
      <FloorLabel x={-300} text="TSMC" color={G} o={grow(s, B12_END + 0.3, 0.3)} y={160} size={52} />
      <FloorLabel x={360} text="SAMSUNG" color="#cfd8ff" o={grow(s, tSa, 0.3)} y={160} size={52} />
    </ChartFloor>
    <Tag x={70} y={70} text="CONTRACT CHIPMAKING" sub="SHARE OF REVENUE · Q2 2026" t={B12_END + 0.3} cps={24} color={G} size={40} />
    {s >= t72 && <BigNum x={600} y={120} t={t72} text={<span style={{ color: G }}>72.5%</span>} size={150} />}
    {s >= tU && <BigNum x={1380} y={560} t={tU} text={<span style={{ color: "#cfd8ff" }}>5.9%</span>} size={110} />}
    <Src text="Source: TrendForce, top-10 foundry revenue, Q2 2026" t={t72 + 0.5} />
  </AbsoluteFill>;
};

// ================= 27. 90%+ of the most advanced chips (grid) =================
export const B14_END = T("Taiwan even has") - 0.1;
export const B14: React.FC = () => {
  const { s } = useSec(); const t90 = T("more than ninety percent");
  const lit = Math.round(91 * prog(s, B13_END + 0.6, Math.max(0.5, t90 - B13_END - 0.7), Easing.inOut(Easing.quad)));
  const gx = 650, gy = 250, cs = 62; // grid 10x10, cell 62 → bbox 650..1270 x 250..870 (ring ellipse fits the frame)
  return <Card tint="#3a2a08">
    <Cam keys={[{ t: B13_END - 0.3, x: 960, y: 560, z: 1 }, { t: B14_END + 0.3, x: 960, y: 560, z: 1.05 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {Array.from({ length: 100 }, (_, i) => { const x = gx + (i % 10) * cs + cs / 2, y = gy + Math.floor(i / 10) * cs + cs / 2; const on = i < lit;
          return <g key={i} transform={`translate(${x},${y})`}><rect x={-25} y={-25} width={50} height={50} rx={7} fill={on ? G : "#2a2a36"} stroke={S.ink} strokeWidth={4} opacity={on ? 1 : 0.7} style={on ? { filter: `drop-shadow(0 0 8px ${G})` } : undefined} /><rect x={-14} y={-14} width={28} height={28} rx={4} fill={on ? "#fff3c4" : "#3a3a48"} opacity={0.6} /></g>; })}
        <RingBox x={gx} y={gy} w={10 * cs} h={10 * cs} t={t90 + 0.1} pad={10} sw={8} />
      </svg>
    </Cam>
    <FreezeLook t={t90 + 0.05} t2={t90 + 0.95} />
    <Tag x={70} y={70} text="THE MOST ADVANCED CHIPS" sub="WHO MAKES THEM?" t={B13_END + 0.3} cps={24} color={G} size={40} />
    {s >= t90 && <BigNum x={1660} y={430} t={t90} text={<span style={{ color: G }}>90%+</span>} size={130} rot={-6} />}
    {s >= t90 + 0.3 && <Label x={1660} y={600} text="MADE BY TSMC" t={t90 + 0.3} size={48} color="#fff" align="center" />}
  </Card>;
};

// ================= 28. the silicon shield =================
export const B15_END = T("But standing") - 0.1;
export const B15: React.FC = () => {
  const { s, f } = useSec(); const tSh = T("The silicon shield"), tTs = T("Tsai Ing-wen"), tI = T("The idea is simple"), tSafe = T("stay safe");
  const keys: MK[] = [{ t: B14_END - 0.3, x: 1960, y: 1500, z: 0.9, tilt: 40, rz: -4 }, { t: tSh, x: 1975, y: 1560, z: 1.2, tilt: 50, rz: -6 }, { t: tI, x: 1800, y: 1300, z: 0.62, tilt: 38 }, { t: B15_END + 0.3, x: 1800, y: 1300, z: 0.66, tilt: 40 }];
  const sh = prog(s, tSh, 0.6, Easing.out(Easing.back(1.4))); const bright = 0.5 + 0.5 * prog(s, tSafe, 0.5);
  const ends = [[0, 300], [0, 1500], [3840, 600], [3840, 1800], [1200, 0], [3000, 0], [600, 2160], [3200, 2160]];
  const svg = <>{s >= tI && ends.map(([x, y], i) => <Route key={i} a={[x, y]} b={[A_HS[0], A_HS[1] + 60]} bend={-120 + (i % 3) * 120} t={tI + 0.2 + i * 0.12} color={i % 2 ? C : "#fff"} w={7} />)}</>;
  const stand = <Standee x={A_HS[0] - 20} y={A_HS[1] + 60}>{sh > 0 && <StandSvg w={600} h={600} lift={40}><g transform={`scale(${sh})`} opacity={0.85}>
    <path d="M0,-250 L200,-170 L180,80 Q120,200 0,260 Q-120,200 -180,80 L-200,-170Z" fill={`rgba(120,200,255,${0.25 * bright + 0.15})`} stroke="#cfeaff" strokeWidth={10} style={{ filter: `drop-shadow(0 0 ${30 * bright}px #8fd6ff)` }} />
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${((i % 3) - 1) * 110},${-120 + Math.floor(i / 3) * 120})`}><Wafer r={46} tint="#bfe9ff" /></g>)}
    <path d="M-150,-150 L-60,-200" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.4 + 0.3 * Math.sin(f / 6)} /></g></StandSvg>}</Standee>;
  return <AbsoluteFill>
    <MapView map={MAPA} keys={keys} svg={svg} stand={stand} />
    <Label x={960} y={110} text="THE SILICON SHIELD" t={tSh + 0.2} t2={tI} size={76} color="#cfeaff" align="center" />
    <Tag x={70} y={880} text="TSAI ING-WEN · 2021" sub="TAIWAN'S FORMER PRESIDENT" t={tTs} cps={22} color={TW_GOLD} size={40} />
    {s >= tI + 0.6 && <Label x={960} y={110} text="WORLD NEEDS THE CHIPS → WORLD NEEDS TAIWAN SAFE" t={tI + 0.6} size={48} color="#fff" align="center" />}
  </AbsoluteFill>;
};

// ================= 29. arena: Taiwan in the middle has to choose =================
export const B16_END = T("After the new") - 0.1;
export const B16: React.FC = () => {
  const { s } = useSec(); const tC = T("eventually have to choose"), tN = T("this November"), tD = T("champion did");
  return <Arena cam={[{ t: B15_END - 0.3, x: 960, y: 560, z: 1.0 }, { t: tC, x: 960, y: 600, z: 1.15 }, { t: B16_END + 0.3, x: 760, y: 600, z: 1.2 }]} spot={(t) => t < tD ? "mei" : "all"}
    cast={{ ace: { pose: [{ t: 0, p: "fold" }, { t: tD, p: "present2" }], expr: [{ t: 0, e: "focused" }, { t: tD, e: "happy" }] },
      mei: { pose: [{ t: 0, p: "lookL" }, { t: B15_END + 1.4, p: "lookR" }, { t: tC, p: "think" }, { t: tN, p: "lookL" }, { t: tD, p: "presentL" }], expr: [{ t: 0, e: "worried" }, { t: tC, e: "focused" }, { t: tD, e: "neutral" }] },
      wei: { pose: [{ t: 0, p: "fold" }, { t: tD, p: "nope" }], expr: [{ t: 0, e: "focused" }, { t: tD, e: "angry" }] } }}
    hud={<>{s >= tC && <Label x={960} y={90} text="PICK A SIDE?" t={tC} t2={tD} size={70} color={G} align="center" />}{s >= tD && <Label x={960} y={90} text="TSMC FOLLOWS THE US RULE" t={tD} size={60} color="#fff" align="center" />}</>} />;
};

// ================= 30. fab: ≤16 nm orders from Chinese designers bounce off =================
export const B17_END = T("Even orders") - 0.1;
export const B17: React.FC = () => {
  const { s } = useSec(); const tH = T("halted orders"), t16 = T("sixteen nanometres"), tL = T("unless they get");
  const crates = Array.from({ length: 7 }, (_, i) => { const st = B16_END + 0.2 + i * 0.75; const u = s - st; if (u < 0) return null; const blocked = st + 0.9 > tH;
    let x = -150 + u * 520; let y = 790; let rot = 0; let o = 1;
    if (blocked && x > 1020) { const tb = st + (1020 + 150) / 520; const v = s - tb; x = 1020 - v * 380; y = 790 - Math.sin(Math.min(1, v * 1.6) * Math.PI) * 160; rot = -v * 140; o = interpolate(v, [1.0, 1.5], [1, 0], clamp); }
    return <g key={i} opacity={o} transform={`translate(${x},${y}) rotate(${rot})`}><Crate w={120} color={CN_RED} label="≤16nm" /></g>; });
  return <FabSet cam={[{ t: B16_END - 0.3, x: 960, y: 560, z: 1.0 }, { t: tH, x: 1000, y: 600, z: 1.12 }, { t: B17_END + 0.3, x: 1020, y: 610, z: 1.18 }]} shake={[{ t: tH + 0.15, amp: 12 }]}
    hud={<><Tag x={70} y={70} text="ORDERS FROM CHINESE DESIGNERS" sub="TSMC: HALTED" t={tH} cps={24} color={CN_RED} size={40} />
      {s >= tL && <div style={{ position: "absolute", left: 1260, top: 180 }}><Stamp text="NEEDS A" sub="US LICENSE" t={tL} size={70} color={R} rot={-6} /></div>}</>}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {crates}
      {s >= tH && <g transform={`translate(1110,${560 + 260 * Math.min(1, prog(s, tH, 0.25, Easing.out(Easing.bounce)))})`}><rect x={-30} y={-280} width={60} height={280} fill="#ff3b30" stroke={S.ink} strokeWidth={6} /><rect x={-110} y={-330} width={220} height={70} rx={10} fill="#1b0a0a" stroke={R} strokeWidth={6} /><text x={0} y={-283} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={42} fill="#fff">≤16 nm</text></g>}
      <Shock x={1110} y={800} t={tH} r={300} color={R} />
    </svg>
    {s >= t16 && <Label x={1110} y={330} text="16 nm AND SMALLER" t={t16} size={46} color={R} align="center" />}
  </FabSet>;
};

// ================= 31. map: middlemen routes get checked =================
export const B18_END = T("Chinese designers are now") - 0.1;
export const B18: React.FC = () => {
  const { s } = useSec(); const tM = T("through middlemen"), tC = T("now being checked");
  const mids = [wxy(103.82, 1.35), wxy(4.9, 52.37), wxy(-122.0, 37.4), wxy(139.69, 35.69)];
  const keys: MK[] = [{ t: B17_END - 0.3, x: 2700, y: 1300, z: 0.48, tilt: 30 }, { t: B18_END + 0.3, x: 2650, y: 1250, z: 0.52, tilt: 34 }];
  const svg = <>{mids.map((m, i) => { const t = B17_END + 0.3 + i * 0.25; const cut = tC + i * 0.18; const ok = s < cut;
    return <g key={i}><Route a={W_SH} b={m} bend={-200} t={t} color={ok ? C : "#5a2020"} w={10} /><Route a={m} b={W_TW} bend={-200} t={t + 0.3} color={ok ? C : "#5a2020"} w={10} />
      <circle cx={m[0]} cy={m[1]} r={40} fill={ok ? C : R} opacity={0.8} />{!ok && <g transform={`translate(${m[0]},${m[1] - 90}) scale(${slam(s, cut) * 2})`}><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke={R} strokeWidth={14} strokeLinecap="round" /></g>}</g>; })}
    <circle cx={W_SH[0]} cy={W_SH[1]} r={50} fill={CN_RED} /><circle cx={W_TW[0]} cy={W_TW[1]} r={50} fill={TW_GOLD} /></>;
  return <AbsoluteFill>
    <MapView map={MAPW} keys={keys} svg={svg} />
    <Label x={960} y={120} text="ORDERS VIA MIDDLEMEN ABROAD" t={tM} t2={tC} size={56} color="#fff" align="center" />
    {s >= tC && <Label x={960} y={120} text="NOW CHECKED TOO" t={tC} size={64} color={R} align="center" />}
  </AbsoluteFill>;
};

// ================= 32. allowed: older 28 / 40 nm =================
export const B19_END = T("Here's the surprising") - 0.1;
export const B19: React.FC = () => {
  const { s } = useSec(); const t28 = T("twenty-eight and forty"), tO = T("older processes");
  return <Card tint="#14283a">
    <Cam keys={[{ t: B18_END - 0.3, x: 960, y: 540, z: 1 }, { t: B19_END + 0.3, x: 960, y: 560, z: 1.06 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform={`translate(420,560) scale(${slam(s, B18_END + 0.2)})`}><Chip w={150} color={R} label="≤16" /><g transform="translate(80,-90)"><rect x={-40} y={-10} width={80} height={64} rx={8} fill={R} stroke={S.ink} strokeWidth={5} /><path d="M-24,-10 L-24,-34 Q-24,-60 0,-60 Q24,-60 24,-34 L24,-10" stroke={S.ink} strokeWidth={9} fill="none" /></g></g>
        {s >= tO && <g transform={`translate(1000,560) scale(${slam(s, tO)})`}><Chip w={250} color={GR} label="28nm" /></g>}
        {s >= t28 + 0.4 && <g transform={`translate(1520,560) scale(${slam(s, t28 + 0.4)})`}><Chip w={300} color={GR} label="40nm" /></g>}
      </svg>
      <Label x={420} y={720} text="LOCKED" t={B18_END + 0.4} size={52} color={R} align="center" />
      {s >= tO && <Label x={1260} y={800} text="OLDER NODES: STILL ALLOWED" t={tO + 0.3} size={52} color={GR} align="center" />}
    </Cam>
    <Tag x={70} y={70} text="WHAT CHINESE DESIGNERS CAN STILL ORDER" t={B18_END + 0.3} cps={24} color={C} size={40} />
  </Card>;
};

// ================= 33. TSMC barely felt it: China 8% → 5% of revenue (pie) =================
export const B20_END = T("But be careful") - 0.1;
export const B20: React.FC = () => {
  const { s } = useSec(); const tF = T("barely felt it"), t5 = T("about five percent"), t8 = T("about eight");
  const pct = s < t5 ? 8 : interpolate(s, [t5, t5 + 0.8], [8, 5], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const shown = s >= t8 ? 8 : pct;
  const a = (shown / 100) * Math.PI * 2; const R0 = 300; const cx = 760, cy = 560;
  const arc = `M${cx},${cy} L${cx},${cy - R0} A${R0},${R0} 0 0 1 ${cx + Math.sin(a) * R0},${cy - Math.cos(a) * R0} Z`;
  return <Card tint="#2a2208">
    <Cam keys={[{ t: B19_END - 0.3, x: 960, y: 540, z: 1 }, { t: B20_END + 0.3, x: 900, y: 540, z: 1.06 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <ellipse cx={cx} cy={cy + 60} rx={R0} ry={R0 * 0.95} fill="#000" opacity={0.4} />
        <circle cx={cx} cy={cy} r={R0} fill="#3a3a52" stroke={S.ink} strokeWidth={8} /><circle cx={cx} cy={cy} r={R0} fill="url(#pieg)" />
        <defs><radialGradient id="pieg" cx="35%" cy="30%"><stop offset="0%" stopColor="#fff" stopOpacity="0.18" /><stop offset="100%" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
        <g transform={`translate(${Math.sin(a / 2) * 40},${-Math.cos(a / 2) * 40})`}><path d={arc} fill={CN_RED} stroke={S.ink} strokeWidth={8} style={{ filter: `drop-shadow(0 0 18px ${CN_RED})` }} /></g>
        <text x={cx} y={cy + 120} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill="#cfd2ea">REST OF THE WORLD</text>
      </svg>
      {s >= t5 && <BigNum x={1420} y={300} t={t5} text={<span style={{ color: CN_RED }}>{Math.round(pct)}%</span>} size={170} rot={0} />}
      {s >= t5 && <Label x={1420} y={500} text="CHINA · Q3 2026" t={t5 + 0.2} size={50} align="center" />}
      {s >= t8 && <Label x={1420} y={600} text="(a year earlier: ~8%)" t={t8} size={44} color="#cfd2ea" align="center" />}
    </Cam>
    <Tag x={70} y={70} text="TSMC REVENUE" sub="HOW MUCH COMES FROM CHINA?" t={tF} cps={24} color={TW_GOLD} size={40} />
    <Src text="Source: Reuters via The Standard / Taipei Times (Nov 2026)" t={t5 + 0.5} />
  </Card>;
};

// ================= 34. careful: Taiwan ≈ 1/5 of all foundry capacity; power at the top; pressure =================
export const B21_END = T("Round two score") - 0.1;
export const B21: React.FC = () => {
  const { s } = useSec(); const tC = T("Counting every kind"), tF = T("about a fifth"), tT = T("concentrated at the very top"), tP = T("puts a lot of pressure");
  const fabs: [number, number][] = [[-112, 33.4], [-97.7, 30.3], [-73.8, 42.7], [-122, 45.5], [13.7, 51.0], [5.4, 51.4], [1.4, 43.6], [139.7, 35.7], [135.5, 34.7], [127.1, 37.0], [127.4, 36.4], [121.5, 31.2], [116.4, 39.9], [114.1, 22.5], [104.1, 30.7], [120.3, 31.6], [103.8, 1.4], [101.7, 3.1], [120.97, 24.8], [120.27, 23.0], [77.6, 12.97], [100.5, 13.8]];
  const keys: MK[] = [{ t: B20_END - 0.3, x: 3200, y: 1100, z: 0.36, tilt: 24 }, { t: tT - 0.2, x: 3300, y: 1100, z: 0.38, tilt: 26 }, { t: tP - 0.4, x: W_TW[0], y: W_TW[1], z: 1.1, tilt: 46, rz: -4 }, { t: B21_END + 0.3, x: W_TW[0], y: W_TW[1], z: 1.25, tilt: 50, rz: -5 }];
  const svg = <>{fabs.map(([lo, la], i) => { const p = wxy(lo, la); const t = tC + 0.3 + i * 0.07; const tw = lo > 120 && lo < 121.5 && la < 26; return <circle key={i} cx={p[0]} cy={p[1]} r={(tw ? 46 : 30) * prog(s, t, 0.3)} fill={tw ? TW_GOLD : C} opacity={0.85} style={{ filter: `drop-shadow(0 0 12px ${tw ? TW_GOLD : C})` }} />; })}
    {s >= tP && Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; const d = 320 - prog(s, tP + i * 0.05, 0.5) * 140; return <g key={i} transform={`translate(${W_TW[0] + Math.cos(a) * d},${W_TW[1] + Math.sin(a) * d}) rotate(${a * 57.3 + 180})`}><path d="M-60,0 L30,0 M10,-24 L40,0 L10,24" stroke={R} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; })}</>;
  const stand = <Standee x={W_TW[0]} y={W_TW[1]}><BeamUp t={tT} h={520} color={TW_GOLD} w={54} /></Standee>;
  return <AbsoluteFill>
    <MapView map={MAPW} keys={keys} svg={svg} stand={stand} />
    <Label x={960} y={110} text="CAREFUL WITH THE 90% HEADLINE" t={B20_END + 0.3} t2={tF} size={56} color={G} align="center" />
    {s >= tF && s < tT && <Label x={960} y={110} text="ALL CONTRACT FACTORIES: TAIWAN ≈ 1/5" t={tF} size={56} color="#fff" align="center" />}
    {s >= tT && <Label x={960} y={110} text="ITS POWER: AT THE VERY TOP" t={tT} t2={tP} size={60} color={TW_GOLD} align="center" />}
    {s >= tP && <Label x={960} y={110} text="PRESSURE ON ONE SMALL ISLAND" t={tP} size={60} color={R} align="center" />}
    <Src text="Capacity by location: Yole Group (2026) · fab dots illustrative" t={tF + 0.3} />
  </AbsoluteFill>;
};

// ================= 35. score round 2 =================
export const B22_END = T("Round three") - 0.1;
export const B22: React.FC = () => {
  const tS = T("Round two score"), tW = T("Taiwan wins the factory"), tE = T("Everyone needs");
  return <Arena cam={[{ t: B21_END - 0.3, x: 1000, y: 560, z: 1.1 }, { t: B22_END + 0.3, x: 1060, y: 580, z: 1.18 }]} spot={() => "mei"}
    cast={{ ace: { pose: [{ t: 0, p: "fold" }, { t: tE, p: "present2" }], expr: [{ t: 0, e: "focused" }, { t: tE, e: "happy" }] }, mei: { pose: [{ t: 0, p: "idle" }, { t: tW, p: "cheer", stiff: 220 }], expr: [{ t: 0, e: "focused" }, { t: tW, e: "laugh" }] }, wei: { pose: [{ t: 0, p: "fold" }, { t: tE, p: "think" }], expr: [{ t: 0, e: "focused" }] } }}
    hud={<Scorecard t={tS - 0.1} x={70} y={130} rows={SCORE_ROWS(0, tW, 1e9)} />} />;
};
