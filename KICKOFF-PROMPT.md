Copy everything inside the box into a new Claude Code chat together with the zip:

```
Attached is my StickStory-Pack.zip. Do the following, in this order, without asking me anything until step 5:

1. Unzip it into the working directory. Read, in full: MASTER-PROMPT.md, CLAUDE.md, START-HERE.md, every .claude/skills/*/SKILL.md, 02-videos/_ledger.md, 02-videos/_example-ram/README.md and the runnable example code in 00-setup/engine/src/videos/example-ram/ (it is the quality bar). MASTER-PROMPT.md is your contract for this whole project. Follow it exactly.

2. Run the one-command setup from the pack root: bash 00-setup/setup.sh
   If any step fails, fix it yourself (see the Troubleshooting section) and run setup again until it prints "SETUP OK". Do not stop to ask me about installation problems.

3. Verify it yourself:
   - open 99-exports/selftest.jpg and look at it (characters, RAM icon, tag, ring and the thumbnail title must be visible and clean);
   - render one still of the example video (ExampleRam, frame 150) and one example thumbnail (ExThumb2) and look at both: that is the level to match;
   - read ENV-REPORT.md (cores, GPU, render speed);
   - confirm web search works by running one quick search;
   - confirm whether the offline AI voice (Kokoro) is available.

4. Create 02-videos/STATUS.md (current stage = Stage 1).

5. Reply to me in ONE short message:
   a) "✅ Fully ready": what was installed, the self-test result, the render speed, the estimated render time for a 10-minute video, whether web search works, whether the AI voice works, and any limitation you found (one line each).
   b) Then go straight to STAGE 1: research what is trending right now and give me 8-10 categories for this niche (tech and digital news documentaries: NVIDIA, RAM and memory prices, AI updates, Big Tech companies, CEO life stories, chips, and similar), using the format from MASTER-PROMPT Stage 1. Check the ledger and do not repeat anything already made.
   c) End with: "👉 Reply with a category number and I will give you 10 topics."

From then on, follow the stage gate strictly: exactly ONE stage per reply (Categories → Topics → Research → Length → Script → Material list → Collect material → Video after I write "start" → 3 Thumbnails → Revisions), save each stage's output, then STOP and wait for my "next", my choice, or my changes. Never skip ahead, never combine stages, never start building the video until I write "start". Always reply in the same language I write in, short and direct.
```
