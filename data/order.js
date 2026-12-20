// Sắp lại thứ tự một số bài thêm sau: bài mổ xẻ bắt buộc 1 (m1) đứng ngay sau bài "Phân tích game như một designer" (l06).
(function () {
  const ls = window.GD.lessons, move = (id, after) => {
    const i = ls.findIndex((l) => l.id === id), j = ls.findIndex((l) => l.id === after);
    if (i < 0 || j < 0) return; const [l] = ls.splice(i, 1); ls.splice(ls.findIndex((x) => x.id === after) + 1, 0, l);
  };
  move("m1", "l06");
  move("mb1", "l12");
  move("m4", "m2");
})();
