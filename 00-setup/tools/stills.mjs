// usage (from 00-setup/engine): node ../tools/stills.mjs <CompId> <outdir> <scale> <sec,sec,...>
// Bundles once and renders many stills (fast QA). Writes <outdir>/s_<sec>.jpg
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const [comp, out, scale, list] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp });
for (const t of list.split(",").map(Number)) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(t * 30));
  await renderStill({ serveUrl, composition, frame, output: path.join(out, `s_${t.toFixed(2).padStart(7, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 80, scale: Number(scale) });
  process.stdout.write(".");
}
console.log(" done");
