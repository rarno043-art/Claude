// BAKER STREET 1971 - desk objects: radio (opener), cassette recorder, Rowlands print, police log, Marylebone street plan,
// tunnel cross-section, London bank map + desk clock, vault box wall, money ledger, archive folder.
import React from "react";
import { Img, interpolate, random, spring, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { clamp, PenPath, Roll, StringLine, useSec, wobblyEllipse } from "../../styles/dossier/kit";
import { along, dOf, Engrave, EZ, INK, InkHighlight, Leader, P2, PaperCard, PenArrow, PulsePro, qPts, RGB, subPath, SvgTape } from "../../styles/dossier/pro";
import { Wisps } from "../../styles/dossier/anim";
import TL from "./timeline.json";

const E = TL.ev; const TT = TL.T; const RED = T.color.red;
export const RADIO = { x: 0, y: 0 };
export const PLAN = { x: 900, y: 1500, w: 2200, h: 1300 };
export const XS = { x: 3950, y: 1650, w: 1700, h: 940 };
export const PHOTO = { x: -1620, y: 1150 }, LOG = { x: -850, y: 1320 }, CAS = { x: -1250, y: 1900 };
export const LON = { x: 1350, y: 3350, w: 2000, h: 1200 }, CLK = { x: 2850, y: 3050 };
export const VLT = { x: -1900, y: 3000, w: 1500, h: 950 };
export const LED = { x: -500, y: 2750, w: 900, h: 560 }, FOLD = { x: -330, y: 3420, w: 980, h: 660 };

// ===================================================================== radio (opener: dial tunes to the date)
const needleAt = (s: number) => interpolate(s, [0.15, 0.9, 1.55, 2.35, TT.radio_land], [0.08, 0.58, 0.32, 0.86, 0.74], { ...clamp, easing: EZ.io });
export const Radio: React.FC = () => {
  const { s } = useSec(); const W = 1240, H = 700; const sx0 = 640, sx1 = 1170; const u = needleAt(s);
  const nx = sx0 + 30 + u * (sx1 - sx0 - 60); const knob = u * 540; const meter = s < TT.radio_land ? 0.2 + 0.3 * Math.abs(Math.sin(s * 9)) : 0.72 + 0.08 * Math.sin(s * 7) + 0.05 * Math.sin(s * 23);
  const glow = 0.75 + 0.08 * Math.sin(s * 3);
  const freqs = [55, 60, 70, 80, 90, 100, 120, 140, 160];
  return <div style={{ position: "absolute", left: RADIO.x - W / 2, top: RADIO.y - H / 2, width: W, height: H }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "linear-gradient(165deg,#3b3a38 0%,#1c1b1a 55%,#0e0d0c 100%)", boxShadow: "50px 70px 80px rgba(0,0,0,0.8), 10px 14px 20px rgba(0,0,0,0.6), inset 0 3px 0 rgba(220,230,240,0.18), inset 0 -6px 14px rgba(0,0,0,0.7)" }} />
    <svg width={W} height={H} style={{ position: "absolute", overflow: "visible" }}>
      <defs><pattern id="grille" width={18} height={18} patternUnits="userSpaceOnUse"><circle cx={9} cy={9} r={4.2} fill="#0a0a09" /></pattern>
        <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d8dde2" /><stop offset="50%" stopColor="#7d8389" /><stop offset="100%" stopColor="#c3c8cd" /></linearGradient></defs>
      <path d={`M300,0 L300,-90 Q300,-120 330,-120 L910,-120 Q940,-120 940,-90 L940,0`} fill="none" stroke="url(#chrome)" strokeWidth={22} />
      <rect x={34} y={34} width={W - 68} height={H - 68} rx={26} fill="none" stroke="url(#chrome)" strokeWidth={6} />
      <rect x={70} y={80} width={520} height={540} rx={20} fill="#2a2927" /><rect x={70} y={80} width={520} height={540} rx={20} fill="url(#grille)" />
      <text x={330} y={590} textAnchor="middle" fontFamily={T.font.serif} fontStyle="italic" fontSize={34} fill="#c9c2b0" opacity={0.8}>Transworld</text>
      <rect x={sx0} y={90} width={sx1 - sx0} height={250} rx={12} fill={`rgba(236,214,160,${glow})`} stroke="url(#chrome)" strokeWidth={5} />
      <rect x={sx0} y={90} width={sx1 - sx0} height={250} rx={12} fill="none" stroke="rgba(255,200,120,0.35)" strokeWidth={22} style={{ filter: "blur(12px)" }} />
      {["LW", "MW", "SW"].map((b, r) => <g key={b}><text x={sx0 + 14} y={140 + r * 70} fontFamily={T.font.mono} fontWeight={700} fontSize={22} fill="#3b2b12">{b}</text>
        <line x1={sx0 + 60} y1={128 + r * 70} x2={sx1 - 20} y2={128 + r * 70} stroke="#3b2b12" strokeWidth={1.5} />
        {Array.from({ length: 40 }, (_, i) => <line key={i} x1={sx0 + 60 + i * 11.5} y1={128 + r * 70} x2={sx0 + 60 + i * 11.5} y2={128 + r * 70 - (i % 5 === 0 ? 14 : 7)} stroke="#3b2b12" strokeWidth={1.5} />)}
        {r === 1 ? freqs.map((f, i) => <text key={f} x={sx0 + 66 + i * 54} y={128 + r * 70 + 28} fontFamily={T.font.mono} fontSize={20} fill="#3b2b12">{f}</text>) : null}</g>)}
      <line x1={nx} y1={100} x2={nx} y2={330} stroke={RED} strokeWidth={5} /><circle cx={nx} cy={100} r={6} fill={RED} />
      <rect x={sx0} y={380} width={200} height={140} rx={10} fill="#e9e1cc" stroke="url(#chrome)" strokeWidth={4} />
      <path d={`M${sx0 + 30},500 A80,80 0 0 1 ${sx0 + 170},500`} fill="none" stroke="#3b2b12" strokeWidth={2} />
      <text x={sx0 + 100} y={430} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={18} fill="#3b2b12">SIGNAL</text>
      <line x1={sx0 + 100} y1={505} x2={sx0 + 100 + Math.cos(Math.PI * (1 - meter)) * 78} y2={505 - Math.sin(Math.PI * (1 - meter)) * 78} stroke={RED} strokeWidth={3} />
      {[[930, 450, 82, knob], [1100, 450, 62, -knob * 0.4]].map(([kx, ky, kr, rot], i) => <g key={i} transform={`translate(${kx},${ky})`}>
        <circle r={kr + 10} fill="rgba(0,0,0,0.5)" transform="translate(8,12)" /><circle r={kr} fill="url(#chrome)" /><circle r={kr * 0.82} fill="#2a2927" />
        <g transform={`rotate(${rot})`}>{Array.from({ length: 24 }, (_, k) => <line key={k} x1={0} y1={-kr * 0.82} x2={0} y2={-kr * 0.7} stroke="#555" strokeWidth={3} transform={`rotate(${k * 15})`} />)}<rect x={-4} y={-kr * 0.8} width={8} height={kr * 0.45} fill="#d8dde2" /></g></g>)}
      <text x={930} y={580} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={18} fill="#9aa0a6">TUNING</text><text x={1100} y={580} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={18} fill="#9aa0a6">VOLUME</text>
    </svg>
  </div>;
};
export const DateTag: React.FC = () => <PaperCard x={RADIO.x - 120} y={RADIO.y + 560} w={760} h={300} rot={-3} t0={0} tape={false}>
  <svg width={760} height={300} style={{ position: "absolute" }}>
    <SvgTape x={40} y={60} text={E.L_d1.text} t={E.L_d1.t} cps={E.L_d1.cps} size={38} />
    <SvgTape x={40} y={140} text={E.L_d2.text} t={E.L_d2.t} cps={E.L_d2.cps} size={38} />
    <SvgTape x={40} y={220} text={E.L_d3.text} t={E.L_d3.t} cps={E.L_d3.cps} size={54} red />
    <PenPath d={wobblyEllipse(130, 222, 120, 50, 2)} t={TT.radio_land} dur={0.45} width={5} />
  </svg>
</PaperCard>;

// ===================================================================== cassette recorder, print, police log
export const Cassette: React.FC = () => {
  const { s } = useSec(); const W = 820, H = 460; const on = s >= TT.rec; const spin = on ? (s - TT.rec) * 220 : 0;
  const press = interpolate(s, [TT.rec - 0.05, TT.rec + 0.05, TT.rec + 0.25], [0, 1, 0.75], clamp);
  return <div style={{ position: "absolute", left: CAS.x - W / 2, top: CAS.y - H / 2, width: W, height: H, transform: "rotate(-4deg)" }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 22, background: "linear-gradient(160deg,#4a4a48,#1f1f1e 60%,#121211)", boxShadow: "36px 50px 60px rgba(0,0,0,0.75), inset 0 2px 0 rgba(255,255,255,0.15)" }} />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <rect x={60} y={50} width={520} height={230} rx={12} fill="#141413" stroke="#7d8389" strokeWidth={4} />
      <rect x={90} y={80} width={460} height={170} rx={8} fill="#c9bfa6" />
      <rect x={160} y={190} width={320} height={60} fill="#2a2927" />
      {[220, 420].map((cx, i) => <g key={i} transform={`translate(${cx},140) rotate(${spin * (i ? 1.15 : 1)})`}><circle r={52} fill="#1d1c1b" />
        <circle r={i ? 30 : 46} fill="#3b2a1c" /><circle r={18} fill="#efe9da" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-3} y={-18} width={6} height={9} fill="#1d1c1b" transform={`rotate(${k * 60})`} />)}</g>)}
      <text x={320} y={110} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={20} fill="#3b2b12">C60 · 11.9.71</text>
      {["REC", "PLAY", "REW", "FF", "STOP"].map((b, i) => <g key={b} transform={`translate(${90 + i * 100},${330 + (i === 0 ? press * 10 : i === 1 ? press * 10 : 0)})`}>
        <rect x={0} y={0} width={84} height={56} rx={6} fill={i === 0 ? "#8a2420" : "#9aa0a6"} stroke="#111" strokeWidth={3} />
        <text x={42} y={36} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={18} fill={i === 0 ? "#f3e6d8" : "#1b1b1b"}>{b}</text></g>)}
      <circle cx={680} cy={110} r={22} fill={on ? `rgba(255,60,40,${0.75 + 0.25 * Math.sin(s * 6)})` : "#3a1a18"} stroke="#111" strokeWidth={3} />
      {on ? <circle cx={680} cy={110} r={50} fill="rgba(255,60,40,0.25)" style={{ filter: "blur(8px)" }} /> : null}
      <rect x={630} y={170} width={110} height={110} rx={10} fill="url(#grilleC)" stroke="#555" strokeWidth={3} />
      <defs><pattern id="grilleC" width={14} height={14} patternUnits="userSpaceOnUse"><rect width={14} height={14} fill="#2a2927" /><circle cx={7} cy={7} r={3} fill="#0a0a09" /></pattern></defs>
      <PenPath d={wobblyEllipse(132, 358, 74, 48, 4)} t={TT.rec + 0.1} dur={0.45} width={6} />
      {on ? <SvgTape x={420} y={30} text={E.L_rec.text} t={E.L_rec.t} cps={E.L_rec.cps} size={26} red anchor="middle" /> : null}
    </svg>
  </div>;
};
export const PhotoPrint: React.FC = () => <PaperCard x={PHOTO.x} y={PHOTO.y} w={660} h={520} rot={-5} t0={TT.desk6} from={[-120, -160, -10]} bg="#ece6d8">
  <Img src={staticFile("baker-street-1971/rowlands.jpg")} style={{ position: "absolute", left: 30, top: 30, width: 600, height: 400, objectFit: "cover", filter: "grayscale(1) contrast(1.08) sepia(0.15)" }} />
  <div style={{ position: "absolute", left: 30, top: 30, width: 600, height: 400, boxShadow: "inset 0 0 40px rgba(0,0,0,0.45)" }} />
  <svg width={660} height={520} style={{ position: "absolute" }}>
    <SvgTape x={30} y={472} text={E.L_rr.text} t={E.L_rr.t} cps={E.L_rr.cps} size={22} />
  </svg>
</PaperCard>;
export const LogCard: React.FC = () => {
  const { s } = useSec(); if (s < TT.log) return null;
  return <PaperCard x={LOG.x} y={LOG.y} w={760} h={460} rot={3.5} t0={TT.log} from={[140, -120, 10]} tape={false}>
    <svg width={760} height={460} style={{ position: "absolute" }}>
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={30} y1={110 + i * 40} x2={730} y2={110 + i * 40} stroke="rgba(52,98,160,0.35)" strokeWidth={1.5} />)}
      <line x1={110} y1={30} x2={110} y2={440} stroke="rgba(168,44,40,0.4)" strokeWidth={2} />
      <text x={130} y={70} fontFamily={T.font.mono} fontWeight={700} fontSize={26} fill={INK} letterSpacing="0.1em">METROPOLITAN POLICE · MESSAGE</text>
      <SvgTape x={130} y={170} text={E.L_log.text} t={E.L_log.t} cps={E.L_log.cps} size={24} />
      <PenPath d="M120,172 Q400,160 700,176" t={TT.strike} dur={0.3} width={7} />
      <SvgTape x={130} y={290} text={E.L_nb.text} t={E.L_nb.t} cps={E.L_nb.cps} size={40} red />
    </svg>
  </PaperCard>;
};

// ===================================================================== Marylebone street plan (draws itself)
type St = { n: string; p: P2[]; lab?: P2; rot?: number; main?: boolean };
const STREETS: St[] = [
  { n: "MARYLEBONE ROAD", p: [[0, 470], [700, 462], [1500, 446], [2200, 430]], lab: [1210, 430], rot: -1.2, main: true },
  { n: "BAKER STREET", p: [[640, 0], [652, 650], [664, 1300]], lab: [600, 900], rot: 90.5, main: true },
  { n: "GLOUCESTER PLACE", p: [[420, 0], [432, 650], [444, 1300]], lab: [382, 300], rot: 90.5 },
  { n: "MARYLEBONE HIGH ST", p: [[1010, 470], [1040, 900], [1070, 1300]], lab: [1000, 1060], rot: 86 },
  { n: "HARLEY STREET", p: [[1380, 450], [1390, 900], [1400, 1300]], lab: [1345, 640], rot: 90.5 },
  { n: "WIMPOLE STREET", p: [[1560, 700], [1568, 1000], [1575, 1300]], lab: [1615, 1110], rot: 90.5, main: true },
  { n: "PORTLAND PLACE", p: [[1800, 440], [1810, 900], [1820, 1300]], lab: [1850, 620], rot: 90.5 },
  { n: "GEORGE STREET", p: [[0, 1100], [1060, 1112]], lab: [250, 1085] },
  { n: "WIGMORE STREET", p: [[664, 1235], [2200, 1245]], lab: [1240, 1222] },
  { n: "WEYMOUTH STREET", p: [[1030, 820], [1810, 826]], lab: [1200, 806] },
  { n: "NEW CAVENDISH ST", p: [[1045, 960], [2200, 972]], lab: [1950, 952] },
  { n: "PADDINGTON STREET", p: [[432, 780], [1035, 790]], lab: [820, 770] },
  { n: "DORSET STREET", p: [[0, 940], [650, 948]], lab: [200, 928] },
];
export const BANK_P: P2 = [690, 505], FLAT_P: P2 = [1566, 900];
const ROUTE = qPts(FLAT_P, [1150, 600], BANK_P, 50);
export const Plan: React.FC = () => {
  const { s } = useSec(); const t0 = TT.plan; const W = PLAN.w, H = PLAN.h;
  const draw = (i: number, main?: boolean) => interpolate(s, [t0 + 0.1 + i * 0.07, t0 + 0.6 + i * 0.07 + (main ? 0.2 : 0)], [0, 1], { ...clamp, easing: EZ.io });
  const blocks = interpolate(s, [t0 + 0.9, t0 + 1.6], [0, 1], clamp);
  const ru = interpolate(s, [TT.route, E.R_dist.t2], [0, 1], { ...clamp, easing: EZ.io }); const head = along(ROUTE, ru).p;
  const dist = Math.round(interpolate(s, [E.R_dist.t, E.R_dist.t2], [0, 800], { ...clamp, easing: EZ.out }) / 10) * 10;
  return <div style={{ position: "absolute", left: PLAN.x - W / 2, top: PLAN.y - H / 2, width: W, height: H }}>
    <div style={{ position: "absolute", left: -70, top: -70, width: W + 140, height: H + 140, background: "#e4ddcb", transform: "rotate(0.6deg)", boxShadow: "30px 50px 80px rgba(0,0,0,0.75), 4px 8px 14px rgba(0,0,0,0.5)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("paper_fiber.jpg")})`, backgroundSize: "1400px 1400px", mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 90px rgba(60,50,30,0.4)" }} />
      <div style={{ position: "absolute", left: (W + 140) / 2, top: 0, width: 3, height: "100%", background: "linear-gradient(90deg, rgba(0,0,0,0.12), rgba(255,255,255,0.15))" }} />
    </div>
    <svg width={W} height={H} style={{ position: "absolute", overflow: "hidden" }}>
      <defs><pattern id="park" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1={0} y1={7} x2={14} y2={7} stroke="rgba(64,110,70,0.35)" strokeWidth={2} /></pattern>
        <pattern id="blk" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1={0} y1={5} x2={10} y2={5} stroke="rgba(40,30,20,0.16)" strokeWidth={1.4} /></pattern></defs>
      <rect width={W} height={H} fill="url(#blk)" opacity={blocks} />
      <path d="M720,0 L2200,0 L2200,410 Q1500,380 1200,400 Q900,420 720,430 Z" fill="rgba(140,170,120,0.35)" opacity={blocks} /><path d="M720,0 L2200,0 L2200,410 Q1500,380 1200,400 Q900,420 720,430 Z" fill="url(#park)" opacity={blocks} />
      <Engrave x={1450} y={220} text="REGENT'S PARK" t={t0 + 1.0} size={52} italic />
      {STREETS.map((st, i) => { const u = draw(i, st.main); const pts = subPath(st.p, 0, u); const w = st.main ? 34 : 24;
        return <g key={st.n}><path d={dOf(pts)} fill="none" stroke={INK} strokeWidth={w + 6} strokeLinecap="butt" /><path d={dOf(pts)} fill="none" stroke="#f3eddc" strokeWidth={w} strokeLinecap="butt" /></g>; })}
      {STREETS.map((st) => st.lab ? <g key={`l${st.n}`} transform={`translate(${st.lab[0]},${st.lab[1]}) rotate(${st.rot ?? 0})`} opacity={blocks}>
        <text textAnchor="middle" fontFamily={T.font.serif} fontSize={st.main ? 26 : 20} fontWeight={st.main ? 700 : 400} letterSpacing="0.12em" fill="rgba(40,28,16,0.78)">{st.n}</text></g> : null)}
      {/* bank + flat */}
      <g opacity={blocks}><rect x={BANK_P[0] + 8} y={BANK_P[1] + 6} width={110} height={70} fill="rgba(168,44,40,0.28)" stroke={INK} strokeWidth={3} />
        <rect x={FLAT_P[0] + 30} y={FLAT_P[1] - 40} width={90} height={80} fill="rgba(52,98,160,0.25)" stroke={INK} strokeWidth={3} /></g>
      {s >= E.L_pv.t ? <PulsePro x={BANK_P[0] + 60} y={BANK_P[1] + 40} t={E.L_pv.t} r={14} /> : null}
      <Leader a={[BANK_P[0] + 60, BANK_P[1] + 40]} b={[BANK_P[0] + 230, BANK_P[1] + 200]} t={E.L_pv.t} text={E.L_pv.text} size={30} red cps={E.L_pv.cps} />
      {s >= E.L_pw.t ? <PulsePro x={FLAT_P[0] + 75} y={FLAT_P[1]} t={E.L_pw.t} r={12} color={`rgb(${RGB.blue})`} /> : null}
      <Leader a={[FLAT_P[0] + 75, FLAT_P[1]]} b={[FLAT_P[0] + 200, FLAT_P[1] + 150]} t={E.L_pw.t} text={E.L_pw.text} size={30} cps={E.L_pw.cps} />
      {ru > 0 ? <><path d={dOf(subPath(ROUTE, 0, ru))} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="16 10" strokeLinecap="round" />
        <circle cx={head[0]} cy={head[1]} r={10} fill={RED} />
        <g transform={`translate(${along(ROUTE, 0.5).p[0] - 60},${along(ROUTE, 0.5).p[1] - 70})`}><rect x={0} y={-30} width={330} height={60} fill={T.color.tape} /><text x={20} y={12} fontFamily={T.font.mono} fontWeight={700} fontSize={34} letterSpacing="0.08em" fill={T.color.tapeText}>{dist} M</text>
          {ru >= 1 ? <text x={170} y={12} fontFamily={T.font.mono} fontWeight={700} fontSize={26} fill={T.color.tapeText}>½ MILE</text> : null}</g></> : null}
      {/* ending annotation: red pen on the bank */}
      <PenPath d={wobblyEllipse(BANK_P[0] + 60, BANK_P[1] + 40, 150, 110, 7)} t={TT.lockedEnd} dur={0.55} width={8} />
      <PenArrow pts={qPts(FLAT_P, [1200, 760], [BANK_P[0] + 190, BANK_P[1] + 90], 30)} t={TT.heard} dur={0.6} width={8} />
      <g opacity={blocks}><g transform={`translate(${W - 180},${H - 190})`}><circle r={70} fill="none" stroke={INK} strokeWidth={2} /><polygon points="0,-90 12,-10 0,0 -12,-10" fill={RED} /><text y={-100} textAnchor="middle" fontFamily={T.font.serif} fontWeight={700} fontSize={30} fill={INK}>N</text></g>
        <g transform={`translate(120,${H - 90})`}>{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 61} y={0} width={61} height={12} fill={i % 2 ? "none" : INK} stroke={INK} strokeWidth={2} />)}<text x={0} y={42} fontFamily={T.font.mono} fontWeight={700} fontSize={22} fill={INK}>0</text><text x={244} y={42} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={22} fill={INK}>200 M</text></g>
        <g transform={`translate(${W - 760},${H - 120})`}><rect x={0} y={0} width={520} height={80} fill="#efe8d6" stroke={INK} strokeWidth={2} /><text x={260} y={36} textAnchor="middle" fontFamily={T.font.serif} fontWeight={700} fontSize={26} letterSpacing="0.2em" fill={INK}>MARYLEBONE · W1</text><text x={260} y={66} textAnchor="middle" fontFamily={T.font.mono} fontSize={18} fill={INK}>SKETCH PLAN · NOT TO SCALE</text></g></g>
      <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={INK} strokeWidth={4} /><rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke={INK} strokeWidth={1.5} />
    </svg>
  </div>;
};

// ===================================================================== tunnel cross-section (document line-draw)
const GROUND = 360;
const TUN: P2[] = [[360, 560], [360, 690], [560, 700], [800, 705], [1080, 700], [1170, 690], [1170, 610]];
export const XSection: React.FC = () => {
  const { s } = useSec(); if (s < TT.xsec - 0.05) return null; const W = XS.w, H = XS.h;
  const pd = (d: string, t: number, dur: number, w = 3) => <PenPath d={d} t={t} dur={dur} width={w} color={INK} />;
  const dig = interpolate(s, [TT.dig0, TT.dig1], [0, 1], { ...clamp, easing: EZ.soft }); const head = along(TUN, dig).p;
  const ft = Math.round(interpolate(s, [E.R_ft.t, E.R_ft.t2], [0, 40], { ...clamp, easing: EZ.out }));
  const lampSw = Math.sin(s * 2.6) * 10; const rubble = interpolate(s, [TT.dig0, TT.dig1 + 1.5], [0, 1], clamp);
  const f0 = TT.xsec + 0.25;
  return <PaperCard x={XS.x} y={XS.y} w={W} h={H} rot={-1.6} t0={TT.xsec} from={[160, 140, 8]} bg="#dfe3e0">
    <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, rgba(40,60,90,0.10) 0 1.5px, rgba(0,0,0,0) 1.5px 40px), repeating-linear-gradient(90deg, rgba(40,60,90,0.10) 0 1.5px, rgba(0,0,0,0) 1.5px 40px)" }} />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs><pattern id="earth" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><line x1={0} y1={9} x2={8} y2={9} stroke="rgba(60,45,28,0.4)" strokeWidth={1.6} /></pattern>
        <clipPath id="tunClip"><path d={dOf(subPath(TUN, 0, Math.max(0.001, dig)))} stroke="#000" strokeWidth={60} fill="none" /></clipPath></defs>
      <rect x={40} y={GROUND} width={W - 80} height={H - GROUND - 40} fill="url(#earth)" opacity={interpolate(s, [f0, f0 + 0.6], [0, 1], clamp)} />
      {pd(`M40,${GROUND} L${W - 40},${GROUND}`, f0, 0.35, 4)}
      {/* facades: Le Sac | Chicken Inn | Lloyds Bank */}
      {pd(`M150,${GROUND} L150,150 L560,150 L560,${GROUND} M190,190 L290,190 L290,260 L190,260 Z M420,190 L520,190 L520,260 L420,260 Z M300,${GROUND} L300,280 L400,280 L400,${GROUND}`, f0 + 0.1, 0.5)}
      {pd(`M560,150 L560,120 L980,120 L980,${GROUND} M600,170 L940,170 L940,230 L600,230 Z M640,${GROUND} L640,280 L900,280 L900,${GROUND}`, f0 + 0.3, 0.5)}
      {pd(`M980,${GROUND} L980,90 L1520,90 L1520,${GROUND} M960,90 L1540,90 L1540,70 L960,70 Z M1040,140 L1460,140 L1460,200 L1040,200 Z M1200,${GROUND} L1200,250 L1300,250 L1300,${GROUND} M1010,${GROUND} L1010,220 M1490,${GROUND} L1490,220`, f0 + 0.5, 0.6)}
      {[[355, 135, "LE SAC", TT.sac, 0], [770, 105, "CHICKEN INN", TT.chk, 1], [1250, 62, "LLOYDS BANK", TT.bank, 2]].map(([x, y, n, tw, i]: any) => { const k = interpolate(s, [tw - 0.1, tw + 0.25], [0, 1], { ...clamp, easing: EZ.out }); const lw = n.length * (i === 2 ? 15 : 13);
        return <g key={n} opacity={k}><text x={x} y={y} textAnchor="middle" fontFamily={T.font.serif} fontWeight={700} fontSize={i === 2 ? 30 : 26} letterSpacing="0.2em" fill={INK} transform={`translate(${x},${y}) scale(${1.25 - 0.25 * k}) translate(${-x},${-y})`}>{n}</text>
          {i < 2 ? <PenPath d={`M${x - lw},${y + 12} Q${x},${y + 18} ${x + lw},${y + 10}`} t={tw + 0.05} dur={0.35} width={5} /> : null}</g>; })}
      {s > TT.sac ? <text x={355} y={330} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={20} fill={INK} opacity={interpolate(s, [TT.sac + 0.2, TT.sac + 0.5], [0, 0.8], clamp)}>LEATHER GOODS</text> : null}
      {s > TT.chk ? <text x={770} y={330} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={20} fill={INK} opacity={interpolate(s, [TT.chk + 0.2, TT.chk + 0.5], [0, 0.8], clamp)}>RESTAURANT</text> : null}
      {/* basements + vault */}
      {pd(`M150,${GROUND} L150,560 L560,560 L560,${GROUND}`, f0 + 0.7, 0.4)}
      {pd(`M560,${GROUND} L560,520 L980,520`, f0 + 0.8, 0.3)}
      {pd(`M980,${GROUND} L980,610 L1520,610 L1520,${GROUND} M1020,420 L1480,420`, f0 + 0.85, 0.4)}
      <rect x={1000} y={430} width={500} height={170} fill="rgba(168,44,40,0.12)" opacity={interpolate(s, [TT.bank, TT.bank + 0.4], [0, 1], clamp)} />
      {s > TT.bank ? <InkHighlight id="xv" d="M985,425 L1515,425 L1515,605 L985,605 Z" t={TT.bank} rgb={RGB.red} seed={[1250, 515]} reach={320} width={4} fill={0.15} /> : null}
      {Array.from({ length: 24 }, (_, k) => <rect key={k} x={1030 + (k % 12) * 38} y={455 + Math.floor(k / 12) * 60} width={30} height={44} fill="none" stroke={INK} strokeWidth={1.6} opacity={interpolate(s, [f0 + 1.0, f0 + 1.4], [0, 0.8], clamp)} />)}
      {/* tunnel being dug */}
      <g clipPath="url(#tunClip)"><path d={dOf(TUN)} stroke="#1d1813" strokeWidth={46} fill="none" strokeLinejoin="round" /><path d={dOf(TUN)} stroke="rgba(255,200,120,0.25)" strokeWidth={20} fill="none" /></g>
      {dig > 0 && dig < 1 ? <g><circle cx={head[0]} cy={head[1]} r={40} fill="rgba(255,206,140,0.45)" style={{ filter: "blur(8px)" }} />
        {Array.from({ length: 6 }, (_, i) => { const ph = (s * 2.4 + i / 6) % 1; return <rect key={i} x={head[0] - 20 + random(`sd${i}`) * 40} y={head[1] - 20 + ph * 40} width={6} height={6} fill="#3b2b12" opacity={1 - ph} />; })}</g> : null}
      {dig >= 1 ? <g transform={`translate(1170,600) rotate(${lampSw})`}><line x1={0} y1={0} x2={0} y2={-40} stroke={INK} strokeWidth={2} /><circle cx={0} cy={6} r={9} fill="#ffcf7a" /><circle cx={0} cy={6} r={36} fill="rgba(255,206,140,0.35)" style={{ filter: "blur(6px)" }} /></g> : null}
      {/* rubble growing in Le Sac's basement */}
      <path d={`M165,558 L190,${558 - 40 * rubble} L215,${558 - 62 * rubble} L245,${558 - 80 * rubble} L280,${558 - 66 * rubble} L310,${558 - 30 * rubble} L330,558 Z`} fill="#6b5b45" stroke={INK} strokeWidth={2} />
      {rubble > 0.2 ? Array.from({ length: 10 }, (_, i) => <circle key={i} cx={190 + random(`rb${i}`) * 120} cy={556 - random(`rc${i}`) * 50 * rubble} r={4 + random(`rr${i}`) * 5} fill="#4a3e2e" />) : null}
      <path d={`M440,558 L470,${558 - 36 * rubble} L505,${558 - 44 * rubble} L540,558 Z`} fill="#6b5b45" stroke={INK} strokeWidth={2} />
      {/* dimension line */}
      {s > E.R_ft.t ? <g><line x1={360} y1={790} x2={360 + (1170 - 360) * interpolate(s, [E.R_ft.t, E.R_ft.t2], [0, 1], { ...clamp, easing: EZ.out })} y2={790} stroke={INK} strokeWidth={2.5} /><line x1={360} y1={772} x2={360} y2={808} stroke={INK} strokeWidth={2.5} />
        <rect x={680} y={770} width={170} height={44} fill="#dfe3e0" /><text x={765} y={804} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={34} fill={INK}>{ft} FT</text></g> : null}
      <SvgTape x={60} y={H - 60} text={E.L_x1.text} t={E.L_x1.t} cps={E.L_x1.cps} size={26} />
      <Leader a={[1250, 515]} b={[1200, 720]} anchor="end" t={E.L_bank.t} text={E.L_bank.text} size={26} red cps={E.L_bank.cps} />
      <SvgTape x={W - 60} y={H - 60} text={E.L_addr.text} t={E.L_addr.t} cps={E.L_addr.cps} size={28} anchor="end" />
    </svg>
  </PaperCard>;
};

// ===================================================================== London bank map + desk clock
const LL2 = (lon: number, lat: number): P2 => [80 + (lon + 0.35) / 0.5 * 1840, 1120 - (lat - 51.42) / 0.18 * 1040];
const THAMES: P2[] = [[-0.33, 51.45], [-0.30, 51.465], [-0.26, 51.48], [-0.23, 51.475], [-0.21, 51.485], [-0.18, 51.48], [-0.16, 51.483], [-0.14, 51.487], [-0.12, 51.50], [-0.11, 51.508], [-0.09, 51.508], [-0.075, 51.505], [-0.05, 51.50], [-0.03, 51.507], [-0.015, 51.51], [-0.005, 51.49], [0.01, 51.485], [0.02, 51.50], [0.04, 51.505], [0.07, 51.50], [0.10, 51.505], [0.14, 51.51]].map(([a, b]) => LL2(a, b));
const BANKS: P2[] = Array.from({ length: 300 }, (_, i) => { const r = Math.pow(random(`br${i}`), 0.75) * 520, a = random(`ba${i}`) * Math.PI * 2; const c = LL2(-0.11, 51.51); return [c[0] + Math.cos(a) * r * 1.5, c[1] + Math.sin(a) * r] as P2; })
  .filter((p) => p[0] > 70 && p[0] < 1930 && p[1] > 70 && p[1] < 1130);
export const LondonMap: React.FC = () => {
  const { s } = useSec(); const W = LON.w, H = LON.h; const t0 = TT.pins0, t1 = E.R_banks.t2;
  const shown = Math.floor(interpolate(s, [t0, t1], [0, BANKS.length], { ...clamp, easing: EZ.soft }));
  const mb = LL2(-0.158, 51.522);
  return <PaperCard x={LON.x} y={LON.y} w={W} h={H} rot={-0.8} t0={0} tape bg="#e2ddd0">
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs><pattern id="lh" width={9} height={9} patternUnits="userSpaceOnUse"><line x1={0} y1={4.5} x2={9} y2={4.5} stroke="rgba(52,98,160,0.25)" strokeWidth={1.2} /></pattern></defs>
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={i * 100} x2={W} y2={i * 100} stroke="rgba(40,30,20,0.12)" strokeWidth={1.2} />)}
      {Array.from({ length: 20 }, (_, i) => <line key={`v${i}`} x1={i * 100} y1={0} x2={i * 100} y2={H} stroke="rgba(40,30,20,0.12)" strokeWidth={1.2} />)}
      <path d={dOf(THAMES)} fill="none" stroke="rgba(52,98,160,0.55)" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
      <path d={dOf(THAMES)} fill="none" stroke="url(#lh)" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" />
      <path d={dOf(THAMES)} fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Engrave x={1050} y={830} text="RIVER THAMES" t={-1} size={34} italic />
      <Engrave x={W / 2} y={110} text="LONDON · BANKS CHECKED, NIGHT OF 11-12 SEPT 1971" t={-1} size={30} op={0.7} />
      {BANKS.slice(0, shown).map((p, i) => { const age = (shown - i) / 8; const k = Math.min(1, age); return <g key={i} transform={`translate(${p[0]},${p[1]}) scale(${0.4 + 0.6 * k})`}>
        <circle r={9} fill={i % 7 === 0 ? RED : INK} opacity={0.85} /><circle r={3} fill="#efe8d6" /></g>; })}
      <circle cx={mb[0]} cy={mb[1]} r={24} fill="none" stroke={RED} strokeWidth={5} />
      <text x={mb[0] - 34} y={mb[1] - 34} textAnchor="end" fontFamily={T.font.mono} fontWeight={700} fontSize={24} fill={RED}>BAKER ST</text>
      <SvgTape x={W - 80} y={H - 210} text={E.L_bk.text} t={E.L_bk.t} cps={E.L_bk.cps} size={32} anchor="end" />
      <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={INK} strokeWidth={3} />
    </svg>
    <div style={{ position: "absolute", right: 90, bottom: 40, width: 420, textAlign: "right", fontFamily: T.font.serif, fontWeight: 700, fontSize: 150, color: INK, lineHeight: 1 }}><Roll from={0} to={750} t={E.R_banks.t} t2={E.R_banks.t2} /></div>
  </PaperCard>;
};
export const DeskClock: React.FC = () => {
  const { s } = useSec(); const hrs = interpolate(s, [TT.clock0, TT.clock1], [23.25, 29.0], { ...clamp, easing: EZ.io });
  const ma = (hrs % 1) * 360, ha = ((hrs % 12) / 12) * 360; const R = 300;
  return <div style={{ position: "absolute", left: CLK.x - R, top: CLK.y - R, width: R * 2, height: R * 2 }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #c8ccd0, #6a6e72 55%, #2c2e30)", boxShadow: "40px 56px 60px rgba(0,0,0,0.75)" }} />
    <svg width={R * 2} height={R * 2} style={{ position: "absolute" }}><g transform={`translate(${R},${R})`}>
      <circle r={R * 0.84} fill="#ece6d6" />{Array.from({ length: 60 }, (_, i) => <line key={i} x1={0} y1={-R * 0.8} x2={0} y2={-R * (i % 5 ? 0.76 : 0.7)} stroke={INK} strokeWidth={i % 5 ? 2 : 6} transform={`rotate(${i * 6})`} />)}
      {[12, 3, 6, 9].map((n, i) => <text key={n} x={Math.sin(i * Math.PI / 2) * R * 0.58} y={-Math.cos(i * Math.PI / 2) * R * 0.58 + 22} textAnchor="middle" fontFamily={T.font.serif} fontWeight={700} fontSize={60} fill={INK}>{n}</text>)}
      <line x1={0} y1={20} x2={0} y2={-R * 0.45} stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${ha})`} />
      <line x1={0} y1={30} x2={0} y2={-R * 0.7} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${ma})`} />
      <circle r={14} fill={RED} />
    </g></svg>
  </div>;
};

// ===================================================================== the vault: 268 boxes emptied
const COLS = 24, ROWS = 14; const ORDER = Array.from({ length: COLS * ROWS }, (_, i) => i).sort((a, b) => random(`o${a}`) - random(`o${b}`));
const OPEN_AT: number[] = (() => { const o = new Array(COLS * ROWS).fill(999); ORDER.slice(0, 268).forEach((k, j) => { o[k] = TT.flip0 + (TT.flip1 - TT.flip0) * EZ.soft(j / 267); }); return o; })();
export const Vault: React.FC = () => {
  const { s } = useSec(); if (s < TT.vault - 0.1) return null; const W = VLT.w, H = VLT.h; const cw = 52, ch = 40, ox = 126, oy = 150;
  const sw = Math.sin(s * 1.9) * 14;
  return <PaperCard x={VLT.x} y={VLT.y} w={W} h={H} rot={0.9} t0={TT.vault - 0.1} from={[0, 0, 0]} tape bg="#d9d4c6">
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <rect x={ox - 20} y={oy - 20} width={COLS * cw + 40} height={ROWS * ch + 40} fill="#4a4134" stroke={INK} strokeWidth={4} />
      {Array.from({ length: COLS * ROWS }, (_, k) => { const c = k % COLS, r = Math.floor(k / COLS); const x = ox + c * cw, y = oy + r * ch;
        const op = interpolate(s, [OPEN_AT[k], OPEN_AT[k] + 0.12], [0, 1], clamp);
        return <g key={k}><rect x={x + 2} y={y + 2} width={cw - 4} height={ch - 4} fill={op > 0 ? "#0e0b08" : "#8c8170"} stroke={INK} strokeWidth={1.6} />
          {op > 0 ? <polygon points={`${x + 2},${y + 2} ${x + 2 - 26 * op},${y + 6} ${x + 2 - 26 * op},${y + ch - 6} ${x + 2},${y + ch - 2}`} fill="#a39782" stroke={INK} strokeWidth={1.4} />
            : <><circle cx={x + cw / 2} cy={y + ch / 2} r={4} fill="#3b3024" /><rect x={x + cw / 2 - 8} y={y + 7} width={16} height={6} fill="#c9bfa6" /></>}</g>; })}
      <g transform={`translate(${ox + COLS * cw / 2},40) rotate(${sw})`}><line x1={0} y1={0} x2={0} y2={150} stroke={INK} strokeWidth={3} /><path d="M-40,150 L40,150 L26,128 L-26,128 Z" fill="#2a241d" /><circle cx={0} cy={158} r={12} fill="#ffcf7a" />
        <ellipse cx={0} cy={420} rx={360} ry={260} fill="rgba(255,206,140,0.16)" style={{ filter: "blur(16px)" }} /></g>
      <SvgTape x={60} y={70} text={E.L_v.text} t={E.L_v.t} cps={E.L_v.cps} size={30} />
      <g transform={`translate(${W - 90},${H - 60})`}><rect x={-430} y={-58} width={430} height={86} fill={T.color.red} /><text x={-410} y={6} fontFamily={T.font.mono} fontWeight={700} fontSize={34} fill="#f6eee0" letterSpacing="0.08em">BOXES EMPTIED</text></g>
    </svg>
    <div style={{ position: "absolute", left: W - 520 - 340, top: H - 150, width: 320, textAlign: "right", fontFamily: T.font.serif, fontWeight: 700, fontSize: 120, color: INK, lineHeight: 1 }}><Roll from={0} to={268} t={E.R_box.t} t2={E.R_box.t2} /></div>
  </PaperCard>;
};

// ===================================================================== money ledger + archive folder
export const Ledger: React.FC = () => {
  const { s } = useSec(); if (s < TT.money) return null; const W = LED.w, H = LED.h;
  const b1 = interpolate(s, [E.L_taken.t + 0.4, E.L_taken.t + 1.1], [0, 1], { ...clamp, easing: EZ.io });
  const b2 = interpolate(s, [E.L_found.t + 0.5, E.L_found.t + 0.9], [0, 1], { ...clamp, easing: EZ.io });
  return <PaperCard x={LED.x} y={LED.y} w={W} h={H} rot={-2.4} t0={TT.money} from={[-100, -140, -9]} tape={false}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={50} y={70} text={E.L_taken.text} t={E.L_taken.t} cps={E.L_taken.cps} size={26} />
      <rect x={50} y={120} width={780 * b1} height={90} fill="rgba(42,33,24,0.85)" /><rect x={50} y={120} width={780 * b1} height={90} fill="none" stroke={INK} strokeWidth={2} strokeDasharray={b1 > 0.98 ? "0" : "0"} />
      <SvgTape x={50} y={300} text={E.L_found.text} t={E.L_found.t} cps={E.L_found.cps} size={26} red />
      <rect x={50} y={350} width={(780 * 231 / 1250) * b2 * 0.95} height={90} fill={T.color.red} />
      {b2 > 0.9 ? <PenPath d={wobblyEllipse(130, 395, 110, 70, 3)} t={E.L_found.t + 0.9} dur={0.4} width={5} /> : null}
      <text x={W - 40} y={H - 30} textAnchor="end" fontFamily={T.font.mono} fontSize={18} fill={INK} opacity={0.7}>ESTIMATES VARY · NOT ALL CONTENTS DECLARED</text>
    </svg>
  </PaperCard>;
};
export const Folder: React.FC = () => {
  const { s } = useSec(); if (s < TT.folder) return null; const W = FOLD.w, H = FOLD.h;
  return <PaperCard x={FOLD.x} y={FOLD.y} w={W} h={H} rot={3} t0={TT.folder} from={[160, -200, 12]} tape={false} bg="#c9a86a">
    <div style={{ position: "absolute", left: 60, top: -2, width: 300, height: 40, background: "#b8975c", borderRadius: "0 0 12px 12px" }} />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke="rgba(60,40,15,0.5)" strokeWidth={2} />
      <text x={W / 2} y={110} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={26} letterSpacing="0.2em" fill="#3b2b12">METROPOLITAN POLICE · CASE FILE</text>
      <SvgTape x={W / 2} y={190} text={E.L_file.text} t={E.L_file.t} cps={E.L_file.cps} size={36} anchor="middle" />
      <circle cx={W / 2 - 160} cy={H - 160} r={16} fill="#8a6a35" stroke="#3b2b12" strokeWidth={3} /><circle cx={W / 2 + 160} cy={H - 160} r={16} fill="#8a6a35" stroke="#3b2b12" strokeWidth={3} />
      <StringLine a={[W / 2 - 160, H - 160]} b={[W / 2 + 160, H - 160]} t={TT.string} dur={0.5} sag={70} />
    </svg>
  </PaperCard>;
};
