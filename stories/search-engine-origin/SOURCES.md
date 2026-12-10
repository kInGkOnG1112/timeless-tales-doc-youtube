# Sources & attribution manifest: "The Search Engine That Changed Everything"

## 1. Narration
The narration is the supplied voiceover (`public/stories/search-engine-origin/voiceover/voiceover.mp3`, 88.45 s;
original file `ElevenLabs_2026-12-07T09_52_38_Flint - Deep, Raspy, and Warm_pvc_s50_sim75_v4.mp3`).
The brief named `public/audio/google-origin-voiceover.mp3`. The studio keeps it under the story folder instead,
so no file name gives the subject away. The audio was transcribed only for word timings (ElevenLabs Scribe →
`captions/stt-raw.json`). It was never re-voiced, cut or edited. The transcript matched the script word for word.
Captions come word for word from `story.json`. Video length: 90.85 s (voiceover plus a 2.4 s tail).

## 2. Factual claims, and how the video handles them

| Claim (narration or on-screen) | Status | Reference |
|---|---|---|
| Two university students; the project was developed at Stanford ("Two university students…"; kicker "STANFORD PROJECT") | Documented: "when they were both PhD students at Stanford University" | https://en.wikipedia.org/wiki/History_of_Google |
| Originally known as BackRub ("BACKRUB → GOOGLE", plate "BACKRUB · 1996–1997") | Documented: "Google has its origins in BackRub, a research project started in 1996"; Google: "They called this search engine Backrub." | https://en.wikipedia.org/wiki/History_of_Google · https://about.google/our-story/ |
| Links as signals of importance (Scenes 3–4) | Documented: "PageRank works on the assumption that a page is important if many other important pages link to it." | https://en.wikipedia.org/wiki/PageRank |
| Formula on screen: PR(A) = (1−d) + d (PR(T₁)/C(T₁) + … + PR(Tₙ)/C(Tₙ)) | The form printed in Brin & Page (1998), §2.1.1. The Stanford host refused connections during research, so it was cross-checked against Wikipedia's quotation of "the original paper". | Brin & Page, "The Anatomy of a Large-Scale Hypertextual Web Search Engine" (1998): http://infolab.stanford.edu/~backrub/google.html · https://en.wikipedia.org/wiki/PageRank |
| Became a company (kicker "INCORPORATED 1998") | Documented: "Brin and Page formally incorporated their company, Google, on September 4, 1998". Google's own page says "In August 1998 … Google Inc. was officially born." Both agree on 1998, the only date shown on screen. | https://en.wikipedia.org/wiki/History_of_Google · https://about.google/our-story/ |
| "From a small operation…": early office shown as a converted garage | Documented: "a garage in suburban Menlo Park, California, owned by Susan Wojcicki". The garage in the video is an artistic recreation, not that building. | https://about.google/our-story/ |
| Logo shown from 1997 ("GOOGLE · FROM 1997") | Commons file description: logo used from 15 September 1997 (google.com was registered on that date per Wikipedia) | https://commons.wikimedia.org/wiki/File:Google_logo_(1997-1998).svg |

### Context the video respects (as the brief requires)
- **Not the first search engine.** The narration says "Search engines existed". Scene 2 shows a generic,
  unbranded 1990s search page. AltaVista, Excite and Lycos predate Google (Wikipedia, History of Google;
  PageRank). No competitor is named or shown.
- **Did not invent the internet.** Nothing says so. The web is shown already growing before the idea.
- **PageRank is not the only ranking factor.** The kicker reads "LINKS AS ONE SIGNAL OF IMPORTANCE". The ranked
  list is tagged "ILLUSTRATIVE RANKING". Google: "Relevancy is determined by hundreds of factors"
  (https://developers.google.com/search/docs/fundamentals/how-search-works). Wikipedia: "PageRank is not the
  only algorithm used by Google to order search results".
- **No invented quotations or conversations.** The students never speak. The monitors show greeked pages or
  generic pseudo-code ("crawl pages", "score(links in)") that is labelled illustrative, not the original source.
- **No invented statistics.** No user counts, result counts or speeds appear on screen.
- **Name hidden until Scene 6.** Scenes 1–5 show no wordmark, logo, founder likeness, or the words "Google" or
  "Stanford". The four-colour palette appears only as glints in Scene 5. The first name, logo and photo appear
  at 66.90 s ("Google."), inside the reveal scene (which starts at 65.39 s). The thumbnail carries no name, logo or faces.

## 3. Images: archival vs recreation
Every image file, its author and licence are in `public/stories/search-engine-origin/historical-photos/CREDITS.md`.

| Image | Where | Licence | On-screen label |
|---|---|---|---|
| Larry Page & Sergey Brin, Sept 2003 (`Google page brin.jpg`), by **Ehud Kenan** | Scene 6 | **CC BY 2.0**, https://creativecommons.org/licenses/by/2.0. Credited on screen while visible: "Photo: Ehud Kenan, 2003 · CC BY 2.0 · via Wikimedia Commons". Shown in full colour, crop/pan only. | ARCHIVAL · PHOTO, 2003 |
| BackRub logo (1996–97) | Scene 6 | Public domain (Commons, PD-textlogo) | ARCHIVAL · LOGOS |
| Google logo 1997 and 1998 | Scene 6 | Public domain (Commons) | ARCHIVAL · LOGO, 1998 |
| Google main page, 1998 (screenshot of the archived page) | Scene 6 | Public domain (Commons); origin https://web.archive.org/web/19981202230410/http://www.google.com/ | ARCHIVAL · HOMEPAGE, 1998 |
| Google logo 2015 | Scene 6, "today" page | Public domain (Commons) | TODAY · ARTISTIC RECREATION (LOGO: ARCHIVAL) |

The photo is from 2003, a few years after the founding. It is labelled with its year and is not presented as a 1998 image.

Everything else is original stylised vector art made for this video and tagged **ARTISTIC RECREATION**. That
covers the 1990s lab, the campus (inspired by 1990s California campuses, not a specific building), the
student silhouettes (anonymous, no likeness), the garage office, browser windows, search interfaces, link
graphs, servers, service icons, maps and the modern users. Browsers and interfaces carry no product names.
The "ARTISTIC RECREATION" corner tags mark the recreated environments and interfaces. Logos stay unaltered
(no recolouring); trademarks belong to their owners and are shown only to tell this history.

## 4. Audio
- Voiceover: supplied (see §1).
- Sound effects and score: generated for this project with the ElevenLabs Sound Effects and Music APIs from the
  prompts in `audio-prompts.json` (`public/stories/search-engine-origin/{sound-effects,music}/`). No third-party
  recordings are used.
