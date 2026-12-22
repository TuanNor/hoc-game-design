(function () {
  const G = window.GD;
  const { lessons, tracks, clusters, glossary, fitQuiz, practice, labs } = G;
  const trackLessons = G.trackLessons || [];

  // ═════════ Nhóm bài học song song (không thuộc 5 giai đoạn) ═════════
  const LANE_DEFS = [
    { id: "workshop", name: "Xưởng viết cơ chế", icon: "✎", after: 2, list: G.workshop || [], desc: "Thực hành viết đặc tả cơ chế, từ một câu cơ chế tới đặc tả hoàn chỉnh. Có công cụ soát lỗi bài viết." },
    { id: "genre", name: "Thiết kế theo thể loại", icon: "◆", after: 2, list: G.genres || [], desc: "31 họ thể loại, mỗi bài có bản đồ các ngách bên trong: vòng lặp, luật nền, cách tạo chiều sâu, mổ xẻ một game thật và lỗi hay gặp. Từ hành động, bắn súng, đối kháng, kinh dị, giải đố tới mô phỏng, chiến thuật, thẻ bài, MOBA, MMO, nhịp điệu và idle." },
    { id: "soft", name: "Kỹ năng nghề", icon: "★", after: 1, list: G.softSkills || [], desc: "Git, giao tiếp, thuyết trình, viết GPD và GDD, dùng AI trong công việc." },
    { id: "career", name: "Chuẩn bị đi làm", icon: "➚", after: 4, list: G.career || [], desc: "Portfolio, CV, phỏng vấn, tìm việc và cách làm bài thử thiết kế." },
    { id: "teardown", name: "Mổ xẻ game", icon: "◎", after: 2, list: G.teardowns || [], desc: "Mỗi bài một game nổi tiếng: quyết định thiết kế nào làm nên cái hay, vì sao, và bài học áp dụng cho game của bạn. Hai bài cuối dạy cách tự đo và tự so sánh." },
    { id: "capstone", name: "Dự án tổng kết", icon: "⚑", after: 4, list: G.capstones || [], desc: "Làm ra game thật: một trận đánh Action RPG, một chuỗi màn giải đố, một đoạn kinh dị ngắn. Có các mốc, bảng chấm và yêu cầu playtest." }
  ];
  for (let i = LANE_DEFS.length - 1; i >= 0; i--) if (!LANE_DEFS[i].list.length) LANE_DEFS.splice(i, 1);
  LANE_DEFS.forEach((d) => d.list.forEach((l) => (l.lane = d.id)));
  const laneDef = (id) => LANE_DEFS.find((d) => d.id === id);
  const laneIds = (d) => d.list.map((l) => l.id);
  const ALL = [...lessons, ...trackLessons, ...LANE_DEFS.flatMap((d) => d.list)];

  const app = document.getElementById("app");
  const sidebar = document.getElementById("sidebar");
  const L = (id) => ALL.find((l) => l.id === id);
  const PR = (id) => practice[id] || (L(id) && L(id).practice);
  const T = (id) => tracks.find((t) => t.id === id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tierColor = (t) => `var(--t${t})`;
  const ul = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const DAY = 86400000;
  const today = () => new Date().toISOString().slice(0, 10);

  // ═════════ Trạng thái người học (lưu trong trình duyệt) ═════════
  const KEY = "gd-learn-v2";
  const DEFAULT_STATE = () => ({ done: [], quiz: {}, track: null, tried: [], niche: {}, projects: {}, fit: {}, work: {}, checks: {}, exams: {}, notes: {}, marks: [], review: {}, tests: {}, guided: {}, name: "", lastBackup: null, updatedAt: 0 });

  // ═════════ Lưu trữ: trình duyệt · file trên máy (app .exe) · tài khoản (bản online) ═════════
  // App .exe (WebView2) chèn sẵn window.GD_DESKTOP = { state, dataPath } trước khi trang chạy.
  const DESKTOP = window.GD_DESKTOP && window.chrome && window.chrome.webview ? window.GD_DESKTOP : null;
  const HAS_CLAUDE = !DESKTOP && !!(window.claude && typeof window.claude.use === "function");
  let state = DEFAULT_STATE();
  let localSaved = null;
  try {
    localSaved = JSON.parse(localStorage.getItem(KEY));
    if (!localSaved) { const old = JSON.parse(localStorage.getItem("gd-learn-v1")); if (old) localSaved = { done: old.done || [], quiz: old.quiz || {} }; }
  } catch (e) {}
  const fileState = DESKTOP && DESKTOP.state && typeof DESKTOP.state === "object" ? DESKTOP.state : null;
  // Có hai bản thì lấy bản mới hơn (file trên máy thắng khi bằng nhau)
  const picked = fileState && (!localSaved || (fileState.updatedAt || 0) >= (localSaved.updatedAt || 0)) ? fileState : localSaved;
  state = Object.assign(DEFAULT_STATE(), picked || {});

  // Trình duyệt có cho lưu không (cửa sổ ẩn danh, chặn dữ liệu trang… có thể chặn)
  const LOCAL_OK = (() => { try { localStorage.setItem("gd-probe", "1"); localStorage.removeItem("gd-probe"); return true; } catch (e) { return false; } })();
  const LOCAL_TEXT = LOCAL_OK ? "Tự lưu trên máy của bạn (trình duyệt này)" : "Trình duyệt đang chặn lưu: tiến độ sẽ mất khi đóng trang, hãy tải bản sao lưu";
  // Xin trình duyệt giữ dữ liệu lâu dài, tránh bị tự dọn khi máy thiếu chỗ
  if (!DESKTOP && LOCAL_OK) { try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) {} }
  const sync = { mode: DESKTOP ? "desktop" : "local", text: DESKTOP ? "Tự lưu vào file trên máy" : LOCAL_TEXT, error: !DESKTOP && !LOCAL_OK };
  const hhmm = () => new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  function setSync(text, error = false) {
    sync.text = text; sync.error = error;
    const el = document.getElementById("syncStatus");
    if (el) { el.textContent = (sync.mode === "cloud" ? "☁ " : sync.mode === "desktop" ? "💾 " : "") + text; el.classList.toggle("err", error); }
  }
  let backendTimer = null;
  function save() {
    state.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    clearTimeout(backendTimer);
    backendTimer = setTimeout(flushBackends, 700);
  }
  function flushBackends() {
    clearTimeout(backendTimer); backendTimer = null;
    if (DESKTOP) { try { window.chrome.webview.postMessage({ type: "save", data: JSON.stringify(state) }); } catch (e) { setSync("Không gửi được dữ liệu tới app", true); } }
    if (cloud.ready) cloudPush();
  }
  // Ghi ngay khi rời trang hoặc thu nhỏ cửa sổ
  window.addEventListener("pagehide", () => { if (backendTimer) flushBackends(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && backendTimer) flushBackends(); });

  if (DESKTOP) {
    window.chrome.webview.addEventListener("message", (e) => {
      const m = e.data || {};
      if (m.type === "saved") setSync("Đã lưu vào file · " + hhmm());
      else if (m.type === "saveError") setSync("Không ghi được file dữ liệu: " + (m.message || ""), true);
      else if (m.type === "fileSaved") toast(`Đã lưu ${m.path}`);
      else if (m.type === "fileError") toast(`Không lưu được file: ${m.message || ""}`, true);
    });
  }

  // Bản online: kho dữ liệu riêng của từng người dùng (data/users/<id>/…), chia 3 tài liệu cho gọn
  const cloud = { ready: false, refs: null, writing: false, again: false, last: {} };
  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej({ code: "timeout" }), ms))]);
  function splitState(s) {
    const c = JSON.parse(JSON.stringify(s));
    const parts = { work: { work: c.work || {}, checks: c.checks || {}, guided: c.guided || {} }, extra: { notes: c.notes || {}, tests: c.tests || {} } };
    delete c.work; delete c.checks; delete c.guided; delete c.notes; delete c.tests;
    parts.core = c;
    return parts;
  }
  async function cloudRead() {
    const [c, w, x] = await Promise.all([cloud.refs.core.get(), cloud.refs.work.get(), cloud.refs.extra.get()]);
    if (!c.exists) return null;
    return JSON.parse(JSON.stringify(Object.assign({}, c.data(), w.exists ? w.data() : {}, x.exists ? x.data() : {})));
  }
  function applyRemote(remote) {
    state = Object.assign(DEFAULT_STATE(), remote);
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    cloud.last = {}; attempt = null;
    const b = document.getElementById("remoteBanner"); if (b) b.remove();
    route(true);
  }
  async function cloudPush() {
    if (!cloud.ready) return;
    if (cloud.writing) { cloud.again = true; return; }
    cloud.writing = true; setSync("Đang lưu vào tài khoản…");
    try {
      const parts = splitState(state);
      for (const k of ["work", "extra", "core"]) { // core ghi sau cùng: updatedAt của nó báo đã lưu xong
        const json = JSON.stringify(parts[k]);
        if (cloud.last[k] === json) continue;
        if (json.length > 250000) throw { code: "too_big" };
        await cloud.refs[k].set(parts[k]);
        cloud.last[k] = json;
      }
      setSync("Đã lưu vào tài khoản · " + hhmm());
    } catch (e) {
      if (e.code === "invalid_argument" || e.code === "not_granted" || e.code === "revoked") {
        // Người xem chỉ có quyền xem (hoặc khách ngoài tổ chức): không ghi được vào kho của trang.
        // Chuyển hẳn sang lưu trên máy của họ, không coi là lỗi.
        fallbackToLocal(true);
      } else setSync(e.code === "too_big" ? "Bài làm quá dài để lưu lên tài khoản; hãy tải bản sao lưu"
        : e.code === "quota_exceeded" ? "Kho dữ liệu đã đầy; hãy tải bản sao lưu"
        : "Chưa lưu được lên tài khoản; sẽ thử lại ở lần lưu sau", true);
    } finally {
      cloud.writing = false;
      if (cloud.again) { cloud.again = false; cloudPush(); }
    }
  }
  function fallbackToLocal(notify) {
    cloud.ready = false; sync.mode = "local";
    setSync(LOCAL_TEXT, !LOCAL_OK);
    if (notify && !sessionFlag("gd-local-told")) toast("Tiến độ của bạn được lưu trên máy này (trình duyệt đang dùng). Thỉnh thoảng hãy tải bản sao lưu ở mục Sao lưu tiến độ.");
  }
  function sessionFlag(k) { try { if (sessionStorage.getItem(k)) return true; sessionStorage.setItem(k, "1"); } catch (e) {} return false; }
  async function cloudInit() {
    if (!HAS_CLAUDE) return;
    let db = null, user = null;
    try { [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]); } catch (e) {}
    // Không có kho dữ liệu hoặc không có danh tính (chưa đăng nhập, khách ngoài tổ chức): lưu trên máy người dùng
    if (!db || !user) { fallbackToLocal(false); return; }
    const uid = await user.id();
    if (!uid) { fallbackToLocal(false); return; }
    const base = "data/users/" + uid + "/";
    cloud.refs = { core: db.doc(base + "progress"), work: db.doc(base + "work"), extra: db.doc(base + "extra") };
    sync.mode = "cloud"; setSync("Đang tải tiến độ từ tài khoản…");
    let remote;
    try { remote = await withTimeout(cloudRead(), 12000); }
    catch (e) { fallbackToLocal(false); return; }
    cloud.ready = true;
    if (remote && (remote.updatedAt || 0) > (state.updatedAt || 0)) { applyRemote(remote); setSync("Đã tải tiến độ từ tài khoản"); }
    else if (state.updatedAt || state.done.length) cloudPush();
    else setSync("Sẵn sàng lưu vào tài khoản của bạn");
    // Thiết bị khác lưu bản mới hơn: hỏi trước khi thay, tránh mất chữ đang gõ
    cloud.refs.core.onSnapshot((snap) => {
      if (!snap.exists || snap.metadata.hasPendingWrites) return;
      const d = snap.data();
      if ((d.updatedAt || 0) > (state.updatedAt || 0) + 1000 && !document.getElementById("remoteBanner")) {
        const bar = document.createElement("div");
        bar.id = "remoteBanner"; bar.className = "remote-banner";
        bar.innerHTML = `<span>Có tiến độ mới hơn được lưu từ thiết bị khác.</span><button class="btn sm">Tải bản mới</button>`;
        bar.querySelector("button").onclick = async () => { try { applyRemote(await cloudRead()); setSync("Đã tải tiến độ từ tài khoản"); } catch (e) { setSync("Chưa tải được bản mới", true); } };
        document.body.appendChild(bar);
      }
    }, () => {});
  }
  // Tải file thật trên bản online (nếu trang được cấp quyền)
  let DL = null;
  if (HAS_CLAUDE) { try { window.claude.use("downloads").then((d) => (DL = d)).catch(() => {}); } catch (e) {} }

  function toast(text, err = false) {
    const t = document.createElement("div");
    t.className = "toast" + (err ? " err" : ""); t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4000);
  }
  const isDone = (id) => state.done.includes(id);
  function setDone(id, v) {
    state.done = state.done.filter((x) => x !== id);
    if (v) { state.done.push(id); if (!state.review[id]) state.review[id] = { due: Date.now() + DAY, iv: 1 }; }
    save();
  }
  // Bài đã xong từ trước khi có ôn tập: đưa vào hàng ôn ngay
  state.done.forEach((id) => { if (!state.review[id]) state.review[id] = { due: Date.now(), iv: 1 }; });
  const myTrack = () => (state.track ? T(state.track) : null);
  const setTrack = (id) => { state.track = id; state.tried = [...new Set([...(state.tried || []), id])]; save(); };
  if (state.track) state.tried = [...new Set([...(state.tried || []), state.track])];

  // ═════════ Thực hành ═════════
  function practiceInfo(id) {
    const pr = PR(id);
    if (!pr) return null;
    const w = state.work[id] || {}, filled = pr.fields.filter((f, i) => (w[i] || "").trim()).length;
    const checked = (state.checks[id] || []).length;
    const gd = GUIDED[id];
    if (gd) {
      const ans = (state.guided || {})[id] || {}, answered = Object.keys(ans).length, right = gd.qs.filter((q, i) => ans[i] === q.a).length;
      return { filled, fields: pr.fields.length, checked, criteria: pr.check.length, guided: true, answered, total: gd.qs.length, right, started: answered > 0 || filled > 0 || checked > 0, complete: answered === gd.qs.length };
    }
    return { filled, fields: pr.fields.length, checked, criteria: pr.check.length, started: filled > 0 || checked > 0, complete: checked === pr.check.length };
  }
  const GUIDED = G.guided || {};
  // Mở câu trả lời mẫu khi ô đã có ít nhất 15 ký tự tự viết
  const sampleOpen = (v) => (v || "").trim().length >= 15;
  const SAMPLE_LOCKED = "Câu trả lời mẫu sẽ mở khi bạn đã tự viết thử vào ô trên";
  // Thứ tự lựa chọn xáo cố định theo bài + câu, để đáp án đúng không luôn nằm cùng một chỗ
  function shuffleOrder(n, seed) {
    let h = 2166136261; for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const idx = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 13), 1274126177); const j = (h >>> 0) % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx;
  }
  function guidedQ(id, q, i) {
    const ans = ((state.guided || {})[id] || {})[i], done = ans != null;
    return `<div class="gq ${done ? (ans === q.a ? "gq-right" : "gq-wrong") : ""}" data-gq="${i}">
      <div class="gq-head"><span class="gq-n">${i + 1}</span><b>${esc(q.q)}</b></div>
      <div class="opts">${shuffleOrder(q.o.length, id + ":" + i).map((oi, k) => `<button class="opt ${done && oi === q.a ? "right" : ""} ${done && oi === ans && ans !== q.a ? "wrong" : ""}" data-go="${oi}" ${done ? "disabled" : ""}><span class="opt-key">${"ABCD"[k]}</span>${esc(q.o[oi])}</button>`).join("")}</div>
      <div class="explain" ${done ? "" : "hidden"}>${done ? `<b>${ans === q.a ? "Chính xác." : "Chưa đúng."}</b> ${esc(q.e)}` : ""}</div></div>`;
  }
  const guidedScore = (pi) => pi.answered < pi.total ? `Đã trả lời ${pi.answered}/${pi.total} câu` : `Đúng ${pi.right}/${pi.total}. ${pi.right === pi.total ? "Bạn đã làm xong phần thực hành." : "Đọc lại giải thích ở các câu sai, hoặc bấm Làm lại."}`;
  const EN = window.GD_LANG === "en", V = (vi, en) => (EN ? en : vi);
  function workBody(id) {
    const pr = PR(id), w = state.work[id] || {};
    return pr.fields.map((f, i) => `## ${f[0]}\n${(w[i] || "").trim() || V("_(chưa làm)_", "_(not done yet)_")}\n`).join("\n");
  }
  function workMarkdown(id) {
    const l = L(id), pr = PR(id), c = state.checks[id] || [];
    return `# ${l.title}\n\n## ${V("Đề bài", "Exercise")}\n${l.exercise}\n\n` + workBody(id) +
      `\n## ${V("Tự đánh giá", "Self-assessment")}\n` + pr.check.map((x, i) => `- [${c.includes(i) ? "x" : " "}] ${x}`).join("\n") + "\n";
  }
  function aiPrompt(id) {
    const l = L(id), pr = PR(id);
    if (EN) return `You are an experienced game designer who gives frank but constructive feedback.\n\nExercise: ${l.title}\nBrief: ${l.exercise}\n\nAssessment criteria:\n${pr.check.map((x) => "- " + x).join("\n")}\n\nMy work:\n\n${workBody(id)}\n\nPlease:\n1. Grade each criterion: met / not met, with a short reason.\n2. Point out the 3 most important things to fix, each with a concrete example fix.\n3. Ask 3 questions a lead designer would ask me.\nAnswer in English, concisely.`;
    return `Bạn là một game designer nhiều kinh nghiệm, góp ý thẳng thắn nhưng mang tính xây dựng.\n\nBài tập: ${l.title}\nĐề bài: ${l.exercise}\n\nTiêu chí đánh giá:\n${pr.check.map((x) => "- " + x).join("\n")}\n\nBài làm của tôi:\n\n${workBody(id)}\n\nHãy:\n1. Chấm từng tiêu chí: đạt / chưa đạt, kèm lý do ngắn.\n2. Chỉ ra 3 điểm cần sửa quan trọng nhất, mỗi điểm kèm một ví dụ sửa cụ thể.\n3. Đặt 3 câu hỏi mà một lead designer sẽ hỏi lại tôi.\nTrả lời bằng tiếng Việt, ngắn gọn.`;
  }
  function peerSheet(id) {
    const l = L(id), pr = PR(id);
    if (EN) return `# Feedback request: ${l.title}\n\nThanks for reading this! The exercise: ${l.exercise}\n\n---\n\n${workBody(id)}\n---\n\n# Feedback sheet (for the reviewer)\n\n` +
      pr.check.map((x) => `- [ ] Met · ${x}\n  Comments: ______________________`).join("\n") +
      `\n\n**The best thing about this work:**\n\n**3 things to fix:**\n1.\n2.\n3.\n\n**Places you had to reread or found hard to follow:**\n\n**Questions you'd like to ask the writer:**\n`;
    return `# Nhờ góp ý: ${l.title}\n\nCảm ơn bạn đã đọc giúp! Đề bài: ${l.exercise}\n\n---\n\n${workBody(id)}\n---\n\n# Phiếu nhận xét (người góp ý điền)\n\n` +
      pr.check.map((x) => `- [ ] Đạt · ${x}\n  Nhận xét: ______________________`).join("\n") +
      `\n\n**Điều tốt nhất trong bài:**\n\n**3 điểm nên sửa:**\n1.\n2.\n3.\n\n**Chỗ bạn phải đọc lại hoặc thấy khó hiểu:**\n\n**Câu hỏi bạn muốn hỏi người viết:**\n`;
  }
  // Trang nhúng (ví dụ bản đăng trên claude.ai) chặn tải file, hộp thoại confirm và lệnh in
  const EMBED = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();

  // Hộp thoại trong trang, dùng thay confirm() và để xem/sao chép nội dung
  function modal({ title, html, actions }) {
    return new Promise((resolve) => {
      const wrap = document.createElement("div");
      wrap.className = "modal-wrap";
      wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h3>${esc(title)}</h3><div class="modal-body">${html}</div>
        <div class="btn-row modal-actions">${actions.map((a, i) => `<button class="btn ${a.ghost ? "ghost" : ""}" data-i="${i}">${esc(a.label)}</button>`).join("")}</div></div>`;
      const close = (v) => { wrap.remove(); document.removeEventListener("keydown", onKey); resolve(v); };
      const onKey = (e) => { if (e.key === "Escape") close(null); };
      wrap.addEventListener("click", (e) => { if (e.target === wrap) close(null); });
      wrap.querySelectorAll("[data-i]").forEach((b) => b.onclick = async () => {
        const a = actions[+b.dataset.i];
        if (a.run) { const keep = await a.run(wrap, b); if (keep) return; }
        close(a.value);
      });
      document.addEventListener("keydown", onKey);
      document.body.appendChild(wrap);
      (wrap.querySelector("textarea") || wrap.querySelector(".modal-actions .btn:not(.ghost)") || wrap.querySelector(".btn")).focus();
    });
  }
  const confirmBox = (title, message, okLabel = "Đồng ý") =>
    modal({ title, html: `<p>${esc(message)}</p>`, actions: [{ label: "Huỷ", ghost: true, value: false }, { label: okLabel, value: true }] }).then((v) => v === true);
  function showText(title, text, note) {
    return modal({ title, html: `${note ? `<p class="muted small">${note}</p>` : ""}<textarea class="modal-text" readonly rows="14">${esc(text)}</textarea>`,
      actions: [{ label: "Đóng", ghost: true }, { label: "Sao chép", run: async (w, b) => { const ok = await copyText(text); if (!ok) { const ta = w.querySelector("textarea"); ta.focus(); ta.select(); } b.textContent = ok ? "Đã sao chép" : "Bôi đen sẵn, nhấn Ctrl+C"; return true; } }] });
  }
  function download(name, text, type = "text/markdown") {
    // App .exe: hộp thoại Lưu file của Windows
    if (DESKTOP) { window.chrome.webview.postMessage({ type: "saveFile", name, text }); return; }
    // Bản online có quyền tải file: hỏi người xem rồi lưu
    if (DL) return DL.save({ filename: name, data: text }).then(() => toast("Đã lưu " + name)).catch((e) => {
      if (e && (e.code === "declined" || e.code === "rate_limited")) return;
      return showText(`Nội dung ${name}`, text, "Không tải được file ở đây. Sao chép nội dung rồi dán vào một file mới.");
    });
    if (EMBED) return showText(`Nội dung ${name}`, text, "Trang này không cho tải file trực tiếp. Sao chép nội dung rồi dán vào một file mới (đặt tên " + esc(name) + ").");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: type + ";charset=utf-8" }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e2) {}
      ta.remove(); return ok;
    }
  }

  // ═════════ Luồng học 5 giai đoạn ═════════
  const STAGES = [
    { n: 1, name: "Người chơi và trò chơi", tag: "Ai cũng học", desc: "Game là gì, và quan trọng hơn: người chơi nhìn, nhớ, muốn và cảm thấy thế nào. Mọi quy tắc thiết kế về sau đều dựa trên phần này. Kết thúc bằng bài thi giai đoạn." },
    { n: 2, name: "Kỹ năng thiết kế", tag: "Ai cũng học", desc: "Prototype, phân tích, cơ chế, độ khó, viết tài liệu, cân bằng, màn chơi và UX. Kết thúc bằng bài thi giai đoạn." },
    { n: 3, name: "Chọn hướng đi", tag: "Rẽ nhánh", desc: "Làm trắc nghiệm 2 phút hoặc chọn trực tiếp một chuyên ngành." },
    { n: 4, name: "Chuyên môn ngành", tag: "Theo ngành", desc: "Phần A kiến thức nâng cao trọng tâm, phần B bài chuyên sâu riêng của ngành, rồi bài thi ngành." },
    { n: 5, name: "Thực chiến & portfolio", tag: "Dự án", desc: "Chọn ngách hẹp và làm các sản phẩm cho hồ sơ xin việc. Xong phần này là tốt nghiệp ngành." },
    { n: 6, name: "Lên senior", tag: "Ai cũng học", desc: "Những gì phân biệt senior với junior: sản xuất và các mốc phát triển, ước lượng, làm việc với art, âm thanh và lập trình, thị trường, định giá, bản địa hoá và tư duy ra quyết định. Kết thúc bằng bài thi giai đoạn." }
  ];
  if (!lessons.some((l) => l.tier === 5)) STAGES.pop();
  const byTier = (fn) => lessons.filter((l) => fn(l.tier)).map((l) => l.id);
  const advIds = (t) => [...t.lessons.filter((id) => L(id).tier >= 3), ...lessons.filter((l) => l.core && !t.lessons.includes(l.id)).map((l) => l.id)];
  const deepIds = (t) => trackLessons.filter((x) => x.track === t.id).map((x) => x.id);
  const trackIds = (t) => [...advIds(t), ...deepIds(t)];
  const focusIds = () => (myTrack() ? trackIds(myTrack()) : []);
  const optionalIds = () => (myTrack() ? byTier((t) => t >= 3 && t <= 4).filter((id) => !focusIds().includes(id)) : []);
  const stageLessons = (n) => n === 1 ? byTier((t) => t === 1) : n === 2 ? byTier((t) => t === 2) : n === 4 ? (myTrack() ? focusIds() : byTier((t) => t >= 3 && t <= 4)) : n === 6 ? byTier((t) => t === 5) : [];

  // ═════════ Bài thi ═════════
  const EXAM_PASS = 0.7, EXAM_MAX = 12;
  const examPassed = (key) => !!(state.exams[key] && state.exams[key].passed);
  const examKeyTrack = (t) => "track-" + t.id;
  function examPool(key) {
    if (key === "stage-1") return stageLessons(1);
    if (key === "stage-2") return stageLessons(2);
    if (key === "stage-6") return stageLessons(6);
    const t = T(key.replace("track-", ""));
    return t ? trackIds(t) : [];
  }
  function examTitle(key) {
    if (key === "stage-1") return "Bài thi Giai đoạn 1 · Người chơi và trò chơi";
    if (key === "stage-2") return "Bài thi Giai đoạn 2 · Kỹ năng thiết kế";
    if (key === "stage-6") return "Bài thi Giai đoạn 6 · Lên senior";
    const t = T(key.replace("track-", ""));
    return t ? `Bài thi tốt nghiệp · ${t.name}` : "Bài thi";
  }
  const examReady = (key) => examPool(key).every(isDone);

  function trackProgress(t) {
    const ids = trackIds(t), ld = ids.filter(isDone).length, pd = (state.projects[t.id] || []).length, ex = examPassed(examKeyTrack(t));
    const done = ld + pd + (ex ? 1 : 0), total = ids.length + t.portfolio.length + 1;
    const started = (state.tried || []).includes(t.id) || deepIds(t).some(isDone) || pd > 0;
    return { ld, lt: ids.length, pd, pt: t.portfolio.length, ex, done, total, pct: Math.round((done / total) * 100), started, complete: done === total };
  }
  const trackStatus = (t) => { const p = trackProgress(t); return p.complete ? "Đã tốt nghiệp" : state.track === t.id ? "Đang học" : p.started ? `Đã học ${p.pct}%` : "Chưa bắt đầu"; };

  function stageInfo(n) {
    if (n === 3) return { done: state.track ? 1 : 0, total: 1, complete: !!state.track };
    if (n === 5) {
      const t = myTrack();
      if (!t) return { done: 0, total: 0, complete: false };
      const d = (state.projects[t.id] || []).length;
      return { done: d, total: t.portfolio.length, complete: d === t.portfolio.length };
    }
    const ids = stageLessons(n), d = ids.filter(isDone).length;
    const key = n === 4 ? (myTrack() ? examKeyTrack(myTrack()) : null) : "stage-" + n;
    const ex = key ? examPassed(key) : false;
    return { done: d + (ex ? 1 : 0), total: ids.length + (key ? 1 : 0), complete: d === ids.length && ex && (n !== 4 || !!state.track), lessonsDone: d === ids.length, examKey: key };
  }
  const currentStage = () => (STAGES.find((s) => !stageInfo(s.n).complete) || { n: 7 }).n;
  const stageStatus = (n) => (stageInfo(n).complete ? "done" : n === currentStage() ? "current" : "todo");

  function nextStep() {
    const first = (ids) => ids.find((id) => !isDone(id));
    for (const n of [1, 2]) {
      const id = first(stageLessons(n));
      if (id) return { type: "lesson", id };
      if (!examPassed("stage-" + n)) return { type: "exam", key: "stage-" + n };
    }
    if (!state.track) return { type: "choose" };
    const id = first(focusIds());
    if (id) return { type: "lesson", id };
    if (!examPassed(examKeyTrack(myTrack()))) return { type: "exam", key: examKeyTrack(myTrack()) };
    if (!stageInfo(5).complete) return { type: "projects" };
    const s6 = first(stageLessons(6));
    if (s6) return { type: "lesson", id: s6 };
    if (stageLessons(6).length && !examPassed("stage-6")) return { type: "exam", key: "stage-6" };
    return { type: "graduated" };
  }
  const stepHref = (s) => ({ lesson: `#/bai/${s.id}`, exam: `#/thi/${s.key}`, choose: "#/chon-huong", projects: "#/lo-trinh#stage-5", graduated: "#/chon-huong" }[s.type]);
  const stepTitle = (s) => ({ lesson: s.id && L(s.id).title, exam: s.key && examTitle(s.key), choose: "Chọn hướng đi cho bạn", projects: "Làm dự án portfolio", graduated: `Đã tốt nghiệp ${myTrack() ? myTrack().name : ""}: chọn ngành tiếp theo` }[s.type]);
  const stepStage = (s) => s.type === "lesson" ? lessonPos(s.id).stage : s.type === "exam" ? (s.key === "stage-1" ? 1 : s.key === "stage-2" ? 2 : s.key === "stage-6" ? 6 : 4) : s.type === "choose" ? 3 : 5;

  function lessonPos(id) {
    const l = L(id);
    if (l.lane) { const d = laneDef(l.lane), ids = laneIds(d); return { stage: 0, kind: "lane", lane: d, ids, i: ids.indexOf(id) }; }
    if (l.track && l.track !== state.track) { const ids = trackIds(T(l.track)); return { stage: 4, kind: "other", track: T(l.track), ids, i: ids.indexOf(id) }; }
    for (const n of [1, 2, 4, 6]) {
      const ids = stageLessons(n);
      if (ids.includes(id)) return { stage: n, kind: "main", ids, i: ids.indexOf(id) };
    }
    const ids = optionalIds();
    return { stage: 4, kind: "optional", ids, i: ids.indexOf(id) };
  }
  const sequence = () => [...stageLessons(1), ...stageLessons(2), ...stageLessons(4), ...optionalIds(), ...stageLessons(6)];
  const seqFor = (id) => { const p = lessonPos(id); return p.kind === "lane" || p.kind === "other" ? p.ids : sequence(); };
  const laneDue = (d) => d.list.filter((l) => !isDone(l.id) && currentStage() > (l.after != null ? l.after : d.after));
  const anyDue = () => { for (const d of LANE_DEFS) { const x = laneDue(d); if (x.length) return { d, l: x[0] }; } return null; };
  const required = () => [...stageLessons(1), ...stageLessons(2), ...focusIds(), ...stageLessons(6)];
  const pct = () => { const r = required(); return Math.round((r.filter(isDone).length / r.length) * 100); };
  const reviewDue = () => state.done.filter((id) => L(id) && state.review[id] && state.review[id].due <= Date.now());

  // ═════════ Thành phần dùng lại ═════════
  const statusIcon = { done: "✓", current: "▶", todo: "" };
  function progressBar(done, total, cls = "") {
    const p = total ? Math.round((done / total) * 100) : 0;
    return `<div class="bar ${cls}"><span style="width:${p}%"></span></div>`;
  }
  function lessonRow(id, num, extraPill = "") {
    const l = L(id), ns = nextStep();
    const st = isDone(id) ? "done" : ns.type === "lesson" && ns.id === id ? "next" : "todo";
    const focus = myTrack() && myTrack().lessons.includes(id) && l.tier <= 2 && !l.lane;
    const pi = practiceInfo(id);
    const prPill = pi && pi.complete ? '<span class="pill pill-ok">Thực hành ✓</span>' : pi && pi.started ? '<span class="pill">Đang thực hành</span>' : "";
    return `<a class="row row-${st}" href="#/bai/${id}" style="--tc:${tierColor(l.tier)}">
      <span class="row-mark">${st === "done" ? "✓" : st === "next" ? "▶" : num}</span>
      <span class="row-body"><b>${esc(l.title)}</b><small>${esc(l.summary)}</small></span>
      <span class="row-side">${extraPill}${st === "next" ? '<span class="pill pill-accent">Học tiếp</span>' : ""}${focus ? '<span class="pill">Trọng tâm ngành</span>' : ""}${state.marks.includes(id) ? '<span class="pill">★</span>' : ""}${prPill}<small>${l.time}</small></span></a>`;
  }
  function laneRow(l, d) {
    const due = !isDone(l.id) && currentStage() > (l.after != null ? l.after : d.after);
    return lessonRow(l.id, "•", due ? '<span class="pill pill-accent">Nên học bây giờ</span>' : isDone(l.id) ? "" : `<span class="pill">Sau giai đoạn ${l.after != null ? l.after : d.after}</span>`);
  }
  function examRow(key) {
    const e = state.exams[key], ns = nextStep(), passed = examPassed(key), ready = examReady(key);
    const st = passed ? "done" : ns.type === "exam" && ns.key === key ? "next" : "todo";
    const n = Math.min(EXAM_MAX, examPool(key).length * 2);
    return `<a class="row exam-row row-${st}" href="#/thi/${key}">
      <span class="row-mark">${passed ? "✓" : "✎"}</span>
      <span class="row-body"><b>${esc(examTitle(key))}</b><small>${n} câu · đạt từ ${EXAM_PASS * 100}%${e ? ` · điểm cao nhất ${e.best}%` : ""}${!ready && !passed ? " · mở khi học xong các bài phía trên" : ""}</small></span>
      <span class="row-side">${st === "next" ? '<span class="pill pill-accent">Làm bài thi</span>' : ""}${passed ? '<span class="pill pill-ok">Đã đạt</span>' : ""}</span></a>`;
  }
  function trackCard(t) {
    const mine = state.track === t.id, p = trackProgress(t);
    const badge = p.complete ? '<span class="pill pill-ok">✓ Đã tốt nghiệp</span>' : mine ? '<span class="pill pill-accent">Đang học</span>' : p.started ? `<span class="pill">Đã học ${p.pct}%</span>` : "";
    return `<a class="card track-card ${mine ? "is-mine" : ""}" href="#/chuyen-nganh/${t.id}">
      <div class="card-top"><span class="code-chip">${t.code}</span>${badge}</div>
      <h4>${esc(t.name)}</h4><p>${esc(t.tagline)}</p><small class="muted">${t.niches.length} ngách · ${trackIds(t).length} bài · bài thi · ${t.portfolio.length} dự án</small>
      ${p.started ? progressBar(p.done, p.total, "thin") : ""}</a>`;
  }
  function graduationBox(t) {
    return `<div class="grad">
      <div class="grad-head"><span class="grad-mark">✓</span><div><div class="eyebrow" style="margin:0">Tốt nghiệp chuyên ngành</div><h2 style="margin:0">${esc(t.name)}</h2></div></div>
      <p>Bạn đã học hết ${trackIds(t).length} bài, đạt bài thi tốt nghiệp và làm xong ${t.portfolio.length} dự án của ngành này. Tiến độ được giữ nguyên, bạn có thể quay lại bất cứ lúc nào.</p>
      <p class="muted small">Nền tảng chung đã xong nên ngành tiếp theo chỉ cần học phần riêng. Trang “Chuẩn bị đi làm” có bài thử thiết kế để luyện trước khi ứng tuyển.</p>
      <div class="btn-row"><a class="btn" href="#/chon-huong">Chọn chuyên ngành tiếp theo →</a><a class="btn ghost" href="#/thi/${examKeyTrack(t)}">Xem chứng nhận</a><a class="btn ghost" href="#/di-lam">Chuẩn bị đi làm</a></div>
      <div class="grad-others">${tracks.filter((x) => x.id !== t.id && x.cluster === t.cluster).map((x) => `<a class="pill" href="#/chuyen-nganh/${x.id}">${esc(x.name)} · ${trackStatus(x)}</a>`).join(" ")}</div>
    </div>`;
  }
  function trackParts(t, withC) {
    const part = (letter, name, desc, ids) => `<div class="part">
      <div class="part-head"><span class="part-letter">${letter}</span><div><b>${name}</b><small>${desc} · ${ids.filter(isDone).length}/${ids.length} bài</small></div></div>
      <div class="rows">${ids.map((id, i) => lessonRow(id, i + 1)).join("")}</div></div>`;
    const p = trackProgress(t);
    return part("A", "Kiến thức nâng cao trọng tâm", "Bài nâng cao chung, quan trọng nhất với ngành", advIds(t)) +
      part("B", "Chuyên sâu ngành", `Bài riêng của ${t.name}`, deepIds(t)) +
      `<div class="part"><div class="part-head"><span class="part-letter">✎</span><div><b>Bài thi tốt nghiệp ngành</b><small>Câu hỏi từ phần A và B · cần đạt để tốt nghiệp</small></div></div><div class="rows">${examRow(examKeyTrack(t))}</div></div>` +
      (withC ? `<div class="part"><div class="part-head"><span class="part-letter">C</span><div><b>Ngách & portfolio</b><small>${p.pd}/${p.pt} dự án · <a href="#/lo-trinh#stage-5">mở danh sách dự án</a></small></div></div></div>` : "");
  }
  function laneSection(d, idAttr) {
    const n = laneIds(d).filter(isDone).length;
    return `<section class="section lane-sec" ${idAttr ? `id="lane-${d.id}"` : ""}>
      <div class="section-head"><h2><span class="lane-ic">${d.icon}</span>${d.name}</h2><span class="muted small">${n}/${d.list.length} bài</span></div>
      <p class="muted">${d.desc}</p>${progressBar(n, d.list.length, "thin")}
      ${d.id === "career" ? '<p class="small" style="margin:10px 0 0"><a href="#/di-lam">Mở trang Chuẩn bị đi làm (có 6 đề bài thử thiết kế hẹn giờ) →</a></p>' : ""}
      <div class="rows" style="margin-top:12px">${d.list.map((l) => laneRow(l, d)).join("")}</div>
    </section>`;
  }

  // ═════════ Sidebar ═════════
  function renderSidebar(nav, activeLesson) {
    const t = myTrack(), cur = currentStage(), rd = reviewDue().length;
    const link = (href, key, label, badge) => `<a href="${href}" class="${nav === key ? "active" : ""}">${label}${badge ? `<span class="nav-badge">${badge}</span>` : ""}</a>`;
    const activeLane = activeLesson && L(activeLesson).lane;
    sidebar.innerHTML = `
      <div class="me">
        <div class="me-row"><span>Tiến độ</span><b>${pct()}%</b></div>
        ${progressBar(required().filter(isDone).length, required().length)}
        <div class="me-track">${t ? `Hướng: <a href="#/chuyen-nganh/${t.id}">${esc(t.name)}</a>` : `<a href="#/chon-huong" class="me-cta">Chưa chọn hướng · Chọn ngay →</a>`}</div>
        <a href="#/sao-luu" class="me-sync ${sync.error ? "err" : ""}" id="syncStatus">${sync.mode === "cloud" ? "☁ " : sync.mode === "desktop" ? "💾 " : ""}${esc(sync.text)}</a>
      </div>
      <div class="side-nav">
        ${link("#/", "home", "Trang chủ")}${link("#/lo-trinh", "path", "Lộ trình của tôi")}${link("#/chuyen-nganh", "tracks", "Chuyên ngành")}
      </div>
      <div class="side-label">Của tôi</div>
      <div class="side-nav">
        ${link("#/bai-lam", "work", "Bài làm của tôi")}${link("#/on-tap", "review", "Ôn tập & ghi chú", rd || "")}${link("#/sao-luu", "backup", "Sao lưu tiến độ")}
      </div>
      <div class="side-label">Các giai đoạn</div>
      <div class="side-stages">${STAGES.map((s) => {
        const info = stageInfo(s.n), st = stageStatus(s.n);
        const open = activeLesson ? lessonPos(activeLesson).stage === s.n : s.n === cur;
        const exLink = (key) => `<a href="#/thi/${key}" class="exam-link ${examPassed(key) ? "done" : ""} ${nav === "exam-" + key ? "active" : ""}">✎ ${esc(examTitle(key).split(" · ")[0])}</a>`;
        let inner = "";
        if (s.n === 3) inner = `<a href="#/chon-huong" class="${nav === "choose" ? "active" : ""}">${t ? "Đổi hướng" : "Làm trắc nghiệm chọn hướng"}</a>`;
        else if (s.n === 5) inner = `<a href="#/lo-trinh#stage-5">${t ? "Ngách & dự án portfolio" : "Cần chọn hướng trước"}</a>`;
        else if (s.n === 4 && t) inner = `<span class="side-sub">A · Nâng cao trọng tâm</span>${sideLinks(advIds(t), activeLesson)}<span class="side-sub">B · Chuyên sâu ngành</span>${sideLinks(deepIds(t), activeLesson)}${exLink(examKeyTrack(t))}`;
        else inner = sideLinks(stageLessons(s.n), activeLesson) + (s.n <= 2 || s.n === 6 ? exLink("stage-" + s.n) : "");
        return `<details class="side-stage st-${st}" ${open ? "open" : ""}>
          <summary><span class="dot">${statusIcon[st] || s.n}</span><span class="side-stage-name">${s.name}</span><small>${s.n === 3 ? (t ? "✓" : "") : `${info.done}/${info.total}`}</small></summary>
          <div class="side-stage-list">${inner}</div></details>`;
      }).join("")}</div>
      <details class="side-ref" ${["catalog","map","career","tools","templates","glossary","sources"].includes(nav) || !!activeLane ? "open" : ""}><summary class="side-label">Tham khảo & mở rộng</summary>
      <div class="side-nav">
        ${link("#/khoa-hoc", "catalog", "Thư viện bài học")}${link("#/thuat-ngu", "glossary", "Thuật ngữ")}${link("#/di-lam", "career", "Chuẩn bị đi làm")}${link("#/cong-cu", "tools", "Công cụ thực hành")}${link("#/mau-tai-lieu", "templates", "Mẫu tài liệu")}${link("#/so-do", "map", "Bản đồ ngành")}${link("#/nguon", "sources", "Nguồn & kiểm chứng")}
      </div>
      ${LANE_DEFS.map((d) => {
        const ids = laneIds(d), all = ids.every(isDone);
        return `<details class="side-stage ${all ? "st-done" : laneDue(d).length ? "st-current" : "st-todo"}" ${activeLane === d.id ? "open" : ""}>
          <summary><span class="dot">${all ? "✓" : d.icon}</span><span class="side-stage-name">${d.name}</span><small>${ids.filter(isDone).length}/${ids.length}</small></summary>
          <div class="side-stage-list">${sideLinks(ids, activeLesson)}</div></details>`;
      }).join("")}</details>`;
  }
  const sideLinks = (ids, active) => ids.map((id) => `<a href="#/bai/${id}" class="${isDone(id) ? "done" : ""} ${active === id ? "active" : ""}">${esc(L(id).title)}</a>`).join("");

  // Link tải app Windows (chỉ hiện trên web công khai, khi đã cấu hình trong data/site.js)
  const EXE_URL = !DESKTOP && !EMBED && G.site && /^https:\/\//.test(G.site.exeUrl || "") ? G.site.exeUrl : "";

  // ═════════ Trang chủ ═════════
  const welcomeSeen = () => { try { return !!localStorage.getItem("gd-welcome-seen"); } catch (e) { return false; } };
  function pageHome() {
    const ns = nextStep(), started = state.done.length > 0 || state.track;
    const cur = currentStage(), sn = stepStage(ns), due = anyDue(), rd = reviewDue().length;
    const needBackup = sync.mode === "local" && state.done.length >= 3 && (!state.lastBackup || Date.now() - state.lastBackup > 7 * DAY);
    return `<div class="wrap wide">
      <section class="hero">
        <div class="hero-text">
          <div class="eyebrow">Lộ trình tự học Game Design</div>
          <h1>Hiểu người chơi trước, rồi mới thiết kế</h1>
          <p class="lead">Mọi quy tắc thiết kế đều đứng trên cách người chơi nhìn, nhớ, muốn và cảm thấy. Lộ trình bắt đầu từ tâm lý người chơi, đi tới kỹ năng thiết kế, rồi rẽ vào chuyên ngành bạn chọn.</p>
        </div>
        <a class="next-card" href="${stepHref(ns)}">
          <span class="next-label">${started ? "Bước tiếp theo của bạn" : "Bắt đầu từ đây"}</span>
          <b>${esc(stepTitle(ns))}</b>
          <small>${ns.type === "graduated" ? "Tiến độ các ngành được giữ nguyên" : `Giai đoạn ${sn} · ${STAGES[sn - 1].name}`}</small>
          <span class="btn">${ns.type === "lesson" ? (started ? "Học tiếp" : "Học bài đầu tiên") : ns.type === "exam" ? "Làm bài thi" : ns.type === "choose" ? "Làm trắc nghiệm" : ns.type === "graduated" ? "Chọn ngành tiếp theo" : "Mở"} →</span>
        </a>
      </section>
      ${!started && !welcomeSeen() ? `<div class="welcome" id="welcome">
        <div><b>Chào bạn! Học ngay, không cần đăng ký.</b>
        <p>Tiến độ, bài làm và ghi chú tự lưu sau mỗi thao tác: vào tài khoản claude.ai của bạn nếu trang cho phép, nếu không thì trên chính máy bạn đang dùng. Dòng trạng thái dưới thanh <i>Tiến độ</i> ở menu bên cho biết đang lưu ở đâu. Nên tải bản sao lưu thỉnh thoảng (mục <a href="#/sao-luu">Sao lưu tiến độ</a>).</p></div>
        <div class="btn-row"><a class="btn sm" href="${stepHref(ns)}">Bắt đầu bài đầu tiên</a><button class="btn ghost sm" id="welcomeOk">Đã hiểu</button></div></div>` : ""}
      ${needBackup ? `<div class="note warn-note">Tiến độ chỉ lưu trong trình duyệt này${state.lastBackup ? ` (sao lưu lần cuối ${new Date(state.lastBackup).toLocaleDateString("vi-VN")})` : " và bạn chưa sao lưu lần nào"}. <a href="#/sao-luu"><b>Tải bản sao lưu</b></a> để không mất khi xoá dữ liệu trình duyệt hoặc đổi máy.</div>` : ""}
      ${rd ? `<div class="note">Có <b>${rd}</b> bài đến hạn ôn lại. <a href="#/on-tap">Ôn tập ngay (khoảng ${Math.max(2, rd * 2)} phút) →</a></div>` : ""}
      ${ns.type === "graduated" ? `<section class="section">${graduationBox(myTrack())}</section>` : ""}

      <section class="section">
        <div class="section-head"><h2>Trọng tâm: tâm lý người chơi</h2><a href="#/lo-trinh#stage-1">Mở giai đoạn 1 →</a></div>
        <p class="muted">Sáu bài nền tảng giải thích <b>vì sao</b> các quy tắc thiết kế hoạt động. Mỗi bài có cơ chế tâm lý kèm nguồn nghiên cứu, case study từ game thật, hiểu lầm hay gặp và mặt tối cần tránh.</p>
        <div class="grid psy-grid">${lessons.filter((l) => l.psych).map((l, i) => `<a class="card ${isDone(l.id) ? "is-done" : ""}" href="#/bai/${l.id}"><div class="card-top"><span class="code-chip">${isDone(l.id) ? "✓" : i + 1}</span><small class="muted">${l.time}</small></div><h4>${esc(l.title)}</h4><p>${esc(l.summary)}</p></a>`).join("")}</div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Luồng học</h2><a href="#/lo-trinh">Xem chi tiết →</a></div>
        <div class="flow">
          ${STAGES.map((s, i) => {
            const info = stageInfo(s.n), st = stageStatus(s.n);
            const href = s.n === 3 ? "#/chon-huong" : `#/lo-trinh#stage-${s.n}`;
            return `${i === 2 ? '<div class="flow-fork" aria-hidden="true"><span>rẽ nhánh</span></div>' : ""}
            <a class="flow-step st-${st}" href="${href}">
              <span class="flow-num">${st === "done" ? "✓" : s.n}</span>
              <span class="flow-tag">${s.tag}</span>
              <b>${s.name}</b>
              <small>${s.desc}</small>
              <span class="flow-meta">${s.n === 3 ? (state.track ? esc(myTrack().name) : "Chưa chọn") : s.n === 5 && !state.track ? "Mở sau khi chọn hướng" : `${info.done}/${info.total} ${s.n === 5 ? "dự án" : "mục"}`}</span>
              ${s.n !== 3 && info.total ? progressBar(info.done, info.total, "thin") : ""}
            </a>`;
          }).join("")}
        </div>
        <p class="muted small" style="margin-top:12px">${cur <= 2 ? "Bạn có thể chọn hướng bất cứ lúc nào, không cần đợi học xong giai đoạn 2." : cur === 7 ? "Bạn đã hoàn thành toàn bộ lộ trình của ngành này. Hãy thử một ngành khác hoặc luyện bài thử thiết kế." : "Giai đoạn 4 và 5 thay đổi theo hướng bạn chọn."}</p>
      </section>

      <section class="section">
        ${myTrack() ? `<div class="section-head"><h2>Hướng của bạn</h2><a href="#/chon-huong">Đổi hướng →</a></div>
          <div class="mine-box">${trackCard(myTrack())}<div>${trackParts(myTrack(), true)}</div></div>`
        : `<div class="cta-box"><div><h2 style="margin:0 0 4px">Chưa biết nên theo ngách nào?</h2><p class="muted" style="margin:0">6 câu hỏi, khoảng 2 phút. Kết quả gợi ý 3 chuyên ngành hợp với bạn.</p></div><a class="btn" href="#/chon-huong">Làm trắc nghiệm →</a></div>`}
      </section>

      <p class="muted small">Phần mở rộng (xưởng viết cơ chế, thiết kế theo thể loại, kỹ năng nghề, chuẩn bị đi làm, công cụ, mẫu tài liệu) nằm trong mục <b>Tham khảo &amp; mở rộng</b> ở menu bên. Học khi bạn cần, không bắt buộc.</p>

      ${EXE_URL ? `<section class="section"><div class="cta-box"><div><h2 style="margin:0 0 4px">Dùng trên máy tính, không cần trình duyệt</h2><p class="muted" style="margin:0">App Windows (khoảng 47 MB), tiến độ lưu thẳng vào thư mục Documents trên máy bạn.</p></div><a class="btn" href="${EXE_URL}">Tải app Windows</a></div></section>` : ""}

      <section class="section about">
        <h3>Về nội dung</h3>
        <p class="muted small">Bài học được biên soạn để tự học từ sách, bài báo, bài nói chuyên ngành và cách làm phổ biến ở các studio. Tên tài liệu, con số và điều khoản đã được rà soát bằng tìm kiếm web${SRC_META ? ` ngày ${fmtDate(SRC_META.checkedOn)}` : ""}, nhưng chưa có chuyên gia trong ngành duyệt. Các con số trong ví dụ là số minh hoạ, không phải chuẩn ngành. Mỗi bài có hộp “Nguồn & mức độ tin cậy”; xem <a href="#/nguon">cách rà soát và các chỗ đã sửa</a>. Tiến độ và bài làm tự lưu; nên <a href="#/sao-luu">tải bản sao lưu</a> định kỳ.</p>
      </section>
    </div>`;
  }

  // ═════════ Lộ trình của tôi ═════════
  function pagePath() {
    const t = myTrack(), r = required(), due = anyDue();
    let num = 0;
    const rows = (ids) => ids.map((id) => lessonRow(id, ++num)).join("");
    return `<div class="wrap">
      <div class="eyebrow">Lộ trình của tôi</div>
      <h1>${t ? `Lộ trình ${esc(t.name)}` : `Lộ trình ${STAGES.length} giai đoạn`}</h1>
      <div class="path-summary">
        <div><b>${r.filter(isDone).length}/${r.length}</b> bài bắt buộc đã xong${t ? "" : " (chưa tính bài theo ngành)"}</div>
        ${progressBar(r.filter(isDone).length, r.length)}
      </div>
      ${t && trackProgress(t).complete ? graduationBox(t) : ""}

      <div class="stages">${STAGES.map((s) => {
        const info = stageInfo(s.n), st = stageStatus(s.n);
        let body = "";
        if (s.n <= 2 || s.n === 6) body = `<div class="rows">${rows(stageLessons(s.n))}${examRow("stage-" + s.n)}</div>`;
        if (s.n === 3) body = t
          ? `<div class="chosen"><span class="code-chip">${t.code}</span><div><b>${esc(t.name)}</b><small>${esc(t.tagline)}</small></div><a class="btn ghost sm" href="#/chon-huong">Đổi hướng</a></div>`
          : `<div class="btn-row"><a class="btn" href="#/chon-huong">Làm trắc nghiệm chọn hướng</a><a class="btn ghost" href="#/chuyen-nganh">Xem các chuyên ngành</a></div>`;
        if (s.n === 4) {
          if (t) {
            const opt = optionalIds();
            body = `${trackParts(t, false)}<details class="optional"><summary>Bài mở rộng (tuỳ chọn) · ${opt.length} bài</summary><div class="rows">${rows(opt)}</div></details>`;
          } else body = `<div class="note">Chưa chọn hướng nên đây là toàn bộ bài nâng cao. Sau khi chọn hướng, chỉ những bài trọng tâm của ngành được tính là bắt buộc.</div><div class="rows">${rows(stageLessons(4))}</div>`;
        }
        if (s.n === 5) body = t ? `<div class="part-head"><span class="part-letter">C</span><div><b>Ngách & portfolio</b><small>Phần cuối của ${esc(t.name)}</small></div></div>${projectsBlock(t)}` : `<div class="note">Giai đoạn này mở sau khi bạn chọn hướng ở giai đoạn 3.</div>`;
        return `<section class="stage st-${st}" id="stage-${s.n}">
          <div class="stage-rail"><span class="stage-dot">${st === "done" ? "✓" : s.n}</span></div>
          <div class="stage-main">
            <div class="stage-head"><span class="flow-tag">Giai đoạn ${s.n} · ${s.tag}</span>${st === "current" ? '<span class="pill pill-accent">Bạn đang ở đây</span>' : ""}</div>
            <h2>${s.name}</h2>
            <p class="muted">${s.desc}${s.n !== 3 && info.total ? ` <b class="count">${info.done}/${info.total}</b>` : ""}</p>
            ${body}
          </div></section>`;
      }).join("")}</div>
      <details class="lanes-wrap optional-work" ${location.hash.includes("lane-") ? "open" : ""}><summary>Mở rộng (tuỳ chọn): xưởng viết cơ chế, thể loại, mổ xẻ game, dự án tổng kết, kỹ năng nghề, đi làm</summary>
        <p class="muted small">Không bắt buộc để học tiếp. Học khi bạn cần một kỹ năng cụ thể, hoặc sau khi xong lộ trình chính.</p>${LANE_DEFS.map((d) => laneSection(d, true)).join("")}</details>
    </div>`;
  }
  function projectsBlock(t) {
    const done = state.projects[t.id] || [];
    return `<h4>Bước 1 · Chọn một ngách để tập trung</h4>
      <div class="choice-chips">${t.niches.map((n, i) => `<button class="chip ${state.niche[t.id] === i ? "on" : ""}" data-niche="${i}" title="${esc(n.desc)}">${esc(n.name)}</button>`).join("")}</div>
      ${state.niche[t.id] !== undefined ? `<p class="muted small">${esc(t.niches[state.niche[t.id]].desc)}</p>` : ""}
      <h4>Bước 2 · Làm các sản phẩm portfolio</h4>
      <div class="checklist">${t.portfolio.map((p, i) => `<label class="check"><input type="checkbox" data-proj="${i}" ${done.includes(i) ? "checked" : ""}><span>${esc(p)}</span></label>`).join("")}</div>
      <p class="muted small">Mẹo: làm nhỏ nhưng hoàn chỉnh, ghi lại quá trình theo <a href="#/mau-tai-lieu">mẫu case study</a>.</p>`;
  }
  function bindProjects(t = myTrack()) {
    if (!t) return;
    app.querySelectorAll("[data-niche]").forEach((b) => b.onclick = () => { const y = scrollY; state.niche[t.id] = +b.dataset.niche; save(); route(true); window.scrollTo(0, y); });
    app.querySelectorAll("[data-proj]").forEach((c) => c.onchange = () => {
      const set = new Set(state.projects[t.id] || []);
      c.checked ? set.add(+c.dataset.proj) : set.delete(+c.dataset.proj);
      state.projects[t.id] = [...set]; save();
      const y = scrollY; route(true); window.scrollTo(0, y);
    });
  }

  // ═════════ Trang bài học ═════════
  const SECTIONS = [["s-goals", "Mục tiêu"], ["s-body", "Lý thuyết"], ["s-example", "Ví dụ mẫu"], ["s-ex", "Thực hành"], ["s-check", "Tự đánh giá"], ["s-quiz", "Kiểm tra"]];

  function pageLesson(id) {
    const l = L(id);
    if (!l) return pageNotFound();
    const pos = lessonPos(id), stage = STAGES[pos.stage - 1];
    const seq = seqFor(id), si = seq.indexOf(id);
    const prev = seq[si - 1], next = seq[si + 1];
    const relTracks = tracks.filter((t) => t.lessons.includes(id) || l.track === t.id);
    const part = l.track ? "Phần B · Chuyên sâu" : myTrack() && advIds(myTrack()).includes(id) ? "Phần A · Nâng cao trọng tâm" : "";
    const label = pos.kind === "optional" ? "Bài mở rộng" : `${part ? part + " · " : ""}Bài ${pos.i + 1}/${pos.ids.length}`;
    const crumbs = pos.kind === "lane"
      ? `<a href="${pos.lane.id === "career" ? "#/di-lam" : `#/lo-trinh#lane-${pos.lane.id}`}">${pos.lane.name} (mở rộng)</a> › Bài ${pos.i + 1}/${pos.ids.length}`
      : pos.kind === "other"
        ? `<a href="#/chuyen-nganh/${pos.track.id}">${esc(pos.track.name)}</a> › Bài ${pos.i + 1}/${pos.ids.length}`
        : `<a href="#/lo-trinh">Lộ trình</a> › <a href="#/lo-trinh#stage-${pos.stage}">Giai đoạn ${pos.stage}: ${stage.name}</a> › ${label}`;
    const asideTitle = pos.kind === "lane" ? pos.lane.name : pos.kind === "other" ? pos.track.name : pos.kind === "optional" ? "Bài mở rộng" : stage.name;
    const kindPill = l.lane ? `<span class="pill pill-accent">${laneDef(l.lane).icon} ${laneDef(l.lane).name}</span>` : l.track ? `<span class="pill" style="color:var(--t3)">Chuyên sâu · ${esc(T(l.track).name)}</span>` : `<span class="pill" style="color:${tierColor(l.tier)}">Tầng ${l.tier}</span>`;
    const dg = G.diagrams && G.diagrams[id], refs = G.references && G.references[id], marked = state.marks.includes(id);
    // Bài cuối của giai đoạn 1/2: nhắc bài thi
    const stageEnd = pos.kind === "main" && pos.stage <= 2 && pos.i === pos.ids.length - 1;
    return `<div class="lesson-layout">
      <div class="lesson-main">
        <div class="crumbs">${crumbs}</div>
        ${pos.kind === "other" ? `<div class="note">Bài này thuộc chuyên ngành <b>${esc(pos.track.name)}</b>, không phải hướng hiện tại của bạn. Tiến độ vẫn được lưu riêng cho ngành đó.</div>` : ""}
        <h1>${esc(l.title)}</h1>
        <div class="lesson-meta">
          ${kindPill}<span class="pill">${l.time}</span>
          ${myTrack() && focusIds().includes(id) ? '<span class="pill pill-accent">Trọng tâm ngành của bạn</span>' : ""}
          ${isDone(id) ? '<span class="pill pill-ok">✓ Đã hoàn thành</span>' : ""}
          <button class="mark-btn ${marked ? "on" : ""}" id="markBtn" aria-pressed="${marked}">${marked ? "★ Đã đánh dấu ôn" : "☆ Đánh dấu để ôn"}</button>
        </div>
        <p class="lead muted">${esc(l.summary)}</p>
        <nav class="sec-tabs" id="secTabs">${SECTIONS.map(([sid, name], i) => `<button data-jump="${sid}"><span>${i + 1}</span>${name}</button>`).join("")}</nav>

        <section id="s-goals" class="sec"><h2 class="sec-title"><span>1</span>Mục tiêu</h2>
          <div class="goals">${ul(l.goals)}</div></section>
        <div class="part-label theory">Phần A · Lý thuyết</div>
        <section id="s-body" class="sec"><h2 class="sec-title"><span>2</span>Lý thuyết</h2>
          ${dg ? `<figure class="diagram">${dg.svg}<figcaption>${esc(dg.cap)}</figcaption></figure>` : ""}
          <article class="article" id="lessonArticle">${l.body}</article>
          <div class="box keys"><b>Ghi nhớ</b>${ul(l.takeaways)}</div>
          ${refs && (refs.play.length || refs.read.length) ? `<div class="box refs"><b>Chơi và đọc thêm</b><div class="refs-cols">
            ${refs.play.length ? `<div><span class="refs-h">Game nên chơi để thấy bài học này</span>${ul(refs.play)}</div>` : ""}
            ${refs.read.length ? `<div><span class="refs-h">Đọc / xem thêm</span>${ul(refs.read)}</div>` : ""}</div></div>` : ""}
          ${trustBox(l)}
        </section>
        ${practiceSections(l)}
        <section id="s-quiz" class="sec"><h2 class="sec-title"><span>6</span>Kiểm tra</h2>
          <div class="box" id="quiz">${l.quiz.map((q, qi) => `
            <div class="quiz-q" data-q="${qi}"><p>${qi + 1}. ${esc(q.q)}</p>
              <div class="opts">${shuffleOrder(q.o.length, "quiz:" + id + ":" + qi).map((oi, k) => `<button class="opt" data-o="${oi}"><span class="opt-key">${"ABCD"[k]}</span>${esc(q.o[oi])}</button>`).join("")}</div>
              <div class="explain" hidden></div></div>`).join("")}
            <div class="quiz-score" id="quizScore" hidden></div>
          </div></section>

        <section class="sec notes-sec"><h2 class="sec-title"><span>✎</span>Ghi chú của tôi</h2>
          <textarea id="noteBox" rows="4" placeholder="Điều bạn muốn nhớ, câu hỏi còn thắc mắc, ý tưởng nảy ra khi học bài này…">${esc(state.notes[id] || "")}</textarea>
          <small class="muted" id="noteState">${state.notes[id] ? "Đã lưu" : "Tự lưu khi gõ · xem lại ở “Ôn tập & ghi chú”"}</small>
        </section>

        <div class="finish ${isDone(id) ? "is-done" : ""}">
          ${isDone(id)
            ? `<div><b>✓ Bạn đã hoàn thành bài này</b><small>Bước tiếp: ${esc(stepTitle(nextStep()))}</small></div>
               <div class="btn-row"><a class="btn" href="${stepHref(nextStep())}">Học tiếp →</a><button class="btn ghost" id="undoBtn">Bỏ đánh dấu</button></div>`
            : `<div><b>Xong bài này?</b><small id="finishNote">${practiceInfo(id).complete ? "Bạn đã làm xong phần thực hành. Đánh dấu hoàn thành và chuyển tới bước tiếp theo." : "Nên làm phần Thực hành và Tự đánh giá trước khi học tiếp: thiết kế học bằng tay."}${stageEnd ? " Đây là bài cuối giai đoạn; bước tiếp theo là bài thi." : ""}</small></div>
               <div class="btn-row"><button class="btn" id="finishBtn">Hoàn thành & học tiếp →</button></div>`}
        </div>
        ${relTracks.length ? `<div class="related"><span class="muted small">Kiến thức này quan trọng với:</span> ${relTracks.map((t) => `<a class="pill" href="#/chuyen-nganh/${t.id}">${esc(t.name)}</a>`).join(" ")}</div>` : ""}
        <div class="lesson-nav">
          ${prev ? `<a href="#/bai/${prev}"><small>← Bài trước</small>${esc(L(prev).title)}</a>` : "<span></span>"}
          ${next ? `<a class="next" href="#/bai/${next}"><small>Bài sau →</small>${esc(L(next).title)}</a>` : "<span></span>"}
        </div>
      </div>

      <aside class="lesson-aside">
        <div class="aside-card">
          <div class="flow-tag">${pos.kind === "lane" ? "Mở rộng" : pos.kind === "other" ? "Chuyên ngành khác" : `Giai đoạn ${pos.stage}`}</div>
          <b>${esc(asideTitle)}</b>
          ${pos.kind === "optional" ? "" : `${progressBar(pos.ids.filter(isDone).length, pos.ids.length, "thin")}<small class="muted">${pos.ids.filter(isDone).length}/${pos.ids.length} bài</small>`}
          <div class="aside-list">${pos.ids.map((x, i) => `<a href="#/bai/${x}" class="${x === id ? "active" : ""} ${isDone(x) ? "done" : ""}"><span>${isDone(x) ? "✓" : i + 1}</span>${esc(L(x).title)}</a>`).join("")}
          ${pos.kind === "main" && (pos.stage <= 2 || pos.stage === 6) ? `<a href="#/thi/stage-${pos.stage}" class="${examPassed("stage-" + pos.stage) ? "done" : ""}"><span>${examPassed("stage-" + pos.stage) ? "✓" : "✎"}</span>Bài thi giai đoạn</a>` : ""}</div>
        </div>
      </aside>
    </div>`;
  }

  const checklist = (pr, c) => pr.check.map((x, i) => `<label class="check"><input type="checkbox" data-check="${i}" ${c.includes(i) ? "checked" : ""}><span>${esc(x)}</span></label>`).join("");
  function practiceSections(l) {
    const pr = PR(l.id), w = state.work[l.id] || {}, c = state.checks[l.id] || [], pi = practiceInfo(l.id), gd = GUIDED[l.id], help = (G.fieldHelp || {})[l.id];
    const lab = pr.lab && labs[pr.lab];
    return `
        <section id="s-example" class="sec"><h2 class="sec-title"><span>3</span>Ví dụ mẫu</h2>
          <p class="muted small">Lý thuyết ở trên được áp dụng vào một trường hợp cụ thể như sau.</p>
          <div class="box example"><div class="example-title">${esc(pr.ex.title)}</div><div class="article">${pr.ex.html}</div></div></section>

        <div class="part-label practice">Phần B · Thực hành</div>
        <section id="s-ex" class="sec"><h2 class="sec-title"><span>4</span>Thực hành</h2>
          ${gd ? `<div class="box guided"><b>Bài tập dẫn dắt</b><p class="muted small" style="margin:4px 0 8px">Trả lời từng câu dựa trên ví dụ có sẵn. Chọn xong sẽ thấy giải thích ngay. Không cần tự chọn game hay tự viết.</p>
            <div class="box example" style="margin:0 0 12px"><div class="article"><p>${esc(gd.ctx)}</p></div></div>
            <div id="guidedList">${gd.qs.map((q, i) => guidedQ(l.id, q, i)).join("")}</div>
            <div class="work-bar"><span class="quiz-score ${pi.complete && pi.right === pi.total ? "good" : ""}" id="guidedState" style="margin:0">${guidedScore(pi)}</span><button class="btn ghost sm" id="guidedReset" ${pi.answered ? "" : "hidden"}>Làm lại</button></div></div>
          <details class="optional-work" ${pi.filled || pi.checked ? "open" : ""}><summary>Tự làm thêm (tuỳ chọn): áp dụng vào một game bạn chọn</summary>` : ""}
          <div class="box exercise"><b>Đề bài</b><p style="margin:6px 0 0">${esc(l.exercise)}</p></div>
          <h3>Các bước làm</h3>
          <ol class="steps">${pr.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
          ${toolBox(toolsFor(l))}
          ${lab ? `<div class="lab" id="lab"><div class="lab-head"><span class="pill pill-accent">Công cụ thực hành</span><b>${lab.title}</b></div>${lab.render()}</div>` : ""}
          <h3>Bài làm của bạn</h3>
          <p class="muted small">Tự lưu trong trình duyệt khi bạn gõ. Có thể tải về dạng Markdown để nộp hoặc đưa vào portfolio.</p>
          <div class="workspace">${pr.fields.map(([label, ph, rows], i) => { const h = (help && help[i]) || []; return `
            <div class="field"><label for="f-${i}"><span>${esc(label)}</span></label>
              ${h[0] ? `<p class="field-hint">${esc(h[0])}</p>` : ""}
              <textarea id="f-${i}" data-field="${i}" rows="${rows || 3}" placeholder="${esc(ph || "")}">${esc(w[i] || "")}</textarea>
              ${h[1] ? `<details class="sample ${sampleOpen(w[i]) ? "" : "locked"}" data-sample="${i}"><summary>${sampleOpen(w[i]) ? "Xem câu trả lời mẫu" : SAMPLE_LOCKED}</summary><div class="sample-body">${esc(h[1]).replace(/\n/g, "<br>")}</div></details>` : ""}</div>`; }).join("")}
          </div>
          <div class="work-bar"><span class="muted small" id="saveState">${pi.filled}/${pi.fields} ô đã viết</span>
            <button class="btn ghost sm" id="exportWork">Tải bài làm (.md)</button></div>
          ${l.lane === "workshop" && G.lintSpec ? `<div class="lint"><div class="lint-top"><b>Soát lỗi bài viết</b><button class="btn sm" id="lintBtn">Soát lỗi</button></div>
            <p class="muted small" style="margin:6px 0 0">Tìm phần còn trống, từ mơ hồ không kèm con số (“nhanh”, “nhiều”, “hợp lý”…), tham số thiếu giá trị và luật chưa có dạng điều kiện → kết quả.</p>
            <div id="lintOut"></div></div>` : ""}
          <div class="feedback">
            <b>Nhận góp ý cho bài làm</b>
            <p class="muted small">Tự chấm dễ bỏ sót. Nhờ thêm một góc nhìn trước khi đánh dấu tiêu chí.</p>
            <div class="btn-row">
              <button class="btn ghost sm" id="aiCopy">Sao chép lời nhờ AI nhận xét</button>
              <button class="btn ghost sm" id="peerSheet">Tải phiếu nhờ người khác góp ý (.md)</button>
            </div>
            <small class="muted" id="fbState">Lời nhờ AI gồm đề bài, tiêu chí và bài làm của bạn. Bạn tự dán vào công cụ AI mình dùng; web không gửi dữ liệu đi đâu.</small>
          </div>
          ${gd ? `<h3>Tự đánh giá phần tự làm</h3><div class="checklist">${checklist(pr, c)}</div></details>` : ""}
        </section>

        <section id="s-check" class="sec"><h2 class="sec-title"><span>5</span>Tự đánh giá</h2>
          ${gd ? `<p class="muted small">Phần dẫn dắt được chấm tự động. Phần tự làm thêm (nếu có) tự đánh giá ngay trong khung tuỳ chọn ở trên.</p>
          <div class="quiz-score ${pi.complete && pi.right === pi.total ? "good" : ""}" id="checkState">${guidedScore(pi)}</div>` : `<p class="muted small">Đọc lại bài làm (và góp ý nếu có), rồi đánh dấu tiêu chí bạn đã đạt. Chưa đạt thì sửa trước khi học tiếp.</p>
          <div class="checklist">${checklist(pr, c)}</div>
          <div class="quiz-score ${pi.complete ? "good" : ""}" id="checkState">${pi.complete ? "Bài thực hành đạt đủ tiêu chí." : `Đạt ${pi.checked}/${pi.criteria} tiêu chí.`}</div>`}
        </section>`;
  }

  // ═════════ Nguồn & mức độ tin cậy ═════════
  const SRC_META = G.sourcesMeta || null, TRUST = G.trustTags || {};
  const fmtDate = (iso) => { const [y, m, d] = String(iso).split("-"); return `${d}/${m}/${y}`; };
  function trustOf(l) {
    const info = (G.sourceInfo || {})[l.id];
    const def = G.defaultTrust || {};
    const tags = info ? info.tags : l.track ? def.track : l.lane ? def[l.lane] : def.core;
    return { tags: tags || [], src: info ? info.src : [], note: info && info.note };
  }
  const srcItem = (s) => `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>` : esc(s.t)} <span class="muted">· ${esc(s.by)}${s.y ? `, ${s.y}` : ""}</span>${s.checked ? ' <span class="src-ok" title="Đã đối chiếu trong lần rà soát">✓ đã đối chiếu</span>' : ""}</li>`;
  function trustBox(l) {
    if (!SRC_META) return "";
    const tr = trustOf(l);
    return `<div class="box trust"><b>Nguồn & mức độ tin cậy</b>
      <div class="trust-tags">${tr.tags.map((k) => TRUST[k] ? `<span class="pill trust-${TRUST[k].cls || "plain"}" title="${esc(TRUST[k].desc)}">${esc(TRUST[k].name)}</span>` : "").join("")}</div>
      ${tr.src.length ? `<ul class="src-list">${tr.src.map(srcItem).join("")}</ul>` : `<p class="muted small" style="margin:6px 0 0">Bài này tổng hợp cách làm phổ biến trong ngành, chưa gắn với một tài liệu gốc cụ thể.</p>`}
      ${tr.note ? `<p class="small trust-note">${esc(tr.note)}</p>` : ""}
      <p class="muted small" style="margin:8px 0 0">Rà soát ngày ${fmtDate(SRC_META.checkedOn)} · chưa có chuyên gia trong ngành duyệt · <a href="#/nguon">cách rà soát và các chỗ đã sửa</a></p></div>`;
  }
  function pageSources() {
    if (!SRC_META) return pageNotFound();
    const cat = Object.values(G.sourceCatalog || {}).sort((a, b) => a.t.localeCompare(b.t));
    const nChecked = cat.filter((s) => s.checked).length;
    return `<div class="wrap">
      <div class="eyebrow">Nguồn & kiểm chứng</div>
      <h1>Nội dung lấy từ đâu, chuẩn tới đâu</h1>
      <p class="lead muted">Bài học được biên soạn từ sách, bài báo, bài nói chuyên ngành và cách làm phổ biến ở các studio. Trang này ghi lại cách đã rà soát, những chỗ đã sửa, và danh sách nguồn để bạn tự kiểm chứng.</p>
      <div class="store-box"><b>Lần rà soát gần nhất: ${fmtDate(SRC_META.checkedOn)}</b><p>${esc(SRC_META.method)}</p>
        <p class="muted small">${nChecked}/${cat.length} nguồn trong danh mục đã được đối chiếu trực tiếp; phần còn lại là sách kinh điển hoặc trang chính thức được nhắc tên nhưng chưa mở lại trong lần rà soát này.</p></div>
      <section class="section"><h2>Mức độ tin cậy</h2><p class="muted">Mỗi bài có nhãn ở hộp “Nguồn & mức độ tin cậy”, cuối phần Lý thuyết.</p>
        <div class="grid">${Object.values(TRUST).map((t) => `<div class="card"><span class="pill trust-${t.cls || "plain"}" style="align-self:flex-start">${esc(t.name)}</span><p>${esc(t.desc)}</p></div>`).join("")}</div></section>
      <section class="section"><h2>Đã sửa trong lần rà soát</h2>
        <div class="rows">${SRC_META.corrections.map(([w, d], i) => `<div class="row"><span class="row-mark">${i + 1}</span><span class="row-body"><b>${esc(w)}</b><small>${esc(d)}</small></span><span></span></div>`).join("")}</div></section>
      <section class="section"><h2>Danh mục nguồn (${cat.length})</h2><ul class="src-list big">${cat.map(srcItem).join("")}</ul></section>
      <section class="section about"><h3>Giới hạn</h3><p class="muted small">Rà soát bằng tìm kiếm web giúp kiểm tra tên, năm, tác giả, con số và điều khoản, nhưng không thay được một game designer có kinh nghiệm đọc lại. Giá app, điều khoản engine và luật về loot box có thể đổi sau ngày rà soát. Nếu thấy chỗ sai, hãy báo qua trang GitHub của dự án.</p></section>
    </div>`;
  }

  // ═════════ Công cụ thực hành ═════════
  const TOOLS = G.tools || [], TOOL_CATS = G.toolCats || [];
  const toolsFor = (l) => TOOLS.filter((t) => t.for.includes(l.id) || (l.lane && t.for.includes("lane:" + l.lane)) || (l.track && t.for.includes("track:" + l.track)));
  const isFree = (t) => /^(miễn phí|free)/i.test(t.price);
  const extLink = (t, label) => `<a href="${t.url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  function toolBox(list) {
    if (!list.length) return "";
    return `<div class="tool-box"><b>App nên dùng khi làm bài này</b>
      <div class="tool-chips">${list.slice(0, 6).map((t) => `<a class="tool-chip" href="${t.url}" target="_blank" rel="noopener noreferrer" title="${esc(t.use)}"><span>${esc(t.name)}</span><small>${esc(t.price)}</small></a>`).join("")}</div>
      <a class="small" href="#/cong-cu">Xem tất cả công cụ thực hành →</a></div>`;
  }
  let toolFilter = { cat: "all", free: false };
  function pageTools() {
    const list = TOOLS.filter((t) => (toolFilter.cat === "all" || t.cat === toolFilter.cat) && (!toolFilter.free || isFree(t)));
    const cats = TOOL_CATS.filter((c) => list.some((t) => t.cat === c.id));
    return `<div class="wrap wide">
      <div class="eyebrow">Công cụ thực hành</div>
      <h1>App dùng kèm khi học</h1>
      <p class="lead muted">${TOOLS.length} app và công cụ designer hay dùng, chia theo việc. Mỗi bài học cũng gợi ý sẵn app phù hợp ngay trong phần Thực hành. Bắt đầu bằng công cụ miễn phí; chỉ trả tiền khi thật sự cần.</p>
      <div class="cat-filters" style="margin-top:6px">
        <div class="cat-status"><span>Loại công việc</span><div class="choice-chips">
          <button class="chip ${toolFilter.cat === "all" ? "on" : ""}" data-tcat="all">Tất cả</button>
          ${TOOL_CATS.map((c) => `<button class="chip ${toolFilter.cat === c.id ? "on" : ""}" data-tcat="${c.id}">${esc(c.name)}</button>`).join("")}</div></div>
        <label class="check tool-free"><input type="checkbox" id="toolFree" ${toolFilter.free ? "checked" : ""}><span>Chỉ hiện app hoàn toàn miễn phí</span></label>
      </div>
      ${cats.map((c) => `<section class="section"><h2>${esc(c.name)}</h2><p class="muted">${esc(c.desc)}</p>
        <div class="grid">${list.filter((t) => t.cat === c.id).map((t) => {
          const rel = ALL.filter((l) => toolsFor(l).includes(t)).slice(0, 4);
          return `<div class="card tool-card">
            <div class="card-top"><h4>${esc(t.name)}</h4><span class="pill ${isFree(t) ? "pill-ok" : ""}">${esc(t.price)}</span></div>
            <p>${esc(t.use)}</p>
            <small class="muted">${esc(t.platform)}</small>
            ${rel.length ? `<div class="tool-rel">Dùng trong: ${rel.map((l) => `<a href="#/bai/${l.id}">${esc(l.title)}</a>`).join(" · ")}</div>` : ""}
            <div class="btn-row" style="margin-top:6px">${extLink(t, "Trang chính thức ↗")}</div>
          </div>`; }).join("")}</div></section>`).join("")}
      ${!list.length ? `<div class="empty"><b>Không có app nào khớp bộ lọc</b></div>` : ""}
      <p class="muted small section">Giá và gói miễn phí có thể thay đổi; kiểm tra trang chính thức trước khi mua. Web này không liên kết hay nhận tài trợ từ các app trên.</p>
    </div>`;
  }
  function bindTools() {
    app.querySelectorAll("[data-tcat]").forEach((b) => b.onclick = () => { toolFilter.cat = b.dataset.tcat; route(true); });
    document.getElementById("toolFree").onchange = (e) => { toolFilter.free = e.target.checked; route(true); };
  }

  function bindPractice(id) {
    const pr = PR(id);
    if (pr.lab && labs[pr.lab]) labs[pr.lab].bind(document.getElementById("lab"));
    const saveState = document.getElementById("saveState");
    let timer;
    // Câu trả lời mẫu chỉ mở sau khi người học đã tự viết thử vào ô
    const syncSample = (i, val) => {
      const d = app.querySelector(`details[data-sample="${i}"]`);
      if (!d) return;
      const open = sampleOpen(val);
      if (open === !d.classList.contains("locked")) return;
      d.classList.toggle("locked", !open);
      if (!open) d.open = false;
      d.querySelector("summary").textContent = open ? "Xem câu trả lời mẫu" : SAMPLE_LOCKED;
    };
    app.querySelectorAll("details[data-sample] > summary").forEach((s) => s.onclick = (e) => { if (s.parentElement.classList.contains("locked")) e.preventDefault(); });
    app.querySelectorAll("[data-field]").forEach((ta) => ta.oninput = () => {
      syncSample(ta.dataset.field, ta.value);
      state.work[id] = Object.assign({}, state.work[id], { [ta.dataset.field]: ta.value });
      saveState.textContent = "Đang lưu…";
      clearTimeout(timer);
      timer = setTimeout(() => { save(); const pi = practiceInfo(id); saveState.textContent = `Đã lưu · ${pi.filled}/${pi.fields} ô đã viết`; }, 400);
    });
    document.getElementById("exportWork").onclick = () => download(V(`bai-lam-${id}.md`, `my-work-${id}.md`), workMarkdown(id));
    const lintBtn = document.getElementById("lintBtn");
    if (lintBtn) lintBtn.onclick = () => {
      const values = {};
      app.querySelectorAll("[data-field]").forEach((ta) => (values[ta.dataset.field] = ta.value));
      document.getElementById("lintOut").innerHTML = G.renderLint(G.lintSpec(pr.fields, values));
    };
    const fb = document.getElementById("fbState");
    document.getElementById("aiCopy").onclick = async () => {
      if (!practiceInfo(id).filled) { fb.textContent = "Hãy viết bài làm trước, rồi mới nhờ nhận xét."; return; }
      fb.textContent = (await copyText(aiPrompt(id))) ? "Đã sao chép. Dán vào công cụ AI bạn dùng (Claude, ChatGPT…) để nhận góp ý." : "Trình duyệt chặn sao chép. Hãy dùng nút tải phiếu thay thế.";
    };
    document.getElementById("peerSheet").onclick = () => download(V(`nho-gop-y-${id}.md`, `feedback-request-${id}.md`), peerSheet(id));
    const gd = GUIDED[id];
    const finishNote = (pi) => { const note = document.getElementById("finishNote"); if (note) note.textContent = pi.complete ? "Bạn đã làm xong phần thực hành. Đánh dấu hoàn thành và chuyển tới bước tiếp theo." : "Nên làm phần Thực hành và Tự đánh giá trước khi học tiếp: thiết kế học bằng tay."; };
    if (gd) {
      const list = document.getElementById("guidedList");
      list.onclick = (e) => {
        const b = e.target.closest("[data-go]"); if (!b || b.disabled) return;
        const box = b.closest("[data-gq]"), qi = +box.dataset.gq, q = gd.qs[qi], oi = +b.dataset.go;
        state.guided = state.guided || {};
        state.guided[id] = Object.assign({}, state.guided[id], { [qi]: oi }); save();
        box.outerHTML = guidedQ(id, q, qi);
        const pi = practiceInfo(id), good = pi.complete && pi.right === pi.total;
        ["guidedState", "checkState"].forEach((k) => { const el = document.getElementById(k); el.className = "quiz-score " + (good ? "good" : ""); el.textContent = guidedScore(pi); });
        document.getElementById("guidedReset").hidden = false;
        finishNote(pi);
        if (!pi.complete) { const next = list.querySelector(`[data-gq="${qi + 1}"]`); if (next && !next.classList.contains("gq-right") && !next.classList.contains("gq-wrong")) next.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
      };
      document.getElementById("guidedReset").onclick = () => { delete state.guided[id]; save(); const y = scrollY; route(true); window.scrollTo(0, y); };
    }
    app.querySelectorAll("[data-check]").forEach((cb) => cb.onchange = () => {
      const set = new Set(state.checks[id] || []);
      cb.checked ? set.add(+cb.dataset.check) : set.delete(+cb.dataset.check);
      state.checks[id] = [...set]; save();
      const pi = practiceInfo(id), el = document.getElementById("checkState");
      if (gd) return;
      el.className = "quiz-score " + (pi.complete ? "good" : "");
      el.textContent = pi.complete ? "Bài thực hành đạt đủ tiêu chí." : `Đạt ${pi.checked}/${pi.criteria} tiêu chí.`;
      const note = document.getElementById("finishNote");
      if (note) note.textContent = pi.complete ? "Bạn đã làm xong phần thực hành. Đánh dấu hoàn thành và chuyển tới bước tiếp theo." : "Nên làm phần Thực hành và Tự đánh giá trước khi học tiếp: thiết kế học bằng tay.";
    });
  }

  // Gắn chú thích thuật ngữ vào bài: lần xuất hiện đầu tiên của mỗi thuật ngữ
  const TERMS = glossary.flatMap(([k, v]) => k.split(" (")[0].split(" / ").map((a) => ({ a: a.trim(), v, k })))
    .filter((t) => t.a.length >= 3 && !["Meta", "Run"].includes(t.a)).sort((x, y) => y.a.length - x.a.length);
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function annotateTerms(root) {
    if (!root) return;
    const used = new Set();
    const nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest("code,pre,abbr,a,th,svg,h3") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      let cur = node;
      for (const t of TERMS) {
        if (used.has(t.k) || !cur || !cur.nodeValue) continue;
        const m = new RegExp("(^|[^\\p{L}\\d])(" + reEsc(t.a) + ")(?=[^\\p{L}\\d]|$)", "iu").exec(cur.nodeValue);
        if (!m) continue;
        used.add(t.k);
        const start = m.index + m[1].length, after = cur.splitText(start), rest = after.splitText(m[2].length);
        const ab = document.createElement("abbr");
        ab.className = "term"; ab.tabIndex = 0; ab.dataset.def = `${t.k}: ${t.v}`; ab.textContent = after.nodeValue;
        after.replaceWith(ab);
        cur = rest;
      }
    });
  }

  function bindLesson(id) {
    const l = L(id);
    if (!l) return;
    bindPractice(id);
    annotateTerms(document.getElementById("lessonArticle"));
    const finish = document.getElementById("finishBtn");
    if (finish) finish.onclick = () => {
      const pos = lessonPos(id), seq = seqFor(id), nxt = seq[seq.indexOf(id) + 1];
      setDone(id, true);
      location.hash = (pos.kind === "lane" || pos.kind === "other") && nxt && !isDone(nxt) ? `#/bai/${nxt}` : stepHref(nextStep());
    };
    const undo = document.getElementById("undoBtn");
    if (undo) undo.onclick = () => { setDone(id, false); route(true); };
    document.getElementById("markBtn").onclick = () => {
      state.marks = state.marks.includes(id) ? state.marks.filter((x) => x !== id) : [...state.marks, id];
      save(); const b = document.getElementById("markBtn"), on = state.marks.includes(id);
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.textContent = on ? "★ Đã đánh dấu ôn" : "☆ Đánh dấu để ôn";
    };
    const nb = document.getElementById("noteBox"), ns = document.getElementById("noteState");
    let nt;
    nb.oninput = () => { ns.textContent = "Đang lưu…"; clearTimeout(nt); nt = setTimeout(() => { if (nb.value.trim()) state.notes[id] = nb.value; else delete state.notes[id]; save(); ns.textContent = "Đã lưu"; }, 400); };

    const tabs = [...document.querySelectorAll("#secTabs button")];
    tabs.forEach((b) => b.onclick = () => {
      const el = document.getElementById(b.dataset.jump);
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 120, behavior: "smooth" });
    });
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) tabs.forEach((b) => b.classList.toggle("on", b.dataset.jump === e.target.id));
      }), { rootMargin: "-130px 0px -60% 0px" });
      SECTIONS.forEach(([sid]) => io.observe(document.getElementById(sid)));
    }

    const saved = state.quiz[id] || {};
    const score = () => {
      const ans = state.quiz[id] || {};
      if (Object.keys(ans).length < l.quiz.length) return;
      const right = l.quiz.filter((q, i) => ans[i] === q.a).length;
      const el = document.getElementById("quizScore");
      el.hidden = false;
      el.className = "quiz-score " + (right === l.quiz.length ? "good" : "");
      el.innerHTML = right === l.quiz.length ? `Đúng ${right}/${l.quiz.length}. Bạn đã nắm bài này.` : `Đúng ${right}/${l.quiz.length}. Nên đọc lại phần Lý thuyết trước khi học tiếp.`;
    };
    document.querySelectorAll(".quiz-q").forEach((el) => {
      const qi = +el.dataset.q, q = l.quiz[qi];
      const show = (choice) => {
        el.querySelectorAll(".opt").forEach((b) => {
          const oi = +b.dataset.o;
          b.disabled = true;
          if (oi === q.a) b.classList.add("right");
          else if (oi === choice) b.classList.add("wrong");
        });
        const ex = el.querySelector(".explain");
        ex.hidden = false;
        ex.innerHTML = `<b>${choice === q.a ? "Chính xác." : "Chưa đúng."}</b> ${esc(q.e)}`;
      };
      if (saved[qi] !== undefined) show(saved[qi]);
      el.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
        state.quiz[id] = Object.assign({}, state.quiz[id], { [qi]: +b.dataset.o });
        save(); show(+b.dataset.o); score();
      });
    });
    score();
  }

  // ═════════ Bài thi ═════════
  let attempt = null; // { key, qs: [{ lid, qi, order }], ans: {}, submitted }
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  function newAttempt(key) {
    const pool = examPool(key).flatMap((lid) => L(lid).quiz.map((q, qi) => ({ lid, qi })));
    const qs = shuffle(pool).slice(0, EXAM_MAX).map((x) => ({ ...x, order: shuffle(L(x.lid).quiz[x.qi].o.map((_, i) => i)) }));
    attempt = { key, qs, ans: {}, submitted: false };
  }
  function pageExam(key) {
    if (!examPool(key).length) return pageNotFound();
    const e = state.exams[key], ready = examReady(key), passed = examPassed(key);
    const n = Math.min(EXAM_MAX, examPool(key).length * 2);
    const inAttempt = attempt && attempt.key === key;
    const head = `<div class="crumbs"><a href="#/lo-trinh">Lộ trình</a> › Bài thi</div><h1>${esc(examTitle(key))}</h1>`;
    if (!inAttempt) {
      return `<div class="wrap">${head}
        <div class="exam-intro">
          <div class="exam-facts"><div><b>${n}</b><span>câu hỏi</span></div><div><b>${EXAM_PASS * 100}%</b><span>để đạt</span></div><div><b>${e ? e.best + "%" : "—"}</b><span>điểm cao nhất</span></div><div><b>${e ? e.attempts : 0}</b><span>lần đã làm</span></div></div>
          <p>Câu hỏi lấy ngẫu nhiên từ các bài ${key.startsWith("track") ? "phần A và B của ngành" : "trong giai đoạn"}, thứ tự đáp án được xáo lại. Không giới hạn thời gian. Có thể làm lại nhiều lần; web lưu điểm cao nhất.</p>
          ${!ready && !passed ? `<div class="note">Bạn còn <b>${examPool(key).filter((x) => !isDone(x)).length}</b> bài chưa hoàn thành trong phạm vi bài thi. Vẫn có thể thi thử, nhưng nên học xong trước.</div>` : ""}
          <div class="btn-row"><button class="btn" id="startExam">${e ? "Làm lại bài thi" : "Bắt đầu làm bài"}</button><a class="btn ghost" href="#/lo-trinh">Về lộ trình</a></div>
        </div>
        ${passed ? certificate(key) : ""}
      </div>`;
    }
    const a = attempt, answered = Object.keys(a.ans).length;
    let right = 0;
    const qsHtml = a.qs.map((x, i) => {
      const q = L(x.lid).quiz[x.qi], my = a.ans[i];
      if (a.submitted && my === q.a) right++;
      return `<div class="quiz-q exam-q ${a.submitted ? (my === q.a ? "ok" : "no") : ""}" data-i="${i}">
        <p>${i + 1}. ${esc(q.q)} <small class="muted">· ${esc(L(x.lid).title)}</small></p>
        <div class="opts">${x.order.map((oi, k) => `<button class="opt ${!a.submitted && my === oi ? "picked" : ""} ${a.submitted && oi === q.a ? "right" : ""} ${a.submitted && my === oi && oi !== q.a ? "wrong" : ""}" data-o="${oi}" ${a.submitted ? "disabled" : ""}><span class="opt-key">${"ABCD"[k]}</span>${esc(q.o[oi])}</button>`).join("")}</div>
        ${a.submitted ? `<div class="explain"><b>${my === q.a ? "Đúng." : "Sai."}</b> ${esc(q.e)} <a href="#/bai/${x.lid}">Xem lại bài →</a></div>` : ""}
      </div>`;
    }).join("");
    const pctScore = a.submitted ? Math.round((right / a.qs.length) * 100) : 0;
    const ok = pctScore >= EXAM_PASS * 100;
    return `<div class="wrap">${head}
      ${a.submitted ? `<div class="exam-result ${ok ? "pass" : "fail"}"><b>${pctScore}%</b><div><strong>${ok ? "Đạt! " : "Chưa đạt. "}</strong>Đúng ${right}/${a.qs.length} câu. ${ok ? "Bạn có thể đi tiếp." : `Cần ${EXAM_PASS * 100}%. Xem lại các câu sai bên dưới rồi làm lại.`}</div>
        <div class="btn-row">${ok ? `<a class="btn" href="${stepHref(nextStep())}">Tiếp tục: ${esc(stepTitle(nextStep()))} →</a>` : ""}<button class="btn ghost" id="retryExam">Làm lại</button></div></div>`
      : `<div class="fit-progress"><span>Đã trả lời ${answered}/${a.qs.length}</span>${progressBar(answered, a.qs.length, "thin")}</div>`}
      <div class="box">${qsHtml}</div>
      ${a.submitted ? (ok ? certificate(key) : "") : `<div class="btn-row" style="margin-top:16px"><button class="btn" id="submitExam" ${answered < a.qs.length ? "disabled" : ""}>Nộp bài</button><span class="muted small">${answered < a.qs.length ? `Còn ${a.qs.length - answered} câu chưa trả lời` : "Đã trả lời đủ"}</span></div>`}
    </div>`;
  }
  function certificate(key) {
    const e = state.exams[key];
    return `<div class="cert-wrap section"><h2>Chứng nhận hoàn thành</h2>
      <label class="field" style="max-width:360px"><span>Tên hiển thị trên chứng nhận</span><input id="certName" class="filter" style="margin:0" value="${esc(state.name)}" placeholder="Tên của bạn"></label>
      <div class="cert" id="cert">
        <div class="cert-eyebrow">Học Game Design · Chứng nhận tự học</div>
        <div class="cert-name" id="certNameOut">${esc(state.name || "Tên của bạn")}</div>
        <div class="cert-text">đã hoàn thành <b>${esc(examTitle(key).replace("Bài thi tốt nghiệp · ", "chuyên ngành ").replace("Bài thi ", ""))}</b> với điểm thi ${e.best}%</div>
        <div class="cert-date">Ngày đạt: ${new Date(e.passedAt).toLocaleDateString("vi-VN")}</div>
        <div class="cert-note">Chứng nhận tự đánh giá trên trang học, không phải văn bằng.</div>
      </div>
      ${EMBED ? `<p class="muted small" style="margin-top:10px">Chụp màn hình khung chứng nhận để lưu lại.</p>` : `<div class="btn-row" style="margin-top:12px"><button class="btn ghost" id="printCert">In / lưu PDF</button></div>`}</div>`;
  }
  function bindExam(key) {
    const start = document.getElementById("startExam");
    if (start) start.onclick = () => { newAttempt(key); route(true); window.scrollTo(0, 0); };
    const retry = document.getElementById("retryExam");
    if (retry) retry.onclick = () => { newAttempt(key); route(true); window.scrollTo(0, 0); };
    if (attempt && attempt.key === key && !attempt.submitted) {
      app.querySelectorAll(".exam-q").forEach((el) => el.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
        attempt.ans[+el.dataset.i] = +b.dataset.o;
        const y = scrollY; route(true); window.scrollTo(0, y);
      }));
      const sub = document.getElementById("submitExam");
      if (sub) sub.onclick = () => {
        attempt.submitted = true;
        const right = attempt.qs.filter((x, i) => attempt.ans[i] === L(x.lid).quiz[x.qi].a).length;
        const p = Math.round((right / attempt.qs.length) * 100), prev = state.exams[key] || { best: 0, attempts: 0 };
        state.exams[key] = { best: Math.max(prev.best, p), attempts: prev.attempts + 1, passed: prev.passed || p >= EXAM_PASS * 100, passedAt: prev.passedAt || (p >= EXAM_PASS * 100 ? Date.now() : null), last: p };
        save(); route(true); window.scrollTo(0, 0);
      };
    }
    const cn = document.getElementById("certName");
    if (cn) cn.oninput = () => { state.name = cn.value; save(); document.getElementById("certNameOut").textContent = cn.value || "Tên của bạn"; };
    const pc = document.getElementById("printCert");
    if (pc) pc.onclick = () => window.print();
  }

  // ═════════ Ôn tập & ghi chú ═════════
  function pageReview() {
    const due = reviewDue(), upcoming = state.done.filter((id) => L(id) && state.review[id] && state.review[id].due > Date.now());
    const nextDue = upcoming.map((id) => state.review[id].due).sort((a, b) => a - b)[0];
    const notes = Object.keys(state.notes).filter((id) => L(id));
    return `<div class="wrap">
      <div class="eyebrow">Ôn tập & ghi chú</div>
      <h1>Ôn lại để nhớ lâu</h1>
      <p class="lead muted">Bài đã học quay lại sau 1 ngày, rồi 3, 9, 27 ngày nếu bạn nhớ tốt. Trước khi xem ý chính, hãy tự nhớ lại trong đầu.</p>
      <section class="section" style="margin-top:20px"><h2>Đến hạn ôn (${due.length})</h2>
        ${due.length ? `<div class="review-list">${due.map((id) => { const l = L(id); return `
          <div class="review-card" data-id="${id}">
            <div class="review-top"><b>${esc(l.title)}</b><a class="small" href="#/bai/${id}">Mở bài</a></div>
            <p class="muted small">Nhớ lại 3 ý chính của bài này, rồi bấm “Hiện ý chính” để so.</p>
            <button class="btn ghost sm" data-reveal>Hiện ý chính</button>
            <div class="review-keys" hidden>${ul(l.takeaways)}
              <div class="btn-row"><button class="btn sm" data-good>Nhớ tốt</button><button class="btn ghost sm" data-again>Cần ôn lại</button></div></div>
          </div>`; }).join("")}</div>`
        : `<div class="note">Không có bài nào đến hạn.${nextDue ? ` Lần ôn tiếp theo: ${new Date(nextDue).toLocaleDateString("vi-VN")}.` : state.done.length ? "" : " Học xong bài đầu tiên để bắt đầu lịch ôn."}</div>`}
      </section>
      <section class="section"><h2>Bài đã đánh dấu (${state.marks.filter(L).length})</h2>
        ${state.marks.filter(L).length ? `<div class="rows">${state.marks.filter(L).map((id, i) => lessonRow(id, i + 1)).join("")}</div>` : `<p class="muted">Bấm “☆ Đánh dấu để ôn” ở đầu mỗi bài để lưu vào đây.</p>`}
      </section>
      <section class="section"><h2>Ghi chú của tôi (${notes.length})</h2>
        ${notes.length ? `<div class="btn-row" style="margin-bottom:10px"><button class="btn ghost sm" id="exportNotes">Tải toàn bộ ghi chú (.md)</button></div>
          <div class="notes-list">${notes.map((id) => `<a class="note-card" href="#/bai/${id}"><b>${esc(L(id).title)}</b><p>${esc(state.notes[id]).replace(/\n/g, "<br>")}</p></a>`).join("")}</div>`
        : `<p class="muted">Mỗi bài có ô “Ghi chú của tôi” ở cuối. Ghi chú sẽ hiện ở đây.</p>`}
      </section>
    </div>`;
  }
  function bindReview() {
    app.querySelectorAll(".review-card").forEach((c) => {
      const id = c.dataset.id;
      c.querySelector("[data-reveal]").onclick = (e) => { e.target.hidden = true; c.querySelector(".review-keys").hidden = false; };
      const rate = (good) => {
        const r = state.review[id] || { iv: 1 };
        const iv = good ? Math.min(90, r.iv === 1 && !r.seen ? 3 : r.iv * 3) : 1;
        state.review[id] = { iv, due: Date.now() + iv * DAY, seen: true };
        save(); c.classList.add("rated"); c.innerHTML = `<b>${esc(L(id).title)}</b> <span class="muted small">· ôn lại sau ${iv} ngày</span>`;
        renderSidebar("review");
      };
      c.querySelector("[data-good]").onclick = () => rate(true);
      c.querySelector("[data-again]").onclick = () => rate(false);
    });
    const ex = document.getElementById("exportNotes");
    if (ex) ex.onclick = () => download(V("ghi-chu-game-design.md", "game-design-notes.md"), Object.keys(state.notes).filter(L).map((id) => `## ${L(id).title}\n\n${state.notes[id]}\n`).join("\n"));
  }

  // ═════════ Sao lưu tiến độ ═════════
  function pageBackup() {
    const nWork = Object.keys(state.work).filter((id) => practiceInfo(id) && practiceInfo(id).filled).length;
    return `<div class="wrap">
      <div class="eyebrow">Sao lưu tiến độ</div>
      <h1>Giữ tiến độ an toàn</h1>
      <div class="store-box ${sync.mode}">
        <b>${sync.mode === "cloud" ? "☁ Đang lưu vào tài khoản claude.ai của bạn" : sync.mode === "desktop" ? "💾 Đang lưu vào file trên máy" : "Đang lưu trên máy của bạn (trình duyệt này)"}</b>
        <p>${sync.mode === "cloud" ? "Mỗi thay đổi tự lưu vào kho dữ liệu riêng của tài khoản bạn trên trang này. Người khác mở trang không xem được dữ liệu của bạn. Mở trang trên máy khác (cùng tài khoản) là thấy tiến độ."
          : sync.mode === "desktop" ? `Mỗi thay đổi tự ghi vào file <code>${esc(DESKTOP.dataPath || "")}</code> (kèm bản trước đó <code>.bak</code>). Gỡ app hay cập nhật app không xoá file này.`
          : `Dữ liệu nằm trong trình duyệt bạn đang dùng trên máy này, không gửi đi đâu. Dùng trình duyệt khác, cửa sổ ẩn danh, xoá dữ liệu duyệt web hoặc đổi máy thì sẽ không thấy. ${HAS_CLAUDE ? "Trang không lưu được vào tài khoản của bạn (ví dụ bạn được chia sẻ ở quyền chỉ xem); muốn lưu vào tài khoản, nhờ người chia sẻ cấp quyền Contributor. " : ""}Hãy tải bản sao lưu định kỳ để chuyển sang máy khác hoặc phòng mất dữ liệu.`}</p>
        <p class="muted small">Trạng thái: <span>${esc(sync.text)}</span></p>
        ${sync.mode === "desktop" ? '<button class="btn ghost sm" id="openDataDir">Mở thư mục dữ liệu</button>' : ""}
        ${EXE_URL && sync.mode === "local" ? `<p class="small">Muốn lưu ra file trên máy? <a href="${EXE_URL}">Tải app Windows</a>, rồi dùng file sao lưu để chuyển tiến độ sang app.</p>` : ""}
      </div>
      <p class="muted">File sao lưu dùng để chuyển dữ liệu giữa bản online, app máy tính và trình duyệt, hoặc để giữ một bản dự phòng.</p>
      <div class="exam-facts" style="margin:20px 0"><div><b>${state.done.length}</b><span>bài đã xong</span></div><div><b>${nWork}</b><span>bài làm đã viết</span></div><div><b>${Object.keys(state.exams).length}</b><span>bài thi đã làm</span></div><div><b>${Object.keys(state.notes).length}</b><span>ghi chú</span></div></div>
      <div class="backup-grid">
        <div class="box"><h3>Tải bản sao lưu</h3><p class="muted small">Một file .json chứa toàn bộ tiến độ, bài làm, ghi chú, điểm thi, bài thử thiết kế.${state.lastBackup ? ` Lần sao lưu gần nhất: ${new Date(state.lastBackup).toLocaleString("vi-VN")}.` : " Bạn chưa sao lưu lần nào."}</p><button class="btn" id="doExport">Tải file sao lưu</button></div>
        <div class="box"><h3>Khôi phục</h3><p class="muted small">Chọn file sao lưu đã tải, hoặc dán nội dung của nó vào ô dưới. Tiến độ hiện tại trên trình duyệt này sẽ được thay thế.</p>
          <label class="btn ghost file-btn">Chọn file .json<input type="file" id="doImport" accept="application/json,.json" hidden></label>
          <textarea id="pasteBackup" class="paste-box" rows="3" placeholder='Hoặc dán nội dung bắt đầu bằng {"app":"hoc-game-design"…'></textarea>
          <button class="btn ghost sm" id="doPaste">Khôi phục từ nội dung đã dán</button>
          <p class="small" id="importMsg"></p></div>
        <div class="box danger"><h3>Xoá toàn bộ tiến độ</h3><p class="muted small">Đưa web về trạng thái ban đầu. Không thể hoàn tác; hãy tải bản sao lưu trước.</p><button class="btn ghost" id="doReset">Xoá tiến độ…</button></div>
      </div>
      <p class="muted small" style="margin-top:18px">Chuyển sang máy khác: tải file ở máy cũ → mở web ở máy mới → Khôi phục từ file.</p>
    </div>`;
  }
  function bindBackup() {
    const od = document.getElementById("openDataDir");
    if (od) od.onclick = () => window.chrome.webview.postMessage({ type: "openDataFolder" });
    document.getElementById("doExport").onclick = () => {
      state.lastBackup = Date.now(); save();
      download(`hoc-game-design-sao-luu-${today()}.json`, JSON.stringify({ app: "hoc-game-design", version: 3, exportedAt: new Date().toISOString(), state }, null, 1), "application/json");
      route(true);
    };
    const msg = document.getElementById("importMsg");
    const restore = async (text) => {
      let data;
      try {
        data = JSON.parse(text);
        if (data.app !== "hoc-game-design" || !data.state || !Array.isArray(data.state.done)) throw new Error("bad");
      } catch (err) { msg.textContent = "Nội dung không hợp lệ: không phải bản sao lưu của web này."; return; }
      const ok = await confirmBox("Khôi phục bản sao lưu?", `Bản sao lưu ngày ${new Date(data.exportedAt).toLocaleString("vi-VN")}, ${data.state.done.length} bài đã xong. Tiến độ hiện tại trên trình duyệt này sẽ bị thay thế.`, "Khôi phục");
      if (!ok) { msg.textContent = "Đã huỷ."; return; }
      state = Object.assign(DEFAULT_STATE(), data.state); save();
      route(true); document.getElementById("importMsg").textContent = "Đã khôi phục.";
    };
    document.getElementById("doImport").onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => restore(r.result);
      r.readAsText(f);
    };
    document.getElementById("doPaste").onclick = () => {
      const v = document.getElementById("pasteBackup").value.trim();
      if (!v) { msg.textContent = "Hãy dán nội dung bản sao lưu vào ô trước."; return; }
      restore(v);
    };
    document.getElementById("doReset").onclick = async () => {
      if (!(await confirmBox("Xoá toàn bộ tiến độ?", "Xoá tiến độ, bài làm, ghi chú, điểm thi và bài thử trên trình duyệt này. Không thể hoàn tác; hãy tải bản sao lưu trước.", "Xoá tất cả"))) return;
      state = DEFAULT_STATE(); save(); attempt = null; location.hash = "#/";
    };
  }

  // ═════════ Chuẩn bị đi làm & bài thử thiết kế ═════════
  const TESTS = G.designTests || [];
  const testState = (id) => state.tests[id] || null;
  function testStatus(id) { const s = testState(id); return !s ? "new" : s.submittedAt ? "done" : "doing"; }
  function pageCareer() {
    const d = laneDef("career");
    return `<div class="wrap wide">
      <div class="eyebrow">Chuẩn bị đi làm</div>
      <h1>Từ học viên thành ứng viên</h1>
      <p class="lead muted">Bốn bài về portfolio, CV, phỏng vấn, tìm việc; sáu đề bài thử thiết kế có hẹn giờ để luyện như thật.</p>
      ${laneSection(d, false)}
      <section class="section"><div class="section-head"><h2>Đề luyện bài thử thiết kế</h2><a href="#/bai/cr4">Cách làm bài thử →</a></div>
        <p class="muted">Bấm vào đề, đọc yêu cầu, rồi bấm bắt đầu tính giờ. Bài làm tự lưu. Nộp xong thì tự chấm theo thang điểm của đề.</p>
        <div class="grid">${TESTS.map((t) => { const st = testStatus(t.id), s = testState(t.id); return `
          <a class="card test-card st-${st}" href="#/bai-thu/${t.id}">
            <div class="card-top"><span class="pill">${esc(t.area)}</span>${st === "done" ? `<span class="pill pill-ok">Đã nộp · ${s.score != null ? s.score + "/" + t.rubric.length * 2 : "chưa chấm"}</span>` : st === "doing" ? '<span class="pill pill-accent">Đang làm</span>' : ""}</div>
            <h4>${esc(t.title)}</h4><p>${esc(t.brief.slice(0, 120))}…</p><small class="muted">⏱ ${t.minutes} phút · ${t.deliver.length} phần cần nộp</small></a>`; }).join("")}</div>
      </section>
      <section class="section"><div class="section-head"><h2>Dùng ngay</h2></div>
        <div class="grid">
          <a class="card" href="#/mau-tai-lieu"><span class="code-chip">⇩</span><h4>Mẫu tài liệu</h4><p>GDD, GPD, đặc tả cơ chế, case study, kế hoạch playtest, bảng cân bằng.</p></a>
          <a class="card" href="#/bai-lam"><span class="code-chip">✎</span><h4>Bài làm của tôi</h4><p>Tải toàn bộ bài thực hành làm nguyên liệu cho portfolio.</p></a>
          ${myTrack() ? `<a class="card" href="#/lo-trinh#stage-5"><span class="code-chip">${myTrack().code}</span><h4>Portfolio ${esc(myTrack().name)}</h4><p>Danh sách sản phẩm portfolio của ngành bạn đang học.</p></a>` : ""}
        </div>
      </section>
    </div>`;
  }
  let timerHandle = null;
  function pageTest(id) {
    const t = TESTS.find((x) => x.id === id);
    if (!t) return pageNotFound();
    const s = testState(id);
    const rub = s && s.rub ? s.rub : {};
    return `<div class="wrap">
      <div class="crumbs"><a href="#/di-lam">Chuẩn bị đi làm</a> › Bài thử thiết kế</div>
      <h1>${esc(t.title)}</h1>
      <div class="lesson-meta"><span class="pill">${esc(t.area)}</span><span class="pill">⏱ ${t.minutes} phút</span>${s && s.submittedAt ? '<span class="pill pill-ok">Đã nộp</span>' : ""}</div>
      <div class="box exercise"><b>Đề bài</b><p style="margin:6px 0 0">${esc(t.brief)}</p></div>
      <div class="two-col section" style="margin-top:16px">
        <div class="box"><h3>Cần nộp</h3>${ul(t.deliver)}</div>
        <div class="box"><h3>Thang điểm (mỗi tiêu chí 0–2)</h3>${ul(t.rubric)}</div>
      </div>
      ${!s ? `<div class="section"><div class="btn-row"><button class="btn" id="startTest">Bắt đầu tính giờ (${t.minutes} phút)</button><a class="btn ghost" href="#/bai/cr4">Đọc cách làm bài thử trước</a></div>
          <p class="muted small">Đồng hồ vẫn chạy khi bạn đóng trang. Hết giờ vẫn viết tiếp được, nhưng web ghi lại thời gian quá giờ.</p></div>`
      : `<div class="section">
          <div class="timer" id="timer"></div>
          <label class="field"><span>Bài làm của bạn (có thể dán link tài liệu, hình ảnh)</span>
            <textarea id="testAnswer" rows="18" ${s.submittedAt ? "" : ""} placeholder="Trang tóm tắt → ${esc(t.deliver.join(" → "))}">${esc(s.answer || "")}</textarea></label>
          <div class="work-bar"><span class="muted small" id="testSave">${s.answer ? "Đã lưu" : "Tự lưu khi gõ"}</span>
            <div class="btn-row">${s.submittedAt ? "" : '<button class="btn" id="submitTest">Nộp bài</button>'}<button class="btn ghost sm" id="exportTest">Tải bài (.md)</button><button class="btn ghost sm" id="resetTest">Làm lại đề</button></div></div>
          ${s.submittedAt ? `<div class="box section"><h3>Tự chấm</h3><p class="muted small">Đọc lại bài như người chấm. 0 = chưa có, 1 = có nhưng chưa tốt, 2 = tốt. Nên nhờ thêm một người khác chấm cùng thang này.</p>
            ${t.rubric.map((r, i) => `<div class="rub-row"><span>${esc(r)}</span><div class="choice-chips">${[0, 1, 2].map((v) => `<button class="chip ${rub[i] === v ? "on" : ""}" data-rub="${i}" data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}
            <div class="quiz-score ${s.score != null && s.score >= t.rubric.length * 1.5 ? "good" : ""}">${s.score != null ? `Tổng: ${s.score}/${t.rubric.length * 2}${s.score >= t.rubric.length * 1.5 ? " · bài tốt, có thể đưa vào portfolio" : ""}` : "Chấm đủ các tiêu chí để xem tổng điểm"}</div></div>` : ""}
        </div>`}
    </div>`;
  }
  function fmtTime(ms) { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ":" : ""}${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }
  function bindTest(id) {
    const t = TESTS.find((x) => x.id === id);
    if (!t) return;
    const st = document.getElementById("startTest");
    if (st) st.onclick = () => { state.tests[id] = { startedAt: Date.now(), answer: "" }; save(); route(true); };
    const s = testState(id);
    if (!s) return;
    const timer = document.getElementById("timer");
    const tick = () => {
      const end = s.submittedAt || Date.now(), used = end - s.startedAt, left = t.minutes * 60000 - used;
      timer.className = "timer " + (s.submittedAt ? "done" : left < 0 ? "over" : left < 10 * 60000 ? "low" : "");
      timer.innerHTML = s.submittedAt
        ? `<b>Đã nộp</b> sau ${fmtTime(used)}${used > t.minutes * 60000 ? ` · quá giờ ${fmtTime(used - t.minutes * 60000)}` : " · trong thời gian cho phép"}`
        : left >= 0 ? `<span>Còn lại</span><b>${fmtTime(left)}</b>` : `<span>Quá giờ</span><b>+${fmtTime(-left)}</b>`;
    };
    tick();
    if (!s.submittedAt) timerHandle = setInterval(tick, 1000);
    const ta = document.getElementById("testAnswer"), sv = document.getElementById("testSave");
    let tt;
    ta.oninput = () => { sv.textContent = "Đang lưu…"; clearTimeout(tt); tt = setTimeout(() => { s.answer = ta.value; save(); sv.textContent = "Đã lưu"; }, 400); };
    const sub = document.getElementById("submitTest");
    if (sub) sub.onclick = async () => {
      if (!ta.value.trim()) { sv.textContent = "Bài làm đang trống."; return; }
      if (!(await confirmBox("Nộp bài?", "Sau khi nộp, đồng hồ dừng và bạn chuyển sang tự chấm theo thang điểm.", "Nộp bài"))) return;
      s.answer = ta.value; s.submittedAt = Date.now(); save(); route(true);
    };
    document.getElementById("exportTest").onclick = () => download(V(`bai-thu-${id}.md`, `design-test-${id}.md`), `# ${V("Bài thử", "Design test")}: ${t.title}\n\n## ${V("Đề bài", "Brief")}\n${t.brief}\n\n## ${V("Cần nộp", "Deliverables")}\n${t.deliver.map((x) => "- " + x).join("\n")}\n\n## ${V("Bài làm", "Answer")}\n${s.answer || ta.value}\n\n## ${V("Tự chấm", "Self-grading")}\n${t.rubric.map((r, i) => `- ${r}: ${s.rub && s.rub[i] != null ? s.rub[i] + "/2" : V("chưa chấm", "not graded")}`).join("\n")}\n`);
    document.getElementById("resetTest").onclick = async () => {
      if (!(await confirmBox("Làm lại đề?", "Bài làm và điểm tự chấm của đề này sẽ bị xoá, đồng hồ tính lại từ đầu.", "Làm lại"))) return;
      delete state.tests[id]; save(); route(true);
    };
    app.querySelectorAll("[data-rub]").forEach((b) => b.onclick = () => {
      s.rub = Object.assign({}, s.rub, { [b.dataset.rub]: +b.dataset.v });
      s.score = Object.keys(s.rub).length === t.rubric.length ? Object.values(s.rub).reduce((a, c) => a + c, 0) : null;
      save(); const y = scrollY; route(true); window.scrollTo(0, y);
    });
  }

  // ═════════ Mẫu tài liệu ═════════
  const TEMPLATES = [
    ["gdd-mau.md", "Mẫu GDD", "Khung 12 phần cho Game Design Document, có quy ước phải / nên / có thể và lịch sử thay đổi.", "sk5", "gdd-template.md", "GDD template", "A 12-section Game Design Document frame, with must / should / may conventions and a change history."],
    ["gpd-mau.md", "Mẫu GPD (pitch)", "Tài liệu pitch 1–3 trang: logline, fantasy, core loop, điểm khác biệt, phạm vi, rủi ro.", "sk3", "gpd-template.md", "GPD (pitch) template", "A 1–3 page pitch document: logline, fantasy, core loop, hooks, scope, risks."],
    ["dac-ta-co-che-mau.md", "Mẫu đặc tả cơ chế", "Khung 8 phần dùng trong Xưởng viết cơ chế.", "w2", "mechanic-spec-template.md", "Mechanic spec template", "The 8-part frame used in the Mechanics workshop."],
    ["case-study-mau.md", "Mẫu case study portfolio", "Bối cảnh → vấn đề → quá trình → quyết định và kết quả → bài học.", "cr1", "case-study-template.md", "Portfolio case study template", "Context → problem → process → decision and result → lessons."],
    ["ke-hoach-playtest-mau.md", "Mẫu kế hoạch playtest", "Câu hỏi nghiên cứu, nhiệm vụ, sự kiện cần ghi, câu phỏng vấn, tiêu chí thành công.", "l17", "playtest-plan-template.md", "Playtest plan template", "Research questions, tasks, events to record, interview questions, success criteria."],
    ["bang-can-bang-mau.csv", "Bảng cân bằng (cost curve)", "Mở bằng Excel / Google Sheets. Đổi trọng số ở dòng 2, cột Chênh tự tính.", "l10", "balance-sheet-template.csv", "Balance sheet (cost curve)", "Open it in Excel / Google Sheets. Change the weights in row 2; the Diff column calculates itself."]
  ].map(([f, n, d, lid, ef, en, ed]) => (window.GD_LANG === "en" ? ["en/" + ef, en, ed, lid] : [f, n, d, lid]));
  function pageTemplates() {
    return `<div class="wrap">
      <div class="eyebrow">Mẫu tài liệu</div>
      <h1>Tải về và dùng ngay</h1>
      <p class="lead muted">File Markdown (.md) mở được bằng mọi trình soạn thảo, Notion, Obsidian, GitHub; file .csv mở bằng Excel hoặc Google Sheets.</p>
      <div class="grid section" style="margin-top:20px">${TEMPLATES.map(([f, n, d, lid]) => `
        <div class="card tpl-card"><span class="code-chip">${f.endsWith(".csv") ? "▦" : "¶"}</span><h4>${n}</h4><p>${d}</p>
          <div class="btn-row" style="margin-top:8px">${EMBED || DESKTOP ? `<button class="btn sm" data-tpl-dl="${f}">Tải ${f.split(".").pop().toUpperCase()}</button>` : `<a class="btn sm" href="templates/${f}" download="${f.split("/").pop()}">Tải ${f.split(".").pop().toUpperCase()}</a>`}<button class="btn ghost sm" data-tpl="${f}">Xem & sao chép</button>${L(lid) ? `<a class="btn ghost sm" href="#/bai/${lid}">Bài liên quan</a>` : ""}</div></div>`).join("")}</div>
    </div>`;
  }
  async function templateText(f) {
    if (window.GD_TEMPLATES && window.GD_TEMPLATES[f]) return window.GD_TEMPLATES[f];
    const r = await fetch("templates/" + f);
    if (!r.ok) throw new Error(r.status);
    return (await r.text()).replace(/^﻿/, "");
  }
  function bindTemplates() {
    app.querySelectorAll("[data-tpl]").forEach((b) => b.onclick = async () => {
      const f = b.dataset.tpl;
      try { await showText(f, await templateText(f), f.endsWith(".csv") ? "Dán vào một file .csv rồi mở bằng Excel hoặc Google Sheets." : "Dán vào Notion, Google Docs, Obsidian hoặc một file .md."); }
      catch (e) { b.textContent = "Không đọc được mẫu"; }
    });
    app.querySelectorAll("[data-tpl-dl]").forEach((b) => b.onclick = async () => {
      const f = b.dataset.tplDl;
      try { const t = await templateText(f); download(f.split("/").pop(), f.endsWith(".csv") ? "﻿" + t : t, f.endsWith(".csv") ? "text/csv" : "text/markdown"); }
      catch (e) { b.textContent = "Không đọc được mẫu"; }
    });
  }

  // ═════════ Bài làm của tôi ═════════
  function pageWork() {
    const shown = ALL.filter((l) => !l.track || l.track === state.track || practiceInfo(l.id).started);
    const items = shown.map((l) => ({ l, pi: practiceInfo(l.id) }));
    const started = items.filter((x) => x.pi.started), complete = items.filter((x) => x.pi.complete);
    const group = (title, list) => list.length ? `<h3>${title}</h3><div class="rows">${list.map(({ l, pi }, i) => `
        <a class="row ${pi.complete ? "row-done" : ""}" href="#/bai/${l.id}#s-ex" style="--tc:${tierColor(l.tier)}">
          <span class="row-mark">${pi.complete ? "✓" : i + 1}</span>
          <span class="row-body"><b>${esc(l.title)}</b><small>${esc(PR(l.id).ex.title)}${PR(l.id).lab ? " · có công cụ tương tác" : ""}</small></span>
          <span class="row-side"><small>${pi.guided ? `Dẫn dắt ${pi.answered}/${pi.total} · đúng ${pi.right}` : `${pi.filled}/${pi.fields} ô · ${pi.checked}/${pi.criteria} tiêu chí`}</small></span></a>`).join("")}</div>` : "";
    const testsDone = TESTS.filter((t) => testState(t.id));
    return `<div class="wrap">
      <div class="eyebrow">Bài làm của tôi</div>
      <h1>Sổ thực hành</h1>
      <p class="lead muted">Mọi bài thực hành bạn đã viết, ở cùng một chỗ. Đây cũng là nguyên liệu cho portfolio.</p>
      <div class="path-summary"><div><b>${complete.length}/${items.length}</b> bài thực hành đạt đủ tiêu chí · ${started.length} bài đã bắt đầu</div>${progressBar(complete.length, items.length)}</div>
      <div class="btn-row" style="margin-bottom:10px"><button class="btn" id="exportAll" ${started.length ? "" : "disabled"}>Tải toàn bộ bài làm (.md)</button></div>
      ${testsDone.length ? `<h3>Bài thử thiết kế</h3><div class="rows">${testsDone.map((t, i) => `<a class="row ${testStatus(t.id) === "done" ? "row-done" : ""}" href="#/bai-thu/${t.id}"><span class="row-mark">${testStatus(t.id) === "done" ? "✓" : i + 1}</span><span class="row-body"><b>${esc(t.title)}</b><small>${esc(t.area)}</small></span><span class="row-side"><small>${testStatus(t.id) === "done" ? "Đã nộp" : "Đang làm"}</small></span></a>`).join("")}</div>` : ""}
      ${group("Lộ trình chính", items.filter((x) => !x.l.track && !x.l.lane))}
      ${LANE_DEFS.map((d) => group(d.name, items.filter((x) => x.l.lane === d.id))).join("")}
      ${tracks.map((t) => group(`Chuyên sâu · ${esc(t.name)}`, items.filter((x) => x.l.track === t.id))).join("")}
    </div>`;
  }

  // ═════════ Chọn hướng ═════════
  function fitResults() {
    const score = {};
    tracks.forEach((t) => (score[t.id] = 0));
    Object.entries(state.fit).forEach(([qi, oi]) => fitQuiz[qi].o[oi][1].forEach((tid) => score[tid]++));
    return tracks.map((t) => ({ t, s: score[t.id] })).sort((a, b) => b.s - a.s).slice(0, 3);
  }
  function pageChoose() {
    const answered = Object.keys(state.fit).length, total = fitQuiz.length, complete = answered === total;
    return `<div class="wrap">
      <div class="eyebrow">Giai đoạn 3 · Chọn hướng đi</div>
      <h1>Bạn hợp với ngách nào?</h1>
      <p class="lead muted">Trả lời theo cảm nhận thật. Kết quả chỉ là gợi ý; bạn luôn có thể đổi hướng sau.</p>
      ${myTrack() ? `<div class="note">Hướng hiện tại: <b>${esc(myTrack().name)}</b> (${trackStatus(myTrack()).toLowerCase()}). Đổi sang ngành khác <b>không mất tiến độ</b>: mỗi ngành lưu riêng bài đã học, bài thi và dự án, quay lại là tiếp tục đúng chỗ.</div>` : ""}
      ${tracks.some((t) => trackProgress(t).started) ? `<section class="section" style="margin-top:24px"><h2>Các ngành bạn đã học</h2>
        <div class="my-tracks">${tracks.filter((t) => trackProgress(t).started || state.track === t.id).map((t) => { const p = trackProgress(t); return `
          <div class="my-track ${state.track === t.id ? "is-mine" : ""} ${p.complete ? "is-done" : ""}">
            <span class="code-chip">${p.complete ? "✓" : t.code}</span>
            <div class="my-track-body"><b>${esc(t.name)}</b><small>${trackStatus(t)} · ${p.ld}/${p.lt} bài · thi ${p.ex ? "đạt" : "chưa"} · ${p.pd}/${p.pt} dự án</small>${progressBar(p.done, p.total, "thin")}</div>
            ${state.track === t.id ? '<span class="pill pill-accent">Đang học</span>' : `<button class="btn ghost sm" data-pick="${t.id}">${p.complete ? "Ôn lại" : "Học tiếp ngành này"}</button>`}
          </div>`; }).join("")}</div></section>` : ""}
      <div class="fit-progress"><span>Đã trả lời ${answered}/${total}</span>${progressBar(answered, total, "thin")}</div>
      <div class="fit-list">${fitQuiz.map((q, qi) => `
        <fieldset class="fit-q ${state.fit[qi] !== undefined ? "answered" : ""}"><legend><span>${qi + 1}</span>${esc(q.q)}</legend>
          <div class="fit-opts">${q.o.map(([txt], oi) => `<button class="fit-opt ${state.fit[qi] === oi ? "on" : ""}" data-q="${qi}" data-o="${oi}">${esc(txt)}</button>`).join("")}</div>
        </fieldset>`).join("")}</div>
      <section class="section" id="fit-result">
        ${complete ? `<h2>Gợi ý cho bạn</h2><div class="results">${fitResults().map(({ t, s }, i) => `
          <div class="result ${i === 0 ? "top" : ""}">
            <div class="result-head"><span class="code-chip">${t.code}</span><div><b>${esc(t.name)}</b><small>${esc(t.tagline)}</small></div><span class="match">${Math.round((s / total) * 100)}%</span></div>
            <p class="muted small">${esc(t.desc)}</p>
            ${t.id === "lead" ? '<p class="note small">Vai trò dẫn dắt thường cần vài năm kinh nghiệm ở một ngách khác trước. Hãy chọn thêm một ngách để bắt đầu.</p>' : ""}
            <div class="btn-row"><button class="btn sm" data-pick="${t.id}">${state.track === t.id ? "✓ Đang theo hướng này" : "Chọn hướng này"}</button><a class="btn ghost sm" href="#/chuyen-nganh/${t.id}">Xem chi tiết</a></div>
          </div>`).join("")}</div>
          <button class="link-btn" id="fitReset">Làm lại trắc nghiệm</button>`
        : `<div class="note">Trả lời đủ ${total} câu để xem gợi ý.</div>`}
      </section>
      <section class="section">
        <h2>Hoặc chọn trực tiếp</h2>
        ${clusters.map((c) => `<div class="pick-group"><h4>${c.name}</h4><div class="choice-chips">${tracks.filter((t) => t.cluster === c.id).map((t) => { const p = trackProgress(t); return `<button class="chip ${state.track === t.id ? "on" : ""}" data-pick="${t.id}">${p.complete ? "✓ " : ""}${esc(t.name)}${!p.complete && p.started ? ` · ${p.pct}%` : ""}</button>`; }).join("")}</div></div>`).join("")}
      </section>
    </div>`;
  }
  function bindChoose() {
    app.querySelectorAll(".fit-opt").forEach((b) => b.onclick = () => {
      const y = scrollY;
      state.fit[b.dataset.q] = +b.dataset.o; save(); route(true);
      window.scrollTo(0, y);
      if (Object.keys(state.fit).length === fitQuiz.length && +b.dataset.q === fitQuiz.length - 1)
        document.getElementById("fit-result").scrollIntoView({ behavior: "smooth" });
    });
    app.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { setTrack(b.dataset.pick); location.hash = "#/lo-trinh#stage-4"; });
    const r = document.getElementById("fitReset");
    if (r) r.onclick = () => { state.fit = {}; save(); route(true); };
  }

  // ═════════ Chuyên ngành ═════════
  function pageTracks() {
    return `<div class="wrap wide">
      <div class="eyebrow">Chuyên ngành</div>
      <h1>Các ngách của nghề Game Designer</h1>
      <p class="lead muted">Ở studio lớn, “game designer” chia thành nhiều vai trò. Ở studio nhỏ, một người kiêm vài vai. ${tracks.length} chuyên ngành dưới đây được nhóm theo loại công việc.</p>
      <div class="cta-box slim"><span>Chưa chắc chọn ngành nào?</span><a class="btn sm" href="#/chon-huong">Làm trắc nghiệm 2 phút →</a></div>
      ${clusters.map((c) => `<div class="section"><h2>${c.name}</h2><p class="muted">${c.desc}</p>
        <div class="grid">${tracks.filter((t) => t.cluster === c.id).map(trackCard).join("")}</div></div>`).join("")}
    </div>`;
  }
  function pageTrack(id) {
    const t = T(id);
    if (!t) return pageNotFound();
    const cl = clusters.find((c) => c.id === t.cluster), mine = state.track === t.id;
    const base = [...stageLessons(1), ...stageLessons(2)];
    const core = t.lessons.filter((x) => L(x).tier <= 2), p = trackProgress(t);
    return `<div class="wrap">
      <div class="crumbs"><a href="#/chuyen-nganh">Chuyên ngành</a> › ${cl.name}</div>
      <div class="track-head"><span class="code-chip big">${t.code}</span><div><h1>${esc(t.name)}</h1><div class="muted">${esc(t.tagline)}</div></div></div>
      <p class="lead">${esc(t.desc)}</p>
      <div class="track-progress"><div><b>${p.pct}%</b> · ${trackStatus(t)} · ${p.ld}/${p.lt} bài · thi ${p.ex ? "đã đạt" : "chưa đạt"} · ${p.pd}/${p.pt} dự án</div>${progressBar(p.done, p.total)}</div>
      <div class="btn-row">${mine ? `<span class="btn is-ok">✓ Đang học ngành này</span><a class="btn ghost" href="#/lo-trinh#stage-4">Mở lộ trình</a>` : `<button class="btn" id="pickTrack">${p.started ? "Học tiếp ngành này" : "Chọn làm hướng của tôi"}</button>${state.track ? `<span class="muted small">Ngành đang học (${esc(myTrack().name)}) vẫn giữ nguyên tiến độ.</span>` : ""}`}</div>
      ${p.complete ? `<div class="section">${graduationBox(t)}</div>` : ""}
      <div class="section"><h2>Lộ trình đào sâu ngành</h2>
        <p class="muted">Học theo thứ tự. Nền tảng chung chỉ cần học một lần cho mọi ngành.</p>
        <div class="part done-${base.every(isDone) && examPassed("stage-1") && examPassed("stage-2")}">
          <div class="part-head"><span class="part-letter">0</span><div><b>Nền tảng chung (giai đoạn 1–2)</b><small>${base.filter(isDone).length}/${base.length} bài · đọc kỹ với ngành này: ${core.map((x) => `<a href="#/bai/${x}">${esc(L(x).title)}</a>`).join(", ")}</small></div></div>
        </div>
        ${trackParts(t, false)}
        <div class="part">
          <div class="part-head"><span class="part-letter">C</span><div><b>Ngách & portfolio</b><small>Chọn một ngách hẹp và làm các sản phẩm cho hồ sơ xin việc</small></div></div>
          ${projectsBlock(t)}
        </div>
      </div>
      <details class="optional-work section"><summary>Về nghề này: công việc hằng ngày, kỹ năng, thang phát triển, công cụ, sách</summary>
        <div class="two-col">
          <div class="box"><h3>Công việc hằng ngày</h3>${ul(t.daily)}</div>
          <div class="box"><h3>Kỹ năng cốt lõi</h3>${ul(t.skills)}</div>
        </div>
        <h3>Thang phát triển</h3><div class="ladder">${t.levels.map((lv, i) => `<div class="rung"><span class="rung-n">${i + 1}</span><h4>${lv.name}</h4>${ul(lv.items)}</div>`).join("")}</div>
        <div class="two-col" style="margin-top:14px">
          <div class="box"><h3>Công cụ</h3><div class="choice-chips">${t.tools.map((x) => `<span class="pill">${esc(x)}</span>`).join("")}</div>
            ${(() => { const tl = TOOLS.filter((x) => x.for.includes("track:" + t.id)); return tl.length ? `<p class="small" style="margin:10px 0 0">Tải và dùng thử: ${tl.map((x) => extLink(x, esc(x.name))).join(" · ")} · <a href="#/cong-cu">tất cả công cụ</a></p>` : ""; })()}</div>
          <div class="box"><h3>Sách và tài liệu tham khảo</h3>${ul(t.reads)}</div>
        </div>
      </details>
    </div>`;
  }

  // ═════════ Thư viện khóa học ═════════
  const coreTest = (fn) => (l) => !l.track && !l.lane && fn(l.tier);
  const LEVELS = [
    { id: "co-ban", name: "Cơ bản", desc: "Game là gì và tâm lý người chơi", color: "var(--t1)", test: coreTest((t) => t === 1) },
    { id: "trung-cap", name: "Trung cấp", desc: "Prototype, phân tích, cơ chế, tài liệu, cân bằng, màn chơi, UX", color: "var(--t2)", test: coreTest((t) => t === 2) },
    { id: "nang-cao", name: "Nâng cao", desc: "Hệ thống, kinh tế, game feel, live ops, dẫn dắt", color: "var(--t3)", test: coreTest((t) => t >= 3 && t <= 4) },
    { id: "senior", name: "Lên senior", desc: "Sản xuất, làm việc với các bộ phận, thị trường, định giá, bản địa hoá", color: "var(--t5)", test: coreTest((t) => t === 5) },
    { id: "chuyen-nganh", name: "Chuyên ngành", desc: "Bài chuyên sâu riêng của 12 ngành", color: "var(--t4)", test: (l) => !!l.track },
    { id: "thuc-hanh", name: "Thực hành viết cơ chế", desc: "Xưởng 8 bài: nhảy, đỡ đòn, thể lực, chế tạo…", color: "var(--accent)", test: (l) => l.lane === "workshop" },
    { id: "the-loai", name: "Theo thể loại", desc: "31 họ thể loại và các ngách: hành động, bắn súng, kinh dị, giải đố, mô phỏng, chiến thuật, MOBA, MMO…", color: "var(--t3)", test: (l) => l.lane === "genre" },
    { id: "mo-xe", name: "Mổ xẻ game", desc: "Phân tích sâu từng game nổi tiếng", color: "var(--t4)", test: (l) => l.lane === "teardown" },
    { id: "du-an", name: "Dự án tổng kết", desc: "Làm ra game thật: ARPG, giải đố, kinh dị", color: "var(--accent)", test: (l) => l.lane === "capstone" },
    { id: "ky-nang", name: "Kỹ năng nghề", desc: "Git, giao tiếp, thuyết trình, GPD, GDD, AI", color: "var(--t2)", test: (l) => l.lane === "soft" },
    { id: "di-lam", name: "Chuẩn bị đi làm", desc: "Portfolio, CV, phỏng vấn, bài thử thiết kế", color: "var(--t1)", test: (l) => l.lane === "career" }
  ];
  const levelOf = (l) => LEVELS.find((lv) => lv.test(l));
  const STATUSES = [["all", "Tất cả"], ["new", "Chưa học"], ["doing", "Đang học"], ["done", "Đã xong"]];
  const statusOf = (l) => isDone(l.id) ? "done" : (practiceInfo(l.id).started || state.quiz[l.id]) ? "doing" : "new";
  const mins = (l) => parseInt(l.time, 10) || 0;
  let cat = { q: "", level: "all", track: "all", status: "all", sort: "path" };
  function catalogResults() {
    const q = norm(cat.q.trim());
    let list = ALL.filter((l) =>
      (cat.level === "all" || levelOf(l).id === cat.level) &&
      (cat.track === "all" || l.track === cat.track || T(cat.track).lessons.includes(l.id)) &&
      (cat.status === "all" || statusOf(l) === cat.status) &&
      (!q || searchText(l).includes(q)));
    if (cat.sort === "short") list = [...list].sort((a, b) => mins(a) - mins(b));
    if (cat.sort === "level") list = [...list].sort((a, b) => LEVELS.indexOf(levelOf(a)) - LEVELS.indexOf(levelOf(b)));
    return list;
  }
  function courseCard(l) {
    const lv = levelOf(l), st = statusOf(l), pr = PR(l.id);
    const stLabel = { done: '<span class="pill pill-ok">✓ Đã xong</span>', doing: '<span class="pill pill-accent">Đang học</span>', new: "" }[st];
    return `<a class="course st-${st}" href="#/bai/${l.id}" style="--lc:${lv.color}">
      <div class="course-top"><span class="lvl">${lv.name}</span>${l.track ? `<span class="pill">${esc(T(l.track).name)}</span>` : ""}${stLabel}</div>
      <h4>${esc(l.title)}</h4><p>${esc(l.summary)}</p>
      <div class="course-foot"><span>${l.time}</span><span>Lý thuyết + thực hành</span>${pr && pr.lab ? "<span>Có công cụ tương tác</span>" : ""}${G.diagrams && G.diagrams[l.id] ? "<span>Có sơ đồ</span>" : ""}</div></a>`;
  }
  function renderCatalog() {
    const list = catalogResults(), box = document.getElementById("catResults");
    if (!box) return;
    const lvName = cat.level === "all" ? "" : (LEVELS.find((lv) => lv.id === cat.level) || {}).name || "";
    box.innerHTML = `<div class="cat-count"><b>${list.length}</b> khóa học${lvName ? ` · ${lvName}` : ""}${cat.track !== "all" ? ` · ${esc(T(cat.track).name)}` : ""}${cat.q ? ` · “${esc(cat.q)}”` : ""}</div>` +
      (list.length ? `<div class="cat-grid">${list.map(courseCard).join("")}</div>`
        : `<div class="empty"><b>Không tìm thấy khóa học phù hợp</b><p class="muted">Thử bỏ bớt bộ lọc hoặc đổi từ khoá.</p><button class="btn ghost sm" id="catClear">Xoá bộ lọc</button></div>`);
    const clr = document.getElementById("catClear");
    if (clr) clr.onclick = () => { try { history.replaceState(null, "", "#/khoa-hoc"); } catch (e) {} route(true); };
    const qs = new URLSearchParams();
    if (cat.level !== "all") qs.set("muc", cat.level);
    if (cat.track !== "all") qs.set("nganh", cat.track);
    if (cat.status !== "all") qs.set("trang-thai", cat.status);
    if (cat.q) qs.set("q", cat.q);
    try { history.replaceState(null, "", "#/khoa-hoc" + (qs.toString() ? "?" + qs : "")); } catch (e) {}
  }
  function pageCatalog(params) {
    cat = { q: params.get("q") || "", level: params.get("muc") || "all", track: params.get("nganh") || "all", status: params.get("trang-thai") || "all", sort: cat.sort };
    if (cat.track !== "all" && !T(cat.track)) cat.track = "all";
    if (cat.level !== "all" && !LEVELS.find((lv) => lv.id === cat.level)) cat.level = "all";
    const count = (lv) => ALL.filter(lv.test).length;
    return `<div class="wrap wide">
      <div class="eyebrow">Thư viện khóa học</div>
      <h1>Tìm khóa học</h1>
      <p class="lead muted">${ALL.length} khóa học, mỗi khóa đều có lý thuyết, ví dụ mẫu, thực hành và kiểm tra. Lọc theo mức độ, chuyên ngành hoặc tìm theo từ khoá.</p>
      <div class="cat-search"><input id="catQ" type="search" placeholder="Tìm: kinh tế, boss, GDD, xác suất, roguelike, phỏng vấn…" value="${esc(cat.q)}" autocomplete="off"></div>
      <div class="cat-levels">
        <button class="lvl-card ${cat.level === "all" ? "on" : ""}" data-level="all" style="--lc:var(--accent)"><b>Tất cả</b><small>Mọi mức độ</small><span>${ALL.length}</span></button>
        ${LEVELS.map((lv) => `<button class="lvl-card ${cat.level === lv.id ? "on" : ""}" data-level="${lv.id}" style="--lc:${lv.color}"><b>${lv.name}</b><small>${lv.desc}</small><span>${count(lv)}</span></button>`).join("")}
      </div>
      <div class="cat-filters">
        <label class="cat-select"><span>Chuyên ngành</span>
          <select id="catTrack"><option value="all">Mọi chuyên ngành</option>
            ${clusters.map((c) => `<optgroup label="${esc(c.name)}">${tracks.filter((t) => t.cluster === c.id).map((t) => `<option value="${t.id}" ${cat.track === t.id ? "selected" : ""}>${esc(t.name)}${state.track === t.id ? " (đang học)" : ""}</option>`).join("")}</optgroup>`).join("")}
          </select></label>
        <div class="cat-status"><span>Trạng thái</span><div class="choice-chips">${STATUSES.map(([id, name]) => `<button class="chip ${cat.status === id ? "on" : ""}" data-status="${id}">${name}</button>`).join("")}</div></div>
        <label class="cat-select"><span>Sắp xếp</span>
          <select id="catSort"><option value="path" ${cat.sort === "path" ? "selected" : ""}>Theo lộ trình</option><option value="level" ${cat.sort === "level" ? "selected" : ""}>Theo mức độ</option><option value="short" ${cat.sort === "short" ? "selected" : ""}>Ngắn nhất trước</option></select></label>
      </div>
      ${myTrack() && cat.track === "all" ? `<button class="link-btn" id="catMine">Chỉ xem khóa học của ngành đang học (${esc(myTrack().name)})</button>` : ""}
      <div id="catResults"></div>
    </div>`;
  }
  function bindCatalog() {
    const q = document.getElementById("catQ");
    q.oninput = () => { cat.q = q.value; renderCatalog(); };
    app.querySelectorAll("[data-level]").forEach((b) => b.onclick = () => {
      cat.level = b.dataset.level;
      app.querySelectorAll("[data-level]").forEach((x) => x.classList.toggle("on", x === b));
      renderCatalog();
    });
    app.querySelectorAll("[data-status]").forEach((b) => b.onclick = () => {
      cat.status = b.dataset.status;
      app.querySelectorAll("[data-status]").forEach((x) => x.classList.toggle("on", x === b));
      renderCatalog();
    });
    document.getElementById("catTrack").onchange = (e) => { cat.track = e.target.value; renderCatalog(); };
    document.getElementById("catSort").onchange = (e) => { cat.sort = e.target.value; renderCatalog(); };
    const mine = document.getElementById("catMine");
    if (mine) mine.onclick = () => { cat.track = state.track; document.getElementById("catTrack").value = state.track; mine.remove(); renderCatalog(); };
    renderCatalog();
  }

  // ═════════ Bản đồ ngành & thuật ngữ ═════════
  function pageMap() {
    return `<div class="wrap wide">
      <div class="eyebrow">Bản đồ ngành</div>
      <h1>Phân tầng nghề Game Designer</h1>
      <p class="lead muted">Một gốc chung, 5 nhóm, ${tracks.length} chuyên ngành, ${tracks.reduce((s, t) => s + t.niches.length, 0)} ngách con.</p>
      <div class="tree">
        <div class="tree-root"><span class="node">Game Designer</span><small>Gốc chung · Giai đoạn 1–2</small></div>
        <div class="tree-clusters">${clusters.map((c) => `
          <div class="tree-cluster"><h3>${c.name}</h3><p>${c.desc}</p>
            ${tracks.filter((t) => t.cluster === c.id).map((t) => `
              <div class="tree-track ${state.track === t.id ? "is-mine" : ""}"><a href="#/chuyen-nganh/${t.id}">${esc(t.name)}${state.track === t.id ? " · của bạn" : ""}</a>
                <ul>${t.niches.map((n) => `<li>${esc(n.name)}</li>`).join("")}</ul></div>`).join("")}
          </div>`).join("")}
        </div>
      </div>
      <div class="section"><h2>Thang nghề chung</h2>
        <div class="career">${["Thực tập", "Junior", "Designer", "Senior", "Lead", "Principal / Director"].map((x) => `<span>${x}</span>`).join("<i>→</i>")}</div>
        <p class="muted small" style="text-align:center">Mỗi bậc tăng phạm vi bạn sở hữu: một nhiệm vụ → một tính năng → một hệ thống → cả đội → cả game.</p>
      </div>
    </div>`;
  }
  function pageGlossary() {
    const EN = window.GD_LANG === "en", bi = G.glossaryBi || {};
    const rows = (G.glossaryVi || glossary).map(([k, v]) => {
      const b = bi[k] || [];
      return { term: EN ? (b[2] || k) : k, vn: b[0] || "", def: EN ? (b[1] || v) : v, alt: EN ? v : (b[1] || "") };
    }).sort((a, b) => a.term.localeCompare(b.term));
    return `<div class="wrap">
      <div class="eyebrow">Thuật ngữ</div>
      <h1>Từ điển Game Design</h1>
      <p class="lead muted">${rows.length} thuật ngữ thường gặp, tra được bằng cả tiếng Anh lẫn tiếng Việt. Trong bài học, thuật ngữ có gạch chấm: rê chuột hoặc chạm vào để xem giải thích.</p>
      <input class="filter" id="glossFilter" placeholder="Gõ thuật ngữ tiếng Anh hoặc tiếng Việt…">
      <p class="muted" id="glossEmpty" hidden>Không có thuật ngữ khớp. Thử gõ ngắn hơn hoặc gõ bằng ngôn ngữ còn lại.</p>
      <div class="gloss" id="glossList">${rows.map((r) => `<div id="term-${esc(norm(r.term).replace(/[^a-z0-9]+/g, "-"))}" data-k="${esc(norm([r.term, r.vn, r.def, r.alt].join(" ")))}"><p class="gloss-term"><b>${esc(r.term)}</b>${r.vn ? `<em data-noi18n lang="vi">${esc(r.vn)}</em>` : ""}</p><p class="gloss-def"><span data-noi18n>${esc(r.def)}</span>${r.alt ? `<small data-noi18n lang="${EN ? "vi" : "en"}">${esc(r.alt)}</small>` : ""}</p></div>`).join("")}</div>
    </div>`;
  }

  const pageNotFound = () => `<div class="wrap"><h1>Không tìm thấy trang</h1><p><a href="#/">Về trang chủ</a></p></div>`;

  // ═════════ Router ═════════
  function route(keepScroll) {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    const hash = location.hash.replace(/^#/, "") || "/";
    const [fullPath, anchor] = hash.split("#");
    const [path, query] = fullPath.split("?");
    const params = new URLSearchParams(query || "");
    const p = path.split("/").filter(Boolean);
    let html, nav = "home", bind = null, active = null;
    switch (p[0]) {
      case undefined:
        html = pageHome();
        bind = () => {
          const wok = document.getElementById("welcomeOk");
          if (wok) wok.onclick = () => { try { localStorage.setItem("gd-welcome-seen", "1"); } catch (e) {} document.getElementById("welcome").remove(); };
          const hs = document.getElementById("homeSearch"); if (hs) hs.onsubmit = (e) => { e.preventDefault(); const v = document.getElementById("homeQ").value.trim(); location.hash = "#/khoa-hoc" + (v ? "?q=" + encodeURIComponent(v) : ""); }; };
        break;
      case "lo-trinh": html = pagePath(); nav = "path"; bind = () => bindProjects(); break;
      case "bai": html = pageLesson(p[1]); nav = "path"; active = L(p[1]) ? p[1] : null; bind = () => bindLesson(p[1]); break;
      case "thi": html = pageExam(p[1] || ""); nav = "exam-" + p[1]; bind = () => bindExam(p[1]); break;
      case "chon-huong": html = pageChoose(); nav = "choose"; bind = bindChoose; break;
      case "khoa-hoc": html = pageCatalog(params); nav = "catalog"; bind = bindCatalog; break;
      case "chuyen-nganh":
        if (p[1]) { html = pageTrack(p[1]); bind = () => { const b = document.getElementById("pickTrack"); if (b) b.onclick = () => { setTrack(p[1]); route(true); }; if (T(p[1])) bindProjects(T(p[1])); }; }
        else html = pageTracks();
        nav = "tracks"; break;
      case "so-do": html = pageMap(); nav = "map"; break;
      case "bai-lam":
        html = pageWork(); nav = "work";
        bind = () => { document.getElementById("exportAll").onclick = () => download(V("so-thuc-hanh-game-design.md", "game-design-practice-notebook.md"), ALL.filter((l) => practiceInfo(l.id).started).map((l) => workMarkdown(l.id)).join("\n---\n\n")); };
        break;
      case "on-tap": html = pageReview(); nav = "review"; bind = bindReview; break;
      case "sao-luu": html = pageBackup(); nav = "backup"; bind = bindBackup; break;
      case "di-lam": html = pageCareer(); nav = "career"; break;
      case "bai-thu": html = pageTest(p[1]); nav = "career"; bind = () => bindTest(p[1]); break;
      case "mau-tai-lieu": html = pageTemplates(); nav = "templates"; bind = bindTemplates; break;
      case "cong-cu": html = pageTools(); nav = "tools"; bind = bindTools; break;
      case "nguon": html = pageSources(); nav = "sources"; break;
      case "thuat-ngu":
        html = pageGlossary(); nav = "glossary";
        bind = () => {
          const f = document.getElementById("glossFilter");
          f.oninput = () => {
            const q = norm(f.value.trim());
            let n = 0;
            document.querySelectorAll("#glossList > div").forEach((d) => { d.hidden = !!q && !d.dataset.k.includes(q); if (!d.hidden) n++; });
            document.getElementById("glossEmpty").hidden = n > 0;
          };
          const q0 = params.get("q");
          if (q0) { f.value = q0; f.oninput(); }
          if (anchor) { const el = document.getElementById(anchor); if (el) { el.classList.add("flash"); el.scrollIntoView({ block: "center" }); } }
        };
        break;
      default: html = pageNotFound();
    }
    app.innerHTML = html;
    if (bind) bind();
    renderSidebar(nav, active);
    closeMenu();
    if (keepScroll === true) return;
    const target = anchor && document.getElementById(anchor);
    if (target) window.scrollTo(0, target.getBoundingClientRect().top + scrollY - (p[0] === "bai" ? 120 : 80));
    else window.scrollTo(0, 0);
  }

  // ═════════ Menu di động, giao diện, tìm kiếm ═════════
  const scrim = document.getElementById("scrim");
  function closeMenu() { sidebar.classList.remove("open"); scrim.classList.remove("on"); }
  document.getElementById("menuBtn").onclick = () => { sidebar.classList.toggle("open"); scrim.classList.toggle("on"); };
  scrim.onclick = closeMenu;
  sidebar.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });

  const root = document.documentElement;
  try { const th = localStorage.getItem("gd-theme"); if (th) root.dataset.theme = th; } catch (e) {}
  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.textContent = window.GD_LANG === "en" ? "VI" : "EN";
    langBtn.title = window.GD_LANG === "en" ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh";
    langBtn.setAttribute("aria-label", window.GD_LANG === "en" ? "Change language" : "Đổi ngôn ngữ");
    langBtn.onclick = () => window.setLang && window.setLang(window.GD_LANG === "en" ? "vi" : "en");
  }
  document.getElementById("themeBtn").onclick = () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("gd-theme", root.dataset.theme); } catch (e) {}
  };

  const search = document.getElementById("search"), results = document.getElementById("searchResults");
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const subOf = (l) => l.lane ? laneDef(l.lane).name : l.track ? `Chuyên sâu · ${T(l.track).name}` : `Bài học · Tầng ${l.tier}`;
  const index = [
    ...ALL.map((l) => ({ href: `#/bai/${l.id}`, title: l.title, sub: subOf(l), text: norm(l.title + " " + l.summary + " " + l.body.replace(/<[^>]+>/g, " ")) })),
    ...tracks.map((t) => ({ href: `#/chuyen-nganh/${t.id}`, title: t.name, sub: "Chuyên ngành", text: norm(t.name + " " + t.desc + " " + t.niches.map((n) => n.name + " " + n.desc).join(" ")) })),
    ...TESTS.map((t) => ({ href: `#/bai-thu/${t.id}`, title: t.title, sub: "Bài thử thiết kế · " + t.area, text: norm(t.title + " " + t.brief) })),
    ...TOOLS.map((t) => ({ href: "#/cong-cu", title: t.name, sub: "Công cụ · " + t.price, text: norm(t.name + " " + t.use) })),
    ...(G.glossaryVi || glossary).map(([k, v]) => {
      const b = (G.glossaryBi || {})[k] || [], EN = window.GD_LANG === "en", term = EN ? (b[2] || k) : k, def = EN ? (b[1] || v) : v;
      return { href: "#/thuat-ngu#term-" + norm(term).replace(/[^a-z0-9]+/g, "-"), title: term + (b[0] ? " · " + b[0] : ""), sub: "Thuật ngữ · " + def, text: norm([k, term, b[0] || "", v, b[1] || ""].join(" ")) };
    })
  ];
  const textCache = {};
  function searchText(l) {
    if (!textCache[l.id]) textCache[l.id] = norm([l.title, l.summary, l.goals.join(" "), l.body.replace(/<[^>]+>/g, " "), l.track ? T(l.track).name : "", levelOf(l).name].join(" "));
    return textCache[l.id];
  }
  search.oninput = () => {
    const q = norm(search.value.trim());
    if (q.length < 2) { results.hidden = true; return; }
    const hits = index.filter((x) => x.text.includes(q) || norm(x.title).includes(q));
    const courses = hits.filter((h) => h.href.startsWith("#/bai/")).length;
    results.innerHTML = (hits.length ? hits.slice(0, 8).map((h) => `<a href="${h.href}">${esc(h.title)}<small>${esc(h.sub)}</small></a>`).join("") : '<div class="muted" style="padding:8px 10px">Không có kết quả</div>') +
      `<a class="search-all" href="#/khoa-hoc?q=${encodeURIComponent(search.value.trim())}">Lọc ${courses} khóa học trong thư viện →<small>Nhấn Enter để mở</small></a>`;
    results.hidden = false;
  };
  search.onkeydown = (e) => {
    if (e.key === "Enter" && search.value.trim()) { location.hash = `#/khoa-hoc?q=${encodeURIComponent(search.value.trim())}`; results.hidden = true; search.value = ""; search.blur(); }
  };
  results.onclick = () => { results.hidden = true; search.value = ""; };
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) results.hidden = true; });

  window.addEventListener("hashchange", route);
  route();
  cloudInit();
})();
