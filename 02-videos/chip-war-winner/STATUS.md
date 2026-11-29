# chip-war-winner STATUS
- Category 3 (Chip war 2.0), topic 8 "Who Wins the Chip War: US, China or Taiwan?" · 10 min (voice trimmed 557.07 s, video 558.07 s)
- Stages 1-7 done (research.md, length.md, script.md, assets.md, in/).
- Stage 8: voice trimmed + aligned (vo/words.json, 1539 words), plates rendered, 52 shots (src/videos/chip-war-winner), cues.json via tools/make_cues.py, mix -16 LUFS.
  QA stills checked (rings enclose: crate, Mate 60 chip, EUV slot, chip grid). Final render: `cd 00-setup/engine && bash ../tools/render_long.sh ChipWarWinner ../../99-exports/chip-war-winner.mp4 public/chip-war-winner/mix.wav 60` (resumable).
- Next: deliver MP4 + voiceover-trimmed + credits, then Stage 9 thumbnails.
