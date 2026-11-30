// Film mode for The Every Body Exhibit: renders a scripted 1920x1080, 30 fps walkthrough frame by frame
// and posts each frame to the server (shots/film_<take>/f_00000.jpg). Start it with the command {"film":{"take":"a"}}.
// {"film":{"take":"test","only":[60,300]}} renders just those frame numbers, for checking before a full run.
window.film = async function (o) {
  if (window.FILMING) return; window.FILMING = true;
  const W = 1920, H = 1080, FPS = 30, DUR = 52, take = (o && o.take) || 'a';
  cv.width = W; cv.height = H;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const g = oc.getContext('2d');
  const NERV = 'nervous_peripheral__ref_peripheral_nerves', PI = Math.PI;
  S.scanOnly = true; S.allow = new Set([NERV]); S.pulse = true; S.isolate = false; S.pitch = .05; S.xray = .35; S.spin = false;
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), lerp = (a, b, k) => a + (b - a) * k, l3 = (a, b, k) => [0, 1, 2].map(i => lerp(a[i], b[i], k));
  const HOME = [0, .87, 0], heart = byName['skeletal__skull'], liver = byName['urinary__kidney_left'] || parts.find(p => /outer_cortex_of_kidney_l/.test(p.name)) || parts.find(p => /kidney/.test(p.name));
  const sys = list => { for (const s of ORDER) S.sysOn[s] = list.includes(s) };
  const BODY = ORDER.filter(s => s !== 'nervous_peripheral');
  const off = (c, yaw, dist, k) => { const z = [Math.sin(yaw), 0, Math.cos(yaw)], x = norm(cross([0, 1, 0], z)); return [c[0] + x[0] * dist * k, c[1], c[2] + x[2] * dist * k] };
  const band = (t, a, b) => ease((t - a) / .6) * (1 - ease((t - (b - .6)) / .6));
  const hT = off(heart.center, PI + .35, .95, .27), lT = off(liver.center, PI - .25, 1.05, .27);
  function at(t) {
    const ov = {}; S.select = null; S.pitch = .05; S.xray = .35; S.scanOnly = true; S.isolate = false;   // re-set every frame so a mouse drag in the window cannot disturb the take
    if (t < 5) { S.mode = 'glow'; sys(BODY); S.yaw = PI - .7 + t * .2; S.dist = 3; S.target = off(HOME, S.yaw, 3, -.2); ov.title = band(t, .4, 5) }
    else if (t < 13) { S.mode = 'glow'; sys(BODY); S.yaw = PI + .3 + (t - 5) / 8 * 2 * PI; S.dist = 3; S.target = l3(off(HOME, S.yaw, 3, -.2), HOME, ease((t - 5) / 1.5)); ov.cap = ['Hundreds of structures from one real body, each one its own object', band(t, 5, 13)] }
    else if (t < 21) { S.mode = 'solid'; S.yaw = PI + .3 - ease((t - 13) / 8) * .6; S.dist = 3; S.target = HOME;
      sys(['skin', 'skeletal'].concat(t >= 15 ? ['cardiovascular'] : [], t >= 17 ? ['respiratory', 'digestive', 'urinary', 'lymphoid'] : [], t >= 19 ? ['muscular', 'nervous_central'] : []));
      ov.cap = ['Body systems switch on and off', band(t, 13, 21)] }
    else if (t < 30) { S.mode = 'solid'; sys(['skin', 'skeletal', 'nervous_central']); const k = ease((t - 21) / 2);
      S.yaw = lerp(PI - .3, PI + .35, k) + Math.max(0, t - 23) * .04; S.dist = lerp(3, .95, k); S.target = l3(HOME, hT, k); if (t >= 22) S.select = heart.name;
      ov.card = [heart, ease((t - 23) / .8) * (1 - ease((t - 29.4) / .6))]; ov.cap = ['Pick any part. It lights up and explains itself.', band(t, 21, 30)] }
    else if (t < 38) { S.mode = 'solid'; sys(['skin', 'skeletal', 'urinary', 'cardiovascular']); const k = ease((t - 30) / 2);
      S.yaw = lerp(PI + .63, PI - .25, k) - Math.max(0, t - 32) * .04; S.dist = lerp(.95, 1.05, k); S.target = l3(hT, lT, k); if (t >= 31) S.select = liver.name;
      ov.card = [liver, ease((t - 31.6) / .8) * (1 - ease((t - 37.4) / .6))]; ov.cap = ['Every structure has its own learning card', band(t, 30, 38)] }
    else if (t < 45) { S.mode = 'glow'; sys(['skin', 'skeletal', 'nervous_central', 'nervous_peripheral']); const k = ease((t - 38) / 2);
      S.yaw = PI - .49 + (t - 38) * .45; S.dist = lerp(1.05, 3, k); S.target = l3(lT, HOME, k); ov.cap = ['Layers stack. Here: the nervous system.', band(t, 38.6, 45)] }
    else { S.mode = 'glow'; sys(ORDER); S.yaw = PI - .49 + 7 * .45 + (t - 45) * .25; S.dist = 3; S.target = HOME; ov.dim = ease((t - 45) / 1.2) * .74; ov.end = ease((t - 45.6) / 1) }
    ov.fade = Math.min(ease(t / .7), 1 - ease((t - (DUR - .9)) / .9));
    return ov;
  }
  const F = (px, w) => (w || 400) + ' ' + px + 'px "Segoe UI", system-ui, sans-serif';
  function wrap(text, maxW) { const out = []; let line = ''; for (const w of text.split(' ')) { const tr = line ? line + ' ' + w : w; if (g.measureText(tr).width > maxW && line) { out.push(line); line = w } else line = tr } if (line) out.push(line); return out }
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath() }
  function overlay(ov) {
    g.textBaseline = 'alphabetic';
    if (ov.dim) { g.fillStyle = 'rgba(7,6,11,' + ov.dim + ')'; g.fillRect(0, 0, W, H) }
    if (ov.title) { g.globalAlpha = ov.title; g.textAlign = 'center'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 24;
      g.fillStyle = '#fff'; g.font = F(88, 600); g.fillText('The Every Body', 640, 420); g.fillText('Exhibit', 640, 524);
      g.fillStyle = '#efe6ee'; g.font = F(38); g.fillText('An open, interactive 3D model', 640, 620); g.fillText('of the female body', 640, 672);
      g.fillStyle = '#ff8cc0'; g.font = F(32, 500); g.fillText('Solara Frequency Foundation  ·  St. Louis', 640, 760); g.shadowBlur = 0; g.globalAlpha = 1 }
    if (ov.cap && ov.cap[1] > 0) { g.globalAlpha = ov.cap[1]; g.textAlign = 'center'; g.font = F(40, 500); const tw = g.measureText(ov.cap[0]).width;
      g.fillStyle = 'rgba(12,9,17,.78)'; rr(W / 2 - tw / 2 - 34, 958, tw + 68, 74, 37); g.fill(); g.fillStyle = '#fff'; g.fillText(ov.cap[0], W / 2, 1008); g.globalAlpha = 1 }
    if (ov.card && ov.card[1] > 0) { const p = ov.card[0], k = kbFor(p.organ || p.structure), x = 1170, w = 680, pad = 36; g.globalAlpha = ov.card[1]; g.textAlign = 'left';
      g.font = F(28); const secs = [['WHAT IT IS', k.what], ['WHAT IT DOES', k.does], ['HOW IT FITS THE WHOLE', k.fits], ['DID YOU KNOW', k.fact], ['WHY IT MATTERS FOR MEDICINE', whyFor(p.system)]].map(s => [s[0], wrap(s[1], w - 2 * pad)]);
      const h = 150 + secs.reduce((a, s) => a + 50 + s[1].length * 38, 0) + 20, y = Math.max(60, (940 - h) / 2 + 20);
      g.shadowColor = 'rgba(255,140,192,.45)'; g.shadowBlur = 40; g.fillStyle = 'rgba(18,14,24,.94)'; rr(x, y, w, h, 22); g.fill(); g.shadowBlur = 0; g.strokeStyle = '#ff8cc0'; g.lineWidth = 2; g.stroke();
      let cy = y + 70; g.fillStyle = '#fff'; g.font = F(48, 600); const nm = pretty(p).replace(/\b\w/g, c => c.toUpperCase()); g.fillText(nm, x + pad, cy);
      cy += 26; g.font = F(22, 600); const b = p.layer === 'hra_reviewed' ? 'Expert-reviewed model (Human Reference Atlas)' : 'From the CT scan', bw = g.measureText(b).width; g.fillStyle = '#1f4a35'; rr(x + pad, cy, bw + 32, 38, 19); g.fill(); g.fillStyle = '#9df5c4'; g.fillText(b, x + pad + 16, cy + 27); cy += 54;
      for (const s of secs) { cy += 40; g.fillStyle = '#ff8cc0'; g.font = F(20, 700); g.fillText(s[0], x + pad, cy); g.fillStyle = '#efe6ee'; g.font = F(28); for (const ln of s[1]) { cy += 38; g.fillText(ln, x + pad, cy) } cy += 10 }
      g.globalAlpha = 1 }
    if (ov.end) { g.globalAlpha = ov.end; g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = F(66, 600); g.fillText('This is the first body in the exhibit.', W / 2, 300);
      g.font = F(38); g.fillStyle = '#efe6ee'; g.fillText('We are building interactive 3D anatomy for the bodies', W / 2, 410); g.fillText('medicine has underrepresented, starting with the female body.', W / 2, 464);
      g.fillText('No anatomist has reviewed our assembly yet. We would love your eyes on it.', W / 2, 570);
      g.fillStyle = '#ff8cc0'; g.font = F(36, 600); g.fillText('Sarah Runge  ·  Solara Frequency Foundation  ·  St. Louis', W / 2, 720);
      g.fillStyle = '#efe6ee'; g.font = F(30); g.fillText('sistersodium@solarafrequencyfoundation.com', W / 2, 776);
      g.fillStyle = '#9a8aa0'; g.font = F(21); g.fillText('CT data: Visible Human Project, courtesy of the U.S. National Library of Medicine.  Organs: Human Reference Atlas, HuBMAP, CC BY 4.0.', W / 2, 980);
      g.fillText('Educational model. Not for clinical use.', W / 2, 1012); g.globalAlpha = 1 }
    if (ov.fade < 1) { g.fillStyle = 'rgba(0,0,0,' + (1 - Math.max(0, ov.fade)) + ')'; g.fillRect(0, 0, W, H) }
  }
  const list = (o && o.only) || Array.from({ length: DUR * FPS }, (_, i) => i);
  for (const i of list) { const t = i / FPS, ov = at(t); draw(t, false); g.drawImage(cv, 0, 0); overlay(ov);
    const blob = await new Promise(r => oc.toBlob(r, 'image/jpeg', .92)); await fetch('/frame?take=' + take + '&i=' + i, { method: 'POST', body: blob }) }
  await fetch('/frame?take=' + take + 'done&i=' + list.length, { method: 'POST', body: new Blob(['done']) });
  location.reload();
};
