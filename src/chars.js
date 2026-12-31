/* Nhân vật và khách: tô khối sáng tối, tay chân có khớp, nét mặt theo tình huống. Gốc toạ độ = giữa hai bàn chân. */
(function (root) {
  'use strict';
  const DM = root.DM, { el, rr, pl, pt, ln, arc } = DM.G2, sh = DM.shade, INK = '#3B2218', TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs;
  // ---------- khối: tô nền, mảng tối bên phải dưới, mảng sáng bên trái trên, rồi viền ----------
  const PC = new Map(), P = d => { let p = PC.get(d); if (!p) { PC.set(d, p = new Path2D(d)); const v = d.match(/-?[\d.]+/g).map(Number), b = p.bx = [99, 99, -99, -99]; for (let i = 0; i + 1 < v.length; i += 2) { b[0] = Math.min(b[0], v[i]); b[2] = Math.max(b[2], v[i]); b[1] = Math.min(b[1], v[i + 1]); b[3] = Math.max(b[3], v[i + 1]); } p.id = d; } return p; };
  const E = (x, y, rx, ry, a) => { const k = x + ',' + y + ',' + rx + ',' + ry + ',' + (a || 0); let p = PC.get(k); if (!p) { p = new Path2D(); p.ellipse(x, y, rx, ry, a || 0, 0, TAU); const m = a ? Math.max(rx, ry) : 0; p.bx = [x - (m || rx), y - (m || ry), x + (m || rx), y + (m || ry)]; p.id = k; PC.set(k, p); } return p; };
  const cres = (p, d) => { const q = new Path2D(); q.rect(-90, -110, 180, 180); q.addPath(p, new DOMMatrix([1, 0, 0, 1, d, d * .85])); return q; };
  function paint(c, p, col, lw, k) {
    if (typeof p === 'string') p = P(p); k = k || 1; if (p.kk !== k) { p.kk = k; p.dk = cres(p, -3.6 * k); p.lt = cres(p, 2.2 * k); }
    c.fillStyle = col; c.fill(p); c.save(); c.clip(p); c.fillStyle = 'rgba(84,22,58,.2)'; c.fill(p.dk, 'evenodd'); c.fillStyle = 'rgba(255,255,255,.3)'; c.fill(p.lt, 'evenodd'); c.restore();
    if (lw !== 0) { c.lineWidth = lw || 2.6; c.strokeStyle = INK; c.lineJoin = c.lineCap = 'round'; c.stroke(p); }
  }
  // mỗi mảng chỉ tô một lần rồi dán lại: rẻ hơn nhiều trên điện thoại
  function vol(c, p, col, lw, k) { if (typeof p === 'string') p = P(p); const b = p.bx, X = (b[0] + b[2]) / 2, Y = (b[1] + b[3]) / 2; DM.blit(c, DM.sprite('v' + p.id + col + (lw || '') + '/' + (k || ''), Math.ceil(b[2] - b[0]) + 6, Math.ceil(b[3] - b[1]) + 6, g => { g.translate(-X, -Y); paint(g, p, col, lw, k); }), X, Y, 1); }
  DM.VOL = { paint, vol, E, P };
  const limb = (c, x1, y1, x2, y2, col, w, bx, by) => { c.lineCap = 'round'; for (const [s, k] of [[INK, w + 4.8], [col, w]]) { c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2 + (bx || 0), (y1 + y2) / 2 + (by || 0), x2, y2); c.strokeStyle = s; c.lineWidth = k; c.stroke(); } };
  const dot = (c, x, y, r, col) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); }, ov = (c, x, y, a, b, col) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fillStyle = col; c.fill(); };

  const CH = DM.CHEFS = [
    { name: 'Cô Tư Nón Lá', skin: '#F6CDA4', hair: '#33201C', body: '#8B55BD', ap: '#FFF1D6', leg: '#2F2740', shoe: '#C9573F', eye: '#8A5A3C', scarf: '#F28AA5' },
    { name: 'Bếp Trưởng Mướp', skin: '#F5A648', body: '#FBFBFF', ap: '#DD3434', leg: '#3C4A63', shoe: '#F5A648', eye: '#8FD14F', scarf: '#DD3434', cat: 1 },
    { name: 'Tí Dép Lào', skin: '#F0BC8C', hair: '#2E1D19', body: '#FFCF33', ap: '#1FA3B3', leg: '#F0BC8C', shoe: '#2D8FE8', eye: '#7A4A2B', scarf: '#E5484D', half: 1, bare: 1 },
    { name: 'Bà Năm Trầu', skin: '#F2CDA8', hair: '#DDD7D3', body: '#A9643F', ap: '#EFE0BE', leg: '#40302A', shoe: '#6B4A38', eye: '#6E7F8A', scarf: '#4A5568' },
    { name: 'Anh Ba Xe Ôm', skin: '#DDA273', hair: '#2A1C18', body: '#2F9458', ap: '#F6A81C', leg: '#3B5474', shoe: '#EDEDED', eye: '#5B3A22', scarf: '#F6A81C', half: 1 },
    { name: 'Nghé', skin: '#8C7888', body: '#EE7566', ap: '#FFF1D6', leg: '#6A5866', shoe: '#4B3C48', eye: '#C98A4B', scarf: '#4FA85A', buf: 1 },
    { name: 'Bé Na', skin: '#F9D3B0', hair: '#5B3325', body: '#FF8FB0', ap: '#FFFFFF', leg: '#F9D3B0', shoe: '#E5484D', eye: '#6B8E3A', scarf: '#7BCB6B', bare: 1 },
    { name: 'Nồi Cơm Số 7', skin: '#E9EEF2', body: '#58C4B4', ap: '#FFE08A', leg: '#7D8E9B', shoe: '#56636E', eye: '#5FF0FF', scarf: '#FF8A4C', bot: 1 }];
  const N = DM.NCH = CH.length;

  // ---------- nét mặt: '', joy, panic, work, stun ----------
  function face(c, K, fx, fy, o, q) {
    q = q || {}; const m = o.mood, sd = abs(fx) > .5, x = fx * (q.sx || 7), y = (q.y || 1.5) + fy * 1.8, ex = (q.ex || 7) * (1 - abs(fx) * .16);
    for (const s of [-1, 1]) ov(c, x + s * (ex + 3.6), y + 6, 3.4, 2.1, 'rgba(238,92,84,.4)');
    for (const s of [-1, 1]) {
      const X = x + s * ex, nar = sd && s === Math.sign(fx) ? .78 : 1, a = 3.1 * nar, b = 4.4; if (sd && s === Math.sign(fx) && q.one) continue;
      if (m === 'stun') { ln(c, X - 2.8, y - 2.6, X + 2.8, y + 2.6, INK, 2.2); ln(c, X + 2.8, y - 2.6, X - 2.8, y + 2.6, INK, 2.2); }
      else if (m === 'joy') arc(c, X, y + 1.6, 3.4 * nar, 3.5, 5.95, INK, 2.5);
      else if (o.blink) arc(c, X, y - 1, 3.1 * nar, .5, 2.65, INK, 2.3);
      else if (m === 'buon') { /* mắt rũ long lanh nước, một giọt mồ hôi bên thái dương */ ov(c, X, y + .4, a + .3, b, '#2A1510'); ov(c, X, y + 2.4, a * .8, b * .42, '#8FD0F5'); dot(c, X - 1, y - 1.2, 1.5 * nar, '#fff'); dot(c, X + 1.1, y + 2, .9, '#fff'); if (s > 0) { c.beginPath(); c.moveTo(X + 6.4, y - 8.6); c.quadraticCurveTo(X + 10.4, y - 3, X + 6.6, y - 2.2); c.quadraticCurveTo(X + 3.2, y - 3, X + 6.4, y - 8.6); c.fillStyle = '#7CCBF2'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke(); } }
      else if (m === 'panic') { ov(c, X, y, a + 1.7, b + 1.1, INK); ov(c, X, y, a + .5, b, '#fff'); dot(c, X, y + .4, 1.6, INK); }
      else { ov(c, X, y, a, b, '#2A1510'); ov(c, X, y + 1.7, a * .72, b * .48, K.eye); dot(c, X - .9, y - 1.8, 1.35 * nar, '#fff'); dot(c, X + 1.1, y + 1.7, .65, 'rgba(255,255,255,.9)'); if (m === 'work') { ov(c, X, y - 4.2, a + .8, 2.1, q.lid || K.skin); ln(c, X - a - .4, y - 2.4, X + a + .4, y - 2.4, INK, 1.8); } }
      const by = y - 7.8, bc = q.brow || INK; if (!q.nobrow) { if (m === 'work') ln(c, X + s * 3, by - .4, X - s * 2.4, by + 2.4, bc, 2.1); else if (m === 'panic' || m === 'stun' || m === 'buon') ln(c, X + s * 3.4, by + 1.2, X - s * 2.4, by - 2.4, bc, 2.1); else arc(c, X, by + 3.6 - (m === 'joy' ? 1.4 : 0), 4, 4.05, 5.35, bc, 1.9); }
    }
    if (q.nomouth) return; const mx = x + fx * .6, my = y + 6.6; if (!q.nonose) arc(c, mx + fx * 1.5, y + 3, 1.5, .4, 2.6, sh(K.skin, -.32), 1.6); mouth(c, mx, my, m, o, q);
  }
  function mouth(c, x, y, m, o, q) {
    if (m === 'buon') { arc(c, x, y + 4.6, 3.6, 3.6, 5.8, INK, 2.2); return; }
    if (m === 'joy' || (o.mv && !m)) { const w = m === 'joy' ? 5 : 3.6, h = m === 'joy' ? 5.6 : 3.4; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y + 1.4, x + w, y); c.quadraticCurveTo(x + w * .7, y + h, x, y + h); c.quadraticCurveTo(x - w * .7, y + h, x - w, y); c.closePath(); c.fillStyle = '#8E2A2A'; c.fill(); if (m === 'joy') ov(c, x, y + h - 1.2, 2.4, 1.3, '#F2777A'); c.lineWidth = 1.8; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); if (q.tooth) { c.fillStyle = '#fff'; c.fillRect(x - 2.8, y + .7, 2.1, 1.7); } }
    else if (m === 'panic') el(c, x, y + 2, 2.8, 3.4, '#8E2A2A', 1.8);
    else if (m === 'stun') { c.beginPath(); c.moveTo(x - 4.5, y + 1.6); c.quadraticCurveTo(x - 2.2, y - 1.6, x, y + 1.4); c.quadraticCurveTo(x + 2.2, y + 4, x + 4.5, y + 1); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
    else if (m === 'work') { ln(c, x - 3, y + .6, x + 3, y + .6, INK, 2); el(c, x + 1.6, y + 2, 1.7, 1.8, '#F2777A', 1.3); }
    else { arc(c, x, y - 1.8, 4, .45, 2.7, q.lip || INK, q.lip ? 2.6 : 2.1); if (q.tooth) { c.fillStyle = '#fff'; c.fillRect(x - 1, y + 1.3, 2, 1.7); } }
  }
  const SKULL = 'M-17 -2Q-18 -17.5 0 -18Q18 -17.5 17 -2Q16.6 9 9.5 13.6Q0 18 -9.5 13.6Q-16.6 9 -17 -2Z';
  const inHead = (c, p, f) => { c.save(); c.clip(P(p)); f(); c.restore(); };
  const ear = (c, K, fx) => { if (abs(fx) < .5) for (const s of [-1, 1]) { vol(c, E(s * 17, 2.5, 3.6, 4.2), K.skin, 2.3, .5); } };
  const shine = (c, d) => { c.lineCap = 'round'; c.lineWidth = 2.6; c.strokeStyle = 'rgba(255,255,255,.26)'; c.stroke(P(d)); };

  const HEAD = [
    // Cô Tư
    (c, K, fx, fy, bk, o, sw) => {
      if (!bk) { limb(c, -fx * 6 + 7 * (abs(fx) < .5), 10, -fx * 15 + 14 * (abs(fx) < .5) + sw, 27, K.hair, 6.5, 0, 0); dot(c, -fx * 13 + 12 * (abs(fx) < .5) + sw * .7, 22, 2.6, '#F28AA5'); vol(c, 'M-18 -3Q-20 12 -14 18L14 18Q20 12 18 -3Z', K.hair, 2.6); }
      vol(c, SKULL, bk ? K.hair : K.skin, 2.7);
      if (!bk) { inHead(c, SKULL, () => { face(c, K, fx, fy, o, { lip: '#C5404A' }); }); vol(c, 'M-17.6 3Q-19 -18 0 -18.6Q19 -18 17.6 3Q15.5 -5 10 -8Q4 -4 -2 -9Q-9 -5 -12 -4Q-16 -2 -17.6 3Z', K.hair, 2.2, .6); }
      else { limb(c, 0, 8, sw * 1.2, 31, K.hair, 9); dot(c, sw * .8, 21, 3, '#F28AA5'); }
      c.save(); c.translate(0, -6); c.rotate(sw * .008); vol(c, 'M-30 -5Q-11 -25 -2 -34Q0 -36 2 -34Q11 -25 30 -5Q0 6 -30 -5Z', '#F5DFA6', 2.8, 1.5); c.save(); c.clip(P('M-30 -5Q-11 -25 -2 -34Q0 -36 2 -34Q11 -25 30 -5Q0 6 -30 -5Z')); c.strokeStyle = 'rgba(160,112,40,.55)'; c.lineWidth = 1.5; for (let i = 1; i < 5; i++) { c.beginPath(); c.ellipse(0, -34 + i * 6.6, i * 6.8, i * 1.9, 0, .1, 3.04); c.stroke(); } for (const k of [-15, -5, 5, 15]) { c.beginPath(); c.moveTo(0, -34); c.lineTo(k * 1.3, 2); c.stroke(); } c.restore(); c.restore();
      if (!bk) { const x = fx * 7; c.lineWidth = 2.2; c.strokeStyle = '#F28AA5'; c.beginPath(); c.moveTo(-14.5 + fx * 2, -4); c.quadraticCurveTo(-13 + x * .4, 11, x, 16.4); c.quadraticCurveTo(13 + x * .4, 11, 14.5 + fx * 2, -4); c.stroke(); }
    },
    // Mướp
    (c, K, fx, fy, bk, o) => {
      for (const s of [-1, 1]) { vol(c, s < 0 ? 'M-5 -13L-17 -26Q-21 -14 -18 -4Z' : 'M5 -13L17 -26Q21 -14 18 -4Z', K.skin, 2.6, .8); if (!bk) pt(c, s < 0 ? 'M-9 -13L-15.6 -20.5Q-17.4 -13 -16 -8Z' : 'M9 -13L15.6 -20.5Q17.4 -13 16 -8Z', '#FBBFB0', 0); }
      const H = 'M-19 0Q-19.5 -16 0 -16.5Q19.5 -16 19 0L22.5 4.6L18 6.6Q13 16.6 0 16.8Q-13 16.6 -18 6.6L-22.5 4.6Z'; vol(c, H, K.skin, 2.7);
      inHead(c, H, () => { c.lineCap = 'round'; for (const s of [-1, 1]) { ln(c, s * 21, bk ? 0 : 1.6, s * 15.5, bk ? 1 : 2.4, '#C96F1E', 2.6); ln(c, s * 20, 6.4, s * 15, 6.4, '#C96F1E', 2.6); } if (bk) for (const k of [-8, 0, 8]) ln(c, k, -16, k * .7, -4, '#C96F1E', 3.2); else { for (const k of [-6, 0, 6]) ln(c, k + fx * 5, -16, k * .7 + fx * 6, -9, '#C96F1E', 2.8); ov(c, fx * 9, 9 + fy * 2, 9.6, 7, '#FFF4E2'); face(c, K, fx, fy, o, { nomouth: 1, nobrow: !o.mood, ex: 8, y: 0, brow: '#9C4F12' }); } });
      if (!bk) { const x = fx * 9.5, y = 6.4 + fy * 2; pl(c, [x - 2.8, y - 1.4, x + 2.8, y - 1.4, x, y + 1.8], '#F0626A', 1.5); if (o.mood || o.mv) mouth(c, x, y + 3.2, o.mood, o, {}); else { arc(c, x - 2.6, y + 2.4, 2.6, 0, 2.7, INK, 1.9); arc(c, x + 2.6, y + 2.4, 2.6, .44, 3.14, INK, 1.9); } for (const s of [-1, 1]) { ln(c, x + s * 11, y + .6, x + s * 20, y - 1.6, INK, 1.3); ln(c, x + s * 11, y + 3.4, x + s * 19, y + 4.6, INK, 1.3); } }
      vol(c, 'M-13 -24Q-22 -31 -13 -38Q-9 -46 0 -42.5Q9 -46 13 -38Q22 -31 13 -24Z', '#fff', 2.6, 1.2); ln(c, -5, -27, -6.5, -34, 'rgba(120,100,130,.4)', 1.8); ln(c, 5, -27, 6.5, -34, 'rgba(120,100,130,.4)', 1.8); vol(c, 'M-13 -25Q0 -22 13 -25L13.6 -15.6Q0 -12 -13.6 -15.6Z', '#F4F2F8', 2.5, .6);
    },
    // Tí
    (c, K, fx, fy, bk, o, sw) => {
      ear(c, K, fx); vol(c, SKULL, bk ? K.hair : K.skin, 2.7); if (!bk) inHead(c, SKULL, () => { face(c, K, fx, fy, o, { tooth: 1 }); for (const k of [-1, 1]) for (const z of [0, 1]) dot(c, fx * 7 + k * (3.6 + z * 2.4), 6.6 + z * 1.4 + fy, .7, '#C77F4E'); });
      vol(c, bk ? 'M-18 6Q-21 -12 -14 -16L-15 -24L-7 -21L-3 -30L3 -22L11 -27L11 -18L19 -17L16.5 -10Q20 -2 18 6Q9 15 0 13Q-9 15 -18 6Z' : 'M-18 1Q-20 -12 -14 -16L-16 -23L-8 -21L-3 -30L3 -22L11 -27L11 -18L19 -17L16.6 -10Q18.6 -4 18 1Q14 -3 12.6 -8L7 -4.6L4 -10L-2 -5L-6 -10L-11.6 -5Q-16 -4 -18 1Z', K.hair, 2.6, .9); shine(c, bk ? 'M-11 -8Q-8 -15 -1 -17' : 'M-12 -12Q-9 -17 -4 -18');
    },
    // Bà Năm
    (c, K, fx, fy, bk, o) => {
      c.save(); c.translate(-fx * 5, 0); vol(c, E(0, -20, 9, 8), K.hair, 2.6, .8); c.restore(); c.save(); c.translate(-fx * 5, -21); c.rotate(.42); ln(c, -14, 0, 14, 0, INK, 5); ln(c, -14, 0, 14, 0, '#E5484D', 2.6); dot(c, 14.5, 0, 3, '#FFC83D'); c.restore(); ear(c, K, fx); vol(c, SKULL, bk ? K.hair : K.skin, 2.7);
      if (bk) { arc(c, 0, -20, 22, 1.1, 2.05, 'rgba(110,95,95,.5)', 1.8); arc(c, 0, -22, 30, 1.2, 1.95, 'rgba(110,95,95,.5)', 1.8); return; }
      inHead(c, SKULL, () => { face(c, K, fx, fy, o, { lip: '#C22F3C', ex: 7.2, brow: '#A79C97' }); const x = fx * 7; for (const s of [-1, 1]) { arc(c, x + s * 12, 6.4, 3.4, s > 0 ? 5.6 : 2.7, s > 0 ? 6.9 : 3.9, sh(K.skin, -.3), 1.4); } });
      vol(c, 'M-17.8 1Q-18.6 -18 0 -18.6Q18.6 -18 17.8 1Q15 -8 8 -10Q0 -13 -8 -10Q-15 -8 -17.8 1Z', K.hair, 2.4, .7); ln(c, 0, -18, 0, -12, 'rgba(110,95,95,.6)', 1.5); arc(c, -2, -6, 11, 3.7, 4.4, 'rgba(110,95,95,.5)', 1.5); arc(c, 2, -6, 11, 5, 5.7, 'rgba(110,95,95,.5)', 1.5);
      const x = fx * 7, y = 1.6 + fy * 1.8, e = 7.2 * (1 - abs(fx) * .16); for (const s of [-1, 1]) { c.beginPath(); c.ellipse(x + s * e, y, 6.4 * (abs(fx) > .5 && s === Math.sign(fx) ? .82 : 1), 6.4, 0, 0, TAU); c.fillStyle = 'rgba(220,242,255,.28)'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#5A3A2A'; c.stroke(); ln(c, x + s * e - 3.6, y - 1.4, x + s * e - 1.4, y - 4, 'rgba(255,255,255,.9)', 1.5); } ln(c, x - 1.2, y - .6, x + 1.2, y - .6, '#5A3A2A', 2);
    },
    // Anh Ba
    (c, K, fx, fy, bk, o) => {
      ear(c, K, fx); vol(c, SKULL, bk ? K.hair : K.skin, 2.7); if (!bk) { inHead(c, SKULL, () => { const x = fx * 7; ov(c, x, 13, 12, 6.5, 'rgba(70,50,50,.2)'); face(c, K, fx, fy, o, { nonose: 1 }); arc(c, x + fx * 2, 5 + fy * 1.8, 2, .2, 2.8, sh(K.skin, -.35), 1.8); }); const x = fx * 7.6, y = 8 + fy * 1.8; pt(c, `M${x} ${y - 1.4}Q${x - 4} ${y - 3} ${x - 8} ${y + 1.8}Q${x - 3} ${y + 1.6} ${x} ${y + .6}Q${x + 3} ${y + 1.6} ${x + 8} ${y + 1.8}Q${x + 4} ${y - 3} ${x} ${y - 1.4}Z`, K.hair, 1); }
      for (const s of [-1, 1]) if (!bk) ln(c, s * 16.6, -2, s * 9 + fx * 4, 15, '#5A3A2A', 2.4); const H = 'M-20 -4Q-21 -24 0 -24.6Q21 -24 20 -4Q0 -10 -20 -4Z'; vol(c, H, '#F6A81C', 2.8, 1.3); inHead(c, H, () => { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-4 + fx * 5, -26); c.lineTo(4 + fx * 5, -26); c.lineTo(5 + fx * 7, 0); c.lineTo(-5 + fx * 7, 0); c.fill(); c.fillStyle = '#D9423C'; c.fillRect(-1.6 + fx * 6, -26, 3.2, 26); }); c.lineWidth = 2.8; c.strokeStyle = INK; c.stroke(P(H)); shine(c, 'M-14 -12Q-12 -19 -6 -21');
      if (!bk) { const x = fx * 5; c.translate(x, 0); vol(c, E(0, -9.4, 14.5, 4.4), '#4B5A6A', 2.2, .6); c.translate(-x, 0); ln(c, x - 9, -10.6, x - 3, -11.4, 'rgba(255,255,255,.65)', 2); }
    },
    // Nghé
    (c, K, fx, fy, bk, o, sw) => {
      for (const s of [-1, 1]) { vol(c, s < 0 ? 'M-9 -12Q-27 -11 -25 -30Q-15 -24 -5 -15Z' : 'M9 -12Q27 -11 25 -30Q15 -24 5 -15Z', '#F6EAD2', 2.6, .8); ln(c, s * 17, -14.5, s * 14.6, -18.4, '#C7AE86', 1.6); ln(c, s * 21, -17.6, s * 18, -21, '#C7AE86', 1.6); c.save(); c.translate(s * 17, -4); c.rotate(s * (.32 + sw * .02 * s)); vol(c, E(s * 6, 0, 8, 4.8), K.skin, 2.4, .6); ov(c, s * 7, .6, 4.6, 2.2, '#E7B3B8'); c.restore(); }
      vol(c, SKULL, K.skin, 2.7); if (!bk) { inHead(c, SKULL, () => face(c, K, fx, fy, o, { nomouth: 1, y: -1.5, ex: 7.6, nobrow: !o.mood, lid: K.skin })); const x = fx * 8, y = 9.4 + fy * 1.6; c.save(); c.translate(x, y); vol(c, E(0, 0, 11.4, 7.6), '#DDBFC4', 2.4, .8); for (const s of [-1, 1]) { ov(c, s * 4.4, -2, 1.7, 2.1, '#5E3F4C'); } if (o.mood || o.mv) mouth(c, 0, 1.6, o.mood, o, {}); else { arc(c, 0, -.4, 4.6, .5, 2.64, INK, 1.9); c.beginPath(); c.moveTo(4, 3.4); c.quadraticCurveTo(10, 4 + sw * .2, 15, 0); c.lineWidth = 2.6; c.strokeStyle = '#4FA83A'; c.stroke(); } c.restore(); }
      vol(c, 'M-9 -16Q-8 -25 -1 -23Q3 -27 6 -22Q11 -21 8 -15Q6 -10 3 -12Q1 -7 -2 -11Q-6 -9 -9 -16Z', '#4B3344', 2.2, .7);
    },
    // Bé Na
    (c, K, fx, fy, bk, o, sw) => {
      for (const s of [-1, 1]) { const a = s * 17 - fx * 3; limb(c, a, -7, a + s * 8 + sw * .8, 9 - abs(sw) * .6, K.hair, 8.5, s * 7, -4); vol(c, E(s * 17 - Math.round(fx) * 3, -8, 4.8, 4.2), '#E5484D', 2.1, .5); } vol(c, SKULL, bk ? K.hair : K.skin, 2.7); if (bk) { ln(c, 0, -17, 0, 14, 'rgba(255,220,190,.55)', 1.6); return; }
      inHead(c, SKULL, () => { face(c, K, fx, fy, o, { ex: 7.3, y: 2 }); for (const s of [-1, 1]) for (const k of [0, 1]) dot(c, fx * 7 + s * (4.4 + k * 2.4), 7.4 + k + fy, .7, '#D98A5E'); }); vol(c, 'M-17.8 2Q-19 -18 0 -18.8Q19 -18 17.8 2Q16 -6 12 -8Q0 -3 -12 -8Q-16 -6 -17.8 2Z', K.hair, 2.4, .7); shine(c, 'M-11 -12Q-6 -15.6 1 -15.4'); vol(c, E(9, -13, 3.4, 3.2), '#FFD54A', 1.7, .4); for (let i = 0; i < 5; i++) { const a = i * 1.257; dot(c, 9 + cos(a) * 3.8, -13 + sin(a) * 3.6, 2.1, '#fff'); } dot(c, 9, -13, 2, '#FFC02E');
    },
    // Nồi Cơm Số 7
    (c, K, fx, fy, bk, o) => {
      const hot = o.mood === 'work' || o.mood === 'panic', op = o.mood === 'joy' ? 8 : hot ? abs(sin(o.t * 20)) * 2.4 : 0; for (const s of [-1, 1]) vol(c, s < 0 ? 'M-17 -5L-23 -3Q-25 3 -22 6L-17 6Z' : 'M17 -5L23 -3Q25 3 22 6L17 6Z', '#6D7C88', 2.4, .6);
      if (op > 5) { vol(c, 'M-15 -10Q-11 -20 -5 -17Q0 -22 6 -17Q12 -20 15 -10Z', '#FFFDF4', 2.2, .6); } vol(c, 'M-18 -10Q-19 -12 -16 -12L16 -12Q19 -12 18 -10L18 4Q18 16 7 16.5L-7 16.5Q-18 16 -18 4Z', K.skin, 2.7, 1.1);
      if (!bk) { const x = fx * 4; rr(c, -13.5 + x, -7.4, 27, 17, 7, '#20333F', 2.2); const y = 0 + fy * 1.4, m = o.mood; for (const s of [-1, 1]) { const X = x + s * 6 + fx * 1.6; if (m === 'stun') { ln(c, X - 2.4, y - 2.4, X + 2.4, y + 2.4, K.eye, 2.2); ln(c, X + 2.4, y - 2.4, X - 2.4, y + 2.4, K.eye, 2.2); } else if (m === 'joy') arc(c, X, y + 1.2, 3, 3.5, 5.95, K.eye, 2.5); else if (m === 'buon') { arc(c, X, y - 2, 3, .5, 2.65, K.eye, 2.4); ov(c, X + s * 1.6, y + 3.4 + (o.t * 6) % 3, 1, 1.5, '#8FD0F5'); } else if (o.blink) ln(c, X - 2.6, y, X + 2.6, y, K.eye, 2.2); else if (m === 'work') { ov(c, X, y + .4, 2.6, 2.6, K.eye); ln(c, X + s * 3.4, y - 4.4, X - s * 2, y - 2.4, K.eye, 1.8); } else if (m === 'panic') { ov(c, X, y, 3.4, 4, K.eye); dot(c, X, y, 1.3, '#20333F'); } else { ov(c, X, y, 2.7, 3.7, K.eye); dot(c, X - .8, y - 1.4, 1, '#fff'); } } if (m === 'panic') ov(c, x + fx * 1.6, y + 6, 2.2, 1.8, K.eye); else if (m === 'buon') arc(c, x + fx * 1.6, y + 8.4, 2.8, 3.7, 5.7, K.eye, 1.8); else arc(c, x + fx * 1.6, y + 3, 2.8, .5, 2.64, K.eye, 1.8); dot(c, 11 + x * .3, 13, 1.7, m === 'panic' ? '#FF5040' : '#7BE07B'); }
      else { for (const k of [-4, 0, 4]) ln(c, -7, 2 + k, 7, 2 + k, '#A9B6C0', 2.2); }
      c.save(); c.translate(0, -op); if (op > 5) c.rotate(-.12); vol(c, 'M-18.5 -12Q-17 -25 0 -25.5Q17 -25 18.5 -12Q0 -8.6 -18.5 -12Z', K.body, 2.7, 1.1); shine(c, 'M-12 -17Q-9 -21 -3 -22'); vol(c, E(0, -26.5, 5, 3.4), '#FF8A4C', 2.3, .5); c.restore();
      if (hot || op > 5) for (let i = 0; i < 3; i++) { const a = (o.t * .9 + i / 3) % 1; c.globalAlpha = (1 - a) * .6; dot(c, sin(a * 7 + i * 2) * 4 + (i - 1) * 5, -31 - a * 17, 2.5 + a * 3.4, '#fff'); } c.globalAlpha = 1;
    }];
  // hình thêu trên túi tạp dề
  const MARK = [c => { for (const a of [-.9, 0, .9]) { c.save(); c.rotate(a); ov(c, 0, -2, 1.3, 2.7, '#F28AA5'); c.restore(); } }, c => { ln(c, -3, 0, 2, 0, '#fff', 1.3); dot(c, 3, 0, 1.5, '#fff'); for (const k of [-2, 0]) ln(c, k, -1.7, k, 1.7, '#fff', 1.1); }, c => DM.star(c, 0, 0, 2.8, '#FFD54A'), c => { ov(c, 0, 0, 2.2, 2.8, '#5DAA4A'); }, c => pl(c, [1, -3.4, -2.4, .6, 0, .6, -1, 3.4, 2.4, -.6, 0, -.6], '#fff', 0), c => { for (const a of [0, 2.1, 4.2]) dot(c, cos(a) * 1.7, sin(a) * 1.7, 1.6, '#5DAA4A'); }, c => { dot(c, -1.2, -.6, 1.6, '#E5484D'); dot(c, 1.2, -.6, 1.6, '#E5484D'); pl(c, [-2.6, 0, 2.6, 0, 0, 3], '#E5484D', 0); }, c => { ov(c, 0, 0, 1.7, 2.6, '#FF8A4C'); }];
  const TORSO = 'M-8 -31Q-14 -30 -14.6 -21L-15.6 -9.5Q-15 -5.4 0 -5Q15 -5.4 15.6 -9.5L14.6 -21Q14 -30 8 -31Z', SKIRT = 'M-8 -31Q-13 -30 -13.6 -22L-18.4 -8Q-9 -3.6 0 -4Q9 -3.6 18.4 -8L13.6 -22Q13 -30 8 -31Z';

  /* cử chỉ riêng từng người, trả về chỗ bàn tay (s = -1 trái, 1 phải) hoặc null nếu tay đó để yên.
     CHILL: đứng rảnh. JOY: ăn mừng */
  const CHILL = [(s, t) => s > 0 ? [17, -53 + sin(t * 7) * 1.4] : null, /* sửa vành nón */ (s, t) => s > 0 ? [7 + sin(t * 9) * 1.6, -38 + cos(t * 9) * 3] : null, /* liếm tay rửa mặt */ (s, t) => [s * (13 + sin(t * 4) * 2), -65], /* vươn vai */ (s, t) => s > 0 ? [13, -10 - abs(sin(t * 8)) * 4] : [-11, -13], /* đấm lưng, đấm hông */ (s, t) => s > 0 ? [23 + sin(t * 11) * 4, -49] : null, /* vẫy khách */ (s, t) => s < 0 ? [-15 + sin(t * 15) * 2, -55] : null, /* gãi đầu */ (s, t) => [s * 11, -39 + sin(t * 6) * .8], /* áp tay lên má */ (s, t) => [s * 17 + cos(t * 7) * 7, -26 + sin(t * 7 + (s > 0 ? 0 : 3.1)) * 11]] /* xoay khớp tay */;
  const JOY = [(s, t) => [s * 21, -40 + sin(t * 9) * s * 9], null, (s, t) => s > 0 ? [16, -58 + abs(sin(t * 9)) * 13] : [-13, -15], (s, t) => [s * (3 + abs(sin(t * 10)) * 9), -28], (s, t) => s < 0 ? [-16, -58 + abs(sin(t * 9)) * 13] : [21, -46], null, (s, t) => [s * (4 + abs(sin(t * 10)) * 12), -44], (s, t) => [s * 18 + cos(t * 13) * 9 * s, -34 + sin(t * 13) * 14]];

  /* o: ch, fx, fy, t (pha), mv, h (đang cầm), menu, blink, stun, work, tool ('cut'|'wash'), mood ('joy'|'panic'|'buon'), col (màu người chơi), k */
  DM.chef = (c, x, y, o) => {
    const n = (o.ch | 0) % N, K = CH[n], fx = o.fx || 0, fy = o.fy || 0, bk = fy < -.45, sd = abs(fx) > .5, run = o.mv && !o.stun, t = o.t, ph = t * 14, w = run ? sin(ph) : 0, m = o.stun ? 'stun' : o.work ? 'work' : o.mood || (o.cheer ? 'joy' : ''), q = Object.assign({}, o, { mood: m, mv: run }), free = !run && !o.h, joy = m === 'joy' && free;
    const hop = joy ? abs(sin(t * 8)) * 6 : 0, bob = run ? abs(cos(ph)) * 3 : 0, br = run || joy ? 0 : sin(t * 2.6), sw = run ? -fx * 4 + w * 2.4 : sin(t * 1.9) * 1.6;
    c.save(); c.translate(x, y); if (o.k) c.scale(o.k, o.k); if (o.stun) c.rotate(sin(t * 22) * .09); if (o.ngu) c.rotate(.05 + sin(t * 1.5) * .06); c.translate(0, -hop);
    // chân
    const skirt = n === 6; for (const s of fx > 0 ? [1, -1] : [-1, 1]) { const lift = run ? Math.max(0, cos(ph) * s) * 4.5 : 0, X = s * (sd ? 4.6 : 6.6) + fx * w * s * 8, Y = -1.6 - lift + (sd ? 0 : fy * w * s * 2.4); limb(c, s * (sd ? 4 : 6), -10 - bob * .5, X, Y - 2.6, K.leg, 6.6, 0, 0); if (n === 2) limb(c, s * (sd ? 4 : 6), -10 - bob * .5, s * (sd ? 4.2 : 6.4) + fx * w * s * 3, -7.6 - bob * .4, '#3F68B8', 7.6); c.save(); c.translate(X + fx * 2, Y); if (n === 2) { ov(c, 0, 1.4, 7.2, 3.8, INK); ov(c, 0, .9, 5.6, 2.4, K.shoe); ov(c, 0, -.6, 4.2, 2.6, K.skin); ln(c, -3.4, -.6, 0, -2.4, K.shoe, 1.8); ln(c, 3.4, -.6, 0, -2.4, K.shoe, 1.8); } else vol(c, E(0, 0, 6.8, 4.5), K.shoe, 2.4, .6); c.restore(); }
    c.translate(0, -bob); c.rotate(run ? fx * .07 : 0); c.scale(1 - br * .006, 1 + br * .012);
    const tail = () => { if (K.cat) { const d = sd ? -Math.sign(fx) : 1, a = d * (15 + (bk ? 5 : 0)), b = -24 + sin(t * 4) * 3; c.lineCap = 'round'; for (const [col, lw] of [[INK, 11.5], [K.skin, 7]]) { c.beginPath(); c.moveTo(bk ? 0 : d * 8, -9); c.bezierCurveTo(d * 20, -3, d * 28, -10, a + d * 9, b); c.strokeStyle = col; c.lineWidth = lw; c.stroke(); } dot(c, a + d * 9, b, 3.4, '#FFF4E2'); } else if (K.buf && (bk || sd)) { const d = sd ? -Math.sign(fx) : 1; limb(c, bk ? 0 : d * 10, -12, d * 19, -6 + sin(t * 4) * 3, K.skin, 2.6, d * 3, -6); el(c, d * 19.6, -4.6 + sin(t * 4) * 3, 3, 4, '#4B3344', 2); } };
    if (!bk) tail();
    // tay: đích của bàn tay theo việc đang làm
    const ix = fx * 13.5, iy = -21 + fy * 4 + (bk ? -4 : 3.4); const at = s => {
      if (o.stun) return [s * 20, -24 + sin(t * 22 + s) * 5]; if (o.h && bk) return s === (fx < -.2 ? -1 : 1) ? [s * 23, -34 + (run ? sin(ph * 2) * .8 : 0)] : [s * 16, -16]; if (o.h) { const g = o.h.k === 'n' ? 11 : sd ? 17 : 19; return [ix + s * g, iy + (o.h.k === 'n' ? 5 : 3)]; }; if (m === 'work') return o.tool === 'cut' ? (s > 0 ? [ix + 7, iy + 2 - abs(sin(t * 13)) * 8] : [ix - 9, iy + 5]) : [ix + s * 6 + sin(t * 16) * 4, iy + 2 + cos(t * 16 + s) * 3]; if (joy) return JOY[n] ? JOY[n](s, t) : [s * 22, -46 + sin(t * 16 + s) * 3]; if (o.truot && free) return [s * 27, -30 + s * sin(t * 13) * 7 - 3]; /* trượt chân: dang tay giữ thăng bằng */ if (m === 'buon' && free) return [s * 18.4 + fx * 2, -49 + sin(t * 5) * 1.2]; if (m === 'panic' && free) return [s * 17 + fx * 3, -37 + sin(t * 24) * 1.5];
      if (run) return [s * (sd ? 5 : 16) - fx * w * s * 11, -17 - (sd ? abs(w) * 3 : w * s * 4)]; const X = s * (sd ? 9 : 17) + fx * 2, Y = -14.5 + br * .8, C = o.idle && !m && CHILL[n](s, t); return C ? [X + (C[0] - X) * o.idle, Y + (C[1] - Y) * o.idle] : [X, Y]; };
    const arm = s => { const sx = s * (sd ? 7 : 12.4), sy = -25.5, [hx, hy] = at(s), up = hy < -34; if (K.bare) { limb(c, sx, sy, hx, hy, K.skin, 5, s * (up ? 5 : 2.4), up ? 6 : 1); limb(c, sx, sy, sx + (hx - sx) * .36 + s * (up ? 2.4 : 1), sy + (hy - sy) * .36 + 1, K.body, 7.4); } else limb(c, sx, sy, hx - (hx - sx) * .12, hy - (hy - sy) * .12, K.bot ? '#A9B6C0' : K.body, 6, s * (up ? 5 : 2.4), up ? 6 : 1); };
    const hand = s => { const [hx, hy] = at(s); c.save(); c.translate(hx, hy); vol(c, E(0, 0, 4.9, 4.9), K.skin, 2.3, .5); c.restore(); }, both = L => { if (m === 'work' && o.far) return; /* tay đang vươn ra thớt, bồn: DM.chefArm vẽ */ L.forEach(s => { arm(s); hand(s); }); };
    const hold = () => { if (o.h && !o.noh) DM.item(c, o.h, o.menu, ix, iy - 1, .88); }, near = fx >= 0 ? 1 : -1, vai = bk && o.h && !o.stun ? (fx < -.2 ? -1 : 1) : 0; /* quay lưng mà đang bưng: đỡ món cao ngang vai, ai cũng thấy đang cầm gì */
    if (vai) both([-vai]); else if (bk) { L2(); hold(); } else if (sd && !o.h && m !== 'work' && !joy && !o.idle) both([near]); function L2() { both([-1, 1]); }
    // thân
    c.save(); if (sd) c.scale(.87, 1); vol(c, skirt ? SKIRT : TORSO, K.body, 2.7, 1); c.restore();
    if (!bk) {
      c.save(); c.translate(fx * 4, 0); if (sd) c.scale(.88, 1);
      if (K.cat) for (const s of [-1, 1]) for (const k of [-24, -19]) dot(c, s * 9, k, 1.2, '#C9A227'); if (n === 2) DM.star(c, 0, -20.4, 4.6, '#E5484D'); if (n === 4) { ln(c, -11, -20, 11, -20, '#F4F7D0', 3.6); ln(c, 0, -30, 0, -16, INK, 1.7); }
      if (K.half) { vol(c, 'M-13.4 -15.4Q0 -12.8 13.4 -15.4L13 -6.6Q0 -2.6 -13 -6.6Z', K.ap, 2, .7); rr(c, -5, -11.4, 10, 5.4, 2, sh(K.ap, -.13), 1.4); } else { ln(c, -6, -23, -9, -30, K.ap, 3); ln(c, 6, -23, 9, -30, K.ap, 3); vol(c, 'M-7 -24.4Q0 -23 7 -24.4L8 -16.6Q11.6 -15.6 11.8 -12L12.4 -6.6Q0 -2.6 -12.4 -6.6L-11.8 -12Q-11.6 -15.6 -8 -16.6Z', K.ap, 2, .7); rr(c, -5.4, -14, 10.8, 7, 2.4, sh(K.ap, n === 6 ? -.08 : -.13), 1.4); }
      c.save(); c.translate(0, K.half ? -8.7 : -10.4); MARK[n](c); c.restore(); c.restore();
    } else { ln(c, -13, -14.4, 13, -14.4, INK, 5.4); ln(c, -13, -14.4, 13, -14.4, K.ap, 3); for (const s of [-1, 1]) { ln(c, 0, -14, s * 3.4, -7, INK, 4.6); ln(c, 0, -14, s * 3.4, -7, K.ap, 2.4); el(c, s * 4.4, -15.4, 4.2, 2.8, K.ap, 1.9, s * .35); } dot(c, 0, -14.6, 2, INK); if (n === 4) ln(c, -11, -22, 11, -22, '#F4F7D0', 3.6); }
    // khăn cổ mang màu người chơi
    const sc = o.col || K.scarf; if (bk) pt(c, 'M-9 -31Q0 -27 9 -31L7 -26Q0 -20 -7 -26Z', sc, 2); else { c.save(); c.translate(fx * 3, 0); vol(c, 'M-10 -31Q0 -25 10 -31L10 -28.4Q0 -21 -10 -28.4Z', sc, 2, .5); pl(c, [0, -26, -3.6, -19.6, 1, -20.6, 4.4, -18.8, 2, -25.4], sc, 1.8); c.restore(); }
    if (K.buf && !bk) { c.save(); c.translate(fx * 4, -20.6); vol(c, E(0, 0, 3.8, 3.8), '#FFC83D', 1.9, .5); ln(c, 0, .4, 0, 2.6, INK, 1.5); c.restore(); }
    if (bk) tail();
    // đầu
    c.save(); c.translate(fx * 2.4, -46 + (run ? sin(ph * 2) * .6 : br * .4) + (m === 'work' ? abs(sin(t * 13)) * 1.2 : 0)); c.rotate(run ? -fx * .03 + (sd ? 0 : w * .035) : joy ? sin(t * 8) * .09 : 0); HEAD[n](c, K, fx, fy, bk, q, sw); c.restore();
    if (vai) { both([vai]); if (!o.noh) DM.item(c, o.h, o.menu, vai * 24, -45 + (run ? sin(ph * 2) * .8 : 0), .8); }
    if (!bk) { if (o.h) { both([-1, 1].map(s => s * -near)); hold(); hand(-near); hand(near); } else if (sd && m !== 'work' && !joy && !o.idle) both([-near]); else both([-1, 1]); }
    if (m === 'work' && o.tool === 'wash') for (let i = 0; i < 4; i++) { const a = (t * 1.3 + i / 4) % 1; c.globalAlpha = 1 - a; el(c, ix + sin(i * 2.4 + t) * 13, iy - a * 20, 2 + a * 2.4, 2 + a * 2.4, 'rgba(235,250,255,.9)', 1.2); } c.globalAlpha = 1;
    if (o.stun) for (let i = 0; i < 3; i++) { const a = t * 5 + i * 2.1; DM.star(c, cos(a) * 22, -70 + sin(a) * 6, 5.4, '#FFD54A'); }
    if (m === 'panic') for (const s of [-1, 1]) { const a = (t * 2 + (s > 0 ? .5 : 0)) % 1; c.globalAlpha = 1 - a; pt(c, `M${s * (20 + a * 9)} ${-58 - a * 7}q${s * 4} 3 ${s * 1.4} 6q${-s * 5} 0 ${-s * 1.4} -6Z`, '#8FD8F5', 1.4); } c.globalAlpha = 1;
    c.restore();
  };

  /* cánh tay vươn từ vai đầu bếp ra tới đồ nghề trên thớt, trong bồn. (x, y) = gốc chân đầu bếp, s = tay trái hay phải, (hx, hy) = chỗ bàn tay nắm */
  DM.chefArm = (c, ch, x, y, s, fx, hx, hy) => { const K = CH[(ch | 0) % N], sx = x + s * (abs(fx) > .5 ? 6 : 11.4), sy = y - 23.5; if (K.bare) { limb(c, sx, sy, hx, hy, K.skin, 5, s * 3, 1); limb(c, sx, sy, sx + (hx - sx) * .34, sy + (hy - sy) * .34, K.body, 7); } else { /* tay áo tới khuỷu, từ khuỷu ra là da */ limb(c, sx, sy, hx, hy, K.bot ? '#8FA0AC' : K.skin, 5.2, s * 3, 1); limb(c, sx, sy, sx + (hx - sx) * .46 + s * 1.4, sy + (hy - sy) * .46, K.bot ? '#A9B6C0' : K.body, 7.2, s * 1.2, 0); } };
  DM.chefHand = (c, ch, x, y) => { c.save(); c.translate(x, y); vol(c, E(0, 0, 4.9, 4.9), CH[(ch | 0) % N].skin, 2.3, .5); c.restore(); };

  // ---------- khách ngồi sau bàn: nửa người trên, gốc = mép sau bàn ----------
  const SK = ['#F6CDA4', '#E6B083', '#FADFC4', '#CC9366'], CL = ['#27A7B8', '#E0474B', '#F7AE2E', '#5DB04A', '#8E5BC0', '#F07C9C', '#4A83C4', '#F5F2E8'], HR = ['#33201C', '#6B3D27', '#23232F', '#B9632A', '#DDD6CF'];
  const GH = 'M-13.6 -1Q-14.4 -14.4 0 -14.6Q14.4 -14.4 13.6 -1Q13 8 7.6 11.4Q0 14.6 -7.6 11.4Q-13 8 -13.6 -1Z', GB = 'M-7 -7Q-14 -6 -15 4L-15.4 13Q0 16 15.4 13L15 4Q14 -6 7 -7Z';
  const FR = ['M-14 1Q-15.4 -15.4 0 -15.8Q15.4 -15.4 14 1Q12 -6 5 -8.6Q-3 -5 -9 -6.4Q-13 -4 -14 1Z', 'M-14 2Q-15.4 -15.4 0 -15.8Q15.4 -15.4 14 2Q12 -5 8 -7Q0 -2.6 -8 -7Q-12 -5 -14 2Z', 'M-14 2Q-15.4 -15.4 0 -15.8Q15.4 -15.4 14 2Q13 -7 0 -9.4Q-13 -7 -14 2Z', 'M-14 0Q-16 -11 -11 -14L-10 -19L-4 -16.4L1 -21L5 -16.6L11 -18L11.6 -12.6Q15.4 -8 14 0L9.6 -5L5.4 -2L1 -6.4L-4 -2L-8.6 -6Z'];
  /* mũ nón khách theo thế giới; gốc = giữa mặt, r = số riêng của khách. Trả về 1 nếu che hết tóc */
  const cone = (c, a, b) => { vol(c, 'M-21 -6Q-10 -16 0 -27Q10 -16 21 -6Q0 -1.6 -21 -6Z', a, 2.5, .9); for (const k of [-11, 0, 11]) ln(c, 0, -25, k, -5.4, b, 1.3); ln(c, -12, -13, 12, -13, b, 1.2); };
  const HAT = {
    hem: (c, r) => r % 2 ? cone(c, '#F0DDA6', 'rgba(140,100,40,.5)') : (vol(c, 'M-15 -6Q-14 -19 0 -19.4Q14 -19 15 -6Q0 -11 -15 -6Z', '#E9C46A', 2.4, .8), vol(c, E(0, -7, 19, 4.2), '#F2D58C', 2.4, .6), ln(c, -13, -10.4, 13, -10.4, '#E0474B', 2.6)),
    chonoi: (c, r) => { if (r % 2) return cone(c, '#EED8A0', 'rgba(140,100,40,.5)'); vol(c, 'M-15 -2Q-16 -18 0 -18.6Q16 -18 15 -2Q0 -8 -15 -2Z', '#FFFFFF', 2.4, .8); c.save(); c.clip(P('M-15 -2Q-16 -18 0 -18.6Q16 -18 15 -2Q0 -8 -15 -2Z')); for (let k = -16; k < 18; k += 6.4) { ln(c, k, -20, k, 0, '#3B3040', 2); ln(c, -16, -19 + (k + 16) * .6, 16, -19 + (k + 16) * .6, '#3B3040', 1.8); } c.restore(); vol(c, 'M12 -4Q20 -4 19 8L14 6Z', '#fff', 2, .4); },
    phodem: (c, r) => { arc(c, 0, -1, 15.6, Math.PI * 1.04, Math.PI * 1.96, INK, 5.4); arc(c, 0, -1, 15.6, Math.PI * 1.04, Math.PI * 1.96, r % 2 ? '#F07C9C' : '#4FD1C5', 2.8); for (const k of [-1, 1]) vol(c, E(k * 15, 2, 4, 6), r % 2 ? '#F07C9C' : '#4FD1C5', 2.3, .7); },
    dinhmay: (c, r) => { const q = ['#E0474B', '#4A83C4', '#5DB04A', '#8E5BC0'][r % 4]; vol(c, 'M-15 -3Q-16 -18.6 0 -19Q16 -18.6 15 -3Q0 -8 -15 -3Z', q, 2.4, .9); for (const k of [-7, 0, 7]) ln(c, k, -17, k * 1.2, -9, 'rgba(255,255,255,.35)', 1.8); vol(c, 'M-16 -8Q0 -14 16 -8L15.6 -1.6Q0 -7.4 -15.6 -1.6Z', '#FFF3DC', 2.3, .6); vol(c, E(0, -21, 4.8, 4.6), '#FFF3DC', 2.2, .7); },
    tau: (c, r) => { vol(c, 'M-15 -7Q-19 -19 0 -20Q19 -19 15 -7Q0 -11 -15 -7Z', r % 2 ? '#8A5A3A' : '#5C6B7A', 2.4, .9); vol(c, 'M-14 -8Q0 -12.6 14 -8Q15 -3.6 0 -5Q-15 -3.6 -14 -8Z', r % 2 ? '#6E452B' : '#46535F', 2.2, .5); dot(c, 0, -20, 1.7, INK); },
    xuong: c => { vol(c, 'M-13 -8L-15 -19L-7 -15.6L0 -23L7 -15.6L15 -19L13 -8Q0 -12 -13 -8Z', '#FFD75E', 2.4, .9); for (const [k, q] of [[-9, '#E0474B'], [0, '#4A83C4'], [9, '#5DB04A']]) dot(c, k, -12.4, 1.9, q); },
    cungtrang: (c, r) => { for (const k of [-1, 1]) { c.save(); c.translate(k * 7, -13); c.rotate(k * .2); vol(c, E(0, -10, 4.6, 11), '#FFFFFF', 2.4, .7); ov(c, 0, -9, 2, 7.4, '#FFB3C6'); c.restore(); } arc(c, 0, -1, 15, Math.PI * 1.12, Math.PI * 1.88, INK, 5); arc(c, 0, -1, 15, Math.PI * 1.12, Math.PI * 1.88, r % 2 ? '#FFFFFF' : '#FFD75E', 2.6); },
    giaothua: (c, r) => { const q = r % 2 ? '#C62F3A' : '#2F5FA8'; vol(c, 'M-15.4 -4Q-17 -16 0 -17Q17 -16 15.4 -4Q0 -10.6 -15.4 -4Z', q, 2.4, .9); for (const k of [0, 3.4, 6.8]) arc(c, 0, 5 + k, 20, Math.PI * 1.27, Math.PI * 1.73, 'rgba(255,215,94,.85)', 1.5); },
    xiec: (c, r) => { vol(c, 'M-9.4 -11L0 -33L9.4 -11Q0 -15 -9.4 -11Z', r % 2 ? '#8E5BC0' : '#27A7B8', 2.4, .9); ln(c, -6.4, -17, 4.4, -22, '#FFF3DC', 2.2); ln(c, -8, -12.6, 7.4, -16, '#FFF3DC', 2.2); vol(c, E(0, -33, 3.6, 3.4), '#FFD75E', 2, .6); },
    thuycung: (c, r) => { if (r % 2) { vol(c, 'M-15 -8Q-17 -15 -12 -16Q-11 -21 -5 -20Q0 -25 5 -20Q11 -21 12 -16Q17 -15 15 -8Q0 -12.6 -15 -8Z', '#FF9EB5', 2.4, .9); for (const k of [-9, -3.6, 3.6, 9]) ln(c, k * .5, -10.6, k * 1.1, -18, 'rgba(160,40,80,.45)', 1.5); } else { arc(c, 0, -1, 15.4, Math.PI * 1.1, Math.PI * 1.9, INK, 4.8); arc(c, 0, -1, 15.4, Math.PI * 1.1, Math.PI * 1.9, '#38C2C9', 2.6); for (const k of [-1, 1]) { ln(c, k * 5, -15, k * 9, -24, INK, 4); ln(c, k * 5, -15, k * 9, -24, '#38C2C9', 1.9); vol(c, E(k * 9.4, -25, 3.6, 3.6), '#FFE27A', 2, .6); } } },
    buon: (c, r) => { const q = ['#B5313A', '#26324F', '#C9742A'][r % 3]; vol(c, 'M-12.4 -8.6Q0 -13.4 12.4 -8.6L12.4 -13.4Q0 -18.6 -12.4 -13.4Z', q, 2.3, .7); for (let k = -4; k <= 4; k += 2) dot(c, k * 2.5, -13.3 + k * k * .13, 1.3, k % 4 ? '#FFF3DC' : '#FFD23F'); if (r % 2) { vol(c, 'M10.4 -12Q19 -13 18.4 -4Q15 -5 13.6 -1Q12.6 -7 10.4 -12Z', q, 2, .6); dot(c, 16.6, -5.6, 1.2, '#FFD23F'); vol(c, E(11.6, -11.6, 3, 2.8), sh(q, .14), 2, .5); } },
    rung: (c, r) => { for (const [k, a] of [[-11, -.9], [-6, -.5], [0, 0], [6, .5], [11, .9]]) { c.save(); c.translate(k, -10 - (11 - abs(k)) * .32); c.rotate(a); vol(c, 'M0 3Q-5.6 -4 0 -13Q5.6 -4 0 3Z', k % 2 ? '#7CC04B' : '#4E9A3D', 2.1, .6); c.restore(); } if (r % 2) { vol(c, E(9, -11, 4.2, 4), '#F07C9C', 2, .6); dot(c, 9, -11, 1.4, '#FFE27A'); } },
    vutru: (c, r) => { c.beginPath(); c.arc(0, -1, 21, 0, TAU); c.fillStyle = 'rgba(215,242,255,.2)'; c.globalAlpha = 1; c.fill(); c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke(); arc(c, 0, -1, 17.4, 3.5, 4.5, 'rgba(255,255,255,.9)', 2.8); vol(c, 'M-15 15Q0 21 15 15L14 20Q0 25.6 -14 20Z', r % 2 ? '#F0A02E' : '#DDE6EE', 2.2, .6); return 0; },
    doicat: (c, r) => { vol(c, 'M-12 -8Q-12 -20 0 -20.4Q12 -20 12 -8Q0 -11 -12 -8Z', '#F2D58C', 2.4, .8); vol(c, E(0, -7.6, 21, 4.8), '#F7E2A6', 2.4, .6); ln(c, -11, -11, 11, -11, r % 2 ? '#27A7B8' : '#F0567C', 3); },
    hoian: (c, r) => r % 2 ? cone(c, '#F3E2B0', 'rgba(140,100,40,.45)') : (vol(c, E(-10, -12, 5, 4.8), '#FFC93C', 2.1, .7), vol(c, E(-2, -14.6, 4.4, 4.2), '#F0567C', 2.1, .7), dot(c, -10, -12, 1.6, '#B5651D'), dot(c, -2, -14.6, 1.4, '#FFE27A')),
    saigon: (c, r) => { const q = ['#E0474B', '#2F8FD6', '#FFFFFF', '#F7AE2E'][r % 4]; vol(c, 'M-16.4 -1Q-18 -20 0 -20.6Q18 -20 16.4 -1Q13 1 11.6 -3Q8 -7.6 0 -7.6Q-8 -7.6 -11.6 -3Q-13 1 -16.4 -1Z', q, 2.5, .9); ln(c, 0, -19.4, 0, -9, r % 4 === 2 ? '#E0474B' : '#FFF3DC', 4); for (const k of [-1, 1]) ln(c, k * 14, 0, k * 8, 11.6, INK, 1.8); },
    pha: (c, r) => { const q = ['#6F8F4E', '#C9A86A', '#4A83C4'][r % 3]; vol(c, 'M-11.6 -9Q-12.6 -20 0 -20.4Q12.6 -20 11.6 -9Q0 -12 -11.6 -9Z', q, 2.4, .9); vol(c, 'M-12 -11Q0 -15 12 -11Q18.6 -7 19.6 -2.4Q0 -9.4 -19.6 -2.4Q-18.6 -7 -12 -11Z', sh(q, .08), 2.3, .7); }
  };
  /* mỗi món một cách ăn: tay cầm, muỗng, nĩa, đũa, hay hút bằng ống. Số sau là màu miếng đang đưa lên miệng */
  const AN = { dua: ['tay', '#E8434F', '#3F9B4B'], bmtrung: ['tay', '#E3A24C', '#FFF3DC'], bmthit: ['tay', '#E3A24C', '#7FB24A'], khoai: ['tay', '#F6C445'], banhbao: ['tay', '#FFF8EC'], trungthu: ['tay', '#C9772E'], goicuon: ['tay', '#F3EFE4', '#F0885A'], comtam: ['muong', '#FFFDF6'], comga: ['muong', '#FFFDF6'], xoiga: ['muong', '#FFF3CF'], xoidau: ['muong', '#F4DC84'], cheda: ['muong', '#9CC868'], bokho: ['muong', '#B5562C'], bone_: ['nia', '#8A4A2C'], cakhoai: ['nia', '#E8B04A'], goi: ['dua', '#6FB24A'], cahap: ['dua', '#FBF6EC'], lau: ['dua', '#F0885A'], bunrieu: ['dua', '#FFFDF6'], buncha: ['dua', '#B8683A'], phobo: ['dua', '#FFF6E2'], phodb: ['dua', '#FFF6E2'], trada: ['uong'], trasua: ['uong'], caphe: ['uong'], sinhtodua: ['uong'], sinhtoxoai: ['uong'] };
  // tay khách đang ăn, vẽ sau bàn và đĩa: đưa từng miếng từ đĩa lên miệng, hoặc ôm ly mà uống
  DM.guestEat = (c, x, y, o) => {
    const an = AN[o.an] || ['dua', '#FFF6E2'], s = o.seed, ty = o.type, sk = SK[s % 4], cl = ty === 'vip' ? '#3B4C66' : ty === 'group' ? '#FDFDFB' : ty === 'slow' ? '#C79A6B' : ty === 'ship' ? '#2BB673' : CL[(s >> 2) % 8], q = o.t * 4.4 + s, arm = (k, hx, hy, bx) => { limb(c, k * 14, 0, k * 14 + (hx - k * 14) * .6, hy * .6 + 1, sh(cl, k < 0 ? -.1 : .04), 5.2, bx, 1); limb(c, k * 14 + (hx - k * 14) * .55, hy * .55 + 1, hx, hy, sk, 3.6, 0, 0); el(c, hx, hy, 3.7, 3.5, sk, 2); };
    c.save(); c.translate(x, y);
    if (an[0] === 'uong') { for (const k of [-1, 1]) arm(k, k * 8.4, 15 + sin(q) * .5, k * 5); c.restore(); return; }
    const u = Math.max(0, sin(q)), v = u * u * (3 - 2 * u), len = cos(q) > 0, a = 3 - v * 3, b = 11 - v * 21, hx = a + 8.5 + v * 1.5, hy = b + 6, m = r => { el(c, a, b, r * 1.2, r, an[1], 1.7); if (an[2]) ov(c, a + 1.2, b + r * .4, r * .6, r * .42, an[2]); }, que = (dy, col, w) => { ln(c, hx + 4, hy + 2 + dy, a, b + dy * .4, INK, w + 2); ln(c, hx + 4, hy + 2 + dy, a, b + dy * .4, col, w); };
    if (an[0] === 'tay') { if (len || v < .4) m(4.4); else m(3); arm(1, a + 5, b + 3, 5); } else {
      if (an[0] === 'dua') { if (len) m(3); que(-1.7, '#E0AC62', 1.6); que(1.7, '#D9A25A', 1.6); } else if (an[0] === 'muong') { que(0, '#D5DEE4', 1.7); el(c, a, b, 4.6, 3.1, '#E8EFF3', 1.8); if (len) el(c, a, b - 1.5, 3.5, 2.4, an[1], 1.3); } else { que(0, '#D5DEE4', 1.7); for (const [C, w] of [[INK, 2.8], ['#D5DEE4', 1.3]]) for (const k of [-2, 0, 2]) ln(c, a + 2, b + k * .8, a - 3.4, b + k, C, w); if (len) m(3); }
      arm(1, hx, hy, 6); } c.restore();
  };
  DM.guest = (c, x, y, o) => {
    const an = o.eat ? AN[o.an] || ['dua', '#FFF6E2'] : 0, hut = an && an[0] === 'uong';
    const s = o.seed, ty = o.type, old = ty === 'slow', sk = SK[s % 4], cl = ty === 'vip' ? '#3B4C66' : ty === 'group' ? '#FDFDFB' : old ? '#C79A6B' : ty === 'ship' ? '#2BB673' : CL[(s >> 2) % 8], be = !ty && !(((s * 7) >> 3) % 9 < 5 && HAT[DM.gth]) && (s >> 9) % 6 === 0, h5 = (s >> 5) % 5, hr = old ? '#ECE6DF' : HR[(be || ty === 'group') && h5 === 4 ? 0 : h5], /* học sinh, em bé không có tóc bạc */ st = (s >> 8) % 6, mad = o.q < .3, het = mad && o.q < .13 && !o.legs, /* sắp bỏ về: đứng bật dậy */ t = o.t, cap = CL[(s >> 4) % 8], girl = !old && (st === 1 || st === 2 || st === 5);
    const hat = !ty && ((s * 7) >> 3) % 9 < 5 && HAT[DM.gth], flat = hat && !/phodem|cungtrang|thuycung|vutru|xuong|rung/.test(DM.gth);
    const kid = be, fat = [.88, 1, 1.17][(s >> 3) % 3];   // dáng người: gầy, vừa, tròn; thỉnh thoảng có em bé
    c.save(); c.translate(x + (mad ? sin(t * 26) * (het ? 1.7 : 1.2) : 0), y - (het ? 7 + abs(sin(t * 8)) * 2.4 : 0) + (o.legs ? -abs(cos(t * 14)) * 2.4 : 0) + (kid ? 3 : 0)); if (o.k) c.scale(o.k, o.k); if (kid) c.scale(.84, .84);
    if (o.legs) for (const k of [-1, 1]) { const w = sin(t * 14) * 5 * k; limb(c, k * 4.6, 8, k * 4.6 + w * .7, 14 - Math.max(0, w) * .6, '#4A4560', 4.6); el(c, k * 4.6 + w + 1, 17 - Math.max(0, w) * .6, 5, 3.2, '#3B3040', 2); }
    if (st === 1 && !old) vol(c, 'M-14.6 -20Q-18 -2 -11 1L11 1Q18 -2 14.6 -20Z', hr, 2.4, .8);
    c.save(); c.scale(fat, 1); vol(c, GB, cl, 2.5, .9);
    if (ty === 'ship') { ln(c, 0, -7, 0, 12, 'rgba(10,70,45,.55)', 1.8); for (const k of [-13.4, 5.4]) ln(c, k, 4, k + 8, 4, '#EFFFE9', 3); } else if (ty === 'vip') { pl(c, [-6, -7, 0, 3, 6, -7], '#fff', 1.7); pl(c, [-2, -5, 2, -5, 1.4, 1, 2.6, 8, 0, 11, -2.6, 8, -1.4, 1], '#E0474B', 1.5); } else if (ty === 'group') { pl(c, [-9, -7, 9, -7, 0, 4], '#E0474B', 1.8); dot(c, 0, 3.4, 2, '#E0474B'); } else if (old) { ln(c, 0, -6, 0, 12, 'rgba(90,50,30,.6)', 1.6); for (const k of [0, 5, 10]) dot(c, 2, k, 1, INK); } else if ((s >> 6) % 3 === 0) for (const k of [0, 5, 10]) ln(c, -13.6, k, 13.6, k, 'rgba(255,255,255,.55)', 2); else if ((s >> 6) % 3 === 1) { pl(c, [-6, -7, 0, -1, 6, -7], '#fff', 1.6); } else { arc(c, 0, -8, 6, .4, 2.74, 'rgba(60,20,40,.4)', 2); DM.star(c, 0, 5, 3.4, '#FFF3DC'); }
    c.restore();
    // tay áo + bàn tay: vẫy gọi món, chống cằm khi chờ lâu, đập bàn khi giận, cầm đũa khi ăn, vung vẩy khi đi
    const sx = 12.4 * fat, arm = (k, hx, hy, bx, by) => { limb(c, k * sx, -1.5, hx, hy, sh(cl, k < 0 ? -.1 : .04), 5.2, bx, by); el(c, hx, hy, 3.7, 3.5, sk, 2); }, lateArm = [];
    if (o.legs) { const w = sin(t * 14) * 5; for (const k of [-1, 1]) arm(k, k * (sx + 3.6), 8 - w * k * .8, k * 2, 0); }
    else if (o.glad) for (const k of [-1, 1]) lateArm.push(() => arm(k, k * (16 + sin(t * 15) * 3), -14 - abs(sin(t * 11 + s)) * 4, k * 5, 4)); /* món tới: giơ tay reo */
    else if (o.eat) arm(-1, -12, 10, -4, 2); /* tay cầm đũa, muỗng, ly: DM.guestEat vẽ đè lên mặt bàn */
    else if (het) for (const k of [-1, 1]) lateArm.push(() => arm(k, k * (19 + sin(t * 17 + k) * 1.6), -15 - (sin(t * 17 + k * 1.6) + 1) * 3.4, k * 6, 4)); /* vung nắm đấm */
    else if (mad) { const b = abs(sin(t * 13)) * 5; arm(-1, -13, 9 - b, -4, 0); arm(1, 13, 9 - b, 4, 0); }
    else if (o.call) { const k = o.call < 0 ? -1 : 1; arm(-k, -k * 12, 10, -k * 4, 2); lateArm.push(() => { const w = sin(t * 9) * 4, hx = k * (21 + w), hy = -17 - abs(w) * .3; arm(k, hx, hy, k * 5, 5); for (const [C, W, L] of [[INK, 3.6, 6.4], [sk, 1.8, 6]]) for (const q of [-2.2, 0, 2.2]) ln(c, hx + q, hy - 2.6, hx + q * 1.5, hy - L, C, W); }); }
    else if (o.q < .6) { arm(-1, -11 + sin(t * 7) * 1.2, 10, -4, 2); lateArm.push(() => arm(1, 10, -7.4, 5, 5)); }
    else { arm(-1, -12, 10, -4, 2); arm(1, 12, 10, 4, 2); }
    c.save(); c.translate(0, -18 + (hut ? 5 : 0) + sin(t * 2 + s) * .7 - (o.glad ? abs(sin(t * 11)) * 2.4 : 0)); c.rotate(o.glad ? sin(t * 9) * .09 : o.eat ? sin(t * 5) * .05 : sin(t * 1.3 + s) * .03);
    if (st === 2 && !old) for (const k of [-1, 1]) { vol(c, E(k * 15.4, 4, 4.8, 7), hr, 2.3, .6); dot(c, k * 14.4, -2.6, 2.3, cap); } if (st === 5 && !old && !hat) { vol(c, E(0, -17, 7, 6), hr, 2.4, .6); dot(c, 0, -12.6, 2.4, cap); }
    for (const k of [-1, 1]) el(c, k * 13.4, 2, 2.8, 3.2, sk, 2); vol(c, GH, sk, 2.5, .9); if (mad) { c.globalAlpha = het ? .42 : .26; c.fillStyle = '#E02B2B'; c.fill(P(GH)); c.globalAlpha = 1; }
    // mặt
    const e = 5.4, y0 = 1.6; if (!mad) for (const k of [-1, 1]) ov(c, k * 8.6, 6, 2.6, 1.6, 'rgba(238,92,84,.38)');
    for (const k of [-1, 1]) { if (o.eat || o.glad) arc(c, k * e, y0 + 1.4, 2.7, 3.45, 5.95, INK, 2.1); else if ((t + s) % 3.7 < .13) arc(c, k * e, y0 - .6, 2.5, .5, 2.6, INK, 2); else { ov(c, k * e, y0, 2.35, 3.3, '#2A1510'); dot(c, k * e - .7, y0 - 1.3, 1, '#fff'); dot(c, k * e + .8, y0 + 1.3, .5, '#fff'); if (girl) ln(c, k * (e + 2), y0 - 1.8, k * (e + 3.6), y0 - 3, INK, 1.4); } if (mad) ln(c, k * (e + 3.2), y0 - 6.4, k * (e - 2.6), y0 - 3.4, INK, 2.2); else if (!girl || o.q < .6) ln(c, k * (e - 1.8), y0 - 6 - (o.q < .6 ? 1 : 0), k * (e + 2), y0 - 5.6, old ? '#B9B0A8' : INK, 1.5); }
    if (o.glad) { pt(c, 'M-4.4 5.6Q0 6.8 4.4 5.6Q3.8 11 0 11.2Q-3.8 11 -4.4 5.6Z', '#8E2A2A', 1.8); ov(c, 0, 9.4, 1.9, 1.1, '#F2777A'); } else if (hut) { const u = sin(t * 5) > 0 ? 1 : 0; for (const k of [-1, 1]) ov(c, k * 7.4, 6.6, 2.6 + u * .5, 2.4, 'rgba(238,92,84,.45)'); el(c, 0, 7.6, 1.9, 1.7 + u * .3, '#8E2A2A', 1.6); } else if (o.eat) { const u = abs(sin(t * 10)); ov(c, 0, 8, 2.8 + u, 1.8 + u * 1.2, INK); ov(c, 0, 8.4, 1.7 + u * .8, .9 + u, '#F2777A'); } else if (het) { const u = abs(sin(t * 12)); pt(c, `M-4.4 ${7.4 - u * .4}Q0 6.4 4.4 ${7.4 - u * .4}L3.7 ${10.8 + u * 1.2}Q0 ${12 + u * 1.6} -3.7 ${10.8 + u * 1.2}Z`, '#6E1C1C', 1.8); ov(c, 0, 7.9, 2.9, .9, '#fff'); ov(c, 0, 10.8 + u, 1.8, .9, '#F2777A'); } else if (mad) { pt(c, 'M-4 10Q0 5.6 4 10Z', '#8E2A2A', 1.8); } else if (o.q < .6) ln(c, -2.6, 8.2, 2.6, 7.6, INK, 2); else { arc(c, 0, 5.6, 3.4, .35, 2.79, girl ? '#C5404A' : INK, 2); }
    // tóc, mũ, kính
    if (old) { vol(c, 'M-5 8.6Q0 6.6 5 8.6Q6 17 0 20Q-6 17 -5 8.6Z', hr, 1.9, .5); arc(c, 0, 7.4, 2.6, .5, 2.6, INK, 1.7); vol(c, 'M-10 -9.6L-8.6 -19Q0 -22 8.6 -19L10 -9.6Z', '#8A5A3A', 2.4, .8); vol(c, E(0, -9.4, 16, 4.4), '#8A5A3A', 2.4, .6); ln(c, -9, -12.2, 9, -12.2, '#F4D9A0', 2.2); }
    else if (st === 4 && !flat) { vol(c, 'M-14.4 -3Q-15 -17 0 -17.4Q15 -17 14.4 -3Q0 -8.6 -14.4 -3Z', cap, 2.4, .8); vol(c, 'M-1 -6.8Q14 -9.4 20.4 -3.4Q12 -1.6 -1 -4.4Z', sh(cap, -.12), 2.1, .4); dot(c, 0, -17.2, 1.8, INK); } else vol(c, FR[st === 3 && !flat ? 3 : st === 1 ? 1 : st === 0 ? 0 : 2], hr, 2.3, .7);
    if (ty === 'ship') { vol(c, 'M-16.4 -1Q-18 -20 0 -20.6Q18 -20 16.4 -1Q13 1 11.6 -3Q8 -7.6 0 -7.6Q-8 -7.6 -11.6 -3Q-13 1 -16.4 -1Z', '#2BB673', 2.6, .9); ln(c, -6, -19, -4.6, -8.4, '#EFFFE9', 3); ln(c, 6, -19, 4.6, -8.4, '#EFFFE9', 3); }
    if (hat) hat(c, (s >> 3) % 12);
    if ((s >> 7) % 5 === 0 || ty === 'vip' && s % 2) { for (const k of [-1, 1]) { c.beginPath(); c.arc(k * e, y0, 4.4, 0, TAU); c.fillStyle = ty === 'vip' ? 'rgba(30,34,50,.88)' : 'rgba(220,242,255,.3)'; c.fill(); c.lineWidth = 1.7; c.strokeStyle = INK; c.stroke(); ln(c, k * e - 2, y0 - .6, k * e - .4, y0 - 2.2, 'rgba(255,255,255,.85)', 1.2); } ln(c, -1, y0 - .6, 1, y0 - .6, INK, 1.7); }
    if (mad) for (const k of [-1, 1]) { const a = (t * 1.7 + (k > 0 ? .5 : 0)) % 1; c.globalAlpha = (1 - a) * .8; dot(c, k * (15 + a * 8), -9 - a * 6, 2.4 + a * 2.6, '#fff'); } c.globalAlpha = 1; c.restore(); lateArm.forEach(f => f()); c.restore();
  };
})(window);
