# STATUS - Vintage Dossier PRO (session 2026-12-13)
Pack unzipped into `vintage-dossier/` (the repo root still holds the older Stick Story pack, untouched).
Video slug: `baker-street-1971` (viewer picked "The Baker Street Tunnel").

| step | done by | result |
|---|---|---|
| Unzip pack, read MASTER-PROMPT, CLAUDE.md, all 7 skills, ledger, reference | Claude | done |
| `bash 00-setup/setup.sh` | Claude | SETUP OK first run; selftest.jpg checked; render ~0.35 s/frame (4 CPU cores) |
| Fresh SFX library | Claude | NEW "Premium Foley" library written in code (`00-setup/tools/make_sfx_premium.py`: modal synthesis, Karplus-Strong string, granular friction, Doppler, convolution rooms). No AI sound generator used (viewer's instruction). 25 sounds imported with `import_sfx.py`; whoosh/whip/riser/flash stay synth (camera sounds, muted by the mixer anyway). Audition: `99-exports/sfx_premium_audition.mp3` |
| Stage 1 Topics | Claude | 10 ideas in `02-videos/_stage1-topics.md` |
| Topic choice | viewer | #6 The Baker Street Tunnel |
| Stage 2 Research | Claude | `research.md` (7 web searches; Wikipedia blocked here, used via search quotes; VERIFY marks kept) |

| Stage 3 Length menu | Claude | menu + render estimates sent (~21 s render per video second) |
| Length choice | viewer | option 2: 1 minute (~150 words) |
| Stage 4 Script | Claude | `script.md` + `script_spoken.txt` (156 spoken words, ~1:02 at 150 wpm); shown in chat |
| Script approval | viewer | "Next" |
| Stage 5 Storyboard + VO handoff | Claude | `storyboard.md` (theme noirSteel, street-plan map, radio-dial opener, 3 new living illustrations), `recording_instructions.md` |
| Voiceover | viewer (own recording, `voice/vo_01.mp3`, 62.35 s, 44.1 kHz mono) | received - NOT made by Claude |
| Stage 6 voice prep | Claude | checked (-27.6 LUFS, peak -6.8 dBFS, no clipping, clean floor); `trim.py` -> `voiceover-trimmed.wav/.mp3` 55.10 s (pauses > 0.2 s shortened); `align.py` with `spoken.json` (4 overrides) -> `words.json`, 156/156 words aligned, last end 55.1 s; 170 wpm |
| Stage 7 material list | Claude | 1 photo requested: `01_rowlands.jpg` (Robert Rowlands), skip allowed -> name card; |
| Photo | viewer | `in/01_rowlands.jpg` received (1201x800, B&W, Rowlands at his receiver with headphones); rights = viewer's responsibility |

All material ready. Next: viewer types "start" -> Stage 8 build (no stops).
Viewer rules for this video: STEP mode; viewer chooses topic and length; script in chat as plain paragraphs; new theme / map style
/ opener / living illustrations vs ledger; sounds only on animations; ASK before the voiceover; material check after voiceover; build on "start".
