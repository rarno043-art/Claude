// gadget-prices thumbnails (1920x1080 → 1280x720): the number · the villain · the question.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Character, P2 } from "../../styles/stickstory/rig2";
import { neon, ThumbBackdrop, ThumbSparks, ThumbTitle } from "../../styles/stickstory/thumb";
import { S } from "../../styles/stickstory/core";
import { Phone } from "../chip-war-winner/common";
import { Console, Laptop, LEO, RamStick } from "./common";

const Blur: React.FC<{ src: string; b?: number; br?: number }> = ({ src, b = 9, br = 0.5 }) =>
  <Img src={staticFile(`gadget-prices/${src}`)} style={{ position: "absolute", left: -120, top: -70, width: 2160, height: 1210, filter: `blur(${b}px) brightness(${br}) saturate(1.25)` }} />;

// 1) THE NUMBER: shocked Leo, giant red price tag foreground. Title top.
export const GpThumb1: React.FC = () => <AbsoluteFill style={{ background: "#0b0710" }}>
  <Blur src="bg_store.jpg" />
  <ThumbBackdrop base={["rgba(120,20,30,0.55)", "rgba(10,2,4,0.85)"]} smoke="#ff3b30" rays="#ff9a7a" seed="g1" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(560,800)" style={neon("#5fe8cf", 26)}><Character id="gt1" x={0} y={0} R={220} L={LEO} pose={{ ...P2.headGrab, dx: 0, dy: 0 }} expr={{ e: "shock", at: -9 }} sweat rim="#9ff5e4" /></g>
    <g transform="translate(1380,690) rotate(-12)" style={neon("#ff3b30", 40)}>
      <path d="M-380,-190 L300,-190 L430,0 L300,190 L-380,190 Z" fill="#fff6ea" stroke="#000" strokeWidth={18} strokeLinejoin="round" />
      <circle cx={300} cy={0} r={34} fill="#1a1a1a" />
      <text x={-340} y={-50} fontFamily="Anton" fontSize={120} fill="#8a8a8a">$799</text><line x1={-348} y1={-92} x2={-140} y2={-92} stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" />
      <text x={-340} y={150} fontFamily="Anton" fontSize={200} fill="#ff3b30">$1,099</text>
    </g>
    <g transform="translate(1000,880) rotate(-14)"><Phone w={150} screen="#1d4a8a" /></g>
  </svg>
  <ThumbSparks color="#ff6a3a" cx={1380} cy={690} n={44} seed="g1s" />
  <ThumbTitle pos="top" size={200} parts={[{ t: "PHONES", c: "#ffffff" }, { t: "+$300?", c: "#ff3b30" }]} />
</AbsoluteFill>;

// 2) THE VILLAIN: an AI server monster eating gadgets; small scared Leo. Title top.
export const GpThumb2: React.FC = () => <AbsoluteFill style={{ background: "#030810" }}>
  <Blur src="bg_datacenter.jpg" b={7} br={0.55} />
  <ThumbBackdrop base={["rgba(20,90,140,0.5)", "rgba(2,6,12,0.85)"]} smoke="#47d7ff" rays="#bff0ff" seed="g2" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(1260,690) scale(0.86)" style={neon("#47d7ff", 50)}>
      <rect x={-330} y={-420} width={660} height={860} rx={40} fill="#141c2a" stroke="#000" strokeWidth={16} />
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-290} y={-380 + i * 70} width={580} height={50} rx={8} fill="#22304a" stroke="#000" strokeWidth={5} />)}
      <circle cx={-140} cy={-80} r={78} fill="#fff" stroke="#000" strokeWidth={12} /><circle cx={140} cy={-80} r={78} fill="#fff" stroke="#000" strokeWidth={12} />
      <circle cx={-118} cy={-66} r={30} fill="#000" /><circle cx={118} cy={-66} r={30} fill="#000" />
      <path d="M-240,-190 L-80,-130 M240,-190 L80,-130" stroke="#000" strokeWidth={26} strokeLinecap="round" />
      <path d="M-260,60 Q0,400 260,60 Q0,170 -260,60Z" fill="#05070c" stroke="#000" strokeWidth={14} />
      {[-195, -117, -39, 39, 117, 195].map((x) => <path key={x} d={`M${x - 30},${80 - Math.abs(x) * 0.08} L${x},${145} L${x + 30},${80 - Math.abs(x) * 0.08}Z`} fill="#fff" stroke="#000" strokeWidth={4} />)}
      <text x={0} y={-270} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill="#47d7ff">AI</text>
    </g>
    <g transform="translate(1060,820) rotate(-30)"><RamStick w={300} /></g>
    <g transform="translate(1470,840) rotate(24)"><Phone w={110} /></g>
    <g transform="translate(1270,930) rotate(-6) scale(0.8)"><Laptop w={300} /></g>
    <g transform="translate(400,820)" style={neon("#ffc23d", 22)}><Character id="gt2" x={0} y={0} R={180} L={LEO} pose={{ ...P2.headGrab, dx: 0, dy: 0 }} expr={{ e: "worried", at: -9 }} sweat rim="#ffe08a" /></g>
  </svg>
  <ThumbSparks color="#47d7ff" cx={1260} cy={620} n={50} seed="g2s" />
  <ThumbTitle pos="top" size={210} parts={[{ t: "BLAME", c: "#ffffff" }, { t: "A.I.?", c: "#47d7ff" }]} />
</AbsoluteFill>;

// 3) THE QUESTION: Leo thinking between a glowing console (left) and an hourglass (right). Title bottom.
export const GpThumb3: React.FC = () => <AbsoluteFill style={{ background: "#0a0618" }}>
  <Blur src="bg_living.jpg" b={9} br={0.5} />
  <ThumbBackdrop base={["rgba(110,60,200,0.45)", "rgba(6,3,14,0.85)"]} smoke="#9b6bff" bokeh={["#9b6bff", "#47d7ff", "#ff4fa3"]} seed="g3" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(400,500) rotate(-10)" style={neon("#76ff3a", 40)}><Console w={300} /></g>
    <g transform="translate(1520,500) rotate(10)" style={neon("#ffc23d", 40)}>
      <rect x={-130} y={-230} width={260} height={36} rx={12} fill="#a06a35" stroke="#000" strokeWidth={8} /><rect x={-130} y={194} width={260} height={36} rx={12} fill="#a06a35" stroke="#000" strokeWidth={8} />
      <path d="M-100,-194 L100,-194 Q100,-60 14,0 Q100,60 100,194 L-100,194 Q-100,60 -14,0 Q-100,-60 -100,-194Z" fill="rgba(220,235,255,0.25)" stroke="#fff" strokeWidth={10} />
      <path d="M-70,-150 L70,-150 L8,-10 L-8,-10Z" fill="#ffc23d" /><path d="M-90,186 L90,186 L40,120 L-40,120Z" fill="#ffc23d" /></g>
    <g transform="translate(960,640)" style={neon("#9b6bff", 26)}><Character id="gt3" x={0} y={0} R={215} L={LEO} pose={{ ...P2.think2, dx: 0, dy: 0 }} expr={{ e: "worried", at: -9 }} sweat rim="#cfc8ff" /></g>
  </svg>
  <ThumbSparks color="#ffc23d" cx={1520} cy={500} n={30} seed="g3s" />
  <ThumbTitle pos="bottom" size={180} tilt={0} parts={[{ t: "BUY NOW", c: "#76ff3a" }, { t: "OR WAIT?", c: "#ffc23d" }]} />
</AbsoluteFill>;
