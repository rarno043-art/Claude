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
import { SsdVideo } from "./videos/ssd-prices/ShotsC";
import { SsdMapPlate } from "./videos/ssd-prices/MapPlate";
import { DUR as SSD_DUR } from "./videos/ssd-prices/kit";
import { SsdQA } from "./videos/ssd-prices/QA";
import { SsdThumb1, SsdThumb2, SsdThumb3 } from "./videos/ssd-prices/Thumbs";
import { Banner, LogoChip, LogoLeo, Watermark } from "./channel/Brand";
import { ChipWarWinner } from "./videos/chip-war-winner/Video";
import { DUR as CW_DUR } from "./videos/chip-war-winner/common";
import { GadgetPrices } from "./videos/gadget-prices/Video";
import { DUR as GP_DUR } from "./videos/gadget-prices/common";
import { Trailer, TRAILER_DUR } from "./channel/Trailer";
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
  <Composition id="SsdVideo" component={SsdVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(SSD_DUR * 30)} />
  <Composition id="SsdMapPlate" component={SsdMapPlate} width={3840} height={2160} fps={30} durationInFrames={1} />
  <Composition id="SsdQA" component={SsdQA} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(SSD_DUR * 30)} />
  <Composition id="SsdThumb1" component={SsdThumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="SsdThumb2" component={SsdThumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="SsdThumb3" component={SsdThumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="LogoChip" component={LogoChip} width={800} height={800} fps={30} durationInFrames={1} />
  <Composition id="LogoLeo" component={LogoLeo} width={800} height={800} fps={30} durationInFrames={1} />
  <Composition id="Banner" component={Banner} width={2560} height={1440} fps={30} durationInFrames={1} />
  <Composition id="Watermark" component={Watermark} width={300} height={300} fps={30} durationInFrames={1} />
  <Composition id="ChipWarWinner" component={ChipWarWinner} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CW_DUR * 30)} />
  <Composition id="GadgetPrices" component={GadgetPrices} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(GP_DUR * 30)} />
  <Composition id="Trailer" component={Trailer} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(TRAILER_DUR * 30)} />
</>;
