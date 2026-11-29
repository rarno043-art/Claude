# Example: "Why RAM prices exploded" (approved calibration, 24 s) - RUNNABLE
Code: `00-setup/engine/src/videos/example-ram/` · Assets (plates, map, voice mix): `00-setup/engine/public/example-ram/`.
Study the techniques; never copy the layouts into a new video.

Try it (from `00-setup/engine`):
- still of a scene: `npx remotion still ExampleRam /tmp/ex.jpg --frame=120 --scale=0.5`
- full render (~5 min): `npx remotion render ExampleRam ../../99-exports/example-ram.mp4 --concurrency=4`
- thumbnails: `npx remotion still ExThumb1 ../../99-exports/ex_thumb1.png` (also ExThumb2, ExThumb3)
- re-bake plates after editing them: `bash ../tools/render_plates.sh example-ram ExPlateCity ExPlateWall ExPlateChair ExPlateDesk ExPlateFg`
  (rename outputs to plate_City.png … or change the file names used in Ram2.tsx), map: `npx remotion still ExMapPlate public/example-ram/map.jpg --image-format=jpeg --scale=1.6`

Files:
- `Ram2.tsx`: 5 shots: room with live monitor (product page, freeze + measured RingBox, price counter, character recoil),
  black caption card with 3D chip flip, CSS-3D tilted night map (Standee beams/icons, routes, clouds), back to the room
  (empty RAM slots, sad acting with a prop), 3D bar chart (Box3D on a glossy grid floor).
- `RoomPlates.tsx`: how plates are painted (city/wall/chair/desk/fg; feTurbulence wood/plaster; light pools).
- `MapPlate.tsx`: night map plate (ocean texture, coastline glow, terrain lighting, 80 city-light clusters, labels).
- `Thumbs.tsx`: **the approved thumbnail standard** (3 concepts: shocking number / villain / question): story backdrop
  with depth, huge character with neon rim, glowing foreground hero object, 3D Anton title top or bottom.
- `cues.json` (SFX cue sheet) and `words.json` (aligned voice).
Script: "Last year, this thirty-two gigabyte RAM kit cost about ninety dollars. Today? More than double. So what happened? A.I.
happened. Samsung, SK Hynix and Micron shifted their factories to H.B.M., the memory that feeds A.I. chips. Less memory left
for your PC. And in early twenty twenty-six, memory prices jumped up to ninety percent in a single quarter."
