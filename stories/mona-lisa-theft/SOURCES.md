# Sources & attribution manifest: "The Man Who Stole the World's Most Famous Painting"

## 1. Narration
The narration is the supplied voiceover (`public/stories/mona-lisa-theft/voiceover/voiceover.mp3`, 656.4 s,
ElevenLabs voice "Flint — Deep, Raspy, and Warm"). It was transcribed only for word timings
(→ `timeline.json`). It was never re-voiced, cut, sped up or level-changed. Caption text comes word for word
from `story.json`. Full timed script: `SCRIPT.md`.

## 2. References
- **[S]** Smithsonian Magazine, "Stolen: How the Mona Lisa Became the World's Most Famous Painting".
  https://www.smithsonianmag.com/arts-culture/stolen-how-the-mona-lisa-became-the-worlds-most-famous-painting-16406234/
- **[H]** HISTORY, "The Mona Lisa heist and Pablo Picasso as suspect".
  https://www.history.com/articles/mona-lisa-heist-pablo-picasso-suspect
- **[E]** Europeana, "Did Picasso steal the Mona Lisa?".
  https://www.europeana.eu/eu/stories/did-picasso-steal-the-mona-lisa
- **[X1]** *Excelsior*, 14 Dec 1913 front page (Gallica, BnF): https://gallica.bnf.fr/ark:/12148/bpt6k4602479m
- **[X2]** *Excelsior*, 1 Jan 1914, "La Joconde est revenue" (Gallica, BnF, bpt6k4602104v).
- **[C]** Walter Littlefield, "The Two Mona Lisas", *Century Magazine* 87/4 (Feb 1914). This is the source of the
  1911 photo of the empty wall.

## 3. Claims and how the video handles them

| Claim (narration or on-screen) | Status | Ref |
|---|---|---|
| The painting was taken from the Salon Carré, Louvre, in August 1911 | Documented | S, H, E |
| The museum was closed on Mondays; the theft happened on Monday 21 Aug 1911, discovered Tue 22 Aug | Documented. The narration's "August 20th" is the evening Peruggia stayed inside; the on-screen date card reads MONDAY, 21 AUGUST 1911 | S, H |
| "For more than a day, the museum didn't even realize it was gone" | Documented (roughly 26–28 h); on-screen clock "28 HOURS" is a rounded figure | S, H |
| Peruggia was an Italian handyman who had worked at the Louvre fitting protective glass | Documented | S, H |
| He wore a white workman's smock and hid the panel under it | Documented in contemporary accounts | S, H |
| The frame and glass case were left behind (on a service staircase) | Documented | S, H |
| Where he hid overnight (a storeroom/closet) | **Disputed**. The narration says "accounts differ"; the scene is tagged DRAMATIZED RECONSTRUCTION and shows a generic service room | S, H |
| His motive: returning the painting to Italy, believing Napoleon had taken it | **His belief, presented as his belief**. The narration says "mistakenly"; Leonardo brought it to France himself. The on-screen wording follows the narration | S |
| Crowds came to see the empty wall when the Louvre reopened | Documented | S, E |
| Apollinaire was arrested and briefly held; Picasso was questioned; both were cleared | Documented. **Neither is shown taking, handling or possessing the Mona Lisa.** The link was the statuettes taken by Géry Pieret, which the narration describes without naming him | H, E |
| The painting was kept in his Paris room in a trunk with a false bottom | Reported ("reportedly" in the narration); the trunk is a reconstruction | S, H |
| Police questioned him in 1911 and did not find it | Documented | S |
| December 1913: he contacted the Florence dealer Alfredo Geri under the name "Leonardo"; Geri brought in Uffizi director Giovanni Poggi; they authenticated it; he was arrested | Documented | S, H, X1 |
| Shown in Italy (Uffizi and others), then returned to the Louvre at the start of January 1914 | Documented | S, X2 |
| Tried in Italy; relatively light sentence | Documented | S, H |
| The painting was already a respected masterpiece before 1911 | Documented. The video never says it was unknown, only that it was not yet a global icon | S |

### Rules the visuals follow
- No invented quotes: no character speaks; there are no speech bubbles and no "quoted" lines on screen.
  The newspaper mastheads with headlines are labelled ILLUSTRATIVE FRONT PAGE, unless an archival front page (X1, X2) is shown with credit.
- Every 3D re-enactment carries a DRAMATIZED RECONSTRUCTION tag. Only the credited photographs below are archival,
  and they are labelled with source and date.
- Picasso and Apollinaire appear only being questioned, waiting or being released, never with the painting.
- Picasso is shown clean-shaven with dark fringe hair, as in 1908–1911 photographs.

## 4. Historical images (Wikimedia Commons, all public domain)
See `public/stories/mona-lisa-theft/historical-photos/CREDITS.md` for each file's source URL, author, date and licence:
- mona-lisa.jpg: Leonardo, Mona Lisa (C2RMF scan). Also the texture of the 3D painting, so the painting is never redrawn.
- empty-wall-1911.jpg: the empty wall with its four hooks, 1911 (Century Magazine, 1914).
- excelsior-peruggia.jpg: *Excelsior*, 14 Dec 1913.
- excelsior-1914.jpg: *Excelsior*, 1 Jan 1914.
- peruggia.jpg: Peruggia's police identification photograph (1909).
- picasso-1908.jpg: Picasso, 1908.
- wall-raphael-castiglione.jpg, wall-titian-concert.jpg, wall-raphael-michael.jpg and wall-titian-toilette.jpg: other Louvre paintings
  hung in the reconstructed Salon Carré.

## 5. Original 3D artwork
All characters, environments and props are procedural 3D models built in code (Three.js / React Three Fiber,
`src/library/three/`). They are stylised reconstructions, not likenesses made from scans. Character looks follow period
photographs (Peruggia's ID photo for his build and moustache, Picasso c. 1908).

## 6. Audio
- Narration: the supplied voiceover (unchanged).
- Music (3 score tracks) and sound effects: generated for this video with the ElevenLabs Music and Sound Effects APIs
  (prompts in `audio-prompts.json`; some SFX are reused from this studio's earlier generated library).
