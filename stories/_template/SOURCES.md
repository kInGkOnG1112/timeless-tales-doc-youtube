# Sources & attribution manifest: "TODO title"

## 1. Narration
The narration is the supplied voiceover (`public/stories/__SLUG__/voiceover/voiceover.mp3`, TODO s).
It was transcribed only for word timings (ElevenLabs Scribe → `captions/stt-raw.json`); it was never
re-voiced, cut or edited. Caption text comes word for word from `stories/__SLUG__/story.json`.

## 2. Factual claims, and how the video handles them

| Claim (narration or on-screen) | Status | Reference |
|---|---|---|
| TODO | Documented / General context / Dramatised | TODO URL |

### Context that the on-screen wording respects
TODO: competing claims, simplifications in the narration, and what the on-screen text says instead.

## 3. Historical images (Wikimedia Commons, licence checked by `npm run photos -- __SLUG__`)
See `public/stories/__SLUG__/historical-photos/CREDITS.md` for each file's source, author, date and licence.
- TODO

## 4. Original artwork
All characters, environments and props are original stylised vector illustrations made in code for this
video. They depict dramatised scenes, not documented events, and do not portray real people's likenesses
except where an archival photo is credited above.

## 5. Audio
- Narration: supplied voiceover (unchanged).
- Music and sound effects: generated for this video with the ElevenLabs Music and Sound Effects APIs
  (prompts in `stories/__SLUG__/audio-prompts.json`).
