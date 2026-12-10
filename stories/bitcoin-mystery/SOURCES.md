# Sources & attribution manifest: "The Person Who Created Billions... Then Disappeared"

## 1. Narration
The narration is the supplied voiceover (`public/stories/bitcoin-mystery/voiceover/voiceover.mp3`, 90.67 s;
original file `ElevenLabs_2026-12-07T06_04_25_Flint - Deep, Raspy, and Warm_pvc_s50_sim75_v4.mp3`).
It was transcribed only for word timings (ElevenLabs Scribe → `captions/stt-raw.json`); it was never
re-voiced, cut or edited. The transcript matched the written script word for word. Caption text comes word
for word from `stories/bitcoin-mystery/story.json`.

## 2. Factual claims, and how the video handles them

| Claim (narration or on-screen) | Status | Reference |
|---|---|---|
| A proposal circulated online in 2008; the white paper "Bitcoin: A Peer-to-Peer Electronic Cash System" was published under the name Satoshi Nakamoto (reveal kicker "THE NAME ON THE 2008 WHITE PAPER") | Documented: announced on the Cryptography mailing list, Fri 31 Oct 2008, sender "Satoshi Nakamoto": "I've been working on a new electronic cash system that's fully peer-to-peer, with no trusted third party." | metzdowd.com Cryptography list, "Bitcoin P2P e-cash paper": https://www.metzdowd.com/pipermail/cryptography/2008-October/014810.html · paper: https://bitcoin.org/bitcoin.pdf |
| Value over the internet without a central bank or single controlling institution | Documented: the abstract describes payments "without the burdens of going through a financial institution" | Same announcement / white paper abstract |
| "2009", "the system went live", kicker "NETWORK LAUNCHED · JANUARY 2009" | Documented: "On 3 January 2009, the bitcoin network was created when Nakamoto mined the starting block of the chain"; version 0.1 released 9 January 2009 | Wikipedia, "Bitcoin": https://en.wikipedia.org/wiki/Bitcoin |
| Cryptography and a shared digital ledger; computers across a network maintain it | Documented: "Each node maintains an independent copy of a public distributed ledger of transactions", "without central oversight"; the paper's network "timestamps transactions by hashing them into an ongoing chain of hash-based proof-of-work" | Wikipedia, "Bitcoin" (above); white paper abstract |
| The creator communicated online, contributed to the early project, then stopped | Documented: Nakamoto "was active in the development of bitcoin until December 2010"; in 2011 told co-developer Mike Hearn they had "moved on to other things" and "was never heard from again"; 500+ forum posts | Wikipedia, "Satoshi Nakamoto": https://en.wikipedia.org/wiki/Satoshi_Nakamoto |
| Identity never conclusively established; could be one person or a group ("IDENTITY: UNKNOWN") | Documented: "Nakamoto's true identity is unknown"; described as "the presumed pseudonymous person(s) who developed bitcoin" | Wikipedia, "Satoshi Nakamoto" (above) |
| 2008 financial crisis, loss of trust in institutions | General context | — |

### Context that the on-screen wording respects
- **No identity claims.** No candidate names, photos or likenesses appear. Every person is a generic, faceless
  rim-lit silhouette. The "file card" in Scene 6 shows only the alias; every other field is redacted.
- **No fabricated records.** The messages, forum posts and project notes are generic windows with redacted
  senders and greeked (unreadable) text. No real or invented message is quoted.
- **No fabricated headlines.** Newspapers carry only generic section words (MARKETS, FINANCE, BUSINESS) and
  greeked text; trading screens use made-up labels (INDEX, BANKS…) and illustrative lines, not real data.
- **No causal claim about the crisis.** The video shows 2008 as context; it does not say Bitcoin solved it.
- **No holdings.** The video makes no claim about how much Bitcoin the creator owns.
- **Not investment content.** Nothing on screen encourages buying or investing.
- **Reveal order.** "Satoshi Nakamoto", "Bitcoin" and the ₿ symbol appear only from Scene 6. The thumbnail
  shows the word "Bitcoin" (as the brief's thumbnail text) but no symbol and no name of the creator.
- **"Who is Satoshi Nakamoto?"** The final title card follows the brief's on-screen wording; the narration
  says "Who was…". The caption steps aside under the card.

## 3. Historical images
None. The story uses no archival photos (`photos.json` is empty).

## 4. Original artwork and symbols
All characters, environments and props are original stylised vector illustrations made in code for this video
(`src/library/Finance.tsx`, `src/library/Person.tsx`, `src/library/Digital.tsx`). They depict dramatised,
generic scenes, not documented events, and do not portray any real person.
- **₿ symbol.** Redrawn in code from the public-domain Bitcoin logo. Wikimedia Commons, "File:Bitcoin.svg":
  licence "Public domain" ("It does not meet the threshold of originality"); Commons also notes it may be
  protected as a trademark in some jurisdictions. https://en.wikipedia.org/wiki/File:Bitcoin.svg
- The world map is a generic dot map; arcs are illustrative, not real network data.

## 5. Audio
- Narration: supplied voiceover (unchanged).
- Music and sound effects: generated for this video with the ElevenLabs Music and Sound Effects APIs
  (prompts in `stories/bitcoin-mystery/audio-prompts.json`).
