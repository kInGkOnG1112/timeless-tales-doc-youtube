# Sources & attribution manifest: "The Invention That Made the World Smaller"

## 1. Narration
The narration is the supplied ElevenLabs voiceover (`public/stories/telephone-invention/voiceover/voiceover.mp3`, 69.79 s).
It was transcribed only to get word timings (ElevenLabs Scribe → `captions/stt-raw.json`). It was never
re-voiced, cut or edited. Caption text comes word for word from `stories/telephone-invention/story.json`, and the
transcript matched the script word for word (see `npm run timeline -- telephone-invention`).

## 2. Factual claims, and how the video handles them

| Claim (narration or on-screen) | Status | Reference |
|---|---|---|
| Before the telephone, long-distance messages went by letters, messengers and coded signals (the electric telegraph, in commercial use from the 1840s) | General historical context | Smithsonian NMAH, *Telegraph* history; Library of Congress, *Samuel F.B. Morse Papers* |
| Bell is credited with the telephone; **first U.S. telephone patent, No. 174,465, granted 7 March 1876** (on-screen kicker) | Documented | US Patent 174,465, "Improvement in Telegraphy": https://patents.google.com/patent/US174465A |
| "In 1876, his famous experiment…": the first intelligible speech over Bell's liquid transmitter, recorded in his lab notebook on 10 March 1876 | Documented | Bell, *Laboratory Notebook 1875–1876* (Library of Congress / World Digital Library): https://commons.wikimedia.org/wiki/File:Alexander_Graham_Bell_Laboratory_Notebook,_1875-1876_WDL11375.pdf |
| Bell's notebook drawing of a liquid transmitter design, 8 March 1876 (shown in the reveal) | Documented archival image | See image credits below |

### Context that the on-screen wording respects
The telephone was not one person's isolated invention. Other people worked on the same problem:
- Philipp Reis built an electrical "Telefon" in 1861 that sent tones and some sounds.
- Antonio Meucci developed earlier voice-communication devices, recognised by U.S. House Resolution 269 (107th Congress, 2002): https://www.congress.gov/bill/107th-congress/house-resolution/269
- Elisha Gray filed a patent caveat for a liquid transmitter on 14 February 1876, the same day Bell's application was filed.

The video therefore says **"First U.S. telephone patent"**, not "invented alone". It shows no quotations, conversations or invented events.
The supplied narration's line "the invention was the telephone" is kept unchanged, as the brief requires.

## 3. Historical images (Wikimedia Commons, licence checked by `npm run photos -- telephone-invention`)
For each file's source URL, author, date and licence, see `public/stories/telephone-invention/historical-photos/CREDITS.md`.
- `bell-1876.jpg`: Alexander Graham Bell, 1876, photograph by E.A. Holton, Boston. Public domain.
- `liquid-transmitter-1876.png`: illustration of Bell's 1876 liquid transmitter (published 1918). Public domain.
- `bell-drawing-1876-03-08.jpg`: Bell's own notebook drawing, 8 March 1876. Public domain.
- `centennial-telephone-1876.png`: downloaded for reference. **Not used in the video.**

These appear only in the reveal and closing, as framed archival prints with small credit lines. The only
changes are cropping, toning, a soft matte and camera moves.

## 4. Dramatised imagery (what is *not* archival)
Everything else is original, stylised vector illustration drawn in code (`src/library/*` and `stories/telephone-invention/scenes/*`) and is clearly not photography:
- the two silhouette characters
- the night landscape and the town
- the messenger, letter, telegraph key and clock/calendar
- the workshop, the experimental device and the galvanometer
- the phone-era icons and the smartphone

It depicts *dramatised* scenes, not documented events. The silhouettes are deliberately anonymous. The
experimental device is a generic membrane, reed and electromagnet assembly, not a reproduction of any specific historical instrument.
No AI-generated imagery is used.

## 5. Audio
- Voiceover: supplied by the user (ElevenLabs, voice "Flint").
- Music (`music/score.mp3`) and all 23 sound effects (`sound-effects/*.mp3`): generated with the ElevenLabs Music and Sound Effects APIs from the prompts in `stories/telephone-invention/audio-prompts.json`.
- Fonts: Oswald, Cinzel, Inter, Caveat, Cormorant Garamond (Google Fonts, SIL Open Font License).
