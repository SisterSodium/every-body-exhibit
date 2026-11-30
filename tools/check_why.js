// node check_why.js <folder with kb.js, why.js> <manifest.csv>  -> coverage of the "why it matters" entries
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = process.argv[2], man = process.argv[3];
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'kb.js'), 'utf8') + '\n' + fs.readFileSync(path.join(dir, 'why.js'), 'utf8') + '\nthis.WHYX=WHYX;this.WHY_MISSING=WHY_MISSING;this.WHY_SRC=WHY_SRC;this.whyX=whyX;this.kbFor=kbFor;', ctx);
const rows = fs.readFileSync(man, 'utf8').trim().split(/\r?\n/); const head = rows.shift().split(',');
const ix = n => head.indexOf(n); const counts = { known: 0, open: 0, sys: 0 }, miss = {}, used = new Set(), nokb = [];
for (const r of rows) { const c = r.match(/("[^"]*"|[^,]*)(,|$)/g).map(x => x.replace(/,$/, '').replace(/^"|"$/g, '')); const p = { structure: c[ix('structure')], organ: c[ix('organ')], system: c[ix('system')] };
  const w = ctx.whyX(p); counts[w.k]++; if (w.key) used.add(ctx.WHYX[w.key]); else miss[p.organ || p.structure] = (miss[p.organ || p.structure] || 0) + 1;
  if (!ctx.kbFor(p.organ || p.structure)) nokb.push(p.structure); }
const uniq = new Set(Object.values(ctx.WHYX)); const texts = [...uniq].map(w => w.t);
console.log('structures', rows.length, JSON.stringify(counts));
console.log('entries written', uniq.size, '| used by this model', used.size, '| duplicate texts', texts.length - new Set(texts).size);
console.log('no entry yet:', JSON.stringify(miss)); console.log('no learning card:', nokb.length);
const bad = [...uniq].filter(w => /\bwom[ae]n\b/i.test(w.t + w.q)); console.log('uses the word woman/women:', bad.length);
console.log('entries with a source attached:', Object.keys(ctx.WHY_SRC).length, 'of', uniq.size);
console.log('female-specific structures listed as missing:', ctx.WHY_MISSING.length, '| with a source:', ctx.WHY_MISSING.filter(w => w.src).length);
