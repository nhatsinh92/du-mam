/* Dữ liệu nguyên liệu, chế biến, món ăn. Thêm món = thêm dữ liệu, không sửa sim. */
(function (root) {
  'use strict';
  const DM = root.DM = root.DM || {};
  /* máy đời cũ (iOS 14-15, Chrome dưới 99): bù vài hàm trình duyệt còn thiếu */
  if (typeof document !== 'undefined') {
    const rr = function (x, y, w, h, r) { r = Math.max(0, Math.min(Array.isArray(r) ? r[0] : r || 0, Math.abs(w) / 2, Math.abs(h) / 2)); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };
    for (const C of [root.CanvasRenderingContext2D, root.Path2D]) if (C && !C.prototype.roundRect) C.prototype.roundRect = rr;
    for (const C of [Element, DocumentFragment]) if (!C.prototype.replaceChildren) C.prototype.replaceChildren = function (...k) { while (this.lastChild) this.removeChild(this.lastChild); this.append(...k); };
  }
  /* Hai ngôn ngữ. Trong mã viết tiếng Việt, tiếng Anh tra ở lang.js. Dùng: Tr('câu') hoặc Tr`câu có ${biến}` (biến là chữ thì cũng được tra luôn).
     Câu không có bản dịch thì để nguyên. tools/langtest.js canh không để sót câu nào. */
  const EV = { chop: ['chopping', 'chopped'], boil: ['boiling', 'boiled'], fry: ['frying', 'fried'], grill: ['grilling', 'grilled'], steam: ['steaming', 'steamed'], blend: ['blending', 'blended'], knead: ['kneading', 'kneaded'], score: ['scoring', 'scored'], brew: ['brewing', 'brewed'], simmer: ['simmering', 'simmered'], stew: ['stewing', 'stewed'], sear: ['searing', 'seared'], shave: ['shaving', 'shaved'], slice: ['slicing', 'sliced'] };
  DM.lang = 'vi'; DM.EN = new Map(); DM.Tr = (s, ...v) => { const en = DM.lang === 'en'; if (Array.isArray(s)) { if (!en) return s.reduce((a, q, i) => a + v[i - 1] + q); const k = s.reduce((a, q, i) => a + '{' + (i - 1) + '}' + q), t = DM.EN.get(k); return t === undefined ? s.reduce((a, q, i) => a + DM.Tr(v[i - 1]) + q) : t.replace(/\{(\d)([gGp]?)\}/g, (_, i, f) => { const w = DM.Tr(v[i]), q = f && EV[w]; /* {0g} chopping, {0G} Chopping, {0p} chopped */ return !q ? w : f === 'p' ? q[1] : f === 'G' ? q[0][0].toUpperCase() + q[0].slice(1) : q[0]; }); } if (!en || typeof s !== 'string') return s; const t = DM.EN.get(s); return t === undefined ? s : t; };
  const Tr = DM.Tr;
  // Chữ thường trên map = thùng nguyên liệu (k dành cho bàn khách)
  const CRATES = {
    a: 'bread', b: 'beef', c: 'tomato', d: 'melon', e: 'egg', f: 'fish', g: 'rice', h: 'onion', i: 'paper',
    j: 'tea', l: 'herb', m: 'pork', n: 'pho', o: 'dough', p: 'chicken', q: 'coffee', r: 'ice', s: 'milk',
    t: 'shrimp', u: 'bun', v: 'bean', w: 'bone', x: 'mango', y: 'pearl', z: 'potato', W: 'wood'
  };
  const NAMES = {
    bread: 'bánh mì', beef: 'thịt bò', beef_c: 'bò thái', beef_f: 'bò áp chảo', beef_s: 'bò kho', tomato: 'cà chua', tomato_c: 'cà chua cắt',
    melon: 'dưa hấu', melon_c: 'dưa cắt', melon_j: 'nước dưa', egg: 'trứng', egg_f: 'trứng ốp', fish: 'cá', fish_c: 'cá khứa', fish_h: 'cá hấp', fish_f: 'cá chiên',
    rice: 'gạo', rice_c: 'cơm', rice_h: 'xôi', onion: 'hành lá', onion_c: 'hành cắt', paper: 'bánh tráng', tea: 'lá trà', tea_b: 'trà',
    herb: 'rau', herb_c: 'rau cắt', pork: 'thịt heo', pork_c: 'heo thái', pork_g: 'heo nướng', pho: 'bánh phở', pho_b: 'phở trụng',
    dough: 'bột', dough_k: 'bột nhào', bao: 'bánh bao', crust: 'vỏ bánh', chicken: 'gà', chicken_c: 'gà chặt', chicken_f: 'gà rán',
    coffee: 'cà phê bột', coffee_b: 'cà phê', ice: 'đá', ice_c: 'đá bào', milk: 'sữa', shrimp: 'tôm', shrimp_b: 'tôm luộc',
    bun: 'bún', bun_b: 'bún trụng', bean: 'đậu xanh', bean_b: 'đậu nhừ', bone: 'xương', broth: 'nước dùng', mango: 'xoài', mango_c: 'xoài cắt', mango_j: 'xoài xay',
    pearl: 'trân châu', pearl_b: 'trân châu chín', potato: 'khoai', potato_c: 'khoai cắt', fries: 'khoai chiên', wood: 'củi'
  };
  // verb theo trạm. burn: có cháy không. hot: có thể bốc lửa
  const STATIONS = {
    C: { verb: 'cut', name: 'thớt', active: true },
    P: { verb: 'boil', name: 'nồi', cook: true, burn: true },
    N: { verb: 'fry', name: 'chảo', cook: true, burn: true },
    G: { verb: 'grill', name: 'vỉ nướng', cook: true, burn: true },
    H: { verb: 'steam', name: 'xửng hấp', cook: true, burn: false },
    X: { verb: 'blend', name: 'máy xay', cook: true, burn: false }
  };
  const T = {};
  const tr = (from, verb, out, t, extra) => { T[from + '|' + verb] = Object.assign({ out, t }, extra || {}); };
  tr('beef', 'cut', 'beef_c', 2); tr('tomato', 'cut', 'tomato_c', 1.6); tr('melon', 'cut', 'melon_c', 1.8); tr('fish', 'cut', 'fish_c', 2);
  tr('onion', 'cut', 'onion_c', 1.4); tr('herb', 'cut', 'herb_c', 1.4); tr('pork', 'cut', 'pork_c', 2); tr('dough', 'cut', 'dough_k', 2.2);
  tr('chicken', 'cut', 'chicken_c', 2.2); tr('mango', 'cut', 'mango_c', 1.8); tr('potato', 'cut', 'potato_c', 1.8);
  tr('rice', 'boil', 'rice_c', 8); tr('tea', 'boil', 'tea_b', 5); tr('pho', 'boil', 'pho_b', 5); tr('bun', 'boil', 'bun_b', 5);
  tr('shrimp', 'boil', 'shrimp_b', 5); tr('pearl', 'boil', 'pearl_b', 7); tr('bean', 'boil', 'bean_b', 7); tr('beef_c', 'boil', 'beef_s', 9);
  tr('bone', 'boil', 'broth', 11, { n: 3 });
  tr('egg', 'fry', 'egg_f', 4.5); tr('fish_c', 'fry', 'fish_f', 6); tr('chicken_c', 'fry', 'chicken_f', 7); tr('potato_c', 'fry', 'fries', 5.5); tr('beef_c', 'fry', 'beef_f', 5);
  tr('pork_c', 'grill', 'pork_g', 7); tr('dough_k', 'grill', 'crust', 7);
  tr('fish_c', 'steam', 'fish_h', 8); tr('dough_k', 'steam', 'bao', 9); tr('rice', 'steam', 'rice_h', 10);
  tr('melon_c', 'blend', 'melon_j', 3); tr('mango_c', 'blend', 'mango_j', 3); tr('coffee', 'blend', 'coffee_b', 4); tr('ice', 'blend', 'ice_c', 2.5);
  // vessel: đĩa | tô | ly (chỉ khác hình)
  const R = {
    dua: { name: 'Đĩa dưa hấu', v: 'dia', parts: ['melon_c'] },
    goi: { name: 'Gỏi vườn', v: 'dia', parts: ['herb_c', 'tomato_c'] },
    bmtrung: { name: 'Bánh mì trứng', v: 'dia', parts: ['bread', 'egg_f'] },
    bmthit: { name: 'Bánh mì thịt nướng', v: 'dia', parts: ['bread', 'pork_g', 'herb_c'] },
    bokho: { name: 'Bò kho bánh mì', v: 'to', parts: ['beef_s', 'bread'] },
    bone_: { name: 'Bò né', v: 'dia', parts: ['beef_f', 'egg_f', 'bread'] },
    comtam: { name: 'Cơm tấm sườn trứng', v: 'dia', parts: ['rice_c', 'pork_g', 'egg_f'] },
    comga: { name: 'Cơm gà rán', v: 'dia', parts: ['rice_c', 'chicken_f'] },
    phobo: { name: 'Phở bò', v: 'to', parts: ['pho_b', 'beef_c', 'broth'] },
    phodb: { name: 'Phở bò hành', v: 'to', parts: ['pho_b', 'beef_c', 'broth', 'onion_c'] },
    buncha: { name: 'Bún chả', v: 'dia', parts: ['bun_b', 'pork_g', 'herb_c'] },
    bunrieu: { name: 'Bún riêu tôm', v: 'to', parts: ['bun_b', 'broth', 'shrimp_b', 'tomato_c'] },
    goicuon: { name: 'Gỏi cuốn', v: 'dia', parts: ['paper', 'shrimp_b', 'herb_c'] },
    lau: { name: 'Lẩu tôm', v: 'to', parts: ['broth', 'shrimp_b', 'herb_c', 'tomato_c'] },
    cahap: { name: 'Cá hấp hành', v: 'dia', parts: ['fish_h', 'onion_c'] },
    cakhoai: { name: 'Cá chiên khoai tây', v: 'dia', parts: ['fish_f', 'fries'] },
    khoai: { name: 'Khoai chiên', v: 'dia', parts: ['fries'] },
    banhbao: { name: 'Bánh bao chay', v: 'dia', parts: ['bao'] },
    xoiga: { name: 'Xôi gà', v: 'dia', parts: ['rice_h', 'chicken_f'] },
    xoidau: { name: 'Xôi đậu xanh', v: 'dia', parts: ['rice_h', 'bean_b'] },
    trungthu: { name: 'Bánh trung thu', v: 'dia', parts: ['crust', 'bean_b'] },
    sinhtodua: { name: 'Nước dưa hấu', v: 'ly', parts: ['melon_j'] },
    sinhtoxoai: { name: 'Sinh tố xoài', v: 'ly', parts: ['mango_j', 'milk'] },
    trada: { name: 'Trà đá', v: 'ly', parts: ['tea_b', 'ice'] },
    trasua: { name: 'Trà sữa trân châu', v: 'ly', parts: ['tea_b', 'milk', 'pearl_b'] },
    caphe: { name: 'Cà phê sữa', v: 'ly', parts: ['coffee_b', 'milk'] },
    cheda: { name: 'Chè đậu đá bào', v: 'ly', parts: ['bean_b', 'ice_c', 'milk'] }
  };
  // chuỗi tạo ra từng nguyên liệu: {id: {from, verb, t}}
  const MADE = {};
  for (const k in T) { const [from, verb] = k.split('|'); MADE[T[k].out] = { from, verb, t: T[k].t, n: T[k].n || 1 }; }
  function chain(id) { const out = []; let c = id; while (MADE[c]) { out.unshift(MADE[c]); c = MADE[c].from; } return out; }
  function rawOf(id) { let c = id; while (MADE[c]) c = MADE[c].from; return c; }
  for (const k in R) {
    const r = R[k]; r.id = k; let steps = 0, cost = 6;
    for (const p of r.parts) {
      const ch = chain(p); cost += 2.2;
      for (const s of ch) { steps++; cost += s.verb === 'cut' ? s.t + 1.6 : (2.4 + s.t * 0.22) / (s.n > 1 ? 2 : 1); }
    }
    r.steps = steps; r.cost = cost; r.price = Math.round((8 + 4 * r.parts.length + 3 * steps) / 5) * 5;
  }
  // món nấu bằng lửa hay xay ra nước thì nóng / lỏng: phải có đĩa, tô, ly mới lấy được. Đồ sống và đồ cắt thì cầm tay
  const needDish = it => !!it && it.k === 'n' && !!MADE[it.id] && MADE[it.id].verb !== 'cut';
  const VES = { dia: 'đĩa', to: 'tô', ly: 'ly' }, vesOf = (menu, id) => { const r = (menu || []).find(q => R[q].parts.indexOf(id) >= 0); return Tr(VES[r ? R[r].v : 'dia']); };
  // loại đồ đựng quán có dùng, và loại hợp với phần đang có trên tay (d = 'dia' | 'to' | 'ly')
  const vesKinds = menu => ['dia', 'to', 'ly'].filter(v => menu.some(r => R[r].v === v));
  const recFor = (menu, parts, v) => { const ok = q => parts.every(p => R[q].parts.indexOf(p) >= 0); return v && R[v] && menu.indexOf(v) >= 0 && ok(v) ? v : menu.find(ok); };
  const vesFor = (menu, parts, v) => { const r = recFor(menu, parts, v); return r ? R[r].v : 'dia'; };
  const VERB_TILE = { cut: 'C', boil: 'P', fry: 'N', grill: 'G', steam: 'H', blend: 'X' };
  // động từ đúng với từng thứ: bột thì nhào, cà phê thì pha phin, cá thì khứa, gà thì chặt, thịt thì thái
  const VB = { cut: 'cắt', boil: 'nấu', fry: 'chiên', grill: 'nướng', steam: 'hấp', blend: 'xay' }, VB1 = { 'dough|cut': 'nhào', 'fish|cut': 'khứa', 'chicken|cut': 'chặt', 'beef|cut': 'thái', 'pork|cut': 'thái', 'coffee|blend': 'pha', 'tea|boil': 'pha', 'pho|boil': 'trụng', 'bun|boil': 'trụng', 'shrimp|boil': 'luộc', 'pearl|boil': 'luộc', 'bone|boil': 'hầm', 'beef|boil': 'kho', 'beef|fry': 'áp chảo', 'ice|blend': 'bào' };
  /* map có xôi thì thùng gạo là gạo nếp (không map nào vừa cơm vừa xôi) */
  const tenGao = menu => { NAMES.rice = menu.some(r => R[r].parts.includes('rice_h')) ? 'gạo nếp' : 'gạo'; };
  const verbVi = (id, v) => Tr(VB1[rawOf(id) + '|' + v] || VB[v] || 'nấu');
  /* chồng đồ dơ đang bưng: gọi đúng tên theo thứ có trong đó */ const doDo = h => { const l = h.l | 0, t = h.to | 0, d = h.n - l - t; return l >= h.n ? 'Ly dơ' : t >= h.n ? 'Tô dơ' : d >= h.n ? 'Đĩa dơ' : 'Đồ dơ'; };
  Object.assign(DM, { doDo, verbVi, tenGao, CRATES, NAMES, STATIONS, TRANS: T, RECIPES: R, MADE, chain, rawOf, VERB_TILE, needDish, VES, vesOf, vesKinds, vesFor, recFor });
  if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
