/* Điều khiển bằng chạm / click: chạm vào đâu, bếp tự đi tới đó và làm việc hợp lý nhất. Chạm liên tiếp = xếp hàng việc.
   Chỉ sinh ra input {x,y,a,b,d} như phím bấm nên không đụng tới luật chơi hay mạng. */
(function (root) {
  'use strict';
  const DM = root.DM || (typeof require !== 'undefined' ? require('./bot.js') : {}), { W, H, DT } = DM, MAXQ = 4;
  const C = { a: 0, b: 0, d: 0 };                        // số lần bấm cộng dồn, sống qua nhiều ván
  const isB = r => !!(r && r.a);

  function Tap(G, i, o) { this.G = G; this.i = i; this.C = o && o.own ? { a: 0, b: 0, d: 0 } : C; this.q = []; this.o = Object.assign({ lag: 0, dash: 1 }, o); this.br = new DM.Brain(G); this.br.padCost = 4; this.note = null; this.n = 0; this.stuck = 0; this.lx = this.ly = 0; this.seq = 0; this.cool = 0; }

  DM.tabLift = function (M, m) { if (m.lf !== undefined) return m.lf; let v = 0; if (m.y < H - 1) for (let x = m.x; x < m.x + m.w; x++) { const q = M.phases[0].grid[(m.y + 1) * W + x]; if (!'.~Ek'.includes(q)) v = Math.max(v, q === '#' ? 6 : 16); } return m.lf = v; };
  /* chỗ đặt bong bóng gọi món (toạ độ sân). Bàn một ô ở sát mép mà ô trên là trạm bếp thì bong bóng dạt vào phía sàn, khỏi che trạm. */
  DM.bubAt = (G, i) => { const M = G.M, m = M.tables[i], tb = G.S.T[i], Y = Math.max(-16, m.y * 64 - 34 - DM.tabLift(M, m)), n = tb.st === 'food' ? tb.o.length - tb.g.filter(v => v).length : 1, w = tb.st === 'food' ? Math.max(44, n * 37 + 8) : 48, g = M.phases[G.S.ph].grid, up = m.y > 0 ? g[(m.y - 1) * W + m.x] : '#'; let side = 0; if (m.w === 1 && (m.x < 1 || m.x > W - 2) && !'#. ~E'.includes(up)) side = m.x < 1 ? 1 : -1; else if (m.w === 1 && 'PNGHX'.includes(up)) { /* quầy nằm ngay dưới bếp: dạt qua bên có sàn trống, khỏi che nồi đang nấu */ const q = m.x < W / 2 ? 1 : -1; side = [q, -q].find(k => g[m.y * W + m.x + k] === '.' && g[(m.y - 1) * W + m.x + k] !== undefined) || 0; } return { x: side ? m.x * 64 + 32 + side * (32 + 10 + w / 2) : (m.x + m.w / 2) * 64, y: Y, w, side }; };
  // ---------- chọn đúng thứ người chơi muốn chạm (ngón tay to hơn ô) ----------
  function useful(G, p, c) { const a = DM.resolve(G, p, 'a', c), b = DM.resolve(G, p, 'b', c); return isB(a) || isB(b); }
  Tap.prototype.hit = function (x, y) {
    const G = this.G, S = G.S, p = S.P[this.i], cx = Math.floor(x), cy = Math.floor(y); if (!p) return null;
    for (let n = 0; n < S.mk.length; n++) { const m = S.mk[n]; if (m.st > 0 && Math.hypot(m.x - x, m.y - .3 - y) < .75) return { k: 'thief', n }; }
    let best = null, bs = 9;
    for (let Y = Math.max(0, cy - 2); Y <= Math.min(H - 1, cy + 2); Y++) for (let X = Math.max(0, cx - 1); X <= Math.min(W - 1, cx + 1); X++) {
      const c = Y * W + X, ch = DM.tile(G, c); if (!DM.interactive(ch)) continue;
      // hình vẽ của quầy nhô lên trên ô 0,25; khách và bong bóng gọi món nằm trên bàn
      const up = ch === 'k' ? (S.T[G.M.tableAt[c]].st === 'empty' ? .1 : .85) : .27, y0 = Y - up, y1 = Y + 1 - (ch === 'k' ? 0 : .12);
      const dx = Math.max(X - x, 0, x - X - 1), dy = Math.max(y0 - y, 0, y - y1), d = Math.hypot(dx, dy); if (d > .6) continue;
      const s = d * 1.6 + Math.hypot(X + .5 - x, Y + .4 - y) * .25 + (useful(G, p, c) ? 0 : .3); if (s < bs) { bs = s; best = { k: 'cell', c, d }; }
    }
    // bong bóng gọi món dạt vào sàn: chạm nó cũng là chạm bàn đó; phà thì chạm khách trên bến cũng tính
    for (let i = 0; i < S.T.length; i++) { const m = G.M.tables[i], tb = S.T[i]; if (tb.st !== 'food' && tb.st !== 'order') continue; const B = DM.bubAt(G, i); if (B.side && Math.abs(x * 64 - B.x) < B.w / 2 + 4 && y * 64 > B.y - 38 && y * 64 < B.y + 20) return { k: 'cell', c: m.y * W + m.x }; }
    if (G.M.map.pha && (x < -.15 || x > W + .15)) { let b = -1, bd = 1.7; G.M.tables.forEach((m, i) => { if (!m.ship || (m.x < W / 2) !== (x < 0)) return; const d = Math.abs(m.y + .4 - y) - (S.T[i].st === 'food' ? .4 : 0); if (d < bd) { bd = d; b = m.y * W + m.x; } }); if (b >= 0) return { k: 'cell', c: b, d: 0 }; }
    const inW = cx >= 0 && cy >= 0 && cx < W && cy < H, fc = inW ? cy * W + cx : -1, floor = inW && !DM.solid(G, fc);
    if (!p.h && !this.q.length) { let f = null, fd = .4; for (const e of S.floor) { const d = Math.hypot(e.x - x, e.y - y); if (d < fd) { fd = d; f = e; } } if (f) return { k: 'item', x: f.x, y: f.y }; }
    /* chạm đầu bạn tay không đang đứng sát bếp: bếp không dùng được với đồ đang cầm thì là muốn đưa cho bạn */ if (p.h && best && !useful(G, p, best.c)) for (const m of S.P) if (m !== p && !m.h && Math.abs(m.x - x) < .5 && y > m.y - 1.25 && y < m.y + .35) return { k: 'mate', n: m.i };
    if (best && best.d < .02) return best;
    if (p.h) for (const m of S.P) if (m !== p && Math.abs(m.x - x) < .5 && y > m.y - 1.25 && y < m.y + .35) return { k: 'mate', n: m.i };
    if (!p.h || this.q.length) { let f = null, fd = .6; for (const e of S.floor) { const d = Math.hypot(e.x - x, e.y - y); if (d < fd) { fd = d; f = e; } } if (f) return { k: 'item', x: f.x, y: f.y }; }
    const busy = this.q.length && this.q[0].k !== 'floor'; if (busy && best && best.d < .42) return best; // đang xếp hàng mà chạm lệch chút thì đừng xoá hàng
    if (best && (best.d < .3 || !floor) && (useful(G, p, best.c) || !floor)) return best;
    if (floor) return { k: 'floor', c: fc, x: Math.max(cx + .3, Math.min(cx + .7, x)), y: Math.max(cy + .3, Math.min(cy + .7, y)) };
    if (best) return best;
    // chạm vào tường hay nước: đi tới ô trống gần nhất
    let b = -1, bd = 1.7; for (let c = 0; c < W * H; c++) { if (DM.solid(G, c)) continue; const d = Math.hypot(DM.cx(c) - x, DM.cy(c) - y); if (d < bd) { bd = d; b = c; } } return b < 0 ? null : { k: 'floor', c: b, x: DM.cx(b), y: DM.cy(b) };
  };
  const same = (a, b) => a && b && a.k === b.k && (a.k === 'cell' ? a.c === b.c && !a.alt === !b.alt && !a.take === !b.take : a.k === 'mate' || a.k === 'thief' ? a.n === b.n : false);

  const canThrow = (G, p) => !!(p && p.h && p.h.k === 'n' && !G.M.map.noThrow);
  /* x,y tính theo ô. long = nhấn giữ: việc phụ (rửa tiếp, nhận bàn, đổ nồi...) */
  Tap.prototype.tap = function (x, y, long) {
    const p = this.G.S.P[this.i], h = this.hit(x, y); if (!p || !h) return null; this.note = null; this.n++; h.id = ++this.seq; h.age = 0; if (long) h.alt = 1;
    const q = this.q, last = q[q.length - 1];
    if (h.k === 'cell' && p.work === h.c && !long && DM.tile(this.G, h.c) === 'C') h.take = 1;   // đang cắt mà chạm lại thớt = cắt xong thì cầm lên
    if (h.k === 'floor' || h.k === 'thief') { this.q = [h]; h.now = 1; return h; }
    if (h.k === 'cell' && !long && !h.take && DM.tile(this.G, h.c) === 'C' && q.length < MAXQ && q.some(z => z.k === 'cell' && z.c === h.c && !z.take && !z.done)) { const s = this.G.S.slots[h.c], id = s && s.it && s.it.id; if (!id || DM.TRANS[id + '|cut']) h.take = 1; }   // xếp hàng: bỏ lên thớt rồi chạm thớt lần nữa = cắt xong thì cầm lên
    if (last && same(last, h) && !last.done) { if (!last.sent && q.length > 1) q.pop(); return last; }        // chạm lại việc đang chờ = bỏ việc đó
    for (let i = q.length - 2; i > 0; i--) if (same(q[i], h)) return q.splice(i, 1)[0];
    if (q[0] && (q[0].idle || q[0].k === 'floor')) q.shift();
    if (q.length >= MAXQ) { this.note = { s: 'q4', id: h.id }; return null; } q.push(h); return h;
  };
  Tap.prototype.throwAt = function (x, y, ngam) { const p = this.G.S.P[this.i]; if (!canThrow(this.G, p)) return false; const dx = x - p.x, dy = y - p.y, l = Math.hypot(dx, dy); if (l < .2) return false; this.q = [{ k: 'throw', n: ngam ? Math.max(5, Math.round(l * 10)) : 0, dx: dx / l, dy: dy / l, id: ++this.seq, age: 0 }]; return true; };
  Tap.prototype.dash = function (dx, dy) { const l = Math.hypot(dx, dy); if (l < .1) return; this.q = [{ k: 'dash', dx: dx / l, dy: dy / l, id: ++this.seq, age: 0 }]; };
  Tap.prototype.shout = function () { this.C.s = (this.C.s || 0) + 1; };   // kênh riêng: gọi được cả khi cầm đồ, không đụng hàng việc
  Tap.prototype.clear = function () { this.q = []; };

  // ---------- việc hợp lý nhất tại một ô ----------
  const quayTrong = G => { for (let c = 0; c < W * H; c++) if (DM.tile(G, c) === '=' && !(G.S.slots[c] && G.S.slots[c].it) && !DM.DIRS[DM.over(G, c)] && G.M.pairs[c] === undefined) return true; return false; };
  Tap.prototype.act = function (c, alt) {
    const G = this.G, S = G.S, p = S.P[this.i], ch = DM.tile(G, c), a = DM.resolve(G, p, 'a', c), b = DM.resolve(G, p, 'b', c), s = S.slots[c], A = isB(a), B = isB(b);
    if (ch === 'k') { const t = S.T[G.M.tableAt[c]]; if (A) return { btn: 'a', r: a }; if (!p.h && !alt && t.st === 'food') return { no: 'hungry' }; if (t.st === 'empty') return { no: 'empty' }; if (t.st === 'eat') return { no: 'eat' }; if (alt && t.st === 'food' && !(p.h && p.h.k === 'n')) return { btn: 'b', r: { a: 'claim' }, once: 1 }; if (t.st === 'walk') return { wait: 6 }; if (a && a.no === 'pha') { const f = DM.phaAt(G), tb = G.M.tables[G.M.tableAt[c]]; if (!f.dock && f.left <= 3.2 && f.side === (tb.x < W / 2 ? 0 : 1)) return { wait: 4 }; /* phà sắp cập: đứng chờ rồi đưa luôn */ } if (a && a.no) return { no: a.no }; return null; }
    if (B) { const w = b.w; if (w === 'fire' || w === 'scrape' || b.a === 'lever' || w === 'cut' || b.a === 'putcut') return alt && A ? { btn: 'a', r: a } : { btn: 'b', r: b }; if (w === 'dump') return alt ? { btn: 'b', r: b } : { no: 'dish' }; if (w === 'wash' && (alt || !A)) return { btn: 'b', r: b }; }
    if (A && a.a === 'put' && ch === 'C' && p.h.k === 'd') return { no: 'boardplate' };
    if (A && a.a === 'swap' && s.it.k === 'n' && p.h.k === 'n' && s.it.id === p.h.id) return { no: 'busy' };
    /* chạm đồ không hợp vào đĩa: nói lý do, đừng tráo tay. Hết quầy trống thì mới tráo */ if (A && a.a === 'swap' && s.it.k !== p.h.k && (s.it.k === 'd' || p.h.k === 'd') && quayTrong(G)) return { no: 'join' };
    if (A) return { btn: 'a', r: a }; if (B) return { btn: 'b', r: b };
    if (ch === 'C' && !p.h && !(s && s.it)) return { no: 'board' };
    if (a && a.no === 'cooking' && p.h && (DM.cold(G, c) || G.M.power && !DM.active(G, c))) return { no: 'cooking' }; /* bếp tắt, mất điện: đứng chờ cũng vô ích, nói ngay */ if (a && a.no === 'cooking') { const q = !p.h && s && s.it && DM.STATIONS[ch] && DM.TRANS[s.it.id + '|' + DM.STATIONS[ch].verb]; return q && DM.needDish({ k: 'n', id: q.out }) ? { no: 'cooking' } : { wait: 25 }; }   // món này chín cũng phải có đĩa: báo ngay, đừng bắt đứng đợi
    const no = (a && a.no) || (b && b.no); return no ? { no } : null;
  };
  /* cắt xong mà việc kế là lên đĩa / vào nồi: tự cầm đồ vừa cắt đi luôn (trừ khi đã xếp việc quay lại thớt này) */
  Tap.prototype.grab = function (c) { const G = this.G, p = G.S.P[this.i], s = G.S.slots[c], n = this.q[0]; if (!n || n.k !== 'cell' || n.c === c || n.take || n.alt || p.h || !s || !s.it || s.it.k !== 'n' || this.q.some(q => q.k === 'cell' && q.c === c)) return; const f = Object.assign({}, p, { h: s.it }), a = DM.resolve(G, f, 'a', n.c), ch = DM.tile(G, n.c); if (!isB(DM.resolve(G, p, 'a', c)) || !isB(a)) return; if (a.a === 'plateadd' || a.a === 'join' || a.a === 'put' && ch !== '=' && ch !== 'C') { if (ch !== 'D' && isB(DM.resolve(G, p, 'a', n.c))) return; this.q.unshift({ k: 'cell', c, take: 1, id: ++this.seq, age: 0 }); } };
  const sig = (G, p, c) => { const s = G.S.slots[c], t = DM.tile(G, c) === 'k' ? G.S.T[G.M.tableAt[c]] : null; return JSON.stringify([p.h && [p.h.k, p.h.id, p.h.p, p.h.n], s && [s.it && [s.it.k, s.it.id, s.it.p, s.it.n], s.n, s.d, s.c, !!s.fire, !!s.burnt], t && [t.st, t.g, t.cl], G.S.sw, p.work]); };

  // ---------- đi đường ----------
  Tap.prototype.field = function (p) { const c = DM.cellAt(p.x, p.y), T = this.br.topo(), k = c + '|' + this.br.stamp + '|' + p.tp; if (this.fk !== k) { this.fk = k; this.D = this.br.dist(p); } return T; };
  const plain = (G, c) => c >= 0 && !DM.solid(G, c) && DM.over(G, c) === ' ' && !G.M.crAt[c] && G.M.jumpAt[c] === undefined && DM.portalLink(G, c) < 0;
  function clear(G, x0, y0, x1, y1) { const l = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(l / .14), r = .29; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (const [a, b] of [[-r, -r], [r, -r], [-r, r], [r, r]]) if (!plain(G, DM.cellAt(x + a, y + b))) return false; } return true; }
  function steer(out, p, x, y, k) { const dx = x - p.x, dy = y - p.y, l = Math.hypot(dx, dy); if (l < 1e-3) return; const m = Math.min(1, l * (k || 5) + .2); out.x = dx / l * m; out.y = dy / l * m; }
  /* đi về ô goal (điểm cuối ex,ey). trả 'far' khi không có đường, 'ok' đang đi */
  Tap.prototype.go = function (out, p, goal, ex, ey) {
    const G = this.G, D = this.D, at = D.c; if (D.d[goal] > 1e8) return 'far'; let tx = ex, ty = ey, left = Math.hypot(ex - p.x, ey - p.y);
    if (at !== goal) { const L = []; let c = goal; while (D.prev[c] >= 0 && L.length < 200) { L.push([D.step[c], c]); if (D.prev[c] === at) break; c = D.prev[c]; } if (!L.length) return 'far'; L.reverse(); const f = L[0][0]; if (DM.solid(G, f)) { this.wdoor = 1; this.stuck = 0; steer(out, p, DM.cx(at), DM.cy(at), 5); if (Math.hypot(out.x, out.y) < .25) out.x = out.y = 0; return 'ok'; } tx = DM.cx(f); ty = DM.cy(f); left = D.d[goal];
      if (!clear(G, p.x, p.y, ex, ey)) { for (let k = Math.min(L.length, 7) - 1; k > 0; k--) { if (L.slice(0, k + 1).some(q => q[0] !== q[1])) continue; const x = DM.cx(L[k][1]), y = DM.cy(L[k][1]); if (clear(G, p.x, p.y, x, y)) { tx = x; ty = y; break; } } } else { tx = ex; ty = ey; } }
    const l = Math.hypot(tx - p.x, ty - p.y) || 1, ux = (tx - p.x) / l, uy = (ty - p.y) / l;
    if (G.M.cars.length && !DM.danger(G, p.x, p.y, 0, .5) && (DM.danger(G, p.x + ux * Math.min(l, .9), p.y + uy * Math.min(l, .9), 0, .62))) { this.hold(out, p); return 'ok'; }
    steer(out, p, tx, ty, at === goal ? 6 : 12);
    if (this.o.dash && at !== goal && p.dcd <= 0 && left > 3 && l > 2.2 && p.fx * ux + p.fy * uy > .97 && !G.M.cars.length && clear(G, p.x, p.y, tx, ty)) { this.C.d++; out.d = this.C.d; }
    if (Math.hypot(p.x - this.lx, p.y - this.ly) < .02) { this.stuck += DT; if (this.stuck > .45) { const s = this.age * 9; out.x += Math.sin(s) * .9; out.y += Math.cos(s * 1.3) * .9; } if (this.stuck > 2) this.stuck = .2; } else this.stuck = 0; this.lx = p.x; this.ly = p.y; return 'ok';
  };
  /* đứng yên: trên sàn trôi thì đi ngược lại để giữ chỗ */
  Tap.prototype.drift = function (p) { const G = this.G, c = DM.cellAt(p.x, p.y), b = DM.DIRS[DM.over(G, c)], w = G.M.wind ? DM.windAt(G, c) : [0, 0], v = 4.7 * (G.M.map.spd || 1), f = b ? G.M.map.beltSpeed || 1.9 : 0; return [((b ? b[0] * f : 0) + w[0]) / v, ((b ? b[1] * f : 0) + w[1]) / v]; };
  Tap.prototype.hold = function (out, p) { const w = this.drift(p); if (Math.hypot(w[0], w[1]) > .15) { out.x = -w[0]; out.y = -w[1]; } };
  Tap.prototype.end = function (j, why) { if (why) this.note = { s: why, id: j.id, c: j.k === 'cell' ? j.c : -1 }; if (why && j.k === 'mate') this.note.n = j.n; const i = this.q.indexOf(j); if (i >= 0) this.q.splice(i, 1); };

  Tap.prototype.track = function () { for (const j of this.q) if (j.k === 'cell' && !j.sent) DM.beltTrack(this.G, j); };
  /* ô bếp đang đi tới (số ô + 1, 0 = không), gửi cho cả phòng để bạn bè thấy và khỏi làm trùng */
  Tap.prototype.toi = function () { const j = this.q[0], p = this.G.S.P[this.i]; return j && j.k === 'cell' && p && p.work < 0 ? j.c + 1 : 0; };
  Tap.prototype.input = function () { const o = this.input0(); o.t = this.toi(); return o; };
  /* đang đi tới mà bạn khác làm mất việc đó rồi: báo ngay ai nhanh tay hơn, đừng đi tới nơi mới biết, cũng đừng tráo mất đồ bạn vừa đặt */
  const tay = p => p.h ? p.h.k + (p.h.id || (p.h.p || []).join()) : '-';
  Tap.prototype.hut = function (j, p) {
    const G = this.G, v = this.act(j.c, j.alt), a = v && v.btn ? v.r.a : ''; if (j.a0 === undefined || j.h0 !== tay(p)) { j.a0 = a; j.h0 = tay(p); return false; } if (!j.a0 || a === j.a0 || v && v.wait || a && !(a === 'swap' && /^put/.test(j.a0))) return false;
    const c = j.c, tb = DM.tile(G, c) === 'k' ? G.M.tables[G.M.tableAt[c]] : null, X = tb ? tb.x + tb.w / 2 : DM.cx(c), Y = DM.cy(c); let m = null, bd = tb ? 1.2 + tb.w / 2 : 1.7; for (const q of G.S.P) { if (q === p) continue; const d = Math.hypot(q.x - X, q.y - Y); if (d < bd) { bd = d; m = q; } } if (!m) { j.a0 = a; return false; }
    this.end(j, 'truoc'); this.note.n = m.i; if (!p.h && /^(take|plate|scoop)/.test(j.a0)) this.q = []; /* việc xếp sau đều trông vào món này */ return true;
  };
  Tap.prototype.input0 = function () {
    const G = this.G, S = G.S, p = S.P[this.i], out = { x: 0, y: 0, a: this.C.a, b: this.C.b, d: this.C.d, s: this.C.s | 0, n: this.C.n | 0 }; this.age = (this.age || 0) + DT; if (!p || S.over || S.pre > 0) return out; const more = this.q.length > 1; const j = this.q[0]; if (j) j.age += DT;
    this.track(); if (p.stun > 0 || p.jp > 0) return out;
    if (p.work >= 0) {                                    // đang cắt / rửa: xong mới sang việc kế
      if (!j || (j.k === 'cell' && j.c === p.work && !j.take && (j.on = 1))) { if (!j || !more) return out; }
      const s = S.slots[p.work], wash = DM.tile(G, p.work) === 'U'; if (j && (j.now || j.k === 'throw' || j.k === 'dash')) { /* ngắt ngay */ } else { if (wash) { const d = s ? s.d : 0; if (this.wd === undefined) this.wd = d; if (d >= this.wd) return out; if (j.on) this.q.shift(); this.wd = undefined; } else return out; }
    } else this.wd = undefined;
    if (!j) { this.hold(out, p); return out; } if (j.on && p.work < 0) { this.end(j); this.grab(j.c); return out; }
    const T = this.field(p);
    if (j.k === 'floor') { const L = DM.portalLink(G, j.c), to = G.M.jumpAt[j.c]; let g = j.c, x = j.x, y = j.y; if (L >= 0 && this.D.d[L] < this.D.d[g]) g = L; if (to !== undefined) g = to; if (g !== j.c) { x = DM.cx(g); y = DM.cy(g); } if (this.D.c === g && Math.hypot(p.x - x, p.y - y) < .1) { this.end(j); this.hold(out, p); return out; } if (this.go(out, p, g, x, y) === 'far') return this.stay(j, p, out, 'path', 5); if (j.age > 1 && this.D.c === g && this.stuck > .3) this.end(j); return out; }
    if (j.k === 'dash') { if (!j.st) { j.st = 1; this.C.d++; out.d = this.C.d; } out.x = j.dx; out.y = j.dy; if (j.age > .22) this.end(j); return out; }
    if (j.k === 'throw') { if (j.sent) { j.sent += DT; if (!p.h || j.sent > .5 + this.o.lag) this.end(j); return out; } if (!canThrow(G, p)) { this.end(j); return out; } const ok = p.fx * j.dx + p.fy * j.dy > .985; out.x = j.dx * .2; out.y = j.dy * .2; j.f = ok ? (j.f || 0) + 1 : 0; const bad = !j.n && p.tgt >= 0 && DM.facing(p, p.tgt) && DM.tile(G, p.tgt) !== '=' && DM.interactive(DM.tile(G, p.tgt)); if (j.f > 7) { if (bad && !isB(DM.resolve(G, p, 'b', p.tgt))) { this.end(j, 'aim'); return out; } this.C.b++; out.b = this.C.b; out.n = this.C.n = j.n | 0; j.sent = DT; } if (j.age > 1.2 && !j.sent) this.end(j); return out; }
    if (j.k === 'thief') { const m = S.mk[j.n]; if (!m || !m.st) { this.end(j); return out; } let c = DM.cellAt(m.x, m.y); if (DM.solid(G, c)) { let b = -1, bd = 1e8; for (const a of T.adj(c)) if (this.D.d[a] < bd) { bd = this.D.d[a]; b = a; } c = b; } if (c < 0 || this.go(out, p, c, DM.cx(c), DM.cy(c)) === 'far') this.end(j, 'path'); return out; }
    if (j.k === 'item') { if (p.h) { this.end(j); return out; } let f = null, fd = 1.6; for (const e of S.floor) { const d = Math.hypot(e.x - j.x, e.y - j.y); if (d < fd) { fd = d; f = e; } } if (!f) { this.end(j); return out; } j.x = f.x; j.y = f.y; const d = Math.hypot(f.x - p.x, f.y - p.y); if (d < .62) { if (this.cool > 0) { this.cool -= DT; return out; } this.C.a++; out.a = this.C.a; this.cool = .35 + this.o.lag; return out; } const g = DM.cellAt(f.x, f.y); if (this.go(out, p, g, f.x, f.y) === 'far') return this.stay(j, p, out, 'path', 3); if (j.age > 9) this.end(j); return out; }
    if (j.k === 'mate') { const m = S.P[j.n]; if (!m || !p.h) { this.end(j); return out; } const dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy), c = DM.cellAt(m.x, m.y), far = this.D.d[c] > 1e8 || this.D.d[c] > 5 && d > 2; if (j.sent) { j.sent += DT; if (j.sent > .4 + this.o.lag) this.end(j, !m.h ? '' : m.h.k === 'd' && p.h.k === 'n' && G.M.partSet[p.h.id] === undefined ? 'raw' : m.h.k === 'd' ? 'join' : 'mate'); return out; } if (d < .95) { if (p.fx * dx + p.fy * dy > .8 * d) { this.C.a++; out.a = this.C.a; j.sent = DT; } else { out.x = dx / d * .3; out.y = dy / d * .3; } return out; } if (canThrow(G, p) && d > 1.4 && d < 4.8 && (far || j.alt)) { if (m.h) { this.end(j, 'mate'); return out; } j.k = 'throw'; j.dx = dx / d; j.dy = dy / d; j.age = 0; return out; } if (this.go(out, p, c, m.x, m.y) === 'far') return this.stay(j, p, out, 'path', 3); if (j.age > 9) this.end(j); return out; }
    // ô có việc
    if (!j.sent && !j.on && !j.bk && this.hut(j, p)) { this.hold(out, p); return out; }
    const c = j.bk ? j.sent ? j.g : DM.beltDon(G, j, T, this.D, this.o.lag) : j.c, cho = j.bk && c !== j.c; if (j.sent) {
      j.sent += DT; if (sig(G, p, c) !== j.sig || j.once && j.sent > .1) { if (p.work === c) { j.on = 1; return out; } const nx = j.was === 'sinkput' && this.q.length < 2, sv = j.was === 'order' && p.h && p.h.k === 'd' && p.h.p.length && isB(DM.resolve(G, p, 'a', c)); this.end(j); if (sv) this.q.unshift({ k: 'cell', c, id: ++this.seq, age: 0 }); else if (nx) this.q.push({ k: 'cell', c, alt: 1, id: ++this.seq, age: 0 }); return out; }
      if (j.sent > (this.o.lag ? this.o.lag + .55 : .3)) { j.sent = 0; j.try = (j.try || 0) + 1; j.f = 0; if (j.try > 2) this.end(j); } return out;
    }
    let g = -1, gd = 1e8; for (const a of T.adj(c)) { const e = this.D.d[a] + (T.flow[a] ? 1.5 : 0) + (S.P.some(m => m !== p && !m.mv && Math.hypot(m.x - DM.cx(a), m.y - DM.cy(a)) < .5) ? 1.6 : 0); if (e < gd) { gd = e; g = a; } } if (g < 0) return this.stay(j, p, out, 'path', DM.DIRS[DM.over(G, c)] ? 1.2 : 5); /* đồ đang trôi giữa sông: báo sớm, đừng bắt đứng chờ */
    const dx = DM.cx(c) - p.x, dy = DM.cy(c) - p.y, near = Math.abs(dx) < .62 && Math.abs(dy) < 1.2 || Math.abs(dy) < .62 && Math.abs(dx) < 1.2;
    if (near && (this.D.c === g || T.adj(c).indexOf(this.D.c) >= 0)) {
      const hz = Math.abs(dx) > Math.abs(dy), sx = hz ? Math.sign(dx) : 0, sy = hz ? 0 : Math.sign(dy); const facing = p.fx * sx + p.fy * sy > .5; j.f = facing && p.tgt === c ? (j.f || 0) + 1 : 0;
      if (cho) { j.w = 0; if ((j.w9 = (j.w9 || 0) + DT) > 4) j.bk = ''; } if (!cho && j.f > (this.o.lag ? 3 : 0)) { const r = this.act(c, j.alt); if (!r) { this.end(j); return out; } if (r.wait) { j.idle = 1; if (more || j.age > r.wait + 6) this.end(j); return out; } j.idle = 0; if (r.no && Math.hypot(...this.drift(p)) > .05) { /* gió, nước, sàn trôi: đẩy lệch ngay sau khi bấm, nên nói lý do luôn */ this.end(j, r.no); this.note.snd = 1; return out; } if (r.no) { const ra = DM.resolve(G, p, 'a', c); if (ra && ra.no && !(p.h && DM.mateInFront(G, p))) { /* có bạn đứng ngay trước mặt: đừng bấm, kẻo món trên tay tự chuyển sang bạn */ this.C.a++; out.a = this.C.a; this.end(j); } else this.end(j, r.no); return out; } this.C[r.btn]++; out[r.btn] = this.C[r.btn]; out.n = this.C.n = 0; j.sig = sig(G, p, c); j.sent = DT; j.was = r.r.a; j.once = r.once; return out; }
      const off = hz ? dy : dx, w = this.drift(p); out.x = sx * .5 + (hz ? 0 : off * 1.6 - w[0]); out.y = sy * .5 + (hz ? off * 1.6 - w[1] : 0); if (hz && w[0] * sx < -.1) out.x += -w[0]; if (!hz && w[1] * sy < -.1) out.y += -w[1]; j.w = (j.w || 0) + DT; if (j.w > 1.6) { this.end(j); } return out;
    }
    if (this.go(out, p, g, DM.cx(g), DM.cy(g)) === 'far') return this.stay(j, p, out, 'path', 5); return out;
  };
  // chưa có đường (thuyền chưa cập bến, cửa đóng...): đứng chờ một lúc rồi bỏ
  Tap.prototype.stay = function (j, p, out, why, max) { j.idle = 1; j.w8 = (j.w8 || 0) + DT; this.hold(out, p); if (j.w8 > max || this.q.length > 1) this.end(j, why); return out; };
  /* ô đáng chạm ngay lúc này, để vẽ mũi tên gợi ý */
  Tap.can = function (G, i) { const S = G.S, p = S.P[i], L = []; let hot; if (!p) return L;
    // có món chín đang chờ: đĩa dở dang nào thiếu đúng món đó thì chỉ đĩa đó, không thì chỉ chồng đĩa
    if (!p.h) { const K = Object.keys(S.slots), W0 = K.filter(k => S.slots[k].done && S.slots[k].it && DM.needDish(S.slots[k].it)), D0 = W0.length ? K.filter(k => { const q = S.slots[k].it; return q && q.k === 'd' && !DM.isCrate(DM.tile(G, +k)) && (!q.p.length || !DM.matchRecipe(G.M, q.p)) && W0.some(w => DM.canJoin(G.M, q.p, S.slots[w].it.id)); }) : []; if (D0.length) { hot = false; D0.forEach(k => L.push([k % W + .5, (k / W | 0) - .35])); } }
    for (let c = 0; c < W * H; c++) { const ch = DM.tile(G, c); if (!DM.interactive(ch) || ch === 'T' || ch === 'Y') continue; const s = S.slots[c]; if (ch === 'k') { const M = G.M, ti = M.tableAt[c], tb = M.tables[ti]; if (tb.y * W + tb.x !== c) continue; if (isB(DM.resolve(G, p, 'a', c))) L.push([tb.x + tb.w / 2, tb.y - .55]); continue; } if (s && (s.fire || s.burnt) && !(p.h && s.burnt && !s.fire)) { L.push([c % W + .5, (c / W | 0) - .35]); continue; } if (!p.h) { if (s && s.done && s.it && !DM.needDish(s.it)) L.push([c % W + .5, (c / W | 0) - .35]); else if ((ch === 'D' && s && s.n > 0 || ch === 'U' && s && s.c > 0) && (hot === undefined ? hot = Object.keys(S.slots).some(k => S.slots[k].done && DM.needDish(S.slots[k].it)) : hot)) L.push([c % W + .5, (c / W | 0) - .35]); else if (ch === 'C' && isB(DM.resolve(G, p, 'b', c))) L.push([c % W + .5, (c / W | 0) - .35]); else if (ch === 'U' && s && s.d > 0) L.push([c % W + .5, (c / W | 0) - .35]); continue; } if (p.h.id === 'wood') { if (DM.roomCui(G, c) && DM.fuel(G, c) < G.M.map.cui * .5 && !(s && s.done)) L.push([c % W + .5, (c / W | 0) - .35]); continue; } if (DM.isCrate(ch)) { const r = DM.resolve(G, p, 'a', c); if (r && r.a === 'crateadd') L.push([c % W + .5, (c / W | 0) - .35]); continue; } const a = DM.resolve(G, p, 'a', c), b = DM.resolve(G, p, 'b', c); if (ch === '=' ? a && (a.a === 'join' || a.a === 'scoop' || a.a === 'pour') : isB(a) && a.a !== 'swap' && a.a !== 'plateback' && !(ch === 'C' && a.a === 'put' && !isB(b))) L.push([c % W + .5, (c / W | 0) - .35]); } return L; };
  Tap.count = C; Tap.canThrow = canThrow; DM.Tap = Tap; if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
