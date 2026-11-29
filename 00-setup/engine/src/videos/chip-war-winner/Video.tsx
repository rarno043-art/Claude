// chip-war-winner: "Who Wins the Chip War: US, China or Taiwan?" (10 min). Voice is the clock.
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { clamp, Finish, Shot, Tr, useSec } from "../../styles/stickstory/core";
import { DUR } from "./common";
import * as A from "./ScenesA";
import * as B from "./ScenesB";
import * as C from "./ScenesC";

type Row = [string, React.FC, number, Tr, -1 | 1]; // id, comp, end, transition INTO the next shot, whip direction
const ROWS: Row[] = [
  ["a1", A.A1, A.A1_END, "whip", 1], ["a2", A.A2, A.A2_END, "whip", 1], ["a3", A.A3, A.A3_END, "zoom", 1], ["a4", A.A4, A.A4_END, "whip", 1], ["a5", A.A5, A.A5_END, "zoom", 1],
  ["a6", A.A6, A.A6_END, "cut", 1], ["a7", A.A7, A.A7_END, "whip", 1], ["a8", A.A8, A.A8_END, "zoom", 1], ["a9", A.A9, A.A9_END, "whip", -1], ["a10", A.A10, A.A10_END, "whip", 1],
  ["a11", A.A11, A.A11_END, "zoom", 1], ["a12", A.A12, A.A12_END, "whip", -1], ["a13", A.A13, A.A13_END, "cut", 1],
  ["b1", B.B1, B.B1_END, "whip", 1], ["b2", B.B2, B.B2_END, "whip", -1], ["b3", B.B3, B.B3_END, "zoom", 1], ["b4", B.B4, B.B4_END, "whip", 1], ["b5", B.B5, B.B5_END, "whip", -1],
  ["b6", B.B6, B.B6_END, "whip", 1], ["b7", B.B7, B.B7_END, "whip", 1], ["b8", B.B8, B.B8_END, "whip", -1], ["b9", B.B9, B.B9_END, "cut", 1], ["b10", B.B10, B.B10_END, "whip", 1],
  ["b11", B.B11, B.B11_END, "zoom", 1], ["b12", B.B12, B.B12_END, "whip", 1], ["b13", B.B13, B.B13_END, "cut", 1], ["b14", B.B14, B.B14_END, "zoom", 1], ["b15", B.B15, B.B15_END, "whip", -1],
  ["b16", B.B16, B.B16_END, "whip", 1], ["b17", B.B17, B.B17_END, "whip", 1], ["b18", B.B18, B.B18_END, "zoom", 1], ["b19", B.B19, B.B19_END, "cut", 1], ["b20", B.B20, B.B20_END, "whip", 1],
  ["b21", B.B21, B.B21_END, "whip", -1], ["b22", B.B22, B.B22_END, "cut", 1],
  ["c1", C.C1, C.C1_END, "zoom", 1], ["c2", C.C2, C.C2_END, "whip", 1], ["c3", C.C3, C.C3_END, "whip", 1], ["c4", C.C4, C.C4_END, "whip", -1], ["c5", C.C5, C.C5_END, "cut", 1],
  ["c6", C.C6, C.C6_END, "whip", 1], ["c7", C.C7, C.C7_END, "whip", 1], ["c8", C.C8, C.C8_END, "whip", 1], ["c9", C.C9, C.C9_END, "whip", -1], ["c10", C.C10, C.C10_END, "zoom", 1],
  ["c11", C.C11, C.C11_END, "whip", 1], ["c12", C.C12, C.C12_END, "cut", 1], ["c13", C.C13, C.C13_END, "whip", 1], ["c14", C.C14, C.C14_END, "cut", 1], ["c15", C.C15, C.C15_END, "whip", 1],
  ["c16", C.C16, C.C16_END, "zoom", 1], ["c17", C.C17, DUR + 1, "cut", 1],
];
export const ChipWarWinner: React.FC = () => {
  const { s } = useSec(); const end = interpolate(s, [DUR - 0.45, DUR], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#000" }}>
    {ROWS.map(([id, Comp, b, outTr, dir], i) => { const a = i === 0 ? 0 : ROWS[i - 1][2]; const inTr = i === 0 ? "cut" : ROWS[i - 1][3]; const inDir = i === 0 ? 1 : ROWS[i - 1][4];
      return <Shot key={id} id={id} a={a} b={b} inTr={inTr} outTr={outTr} dir={1}><Comp /></Shot>; })}
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("chip-war-winner/mix.wav")} />
  </AbsoluteFill>;
};
