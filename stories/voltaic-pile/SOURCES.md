# Sources & attribution manifest: "The Invention That Changed the World"

## 1. Narration
The narration is the supplied voiceover (`public/stories/voltaic-pile/voiceover/voiceover.mp3`, also at
`public/audio/voltaic-pile-voiceover.mp3`; 76.35 s of speech, reel 78.75 s with a 2.4 s tail). It was transcribed only
for word timings (ElevenLabs Scribe → `captions/stt-raw.json`); it was never re-voiced, cut, sped up or edited.
It plays at its original level (dual-mono stereo copy `voiceover-stereo.wav`, gain 1.000 in the mix).
Caption text follows `stories/voltaic-pile/story.json` word for word.

**Length:** the recording runs 76.35 s, longer than the 35–55 s target. Per the brief the full narration is kept.

**Before the reveal:** no name, no "electricity", no battery, no copper or zinc, no wires and no sparks appear on
screen before Scene 5. The covered experiment is only seen under linen; the stacked discs in Scene 3 are plain
grey, blurred and framed tight. The *spoken* line "or a momentary spark." (Scene 4) appears in the captions
because it is part of the recording; it is matched by a soft gold glow, not a spark.

## 2. Factual claims, and how the video handles them

| Claim (narration or on-screen) | Status | Reference |
|---|---|---|
| "More than 200 years ago" / "THE LATE 1700s." scientists studied puzzling electrical effects (rubbed amber attracting light objects; Galvani's "animal electricity", 1780s–1791) | Documented; dramatised without naming them before the reveal | https://www.britannica.com/biography/Alessandro-Volta · https://www.britannica.com/biography/Luigi-Galvani |
| Volta noticed effects depending on the materials in contact and arranged them in a repeating order | Documented (his work on contact between dissimilar metals, following Galvani) | https://www.britannica.com/biography/Alessandro-Volta |
| "ALESSANDRO VOLTA", "ITALIAN PHYSICIST · 1745–1827" | Documented | https://www.britannica.com/biography/Alessandro-Volta |
| "In 1800, he introduced the voltaic pile" / "1800" | Documented: letter to Joseph Banks dated 20 March 1800, published in *Philosophical Transactions of the Royal Society* vol. 90 (1800), pp. 403–431 | https://doi.org/10.1098/rstl.1800.0018 |
| Construction: alternating copper (or silver) and zinc discs separated by cloth or card soaked in brine | Documented (the reconstruction labels ZINC · COPPER · BRINE-SOAKED CLOTH) | https://www.britannica.com/technology/voltaic-pile · https://doi.org/10.1098/rstl.1800.0018 |
| "widely recognized as the first true electric battery" / "THE FIRST TRUE ELECTRIC BATTERY" | Standard characterisation (first device to give a continuous electric current) | https://www.britannica.com/technology/voltaic-pile · https://ethw.org/Alessandro_Volta |
| "It produced a continuous flow of electric current" | Documented | as above |
| Volta did **not** invent electricity; static electricity and Leyden jars were known before him | Context: nothing on screen claims otherwise | https://www.britannica.com/science/electricity |
| Modern batteries came later | Context: the impact montage shows later technology only as what followed; no modern battery is shown as Volta's | — |
| Impact montage: telegraph → telephone → computing → today; "a world powered by discovery" | General context / evaluative | — |

No quotations are attributed to anyone. Notebook lines ("What draws them?", "Trial I / II / III", "Again.") are
generic dramatised notes, labelled ARTISTIC RECREATION.

## 3. Images

| On screen | File | Source & licence | Label |
|---|---|---|---|
| Scene 5 A: Volta portrait | `historical-photos/volta-bonatti-1837.jpg` | Gaetano Bonatti, engraving, *Iconografia italiana degli uomini e delle donne celebri* (1837). Public domain; scan CC0 (Biblioteca comunale di Trento) via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Alessandro_Volta._Gaetano_Bonatti_inc.jpg | ARCHIVAL · ENGRAVING, 1837 + credit line |
| Scene 5 B: a voltaic pile on display | `historical-photos/pile-tempio-voltiano.jpg` | Photo GuidoB, 2005, **CC BY-SA 3.0**, via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:VoltaBattery.JPG | MUSEUM PHOTO · TEMPIO VOLTIANO + on-screen credit "On display at the Tempio Voltiano, Como · Photo: GuidoB, 2005 · CC BY-SA 3.0 · via Wikimedia Commons" |

The museum photo is not claimed to show Volta's original: many objects at the Tempio Voltiano are reconstructions
(much of the original collection was lost in a fire in 1899). Full licence details: `public/stories/voltaic-pile/historical-photos/CREDITS.md`.

Everything else is drawn (SVG): the laboratory, the anonymous scientist (a rim-lit silhouette, never a likeness),
hands, amber and paper, the covered object, the pile reconstruction (labelled ARTISTIC RECREATION ·
RECONSTRUCTION), the 19th-century instruments, the telegraph, telephone, computers and the city.

## 4. Audio
Sound effects and music were generated with ElevenLabs (prompts in `audio-prompts.json`). No electrical sound is
used before the reveal; the first electric hum arrives with the current in Scene 5. Mix: house standard
(voiceover at its original level; effects and music under it, every phrase ≥ 8 dB clear; final check: worst
phrase 8.7 dB, median 10.7 dB, peak −4.5 dBFS, no clipping).
