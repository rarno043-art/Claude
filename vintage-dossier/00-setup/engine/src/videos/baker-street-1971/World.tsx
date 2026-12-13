// THE BAKER STREET TUNNEL (London, 11 Sep 1971) - Vintage Dossier PRO, theme noirSteel.
// Main map style: hand-inked Marylebone street plan (+ blueprint cross-section). Opener: radio dial tuning to the date.
// Living illustrations: A Wimpole Street flats (radio rings), B rooftop lookout + bus, C police car at the locked door.
// World layout (world px):
//   RADIO (0,0) + date tag below · plate A (2450,-180) · street PLAN (900,1500) · cross-section XS (3650,1620) with plate B
//   straight above it (3650,320) for the crane-up · desk 6: print (-1620,1150), police log (-850,1320), recorder (-1250,1900)
//   · LONDON map (1350,3350) + desk clock (2850,3050) · plate C (-1500,-260) · VAULT (-1900,3000) · ledger (-500,2750) + folder (-330,3420)
// Every camera key is keyed to the narrator's word times (timeline.json T, built by 02-videos/baker-street-1971/make_timeline.py).
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { BurnFlash, FilmLayer, Stamp, useSec } from "../../styles/dossier/kit";
import { Blinds, camAt, Cam3D, CK, DepthOfField, DustBeam, Fade, LampPools, LightGrade } from "../../styles/dossier/pro";
import { DayNight, ForeLayer, FG, Letterbox, rackFocus, SectionGrade, Wisps } from "../../styles/dossier/anim";
import { THEMES, ThemeGrade } from "../../styles/dossier/variety";
import { ILA, ILB, ILC, PlateA, PlateB, PlateC } from "./Scenes";
import { CAS, Cassette, CLK, DateTag, DeskClock, FOLD, Folder, LED, Ledger, LOG, LogCard, LON, LondonMap, PHOTO, PhotoPrint, Plan, PLAN, Radio, Vault, VLT, XS, XSection } from "./Objects";
import TL from "./timeline.json";

const TT = TL.T;
const THEME = THEMES.noirSteel;
// bank + flat in world px (plan plate coords + plate origin)
const PL0 = { x: PLAN.x - PLAN.w / 2, y: PLAN.y - PLAN.h / 2 };
const BANKW = { x: PL0.x + 750, y: PL0.y + 545 }, ROUTEW = { x: PL0.x + 1120, y: PL0.y + 700 };
const DOORW = { x: ILC.x - 850 + 900, y: ILC.y - 480 + 585 };

const CAM: CK[] = [
  // S1 radio opener (rack focus)
  { t: 0, x: -80, y: 250, z: 0.86, tilt: 28, roll: -2.2 },
  { t: TT.whipA - 0.2, x: -20, y: 210, z: 1.0, tilt: 22, roll: -0.6, e: "soft" },
  // S2 whip pan into plate A
  { t: TT.whipA + 0.05, x: 1250, y: -60, z: 0.8, tilt: 6, roll: 1.5, e: "in" },
  { t: TT.whipA + 0.35, x: ILA.x, y: ILA.y, z: 1.04, tilt: 0, roll: 0, e: "out" },
  { t: TT.plan - 0.2, x: ILA.x + 40, y: ILA.y + 10, z: 1.14, tilt: 0, e: "soft" },
  // S3 street plan: arrive wide, then crash zoom on the route
  { t: TT.plan + 0.15, x: PLAN.x, y: PLAN.y - 60, z: 0.6, tilt: 20, roll: -1, e: "io" },
  { t: TT.route - 0.75, x: PLAN.x - 40, y: PLAN.y - 80, z: 0.64, tilt: 18, roll: 0, e: "soft" },
  { t: TT.route - 0.45, x: ROUTEW.x, y: ROUTEW.y, z: 1.02, tilt: 14, e: "crash" },
  { t: TT.xsec - 0.05, x: ROUTEW.x + 30, y: ROUTEW.y - 10, z: 1.08, tilt: 12, e: "soft" },
  // S4 cross-section: glide, then down toward the tunnel, along it to the vault
  { t: TT.xsec + 0.4, x: XS.x, y: XS.y, z: 0.98, tilt: 12, roll: 1, e: "io" },
  { t: TT.dig0 + 0.3, x: XS.x - 140, y: XS.y + 90, z: 1.14, tilt: 15, roll: 0, e: "io" },
  { t: TT.sac + 0.6, x: XS.x - 260, y: XS.y - 40, z: 1.12, tilt: 12, e: "io" },
  { t: TT.bank + 0.4, x: XS.x + 260, y: XS.y + 10, z: 1.14, tilt: 10, e: "io" },
  { t: TT.roof - 0.1, x: XS.x + 120, y: XS.y, z: 1.04, tilt: 10, e: "soft" },
  // S5 crane reveal up to the roof (plate B)
  { t: TT.roof + 0.35, x: ILB.x, y: ILB.y + 260, z: 0.86, tilt: 30, e: "io" },
  { t: TT.roof + 0.85, x: ILB.x, y: ILB.y, z: 1.04, tilt: 2, e: "out" },
  { t: TT.desk6 - 0.25, x: ILB.x + 30, y: ILB.y + 5, z: 1.13, tilt: 0, e: "soft" },
  // S6 police log + recorder (freeze + red pen)
  { t: TT.desk6 + 0.05, x: 1100, y: 800, z: 0.5, tilt: 6, roll: -1.5, e: "in" },
  { t: TT.desk6 + 0.4, x: -1230, y: 1230, z: 0.82, tilt: 18, roll: 0, e: "out" },
  { t: TT.strike - 0.35, x: -1150, y: 1260, z: 0.88, tilt: 16, e: "soft" },
  { t: TT.strike - 0.05, x: -850, y: 1330, z: 1.08, tilt: 12, e: "io" },
  { t: TT.rec - 0.6, x: -860, y: 1330, z: 1.12, e: "soft" },
  { t: TT.rec - 0.15, x: -1250, y: 1880, z: 1.05, tilt: 14, e: "io" },
  { t: TT.london - 0.05, x: -1250, y: 1890, z: 1.1, e: "soft" },
  // S7 whole-desk reveal + time-lapse on the London map
  { t: TT.london + 0.55, x: 800, y: 2200, z: 0.34, tilt: 0, roll: 1.5, e: "io" },
  { t: TT.pins0 - 0.1, x: 1700, y: 3250, z: 0.56, tilt: 12, roll: 0, e: "io" },
  { t: TT.whipC - 0.2, x: 1600, y: 3320, z: 0.64, tilt: 10, e: "soft" },
  // S8 whip pan into plate C (letterbox, spotlight)
  { t: TT.whipC + 0.05, x: 0, y: 1500, z: 0.5, tilt: 4, roll: -1.5, e: "in" },
  { t: TT.whipC + 0.3, x: ILC.x, y: ILC.y + 70, z: 1.04, tilt: 0, roll: 0, e: "out" },
  { t: TT.vault - 0.3, x: ILC.x + 20, y: ILC.y + 80, z: 1.14, e: "soft" },
  { t: TT.vault - 0.01, x: DOORW.x, y: DOORW.y, z: 2.6, e: "in" },
  // S9 match cut (burn) into the vault
  { t: TT.vault, x: VLT.x, y: VLT.y, z: 1.5, tilt: 20, roll: -2, e: "lin" },
  { t: TT.vault + 0.7, x: VLT.x, y: VLT.y, z: 1.0, tilt: 10, roll: 0, e: "out" },
  { t: TT.money - 0.25, x: VLT.x + 30, y: VLT.y + 20, z: 1.12, tilt: 6, e: "soft" },
  // S10 money ledger -> archive folder -> crash on the stamp
  { t: TT.money + 0.35, x: LED.x, y: LED.y + 30, z: 1.22, tilt: 14, e: "io" },
  { t: TT.folder - 0.1, x: LED.x + 10, y: LED.y + 30, z: 1.3, e: "soft" },
  { t: TT.folder + 0.35, x: FOLD.x, y: FOLD.y, z: 1.12, tilt: 12, e: "io" },
  { t: TT.stamp - 0.1, x: FOLD.x, y: FOLD.y + 10, z: 1.22, e: "soft" },
  { t: TT.stamp + 0.15, x: FOLD.x, y: FOLD.y + 30, z: 1.6, e: "crash" },
  { t: TT.end - 0.1, x: FOLD.x + 10, y: FOLD.y + 30, z: 1.5, e: "soft" },
  // S11 back to the plan (red pen), then the big pull-back with the lamp dimming
  { t: TT.end + 0.5, x: PLAN.x - 60, y: PLAN.y - 120, z: 0.74, tilt: 14, e: "io" },
  { t: TT.lockedEnd + 0.7, x: BANKW.x + 260, y: BANKW.y + 60, z: 0.9, tilt: 12, e: "soft" },
  { t: TL.duration, x: 400, y: 1150, z: 0.36, tilt: 4, roll: 1, e: "io" },
];
const SHAKES = [{ t: TT.radio_land, amp: 6, dur: 0.3 }, { t: TT.route - 0.45, amp: 16, dur: 0.45 }, { t: TT.vault, amp: 14, dur: 0.5 }, { t: TT.stamp, amp: 26, dur: 0.6 }];

const FORE: FG[] = [
  { x: -760, y: 330, r: 240, f: 1.7, kind: "disc" },
  { x: 2050, y: 1250, r: 160, f: 1.8, kind: "ring" },
  { x: XS.x + 900, y: XS.y + 380, r: 150, f: 1.7, kind: "bar", rot: -25 },
  { x: -2250, y: 1700, r: 180, f: 1.7, kind: "disc", op: 0.9 },
  { x: VLT.x - 820, y: VLT.y + 420, r: 170, f: 1.7, kind: "disc", op: 0.9 },
];

const Desk: React.FC = () => <div style={{ position: "absolute", left: -3600, top: -1700, width: 9400, height: 7000, backgroundImage: `url(${staticFile("baker-street-1971/desk_big.jpg")})`, backgroundSize: "3600px 2700px", backgroundColor: "#0b0d10" }} />;
const Props: React.FC = () => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
  {/* ashtray + cigarette beside the radio */}
  <g transform="translate(900,520)"><circle r={96} fill="rgba(0,0,0,0.45)" transform="translate(18,26)" /><circle r={92} fill="#5a5f63" stroke="#2a2d30" strokeWidth={5} /><circle r={64} fill="#2b2e31" />
    <rect x={-10} y={-6} width={120} height={14} rx={6} fill="#efe6d4" transform="rotate(-24)" /><rect x={96} y={-6} width={20} height={14} rx={4} fill="#c1683a" transform="rotate(-24)" />
    <circle cx={100} cy={-46} r={5} fill="#ffb060" opacity={0.8} /><Wisps x={100} y={-50} n={2} height={440} width={7} drift={120} seed="cig" color="215,215,215" /></g>
  {/* rotary telephone by the police log */}
  <g transform="translate(-2150,1350) rotate(-12)"><rect x={-170} y={-120} width={340} height={240} rx={60} fill="rgba(0,0,0,0.5)" transform="translate(24,32)" /><rect x={-170} y={-120} width={340} height={240} rx={60} fill="#151617" stroke="#3a3c3e" strokeWidth={4} />
    <circle r={84} fill="#e8e3d6" /><circle r={30} fill="#151617" />{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={Math.cos(i * 0.55 - 2.2) * 58} cy={Math.sin(i * 0.55 - 2.2) * 58} r={13} fill="#151617" />)}
    <rect x={-200} y={-170} width={400} height={70} rx={35} fill="#0f1011" stroke="#3a3c3e" strokeWidth={4} /></g>
  {/* coffee ring + pencil + ruler */}
  <g opacity={0.3}><circle cx={-500} cy={-520} r={110} fill="none" stroke="rgba(70,40,15,0.9)" strokeWidth={9} strokeDasharray="420 60 200 30" /></g>
  <g transform="translate(2400,2350) rotate(-14)"><rect x={0} y={0} width={620} height={26} rx={4} fill="#2f4f6a" /><polygon points="620,0 700,13 620,26" fill="#d8c29a" /><polygon points="680,9 700,13 680,17" fill="#222" /></g>
  <g transform="translate(-1500,2350) rotate(3)"><rect x={0} y={0} width={1000} height={66} rx={4} fill="#9aa0a6" />{Array.from({ length: 50 }, (_, i) => <line key={i} x1={i * 20} y1={0} x2={i * 20} y2={i % 5 === 0 ? 28 : 15} stroke="#2b2e31" strokeWidth={2} />)}</g>
</svg>;

export const BakerStreet1971: React.FC = () => {
  const { s } = useSec(); const c = camAt(CAM, s);
  return <AbsoluteFill style={{ background: "#08090b" }}>
    <Cam3D keys={CAM} shakes={SHAKES} hand={1} focus={rackFocus(s, 0.05, 1.0, 9)}>
      <Desk />
      <LampPools pools={[{ x: 0, y: 200, r: 1100 }, { x: PLAN.x, y: PLAN.y, r: 1700, a: 0.18 }, { x: XS.x, y: XS.y, r: 1100 }, { x: -1250, y: 1500, r: 1200 }, { x: LON.x, y: LON.y, r: 1500, a: 0.16 }, { x: VLT.x, y: VLT.y, r: 1000 }, { x: FOLD.x, y: FOLD.y - 300, r: 1000 }]} />
      <Props />
      <Plan />
      <LondonMap />
      <DeskClock />
      <Radio />
      <DateTag />
      <Cassette />
      <PhotoPrint />
      <LogCard />
      <XSection />
      <Vault />
      <Ledger />
      <Folder />
      <Stamp text="CLOSED UNTIL 2071" t={TT.stamp} x={FOLD.x} y={FOLD.y + 40} rot={-8} size={64} />
      <PlateA />
      <PlateB />
      <PlateC />
      <Blinds x0={-3600} y0={-1700} w={9400} h={7000} op={0.16} sweep={{ a: TT.clock0, b: TT.clock1, dist: 1400, rot: -20 }} />
    </Cam3D>
    <ForeLayer cam={CAM} items={FORE} />
    <DepthOfField amt={Math.max(0, c.tilt - 4) / 4.5} />
    <DayNight a={TT.clock0} b={TT.clock1} cycles={1} depth={0.35} />
    <Letterbox a={TT.whipC + 0.2} b={TT.vault - 0.05} h={110} />
    <SectionGrade a={TT.money} b={TT.end + 0.4} sat={0.6} bright={0.92} />
    <DustBeam />
    <LightGrade />
    <ThemeGrade theme={THEME} />
    <BurnFlash t={TT.vault} dur={0.45} />
    <Fade a={TT.truth - 0.6} b={TL.duration - 0.6} from={0} to={0.3} />
    <FilmLayer vignette={0.35} />
    <Fade a={0} b={0.35} from={1} to={0} />
    <Fade a={TL.duration - 0.7} b={TL.duration} from={0} to={1} />
  </AbsoluteFill>;
};
export const DURATION = Math.round(TL.duration * 30);
// keep imports used by tools that grep for positions
export const _POS = { CAS, CLK, LOG, PHOTO };
