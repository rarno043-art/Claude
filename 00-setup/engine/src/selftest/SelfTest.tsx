// Self-test (4 s): fonts, character rig (two outfits), RAM icon, tag, measured highlight ring, camera, thumbnail title.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cam, S } from "../styles/stickstory/core";
import { Character, Look2, P2, usePose2, useExpr2 } from "../styles/stickstory/rig2";
import { Tag } from "../styles/stickstory/fx";
import { RamStick2, RingBox } from "../styles/stickstory/fx2";
import { ThumbTitle } from "../styles/stickstory/thumb";
const A: Look2 = { hair: "spiky", hairColor: "#221c2a", hairLight: "#5b4d73", hoodie: ["#5b45e8", "#2a1c8a", "#8f7dff"], print: "#47d7ff" };
const B: Look2 = { hair: "side", hairColor: "#9a9aa2", hairLight: "#dcdce2", glasses: "rect", outfit: "jacket", hoodie: ["#2a2a30", "#111115", "#4a4a55"], wrinkles: true };
export const SelfTest: React.FC = () => {
  const a = usePose2([{ t: 0, p: "idle" }, { t: 1.2, p: "shrug" }, { t: 2.4, p: "headGrab", stiff: 240 }]); const ea = useExpr2([{ t: 0, e: "happy" }, { t: 2.4, e: "shock" }]);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #2b2160, #0b0820)" }}>
    <Cam keys={[{ t: 0, x: 960, y: 560, z: 1 }, { t: 2, x: 960, y: 540, z: 1.08 }, { t: 3, x: 1150, y: 520, z: 1.25 }, { t: 4, x: 1160, y: 520, z: 1.28 }]}>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Character id="a" x={600} y={560} R={100} L={A} pose={a.pose} impact={a.impact} expr={ea} sweat />
        <Character id="b" x={1350} y={560} R={100} L={B} pose={P2.point} expr={{ e: "smirk", at: -9 }} />
        <g transform="translate(980,860)"><RamStick2 w={300} id="st" /></g>
        <RingBox x={830} y={799} w={300} h={102} t={1.0} pad={10} />
      </svg>
    </Cam>
    <Tag x={70} y={900} text="SELF TEST" sub="ENGINE OK" t={0.2} color={S.accent.green} size={40} />
    <ThumbTitle pos="top" size={110} parts={[{ t: "ENGINE", c: "#fff" }, { t: "READY", c: "#76ff3a" }]} />
  </AbsoluteFill>;
};
