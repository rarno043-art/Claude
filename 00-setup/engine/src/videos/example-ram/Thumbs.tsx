// Example thumbnails built with the story-thumbnails rules: story background with depth, huge character with neon rim,
// glowing hero object close to camera, 3D-extruded Anton title at the top or bottom. 1920x1080 -> export 1280x720.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Character, P2 } from "../../styles/stickstory/rig2";
import { GpuChip } from "../../styles/stickstory/fx";
import { RamStick2 } from "../../styles/stickstory/fx2";
import { neon, ThumbBackdrop, ThumbSparks, ThumbTitle } from "../../styles/stickstory/thumb";
import { SAM2 } from "./Ram2";

const Flame: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => <path d="M0,0 C-40,0 -44,-60 -14,-100 C-14,-60 4,-56 8,-86 C40,-52 46,-8 0,0Z" transform={`translate(${x},${y}) scale(${s})`} fill={c} stroke="#2a0a00" strokeWidth={4} />;

// 1) The shocking number. Character left, burning RAM foreground right, red rays. Title top.
export const ExThumb1: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={["#5a0d12", "#090203"]} smoke="#ff3b30" rays="#ff8a5a" seed="x1" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <path d="M1080,1000 L1350,780 L1560,830 L1900,330" stroke="#ff3b30" strokeWidth={40} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.55} style={{ filter: "blur(2px) drop-shadow(0 0 30px #ff3b30)" }} />
    <g transform="translate(560,760)" style={neon("#47d7ff", 26)}><Character id="x1" x={0} y={0} R={215} L={SAM2} pose={{ ...P2.headGrab, dx: 0, dy: 0, lean: -3 }} expr={{ e: "worried", at: -9 }} sweat /></g>
    <g transform="translate(1330,900) rotate(-16)" style={neon("#ffb020", 36)}><RamStick2 w={760} id="x1r" float={false} tone="warm" /></g>
    {[[1060, 820, 1.5, "#ff5a1f"], [1180, 800, 1.9, "#ffb020"], [1330, 790, 2.2, "#ff5a1f"], [1480, 790, 1.8, "#ffb020"], [1600, 800, 1.4, "#ff5a1f"]].map(([x, y, s, c], i) => <Flame key={i} x={x as number} y={y as number} s={s as number} c={c as string} />)}
  </svg>
  <ThumbSparks color="#ffb020" cx={1330} cy={820} n={46} seed="x1s" />
  <ThumbTitle pos="top" size={205} parts={[{ t: "RAM", c: "#ffffff" }, { t: "+90%", c: "#ff3b30" }]} />
</AbsoluteFill>;

// 2) The villain. Huge AI chip monster right eating RAM, small terrified character left, green smoke. Title top.
export const ExThumb2: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={["#10461a", "#020803"]} smoke="#76ff3a" rays="#b6ff8a" seed="x2" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(1300,640) rotate(5)" style={neon("#76ff3a", 50)}>
      <GpuChip w={760} label="" glow={1.2} />
      <path d="M-280,50 Q0,360 280,50 Q0,170 -280,50Z" fill="#070707" stroke="#000" strokeWidth={14} />
      {[-210, -126, -42, 42, 126, 210].map((x) => <path key={x} d={`M${x - 32},${70 - Math.abs(x) * 0.08} L${x},${136} L${x + 32},${70 - Math.abs(x) * 0.08}Z`} fill="#fff" stroke="#000" strokeWidth={4} />)}
      <circle cx={-160} cy={-130} r={78} fill="#fff" stroke="#000" strokeWidth={12} /><circle cx={160} cy={-130} r={78} fill="#fff" stroke="#000" strokeWidth={12} />
      <circle cx={-136} cy={-116} r={28} fill="#000" /><circle cx={136} cy={-116} r={28} fill="#000" />
      <path d="M-260,-236 L-90,-180 M260,-236 L90,-180" stroke="#000" strokeWidth={24} strokeLinecap="round" />
    </g>
    {[[1080, 790, -38], [1500, 800, 30], [1290, 930, -8]].map(([x, y, r], i) => <g key={i} transform={`translate(${x},${y}) rotate(${r})`}><RamStick2 w={320} id={`x2r${i}`} float={false} /></g>)}
    <g transform="translate(420,800)" style={neon("#47d7ff", 22)}><Character id="x2" x={0} y={0} R={175} L={SAM2} pose={{ ...P2.headGrab, dx: 0, dy: 0, lean: 0 }} expr={{ e: "shock", at: -9 }} sweat /></g>
  </svg>
  <ThumbSparks color="#76ff3a" cx={1300} cy={640} n={56} seed="x2s" />
  <ThumbTitle pos="top" size={170} parts={[{ t: "AI ATE", c: "#ffffff" }, { t: "YOUR RAM", c: "#76ff3a" }]} />
</AbsoluteFill>;

// 3) The question. Story location (the video's room, blurred) behind; sad character right; price tag foreground left. Title bottom.
export const ExThumb3: React.FC = () => <AbsoluteFill style={{ background: "#0c0918" }}>
  <div style={{ position: "absolute", left: -300, top: -200, width: 2520, height: 1470, filter: "blur(10px) brightness(0.55) saturate(1.2)" }}>
    {["City", "Wall", "Chair", "Desk"].map((n) => <Img key={n} src={staticFile(`example-ram/plate_${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 2520, height: 1470 }} />)}
  </div>
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 70% 45%, rgba(155,107,255,0.35), rgba(0,0,0,0) 55%), linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)" }} />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(1340,640)" style={neon("#9b6bff", 26)}><Character id="x3" x={0} y={0} R={210} L={SAM2} pose={{ ...P2.holdLook, dx: 0, dy: 0 }} expr={{ e: "sad", at: -9 }} sweat
      prop={<g transform="translate(-10,-60) rotate(-28)"><RamStick2 w={240} id="x3h" float={false} /></g>} /></g>
    <g transform="translate(560,470) rotate(-9)" style={neon("#ff3b30", 34)}>
      <path d="M-360,-170 L280,-170 L400,0 L280,170 L-360,170 Z" fill="#fff6ea" stroke="#000" strokeWidth={16} strokeLinejoin="round" />
      <circle cx={268} cy={0} r={30} fill="#1a1a1a" />
      <text x={-320} y={-48} fontFamily="Anton" fontSize={130} fill="#8a8a8a">$89</text>
      <line x1={-328} y1={-94} x2={-110} y2={-94} stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" />
      <text x={-320} y={128} fontFamily="Anton" fontSize={190} fill="#ff3b30">$219</text>
    </g>
  </svg>
  <ThumbSparks color="#ff6b8b" cx={560} cy={470} n={30} seed="x3s" />
  <ThumbTitle pos="bottom" size={150} tilt={0} parts={[{ t: "WHY RAM COSTS", c: "#ffffff" }, { t: "2X?", c: "#ffc23d" }]} />
</AbsoluteFill>;
