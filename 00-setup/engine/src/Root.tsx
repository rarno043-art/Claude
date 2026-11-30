import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
// ---- runnable reference example (approved calibration) ----
import { RamSample2, DURATION2 } from "./videos/example-ram/Ram2";
import { PlateCity, PlateWall, PlateChair, PlateDesk, PlateFg } from "./videos/example-ram/RoomPlates";
import { MapPlate } from "./videos/example-ram/MapPlate";
import { ExThumb1, ExThumb2, ExThumb3 } from "./videos/example-ram/Thumbs";
import { ChinaMetals } from "./videos/china-metals/ScenesB";
import { CmMapPlate } from "./videos/china-metals/MapPlate";
import { DUR as CM_DUR } from "./videos/china-metals/common";
import { CmThumb1, CmThumb2, CmThumb3 } from "./videos/china-metals/Thumbs";
import { CwMapWorld, CwMapAsia } from "./videos/chip-war-winner/MapPlate";
import { CwPlateArizona, CwPlateHall, CwPlateOffice, CwPlateStage, CwPlateCrowd, CwPlateBorder } from "./videos/chip-war-winner/Plates";
import { ChipWarWinner } from "./videos/chip-war-winner/Video";
import { DUR as CW_DUR } from "./videos/chip-war-winner/common";
import { CwThumb1, CwThumb2, CwThumb3 } from "./videos/chip-war-winner/Thumbs";
import { GadgetPrices } from "./videos/gadget-prices/Video";
import { DUR as GP_DUR } from "./videos/gadget-prices/common";
import { GpThumb1, GpThumb2, GpThumb3 } from "./videos/gadget-prices/Thumbs";
// VIDEO-REGISTRY: Claude adds per video: the video <Composition>, its plate compositions (1 frame, 2400x1400) and Thumb1..3 (1 frame, 1920x1080).
export const Root: React.FC = () => <>
  <Composition id="SelfTest" component={SelfTest} width={1920} height={1080} fps={30} durationInFrames={120} />
  <Composition id="ExampleRam" component={RamSample2} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(DURATION2 * 30)} />
  {([["ExPlateCity", PlateCity], ["ExPlateWall", PlateWall], ["ExPlateChair", PlateChair], ["ExPlateDesk", PlateDesk], ["ExPlateFg", PlateFg]] as const).map(([id, C]) =>
    <Composition key={id} id={id} component={C} width={2400} height={1400} fps={30} durationInFrames={1} />)}
  <Composition id="ExMapPlate" component={MapPlate} width={3840} height={2160} fps={30} durationInFrames={1} />
  <Composition id="ExThumb1" component={ExThumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="ExThumb2" component={ExThumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="ExThumb3" component={ExThumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="ChinaMetals" component={ChinaMetals} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CM_DUR * 30)} />
  <Composition id="CmMapPlate" component={CmMapPlate} width={3840} height={2160} fps={30} durationInFrames={1} />
  <Composition id="CmThumb1" component={CmThumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="CmThumb2" component={CmThumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="CmThumb3" component={CmThumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="CwMapWorld" component={CwMapWorld} width={6400} height={3600} fps={30} durationInFrames={1} />
  <Composition id="CwMapAsia" component={CwMapAsia} width={3840} height={2160} fps={30} durationInFrames={1} />
  {([["CwPlateArizona", CwPlateArizona], ["CwPlateHall", CwPlateHall], ["CwPlateOffice", CwPlateOffice], ["CwPlateStage", CwPlateStage], ["CwPlateCrowd", CwPlateCrowd], ["CwPlateBorder", CwPlateBorder]] as const).map(([id, C]) =>
    <Composition key={id} id={id} component={C} width={2400} height={1400} fps={30} durationInFrames={1} />)}
  <Composition id="ChipWarWinner" component={ChipWarWinner} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CW_DUR * 30)} />
  <Composition id="CwThumb1" component={CwThumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="CwThumb2" component={CwThumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="CwThumb3" component={CwThumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="GadgetPrices" component={GadgetPrices} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(GP_DUR * 30)} />
  <Composition id="GpThumb1" component={GpThumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="GpThumb2" component={GpThumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="GpThumb3" component={GpThumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
</>;
