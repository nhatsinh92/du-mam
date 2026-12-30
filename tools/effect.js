// node tools/effect.js 13-2 [n=2] [seeds=24]: điểm bot đổi bao nhiêu khi có từng cơ chế (so với bản bỏ cơ chế đó)
const { maps, play } = require('./run.js'); const [, , ids, n, N] = process.argv, seeds = +N || 24;
const strip = (m, re) => { const f = r => r && r.map(s => s.replace(re, ' ')); return Object.assign({}, m, { over: f(m.over), over2: f(m.over2), mech: (m.mech || []).map(k => k.seq ? Object.assign({}, k, { seq: k.seq.map(s => Object.assign({}, s, s.over ? { over: f(s.over) } : {})) }) : k) }); };
for (const id of ids.split(',')) {
  const m = maps[id], run = q => Array.from({ length: seeds }, (_, i) => play(q, +n || 2, 'thuong', i + 1).S.score), base = run(m), avg = a => a.reduce((x, y) => x + y, 0) / a.length, V = {};
  (m.mech || []).forEach((k, i) => { const key = k.type === 'car' ? k.kind : k.type; if (key !== 'phase' && key !== 'gate') (V[key] = V[key] || []).push(i); });
  const out = []; for (const k in V) out.push([k, Object.assign({}, m, { mech: m.mech.filter((_, i) => !V[k].includes(i)) })]);
  const O = JSON.stringify([m.over, m.mech]); if (/[<>^v]{2}/.test((m.over || []).join('|'))) out.push(['trôi/băng', strip(m, /[<>^v]/g)]); if (/,/.test((m.over || []).join(''))) out.push(['lún/nước', strip(m, /,/g)]); if (/\*/.test(O)) out.push(['trơn', strip(m, /\*/g)]);
  for (const f of ['hot', 'ship', 'glow', 'sync']) if (m[f] && f !== 'ship') out.push([f, Object.assign({}, m, { [f]: 0 })]);
  console.log(id, m.name, 'điểm', avg(base).toFixed(0)); for (const [k, q] of out) { const r = run(q), d = base.map((v, i) => v - r[i]), a = avg(d), se = Math.sqrt(avg(d.map(x => (x - a) ** 2)) / (seeds - 1)), b = avg(r); console.log('   ', k.padEnd(10), (100 * a / b).toFixed(0) + '% ±' + (100 * se / b).toFixed(0)); }
}
