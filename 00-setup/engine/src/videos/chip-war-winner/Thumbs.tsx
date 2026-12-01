// chip-war-winner thumbnails (1920x1080 → export 1280x720). 3 concepts: the number · the face-off · the question.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Character, P2 } from "../../styles/stickstory/rig2";
import { neon, ThumbBackdrop, ThumbSparks, ThumbTitle } from "../../styles/stickstory/thumb";
import { S } from "../../styles/stickstory/core";
import { ACE, Chip, CN_RED, FlagCN, FlagUS, JENSEN, MEI, TW_GOLD, US_BLUE, Wafer, WEI } from "./common";

const Blur: React.FC<{ src: string; b?: number; br?: number; style?: React.CSSProperties }> = ({ src, b = 10, br = 0.5, style }) =>
  <Img src={staticFile(`chip-war-winner/${src}`)} style={{ position: "absolute", left: -220, top: -130, width: 2360, height: 1340, filter: `blur(${b}px) brightness(${br}) saturate(1.2)`, ...style }} />;

// 1) THE NUMBER: Jensen caricature (worried) + cracked green chip falling to 0%. Title top.
export const CwThumb1: React.FC = () => <AbsoluteFill style={{ background: "#020502" }}>
  <Blur src="plate_CwPlateStage.png" b={8} br={0.6} />
  <ThumbBackdrop base={["rgba(30,90,20,0.55)", "rgba(2,6,2,0.9)"]} smoke="#76ff3a" rays="#c9ffaa" seed="t1" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <path d="M1080,380 L1300,560 L1480,520 L1860,1000" stroke="#ff3b30" strokeWidth={44} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.7} style={{ filter: "drop-shadow(0 0 30px #ff3b30)" }} />
    <path d="M1800,940 L1880,1010 L1770,1020Z" fill="#ff3b30" />
    <g transform="translate(560,790)" style={neon("#76ff3a", 26)}><Character id="t1j" x={0} y={0} R={215} L={JENSEN} pose={{ ...P2.shrug, dx: 0, dy: 0 }} expr={{ e: "worried", at: -9 }} sweat rim="#b8ff9a" /></g>
    <g transform="translate(1400,740) rotate(14)" style={neon("#76ff3a", 40)}><Chip w={430} color="#76ff3a" label="" crack /></g>
    <g transform="translate(1400,740) rotate(14)"><path d="M-170,-170 L170,170 M170,-170 L-170,170" stroke="#ff3b30" strokeWidth={46} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 20px #ff3b30)" }} /></g>
  </svg>
  <ThumbSparks color="#ff6a3a" cx={1400} cy={740} n={44} seed="t1s" />
  <ThumbTitle pos="top" size={190} parts={[{ t: "NVIDIA", c: "#ffffff" }, { t: "95%→0%", c: "#ff3b30" }]} />
</AbsoluteFill>;

// 2) THE FACE-OFF: USA vs China mascots, angry, glowing Taiwan chip in the middle. Title bottom.
export const CwThumb2: React.FC = () => <AbsoluteFill style={{ background: "#07060c" }}>
  <Blur src="bg_arena.jpg" b={9} br={0.5} />
  <AbsoluteFill style={{ background: `linear-gradient(90deg, ${US_BLUE}66 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0) 62%, ${CN_RED}66 100%)` }} />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {Array.from({ length: 9 }, (_, i) => <polygon key={i} points={`${960 - 30 + i * 8},-40 ${960 + 30 + i * 8},-40 ${700 + i * 70},1100 ${640 + i * 70},1100`} fill="#ffd36a" opacity={0.05} />)}
    <g transform="translate(150,330) rotate(-8)"><FlagUS w={200} /></g>
    <g transform="translate(1600,330) rotate(8)"><FlagCN w={200} /></g>
    <g transform="translate(420,700)" style={neon(US_BLUE, 26)}><Character id="t2a" x={0} y={0} R={200} L={ACE} pose={{ ...P2.punch, dx: 0, dy: 0, lookX: 0.9 }} expr={{ e: "angry", at: -9 }} rim="#9fc0ff" /></g>
    <g transform="translate(1500,700) scale(-1,1)" style={neon(CN_RED, 26)}><Character id="t2w" x={0} y={0} R={200} L={WEI} pose={{ ...P2.punch, dx: 0, dy: 0, lookX: 0.9 }} expr={{ e: "angry", at: -9 }} rim="#ffb0a6" /></g>
    <g transform="translate(960,520)" style={neon(TW_GOLD, 50)}><Chip w={330} color={TW_GOLD} label="TSMC" /></g>
  </svg>
  <ThumbSparks color="#ffd36a" cx={960} cy={520} n={56} seed="t2s" />
  <ThumbTitle pos="bottom" size={200} tilt={0} parts={[{ t: "THE CHIP", c: "#ffffff" }, { t: "WAR", c: TW_GOLD }]} />
</AbsoluteFill>;

// 3) THE QUESTION: night world map with three beams, shocked Taiwan mascot right, giant "?" wafer left. Title top.
export const CwThumb3: React.FC = () => <AbsoluteFill style={{ background: "#05071a" }}>
  <Img src={staticFile("chip-war-winner/map_world.jpg")} style={{ position: "absolute", left: -1650, top: -380, width: 4800, height: 2700, filter: "blur(5px) brightness(0.6) saturate(1.3)" }} />
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 60%, rgba(0,0,0,0) 30%, rgba(5,7,26,0.85) 100%)" }} />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {[[310, US_BLUE], [560, TW_GOLD], [820, CN_RED]].map(([x, c], i) => <g key={i}><rect x={(x as number) - 24} y={-40} width={48} height={1000} fill={c as string} opacity={0.55} style={{ filter: `blur(6px) drop-shadow(0 0 30px ${c})` }} /><rect x={(x as number) - 8} y={-40} width={16} height={1000} fill="#fff" opacity={0.5} /></g>)}
    <g transform="translate(560,720)" style={neon(TW_GOLD, 40)}><Wafer r={250} tint={TW_GOLD} /></g>
    <text x={560} y={820} textAnchor="middle" fontFamily="Anton, Impact" fontSize={330} fill="#fff" stroke="#000" strokeWidth={18} paintOrder="stroke" style={{ filter: `drop-shadow(0 0 30px ${TW_GOLD})` }}>?</text>
    <g transform="translate(1450,760)" style={neon(TW_GOLD, 28)}><Character id="t3m" x={0} y={0} R={215} L={MEI} pose={{ ...P2.headGrab, dx: 0, dy: 0 }} expr={{ e: "shock", at: -9 }} sweat rim="#ffe08a" /></g>
  </svg>
  <ThumbSparks color={TW_GOLD} cx={560} cy={720} n={40} seed="t3s" />
  <ThumbTitle pos="top" size={190} parts={[{ t: "WHO WINS", c: "#ffffff" }, { t: "2030?", c: TW_GOLD }]} />
</AbsoluteFill>;
export { S };
