# Sources & attribution manifest: "The Man Who Jumped Backwards and Changed Sports Forever"

## 1. Narration
The narration is the supplied voiceover (`public/stories/fosbury-flop/voiceover/voiceover.mp3`, 886.5 s, ElevenLabs
voice "Flint"). It was transcribed only for word timings (ElevenLabs Scribe → `captions/stt-raw.json`); it was never
re-voiced, cut, or changed in level. Caption text comes word for word from `stories/fosbury-flop/story.json`.

## 2. References
- [U1] USA Track & Field, Hall of Fame: Dick Fosbury, https://www.usatf.org/athlete-bios/dick-fosbury
- [W1] World Athletics, Heritage: "Dick Fosbury and the flop", https://worldathletics.org/heritage/news/dick-fosbury-flop
- [O1] Olympics.com, "Ground-breaking performances", https://www.olympics.com/ioc/news/ground-breaking-performances
- [P1] U.S. Olympic & Paralympic Museum: Dick Fosbury, https://usopm.org/dick-fosbury/
- [S1] Smithsonian Lemelson Center, "Fosbury Flop: a game-changing technique", https://www.invention.si.edu/invention-stories/fosbury-flop-game-changing-technique
- [WP] Secondary summaries used to cross-check numbers: Wikipedia, "Dick Fosbury", "Fosbury flop",
  "Athletics at the 1968 Summer Olympics – Men's high jump", "Debbie Brill".

## 3. Factual claims, and how the video handles them

| Claim (narration or on screen) | Status | Reference |
|---|---|---|
| Born 6 March 1947, Portland, Oregon; grew up in Medford | Documented | U1, P1, WP |
| Struggled with the straddle as a teenager; experimented from the scissors to a backward style (from ~1963) | Documented | U1, S1, W1 |
| High-school best improved from about 5′3¾″ to 6′3¾″ after adopting the style ("a full foot") | Documented (on screen cites USATF) | U1 |
| Attended Oregon State; first 7-ft clearance in the 1968 indoor season | Documented | U1, P1 |
| NCAA champion 1968 (on screen: "Indoor and outdoor collegiate titles") and again in 1969 | Documented | U1, WP |
| 3rd at the 1968 U.S. Olympic Trials (Echo Summit, Calif.), behind Ed Caruthers and Reynaldo Brown | Documented. The on-screen card gives no order for Caruthers and Brown, only that both finished ahead of Fosbury | U1, WP |
| Final on 20 October 1968, Mexico City; age 21 | Documented | WP, O1 |
| Progression: 2.20 m cleared by Fosbury, Caruthers, Gavrilov; 2.22 m Fosbury 1st attempt, Caruthers cleared, Gavrilov out | Documented. The board shows only O/X per height as narrated (Gavrilov's 2.22 m shown as XXX) | WP |
| 2.24 m (7 ft 4¼ in) = gold, **Olympic record** (not a world record; the world record was then Brumel's 2.28 m) | Documented. On screen: "2.24 OR" / "OLYMPIC RECORD" only | WP, O1 |
| Caruthers silver 2.22 m, Gavrilov bronze 2.20 m | Documented | WP |
| Missed the next height (2.29 m) after gold was secure | Documented | WP |
| Foam landing pits made a back landing practical (vs. sand/sawdust/wood chips) | Documented | S1, W1 |
| "Fish flopping in a boat" description; nickname "Fosbury Flop" | Documented in substance; the exact original wording varies between accounts. The video attributes it only to "one description" as narrated | S1, WP |
| Munich 1972: 28 of 40 men's high jumpers used the flop | Documented in secondary sources. Narration says "the majority"; the on-screen 28/40 comes from WP and should be checked against a primary source if challenged | WP |
| Debbie Brill (Canada) developed a similar backward technique independently, the "Brill Bend" | Documented | WP |
| Later worked as an engineer; died March 2023, aged 76 | Documented | P1, WP |

### Biomechanics (Scene 5)
- The centre-of-mass marker is **computed** from the drawn pose using standard segment-mass fractions (Dempster/Winter),
  not placed by hand. The flight follows a ballistic arc (g = 9.81 m/s²).
- On-screen numbers ("COM ≈ +12 cm" for the straddle, "+2 cm" for the flop) are from this **illustrative model** and
  are labelled as such ("ILLUSTRATIVE MODEL · A FLOP JUMPER'S COM CAN PASS CLOSE TO, OR EVEN SLIGHTLY BELOW, THE BAR").
  They are not measurements of Fosbury.
- The take-off shot states explicitly that upward velocity is still essential. The video never claims that the flop
  removes the need to rise; it shows that the body can drape around the bar so the COM need not pass far above it.

## 4. Historical images
None. No public-domain or CC0 photograph of Fosbury's 1968 jump could be confirmed (Commons candidates were CC BY-SA
or had uncertain status), so every image is original illustration. `photos.json` is intentionally empty.

## 5. Original artwork and honesty labels
All characters, environments and props are original stylised vector illustrations made in code for this video.
Fosbury, Caruthers, Gavrilov and Brown appear as stylised characters, not likenesses. Every reenactment carries an
"ANIMATED RECREATION" or "ILLUSTRATION" tag; the newspaper clippings are labelled "ILLUSTRATION" and their headlines are
not quotations of real papers; the final "print" says "ANIMATED RECREATION · NOT A PHOTOGRAPH". Modern athletes in
Scene 9/10 are fictional ("FICTIONAL ATHLETES"), and kits carry no real brands.

## 6. Audio
- Narration: supplied voiceover (unchanged).
- Music (five compositions, `music/score-1…5.mp3`) and sound effects: generated for this video with the ElevenLabs
  Music and Sound Effects APIs (prompts in `stories/fosbury-flop/audio-prompts.json`). No music plays between
  "For a split second, everything seemed to slow down" and "He had done it."
