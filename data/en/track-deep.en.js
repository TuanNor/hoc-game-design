// English: deep-dive sections for track lessons (pairs with data/track-deep.js).
window.GD_EN = window.GD_EN || {};
GD_EN.trackDeep = function (id, html, q) {
  const l = GD_EN.trackLessons && GD_EN.trackLessons[id];
  if (!l) { (window.GD.fixLog = window.GD.fixLog || []).push("thiếu bản tiếng Anh bài chuyên ngành " + id); return; }
  l.body += `<div class="deep">${html}</div>`;
  if (q) (l.quiz = l.quiz || []).push(q);
};
