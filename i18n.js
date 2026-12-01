// Chuyển ngôn ngữ VI / EN.
// - Nội dung: dữ liệu tiếng Anh (GD_EN) được trộn đè lên GD trước khi app.js chạy.
// - Giao diện: từ điển khớp nguyên câu (GD_EN.ui) + mẫu có biến (GD_EN.uiRe), dịch qua MutationObserver.
// Tiến độ học dùng chung cho cả hai ngôn ngữ.
(function () {
  const KEY = "gd-lang";
  const read = () => { if (typeof localStorage === "undefined") return null; try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY); } catch (e) { return null; } };
  const LANG = (window.GD_FORCE_LANG || read()) === "en" ? "en" : "vi";
  window.GD_LANG = LANG;
  const DOM = typeof document !== "undefined";
  if (DOM) document.documentElement.lang = LANG;

  window.setLang = function (l) {
    try { localStorage.setItem(KEY, l); } catch (e) { try { sessionStorage.setItem(KEY, l); } catch (e2) { /* bỏ qua */ } }
    location.reload();
  };

  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  // Trộn src vào target. Mảng nằm trong mảng (vd. [nhãn, gợi ý, số dòng]) giữ phần đuôi của bản gốc.
  function merge(t, s, nested) {
    if (Array.isArray(s)) {
      if (!Array.isArray(t)) return s;
      const keepTail = nested && s.every((v) => !isObj(v) && !Array.isArray(v));
      const out = s.map((v, i) => (isObj(v) && isObj(t[i])) || (Array.isArray(v) && Array.isArray(t[i])) ? merge(t[i], v, true) : v);
      if (keepTail) for (let i = s.length; i < t.length; i++) out.push(t[i]);
      return out;
    }
    if (isObj(s)) {
      if (Array.isArray(t) && t.every((x) => isObj(x) && x.id)) { // mảng có id, src khoá theo id
        t.forEach((x, i) => { if (s[x.id]) t[i] = merge(x, s[x.id]); });
        return t;
      }
      if (!isObj(t)) return s;
      Object.keys(s).forEach((k) => { t[k] = k in t ? merge(t[k], s[k], false) : s[k]; });
      return t;
    }
    return s;
  }

  window.gdMerge = (t, s) => merge(t, s, false);
  const G = window.GD || {};
  G.glossaryVi = (G.glossary || []).slice();
  const E = window.GD_EN || {};
  if (LANG !== "en") { window.tr = (s) => s; return; }

  const SPECIAL = ["ui", "uiRe", "diagramText", "toolText"];
  Object.keys(E).forEach((k) => { if (!SPECIAL.includes(k)) G[k] = k in G ? merge(G[k], E[k], false) : E[k]; });
  // Nhãn trong sơ đồ SVG: dịch từng dòng chữ và aria-label
  const DT = E.diagramText || {};
  Object.values(G.diagrams || {}).forEach((d) => {
    d.svg = d.svg.replace(/>([^<>]+)</g, (m, t) => (DT[t.trim()] ? ">" + t.replace(t.trim(), DT[t.trim()]) + "<" : m))
      .replace(/aria-label="([^"]+)"/g, (m, t) => (DT[t] ? `aria-label="${DT[t]}"` : m));
  });
  if (G.glossaryBi) G.glossary = G.glossaryVi.map(([k, v]) => { const b = G.glossaryBi[k]; return b ? [b[2] || k, b[1]] : [k, v]; });

  const UI = E.ui || {};
  const RE = (E.uiRe || []).map(([p, r]) => [new RegExp("^" + p + "$", "s"), r]);
  function tr(s) {
    if (!s || !/[À-ỹ]/.test(s)) return s;
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2].replace(/\s+/g, " ");
    if (UI[core] != null) return m[1] + UI[core] + m[3];
    for (const [re, r] of RE) if (re.test(core)) return m[1] + core.replace(re, typeof r === "function" ? r : (...a) => r.replace(/\$(\d)/g, (_, n) => tr(a[n] || ""))) + m[3];
    return s;
  }
  window.tr = tr;
  if (!DOM) return;
  const ATTRS = ["placeholder", "title", "aria-label"];
  function walk(root) {
    if (root.nodeType === 3) { if (root.parentElement && root.parentElement.closest("[data-noi18n],textarea,script,style")) return; const v = tr(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; return; }
    if (root.nodeType !== 1) return;
    if (root.closest && root.closest("[data-noi18n]")) return;
    ATTRS.forEach((a) => { const v = root.getAttribute(a); if (v) { const n = tr(v); if (n !== v) root.setAttribute(a, n); } });
    if (root.tagName === "TEXTAREA" || root.tagName === "SCRIPT" || root.tagName === "STYLE") return;
    if (root.tagName === "INPUT" && (root.type === "button" || root.type === "submit") && root.value) root.value = tr(root.value);
    for (let c = root.firstChild; c; c = c.nextSibling) walk(c);
  }
  window.translateDom = walk;
  const ob = new MutationObserver((list) => {
    list.forEach((m) => {
      if (m.type === "characterData") walk(m.target);
      else if (m.type === "attributes") walk(m.target);
      else m.addedNodes.forEach(walk);
    });
  });
  const start = () => {
    walk(document.body); document.title = tr(document.title);
    ob.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  ["alert", "confirm", "prompt"].forEach((f) => { const o = window[f]; if (o) window[f] = (msg, ...r) => o.call(window, tr(String(msg)), ...r); });
})();
