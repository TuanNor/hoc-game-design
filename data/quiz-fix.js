// Bộ sửa phương án trắc nghiệm (2026-12): viết lại đáp án sai cho có lý và dài ngang đáp án đúng,
// để không đoán được bằng cách chọn câu dài nhất. Thứ tự phương án và vị trí đáp án đúng (a) giữ nguyên.
// Nạp sau mọi file dữ liệu tiếng Việt và tiếng Anh, trước i18n.js.
// Cách dùng: GD.fixQ(loại, mã bài, số câu, [phương án tiếng Việt], [phương án tiếng Anh])
//   loại "quiz" = trắc nghiệm cuối bài (bài chính, bài chuyên ngành, khoá phụ); "guided" = bài tập dẫn dắt.
window.GD = window.GD || {};
window.GD_EN = window.GD_EN || {};
GD.fixLog = [];
GD.fixQ = function (kind, id, qi, vi, en) {
  const G = GD, E = GD_EN;
  const lanes = [G.workshop, G.genres, G.softSkills, G.career, G.teardowns, G.capstones].filter(Boolean).flat();
  let q;
  if (kind === "guided") q = G.guided && G.guided[id] && G.guided[id].qs[qi];
  else {
    const l = (G.lessons || []).find((x) => x.id === id) || (G.trackLessons || []).find((x) => x.id === id) || lanes.find((x) => x.id === id);
    q = l && l.quiz && l.quiz[qi];
  }
  if (!q || !vi || vi.length !== q.o.length) { G.fixLog.push("bỏ qua " + kind + ":" + id + "#" + qi); return; }
  q.o = vi;
  if (!en) return;
  let eq;
  if (kind === "guided") eq = E.guided && E.guided[id] && E.guided[id].qs && E.guided[id].qs[qi];
  else {
    const src = [E.lessons, E.trackLessons].find((m) => m && m[id]);
    let el = src && src[id];
    if (!el) for (const k of ["workshop", "genres", "softSkills", "career"]) { const m = E[k]; if (m && !Array.isArray(m) && m[id]) { el = m[id]; break; } }
    eq = el && el.quiz && el.quiz[qi];
  }
  if (eq) eq.o = en; else G.fixLog.push("thiếu bản tiếng Anh " + kind + ":" + id + "#" + qi);
};
// Sửa riêng một phương án (k là vị trí phương án, tính từ 0). Không được sửa đáp án đúng bằng hàm này.
GD.fixOpt = function (kind, id, qi, k, vi, en) {
  const G = GD, E = GD_EN;
  const lanes = [G.workshop, G.genres, G.softSkills, G.career, G.teardowns, G.capstones].filter(Boolean).flat();
  const q = kind === "guided" ? G.guided && G.guided[id] && G.guided[id].qs[qi]
    : ((G.lessons || []).find((x) => x.id === id) || (G.trackLessons || []).find((x) => x.id === id) || lanes.find((x) => x.id === id) || {}).quiz?.[qi];
  if (!q || k === q.a || k >= q.o.length) { G.fixLog.push("bỏ qua phương án " + kind + ":" + id + "#" + qi + "/" + k); return; }
  q.o[k] = vi;
  let eq;
  if (kind === "guided") eq = E.guided && E.guided[id] && E.guided[id].qs && E.guided[id].qs[qi];
  else {
    let el = (E.lessons && E.lessons[id]) || (E.trackLessons && E.trackLessons[id]);
    if (!el) for (const m of [E.workshop, E.genres, E.softSkills, E.career]) if (m && !Array.isArray(m) && m[id]) { el = m[id]; break; }
    eq = el && el.quiz && el.quiz[qi];
  }
  if (en && eq && eq.o) eq.o[k] = en; else if (en) G.fixLog.push("thiếu bản tiếng Anh " + kind + ":" + id + "#" + qi);
};
// Chỉ sửa chữ tiếng Anh của một phương án (kể cả đáp án đúng): dùng để rút gọn hoặc kéo dài cho cân câu, không đổi nghĩa.
GD.fixEn = function (kind, id, qi, k, en) {
  const E = GD_EN;
  let eq;
  if (kind === "guided") eq = E.guided && E.guided[id] && E.guided[id].qs && E.guided[id].qs[qi];
  else {
    let el = (E.lessons && E.lessons[id]) || (E.trackLessons && E.trackLessons[id]);
    if (!el) for (const m of [E.workshop, E.genres, E.softSkills, E.career]) if (m && !Array.isArray(m) && m[id]) { el = m[id]; break; }
    eq = el && el.quiz && el.quiz[qi];
  }
  if (eq && eq.o && k < eq.o.length) eq.o[k] = en; else GD.fixLog.push("thiếu bản tiếng Anh " + kind + ":" + id + "#" + qi + "/" + k);
};
