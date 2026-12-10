# Story guide

How to write a new story in this studio. These conventions come from the penicillin and telephone videos.

## 1. story.json: the narration and its sync points
- `scenes[].phrases`: the narration **exactly** as spoken, split into caption-sized phrases. Captions always
  show this text, even where the transcript hears a word differently (`npm run timeline` lists the differences).
- `highlights`: words captions tint amber (lowercase, no punctuation).
- `cues`: named sync points, so code never hard-codes a time:
  ```json
  "cues": {
    "year": "1928",
    "name": "fleming",
    "wire2": {"word": "wire", "afterScene": "breakthrough"}
  }
  ```
  `afterScene` picks the first occurrence after that scene starts. A missing word fails the timeline
  build loudly, naming the cue.
- `tail` (seconds after the voiceover, default 1.6) and `sceneLead` (a scene starts this long before its
  first word, default 0.35).

If you rename scene ids, change them in `story.json`, `timing.ts` (`SceneId`), `beats.ts`, `Reel.tsx` and
the `key`s in `audio-prompts.json`.

## 2. beats.ts: every sync point as an absolute frame
Use only word times: `fw('word', afterSeconds)`, `f(cue('name'))`, `scene('id').from`. Never type a
frame number that stands for a spoken moment. Small offsets are fine (`fw('letters') - 8` starts a cut
8 frames before the word). When the voiceover changes, run `npm run timeline -- <slug>` and everything re-syncs.

Scenes use `rel(BEATS.x, SCENES.x.from)` to get scene-relative frames. The audio mix uses the absolute values.

## 3. Scenes
- One file per scene in `scenes/`, composed from `<Shot from to>` blocks. Cut every **3–6 s**: a 16:9 video
  watched on a TV or desktop can hold a shot a little longer than a phone reel, but static shots still drag.
- **Canvas and safe zones** (1920×1080): scenes draw in landscape space (`useCanvas()` gives `{W, H}`; `Svg`
  and `Camera` default to it). Headlines default to the upper third (y ≈ 170, inset 200 px each side). Captions
  sit one line high at bottom 96 and are drawn by the engine. Keep key art out of the bottom 120 px (YouTube's
  player bar and captions) and the top-right corner (end-screen and card icons). The last 5–20 s can carry an
  end screen: leave room for two video tiles and a subscribe button.
- Library art was drawn for the 1080×1920 doc-reels canvas. The fragments take x/y, so place them anywhere,
  but environment pieces sized to 1080 wide (rooms, corridors, bars) need widening or a `Camera` zoom to fill 16:9.
  `CharacterSheet` is portrait: register it as a still with `format: 'portrait'`.
- `Headline` (impact / rise / serif) carries the story beats. Captions carry the narration. Don't
  duplicate a line in both. If a title card shows a spoken line, hide that phrase's caption with
  `hiddenPhrases={phrasesOf(T, 'reveal').slice(0, 2)}` or a whole scene with `hiddenScenes`.
- **Keep the subject hidden until the reveal**: the inventor or discoverer appears only as a rim-lit
  silhouette or from behind, and no name, date or object gives it away in headlines, thumbnails or
  SFX choices before the reveal scene.
- Motion: slow camera moves (`Camera`, `Layer` parallax), dust and light beams for depth, `Flash` and
  `Curtain` for big moments. One hero motion per shot.
- Look in `src/library` first. Add new art that another story could reuse to the library. Keep
  one-off art in `stories/<slug>/art/`.

## 4. Archival images
- Use public-domain or CC0 only. List them in `photos.json` (exact Commons `File:` title) and run
  `npm run photos -- <slug>`, which refuses any other licence and writes `CREDITS.md`.
- Show them as published: crop, grade, matte and 2.5D camera moves are fine. Never invert, recolour
  faces or composite people into scenes.
- `Portrait25D` turns a portrait into a layered photo with the face as the anchor; give it the image
  size and face point in image pixels. `ArchivalPlate` frames a print or drawing as a museum plate
  with a caption.
- Every factual claim on screen goes into `SOURCES.md` with a reference. Where the narration
  simplifies (for example "invented the telephone"), the on-screen text should say what is documented
  (for example "First U.S. telephone patent").

## 5. Audio (audio.tsx)
- `BEDS`: looping ambience per location. `CUES`: one-shot SFX at beats. `MUSIC`: `hush` (dips or
  silence, as interpolation points) and `swell` (boost on the reveal). Music ducks under speech automatically.
- **House mix standard (since Episode 8, the user's standing rule): the voiceover is never changed in level, and
  SFX and music are mixed present.** `npm run scan` writes a dual-mono stereo copy of the voiceover
  (`voiceover/voiceover-stereo.wav`, same samples, no gain change) and the mix plays it at volume 1. A mono mp3
  would land 3 dB down. `check-audio` fails if the voice's gain in the mix is not ≈ 1.0. SFX, beds and music
  sit 8 / 12 / 10 dB under the voice while it speaks (Episodes 1–7 used 11 / 15 / 13). If a phrase falls below
  the clarity target, move or trim that cue. Never lower the voice or the whole background.
- **The voice always wins.** `npm run scan` measures every file's loudness, and the mixer caps every SFX,
  bed and the music against the voiceover: under spoken words SFX stay ≥ 8 dB below the voice (a shared
  budget, so stacked cues get quieter), beds ≥ 12 dB, music ≥ 10 dB (following the score's own loudness over time). In the gaps between lines they
  can come up to just under the voice. So put big hits (impacts, sub-drops, risers) in pauses: a hit on
  a word will be heard quietly. Tune the ceilings at the top of `src/engine/AudioBed.tsx`.
- Per-cue `volume` is still the relative intent (the SFX are mastered near 0 dBFS; impacts ≤ 0.6,
  stacked hits ≤ 0.4). `render` runs `check-audio`, which fails above −1 dBFS and also reports
  **voice clarity** (voice-to-background per caption phrase): it fails below 6 dB and warns below 8 dB.
- Write the prompts in `audio-prompts.json` (each `id` matches `sfx('<id>')`). `npm run audio` only
  generates missing files. Run `npm run scan` after adding or removing files.

## 6. Review loop
`npm run stills -- <slug>`, then `npm run sheet -- <slug>`, and open `out/<slug>/stills/index.html`. Check
the cut rhythm, safe zones, that the reveal stays hidden, and caption overlap. Then use Studio for motion
and `npm run render -- <slug>`.

## 7. Library contents (reuse before drawing)
| File | What's in it |
|---|---|
| `engine/fx.tsx` | `Camera`, `Layer` (parallax), `Dust`, `LightBeam`, `Flash`, `Curtain`, `PaperBg`, `Grade`, `Vignette`, `Grain`, `tween`/easings |
| `engine/signal.tsx` | `GlowWire`, `SoundRings`, `Waveform`, `Sparks`, `Arc`, `Static`, path helpers (`sag`, `along`) |
| `engine/canvas.tsx` | `useCanvas`, `usePortrait`, `LANDSCAPE`/`PORTRAIT`, `PortraitStage` and `staged` (run 1080×1920 doc-reels content inside the 16:9 frame) |
| `engine/Shot.tsx` | `Shot` (cut with fades and shot-relative time), `Svg` (full-frame SVG), `RoomPanel`, `rel` |
| `engine/Headline.tsx` | `Headline` (impact / rise / serif), `Kicker` |
| `library/Figure.tsx` | 19th-century character rig (`inventor`, `listener`), poses `STAND`, `LEAN_DESK`, `SOLDER`, `HEAD_IN_HANDS`, `LISTEN`, `STARTLED`, `SPEAK`, `mixPose` |
| `library/Scientist.tsx` | 1920s scientist rig, poses `STAND`, `LEAN_BENCH`, `HOLD_DISH`, `MICROSCOPE`, `walkPose` |
| `library/CharacterSheet.tsx` | Reference sheet still for `Figure` characters (1080×1920; register with `format: 'portrait'`) |
| `library/Archival.tsx` | `Portrait25D`, `ArchivalPlate` |
| `library/Workshop.tsx` | `WorkshopWall`, `Bench`, `DeskLamp`, `Coil`, `BatteryJar`, `Device`, `TuningFork` |
| `library/World.tsx` | `NightSky`, `Ridge`, `LitHouse`, `Pole`, `Street`, `Rider`, `DustKick` |
| `library/Props.tsx` | `Letter`, `TelegraphKey`, `Clock`, `Calendar`, `Sketch` |
| `library/Phones.tsx` | `Candlestick`, `Rotary`, `Brick`, `Smartphone`, `EraLabel` |
| `library/Vapor.tsx` | `Vapor` (deterministic rising vapour/smoke puffs, any direction), `Wisps` (thin curling strands for close-ups) |
| `library/Glassware.tsx`, `Microscope.tsx` | `Flask`, `Bottle`, `TestTube`, `Beaker`, `Bunsen`, `TubeRack`, `Microscope` |

Story-local art worth looking at: `penicillin-discovery/art/` (`Lab`, `PetriDish`, `BacteriaField`,
`Molecule`, `Notebook`, `Engraving`, `FlemingPortrait`).

## 8. Housekeeping
- Copying a file from another story? Read it before overwriting a file of the same name, and change
  its imports to `../../../src/...` (scenes) or `../../src/...` (story root).
- Never commit `.env`.
