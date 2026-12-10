# Sources & attribution manifest: "The Accident That Saved Millions of Lives"

## 1. Narration
The narration is the supplied ElevenLabs voiceover (`public/stories/penicillin-discovery/voiceover/voiceover.mp3`, 67.08 s).
It was transcribed only for word timings (ElevenLabs Scribe → `captions/stt-raw.json`); it was never
re-voiced, cut or edited. Caption text comes word for word from `stories/penicillin-discovery/story.json`.

## 2. Factual claims, and how the video handles them

| Claim (narration or on-screen) | Status | Reference |
|---|---|---|
| In 1928 Alexander Fleming noticed that a mould contaminating a Staphylococcus culture plate killed the bacteria around it | Documented | Fleming, A. (1929). "On the antibacterial action of cultures of a penicillium…", *British Journal of Experimental Pathology* 10(3): 226–236 |
| Penicillin became a usable medicine in the 1940s through Howard Florey, Ernst Chain and their Oxford team | Documented | Nobel Prize in Physiology or Medicine 1945 (Fleming, Chain, Florey): https://www.nobelprize.org/prizes/medicine/1945/summary/ |

### Context that the on-screen wording respects
Fleming discovered the effect; he did not turn it into a drug. The reveal credits Florey, Chain and the
Oxford team with making penicillin a medicine. The lab scenes are dramatised reconstructions. They show
no quotations or invented events.

## 3. Historical images (Wikimedia Commons, licence checked by `npm run photos -- penicillin-discovery`)
See `public/stories/penicillin-discovery/historical-photos/CREDITS.md` for the source, author, date and licence.
- `fleming-1943.jpg`: Alexander Fleming in his laboratory, 1943 (Imperial War Museums TR 1468). Public domain (UK Crown copyright expired).

## 4. Original artwork
The scientist, laboratory, glassware, microscope, notebook, petri dish, bacteria visualisation (not a
micrograph), engraving-style plate and benzylpenicillin molecule are original vector illustrations made in code
(`src/library/*`, `stories/penicillin-discovery/art/*`). The scientist's face is never shown before the reveal.

## 5. Audio
- Narration: supplied voiceover (unchanged).
- Music and sound effects: generated for this video with the ElevenLabs Music and Sound Effects APIs
  (prompts in `stories/penicillin-discovery/audio-prompts.json`).
