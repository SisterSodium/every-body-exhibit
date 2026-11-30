# Licence for the model and the learning cards

The 3D model (`model/every_body_female_v0.2.glb`, `model/manifest.csv`) and the learning-card text (`kb.js`) are released under
**Creative Commons Attribution 4.0 International (CC BY 4.0)**: https://creativecommons.org/licenses/by/4.0/

You may copy, change and share them, including commercially, as long as you give credit.

## Credit lines to use

> The Every Body Exhibit, Solara Frequency Foundation (CC BY 4.0).
> Reviewed organs: Human Reference Atlas 3D Reference Object Library v1.2, HuBMAP (CC BY 4.0).
> Derived from the Visible Human Project, courtesy of the U.S. National Library of Medicine.

## Where each part comes from

`model/manifest.csv` lists the layer and source of every structure.

- **470 structures, layer `hra_reviewed`:** from the Human Reference Atlas 3D Reference Object Library v1.2, female (Visible Human female), CC BY 4.0. Changes made here: moved into this model's coordinate frame, split into one object per named part, and simplified to fewer triangles for display. Cite as: Browne, K., Schlehlein, H., Herr II, B. W., Quardokus, E., Bueckle, A., Borner, K. (2022). HuBMAP CCF 3D Reference Object Library. https://humanatlas.io/3d-reference-library
- **80 structures, layer `scan_derived`:** reconstructed by Solara Frequency Foundation from the Visible Human Project female CT data, U.S. National Library of Medicine. Segmented with TotalSegmentator (open-source software, Apache-2.0, `total` task) or taken by CT density threshold and split into connected pieces. NLM asks to be acknowledged and that no endorsement by NLM be implied.
- This release contains **no** ICRP Publication 145 geometry and **no** Z-Anatomy or BodyParts3D geometry.

## Respect

This model exists because a person gave her body to science. Please say so wherever it is shown.

## Not medical

Educational and visual use only. Our own layer has not been reviewed by an anatomist or clinician, and the reviewed organs have been simplified. Not for diagnosis or treatment.
