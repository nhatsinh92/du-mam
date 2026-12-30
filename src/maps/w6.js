/* Thế giới 6: Xưởng Bánh */
(function (root) {
  const DM = root.DM = root.DM || {}; (DM.WORLDS = DM.WORLDS || []).push({
    id: 'xuong', name: 'Xưởng Bánh', theme: 'xuong', blurb: 'Băng chuyền chạy, ống hơi kêu, lò đỏ rực. Coi chừng tay!', maps: [
      // Một băng xuyên khối máy, lối bộ vòng dưới
      { id: '6-1', name: 'Băng Đầu Tiên', q: 'Món nào thả lên băng, món nào tự bưng?', menu: ['banhbao', 'cahap'], time: 180, party: 2, dirty: true, diff: .62, beltT: .4,
        over: ['', '', '', '', '     >>>>>'],
        rows: [
          '################',
          '#ofhCC####k..k.#',
          '#.....####.....#',
          'D..@..####.k..k#',
          'D..@.======....E',
          '=..@..####.....E',
          'H..@..####.k..k#',
          'H..............#',
          '#HH=T......=UU=#',
          '################'] },
      // Không có thùng: nguyên liệu trôi vòng quanh đảo rồi rơi vào thùng rác
      { id: '6-2', name: 'Vòng Xoay', q: 'Không có kho! Chụp cái đang trôi hay đợi cái đang cần?', menu: ['goi', 'bmthit'], time: 180, party: 2, dirty: true, diff: .66, pat: 1.15, beltT: .45,
        mech: [{ type: 'feed', cell: [8, 4], items: ['herb', 'tomato', 'bread', 'pork'], period: 1.1 }],
        over: ['', '', '', '', '   >>>> >>>>v', '   ^<<<<<<<<<'],
        rows: [
          '################',
          '#=CC=GGGG=CC=DD#',
          '#..............#',
          '#..@..@..@..@..#',
          '#..====T=====..#',
          '#..==========..#',
          'E..............E',
          'E..............E',
          '#Uk=k=k==k=k=kU#',
          '################'] },
      // Ba phòng nối đuôi bằng cửa so le, ống bắn đồ sang phòng khác
      { id: '6-3', name: 'Ống Hơi', q: 'Đi bộ thì xa, ống thì nhanh. Ai đứng đầu nhận?', menu: ['banhbao', 'cahap', 'trungthu'], time: 190, party: 2, dirty: true, diff: .68,
        over: ['', '    1 1  3 3', '', '', '', '', '', '', '    2      2'],
        rows: [
          '################',
          '#ofh=#=HH=#=k.k#',
          '#....#.........#',
          'C..@.#.@.......E',
          'C..@.#.@..#.k.k#',
          'C....#....#....#',
          '=.........#.k.k#',
          '#.........#....#',
          '#Tv==#PPGG#=DUU#',
          '################'] },
      // Một nguồn, cần gạt rẽ băng sang bếp hấp (trái) hoặc bếp rán (phải)
      { id: '6-4', name: 'Bẻ Ghi', q: 'Bột, gạo sang trái. Gà, khoai sang phải. Ai gác cần gạt?', menu: ['banhbao', 'xoiga', 'khoai'], time: 190, party: 2, dirty: true, diff: .7, beltT: .55,
        mech: [{ type: 'feed', cell: [8, 5], items: ['dough', 'rice', 'chicken', 'potato'], period: 1.4 }],
        over: ['', '  <<<<<<<>>>>>', '        ^', '        ^', '        ^', '        ^'],
        over2: ['', '  <<<<<<>>>>>>', '        ^', '        ^', '        ^', '        ^'],
        rows: [
          '################',
          '#T============T#',
          'H......==......N',
          'H..CC..==..CC..N',
          'H......==......N',
          'H..@...==...@..N',
          'D..@...Y#...@..D',
          'E..............E',
          '#Uk=k=k==k=k=kU#',
          '################'] },
      // Cụm lò sát nhau, nấu gấp đôi, cháy lan
      { id: '6-5', name: 'Lò Quá Nhiệt', q: 'Lò nóng gấp đôi, cháy là lan! Dám bật mấy lò một lúc?', menu: ['comga', 'bone_', 'khoai'], time: 180, party: 2, dirty: true, diff: .74, fast: 2, burn: 6.5,
        mech: [{ type: 'fire' }],
        rows: [
          '################',
          '#gpb=CCC=#k..k.#',
          '#..............#',
          '=..@...@...k..k#',
          'z..=NN==PP=....E',
          'e..===NN===....E',
          'a..@...@...k..k#',
          '#..............#',
          '#T=DD=CC=UUk..k#',
          '################'] },
      // Băng trên chở món ra, băng dưới chở đĩa bẩn về thẳng bồn; làn giữa đẩy người
      { id: '6-6', name: 'Vòng Đời Cái Đĩa', q: 'Chỉ có 6 đĩa! Món ra băng trên, đĩa bẩn về băng dưới.', menu: ['banhbao', 'trungthu', 'xoidau'], time: 200, party: 2, dirty: true, plates: 6, diff: .76, beltT: .4,
        over: ['', '', '', '     >>>>>', '      >>>>', '      <<<<', '     <<<<<<'],
        rows: [
          '################',
          '#ogv=C####k..k.#',
          'C.....####.....#',
          'H....======..k.#',
          'H..@.@.........E',
          'H..@.@.........E',
          '=...U======..k.#',
          'D.....####.....#',
          '#TGGPP####k..k.#',
          '################'] }
    ] });
  if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
