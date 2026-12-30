/* Thầy dạy bếp: nhìn trạng thái ván rồi nói MỘT việc nên làm kế tiếp cho người chơi i, và chỉ đúng ô phải chạm.
   Đi theo một món tới lúc bưng ra mới chuyển món khác. Chỉ đọc, không đụng luật chơi. */
(function (root) {
  'use strict';
  const DM = root.DM || (typeof require !== 'undefined' ? require('./tap.js') : {}), { W, H, STATIONS, TRANS, RECIPES, CRATES } = DM;
  const VB = { cut: 'cắt', boil: 'nấu', fry: 'chiên', grill: 'nướng', steam: 'hấp', blend: 'xay' }, AT = { C: 'thớt', P: 'nồi', N: 'chảo', G: 'vỉ nướng', H: 'xửng hấp', X: 'máy xay' };
  const nm = id => (DM.NAMES[id] || id).toLowerCase(), raw = id => nm(DM.rawOf(id)), up = s => s[0].toUpperCase() + s.slice(1), dish = r => RECIPES[r].name.toLowerCase();
  const verbOf = (id, to) => { const ch = DM.chain(to); let c = DM.rawOf(to); for (const s of ch) { if (c === id) return s.verb; c = Object.keys(DM.MADE).find(k => DM.MADE[k] === s); } return ''; };
  // nguyên liệu id còn phải làm gì nữa để thành một phần của món nào đó trong thực đơn
  function next(M, id, only) { for (const r of M.menu) { if (only && r !== only) continue; for (const q of RECIPES[r].parts) { if (q === id) return { r, part: q, verb: '' }; const v = verbOf(id, q); if (v) return { r, part: q, verb: v }; } } return null; }
  /* câu báo lỗi nói luôn phải làm gì */
  DM.why = function (G, i, c, no) {
    const M = G.M, p = G.S.P[i], h = p && p.h, ch = c >= 0 ? DM.tile(G, c) : ''; if (ch === 'k') { // nói rõ bàn (hay bờ) đó đang cần món gì
      const ti = M.tableAt[c], t = G.S.T[ti], q = t.st === 'food' ? [...new Set(t.o.filter((_, k) => !t.g[k]))].map(r => RECIPES[r].name.toLowerCase()) : [], pha = M.map.pha && M.tables[ti].ship; if (no === 'empty' && pha) return 'Bến này chưa gọi món'; if (q.length && (no === 'wrong' || no === 'hungry')) return (no === 'wrong' ? 'Sai món! ' : '') + (pha ? 'Bờ này chờ ' : 'Khách chờ ') + q.slice(0, 2).join(', '); }
    if (no === 'dish') { const it = (G.S.slots[c] || {}).it; if (it && it.k === 'n') return `${up(nm(it.id))} ${DM.MADE[it.id] && DM.MADE[it.id].verb === 'blend' ? 'đổ tay sao được' : 'nóng lắm'}! Lấy ${DM.vesOf(M.menu, it.id)} trước đã`; }
    if (!h) return '';
    if (no === 'pha') { const f = DM.phaAt(G), ti = M.tableAt[c], wait = f && ti !== undefined ? Math.ceil(!f.dock && f.side === (M.tables[ti].x < W / 2 ? 0 : 1) ? f.left : f.dock ? f.left + f.run : f.left + f.stop + f.run) : 0; return `Đúng món! ${wait}s nữa phà mới tới, để tạm lên quầy`; }
    if (h.id === 'wood') return no === 'cuidu' ? 'Bếp này đủ củi rồi' : 'Củi chỉ để nhóm bếp'; if (h.k === 'n') { const n = next(M, h.id), v = n && n.verb; if (no === 'raw') return v ? `${up(raw(h.id))} phải ${VB[v]} đã` : n ? 'Cho lên đĩa đã' : 'Món này không cần'; if (no === 'place' && STATIONS[ch] || no === 'place' && ch === 'C') return !n ? 'Món này không cần' : v ? `${up(raw(h.id))} phải ${VB[v]} trước` : 'Xong rồi, cho lên đĩa đi'; if (no === 'join') return v ? `${up(raw(h.id))} phải ${VB[v]} đã` : ''; }
    if (h.k === 'd') { if (no === 'raw' && !h.p.length) return 'Đĩa còn trống mà!'; if (no === 'join' && DM.isCrate(ch)) { const id = CRATES[ch], n = next(M, id); return n && n.verb ? `${up(nm(id))} phải ${VB[n.verb]} đã. Để đĩa xuống quầy trống` : 'Món này không cần thêm'; } if (no === 'keep') return 'Đừng vứt đĩa! Để lên quầy trống'; if (no === 'join') return 'Hai thứ này không chung một món'; }
    return '';
  };
  const xy = (G, c) => { if (DM.tile(G, c) === 'k') { const t = G.M.tables[G.M.tableAt[c]]; return [t.x + t.w / 2, t.y, t.y * W + t.x]; } return [c % W + .5, c / W | 0, c]; };
  /* → {t: câu, c: ô (hoặc -1), f: món rơi} ; m = trí nhớ giữa các lần gọi */
  // những ô người chơi chạm tới được lúc này; open = coi như cửa đang mở
  function reach(G, p, open) {
    const M = G.M, a = DM.cellAt(p.x, p.y), R = { [a]: 1 }, Q = [a], T = { [a]: 1 }; while (Q.length) { const c = Q.pop(), x = c % W; for (const d of [1, -1, W, -W]) { const n = c + d; if (n < 0 || n >= W * H || (d === 1 && x === W - 1) || (d === -1 && !x)) continue; T[n] = 1; if (R[n] || DM.solid(G, n) && !(open && M.gateAt[n] !== undefined)) continue; R[n] = 1; Q.push(n); } }
    return T;
  }
  DM.coach = function (G, i, m) {
    const M = G.M, S = G.S, p = S.P[i], tap = m.kb ? 'Bấm' : 'Chạm', gate = M.gates.some(g => g.plates); if (!gate) return coach(G, i, m, null);
    const R = reach(G, p), a = coach(G, i, m, R); if (!a || a.c < 0 || a.f || p.work >= 0) return a; const [, , c] = xy(G, a.c), b = DM.tile(G, a.c) === 'k' ? M.tables[M.tableAt[a.c]] : null, ok = q => { for (let k = 0; k < (b ? b.w : 1); k++) if (q[c + k]) return true; return false; };
    if (ok(R) || !ok(reach(G, p, 1))) return a; const at = DM.cellAt(p.x, p.y), P = Object.keys(M.plateAt).map(Number).filter(q => R[q]); if (!P.length) return a; const n = P.sort((u, v) => Math.abs(u % W - p.x) + Math.abs((u / W | 0) - p.y) - Math.abs(v % W - p.x) - Math.abs((v / W | 0) - p.y))[0];
    return at === n ? { t: 'Đứng yên, cửa đang mở...', c: -1 } : { t: `Cửa đóng rồi. ${tap} vào nút trên sàn để mở cửa`, c: n };
  };
  function coach(G, i, m, RC) {
    const M = G.M, S = G.S, p = S.P[i], h = p.h, tap = m.kb ? 'Bấm' : 'Chạm'; let D = null; const near = L => { let b = -1, d = 1e9; for (const c of L) { const q = (RC && !RC[c] ? 99 : 0) + Math.abs(c % W + .5 - p.x) + Math.abs((c / W | 0) + .5 - p.y) * 1.02; if (q < d) { d = q; b = c; } } return b; };
    const cells = f => { const L = []; for (let c = 0; c < W * H; c++) if (f(DM.tile(G, c), c, S.slots[c])) L.push(c); return L; }, say = (t, c) => ({ t, c: c === undefined ? -1 : c }), go = (t, L) => { const c = Array.isArray(L) ? near(L) : L; return c < 0 ? null : say(t, c); };
    const empties = () => { const E = cells((ch, c, s) => ch === '=' && !(s && s.it)), Q = E.filter(c => !DM.DIRS[DM.over(G, c)] && M.pairs[c] === undefined); return Q.length ? Q : E; }, tabs = f => { const L = []; S.T.forEach((t, k) => { if (f(t, k)) L.push(M.tables[k].y * W + M.tables[k].x); }); return L; };
    const want = {}; S.T.forEach(t => { if (t.st === 'food') t.o.forEach((r, k) => { if (!t.g[k]) want[r] = (want[r] || 0) + 1; }); });
    // phà chưa cập: món xong thì để sẵn trên quầy gần cửa sổ, đừng nấu trùng, đừng giục bưng
    const f = DM.phaAt(G), now = k => DM.docked(G, k) || (!f.dock && f.left < 5 && f.side === (M.tables[k].x < W / 2 ? 0 : 1)), soonR = r => S.T.some((t, k) => t.st === 'food' && now(k) && t.o.some((o, j) => o === r && !t.g[j]));
    if (f) for (const c in S.slots) { const q = S.slots[c].it, r = q && q.k === 'd' && q.p.length && DM.matchRecipe(M, q.p); if (r && want[r] && !soonR(r) && !--want[r]) delete want[r]; }
    const wants = Object.keys(want);
    if (p.work >= 0) { const w = DM.tile(G, p.work); return say(w === 'U' ? 'Đang rửa...' : w === 'C' ? 'Đang cắt, chờ chút...' : 'Đang làm...', p.work); }
    const burnt = cells((ch, c, s) => s && (s.fire || s.burnt)); if (burnt.length && !h) { const c = near(burnt); return say(S.slots[c].fire ? 'Cháy rồi! Chạm vào bếp để dập lửa' : 'Đồ cháy khét: chạm vào để cạo sạch', c); }
    // bếp củi
    if (h && h.id === 'wood') { const need = cells((ch, c, s) => DM.cold(G, c) && s && s.it), z = need.length ? need : cells((ch, c) => DM.cold(G, c)), any = z.length ? z : cells((ch, c) => DM.roomCui(G, c)); return any.length ? go(`${tap} vào bếp để thêm củi`, any) : go('Bếp nào cũng đủ củi. Trả khúc củi về đống', cells(ch => ch === 'W')) || go('Bếp nào cũng đủ củi. Để tạm lên quầy trống', empties()); }
    if (S.cui && !h) { const L = cells((ch, c, s) => DM.cold(G, c) && s && s.it && !s.done && !s.burnt); if (L.length) { const pile = cells(ch => ch === 'W'), log = pile.length ? pile : cells((ch, c, s) => s && s.it && s.it.id === 'wood'); return go(pile.length ? `Bếp tắt vì hết củi! ${tap} vào đống củi để lấy một khúc` : `Bếp tắt vì hết củi! ${tap} vào khúc củi đang trôi để vớt`, log) || say('Bếp tắt rồi, chờ củi trôi tới'); } }
    if (h && h.k === 'b') return go(tap + ' vào bồn rửa: bỏ đĩa dơ vào rồi rửa', cells(ch => ch === 'U'));
    // giữ nguyên một món cho tới khi xong
    if (m.r && !want[m.r] && !(h && h.k === 'd' && h.p.length)) m.r = null; if (h && h.k === 'd' && h.p.length) { const fit = M.menu.filter(r => h.p.every(q => RECIPES[r].parts.includes(q))); if (!fit.includes(m.r)) m.r = fit.find(r => want[r]) || fit[0] || null; } else if (h && h.k === 'n') { const ok = r => next(M, h.id, r); if (!m.r || !ok(m.r)) m.r = wants.find(ok) || M.menu.find(ok) || m.r; } if (!m.r && wants.length) m.r = wants.sort((a, b) => RECIPES[a].parts.length - RECIPES[b].parts.length || want[b] - want[a])[0];
    const r = m.r, parts = r ? RECIPES[r].parts : [], order = tabs(t => t.st === 'order'), done = (c, s) => s && s.it && s.it.k === 'n' && (DM.tile(G, c) === '=' || DM.tile(G, c) === 'C' || s.done);
    const ready = q => cells((ch, c, s) => done(c, s) && s.it.id === q && !DM.isCrate(ch)), crate = id => cells(ch => DM.isCrate(ch) && CRATES[ch] === id), plate = f => cells((ch, c, s) => s && s.it && s.it.k === 'd' && ch !== 'D' && f(s.it.p)), stack = () => { const a = cells((ch, c, s) => ch === 'D' && s && s.n > 0); return a.length ? a : cells((ch, c, s) => ch === 'U' && s && s.c > 0); };
    if (h && h.k === 'd') {
      if (h.p.length && parts.length && parts.every(q => h.p.includes(q))) { const L = tabs(t => t.st === 'food' && t.o.some((o, k) => o === r && !t.g[k])); if (L.length) { const A = L.filter(c => now(M.tableAt[c])), c = near(A.length ? A : L); if (!DM.docked(G, M.tableAt[c])) { const E = empties(), b = c % W < W / 2 ? 'trái' : 'phải'; if (A.length || !E.length) return say(`Chờ phà cập bến ${b} rồi đưa ${dish(r)} qua cửa sổ`, c); E.sort((u, v) => Math.abs(u % W - c % W) + Math.abs((u / W | 0) - (c / W | 0)) - Math.abs(v % W - c % W) - Math.abs((v / W | 0) - (c / W | 0))); return say(`${up(dish(r))} cho khách bến ${b}. Phà chưa tới, để sẵn lên quầy gần cửa sổ`, E[0]); } return say(`${up(dish(r))} xong! ${tap} vào bàn ${M.tableAt[c] + 1} để bưng ra`, c); } return order.length ? go(`${up(dish(r))} xong rồi! ${tap} vào bàn vẫy tay để ghi món`, order) : say('Món đã sẵn! Chờ khách gọi rồi bưng ra'); }
      const miss = parts.filter(q => !h.p.includes(q)); for (const q of miss) { const L = ready(q); if (L.length) return go(`${tap} vào ${nm(q)} để cho lên đĩa`, L); } for (const q of miss) if (!DM.chain(q).length) { const L = crate(q); if (L.length) return go(`${tap} vào thùng ${nm(q)} để thêm lên đĩa`, L); }
      if (!r && order.length) return go(`${tap} vào bàn vẫy tay để ghi món`, order); const q = miss[0]; if (q) { const cook = cells((ch, c, s) => s && s.it && s.it.k === 'n' && !done(c, s) && miss.some(z => verbOf(s.it.id, z) || s.it.id === z)); if (cook.length) return say(`Đang nấu ${raw(q)}, chờ chín rồi múc lên đĩa`, near(cook)); }
      const e = empties(); return go(q ? `Chưa có ${raw(q)} chín. Để đĩa xuống quầy trống rồi đi làm`.replace(' chín', DM.chain(q).some(s => s.verb !== 'cut') ? ' chín' : ' cắt sẵn') : `${tap} vào quầy trống để đặt đĩa xuống`, e.length ? e : cells(ch => ch === 'D'));
    }
    if (h && h.k === 'n') {
      const n = next(M, h.id, r) || next(M, h.id); if (!n) return go(`Không dùng tới ${nm(h.id)}. ${tap} vào thùng rác để bỏ`, cells(ch => ch === 'T'));
      if (n.verb) { const st = DM.VERB_TILE[n.verb], fr = cells((ch, c, s) => ch === st && !(s && s.it) && DM.active(G, c)); if (!fr.length && S.cui) fr.push(...cells((ch, c, s) => ch === st && !(s && s.it))); if (!fr.length) { const off = cells((ch, c, s) => ch === st && !(s && s.it) && !DM.active(G, c)), Y = M.power && off.length ? cells(ch => ch === 'Y') : []; if (Y.length) return go(`${up(AT[st])} chưa có điện. ${tap} vào cầu dao để gạt`, Y); } if (fr.length) return go(n.verb === 'cut' ? `${tap} vào thớt để cắt ${raw(h.id)}` : `${tap} vào ${AT[st]} để ${VB[n.verb]} ${raw(h.id)}`, fr); return go(`${up(AT[st])} đang bận. Để tạm lên quầy trống`, empties()) || say(`Chờ ${AT[st]} trống`); }
      const P = plate(ps => ps.length && DM.canJoin(M, ps, h.id)), P0 = P.length ? P : plate(ps => !ps.length); if (P.length) return go(`${tap} vào đĩa đang làm dở để thêm ${nm(h.id)}`, P); const K = stack(); if (K.length) return go(`${tap} vào chồng đĩa để lên đĩa`, K); if (P0.length) return go(`${tap} vào đĩa trống để lên đĩa`, P0); return go('Hết đĩa sạch! Để tạm lên quầy trống', empties()) || say('Hết đĩa sạch!');
    }
    // tay không
    const take = q => go(`${(DM.chain(q).slice(-1)[0] || {}).verb === 'cut' ? 'Cắt xong' : DM.chain(q).slice(-1)[0].verb === 'blend' ? 'Xay xong' : 'Chín'} rồi! ${tap} vào ${nm(q)} để cầm lên`, ready(q));
    const full = plate(ps => ps.length && (f ? soonR(DM.matchRecipe(M, ps)) : wants.some(o => DM.matchRecipe(M, ps) === o))); if (full.length) return go(`${tap} vào món đã xong để cầm lên`, full);
    if (r) {
      const base = plate(ps => ps.length && ps.every(q => parts.includes(q)))[0], have = base === undefined ? [] : S.slots[base].it.p, miss = parts.filter(q => !have.includes(q));
      const fl = S.floor.find(f => f.it && f.it.k === 'n' && miss.some(q => f.it.id === q || verbOf(f.it.id, q))); if (fl) return { t: `${up(nm(fl.it.id))} rơi dưới sàn, ${tap.toLowerCase()} để nhặt`, c: -1, f: fl };
      const soup = miss.find(q => cells((ch, c, s) => s && s.it && s.it.k === 'n' && s.it.id === q && s.done && DM.needDish(s.it)).length); if (soup) { const K = base === undefined ? stack() : [base]; if (K.length) return go(base === undefined ? `${up(nm(soup))} ${DM.MADE[soup].verb === 'blend' ? 'xay xong' : 'chín'} rồi! ${tap} vào chồng đĩa lấy ${DM.vesOf([r], soup)} để đựng` : `${tap} vào ${DM.vesOf([r], soup)} đang làm dở để đi lấy ${nm(soup)}`, K); }
      const hot = miss.filter(q => DM.chain(q).length), R = hot.find(q => ready(q).length && !DM.needDish({ k: 'n', id: q })), wait = []; let todo = null;
      for (const q of hot) { if (ready(q).length) continue; const cut = cells((ch, c, s) => ch === 'C' && s && s.it && s.it.k === 'n' && verbOf(s.it.id, q) === 'cut'); if (cut.length) return go(`${tap} vào thớt để cắt ${raw(q)}`, cut); const mid = cells((ch, c, s) => done(c, s) && ch !== 'C' && verbOf(s.it.id, q) || ch === 'C' && s && s.it && s.it.k === 'n' && verbOf(s.it.id, q) && verbOf(s.it.id, q) !== 'cut'); if (mid.length) return go(`${tap} vào ${nm(S.slots[near(mid)].it.id)} để cầm lên`, mid); const ck = cells((ch, c, s) => s && s.it && s.it.k === 'n' && !done(c, s) && (s.it.id === q || verbOf(s.it.id, q))); if (ck.length) { wait.push(q); D = near(ck); } else if (!todo) todo = q; }
      if (R && !todo) return take(R); if (todo) { const L = crate(DM.rawOf(todo)); if (L.length) return go(`Làm ${dish(r)}: ${tap.toLowerCase()} vào thùng ${raw(todo)}`, L); } if (R) return take(R);
      if (order.length) return go(`Trong lúc chờ: ${tap.toLowerCase()} vào bàn vẫy tay để ghi món`, order); if (wait.length) { const w = verbOf(S.slots[D].it.id, wait[0]); return say(`Đang ${VB[w] || 'nấu'} ${raw(wait[0])}, chờ hiện dấu xanh rồi lấy`, D); }
      const c0 = miss.find(q => !DM.chain(q).length); if (base !== undefined) return say(`${tap} vào đĩa đang làm dở để cầm lên`, base); if (c0) { const K = stack(); if (K.length) return go(`${tap} vào chồng đĩa để lấy đĩa`, K); }
    }
    if (order.length) return go(`Khách vẫy tay kìa! ${tap} vào bàn để ghi món`, order);
    const dirty = tabs(t => t.st === 'dirty'); if (dirty.length) return go(`${tap} vào bàn dơ để dọn đĩa`, dirty); const wsh = cells((ch, c, s) => ch === 'U' && s && s.d > 0); if (wsh.length) return go(`${tap} vào bồn để rửa đĩa`, wsh);
    return S.T.some(t => t.st === 'walk') ? say('Khách đang vào bàn...') : say(m.kb ? 'Khách sắp vào...' : 'Chạm vào đâu, bếp đi tới đó. Khách sắp vào...');
  }
  DM.coachXY = xy; if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
