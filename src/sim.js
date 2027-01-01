/* ĐỦ MÂM! — mô phỏng thuần, 30 tick/giây. Không DOM, không Math.random, chạy được trong Node và trình duyệt.
   G = { M: map đã biên dịch (bất biến), S: trạng thái JSON thuần } */
(function (root) {
  'use strict';
  const DM = root.DM = root.DM || {};
  if (typeof require !== 'undefined' && !DM.RECIPES) require('./data.js');
  const { CRATES, STATIONS, TRANS, RECIPES } = DM;
  const HZ = 30, DT = 1 / HZ, W = 16, H = 10;
  const SPEED = 4.7, R = 0.3, REACH = 0.86;
  const SLOT = '=CPNGHX', SOLID_DYN = '%';
  const DIRS = { '>': [1, 0], '<': [-1, 0], '^': [0, -1], 'v': [0, 1] };
  const ONEWAY = { '}': [1, 0], '{': [-1, 0], 'A': [0, -1], 'V': [0, 1] };
  const EFF = [0, 1, 1.75, 2.35, 2.85];
  const isSlot = ch => SLOT.indexOf(ch) >= 0;
  const isCrate = ch => ch >= 'a' && ch <= 'z' && ch !== 'k' || ch === 'W';
  const walkCh = ch => ch === '.';

  // ---------- biên dịch map ----------
  function compile(map) {
    const M = { map, W, H, id: map.id, menu: map.menu.slice(), mech: map.mech || [], tables: [], portals: [], cars: [], doors: [], starts: [], tableAt: {} };
    const norm = rows => rows.map(r => r.padEnd(W, ' ').slice(0, W));
    const base = norm(map.rows);
    const over = norm(map.over || Array(H).fill(''));
    const ph = M.mech.find(m => m.type === 'phase');
    M.phase = ph || null;
    const seq = ph ? ph.seq : [{ t: 1e9 }];
    M.phases = seq.map(s => {
      const rows = s.rows ? norm(s.rows) : base, ov = s.over ? norm(s.over) : over, ov2 = map.over2 ? norm(map.over2) : null;
      return { t: s.t, name: s.name || '', grid: rows.map(r => r.replace(/@/g, '.')).join(''), over: ov.join(''), over2: ov2 ? ov2.join('') : null };
    });
    M.cycle = M.phases.reduce((a, p) => a + p.t, 0);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const ch = base[y][x];
      if (ch === '@') M.starts.push([x, y]);
      if (ch === 'E') M.doors.push([x, y]);
      if (ch === 'k' && base[y][x - 1] !== 'k') { let n = 1; while (base[y][x + n] === 'k') n++; const i = M.tables.length; M.tables.push({ x, y, w: n, cap: Math.min(4, n * 2), ship: (over[y] || '')[x] === '$' ? 1 : 0 }); for (let j = 0; j < n; j++) M.tableAt[y * W + x + j] = i; }
    }
    const g0 = M.phases[0].grid;
    if (M.starts.length < 4) for (let y = 1; y < H - 1 && M.starts.length < 4; y++) for (let x = 1; x < W - 1 && M.starts.length < 4; x += 2) if (g0[y * W + x] === '.') M.starts.push([x, y]);
    M.gates = M.mech.filter(m => m.type === 'gate'); M.gateAt = {};
    M.gates.forEach((g, i) => g.cells.forEach(([x, y]) => { M.gateAt[y * W + x] = i; }));
    M.plateAt = {}; M.gates.forEach((g, i) => (g.plates || []).forEach(([x, y]) => { M.plateAt[y * W + x] = i; }));
    M.cars = M.mech.filter(m => m.type === 'car').map(m => { let L = 0; const seg = []; for (let i = 1; i < m.path.length; i++) { const d = Math.hypot(m.path[i][0] - m.path[i - 1][0], m.path[i][1] - m.path[i - 1][1]); seg.push(d); L += d; } return Object.assign({ offset: 0, speed: 5, len: 1.2, w: 0.9, kind: 'bike' }, m, { seg, L }); });
    M.wind = M.mech.find(m => m.type === 'wind') || null; M.power = M.mech.find(m => m.type === 'power') || null; M.sun = M.mech.find(m => m.type === 'sun') || null;
    M.rain = M.mech.find(m => m.type === 'rain') || null; M.dark = M.mech.find(m => m.type === 'dark') || null; M.crumble = M.mech.find(m => m.type === 'crumble') || null;
    M.feeds = M.mech.filter(m => m.type === 'feed'); M.shift = M.mech.find(m => m.type === 'shift') || null; M.thief = M.mech.find(m => m.type === 'thief') || null; M.fire = M.mech.some(m => m.type === 'fire');
    M.crAt = {}; if (M.crumble) M.crumble.cells.forEach(([x, y]) => { M.crAt[y * W + x] = 1; });
    const digits = {}; for (let c = 0; c < W * H; c++) { const o = M.phases[0].over[c]; if (o >= '1' && o <= '9') (digits[o] = digits[o] || []).push(c); }
    M.jumpAt = {}; M.mech.filter(m => m.type === 'jump').forEach(m => m.pads.forEach(([a, b, x, y]) => { M.jumpAt[b * W + a] = y * W + x; })); M.hasJump = Object.keys(M.jumpAt).length > 0;
    M.pairs = {}; M.floorPortals = [];
    for (const d in digits) { const [a, b] = digits[d]; if (b === undefined) continue; if (walkCh(g0[a])) M.floorPortals.push(a, b); else { M.pairs[a] = b; M.pairs[b] = a; } }
    // món & thành phần
    M.partSet = {}; M.menu.forEach(r => RECIPES[r].parts.forEach(p => { M.partSet[p] = 1; }));
    M.phin = M.partSet.coffee_b ? 1 : 0; /* quán cà phê: trạm X là bộ phin, không phải máy xay */ M.useful = {}; if (map.cui) M.useful.wood = 1; for (const p in M.partSet) { let c = p; M.useful[c] = 1; while (DM.MADE[c]) { c = DM.MADE[c].from; M.useful[c] = 1; } }
    return M;
  }

  // ---------- trạng thái ----------
  const newP = (i, p, st) => ({ i, name: p.name || 'P' + (i + 1), ch: p.ch || 0, bot: p.bot ? 1 : 0, x: st[0] + .5, y: st[1] + .5, fx: 0, fy: 1, vx: 0, vy: 0, h: null, d: 0, dcd: 0, stun: 0, work: -1, tgt: -1, scd: 0, say: null, sayT: 0, tp: -1, jp: 0, jt: 0, ba: 0, bb: 0, mv: 0, st: { cut: 0, serve: 0, order: 0, wash: 0, dist: 0, scare: 0, burn: 0, thr: 0, cat: 0, shout: 0, trash: 0, hit: 0, cook: 0, fall: 0, fire: 0, take: 0, g0: 0, g1: 0, g2: 0, g3: 0 } });
  /* người vào giữa ván: thêm đầu bếp mới. S.n (độ đông khách, mốc sao) giữ như lúc mở quán, có người phụ thì dễ thở hơn */
  function addP(G, p) { const S = G.S, i = S.P.length; if (i >= 4) return -1; let st = G.M.starts[i % G.M.starts.length]; if (solid(G, st[1] * W + st[0])) { const q = S.P.find(q => !solid(G, cellAt(q.x, q.y))) || S.P[0]; st = [Math.floor(q.x), Math.floor(q.y)]; } S.P.push(newP(i, p, st)); ev(S, 'vao', st[0] + .5, st[1] + .5, i); return i; }
  function create(map, opt) {
    const M = map.M || compile(map), n = opt.players.length, S = {
      map: map.id, tick: 0, seed: (opt.seed || 1) >>> 0, n, time: map.time || 180, pre: opt.pre === undefined ? 3 : opt.pre, over: 0, score: 0, streak: 0, best: 0,
      served: 0, full: 0, left: 0, ph: 0, sw: 0, rain: 0, P: [], slots: {}, T: [], floor: [], fly: [], gates: M.gates.map(() => 0), cr: {}, spawnT: 1.2, waveI: 0, ev: [], evn: 0, stash: {}, last: [], fid: 1, mk: M.thief ? M.thief.from.map(([x, y], i) => ({ st: 0, x: x + .5, y: y + .5, hx: x + .5, hy: y + .5, c: -1, it: null, t: (M.thief.first || 13) + i * (M.thief.every || 20) / M.thief.from.length })) : []
    };
    const G = { M, S };
    if (opt.n) S.n = opt.n; opt.players.forEach((p, i) => { const st = M.starts[i % M.starts.length]; S.P.push(newP(i, p, st)); });
    M.tables.forEach(() => S.T.push({ st: 'empty', t: 0, pat: 0, pm: 1, o: [], g: [], type: '', paid: 0, dn: 0 }));
    if (map.cui) { S.cui = {}; M.phases.forEach(q => { for (let c = 0; c < W * H; c++) if (woodCh(q.grid[c])) S.cui[c] = map.cui0 === undefined ? map.cui : map.cui0; }); }
    const Ds = []; const g = M.phases[0].grid; for (let c = 0; c < W * H; c++) if (g[c] === 'D') Ds.push(c);
    const seats = M.tables.reduce((a, t) => a + Math.min(t.cap, partyCap(G)), 0);
    G.plates = map.dirty ? (map.plates || Math.max(4, Math.min(10, seats + 1))) : 99;
    Ds.forEach((c, i) => { S.slots[c] = { n: map.dirty ? Math.floor(G.plates / Ds.length) + (i < G.plates % Ds.length ? 1 : 0) : 99 }; });
    return G;
  }
  function rnd(S) { S.seed = (S.seed + 0x6D2B79F5) >>> 0; let t = S.seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function ev(S, type, x, y, a, b) { S.ev.push([++S.evn, S.tick, type, Math.round(x * 100) / 100, Math.round(y * 100) / 100, a === undefined ? null : a, b === undefined ? null : b]); if (S.ev.length > 40) S.ev.shift(); }
  const now = S => S.tick * DT;
  const tile = (G, c) => c < 0 || c >= W * H ? '#' : G.M.phases[G.S.ph].grid[c];
  function over(G, c) { const p = G.M.phases[G.S.ph]; return (G.S.sw && p.over2 ? p.over2 : p.over)[c] || ' '; }
  const cx = c => c % W + .5, cy = c => (c / W | 0) + .5;
  const cellAt = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? -1 : (y | 0) * W + (x | 0);
  // cửa theo nhịp: >0 = còn mở bao lâu, <0 = còn đóng bao lâu
  function gateWin(g, t) { const k = (((t - (g.offset || 0)) % g.period) + g.period) % g.period; return k < g.dur ? g.dur - k : k - g.period; }
  function gateOpen(G, i) { const g = G.M.gates[i]; return g.sw !== undefined ? G.S.sw === g.sw : G.S.gates[i] > 0; }
  function solid(G, c) {
    if (c < 0) return true; const ch = tile(G, c); if (ch !== '.') return true;
    const gi = G.M.gateAt[c]; if (gi !== undefined && !gateOpen(G, gi)) return true;
    if (G.M.crAt[c] && G.S.cr[c] < 0) return true; return false;
  }
  function partyCap(G) { return Math.min(G.M.map.party || 2, [0, 2, 3, 4, 4][G.S.n]); }

  // ---------- luật ghép ----------
  function canJoin(M, parts, id) {
    if (!M.partSet[id] || parts.indexOf(id) >= 0) return false;
    outer: for (const r of M.menu) { const rp = RECIPES[r].parts; if (rp.indexOf(id) < 0) continue; for (const p of parts) if (rp.indexOf(p) < 0) continue outer; return true; }
    return false;
  }
  function canMerge(M, a, b) { let cur = a.slice(); for (const p of b) { if (!canJoin(M, cur, p)) return false; cur.push(p); } return true; }
  function matchRecipe(M, parts) { for (const r of M.menu) { const rp = RECIPES[r].parts; if (rp.length === parts.length && rp.every(p => parts.indexOf(p) >= 0)) return r; } return null; }
  const needDish = DM.needDish;
  /* bếp củi (map có cui: số giây cháy của một khúc): nồi, chảo, vỉ, xửng phải còn củi mới cháy. Bếp trống thì than giữ nguyên, hết củi thì món ngưng chín và cũng khỏi khét */
  const woodCh = ch => ch === 'P' || ch === 'N' || ch === 'G' || ch === 'H';
  const fuel = (G, c) => G.S.cui ? G.S.cui[c] || 0 : 99, cold = (G, c) => !!G.S.cui && woodCh(tile(G, c)) && !(G.S.cui[c] > 0);
  const roomCui = (G, c) => !!G.S.cui && woodCh(tile(G, c)) && fuel(G, c) <= G.M.map.cui * 1.5;
  function addCui(G, c, p) { const S = G.S, was = cold(G, c); S.cui[c] = Math.min(G.M.map.cui * 2, fuel(G, c) + G.M.map.cui); if (p) p.st.cook++; ev(S, 'cui', cx(c), cy(c), was ? 1 : 0); }
  function active(G, c) {
    const M = G.M, S = G.S, ch = tile(G, c); if (!STATIONS[ch] || !STATIONS[ch].cook) return true; if (cold(G, c)) return false;
    if (M.power) { const gi = M.power.groups.findIndex(g => g.some(([x, y]) => y * W + x === c)); if (gi >= 0 && gi !== S.sw) return false; }
    if (M.sun) { const x = c % W + .5, s = sunX(G); if (Math.abs(x - s) > M.sun.width / 2) return false; }
    if (S.rain && ch === 'G' && over(G, c) === 's') return false;
    return true;
  }
  function sunX(G) { const m = G.M.sun, p = m.period, u = (now(G.S) % (2 * p)) / p; const k = u < 1 ? u : 2 - u; return m.from + (m.to - m.from) * k; }
  function canPlace(G, c, it) {
    const ch = tile(G, c); if (ch === '=') return true; if (ch === 'C') return it.k === 'n';
    if (STATIONS[ch]) { /* nấu ra thứ quán không bán (bò thái bỏ nồi thành bò kho ở quán phở) thì bếp không nhận */ const o = it.k === 'n' && TRANS[it.id + '|' + STATIONS[ch].verb]; return !!o && !!G.M.useful[o.out]; } return false;
  }
  function canTake(G, c, s) {
    if (!s || !s.it || s.fire || s.burnt) return false; if (needDish(s.it)) return false;
    const ch = tile(G, c); if (STATIONS[ch] && STATIONS[ch].cook && !s.done) return s.pr < .15; return true;
  }
  const ready = (G, c, s) => { const ch = tile(G, c); return !(STATIONS[ch] && STATIONS[ch].cook) || !!s.done; };

  // còn thiếu thành phần nào để hợp với một món bàn này đang đợi
  function lack(t, ps) { let b = null; t.o.forEach((o, i) => { if (t.g[i]) return; const R = RECIPES[o].parts; if (!ps.every(q => R.indexOf(q) >= 0)) return; const m = R.filter(q => ps.indexOf(q) < 0); if (!b || m.length < b.length) b = m; }); return b && b.length ? ':' + b[0] : ''; }
  /* MỘT hàm quyết định cho cả sim, viền sáng, icon gợi ý, bot và test. Trả {a} hợp lệ, {no} bị từ chối, null = không liên quan */
  function resolve(G, p, btn, c) {
    const M = G.M, S = G.S, ch = tile(G, c), h = p.h, s = S.slots[c];
    if (ch === 'k') {
      const ti = M.tableAt[c], t = S.T[ti];
      if (t.st === 'order') return { a: 'order', ti }; if (btn === 'b') return null;
      if (t.st === 'dirty') { if (!h) return { a: 'clear', ti }; if (h.k === 'b' && h.n + t.dn <= 6) return { a: 'clear', ti }; return { no: 'full' }; }
      if (t.st === 'food') {
        if (!h || h.k !== 'd' || !h.p.length) return h ? { no: 'raw' } : null;
        const r = matchRecipe(M, h.p); if (!r) return { no: 'part' + lack(t, h.p) }; if (!docked(G, ti)) return { no: t.o.some((o, i) => !t.g[i] && o === r) ? 'pha' : 'wrong' };
        for (let i = 0; i < t.o.length; i++) if (!t.g[i] && t.o[i] === r) return { a: 'serve', ti, i }; return { no: 'wrong' };
      }
      return null;
    }
    if (h && h.id === 'wood' && woodCh(ch) && !(s && s.fire)) return roomCui(G, c) ? { a: 'cui' } : { no: 'cuidu' };
    if (btn === 'b') {
      if (ch === 'Y') return { a: 'lever' };
      if (s && s.fire) return { a: 'work', w: 'fire' };
      if (s && s.burnt) return h ? { no: 'hands' } : { a: 'work', w: 'scrape' };
      if (ch === 'C') {
        if (s && s.it && s.it.k === 'n' && TRANS[s.it.id + '|cut']) return h ? { no: 'hands' } : { a: 'work', w: 'cut' };
        if ((!s || !s.it) && h && h.k === 'n' && TRANS[h.id + '|cut']) return { a: 'putcut' }; return h && h.k === 'n' ? { no: TRANS[h.id + '|cut'] ? 'busy' : 'place' } : null;
      }
      if (h && h.k === 'n' && STATIONS[ch]) return (!s || !s.it) && canPlace(G, c, h) ? { a: 'put' } : { no: s && s.it ? 'busy' : 'place' };
      if (s && s.done && s.it && needDish(s.it)) return h ? null : (s.ov || 0) > 3 || !STATIONS[ch].burn ? { a: 'work', w: 'dump' } : { no: 'dish' };   // vừa chín xong thì không cho lỡ tay đổ bỏ
      if (ch === 'U') { if (s && s.d > 0) return h ? { no: 'hands' } : { a: 'work', w: 'wash' }; return null; }
      return null;
    }
    if (isCrate(ch)) {
      const id = CRATES[ch]; if (!h) return { a: 'crate', id }; if (h.k === 'n') return h.id === id ? { a: 'back' } : { no: 'hands' };
      if (h.k === 'd') return canJoin(M, h.p, id) ? { a: 'crateadd', id } : { no: 'join' }; return { no: 'hands' };
    }
    if (ch === 'D') {
      const n = s ? s.n : 0, np = n > 0 ? '' : Object.keys(G.S.slots).some(k => G.S.slots[k].c > 0) ? 'sinkplate' : 'noplate'; if (!h) return n > 0 ? { a: 'plate' } : { no: np };
      if (h.k === 'n') return canJoin(M, [], h.id) ? (n > 0 ? { a: 'plateadd' } : { no: np }) : { no: 'raw' };
      if (h.k === 'd' && !h.p.length) return { a: 'plateback' }; return { no: 'hands' };
    }
    if (ch === 'U') {
      const cl = s ? s.c : 0; if (h && h.k === 'b') return { a: 'sinkput' }; if (!h) return cl > 0 ? { a: 'plate' } : { no: s && s.d ? 'wash' : 'norua' };
      if (h.k === 'n') return cl > 0 && canJoin(M, [], h.id) ? { a: 'plateadd' } : { no: 'bon' }; if (h.k === 'd' && !h.p.length) return { a: 'plateback' }; return { no: 'bon' };
    }
    if (ch === 'T') { if (!h) return { no: 'norac' }; if (h.k === 'n') return { a: 'trash' }; if (h.k === 'd' && h.p.length) return { a: 'trash' }; return { no: 'keep' }; }
    if (isSlot(ch)) {
      if (s && s.fire) return { no: 'fire' }; if (s && s.burnt) return { no: 'burnt' };
      const it = s && s.it;
      if (!h) { if (!it) return null; if (needDish(it)) return { no: s.done || ch === '=' ? 'dish' : 'cooking' }; return canTake(G, c, s) ? { a: 'take' } : { no: 'cooking' }; }
      if (!it) return canPlace(G, c, h) ? { a: 'put' } : { no: 'place' };
      if (h.k === 'n' && it.k === 'd') { if (canJoin(M, it.p, h.id)) return { a: 'join' }; }
      if (h.k === 'd' && it.k === 'n') { if (ready(G, c, s) && canJoin(M, h.p, it.id)) return { a: 'scoop' }; if (!ready(G, c, s)) { const o = TRANS[it.id + '|' + (STATIONS[ch] || {}).verb]; return { no: o && !canJoin(M, h.p, o.out) ? 'join' : 'cooking' }; } }   // nồi đang nấu thứ đĩa này không cần: báo ngay, đừng để đứng đợi
      if (h.k === 'd' && it.k === 'd' && h.p.length && it.p.length && canMerge(M, it.p, h.p)) return { a: 'pour' };
      if (h.k === 'b' && it.k === 'b' && h.n + it.n <= 8) return { a: 'stack' };
      if (canTake(G, c, s) && canPlace(G, c, h)) return { a: 'swap' }; return { no: h.k === 'n' && s.done && needDish(it) ? 'dish' : 'join' };
    }
    return null;
  }
  const interactive = ch => ch === 'k' || ch === 'D' || ch === 'U' || ch === 'T' || ch === 'Y' || isSlot(ch) || isCrate(ch);
  function pickTarget(G, p) {
    const fx = p.x + p.fx * .62, fy = p.y + p.fy * .62; let best = -1, bs = -9;
    const X = p.x | 0, Y = p.y | 0;
    for (let y = Y - 1; y <= Y + 1; y++) for (let x = X - 1; x <= X + 1; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue; const c = y * W + x; if (!interactive(tile(G, c))) continue;
      const nx = Math.max(x, Math.min(x + 1, p.x)), ny = Math.max(y, Math.min(y + 1, p.y)); if (Math.hypot(nx - p.x, ny - p.y) > REACH - .3) continue;
      const dx = x + .5 - p.x, dy = y + .5 - p.y, dl = Math.hypot(dx, dy) || 1; if ((dx * p.fx + dy * p.fy) / dl < .3) continue;
      const ra = resolve(G, p, 'a', c), rb = resolve(G, p, 'b', c);
      let sc = -Math.hypot(x + .5 - fx, y + .5 - fy); if ((ra && ra.a) || (rb && rb.a)) sc += .3; if (c === p.tgt) sc += .08;
      if (sc > bs) { bs = sc; best = c; }
    }
    return best;
  }
  function mateInFront(G, p) { let b = null, bd = 1.15; for (const q of G.S.P) { if (q === p || q.stun > 0) continue; const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy); if (d < bd && (dx * p.fx + dy * p.fy) / (d || 1) > .55) { b = q; bd = d; } } return b; }
  function floorNear(G, p) { let b = -1, bd = .85; G.S.floor.forEach((f, i) => { const d = Math.hypot(f.x - p.x - p.fx * .3, f.y - p.y - p.fy * .3); if (d < bd) { bd = d; b = i; } }); return b; }

  const slot = (S, c) => S.slots[c] || (S.slots[c] = { it: null, pr: 0 });
  function setSlot(S, c, it, pi) { const s = slot(S, c); s.it = it; s.pr = it && it.pr || 0; if (it) delete it.pr; s.done = 0; s.ov = 0; s.burnt = 0; s.mv = 0; s.sent = 0; s.who = pi === undefined ? -1 : pi; return s; }
  function clearSlot(S, c) { delete S.slots[c]; }
  const by = (p, it) => { it.by = (it.by || 0) | (1 << p.i); return it; };
  function takeFrom(S, c) { const s = S.slots[c], it = s.it; if (s.pr > 0 && !s.done) it.pr = s.pr; clearSlot(S, c); return it; }

  // lấy đồ đựng: ra đúng loại của món đang cần (món chín chờ lâu nhất, rồi phần khách sắp hết kiên nhẫn nhất), v = mã món. Chỉ để nhìn, không đổi luật
  function pickVes(G, have) { /* chưa có gì chín thì nhìn nồi nào sắp xong nhất */
    const M = G.M, S = G.S, D = []; for (const k in S.slots) if (S.slots[k].it && S.slots[k].it.k === 'd') D.push(S.slots[k].it.p); for (const q of S.P) if (q.h && q.h.k === 'd') D.push(q.h.p.length ? q.h.p : q.h.v && RECIPES[q.h.v] ? RECIPES[q.h.v].parts : []); /* đồng đội cầm đĩa trống đi múc món nào thì coi như món đó có người lo */
    /* phần này còn khách nào thiếu không (trừ những đĩa đã có nó): đồ thừa trong nồi thì bỏ qua */ const thieu = z => S.T.reduce((n, t) => n + (t.st === 'food' ? t.o.filter((q, j) => !t.g[j] && RECIPES[q].parts.indexOf(z) >= 0).length : 0), 0) > D.filter(q => q.indexOf(z) >= 0).length;
    let id = have, o = -1; const chin = dk => { if (!id) for (const k in S.slots) { const s = S.slots[k]; if (s.it && s.done && !s.burnt && !s.fire && needDish(s.it) && s.ov > o && (!dk || thieu(s.it.id))) { o = s.ov; id = s.it.id; } } }; chin(1);
    if (!id) { let L = 1e9; for (const k in S.slots) { const s = S.slots[k], ch = tile(G, +k), st = STATIONS[ch], q = s.it && s.it.k === 'n' && !s.done && !s.burnt && !s.fire && st && st.cook && TRANS[s.it.id + '|' + st.verb]; if (q && q.t - (s.pr || 0) < L && needDish({ k: 'n', id: q.out }) && thieu(q.out)) { L = q.t - (s.pr || 0); id = q.out; } } }
    chin(0); const E = S.P.filter(q => q.h && q.h.k === 'd' && !q.h.p.length && q.h.v).map(q => q.h.v); let r = null, r0 = null;
    for (const t of S.T.filter(t => t.st === 'food').sort((a, b) => a.pat - b.pat)) for (let j = 0; j < t.o.length && !r; j++) { const q = t.o[j]; if (t.g[j] || id && RECIPES[q].parts.indexOf(id) < 0) continue; const e = E.indexOf(q); if (e >= 0) { E.splice(e, 1); r0 = r0 || q; } else r = q; }
    r = r || r0; return r || DM.recFor(M.menu, id ? [id] : []) || M.menu[0];
  }
  // đồ đựng trống nhận phần đầu tiên mà khác loại (đĩa, tô, ly) thì báo là vừa đổi
  function fits(G, d, id, x, y) { if (d.p.length || !d.v) return; const a = DM.vesFor(G.M.menu, [], d.v), b = DM.vesFor(G.M.menu, [id], d.v); if (a !== b) ev(G.S, 'doi', x, y, b); }
  function apply(G, p, r, c) {
    const S = G.S, M = G.M, x = c >= 0 ? cx(c) : p.x, y = c >= 0 ? cy(c) : p.y, h = p.h, ch = tile(G, c);
    switch (r.a) {
      case 'order': { const t = S.T[r.ti]; t.st = 'food'; let cost = 0; t.o.forEach(o => { cost += RECIPES[o].cost; }); t.pm = (36 + .95 * cost) * patK(G, t); t.pat = t.pm; t.t = 0; t.an = 0; t.by = p.i; p.st.order++; ev(S, 'order', x, y, r.ti, p.i); dap(G, p, 'ban', r.ti); break; }
      case 'clear': { const t = S.T[r.ti]; if (h) h.n += t.dn; else p.h = { k: 'b', n: t.dn }; if (t.ly) p.h.l = (p.h.l || 0) + Math.min(t.ly, t.dn); if (t.to) p.h.to = (p.h.to || 0) + Math.min(t.to, t.dn); t.ly = t.to = 0; t.dn = 0; t.st = 'empty'; ev(S, 'clear', x, y, r.ti); dap(G, p, 'o', M.tables[r.ti].y * W + M.tables[r.ti].x); break; }
      case 'serve': serve(G, p, r.ti, r.i); dap(G, p, 'ban', r.ti); break;
      case 'lever': S.sw = S.sw ? 0 : 1; ev(S, 'lever', x, y); break;
      case 'work': p.work = c; if (r.w === 'wash') dap(G, p, 'o', c); break;
      case 'putcut': setSlot(S, c, by(p, h), p.i); p.h = null; p.work = c; ev(S, 'put', x, y); break;
      case 'crate': p.h = by(p, { k: 'n', id: r.id }); p.st.take++; ev(S, 'take', x, y, r.id); dap(G, p, 'do', r.id); break;
      case 'back': p.h = null; ev(S, 'put', x, y); break;
      case 'crateadd': fits(G, h, r.id, x, y); h.p.push(r.id); by(p, h); joined(G, p, h, x, y); break;
      case 'plate': { const s = S.slots[c]; if (ch === 'U') s.c--; else if (s.n < 90) s.n--; p.h = by(p, { k: 'd', p: [], v: pickVes(G) }); ev(S, 'plate', x, y); break; }
      case 'plateadd': { const s = S.slots[c]; if (ch === 'U') s.c--; else if (s.n < 90) s.n--; p.h = by(p, { k: 'd', p: [h.id], by: h.by, v: pickVes(G, h.id) }); joined(G, p, p.h, x, y); break; }
      case 'plateback': { const s = S.slots[c] || (S.slots[c] = ch === 'U' ? { d: 0, c: 0, pr: 0 } : { n: 0 }); if (ch === 'U') s.c++; else if (s.n < 90) s.n++; p.h = null; ev(S, 'plate', x, y); break; }
      case 'sinkput': { const s = S.slots[c] || (S.slots[c] = { d: 0, c: 0, pr: 0 }); s.d += h.n; p.h = null; ev(S, 'splash', x, y); break; }
      case 'trash': if (h.k === 'd') { p.h.v = DM.recFor(M.menu, h.p, h.v); p.h.p = []; } else p.h = null; p.st.trash++; ev(S, 'trash', x, y); break;
      case 'take': { const z = takeFrom(S, c); if (z.k === 'd' && !z.p.length) z.v = pickVes(G); p.h = by(p, z); } ev(S, 'take', x, y, p.h.id || ''); dap(G, p, 'o', c); break;
      case 'put': { setSlot(S, c, by(p, h), p.i); p.h = null; if (STATIONS[ch] && STATIONS[ch].cook) { p.st.cook++; ev(S, 'cook', x, y, ch); } else ev(S, 'put', x, y); pipe(G, c); break; }
      case 'cui': p.h = null; addCui(G, c, p); break;
      case 'swap': { const it = takeFrom(S, c); setSlot(S, c, by(p, h), p.i); p.h = by(p, it); ev(S, STATIONS[ch] && STATIONS[ch].cook ? 'cook' : 'put', x, y, ch); ev(S, 'swap', x, y, p.i); break; }
      case 'join': { const d = S.slots[c].it; fits(G, d, h.id, x, y); d.p.push(h.id); d.by |= h.by; by(p, d); p.h = null; joined(G, p, d, x, y); break; }
      case 'scoop': { const s = S.slots[c], it = s.it; fits(G, h, it.id, x, y); h.p.push(it.id); h.by |= it.by; by(p, h); if (it.n > 1) it.n--; else clearSlot(S, c); joined(G, p, h, x, y); break; }
      case 'pour': { const d = S.slots[c].it; h.p.forEach(q => d.p.push(q)); d.by |= h.by; h.p = []; h.by = 1 << p.i; joined(G, p, d, x, y); if (matchRecipe(M, d.p)) { S.slots[c].it = h; p.h = d; } break; }   // gộp vừa đủ món thì cầm món, để đĩa trống lại quầy
      case 'stack': S.slots[c].it.n += h.n; if (h.l) S.slots[c].it.l = (S.slots[c].it.l || 0) + h.l; if (h.to) S.slots[c].it.to = (S.slots[c].it.to || 0) + h.to; p.h = null; ev(S, 'plate', x, y); break;
    }
  }
  function joined(G, p, d, x, y) { const r = matchRecipe(G.M, d.p); ev(G.S, r ? 'dish' : 'join', x, y, r, d.p[d.p.length - 1]); }
  function pipe(G, c) { const S = G.S, o = G.M.pairs[c]; if (o === undefined) return; const s = S.slots[c]; if (s && s.it) s.sent = 0; }
  function patK(G, t) { return (G.M.map.pat || 1) * [1, 1.45, 1.15, 1.03, 1][G.S.n] * (t.type === 'vip' ? .68 : t.type === 'slow' ? 1.5 : t.type === 'ship' ? 1.12 : 1); }

  function serve(G, p, ti, i) {
    const S = G.S, t = S.T[ti], d = p.h, r = RECIPES[t.o[i]], tb = G.M.tables[ti];
    let nb = 0; for (let k = 0; k < S.P.length; k++) if (d.by >> k & 1) nb++;
    const pay = Math.round(r.price * (S.n > 1 ? 1 + .1 * Math.min(3, nb - 1) : 1.1)); t.g[i] = 1; const sm = G.M.map.sync && t.o.length > 1; if (sm && t.g.filter(v => v).length === 1) t.sy = G.M.map.sync; const ht = hotDish(G), hx = ht && ht.r === t.o[i] ? pay : 0, gx = lit(G, ti) ? Math.round(pay * .6) : 0; t.paid += pay; S.score += pay + hx + gx; S.served++; p.st.serve++; t.pat = Math.min(t.pm, t.pat + t.pm * .22);
    p.h = null; if (!G.M.map.dirty) { /* đĩa tự biến mất khi khách ăn xong */ } else if (tb.ship) returnPlate(G); else t.dn++;
    ev(S, 'serve', tb.x + tb.w / 2, tb.y + .5, pay, nb); if (nb > 1) ev(S, 'gop', tb.x + tb.w / 2, tb.y + .5, d.by & 15); if (hx) ev(S, 'hot', tb.x + tb.w / 2, tb.y + .5, hx); if (gx) ev(S, 'glow', tb.x + tb.w / 2, tb.y + .5, gx);
    if (t.g.every(v => v)) {
      const q = t.pat / t.pm, rush = S.time < 40 ? 1.25 : 1, tip = Math.round(t.paid * .5 * q * (1 + .1 * Math.min(5, S.streak)) * (t.type === 'vip' ? 2 : 1) * rush) + (tb.ship ? Math.round(t.paid * .4) : 0);
      if (sm && t.sy > 0) { const x = Math.round(t.paid * .6); S.score += x; ev(S, 'sync', tb.x + tb.w / 2, tb.y + .5, x, t.o.length); }
      S.streak++; S.best = Math.max(S.best, S.streak); S.full++; S.score += tip; t.st = 'eat'; t.t = tb.ship ? 1.5 : t.type === 'slow' ? 13 : 5.5; ev(S, 'full', tb.x + tb.w / 2, tb.y + .5, tip, S.streak);
    }
  }

  // ---------- vật chạy theo tuyến ----------
  function carState(car, t) {
    const u = t - car.offset; if (u < 0) return { on: false, warn: -u < 2 }; const k = u % car.period, s = k * car.speed, end = car.L + car.len;
    if (s < end) return { on: true, s }; return { on: false, warn: car.period - k < 2 };
  }
  function carPoint(car, s) { s = Math.max(0, Math.min(car.L, s)); for (let i = 0; i < car.seg.length; i++) { if (s <= car.seg[i] || i === car.seg.length - 1) { const a = car.path[i], b = car.path[i + 1], k = car.seg[i] ? s / car.seg[i] : 0; return { x: a[0] + (b[0] - a[0]) * k + .5, y: a[1] + (b[1] - a[1]) * k + .5, dx: (b[0] - a[0]) / car.seg[i], dy: (b[1] - a[1]) / car.seg[i] }; } s -= car.seg[i]; } }

  // ---------- di chuyển (client dùng lại để dự đoán) ----------
  const JT = .62;
  function move(G, p, ix, iy) {
    const S = G.S, M = G.M; let l = Math.hypot(ix, iy); if (l > 1) { ix /= l; iy /= l; l = 1; } if (l < .15) { ix = iy = 0; l = 0; }
    if (p.stun > 0) { ix = iy = 0; l = 0; }
    if (l) { p.fx = ix / l; p.fy = iy / l; }
    const c = cellAt(p.x, p.y), o = over(G, c); let sp = SPEED * (G.M.map.spd || 1) * (o === ',' ? G.M.map.slow || .55 : 1), ax = ix * sp, ay = iy * sp;
    if (p.d > 0) { ax = p.fx * SPEED * 2.3; ay = p.fy * SPEED * 2.3; }
    const ice = o === '*', k = p.stun > 0 ? .12 : ice ? (l ? .075 : p.work >= 0 ? .5 /* đang cắt, rửa thì vịn vào quầy, không trượt đi */ : .03) : .55; p.vx += (ax - p.vx) * k; p.vy += (ay - p.vy) * k; if (!l && !ice && Math.hypot(p.vx, p.vy) < .05) p.vx = p.vy = 0;
    let vx = p.vx, vy = p.vy; const b = p.work < 0 && DIRS[o]; if (b) { vx += b[0] * (M.map.beltSpeed || 1.9); vy += b[1] * (M.map.beltSpeed || 1.9); }
    if (M.wind && p.stun <= 0 && p.work < 0) { const w = windAt(G, c); vx += w[0]; vy += w[1]; }
    const ow = ONEWAY[o]; if (ow) { if (vx * ow[0] < 0) vx = 0; if (vy * ow[1] < 0) vy = 0; }
    let nx = p.x + vx * DT, ny = p.y + vy * DT; const nc = cellAt(nx, ny), no = ONEWAY[over(G, nc)];
    if (no && nc !== c) { if ((nx - p.x) * no[0] < 0) nx = p.x; if ((ny - p.y) * no[1] < 0) ny = p.y; }
    for (let it = 0; it < 2; it++) { const X = Math.floor(nx), Y = Math.floor(ny); for (let y = Y - 1; y <= Y + 1; y++) for (let x = X - 1; x <= X + 1; x++) {
      const cc = (x < 0 || y < 0 || x >= W || y >= H) ? -1 : y * W + x; if (cc !== -1 && !solid(G, cc) ) continue;
      const qx = Math.max(x, Math.min(x + 1, nx)), qy = Math.max(y, Math.min(y + 1, ny)), dx = nx - qx, dy = ny - qy, d = Math.hypot(dx, dy);
      if (d < R) { if (d > 1e-6) { nx = qx + dx / d * R; ny = qy + dy / d * R; } else { const wasX = Math.floor(p.x), wasY = Math.floor(p.y); if (wasX !== x) nx = p.x; if (wasY !== y) ny = p.y; if (wasX === x && wasY === y) { const sap = G.M.crAt[cc] && G.S.cr[cc] < 0; unstick(G, p); if (sap && p.stun <= 0) { /* cầu sập ngay dưới chân: rơi tõm rồi leo lên */ p.stun = 1; p.st.fall++; ev(G.S, 'plop', cx(cc), cy(cc), p.i); } return; } } }
    } }
    if (l) p.mv = 1; else p.mv = 0;
    p.vx = Math.abs(nx - p.x) < 1e-4 ? 0 : p.vx; p.vy = Math.abs(ny - p.y) < 1e-4 ? 0 : p.vy; p.x = nx; p.y = ny;
  }
  function unstick(G, p) { let b = -1, bd = 99; for (let c = 0; c < W * H; c++) if (!solid(G, c)) { const d = Math.hypot(cx(c) - p.x, cy(c) - p.y); if (d < bd) { bd = d; b = c; } } if (b >= 0) { p.x = cx(b); p.y = cy(b); p.vx = p.vy = 0; } }
  function windAt(G, c) { const w = G.M.wind, t = now(G.S), i = Math.floor(t / w.period) % w.dirs.length, d = w.dirs[i], f = w.force || 1.5; if (w.cells && !w.cells.some(([x, y]) => y * W + x === c)) return [0, 0]; const k = Math.min(1, (t % w.period) / 1.2); if (d.length > 2) { const y = c / W | 0, row = d.find(r => r[0] === y || (r[3] !== undefined && y >= r[0] && y <= r[3])); return row ? [row[1] * f * k, row[2] * f * k] : [0, 0]; } return [d[0] * f * k, d[1] * f * k]; }
  function portalLink(G, c) { const P = G.M.floorPortals, i = P.indexOf(c); if (i < 0) return -1; if (!G.M.shift) return P[i ^ 1]; const k = Math.floor(now(G.S) / G.M.shift.period) % 3, L = [[1, 0, 3, 2], [2, 3, 0, 1], [3, 2, 1, 0]][k]; const base = i - i % 4; return P[base + L[i % 4]] === undefined ? P[i ^ 1] : P[base + L[i % 4]]; }

  function throwItem(G, p) { const S = G.S; S.fly.push({ tm: p.nd > 0 ? Math.min(G.M.map.thr || .46, p.nd / 9.5) : 0, /* ngắm một chỗ thì rơi đúng chỗ đó, vuốt thì bay hết tầm */ id: S.fid++, it: p.h, x: p.x, y: p.y, dx: p.fx, dy: p.fy, t: 0, by: p.i }); p.h = null; p.st.thr++; ev(S, 'throw', p.x, p.y, p.i); }
  function land(G, f) {
    const S = G.S, c = cellAt(f.x, f.y), ch = tile(G, c), it = f.it;
    if (it.id === 'wood' && roomCui(G, c)) { addCui(G, c); return; }
    if (interactive(ch) && isSlot(ch)) { const s = S.slots[c]; if ((!s || !s.it) && canPlace(G, c, it)) { setSlot(S, c, it, f.by); ev(S, 'put', cx(c), cy(c)); pipe(G, c); return; } if (s && s.it && s.it.k === 'd' && canJoin(G.M, s.it.p, it.id)) { fits(G, s.it, it.id, cx(c), cy(c)); s.it.p.push(it.id); s.it.by |= it.by; joined(G, null, s.it, cx(c), cy(c)); return; } }
    if (ch === 'T' && it.k === 'n' && it.id !== 'wood') { ev(S, 'trash', cx(c), cy(c)); return; }
    if (ch === '~' || (G.M.crAt[c] && S.cr[c] < 0)) { gone(G, it); ev(S, 'plop', f.x, f.y); return; }
    let x = f.x, y = f.y; if (c < 0 || solid(G, c)) { const q = { x: f.x - f.dx * .5, y: f.y - f.dy * .5, vx: 0, vy: 0 }; if (solid(G, cellAt(q.x, q.y))) unstick(G, q); x = q.x; y = q.y; }
    for (let k = 0; k < 8 && S.floor.some(o => Math.hypot(o.x - x, o.y - y) < .34); k++) { const a = k * 2.4 + 1, X = x + Math.cos(a) * .42, Y = y + Math.sin(a) * .42, q = cellAt(X, Y); if (q >= 0 && !solid(G, q) && tile(G, q) !== '~' && !(G.M.crAt[q] && S.cr[q] < 0)) { x = X; y = Y; } }
    S.floor.push({ id: S.fid++, it, x, y, t: 0 }); if (S.floor.length > 14) { const i = S.floor.findIndex(o => o.it.k === 'n'); gone(G, S.floor.splice(Math.max(0, i), 1)[0].it); } ev(S, 'drop', x, y);
  }

  /* kẻ trộm: st 0 rình, 1 đang tới, 2 ngồi trên quầy sắp chộp, 3 chạy về. Tới gần hoặc la làng là nó bỏ chạy */
  /* chỗ khô gần nhất: đồ giật lại từ tay khỉ, đồ trên cầu vừa sập không rơi oan xuống nước */
  function khoGan(G, x, y) { let b = -1, bd = 1e9; for (let c = 0; c < W * H; c++) { if (solid(G, c) || tile(G, c) === '~' || G.M.crAt[c] && G.S.cr[c] < 0) continue; const d = Math.hypot(cx(c) - x, cy(c) - y); if (d < bd) { bd = d; b = c; } } return b; }
  function scare(G, m, p) { const S = G.S; if (m.st < 1 || (m.st === 3 && !m.it)) return; m.st = 3; if (p) p.st.scare++; ev(S, 'scare', m.x, m.y, p ? p.i : -1, m.it ? 1 : 0); if (m.it) { const it = m.it; m.it = null; if (p && !p.h) p.h = by(p, it); else { const c0 = cellAt(m.x, m.y), ch = c0 < 0 ? '#' : tile(G, c0), uot = c0 < 0 || ch === '~' || ch === 'T' || ch === '#' || G.M.crAt[c0] && S.cr[c0] < 0, k = uot ? khoGan(G, m.x, m.y) : -1; land(G, { it, x: k < 0 ? m.x : cx(k), y: k < 0 ? m.y : cy(k), dx: 0, dy: 0, by: 0 }); } } }
  function thieves(G) {
    const S = G.S, h = G.M.thief, sp = h.speed || 3.1; for (const m of S.mk) {
      if (m.st) for (const p of S.P) if (p.stun <= 0 && Math.hypot(p.x - m.x, p.y - m.y) < (m.st === 3 ? .8 : 1.12)) { scare(G, m, p); break; }
      if (m.st === 0) { if (S.time < 9) continue; m.t -= DT; if (m.t > 0) continue; let b = -1, bs = 0; for (const k in S.slots) { const c = +k, s = S.slots[k], ch = tile(G, c); if (!s.it || s.fire || (ch !== '=' && ch !== 'C') || S.mk.some(o => o !== m && o.st && o.c === c)) continue; const v = s.it.k === 'd' ? (s.it.p.length ? 3 : 0) : s.it.k === 'n' && DM.MADE[s.it.id] ? 1.5 : 0; if (!v || S.P.some(p => Math.hypot(p.x - cx(c), p.y - cy(c)) < 1.7)) continue; const q = v + rnd(S); if (q > bs) { bs = q; b = c; } } if (b < 0) { m.t = 2.5; continue; } m.c = b; m.st = 1; ev(S, 'mkgo', m.x, m.y, b); continue; }
      const tx = m.st === 3 ? m.hx : cx(m.c), ty = m.st === 3 ? m.hy : cy(m.c), dx = tx - m.x, dy = ty - m.y, d = Math.hypot(dx, dy);
      if (m.st === 2) { m.t -= DT; if (!(S.slots[m.c] && S.slots[m.c].it)) { m.st = 3; continue; } if (m.t <= 0) { m.it = takeFrom(S, m.c); m.st = 3; ev(S, 'steal', m.x, m.y, m.c); } continue; }
      if (m.st === 1 && !(S.slots[m.c] && S.slots[m.c].it)) { m.st = 3; continue; }
      const v = sp * DT * (m.st === 3 ? (m.it ? 1.05 : 1.7) : 1); if (d > v) { m.x += dx / d * v; m.y += dy / d * v; continue; } m.x = tx; m.y = ty; if (m.st === 1) { m.st = 2; m.t = h.grab || 1.3; } else { if (m.it) { gone(G, m.it); ev(S, 'lost', m.x, m.y); } m.it = null; m.st = 0; m.c = -1; m.t = h.every || 20; }
    }
  }

  /* bếp đang thiếu gì nhất: đồ đang nấu, đang cắt, đang cầm trên tay đều tính là đã có người lo, kẻo gọi ra một phần thừa.
     ti >= 0 thì chỉ xét bàn đó. → {k: 'bung' món xong nằm trên quầy | 'need' thiếu một phần | 'wash' hết đĩa sạch, a} */
  function thieu(G, p, ti) {
    const S = G.S, kho = []; const nap = (it, c) => { if (!it) return; if (it.k === 'n') kho.push({ id: it.id, n: it.n || 1, c }); else if (it.k === 'd' && it.p.length) kho.push({ d: it.p.slice(), c, toi: it === p.h }); };
    for (const c in S.slots) if (!S.slots[c].burnt) nap(S.slots[c].it, +c); S.P.forEach(q => nap(q.h, -1)); S.floor.forEach(f => nap(f.it, -1)); (S.fly || []).forEach(f => nap(f.it, -1)); S.P.forEach(q => { const ch = q.to && !q.h ? tile(G, q.to - 1) : ''; if (ch && isCrate(ch)) kho.push({ id: CRATES[ch], n: 1, c: -1 }); }); /* bạn đang đi tới thùng đó rồi */
    const ra = (id, q) => { for (let c = q; c; c = DM.MADE[c] && DM.MADE[c].from) if (c === id) return true; return false; }, L = []; S.T.forEach((t, i) => { if (t.st === 'food' && (ti < 0 || ti === i)) t.o.forEach((o, k) => { if (!t.g[k]) L.push([o, t.pat / t.pm]); }); }); L.sort((a, b) => a[1] - b[1]);
    const cua = L.map(([o]) => { const R = RECIPES[o].parts, D = kho.filter(z => z.d && !z.het && z.d.every(q => R.includes(q))).sort((a, b) => !!b.toi - !!a.toi || b.d.length - a.d.length)[0]; if (D) D.het = 1; return [o, D]; }); cua.sort((a, b) => !!(b[1] && b[1].toi) - !!(a[1] && a[1].toi));
    let out = null, bung = null; for (const [o, D] of cua) { const R = RECIPES[o].parts, m = R.filter(q => !(D && D.d.includes(q))); if (!m.length) { if (D.c >= 0 && !bung) bung = { k: 'bung', a: D.c }; continue; } for (const q of m) { const z = kho.find(z => !z.d && z.n > 0 && z.id === q) || kho.find(z => !z.d && z.n > 0 && ra(z.id, q)); if (z) { if (z.id !== q && z.n === 1 && !z.nhan) { z.nhan = 1; z.n = DM.MADE[q].n || 1; } z.n--; } else if (!out) out = { k: 'need', a: q, toi: !!(D && D.toi) }; } }
    if (out && out.toi) return out; if (bung) return bung;
    if (G.M.map.dirty && L.length && !S.P.some(q => q.h && q.h.k === 'd' && !q.h.p.length)) { let sach = 0, d = -1, b = -1; for (const c in S.slots) { const s = S.slots[c]; if (s.c > 0 || s.n > 0 || s.it && s.it.k === 'd' && !s.it.p.length) sach = 1; if (s.d > 0) d = +c; } if (!sach) { S.T.forEach((t, i) => { if (t.st === 'dirty' && b < 0) b = G.M.tables[i].y * W + G.M.tables[i].x; }); if (d >= 0 || b >= 0) return { k: 'wash', a: d >= 0 ? d : b }; } }
    return out;
  }
  /* số bước đi thật từ chỗ p tới cạnh ô c (bàn rộng w ô); 99 = không có đường */
  function buoc(G, p) { const a = cellAt(p.x, p.y), D = new Int16Array(W * H).fill(99), Q = [a], ke = c => [c % W ? c - 1 : -1, c % W < W - 1 ? c + 1 : -1, c - W, c + W].filter(n => n >= 0 && n < W * H); if (a >= 0) D[a] = 0; for (let h = 0; h < Q.length; h++) for (const n of a < 0 ? [] : ke(Q[h])) if (D[n] === 99 && !solid(G, n)) { D[n] = D[Q[h]] + 1; Q.push(n); } return (c, w) => { let m = 99; for (let i = 0; i < w; i++) for (const n of ke(c + i)) m = Math.min(m, D[n]); return m; }; }
  /* giao lời GỌI cho một bạn cụ thể: bạn rảnh tay, không đang dở việc, gần nhất. Chưa ai rảnh thì đợi tới khi có người */
  function nho(G) {
    const S = G.S, g = S.goi, [k, a] = g.v; let b = -1, bd = 1e9; for (const p of S.P) { if (p.i === g.by || p.h || p.work >= 0 || p.stun > 0) continue; let C = []; if (k === 'order') C = [G.M.tables[a].y * W + G.M.tables[a].x]; else if (k === 'need') { const r = DM.rawOf(a); for (let c = 0; c < W * H; c++) { const ch = tile(G, c); if (isCrate(ch) && CRATES[ch] === r) C.push(c); } } else C = [a]; if (!C.length) continue; const B = buoc(G, p); for (const c of C) { const d = B(c, k === 'order' ? G.M.tables[a].w : 1) + (p.bot ? 2 : 0) + (p.to ? 3 : 0) + (S.tick - (p.dt || 0) > 450 && !p.bot ? 6 : 0); if (d < 90 && d < bd) { bd = d; b = p.i; g.c = c; } } }
    if (b >= 0) g.to = b;
  }
  /* lời gọi còn đáng làm không */
  function goiCon(G) { const S = G.S, g = S.goi; if (!g || !g.v) return false; const [k, a] = g.v, s = S.slots[a]; return k === 'order' ? S.T[a].st === 'order' : k === 'bung' ? !!(s && s.it && s.it.k === 'd' && s.it.p.length) : k === 'wash' ? tile(G, a) === 'k' ? S.T[G.M.tableAt[a]].st === 'dirty' : !!(s && s.d > 0) : true; }
  function shout(G, p, call) {
    const S = G.S, M = G.M; if (!call && p.tgt >= 0 && tile(G, p.tgt) === 'k' && S.P.length > 1) { const ti = M.tableAt[p.tgt], t = S.T[ti]; if (t.st === 'food') { t.cl = t.cl === p.i + 1 ? 0 : p.i + 1; ev(S, 'claim', p.x, p.y, ti, p.i); if (t.cl) { p.say = ['mine', ti]; p.sayT = 1.8; } return; } } if (p.scd > 0) return; p.scd = 7; p.st.shout++; let say = null, w = 9;
    for (const c in S.slots) { const s = S.slots[c]; if (s.fire) say = ['fire']; }
    if (!say) S.T.forEach((t, i) => { const q = t.pat / t.pm; if ((t.st === 'order' || t.st === 'food') && q < .3 && q < w) { w = q; say = ['hurry', i]; } });
    const th = say && say[0] === 'fire' ? null : thieu(G, p, say ? say[1] : -1); let viec = say && say[0] === 'hurry' ? S.T[say[1]].st === 'order' ? { c: say[1] } : th : null;
    /* đang cầm đĩa dở: kêu đúng phần đĩa này còn thiếu trước đã */ if (!say && th && th.toi) say = [th.k, th.a];
    if (!say) S.T.forEach((t, i) => { if (!say && t.st === 'order') say = ['order', i]; });
    if (!say && th) say = [th.k, th.a];
    p.say = say || ['yo']; p.sayT = 2.6; S.goi = say && { k: say[0], a: say[1], by: p.i, t: S.tick + (call ? 210 : 150), v: call && say[0] !== 'fire' ? say[0] === 'hurry' ? viec && viec.k ? [viec.k, viec.a] : viec ? ['order', say[1]] : null : say : null, to: -1, c: -1 }; if (S.goi && S.goi.v) nho(G); let hit = 0; S.T.forEach((t, i) => { if (t.st !== 'order' && t.st !== 'food') return; const tb = M.tables[i]; if (Math.hypot(tb.x + tb.w / 2 - p.x, tb.y + .5 - p.y) < 3.2) { t.pat = Math.min(t.pm, t.pat + t.pm * .1); hit++; } }); ev(S, 'shout', p.x, p.y, p.i, hit); for (const m of S.mk) if (Math.hypot(m.x - p.x, m.y - p.y) < 4.6) scare(G, m, p);
  }

  // ---------- khách ----------
  /* đợt khách kế tiếp: {i, in, dish}. Món chủ đạo báo trước để cả bếp nấu sẵn */
  /* đèn trôi (map có glow) soi trúng bàn nào: khách bàn đó mải ngắm nên không sốt ruột, bưng tới lúc ấy ăn thêm */
  const lampX = (x, dx, p, t) => dx ? x + Math.sin(t / (p || 18) * Math.PI * 2) * dx : x;
  function lit(G, i) { const M = G.M; if (!M.map.glow || !M.dark) return false; const tb = M.tables[i], t = now(G.S); return M.dark.lamps.some(([x, y, r, dx, p]) => dx && Math.hypot(lampX(x, dx, p, t) + .5 - tb.x - tb.w / 2, y - tb.y) < r * .85 + (tb.w - 1) * .4); }
  function nextWave(G) { const w = G.M.map.waves; if (!w) return null; const el = now(G.S), i = w.findIndex(q => q.t > el); return i < 0 ? null : { i, in: w[i].t - el, dish: waveDish(G, i) }; }
  /* phà: chạy run giây rồi đậu stop giây, bến trái và bến phải luân phiên. side 0 = trái, 1 = phải; left = giây tới lúc cập / rời bến */
  function phaAt(G, t) { const k = G.M.map.pha; if (!k) return null; if (t === undefined) t = now(G.S); const c = k.run + k.stop, n = Math.floor(t / c), u = t - n * c, dock = u >= k.run; return { n, side: n % 2, dock, left: dock ? c - u : k.run - u, u, c, run: k.run, stop: k.stop }; }
  const sideOf = tb => tb.x < W / 2 ? 0 : 1;
  function docked(G, ti) { const tb = G.M.tables[ti]; if (!G.M.map.pha || !tb.ship) return true; const f = phaAt(G); return f.dock && f.side === sideOf(tb); }
  /* rời bến này là khách bến kia báo món: có trọn quãng sông để làm sẵn */
  function ferry(G) {
    const S = G.S, M = G.M, f = phaAt(G); if (f.dock !== S.phD) { if (S.phD !== undefined) ev(S, f.dock ? 'cap' : 'roi', f.side ? 15.5 : .5, 5, f.side); S.phD = f.dock; }
    if (S.phN === f.n) return; S.phN = f.n; if (S.time < f.run + 5) return; const L = M.tables.map((t, i) => i).filter(i => M.tables[i].ship && sideOf(M.tables[i]) === f.side && S.T[i].st === 'empty'); let cost = 0; const n = Math.min(L.length, [1, 1, 1, 2, 2][S.n]);
    for (let j = 0; j < n; j++) { const i = L.splice(Math.floor(rnd(S) * L.length), 1)[0], t = S.T[i]; cost += spawn(G, i, 3); t.st = 'food'; t.pm = f.c; t.pat = f.left + (f.dock ? 0 : f.stop); ev(S, 'ship', M.tables[i].x + .5, M.tables[i].y + .5, i); }
    if (!M.map.waves) S.spawnT += cost / (EFF[S.n] * loadOf(G));
  }
  /* giờ vàng: cứ hot giây đổi một món được chuộng, bưng món đó ăn thêm nửa tiền */
  function hotDish(G) { const k = G.M.map.hot; if (!k) return null; const m = G.M.menu, el = now(G.S), i = Math.floor(el / k); return { r: m[(i + 1) % m.length], next: m[(i + 2) % m.length], in: k - el % k, i }; }
  function waveDish(G, i) { const m = G.M.menu; return m[(i * (m.length > 2 ? 2 : 1) + G.M.map.waves.length) % m.length]; }
  function pickRecipe(G) { const S = G.S, M = G.M; let r; if (M.map.hot && rnd(S) < .45) return hotDish(G).r; if (M.map.waves && S.waveI > 0 && rnd(S) < .65) return waveDish(G, S.waveI - 1); for (let k = 0; k < 4; k++) { r = M.menu[Math.floor(rnd(S) * M.menu.length)]; if (!(S.last[0] === r && S.last[1] === r)) break; } S.last = [r, S.last[0]]; return r; }
  function dwell(G) { return G.M.map.dirty ? 3 : 0; }
  function spawn(G, ti, size) {
    const S = G.S, M = G.M, t = S.T[ti], tb = M.tables[ti], g = M.map.guests || {}; let type = '', u = rnd(S); for (const k in g) { if (u < g[k]) { type = k; break; } u -= g[k]; }
    if (type === 'group') size = Math.max(2, size); size = Math.min(size, tb.cap); if (tb.ship) { type = 'ship'; size = M.map.pha ? [1, 1, 2, 2, 2][S.n] : Math.min(3, S.n + 1); } t.type = type; t.sy = 0; t.o = []; t.g = []; const same = pickRecipe(G); for (let i = 0; i < size; i++) { t.o.push(type === 'group' ? same : (i ? pickRecipe(G) : same)); t.g.push(0); }
    let bd = 99; let di = 0; M.doors.forEach((d, i) => { const e = Math.hypot(d[0] - tb.x, d[1] - tb.y); if (e < bd) { bd = e; di = i; } }); t.cl = 0; t.st = 'walk'; t.t = Math.min(5, bd / 3.2 + .3); t.tw = t.t; t.door = di; t.pm = 34 * patK(G, t); t.pat = t.pm; t.paid = 0; t.dn = 0; t.look = Math.floor(rnd(S) * 9999); ev(S, 'enter', M.doors[di] ? M.doors[di][0] + .5 : 0, M.doors[di] ? M.doors[di][1] + .5 : 0, ti);
    let cost = 0; t.o.forEach(o => { cost += RECIPES[o].cost + dwell(G); }); return cost + 3;
  }
  function guests(G) {
    const S = G.S, M = G.M, map = M.map, free = [], bay = []; let busy = 0; S.T.forEach((t, i) => { if (M.tables[i].ship) { if (t.st === 'empty') bay.push(i); } else if (t.st === 'empty') free.push(i); else busy++; });
    if (map.pha) ferry(G); if (map.ship && S.time > 24) { S.shT = (S.shT === undefined ? map.waves ? 26 : 9 : S.shT) - DT; if (S.shT <= 0 && bay.length) { const cost = spawn(G, bay[Math.floor(rnd(S) * bay.length)], 3); S.shT = map.ship * [1, map.waves ? 2.4 : 1.4, 1.15, 1.05, 1][S.n]; if (!map.waves) S.spawnT += cost / (EFF[S.n] * loadOf(G)); } }
    if (map.waves) { const el = now(S); if (S.waveI < map.waves.length && el >= map.waves[S.waveI].t) { S.wq = (S.wq || 0) + Math.max(1, Math.round(map.waves[S.waveI].n * [0, .4, .65, .85, 1][S.n])); S.waveI++; ev(S, 'wave', 8, 1); } S.spawnT -= DT; if (S.wq > 0 && free.length && S.spawnT <= 0) { spawn(G, free[Math.floor(rnd(S) * free.length)], 1 + Math.floor(rnd(S) * partyCap(G))); S.wq--; S.spawnT = .8; } return; }
    S.spawnT -= DT * (S.time < 40 ? 1.3 : 1); if (busy === 0 && S.spawnT > 2) S.spawnT = 2; if (S.time < 9) return;
    if (S.spawnT <= 0 && free.length) { const pc = partyCap(G), el = now(S), size = el < 6 ? 1 : 1 + Math.floor(rnd(S) * pc); const cost = spawn(G, free[Math.floor(rnd(S) * free.length)], size); const ramp = .82 + .3 * Math.min(1, el / 70); S.spawnT = cost / (EFF[S.n] * loadOf(G) * ramp); }
    else if (S.spawnT < -3) S.spawnT = -3;
  }

  // ---------- một tick ----------
  /* inputs[i] = {x,y, a,b,d}: a,b,d là SỐ LẦN bấm cộng dồn (mất gói không mất bấm) */
  function step(G, inputs) {
    const S = G.S, M = G.M; if (S.over) return; if (S.pre > 0) { S.pre -= DT; S.P.forEach((p, i) => { const q = inputs[i]; if (q) { p.ia = q.a | 0; p.ib = q.b | 0; p.id = q.d | 0; p.is = q.s | 0; } }); if (S.pre <= 0) { S.pre = 0; ev(S, 'go', 8, 5); } return; }
    S.tick++; S.time -= DT; const t = now(S);
    if (S.time <= 0) { S.time = 0; /* món đã tới sát bàn lúc hết giờ: vẫn tính */ for (const p of S.P) if (p.h && p.h.k === 'd' && p.stun <= 0 && p.tgt >= 0 && tile(G, p.tgt) === 'k') { const r = resolve(G, p, 'a', p.tgt); if (r && r.a === 'serve') apply(G, p, r, p.tgt); } S.over = 1; ev(S, 'end', 8, 5); return; }
    if (Math.abs(S.time - 40) < DT / 2 && !M.map.waves) ev(S, 'rush', 8, 5); if (S.time < 10 && Math.floor(S.time) !== Math.floor(S.time + DT)) ev(S, 'tick', 8, 5);
    if (M.phase) phaseStep(G, t);
    if (M.rain) { const k = t % M.rain.period, on = k >= M.rain.period - M.rain.dur ? 1 : 0; if (on !== S.rain) { S.rain = on; ev(S, on ? 'rain' : 'dry', 8, 2); } }
    if (M.crumble) for (const c in S.cr) if (S.cr[c] < 0) { S.cr[c] += DT; if (S.cr[c] >= 0) { delete S.cr[c]; ev(S, 'regrow', cx(+c), cy(+c)); } }
    // cổng
    M.gates.forEach((g, i) => { if (g.period) { const w = gateWin(g, t); if (w > 0) { if (S.gates[i] <= 0) ev(S, 'gate', g.cells[0][0] + .5, g.cells[0][1] + .5, 1); S.gates[i] = Math.max(w, .05); } else if (S.gates[i] > 0) { if (S.P.some(p => M.gateAt[cellAt(p.x, p.y)] === i)) S.gates[i] = .05; else { S.gates[i] = 0; ev(S, 'gate', g.cells[0][0] + .5, g.cells[0][1] + .5, 0); } } return; } if (!g.plates) return; let on = false; for (const p of S.P) if (M.plateAt[cellAt(p.x, p.y)] === i) on = true; const hold = S.n === 1 ? (g.hold1 || 9) : (g.hold || .6); if (on) { if (S.gates[i] <= 0) ev(S, 'gate', g.cells[0][0] + .5, g.cells[0][1] + .5, 1); S.gates[i] = hold; } else if (S.gates[i] > 0) { const inside = S.P.some(p => M.gateAt[cellAt(p.x, p.y)] === i); if (!inside || S.gates[i] > .1) S.gates[i] -= DT; if (S.gates[i] <= 0) ev(S, 'gate', g.cells[0][0] + .5, g.cells[0][1] + .5, 0); } });
    if (S.goi && S.goi.v) { const g = S.goi, z = S.P[g.to]; if (S.tick > g.t || !goiCon(G)) S.goi = null; else if ((!z || z.h || z.work >= 0) && S.tick % 6 === 0) { g.to = -1; nho(G); } }
    // người chơi
    for (const p of S.P) {
      if (!p.bot && inputs[p.i]) { const q = inputs[p.i], k = (q.a | 0) + (q.b | 0) + (q.d | 0) + (q.s | 0); if (k !== p.dk || Math.hypot(q.x || 0, q.y || 0) > .15 || p.work >= 0 || p.stun > 0 || M.plateAt[cellAt(p.x, p.y)] !== undefined) { p.dk = k; p.dt = S.tick; } } /* dt = lần cuối người này còn điều khiển */ { const t = (inputs[p.i] || {}).t | 0; p.to = t > 0 && t <= W * H ? t : 0; } /* ô đang đi tới, chỉ để vẽ và chia việc */
      const q = inputs[p.i] || { x: 0, y: 0, a: p.ia | 0, b: p.ib | 0, d: p.id | 0, s: p.is | 0 }; p.d = Math.max(0, p.d - DT); p.dcd = Math.max(0, p.dcd - DT); p.stun = Math.max(0, p.stun - DT); p.scd = Math.max(0, p.scd - DT); if (p.sayT > 0) { p.sayT -= DT; if (p.sayT <= 0) p.say = null; }
      if (p.ia === undefined) { p.ia = q.a | 0; p.ib = q.b | 0; p.id = q.d | 0; p.is = q.s | 0; } /* người chơi vừa tải lại trang: số đếm lệnh về 0, đếm lại từ đó, không thì mọi cú chạm bị bỏ qua */ if ((q.a | 0) < p.ia) p.ia = q.a | 0; if ((q.b | 0) < p.ib) p.ib = q.b | 0; if ((q.d | 0) < p.id) p.id = q.d | 0; if ((q.s | 0) < (p.is | 0)) p.is = q.s | 0; if ((q.s | 0) > (p.is | 0)) { p.is = q.s | 0; shout(G, p, 1); }
      if (p.jp > 0) { p.jp = Math.max(0, p.jp - DT); p.x += p.vx * DT; p.y += p.vy * DT; p.tgt = -1; p.work = -1;
        // xiếc: bưng món nhún qua đầu bóng, mỗi đĩa ăn thêm một lần
        if (p.h && p.h.k === 'd' && p.h.p.length && !p.h.xi) for (const car of M.cars) if (car.kind === 'ball') { const cs = carState(car, t), a = cs.on && DM.carPoint(car, cs.s); if (a && Math.hypot(a.x - p.x, a.y - p.y) < 1.5) { p.h.xi = 1; S.score += 10; ev(S, 'stunt', p.x, p.y, 10, p.i); break; } }
        if (p.jp <= 0) { p.x = cx(p.jt); p.y = cy(p.jt); p.vx *= .3; p.vy *= .3; ev(S, 'land', p.x, p.y, p.i); } if ((q.a | 0) > p.ia) { p.ia = q.a | 0; p.ba = .16; } p.ib = q.b | 0; p.id = q.d | 0; continue; }
      const ox = p.x, oy = p.y, oc = cellAt(p.x, p.y); if ((q.d | 0) > p.id) { p.id = q.d | 0; if (p.dcd <= 0 && p.stun <= 0) { p.d = .17; p.dcd = .75; if (Math.hypot(q.x, q.y) > .15) { const l = Math.hypot(q.x, q.y); p.fx = q.x / l; p.fy = q.y / l; } ev(S, 'dash', p.x, p.y, p.i); } }
      move(G, p, q.x || 0, q.y || 0); p.st.dist += Math.hypot(p.x - ox, p.y - oy); const nc = cellAt(p.x, p.y);
      if (M.crumble && nc !== oc && M.crAt[oc] && !(S.cr[oc] < 0)) { S.cr[oc] = (S.cr[oc] === undefined ? M.crumble.uses : S.cr[oc]) - 1; if (S.cr[oc] <= 0) { S.cr[oc] = -(M.crumble.regrow || 15); ev(S, 'crumble', cx(oc), cy(oc)); } else ev(S, 'crack', cx(oc), cy(oc)); }
      if (M.floorPortals.length) { const lk = portalLink(G, nc); if (lk < 0) p.tp = -1; else if (p.tp !== nc && Math.hypot(p.x - cx(nc), p.y - cy(nc)) < .42) { ev(S, 'tp', p.x, p.y, 0); p.x = cx(lk); p.y = cy(lk); p.tp = lk; ev(S, 'tp', p.x, p.y, 1); } }
      if (M.hasJump && p.stun <= 0) { const to = M.jumpAt[nc]; if (to !== undefined && Math.hypot(p.x - cx(nc), p.y - cy(nc)) < .4) { p.jp = JT; p.jt = to; p.vx = (cx(to) - p.x) / JT; p.vy = (cy(to) - p.y) / JT; const l = Math.hypot(p.vx, p.vy) || 1; p.fx = p.vx / l; p.fy = p.vy / l; p.d = 0; ev(S, 'jump', p.x, p.y, p.i); continue; } }
      p.tgt = p.stun > 0 ? -1 : pickTarget(G, p); if (p.work >= 0 && p.stun <= 0 && Math.hypot(q.x || 0, q.y || 0) <= .3 && Math.hypot(p.x - cx(p.work), p.y - cy(p.work)) < 1.4) p.tgt = p.work;
      if (p.tgt >= 0) { const rb = resolve(G, p, 'b', p.tgt); if (rb && rb.a) { p.lb = p.tgt; p.lbt = S.tick; } }
      const na = q.a | 0, nb = q.b | 0; if (na > p.ia) { p.ia = na; p.ba = .16; } if (nb > p.ib) { p.ib = nb; p.bb = .16; p.nd = Math.max(0, Math.min(9, (q.n | 0) / 10)); }
      if (p.stun <= 0) {
        if (p.ba > 0) { if (pressA(G, p, p.ba <= DT * 1.5)) p.ba = 0; else p.ba = Math.max(0, p.ba - DT); }
        if (p.bb > 0) { if (pressB(G, p, p.bb <= DT * 1.5)) p.bb = 0; else p.bb = Math.max(0, p.bb - DT); }
        if (p.work >= 0) { if (Math.hypot(q.x || 0, q.y || 0) > .3 || p.tgt !== p.work) p.work = -1; else working(G, p); }
      } else p.work = -1;
    }
    for (let i = 0; i < S.P.length; i++) for (let j = i + 1; j < S.P.length; j++) { const a = S.P[i], b = S.P[j]; if (a.jp > 0 || b.jp > 0) continue; let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d < .5) { if (d < .01) { dx = .01 * (i + 1); dy = .007; d = Math.hypot(dx, dy); } /* bot không đẩy người đang đứng yên đi chỗ khác: bot tự lách */ const f = (.5 - d) * .22, ya = b.bot && !a.bot && !a.mv, yb = a.bot && !b.bot && !b.mv; if (!ya) nudge(G, a, -dx / d * f, -dy / d * f); if (!yb) nudge(G, b, dx / d * f, dy / d * f); } }
    // xe
    for (const car of M.cars) { const cs = carState(car, t); const w0 = carState(car, t - DT); if (cs.warn && !w0.warn) ev(S, 'horn', car.path[0][0] + .5, car.path[0][1] + .5, car.kind); if (!cs.on) continue; for (let s = cs.s - car.len; s <= cs.s; s += .45) { if (s < 0 || s > car.L) continue; const q = carPoint(car, s); for (const p of S.P) { const d = Math.hypot(p.x - q.x, p.y - q.y); if (d < car.w / 2 + .22 && p.stun <= 0 && !(p.inv > 0) && !(p.jp > 0)) { p.stun = .9; p.inv = 1.8; let sx = -q.dy, sy = q.dx; if ((p.x - q.x) * sx + (p.y - q.y) * sy < 0) { sx = -sx; sy = -sy; } p.vx = sx * 9 + q.dx * 3; p.vy = sy * 9 + q.dy * 3; p.st.hit++; ev(S, 'hit', p.x, p.y, p.i); } } } }
    for (const p of S.P) if (p.inv > 0) p.inv -= DT;
    if (S.mk.length) thieves(G);
    flying(G); stations(G); customers(G); guests(G);
    for (const f of M.feeds) { const c = f.cell[1] * W + f.cell[0]; if (S.tick % Math.round((f.period || 3) * HZ) === 1) { const s = S.slots[c]; if (!s || !s.it) { const id = feedPick(G, f); setSlot(S, c, { k: 'n', id, by: 0 }); } } }
    for (let i = S.floor.length - 1; i >= 0; i--) { const f = S.floor[i]; f.t += DT; const c = cellAt(f.x, f.y), b = DIRS[over(G, c)]; if (b && !solid(G, c)) { const nx = f.x + b[0] * 1.9 * DT, ny = f.y + b[1] * 1.9 * DT; if (!solid(G, cellAt(nx + b[0] * .2, ny + b[1] * .2))) { f.x = nx; f.y = ny; } } const uot = tile(G, c) === '~' || G.M.crAt[c] && S.cr[c] < 0; if (!uot && solid(G, c)) { const k = khoGan(G, f.x, f.y); if (k >= 0) { f.x = cx(k); f.y = cy(k); } } if (f.t > 25 || uot) { S.floor.splice(i, 1); gone(G, f.it); ev(S, uot ? 'plop' : 'poof', f.x, f.y); } }
  }
  function feedPick(G, f) { const S = G.S; const want = {}; S.T.forEach(t => { if (t.st === 'food') t.o.forEach((o, i) => { if (!t.g[i]) RECIPES[o].parts.forEach(q => { const r = DM.rawOf(q); if (f.items.indexOf(r) >= 0) want[r] = (want[r] || 0) + 1; }); }); }); for (const c in S.slots) { const it = S.slots[c].it; if (it && it.k === 'n') { const r = DM.rawOf(it.id); if (want[r]) want[r]--; } } const L = Object.keys(want).filter(k => want[k] > 0); if (L.length && rnd(S) < .7) return L[Math.floor(rnd(S) * L.length)]; return f.items[Math.floor(rnd(S) * f.items.length)]; }
  function nudge(G, p, dx, dy) { const nx = p.x + dx, ny = p.y + dy; const ok = (x, y) => { for (let a = -1; a <= 1; a += 2) for (let b = -1; b <= 1; b += 2) if (solid(G, cellAt(x + a * R * .8, y + b * R * .8))) return false; return true; }; if (ok(nx, p.y)) p.x = nx; if (ok(p.x, ny)) p.y = ny; }

  const trao = (st, j) => { st['g' + j]++; };
  /* có người vừa GỌI mà bạn khác làm đúng việc đó trong 5 giây: hô "CÓ TÔI!" */
  function dap(G, p, k, v) { const S = G.S, g = S.goi; if (!g || S.tick > g.t || g.by === p.i) return; if (k === 'ban' ? (g.k === 'order' || g.k === 'hurry') && g.a === v : k === 'o' ? g.v && (g.v[0] === 'bung' || g.v[0] === 'wash') && g.v[1] === v : g.k === 'need' && DM.rawOf(g.a) === v || g.v && g.v[0] === 'need' && DM.rawOf(g.v[1]) === v) { S.goi = null; p.say = ['toi']; p.sayT = 1.7; ev(S, 'dap2', p.x, p.y, p.i, g.by); } }
  /* cặp chuyền tay cho nhau nhiều nhất ván */
  DM.capY = S => { let b = null; for (let i = 0; i < S.P.length; i++) for (let j = i + 1; j < S.P.length; j++) { const n = S.P[i].st['g' + j] + S.P[j].st['g' + i]; if (n > (b ? b.n : 2)) b = { i, j, n }; } return b; };
  function pressA(G, p, last) {
    const S = G.S; let no = null; if (p.tgt >= 0) { const r = resolve(G, p, 'a', p.tgt); if (r && r.a) { apply(G, p, r, p.tgt); p.work = r.a === 'work' ? p.tgt : -1; return true; } if (r && r.no) no = r.no; }
    if (!p.h) { const f = floorNear(G, p); if (f >= 0) { p.h = by(p, S.floor[f].it); S.floor.splice(f, 1); ev(S, 'take', p.x, p.y, p.h.id || ''); return true; } }
    const m = mateInFront(G, p); if (m && p.h) {
      if (!m.h) { m.h = by(p, p.h); p.h = null; trao(p.st, m.i); ev(S, 'give', m.x, m.y, p.i, m.i); return true; }
      if (p.h.k === 'n' && m.h.k === 'd' && canJoin(G.M, m.h.p, p.h.id)) { m.h.p.push(p.h.id); m.h.by |= p.h.by; by(p, m.h); p.h = null; trao(p.st, m.i); joined(G, p, m.h, m.x, m.y); return true; }
      if (p.h.k === 'd' && m.h.k === 'n' && canJoin(G.M, p.h.p, m.h.id)) { p.h.p.push(m.h.id); p.h.by |= m.h.by; m.h = null; joined(G, p, p.h, p.x, p.y); return true; }
      if (p.h.k === 'd' && m.h.k === 'd' && p.h.p.length && m.h.p.length && canMerge(G.M, m.h.p, p.h.p)) { m.h.p.push(...p.h.p); m.h.by |= p.h.by; by(p, m.h); p.h.p = []; p.h.by = 1 << p.i; trao(p.st, m.i); joined(G, p, m.h, m.x, m.y); return true; }
      /* bạn đang bận tay: hô cho bạn biết có đồ đang chờ */ p.say = ['dua', m.i]; p.sayT = 2;
    }
    if (last && no) ev(S, 'no', cx(p.tgt), cy(p.tgt), no, p.i); return last;
  }
  // quay mặt gần thẳng vào ô c: chỉ khi đó mới coi là đang nhắm quầy, đứng cạnh quầy vẫn ném dọc theo quầy được
  const facing = (p, c) => { const dx = cx(c) - p.x, dy = cy(c) - p.y; return dx * p.fx + dy * p.fy > .66 * Math.hypot(dx, dy); };
  function pressB(G, p, last) {
    const S = G.S; if (p.nd > 0 && p.h && p.h.k === 'n' && !G.M.map.noThrow) { throwItem(G, p); p.nd = 0; return true; } /* đã chạm chọn chỗ ném: ném luôn, kể cả qua đầu bếp đang đứng cạnh */
    if (p.tgt >= 0) { const r = resolve(G, p, 'b', p.tgt); if (r && r.a) { apply(G, p, r, p.tgt); return true; } if (r && r.no) { if (last) ev(S, 'no', cx(p.tgt), cy(p.tgt), r.no, p.i); return last; } }
    // nhớ mục tiêu vừa lướt qua ~0,2 giây: bấm LÀM hơi trễ vẫn trúng thớt thay vì ném đồ
    if (S.tick - (p.lbt || -99) <= 6 && Math.hypot(p.x - cx(p.lb), p.y - cy(p.lb)) < 1.45) { const r = resolve(G, p, 'b', p.lb); if (r && r.a) { p.tgt = p.lb; p.vx *= .25; p.vy *= .25; apply(G, p, r, p.lb); return true; } }
    if (!last) return false; if (p.h && p.h.k === 'n') { const ch = p.tgt >= 0 && facing(p, p.tgt) ? tile(G, p.tgt) : ''; if (ch && (isCrate(ch) || ch === 'D' || ch === 'U' || ch === 'T' || ch === 'k')) { ev(S, 'no', cx(p.tgt), cy(p.tgt), 'aim', p.i); return true; } if (!G.M.map.noThrow) throwItem(G, p); else ev(S, 'no', p.x, p.y, 'nothrow', p.i); return true; }
    shout(G, p); return true;
  }
  function working(G, p) {
    const S = G.S, c = p.work, r = resolve(G, p, 'b', c); if (!r || r.a !== 'work') { p.work = -1; return; } const s = S.slots[c]; s.pr = s.pr || 0;
    if (r.w === 'cut') { const tr = TRANS[s.it.id + '|cut']; s.pr += DT; if (S.tick % 8 === 0) ev(S, 'chop', cx(c), cy(c), s.it.id); if (s.pr >= tr.t) { s.it = by(p, { k: 'n', id: tr.out, by: s.it.by }); s.pr = 0; p.work = -1; p.st.cut++; ev(S, 'cutdone', cx(c), cy(c), tr.out); } }
    else if (r.w === 'wash') { s.pr += DT; if (S.tick % 12 === 0) ev(S, 'wash', cx(c), cy(c)); if (s.pr >= 1.5) { s.pr = 0; s.d--; s.c++; p.st.wash++; ev(S, 'washed', cx(c), cy(c)); if (!s.d) p.work = -1; } }
    else if (r.w === 'scrape' || r.w === 'dump') { s.wk = (s.wk || 0) + DT; if (S.tick % 10 === 0) ev(S, 'chop', cx(c), cy(c), 'burnt'); if (s.wk >= 1.4) { clearSlot(S, c); p.work = -1; ev(S, 'trash', cx(c), cy(c)); } }
    else if (r.w === 'fire') { s.wk = (s.wk || 0) + DT; if (S.tick % 6 === 0) ev(S, 'spray', cx(c), cy(c)); if (s.wk >= 1.3) { if (s.burnt && s.it) { /* dập xong còn cái nồi khét phải cạo */ s.fire = 0; s.wk = s.ov = s.ft = 0; } else clearSlot(S, c); (S.wet = S.wet || {})[c] = S.tick + 240; p.work = -1; p.st.fire++; ev(S, 'out', cx(c), cy(c)); } }
  }
  // đoán chỗ rơi nếu ném bây giờ (để vẽ vòng ngắm)
  const dong = (G, c) => G.M.gateAt[c] !== undefined && solid(G, c); /* cửa đang đóng: đồ ném không bay xuyên qua */
  function aimEnd(G, p, xa) { let x = p.x, y = p.y, t = 0, tp = 0; const T1 = Math.min(G.M.map.thr || .46, xa > 0 ? xa / 9.5 : 9); while (t < T1) { t += DT; const nx = x + p.fx * 9.5 * DT, ny = y + p.fy * 9.5 * DT, c = cellAt(nx, ny), ch = c < 0 ? '#' : tile(G, c); if (ch === '#' || ch === 'E' || dong(G, c)) break; x = nx; y = ny; if (G.M.floorPortals.length && !tp) { const lk = portalLink(G, c); if (lk >= 0) { x = cx(lk); y = cy(lk); tp = 1; } } if (t > .12 && (p.h && p.h.id === 'wood' ? roomCui(G, c) : STATIONS[ch] && ch !== 'C' && !(G.S.slots[c] && G.S.slots[c].it) && canPlace(G, c, p.h))) return { x: cx(c), y: cy(c) - .25, hit: 1 }; } const c = cellAt(x, y); return { x, y, bad: tile(G, c) === '~' || (G.M.crAt[c] && G.S.cr[c] < 0) }; }
  function flying(G) {
    const S = G.S; for (let i = S.fly.length - 1; i >= 0; i--) {
      const f = S.fly[i]; f.t += DT; const sp = 9.5, nx = f.x + f.dx * sp * DT, ny = f.y + f.dy * sp * DT, c = cellAt(nx, ny); let done = false;
      if (c < 0 || tile(G, c) === '#' || tile(G, c) === 'E' || dong(G, c)) { S.fly.splice(i, 1); land(G, f); continue; }
      f.x = nx; f.y = ny; if (G.M.floorPortals.length && !f.tp) { const lk = portalLink(G, c); if (lk >= 0) { f.x = cx(lk); f.y = cy(lk); f.tp = 1; ev(S, 'tp', f.x, f.y, 1); } }
      if (f.t > .05) for (const p of S.P) if (p.i !== f.by && p.stun <= 0 && Math.hypot(p.x - f.x, p.y - f.y) < .62) { if (!p.h) { p.h = by(p, f.it); done = true; p.st.cat++; S.P[f.by] && trao(S.P[f.by].st, p.i); ev(S, 'catch', p.x, p.y, p.i); break; } if (p.h.k === 'd' && canJoin(G.M, p.h.p, f.it.id)) { p.h.p.push(f.it.id); p.h.by |= f.it.by; by(p, p.h); done = true; p.st.cat++; S.P[f.by] && trao(S.P[f.by].st, p.i); joined(G, p, p.h, p.x, p.y); break; } }
      if (!done && f.t > .12) { const ch = tile(G, c); if (f.it.id === 'wood' && roomCui(G, c)) { addCui(G, c); done = true; } const gan = !f.tm || (f.tm - f.t) * 9.5 < .9, s = S.slots[c]; if (gan && !done && ch === '=' && s && s.it && s.it.k === 'd' && canJoin(G.M, s.it.p, f.it.id)) { land(G, f); done = true; } if (gan && !done && STATIONS[ch] && ch !== 'C') { if ((!s || !s.it) && canPlace(G, c, f.it)) { setSlot(S, c, f.it, f.by); ev(S, 'cook', cx(c), cy(c), ch); done = true; } } }
      if (done) { S.fly.splice(i, 1); continue; } if (f.tm ? f.t + DT / 2 > f.tm : f.t > (G.M.map.thr || .46)) { S.fly.splice(i, 1); land(G, f); }
    }
  }
  function stations(G) {
    const S = G.S, M = G.M, burn = (M.map.burn || 9) + 3; // thêm 3 giây để kịp đi lấy đĩa
    for (const k in S.slots) {
      const c = +k, s = S.slots[k]; if (!s.it && !s.fire) continue; const ch = tile(G, c), st = STATIONS[ch];
      if (s.fire && S.rain && over(G, c) === 's') { /* mưa dập giùm đám cháy ngoài hiên */ s.fire = 0; s.wk = s.ov = s.ft = 0; if (!s.it) clearSlot(S, c); ev(S, 'out', cx(c), cy(c)); continue; } if (s.fire) { s.ft = (s.ft || 0) + DT; if (M.fire && s.ft > 4.5) { s.ft = 0; for (const d of [1, -1, W, -W]) { const o = c + d; if (STATIONS[tile(G, o)] && STATIONS[tile(G, o)].burn && !(S.slots[o] && S.slots[o].fire) && !(S.wet && S.wet[o] > S.tick)) { const q = slot(S, o); q.fire = 1; q.burnt = q.it ? 1 : 0; if (q.it) q.it = { k: 'n', id: 'burnt', by: 0 }; ev(S, 'fire', cx(o), cy(o)); break; } } } continue; }
      if (st && st.cook && active(G, c)) {
        if (S.cui && S.cui[c] > 0) { S.cui[c] = Math.max(0, S.cui[c] - DT); if (!S.cui[c]) ev(S, 'tat', cx(c), cy(c)); }
        const spd = M.map.fast || 1;
        if (!s.done && !s.burnt) { const tr = TRANS[s.it.id + '|' + st.verb]; if (tr) { s.pr += DT * spd; if (s.pr >= tr.t) { s.it = { k: 'n', id: tr.out, by: s.it.by }; if (tr.n) s.it.n = tr.n; s.done = 1; s.ov = 0; s.pr = 0; ev(S, 'ding', cx(c), cy(c), tr.out); } } }
        else if (st.burn) { s.ov = (s.ov || 0) + DT; if (s.done && s.it.n === undefined) { if (s.ov > burn * .55 && S.tick % 15 === 0) ev(S, 'warn', cx(c), cy(c)); if (s.ov >= burn) { s.done = 0; s.burnt = 1; s.ov = 0; s.it = { k: 'n', id: 'burnt', by: 0 }; if (S.P[s.who]) S.P[s.who].st.burn++; ev(S, 'burnt', cx(c), cy(c)); } } else if (s.burnt && s.ov >= 9) { s.fire = 1; s.ft = 0; ev(S, 'fire', cx(c), cy(c)); } }
      }
      const o = over(G, c), b = DIRS[o]; if (b && isSlot(ch)) { const nx = c % W + b[0], ny = (c / W | 0) + b[1], nc = nx < 0 || ny < 0 || nx >= W || ny >= H ? -1 : ny * W + nx, nch = tile(G, nc); let ok = false; const q = S.slots[nc];
        if (nc >= 0) { if (nch === 'T') ok = s.it.k === 'n' || s.it.k === 'd'; else if (nch === 'U') ok = s.it.k === 'b'; else if (isSlot(nch)) ok = (!q || (!q.it && !q.fire)) && canPlace(G, nc, s.it); }
        if (ok) { s.mv = (s.mv || 0) + DT / (M.map.beltT || .62); if (s.mv >= 1) { const it = takeFrom(S, c); if (nch === 'T') { if (it.k === 'd') { returnPlate(G); } } else if (nch === 'U') { const u = S.slots[nc] || (S.slots[nc] = { d: 0, c: 0, pr: 0 }); u.d += it.n; } else { const z = setSlot(S, nc, it, s.who); z.t0 = S.tick; /* thuyền tới bến với món trên đĩa: thưởng một lần cho mỗi đĩa */ if (M.map.boat && it.k === 'd' && it.p.length && !it.xb && !DIRS[over(G, nc)]) { it.xb = 1; S.score += M.map.boat; ev(S, 'boat', cx(nc), cy(nc), M.map.boat); } } } } else s.mv = 0; }
      const pr = M.pairs[c]; if (pr !== undefined && s.it && !s.sent) { s.pt = (s.pt || 0) + DT; if (s.pt > .35 && !(S.slots[pr] && S.slots[pr].it)) { const it = takeFrom(S, c); const z = setSlot(S, pr, it, s.who); z.sent = 1; ev(S, 'tp', cx(c), cy(c), 0); ev(S, 'tp', cx(pr), cy(pr), 1); } }
    }
  }
  function gone(G, it) { if (it && it.k === 'd') returnPlate(G); else if (it && it.k === 'b') for (let i = 0; i < it.n; i++) returnPlate(G); } // đồ mất hẳn thì đĩa quay về chồng
  function returnPlate(G) { const S = G.S; for (const c in S.slots) if (S.slots[c].n !== undefined && S.slots[c].n < 90 && tile(G, +c) === 'D') { S.slots[c].n++; return; } }
  function loadOf(G) { const b = G.bal === undefined ? G.bal = DM.balOf(G.M.id) || null : G.bal; return G.load || (b && b.load[G.S.n - 1]) || G.M.map.load || .6; }
  function customers(G) {
    const S = G.S, M = G.M; S.T.forEach((t, i) => {
      const tb = M.tables[i], X = tb.x + tb.w / 2, Y = tb.y + .5;
      if (t.st === 'walk') { t.t -= DT; if (t.t <= 0) { if (tb.ship) { let cost = 0; t.o.forEach(o => { cost += RECIPES[o].cost; }); t.pm = t.pat = (36 + .95 * cost) * patK(G, t); t.st = 'food'; ev(S, 'ship', X, Y, i); } else { t.st = 'order'; ev(S, 'sit', X, Y, i); } } }
      else if (t.st === 'order' || t.st === 'food') { const wet = S.rain && (tb.ship || over(G, tb.y * W + tb.x) === 's') ? 2 : lit(G, i) ? .15 : 1; const q0 = t.pat / t.pm; t.pat -= DT * wet; if (t.sy > 0) t.sy = Math.max(0, t.sy - DT); if (q0 >= .25 && t.pat / t.pm < .25) ev(S, 'cough', X, Y, i); if (q0 >= .13 && t.pat / t.pm < .13 && t.pat > 0) ev(S, 'dap', X, Y, i); if (t.pat <= 0 && tb.ship && M.map.pha) { ev(S, 'lo', X, Y, i); S.lo = (S.lo || 0) + 1; t.st = 'empty'; t.o = []; t.g = []; } else if (t.pat <= 0 && t.st === 'food' && !(t.an > 1.5) && S.P.some(p => p.h && p.h.k === 'd' && p.h.p.length && Math.hypot(p.x - X, p.y - Y) < 2.2 + tb.w / 2 && (r => r && t.o.some((o, k) => o === r && !t.g[k]))(matchRecipe(M, p.h.p)))) { /* món tới tận bàn rồi thì khách ráng ngồi thêm, mỗi bàn một lần, tối đa 1,5 giây */ if (!t.an) ev(S, 'rang', X, Y, i); t.an = (t.an || 0) + DT; t.pat = .001; } else if (t.pat <= 0) { S.score = Math.max(0, S.score - (t.st === 'order' ? 5 : 10)); S.streak = 0; S.left++; ev(S, 'leave', X, Y, i, t.st === 'order' ? 5 : 10); const dn = t.dn; t.ly = t.o.filter((q, k) => t.g[k] && RECIPES[q].v === 'ly').length; t.to = t.o.filter((q, k) => t.g[k] && RECIPES[q].v === 'to').length; if (dn > 0) { t.st = 'dirty'; } else t.st = 'empty'; t.o = []; t.g = []; } }
      else if (t.st === 'eat') { t.t -= DT; if (t.t <= 0) { t.st = M.map.dirty && !tb.ship ? 'dirty' : 'empty'; t.ly = t.o.filter(q => RECIPES[q].v === 'ly').length; t.to = t.o.filter(q => RECIPES[q].v === 'to').length; ev(S, 'bye', X, Y, i); t.o = []; t.g = []; } }
    });
  }
  function phaseStep(G, t) {
    const S = G.S, M = G.M; let k = t % M.cycle, i = 0; while (k >= M.phases[i].t) { k -= M.phases[i].t; i++; } const left = M.phases[i].t - k; const wn = (M.phase.warn || 3); if (left <= wn && left + DT > wn) ev(S, 'phwarn', 8, 5); S.phl = left; if (i === S.ph) return;
    const A = M.phases[S.ph].grid, B = M.phases[i].grid, old = S.ph; S.ph = i; ev(S, 'phase', 8, 5, i);
    for (let c = 0; c < W * H; c++) { if (A[c] === B[c]) continue; const s = S.slots[c]; if (s) { if (A[c] === 'D' || A[c] === 'U' || isSlot(A[c])) S.stash[old + ':' + c + A[c]] = s; delete S.slots[c]; } for (const key in S.stash) { const j = key.indexOf(':'); if (key.slice(j + 1) === c + B[c]) { S.slots[c] = S.stash[key]; delete S.stash[key]; break; } } if (B[c] === 'D' && !S.slots[c]) S.slots[c] = { n: M.map.dirty ? 0 : 99 }; }
    for (const p of S.P) { const c = cellAt(p.x, p.y); if (solid(G, c)) { const wet = B[c] === '~'; unstick(G, p); if (wet) { p.stun = 1.2; p.st.fall++; ev(S, 'plop', p.x, p.y, p.i); } } }
  }
  function starsOf(map, n, score) { const b = DM.balOf(map.id), s = b && b.stars[n - 1]; if (!s) return 0; return score >= s[2] ? 3 : score >= s[1] ? 2 : score >= s[0] ? 1 : 0; }

  // ---------- Giải Xàm ----------
  const AWARDS = [
    ['burn', 'Vua Đốt Bếp', 'làm cháy {v} món', 3], ['fall', 'Rái Cá Hẻm', 'rơi xuống nước {v} lần', 3], ['hit', 'Nam Châm Hút Xe', 'bị tông trúng {v} lần', 3], ['fire', 'Lính Cứu Hoả', 'dập {v} đám cháy', 1],
    ['scare', 'Khắc Tinh Kẻ Trộm', 'đuổi trộm {v} lần', 1], ['cat', 'Găng Tay Vàng', 'chụp {v} món bay', 2], ['thr', 'Tay Ném Tầm Xa', 'ném {v} món', 3], ['shout', 'Cái Loa Phường', 'la làng {v} lần', 4], ['trash', 'Bạn Thân Thùng Rác', 'đổ bỏ {v} thứ', 4],
    ['wash', 'Người Hùng Rửa Chén', 'rửa {v} cái đĩa', 3], ['serve', 'Đôi Chân Bưng Bê', 'bưng {v} món', 3], ['order', 'Sổ Ghi Nhớ Sống', 'ghi {v} bàn', 3], ['cut', 'Thớt Thần', 'cắt {v} lần', 3], ['cook', 'Bếp Trưởng Đứng Lò', 'nấu {v} mẻ', 3], ['dist', 'Vòng Quanh Trái Đất', 'chạy {v} ô', 1], ['take', 'Tay Nhanh Hơn Não', 'bốc {v} nguyên liệu', 1]
  ];
  function awards(S, m) { const K = (m && m.mech || []).filter(k => k.type === 'car').map(k => k.kind), HT = K.length && K.every(k => k === K[0]) && { ball: 'Nam Châm Hút Bóng', lion: 'Fan Cứng Múa Lân', meteor: 'Ngôi Sao Bị Sao Rơi', voi: 'Bạn Thân Của Voi', fish: 'Bạn Thân Đàn Cá', robo: 'Kỳ Phùng Địch Robot' }[K[0]] || '';  const used = {}, out = []; const cand = []; for (const p of S.P) for (const a of AWARDS) { const v = p.st[a[0]]; if (v < a[3]) continue; const tot = S.P.reduce((q, r) => q + r.st[a[0]], 0) || 1; const lead = S.P.every(r => r.st[a[0]] <= v); cand.push({ p: p.i, a, v: Math.round(v), sc: (lead ? 2 : 0) + v / tot + (a[0] === 'burn' || a[0] === 'fall' || a[0] === 'hit' || a[0] === 'trash' ? v > 4 ? .3 : -.4 : a[3] <= 2 && a[0] !== 'dist' && a[0] !== 'take' ? .5 : 0) - (a[0] === 'dist' || a[0] === 'take' ? 1 : 0) }); } cand.sort((x, y) => y.sc - x.sc); const got = {}; for (const c of cand) { if (got[c.p] || used[c.a[0]]) continue; got[c.p] = 1; used[c.a[0]] = 1; out[c.p] = { title: c.a[0] === 'hit' && HT || c.a[1], text: DM.Tr(c.a[2]).replace('{v}', c.v) }; } S.P.forEach(p => { if (!out[p.i]) out[p.i] = { title: 'Linh Hồn Của Quán', text: 'có mặt là vui rồi' }; }); return out; }

  /* Ca đêm: cùng map lật gương trái-phải, khách nóng tính hơn, bếp cháy nhanh hơn. id = id gốc + 'n' */
  const NIGHT = {}, FL = { '<': '>', '>': '<', '{': '}', '}': '{' }, fr = r => r.padEnd(W, ' ').slice(0, W).split('').reverse().map(c => FL[c] || c).join(''), fx = x => W - 1 - x, fc = L => L && L.map(q => [fx(q[0]), ...q.slice(1)]);
  function night(m) {
    if (NIGHT[m.id]) return NIGHT[m.id]; const N = Object.assign({}, m, { id: m.id + 'n', name: m.name, night: 1, q: (m.q || '').replace(/(sang|bên|xoáy) (trái|phải)/g, (s, a, b) => a + ' ' + (b === 'trái' ? 'phải' : 'trái')), diff: Math.min(.95, (m.diff || .72) + .1), pat: (m.pat || 1) * .88, burn: +((m.burn || 9) * .82).toFixed(1), rows: m.rows.map(fr) });
    if (m.over) N.over = m.over.map(fr); if (m.over2) N.over2 = m.over2.map(fr); if (m.waves) N.waves = m.waves.map(w => ({ t: w.t, n: w.n + 1 }));
    N.mech = (m.mech || []).map(k => { const o = Object.assign({}, k); if (k.seq) o.seq = k.seq.map(s => Object.assign({}, s, s.rows ? { rows: s.rows.map(fr) } : {}, s.over ? { over: s.over.map(fr) } : {})); if (k.path) o.path = fc(k.path); if (k.cells) o.cells = fc(k.cells); if (Array.isArray(k.from)) o.from = fc(k.from); if (k.plates) o.plates = fc(k.plates); if (k.lamps) o.lamps = fc(k.lamps); if (k.cell) o.cell = fc([k.cell])[0]; if (k.groups) o.groups = k.groups.map(fc); if (k.pads) o.pads = k.pads.map(([a, b, x, y]) => [fx(a), b, fx(x), y]); if (k.type === 'sun') { o.from = W - k.from; o.to = W - k.to; } if (k.dirs) o.dirs = k.dirs.map(d => d.length > 2 || Array.isArray(d[0]) ? d.map(r => [r[0], -r[1], ...r.slice(2)]) : [-d[0], d[1]]); return o; });
    return NIGHT[m.id] = N;
  }
  /* Đổi gió: map + các luật lạ. id = id gốc + 'x' + chữ cái từng luật, vd 3-2xdg */
  const TW = {
    r: { n: 'Lật gương', d: 'Bếp đảo trái sang phải.', k: 1, ok: () => true, f: m => { const q = night(m), N = Object.assign({}, m, { rows: q.rows, over: q.over, over2: q.over2, mech: q.mech, q: q.q }); return N; } },
    t: { n: 'Sàn dầu mỡ', d: 'Cả quán trơn như đổ mỡ.', k: .68, ok: m => !/[*<>^v{}AV]/.test([m.over, ...(m.mech || []).flatMap(k => (k.seq || []).map(s => s.over))].join()) && !/jump|crumble/.test(JSON.stringify(m.mech || '')), f: m => { const ic = (rows, ov) => rows.map((r, y) => r.padEnd(W, ' ').split('').map((c, x) => { const o = ((ov || [])[y] || '').padEnd(W, ' ')[x]; return o === ' ' && (c === '.' || c === '@') ? '*' : o; }).join('')); const N = Object.assign({}, m, { over: ic(m.rows, m.over) }); N.mech = (m.mech || []).map(k => k.seq ? Object.assign({}, k, { seq: k.seq.map(s => Object.assign({}, s, { over: ic(s.rows || m.rows, s.over || m.over) })) }) : k); return N; } },
    d: { n: 'Cúp đèn', d: 'Chỉ thấy quanh mình và quanh bếp đang nấu.', k: .85, ok: m => !(m.mech || []).some(k => k.type === 'dark'), f: m => Object.assign({}, m, { mech: (m.mech || []).concat([{ type: 'dark', r: 2.6, lamps: [[8, 5, 2.4]] }]) }) },
    g: { n: 'Khách đói meo', d: 'Khách mất kiên nhẫn nhanh hơn hẳn.', k: .93, ok: () => true, f: m => Object.assign({}, m, { pat: (m.pat || 1) * .74 }) },
    v: { n: 'Toàn khách VIP', d: 'Trả gấp đôi, nhưng chờ kém.', k: 1.1, ok: m => !(m.guests && m.guests.vip >= .4), f: m => Object.assign({}, m, { guests: Object.assign({}, m.guests, { vip: .6 }) }) },
    f: { n: 'Phiếu chớp nhoáng', d: 'Phiếu chỉ hiện 7 giây. Nhớ lấy!', k: .85, ok: m => !m.forget, f: m => Object.assign({}, m, { forget: 7 }) },
    c: { n: 'Chân thần tốc', d: 'Ai cũng chạy nhanh gấp rưỡi.', k: 1.12, ok: () => true, f: m => Object.assign({}, m, { spd: 1.4 }) },
    h: { n: 'Lửa lớn', d: 'Nấu nhanh gấp đôi, cháy cũng nhanh hơn hẳn.', k: .92, ok: m => !m.fast, f: m => Object.assign({}, m, { fast: 2, burn: (m.burn || 9) * .6 }) }
  };
  const TWC = {};
  function twist(m, ks) { ks = ks.split('').filter((k, i, L) => TW[k] && L.indexOf(k) === i).sort((a, b) => (b === 'r') - (a === 'r')).join(''); if (!ks) return m; const id = m.id + 'x' + ks; if (TWC[id]) return TWC[id]; let N = m, k = 1; for (const c of ks) { N = TW[c].f(N); k *= TW[c].k; } if (/t/.test(ks)) N = Object.assign({}, N, { burn: Math.max(N.burn || 9, m.burn || 9) * 1.5 }); return TWC[id] = Object.assign({}, N, { id, base: m.id, night: 0, twist: ks.split('').map(c => ({ k: c, n: TW[c].n, d: TW[c].d })), tk: k }); }
  function mapOf(id) { const b = DM.BALANCE || {}; const m = /x/.test(id) ? DM.mapById(id) : null; if (!m) return b[id]; const q = b[m.base]; return q && { load: q.load, stars: q.stars.map(s => s.map((v, i) => Math.round(v * m.tk * (!i && /x.*t/.test(id) ? .85 : 1) / 5) * 5)) }; }
  const balC = {}; DM.balOf = id => /x/.test(id) ? balC[id] || (balC[id] = mapOf(id)) : (DM.BALANCE || {})[id];
  DM.twistOf = (m, r) => { const L = Object.keys(TW).filter(k => TW[k].ok(m)), a = L[Math.floor(r() * L.length)]; const L2 = L.filter(k => k !== a), b = L2[Math.floor(r() * L2.length)]; return twist(m, a + b); };
  DM.daily = d => { const s = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(); let q = (s * 48271) % 2147483647; const r = () => (q = (q * 48271) % 2147483647) / 2147483647; r(); r(); const L = DM.WORLDS.filter(w => w.id !== 'test').flatMap(w => w.maps); return DM.twistOf(L[Math.floor(r() * L.length)], r); };
  DM.twist = twist; DM.TWISTS = TW;
  /* đĩa nào đang dành cho phiếu nào: phiếu trên màn hình và lời nhắc bưng món cùng đọc ở đây */
  DM.making = function (G, L) { const S = G.S, out = {}, ds = []; S.P.forEach(p => { if (p.h && p.h.k === 'd' && p.h.p.length) ds.push({ p: p.h.p, i: p.i }); }); for (const k in S.slots) { const it = S.slots[k].it; if (it && it.k === 'd' && it.p.length) ds.push({ p: it.p, i: -1 }); } S.floor.forEach(f => { if (f.it.k === 'd' && f.it.p.length) ds.push({ p: f.it.p, i: -1 }); }); ds.sort((a, b) => b.p.length - a.p.length); for (const d of ds) { let b = null, bs = -1; for (const [t, i] of L) t.o.forEach((r, n) => { const k = i + '.' + n; if (t.g[n] || out[k]) return; const q = RECIPES[r].parts; if (!d.p.every(v => q.indexOf(v) >= 0)) return; const s = d.p.length / q.length + (d.i >= 0 && t.cl === d.i + 1 ? .5 : 0); if (s > bs + 1e-6) { bs = s; b = k; } }); if (b) out[b] = d; }
    /* hai người cùng bưng một món cho hai bàn: ai gần bàn nào thì bàn đó là của người ấy */ const K = Object.keys(out).filter(k => out[k].i >= 0), R0 = k => { const [i, n] = k.split('.'); return S.T[i].o[n]; }, F = (k, d) => { const m = G.M.tables[k.split('.')[0]], q = S.P[d.i]; return Math.hypot(m.x + m.w / 2 - q.x, m.y + .5 - q.y); }; for (let a = 0; a < K.length; a++) for (let b = a + 1; b < K.length; b++) { const x = K[a], y = K[b], u = out[x], v = out[y]; if (R0(x) !== R0(y) || u.p.length !== v.p.length || S.T[x.split('.')[0]].cl || S.T[y.split('.')[0]].cl) continue; if (F(x, v) + F(y, u) < F(x, u) + F(y, v) - .8) { out[x] = v; out[y] = u; } } return out; };
  DM.mapById = id => { id = String(id); const tx = /^(.+?)x([a-z]+)$/.exec(id); if (tx) { const m = DM.mapById(tx[1]); return m && twist(m, tx[2]); } const nt = /n$/.test(id), b = nt ? id.slice(0, -1) : id; for (const w of DM.WORLDS) for (const m of w.maps) if (m.id === b) return nt ? night(m) : m; return null; };
  DM.worldOf = id => { const b = String(id).replace(/x[a-z]+$/, '').replace(/n$/, ''); return DM.WORLDS.find(w => w.maps.some(m => m.id === b)); };
  DM.night = night;
  Object.assign(DM, { thieu, pickVes, mateInFront, facing, aimEnd, gateWin, fuel, cold, roomCui, woodCh, HZ, DT, W, H, compile, create, addP, step, move, resolve, tile, over, solid, cellAt, cx, cy, isSlot, isCrate, interactive, canJoin, canMerge, canPlace, canTake, matchRecipe, active, sunX, carState, carPoint, windAt, portalLink, gateOpen, starsOf, awards, ready, needDish, now, partyCap, pickTarget, nextWave, hotDish, phaAt, docked, lit, lampX, JT, DIRS, ONEWAY, EFF, rnd });
  if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
