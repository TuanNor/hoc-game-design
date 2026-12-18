// Tìm chữ tiếng Việt còn sót trong dữ liệu khi chạy ở chế độ tiếng Anh.
// Chạy: node tools/check-en.js [phần cần xem, vd. lessons]
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const ctx = { console, GD_FORCE_LANG: "en" }; ctx.window = ctx; vm.createContext(ctx);
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
[...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]).filter((s) => s !== "app.js")
  .forEach((s) => vm.runInContext(fs.readFileSync(path.join(ROOT, s), "utf8"), ctx, { filename: s }));
const G = ctx.GD, VI = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹàáèéìíòóùúýĐ]/i;
// Tên riêng nước ngoài có dấu, không phải tiếng Việt
const NAMES = /Drèze|Görlich|Über das Gedächtnis|Lukáš Poláček|Eyjólfur Guðmundsson|Über das Behalten von erledigten und unerledigten Handlungen/g;
const SKIP = new Set(["glossaryVi", "glossaryBi"]);
const only = process.argv[2];
const hits = {};
function walk(v, p, top) {
  if (typeof v === "string") { if (VI.test(v.replace(NAMES, ""))) (hits[top] = hits[top] || []).push(p + " = " + v.replace(/\s+/g, " ").slice(0, 90)); return; }
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, p + "[" + (x && x.id ? x.id : i) + "]", top));
  if (v && typeof v === "object") Object.keys(v).forEach((k) => walk(v[k], p + "." + k, top));
}
Object.keys(G).filter((k) => !SKIP.has(k) && typeof G[k] !== "function").forEach((k) => walk(G[k], k, k));
Object.entries(hits).forEach(([k, a]) => { console.log(`${k}: ${a.length}`); if (only === k || only === "all") a.forEach((x) => console.log("   " + x)); });
if (!Object.keys(hits).length) console.log("Không còn chữ tiếng Việt trong dữ liệu.");
