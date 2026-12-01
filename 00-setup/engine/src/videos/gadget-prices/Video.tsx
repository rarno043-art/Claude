// gadget-prices: "The Hidden Cost: Will Your Gadgets Get More Expensive?" (≈9 min). Voice is the clock.
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { clamp, Finish, Shot, Tr, useSec } from "../../styles/stickstory/core";
import { DUR, T } from "./common";
import * as A from "./ScenesA";
import * as B from "./ScenesB";

type Row = [string, string | null, React.FC<A.W>, Tr]; // id, start phrase (null = 0), scene, transition INTO the next shot
const ROWS: Row[] = [
  ["g1", null, A.G1, "cut"], ["g2", "Same size", A.G2, "whip"], ["g3", "And it's not just", A.G3, "zoom"], ["g4", "In twenty twenty-six this", A.G4, "whip"], ["g5", "So who is charging", A.G5, "cut"],
  ["g6", "Today we follow", A.G6, "zoom"], ["g7", "Every gadget you own", A.G7, "whip"], ["g8", "In twenty twenty-six both", A.G8, "whip"], ["g9", "On the other side", A.G9, "zoom"], ["g10", "And here's the twist", A.G10, "whip"],
  ["g11", "Line one", A.G11, "whip"], ["g12", "And right now", A.G12, "zoom"], ["g13", "It's called", A.G13, "cut"], ["g14", "That leaves less", A.G14, "whip"], ["g15", "In the first quarter", A.G15, "cut"],
  ["g16", "There's more", A.G16, "whip"], ["g17", "That's the root", A.G17, "cut"], ["g18", "First phones", A.G18, "whip"], ["g19", "Another firm", A.G19, "cut"], ["g20", "That might not", A.G20, "cut"],
  ["g21", "Why Because", A.G21, "whip"], ["g22", "And at the top", A.G22, "cut"], ["g23", "Will that land", A.G23, "whip"],
  ["h1", "Next laptops", B.H1, "zoom"], ["h2", "H P's chief", B.H2, "cut"], ["h3", "Research firm I D C", B.H3, "whip"], ["h4", "Some P C makers", B.H4, "whip"], ["h5", "Now the one", B.H5, "zoom"],
  ["h6", "In twenty twenty-six Sony", B.H6, "whip"], ["h7", "The cheapest PlayStation", B.H7, "zoom"], ["h8", "Nintendo says", B.H8, "cut"], ["h9", "The result", B.H9, "zoom"], ["h10", "But wait", B.H10, "whip"],
  ["h11", "On November nineteenth", B.H11, "whip"], ["h12", "According to the Financial", B.H12, "cut"], ["h13", "It's the same rule", B.H13, "zoom"], ["h14", "The good news", B.H14, "whip"], ["h15", "The bad news", B.H15, "whip"],
  ["h16", "Line three", B.H16, "cut"], ["h17", "Since January", B.H17, "zoom"], ["h18", "How much could", B.H18, "cut"], ["h19", "But here's a clue", B.H19, "zoom"], ["h20", "Line four", B.H20, "cut"],
  ["h21", "Your phone uses", B.H21, "cut"], ["h22", "Buyers in the", B.H22, "cut"], ["h23", "According to S", B.H23, "zoom"], ["h24", "So let's add", B.H24, "cut"], ["h24b", "Line one A I", B.H24b, "cut"],
  ["h25", "Memory is getting", B.H25, "cut"], ["h26", "And relief", B.H26, "cut"], ["h27", "Think of the chip", B.H27, "whip"], ["h28", "So should you", B.H28, "whip"], ["h29", "The chip war gets", B.H29, "cut"],
];
const STARTS = ROWS.map(([, p]) => (p === null ? 0 : T(p) - 0.1));
export const GadgetPrices: React.FC = () => {
  const { s } = useSec(); const end = interpolate(s, [DUR - 0.45, DUR], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#000" }}>
    {ROWS.map(([id, , Comp, outTr], i) => { const a = STARTS[i], b = i + 1 < ROWS.length ? STARTS[i + 1] : DUR + 1; const inTr = i === 0 ? "cut" : ROWS[i - 1][3];
      return <Shot key={id} id={id} a={a} b={b} inTr={inTr} outTr={outTr}><Comp a={a} b={b} /></Shot>; })}
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("gadget-prices/mix.wav")} />
  </AbsoluteFill>;
};
export const GP_STARTS = STARTS;
