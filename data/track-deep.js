// Đào sâu bài chuyên ngành (2026-12): thêm phần "deep" vào cuối bài và một câu hỏi về phần đó.
window.GD = window.GD || {};
GD.trackDeep = function (id, html, q) {
  const l = (GD.trackLessons || []).find((x) => x.id === id);
  if (!l) { (GD.fixLog = GD.fixLog || []).push("không thấy bài chuyên ngành " + id); return; }
  l.body += `<div class="deep">${html}</div>`;
  if (q) l.quiz.push(q);
};
