// Bài chuyên sâu theo ngành (phần 1): Systems, Combat, Economy, Monetization, Level, Encounter.
// Mỗi bài có lý thuyết + thực hành (practice) giống bài chính.
window.GD = window.GD || {};
GD.trackLessons = GD.trackLessons || [];

GD.trackLessons.push(
  // ───── SYSTEMS ─────
  {
    id: "sy1", track: "systems", tier: 3, time: "45 phút",
    title: "Đặc tả hệ thống: trạng thái, dữ liệu và tham số",
    summary: "Viết một hệ thống sao cho lập trình viên dựng được và designer chỉnh được mà không cần sửa code.",
    goals: ["Mô tả hệ thống bằng máy trạng thái", "Tách luật khỏi dữ liệu (data-driven)", "Thiết kế bảng tham số chỉnh được"],
    body: `
<h3>Máy trạng thái (state machine)</h3>
<p>Hầu hết hệ thống có thể mô tả bằng các <b>trạng thái</b> và <b>điều kiện chuyển</b>. Ví dụ cây trồng: <i>Hạt → Nảy mầm → Lớn → Chín → Héo</i>. Mỗi mũi tên cần ghi rõ: điều kiện (đủ 30 phút, được tưới), và chuyện gì xảy ra khi chuyển (đổi hình, phát âm thanh).</p>
<h3>Tách luật khỏi dữ liệu</h3>
<p>Luật là “cây chín sau thời gian X nếu được tưới”. Dữ liệu là “X = 30 phút với lúa, 2 giờ với bí ngô”. Khi tách được, thêm 50 loại cây chỉ là thêm 50 dòng trong bảng, không phải viết code mới.</p>
<h3>Bảng tham số</h3>
<table><tr><th>ID</th><th>Tên</th><th>Thời gian lớn (giây)</th><th>Cần tưới</th><th>Giá bán</th></tr>
<tr><td>crop_rice</td><td>Lúa</td><td>1800</td><td>Có</td><td>12</td></tr>
<tr><td>crop_pumpkin</td><td>Bí ngô</td><td>7200</td><td>Có</td><td>60</td></tr></table>
<p>Quy ước tốt: mỗi dòng có <b>ID không dấu</b>, đơn vị ghi trong tên cột, và giá trị mặc định cho cột tuỳ chọn.</p>
<h3>Trường hợp biên</h3>
<p>Hỏi: chuyện gì xảy ra khi người chơi thoát game giữa chừng? Khi hai hệ thống tác động cùng lúc (tưới trong lúc mưa)? Viết câu trả lời vào spec trước khi lập trình viên phải hỏi.</p>`,
    takeaways: ["Trạng thái + điều kiện chuyển mô tả được hầu hết hệ thống", "Luật viết một lần, dữ liệu thêm bằng bảng", "Mỗi bảng có ID, đơn vị và giá trị mặc định"],
    exercise: "Đặc tả hệ thống “cửa hàng hồi hàng” (hàng hết rồi tự có lại sau một thời gian): vẽ máy trạng thái, viết luật và thiết kế bảng tham số cho 5 món.",
    quiz: [
      { q: "Lợi ích chính của thiết kế data-driven là gì?", o: ["Game chạy nhanh hơn", "Thêm nội dung bằng dữ liệu, không cần viết code mới", "Không cần tài liệu", "Đồ hoạ đẹp hơn"], a: 1, e: "Designer chỉnh và mở rộng hệ thống chỉ bằng bảng dữ liệu." },
      { q: "Trong máy trạng thái, mỗi mũi tên chuyển cần ghi gì?", o: ["Màu sắc", "Điều kiện chuyển và hệ quả khi chuyển", "Tên lập trình viên", "Không cần ghi gì"], a: 1, e: "Điều kiện và hệ quả là phần lập trình viên cần để dựng." }
    ],
    practice: {
      ex: { title: "Máy trạng thái cho “rương hồi hàng”", html: `<div class="loop"><span>Đầy hàng</span><span>Đã mua một phần</span><span>Hết hàng</span><span>Đang hồi (đếm giờ)</span></div><p>Chuyển “Hết hàng → Đang hồi”: ngay khi món cuối được mua. Chuyển “Đang hồi → Đầy hàng”: sau <code>restock_seconds</code>. Biên: người chơi offline thì thời gian vẫn tính theo giờ máy chủ.</p>` },
      steps: ["Liệt kê các trạng thái của cửa hàng", "Viết điều kiện và hệ quả cho từng mũi tên chuyển", "Thiết kế bảng tham số 5 món", "Viết 3 trường hợp biên và cách xử lý"],
      fields: [["Các trạng thái và mũi tên chuyển", "Trạng thái A → B: điều kiện… / hệ quả…", 5], ["Bảng tham số (ID · tên · số lượng · thời gian hồi · giá)", "", 5], ["Trường hợp biên", "", 3]],
      check: ["Mọi trạng thái đều có đường vào và đường ra", "Bảng có ID không dấu và đơn vị rõ", "Có xử lý trường hợp người chơi offline"]
    }
  },
  {
    id: "sy2", track: "systems", tier: 3, time: "50 phút",
    title: "Thiết kế tiến trình: đường cong kinh nghiệm và mở khoá",
    summary: "Chọn công thức XP, tính thời gian lên cấp và đặt nhịp mở khoá nội dung.",
    goals: ["So sánh đường cong tuyến tính, đa thức, mũ", "Tính thời gian lên cấp theo giờ chơi", "Đặt nhịp mở khoá có chủ đích"],
    body: `
<h3>Ba dạng đường cong</h3>
<ul><li><b>Tuyến tính</b>: XP cần = 100 × cấp. Dễ đoán, nhưng cấp cao lên quá nhanh.</li>
<li><b>Đa thức</b>: XP cần = 100 × cấp<sup>1,5</sup>. Chậm dần vừa phải, phổ biến nhất.</li>
<li><b>Mũ</b>: XP cần = 100 × 1,15<sup>cấp</sup>. Cấp cao gần như “tường”, hợp với game chơi rất lâu.</li></ul>
<h3>Nghĩ bằng thời gian, không bằng XP</h3>
<p>Người chơi không cảm nhận “1.200 XP”, họ cảm nhận “30 phút”. Hãy đặt mục tiêu: cấp 1→10 mất 1 giờ, 10→20 mất 4 giờ… rồi tính ngược ra XP dựa trên lượng XP/giờ của người chơi ở từng giai đoạn.</p>
<h3>Nhịp mở khoá</h3>
<p>Mỗi vài cấp nên có một thứ mới: kỹ năng, khu vực, chế độ chơi. Khoảng trống quá dài (5 cấp không có gì) là nơi người chơi bỏ game. Lập bảng “cấp → phần thưởng” và kiểm tra khoảng cách giữa các phần thưởng lớn.</p>
<div class="callout">Câu hỏi kiểm tra: ở cấp nào người chơi có <b>đủ công cụ</b> để thấy game thú vị nhất? Đừng đẩy nó quá xa.</div>`,
    takeaways: ["Đa thức là lựa chọn mặc định an toàn", "Thiết kế theo giờ chơi rồi quy ra XP", "Không để khoảng trống phần thưởng quá dài"],
    exercise: "Thiết kế tiến trình 30 cấp: chọn công thức, tính tổng giờ chơi để đạt cấp 30, và lập bảng mở khoá sao cho không có khoảng trống quá 3 cấp.",
    quiz: [
      { q: "Đường cong nào khiến cấp cao gần như thành “tường”?", o: ["Tuyến tính", "Đa thức bậc thấp", "Mũ", "Hằng số"], a: 2, e: "Hàm mũ tăng rất nhanh ở cấp cao." },
      { q: "Vì sao nên thiết kế tiến trình theo thời gian chơi?", o: ["Vì XP không quan trọng", "Vì người chơi cảm nhận thời gian, không cảm nhận con số XP", "Để code dễ hơn", "Vì quy định"], a: 1, e: "Thời gian là thứ người chơi thực sự trải nghiệm." }
    ],
    practice: {
      ex: { title: "Tiến trình 30 cấp, mục tiêu 20 giờ", html: `<p>Chọn XP cần để lên cấp tiếp = 35 × cấp<sup>1,5</sup> (cấp 10 cần ~1.100 XP, cấp 29 cần ~5.500 XP). Người chơi kiếm ~1.500 XP/giờ đầu game, tăng dần tới ~4.000 XP/giờ cuối game. Tổng XP từ cấp 1 tới cấp 30 ≈ 66.000 → khoảng 21 giờ chơi.</p><p class="muted small">Lưu ý: nếu dùng hệ số 100 (100 × cấp<sup>1,5</sup>), tổng là ≈ 189.000 XP, tức khoảng 60 giờ với cùng tốc độ kiếm XP. Hệ số nhân thay đổi tổng thời gian rất nhiều, nên luôn tính lại bằng bảng tính.</p><p>Mở khoá: cấp 2 kỹ năng 2 · cấp 5 khu rừng · cấp 8 chế tạo · cấp 10 thú cưỡi · … · cấp 30 hầm ngục cuối.</p>` },
      steps: ["Chọn công thức và giải thích lý do", "Ước lượng XP/giờ ở đầu, giữa, cuối game", "Tính tổng giờ chơi tới cấp 30", "Lập bảng mở khoá và kiểm tra khoảng trống"],
      fields: [["Công thức và lý do", "", 2], ["XP/giờ theo giai đoạn và tổng giờ chơi", "", 3], ["Bảng cấp → mở khoá", "Cấp 2: … / Cấp 5: …", 6]],
      check: ["Có con số giờ chơi cụ thể", "Không khoảng trống nào quá 3 cấp", "Phần thưởng lớn rải đều, không dồn cuối"]
    }
  },
  {
    id: "sy3", track: "systems", tier: 4, time: "45 phút",
    title: "Hệ thống liên kết và tình huống nảy sinh",
    summary: "Thiết kế các hệ thống “nói chuyện” với nhau để tạo ra tình huống designer không viết sẵn.",
    goals: ["Dùng ma trận tương tác", "Hiểu luật đơn giản tạo hệ quả phức tạp", "Phát hiện và xử lý khai thác (exploit)"],
    body: `
<h3>Luật nhỏ, hệ quả lớn</h3>
<p>Game hệ thống (systemic) cho các yếu tố tác động lẫn nhau theo luật chung: lửa đốt cỏ, cỏ cháy lan, gió đẩy lửa, mưa dập lửa. Người chơi tự nghĩ ra cách dùng những luật này để giải quyết vấn đề.</p>
<h3>Ma trận tương tác</h3>
<table><tr><th></th><th>Lửa</th><th>Nước</th><th>Điện</th></tr>
<tr><td>Cỏ</td><td>Cháy lan</td><td>—</td><td>—</td></tr>
<tr><td>Nước</td><td>Dập tắt, tạo hơi</td><td>—</td><td>Dẫn điện</td></tr>
<tr><td>Kim loại</td><td>Nóng lên</td><td>Gỉ (chậm)</td><td>Dẫn điện</td></tr></table>
<p>Mỗi ô là một luật. Ô trống là cơ hội hoặc là lỗ hổng.</p>
<h3>Khai thác (exploit)</h3>
<p>Hệ thống càng mở càng dễ có cách “phá game”: ví dụ đặt thùng nước để quái không bao giờ tới gần. Câu hỏi: khai thác đó có <b>vui và tốn công</b> không? Nếu có, giữ lại như phần thưởng cho sự sáng tạo. Nếu nó biến game thành nhàm chán, sửa luật gốc thay vì vá từng trường hợp.</p>`,
    takeaways: ["Luật chung, áp cho mọi đối tượng", "Ma trận tương tác giúp thấy lỗ hổng và cơ hội", "Sửa luật gốc thay vì vá từng trường hợp"],
    exercise: "Thiết kế ma trận tương tác 4×4 cho một game phiêu lưu (ví dụ: lửa, nước, gió, băng × gỗ, đá, kim loại, sinh vật). Viết 3 tình huống nảy sinh người chơi có thể tạo ra và 1 khai thác cần xử lý.",
    quiz: [
      { q: "Ô trống trong ma trận tương tác cho biết gì?", o: ["Không có gì quan trọng", "Một cơ hội thiết kế hoặc một lỗ hổng", "Lỗi lập trình", "Phải xoá hàng đó"], a: 1, e: "Ô trống là nơi người chơi có thể bất ngờ hoặc thất vọng." },
      { q: "Khi phát hiện khai thác làm game nhàm chán, nên làm gì?", o: ["Vá riêng trường hợp đó", "Sửa luật gốc gây ra nó", "Bỏ qua", "Cấm người chơi"], a: 1, e: "Vá lẻ tẻ sẽ để lại nhiều khai thác tương tự." }
    ],
    practice: {
      ex: { title: "Ba tình huống nảy sinh từ ma trận", html: `<ol><li>Đốt cỏ để lửa lan về phía trại địch theo chiều gió.</li><li>Đổ nước rồi bắn tên điện để làm tê liệt cả nhóm quái.</li><li>Đóng băng mặt hồ để đi qua thay vì tìm cầu.</li></ol><p>Khai thác: đốt cỏ quanh mình liên tục để quái không tới gần → sửa luật: cỏ cháy rồi cần 10 phút mới mọc lại.</p>` },
      steps: ["Chọn 4 yếu tố tác động và 4 loại vật liệu", "Điền 16 ô của ma trận", "Viết 3 tình huống nảy sinh", "Tìm 1 khai thác và cách sửa luật gốc"],
      fields: [["Ma trận 4×4", "Hàng: vật liệu · Cột: yếu tố · Ô: luật", 6], ["3 tình huống nảy sinh", "", 4], ["Khai thác và cách sửa", "", 3]],
      check: ["Mỗi ô là một luật rõ ràng", "Tình huống không được viết sẵn trong màn chơi", "Cách sửa khai thác nằm ở luật gốc"]
    }
  },

  // ───── COMBAT ─────
  {
    id: "cb1", track: "combat", tier: 3, time: "45 phút",
    title: "Giải phẫu một đòn đánh: frame data",
    summary: "Khởi động, gây sát thương, thu đòn: ba con số quyết định cảm giác và độ cân bằng của mọi đòn đánh.",
    goals: ["Đọc và viết frame data", "Hiểu hitbox và hurtbox", "Thiết kế cửa sổ huỷ đòn (cancel)"],
    body: `
<h3>Ba pha của đòn đánh (tính bằng khung hình, 60 khung = 1 giây)</h3>
<ul><li><b>Startup</b>: từ lúc bấm tới lúc đòn có thể trúng. Dài = dễ bị phản đòn, dễ đọc.</li>
<li><b>Active</b>: số khung đòn có thể gây sát thương.</li>
<li><b>Recovery</b>: thu đòn, không làm gì được. Dài = bị phạt nếu đánh trượt.</li></ul>
<table><tr><th>Đòn</th><th>Startup</th><th>Active</th><th>Recovery</th><th>Sát thương</th></tr>
<tr><td>Chém nhanh</td><td>6</td><td>3</td><td>12</td><td>10</td></tr>
<tr><td>Chém nặng</td><td>18</td><td>5</td><td>28</td><td>35</td></tr></table>
<h3>Hitbox và hurtbox</h3>
<p><b>Hitbox</b> là vùng gây sát thương của đòn. <b>Hurtbox</b> là vùng nhận sát thương của nhân vật. Hitbox to hơn hình vũ khí một chút giúp người chơi thấy “trúng là trúng”.</p>
<h3>Cancel và combo</h3>
<p>Cho phép huỷ recovery của đòn này để ra đòn khác trong một cửa sổ nhỏ, tạo combo. Cửa sổ rộng = dễ chơi; hẹp = kỹ năng cao.</p>
<div class="callout">Quy tắc: đòn càng mạnh thì startup + recovery càng dài. Sức mạnh phải trả bằng rủi ro.</div>`,
    takeaways: ["Startup – Active – Recovery là ngôn ngữ chung của combat", "Đòn mạnh phải trả giá bằng thời gian", "Cancel window quyết định độ khó combo"],
    exercise: "Thiết kế bộ 4 đòn cho một nhân vật cận chiến (nhanh, nặng, tầm xa, đòn đặc biệt) với frame data đầy đủ và giải thích vai trò từng đòn.",
    quiz: [
      { q: "Pha nào khiến người chơi bị phạt khi đánh trượt?", o: ["Startup", "Active", "Recovery", "Hit-stop"], a: 2, e: "Trong recovery nhân vật không thể làm gì, đối thủ có thể phản đòn." },
      { q: "Hurtbox là gì?", o: ["Vùng gây sát thương", "Vùng nhận sát thương", "Thanh máu", "Hiệu ứng trúng đòn"], a: 1, e: "Hurtbox là nơi nhân vật có thể bị đánh trúng." }
    ],
    practice: {
      ex: { title: "Bộ đòn của “Kiếm sĩ”", html: `<table><tr><th>Đòn</th><th>S/A/R</th><th>ST</th><th>Vai trò</th></tr><tr><td>Chém nhanh</td><td>6/3/12</td><td>10</td><td>Thăm dò, mở combo</td></tr><tr><td>Chém nặng</td><td>18/5/28</td><td>35</td><td>Phạt đối thủ hở</td></tr><tr><td>Đâm xa</td><td>12/4/20</td><td>18</td><td>Giữ khoảng cách</td></tr><tr><td>Xoay kiếm</td><td>14/10/30</td><td>25</td><td>Thoát vây</td></tr></table>` },
      steps: ["Chọn kiểu nhân vật và lối chơi mong muốn", "Thiết kế 4 đòn với frame data và sát thương", "Kiểm tra: đòn mạnh có trả giá bằng thời gian không?", "Thiết kế 1 combo và cửa sổ cancel"],
      fields: [["Nhân vật và lối chơi", "", 2], ["Bảng 4 đòn (startup/active/recovery/sát thương/vai trò)", "", 6], ["Combo và cửa sổ cancel", "", 3]],
      check: ["Mỗi đòn có vai trò khác nhau", "Sát thương tỉ lệ với rủi ro", "Combo có cửa sổ cancel cụ thể (số khung)"]
    }
  },
  {
    id: "cb2", track: "combat", tier: 3, time: "45 phút",
    title: "Thiết kế kẻ địch và boss",
    summary: "Kẻ địch là câu hỏi, người chơi là câu trả lời. Boss là bài kiểm tra cuối chương.",
    goals: ["Thiết kế kẻ địch có câu hỏi rõ ràng", "Báo đòn (telegraph) dễ đọc", "Chia boss thành các giai đoạn"],
    body: `
<h3>Mỗi kẻ địch là một câu hỏi</h3>
<ul><li>Lính khiên hỏi: “bạn có biết đánh vòng sau không?”</li>
<li>Cung thủ hỏi: “bạn có biết áp sát hoặc tìm chỗ nấp không?”</li>
<li>Kẻ tự nổ hỏi: “bạn có biết giữ khoảng cách không?”</li></ul>
<p>Nếu hai kẻ địch hỏi cùng một câu, một trong hai là thừa.</p>
<h3>Báo đòn</h3>
<p>Mọi đòn nguy hiểm cần tín hiệu đủ sớm: tư thế rõ, ánh sáng, âm thanh riêng. Đòn càng mạnh, báo càng lâu. Người chơi chết vì không đọc được đòn sẽ thấy game bất công.</p>
<h3>Cấu trúc boss</h3>
<ol><li><b>Giai đoạn 1</b>: 2–3 đòn cơ bản, người chơi học nhịp.</li>
<li><b>Giai đoạn 2</b> (khoảng 60% máu): thêm đòn mới hoặc biến thể nhanh hơn.</li>
<li><b>Giai đoạn 3</b> (khoảng 25% máu): kết hợp, áp lực cao, nhưng vẫn dùng ngôn ngữ đã dạy.</li></ol>
<p>Boss tốt kiểm tra kỹ năng mà chương đó đã dạy, không đưa ra luật hoàn toàn mới.</p>`,
    takeaways: ["Mỗi kẻ địch đặt một câu hỏi khác nhau", "Đòn mạnh cần báo đòn lâu và rõ", "Boss kiểm tra kỹ năng đã dạy, theo giai đoạn"],
    exercise: "Thiết kế 3 kẻ địch thường (mỗi con một câu hỏi) và 1 boss 3 giai đoạn kiểm tra các kỹ năng đó.",
    quiz: [
      { q: "Hai kẻ địch “hỏi cùng một câu” có vấn đề gì?", o: ["Không vấn đề", "Một trong hai là thừa về mặt thiết kế", "Game quá khó", "Thiếu đồ hoạ"], a: 1, e: "Chúng không thêm thử thách mới cho người chơi." },
      { q: "Boss tốt nên kiểm tra điều gì?", o: ["Luật hoàn toàn mới", "Kỹ năng chương đó đã dạy", "May mắn", "Tốc độ mạng"], a: 1, e: "Boss là bài thi cuối chương." }
    ],
    practice: {
      ex: { title: "Boss “Người giữ cầu”", html: `<p>Kỹ năng chương: né lăn, đỡ đòn, đánh vào lưng.</p><ol><li>GĐ1: chém ngang (báo 0,8 giây, né lăn), đập khiên (đỡ được).</li><li>GĐ2 (60%): thêm lao tới, sau đó lộ lưng 1,5 giây.</li><li>GĐ3 (25%): chém ngang hai lần liên tiếp + lao tới, cầu sập dần thu hẹp không gian.</li></ol>` },
      steps: ["Liệt kê kỹ năng mà chương dạy", "Thiết kế 3 kẻ địch, mỗi con hỏi một câu", "Thiết kế boss 3 giai đoạn", "Ghi cách báo đòn cho mỗi đòn nguy hiểm"],
      fields: [["Kỹ năng chương dạy", "", 2], ["3 kẻ địch và câu hỏi của chúng", "", 4], ["Boss: 3 giai đoạn và báo đòn", "", 6]],
      check: ["Không có hai kẻ địch cùng câu hỏi", "Mỗi đòn nguy hiểm có báo đòn", "Boss chỉ dùng kỹ năng đã dạy"]
    }
  },
  {
    id: "cb3", track: "combat", tier: 4, time: "50 phút",
    title: "Cân bằng chiến đấu bằng công thức",
    summary: "Giáp, chí mạng, TTK và ma trận khắc chế: biến cảm giác “hơi mạnh” thành con số kiểm chứng được.",
    goals: ["Dùng công thức giảm sát thương", "Tính sát thương kỳ vọng có chí mạng", "Lập ma trận khắc chế"],
    body: `
<h3>Công thức giáp phổ biến</h3>
<p>Giảm sát thương = Giáp / (Giáp + K). Với K = 100: 100 giáp giảm 50%, 200 giáp giảm 67%. Ưu điểm: không bao giờ đạt 100%, mỗi điểm giáp thêm có giá trị giảm dần.</p>
<h3>Sát thương kỳ vọng</h3>
<p>Kỳ vọng = Sát thương × (1 + Tỉ lệ chí mạng × (Hệ số chí mạng − 1)). Ví dụ 100 sát thương, 20% chí mạng, x2 → 120 trung bình. So sánh vũ khí bằng con số này thay vì nhìn sát thương gốc.</p>
<h3>TTK</h3>
<p>TTK = Máu mục tiêu / DPS hiệu dụng. Đặt mục tiêu TTK theo cảm giác mong muốn: game chiến thuật 0,3–0,6 giây, game hành động nhập vai 3–10 giây với quái thường.</p>
<h3>Ma trận khắc chế</h3>
<table><tr><th>Tấn công \\ Phòng thủ</th><th>Nặng</th><th>Nhanh</th><th>Tầm xa</th></tr>
<tr><td>Nặng</td><td>1,0</td><td>1,3</td><td>0,8</td></tr><tr><td>Nhanh</td><td>0,8</td><td>1,0</td><td>1,3</td></tr><tr><td>Tầm xa</td><td>1,3</td><td>0,8</td><td>1,0</td></tr></table>
<p>Mỗi hàng có một lợi thế và một bất lợi: không lựa chọn nào luôn thắng.</p>`,
    takeaways: ["Giáp / (Giáp + K) giảm dần giá trị, không chạm 100%", "So sánh bằng sát thương kỳ vọng", "Ma trận khắc chế ngăn một lựa chọn thống trị"],
    exercise: "Lập bảng cho 4 vũ khí (sát thương, tốc độ, chí mạng) và 3 loại giáp. Tính DPS kỳ vọng sau giáp và TTK cho mỗi cặp, chỉnh để mỗi vũ khí là tốt nhất với ít nhất một loại giáp.",
    quiz: [
      { q: "Với công thức Giáp/(Giáp+100), 100 giáp giảm bao nhiêu sát thương?", o: ["100%", "50%", "10%", "25%"], a: 1, e: "100 / (100 + 100) = 0,5." },
      { q: "100 sát thương, 25% chí mạng, hệ số x2. Sát thương kỳ vọng?", o: ["100", "125", "150", "200"], a: 1, e: "100 × (1 + 0,25 × 1) = 125." }
    ],
    practice: {
      ex: { title: "Kiểm tra vũ khí bằng TTK", html: `<p>Quái 500 máu, 100 giáp (giảm 50%). Kiếm: 50 ST × 2 đòn/giây, 20% chí mạng x2 → DPS kỳ vọng 120 → sau giáp 60 → TTK 8,3 giây. Búa: 150 ST × 0,6 đòn/giây, 5% chí mạng → DPS 94,5 → sau giáp 47 → TTK 10,6 giây. Búa yếu hơn → thêm “xuyên giáp 30%” cho búa.</p>` },
      steps: ["Chọn giá trị K cho công thức giáp", "Nhập 4 vũ khí và 3 loại giáp", "Tính DPS kỳ vọng sau giáp và TTK mỗi cặp", "Chỉnh để mỗi vũ khí thắng ít nhất một cặp"],
      fields: [["Giá trị K và lý do", "", 2], ["Bảng vũ khí × giáp (TTK)", "", 6], ["Điều chỉnh và lý do", "", 3]],
      check: ["Có dùng sát thương kỳ vọng", "Mỗi vũ khí tốt nhất ở ít nhất một tình huống", "Thay đổi có giải thích bằng số"]
    }
  },

  // ───── ECONOMY ─────
  {
    id: "ec1", track: "economy", tier: 3, time: "50 phút",
    title: "Mô hình hoá kinh tế bằng bảng tính",
    summary: "Dựng mô hình nguồn – hố theo phân khúc người chơi để dự báo trước khi phát hành.",
    goals: ["Dựng bảng nguồn – hố theo giờ chơi", "Mô phỏng theo phân khúc người chơi", "Đọc dấu hiệu lạm phát và thiểu phát"],
    body: `
<h3>Cấu trúc một mô hình</h3>
<ol><li><b>Phân khúc</b>: người chơi ít, trung bình, nhiều (giờ/ngày, hành vi).</li>
<li><b>Nguồn</b>: mỗi nguồn ghi lượng/giờ hoặc lượng/lần và tần suất.</li>
<li><b>Hố</b>: chi tiêu bắt buộc (sửa đồ) và tự nguyện (mua trang trí).</li>
<li><b>Số dư theo ngày</b>: cộng dồn cho mỗi phân khúc.</li></ol>
<h3>Hai chỉ số đọc nhanh</h3>
<ul><li><b>Tỉ lệ hố/nguồn</b>: dưới 0,7 kéo dài là dấu hiệu lạm phát; trên 1 là người chơi luôn thiếu tiền (thiểu phát, dễ nản).</li>
<li><b>Ngày thứ N mua được món mục tiêu</b>: so với thiết kế mong muốn.</li></ul>
<h3>Mô hình sai cũng có ích</h3>
<p>Không mô hình nào đúng hoàn toàn. Giá trị của nó là chỉ ra <b>giả định nhạy cảm nhất</b>: nếu tăng nguồn 10% mà thời điểm lạm phát sớm hơn 1 tuần, đó là chỗ cần theo dõi khi phát hành.</p>`,
    takeaways: ["Mô hình theo phân khúc, không theo người chơi trung bình", "Tỉ lệ hố/nguồn là chỉ số nhanh", "Tìm giả định nhạy cảm nhất"],
    exercise: "Dựng mô hình 60 ngày cho một game nhập vai: 3 phân khúc, 4 nguồn, 4 hố. Tìm giả định nhạy cảm nhất bằng cách đổi từng tham số ±20%.",
    quiz: [
      { q: "Tỉ lệ hố/nguồn 0,5 kéo dài cho thấy gì?", o: ["Thiểu phát", "Lạm phát", "Kinh tế hoàn hảo", "Không có ý nghĩa"], a: 1, e: "Tiền vào gấp đôi tiền ra, tích tụ dần." },
      { q: "Vì sao phải mô hình theo phân khúc?", o: ["Cho đẹp", "Người chơi nhiều và ít có trải nghiệm kinh tế rất khác nhau", "Vì không có dữ liệu", "Không cần"], a: 1, e: "Trung bình che mất người chơi ở hai đầu." }
    ],
    practice: {
      ex: { title: "Phân tích độ nhạy", html: `<table><tr><th>Thay đổi</th><th>Ngày lạm phát (người chơi nhiều)</th></tr><tr><td>Gốc</td><td>Ngày 24</td></tr><tr><td>Rơi vàng +20%</td><td>Ngày 17</td></tr><tr><td>Phí sửa đồ +20%</td><td>Ngày 29</td></tr><tr><td>Nhiệm vụ ngày +20%</td><td>Ngày 23</td></tr></table><p>Kết luận: rơi vàng là giả định nhạy cảm nhất, cần theo dõi đầu tiên.</p>` },
      steps: ["Định nghĩa 3 phân khúc người chơi", "Liệt kê 4 nguồn, 4 hố với số liệu", "Tính số dư 60 ngày cho mỗi phân khúc", "Đổi từng tham số ±20% và ghi kết quả"],
      fields: [["Phân khúc người chơi", "", 3], ["Nguồn và hố (số liệu)", "", 6], ["Kết quả độ nhạy và kết luận", "", 4]],
      check: ["Có ít nhất 3 phân khúc", "Có tỉ lệ hố/nguồn cho từng phân khúc", "Chỉ ra giả định nhạy cảm nhất"]
    }
  },
  {
    id: "ec2", track: "economy", tier: 3, time: "45 phút",
    title: "Định giá và nhịp phần thưởng",
    summary: "Giá trị theo giờ chơi, lịch thưởng cố định và biến đổi, và cách giữ phần thưởng có ý nghĩa.",
    goals: ["Định giá theo giờ chơi", "Phân biệt các lịch thưởng", "Dùng neo giá (anchoring) có trách nhiệm"],
    body: `
<h3>Đơn vị chung: giờ chơi</h3>
<p>Quy mọi giá về “bao nhiêu phút chơi”. Thanh kiếm 3.000 vàng với người kiếm 1.000 vàng/giờ là 3 giờ công. Câu hỏi thiết kế: món này có <b>đáng 3 giờ</b> với người chơi không?</p>
<h3>Lịch thưởng</h3>
<ul><li><b>Cố định</b>: xong 10 trận nhận rương. Dễ đoán, tạo mục tiêu rõ.</li>
<li><b>Biến đổi</b>: mỗi trận có cơ hội rơi đồ. Hấp dẫn, nhưng dùng quá đà dễ thành ép buộc.</li>
<li><b>Kết hợp</b>: rơi ngẫu nhiên + đảm bảo sau N lần (pity) là cân bằng tốt.</li></ul>
<h3>Neo giá</h3>
<p>Người chơi đánh giá giá trị so với món bên cạnh. Món 5.000 vàng làm món 3.000 vàng trông hợp lý. Dùng để giúp người chơi hiểu thang giá trị, không dùng để che giá thật.</p>`,
    takeaways: ["Định giá bằng giờ chơi", "Kết hợp thưởng cố định và biến đổi có pity", "Neo giá để làm rõ, không để đánh lừa"],
    exercise: "Định giá 10 món trong cửa hàng của một game theo “giờ chơi”, và thiết kế lịch thưởng cho chế độ hằng ngày gồm một phần cố định và một phần biến đổi.",
    quiz: [
      { q: "Vì sao nên quy giá về giờ chơi?", o: ["Để giá đẹp", "Để so được với công sức người chơi bỏ ra", "Vì luật", "Không cần thiết"], a: 1, e: "Người chơi cảm nhận giá bằng thời gian đã bỏ ra." },
      { q: "Lịch thưởng nào dễ đoán và tạo mục tiêu rõ?", o: ["Biến đổi", "Cố định", "Ngẫu nhiên hoàn toàn", "Không có thưởng"], a: 1, e: "Người chơi biết chính xác cần làm gì để nhận." }
    ],
    practice: {
      ex: { title: "Định giá theo giờ chơi", html: `<p>Thu nhập: 1.000 vàng/giờ. Thuốc hồi máu 50 (3 phút) · Kiếm thép 3.000 (3 giờ) · Áo choàng hiếm 12.000 (12 giờ, mục tiêu cả tuần). Rương ngày: cố định 200 vàng + 10% cơ hội đá quý, đảm bảo sau 7 ngày.</p>` },
      steps: ["Xác định thu nhập/giờ của người chơi trung bình", "Định giá 10 món theo giờ chơi", "Thiết kế lịch thưởng ngày", "Kiểm tra món nào “không đáng” thời gian"],
      fields: [["Thu nhập/giờ và giả định", "", 2], ["10 món: giá · giờ chơi · lý do", "", 7], ["Lịch thưởng ngày", "", 3]],
      check: ["Mọi giá có quy đổi giờ chơi", "Có cả mục tiêu ngắn và dài", "Phần biến đổi có đảm bảo"]
    }
  },
  {
    id: "ec3", track: "economy", tier: 4, time: "45 phút",
    title: "Vận hành kinh tế sau phát hành",
    summary: "Chỉ số theo dõi, dấu hiệu bot, và cách điều chỉnh kinh tế đang sống mà không làm người chơi phẫn nộ.",
    goals: ["Chọn bộ chỉ số theo dõi kinh tế", "Nhận diện bot và khai thác", "Điều chỉnh kinh tế có kế hoạch"],
    body: `
<h3>Chỉ số cần theo dõi</h3>
<ul><li><b>Tổng tiền trong game</b> theo ngày.</li>
<li><b>Tài sản trung vị</b> (không phải trung bình) của người chơi hoạt động.</li>
<li><b>Tỉ lệ hố/nguồn</b> theo ngày.</li>
<li><b>Giá chợ</b> của 10 món tham chiếu.</li>
<li><b>Mức chênh lệch giàu nghèo</b>: top 1% giữ bao nhiêu % tổng tiền.</li></ul>
<h3>Dấu hiệu bot</h3>
<p>Tài khoản chơi 20 giờ/ngày, đường đi lặp lại y hệt, chuyển toàn bộ tài sản cho một tài khoản khác. Bot đẩy nguồn tăng vọt và giá chợ giảm.</p>
<h3>Điều chỉnh không gây phẫn nộ</h3>
<ul><li>Ưu tiên <b>thêm hố hấp dẫn</b> hơn là cắt nguồn.</li>
<li>Thông báo trước, giải thích lý do.</li>
<li>Thay đổi từng bước nhỏ, đo, rồi mới thay đổi tiếp.</li></ul>`,
    takeaways: ["Dùng trung vị, không dùng trung bình", "Bot làm nguồn tăng và giá chợ giảm", "Thêm hố hấp dẫn trước khi cắt nguồn"],
    exercise: "Thiết kế bảng điều khiển (dashboard) kinh tế: 6 chỉ số, ngưỡng cảnh báo cho từng chỉ số, và kế hoạch phản ứng khi mỗi ngưỡng bị vượt.",
    quiz: [
      { q: "Vì sao dùng tài sản trung vị thay vì trung bình?", o: ["Dễ tính hơn", "Trung bình bị kéo lệch bởi vài người cực giàu", "Không khác gì", "Theo quy định"], a: 1, e: "Một vài tài khoản giàu (hoặc bot) làm trung bình sai lệch." },
      { q: "Cách điều chỉnh ít gây phẫn nộ nhất thường là?", o: ["Cắt nguồn đột ngột", "Thêm hố hấp dẫn", "Xoá tiền người chơi", "Không làm gì"], a: 1, e: "Người chơi tự nguyện tiêu tiền vào thứ họ muốn." }
    ],
    practice: {
      ex: { title: "Ngưỡng cảnh báo", html: `<table><tr><th>Chỉ số</th><th>Ngưỡng</th><th>Phản ứng</th></tr><tr><td>Hố/nguồn</td><td>&lt; 0,6 trong 7 ngày</td><td>Mở sự kiện trang trí giới hạn</td></tr><tr><td>Giá quặng</td><td>Giảm &gt; 40% trong 3 ngày</td><td>Kiểm tra bot khu mỏ</td></tr><tr><td>Top 1% giữ</td><td>&gt; 30% tổng tiền</td><td>Xem lại phần thưởng cuối game</td></tr></table>` },
      steps: ["Chọn 6 chỉ số", "Đặt ngưỡng cảnh báo cho từng chỉ số", "Viết phản ứng khi vượt ngưỡng", "Viết thông báo mẫu gửi người chơi cho một thay đổi"],
      fields: [["6 chỉ số và ngưỡng", "", 6], ["Kế hoạch phản ứng", "", 5], ["Thông báo mẫu gửi người chơi", "", 4]],
      check: ["Có dùng trung vị", "Mỗi ngưỡng có phản ứng cụ thể", "Thông báo giải thích lý do thay đổi"]
    }
  },

  // ───── MONETIZATION & LIVEOPS ─────
  {
    id: "mo1", track: "monetization", tier: 3, time: "45 phút",
    title: "Chỉ số kinh doanh của game",
    summary: "DAU, retention, conversion, ARPDAU, LTV: đọc được và nối được chúng với quyết định thiết kế.",
    goals: ["Hiểu và tính các chỉ số chính", "Nối chỉ số với tính năng", "Tránh tối ưu một chỉ số mà hại trải nghiệm"],
    body: `
<h3>Các chỉ số chính</h3>
<ul><li><b>DAU / MAU</b>: người chơi hoạt động mỗi ngày / tháng. DAU/MAU cao = chơi thường xuyên.</li>
<li><b>Retention D1/D7/D30</b>: % người quay lại.</li>
<li><b>Conversion</b>: % người chơi từng trả tiền.</li>
<li><b>ARPDAU</b>: doanh thu trung bình mỗi người chơi hoạt động mỗi ngày.</li>
<li><b>ARPPU</b>: doanh thu trung bình mỗi người trả tiền.</li>
<li><b>LTV</b>: tổng doanh thu trung bình một người chơi mang lại trong vòng đời.</li></ul>
<h3>Công thức ước lượng đơn giản</h3>
<p>LTV ≈ ARPDAU × số ngày hoạt động trung bình. Số ngày hoạt động phụ thuộc mạnh vào retention: tăng D30 thường có giá trị hơn tăng giá.</p>
<h3>Nối với thiết kế</h3>
<p>Retention D1 thấp → xem FTUE. D7 thấp → vòng meta yếu. Conversion thấp nhưng ARPPU cao → thiếu gói nhỏ cho người mới trả lần đầu.</p>
<div class="callout">Tối ưu một chỉ số bằng mọi giá (ví dụ ép mua) thường làm sụt retention và cả LTV về sau.</div>`,
    takeaways: ["LTV phụ thuộc mạnh vào retention", "Mỗi chỉ số trỏ tới một phần thiết kế", "Không tối ưu một chỉ số bằng mọi giá"],
    exercise: "Cho số liệu: DAU 50.000, conversion 3%, ARPPU 200.000đ/tháng, D30 8%. Tính doanh thu tháng, ARPDAU, và đề xuất 2 thay đổi thiết kế có thể cải thiện LTV kèm chỉ số bạn sẽ theo dõi.",
    quiz: [
      { q: "D1 retention thấp thường chỉ ra vấn đề ở đâu?", o: ["Vòng meta", "Trải nghiệm lần đầu (FTUE)", "Cửa hàng", "Mùa giải"], a: 1, e: "Ngày đầu tiên phụ thuộc vào ấn tượng ban đầu." },
      { q: "ARPPU là gì?", o: ["Doanh thu mỗi người chơi", "Doanh thu mỗi người trả tiền", "Số người trả tiền", "Lợi nhuận"], a: 1, e: "Average Revenue Per Paying User." }
    ],
    practice: {
      ex: { title: "Đọc bảng số", html: `<p>DAU 50.000 · conversion 3% → ~1.500 người trả · ARPPU 200.000đ → doanh thu ~300 triệu/tháng · ARPDAU ≈ 300tr / (50.000 × 30) ≈ 200đ. D30 chỉ 8% → ưu tiên vòng meta và sự kiện tuần trước khi thêm gói mới.</p>` },
      steps: ["Tính doanh thu tháng và ARPDAU", "Chẩn đoán điểm yếu từ các chỉ số", "Đề xuất 2 thay đổi thiết kế", "Chọn chỉ số theo dõi cho mỗi thay đổi"],
      fields: [["Phép tính", "", 3], ["Chẩn đoán", "", 3], ["2 đề xuất + chỉ số theo dõi", "", 5]],
      check: ["Phép tính đúng đơn vị", "Đề xuất nhắm đúng điểm yếu", "Có chỉ số đo kết quả"]
    }
  },
  {
    id: "mo2", track: "monetization", tier: 3, time: "45 phút",
    title: "Thiết kế sự kiện và lịch live ops",
    summary: "Các loại sự kiện, nhịp lịch, và cách làm sự kiện mới mà không tốn nhiều nội dung.",
    goals: ["Phân loại sự kiện", "Lên lịch live ops theo nhịp", "Tái sử dụng nội dung thông minh"],
    body: `
<h3>Các loại sự kiện</h3>
<ul><li><b>Thu thập</b>: làm nhiệm vụ nhận vật phẩm sự kiện, đổi quà.</li>
<li><b>Thi đấu</b>: bảng xếp hạng có thời hạn.</li>
<li><b>Cộng đồng</b>: cả server cùng góp để mở thưởng chung.</li>
<li><b>Luật đặc biệt</b>: chế độ chơi đổi luật (chỉ dùng cung, trọng lực thấp).</li>
<li><b>Nội dung mới</b>: chương truyện, boss giới hạn thời gian.</li></ul>
<h3>Nhịp lịch</h3>
<p>Xen kẽ sự kiện nặng và nhẹ. Không chồng hai sự kiện đòi nhiều thời gian cùng lúc. Có tuần “nghỉ” để người chơi không kiệt sức.</p>
<h3>Tái sử dụng</h3>
<p>Luật đặc biệt và đổi chủ đề cho phép tạo sự kiện mới từ màn chơi cũ. Một khung sự kiện tốt dùng được cả năm, chỉ thay dữ liệu và hình ảnh.</p>`,
    takeaways: ["Mỗi loại sự kiện nuôi một động lực khác", "Xen nặng – nhẹ, có tuần nghỉ", "Khung sự kiện dùng lại, đổi dữ liệu"],
    exercise: "Lên lịch live ops 12 tuần cho một game: ghi loại sự kiện mỗi tuần, mức độ nặng/nhẹ, nội dung tái sử dụng và chỉ số mục tiêu.",
    quiz: [
      { q: "Sự kiện cả server cùng góp để mở thưởng nuôi động lực nào?", o: ["Cạnh tranh", "Kết nối cộng đồng", "Sưu tầm", "Thư giãn"], a: 1, e: "Người chơi cùng hướng tới một mục tiêu chung." },
      { q: "Vì sao cần tuần “nghỉ” trong lịch?", o: ["Tiết kiệm tiền", "Tránh người chơi kiệt sức", "Do máy chủ", "Không cần"], a: 1, e: "Áp lực liên tục khiến người chơi bỏ game." }
    ],
    practice: {
      ex: { title: "4 tuần đầu của lịch", html: `<table><tr><th>Tuần</th><th>Sự kiện</th><th>Nặng/nhẹ</th><th>Tái sử dụng</th></tr><tr><td>1</td><td>Thu thập đèn lồng</td><td>Nhẹ</td><td>Bản đồ cũ, vật phẩm mới</td></tr><tr><td>2</td><td>Boss giới hạn</td><td>Nặng</td><td>Boss cũ + luật mới</td></tr><tr><td>3</td><td>Nghỉ (đăng nhập nhận quà)</td><td>Rất nhẹ</td><td>—</td></tr><tr><td>4</td><td>Đua bảng xếp hạng</td><td>Nặng</td><td>Chế độ có sẵn</td></tr></table>` },
      steps: ["Chọn game và đối tượng", "Lên 12 tuần sự kiện", "Đánh dấu nặng/nhẹ và kiểm tra nhịp", "Ghi chỉ số mục tiêu cho từng sự kiện"],
      fields: [["Game và đối tượng", "", 2], ["Lịch 12 tuần", "Tuần · sự kiện · nặng/nhẹ · tái sử dụng", 10], ["Chỉ số mục tiêu", "", 3]],
      check: ["Không có hai tuần nặng liền nhau quá 2 lần", "Có ít nhất 1 tuần nghỉ", "Ít nhất một nửa sự kiện tái sử dụng nội dung"]
    }
  },
  {
    id: "mo3", track: "monetization", tier: 4, time: "45 phút",
    title: "Cửa hàng và ưu đãi có trách nhiệm",
    summary: "Bố cục cửa hàng, gói khởi đầu, mức giá, và các quy định cần biết về vật phẩm ngẫu nhiên.",
    goals: ["Thiết kế bố cục và mức giá", "Thiết kế gói ưu đãi minh bạch", "Nắm quy định cơ bản về loot box"],
    body: `
<h3>Bố cục cửa hàng</h3>
<ul><li>Mục nổi bật luân phiên (mỹ phẩm theo mùa).</li><li>Gói tiền tệ với 4–6 mức giá.</li><li>Mục cố định: battle pass, gói tiện ích.</li></ul>
<h3>Gói khởi đầu</h3>
<p>Gói giá thấp cho người chưa từng trả tiền, giá trị rõ ràng, chỉ mua được một lần. Mục tiêu: giúp người chơi thử trả tiền với rủi ro thấp, không phải ép.</p>
<h3>Minh bạch</h3>
<ul><li>Hiển thị giá bằng tiền thật bên cạnh tiền ảo.</li><li>Gói tiền ảo không để lại số dư lẻ “buộc” phải mua thêm.</li><li>Công bố tỉ lệ vật phẩm ngẫu nhiên.</li></ul>
<h3>Quy định cần biết</h3>
<p>Một vài mốc đã được ghi nhận: Apple bắt buộc ứng dụng trên App Store công bố tỉ lệ vật phẩm trong hộp ngẫu nhiên từ năm 2017, Google Play từ năm 2019. Trung Quốc yêu cầu công bố tỉ lệ từ khoảng 2016–2017. Ủy ban Trò chơi Bỉ năm 2018 kết luận loot box trả phí là trò chơi may rủi trái phép. Quy định ở mỗi nước khác nhau và vẫn đang thay đổi, nhiều nơi có quy định riêng cho người chưa thành niên. Luôn kiểm tra quy định hiện hành của thị trường phát hành cùng bộ phận pháp lý.</p>`,
    takeaways: ["Gói khởi đầu: rẻ, rõ, một lần", "Không tạo số dư lẻ ép mua thêm", "Kiểm tra quy định loot box theo thị trường"],
    exercise: "Thiết kế cửa hàng cho một game mobile: 5 mức gói tiền ảo, 1 gói khởi đầu, 3 mục nổi bật. Kiểm tra theo danh sách minh bạch và ghi những quy định cần hỏi pháp lý.",
    quiz: [
      { q: "Gói tiền ảo để lại số dư lẻ không dùng được là?", o: ["Thiết kế tốt", "Dark pattern", "Battle pass", "Pity"], a: 1, e: "Nó ép người chơi mua thêm để dùng hết số dư." },
      { q: "Mục đích tốt của gói khởi đầu là?", o: ["Ép người chơi trả tiền", "Cho người mới thử trả tiền với rủi ro thấp, giá trị rõ", "Bán sức mạnh", "Thay battle pass"], a: 1, e: "Giá trị rõ và chỉ một lần giúp tạo niềm tin." }
    ],
    practice: {
      ex: { title: "Kiểm tra gói tiền ảo", html: `<p>Vật phẩm giá 120 kim cương, gói nhỏ nhất 100 kim cương → người chơi buộc mua 2 gói, dư 80. Sửa: thêm gói 120, hoặc đặt giá vật phẩm theo bội số các gói.</p>` },
      steps: ["Thiết kế 5 mức gói tiền ảo", "Đặt giá các vật phẩm nổi bật", "Kiểm tra số dư lẻ cho từng vật phẩm", "Ghi danh sách quy định cần hỏi"],
      fields: [["5 gói tiền ảo (giá thật · lượng)", "", 4], ["Gói khởi đầu và 3 mục nổi bật", "", 4], ["Kiểm tra minh bạch và quy định", "", 4]],
      check: ["Không vật phẩm nào ép dư lẻ", "Giá thật hiển thị rõ", "Có ghi chú về quy định thị trường"]
    }
  },

  // ───── LEVEL ─────
  {
    id: "lv1", track: "level", tier: 3, time: "50 phút",
    title: "Từ sơ đồ giấy đến blockout chuẩn kích thước",
    summary: "Đo nhân vật trước khi dựng màn: chiều cao nhảy, tốc độ chạy, độ rộng cửa.",
    goals: ["Lập bảng kích thước chuẩn (metrics)", "Dựng blockout đúng tỉ lệ", "Dùng lưới và màu quy ước"],
    body: `
<h3>Bảng kích thước chuẩn</h3>
<table><tr><th>Thông số</th><th>Ví dụ</th></tr>
<tr><td>Chiều cao nhân vật</td><td>1,8 m</td></tr><tr><td>Nhảy cao tối đa</td><td>1,2 m</td></tr>
<tr><td>Nhảy xa tối đa</td><td>4 m</td></tr><tr><td>Tốc độ chạy</td><td>6 m/giây</td></tr>
<tr><td>Cửa tối thiểu</td><td>1,5 × 2,5 m</td></tr><tr><td>Hành lang</td><td>≥ 3 m (chiến đấu ≥ 6 m)</td></tr>
<tr><td>Vật nấp thấp / cao</td><td>1 m / 2 m</td></tr></table>
<p>Mọi màn chơi dựng theo bảng này. Nhảy xa 4 m thì khe 3,5 m là “được”, 4,5 m là “không được”, đừng làm khe 4 m gây mơ hồ.</p>
<h3>Màu quy ước trong blockout</h3>
<p>Xám: tường, sàn · Vàng: leo được · Đỏ: nguy hiểm · Xanh lá: đường đi chính · Xanh dương: tương tác. Giúp người chơi thử và đồng đội đọc được ý đồ.</p>
<h3>Đo thời gian</h3>
<p>Với tốc độ 6 m/giây, đi hết hành lang 60 m mất 10 giây. Tính thời gian di chuyển giữa các điểm để kiểm soát nhịp.</p>`,
    takeaways: ["Lập bảng metrics trước khi dựng", "Tránh khoảng mơ hồ đúng ngưỡng", "Dùng màu quy ước trong blockout"],
    exercise: "Lập bảng kích thước chuẩn cho nhân vật trong một game bạn chọn, rồi vẽ sơ đồ có tỉ lệ (hoặc dựng blockout) một khu vực 50×50 m với đường chính, đường phụ và một bí mật.",
    quiz: [
      { q: "Nhảy xa tối đa 4 m. Khe nào nên tránh?", o: ["2 m", "3,5 m", "4 m", "6 m"], a: 2, e: "Đúng ngưỡng gây mơ hồ: lúc qua được, lúc không." },
      { q: "Vì sao dùng màu quy ước trong blockout?", o: ["Cho đẹp", "Giúp đọc ý đồ: chỗ leo, nguy hiểm, tương tác", "Engine yêu cầu", "Tiết kiệm bộ nhớ"], a: 1, e: "Màu truyền đạt chức năng trước khi có art thật." }
    ],
    practice: {
      ex: { title: "Khu “Sân đá” 50×50 m", html: `<p>Đường chính (xanh lá) chạy chéo 70 m ≈ 12 giây. Đường phụ đi trên mái (vàng, leo được ở 2 điểm cao 1 m). Bí mật: khe 3,5 m sau tháp nước dẫn tới rương. Vật nấp cao 2 m đặt mỗi 8–10 m dọc đường chính.</p>` },
      steps: ["Lập bảng metrics 7 thông số", "Vẽ sơ đồ có tỉ lệ khu 50×50 m", "Đánh màu quy ước", "Tính thời gian đi đường chính và đường phụ"],
      fields: [["Bảng metrics", "", 6], ["Mô tả sơ đồ (đường chính, phụ, bí mật)", "", 5], ["Thời gian di chuyển", "", 2]],
      check: ["Mọi khe, bậc nằm rõ ràng trên hoặc dưới ngưỡng", "Có màu quy ước", "Có tính thời gian di chuyển"]
    }
  },
  {
    id: "lv2", track: "level", tier: 3, time: "45 phút",
    title: "Ngôn ngữ không gian: bố cục và dẫn đường",
    summary: "Tuyến tính, vòng lặp, trung tâm toả nhánh; hé lộ; khoá – chìa.",
    goals: ["Chọn kiểu bố cục phù hợp", "Thiết kế khoảnh khắc hé lộ", "Dùng khoá – chìa và đường tắt"],
    body: `
<h3>Các kiểu bố cục</h3>
<ul><li><b>Tuyến tính</b>: kiểm soát nhịp tốt, ít tự do.</li>
<li><b>Vòng lặp</b>: đi một vòng rồi mở đường tắt về đầu, rất hợp game khó.</li>
<li><b>Trung tâm toả nhánh (hub)</b>: một khu trung tâm nối các nhánh, người chơi chọn thứ tự.</li>
<li><b>Mở</b>: tự do cao, cần điểm mốc mạnh để định hướng.</li></ul>
<h3>Hé lộ (reveal)</h3>
<p>Đi qua hành lang hẹp, tối rồi mở ra không gian lớn nhìn thấy mục tiêu xa: đây là khoảnh khắc người chơi nhớ. Dùng “nén – giãn” không gian.</p>
<h3>Khoá – chìa và đường tắt</h3>
<p>Cửa khoá nhìn thấy sớm, chìa ở xa, quay về mở cửa thành đường tắt. Người chơi cảm thấy thế giới liên kết và mình đã “chinh phục” nó.</p>`,
    takeaways: ["Mỗi kiểu bố cục đổi tự do lấy kiểm soát", "Nén rồi giãn không gian tạo khoảnh khắc hé lộ", "Đường tắt mở ngược tạo cảm giác chinh phục"],
    exercise: "Thiết kế một khu dạng vòng lặp: điểm bắt đầu, vòng đi, đường tắt mở ngược, một khoảnh khắc hé lộ và một cặp khoá – chìa.",
    quiz: [
      { q: "Bố cục nào hợp nhất với đường tắt mở ngược?", o: ["Tuyến tính", "Vòng lặp", "Không gian trống", "Hành lang thẳng"], a: 1, e: "Vòng lặp đưa người chơi về gần điểm đầu." },
      { q: "Kỹ thuật “nén – giãn” tạo ra điều gì?", o: ["Lỗi va chạm", "Khoảnh khắc hé lộ ấn tượng", "Giảm hiệu năng", "Thêm kẻ địch"], a: 1, e: "Sự tương phản không gian làm khoảnh khắc mở ra đáng nhớ." }
    ],
    practice: {
      ex: { title: "Vòng “Tu viện trên núi”", html: `<p>Bắt đầu ở cổng → thấy cánh cửa sắt khoá bên phải → đi vòng qua hầm (hẹp, tối) → lên tháp chuông: hé lộ toàn cảnh thung lũng và lâu đài mục tiêu → nhặt chìa ở tháp → xuống thang mở cửa sắt từ phía trong → về ngay cổng.</p>` },
      steps: ["Vẽ vòng đi và điểm bắt đầu", "Đặt cửa khoá nhìn thấy sớm", "Thiết kế đoạn nén – giãn cho khoảnh khắc hé lộ", "Đặt đường tắt mở ngược về đầu"],
      fields: [["Mô tả vòng lặp", "", 5], ["Khoảnh khắc hé lộ", "", 3], ["Khoá – chìa và đường tắt", "", 3]],
      check: ["Cửa khoá nhìn thấy trước khi có chìa", "Đường tắt rút ngắn đáng kể quãng đường", "Hé lộ cho thấy mục tiêu tiếp theo"]
    }
  },
  {
    id: "lv3", track: "level", tier: 4, time: "50 phút",
    title: "Màn chiến đấu và bản đồ nhiều người chơi",
    summary: "Vật nấp, hướng đánh vòng, tầm nhìn, điểm nghẽn, điểm hồi sinh và cân bằng bản đồ.",
    goals: ["Thiết kế không gian giao tranh", "Kiểm soát tầm nhìn và điểm nghẽn", "Cân bằng bản đồ cho hai đội"],
    body: `
<h3>Không gian giao tranh tốt</h3>
<ul><li>Vật nấp đủ dày nhưng không kín: luôn có góc bắn.</li>
<li>Ít nhất 2 hướng đánh vòng (flank).</li>
<li>Thay đổi độ cao: chỗ cao mạnh nhưng lộ.</li>
<li>Kẻ địch không nên xuất hiện sau lưng người chơi mà không báo.</li></ul>
<h3>Tầm nhìn và điểm nghẽn</h3>
<p>Đường nhìn dài thưởng cho súng tầm xa; góc gần thưởng cận chiến. Điểm nghẽn (choke point) là nơi giao tranh tập trung: cần ít nhất một đường thay thế để không bị “khoá chết”.</p>
<h3>Bản đồ nhiều người chơi</h3>
<ul><li><b>Đối xứng</b>: dễ cân bằng, hợp thi đấu.</li>
<li><b>Bất đối xứng</b>: thú vị hơn, cần dữ liệu thắng/thua theo bên.</li>
<li>Thời gian từ điểm hồi sinh tới khu giao tranh: hai bên nên chênh không quá 1–2 giây.</li></ul>`,
    takeaways: ["Luôn có ít nhất 2 hướng đánh vòng", "Điểm nghẽn cần đường thay thế", "Đo thời gian từ hồi sinh tới khu giao tranh"],
    exercise: "Thiết kế bản đồ 3 làn cho game bắn súng 5v5: điểm hồi sinh, 3 khu giao tranh chính, điểm nghẽn, đường vòng, và bảng thời gian di chuyển của hai bên.",
    quiz: [
      { q: "Điểm nghẽn không có đường thay thế dẫn tới?", o: ["Trận đấu căng thẳng hơn", "Bên phòng thủ khoá chết trận đấu", "Không ảnh hưởng", "Tăng tầm nhìn"], a: 1, e: "Bên tấn công không có lựa chọn nào khác." },
      { q: "Chỉ số quan trọng khi cân bằng bản đồ bất đối xứng?", o: ["Số cây", "Tỉ lệ thắng theo bên và thời gian di chuyển", "Màu sắc", "Âm thanh"], a: 1, e: "Dữ liệu cho biết bên nào có lợi thế." }
    ],
    practice: {
      ex: { title: "Bảng thời gian di chuyển", html: `<table><tr><th>Từ hồi sinh tới</th><th>Đội A</th><th>Đội B</th></tr><tr><td>Làn trái</td><td>9 giây</td><td>10 giây</td></tr><tr><td>Giữa</td><td>12 giây</td><td>12 giây</td></tr><tr><td>Làn phải</td><td>10 giây</td><td>9 giây</td></tr></table><p>Chênh lệch ≤ 1 giây, đội A nhanh hơn bên trái, đội B nhanh hơn bên phải: cân bằng.</p>` },
      steps: ["Vẽ 3 làn và điểm hồi sinh", "Đặt 3 khu giao tranh và điểm nghẽn", "Thêm đường vòng cho mỗi điểm nghẽn", "Tính thời gian di chuyển hai bên"],
      fields: [["Mô tả bản đồ và 3 làn", "", 5], ["Điểm nghẽn và đường vòng", "", 3], ["Bảng thời gian di chuyển", "", 4]],
      check: ["Mỗi điểm nghẽn có đường thay thế", "Chênh lệch thời gian ≤ 2 giây", "Có cả đường nhìn dài và góc gần"]
    }
  },

  // ───── ENCOUNTER & AI ─────
  {
    id: "en1", track: "encounter", tier: 3, time: "40 phút",
    title: "Bộ kẻ địch: vai trò và tổ hợp",
    summary: "Dựng một “bảng tuần hoàn” kẻ địch, rồi kết hợp chúng để tạo thử thách mới mà không cần kẻ địch mới.",
    goals: ["Gán vai trò cho kẻ địch", "Kết hợp vai trò thành tổ hợp", "Tính “ngân sách” độ khó cho một trận"],
    body: `
<h3>Các vai trò thường gặp</h3>
<ul><li><b>Lính thường</b>: yếu, đông, lấp đầy không gian.</li><li><b>Đỡ đòn (tank)</b>: chậm, trâu, chặn đường.</li>
<li><b>Tầm xa</b>: ép người chơi di chuyển.</li><li><b>Quấy rối</b>: nhanh, đánh vào lúc người chơi bận.</li>
<li><b>Hỗ trợ</b>: hồi máu, buff đồng đội, cần ưu tiên tiêu diệt.</li><li><b>Tinh nhuệ</b>: mini boss.</li></ul>
<h3>Tổ hợp tạo thử thách mới</h3>
<p>Tank đứng trước + tầm xa đứng sau = người chơi phải đánh vòng. Hỗ trợ + lính thường = người chơi phải tìm và ưu tiên mục tiêu. Mười kẻ địch có thể tạo ra hàng chục tình huống khác nhau.</p>
<h3>Ngân sách độ khó</h3>
<p>Gán điểm cho mỗi loại (lính 1, tầm xa 2, tank 3, hỗ trợ 3, tinh nhuệ 6). Một trận đầu chương có ngân sách 6, cuối chương 15. Giúp kiểm soát độ khó nhất quán.</p>`,
    takeaways: ["Mỗi vai trò ép người chơi làm một việc khác", "Tổ hợp tạo thử thách mới mà không cần kẻ địch mới", "Ngân sách điểm giúp độ khó nhất quán"],
    exercise: "Thiết kế bộ 6 kẻ địch theo vai trò với điểm ngân sách, rồi tạo 4 tổ hợp trận khác nhau cùng ngân sách 10 và mô tả mỗi tổ hợp ép người chơi làm gì.",
    quiz: [
      { q: "Tổ hợp “tank phía trước + tầm xa phía sau” ép người chơi làm gì?", o: ["Đứng yên", "Đánh vòng hoặc ưu tiên mục tiêu phía sau", "Bỏ chạy", "Không gì"], a: 1, e: "Tấn công trực diện vào tank rất kém hiệu quả." },
      { q: "Ngân sách độ khó giúp gì?", o: ["Tiết kiệm tiền", "Giữ độ khó nhất quán giữa các trận", "Tăng số kẻ địch", "Giảm lỗi"], a: 1, e: "Các trận cùng ngân sách có độ khó tương đương." }
    ],
    practice: {
      ex: { title: "4 tổ hợp, ngân sách 10", html: `<ol><li>Tank + 2 tầm xa + lính = 3+4+1+… → đánh vòng.</li><li>Hỗ trợ + 7 lính → tìm và ưu tiên.</li><li>2 quấy rối + 2 tank → giữ khoảng cách, đừng bị kẹt.</li><li>Tinh nhuệ + 2 lính + tầm xa → kiểm soát đám đông quanh mini boss.</li></ol>` },
      steps: ["Thiết kế 6 kẻ địch với vai trò và điểm", "Tạo 4 tổ hợp cùng ngân sách 10", "Ghi hành vi người chơi bị ép cho mỗi tổ hợp", "Kiểm tra: tổ hợp nào giống nhau quá?"],
      fields: [["6 kẻ địch (vai trò · điểm · hành vi)", "", 6], ["4 tổ hợp", "", 6], ["Tổ hợp trùng lặp và cách sửa", "", 2]],
      check: ["Mỗi kẻ địch một vai trò khác", "Tổ hợp đúng ngân sách", "Mỗi tổ hợp ép một hành vi khác nhau"]
    }
  },
  {
    id: "en2", track: "encounter", tier: 3, time: "50 phút",
    title: "AI hành vi: state machine và behavior tree",
    summary: "Cảm nhận, ra quyết định, hành động; và vì sao AI “công bằng” quan trọng hơn AI “thông minh”.",
    goals: ["Mô tả AI bằng state machine", "Đọc và viết behavior tree đơn giản", "Thiết kế AI công bằng với người chơi"],
    body: `
<h3>Ba lớp của AI</h3>
<ol><li><b>Cảm nhận</b>: nhìn (góc, tầm xa), nghe (bán kính âm thanh), ghi nhớ vị trí cuối.</li>
<li><b>Quyết định</b>: làm gì dựa trên thông tin.</li><li><b>Hành động</b>: di chuyển, tấn công, nấp.</li></ol>
<h3>Behavior tree</h3>
<p>Cây gồm các nút: <b>Selector</b> (thử lần lượt, dừng ở cái thành công đầu tiên), <b>Sequence</b> (làm lần lượt, dừng nếu một bước thất bại), và <b>Hành động/Điều kiện</b> ở lá.</p>
<pre>Selector
├─ Sequence: [Máu &lt; 30%] → [Tìm chỗ nấp] → [Hồi máu]
├─ Sequence: [Thấy người chơi] → [Trong tầm] → [Tấn công]
└─ [Đi tuần]</pre>
<h3>AI công bằng</h3>
<ul><li><b>Lượt tấn công</b>: chỉ 2–3 kẻ địch được tấn công cùng lúc, số còn lại vây quanh.</li>
<li>Kẻ địch báo hiệu khi phát hiện người chơi (tiếng hét, dấu “!”).</li>
<li>Bắn trượt có chủ đích ở phát đầu để người chơi biết mình bị nhắm.</li></ul>`,
    takeaways: ["Cảm nhận – Quyết định – Hành động", "Selector chọn, Sequence nối", "AI công bằng: giới hạn lượt tấn công, báo hiệu rõ"],
    exercise: "Viết behavior tree cho một lính canh: đi tuần, nghe tiếng động thì điều tra, thấy người chơi thì báo động và tấn công, máu thấp thì rút lui. Thêm 2 luật công bằng.",
    quiz: [
      { q: "Nút Selector hoạt động thế nào?", o: ["Làm tất cả con", "Thử lần lượt, dừng ở con thành công đầu tiên", "Chọn ngẫu nhiên", "Lặp mãi"], a: 1, e: "Selector giống “hoặc”: tìm lựa chọn đầu tiên khả thi." },
      { q: "Giới hạn số kẻ địch tấn công cùng lúc nhằm?", o: ["Giảm tải CPU", "Giữ trận đấu công bằng, đọc được", "Làm AI ngu hơn", "Tiết kiệm animation"], a: 1, e: "Người chơi xử lý được áp lực và cảm thấy có cơ hội." }
    ],
    practice: {
      ex: { title: "Cây cho lính canh (rút gọn)", html: `<pre>Selector
├─ Sequence: [Máu &lt; 25%] → [Chạy về đồng đội gần nhất]
├─ Sequence: [Thấy người chơi] → [Hét báo động] → [Xin lượt tấn công] → [Tấn công]
├─ Sequence: [Nghe tiếng động] → [Đi tới vị trí] → [Tìm 5 giây]
└─ [Đi tuần theo điểm]</pre>` },
      steps: ["Liệt kê cảm nhận của lính canh (nhìn, nghe)", "Viết behavior tree theo thứ tự ưu tiên", "Thêm 2 luật công bằng", "Tự “chạy” cây với 3 tình huống"],
      fields: [["Cảm nhận (góc nhìn, tầm, bán kính nghe)", "", 2], ["Behavior tree", "Selector / Sequence …", 8], ["Luật công bằng và 3 tình huống chạy thử", "", 4]],
      check: ["Thứ tự ưu tiên hợp lý (sống sót trước)", "Có báo hiệu khi phát hiện", "Có giới hạn lượt tấn công"]
    }
  },
  {
    id: "en3", track: "encounter", tier: 4, time: "45 phút",
    title: "Dàn dựng trận và nhịp cường độ",
    summary: "Đợt quái, điểm xuất hiện, đường cong cường độ, và “đạo diễn” AI điều chỉnh theo người chơi.",
    goals: ["Vẽ đường cong cường độ cho trận", "Thiết kế đợt và điểm xuất hiện", "Hiểu hệ thống đạo diễn (AI director)"],
    body: `
<h3>Đường cong cường độ</h3>
<p>Mỗi trận có nhịp: mở màn nhẹ → tăng dần → cao trào → giải toả. Đo cường độ bằng ngân sách kẻ địch đang hoạt động theo thời gian.</p>
<h3>Đợt và điểm xuất hiện</h3>
<ul><li>Kẻ địch xuất hiện ngoài tầm nhìn nhưng có dấu hiệu (cửa mở, tiếng động).</li>
<li>Đợt mới bắt đầu khi đợt cũ còn ít (ví dụ còn 2), không đợi sạch hẳn, để giữ nhịp.</li>
<li>Không xuất hiện sau lưng người chơi trừ khi có chủ đích và báo trước.</li></ul>
<h3>Đạo diễn AI</h3>
<p>Hệ thống theo dõi “độ căng” của người chơi (máu, đạn, sát thương nhận gần đây). Căng quá cao → giảm đợt, thả vật phẩm. Quá thấp → tăng áp lực. Giúp mỗi lần chơi khác nhau mà vẫn giữ nhịp.</p>`,
    takeaways: ["Trận có nhịp: nhẹ – tăng – cao trào – giải toả", "Đợt mới chồng lên đợt cũ để giữ nhịp", "Đạo diễn AI điều chỉnh theo độ căng"],
    exercise: "Dàn dựng một trận 3 phút: vẽ đường cong cường độ theo 30 giây, thiết kế 4 đợt với điểm xuất hiện và điều kiện kích hoạt, kèm luật cho một đạo diễn AI đơn giản.",
    quiz: [
      { q: "Vì sao đợt mới nên bắt đầu trước khi đợt cũ bị diệt hết?", o: ["Để khó hơn", "Giữ nhịp, tránh khoảng chết", "Tiết kiệm bộ nhớ", "Không có lý do"], a: 1, e: "Khoảng trống giữa các đợt làm mất nhịp căng." },
      { q: "Đạo diễn AI làm gì khi người chơi quá căng?", o: ["Tăng quái", "Giảm áp lực, thả vật phẩm", "Kết thúc game", "Không làm gì"], a: 1, e: "Nó giữ người chơi trong vùng flow." }
    ],
    practice: {
      ex: { title: "Trận “Giữ cổng” 3 phút", html: `<p>0:00–0:30 ngân sách 4 (lính, cửa trái). 0:30–1:30 đợt 2 khi còn ≤ 2: tank + tầm xa từ tháp. 1:30–2:30 cao trào: tinh nhuệ phá cổng phải. 2:30–3:00 giải toả: lính rút chạy, rơi hòm đạn. Đạo diễn: máu người chơi &lt; 30% → hoãn đợt 10 giây.</p>` },
      steps: ["Vẽ đường cong cường độ theo từng 30 giây", "Thiết kế 4 đợt và điểm xuất hiện", "Viết điều kiện kích hoạt mỗi đợt", "Viết 2 luật đạo diễn AI"],
      fields: [["Đường cong cường độ", "0:00–0:30: … ", 6], ["4 đợt: thành phần · điểm xuất hiện · kích hoạt", "", 6], ["Luật đạo diễn AI", "", 3]],
      check: ["Có đủ 4 nhịp nhẹ – tăng – cao trào – giải toả", "Điểm xuất hiện có dấu hiệu báo", "Luật đạo diễn dựa trên chỉ số đo được"]
    }
  }
);
