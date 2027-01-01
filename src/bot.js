/* Bot phụ bếp: chơi qua đúng input như người (x,y,a,b,d). Dùng làm đồng đội, làm máy chỉnh sao và máy kiểm tra map. */
(function (root) {
  'use strict';
  const DM = root.DM = root.DM || {}; if (typeof require !== 'undefined' && !DM.step) require('./sim.js');
  const { W, H, RECIPES, TRANS, MADE, CRATES, STATIONS, VERB_TILE } = DM;
  const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const SKILL = { vung: { re: .55, slip: .1, dash: 0 }, thuong: { re: .28, slip: .03, dash: 0 }, gioi: { re: .08, slip: 0, dash: 1 } };

  function Brain(G) { this.G = G; this.b = {}; this.claims = {}; this.stamp = ''; }
  Brain.prototype.bot = function (i, skill) { return this.b[i] || (this.b[i] = { i, sk: SKILL[skill || 'thuong'], job: null, wait: .4, a: 0, bb: 0, d: 0, stuck: 0, lx: 0, ly: 0, age: 0, cool: 0 }); };

  // ---- đồ thị đi lại ----
  Brain.prototype.topo = function () {
    const G = this.G, S = G.S, st = S.ph + '|' + S.sw + '|' + S.gates.map(g => g > 0 ? 1 : 0).join('') + '|' + Object.keys(S.cr).filter(c => S.cr[c] < 0).join() + '|' + (G.M.shift ? Math.floor(S.tick / 30 / G.M.shift.period) : 0);
    if (st === this.stamp) return this.tp; this.stamp = st; const n = W * H, walk = new Uint8Array(n), nb = [];
    for (let c = 0; c < n; c++) walk[c] = DM.solid(G, c) && !beat(G, c) ? 0 : 1; // cửa theo nhịp coi như đi được, tới nơi thì chờ
    const gated = {}; G.M.gates.forEach((g, i) => { if (!g.period && !DM.gateOpen(G, i)) g.cells.forEach(([x, y]) => { gated[y * W + x] = i; }); });
    if (!this.lan) { this.lan = new Uint8Array(n); for (const v of G.M.cars) for (let s = 0; s <= v.L; s += .5) { const q = DM.carPoint(v, s), d = DM.cellAt(q.x, q.y); if (d >= 0) this.lan[d] = 1; } } /* làn xe: băng qua thì được, đừng đi dọc hay đứng làm việc giữa làn */
    for (let c = 0; c < n; c++) { const L = []; nb.push(L); if (!walk[c]) continue; const x = c % W, y = c / W | 0, o1 = DM.ONEWAY[DM.over(G, c)], blt = DM.DIRS[DM.over(G, c)];
      for (const [dx, dy] of N4) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const d = Y * W + X; if (!walk[d]) continue; if (o1 && (dx * o1[0] < 0 || dy * o1[1] < 0)) continue; const o2 = DM.ONEWAY[DM.over(G, d)]; if (o2 && (dx * o2[0] < 0 || dy * o2[1] < 0)) continue; let e = d; const pk = DM.portalLink(G, d); if (pk >= 0) e = pk; let w = 1; const jt = G.M.jumpAt[d]; if (jt !== undefined) { e = jt; w = this.padCost || 2; } const b2 = DM.DIRS[DM.over(G, d)]; for (const b of [blt, b2]) if (b) w += -(b[0] * dx + b[1] * dy) * .22 + .08; if (DM.over(G, d) === ',') w += 1 / (G.M.map.slow || .55) - 1; if (this.lan[d]) w += 1; if (G.M.crAt[d]) w += .6; if (G.M.gateAt[d] !== undefined && beat(G, d)) w += DM.solid(G, d) ? 9 : 1.5; L.push([d, e, w]); } }
    // vùng liên thông mạnh xấp xỉ: vùng = tập tới được 2 chiều
    const comp = new Int16Array(n).fill(-1); let k = 0; const reachF = c => { const seen = new Uint8Array(n), q = [c]; seen[c] = 1; while (q.length) { const u = q.pop(); for (const [, v] of nb[u]) if (!seen[v]) { seen[v] = 1; q.push(v); } } return seen; };
    const R = []; for (let c = 0; c < n; c++) if (walk[c] && comp[c] < 0) { const f = reachF(c); comp[c] = k; for (let d = 0; d < n; d++) if (walk[d] && comp[d] < 0 && f[d] && reachF(d)[c]) comp[d] = k; R.push(f); k++; }
    // reach[comp] = tập ô đi tới được (kể cả một chiều)
    const adj = c => { const out = []; const x = c % W, y = c / W | 0; for (const [dx, dy] of N4) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const d = Y * W + X; if (walk[d] && !blockStand(G, d)) out.push(d); } return out; };
    const touch = (kk, c) => kk >= 0 && !!R[kk] && adj(c).some(d => R[kk][d]);
    // quầy chuyền: from vùng a -> vùng b qua ô đặt cell
    const hand = []; for (let c = 0; c < n; c++) { const ch = DM.tile(G, c); if (ch !== '=' && ch !== 'C') continue; const outs = follow(G, c); for (let a = 0; a < k; a++) if (touch(a, c)) for (const o of outs) for (let b = 0; b < k; b++) if (b !== a && touch(b, o) ) hand.push([a, b, c]); }
    const flow = new Uint8Array(n); for (let c = 0; c < n; c++) flow[c] = walk[c] && DM.DIRS[DM.over(G, c)] ? 1 : 0;
    this.tp = { flow, walk, nb, comp, R, k, adj, touch, hand, gated }; this.hops = {}; return this.tp;
  };
  function beat(G, c) { const g = G.M.gateAt[c]; return g !== undefined && !!G.M.gates[g].period; }
  function blockStand(G, c) { if (beat(G, c)) return true; return G.M.jumpAt[c] !== undefined; }
  function follow(G, c) { const out = [c]; const p = G.M.pairs[c]; if (p !== undefined) return [p]; let u = c, g = 0; while (g++ < 40) { const b = DM.DIRS[DM.over(G, u)]; if (!b || DM.tile(G, u) !== '=') break; const v = u + b[0] + b[1] * W; if (!DM.isSlot(DM.tile(G, v)) || out.indexOf(v) >= 0) break; if (DM.tile(G, v) !== '=') break; out.push(v); u = v; } return out.length > 1 ? out.slice(1) : out; }
  /* đồ trên băng chuyền: bám theo đúng món đã nhắm (j.c), rồi chọn ô đón đầu (j.g) mà mình tới kịp trước khi món trôi qua. Bot và phần chạm dùng chung */
  const keyOf = it => it.k + (it.id || '');
  const beltAt = (G, c) => c >= 0 && DM.tile(G, c) === '=' ? DM.DIRS[DM.over(G, c)] : null, nextC = (c, b) => { const x = c % W + b[0], y = (c / W | 0) + b[1]; return x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x; };
  DM.beltTrack = function (G, j) {
    const S = G.S, s = S.slots[j.c]; if (j.bk === undefined) j.bk = beltAt(G, j.c) && s && s.it ? keyOf(s.it) : ''; if (!j.bk || s && s.it && keyOf(s.it) === j.bk) return;
    let c = j.c, ok = 0; for (let k = 0; k < 2 && !ok; k++) { const b = beltAt(G, c); if (!b) break; c = nextC(c, b); const z = S.slots[c]; if (z && z.it && keyOf(z.it) === j.bk) ok = 1; } if (ok) j.c = c; else j.bk = '';
  };
  DM.beltDon = function (G, j, T, D, lag) {
    const S = G.S, bt = G.M.map.beltT || .62, v = 4.7 * (G.M.map.spd || 1), L = [j.c]; let end = 1, gap = 0, c = j.c; while (L.length < 20) { const b = beltAt(G, c); if (!b) break; const n = nextC(c, b), z = S.slots[n], ch = DM.tile(G, n); if (n < 0 || ch !== '=') { if (ch === 'T' || ch === 'U') end = 0; break; } if (L.indexOf(n) >= 0) { if (gap) end = 0; break; } if (!(z && z.it)) gap++; L.push(n); c = n; }
    if (end) L.length = Math.min(L.length, gap + 1); /* phía trước nghẽn thì món chỉ trôi thêm được đúng số chỗ trống */
    const mv = (S.slots[j.c] || {}).mv || 0, kip = k => { let d = 1e8; for (const a of T.adj(L[k])) d = Math.min(d, D.d[a]); return d < 1e8 && (k === L.length - 1 && end || d / v + .22 + lag < (k + 1 - mv) * bt); }, o = L.indexOf(j.g); if (o >= 0 && kip(o)) return j.g; for (let k = 0; k < L.length; k++) if (kip(k)) return j.g = L[k]; return j.g = L[L.length - 1];
  };
  // số chặng chuyền tay từ vùng a tới khi chạm được ô đích
  Brain.prototype.hop = function (a, cell) { const T = this.topo(), key = a + ':' + cell; if (this.hops[key]) return this.hops[key]; let res = null; const from = {}, q = [a]; from[a] = null; while (q.length) { const u = q.shift(); if (T.touch(u, cell)) { let n = 0, v = u, first = null; while (from[v]) { first = from[v]; v = from[v][0]; n++; } res = { n, via: first ? T.hand.filter(h => h[0] === a && h[1] === first[1]).map(h => h[2]) : null }; break; } for (const h of T.hand) if (h[0] === u && !(h[1] in from)) { from[h[1]] = h; q.push(h[1]); } } return this.hops[key] = res || { n: 99 }; };

  Brain.prototype.dist = function (p) { const T = this.topo(), n = W * H, d = new Float32Array(n).fill(1e9), prev = new Int16Array(n).fill(-1), step = new Int16Array(n).fill(-1); let c = DM.cellAt(p.x, p.y); if (c < 0) c = 0; d[c] = 0; const q = [c]; const lk0 = DM.portalLink(this.G, c); if (lk0 >= 0 && p.tp !== c) { d[lk0] = .4; prev[lk0] = c; step[lk0] = c; q.push(lk0); } const j0 = this.G.M.jumpAt[c]; if (j0 !== undefined) { d[j0] = 1; prev[j0] = c; step[j0] = c; q.push(j0); } while (q.length) { let bi = 0; for (let i = 1; i < q.length; i++) if (d[q[i]] < d[q[bi]]) bi = i; const u = q[bi]; q[bi] = q[q.length - 1]; q.pop(); for (const [v, e, w] of T.nb[u]) { const nd = d[u] + w; if (nd < d[e] - 1e-4) { if (d[e] > 1e8) q.push(e); d[e] = nd; prev[e] = u; step[e] = v; } } } return { d, prev, step, c }; };
  function standFor(T, D, cell) { let b = -1, bd = 1e8; for (const a of T.adj(cell)) { const e = D.d[a] + (T.flow[a] ? 1.5 : 0); if (e < bd) { bd = e; b = a; } } return b < 0 ? null : { c: b, d: D.d[b] }; }

  // ---- hiểu tình hình bếp ----
  function nextStep(id, part) { let c = part; while (MADE[c]) { if (MADE[c].from === id) return MADE[c]; c = MADE[c].from; } return null; }
  const derives = (id, part) => id === part || !!nextStep(id, part);
  const stage = id => { let n = 0, c = id; while (MADE[c]) { n++; c = MADE[c].from; } return n; };
  Brain.prototype.scan = function () {
    const G = this.G, S = G.S, dem = []; S.T.forEach((t, ti) => { if (t.st !== 'food') return; const left = t.g.filter(v => !v).length; t.o.forEach((o, i) => { if (!t.g[i]) dem.push({ key: ti + '.' + i + '.' + o, ti, i, r: o, pat: t.pat + left * 2 - (t.g.length - left) * 4, dish: null, miss: null }); }); });
    dem.sort((a, b) => a.pat - b.pat); const items = [];
    for (const k in S.slots) { const s = S.slots[k]; if (!s.it || s.fire || s.burnt) continue; const c = +k; const cooking = STATIONS[DM.tile(G, c)] && STATIONS[DM.tile(G, c)].cook && !s.done; let id = s.it.id; if (cooking) { const tr = TRANS[id + '|' + STATIONS[DM.tile(G, c)].verb]; if (tr) id = tr.out; } const n = s.it.n || (cooking && MADE[id] && MADE[id].n > 1 ? MADE[id].n : 1); if (s.it.k === 'n') for (let q = 0; q < n; q++) items.push({ w: 'slot', c, id, it: s.it, cooking, done: s.done, eta: cooking ? 1 : 0, u: null }); else if (s.it.k === 'd') items.push({ w: 'slot', c, dish: 1, it: s.it, u: null }); }
    for (const p of S.P) if (p.h) { if (p.h.k === 'n') items.push({ w: 'hand', p: p.i, id: p.h.id, it: p.h, u: null }); else if (p.h.k === 'd') items.push({ w: 'hand', p: p.i, dish: 1, it: p.h, u: null }); }
    S.floor.forEach((f, i) => items.push(f.it.k === 'd' ? { w: 'floor', f, dish: 1, it: f.it, u: null } : { w: 'floor', f, id: f.it.id, it: f.it, u: null }));
    const lim = Math.min(dem.length, S.n * 2 + 2); const act = dem.slice(0, lim);
    // ghép đĩa có sẵn với order
    const ds = items.filter(i => i.dish && i.it.p.length).sort((a, b) => b.it.p.length - a.it.p.length); const mem = this.pair = this.pair || new WeakMap(); for (const d of ds) { const k = mem.get(d.it), m = k && dem.find(q => q.key === k); if (m && !m.dish && d.it.p.every(q => RECIPES[m.r].parts.indexOf(q) >= 0)) { m.dish = d; d.u = m; if (act.indexOf(m) < 0) act.push(m); } } for (const d of ds) if (!d.u) for (const m of dem) { if (m.dish) continue; const rp = RECIPES[m.r].parts; if (d.it.p.every(q => rp.indexOf(q) >= 0)) { m.dish = d; d.u = m; mem.set(d.it, m.key); if (act.indexOf(m) < 0) act.push(m); break; } }
    /* món người chơi vừa cắt, vừa nấu mà người đó đang cầm đĩa đứng gần: để họ lấy, bot đừng giành */ const cua = it => it.w === 'slot' && !it.cooking && (it.it.by | 0) && !(G.S.slots[it.c].ov > 2) && S.P.some(q => !q.bot && it.it.by & 1 << q.i && q.h && q.h.k === 'd' && DM.canJoin(G.M, q.h.p, it.id) && Math.hypot(it.c % W + .5 - q.x, (it.c / W | 0) + .5 - q.y) < 7);
    const ns = items.filter(i => !i.dish && !cua(i)); for (const m of act) { m.miss = RECIPES[m.r].parts.filter(q => !m.dish || m.dish.it.p.indexOf(q) < 0).map(q => ({ part: q, src: null, m })); }
    for (const pass of [0, 1]) for (const m of act) for (const q of m.miss) { if (q.src) continue; let b = null, bs = -1; for (const it of ns) { if (it.u || !derives(it.id, q.part)) continue; if (pass === 0 && it.id !== q.part) continue; const s = stage(it.id) * 2 + (it.w === 'hand' ? 1 : 0) - (it.cooking ? .5 : 0); if (s > bs) { bs = s; b = it; } } if (b) { b.u = q; q.src = b; } }
    return { dem: act, all: dem, items, ns };
  };

  Brain.prototype.choose = function (bt) {
    const G = this.G, M = G.M, p = G.S.P[bt.i], g = G.S.goi; /* có người GỌI và việc đó giao cho mình */ if (g && g.v && g.to === bt.i && !p.h && g.c >= 0) { const k = g.v[0], b = k === 'wash' && DM.tile(G, g.c) === 'U' ? 'b' : 'a', r = DM.resolve(G, p, b, g.c), D = this.dist(p); if (r && r.a && standFor(this.topo(), D, g.c)) return { c: g.c, btn: b, key: k === 'order' ? 'order' + g.v[1] : 'c' + g.c, v: 20 }; } let j = this.choose0(bt); const rj = this.relay(p, j); if (rj) { j = rj; const q = G.S.P[rj.to]; if (q && !q.bot && rj.dv < 2.5 && !(p.sayT > 0)) { p.say = ['relay']; p.sayT = 2; } this.mark = this.mark || new WeakMap(); this.mark.set(p.h, [p.i, G.S.tick + 300]); }
    if (p.h && (!j || /^drop/.test(j.key)) && M.gates.some((g, i) => g.plates && !DM.gateOpen(G, i))) { const D = this.dist(p); let b = null; M.gates.forEach((g, i) => { if (!g.plates || DM.gateOpen(G, i)) return; for (const [x, y] of g.plates) { const c = y * W + x; if (D.d[c] < 1e8 && (!b || D.d[c] < b.d)) b = { c: -3, cell: c, key: 'gateh' + i, v: 0, d: D.d[c], quick: 1 }; } }); if (b) return b; }
    return j;
  };
  // ống / băng nối tắt: đang cầm đồ đi xa mà bỏ vào đây thì bạn ở đầu kia đưa nốt nhanh hơn
  Brain.prototype.relay = function (p, j) {
    const G = this.G, S = G.S, M = G.M; if (S.n < 2 || !p.h || !j || !(j.c >= 0) || !/^(c\d|serve|sink)/.test(j.key)) return null; const T = this.topo(); if (this.rlT !== T) { this.rlT = T; this.rlL = []; this.rlD = {}; for (let c = 0; c < W * H; c++) { if (!DM.isSlot(DM.tile(G, c))) continue; const f = follow(G, c), e = f[f.length - 1]; if (e !== c && (f.length > 2 || M.pairs[c] !== undefined)) this.rlL.push([c, e]); } } if (!this.rlL.length) return null;
    const D = this.dist(p), s0 = standFor(T, D, j.c); if (!s0 || s0.d < 7) return null; const from = e => this.rlD[e] || (this.rlD[e] = T.adj(e).map(a => this.dist({ x: DM.cx(a), y: DM.cy(a), tp: -1 }))); let best = null;
    for (const [v, e] of this.rlL) { const s = S.slots[v], z = S.slots[e]; if ((s && (s.it || s.fire)) || (z && (z.it || z.fire)) || !DM.canPlace(G, v, p.h)) continue; const a = standFor(T, D, v); if (!a || a.d > s0.d * .55) continue; let d2 = 1e9; for (const q of from(e)) { const t = standFor(T, q, j.c); if (t && t.d < d2) d2 = t.d; } if (d2 > s0.d - 4) continue;
      let ok = 0, to = -1; S.P.forEach((q, i) => { if (i === p.i || q.h) return; let d = 1e9; const Q = this.dist(q), t = standFor(T, Q, e); if (t) d = t.d; if (d < (q.bot ? 6 : 3) && d < a.d + 5) { ok = 1; if (to < 0 || !q.bot) to = i; } }); if (!ok) continue; const v0 = a.d + d2; if (!best || v0 < best.v0) best = { v0, v, to, d: a.d }; }
    return best ? { c: best.v, btn: 'a', key: 'c' + best.v, v: 0, res: 1, to: best.to, dv: best.d } : null;
  };
  Brain.prototype.choose0 = function (bt) {
    const G = this.G, S = G.S, M = G.M, p = S.P[bt.i], T = this.topo(), D = this.dist(p), me = T.comp[D.c], K = this.scan(), claimed = {}; for (const i in this.claims) if (+i !== bt.i && this.claims[i]) claimed[this.claims[i]] = 1;
    const occupied = {}; for (const i in this.b) if (+i !== bt.i && this.b[i].job && this.b[i].job.c !== undefined && this.b[i].job.res) occupied[this.b[i].job.c] = 1;
    const st = c => standFor(T, D, c), jobs = []; const add = (c, btn, pr, key, x) => { if (claimed[key]) return; const rm = this.mark && c >= 0 && S.slots[c] && S.slots[c].it && this.mark.get(S.slots[c].it); if (rm && rm[0] === p.i && S.tick < rm[1]) return; const s = c >= 0 ? st(c) : { d: 0 }; if (!s) return; jobs.push(Object.assign({ c, btn, key, v: pr - s.d * .55 }, x)); };
    const cells = pred => { const o = []; for (let c = 0; c < W * H; c++) if (pred(DM.tile(G, c), c)) o.push(c); return o; };
    const empty = c => { const s = S.slots[c]; return (!s || (!s.it && !s.fire)) && !occupied[c]; }, belt = c => !!DM.DIRS[DM.over(G, c)] && DM.tile(G, c) === '=';
    const near = L => { let b = -1, bd = 1e8; for (const c of L) { const s = st(c); if (s && s.d < bd) { bd = s.d; b = c; } } return b; };
    const go = (c, btn, key, x) => ({ c, btn, key, v: 0, ...(x || {}) });
    // đặt tạm / chuyền sang vùng khác
    const pass = target => { const h = this.hop(me, target); if (h.n === 0 || h.n === 99 || !h.via) return -1; return near(h.via.filter(c => empty(c) && DM.canPlace(G, c, p.h || { k: 'n' }))); };
    const dropSpot = () => { const L = cells((ch, c) => ch === '=' && empty(c) && !belt(c) && G.M.pairs[c] === undefined); let c = near(L); if (c < 0) { if (p.h.k === 'd' && !p.h.p.length) { c = near(cells(ch => ch === 'D' || ch === 'U')); if (c >= 0) return c; } const cc = cells((ch, c) => ch === 'C' && empty(c) && p.h.k !== 'b'); if (cc.length > 1 || p.h.k !== 'd') c = near(cc); } return c; };
    const drop = () => { const c = dropSpot(); return c >= 0 ? go(c, 'a', 'drop' + c, { res: 1 }) : null; };
    const bring = (list, btn, x) => { // tới trạm gần nhất tới được; không thì chuyền
      const c = near(list); if (c >= 0) return go(c, btn, 'c' + c, Object.assign({ res: 1 }, x)); let bv = -1, bn = 99; for (const l of list) { const h = this.hop(me, l); if (h.n < bn) { bn = h.n; bv = l; } } if (bv >= 0 && bn < 99) { const v = pass(bv); if (v >= 0) return go(v, 'a', 'c' + v, { res: 1 }); return null; } return null; };
    const h = p.h, tc = ti => { const t = M.tables[ti]; let b = -1, bd = 1e9; for (let j = 0; j < t.w; j++) { const c = t.y * W + t.x + j, s = st(c); if (s && s.d < bd) { bd = s.d; b = c; } } return b < 0 ? t.y * W + t.x : b; };
    const urgent = S.T.map((t, i) => [t, i]).filter(([t]) => t.st === 'order');
    // luật bưng cùng lúc: còn thư thả thì gom đủ món của bàn rồi mới bưng đĩa đầu
    const early = ti => !DM.docked(G, ti);   // phà chưa cập bên đó: để món sẵn trên quầy gần cửa sổ
    const waitAll = ti => { if (early(ti)) return true; const t = S.T[ti]; if (!M.map.sync || S.n < 2 || t.o.length < 2 || t.o.length > 3 || t.g.some(v => v) || t.pat / t.pm < .5 || S.time < 25) return false; return K.all.filter(q => q.ti === ti && q.dish && q.dish.it.p.length === RECIPES[q.r].parts.length).length < t.o.length; };
    // cháy: tay đang cầm đồ vẫn dập được, ai gần nhất thì tới
    if (h) for (const k in S.slots) if (S.slots[k].fire && !claimed['fire' + k]) { const s = st(+k); if (s && s.d < 7) return go(+k, 'b', 'fire' + k); }
    // ghi món tiện đường (tay cầm gì cũng được)
    for (const [t, i] of urgent) { const c = tc(i), s = st(c); if (s && !claimed['order' + i] && (s.d < 2.2 || (h && t.pat < 9 && s.d < 8))) return go(c, 'a', 'order' + i); }

    if (h && h.k === 'b') { const c = near(cells(ch => ch === 'U')); if (c >= 0) return go(c, 'a', 'sink'); const j = bring(cells(ch => ch === 'U'), 'a'); return j || drop(); }
    // ---- bếp củi: khúc củi trên tay thì tiếp cho bếp cần nhất; tay không thì đi lấy cho bếp sắp tắt ----
    const cui = S.cui ? cells((ch, c) => DM.roomCui(G, c) && !(S.slots[c] && S.slots[c].fire)).map(c => { const s = S.slots[c], it = s && s.it, f = DM.fuel(G, c), tr = it && !s.done && !s.burnt && TRANS[it.id + '|' + STATIONS[DM.tile(G, c)].verb], left = tr ? tr.t - s.pr : 0; return { c, v: tr && f <= 0 ? 11 : tr && f < left ? 8.5 : f <= 0 ? 6.4 : f < 5 ? 4.6 : 0 }; }).sort((a, b) => b.v - a.v) : [];
    if (h && h.id === 'wood') { let L = cui.filter(q => q.v > 0 && !claimed['c' + q.c]); if (!L.length) L = cui; if (L.length) { const top = L.filter(q => q.v >= L[0].v - 2.2).map(q => q.c), j = bring(top, 'a', { res: 0 }); if (j) return j; } const cr = near(cells(ch => ch === 'W')); return cr >= 0 ? go(cr, 'a', 'back') : drop(); }
    if (h && h.k === 'n') {
      const mine = K.ns.find(i => i.w === 'hand' && i.p === p.i), q = mine && mine.u;
      if (!q) { const useful = K.all.length < 1 || M.useful[h.id]; const dc = dropSpot(), free = cells((ch, c) => ch === '=' && empty(c) && !belt(c)).length; const cr = near(cells(ch => CRATES[ch] === h.id && DM.isCrate(ch))); if (cr >= 0 && !MADE[h.id]) return go(cr, 'a', 'back'); if (useful && free > 5 && dc >= 0) return go(dc, 'a', 'drop' + dc, { res: 1 }); const tr = near(cells(ch => ch === 'T')); return tr >= 0 ? go(tr, 'a', 'trash') : drop(); }
      if (h.id === q.part) {
        const m = q.m; if (m.dish) { if (m.dish.w === 'slot') { const c = m.dish.c; if (st(c)) return go(c, 'a', 'c' + c + '+'); const v = pass(c); if (v >= 0) return go(v, 'a', 'c' + v, { res: 1 }); } if (m.dish.w === 'hand') { return drop(); } return drop(); }
        const j = bring(cells((ch, c) => (ch === 'D' && S.slots[c] && S.slots[c].n > 0) || (ch === 'U' && S.slots[c] && S.slots[c].c > 0)), 'a', { res: 0 }); if (j) return j; return drop();
      }
      const stp = nextStep(h.id, q.part), ch0 = VERB_TILE[stp.verb]; const fr = cells((ch, c) => ch === ch0 && empty(c) && !(S.slots[c] && S.slots[c].burnt) && (ch0 === 'C' || DM.active(G, c)));
      if (!fr.length) fr.push(...cells((ch, c) => ch === ch0 && empty(c)));
      let j = null; if (fr.length) j = bring(fr, stp.verb === 'cut' ? 'b' : 'a'); if (j) { if (stp.verb === 'cut' && DM.tile(G, j.c) !== 'C') j.btn = 'a'; return j; }
      // thớt đầy đồ thái sẵn, quầy cũng hết chỗ: đổi lấy một phần trên thớt để thái món đang thiếu, không thì cả bếp chờ nhau
      if (stp.verb === 'cut' && dropSpot() < 0) { const o = TRANS[h.id + '|cut'].out, sw = near(cells((ch, c) => { const s = S.slots[c]; return ch === 'C' && s && s.it && s.it.k === 'n' && MADE[s.it.id] && s.it.id !== o && !K.ns.some(i => i.w === 'slot' && i.id === o); })); if (sw >= 0) return go(sw, 'a', 'c' + sw); }
      const all = cells(ch => ch === ch0); if (!all.some(c => st(c))) { j = bring(all, 'a'); if (j) return j; } if (bt.hold === undefined) bt.hold = 0; if (bt.hold++ > 4) { bt.hold = 0; return drop(); } return null;
    }
    if (h && h.k === 'd') {
      const mine = K.items.find(i => i.w === 'hand' && i.p === p.i && i.dish); let m = mine && mine.u;
      if (!h.p.length) { // đĩa rỗng: tìm order đủ nguyên liệu sẵn sàng
        const L = K.dem.filter(d => !d.dish && !claimed['dish' + d.key]).map(d => ({ d, rd: d.miss.filter(q => isReady(q)).length, raw: d.miss.filter(q => !MADE[q.part]).length })).filter(o => o.rd > 0 || (o.raw === o.d.miss.length)); L.sort((a, b) => (b.rd + b.raw - b.d.miss.length) - (a.rd + a.raw - a.d.miss.length) || a.d.pat - b.d.pat); if (L.length) m = L[0].d; else { const d = near(cells(ch => ch === 'D' || ch === 'U')); if (bt.empty === undefined) bt.empty = 0; if (bt.empty++ < 6) return null; bt.empty = 0; return d >= 0 ? go(d, 'a', 'back') : drop(); }
      }
      if (!m) { const tr = near(cells(ch => ch === 'T')); const comp = DM.matchRecipe(M, h.p); if (comp && cells((ch, c) => ch === '=' && empty(c)).length > 4) return drop(); return tr >= 0 ? go(tr, 'a', 'trash') : drop(); }
      if (h.p.length === RECIPES[m.r].parts.length) { const c = tc(m.ti); if (waitAll(m.ti)) { let b = -1, bd = 1e9; const tb = M.tables[m.ti]; for (const q of cells((ch, q) => ch === '=' && empty(q) && !belt(q) && M.pairs[q] === undefined)) { const s = st(q); if (!s) continue; const e = s.d + 1.4 * (Math.abs(q % W - tb.x) + Math.abs((q / W | 0) - tb.y)); if (e < bd) { bd = e; b = q; } } if (b >= 0) return go(b, 'a', 'drop' + b, { res: 1 }); } if (st(c)) return go(c, 'a', 'serve' + m.key); const v = pass(c); return v >= 0 ? go(v, 'a', 'c' + v, { res: 1 }) : (bt.hold2 = (bt.hold2 || 0) + 1) > 8 ? (bt.hold2 = 0, drop()) : null; }
      let best = null; for (const q of m.miss) { if (h.p.indexOf(q.part) >= 0) continue; if (isReady(q) && q.src.w === 'slot') { const s = st(q.src.c); if (s && (!best || s.d < best.d)) best = { d: s.d, c: q.src.c }; } else if (!MADE[q.part]) { const c = near(cells(ch => DM.isCrate(ch) && CRATES[ch] === q.part)); if (c >= 0) { const s = st(c); if (!best || s.d < best.d) best = { d: s.d, c }; } } }
      if (best) return go(best.c, 'a', 'dish' + m.key);
      // chờ nếu đồ sắp chín, không thì đặt xuống. Còn thiếu mà ở vùng khác: chuyền
      for (const q of m.miss) { if (h.p.indexOf(q.part) >= 0) continue; const src = q.src && q.src.w === 'slot' ? q.src.c : (!MADE[q.part] ? cells(ch => DM.isCrate(ch) && CRATES[ch] === q.part)[0] : undefined); if (src !== undefined && !st(src)) { const v = pass(src); if (v >= 0) return go(v, 'a', 'c' + v, { res: 1 }); } }
      return h.p.length ? drop() : null;
    }
    // ---- tay trống ----
    function isReady(q) { return !!q.src && q.src.w === 'slot' && q.src.id === q.part && !q.src.cooking; }
    for (const m of S.mk) if ((m.st === 1 || m.st === 2) && m.c >= 0) { const s = st(m.c); if (s && s.d < 7) add(m.c, 'a', 8.5, 'mk' + m.c); }
    for (const k in S.slots) { const s = S.slots[k], c = +k; if (s.fire) add(c, 'b', 14, 'fire' + c); else if (s.burnt) add(c, 'b', S.n === 1 ? 7.5 : 6.5, 'fire' + c); }
    if (cui.length) { let skip = S.P.filter(q => q !== p && q.h && q.h.id === 'wood').length; for (const q of cui) { if (q.v <= 0) break; if (skip-- > 0) continue; for (const c of cells((ch, c) => ch === 'W' || S.slots[c] && S.slots[c].it && S.slots[c].it.id === 'wood')) if (this.hop(me, q.c).n < 99) add(c, 'a', q.v + (K.dem.length ? 0 : -3), 'cui' + q.c); } }
    for (const [t, i] of urgent) add(tc(i), 'a', 9 + Math.max(0, 14 - t.pat) * .5, 'order' + i);
    const canGet = c => { const L = []; for (let k = 0; k < T.k; k++) if (T.touch(k, c)) L.push(k); return L; };
    const better = (c, target) => { const mh = this.hop(me, target).n; if (mh === 0) return true; if (mh === 99) return false; return canGet(c).every(k => this.hop(k, target).n >= mh); };
    const noBoard = !cells((ch, c) => ch === 'C' && empty(c) && this.hop(me, c).n < 99).length, needCut = K.dem.some(m => m.miss.some(q => { const id = q.src ? q.src.id : DM.rawOf(q.part); const s1 = id !== q.part && nextStep(id, q.part); return s1 && s1.verb === 'cut' && !(q.src && q.src.w === 'slot' && DM.tile(G, q.src.c) === 'C'); }));
    const gold = DM.hotDish(G);
    if (noBoard && needCut) for (const c of cells((ch, c) => ch === 'C' && S.slots[c] && S.slots[c].it && S.slots[c].it.k === 'd')) add(c, 'a', 3.2, 'c' + c); // đĩa chiếm hết thớt: dọn ra
    for (const m of K.dem) {
      const u = 6 + Math.max(0, 30 - m.pat) * .12 + (gold && gold.r === m.r && gold.in > 6 ? .9 : 0); const T1 = M.tables[m.ti].y * W + M.tables[m.ti].x, full = m.dish && m.dish.it.p.length === RECIPES[m.r].parts.length;
      if (full) { if (m.dish.w === 'slot' && !waitAll(m.ti) && better(m.dish.c, tc(m.ti))) add(m.dish.c, 'a', u + 5, 'dish' + m.key); continue; }
      const rdy = m.miss.filter(q => isReady(q) || !MADE[q.part]), un = m.miss.filter(q => !isReady(q) && MADE[q.part]);
      const hot = m.miss.some(q => isReady(q) && (STATIONS[DM.tile(G, q.src.c)] || {}).burn && q.src.it.n === undefined && S.slots[q.src.c].ov > 1.5), hv = hot && un.length ? HV : 0, room = !un.length || cells((ch, c) => ch === '=' && empty(c) && !belt(c)).length > 1;
      if (rdy.length && (!un.length || hot)) { if (m.dish) { if (m.dish.w === 'slot') { const q0 = rdy[0], tgt = q0.src ? q0.src.c : cells(ch => DM.isCrate(ch) && CRATES[ch] === q0.part)[0]; if (better(m.dish.c, tgt)) add(m.dish.c, 'a', u + 4 + hv, 'dish' + m.key); } } else { const pl = cells((ch, c) => (ch === 'D' && S.slots[c] && S.slots[c].n > 0) || (ch === 'U' && S.slots[c] && S.slots[c].c > 0) || (ch === '=' && S.slots[c] && S.slots[c].it && S.slots[c].it.k === 'd' && !S.slots[c].it.p.length)); const c = near(pl); if (c >= 0) { const q0 = rdy.find(q => q.src) || rdy[0]; const tgt = q0.src ? q0.src.c : cells(ch => DM.isCrate(ch) && CRATES[ch] === q0.part)[0]; if (room && this.hop(me, tgt).n < 99) add(c, 'a', u + 3.5 + hv, 'dish' + m.key); } } }
      for (const q of m.miss) {
        const key = 'part' + m.key + q.part; if (!q.src) { // lấy nguyên liệu mới
          if (!MADE[q.part]) { if (un.length === 0 && m.dish && m.dish.w === 'slot' && !st(cells(ch => DM.isCrate(ch) && CRATES[ch] === q.part)[0] || 0)) continue; if (!m.dish) continue; const cr0 = cells(ch => DM.isCrate(ch) && CRATES[ch] === q.part); if (m.dish.w === 'slot' && this.hop(me, m.dish.c).n > 0) cr0.forEach(c => add(c, 'a', u, key)); continue; }
          const raw = DM.rawOf(q.part), s1 = nextStep(raw, q.part), ch0 = VERB_TILE[s1.verb]; const free = cells((ch, c) => ch === ch0 && empty(c) && this.hop(me, c).n < 99); const crs = cells(ch => DM.isCrate(ch) && CRATES[ch] === raw); if (!free.length && ch0 !== 'C') { for (const c of cells((ch, c) => ch === ch0 && S.slots[c] && S.slots[c].done && needDish(S.slots[c].it))) if (!K.ns.some(i => i.c === c && i.u)) add(c, 'b', u + 1, 'c' + c); continue; } const all = cells(ch => ch === ch0); const c = near(crs); if (c >= 0 && all.some(a => this.hop(me, a).n < 99)) add(c, 'a', u + (ch0 === 'C' ? 0 : 1.6) + stage(q.part) * .3 - (free.length ? 0 : 3), key);
        } else if (q.src.w === 'slot') { const c = q.src.c, ch = DM.tile(G, c); if (q.src.cooking) continue;
          if (q.src.id !== q.part) { const s1 = nextStep(q.src.id, q.part); if (s1.verb === 'cut' && ch === 'C') add(c, 'b', u + 1.5, 'c' + c); else { const ch0 = VERB_TILE[s1.verb], all = cells(z => z === ch0), free = all.filter(a => empty(a) && this.hop(me, a).n < 99);
              if (!free.length) for (const c of all) if (S.slots[c] && S.slots[c].done && needDish(S.slots[c].it) && !K.ns.some(i => i.c === c && i.u)) add(c, 'b', u + 1, 'c' + c); const tgt = free.find(a => this.hop(me, a).n === 0) || free[0]; if (tgt !== undefined && better(c, tgt)) add(c, 'a', u + 1.2, 'c' + c); } }
          else if (!needDish(q.src.it)) { // thành phần xong rồi: dọn khỏi bếp nóng hoặc chuyền sang vùng có đĩa
            const goal = m.dish && m.dish.w === 'slot' ? m.dish.c : near(cells(z => z === 'D')) >= 0 ? near(cells(z => z === 'D')) : cells(z => z === 'D')[0]; if (goal === undefined) continue; const mh = this.hop(me, goal).n; if (STATIONS[ch] && STATIONS[ch].burn && S.slots[c].ov > 3.5) add(c, 'a', u + 4.5, 'c' + c); else if (ch === 'C' && noBoard && needCut) add(c, 'a', u + 1.1, 'c' + c); else if (ch === 'C' && K.dem.length > 2 && !un.length) { /* đĩa sẽ tới múc */ } else if (canGet(c).some(k => this.hop(k, goal).n > 0) && better(c, goal) && this.hop(me, goal).n < 99 && ((m.dish && m.dish.w === 'slot') || un.length === 0) && goal !== c) add(c, 'a', u, 'c' + c); } }
        else if (q.src.w === 'floor') jobs.push({ c: -2, f: q.src.f, btn: 'a', key: 'f' + q.src.f.id, v: u - 1 });
      }
      if (m.dish && m.dish.w === 'floor') jobs.push({ c: -2, f: m.dish.f, btn: 'a', key: 'f' + m.dish.f.id, v: u });
    }
    // đồ chín dư trong bếp nóng: lấy ra kẻo cháy
    for (const it of K.ns) if (it.w === 'slot' && !it.u && it.done && it.it.n === undefined && (STATIONS[DM.tile(G, it.c)] || {}).burn && S.slots[it.c].ov > 5) add(it.c, 'b', 6, 'c' + it.c);
    if (M.map.dirty) { const clean = Object.keys(S.slots).reduce((a, c) => a + (S.slots[c].n !== undefined ? S.slots[c].n : 0) + (S.slots[c].c || 0), 0); const freeT = S.T.filter(t => t.st === 'empty').length; S.T.forEach((t, i) => { if (t.st === 'dirty') add(tc(i), 'a', 5 + (clean < 3 ? 4 : 0) + (freeT < 2 ? 2.5 : 0), 'clear' + i); }); for (const c of cells(ch => ch === 'U')) if (S.slots[c] && S.slots[c].d > 0) add(c, 'b', 4 + (clean < 2 ? 5 : clean < 4 ? 2 : 0), 'wash' + c); for (const c of cells((ch, c) => S.slots[c] && S.slots[c].it && S.slots[c].it.k === 'b')) if (better(c, cells(ch => ch === 'U')[0])) add(c, 'a', 4 + (clean < 2 ? 4 : 0), 'c' + c); }
    // cổng: đứng giữ nút cho đồng đội
    // chỉ giữ khi đồng đội cầm món cần qua cửa, đang đứng chờ gần cửa, hoặc bên kia có khách chờ ghi/đĩa dơ mà không ai với tới
    const need = gi => { const g = M.gates[gi], shut = !DM.gateOpen(G, gi); return S.P.some((q, k) => { if (k === p.i || !g.cells.some(([x, y]) => Math.hypot(x + .5 - q.x, y + .5 - q.y) < (q.h ? 6 : 2.2))) return false; return q.h ? q.h.k === 'd' && q.h.p.length > 0 && !!DM.matchRecipe(M, q.h.p) : shut; }) || (shut && S.T.some((t, i) => (t.st === 'order' || t.st === 'dirty') && !S.P.some((q, k) => { const c = DM.cellAt(q.x, q.y); return T.comp[c] >= 0 && T.touch(T.comp[c], tc(i)); }))); };
    if (M.gates.some(g => g.plates)) M.gates.forEach((g, i) => { if (!g.plates || claimed['gate' + i] || S.gates[i] > 1.5 && S.n === 1) return; const pc = g.plates.map(([x, y]) => y * W + x).filter(c => D.d[c] < 1e8); if (pc.length) jobs.push({ c: -3, cell: pc[0], key: 'gate' + i, v: (S.n === 1 ? 2.2 : need(i) ? 6.5 : .4) - D.d[pc[0]] * .2 }); });
    if (M.power || M.over2 || M.phases.some(q => q.over2) || M.gates.some(g => g.sw !== undefined)) { const L = near(cells(ch => ch === 'Y')); if (L >= 0) { let want = 0; if (M.power) { const g = [0, 1].map(j => M.power.groups[j].reduce((a, [x, y]) => { const s = S.slots[y * W + x]; return a + (s && s.it && !s.done && !s.burnt ? 1 : 0); }, 0)); want = g[S.sw ? 0 : 1] > g[S.sw] ? 1 : 0; const need = K.dem.some(m => m.miss.some(q => { const s1 = q.src ? nextStep(q.src.id, q.part) : null; return s1 && s1.verb !== 'cut' && !cells((ch, c) => ch === VERB_TILE[s1.verb] && DM.active(G, c)).length; })); if (need) want = 1; } else if (S.tick - (this.lev || 0) > 240) { want = K.dem.length ? .5 : 0; } if (want) add(L, 'b', 3 + want * 4, 'lever', { lev: 1 }); } }
    if (!jobs.length) return null; jobs.sort((a, b) => b.v - a.v); return jobs[0];
  };
  const needDish = DM.needDish, HV = 2;

  function danger(G, x, y, a, b) { const t = DM.now(G.S); for (const car of G.M.cars) for (let u = a; u <= b; u += .12) { const cs = DM.carState(car, t + u); if (!cs.on) continue; for (let s = cs.s - car.len; s <= cs.s; s += .5) { if (s < 0 || s > car.L) continue; const q = DM.carPoint(car, s); if (Math.hypot(q.x - x, q.y - y) < car.w / 2 + .5) return true; } } return false; }

  Brain.prototype.input = function (i, skill) {
    const G = this.G, S = G.S, p = S.P[i], bt = this.bot(i, skill), DT = 1 / 30, out = { x: 0, y: 0, a: bt.a, b: bt.bb, d: bt.d }; if (S.over || S.pre > 0) return out; if (p.stun > 0 || p.jp > 0) return out; const T = this.topo();
    if (p.work >= 0) { bt.job = null; bt.wait = bt.sk.re; this.claims[i] = 'c' + p.work; return out; }
    if (bt.cool > 0) bt.cool -= DT;
    if (bt.wait > 0) { bt.wait -= DT; return this.idle(bt, p, out); }
    if (bt.job && bt.job.c >= 0) DM.beltTrack(G, bt.job); if (bt.job) { bt.job.age = (bt.job.age || 0) + DT; if (bt.job.age > 7 || (bt.job.age > .5 && Math.floor(bt.job.age / .5) !== Math.floor((bt.job.age - DT) / .5) && !this.still(bt, p))) { bt.job = null; } }
    if (!bt.job) { if ((S.tick + i * 3) % 5) return this.idle(bt, p, out); this.claims[i] = null; let j = this.choose(bt); if (j || !p.h) bt.jam = 0; else if (++bt.jam > 14 + i * 9) { j = this.unjam(p); if (j) bt.jam = 0; } if (!j) { bt.wait = .15; bt.rest = (bt.rest || 0) + 1; bt.idl = (bt.idl || 0) + 1; if (bt.idl > 12 && p.scd <= 0 && p.tgt < 0 && !p.h) { bt.idl = 0; bt.bb++; out.b = bt.bb; } return this.idle(bt, p, out); } bt.idl = bt.rest = 0; bt.job = j; bt.sig = this.sig(p, j); this.claims[i] = j.key; }
    const j = bt.job, D = (bt.D && bt.Dc === DM.cellAt(p.x, p.y) && bt.Ds === this.stamp && bt.Dt === p.tp) ? bt.D : (bt.D = this.dist(p)); bt.Dc = DM.cellAt(p.x, p.y); bt.Ds = this.stamp; bt.Dt = p.tp;
    let goal; if (j.c === -2) { if (S.floor.indexOf(j.f) < 0 && !S.floor.some(f => f.id === j.f.id)) { bt.job = null; return out; } goal = DM.cellAt(j.f.x, j.f.y); if (Math.hypot(j.f.x - p.x, j.f.y - p.y) < .6) { bt.a++; out.a = bt.a; bt.job = null; bt.wait = .2 + bt.sk.re; return out; } }
    else if (j.c === -3) { goal = j.cell; if (bt.Dc === goal) { if (j.age > (j.quick || S.n === 1 ? .2 : 4) && S.gates.some(g => g > 0)) { bt.job = null; } return this.steer(p, out, goal % W + .5, (goal / W | 0) + .5, .12); } }
    else { if (j.bk === undefined) DM.beltTrack(G, j); const jc = j.bk ? DM.beltDon(G, j, T, D, 0) : j.c, s = standFor(T, D, jc); if (!s) { bt.job = null; return out; } goal = s.c;
      const dx = DM.cx(jc) - p.x, dy = DM.cy(jc) - p.y; if ((s.d < .5 && Math.hypot(DM.cx(goal) - p.x, DM.cy(goal) - p.y) < .42) || p.tgt === jc && Math.abs(dx) + Math.abs(dy) < 1.45) { if (p.tgt === jc && jc === j.c && (j.btn === 'a' || (p.fx * dx + p.fy * dy) / (Math.hypot(dx, dy) || 1) > .7)) { const r = DM.resolve(G, p, j.btn, j.c); if (r && r.a) { if (j.lev) this.lev = S.tick; if (j.btn === 'a') bt.a++; else bt.bb++; out.a = bt.a; out.b = bt.bb; bt.job = null; bt.wait = .1 + bt.sk.re * (.6 + ((S.tick * 7 + i * 13) % 10) / 12) + (((S.tick * 31 + i * 17) % 100) / 100 < bt.sk.slip ? .8 : 0); return out; } bt.job = null; bt.wait = .2; return out; } const l = Math.hypot(dx, dy); const ix = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0, iy = ix ? 0 : Math.sign(dy); out.x = ix * .6 + (dx / l) * .1; out.y = iy * .6 + (dy / l) * .1; if ((j.face = (j.face || 0) + 1) > (jc === j.c ? 25 : 110)) { bt.job = null; bt.wait = .2; } return out; } }
    // đi đường
    if (D.d[goal] > 1e8) { bt.job = null; bt.wait = .3; return out; } if (bt.Dc === goal) return this.steer(p, out, DM.cx(goal), DM.cy(goal), .1);
    let c = goal, first = -1, second = -1; while (D.prev[c] >= 0) { second = first; first = D.step[c]; if (D.prev[c] === bt.Dc) break; c = D.prev[c]; }
    if (first < 0) { bt.job = null; return out; } if (DM.solid(G, first)) { j.age = Math.min(j.age, 4); bt.stuck = 0; return this.steer(p, out, DM.cx(bt.Dc), DM.cy(bt.Dc), .1); } let tx = DM.cx(first), ty = DM.cy(first);
    if (second >= 0 && c === first) { const X = second % W, Y = second / W | 0, x0 = bt.Dc % W, y0 = bt.Dc / W | 0; if (Math.abs(X - x0) === 1 && Math.abs(Y - y0) === 1) { const o = (first === y0 * W + X) ? Y * W + x0 : y0 * W + X; if (T.walk[o] && !DM.solid(G, o) && !DM.solid(G, second) && !G.M.crAt[o] && !DM.ONEWAY[DM.over(G, o)]) { tx = X + .5; ty = Y + .5; } } }
    if (G.M.cars.length) { const nowD = danger(G, p.x, p.y, 0, .5); if (!nowD && danger(G, DM.cx(first), DM.cy(first), 0, .62)) return this.idle(bt, p, out); }
    this.steer(p, out, tx, ty, .06); if (bt.sk.dash && p.dcd <= 0 && D.d[goal] > 3.5 && second >= 0 && Math.abs(p.fx * (tx - p.x) + p.fy * (ty - p.y)) > .6 && (Math.abs(p.fx) > .97 || Math.abs(p.fy) > .97) && !G.M.cars.length && !G.M.crumble && DM.over(G, bt.Dc) === ' ') { bt.d++; out.d = bt.d; }
    if (Math.hypot(p.x - bt.lx, p.y - bt.ly) < .02) { bt.stuck += DT; if (bt.stuck > .5) { const s = Math.sin(S.tick * .9 + i * 2); out.x += s; out.y += Math.cos(S.tick * 1.3 + i); } if (bt.stuck > 1.6) { bt.job = null; bt.stuck = 0; } } else bt.stuck = 0; bt.lx = p.x; bt.ly = p.y; return out;
  };
  /* đi từng bước tới ô c (đứng cạnh rồi quay mặt vào nếu c là trạm); null = không có đường. Dùng cho công cụ agent chơi. */
  Brain.prototype.walk = function (i, c) {
    const G = this.G, p = G.S.P[i], T = this.topo(), D = this.dist(p), at = DM.cellAt(p.x, p.y), out = { x: 0, y: 0 }; let goal = c; if (DM.solid(G, c)) { const s = standFor(T, D, c); if (!s) return null; goal = s.c; const dx = DM.cx(c) - p.x, dy = DM.cy(c) - p.y; if (at === goal && Math.hypot(DM.cx(goal) - p.x, DM.cy(goal) - p.y) < .3) { const h = Math.abs(dx) > Math.abs(dy); return [h ? Math.sign(dx) * .55 : 0, h ? 0 : Math.sign(dy) * .55]; } }
    if (D.d[goal] > 1e8) return null; let tx = DM.cx(goal), ty = DM.cy(goal); if (at !== goal) { let q = goal, f = -1; while (D.prev[q] >= 0) { f = D.step[q]; if (D.prev[q] === at) break; q = D.prev[q]; } if (f < 0) return null; if (DM.solid(G, f)) return [0, 0]; tx = DM.cx(f); ty = DM.cy(f); if (G.M.cars.length && !danger(G, p.x, p.y, 0, .5) && danger(G, tx, ty, 0, .62)) return [0, 0]; } this.steer(p, out, tx, ty, .05); return [out.x, out.y];
  };
  // hết chỗ đặt, cầm đồ đứng mãi: đi đổ rác để bếp chạy tiếp (chỉ khi không còn quầy trống nào)
  Brain.prototype.unjam = function (p) {
    const G = this.G, S = G.S, T = this.topo(), D = this.dist(p); if (p.h.k === 'b') return null; let t = -1, bd = 1e8;
    for (let c = 0; c < W * H; c++) { const ch = DM.tile(G, c); if (ch === '=' && !(S.slots[c] && S.slots[c].it) && G.M.pairs[c] === undefined) { const s = standFor(T, D, c); if (s) return null; } if (ch === 'T') { const s = standFor(T, D, c); if (s && s.d < bd) { bd = s.d; t = c; } } }
    return t < 0 ? null : { c: t, btn: 'a', key: 'trash', u: 0 };
  };
  Brain.prototype.sig = function (p, j) { return p.h ? p.h.k + (p.h.id || (p.h.p || []).join()) : '-'; };
  Brain.prototype.still = function (bt, p) { const j = bt.job; if (this.sig(p, j) !== bt.sig) return false; if (j.c >= 0) { const r = DM.resolve(this.G, p, j.btn, j.c); return !!(r && r.a); } return true; };
  Brain.prototype.steer = function (p, out, x, y, eps) { const dx = x - p.x, dy = y - p.y, l = Math.hypot(dx, dy); if (l < eps) return out; const k = Math.min(1, l * 5 + .25); out.x = dx / l * k; out.y = dy / l * k; return out; };
  Brain.prototype.idle = function (bt, p, out) { if (this.G.M.cars.length && danger(this.G, p.x, p.y, 0, .8)) { const T = this.topo(), D = this.dist(p); let b = -1, bd = 1e8; for (let c = 0; c < W * H; c++) if (D.d[c] < bd && !danger(this.G, DM.cx(c), DM.cy(c), 0, 1.4)) { bd = D.d[c]; b = c; } if (b >= 0 && b !== D.c) { let c = b; while (D.prev[c] >= 0 && D.prev[c] !== D.c) c = D.prev[c]; this.steer(p, out, DM.cx(D.step[c] >= 0 ? D.step[c] : c), DM.cy(D.step[c] >= 0 ? D.step[c] : c), .05); } return out; } const cars = DM.DIRS[DM.over(this.G, DM.cellAt(p.x, p.y))]; if (cars) { out.x = -cars[0] * .5; out.y = -cars[1] * .5; }
    // rảnh hơn một giây rưỡi thì về chỗ đứng ban đầu, khỏi túm tụm một góc
    else if (bt.rest > 4 && !p.h) { const h = this.G.M.starts[p.i], c = h && h[1] * W + h[0]; if (h && !DM.solid(this.G, c) && Math.hypot(h[0] + .5 - p.x, h[1] + .5 - p.y) > .7) { const w = this.walk(p.i, c); if (w) { out.x = w[0]; out.y = w[1]; } } } return out; };

  DM.Brain = Brain; DM.danger = danger; if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
