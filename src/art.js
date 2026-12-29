/* Vẽ mọi thứ bằng canvas: nguyên liệu, món, trạm, nhân vật, khách. Phong cách áp phích tranh in: viền nâu, mảng phẳng. */
(function (root) {
  'use strict';
  const DM = root.DM = root.DM || {}; const INK = '#3B2218', TAU = Math.PI * 2;
  const P = DM.PAL = { ink: INK, red: '#D62828', gold: '#F4A300', leaf: '#4C9F38', jade: '#1B9AAA', paper: '#FFF3DC', wood: '#7A4A2B', night: '#1D2B53' };
  DM.PCOL = ['#E5383B', '#1E88E5', '#FFB703', '#8E44AD']; DM.PSHAPE = ['●', '▲', '■', '◆'];
  function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1); }
  // --- nét cơ bản ---
  function st(c, fill, lw) { if (fill) { c.fillStyle = fill; c.fill(); } if (lw !== 0) { c.lineWidth = lw || 2.6; c.strokeStyle = INK; c.lineJoin = c.lineCap = 'round'; c.stroke(); } }
  function el(c, x, y, rx, ry, fill, lw, rot) { c.beginPath(); c.ellipse(x, y, rx, ry === undefined ? rx : ry, rot || 0, 0, TAU); st(c, fill, lw); }
  function rr(c, x, y, w, h, r, fill, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); st(c, fill, lw); }
  function pl(c, pts, fill, lw, open) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); if (!open) c.closePath(); st(c, open ? null : fill, lw); }
  function pt(c, d, fill, lw) { const p = new Path2D(d); if (fill) { c.fillStyle = fill; c.fill(p); } if (lw !== 0) { c.lineWidth = lw || 2.6; c.strokeStyle = INK; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } }
  function ln(c, x1, y1, x2, y2, col, w) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col || INK; c.lineWidth = w || 2.4; c.lineCap = 'round'; c.stroke(); }
  function arc(c, x, y, r, a, b, col, w) { c.beginPath(); c.arc(x, y, r, a, b); c.strokeStyle = col || INK; c.lineWidth = w || 2.4; c.lineCap = 'round'; c.stroke(); }
  Object.assign(DM, { shade, G2: { st, el, rr, pl, pt, ln, arc } });

  // --- nguyên liệu: vẽ quanh (0,0), cỡ ~36px ---
  const chunk = (c, x, y, w, h, top, side) => { rr(c, x - w / 2, y - h / 2, w, h + 3, 3, side, 2.2); rr(c, x - w / 2, y - h / 2, w, h, 3, top, 0); };
  const leaf = (c, x, y, l, a, col) => { c.save(); c.translate(x, y); c.rotate(a); pt(c, `M0 0Q${l * .3} ${-l * .45} ${l} 0Q${l * .3} ${l * .45} 0 0Z`, col, 2.2); ln(c, 2, 0, l * .8, 0, shade(col, -.25), 1.4); c.restore(); };
  const noodle = (c, col, dk) => { el(c, 0, 2, 16, 11, col, 2.4); for (let i = 0; i < 3; i++) { arc(c, -6 + i * 6, 2, 6 - i * .6, .3, 4.4, dk, 1.8); } arc(c, 1, 1, 11, 3.4, 6, dk, 1.8); };
  const grains = (c, col, n) => { c.fillStyle = col; for (let i = 0; i < n; i++) { const a = i * 2.4, r = 2 + (i % 5) * 2.4; c.beginPath(); c.ellipse(Math.cos(a) * r * 1.2, Math.sin(a) * r * .7, 2.3, 1.4, a, 0, TAU); c.fill(); } };
  const steam = (c, x, y, col) => { c.globalAlpha = .75; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(x + i * 6, y); c.quadraticCurveTo(x + i * 6 + 4, y - 4, x + i * 6, y - 8); c.strokeStyle = col || '#fff'; c.lineWidth = 2; c.stroke(); } c.globalAlpha = 1; };
  const grill = (c, x, y, w) => { for (let i = 0; i < 3; i++) ln(c, x - w / 2 + 4 + i * (w - 8) / 2 - 2, y + 4, x - w / 2 + 6 + i * (w - 8) / 2, y - 4, '#5a2a12', 2.2); };
  const I = {
    bread: c => { pt(c, 'M-18 5Q-20 -8 -4 -10L8 -10Q20 -8 18 5Q16 11 0 11Q-16 11 -18 5Z', '#E9A64B'); pt(c, 'M-15 3Q-14 -6 -3 -7L7 -7Q14 -6 15 1Q8 -3 0 -2Q-10 -2 -15 3Z', '#F6C878', 0); for (const x of [-8, 0, 8]) ln(c, x - 3, -4, x + 2, 2, '#A8641F', 2.2); },
    beef: c => { pt(c, 'M-16 2Q-18 -11 -3 -11Q15 -12 17 0Q17 12 2 11Q-13 12 -16 2Z', '#C8323C'); pt(c, 'M-10 0Q-8 -6 0 -5Q8 -8 11 0', null, 0); arc(c, 0, 4, 9, 3.6, 5.6, '#F7C9C4', 2.6); arc(c, 3, 8, 8, 3.8, 5.4, '#F7C9C4', 2.2); el(c, 10, 0, 3, 3, '#F9E6DA', 1.8); },
    beef_c: c => { for (const [x, y] of [[-8, 4], [8, 5], [0, -5]]) { el(c, x, y, 9, 6, '#D9525A', 2.2, .3); arc(c, x, y + 2, 5, 3.6, 5.6, '#F7C9C4', 1.8); } },
    beef_f: c => { for (const [x, y] of [[-8, 4], [8, 5], [0, -5]]) { el(c, x, y, 9, 6, '#7B4022', 2.2, .3); arc(c, x, y + 2, 5, 3.6, 5.6, '#B87343', 1.8); } },
    beef_s: c => { el(c, 0, 2, 17, 11, '#B5461C', 2.4); chunk(c, -6, 1, 10, 7, '#8A3B1C', '#5F2611'); chunk(c, 6, 3, 10, 7, '#8A3B1C', '#5F2611'); el(c, 1, -4, 3, 2, '#F08A24', 1.6); },
    tomato: c => { el(c, 0, 2, 14, 13, '#E23B2E'); el(c, -5, -3, 4, 3, '#F58A78', 0); for (let i = 0; i < 5; i++) leaf(c, 0, -9, 8, -2.7 + i * .57, '#3F8F2F'); },
    tomato_c: c => { for (const [x, y] of [[-7, 4], [7, 4], [0, -5]]) { el(c, x, y, 9, 7.5, '#E8493A', 2.2); el(c, x, y, 5.6, 4.4, '#F8A08C', 0); ln(c, x - 4, y, x + 4, y, '#E8493A', 1.6); ln(c, x, y - 3, x, y + 3, '#E8493A', 1.6); } },
    melon: c => { el(c, 0, 1, 16, 14, '#2F8F3A'); for (const k of [-9, -3, 4, 10]) arc(c, k * .6, 1, 13, -1.1 + k * .02, 1.1, '#1D6328', 2.4); el(c, -6, -6, 4, 2.6, '#7CCB6A', 0, -.5); },
    melon_c: c => { for (const [x, y, r] of [[-7, 2, -.2], [7, 4, .25]]) { c.save(); c.translate(x, y); c.rotate(r); pt(c, 'M-10 7L0 -13L10 7Q0 12 -10 7Z', '#2F8F3A'); pt(c, 'M-7.5 5L0 -10L7.5 5Q0 8.6 -7.5 5Z', '#F0474A', 0); c.fillStyle = INK; for (const [a, b] of [[-2, 0], [2, 1], [0, -4]]) { c.beginPath(); c.ellipse(a, b, 1.1, 1.8, 0, 0, TAU); c.fill(); } c.restore(); } },
    melon_j: c => jug(c, '#F0565A'), mango_j: c => jug(c, '#FDBB2D'), coffee_b: c => jug(c, '#5B3418'), tea_b: c => jug(c, '#C7752B'),
    egg: c => { el(c, 0, 1, 11, 14, '#F9E3C4'); el(c, -4, -4, 3, 4.5, '#FFF8EA', 0, .4); },
    egg_f: c => { pt(c, 'M-15 2Q-18 -8 -6 -10Q2 -14 9 -8Q19 -6 16 4Q14 12 3 10Q-10 13 -15 2Z', '#FFFDF4'); el(c, 0, 0, 7, 6.4, '#FDB515', 2); el(c, -2, -2, 2.2, 1.6, '#FFE28A', 0); },
    fish: c => { pt(c, 'M-17 0Q-6 -13 8 -4L17 -10Q15 0 17 9L8 4Q-6 13 -17 0Z', '#5AA9C9'); pt(c, 'M-15 2Q-5 9 7 3Q-3 5 -15 2Z', '#CDEAF2', 0); el(c, -10, -1, 2, 2, '#fff', 1.6); c.fillStyle = INK; c.beginPath(); c.arc(-10.4, -1, 1, 0, TAU); c.fill(); arc(c, -3, 0, 5, -1, 1, '#2F7A99', 2); arc(c, 2, 0, 4, -1, 1, '#2F7A99', 2); },
    fish_c: c => { for (const y of [-4, 5]) { pt(c, `M-15 ${y}Q-8 ${y - 8} 14 ${y - 4}Q17 ${y + 1} 12 ${y + 4}Q-6 ${y + 6} -15 ${y}Z`, '#FBD3C4'); arc(c, -2, y - 1, 4, -1, 1, '#E89C86', 1.8); arc(c, 5, y - 1, 4, -1, 1, '#E89C86', 1.8); } },
    fish_h: c => { pt(c, 'M-16 2Q-8 -9 14 -5Q18 1 12 7Q-6 11 -16 2Z', '#FFF4E6'); arc(c, -3, 0, 5, -1, 1, '#E3C9AC', 2); arc(c, 5, 0, 5, -1, 1, '#E3C9AC', 2); steam(c, 0, -9); },
    fish_f: c => { pt(c, 'M-17 0Q-6 -12 8 -4L17 -9Q15 0 17 8L8 4Q-6 12 -17 0Z', '#D98A2B'); arc(c, -4, 0, 5, -1, 1, '#8E4F12', 2.2); arc(c, 2, 0, 4, -1, 1, '#8E4F12', 2.2); el(c, -10, -1, 1.6, 1.6, '#fff', 1.4); },
    rice: c => { pt(c, 'M-13 -6Q-16 10 -10 12L10 12Q16 10 13 -6Q8 -11 0 -9Q-8 -11 -13 -6Z', '#D9B98A'); el(c, 0, -6, 11, 5, '#FFFBEF', 2.2); grainsAt(c, 0, -6); c.fillStyle = '#A36B3A'; c.font = 'bold 9px sans-serif'; ln(c, -5, 5, 5, 5, '#A36B3A', 2.4); },
    rice_c: c => { pt(c, 'M-16 7Q-14 -11 0 -11Q14 -11 16 7Q0 13 -16 7Z', '#FFFDF6'); grains(c, '#E5DCC6', 12); },
    rice_h: c => { pt(c, 'M-16 7Q-14 -11 0 -11Q14 -11 16 7Q0 13 -16 7Z', '#F6D26B'); grains(c, '#D9A92F', 12); },
    onion: c => { for (const [x, a] of [[-5, -.18], [0, 0], [5, .18]]) { c.save(); c.translate(x, 0); c.rotate(a); rr(c, -2.6, -14, 5.2, 18, 2.5, '#4FAE3C', 2); rr(c, -2.6, 3, 5.2, 10, 2.5, '#FBFBEF', 2); c.restore(); } ln(c, -9, 3, 9, 3, '#D62828', 3); },
    onion_c: c => { for (const [x, y] of [[-9, 2], [-2, -5], [6, -2], [0, 5], [9, 5], [-6, 8]]) { el(c, x, y, 4.4, 3.6, '#5CBB47', 2); el(c, x, y, 1.6, 1.2, '#DFF5C8', 0); } },
    paper: c => { for (const y of [6, 2, -2]) el(c, 0, y, 16, 8, '#F4F0E2', 2.2); el(c, 0, -2, 11, 5, '#FFFFFF', 0); for (const [x, y] of [[-5, -3], [3, -1], [6, -4]]) el(c, x, y, 1.2, .8, '#D8CFB4', 0); },
    tea: c => { for (const [x, y, a] of [[-2, 6, -2.4], [0, 6, -1.57], [2, 6, -.7]]) leaf(c, x, y, 16, a, '#3E8E41'); },
    herb: c => { pt(c, 'M-4 13L4 13L3 2L-3 2Z', '#E9F5D8'); pt(c, 'M0 4Q-16 8 -16 -4Q-15 -11 -8 -9Q-4 -17 2 -12Q10 -16 12 -8Q19 -4 14 3Q8 8 0 4Z', '#5DBB46'); arc(c, -4, -2, 6, 3.6, 5.6, '#3B8F2C', 2); arc(c, 5, -2, 6, 3.8, 5.8, '#3B8F2C', 2); },
    herb_c: c => { for (const [x, y, a] of [[-10, 4, -.6], [2, -6, .5], [8, 5, -.2], [-3, 6, .9], [-6, -4, 0]]) leaf(c, x - 5, y, 13, a, '#66C34E'); },
    pork: c => { pt(c, 'M-16 3Q-17 -9 -4 -11Q13 -12 16 -1Q17 11 3 11Q-13 12 -16 3Z', '#F59AA0'); pt(c, 'M-13 5Q-5 1 3 5Q9 8 14 3Q13 9 3 9Q-10 10 -13 5Z', '#FDE3DE', 0); arc(c, 1, 2, 9, 3.8, 5.4, '#FDE3DE', 3); },
    pork_c: c => { for (const [x, y] of [[-7, 4], [7, 5], [0, -5]]) { chunk(c, x, y, 14, 7, '#F8AEB2', '#D97881'); ln(c, x - 4, y, x + 4, y, '#FDE9E4', 2); } },
    pork_g: c => { for (const [x, y] of [[-7, 4], [7, 5], [0, -5]]) { chunk(c, x, y, 14, 7, '#B5592A', '#74330F'); grill(c, x, y, 14); } },
    pho: c => { rr(c, -15, -9, 30, 18, 4, '#FBF6E6'); for (let i = -10; i <= 10; i += 5) ln(c, i, -6, i, 7, '#DDD0AC', 2); rr(c, -16, -3, 32, 7, 2, '#D62828', 2.2); },
    pho_b: c => noodle(c, '#FFFBEC', '#E0D3AE'), bun: c => { rr(c, -15, -9, 30, 18, 9, '#FDFCF6'); for (let i = -9; i <= 9; i += 4.5) arc(c, i, 0, 6, -1.2, 1.2, '#D9D3BE', 1.8); rr(c, -16, -3, 32, 7, 2, '#1B9AAA', 2.2); }, bun_b: c => { noodle(c, '#FFFFFF', '#CFC9B6'); },
    dough: c => { pt(c, 'M-15 6Q-16 -9 0 -10Q16 -9 15 6Q8 12 0 11Q-8 12 -15 6Z', '#F6E7C6'); arc(c, -3, -1, 7, 3.6, 5, '#D9BF8D', 2); },
    dough_k: c => { el(c, 0, 1, 15, 11, '#FBEFD2'); arc(c, 0, 2, 9, 3.5, 5.8, '#D9BF8D', 2); el(c, 0, 1, 4, 3, '#EBD6A8', 0); },
    bao: c => { pt(c, 'M-15 8Q-17 -7 0 -12Q17 -7 15 8Q0 13 -15 8Z', '#FFFDF6'); for (const a of [-.8, 0, .8]) ln(c, 0, -10, Math.sin(a) * 9, -3, '#D9CDB0', 2); el(c, 0, -10, 2.4, 2, '#E23B2E', 1.4); steam(c, 0, -13); },
    crust: c => { rr(c, -14, -8, 28, 18, 6, '#D98A2B'); rr(c, -11, -8, 22, 12, 5, '#F0AE4C', 0); for (let i = 0; i < 6; i++) el(c, Math.cos(i * 1.05) * 6, -2 + Math.sin(i * 1.05) * 3.4, 2.2, 1.6, '#B8661A', 0); },
    chicken: c => { pt(c, 'M-13 2Q-14 -10 0 -10Q14 -9 13 3Q9 12 -2 11Q-12 10 -13 2Z', '#FBD9B0'); pt(c, 'M8 5Q16 4 17 -4L20 -5M17 -4L19 -8', null); arc(c, -2, 2, 7, 3.8, 5.4, '#DDA868', 2); },
    chicken_c: c => { for (const [x, y] of [[-7, 4], [7, 4], [0, -5]]) chunk(c, x, y, 13, 8, '#FCE0BE', '#DDA868'); },
    chicken_f: c => { pt(c, 'M-14 -3Q-12 -13 -1 -11Q11 -9 10 1Q8 9 -2 8Q-13 7 -14 -3Z', '#C9701F'); pt(c, 'M7 5L14 11L12 14L17 12L16 8L13 9L9 2Z', '#FFF6E0', 2); for (const [x, y] of [[-6, -4], [1, -6], [3, 1], [-4, 3]]) el(c, x, y, 1.8, 1.4, '#F0A24A', 0); },
    coffee: c => { for (const [x, y, a] of [[-7, 4, .5], [7, 5, -.4], [0, -5, .1], [-10, -5, -.7], [10, -4, .8]]) { c.save(); c.translate(x, y); c.rotate(a); el(c, 0, 0, 5.4, 7, '#6B3E1D', 2); arc(c, -4, 0, 5, -.9, .9, '#3a1d0a', 1.8); c.restore(); } },
    ice: c => { for (const [x, y] of [[-7, 4], [7, 5], [0, -6]]) { rr(c, x - 7, y - 6, 14, 13, 3, '#BFE8F5', 2.2); pl(c, [x - 4, y - 3, x, y - 3, x - 4, y + 1], '#FFFFFF', 0); } },
    ice_c: c => { pt(c, 'M-15 8Q-12 -3 -6 -5Q-2 -13 4 -7Q12 -5 15 8Q0 12 -15 8Z', '#E6F7FC'); for (const [x, y] of [[-6, 3], [2, -2], [6, 5], [-1, 6]]) pl(c, [x - 2, y, x, y - 3, x + 2, y], '#9FD6E8', 0); },
    milk: c => { pt(c, 'M-9 -5L-5 -13L5 -13L9 -5L9 12L-9 12Z', '#FDFDFB'); rr(c, -9, -1, 18, 8, 0, '#4A90D9', 2); el(c, 0, 3, 3, 2.4, '#fff', 0); },
    shrimp: c => { shrimp(c, '#8FB3BE', '#5E8794'); }, shrimp_b: c => { shrimp(c, '#F57F4F', '#C9502A'); },
    bean: c => { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 3 + (i % 4) * 3; el(c, Math.cos(a) * r, Math.sin(a) * r * .8, 4, 3, '#8CBF3F', 1.8, a); } },
    bean_b: c => { pt(c, 'M-15 6Q-13 -8 0 -9Q13 -8 15 6Q0 12 -15 6Z', '#E3CF5B'); for (const [x, y] of [[-6, 0], [2, -4], [6, 3], [-1, 5]]) el(c, x, y, 2.4, 1.8, '#B7A22F', 0); },
    bone: c => { c.save(); c.rotate(-.5); rr(c, -11, -3.5, 22, 7, 3, '#FBF3DF'); for (const [x, y] of [[-12, -4], [-12, 4], [12, -4], [12, 4]]) el(c, x, y, 4.8, 4.8, '#FBF3DF'); rr(c, -10, -2.4, 20, 5, 2, '#FBF3DF', 0); c.restore(); },
    broth: c => { el(c, 0, 2, 16, 11, '#D99A3E'); el(c, 0, 1, 12, 7.4, '#EDB75A', 0); for (const [x, y] of [[-5, 0], [4, -2], [2, 4]]) el(c, x, y, 2.4, 1.6, '#FAD98C', 0); steam(c, 0, -8); },
    mango: c => { pt(c, 'M-13 5Q-15 -10 2 -12Q17 -10 13 4Q8 13 -3 12Q-11 11 -13 5Z', '#FFC02E'); pt(c, 'M-10 6Q-10 -5 0 -9Q-14 -6 -10 6Z', '#F48C28', 0); leaf(c, 3, -11, 10, -.5, '#3F8F2F'); },
    mango_c: c => { for (const [x, y] of [[-7, 4], [7, 4], [0, -5]]) chunk(c, x, y, 13, 8, '#FFD24D', '#E89A1B'); },
    pearl: c => { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 3 + (i % 4) * 3; el(c, Math.cos(a) * r, Math.sin(a) * r * .8, 3.6, 3.6, '#EFE6D2', 1.8); } },
    pearl_b: c => { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 3 + (i % 4) * 3, x = Math.cos(a) * r, y = Math.sin(a) * r * .8; el(c, x, y, 4, 4, '#42241A', 1.6); el(c, x - 1.2, y - 1.4, 1.1, .9, '#C99B7C', 0); } },
    potato: c => { pt(c, 'M-15 2Q-14 -10 1 -10Q16 -9 15 3Q12 12 -2 11Q-14 11 -15 2Z', '#C98B4E'); for (const [x, y] of [[-6, -2], [4, 3], [7, -4]]) el(c, x, y, 1.6, 1.2, '#8E5A2A', 0); },
    potato_c: c => { for (let i = 0; i < 5; i++) { c.save(); c.translate(-10 + i * 5, 0); c.rotate(-.3 + i * .15); rr(c, -2.4, -10, 4.8, 20, 1.5, '#F7E29A', 1.8); c.restore(); } },
    fries: c => { for (let i = 0; i < 6; i++) { c.save(); c.translate(-9 + i * 3.6, -3); c.rotate(-.35 + i * .14); rr(c, -2.4, -11, 4.8, 18, 1.5, '#FDC431', 1.8); c.restore(); } pt(c, 'M-12 0Q0 4 12 0L9 13L-9 13Z', '#D62828'); },
    burnt: c => { pt(c, 'M-14 5Q-16 -7 -4 -9Q2 -13 9 -7Q17 -3 13 6Q6 12 -3 10Q-11 11 -14 5Z', '#2B2422'); for (const [x, y] of [[-5, -1], [4, 2], [6, -4]]) el(c, x, y, 1.6, 1.2, '#E8622A', 0); }
  };
  function grainsAt(c, x, y) { c.save(); c.translate(x, y); c.scale(.8, .6); grains(c, '#D8CBA9', 8); c.restore(); }
  function jug(c, col) { rr(c, 6, -5, 9, 12, 5, null, 3); rr(c, -10, -12, 19, 25, 4, '#EAF6FA'); rr(c, -7.5, -4, 14, 14.5, 3, col, 0); el(c, -.5, -4, 7, 2, shade(col, .3), 0); ln(c, -6, -1, -6, 6, 'rgba(255,255,255,.7)', 2); }
  function shrimp(c, a, b) { c.beginPath(); c.arc(1, 2, 9.5, 2.6, 6.6); c.lineWidth = 13; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke(); c.lineWidth = 8.4; c.strokeStyle = a; c.stroke(); for (const k of [3.4, 4.2, 5, 5.8]) ln(c, 1 + Math.cos(k) * 6.4, 2 + Math.sin(k) * 6.4, 1 + Math.cos(k) * 12.4, 2 + Math.sin(k) * 12.4, b, 2); pl(c, [-9, 6, -15, 10, -9, 13], b, 2); c.fillStyle = INK; c.beginPath(); c.arc(11, 1, 1.5, 0, TAU); c.fill(); }

  // sprite cache theo tỉ lệ
  const cache = new Map(); let SC = 2; DM.setArtScale = s => { s = Math.max(1, Math.min(4, Math.ceil(s * 2) / 2)); if (s !== SC) { SC = s; cache.clear(); } };
  function sprite(key, w, h, draw) { let s = cache.get(key); if (!s) { s = document.createElement('canvas'); s.width = w * SC; s.height = h * SC; const c = s.getContext('2d'); c.scale(SC, SC); c.translate(w / 2, h / 2); draw(c); s._w = w; s._h = h; cache.set(key, s); if (cache.size > 900) cache.delete(cache.keys().next().value); } return s; }
  function blit(c, s, x, y, k) { k = k || 1; c.drawImage(s, x - s._w * k / 2, y - s._h * k / 2, s._w * k, s._h * k); }
  DM.icon = (c, id, x, y, k) => blit(c, sprite('i' + id, 48, 48, g => (I[id] || I.burnt)(g)), x, y, k);

  function vesselOf(parts, menu) { for (const r of menu || Object.keys(DM.RECIPES)) { const R = DM.RECIPES[r]; if (parts.length && parts.every(p => R.parts.indexOf(p) >= 0)) return R.v; } return 'dia'; }
  const LIQ = { melon_j: '#F0565A', mango_j: '#FDBB2D', coffee_b: '#5B3418', tea_b: '#C7752B', milk: '#FFF9EE', ice: '#CDEEF8', ice_c: '#E6F7FC', bean_b: '#E3CF5B', pearl_b: '#42241A' };
  const LIQO = { pearl_b: 0, bean_b: 1, coffee_b: 2, tea_b: 3, melon_j: 3, mango_j: 3, milk: 4, ice_c: 5, ice: 5 };
  DM.dish = (c, parts, menu, x, y, k) => { const v = vesselOf(parts, menu); blit(c, sprite('d' + v + parts.slice().sort().join('+'), 72, 72, g => drawDish(g, parts, v)), x, y, k); };
  function drawDish(c, parts, v) {
    if (v === 'ly' && parts.length) {
      pt(c, 'M-14 -20L14 -20L10 20L-10 20Z', 'rgba(235,248,252,.95)', 3); const L = parts.slice().sort((a, b) => LIQO[a] - LIQO[b]), n = L.length, tot = Math.min(34, 14 + n * 9); let y = 18; const hw = yy => 10 + (20 - yy) / 40 * 4 - 1.6;
      for (const p of L) { const h = tot / n; pl(c, [-hw(y), y, hw(y), y, hw(y - h), y - h, -hw(y - h), y - h], LIQ[p] || '#ccc', 0); if (p === 'pearl_b') for (let i = 0; i < 7; i++) el(c, -7 + (i % 4) * 4.7, y - 3 - (i / 4 | 0) * 4.4, 2.6, 2.6, '#6b3a2a', 1); if (p === 'ice') for (const [a, b] of [[-5, 5], [4, 7]]) rr(c, a - 4, y - b - 3, 8, 8, 2, '#F4FCFF', 1.4); if (p === 'ice_c') for (const a of [-6, 0, 6]) pl(c, [a - 4, y - 1, a, y - 8, a + 4, y - 1], '#fff', 1.2); y -= h; }
      pt(c, 'M-14 -20L14 -20L10 20L-10 20Z', null, 3); if (parts.length === n && parts.length > 0) { ln(c, 4, -10, 11, -30, '#D62828', 4); } ln(c, -9.5, -13, -7.4, 10, 'rgba(255,255,255,.8)', 2.4); return;
    }
    const lay = [[], [[0, -1, .95]], [[-9, 1, .76], [9, 0, .76]], [[-10, -4, .68], [10, -4, .68], [0, 7, .7]], [[-10, -6, .6], [10, -6, .6], [-9, 6, .6], [9, 6, .6]]];
    if (v === 'to') {
      const br = parts.indexOf('broth') >= 0, rest = parts.filter(p => p !== 'broth'); pt(c, 'M-28 -4Q-26 20 -11 23L11 23Q26 20 28 -4Z', '#FFFDF6', 3); pt(c, 'M-26 6Q0 16 26 6L25 11Q0 21 -25 11Z', '#2B6CB0', 0); el(c, 0, -4, 28, 14, '#FFFDF6', 3); el(c, 0, -3, 23, 10.6, br ? '#E3A548' : '#EFE6D3', 0);
      c.save(); c.beginPath(); c.ellipse(0, -8, 26, 20, 0, 0, TAU); c.clip(); const L = lay[rest.length] || lay[4]; rest.forEach((p, i) => { c.save(); c.translate(L[i][0], L[i][1] - 7); c.scale(L[i][2], L[i][2]); (I[p] || I.burnt)(c); c.restore(); }); c.restore(); if (br && !rest.length) { c.save(); c.translate(0, -5); steam(c, 0, -6); c.restore(); } return;
    }
    el(c, 0, 6, 30, 18, '#E4DCCB', 3); el(c, 0, 3, 30, 18, '#FFFFFF', 3); el(c, 0, 3, 21, 12, '#F3EEE2', 0); 
    c.save(); c.setLineDash([3, 5]); c.beginPath(); c.ellipse(0, 3, 25.5, 14.6, 0, 0, TAU); c.strokeStyle = '#7FB2D9'; c.lineWidth = 2; c.stroke(); c.restore(); const L = lay[parts.length] || lay[4]; parts.forEach((p, i) => { c.save(); c.translate(L[i][0], L[i][1] - 2); c.scale(L[i][2], L[i][2]); (I[p] || I.burnt)(c); c.restore(); });
  }
  DM.dirtyStack = (c, n, x, y, k) => { n = Math.min(n, 6); for (let i = 0; i < n; i++) blit(c, sprite('dirty', 72, 48, g => { el(g, 0, 4, 26, 13, '#D9CDB4', 3); el(g, 0, 1, 26, 13, '#F4EDDD', 3); el(g, -6, 0, 6, 3, '#B8772F', 0); el(g, 7, 3, 5, 2.4, '#8FA83A', 0); el(g, 4, -4, 3, 1.6, '#C9402F', 0); }), x, y - i * 6, k); };
  DM.plateStack = (c, n, x, y, k) => { n = Math.min(n, 5); for (let i = 0; i < n; i++) blit(c, sprite('clean', 72, 48, g => { el(g, 0, 4, 25, 12.5, '#D8D0BE', 3); el(g, 0, 1, 25, 12.5, '#FFFFFF', 3); el(g, 0, 1, 17, 8, '#EEF4F8', 0); }), x, y - i * 6, k); };
  DM.item = (c, it, menu, x, y, k) => { if (!it) return; if (it.k === 'n') DM.icon(c, it.id, x, y, k); else if (it.k === 'd') DM.dish(c, it.p, menu, x, y, (k || 1) * .82); else DM.dirtyStack(c, it.n, x, y, (k || 1) * .8); };

  // ---------- nhân vật ----------
  const CH = DM.CHEFS = [
    { name: 'Cô Tư Nón Lá', skin: '#F2C79B', body: '#7D4CA8', ap: '#FFF3DC', leg: '#2D2438' }, { name: 'Bếp Trưởng Mướp', skin: '#F0A24A', body: '#FFFFFF', ap: '#D62828', leg: '#E08C33', cat: 1 },
    { name: 'Tí Dép Lào', skin: '#EDB98A', body: '#FFCB2D', ap: '#1B9AAA', leg: '#3A5BA0' }, { name: 'Bà Năm Trầu', skin: '#F0CBA4', body: '#9A5B3A', ap: '#E9D9B8', leg: '#3B2A22' },
    { name: 'Anh Ba Xe Ôm', skin: '#E0A878', body: '#2E7D4F', ap: '#F4A300', leg: '#34495E' }, { name: 'Nghé', skin: '#7C6A78', body: '#E86A5C', ap: '#FFF3DC', leg: '#5E4F5B', buf: 1 } ];
  /* o: ch, fx, fy, t (pha bước), mv, h (đang cầm?), blink, stun, work */
  DM.chef = (c, x, y, o) => {
    const K = CH[o.ch % 6], fx = o.fx, fy = o.fy, back = fy < -.45, w = o.mv ? Math.sin(o.t * 15) : 0, bob = o.mv ? Math.abs(Math.cos(o.t * 15)) * 3 : Math.sin(o.t * 2.4) * .8; c.save(); c.translate(x, y); if (o.k) c.scale(o.k, o.k);
    if (o.stun) c.rotate(Math.sin(o.t * 30) * .12); const sq = o.mv ? 1 + w * .02 : 1; c.scale(1 / sq, sq);
    // chân
    const lx = 7, st1 = w * 5; el(c, -lx + fx * st1, 0 - Math.max(0, st1) * .5, 6.5, 5, K.leg, 2.6); el(c, lx - fx * st1, 0 - Math.max(0, -st1) * .5, 6.5, 5, K.leg, 2.6); if (o.ch % 6 === 2) { ln(c, -lx - 4 + fx * st1, 2, -lx + 4 + fx * st1, 2, '#1E88E5', 3); ln(c, lx - 4 - fx * st1, 2, lx + 4 - fx * st1, 2, '#1E88E5', 3); }
    c.translate(0, -bob); if (K.cat) { c.beginPath(); c.moveTo(-fx * 12, -8); c.quadraticCurveTo(-fx * 24 - 8 * (Math.abs(fx) < .3 ? 1 : 0), -6, -fx * 24 - 12 * (Math.abs(fx) < .3 ? 1 : 0), -22 + Math.sin(o.t * 5) * 3); c.lineWidth = 11; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke(); c.lineWidth = 6; c.strokeStyle = K.skin; c.stroke(); }
    const hand = (sx) => { const hx = sx * 14 + fx * 5, hy = -17 + (o.h ? -6 : 0) + (o.work ? Math.sin(o.t * 26 + sx) * 5 : w * sx * 3); el(c, hx, hy, 5.2, 5.2, K.skin, 2.4); };
    const hold = () => { if (o.h) DM.item(c, o.h, o.menu, fx * 13, -21 + fy * 4 + (back ? -4 : 4), .86); };
    if (back) { hold(); hand(-1); hand(1); }
    // thân
    pt(c, 'M-14 -6Q-17 -28 0 -29Q17 -28 14 -6Q0 2 -14 -6Z', K.body, 3); if (!back) { c.save(); c.translate(fx * 4, 0); pt(c, 'M-9 -5Q-10 -20 0 -20Q10 -20 9 -5Q0 0 -9 -5Z', K.ap, 2); c.restore(); } else { ln(c, -11, -14, 11, -14, K.ap, 3); el(c, 0, -14, 3.5, 3, K.ap, 1.8); }
    // đầu
    c.save(); c.translate(fx * 2, -42 + (o.mv ? Math.sin(o.t * 15 + 1) * 1 : 0)); head(c, o.ch % 6, K, fx, fy, back, o); c.restore();
    if (!back) { hand(-1); hold(); hand(1); }
    if (o.stun) for (let i = 0; i < 3; i++) { const a = o.t * 6 + i * 2.1; star(c, Math.cos(a) * 20, -66 + Math.sin(a) * 5, 5, '#FFD54A'); }
    c.restore();
  };
  function star(c, x, y, r, col) { const p = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; p.push(x + Math.cos(a) * q, y + Math.sin(a) * q); } pl(c, p, col, 1.8); } DM.star = star;
  function face(c, fx, fy, o, ex) { const x = fx * 8, y = 2 + fy * 2; ex = ex || 6.5; c.fillStyle = INK; const bl = o.blink || o.stun; for (const s of [-1, 1]) { const X = x + s * ex * (1 - Math.abs(fx) * .25); if (bl) ln(c, X - 2.4, y, X + 2.4, y, INK, 2.2); else { c.beginPath(); c.ellipse(X, y, 2.1, 3.1, 0, 0, TAU); c.fillStyle = INK; c.fill(); c.beginPath(); c.arc(X + .7, y - 1.2, .8, 0, TAU); c.fillStyle = '#fff'; c.fill(); } } if (!o.nomouth) arc(c, x, y + 4.4, 3.2, .3, 2.8, INK, 2); el(c, x - ex - 3, y + 5, 2.6, 1.7, 'rgba(232,90,80,.45)', 0); el(c, x + ex + 3, y + 5, 2.6, 1.7, 'rgba(232,90,80,.45)', 0); }
  function head(c, i, K, fx, fy, back, o) {
    if (i === 1) { for (const s of [-1, 1]) { pl(c, [s * 6, -12, s * 17, -24, s * 18, -6], K.skin, 2.8); pl(c, [s * 10, -13, s * 15.5, -19, s * 16, -10], '#F7B9A8', 0); } el(c, 0, 0, 19, 16.5, K.skin, 3); for (const k of [-5, 0, 5]) ln(c, k, -15, k * .8, -9, '#B5641C', 2.6); if (!back) { el(c, fx * 9, 6 + fy * 2, 8, 5.4, '#FFF1DC', 0); face(c, fx, fy, Object.assign({}, o, { nomouth: 1 }), 7.5); const x = fx * 9, y = 5 + fy * 2; pl(c, [x - 2, y - 1, x + 2, y - 1, x, y + 1.6], '#E2574C', 1.4); arc(c, x - 2.4, y + 2, 2.4, 0, 2.8, INK, 1.8); arc(c, x + 2.4, y + 2, 2.4, .3, 3.1, INK, 1.8); for (const s of [-1, 1]) { ln(c, x + s * 9, y + 1, x + s * 17, y - 1, INK, 1.4); ln(c, x + s * 9, y + 3.4, x + s * 16, y + 5, INK, 1.4); } } rr(c, -11, -25, 22, 10, 4, '#fff', 2.6); pt(c, 'M-13 -23Q-17 -36 -5 -34Q0 -41 6 -34Q17 -36 13 -23Z', '#fff', 2.6); return; }
    if (i === 5) { for (const s of [-1, 1]) { pt(c, `M${s * 10} -11Q${s * 25} -13 ${s * 22} -27Q${s * 14} -21 ${s * 6} -14Z`, '#EFE3CB', 2.6); el(c, s * 20, -4, 6, 4, K.skin, 2.4, s * .4); } el(c, 0, 0, 17.5, 16, K.skin, 3); pt(c, 'M-6 -15Q0 -24 6 -15Q2 -11 -6 -15Z', '#4B3C48', 2); if (!back) { el(c, fx * 9, 8 + fy * 2, 10, 6.6, '#C9B3BC', 2.2); face(c, fx, fy, Object.assign({}, o, { nomouth: 1 }), 7); c.fillStyle = INK; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(fx * 9 + s * 3.4, 7 + fy * 2, 1.3, 1.7, 0, 0, TAU); c.fill(); } el(c, 0, 19, 4, 4, '#FFC83D', 2); } return; }
    // người
    const hair = ['#2B1B17', 0, '#2B1B17', '#CFC8C2', '#241814'][i]; if (i === 0) { if (!back) { pt(c, 'M-17 -2Q-19 16 -12 20L12 20Q19 16 17 -2Z', hair, 2.6); } el(c, 0, 0, 16.5, 16, back ? hair : K.skin, 3); if (!back) { pt(c, 'M-16 -3Q-8 -15 0 -8Q8 -15 16 -3Q12 -17 0 -17Q-12 -17 -16 -3Z', hair, 0); face(c, fx, fy, o); } else pt(c, 'M-15 0Q-16 18 -8 22L8 22Q16 18 15 0Z', hair, 2.6); pt(c, 'M-27 -5Q-6 -30 0 -33Q6 -30 27 -5Q0 5 -27 -5Z', '#F1D9A0', 3); pt(c, 'M-22 -6Q0 1 22 -6', null, 1.6); ln(c, 0, -31, -9, -5, '#CDAE6C', 1.6); ln(c, 0, -31, 9, -5, '#CDAE6C', 1.6); ln(c, 0, -31, 0, -3, '#CDAE6C', 1.6); return; }
    if (i === 2) { el(c, 0, 0, 16.5, 16, back ? hair : K.skin, 3); pt(c, back ? 'M-17 3Q-20 -14 -11 -17L-10 -24L-4 -19L1 -27L5 -19L12 -23L12 -16Q20 -12 17 3Q0 12 -17 3Z' : 'M-17 -1Q-20 -14 -11 -17L-10 -24L-4 -19L1 -27L5 -19L12 -23L12 -16Q20 -12 17 -1Q10 -9 4 -6L0 -10L-4 -6Q-11 -9 -17 -1Z', hair, 2.8); if (!back) { face(c, fx, fy, o); ln(c, fx * 8 - 2, 13, fx * 8 + 2, 13, '#fff', 0); } return; }
    if (i === 3) { el(c, 0, -17, 8, 7, hair, 2.8); ln(c, -8, -21, 9, -14, '#D62828', 3); el(c, 0, 0, 16, 15.5, back ? hair : K.skin, 3); if (!back) { pt(c, 'M-16 -1Q-15 -16 0 -16Q15 -16 16 -1Q9 -11 0 -11Q-9 -11 -16 -1Z', hair, 2.2); face(c, fx, fy, o); const x = fx * 8, y = 2 + fy * 2; for (const s of [-1, 1]) { c.beginPath(); c.arc(x + s * 6.4, y, 5.4, 0, TAU); c.fillStyle = 'rgba(210,235,245,.35)'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); } ln(c, x - 1.4, y, x + 1.4, y, INK, 2); } return; }
    el(c, 0, 0, 16.5, 16, back ? hair : K.skin, 3); if (!back) { face(c, fx, fy, o); arc(c, fx * 8, 15, 6, 4, 5.4, INK, 1.6); } pt(c, 'M-18 -3Q-19 -21 0 -22Q19 -21 18 -3Q0 -9 -18 -3Z', '#F4A300', 3); pt(c, 'M-12 -11Q-9 -18 -2 -19', null, 0); arc(c, 0, -4, 14, 4, 4.8, '#FFE0A0', 3); if (!back) { ln(c, -15, -1, -10, 13, INK, 1.8); ln(c, 15, -1, 10, 13, INK, 1.8); }
  }

  // ---------- khách ngồi sau bàn ----------
  const SK = ['#F2C79B', '#E3AC7B', '#F7D9BC', '#C98E62'], CL = ['#1B9AAA', '#D62828', '#F4A300', '#4C9F38', '#7D4CA8', '#E86A8A', '#3A6EA5', '#F0F0E8'], HR = ['#2B1B17', '#5A3220', '#1C1C28', '#A8551F', '#D9D2CA'];
  DM.guest = (c, x, y, o) => { // nửa người trên, gốc = mép sau bàn
    const s = o.seed, sk = SK[s % 4], cl = o.type === 'vip' ? '#34495E' : o.type === 'group' ? '#FDFDFB' : o.type === 'slow' ? '#B98B5E' : CL[(s >> 2) % 8], hr = o.type === 'slow' ? '#E6E0D8' : HR[(s >> 5) % 5], st0 = (s >> 8) % 6, mad = o.q < .3; c.save(); c.translate(x + (mad ? Math.sin(o.t * 26) * 1.2 : 0), y + Math.sin(o.t * 2 + s) * .8); if (o.k) c.scale(o.k, o.k); if (o.legs) { const w = Math.sin(o.t * 14) * 4; el(c, -5 + w, 14, 5, 4, '#3B3040', 2.2); el(c, 5 - w, 14, 5, 4, '#3B3040', 2.2); }
    pt(c, 'M-12 12Q-14 -5 0 -6Q14 -5 12 12Z', cl, 2.6); if (o.type === 'vip') { pl(c, [-3, -5, 3, -5, 1.6, 6, 0, 8, -1.6, 6], '#D62828', 1.6); } if (o.type === 'group') pl(c, [-8, -5, 8, -5, 0, 4], '#D62828', 1.8);
    c.translate(0, -17); if (st0 === 1 && o.type !== 'slow') pt(c, 'M-13 -2Q-16 13 -10 14L10 14Q16 13 13 -2Z', hr, 2.4); if (st0 === 2) for (const k of [-1, 1]) el(c, k * 13, 2, 5, 6, hr, 2.4); el(c, 0, 0, 12.6, 12.4, sk, 2.6);
    if (o.type === 'slow') { el(c, 0, -9, 12, 5, '#7A4A2B', 2.4); rr(c, -9, -17, 18, 9, 4, '#7A4A2B', 2.4); pt(c, 'M-6 6Q0 18 6 6Q0 9 -6 6Z', hr, 2); } else if (st0 === 3) pt(c, 'M-13 -1Q-14 -15 0 -15Q14 -15 13 -1L9 -5L5 -2L1 -6L-4 -2L-8 -6Z', hr, 2.4); else if (st0 === 4) { pt(c, 'M-13 -3Q-13 -16 0 -16Q13 -16 13 -3Q0 -8 -13 -3Z', CL[(s >> 4) % 8], 2.4); pt(c, 'M2 -5Q14 -7 19 -2Q12 0 2 -3Z', CL[(s >> 4) % 8], 2.2); } else if (st0 === 5) { pt(c, 'M-13 -1Q-14 -15 0 -15Q14 -15 13 -1Q8 -9 0 -9Q-8 -9 -13 -1Z', hr, 2.4); el(c, 0, -16, 6, 5, hr, 2.4); } else pt(c, 'M-13 -1Q-14 -15 0 -15Q14 -15 13 -1Q6 -8 -2 -8Q-9 -8 -13 -1Z', hr, 2.4);
    const e = 4.6, y0 = 1; c.fillStyle = INK; if (o.eat) { for (const k of [-1, 1]) arc(c, k * e, y0 + 1, 2.4, 3.4, 6, INK, 2); el(c, 0, 6.5, 2.4 + Math.sin(o.t * 12) * 1, 2 + Math.sin(o.t * 12) * 1.2, '#8A2B22', 1.4); } else { for (const k of [-1, 1]) { c.beginPath(); c.ellipse(k * e, y0, 1.7, 2.4, 0, 0, TAU); c.fillStyle = INK; c.fill(); if (mad) ln(c, k * (e + 3), y0 - 6, k * (e - 2.4), y0 - 3.4, INK, 2); } if (mad) arc(c, 0, 9.4, 3.4, 3.6, 5.8, INK, 2); else if (o.q < .6) ln(c, -2.4, 7, 2.4, 7, INK, 2); else arc(c, 0, 5, 3, .3, 2.8, INK, 2); } if (mad) el(c, 0, 0, 11.4, 11.2, 'rgba(214,40,40,.18)', 0); c.restore();
  };
  DM.sprite = sprite; DM.blit = blit; DM.artCache = cache;
})(window);
