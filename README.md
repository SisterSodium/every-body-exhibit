# The Every Body Exhibit

Open, interactive 3D anatomy for the bodies medicine has underrepresented. The first body is female.

Version 0.3, 2026-11-30. Solara Frequency Foundation, St. Louis.

## What this is

- A 3D female body you can turn, open up and click through in a web browser.
- 550 separate, clickable structures of one real body: the female donor of the Visible Human Project.
- A learning card for every structure: what it is, what it does, how it fits the whole, a did-you-know, and why it matters for medicine.
- A **Research pathway**: every structure carries one question we could not find a settled answer to. Where we found little or no research on how a structure differs in female bodies, the card says so plainly. Those are places a research project could begin.
- No outside libraries. One HTML file, four small scripts, one model file, and a tiny Python server.

## What changed in 0.3

Version 0.2 had a visible fault: two sets of leg bones. The reviewed thigh, shin, calf and kneecap bones are modelled standing straight, but in the CT this body's legs angle inward and the feet point down, so the reviewed bones did not sit on the CT skeleton. In 0.3 each reviewed leg bone is rigidly fitted (moved and turned, not scaled or bent) onto the same bone in the CT. After fitting, half of each bone's surface lies within 1.0 to 1.7 mm of the CT bone. The 40 reviewed knee and leg parts move with the bone they sit on, and the feet were cut again at the fitted ankle. The right half of the reviewed pelvis is still a few millimetres off the CT and has not been refitted.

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
| `model/every_body_female_v0.3.glb` | The model: one named, selectable object per structure, metres, Y up, anatomically right-handed |
| `model/manifest.csv` | Layer, source and status of every structure |
| `tools/build_exhibit_glb.py` | How the model file is built from per-structure meshes |
| `GAPS.md`, `tools/gap_audit.py`, `tools/anatomy_checklist.csv` | The gap audit: what is in the model and what is not |
| `tools/check_why.js` | Coverage report for the research-pathway entries |

## Licence

- Code: MIT (`LICENSE`).
- Model and card text: CC BY 4.0 (`LICENSE-MODEL.md`), with the credit lines given there.

## What is missing

`GAPS.md` lists what is in the model and what is not, system by system, against a 153-line checklist: 60 lines are separate objects, 20 are present but merged into a larger object, and 73 are missing. Whole regions are still absent, including most muscles, the nerves, the hormone glands, and much female-specific anatomy (vagina, vulva, clitoris, uterine ligaments, breast tissue, pelvic floor). Re-run it with `python tools/gap_audit.py`.

## The research pathway

Medicine has studied female bodies less. Until 1993, U.S. federally funded clinical research was not required to include female participants. This exhibit tries to show that gap one structure at a time, without exaggerating it.

- 84 entries so far in `why.js`, covering all 550 structures. The heart's chambers, valves and main arteries have their own entries; parts of most other organs still share that organ's entry.
- Each entry is tagged. **Documented difference** means published research describes it. **Open question** means we looked and did not find solid research, which may mean the difference is small or that nobody has looked.
- These are educational notes, not medical advice, and no clinician has reviewed them yet. 18 of the 84 entries have been checked against a published source, and the card links to it. Checking changed three of them (the ACL, lung-cancer and multiple-sclerosis figures were softened to what the studies actually say). The other 66 say "No source attached to this entry yet" on the card. Corrections are welcome.
- Run `node tools/check_why.js . model/manifest.csv` to see coverage.

## Help wanted

Anatomists, medical illustrators, imaging people and students: tell us what is wrong. Open, shareable female scan data and segmentations are especially welcome.

Contact: sistersodium@solarafrequencyfoundation.com
