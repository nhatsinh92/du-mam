/* Thế giới 5: Tàu Bắc Nam */
(function (root) {
  const DM = root.DM = root.DM || {}; (DM.WORLDS = DM.WORLDS || []).push({
    id: 'tau', name: 'Tàu Bắc Nam', theme: 'tau', blurb: 'Bếp chật, tàu lắc, hầm tối. Món vẫn phải nóng!', maps: [
      // Hai làn 1 ô ôm quầy đĩa ở giữa: sơ chế đầu trái, chảo đầu phải
      { id: '5-1', name: 'Toa Ăn', q: 'Hai lối chỉ vừa một người. Ai đi lối trên, ai lối dưới?', menu: ['goi', 'bone_'], time: 180, party: 2, dirty: true, diff: .6,
        rows: [
          '################',
          '#lcb=C####NNea=#',
          '#......kk......#',
          '#...=......=...#',
          'E.@.=.kDDk.=.@.E',
          'E.@.=.kUUk.=.@.E',
          '#...=......=...#',
          '#......kk......#',
          '#=TC=C####NNea=#',
          '################'] },
      // Hai toa lệch cửa, khớp nối ở giữa là chỗ duy nhất còn đèn
      { id: '5-2', name: 'Hầm Đèo', q: 'Sắp vào hầm! Nhớ đường tới đĩa, tới bàn chưa?', menu: ['comga', 'bmthit'], time: 180, party: 2, dirty: true, diff: .65,
        mech: [{ type: 'dark', r: 2.4, lamps: [[8, 5, 2.6]], period: 26, dur: 8 }],
        rows: [
          '################',
          '#gpaml#=T#.....#',
          '#........#k.k.k#',
          'C..@.....#.....E',
          'C..@..#..#.....E',
          '=..@..#..#.....E',
          'G..@..#........#',
          'G.....#...k.k.k#',
          '#PPNN=#DD##U#U##',
          '################'] },
      // Khúc giữa thay nhau: toa nồi cơm / toa chảo + vỉ
      { id: '5-3', name: 'Đổi Toa', q: 'Toa cơm đi, toa nướng tới. Cắt sẵn, trữ sẵn gì trước lúc đổi?', menu: ['comtam', 'comga', 'trada'], time: 190, party: 2, dirty: true, diff: .68, pat: 1.15,
        mech: [{ type: 'phase', warn: 4, seq: [{ t: 20, name: 'Toa cơm' }, { t: 20, name: 'Toa nướng', rows: [
          '################',
          '#C=C#=GGGe#....#',
          '#...........k.k#',
          'D..@...........#',
          'D..@..====..k.k#',
          'm..@..====.....E',
          'p..@........k.k#',
          '#..............#',
          '#T=C#=NNNe#=UU=#',
          '################'] }] }],
        rows: [
          '################',
          '#C=C#jPPPr#....#',
          '#...........k.k#',
          'D..@...........#',
          'D..@..====..k.k#',
          'm..@..====.....E',
          'p..@........k.k#',
          '#..............#',
          '#T=C#gPPPg#=UU=#',
          '################'] },
      // Bếp xương sống giữa toa, khách mua qua cửa sổ hai bên, tới theo từng ga
      { id: '5-4', name: 'Ga Xép', q: 'Mỗi ga khách ùa tới một lượt. Lúc tàu chạy thì nấu sẵn!', menu: ['bmtrung', 'bmthit', 'sinhtoxoai'], time: 190, party: 2, dirty: true, diff: .7, pat: 1.35,
        waveName: 'TÀU TỚI GA!', waveTag: 'Tàu tới', waves: [{ t: 4, n: 4 }, { t: 40, n: 7 }, { t: 80, n: 7 }, { t: 120, n: 8 }, { t: 156, n: 6 }],
        rows: [
          '#######EE#######',
          '#=#k#=k==k=#k#=#',
          '#..............#',
          '#..@........@..#',
          'D..aeNN==CClm..U',
          'U..TsXX==GGax..D',
          '#..@........@..#',
          '#..............#',
          '#=#k#=k==k=#k#=#',
          '#######EE#######'] },
      // Xe đẩy choán hết lối giữa, 6 khoang để núp
      { id: '5-5', name: 'Xe Đẩy Tới Đây!', q: 'Xe đẩy choán hết lối. Chạy trước, theo sau, hay núp vào khoang?', menu: ['buncha', 'bmtrung'], time: 180, party: 3, dirty: true, diff: .7,
        mech: [{ type: 'car', path: [[17, 4.5], [6.5, 4.5], [17, 4.5]], period: 13, offset: 8, speed: 3.6, len: 1.3, w: 1.6, kind: 'cart' }],
        rows: [
          '################',
          '#uPPP=#kk#kk#kk#',
          'l.....#..#..#..#',
          'C.@.@.=..=..=..E',
          'C..DD...........',
          'U..ea...........',
          'U.@.@.=..=..=..E',
          'T.....#..#..#..#',
          '#mGGNN#kk#kk#kk#',
          '################'] },
      // Nghiêng dọc: bếp dưới, khách trên; kèm hầm tối ngắn
      { id: '5-6', name: 'Khúc Cua', q: 'Tàu nghiêng bên nào thì chạy bên đó. Đừng cưỡng!', menu: ['comtam', 'bokho', 'bmtrung'], time: 200, party: 2, dirty: true, diff: .7, pat: 1.1,
        mech: [{ type: 'wind', period: 6, force: 2.3, dirs: [[0, -1], [0, 0], [0, 1], [0, 0]] }, { type: 'dark', r: 2.6, lamps: [[3, 6, 2.2], [12, 6, 2.2]], period: 48, dur: 7 }],
        rows: [
          '#######EE#######',
          '#=k..k....k..k=#',
          '#..............#',
          '#..k..k..k..k..#',
          '#..............#',
          'U..=CC=..=NN=..U',
          '=..==C=..=NN=..=',
          'D..@..@..@..@..D',
          '#gPPPTmba=eGGG=#',
          '################'] }
    ] });
  if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
