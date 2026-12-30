// Mọi câu tiếng Việt trong mã phải có bản tiếng Anh, và chỗ điền {0} {1} phải hợp lệ.
const fs = require('fs'), path = require('path'), S = path.join(__dirname, '../src/'), scan = require('./strings.js'); const DM = require(S + 'data.js'); global.DM = DM; require(S + 'lang.js');
const NAME = /^(Bếp|Bếp |Mắm|Muối|Ớt|Tỏi|Hành|Gừng|Sả|Nghệ|Riềng|Tiêu|Quế|Ngò|Khế|Sấu|ĐỦ MÂM!|ĐỦ MÂM|Đủ Mâm!|Tiếng Việt|Ngôn ngữ \/ Language|Đủ Mâm! 4-player .*|Đủ Mâm! — .*|đ|sang trái|sang phải)$/; let bad = 0, n = 0;
const files = fs.readdirSync(S).filter(f => f.endsWith('.js') && f !== 'lang.js').concat(fs.readdirSync(S + 'maps').filter(f => f !== 'zz_test.js').map(f => 'maps/' + f));
for (const f of files) for (const t of scan(fs.readFileSync(S + f, 'utf8'))) { if (NAME.test(t.key)) continue; n++; const e = DM.EN.get(t.key); if (e === undefined) { bad++; console.log('CHƯA DỊCH', f, JSON.stringify(t.key)); continue; } const k = (t.key.match(/\{\d\}/g) || []).length; for (const m of e.match(/\{(\d)/g) || []) if (+m[1] >= k) { bad++; console.log('SAI CHỖ ĐIỀN', f, t.key, '→', e); } }
console.log(n + ' câu, ' + DM.EN.size + ' dòng dịch: ' + (bad ? bad + ' LỖI' : 'ĐẠT')); process.exit(bad ? 1 : 0);
