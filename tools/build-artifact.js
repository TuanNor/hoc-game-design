// Đóng gói web thành một file HTML duy nhất (CSS, JS, mẫu tài liệu đều nhúng sẵn) để đăng lên claude.ai.
// Chạy: node tools/build-artifact.js  → dist/hoc-game-design.html
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/^\uFEFF/, "");

const html = read("index.html");
const body = html.split("<body>")[1].split("</body>")[0];
const css = read("styles.css");
const templates = {};
const addTemplates = (dir) => fs.readdirSync(path.join(ROOT, "templates", dir), { withFileTypes: true }).forEach((e) => {
  const rel = dir ? dir + "/" + e.name : e.name;
  if (e.isDirectory()) addTemplates(rel); else templates[rel] = read("templates/" + rel);
});
addTemplates("");

let out = body.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => {
  const js = read(src);
  if (/<\/script/i.test(js)) throw new Error("Chuỗi </script> trong " + src);
  return `<script>\n/* ${src} */\n${js}\n</script>`;
});
const tplScript = `<script>window.GD_TEMPLATES = ${JSON.stringify(templates).replace(/<\//g, "<\/")};</script>`;
out = out.replace("<script>\n/* app.js */", tplScript + "\n<script>\n/* app.js */");

const head = `<title>Học Game Design</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
${css}
</style>
`;
fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
const file = path.join(ROOT, "dist", "hoc-game-design.html");
fs.writeFileSync(file, head + out);
console.log("Đã tạo", path.relative(ROOT, file), Math.round(fs.statSync(file).size / 1024) + " KB");
