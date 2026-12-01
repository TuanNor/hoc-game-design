// Công cụ thực hành tương tác gắn với bài lý thuyết.
window.GD = window.GD || {};

(function () {
  const fmt = (x, d = 1) => Number(x).toLocaleString("vi-VN", { maximumFractionDigits: d });
  const num = (el) => parseFloat(String(el.value).replace(",", ".")) || 0;
  const input = (id, label, val, attrs = "") => `<label class="lab-in"><span>${label}</span><input id="${id}" type="number" value="${val}" ${attrs}></label>`;

  function lineChart(series, opts) {
    const W = 560, H = 200, P = { l: 44, r: 12, t: 12, b: 26 };
    const maxX = opts.maxX, maxY = opts.maxY || Math.max(1, ...series.flatMap((s) => s.pts.map((p) => p[1])));
    const x = (v) => P.l + (v / maxX) * (W - P.l - P.r);
    const y = (v) => H - P.b - (v / maxY) * (H - P.t - P.b);
    const ticks = [0, 0.5, 1].map((f) => `<line x1="${P.l}" x2="${W - P.r}" y1="${y(maxY * f)}" y2="${y(maxY * f)}" class="grid-line"/><text x="${P.l - 6}" y="${y(maxY * f) + 4}" text-anchor="end">${opts.yFmt(maxY * f)}</text>`).join("");
    const lines = series.map((s) => `<polyline fill="none" stroke="${s.color}" stroke-width="2.2" stroke-dasharray="${s.dash || ""}" points="${s.pts.map((p) => `${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(" ")}"/>`).join("");
    const legend = series.map((s) => `<span><i style="background:${s.color}"></i>${s.name}</span>`).join("");
    return `<svg viewBox="0 0 ${W} ${H}" class="lab-chart" role="img" aria-label="${opts.label}">${ticks}
      <text x="${W - P.r}" y="${H - 6}" text-anchor="end">${opts.xLabel}: ${fmt(maxX, 0)}</text><text x="${P.l}" y="${H - 6}">0</text>${lines}</svg>
      <div class="lab-legend">${legend}</div>`;
  }

  GD.labs = {
    // ── Bài 14: xác suất và pity ──
    prob: {
      title: "Máy tính xác suất rơi đồ",
      render: () => `<div class="lab-grid">
        ${input("pb-p", "Tỉ lệ rơi mỗi lần (%)", 0.5, 'step="0.1" min="0.01" max="100"')}
        ${input("pb-n", "Số lần thử", 100, 'min="1"')}
        ${input("pb-pity", "Pity: chắc chắn rơi ở lần (0 = không có)", 100, 'min="0"')}
      </div><div id="pb-out"></div>`,
      bind(root) {
        const p = root.querySelector("#pb-p"), n = root.querySelector("#pb-n"), pity = root.querySelector("#pb-pity"), out = root.querySelector("#pb-out");
        const calc = () => {
          const pr = Math.min(Math.max(num(p) / 100, 0.0001), 1), N = Math.max(1, Math.round(num(n))), P = Math.max(0, Math.round(num(pity)));
          const q = 1 - pr;
          const atLeast = (k) => (P && k >= P ? 1 : 1 - Math.pow(q, k));
          const need = (target) => (pr >= 1 ? 1 : Math.ceil(Math.log(1 - target) / Math.log(q)));
          const capped = (k) => (P ? Math.min(k, P) : k);
          const expected = P ? (1 - Math.pow(q, P)) / pr : 1 / pr;
          const maxX = Math.min(Math.max(need(0.95), P || 0, N) * 1.05, 5000);
          const steps = 80, pts = (f) => Array.from({ length: steps + 1 }, (_, i) => { const k = (maxX * i) / steps; return [k, f(k) * 100]; });
          out.innerHTML = `<div class="lab-stats">
            <div><b>${fmt(atLeast(N) * 100)}%</b><span>có ít nhất 1 lần trong ${fmt(N, 0)} lần thử</span></div>
            <div><b>${fmt(expected)}</b><span>số lần trung bình để có món đồ${P ? " (đã tính pity)" : ""}</span></div>
            <div><b>${fmt(capped(need(0.5)), 0)}</b><span>lần: một nửa người chơi đã có</span></div>
            <div><b>${fmt(capped(need(0.9)), 0)}</b><span>lần: 10% người xui nhất vẫn chưa có</span></div>
          </div>
          ${lineChart([
            { name: "Không pity", color: "var(--t2)", dash: P ? "5 4" : "", pts: pts((k) => 1 - Math.pow(q, k)) },
            ...(P ? [{ name: `Pity ở lần ${P}`, color: "var(--accent)", pts: pts(atLeast) }] : [])
          ], { maxX, maxY: 100, yFmt: (v) => fmt(v, 0) + "%", xLabel: "Số lần thử", label: "Xác suất đã nhận được món đồ theo số lần thử" })}
          <p class="muted small">Công thức: P(ít nhất 1 lần) = 1 − (1 − p)<sup>n</sup>. Trung bình khi có pity N = (1 − (1 − p)<sup>N</sup>) / p.</p>`;
        };
        [p, n, pity].forEach((el) => (el.oninput = calc));
        calc();
      }
    },

    // ── Bài 10: cost curve ──
    cost: {
      title: "Bảng cân bằng theo cost curve",
      rows: [["Kiếm gỗ", 2, 2, 0, 0], ["Khiên sắt", 3, 0, 6, 0], ["Rìu lửa", 3, 4, 0, 0], ["Giáo dài", 4, 3, 2, 0], ["Búa choáng", 5, 2, 0, 1]],
      render() {
        return `<div class="lab-grid">
          ${input("cc-w1", "Giá trị của 1 sát thương", 1, 'step="0.1"')}
          ${input("cc-w2", "Giá trị của 1 máu", 0.5, 'step="0.1"')}
          ${input("cc-w3", "Giá trị của 1 hiệu ứng (choáng…)", 3, 'step="0.5"')}
        </div>
        <div class="lab-table-wrap"><table class="lab-table"><thead><tr><th>Vật phẩm</th><th>Giá</th><th>Sát thương</th><th>Máu</th><th>Hiệu ứng</th><th>Giá trị</th><th>Chênh</th></tr></thead>
        <tbody>${this.rows.map((r, i) => `<tr data-r="${i}"><td><input value="${r[0]}" class="cc-name"></td>${r.slice(1).map((v) => `<td><input type="number" step="0.5" value="${v}"></td>`).join("")}<td class="cc-val"></td><td class="cc-diff"></td></tr>`).join("")}</tbody></table></div>
        <p class="muted small" id="cc-note"></p>`;
      },
      bind(root) {
        const calc = () => {
          const w = ["#cc-w1", "#cc-w2", "#cc-w3"].map((s) => num(root.querySelector(s)));
          let worst = null;
          root.querySelectorAll("tbody tr").forEach((tr) => {
            const v = [...tr.querySelectorAll('input[type="number"]')].map(num);
            const value = v[1] * w[0] + v[2] * w[1] + v[3] * w[2], diff = value - v[0];
            tr.querySelector(".cc-val").textContent = fmt(value);
            const d = tr.querySelector(".cc-diff");
            d.textContent = (diff > 0 ? "+" : "") + fmt(diff);
            d.className = "cc-diff " + (Math.abs(diff) <= 0.5 ? "ok" : diff > 0 ? "hi" : "lo");
            if (!worst || Math.abs(diff) > Math.abs(worst.diff)) worst = { name: tr.querySelector(".cc-name").value, diff };
          });
          root.querySelector("#cc-note").innerHTML = Math.abs(worst.diff) <= 0.5
            ? "Mọi vật phẩm đều nằm gần đường cong (lệch không quá 0,5)."
            : `Lệch nhiều nhất: <b>${worst.name}</b> (${worst.diff > 0 ? "mạnh hơn" : "yếu hơn"} giá ${fmt(Math.abs(worst.diff))} điểm). Đỏ = quá mạnh, xanh dương = quá yếu.`;
        };
        root.querySelectorAll("input").forEach((el) => (el.oninput = calc));
        calc();
      }
    },

    // ── Bài 13: mô phỏng kinh tế ──
    econ: {
      title: "Mô phỏng kinh tế 30 ngày",
      render: () => `<div class="lab-grid">
        ${input("ec-inc", "Thu nhập mỗi giờ (xu)", 120)}
        ${input("ec-sink", "Chi phí duy trì mỗi giờ (xu)", 40)}
        ${input("ec-cost", "Giá nâng cấp đầu tiên", 500)}
        ${input("ec-grow", "Giá tăng sau mỗi lần nâng cấp (%)", 25)}
        ${input("ec-boost", "Mỗi nâng cấp tăng thu nhập (%)", 10)}
        ${input("ec-max", "Số nâng cấp có trong game", 10)}
      </div><div id="ec-out"></div>`,
      bind(root) {
        const ids = ["inc", "sink", "cost", "grow", "boost", "max"], els = ids.map((i) => root.querySelector("#ec-" + i)), out = root.querySelector("#ec-out");
        const players = [["Chơi ít · 0,5 giờ/ngày", 0.5, "var(--t1)"], ["Trung bình · 2 giờ/ngày", 2, "var(--t2)"], ["Chơi nhiều · 5 giờ/ngày", 5, "var(--accent)"]];
        const calc = () => {
          const [inc, sink, cost0, grow, boost, max] = els.map(num);
          const res = players.map(([name, h, color]) => {
            let bal = 0, ups = 0, cost = cost0, rate = inc, maxDay = null;
            const pts = [[0, 0]];
            for (let d = 1; d <= 30; d++) {
              bal += (rate - sink) * h;
              while (ups < max && bal >= cost) { bal -= cost; ups++; cost *= 1 + grow / 100; rate *= 1 + boost / 100; }
              if (ups >= max && maxDay === null) maxDay = d;
              pts.push([d, Math.max(bal, 0)]);
            }
            return { name, color, pts, ups, bal, maxDay };
          });
          out.innerHTML = `${lineChart(res, { maxX: 30, yFmt: (v) => fmt(v, 0), xLabel: "Ngày", label: "Số xu đang giữ theo ngày cho ba kiểu người chơi" })}
            <div class="lab-table-wrap"><table class="lab-table"><thead><tr><th>Kiểu người chơi</th><th>Nâng cấp đã mua</th><th>Xu còn ở ngày 30</th><th>Hết thứ để mua từ ngày</th></tr></thead>
            <tbody>${res.map((r) => `<tr><td>${r.name}</td><td>${r.ups}/${max}</td><td>${fmt(r.bal, 0)}</td><td class="${r.maxDay ? "hi" : "ok"}">${r.maxDay ? "Ngày " + r.maxDay + " → bắt đầu dư tiền" : "Chưa"}</td></tr>`).join("")}</tbody></table></div>
            <p class="muted small">Khi người chơi mua hết nâng cấp mà tiền vẫn tăng đều, tiền mất ý nghĩa: đó là dấu hiệu lạm phát. Thử tăng “giá tăng mỗi lần” hoặc thêm nâng cấp.</p>`;
        };
        els.forEach((el) => (el.oninput = calc));
        calc();
      }
    }
  };
  if (window.GD_LANG === "en" && window.GD_EN && GD_EN.labs && window.gdMerge) window.gdMerge(GD.labs, GD_EN.labs);
})();

// ── Soát lỗi bài viết cơ chế: tìm từ mơ hồ, thiếu số, thiếu trường hợp biên ──
(function () {
  const EN = typeof window !== "undefined" && window.GD_LANG === "en", t = (vi, en) => (EN ? en : vi);
  const VAGUE = ["fast", "slow", "strong", "weak", "many", "few", "a bit", "slightly", "quite", "very", "reasonable", "appropriate", "smooth", "fun", "around", "etc", "roughly", "easy", "hard", "soon", "late", "enough", "balanced", "nhanh", "chậm", "mạnh", "yếu", "nhiều", "ít", "một chút", "hơi", "khá", "rất", "hợp lý", "phù hợp", "mượt", "vui", "khoảng", "tầm", "vân vân", "v.v", "tuỳ", "tùy", "dễ", "khó", "lâu", "sớm", "muộn", "đủ", "cân bằng"];
  const hasNum = (s) => /\d/.test(s);
  const lines = (s) => s.split(/\n+/).map((x) => x.trim()).filter(Boolean);
  const findVague = (line) => VAGUE.filter((w) => new RegExp("(^|[^\\p{L}])" + w.replace(".", "\\.") + "([^\\p{L}]|$)", "iu").test(line));

  GD.lintSpec = function (fields, values) {
    const out = [];
    let numbers = 0, totalLines = 0;
    fields.forEach(([label], i) => {
      const text = (values[i] || "").trim(), name = label.split("(")[0].split(":")[0].trim();
      const L = lines(text);
      if (!text) { out.push({ lv: "bad", msg: t(`Phần “${name}” chưa viết.`, `Section “${name}” is empty.`) }); return; }
      totalLines += L.length;
      L.forEach((ln) => {
        if (hasNum(ln)) numbers++;
        const v = findVague(ln);
        if (v.length && !hasNum(ln)) out.push({ lv: "warn", msg: t(`Từ mơ hồ “${v.join("”, “")}” không kèm con số`, `Vague word “${v.join("”, “")}” without a number`), at: ln });
        if (ln.length > 220) out.push({ lv: "info", msg: t("Dòng quá dài, nên tách thành nhiều luật", "Line too long; split it into several rules"), at: ln.slice(0, 90) + "…" });
      });
      const low = label.toLowerCase();
      if (low.includes("tham số") || low.includes("parameter")) {
        L.filter((ln) => !hasNum(ln)).forEach((ln) => out.push({ lv: "warn", msg: t("Tham số chưa có giá trị", "Parameter has no value"), at: ln }));
        if (L.length < 3) out.push({ lv: "warn", msg: t(`Bảng tham số mới có ${L.length} dòng; một cơ chế thường cần ít nhất 4–6 tham số.`, `The parameter table only has ${L.length} rows; a mechanic usually needs at least 4–6 parameters.`) });
      }
      if (low.includes("luật chi tiết") || low.includes("detailed rules")) {
        const weak = L.filter((ln) => !/(→|->|thì|nếu|khi|\bif\b|\bwhen\b|\bthen\b)/i.test(ln));
        if (weak.length) out.push({ lv: "info", msg: t(`${weak.length} luật chưa có dạng “điều kiện → kết quả” (thiếu “khi/nếu … thì/→”)`, `${weak.length} rules aren't in “condition → result” form (missing “when/if … then/→”)`) });
        if (L.length < 3) out.push({ lv: "warn", msg: t("Phần luật mới có dưới 3 luật.", "The rules section has fewer than 3 rules.") });
      }
      if ((low.includes("biên") || low.includes("edge case")) && L.length < 3) out.push({ lv: "warn", msg: t(`Mới có ${L.length} trường hợp biên; nên có ít nhất 3–5.`, `Only ${L.length} edge cases; aim for at least 3–5.`) });
      if ((low.includes("phản hồi") || low.includes("feedback")) && !/(âm|tiếng|rung|hình|hiệu ứng|ui|giao diện|thanh|biểu tượng|sound|audio|visual|rumble|vibration|effect|icon|bar|screen|hud)/i.test(text)) out.push({ lv: "info", msg: t("Phần phản hồi nên nêu rõ kênh: hình, âm thanh, rung, giao diện.", "The feedback section should name the channels: visuals, audio, rumble, UI.") });
    });
    return { issues: out, numbers, totalLines };
  };

  GD.renderLint = function (res) {
    const bad = res.issues.filter((x) => x.lv === "bad").length, warn = res.issues.filter((x) => x.lv === "warn").length, info = res.issues.filter((x) => x.lv === "info").length;
    const head = !res.issues.length
      ? `<div class="lint-head ok"><b>Không phát hiện vấn đề.</b> ${res.numbers}/${res.totalLines} dòng có con số cụ thể. Giờ hãy đưa cho người khác đọc.</div>`
      : `<div class="lint-head"><b>${bad} thiếu · ${warn} cảnh báo · ${info} gợi ý</b> · ${res.numbers}/${res.totalLines} dòng có con số cụ thể</div>`;
    return head + (res.issues.length ? `<ul class="lint-list">${res.issues.map((x) => `<li class="lv-${x.lv}"><span>${{ bad: "Thiếu", warn: "Cảnh báo", info: "Gợi ý" }[x.lv]}</span>${x.msg.replace(/</g, "&lt;")}${x.at ? `<code>${x.at.replace(/</g, "&lt;")}</code>` : ""}</li>`).join("")}</ul>` : "") +
      `<p class="muted small">Công cụ chỉ soát hình thức (số, từ mơ hồ, độ đầy đủ). Chất lượng thiết kế vẫn cần bạn và người đọc đánh giá.</p>`;
  };
})();
