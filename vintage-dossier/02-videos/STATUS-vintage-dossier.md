# STATUS - Vintage Dossier PRO (session 2026-12-13)
Pack unzipped into `vintage-dossier/` (the repo root still holds the older Stick Story pack, untouched).
Video slug: not chosen yet (will move to `02-videos/<slug>/STATUS.md` after the topic is picked).

| step | done by | result |
|---|---|---|
| Unzip pack, read MASTER-PROMPT, CLAUDE.md, all 7 skills, ledger, reference | Claude | done |
| `bash 00-setup/setup.sh` | Claude | SETUP OK first run; selftest.jpg checked; render ~0.35 s/frame (4 CPU cores) |
| Fresh SFX library | Claude | NEW "Premium Foley" library written in code (`00-setup/tools/make_sfx_premium.py`: modal synthesis, Karplus-Strong string, granular friction, Doppler, convolution rooms). No AI sound generator used (viewer's instruction). 25 sounds imported with `import_sfx.py`; whoosh/whip/riser/flash stay synth (camera sounds, muted by the mixer anyway). Audition: `99-exports/sfx_premium_audition.mp3` |
| Stage 1 Topics | Claude | 10 ideas in `02-videos/_stage1-topics.md`; waiting for the viewer's pick |

Next: viewer picks a topic (number or own topic) -> Stage 2 research.
Viewer rules for this video: STEP mode; viewer chooses topic and length; script in chat as plain paragraphs; new theme / map style
/ opener / living illustrations vs ledger; sounds only on animations; ASK before the voiceover; material check after voiceover; build on "start".
