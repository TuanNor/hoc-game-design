// Sơ đồ minh hoạ cho bài học, vẽ bằng SVG. Màu lấy từ biến CSS nên tự đổi theo giao diện sáng/tối.
window.GD = window.GD || {};

(function () {
  const W = 600;
  const box = (x, y, w, h, t, cls = "") => `<rect class="dg-box ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>` + txt(x + w / 2, y + h / 2 + 5, t, "mid");
  const txt = (x, y, t, cls = "") => {
    const lines = String(t).split("\n");
    return `<text class="dg-t ${cls}" x="${x}" y="${y - (lines.length - 1) * 8}" text-anchor="${cls.includes("start") ? "start" : cls.includes("end") ? "end" : "middle"}">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? 16 : 0}">${l}</tspan>`).join("")}</text>`;
  };
  const arr = (x1, y1, x2, y2, cls = "") => `<line class="dg-arrow ${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#dg-head)"/>`;
  const path = (d, cls = "") => `<path class="dg-line ${cls}" d="${d}" fill="none"/>`;
  const svg = (h, body, label) => `<svg class="dg" viewBox="0 0 ${W} ${h}" role="img" aria-label="${label}"><defs><marker id="dg-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="dg-headfill"/></marker></defs>${body}</svg>`;
  const axes = (x0, y0, x1, y1, xl, yl) => `<line class="dg-axis" x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}"/><line class="dg-axis" x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}"/>` + txt((x0 + x1) / 2, y1 + 26, xl, "muted") + `<text class="dg-t muted" transform="translate(${x0 - 22},${(y0 + y1) / 2}) rotate(-90)" text-anchor="middle">${yl}</text>`;

  const D = {};

  D.l02 = { cap: "Core loop lặp ở giữa; vòng meta bao ngoài cho lý do để quay lại.", svg: svg(275,
    txt(300, 16, "Vòng meta: mở khoá, sưu tầm, xây căn cứ", "muted") + `<g transform="translate(0,15)"><circle class="dg-ring" cx="300" cy="130" r="118"/>` +
    box(240, 45, 120, 38, "Khám phá") + box(390, 111, 120, 38, "Chiến đấu") + box(240, 177, 120, 38, "Nhận thưởng") + box(90, 111, 120, 38, "Nâng cấp", "accent") +
    arr(362, 70, 420, 108) + arr(420, 152, 362, 186) + arr(238, 190, 180, 152) + arr(180, 108, 238, 70) + txt(300, 136, "Core loop", "strong") + `</g>`, "Sơ đồ vòng lặp cốt lõi") };

  D.l03 = { cap: "Designer chỉ chỉnh trực tiếp cơ chế; người chơi chỉ cảm nhận cảm xúc.", svg: svg(200,
    box(30, 60, 150, 56, "Mechanics\nluật, dữ liệu") + box(225, 60, 150, 56, "Dynamics\nhành vi nảy sinh") + box(420, 60, 150, 56, "Aesthetics\ncảm xúc", "accent") +
    arr(182, 88, 222, 88) + arr(377, 88, 417, 88) +
    arr(40, 150, 300, 150, "blue") + txt(170, 170, "Designer nhìn từ trái sang", "muted") +
    arr(560, 32, 300, 32, "accent") + txt(430, 24, "Người chơi cảm nhận từ phải sang", "muted"), "Sơ đồ MDA") };

  D.l04 = { cap: "Flow: thử thách tăng theo kỹ năng, dạng sóng, nằm trong vùng giữa lo âu và chán.", svg: svg(280,
    axes(70, 20, 560, 240, "Kỹ năng người chơi", "Thử thách") +
    `<polygon class="dg-band" points="70,240 70,190 560,20 560,90"/>` + txt(430, 82, "Vùng flow", "strong") +
    txt(170, 70, "Lo âu\n(quá khó)", "muted") + txt(460, 210, "Chán\n(quá dễ)", "muted") +
    path("M80,225 L150,185 L180,198 L250,150 L280,165 L350,115 L380,128 L450,80 L480,92 L545,52", "accent"), "Biểu đồ kênh flow") };

  D.l07 = { cap: "Vòng dương (+) tự khuếch đại; vòng âm (−) kéo về cân bằng.", svg: svg(230,
    box(30, 30, 110, 40, "Hạ mạng") + box(170, 30, 110, 40, "Vàng") + box(100, 120, 110, 40, "Trang bị", "accent") +
    arr(142, 50, 168, 50) + arr(235, 72, 185, 118) + arr(110, 118, 80, 72) + txt(155, 205, "Vòng dương (+): thắng càng dễ thắng", "muted") +
    box(330, 30, 110, 40, "Đội dẫn trước") + box(470, 30, 110, 40, "Tiền thưởng\ntrên đầu") + box(400, 120, 110, 40, "Đội sau lật kèo", "blue") +
    arr(442, 50, 468, 50) + arr(535, 72, 485, 118) + arr(410, 118, 380, 72) + txt(455, 205, "Vòng âm (−): kéo trận về cân bằng", "muted"), "Sơ đồ vòng phản hồi") };

  D.l08 = { cap: "Độ khó tăng dạng sóng: mỗi đỉnh cao hơn đỉnh trước, có khoảng nghỉ xen giữa.", svg: svg(250,
    axes(60, 20, 570, 210, "Thời gian chơi", "Độ khó") +
    path("M65,200 L130,160 L160,180 L250,120 L285,150 L380,85 L415,120 L520,40 L560,90", "accent") +
    txt(130, 150, "Giới thiệu", "muted small") + txt(250, 110, "Luyện", "muted small") + txt(380, 75, "Kết hợp", "muted small") + txt(520, 32, "Thử thách (boss)", "muted small") +
    txt(172, 198, "nghỉ", "muted small") + txt(296, 168, "nghỉ", "muted small") + txt(428, 138, "nghỉ", "muted small"), "Đường cong độ khó dạng sóng") };

  D.l10 = { cap: "Vật phẩm nằm trên đường cong chi phí là quá mạnh, nằm dưới là quá yếu.", svg: svg(260,
    axes(70, 20, 560, 220, "Chi phí", "Giá trị") + path("M70,220 L560,30", "") +
    `<circle class="dg-dot" cx="170" cy="181" r="7"/><circle class="dg-dot" cx="270" cy="143" r="7"/><circle class="dg-dot bad" cx="270" cy="105" r="8"/><circle class="dg-dot" cx="370" cy="104" r="7"/><circle class="dg-dot blue" cx="470" cy="110" r="8"/>` +
    txt(270, 92, "Rìu lửa: quá mạnh", "accent-t") + txt(470, 135, "Búa choáng: quá yếu", "blue-t") + txt(520, 52, "Đường cong chi phí", "muted"), "Biểu đồ cost curve") };

  D.l11 = { cap: "Ba kiểu bố cục: tuyến tính (kiểm soát nhịp), vòng lặp (đường tắt), trung tâm toả nhánh (tự chọn thứ tự).", svg: svg(200,
    txt(100, 24, "Tuyến tính", "strong") + `<circle class="dg-node" cx="30" cy="100" r="12"/><circle class="dg-node" cx="80" cy="100" r="12"/><circle class="dg-node" cx="130" cy="100" r="12"/><circle class="dg-node accent" cx="180" cy="100" r="12"/>` + arr(43, 100, 66, 100) + arr(93, 100, 116, 100) + arr(143, 100, 166, 100) +
    txt(300, 24, "Vòng lặp", "strong") + `<circle class="dg-node" cx="250" cy="70" r="12"/><circle class="dg-node" cx="350" cy="70" r="12"/><circle class="dg-node" cx="350" cy="150" r="12"/><circle class="dg-node accent" cx="250" cy="150" r="12"/>` + arr(263, 70, 336, 70) + arr(350, 83, 350, 136) + arr(337, 150, 264, 150) + `<line class="dg-arrow dash" x1="250" y1="137" x2="250" y2="84" marker-end="url(#dg-head)"/>` + txt(212, 112, "đường tắt", "muted small") +
    txt(500, 24, "Trung tâm", "strong") + `<circle class="dg-node accent" cx="500" cy="110" r="16"/><circle class="dg-node" cx="440" cy="60" r="11"/><circle class="dg-node" cx="560" cy="60" r="11"/><circle class="dg-node" cx="440" cy="165" r="11"/><circle class="dg-node" cx="560" cy="165" r="11"/>` +
    `<line class="dg-line" x1="488" y1="99" x2="449" y2="68"/><line class="dg-line" x1="512" y1="99" x2="551" y2="68"/><line class="dg-line" x1="488" y1="121" x2="449" y2="157"/><line class="dg-line" x1="512" y1="121" x2="551" y2="157"/>`, "Ba kiểu bố cục màn chơi") };

  D.l13 = { cap: "Nguồn đổ tiền vào, hố rút tiền ra. Nguồn lớn hơn hố lâu dài thì tiền mất giá.", svg: svg(240,
    box(20, 30, 130, 36, "Rơi đồ") + box(20, 80, 130, 36, "Nhiệm vụ") + box(20, 130, 130, 36, "Thưởng ngày") +
    `<rect class="dg-pool" x="230" y="55" width="140" height="110" rx="14"/>` + txt(300, 105, "Tiền của\nngười chơi", "strong") +
    box(450, 30, 130, 36, "Sửa đồ", "blue") + box(450, 80, 130, 36, "Mua vật phẩm", "blue") + box(450, 130, 130, 36, "Thuế chợ", "blue") +
    arr(152, 48, 228, 90) + arr(152, 98, 228, 105) + arr(152, 148, 228, 125) + arr(372, 90, 448, 48) + arr(372, 105, 448, 98) + arr(372, 125, 448, 148) +
    txt(85, 200, "NGUỒN", "muted") + txt(515, 200, "HỐ", "muted"), "Sơ đồ nguồn và hố") };

  D.l14 = { cap: "Xác suất có ít nhất 1 lần với tỉ lệ 1%: cần khoảng 69 lần để có 50%, 230 lần để có 90%.", svg: svg(260, (() => {
    const pts = []; for (let n = 0; n <= 300; n += 6) pts.push(`${70 + (n / 300) * 490},${220 - (1 - Math.pow(0.99, n)) * 190}`);
    return axes(70, 20, 560, 220, "Số lần thử (0–300)", "Xác suất") + `<polyline class="dg-line accent" fill="none" points="${pts.join(" ")}"/>` +
      `<line class="dg-axis dash" x1="70" y1="125" x2="183" y2="125"/><line class="dg-axis dash" x1="183" y1="125" x2="183" y2="220"/>` + txt(183, 238, "69", "muted small") + txt(110, 118, "50%", "muted small") +
      `<line class="dg-axis dash" x1="70" y1="49" x2="446" y2="49"/><line class="dg-axis dash" x1="446" y1="49" x2="446" y2="220"/>` + txt(446, 238, "230", "muted small") + txt(110, 42, "90%", "muted small");
  })(), "Biểu đồ xác suất tích luỹ") };

  D.l15 = { cap: "Ba pha của một hành động: chuẩn bị càng dài, đòn càng có trọng lượng.", svg: svg(150,
    `<rect class="dg-seg a" x="30" y="50" width="200" height="40" rx="8"/><rect class="dg-seg b" x="230" y="50" width="80" height="40"/><rect class="dg-seg c" x="310" y="50" width="260" height="40" rx="8"/>` +
    txt(130, 75, "Anticipation (chuẩn bị)", "on") + txt(270, 75, "Action", "on") + txt(440, 75, "Recovery (thu thế)", "on") +
    txt(270, 120, "↑ hit-stop vài khung khi trúng", "muted small") + txt(130, 35, "người chơi đọc được đòn", "muted small") + txt(440, 35, "bị phạt nếu đánh trượt", "muted small"), "Ba pha của hành động") };

  D.l16 = { cap: "Nhánh – nút thắt: các lựa chọn tách ra rồi hội tụ ở sự kiện bắt buộc, giữ khối lượng nội dung trong tầm kiểm soát.", svg: svg(200,
    `<circle class="dg-node accent" cx="40" cy="100" r="14"/><circle class="dg-node" cx="150" cy="50" r="11"/><circle class="dg-node" cx="150" cy="150" r="11"/><circle class="dg-node accent" cx="270" cy="100" r="14"/>` +
    `<circle class="dg-node" cx="380" cy="40" r="11"/><circle class="dg-node" cx="380" cy="100" r="11"/><circle class="dg-node" cx="380" cy="160" r="11"/><circle class="dg-node accent" cx="500" cy="100" r="14"/>` +
    arr(52, 92, 138, 56) + arr(52, 108, 138, 144) + arr(161, 56, 257, 94) + arr(161, 144, 257, 106) + arr(283, 92, 368, 44) + arr(284, 100, 368, 100) + arr(283, 108, 368, 156) + arr(391, 44, 487, 94) + arr(392, 100, 486, 100) + arr(391, 156, 487, 106) +
    txt(270, 135, "nút thắt", "muted small") + txt(500, 135, "nút thắt", "muted small") + txt(560, 104, "…", "muted"), "Sơ đồ nhánh và nút thắt") };

  D.l17 = { cap: "Phễu: tỉ lệ người chơi qua từng bước. Chỗ tụt mạnh nhất là chỗ cần quan sát trước.", svg: svg(240, (() => {
    const steps = [["Mở game", 100], ["Xong hướng dẫn", 82], ["Màn 1", 76], ["Màn 2", 70], ["Màn 3", 42], ["Màn 4", 39]];
    return steps.map(([n, v], i) => `<rect class="dg-bar ${i === 4 ? "bad" : ""}" x="170" y="${18 + i * 35}" width="${v * 3.6}" height="26" rx="6"/>` + txt(160, 36 + i * 35, n, "end") + txt(178 + v * 3.6, 36 + i * 35, v + "%", "start small")).join("") + txt(470, 180, "← tụt mạnh: quan sát ở đây", "accent-t");
  })(), "Biểu đồ phễu") };

  D.sy1 = { cap: "Máy trạng thái cho cây trồng: mỗi mũi tên có điều kiện chuyển.", svg: svg(200,
    box(20, 70, 90, 40, "Hạt") + box(140, 70, 100, 40, "Nảy mầm") + box(270, 70, 80, 40, "Lớn") + box(380, 70, 80, 40, "Chín", "accent") + box(490, 70, 90, 40, "Héo", "blue") +
    arr(112, 90, 138, 90) + arr(242, 90, 268, 90) + arr(352, 90, 378, 90) + arr(462, 90, 488, 90) +
    txt(125, 60, "được tưới", "muted small") + txt(255, 135, "30 phút", "muted small") + txt(365, 60, "60 phút", "muted small") + txt(475, 135, "bỏ 2 giờ", "muted small"), "Máy trạng thái") };

  D.en2 = { cap: "Behavior tree: Selector thử lần lượt từ trái sang, dừng ở nhánh đầu tiên thành công.", svg: svg(240,
    box(240, 15, 120, 36, "Selector ?", "accent") +
    box(20, 95, 170, 36, "Sequence → Máu thấp") + box(215, 95, 170, 36, "Sequence → Thấy địch") + box(410, 95, 170, 36, "Đi tuần") +
    `<line class="dg-line" x1="300" y1="51" x2="105" y2="95"/><line class="dg-line" x1="300" y1="51" x2="300" y2="95"/><line class="dg-line" x1="300" y1="51" x2="495" y2="95"/>` +
    box(20, 175, 80, 34, "Tìm chỗ nấp") + box(110, 175, 80, 34, "Hồi máu") + box(215, 175, 80, 34, "Trong tầm?") + box(305, 175, 80, 34, "Tấn công") +
    `<line class="dg-line" x1="105" y1="131" x2="60" y2="175"/><line class="dg-line" x1="105" y1="131" x2="150" y2="175"/><line class="dg-line" x1="300" y1="131" x2="255" y2="175"/><line class="dg-line" x1="300" y1="131" x2="345" y2="175"/>` +
    txt(495, 165, "ưu tiên thấp nhất", "muted small"), "Behavior tree") };

  D.cb1 = { cap: "Frame data của hai đòn (60 khung = 1 giây): đòn nặng trả giá bằng startup và recovery dài.", svg: svg(170, (() => {
    const row = (y, name, s, a, r) => txt(95, y + 22, name, "end") + `<rect class="dg-seg a" x="105" y="${y}" width="${s * 6}" height="30" rx="6"/><rect class="dg-seg b" x="${105 + s * 6}" y="${y}" width="${a * 6}" height="30"/><rect class="dg-seg c" x="${105 + (s + a) * 6}" y="${y}" width="${r * 6}" height="30" rx="6"/>` + txt(115 + (s + a + r) * 6, y + 21, `${s}/${a}/${r}`, "start small");
    return row(30, "Chém nhanh", 6, 3, 12) + row(85, "Chém nặng", 18, 5, 28) + txt(110, 145, "■ startup", "start muted small") + txt(220, 145, "■ active", "start muted small") + txt(320, 145, "■ recovery", "start muted small");
  })(), "Frame data") };

  D.w2 = { cap: "Cú nhảy: lên tới đỉnh trong time_to_apex, rơi nhanh hơn lúc lên (fall_gravity_mult), thả nút sớm thì nhảy thấp.", svg: svg(240,
    `<line class="dg-axis" x1="30" y1="200" x2="580" y2="200"/>` +
    path("M60,200 Q190,-10 300,40 Q360,70 420,200", "accent") + path("M60,200 Q150,70 220,95 Q270,120 300,200", "dash") +
    txt(250, 28, "giữ nút: cao 3 ô", "accent-t") + txt(190, 125, "thả sớm: thấp hơn", "muted small") +
    txt(120, 150, "lên: 0,35 giây", "muted small") + txt(395, 120, "rơi nhanh hơn ×1,6", "muted small") + `<rect class="dg-coyote" x="40" y="196" width="40" height="8" rx="3"/>` + txt(60, 222, "coyote 0,1 s", "muted small"), "Đường bay của cú nhảy") };

  GD.diagrams = D;
})();
