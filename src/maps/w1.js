/* Thế giới 1: Hẻm Sáng */
(function (root) {
  const DM = root.DM = root.DM || {}; (DM.WORLDS = DM.WORLDS || []).push({
    id: 'hem', name: 'Hẻm Sáng', theme: 'hem', blurb: 'Quán đầu hẻm Sài Gòn, 6 giờ sáng.', maps: [
      { id: '1-1', name: 'Quán Dưa Đầu Hẻm', q: 'Ghi món, cắt, lên đĩa, bưng. Vậy là đủ!', menu: ['dua'], time: 150, load: .5, party: 1,
        rows: [
          '################',
          '#d=C=C=#.......#',
          '#......=.......#',
          '#..@...=..k..k.#',
          'D...@..........#',
          'D...@..........E',
          '#..@...=..k..k.#',
          '#......=.......#',
          '#T=====#.......#',
          '################'] }
    ] });
  if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
