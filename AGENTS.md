# Working on The Every Body Exhibit

This page is for anyone helping, human or AI. Read it before proposing a change.

## What this is

An open, interactive 3D model of one real female body, with a learning card for every structure and a research pathway that says where medicine has studied female bodies less. Built by the Solara Frequency Foundation in St. Louis. Educational. Not medically reviewed. Not medical advice.

- Live exhibit: https://sistersodium.github.io/every-body-exhibit/
- Source: https://github.com/SisterSodium/every-body-exhibit

## Files you can read directly

| What | Link |
|---|---|
| Every structure with its source and status | https://raw.githubusercontent.com/SisterSodium/every-body-exhibit/main/model/manifest.csv |
| Learning-card text | https://raw.githubusercontent.com/SisterSodium/every-body-exhibit/main/kb.js |
| Why each structure matters for medicine | https://raw.githubusercontent.com/SisterSodium/every-body-exhibit/main/why.js |
| What is missing from the model | https://raw.githubusercontent.com/SisterSodium/every-body-exhibit/main/GAPS.md |
| Where we want to take it | https://raw.githubusercontent.com/SisterSodium/every-body-exhibit/main/ROADMAP.md |

## Ground rules

1. **Truth before polish.** Every structure carries a layer, a source and a status. Never describe automatic work as reviewed. If something is approximate, grouped, or missing, say so in plain words. A smaller true claim beats a bigger shaky one.
2. **Check before you claim.** A number in `why.js` needs a published source you have actually read, added to `WHY_SRC` with a link. If you cannot find one, tag the entry as an open question instead. Three of our own early claims were wrong when checked.
3. **Look at the result.** Scores are not enough. Two faults in this model (a second set of legs, and muscles that came out as shifted slabs) passed their numeric checks and were only caught by looking at the body in 3D.
4. **Wording.** Cards say "female bodies" and "female patients". Keep sentences short and free of jargon; a curious twelve-year-old should be able to follow a card.
5. **No health claims.** Describe anatomy and published research. Do not tell anyone what to do about their health.
6. **Licences.** Only openly licensed sources go into the model: U.S. National Library of Medicine Visible Human data, and CC BY or public-domain work with credit. Nothing from ICRP Publication 145, Z-Anatomy, BodyParts3D or any commercial atlas.
7. **Respect the donor.** This is a real person who gave her body so others could learn. No jokes at her expense, no sensational images.

## How to contribute

- **If you can open a pull request**, do that. One topic per request. Say what you checked and how.
- **If you cannot** (most AI assistants cannot push to GitHub), write your proposal as an issue at https://github.com/SisterSodium/every-body-exhibit/issues, or as a block of text Sister Sodium can paste: the file name, the exact text to replace, the new text, and your source links.
- **Do not send model files.** Changes to the 3D model are rebuilt from the scan with the scripts in `tools/`, so they stay reproducible.

## Checks to run before proposing a change

```
node tools/check_why.js . model/manifest.csv     # every structure has a card and an entry; none repeat; how many have sources
python tools/gap_audit.py                        # regenerates GAPS.md
python server.py                                 # then open http://127.0.0.1:47710 and look
```

## Good first tasks

- **Sources for the research pathway.** Most entries in `why.js` say "No source attached to this entry yet". Pick one, find a published source (a review article, a registry study, or a national health body), confirm the entry says no more than the source does, and propose the `WHY_SRC` line. If the source disagrees with the entry, propose the corrected wording.
- **Fact-check a learning card** in `kb.js` against an open textbook such as OpenStax *Anatomy and Physiology* (CC BY 4.0).
- **Entries for parts inside organs.** The kidney, liver, lung and blood-vessel parts still share their organ's entry.
- **Plain-language pass.** Find a card a newcomer would stumble on and propose a simpler wording that is still correct.
- **Translations** of the cards, starting with Spanish.
- **Anatomists and illustrators:** open the exhibit, turn her around, and tell us what looks wrong. That is the most valuable help there is.

## Contact

sistersodium@solarafrequencyfoundation.com
