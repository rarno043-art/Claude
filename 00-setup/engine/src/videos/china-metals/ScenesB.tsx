// china-metals scenes 8-13 + main composition
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile } from "remotion";
import { Cam, clamp, Finish, FreezeLook, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { Character, P2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { Beam, HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Backdrop, C, DUR, FlagCN, FlagUS, G, Hourglass, Ingots, Label, PentagonBadge, R, slam, Src, Stamp, Tile, TRUMP, UsChip, useSpr, WORKER, XI } from "./common";
import { Shot1, Shot2, Shot3, Shot4, Shot5, Shot6, Shot7 } from "./ScenesA";

P2.peekL = { ls: 40, le: -60, rs: 40, re: -60, lean: -9, dx: -14, dy: 8, lookX: -0.8, lookY: 0.9, lh: "open", rh: "open" };
P2.lookUp = { ls: 14, le: -10, rs: 14, re: -10, lookX: -0.5, lookY: -0.9, dy: -4 };

// ================= 8. chip-war timeline =================
const ST = [{ x: 700, date: "2023", td: 60.49, tiles: [["Ga", 31], ["Ge", 32]] as [string, number][], w: 150, stamp: { text: "LICENCES", sub: "EXPORTS NEED APPROVAL", t: 64.08, c: G } },
  { x: 1900, date: "DEC 2024", td: 65.03, tiles: [["Ga", 31], ["Ge", 32], ["Sb", 51]] as [string, number][], w: 150, stamp: { text: "BANNED", sub: "FOR THE USA", t: 66.83, c: R } },
  { x: 3100, date: "APR 2025", td: 68.54, tiles: [["Sm", 62], ["Gd", 64], ["Tb", 65], ["Dy", 66], ["Lu", 71], ["Sc", 21], ["Y", 39]] as [string, number][], w: 96, stamp: { text: "LICENCES", sub: "7 RARE EARTHS + MAGNETS", t: 72.36, c: G } }];
export const Shot8: React.FC = () => {
  const { s } = useSec();
  const cam: K[] = [{ t: 58.3, x: 700, y: 520, z: 0.9 }, { t: 60.3, x: 700, y: 520, z: 1.0 }, { t: 64.5, x: 712, y: 520, z: 1.04 }, { t: 65.0, x: 1900, y: 520, z: 1.0 }, { t: 68.0, x: 1912, y: 520, z: 1.04 },
    { t: 68.5, x: 3100, y: 520, z: 1.0 }, { t: 73.1, x: 3110, y: 520, z: 1.05 }, { t: 73.9, x: 1900, y: 520, z: 0.42 }, { t: 75.0, x: 1900, y: 520, z: 0.43 }];
  const railTo = interpolate(s, [60.49, 65.03, 68.54], [700, 1900, 3100], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return <AbsoluteFill style={{ background: "#06070f" }}>
    <Cam keys={cam}>
      <div style={{ position: "absolute", left: -2600, top: -1400, width: 9000, height: 3900, background: "radial-gradient(ellipse at 40% 40%, #18153a 0%, #0a0a1a 45%, #04040a 80%)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Particles w={3800} h={1080} n={70} color="rgba(155,107,255,0.35)" seed="t8" rise={18} />
        <line x1={200} y1={800} x2={3600} y2={800} stroke="#2a2850" strokeWidth={10} strokeLinecap="round" />
        {s > 60.4 && <line x1={200} y1={800} x2={railTo} y2={800} stroke={G} strokeWidth={10} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${G})` }} />}
        {ST.map((st, i) => <g key={i}><circle cx={st.x} cy={800} r={24} fill={s >= st.td ? G : "#2a2850"} stroke={S.ink} strokeWidth={5} style={s >= st.td ? { filter: `drop-shadow(0 0 14px ${G})` } : undefined} /><Shock x={st.x} y={800} t={st.td} r={180} color={G} /></g>)}
      </svg>
      {ST.map((st, i) => { const tw = st.tiles.length * st.w + (st.tiles.length - 1) * 14;
        return <div key={i}>
          {s >= st.td && <div style={{ position: "absolute", left: st.x - 500, width: 1000, top: 130, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: "#fff", textShadow: "0 6px 0 #000", transform: `scale(${slam(s, st.td)})` }}>{st.date}</div>}
          {st.tiles.map(([sym, n], j) => { const t = st.td + 0.25 + j * 0.08; if (s < t) return null; return <div key={j} style={{ position: "absolute", left: st.x - tw / 2 + j * (st.w + 14), top: 300, transform: `scale(${slam(s, t)})` }}><Tile sym={sym} n={n} w={st.w} color={st.stamp.c === R ? R : G} /></div>; })}
          <div style={{ position: "absolute", left: st.x - 400, width: 800, top: 520, textAlign: "center" }}><Stamp text={st.stamp.text} sub={st.stamp.sub} t={st.stamp.t} color={st.stamp.c} size={70} /></div>
        </div>; })}
    </Cam>
    <div style={{ opacity: interpolate(s, [60.2, 60.5], [1, 0], clamp) }}><HandText x={960} y={90} text="THE CHIP WAR" t={59.09} wps={4} size={80} align="center" glow={R} /></div>
    <Src text="Sources: MOFCOM via Reuters/Fortune (2023, Dec 2024, Apr 2025)" t={61} />
  </AbsoluteFill>;
};

// ================= 9. Ford factory: no magnets =================
const BIN = { x: 1060, y: 800, w: 230, h: 130 };
export const Shot9: React.FC = () => {
  const { s, f } = useSec(); const alarm = s >= 75.2; const flash = alarm ? 0.5 + 0.5 * Math.sin(f * 0.5) : 0;
  const { pose, impact } = usePose2([{ t: 74.3, p: "idle" }, { t: 75.2, p: "lookUp", stiff: 220 }, { t: 76.9, p: "peekL" }, { t: 78.22, p: "shrug", stiff: 230 }]);
  const expr = useExpr2([{ t: 74.3, e: "neutral" }, { t: 75.2, e: "worried" }, { t: 76.9, e: "focused" }, { t: 78.22, e: "sad" }]);
  const cam: K[] = [{ t: 74.2, x: 960, y: 540, z: 1.04 }, { t: 77.4, x: 1000, y: 560, z: 1.1 }, { t: 77.95, x: 1230, y: 740, z: 1.45 }, { t: 79.4, x: 1232, y: 742, z: 1.5 }];
  const fz = s >= 78.3 && s < 79.05;
  return <AbsoluteFill style={{ background: "#0b0a10" }}>
    <Cam keys={cam}>
      <div style={{ filter: fz ? "saturate(0.6)" : undefined }}><Backdrop src="bg_factory.jpg" blur={1.4} bright={0.92} /></div>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 18% 22%, rgba(255,40,30,${0.45 * flash}), rgba(255,40,30,0) 45%)`, mixBlendMode: "screen", left: -80, top: -45, width: 2080, height: 1170 }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform="translate(330,150)"><rect x={-8} y={-160} width={16} height={160} fill="#2a2a30" /><path d="M-34,0 L34,0 L26,-56 Q0,-80 -26,-56 Z" fill={alarm ? (flash > 0.5 ? "#ff3b30" : "#a01510") : "#5a2420"} stroke={S.ink} strokeWidth={5} style={alarm ? { filter: `drop-shadow(0 0 ${30 * flash}px #ff3b30)` } : undefined} /></g>
        <g>
          <path d={`M${BIN.x},${BIN.y} L${BIN.x + BIN.w},${BIN.y} L${BIN.x + BIN.w - 14},${BIN.y + BIN.h} L${BIN.x + 14},${BIN.y + BIN.h} Z`} fill="#3d4a5e" stroke={S.ink} strokeWidth={6} />
          <path d={`M${BIN.x + 10},${BIN.y + 6} L${BIN.x + BIN.w - 10},${BIN.y + 6} L${BIN.x + BIN.w - 22},${BIN.y + 30} L${BIN.x + 22},${BIN.y + 30} Z`} fill="#0a0c12" />
          <rect x={BIN.x + 40} y={BIN.y + 56} width={BIN.w - 80} height={44} rx={6} fill="#ffc23d" stroke={S.ink} strokeWidth={4} />
          <text x={BIN.x + BIN.w / 2} y={BIN.y + 88} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={26} fill={S.ink}>MAGNETS</text>
        </g>
        <Character id="wk" x={1530} y={690} R={122} L={WORKER} pose={pose} impact={impact} expr={expr} sweat={s > 75.2} />
        <RingBox x={BIN.x} y={BIN.y} w={BIN.w} h={BIN.h} t={78.3} pad={12} color={R} sw={7} />
      </svg>
      {s >= 78.45 && <div style={{ position: "absolute", left: 830, top: 660, fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: "#fff", textShadow: "0 3px 10px #000", opacity: prog(s, 78.45, 0.15) }}>EMPTY</div>}
    </Cam>
    <FreezeLook t={78.3} t2={79.05} />
    <Tag x={70} y={70} text="FORD · CHICAGO" sub="MAY 2025" t={74.72} cps={20} color={R} size={42} />
  </AbsoluteFill>;
};

// ================= 10. mine: the Pentagon's bet =================
export const Shot10: React.FC = () => {
  const { s } = useSec(); const badge = useSpr(80.98, 200, 11); const out = interpolate(s, [83.5, 83.8], [1, 0], clamp);
  const cam: K[] = [{ t: 79.0, x: 960, y: 540, z: 1.03 }, { t: 83.3, x: 960, y: 560, z: 1.1 }, { t: 84.0, x: 975, y: 700, z: 1.35 }, { t: 86.1, x: 978, y: 705, z: 1.42 }];
  return <AbsoluteFill style={{ background: "#1a0a06" }}>
    <Cam keys={cam}>
      <Backdrop src="bg_mine.jpg" blur={1.0} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Particles w={1920} h={1080} n={50} color="rgba(255,200,140,0.4)" seed="m10" rise={12} />
        <Beam x={975} y={900} t={83.88} h={560} color={G} w={56} />
        <Shock x={975} y={900} t={83.95} r={260} color={G} />
      </svg>
    </Cam>
    {badge > 0 && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(1600,300) scale(${badge * out})`}><PentagonBadge w={240} /><text x={0} y={170} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#fff" stroke={S.ink} strokeWidth={8} paintOrder="stroke">$400M</text></g></svg>}
    {s < 80.98 ? <Tag x={70} y={70} text="WASHINGTON" sub="MOVES FAST" t={79.29} cps={20} color={C} size={42} />
      : s < 83.88 ? <Tag x={70} y={70} text="THE PENTAGON" sub="BIGGEST SHAREHOLDER · JUL 2025" t={80.98} subT={82.0} cps={22} color={C} size={42} />
        : <Tag x={70} y={70} text="MOUNTAIN PASS" sub="CALIFORNIA · ONLY WORKING US MINE" t={83.88} cps={22} color={G} size={42} />}
    <Src text="Source: MP Materials / US Defense Dept. deal, July 2025" t={81.5} />
  </AbsoluteFill>;
};

// ================= 11. Busan truce → year is up → new chip rules → Beijing warns =================
export const Shot11: React.FC = () => {
  const { s, f } = useSec();
  const tIn = interpolate(s, [87.76, 88.6], [-300, 0], { ...clamp, easing: Easing.out(Easing.cubic) }), xIn = interpolate(s, [88.23, 89.05], [300, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sep = interpolate(s, [95.2, 95.8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const tp = usePose2([{ t: 85.8, p: "idle" }, { t: 89.45, p: "shake" }, { t: 92.4, p: "idle" }, { t: 96.58, p: "point", stiff: 200 }]);
  const te = useExpr2([{ t: 85.8, e: "neutral" }, { t: 89.83, e: "happy" }, { t: 93.9, e: "neutral" }, { t: 96.58, e: "focused" }]);
  const xp = usePose2([{ t: 85.8, p: "idle" }, { t: 89.45, p: "shake" }, { t: 92.4, p: "idle" }, { t: 98.69, p: "fold", stiff: 200 }]);
  const xe = useExpr2([{ t: 85.8, e: "neutral" }, { t: 89.83, e: "smirk" }, { t: 93.9, e: "neutral" }, { t: 99.23, e: "angry" }]);
  const shakeY = s > 89.83 && s < 91.0 ? Math.sin((s - 89.83) * 18) * 6 : 0;
  const hg = useSpr(92.94, 200, 12); const hgOut = interpolate(s, [95.0, 95.4], [1, 0], clamp); const fill = interpolate(s, [93.0, 94.79], [0, 1], clamp);
  const cam: K[] = [{ t: 85.6, x: 960, y: 520, z: 1.0 }, { t: 87.6, x: 960, y: 520, z: 1.02 }, { t: 89.3, x: 960, y: 560, z: 1.25 }, { t: 92.5, x: 960, y: 550, z: 1.27 }, { t: 93.0, x: 960, y: 440, z: 1.12 },
    { t: 95.3, x: 960, y: 450, z: 1.14 }, { t: 95.9, x: 960, y: 500, z: 1.0 }, { t: 98.4, x: 975, y: 500, z: 1.03 }, { t: 99.0, x: 1120, y: 500, z: 1.32 }, { t: 100.8, x: 1125, y: 500, z: 1.36 }];
  return <AbsoluteFill style={{ background: "#1c120a" }}>
    <Cam keys={cam}>
      <Backdrop src="bg_summit.jpg" blur={1.6} bright={0.9} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform="translate(640,300)"><FlagUS w={130} wave={f / 12} /></g><g transform="translate(1150,300)"><FlagCN w={130} wave={f / 12 + 1} /></g>
        <g transform={`translate(${-sep * 140 + tIn},0)`}><Character id="tr" x={790} y={600 + (s > 89.83 && s < 91 ? shakeY * 0.3 : 0)} R={88} L={TRUMP} pose={tp.pose} impact={tp.impact} expr={te} clipY={745} rim="#ffd9a0" /></g>
        <g transform={`translate(${1130 + sep * 140 + xIn},0) scale(-1,1)`}><Character id="xi" x={0} y={600} R={88} L={XI} pose={xp.pose} impact={xp.impact} expr={xe} clipY={745} rim="#ffd9a0" /></g>
        <Sparkle x={960} y={640} t={89.9} size={50} color={G} />
        {hg > 0 && hgOut > 0 && <g transform={`translate(960,290) scale(${0.8 * hg * hgOut})`}><Hourglass fill={fill} rot={(1 - hg) * 180} /></g>}
      </svg>
      {s >= 93.1 && s < 95.1 && <Label x={1050} y={210} text="1 YEAR" t={93.1} t2={95.1} size={52} color={G} />}
      {s >= 99.23 && <div style={{ position: "absolute", left: 1385, top: 600, fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#fff", textShadow: "0 3px 10px #000", opacity: prog(s, 99.23, 0.15), whiteSpace: "nowrap" }}>WARNS OF<br />RETALIATION</div>}
    </Cam>
    {s < 92.8 && <Tag x={70} y={70} text="BUSAN · OCT 2025" sub="TRUMP–XI TRUCE" t={85.98} cps={20} color={G} size={42} />}
    {s >= 96.58 && <div style={{ position: "absolute", left: 460, width: 1000, top: 60, textAlign: "center" }}><Stamp text="NEW US CHIP RULES" sub="NOV 17–19, 2026" t={96.58} color={R} size={60} rot={-4} /></div>}
  </AbsoluteFill>;
};

// ================= 12. bought time: two deadlines =================
const Card: React.FC<{ x: number; title: string; ann: string; tAnn: number; date: string; tDate: number; color: string }> = ({ x, title, ann, tAnn, date, tDate, color }) => {
  const { s } = useSec(); const inP = prog(s, 102.2, 0.5, Easing.out(Easing.back(1.2))); const flip = interpolate(s, [tDate - 0.2, tDate], [90, 0], clamp); const [mon, day] = date.split(" ");
  return <div style={{ position: "absolute", left: x, top: 250, width: 740, height: 640, opacity: s < 102.2 ? 0 : 1, transform: `translateY(${(1 - inP) * 700}px)`, borderRadius: 30, background: "linear-gradient(165deg, #1b1836, #0b0a18)", border: `4px solid ${color}`, boxShadow: `0 0 50px ${color}55` }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: title.length > 14 ? 40 : 58, color }}>{title}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 104, textAlign: "center", fontFamily: S.bold, fontWeight: 800, fontSize: 26, color: "rgba(255,255,255,0.75)", opacity: prog(s, tAnn, 0.3) }}>{ann}</div>
    <div style={{ position: "absolute", left: 190, top: 170, width: 360, height: 400, perspective: 900 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 24, background: "#f4f1ea", border: "6px solid #000", overflow: "hidden" }}>
        <div style={{ height: 110, background: color === R ? R : "#d23a2a", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 70, color: "#fff" }}>{s >= tDate - 0.1 ? mon : "PAUSE"}</div>
        {s >= tDate - 0.2 ? <div style={{ transform: `rotateX(${flip}deg)`, transformOrigin: "50% 0", textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 210, lineHeight: "270px", color: "#1a1a1a" }}>{day}</div>
          : <div style={{ textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 160, lineHeight: "270px", color: "#c0c0c0" }}>?</div>}
      </div>
    </div>
  </div>;
};
export const Shot12: React.FC = () => {
  const { s, f } = useSec(); const spin = s < 101.4 ? s * 30 : 101.4 * 30 + (s - 101.4) * 900 * Math.max(0, 1 - (s - 101.4) / 1.5);
  const clk = interpolate(s, [102.0, 102.5], [1, 0], clamp);
  const cam: K[] = [{ t: 100.3, x: 960, y: 520, z: 1.0 }, { t: 102.0, x: 960, y: 530, z: 1.04 }, { t: 102.7, x: 560, y: 580, z: 1.22 }, { t: 106.3, x: 570, y: 580, z: 1.26 }, { t: 106.85, x: 1390, y: 580, z: 1.22 }, { t: 110.4, x: 1395, y: 580, z: 1.27 }, { t: 111.2, x: 960, y: 560, z: 1.0 }];
  return <AbsoluteFill style={{ background: "#07060f" }}>
    <Cam keys={cam}>
      <div style={{ position: "absolute", left: -800, top: -500, width: 3500, height: 2100, background: "radial-gradient(ellipse at 50% 45%, #241a4d 0%, #0b0920 55%, #050410 100%)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Particles w={1920} h={1080} n={50} color="rgba(155,107,255,0.4)" seed="c12" rise={15} />
        {clk > 0 && <g transform={`translate(960,520) scale(${clk * slam(s, 100.6)})`} style={{ filter: `drop-shadow(0 0 30px ${G})` }}>
          <circle r={230} fill="#f4f1ea" stroke={S.ink} strokeWidth={14} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-6} y={-212} width={12} height={34} fill={S.ink} transform={`rotate(${i * 30})`} />)}
          <rect x={-8} y={-130} width={16} height={140} rx={8} fill={S.ink} transform={`rotate(${spin / 12})`} /><rect x={-5} y={-190} width={10} height={200} rx={5} fill={R} transform={`rotate(${spin})`} /><circle r={18} fill={S.ink} /></g>}
      </svg>
      <Card x={190} title="RARE EARTHS" ann="EXTENDED ON NOV 9" tAnn={102.89} date="JAN 10" tDate={106.07} color={G} />
      <Card x={1010} title="GALLIUM · GERMANIUM · ANTIMONY" ann="EXTENDED ON NOV 24" tAnn={107.1} date="JAN 27" tDate={110.21} color={C} />
    </Cam>
    {s < 102.2 && <Label x={960} y={880} text="BOUGHT TIME" t={101.4} size={70} color={G} align="center" />}
    <Src text="Source: China Ministry of Commerce, Nov 9 and Nov 24, 2026 (via Reuters, Seoul Economic Daily)" t={103} />
  </AbsoluteFill>;
};

// ================= 13. chips vs metals → who blinks first =================
export const Shot13: React.FC = () => {
  const { s } = useSec(); const card = interpolate(s, [117.25, 117.55], [0, 1], clamp);
  const cam: K[] = [{ t: 110.8, x: 960, y: 540, z: 1.0 }, { t: 117.4, x: 960, y: 540, z: 1.06 }];
  const flow = Array.from({ length: 14 }, (_, i) => { const t = 116.48 + i * 0.06; const u = interpolate(s, [t, t + 0.7], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }); if (u <= 0 || u >= 1) return null;
    const x = 1400 + (520 - 1400) * u, y = 520 - Math.sin(u * Math.PI) * (120 + (i % 4) * 30); return <circle key={i} cx={x} cy={y} r={9} fill={G} style={{ filter: `drop-shadow(0 0 8px ${G})` }} />; });
  return <AbsoluteFill style={{ background: "#000" }}>
    <Cam keys={cam}>
      <div style={{ position: "absolute", left: -200, top: -200, width: 1160, height: 1500, background: "radial-gradient(ellipse at 60% 45%, #0e2a52 0%, #050c1c 70%)" }} />
      <div style={{ position: "absolute", left: 960, top: -200, width: 1160, height: 1500, background: "radial-gradient(ellipse at 40% 45%, #4a2c06 0%, #140a02 70%)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <path d="M960,-200 L940,200 L985,420 L935,640 L980,860 L960,1300" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} style={{ filter: "drop-shadow(0 0 16px #fff)" }} />
        {s >= 113.58 && <g transform={`translate(520,480) scale(${slam(s, 113.58)})`}><UsChip w={300} /></g>}
        {s >= 115.5 && <g transform={`translate(1400,560) scale(${slam(s, 115.5)})`}><Ingots w={130} /></g>}
        <Shock x={520} y={480} t={113.58} r={420} color={C} /><Shock x={1400} y={520} t={115.5} r={420} color={G} />
        {flow}
      </svg>
      <Label x={520} y={720} text="USA: THE CHIPS" t={113.0} size={58} color={C} align="center" />
      <Label x={1400} y={720} text="CHINA: THE METALS" t={114.93} size={58} color={G} align="center" />
    </Cam>
    {card > 0 && <AbsoluteFill style={{ background: `rgba(0,0,0,${card})` }}>
      <HandText x={960} y={360} text="JANUARY 2027" t={117.44} wps={4} size={120} align="center" glow="#4f7dff" />
      <HandText x={960} y={560} text="WHO BLINKS FIRST?" t={119.21} wps={4} size={100} align="center" color={G} glow={G} />
    </AbsoluteFill>}
  </AbsoluteFill>;
};

export const ChinaMetals: React.FC = () => {
  const { s } = useSec(); const end = interpolate(s, [DUR - 0.5, DUR], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Shot id="c1" a={0} b={8.05} outTr="zoom"><Shot1 /></Shot>
    <Shot id="c2" a={8.05} b={14.45} inTr="zoom" outTr="whip"><Shot2 /></Shot>
    <Shot id="c3" a={14.45} b={25.65} inTr="whip" outTr="whip"><Shot3 /></Shot>
    <Shot id="c4" a={25.65} b={36.45} inTr="whip" outTr="whip" dir={-1}><Shot4 /></Shot>
    <Shot id="c5" a={36.45} b={41.45} inTr="whip" outTr="whip" dir={-1}><Shot5 /></Shot>
    <Shot id="c6" a={41.45} b={54.3} inTr="whip" outTr="zoom"><Shot6 /></Shot>
    <Shot id="c7" a={54.3} b={58.6} inTr="zoom" outTr="whip"><Shot7 /></Shot>
    <Shot id="c8" a={58.6} b={74.45} inTr="whip" outTr="whip"><Shot8 /></Shot>
    <Shot id="c9" a={74.45} b={79.15} inTr="whip" outTr="whip" dir={-1}><Shot9 /></Shot>
    <Shot id="c10" a={79.15} b={85.85} inTr="whip" outTr="zoom" dir={-1}><Shot10 /></Shot>
    <Shot id="c11" a={85.85} b={100.45} inTr="zoom" outTr="whip"><Shot11 /></Shot>
    <Shot id="c12" a={100.45} b={111.0} inTr="whip" outTr="whip"><Shot12 /></Shot>
    <Shot id="c13" a={111.0} b={DUR + 1} inTr="whip"><Shot13 /></Shot>
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("china-metals/mix.wav")} />
  </AbsoluteFill>;
};
