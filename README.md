# doc-youtube

One Remotion studio for every 16:9 YouTube mini-documentary (1920×1080, 30 fps, H.264/AAC).
A copy of `timeless-tales-doc-reels` (same pipeline, engine, art library, assets and render quality), set up for
landscape YouTube videos instead of Reels/Shorts.
Each video is a folder under `stories/<slug>/`. The pipeline, engine and art library are shared, so a
new video never needs a new project or another `npm install`.

The supplied voiceover is the source of truth. Every scene boundary, cut, headline and sound effect is
timed from its word timestamps, and the narration itself is never re-generated or edited.

## Making a new video

```powershell
npm run new -- light-bulb "C:\path\to\voiceover.mp3"   # 1. scaffold stories/light-bulb from the template
#    2. paste the exact narration into stories/light-bulb/story.json (scenes → phrases), set cues
npm run make -- light-bulb                              # 3. transcribe → timeline → audio → photos → typecheck → stills
#    4. write the scenes in stories/light-bulb/scenes/ (reuse src/library), replace the placeholders in Reel.tsx
npm run studio                                          # 5. preview Reel-light-bulb, iterate
npm run render -- light-bulb                            # 6. MP4 + upload copy + thumbnail, then automatic checks
```

Right after step 1 the story already plays in Studio as a placeholder cut timed to the voiceover's pauses.
New stories are composed natively in the 1920×1080 canvas.
Read [STORY_GUIDE.md](STORY_GUIDE.md) before writing scenes.

## Commands

Every command takes the story slug first. `npm run stories` lists the slugs.

| Command | What it does |
|---|---|
| `npm run new -- <slug> ["vo.mp3"]` | Copy `stories/_template`, create `public/stories/<slug>/`, copy the voiceover, register the story in `src/stories.ts` |
| `npm run prepare-vo -- <slug> "vo.mp3"` | Add or replace the voiceover (clears the old transcript) |
| `npm run transcribe -- <slug> [--force]` | ElevenLabs Speech-to-Text word timestamps (run once; skipped if present) |
| `npm run timeline -- <slug>` | Build `stories/<slug>/timeline.json`, `captions/narration.srt` and the cue times |
| `npm run audio -- <slug> [ids…] [--force]` | ElevenLabs SFX and a scene-timed score from `audio-prompts.json` (missing files only) |
| `npm run photos -- <slug> [--force]` | Public-domain images from Wikimedia Commons listed in `photos.json`, licence-checked, writes `CREDITS.md` |
| `npm run scan -- <slug>` | Write the dual-mono stereo voiceover copy the mix plays (original level, no gain change) and refresh `audio-manifest.json`: the files scheduled in the mix and their measured loudness (used to keep SFX under the voice) |
| `npm run make -- <slug> [--no-audio] [--no-stills]` | All of the above in order, then typecheck, stills and contact sheet |
| `npm run stills -- <slug> [frames…] [--scale=1]` | Preview JPGs into `out/<slug>/stills/` (4 per scene by default) |
| `npm run sheet -- <slug>` | `out/<slug>/stills/index.html`: every still with its frame, time, scene and spoken line |
| `npm run render -- <slug>` | Full render, thumbnail, extra stills, upload copy, then the ffprobe and audio checks |
| `npm run check-audio -- <slug> [file]` | Peak dBFS, clipped samples, loudest seconds, voice level (gain must be ≈ 1.0: the voiceover is never changed) and voice clarity per phrase. Fails on clipping, a hot mix above the voice's own peak, a changed voice level, or a masked phrase (< 6 dB) |
| `npm run studio` / `npm run typecheck` / `npm run overlays` | Studio, `tsc`, regenerate the shared grain/paper textures |

`.env` holds `ELEVENLABS_API_KEY=…` (see `.env.example`; git-ignored). Without a key the pipeline still
works: timing falls back to pause detection and audio generation is skipped.

### Timing sources (priority order)
1. `public/stories/<slug>/captions/override.srt`: one cue per narration phrase.
2. `captions/stt-raw.json` from `transcribe`, aligned word by word to the script, so captions always show the exact script text.
3. Pause detection on the voiceover.

## Outputs (`out/<slug>/`)
- `<slug>.mp4`: master, 1920×1080 (H.264 CRF 17, AAC 320k)
- `<slug>-upload.mp4`: smaller upload copy (CRF 21, faststart)
- `thumbnail.png`, 1920×1080 (also copied to `public/stories/<slug>/thumbnails/`)
- `thumbnail-youtube.jpg`: 1280×720 JPG for upload (YouTube's thumbnail limit is 2 MB)
- `reference/*.png`: extra stills such as character sheets
- `stills/`: previews and the contact sheet

Studio composition ids: `Reel-<slug>`, `Thumb-<slug>`, `<StillId>-<slug>`.

## Layout

```
src/engine/     story-agnostic: timing factory, canvas (16:9 / portrait staging), ReelShell, AudioBed mixer, Captions, Headline, fx, signal, Shot, theme
src/library/    shared art that grows with each video (characters, props, environments, archival treatments)
src/stories.ts  registry (edited by `npm run new`; keep the marker comments)
stories/<slug>/ story.json, timeline.json (generated), timing.ts, beats.ts, audio.tsx, Reel.tsx, Thumbnail.tsx,
                index.ts, scenes/, art/, audio-prompts.json, photos.json, audio-manifest.json, SOURCES.md
stories/_template/  what `npm run new` copies
public/stories/<slug>/  voiceover/, captions/, music/, sound-effects/, historical-photos/, thumbnails/
public/shared/overlays/ grain.png, paper.png
scripts/        the pipeline (all take the slug)
```

## Stories in this studio
- `penicillin-discovery`: "The Accident That Saved Millions of Lives" (68.68 s)
- `telephone-invention`: "The Invention That Made the World Smaller" (71.40 s)
- `search-engine-origin`: "The Search Engine That Changed Everything" (90.85 s). Adds `src/library/Web.tsx` (vintage monitor, search box, browser windows, ranked results, PageRank-style link graph, server racks, service tiles)

- `anesthesia-ether`: "The Discovery That Made Surgery Less Terrifying" (97.75 s). Adds `src/library/Vapor.tsx` (`Vapor` rising puffs, `Wisps` curling strands)
- `voltaic-pile`: "The Invention That Changed the World" (78.75 s). Adds `src/library/Energy.tsx` (`VoltaicPile` reconstruction with orbit/flow/labels, `FlowStream` glowing-mote river, `wavePath`) and `CityNight` in `World.tsx`; `Candle` and `NotebookPage` moved into `Props.tsx`. First story mixed with the house audio standard (voiceover at original level).

Both double as regression checks: after changing the engine or library, re-render one and compare.

## Long-form stories (composed for 16:9)
- `fosbury-flop`: "The Man Who Jumped Backwards and Changed Sports Forever" (888.93 s, 10 scenes). First long-form documentary. Adds:
  - `src/library/Athlete.tsx`: an articulated 2.5D athlete rig with views, outfits and expressions.
  - `src/library/HighJump.tsx`: jump physics (`plan`, `jumpPose`) and a centre-of-mass marker computed from the drawn pose.
  - `src/library/Stadium.tsx` and `src/library/AthleteSheet.tsx`. These four athlete files are **shared with doc-reels** (the vertical Short `fosbury-flop-short`): copy any change to the other studio.
  - Multi-track score: `music.tracks` in `audio-prompts.json` (one ElevenLabs composition per act), placed by `MusicShape.tracks` in `AudioBed`.
  - `stories/fosbury-flop/SCRIPT.md`: the narration with timecodes. Per-scene voiceover slices are in `public/stories/fosbury-flop/voiceover/scenes/`.
  - `SOURCES.md`: the fact checks.

## Portrait stories carried over from doc-reels
The seven stories above were composed for 1080×1920. They are marked `format: 'portrait'` (in `index.ts`) and
`format="portrait"` (on `ReelShell` in `Reel.tsx`), and render here unchanged inside `PortraitStage`
(`src/engine/canvas.tsx`): the portrait cut is fitted to the full height in the centre of the 16:9 frame,
over a blurred copy of itself that fills the sides. Captions are drawn in the 16:9 frame. Their reference
stills keep 1080×1920.

To give one of them a true 16:9 layout, recompose its scenes in the 1920×1080 canvas (camera focus points,
headline `y`, full-canvas `<svg>` sizes, art that spans the width) and then remove both `format` markers.
Engine components (`Camera`, `Dust`, `LightBeam`, `Svg`, `Headline` defaults, `Archival` defaults) read
the canvas size from `useCanvas()`, so they follow the change automatically.
