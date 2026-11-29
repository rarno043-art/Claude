// Calibration sample v2 - "Why RAM prices exploded". Painted 2.5D room plates, detailed character, 3D map & 3D chart.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, spring, staticFile } from "remotion";
import { Cam, clamp, Depth, Finish, Flash, FreezeLook, K, kf, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { Character, Look2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { Counter, GpuChip, HandArrow, HandText, HbmStack, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Box3D, RamStick2, RingBox, Standee } from "../../styles/stickstory/fx2";
import { mxy } from "./MapPlate";
import { measureText } from "@remotion/layout-utils";

export const DURATION2 = 24.0;
export const SAM2: Look2 = { hair: "spiky", hairColor: "#221c2a", hairLight: "#5b4d73", hoodie: ["#5b45e8", "#2a1c8a", "#8f7dff"], print: "#47d7ff", brow: "#221c2a" };
const plate = (n: string) => <Img src={staticFile(`example-ram/plate_${n}.png`)} style={{ position: "absolute", left: -240, top: -160, width: 2400, height: 1400 }} />;

// ================= ROOM =================
const Fan: React.FC<{ x: number; y: number; r: number; color: string }> = ({ x, y, r, color }) => { const { f } = useSec();
  return <g transform={`translate(${x},${y})`}><circle r={r} fill="#0c0c14" stroke={color} strokeWidth={5} style={{ filter: `drop-shadow(0 0 12px ${color})` }} />
    <g transform={`rotate(${f * 23})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d={`M0,0 Q${r * 0.5},${-r * 0.2} ${r * 0.8},${-r * 0.05} Q${r * 0.4},${r * 0.25} 0,0`} fill="#2a2a3a" transform={`rotate(${a})`} />)}</g><circle r={r * 0.2} fill={color} /></g>; };
const ShopCard: React.FC = () => {
  const { s } = useSec(); const up = s >= 4.7; const shake = s > 4.7 && s < 5.5 ? Math.sin(s * 80) * 4 : 0;
  return <div style={{ position: "absolute", left: 890, top: 268, width: 720, height: 405, background: "linear-gradient(160deg,#101b36,#070d1f)", fontFamily: S.bold, color: "#fff", overflow: "hidden" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 20px", background: "rgba(255,255,255,0.05)" }}>
      <div style={{ fontWeight: 900, fontSize: 24, color: S.accent.cyan }}>PC<span style={{ color: "#fff" }}>SHOP</span></div>
      <div style={{ flex: 1, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.09)" }} /><div style={{ width: 28, height: 22, borderRadius: 6, background: "rgba(255,255,255,0.12)" }} />
    </div>
    <div style={{ position: "absolute", left: 20, top: 58, fontSize: 13, color: "#7f8db0", fontWeight: 800 }}>Components › Memory › DDR5</div>
    <div style={{ position: "absolute", left: 18, top: 86, width: 320, height: 250, borderRadius: 14, background: "radial-gradient(circle at 50% 45%, #1d2d55, #0b1328)" }} />
    <svg width={340} height={260} style={{ position: "absolute", left: 10, top: 82 }}><g transform="translate(170,130) rotate(-10)"><RamStick2 w={280} id="shop" /></g></svg>
    <div style={{ position: "absolute", left: 360, top: 92, fontSize: 28, fontWeight: 900 }}>32GB DDR5 KIT</div>
    <div style={{ position: "absolute", left: 360, top: 128, fontSize: 16, fontWeight: 800, color: "#9fb3d9" }}>2 × 16GB · 6000 MT/s · CL30</div>
    <div style={{ position: "absolute", left: 360, top: 152, fontSize: 18, color: "#ffc23d" }}>★★★★★ <span style={{ fontSize: 13, color: "#7f8db0" }}>2,184 reviews</span></div>
    <div style={{ position: "absolute", left: 354, top: 172, fontSize: 104, lineHeight: 1, fontWeight: 900, color: up ? S.accent.red : S.accent.green, transform: `translateX(${shake}px)`, textShadow: up ? `0 0 30px ${S.accent.red}` : `0 0 22px rgba(118,255,58,0.5)` }}><Counter from={89} to={219} t={4.7} t2={5.45} prefix="$" /></div>
    <div style={{ position: "absolute", left: 360, top: 304, padding: "9px 22px", borderRadius: 9, background: up ? "#5a1a1a" : S.accent.green, color: up ? "#ffb0aa" : "#0b1a0b", fontWeight: 900, fontSize: 22 }}>{up ? "ONLY 2 LEFT" : "ADD TO CART"}</div>
    <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "linear-gradient(115deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 35%)" }} />
  </div>;
};
// price bbox in world coords (measured from layout: left 890+354, top 268+172, Montserrat 900 @104px, "$89" ≈ 0.66em/char)
const priceBox = () => { const m = measureText({ text: "$89", fontFamily: "Montserrat", fontWeight: "900", fontSize: 104 }); return { x: 890 + 354 - 4, y: 268 + 172 + 10, w: m.width * 1.06 + 8, h: 84 }; };
const SLOTS = { x: 1686, y: 404, w: 108, h: 162 };

const Room: React.FC<{ part: 1 | 4 }> = ({ part }) => {
  const { s, f, fps, fr } = useSec(); const empty = part === 4;
  const { pose, impact } = usePose2(part === 1 ? [{ t: 0, p: "mouse" }, { t: 1.4, p: "leanIn" }, { t: 2.0, p: "mouse" }, { t: 4.67, p: "leanIn", stiff: 120 }, { t: 5.56, p: "recoil", stiff: 260 }, { t: 6.0, p: "headGrab" }]
    : [{ t: 15, p: "holdLook" }, { t: 16.87, p: "slump", stiff: 90 }]);
  const expr = useExpr2(part === 1 ? [{ t: 0, e: "happy" }, { t: 1.4, e: "laugh" }, { t: 2.3, e: "happy" }, { t: 4.67, e: "focused" }, { t: 5.2, e: "worried" }, { t: 5.56, e: "shock" }] : [{ t: 15, e: "sad" }]);
  const click = part === 1 && s < 4.6 ? Math.max(0, Math.sin(s * 9)) * 6 : 0; const p2 = { ...pose, re: pose.re + click };
  const roll = part === 1 ? spring({ frame: f - fr(5.56), fps, config: { damping: 14, stiffness: 180 } }) * (f >= fr(5.56) ? 1 : 0) : 0;
  return <>
    <Depth d={2.4}>{plate("City")}</Depth>
    {plate("Wall")}
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${-48 * roll}px)` }}>{plate("Chair")}</div>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <rect x={890} y={268} width={720} height={405} fill="#47d7ff" opacity={0.0} />
    </svg>
    <ShopCard />
    {plate("Desk")}
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {/* live: keyboard RGB, PC fans + RAM slots, monitor spill light, steam */}
      <rect x={882} y={708} width={410} height={18} rx={5} fill="#141420" stroke="#06060a" strokeWidth={3} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={890 + i * 25} y={711} width={19} height={11} rx={2} fill={["#ff4fa3", "#9b6bff", "#47d7ff", "#76ff3a"][(i + Math.floor(s * 5)) % 4]} opacity={0.85} />)}
      <Fan x={1860} y={440} r={30} color="#ff4fa3" /><Fan x={1860} y={530} r={30} color="#9b6bff" /><Fan x={1860} y={620} r={30} color="#47d7ff" />
      {[0, 1, 2, 3].map((i) => { const filled = !empty && i < 2; const blink = 0.5 + 0.5 * Math.sin(s * 9);
        return <g key={i}><rect x={1690 + i * 26} y={410} width={18} height={150} rx={3} fill={filled ? "#1a1c23" : "#06060a"} stroke={empty ? `rgba(255,59,48,${0.45 + 0.55 * blink})` : "#2c2f3a"} strokeWidth={empty ? 4 : 2} style={empty ? { filter: "drop-shadow(0 0 8px #ff3b30)" } : undefined} />
          {filled && <rect x={1691 + i * 26} y={406} width={16} height={8} rx={2} fill={["#ff4fa3", "#47d7ff"][i]} style={{ filter: `drop-shadow(0 0 6px ${["#ff4fa3", "#47d7ff"][i]})` }} />}</g>; })}
      {[0, 1, 2].map((i) => { const ph = (s * 0.5 + i / 3) % 1; return <path key={i} d={`M${423 + Math.sin(ph * 6 + i) * 6},${636 - ph * 70} q6,-10 0,-20`} stroke="#fff" strokeWidth={4} fill="none" opacity={(1 - ph) * 0.35} strokeLinecap="round" />; })}
      <Character id={`sam${part}`} x={560 - 48 * roll} y={592} R={104} L={SAM2} pose={p2} impact={impact} expr={expr} sweat={part === 1 ? s > 5.56 : true} clipY={714}
        prop={part === 4 ? <g transform="translate(-6,-34) rotate(-28)"><RamStick2 w={120} id="hand" float={false} /></g> : undefined} />
    </svg>
    {/* screen light spill + lamp warmth */}
    <div style={{ position: "absolute", left: 600, top: 200, width: 900, height: 700, background: "radial-gradient(ellipse at 70% 40%, rgba(71,215,255,0.16), rgba(71,215,255,0) 60%)", mixBlendMode: "screen", pointerEvents: "none" }} />
    <div style={{ position: "absolute", left: 200, top: 420, width: 520, height: 400, background: "radial-gradient(ellipse at 40% 30%, rgba(255,200,120,0.18), rgba(255,200,120,0) 65%)", mixBlendMode: "screen", pointerEvents: "none" }} />
    <Depth d={0.7}>{plate("Fg")}</Depth>
  </>;
};

const Shot1: React.FC = () => {
  const { s } = useSec(); const fz = s >= 3.41 && s < 4.3;
  const cam: K[] = [{ t: 0, x: 960, y: 560, z: 1 }, { t: 1.4, x: 1000, y: 555, z: 1.05 }, { t: 2.6, x: 1260, y: 470, z: 1.8 }, { t: 3.35, x: 1360, y: 495, z: 2.5 }, { t: 4.3, x: 1360, y: 495, z: 2.53 },
    { t: 4.95, x: 1060, y: 520, z: 1.38 }, { t: 5.5, x: 1070, y: 520, z: 1.42 }, { t: 5.78, x: 560, y: 470, z: 2.0 }, { t: 6.4, x: 566, y: 470, z: 2.06 }];
  return <AbsoluteFill style={{ background: "#0c0918" }}>
    <Cam keys={cam} shake={[{ t: 5.6, amp: 16 }]}>
      <div style={{ filter: fz ? "saturate(0.6) contrast(1.06)" : undefined }}><Room part={1} /></div>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Sparkle x={1010} y={420} t={2.05} size={40} /><Sparkle x={1160} y={390} t={2.2} size={26} color={S.accent.cyan} />
        <RingBox {...priceBox()} t={3.45} pad={8} />
      </svg>
      {s >= 3.65 && s < 4.4 && <div style={{ position: "absolute", left: priceBox().x + priceBox().w + 50, top: 470, fontFamily: S.hand, fontWeight: 700, fontSize: 26, color: "#fff", textShadow: "0 2px 6px #000", opacity: prog(s, 3.65, 0.15), whiteSpace: "nowrap" }}>LAST YEAR'S PRICE</div>}
    </Cam>
    <FreezeLook t={3.41} t2={4.3} />
    <Tag x={70} y={900} text={s < 4.67 ? "LAST YEAR" : "TODAY"} t={s < 4.67 ? 0.1 : 4.67} cps={18} color={s < 4.67 ? S.accent.green : S.accent.red} size={40} />
    {s > 5.6 && <div style={{ position: "absolute", left: 1290, top: 210, fontFamily: S.bold, fontWeight: 900, fontSize: 92, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", transform: `rotate(-8deg) scale(${interpolate(s, [5.6, 5.72, 5.85], [0.3, 1.15, 1], clamp)})`, textShadow: "0 8px 0 #000" }}>
      <span style={{ color: S.accent.red }}>+146%</span></div>}
  </AbsoluteFill>;
};

// ================= SHOT 2: black card + AI chip flips in (3D) =================
const Shot2: React.FC = () => {
  const { s, f, fr, fps } = useSec(); const out = interpolate(s, [7.2, 7.45], [0, 1], clamp);
  const sp = f >= fr(7.27) ? spring({ frame: f - fr(7.27), fps, config: { damping: 11, stiffness: 120 } }) : 0;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #0b120b 0%, #040504 70%)" }}>
    <div style={{ opacity: 1 - out, transform: `translateY(${-out * 160}px)` }}><HandText x={960} y={470} text="So what happened?" t={6.34} wps={4} size={86} align="center" /></div>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={70} color="rgba(118,255,58,0.5)" seed="ai2" rise={70} /><Shock x={960} y={540} t={7.3} r={950} /><Shock x={960} y={540} t={7.42} r={620} color="#fff" /></svg>
    {sp > 0 && <AbsoluteFill style={{ perspective: 1200 }}><div style={{ position: "absolute", left: 960, top: 540, transform: `rotateY(${(1 - sp) * 540}deg) rotateX(${(1 - sp) * 30}deg) scale(${0.4 + 0.6 * sp})`, transformStyle: "preserve-3d" }}>
      <svg width={600} height={600} style={{ position: "absolute", left: -300, top: -300, overflow: "visible" }}><g transform="translate(300,300)"><GpuChip w={360} glow={0.7 + 0.3 * Math.sin(s * 6)} /></g></svg></div></AbsoluteFill>}
    <Flash t={7.32} d={0.3} color="190,255,160" max={0.6} />
  </AbsoluteFill>;
};

// ================= SHOT 3: 3D tilted world map =================
type MK = { t: number; x: number; y: number; z: number; tilt: number; rz?: number };
const mk = (keys: MK[], s: number, p: keyof MK) => interpolate(s, keys.map((k) => k.t), keys.map((k) => (k[p] as number) ?? 0), { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
const SAMSUNG = mxy(127.11, 36.99), HYNIX = mxy(127.44, 37.27), MICRON = mxy(-116.2, 43.62), TAIWAN = mxy(120.97, 24.8);
const BeamUp: React.FC<{ t: number; h: number; color: string; w?: number }> = ({ t, h, color, w = 34 }) => { const { s } = useSec(); const p = prog(s, t, 0.6, Easing.out(Easing.back(1.3))); if (p <= 0) return null;
  return <div style={{ position: "absolute", left: -w / 2, top: -h * p, width: w, height: h * p, background: `linear-gradient(to top, ${color}, rgba(255,255,255,0))`, boxShadow: `0 0 40px ${color}`, opacity: 0.9 }}>
    <div style={{ position: "absolute", left: w / 3, top: 0, width: w / 3, height: "100%", background: "linear-gradient(to top, rgba(255,255,255,0.8), rgba(255,255,255,0))" }} /></div>; };
const FabTop: React.FC<{ t: number; swap: number; id: string; ring?: number }> = ({ t, swap, id, ring }) => { const { s } = useSec(); if (s < t) return null;
  const fl = interpolate(s, [swap - 0.12, swap, swap + 0.12], [1, 0, 1], clamp); const sc = prog(s, t, 0.4, Easing.out(Easing.back(1.7))); const hb = s >= swap;
  return <svg width={400} height={400} style={{ position: "absolute", left: -200, top: -400, overflow: "visible" }}><g transform={`translate(200,300) scale(${fl * sc * 0.82},${sc * 0.82})`}>
    {hb ? <g transform="translate(0,10)"><HbmStack w={120} layers={6} /></g> : <g transform="rotate(-8)"><RamStick2 w={170} id={id} /></g>}
    {ring !== undefined && <RingBox x={-60} y={-77} w={120} h={128} t={ring} pad={12} sw={6} />}
  </g></svg>; };
const Shot3: React.FC = () => {
  const { s } = useSec();
  const keys: MK[] = [{ t: 8.1, x: 1950, y: 1050, z: 0.5, tilt: 18 }, { t: 10.3, x: 1960, y: 980, z: 0.56, tilt: 30 }, { t: 11.15, x: 1078, y: 610, z: 1.55, tilt: 50, rz: -8 }, { t: 11.72, x: 1078, y: 600, z: 1.6, tilt: 52, rz: -9 }, { t: 12.55, x: 1078, y: 600, z: 1.61, tilt: 52, rz: -9 },
    { t: 13.25, x: 1030, y: 700, z: 1.28, tilt: 42, rz: -4 }, { t: 15.6, x: 1020, y: 705, z: 1.38, tilt: 45, rz: -3 }];
  const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const fz = s >= 11.75 && s < 12.55; const arrivals = [13.0, 13.25, 13.5, 13.75, 14.0, 14.25]; const gpuGlow = 0.4 + arrivals.filter((a) => s > a + 0.7).length * 0.1;
  const route = (a: number[], b: number[], bend: number) => `M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2 + bend},${(a[1] + b[1]) / 2} ${b[0]},${b[1]}`;
  const q = (a: number[], b: number[], bend: number, u: number) => { const c = [(a[0] + b[0]) / 2 + bend, (a[1] + b[1]) / 2]; return [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]]; };
  const gold = (t: number) => s >= t ? S.accent.gold : S.accent.cyan;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #0b1f45 0%, #040b1e 70%)", perspective: 1500, perspectiveOrigin: "50% 35%" }}>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", filter: undefined,
      transform: `translate(960px,600px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      <div style={{ position: "absolute", left: -3000, top: -3000, width: 9840, height: 8160, background: "#03102a" }} />
      <Img src={staticFile("example-ram/map.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 3840, height: 2160, filter: fz ? "saturate(0.6) brightness(0.85)" : undefined }} />
      <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0 }}>
        {[SAMSUNG, HYNIX, MICRON].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={40 * prog(s, [8.38, 8.96, 9.92][i], 0.5)} fill="none" stroke={gold([11.66, 11.76, 11.66][i])} strokeWidth={4} opacity={0.8} />)}
        {s > 12.95 && [[SAMSUNG, 60], [HYNIX, 90]].map(([a, bend], i) => <path key={i} d={route(a as number[], TAIWAN, bend as number)} stroke={S.accent.gold} strokeWidth={4} strokeDasharray="10 12" strokeDashoffset={-s * 60} fill="none" opacity={prog(s, 12.95, 0.4)} style={{ filter: `drop-shadow(0 0 6px ${S.accent.gold})` }} />)}
        {arrivals.map((a, i) => { if (s < a || s > a + 0.7) return null; const u = interpolate(s, [a, a + 0.7], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }); const p = q(i % 2 ? HYNIX : SAMSUNG, TAIWAN, i % 2 ? 90 : 60, u);
          return <g key={i}><circle cx={p[0]} cy={p[1]} r={12} fill={S.accent.gold} opacity={0.4} /><rect x={p[0] - 8} y={p[1] - 8} width={16} height={16} rx={3} fill={S.accent.gold} stroke={S.ink} strokeWidth={2} /></g>; })}
        <circle cx={TAIWAN[0]} cy={TAIWAN[1]} r={30 * prog(s, 12.95, 0.4)} fill="none" stroke={S.accent.green} strokeWidth={4} />
      </svg>
      {/* drifting clouds above the map */}
      <div style={{ position: "absolute", left: 0, top: 0, transform: "translateZ(120px)", transformStyle: "preserve-3d" }}>
        <svg width={3840} height={2160} style={{ position: "absolute", overflow: "visible" }}>{Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={(i * 397 + s * 18) % 4200 - 200} cy={200 + (i * 173) % 1700} rx={220 + (i % 4) * 60} ry={70 + (i % 3) * 20} fill="#cfe2ff" opacity={0.06} style={{ filter: "blur(30px)" }} />)}</svg>
      </div>
      <Standee x={SAMSUNG[0] - 34} y={SAMSUNG[1]}><BeamUp t={8.38} h={240} color={gold(11.66)} w={26} /><div style={{ position: "absolute", left: 0, top: -170 }}><FabTop t={8.6} swap={11.66} id="fs" ring={11.78} /></div></Standee>
      <Standee x={HYNIX[0] + 40} y={HYNIX[1]}><BeamUp t={8.96} h={240} color={gold(11.76)} w={26} /><div style={{ position: "absolute", left: 0, top: -170 }}><FabTop t={9.15} swap={11.76} id="fh" /></div></Standee>
      <Standee x={MICRON[0]} y={MICRON[1]}><BeamUp t={9.92} h={300} color={gold(11.66)} w={30} /><div style={{ position: "absolute", left: 0, top: -230 }}><FabTop t={10.1} swap={11.66} id="fm" /></div></Standee>
      <Standee x={TAIWAN[0]} y={TAIWAN[1]}>{s >= 12.95 && <svg width={400} height={400} style={{ position: "absolute", left: -200, top: -330, overflow: "visible" }}><g transform={`translate(200,200) scale(${prog(s, 12.95, 0.45, Easing.out(Easing.back(1.6)))})`}><GpuChip w={150} glow={Math.min(1.3, gpuGlow)} /></g></svg>}</Standee>
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 380, background: "linear-gradient(#040b1e 0%, rgba(4,11,30,0.85) 35%, rgba(4,11,30,0) 100%)" }} />
    {s >= 11.85 && s < 12.6 && <div style={{ position: "absolute", left: 1180, top: 250, fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: "#fff", textShadow: "0 3px 10px #000", opacity: prog(s, 11.85, 0.15), whiteSpace: "nowrap" }}>HBM = AI MEMORY</div>}
    <FreezeLook t={11.75} t2={12.55} />
    <Tag x={70} y={760} text="SAMSUNG" sub="SOUTH KOREA" t={8.38} cps={20} color={S.accent.cyan} size={38} />
    <Tag x={70} y={862} text="SK HYNIX" sub="SOUTH KOREA" t={8.96} cps={20} color={S.accent.cyan} size={38} />
    <Tag x={70} y={964} text="MICRON" sub="USA" t={9.92} cps={20} color={S.accent.cyan} size={38} />
    {s >= 12.95 && <Tag x={1450} y={900} text="AI CHIPS" sub="TAIWAN" t={12.95} cps={20} color={S.accent.green} size={40} />}
    <Flash t={14.7} d={0.3} color="190,255,160" max={0.35} />
  </AbsoluteFill>;
};

// ================= SHOT 4: back in the room, slots empty, Sam holds his last stick =================
const Shot4: React.FC = () => {
  const { s } = useSec();
  const cam: K[] = [{ t: 15.3, x: 1745, y: 490, z: 2.35 }, { t: 16.2, x: 1742, y: 488, z: 2.45 }, { t: 16.85, x: 640, y: 480, z: 1.7 }, { t: 18.2, x: 610, y: 470, z: 1.95 }];
  return <AbsoluteFill style={{ background: "#0c0918" }}>
    <Cam keys={cam}>
      <Room part={4} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><RingBox {...SLOTS} t={15.7} pad={8} sw={5} /></svg>
      {s >= 15.9 && s < 16.7 && <div style={{ position: "absolute", left: 1560, top: 330, fontFamily: S.hand, fontWeight: 700, fontSize: 32, color: "#fff", textShadow: "0 3px 10px #000", opacity: prog(s, 15.9, 0.15) }}>EMPTY</div>}
    </Cam>
  </AbsoluteFill>;
};

// ================= SHOT 5: 3D bar chart =================
const Shot5: React.FC = () => {
  const { s } = useSec();
  const keys: MK[] = [{ t: 17.7, x: 0, y: 0, z: 0.92, tilt: 64 }, { t: 20.4, x: 30, y: 0, z: 1.0, tilt: 62 }, { t: 21.2, x: 170, y: -40, z: 1.05, tilt: 50, rz: 0 }, { t: 24, x: 185, y: -40, z: 1.1, tilt: 48 }];
  const z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), x = mk(keys, s, "x"), y = mk(keys, s, "y");
  const grow = (t: number, d = 0.6, e = Easing.out(Easing.cubic)) => prog(s, t, d, e);
  const bars = [{ lab: "Q3 '25", h: 200 * grow(18.2), x: -420, hot: false }, { lab: "Q4 '25", h: 280 * grow(18.4), x: 0, hot: false }, { lab: "Q1 '26", h: 280 * grow(18.6) + 252 * prog(s, 20.54, 0.6, Easing.in(Easing.cubic)), x: 420, hot: true }];
  const shaking = s > 21.12 && s < 21.5 ? Math.sin(s * 90) * 8 * (21.5 - s) : 0;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 20%, #241a55 0%, #0b0820 55%, #04030c 100%)", perspective: 1400, perspectiveOrigin: "50% 30%" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={50} color="rgba(155,107,255,0.4)" seed="ch" rise={25} /></svg>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(${960 + shaking}px,700px) rotateX(${tilt}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      {/* glossy floor grid */}
      <div style={{ position: "absolute", left: -1600, top: -900, width: 3200, height: 1800, background: "radial-gradient(ellipse at 50% 50%, rgba(155,107,255,0.22), rgba(10,8,30,0) 60%), repeating-linear-gradient(0deg, rgba(155,107,255,0.25) 0 2px, transparent 2px 120px), repeating-linear-gradient(90deg, rgba(155,107,255,0.25) 0 2px, transparent 2px 120px)" }} />
      {bars.map((b, i) => <div key={i} style={{ transformStyle: "preserve-3d" }}>
        <div style={{ position: "absolute", left: b.x - 150, top: -150, width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${b.hot ? "rgba(255,59,48,0.55)" : "rgba(71,215,255,0.35)"}, rgba(0,0,0,0) 70%)` }} />
        <div style={{ position: "absolute", left: b.x - 100, top: 150, width: 200, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 46, color: b.hot ? S.accent.gold : "#cfd8ff", opacity: grow(18.2 + i * 0.2, 0.3) }}>{b.lab}</div>
        <Standee x={b.x} y={0}>{b.h > 2 && <Box3D w={170} dpt={170} h={b.h} glow={b.hot ? "rgba(255,59,48,0.8)" : undefined}
          front={b.hot ? "linear-gradient(to top, #8a1410, #ff3b30 70%, #ff8a7a)" : "linear-gradient(to top, #1d2a6a, #3d63ff 80%, #8fb0ff)"} side={b.hot ? "linear-gradient(to top, #5a0b08, #b8261f)" : "linear-gradient(to top, #121a45, #26409f)"} top={b.hot ? "#ffb0a6" : "#a9c1ff"}>
          <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "linear-gradient(100deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 40%)" }} /></Box3D>}</Standee>
      </div>)}
      <Standee x={420} y={0}>{s >= 21.0 && <div style={{ position: "absolute", left: -520, top: -760, width: 520, textAlign: "right", fontFamily: S.bold, fontWeight: 900, fontSize: 150, color: S.accent.red, WebkitTextStroke: "8px #2a0303", paintOrder: "stroke fill", textShadow: `0 0 40px ${S.accent.red}`, transform: `scale(${interpolate(s, [21.0, 21.15, 21.35], [0.3, 1.15, 1], clamp)})`, transformOrigin: "100% 100%" }}>
        <Counter from={0} to={90} t={21.0} t2={21.6} prefix="+" suffix="%" /></div>}</Standee>
      {s > 22.05 && <div style={{ position: "absolute", left: 0, top: 260, width: 420, height: 30, borderLeft: "6px solid #fff", borderRight: "6px solid #fff", borderBottom: "6px solid #fff", opacity: prog(s, 22.05, 0.2) }} />}
      {s > 22.05 && <div style={{ position: "absolute", left: 0, top: 300, width: 420, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 48, color: "#fff", opacity: prog(s, 22.15, 0.25) }}>ONE QUARTER</div>}
    </div>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Sparkle x={1250} y={250} t={21.12} size={60} color={S.accent.gold} /></svg>
    <Tag x={70} y={70} text="EARLY 2026" sub="DRAM CONTRACT PRICES" t={18.19} cps={18} color={S.accent.gold} size={40} />
    <div style={{ position: "absolute", left: 70, bottom: 36, fontFamily: S.bold, fontWeight: 800, fontSize: 18, color: "rgba(255,255,255,0.55)", opacity: prog(s, 22.6, 0.4) }}>Quarter-on-quarter change · Sources: TrendForce, Counterpoint (Q1 2026) · bars illustrative</div>
    <Flash t={21.12} d={0.25} color="255,120,110" max={0.3} />
  </AbsoluteFill>;
};

export const RamSample2: React.FC = () => {
  const { s } = useSec(); const end = interpolate(s, [DURATION2 - 0.45, DURATION2], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Shot id="a1" a={0} b={6.3} outTr="whip"><Shot1 /></Shot>
    <Shot id="a2" a={6.3} b={8.25} inTr="whip" outTr="zoom"><Shot2 /></Shot>
    <Shot id="a3" a={8.25} b={15.45} inTr="zoom" outTr="whip"><Shot3 /></Shot>
    <Shot id="a4" a={15.45} b={17.95} inTr="whip" outTr="whip" dir={-1}><Shot4 /></Shot>
    <Shot id="a5" a={17.95} b={DURATION2 + 1} inTr="whip" dir={-1}><Shot5 /></Shot>
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("example-ram/mix.wav")} />
  </AbsoluteFill>;
};
