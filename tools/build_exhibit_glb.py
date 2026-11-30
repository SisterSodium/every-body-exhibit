# Builds the exhibit's GLB from a folder of per-structure OBJ meshes plus manifest.csv
# (columns: file, system, structure, source, status, faces, layer, organ, part_of).
#   python tools/build_exhibit_glb.py <mesh folder> <output.glb> [--open]
# --open  keeps only openly licensed layers (our CT-derived parts and the Human Reference Atlas organs)
#         and corrects the left-right mirroring of the source meshes, so the file is anatomically right-handed.
# Needs: Python 3.10+, numpy, trimesh.
import os, sys, csv, json
import numpy as np, trimesh
from trimesh.visual.material import PBRMaterial
from trimesh.visual import TextureVisuals
SRC, DST = sys.argv[1], sys.argv[2]; OPEN = '--open' in sys.argv
SYSCOL = {'skin': (1.00, 0.86, 0.78), 'muscular': (0.95, 0.40, 0.50), 'respiratory': (0.30, 0.80, 1.00), 'digestive': (1.00, 0.60, 0.20), 'urinary': (1.00, 0.95, 0.40),
          'genital': (1.00, 0.40, 0.75), 'lymphoid': (0.35, 1.00, 0.50), 'endocrine': (0.95, 0.35, 1.00), 'nervous_central': (0.70, 0.40, 1.00),
          'nervous_peripheral': (1.00, 0.82, 0.25), 'sense_organs': (0.30, 0.95, 0.95), 'skeletal': (0.85, 0.92, 1.00), 'cardiovascular': (1.00, 0.12, 0.20), 'other': (0.7, 0.7, 0.7)}
ORDER = ['skin', 'skeletal', 'muscular', 'endocrine', 'genital', 'lymphoid', 'urinary', 'digestive', 'respiratory', 'sense_organs', 'nervous_central', 'cardiovascular', 'nervous_peripheral']
SHELL_ALPHA = {'skin': 0.18, 'ref_muscle': 0.25, 'skeleton_ct_full': 0.35}
rows = list(csv.DictReader(open(os.path.join(SRC, 'manifest.csv'), newline='')))
if OPEN: rows = [r for r in rows if r['layer'] in ('scan_derived', 'hra_reviewed')]
rows.sort(key=lambda r: (ORDER.index(r['system']) if r['system'] in ORDER else 99, r['structure']))
scene = trimesh.Scene(); faces = 0; centres = {}
for s in ORDER:
    if any(r['system'] == s for r in rows): scene.graph.update(frame_to='system_' + s, frame_from=scene.graph.base_frame, matrix=np.eye(4))
for r in rows:
    name = (r['system'] + '__' + r['structure']).replace('-', '_')
    m = trimesh.load(os.path.join(SRC, r['file']), force='mesh', process=False)
    if OPEN:
        v = m.vertices.copy(); v[:, 0] *= -1.0; m = trimesh.Trimesh(v, m.faces[:, ::-1].copy(), process=False)
    a = SHELL_ALPHA.get(r['structure'], 1.0); rgb = SYSCOL.get(r['system'], SYSCOL['other'])
    m.visual = TextureVisuals(material=PBRMaterial(name=name + '_mat', baseColorFactor=[int(round(c * 255)) for c in rgb] + [int(round(a * 255))],
                                                   metallicFactor=0.0, roughnessFactor=0.75, doubleSided=True, alphaMode='BLEND' if a < 1 else 'OPAQUE'))
    _ = m.vertex_normals
    meta = {k: r[k] for k in ('system', 'structure', 'source', 'status', 'layer', 'organ', 'part_of')}; meta['faces'] = len(m.faces); meta['mirror_corrected'] = OPEN
    m.metadata = dict(meta)
    scene.add_geometry(m, node_name=name, geom_name=name, parent_node_name='system_' + r['system'], metadata=meta)
    faces += len(m.faces); centres[name] = (m.bounds[0] + m.bounds[1]) / 2
os.makedirs(os.path.dirname(os.path.abspath(DST)), exist_ok=True)
with open(DST, 'wb') as f: f.write(scene.export(file_type='glb', include_normals=True))
from collections import Counter
print(json.dumps({'file': os.path.basename(DST), 'structures': len(rows), 'by_layer': dict(Counter(r['layer'] for r in rows)), 'faces': faces, 'MB': round(os.path.getsize(DST) / 1e6, 1)}))
if OPEN:
    with open(os.path.join(os.path.dirname(os.path.abspath(DST)), 'manifest.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, fieldnames=['structure', 'system', 'layer', 'organ', 'part_of', 'source', 'status', 'faces'], extrasaction='ignore'); w.writeheader(); w.writerows(rows)
    # handedness check: front is where the sternum is relative to the spine; her right must be front x up
    front = np.array([0, 0, -1.0]) if centres['skeletal__sternum'][2] < centres['skeletal__vertebrae_T6'][2] else np.array([0, 0, 1.0])
    right = np.cross(front, np.array([0, 1.0, 0]))
    kl = [c for n, c in centres.items() if 'cortex_of_kidney_l' in n][0]; lv = np.mean([c for n, c in centres.items() if 'lobe_of_liver' in n or 'liver' in n and 'hra' in n], axis=0)
    print('left kidney on her', 'LEFT' if np.dot(kl, right) < 0 else 'RIGHT', '| liver on her', 'RIGHT' if np.dot(lv, right) > 0 else 'LEFT')
    assert np.dot(kl, right) < 0 and np.dot(lv, right) > 0, 'handedness check failed'
