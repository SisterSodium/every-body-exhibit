# The Every Body Exhibit

Open, interactive 3D anatomy for the bodies medicine has underrepresented. The first body is female.

Version 0.2, 2026-11-29. Solara Frequency Foundation, St. Louis.

## What this is

- A 3D female body you can turn, open up and click through in a web browser.
- 550 separate, clickable structures of one real body: the female donor of the Visible Human Project.
- A learning card for every structure: what it is, what it does, how it fits the whole, a did-you-know, and why it matters for medicine.
- A **Research pathway**: every structure carries one question we could not find a settled answer to. Where we found little or no research on how a structure differs in female bodies, the card says so plainly. Those are places a research project could begin.
- No outside libraries. One HTML file, four small scripts, one model file, and a tiny Python server.

## Run it

1. Install Python 3.10 or newer.
2. Double-click `Start The Every Body Exhibit.bat`, or run `python server.py` and open http://127.0.0.1:47710

## Where the anatomy comes from

Every structure is tagged with its source, and the card shows it.

| Layer | Structures | Source |
|---|---|---|
| Expert-reviewed organs | 470 | **Human Reference Atlas 3D Reference Object Library v1.2** (HuBMAP), CC BY 4.0. Modelled from the Visible Human female by medical illustrators and approved by organ experts. Heart with chambers and valves, lungs and airways, liver, kidneys, ureters, bladder, uterus, ovaries, uterine tubes, pancreas, spleen, thymus, small intestine, spinal cord, eyes, named blood vessels, pelvis, thigh bones, shin bones, calf bones, kneecaps. Simplified here for display. |
| Our own reconstruction | 80 | Built by us from the **Visible Human female CT** (U.S. National Library of Medicine): skin, skull, spine, ribs, collarbones, shoulder blades, upper arms, forearms, hands, feet, ten trunk and hip muscles, brain, food pipe, stomach, duodenum, colon, and a whole-skeleton layer. Automatic and unverified. |

Both layers are the same person, so they fit together. We checked: where both exist, our kidneys, pelvis and spinal cord sit within a few millimetres of the reviewed ones. Our automatic heart, lungs, spleen and bladder did not hold up against them, so the reviewed organs replaced ours.

## What is honest to say about it

- **It stands on other people's open work.** The Human Reference Atlas made the reviewed organs. Z-Anatomy, the AnatomyTOOL Open 3D Model and open-anatomy-3d are open viewers worth knowing. Commercial products such as Complete Anatomy have a full female model.
- **What is different here:** one real female body throughout, with nothing borrowed from a male reference; every card says why the part matters for medicine; and it is built as a public exhibit, with more bodies to follow.
- **It is not complete.** Forearm bones and hand bones are grouped, feet are one piece each, and hands are partial. Still missing: most muscles, the large intestine and brain from the reviewed set, peripheral nerves, breasts, thyroid, adrenals, and real tissue colour.
- **Our own layer has not been reviewed by anyone qualified.** We are asking.

## Files

| File | What it is |
|---|---|
| `index.html` | The exhibit (WebGL2) |
| `kb.js` | Learning-card text |
| `why.js` | Why each structure matters for medicine: one entry per structure, tagged *documented difference* or *open question*, each with a question worth studying |
| `server.py` | Local server and command channel (`POST /state`, `GET /report`) |
| `vr.js` | First, untested WebXR mode |
| `film.js`, `encode_with_blender.py` | Scripted video capture |
| `model/every_body_female_v0.2.glb` | The model: one named, selectable object per structure, metres, Y up, anatomically right-handed |
| `model/manifest.csv` | Layer, source and status of every structure |
| `tools/build_exhibit_glb.py` | How the model file is built from per-structure meshes |

## Licence

- Code: MIT (`LICENSE`).
- Model and card text: CC BY 4.0 (`LICENSE-MODEL.md`), with the credit lines given there.

## The research pathway

Medicine has studied female bodies less. Until 1993, U.S. federally funded clinical research was not required to include female participants. This exhibit tries to show that gap one structure at a time, without exaggerating it.

- 65 entries so far in `why.js`, covering all 550 structures (parts of one organ share that organ's entry for now).
- Each entry is tagged. **Documented difference** means published research describes it. **Open question** means we looked and did not find solid research, which may mean the difference is small or that nobody has looked.
- These are educational notes, not medical advice, and no clinician has reviewed them yet. Most entries do not carry a citation yet. Adding a source to each one is the next job, and corrections are welcome.
- Run `node tools/check_why.js . model/manifest.csv` to see coverage.

## Help wanted

Anatomists, medical illustrators, imaging people and students: tell us what is wrong. Open, shareable female scan data and segmentations are especially welcome.

Contact: sistersodium@solarafrequencyfoundation.com
