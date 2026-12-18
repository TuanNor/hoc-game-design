// Kiểm thử tự động cho dữ liệu và công cụ của web.
// Chạy: node tests/run.js   (từ thư mục gốc dự án)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);

// Nạp đúng thứ tự như index.html
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]).filter((s) => s !== "app.js");
scripts.forEach((s) => vm.runInContext(fs.readFileSync(path.join(ROOT, s), "utf8"), ctx, { filename: s }));
const G = ctx.GD;

let pass = 0, fail = 0;
const test = (name, fn) => {
  try { fn(); pass++; console.log("  ✓ " + name); }
  catch (e) { fail++; console.log("  ✗ " + name + "\n      " + e.message); }
};
const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

const lanes = [G.workshop, G.genres, G.softSkills, G.career, G.teardowns || [], G.capstones || []];
const ALL = [...G.lessons, ...G.trackLessons, ...lanes.flat()];
const ids = new Set(ALL.map((l) => l.id));

console.log("\nDữ liệu bài học");
test("Không có ID bài học trùng", () => assert(ids.size === ALL.length, `${ALL.length - ids.size} ID trùng`));
test("Mọi bài có đủ trường bắt buộc", () => {
  const bad = ALL.filter((l) => !l.title || !l.summary || !l.body || !l.goals?.length || !l.takeaways?.length || !l.exercise || !l.time);
  assert(!bad.length, "Thiếu trường: " + bad.map((l) => l.id).join(", "));
});
test("Mọi câu trắc nghiệm có đáp án hợp lệ và giải thích", () => {
  const bad = [];
  ALL.forEach((l) => (l.quiz || []).forEach((q, i) => { if (!(q.a >= 0 && q.a < q.o.length) || !q.e || q.o.length < 2) bad.push(`${l.id}#${i}`); }));
  assert(ALL.every((l) => l.quiz && l.quiz.length >= 2), "Có bài ít hơn 2 câu hỏi");
  assert(!bad.length, "Câu hỏi lỗi: " + bad.join(", "));
});
test("Mọi bài có phần thực hành đầy đủ", () => {
  const bad = ALL.filter((l) => { const p = G.practice[l.id] || l.practice; return !p || !p.ex?.title || !p.ex?.html || !p.steps?.length || !p.fields?.length || !p.check?.length; });
  assert(!bad.length, "Thiếu thực hành: " + bad.map((l) => l.id).join(", "));
});
test("Công cụ thực hành được tham chiếu đều tồn tại", () => {
  const bad = ALL.filter((l) => { const p = G.practice[l.id] || l.practice; return p.lab && !G.labs[p.lab]; });
  assert(!bad.length, bad.map((l) => l.id).join(", "));
});
test("HTML trong bài không có thẻ mở/đóng lệch (table, ul, ol, div)", () => {
  const bad = [];
  ALL.forEach((l) => {
    const htmls = [l.body, (G.practice[l.id] || l.practice).ex.html];
    htmls.forEach((h) => ["table", "ul", "ol", "div", "pre"].forEach((t) => {
      const o = (h.match(new RegExp(`<${t}[ >]`, "g")) || []).length, c = (h.match(new RegExp(`</${t}>`, "g")) || []).length;
      if (o !== c) bad.push(`${l.id}:<${t}> ${o}/${c}`);
    }));
  });
  assert(!bad.length, bad.join(", "));
});

console.log("\nChuyên ngành");
test("Mỗi ngành có đúng 3 bài chuyên sâu", () => {
  const bad = G.tracks.filter((t) => G.trackLessons.filter((x) => x.track === t.id).length !== 3);
  assert(!bad.length, bad.map((t) => t.id).join(", "));
});
test("Bài trọng tâm của ngành đều tồn tại", () => {
  const bad = G.tracks.flatMap((t) => t.lessons.filter((id) => !ids.has(id)).map((id) => `${t.id}:${id}`));
  assert(!bad.length, bad.join(", "));
});
test("Mỗi ngành có ít nhất 1 bài nâng cao chung để thi", () => {
  const bad = G.tracks.filter((t) => !t.lessons.some((id) => G.lessons.find((l) => l.id === id && l.tier >= 3)));
  assert(!bad.length, bad.map((t) => t.id).join(", "));
});
test("Trắc nghiệm chọn hướng trỏ tới ngành có thật", () => {
  const tids = new Set(G.tracks.map((t) => t.id));
  const bad = G.fitQuiz.flatMap((q) => q.o.flatMap(([, ts]) => ts.filter((x) => !tids.has(x))));
  assert(!bad.length, bad.join(", "));
});

console.log("\nNội dung bổ sung");
test("Nguồn tham khảo chỉ trỏ tới bài có thật", () => {
  const bad = Object.keys(G.references).filter((k) => !ids.has(k));
  assert(!bad.length, bad.join(", "));
});
test("Sơ đồ chỉ gắn với bài có thật và SVG đóng mở đúng", () => {
  const bad = Object.entries(G.diagrams).filter(([k, d]) => !ids.has(k) || !d.cap || (d.svg.match(/<svg/g) || []).length !== 1 || !d.svg.endsWith("</svg>") || /undefined|NaN/.test(d.svg));
  assert(!bad.length, bad.map(([k]) => k).join(", "));
});
test("Bài thử thiết kế có đủ đề, thời gian, yêu cầu nộp, thang điểm", () => {
  const bad = G.designTests.filter((t) => !t.brief || !(t.minutes > 0) || !t.deliver?.length || !t.rubric?.length);
  assert(G.designTests.length >= 6, "Ít hơn 6 đề");
  assert(!bad.length, bad.map((t) => t.id).join(", "));
});
test("Từ điển không trùng thuật ngữ", () => {
  const keys = G.glossary.map(([k]) => k.toLowerCase());
  const dup = keys.filter((k, i) => keys.indexOf(k) !== i);
  assert(!dup.length, dup.join(", "));
});
test("Mẫu tài liệu được liệt kê đều có file", () => {
  const app = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const files = [...app.matchAll(/\["([\w-]+\.(?:md|csv))"/g)].map((m) => m[1]);
  assert(files.length >= 6, "Không đọc được danh sách mẫu");
  const missing = files.filter((f) => !fs.existsSync(path.join(ROOT, "templates", f)));
  assert(!missing.length, missing.join(", "));
  const en = [...app.matchAll(/"([\w-]+-template\.(?:md|csv))"/g)].map((m) => m[1]);
  assert(en.length === files.length, "Thiếu bản tiếng Anh của mẫu");
  const missingEn = en.filter((f) => !fs.existsSync(path.join(ROOT, "templates", "en", f)));
  assert(!missingEn.length, missingEn.join(", "));
});

console.log("\nCông cụ");
test("Soát lỗi đặc tả: báo phần trống và từ mơ hồ", () => {
  const f = G.workshop[1].practice.fields;
  const r = G.lintSpec(f, { 0: "Khi người chơi bấm nhảy thì nhân vật nhảy nhanh" });
  assert(r.issues.some((x) => x.lv === "bad"), "Không báo phần trống");
  assert(r.issues.some((x) => /nhanh/.test(x.msg)), "Không bắt được từ “nhanh”");
});
test("Soát lỗi đặc tả: không bắt nhầm “hơi” trong “chơi”", () => {
  const r = G.lintSpec([["Câu cơ chế", "", 1]], { 0: "Khi người chơi bấm 1 lần" });
  assert(!r.issues.some((x) => /hơi/.test(x.msg)), "Bắt nhầm");
});
test("Soát lỗi đặc tả: dòng có số thì không cảnh báo từ mơ hồ", () => {
  const r = G.lintSpec([["Câu cơ chế", "", 1]], { 0: "Chạy nhanh hơn 50%" });
  assert(!r.issues.length, JSON.stringify(r.issues));
});

console.log("\nNguồn & mức độ tin cậy");
test("Mọi bài lộ trình chính có thông tin nguồn và nhãn tin cậy", () => {
  const bad = G.lessons.filter((l) => !G.sourceInfo[l.id] || !G.sourceInfo[l.id].tags.length);
  assert(!bad.length, bad.map((l) => l.id).join(", "));
});
test("Thông tin nguồn chỉ gắn với bài có thật, nhãn có thật, nguồn có tiêu đề", () => {
  const bad = [];
  Object.entries(G.sourceInfo).forEach(([id, v]) => {
    if (!ids.has(id)) bad.push("bài " + id);
    v.tags.forEach((t) => { if (!G.trustTags[t]) bad.push(id + ": nhãn " + t); });
    v.src.forEach((s, i) => { if (!s || !s.t || !s.by) bad.push(id + ": nguồn #" + i); });
  });
  assert(!bad.length, bad.join(", "));
});
test("Link nguồn đều là https", () => {
  const bad = Object.values(G.sourceCatalog).filter((s) => s.url && !/^https:\/\//.test(s.url));
  assert(!bad.length, bad.map((s) => s.t).join(", "));
});
test("Ví dụ tiến trình đã sửa: tổng XP 35 × cấp^1,5 tới cấp 30 ≈ 66.000", () => {
  const tot = Array.from({ length: 29 }, (_, i) => 35 * Math.pow(i + 1, 1.5)).reduce((a, b) => a + b, 0);
  assert(Math.abs(tot - 66000) < 1000, String(tot));
  assert(G.trackLessons.find((l) => l.id === "sy2").practice.ex.html.includes("66.000"), "Ví dụ chưa cập nhật");
});

console.log("\nApp dùng kèm khi thực hành");
test("Mỗi app có đủ thông tin và link https", () => {
  const bad = G.tools.filter((t) => !t.name || !t.use || !t.price || !t.platform || !/^https:\/\//.test(t.url) || !G.toolCats.find((c) => c.id === t.cat));
  assert(!bad.length, bad.map((t) => t.id).join(", "));
});
test("App chỉ gắn với bài, nhóm, ngành có thật", () => {
  const laneIds = ["workshop", "genre", "soft", "career", "teardown", "capstone"], tids = new Set(G.tracks.map((t) => t.id));
  const bad = G.tools.flatMap((t) => t.for.filter((f) => f.startsWith("lane:") ? !laneIds.includes(f.slice(5)) : f.startsWith("track:") ? !tids.has(f.slice(6)) : !ids.has(f)).map((f) => t.id + ":" + f));
  assert(!bad.length, bad.join(", "));
});
test("Mọi ngành có ít nhất một app gợi ý", () => {
  const bad = G.tracks.filter((t) => !G.tools.some((x) => x.for.includes("track:" + t.id) || [...t.lessons, ...G.trackLessons.filter((l) => l.track === t.id).map((l) => l.id)].some((id) => x.for.includes(id))));
  assert(!bad.length, bad.map((t) => t.id).join(", "));
});

console.log("\nBài tập dẫn dắt & gợi ý");
test("Bài giai đoạn 1–2 đều có bài tập dẫn dắt hợp lệ", () => {
  const core12 = G.lessons.filter((l) => l.tier <= 2);
  const bad = core12.filter((l) => { const g = G.guided[l.id]; return !g || !g.ctx || g.qs.length < 4 || g.qs.some((q) => !q.q || !q.e || q.o.length < 3 || !(q.a >= 0 && q.a < q.o.length)); });
  assert(!bad.length, bad.map((l) => l.id).join(", "));
});
test("Mọi bài không có dẫn dắt đều có gợi ý và câu trả lời mẫu cho từng ô", () => {
  const bad = [];
  ALL.filter((l) => !G.guided[l.id]).forEach((l) => {
    const f = (G.practice[l.id] || l.practice).fields, h = G.fieldHelp[l.id];
    if (!h || h.length !== f.length || h.some((x) => !x || !x[0] || !x[1])) bad.push(l.id + (h ? ` (${h.length}/${f.length})` : ""));
  });
  assert(!bad.length, bad.join(", "));
});

console.log("\nĐào sâu lộ trình chính");
test("Mọi bài lộ trình chính (ngoài chương tâm lý) có phần đào sâu và câu hỏi về nó", () => {
  const bad = G.lessons.filter((l) => !l.psych && (!l.body.includes('class="deep"') || l.quiz.length < 3));
  assert(!bad.length, bad.map((l) => l.id).join(", "));
});
test("Bản tiếng Anh cũng có phần đào sâu", () => {
  const en = { console, GD_FORCE_LANG: "en" }; en.window = en; vm.createContext(en);
  scripts.forEach((s) => vm.runInContext(fs.readFileSync(path.join(ROOT, s), "utf8"), en, { filename: s }));
  const bad = en.GD.lessons.filter((l) => !l.psych && (!l.body.includes('class="deep"') || l.quiz.length < 3));
  assert(!bad.length, bad.map((l) => l.id).join(", "));
});
test("Phần “Làm như người trong nghề” có ở cả hai ngôn ngữ", () => {
  const en = { console, GD_FORCE_LANG: "en" }; en.window = en; vm.createContext(en);
  scripts.forEach((s) => vm.runInContext(fs.readFileSync(path.join(ROOT, s), "utf8"), en, { filename: s }));
  const vi = G.lessons.filter((l) => l.body.includes('class="craft"')).map((l) => l.id);
  assert(vi.length > 0, "Chưa có bài nào có phần tay nghề");
  const bad = vi.filter((id) => !en.GD.lessons.find((l) => l.id === id).body.includes('class="craft"'));
  assert(!bad.length, "Thiếu bản tiếng Anh: " + bad.join(", "));
});

console.log("\nTiếng Anh");
test("Chế độ tiếng Anh không còn chữ tiếng Việt trong dữ liệu", () => {
  const out = require("child_process").execFileSync(process.execPath, [path.join(ROOT, "tools", "check-en.js")], { encoding: "utf8" });
  assert(out.includes("Không còn chữ tiếng Việt"), out.split("\n").slice(0, 6).join(" | "));
});
test("Mọi thuật ngữ có bản dịch hai chiều", () => {
  const bad = G.glossary.filter(([k]) => !G.glossaryBi[k] || !G.glossaryBi[k][0] || !G.glossaryBi[k][1]);
  assert(!bad.length, bad.map(([k]) => k).join(", "));
});

console.log(`\n${pass} đạt, ${fail} lỗi\n`);
process.exit(fail ? 1 : 0);
