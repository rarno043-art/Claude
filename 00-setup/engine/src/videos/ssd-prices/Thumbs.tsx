// ssd-prices thumbnails (1920x1080 -> 1280x720): 1 shocking number, 2 conflict, 3 question.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { S } from "../../styles/stickstory/core";
import { Character, P2 } from "../../styles/stickstory/rig2";
import { neon, ThumbBackdrop, ThumbSparks, ThumbTitle } from "../../styles/stickstory/thumb";
import { LEO, M2, PriceTag, Rack } from "./kit";

const GOLD = "#ffc23d", RED = "#ff3b30", CYAN = "#47d7ff", GREEN = "#76ff3a";

// 1) The shocking number: huge glowing SSD with an exploding red price tag; Leo horrified on the left. Title top.
export const SsdThumb1: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={["#5a0d12", "#080203"]} smoke={RED} rays="#ff9a6a" seed="s1" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <path d="M980,1040 L1220,860 L1420,900 L1880,380" stroke={RED} strokeWidth={46} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.6} style={{ filter: `blur(2px) drop-shadow(0 0 30px ${RED})` }} />
    <path d="M1830,330 l70,40 l-90,30 Z" fill={RED} opacity={0.8} />
    <g transform="translate(1290,720) rotate(-14)" style={neon(CYAN, 34)}><M2 w={980} id="th1" label="2TB" glowNand={1} glowCtrl={1} /></g>
    <g transform="translate(1440,420) rotate(10)" style={neon(RED, 40)}><PriceTag price="$385" w={560} color="#fff6ea" />
</g>
    <g transform="translate(930,330) rotate(-12)" style={neon(GREEN, 22)}><PriceTag price="$149" w={300} color="#d8ffc8" strike sub="2024" /></g>
    <g transform="translate(470,800)" style={neon(GOLD, 24)}><Character id="th1c" x={0} y={0} R={205} L={LEO} pose={{ ...P2.headGrab, dx: 0, dy: 0, lean: -4 }} expr={{ e: "shock", at: -9 }} sweat /></g>
  </svg>
  <ThumbSparks color="#ffb020" cx={1400} cy={500} n={50} seed="s1s" />
  <ThumbTitle pos="top" size={200} parts={[{ t: "SSD", c: "#ffffff" }, { t: "2.5× PRICE", c: RED }]} />
</AbsoluteFill>;

// 2) The conflict: tug-of-war over a giant SSD between Leo and an AI server-rack monster. Title top.
export const SsdThumb2: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={["#0b2a4a", "#02060c"]} smoke={CYAN} rays="#9fe8ff" seed="s2" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {/* AI rack monster (right) */}
    <g transform="translate(1520,1100) scale(1.55)" style={neon(CYAN, 40)}><Rack w={300} h={640} seed="th2" />
      <g transform="translate(0,-520)"><rect x={-110} y={-50} width={220} height={100} rx={20} fill="#05080f" stroke="#000" strokeWidth={6} />
        <path d="M-80,-10 L-20,10 L-80,30 Z M80,-10 L20,10 L80,30 Z" fill={RED} style={{ filter: `drop-shadow(0 0 16px ${RED})` }} /></g>
      <text y={-330} textAnchor="middle" fontFamily="Anton" fontSize={90} fill={CYAN}>AI</text></g>
    {/* giant SSD being pulled */}
    <g transform="translate(1030,750) rotate(-3)" style={neon(GOLD, 30)}><M2 w={720} id="th2" label="2TB" glowNand={1} /></g>
    {/* robot claw grabbing the right end */}
    <path d="M1470,750 C1410,670 1350,670 1310,710 M1470,810 C1410,870 1350,870 1310,830" stroke="#9aa3b5" strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d="M1470,750 C1410,670 1350,670 1310,710 M1470,810 C1410,870 1350,870 1310,830" stroke="#000" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />
    {/* Leo pulling the left end */}
    <g transform="translate(380,780)" style={neon(GOLD, 22)}><Character id="th2c" x={0} y={0} R={190} L={LEO} pose={{ ls: 60, le: -40, rs: 90, re: -10, lh: "fist", rh: "fist", lean: -12, dx: -20, dy: 0, lookX: 0.9 }} expr={{ e: "angry", at: -9 }} sweat /></g>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${700 - i * 30},${600 + i * 40} l-60,-8`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
  </svg>
  <ThumbSparks color={CYAN} cx={1000} cy={620} n={50} seed="s2s" />
  <ThumbTitle pos="top" size={210} parts={[{ t: "YOU", c: GOLD }, { t: "vs", c: "#ffffff" }, { t: "AI", c: CYAN }]} />
</AbsoluteFill>;

// 3) The question: the video's store backdrop (blurred), a crossed-out list price and Leo inspecting the "deal" with a magnifier. Title bottom.
export const SsdThumb3: React.FC = () => <AbsoluteFill style={{ background: "#140808" }}>
  <Img src={staticFile("ssd-prices/bg_store_blur.jpg")} style={{ position: "absolute", left: -120, top: -80, width: 2160, height: 1206, filter: "brightness(0.5) saturate(1.2)" }} />
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 38% 42%, rgba(255,194,61,0.35), rgba(0,0,0,0) 50%), linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.9) 100%)" }} />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(700,420) rotate(-7)" style={neon(RED, 30)}><PriceTag price="$639.99" w={640} strike sub="LIST PRICE" /></g>
    <g transform="translate(820,690) rotate(5)" style={neon(GREEN, 30)}><PriceTag price="$384.99" w={560} color={GOLD} sub="$255 OFF!" /></g>
    <g transform="translate(1480,640) scale(-1,1)" style={neon(CYAN, 24)}><Character id="th3c" x={0} y={0} R={200} L={LEO} pose={{ ...P2.idle, rs: 100, re: -60, rh: "fist", lookX: 0.9, lookY: 0.2, dx: 0, dy: 0 }} expr={{ e: "focused", at: -9 }}
      prop={<g transform="translate(-20,-60) rotate(-30)"><circle cx={0} cy={-120} r={90} fill="rgba(200,230,255,0.25)" stroke="#2a2a2a" strokeWidth={18} /><rect x={-14} y={-40} width={28} height={120} rx={10} fill="#5a3a1a" stroke="#000" strokeWidth={5} /></g>} /></g>
  </svg>
  <ThumbSparks color={GOLD} cx={760} cy={560} n={30} seed="s3s" />
  <ThumbTitle pos="bottom" size={180} tilt={0} parts={[{ t: "REAL", c: "#ffffff" }, { t: "DEAL?", c: GOLD }]} />
</AbsoluteFill>;
