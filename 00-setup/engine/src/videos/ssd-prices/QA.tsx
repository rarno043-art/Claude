// QA helper: frame i shows the main video frozen at sample i (every STEP seconds), for fast contact sheets.
import React from "react";
import { Freeze, useCurrentFrame } from "remotion";
import { SsdVideo } from "./ShotsC";
export const QA_STEP = 2;
export const SsdQA: React.FC = () => { const f = useCurrentFrame(); return <Freeze frame={Math.round((f * QA_STEP + 1) * 30)}><SsdVideo /></Freeze>; };
