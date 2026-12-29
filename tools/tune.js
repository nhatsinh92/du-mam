// node tools/tune.js 1-1 1-2 ... [--write]  (không --write thì chỉ in báo cáo)  — chỉnh nhịp khách & mốc sao bằng bot, ghi src/balance.js
const { fork } = require('child_process'), fs = require('fs'), path = require('path');
const { DM, maps, play } = require('./run.js'); const OUT = path.join(__dirname, '../src/balance.js');
const med = a => { const b = a.slice().sort((x, y) => x - y); return b[b.length >> 1]; };
function trial(map, n, skill, load, seeds) { const sc = [], left = [], sv = []; for (const s of seeds) { const o = DM.create(map, { players: Array.from({ length: n }, () => ({ bot: 1 })), seed: s * 7919, pre: 0 }); o.load = load; const B = new DM.Brain(o); while (!o.S.over) DM.step(o, o.S.P.map((p, i) => B.input(i, skill))); sc.push(o.S.score); left.push(o.S.left); sv.push(o.S.served); } return { sc: med(sc), left: left.reduce((a, b) => a + b, 0) / seeds.length, served: med(sv), all: sc }; }
function tuneOne(map, n) {
  const seeds = [1, 2, 3, 4, 5]; let best = .3, res = null; const L = [.3, .4, .5, .6, .7, .8, .9, 1, 1.12, 1.25, 1.4, 1.6, 1.8]; const tab = [];
  // tải bão hoà = tải mà bot giỏi có điểm cao nhất trước khi khách bỏ đi nhiều
  for (const l of L) { const r = trial(map, n, 'gioi', l, seeds); tab.push([l, r.sc, r.left, r.served]); if (r.left > Math.max(1.2, r.served * .12) && l > .4) break; best = l; }
  const D = map.diff || .72; const load = +(Math.max(.22, best * D)).toFixed(2); const S20 = [11, 12, 13, 14, 15, 16, 17, 18, 19]; const g = trial(map, n, 'gioi', load, S20), t = trial(map, n, 'thuong', load, S20), v = trial(map, n, 'vung', load, S20);
  const r5 = x => Math.max(5, Math.round(x / 5) * 5); const P = g.sc; return { load, sat: best, stars: [r5(P * .38), r5(P * .64), r5(P * .88)], P, th: t.sc, vu: v.sc, left: g.left, tl: t.left, vl: v.left, served: g.served, spread: [Math.min(...g.all), Math.max(...g.all)] };
}
if (process.send) { process.on('message', ({ id, n }) => { process.send({ id, n, r: tuneOne(maps[id], n) }); }); }
else {
  const args = process.argv.slice(2).filter(a => !a.startsWith('--')), WRITE = process.argv.includes('--write'); const all = []; DM.WORLDS.filter(w => (w.id !== 'test' || process.argv.includes('t'))).forEach(w => w.maps.forEach(m => { if ((!args.length && WRITE) || args.some(a => m.id === a || m.id.startsWith(a + '-'))) all.push(m); }));
  const jobs = []; all.forEach(m => [1, 2, 3, 4].forEach(n => jobs.push({ id: m.id, n }))); const res = {}; let live = 0; const total = jobs.length; let done = 0;
  const fin = () => { let bal = {}; try { require(OUT); bal = DM.BALANCE || {}; } catch (e) { } const keep = {}; DM.WORLDS.forEach(w => w.maps.forEach(m => { if (res[m.id]) keep[m.id] = { load: res[m.id].map(r => r.load), stars: res[m.id].map(r => r.stars) }; else if (bal[m.id]) keep[m.id] = bal[m.id]; })); if (WRITE) fs.writeFileSync(OUT, `/* Sinh tự động bởi tools/tune.js — nhịp khách & mốc sao cho 1-4 người */\n(function (r) { const DM = r.DM = r.DM || {}; DM.BALANCE = {\n${Object.keys(keep).map(k => `"${k}":${JSON.stringify(keep[k])}`).join(',\n')}\n}; if (typeof module !== 'undefined') module.exports = DM; })(typeof window !== 'undefined' ? window : globalThis);\n`);
    all.forEach(m => { console.log('\n' + m.id + ' ' + m.name); res[m.id].forEach((r, i) => console.log(`  ${i + 1}ng tải ${r.load} (bão hoà ${r.sat}) sao ${r.stars.join('/')} | giỏi ${r.P} [${r.spread}] bỏ ${r.left.toFixed(1)} | thường ${r.th} (${stars(r, r.th)}★) bỏ ${r.tl.toFixed(1)} | vụng ${r.vu} (${stars(r, r.vu)}★) bỏ ${r.vl.toFixed(1)} | ${r.served} món${r.served < 4 + i * 2 ? '  <<< ÍT MÓN' : ''}${r.left > 2 ? '  <<< BỎ NHIỀU' : ''}`)); }); process.exit(0); };
  const stars = (r, s) => r.stars.filter(x => s >= x).length; if (!jobs.length) { console.log('không có map'); process.exit(1); }
  for (let k = 0; k < Math.min(4, jobs.length); k++) { const c = fork(__filename); live++; const next = () => { const j = jobs.shift(); if (!j) { c.kill(); if (--live === 0) fin(); return; } c.send(j); }; c.on('message', ({ id, n, r }) => { (res[id] = res[id] || [])[n - 1] = r; done++; if (done % 20 === 0) process.stderr.write(`${done}/${total}\n`); next(); }); next(); }
}
