/* Mã QR (byte, mức sửa lỗi L, phiên bản 1-9). DM.qr(text) -> ma trận 0/1 */
(function (root) {
  'use strict';
  const DM = root.DM = root.DM || {};
  const EC = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30], NB = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2], AL = [0, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46]];
  const raw = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r >> 3; };
  const mul = (a, b) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((b >>> i) & 1) * a; } return z; };
  function rs(data, n) { const g = Array(n).fill(0); g[n - 1] = 1; let r = 1; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { g[j] = mul(g[j], r); if (j + 1 < n) g[j] ^= g[j + 1]; } r = mul(r, 2); } const out = Array(n).fill(0); for (const b of data) { const f = b ^ out.shift(); out.push(0); g.forEach((c, i) => { out[i] ^= mul(c, f); }); } return out; }
  DM.qr = function (s) {
    const d = [...new TextEncoder().encode(s)]; let v = 1; while (v < 10 && raw(v) - EC[v] * NB[v] < d.length + 2) v++; if (v > 9) return null; const cap = raw(v) - EC[v] * NB[v], bits = []; const put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >>> i & 1); };
    put(4, 4); put(d.length, 8); d.forEach(b => put(b, 8)); put(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0); const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let p = 0xEC; cw.length < cap; p ^= 0xEC ^ 0x11) cw.push(p);
    const nb = NB[v], ec = EC[v], R = raw(v), ns = nb - R % nb, sl = Math.floor(R / nb), B = []; for (let i = 0, k = 0; i < nb; i++) { const dat = cw.slice(k, k + sl - ec + (i < ns ? 0 : 1)); k += dat.length; B.push([dat, rs(dat, ec)]); }
    const all = []; for (let i = 0; i <= sl - ec; i++) B.forEach(b => { if (i < b[0].length) all.push(b[0][i]); }); for (let i = 0; i < ec; i++) B.forEach(b => all.push(b[1][i]));
    const N = v * 4 + 17, M = Array.from({ length: N }, () => Array(N).fill(0)), F = Array.from({ length: N }, () => Array(N).fill(0)); const set = (x, y, b) => { M[y][x] = b ? 1 : 0; F[y][x] = 1; };
    for (let i = 0; i < N; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    for (const [cx, cy] of [[3, 3], [N - 4, 3], [3, N - 4]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const q = Math.max(Math.abs(x), Math.abs(y)), X = cx + x, Y = cy + y; if (X >= 0 && Y >= 0 && X < N && Y < N) set(X, Y, q !== 2 && q !== 4); }
    const al = AL[v], L = al.length; al.forEach((a, i) => al.forEach((b, j) => { if ((i === 0 && j === 0) || (i === 0 && j === L - 1) || (i === L - 1 && j === 0)) return; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(a + x, b + y, Math.max(Math.abs(x), Math.abs(y)) !== 1); }));
    const fmt = m => { const da = 1 << 3 | m; let r = da; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = (da << 10 | r) ^ 0x5412, g = i => b >>> i & 1; for (let i = 0; i <= 5; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) set(N - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, N - 15 + i, g(i)); set(8, N - 8, 1); }; fmt(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = v << 12 | r; for (let i = 0; i < 18; i++) { const x = N - 11 + i % 3, y = Math.floor(i / 3); set(x, y, b >>> i & 1); set(y, x, b >>> i & 1); } }
    let k = 0; for (let r = N - 1; r >= 1; r -= 2) { if (r === 6) r = 5; for (let q = 0; q < N; q++) for (let j = 0; j < 2; j++) { const x = r - j, y = (r + 1 & 2) === 0 ? N - 1 - q : q; if (!F[y][x] && k < all.length * 8) { M[y][x] = all[k >>> 3] >>> (7 - (k & 7)) & 1; k++; } } }
    // mặt nạ 0..3, chọn cái ít mảng đặc nhất
    const MK = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0]; let best = 0, bs = 1e9; const app = m => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!F[y][x] && MK[m](x, y)) M[y][x] ^= 1; };
    for (let m = 0; m < 4; m++) { app(m); let s = 0, dk = 0; for (let y = 0; y < N; y++) { let a = 0, b = 0; for (let x = 0; x < N; x++) { dk += M[y][x]; a = x && M[y][x] === M[y][x - 1] ? a + 1 : 1; b = x && M[x][y] === M[x - 1][y] ? b + 1 : 1; if (a === 5) s += 3; else if (a > 5) s++; if (b === 5) s += 3; else if (b > 5) s++; if (x && y && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) s += 3; } } s += Math.floor(Math.abs(dk * 20 - N * N * 10) / (N * N)) * 10; if (s < bs) { bs = s; best = m; } app(m); }
    app(best); fmt(best); return M;
  };
  if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
