// china-metals thumbnails (1920x1080 -> 1280x720): 1 shocking number, 2 conflict, 3 question.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { S } from "../../styles/stickstory/core";
import { Character, P2 } from "../../styles/stickstory/rig2";
import { neon, ThumbBackdrop, ThumbSparks, ThumbTitle } from "../../styles/stickstory/thumb";
import { Hourglass, Ingots, MIA, TRUMP, UsChip, WORKER, XI } from "./common";

const GOLD = "#ffc23d", RED = "#ff3b30", CYAN = "#47d7ff";

// 1) The shocking number: giant 99% gauge with a gallium tile, shocked engineer. Title top.
export const CmThumb1: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={["#4a3205", "#080502"]} smoke={GOLD} rays="#ffd98a" seed="t1" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(640,640)" style={neon(GOLD, 40)}>
      <circle r={330} fill="#0d0a06" stroke="#2a2010" strokeWidth={70} />
      <circle r={330} fill="none" stroke={GOLD} strokeWidth={70} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 330 * 0.99} 9999`} transform="rotate(-90)" />
      <rect x={-150} y={-190} width={300} height={336} rx={26} fill="#1c1406" stroke={GOLD} strokeWidth={12} />
      <text x={-118} y={-130} fontFamily={S.bold} fontWeight={900} fontSize={52} fill={GOLD}>31</text>
      <text x={0} y={70} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={200} fill="#fff">Ga</text>
    </g>
    <g transform="translate(1440,760)" style={neon(CYAN, 26)}><Character id="t1" x={0} y={0} R={215} L={MIA} pose={{ ...P2.headGrab, dx: 0, dy: 0 }} expr={{ e: "shock", at: -9 }} sweat /></g>
  </svg>
  <ThumbSparks color={GOLD} cx={640} cy={640} n={50} seed="t1s" />
  <ThumbTitle pos="top" size={190} parts={[{ t: "99%", c: GOLD }, { t: "FROM CHINA", c: "#ffffff" }]} />
</AbsoluteFill>;

// 2) The conflict: a glowing metal tile smashes a chip; factory worker horrified. Title top.
export const CmThumb2: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={["#5a0d10", "#090203"]} smoke={RED} rays="#ff8a5a" seed="t2" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(1250,700) rotate(8)" style={neon(CYAN, 30)}><UsChip w={460} />
      <path d="M-200,-180 L-60,-20 L-120,60 L40,200 M-60,-20 L120,-90 L230,-40 M-120,60 L-230,120" stroke="#fff" strokeWidth={14} fill="none" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 12px #fff)" }} />
      <path d="M-200,-180 L-60,-20 L-120,60 L40,200 M-60,-20 L120,-90 L230,-40 M-120,60 L-230,120" stroke={S.ink} strokeWidth={6} fill="none" strokeLinejoin="round" /></g>
    <g transform="translate(1120,380) rotate(-18)" style={neon(GOLD, 50)}>
      <rect x={-170} y={-190} width={340} height={380} rx={30} fill="#2a1c04" stroke={GOLD} strokeWidth={14} />
      <text x={-130} y={-120} fontFamily={S.bold} fontWeight={900} fontSize={56} fill={GOLD}>60</text>
      <text x={0} y={80} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={220} fill="#fff">Nd</text></g>
    <g transform="translate(470,800)" style={neon(GOLD, 22)}><Character id="t2" x={0} y={0} R={205} L={WORKER} pose={{ ...P2.headGrab, dx: 0, dy: 0 }} expr={{ e: "shock", at: -9 }} sweat /></g>
  </svg>
  <ThumbSparks color="#ffb020" cx={1180} cy={560} n={60} seed="t2s" />
  <ThumbTitle pos="top" size={175} parts={[{ t: "NO METALS =", c: "#ffffff" }, { t: "NO CHIPS", c: RED }]} />
</AbsoluteFill>;

// 3) The question: summit room (the video's own backdrop, blurred), two leaders stare across a giant hourglass. Title bottom.
export const CmThumb3: React.FC = () => <AbsoluteFill style={{ background: "#120b06" }}>
  <Img src={staticFile("china-metals/bg_summit.jpg")} style={{ position: "absolute", left: -120, top: -80, width: 2160, height: 1215, filter: "blur(12px) brightness(0.5) saturate(1.2)" }} />
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(255,194,61,0.4), rgba(0,0,0,0) 45%), linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.9) 100%)" }} />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(400,560)" style={neon(CYAN, 26)}><Character id="t3a" x={0} y={0} R={185} L={TRUMP} pose={{ ...P2.idle, dx: 0, dy: 0, lookX: 0.9 }} expr={{ e: "focused", at: -9 }} rim="#ffd9a0" /></g>
    <g transform="translate(1520,560) scale(-1,1)" style={neon(RED, 26)}><Character id="t3b" x={0} y={0} R={185} L={XI} pose={{ ...P2.idle, dx: 0, dy: 0, lookX: 0.9 }} expr={{ e: "focused", at: -9 }} rim="#ffd9a0" /></g>
    <g transform="translate(960,430) scale(2.6)" style={neon(GOLD, 30)}><Hourglass fill={0.86} /></g>
    <g transform="translate(960,770) scale(0.55)"><Ingots w={120} /></g>
  </svg>
  <ThumbSparks color={GOLD} cx={960} cy={430} n={40} seed="t3s" />
  <ThumbTitle pos="bottom" size={160} tilt={0} parts={[{ t: "WHO BLINKS", c: "#ffffff" }, { t: "FIRST?", c: GOLD }]} />
</AbsoluteFill>;
