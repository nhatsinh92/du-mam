// Tách mọi câu chữ tiếng Việt trong mã (bỏ chú thích). Dùng cho bọc L() và cho langtest.js.
const V = /[À-ỹĐđ]/;
/* → [{a, b, q, key, parts}] : vị trí trong tệp, loại dấu nháy, câu gốc (template thì ${} đổi thành {0}, {1}...) */
module.exports = function scan(s) {
  const out = []; let i = 0, prev = '';
  const str = q => { const a = i++; while (s[i] !== q) { if (s[i] === '\\') i++; i++; } i++; const raw = s.slice(a, i); let key; try { key = eval(raw); } catch (e) { key = raw; } if (V.test(key)) out.push({ a, b: i, q, key }); prev = 'x'; };
  const tpl = () => { const a = i++, me = { a, q: '`' }; let key = '', n = 0; while (s[i] !== '`') { if (s[i] === '\\') { key += s[i + 1]; i += 2; } else if (s[i] === '$' && s[i + 1] === '{') { i += 2; key += '{' + n++ + '}'; code('}'); i++; } else key += s[i++]; } i++; me.b = i; me.key = key; if (V.test(key)) out.push(me); prev = 'x'; };
  function code(end) { let d = 0; while (i < s.length) { const c = s[i]; if (end && c === end && !d) return; if (c === '{') d++; else if (c === '}') d--; if (c === '/' && s[i + 1] === '/') { while (i < s.length && s[i] !== '\n') i++; continue; } if (c === '/' && s[i + 1] === '*') { i = s.indexOf('*/', i) + 2; continue; }
    if (c === '/' && !/[\w)\]]/.test(prev)) { i++; let cl = 0; while (s[i] !== '/' || cl) { if (s[i] === '\\') i++; else if (s[i] === '[') cl = 1; else if (s[i] === ']') cl = 0; i++; } i++; prev = 'x'; continue; }
    if (c === "'" || c === '"') { str(c); continue; } if (c === '`') { tpl(); continue; } if (!/\s/.test(c)) prev = c; i++; } }
  code(); return out.sort((x, y) => x.a - y.a);
};
