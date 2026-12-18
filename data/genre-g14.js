// Bài thể loại g14: Đối kháng (fighting game).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g14")) return;

  G.genres.push({
    id: "g14", lane: "genre", tier: 3, time: "50 phút",
    title: "Đối kháng (fighting game)",
    summary: "Hai người, một màn hình, không có chỗ đổ lỗi. Bài này mổ xẻ các ngách đối kháng, cách đọc số khung hình (lợi thế khi trúng và khi bị đỡ), thế trung lập, đòn đánh lừa, giảm sát thương combo, bộ nhớ nút bấm, mạng rollback và cách mở cửa cho người mới.",
    goals: [
      "Phân biệt các ngách đối kháng: 2D, 3D, anime, platform fighter, arena fighter",
      "Đọc và tính được số khung lợi thế khi bị đỡ, biết đòn nào bị phạt",
      "Thiết kế thế oẳn tù tì của đòn đánh lừa và bảng giảm sát thương combo",
      "Giải thích được mạng rollback và cách đơn giản hoá điều khiển cho người mới"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<table><tr><th>Ngách</th><th>Khác nhau ở luật cốt lõi</th><th>Ví dụ</th></tr>
<tr><td>Đối kháng 2D truyền thống</td><td>Đánh trên một mặt phẳng, thanh máu, chiêu bằng thế tay (vẽ nửa vòng rồi bấm)</td><td>Street Fighter 6, The King of Fighters XV</td></tr>
<tr><td>Đối kháng 3D</td><td>Thêm bước né sang bên; mỗi chi (tay trái, tay phải, chân) một nút</td><td>Tekken 8, Virtua Fighter 5</td></tr>
<tr><td>Đối kháng anime (airdasher)</td><td>Lướt trên không, combo dài, nhịp rất nhanh, hay có đội 3 và gọi trợ giúp</td><td>Guilty Gear Strive, Dragon Ball FighterZ</td></tr>
<tr><td>Đội tag</td><td>Đổi nhân vật giữa trận, combo nối qua nhiều nhân vật</td><td>Marvel vs. Capcom 3</td></tr>
<tr><td>Platform fighter</td><td>Không có thanh máu: sát thương tính bằng phần trăm, càng cao càng văng xa; thắng bằng đẩy đối thủ ra khỏi sàn</td><td>Super Smash Bros. Ultimate, Brawlhalla</td></tr>
<tr><td>Arena fighter</td><td>Đi lại tự do trong không gian 3D, máy quay sau lưng, thường dựa trên truyện tranh hoặc phim hoạt hình</td><td>Naruto Shippuden: Ultimate Ninja Storm 4, Dragon Ball: Sparking! Zero</td></tr>
<tr><td>Một đòn chết</td><td>Một nhát là thua, cả trận là đọc vị và khoảng cách</td><td>Nidhogg, Samurai Gunn</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<p>Trong một trận: <b>thế trung lập</b> (neutral, hai bên giành khoảng cách, chưa ai có lợi) → một bên trúng đòn đầu → <b>combo</b> (chuỗi đòn đối thủ không thoát được) → <b>áp sát</b> (đối thủ đang ngã, mình được đánh đòn lừa) → trở lại trung lập. Ngoài trận: thua → xem lại → vào chế độ luyện tập → thử lại. Thể loại này sống nhờ vòng ngoài.</p>

<h3>Luật 1: số khung hình là ngôn ngữ chung</h3>
<p>Mỗi đòn có <b>khởi động</b> (startup), <b>ra đòn</b> (active) và <b>hồi</b> (recovery), đếm ở 60 khung mỗi giây. Khi đòn chạm, đối thủ bị kẹt một số khung: <b>kẹt trúng</b> (hitstun) nếu trúng, <b>kẹt đỡ</b> (blockstun) nếu đỡ. Đòn chạm ở khung ra đòn đầu tiên thì:</p>
<p><b>Lợi thế = số khung đối thủ bị kẹt − (số khung ra đòn còn lại + số khung hồi)</b>. Dương (plus) là mình được đi trước; âm (minus) là đối thủ được đi trước.</p>
<table><tr><th>Đòn (số minh hoạ)</th><th>Khởi động</th><th>Ra đòn</th><th>Hồi</th><th>Kẹt đỡ</th><th>Khi bị đỡ</th></tr>
<tr><td>Đấm nhẹ</td><td>4</td><td>2</td><td>7</td><td>10</td><td>10 − (1 + 7) = +2</td></tr>
<tr><td>Đá vừa</td><td>8</td><td>3</td><td>14</td><td>14</td><td>14 − (2 + 14) = −2</td></tr>
<tr><td>Đá mạnh</td><td>12</td><td>4</td><td>22</td><td>17</td><td>17 − (3 + 22) = −8</td></tr></table>
<p>Luật phạt: đòn âm N khung thì đối thủ có đòn khởi động N khung trở xuống sẽ phạt chắc. Đá mạnh −8 bị đấm nhẹ (4 khung) phạt. Đòn −2 thì an toàn vì không có đòn nào khởi động 2 khung. Designer dùng bảng này để quyết định đòn nào là rủi ro, đòn nào an toàn, chứ không chỉnh cảm tính.</p>

<h3>Luật 2: thế trung lập và đòn đánh lừa</h3>
<ul>
<li><b>Trung lập:</b> mỗi nhân vật cần đòn tầm xa để thăm dò, đòn chống nhảy (anti-air) và đòn phạt khi đối thủ đánh hụt (whiff punish). Đi bộ tới lui ở mép tầm đòn của nhau gọi là “footsies”.</li>
<li><b>Đòn đánh lừa</b> (mix-up): đòn thấp phải đỡ ngồi, đòn trên đầu (overhead) phải đỡ đứng, ném thì phá được cả hai kiểu đỡ. Ba thứ tạo thế oẳn tù tì: đánh thắng ném khi ra trước, ném thắng đỡ, đỡ thắng đánh.</li>
<li><b>Đòn lừa phải nhìn được:</b> đòn trên đầu khởi động 20 khung trở lên thì người giỏi phản xạ kịp; nhanh hơn thì phải đoán. Cả hai đều hợp lệ, miễn có chủ đích.</li>
</ul>

<h3>Luật 3: combo có trần</h3>
<p><b>Giảm sát thương combo</b> (combo scaling): mỗi đòn sau trong một chuỗi gây ít sát thương hơn, ví dụ 100%, 100%, 80%, 70%, 60%, 50%, rồi giữ ở mức sàn. Lý do: không để một lần trúng biến thành mất nửa thanh máu, giữ cho thế trung lập luôn có nghĩa. Ngoài ra combo thường bị giới hạn bằng thời gian kẹt trúng giảm dần, để không combo nào kéo dài vô tận.</p>

<h3>Luật 4: điều khiển dễ thở</h3>
<ul>
<li><b>Bộ nhớ nút bấm</b> (input buffer): game nhớ nút bấm trong vài khung (thường 3–8) và thực hiện ngay khi có thể. Không có nó, nối đòn đòi bấm đúng 1 khung (0,017 giây).</li>
<li><b>Ưu tiên khi bấm cùng lúc:</b> luật rõ ràng nếu hai nút được bấm cùng một khung.</li>
<li><b>Điều khiển đơn giản cho người mới:</b> Street Fighter 6 có kiểu điều khiển Hiện đại (Modern): một nút ra chiêu đặc biệt, đổi lại chiêu ra bằng nút tắt đó gây ít sát thương hơn khi bấm theo kiểu Cổ điển. Granblue Fantasy Versus cũng có nút chiêu tắt. Luật nghề: làm dễ cách bấm, không làm dễ quyết định.</li>
</ul>

<h3>Luật 5: mạng rollback</h3>
<p><b>Mạng chờ</b> (delay-based): đợi nút bấm của đối thủ tới rồi mới chạy khung, mạng chậm thì cả game chậm và giật. <b>Mạng rollback:</b> game đoán đối thủ vẫn giữ nút như khung trước và chạy tiếp ngay; khi nút thật tới mà khác, game quay lại khung đó, tính lại, rồi hiện kết quả đúng. Người chơi thấy tay mình luôn nhạy, chỉ đôi khi đối thủ “giật cục”. Kỹ thuật này được phổ biến qua thư viện GGPO của Tony Cannon; giờ cộng đồng gần như coi rollback là bắt buộc cho game đối kháng chơi qua mạng.</p>

<h3>Mổ xẻ: Street Fighter 6 (2023)</h3>
<p>Capcom gom nhiều hệ thống vào một <b>thanh Drive</b> 6 vạch: đỡ đặc biệt (Drive Parry), đòn xuyên giáp (Drive Impact), lướt tới (Drive Rush), chiêu cường hoá. Tiêu hết thanh thì rơi vào trạng thái kiệt sức (Burnout), dễ bị dồn. Một tài nguyên chung buộc người chơi chọn: dùng để công hay để thủ. Cùng lúc, kiểu điều khiển Hiện đại mở cửa cho người mới mà không xoá đi chiều sâu. <b>Bài học nghề:</b> một tài nguyên cho nhiều lựa chọn tạo nhiều quyết định hơn năm tài nguyên rời.</p>

<div class="deep">
<h3>Vì sao người chơi mê: góc nhìn tâm lý</h3>
<p><b>Không có chỗ đổ lỗi.</b> Trong trận 1 đấu 1 không có đồng đội yếu hay may mắn rơi đồ. Theo thuyết quy nguyên nhân (Weiner, 1985), người ta cố tiếp khi tin nguyên nhân thất bại nằm ở mình và sửa được. Bảng khung hình công khai giúp người thua biết chính xác mình sai ở đâu.</p>
<p><b>Tự thấy mình giỏi lên.</b> Nguồn mạnh nhất của niềm tin “mình làm được” là tự vượt qua việc khó (Bandura, 1977). Lần đầu nối được combo trong chế độ luyện tập là khoảnh khắc như vậy.</p>
<p><b>So sánh với người khác.</b> Con người tự đánh giá bằng cách so với người gần giống mình (Festinger, 1954). Hệ thống xếp hạng kiểu Elo ghép bạn với người ngang sức, tỉ lệ thắng quanh 50%, đúng vùng thử thách vừa sức của trạng thái nhập tâm (Csikszentmihalyi, 1990).</p>
<p><b>Đọc vị con người.</b> Khác với đánh máy, đối thủ người có thói quen. Đoán trúng thói quen đó cho cảm giác thắng bằng đầu óc, không chỉ bằng tay. Theo thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006), cảm giác năng lực này là nhu cầu gốc.</p>
<h3>Đánh đổi</h3>
<ul><li><b>Chiều sâu và rào cản:</b> thế tay khó tạo cảm giác làm chủ nhưng đuổi người mới. Điều khiển đơn giản nên đổi bằng một chút sức mạnh, không bằng chiều sâu.</li><li><b>Combo dài và tương tác:</b> combo dài vui cho người đánh, chán cho người bị đánh.</li></ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình làm một nhân vật</h3>
<ol>
<li>Chốt kiểu chơi (game plan) trong một câu: giữ xa, áp sát, phản đòn…</li>
<li>Lập bảng khung hình cho mọi đòn: khởi động, ra đòn, hồi, kẹt trúng, kẹt đỡ, lợi thế, sát thương.</li>
<li>Kiểm tra: có đòn thăm dò, chống nhảy, phạt hụt; có ít nhất một đòn an toàn khi bị đỡ.</li>
<li>Viết bảng combo chính và tính sát thương có giảm.</li>
<li>Đấu với các nhân vật khác, ghi bảng đối đầu (tỉ lệ thắng từng cặp).</li>
</ol>
<h3>Ví dụ làm mẫu: nhân vật “Cô Gánh” trong game giả định “Chợ Phiên Song Đấu”</h3>
<p>Đối kháng 2D, máu 1.000. Cô Gánh dùng đòn gánh dài, kiểu giữ xa. Combo chính: đấm nhẹ 40 → đá vừa 70 → chiêu quét gánh 120 → tuyệt chiêu 300, giảm 100%, 100%, 80%, 70%.</p>
<table><tr><th>Đòn</th><th>Sát thương gốc</th><th>Giảm</th><th>Thực tế</th></tr>
<tr><td>Đấm nhẹ</td><td>40</td><td>100%</td><td>40</td></tr>
<tr><td>Đá vừa</td><td>70</td><td>100%</td><td>70</td></tr>
<tr><td>Quét gánh</td><td>120</td><td>80%</td><td>96</td></tr>
<tr><td>Tuyệt chiêu</td><td>300</td><td>70%</td><td>210</td></tr></table>
<p>Tổng 416, tức 41,6% máu. Mục tiêu đặt ra là combo mạnh nhất không quá khoảng 40%, nên hạ tuyệt chiêu xuống 280: 280 × 0,7 = 196, tổng 402, chấp nhận được. Quét gánh: khởi động 14, ra đòn 3, hồi 20, kẹt đỡ 15, khi bị đỡ 15 − (2 + 20) = −7, bị đấm nhẹ phạt; đổi lại đòn có tầm xa nhất bộ, nên giữ nguyên làm rủi ro có chủ đích.</p>
<h3>Lỗi hay gặp</h3>
<ul><li>Chỉnh đòn bằng cảm giác, không có bảng khung hình.</li><li>Đòn lừa không có cách nào đỡ hay đoán: thua mà không học được gì.</li><li>Combo không có trần: một lần trúng là thua.</li><li>Không có bộ nhớ nút: người mới không nối nổi đòn nào.</li><li>Mạng chờ cho game chơi qua mạng.</li></ul>
<h3>Checklist</h3>
<ul><li>Bảng khung hình đủ cột, có lợi thế khi bị đỡ</li><li>Mỗi nhân vật có đòn thăm dò, chống nhảy, phạt hụt</li><li>Đòn lừa có thế oẳn tù tì rõ</li><li>Combo mạnh nhất có trần sát thương</li><li>Có bộ nhớ nút và chế độ luyện tập hiện khung hình</li><li>Mạng rollback cho chơi trực tuyến</li></ul>
</div>`,
    takeaways: [
      "Số khung hình là ngôn ngữ chung: lợi thế = kẹt đỡ trừ phần còn lại của đòn",
      "Trung lập, đòn lừa và thế oẳn tù tì đánh – ném – đỡ là xương sống",
      "Combo cần trần sát thương; điều khiển cần bộ nhớ nút",
      "Làm dễ cách bấm chứ không làm dễ quyết định; rollback là chuẩn cho chơi qua mạng"
    ],
    exercise: "Thiết kế một nhân vật đối kháng: một câu kiểu chơi, bảng khung hình 5 đòn (khởi động, ra đòn, hồi, kẹt đỡ, lợi thế), một combo chính có giảm sát thương, và một đòn lừa với cách đỡ hoặc đoán.",
    quiz: [
      { q: "Đòn ra đòn 3 khung, hồi 18 khung, kẹt đỡ 16 khung, chạm ở khung ra đòn đầu tiên. Khi bị đỡ là bao nhiêu?", o: ["+1 khung", "−4 khung", "−2 khung", "−5 khung"], a: 1, e: "16 − (2 + 18) = −4. Đối thủ có đòn khởi động 4 khung trở xuống sẽ phạt được." },
      { q: "Trong thế oẳn tù tì cơ bản của đòn đánh lừa, ném thắng cái gì?", o: ["Ném thắng một đòn đánh ra trước", "Ném thắng người đang nhảy lên", "Ném thắng người đang chỉ đỡ", "Ném thắng người đang lùi xa"], a: 2, e: "Đánh thắng ném khi ra trước, ném thắng đỡ, đỡ thắng đánh." },
      { q: "Platform fighter như Super Smash Bros. khác đối kháng 2D truyền thống ở luật nào?", o: ["Thắng bằng đẩy văng đối thủ ra khỏi sàn", "Mỗi chi của nhân vật đều có một nút riêng", "Chiêu đặc biệt chỉ ra bằng thế tay", "Mỗi trận gồm ba nhân vật thay nhau"], a: 0, e: "Không có thanh máu: phần trăm sát thương càng cao càng văng xa, thắng bằng đẩy đối thủ ra khỏi sàn." },
      { q: "Mạng rollback làm gì khi nút bấm của đối thủ tới trễ và khác dự đoán?", o: ["Dừng cả trận cho tới khi nút tới", "Bỏ qua nút đó và đi tiếp luôn", "Làm chậm game của cả hai người", "Quay lại khung đó và tính lại"], a: 3, e: "Rollback đoán trước rồi chạy ngay; khi sai, quay lại khung có nút thật và tính lại. Tay mình luôn nhạy." },
      { q: "Combo 40 → 70 → 120 → 300, giảm 100%, 100%, 80%, 70%. Tổng sát thương?", o: ["530", "416", "402", "371"], a: 1, e: "40 + 70 + 120 × 0,8 + 300 × 0,7 = 40 + 70 + 96 + 210 = 416." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g14 = {
    ex: { title: "Nhân vật “Cô Gánh” trên một trang", html: `
<p><b>Kiểu chơi:</b> giữ xa bằng đòn gánh dài, phạt người lao vào. Máu 1.000.</p>
<ul><li>Đấm nhẹ: 4 / 2 / 7, kẹt đỡ 10, +2</li>
<li>Đá vừa: 8 / 3 / 14, kẹt đỡ 14, −2</li>
<li>Quét gánh (đòn thăm dò xa nhất): 14 / 3 / 20, kẹt đỡ 15, −7 (rủi ro có chủ đích)</li>
<li>Hất gánh lên (chống nhảy): 6 / 5 / 18, bất tử phần trên từ khung 3</li>
<li>Đòn lừa: gõ gánh trên đầu 22 khung (đỡ đứng) hoặc quét chân 10 khung (đỡ ngồi)</li></ul>
<p><b>Combo chính:</b> 40 + 70 + 96 + 196 = 402 (40,2% máu).</p>` },
    steps: [
      "Viết kiểu chơi trong một câu",
      "Lập bảng khung hình 5 đòn và tính lợi thế khi bị đỡ",
      "Đánh dấu đòn thăm dò, chống nhảy, phạt hụt, đòn an toàn",
      "Viết một đòn lừa và cách đỡ hoặc đoán",
      "Tính một combo có giảm sát thương, so với trần đặt ra"
    ],
    fields: [
      ["Kiểu chơi của nhân vật", "Ví dụ: giữ xa bằng đòn dài, phạt người lao vào", 2],
      ["Bảng khung hình 5 đòn (khởi động / ra đòn / hồi, kẹt đỡ, lợi thế)", "Ví dụ: đấm nhẹ 4 / 2 / 7, kẹt đỡ 10, +2", 6],
      ["Đòn lừa và thế oẳn tù tì", "Đòn nào đỡ đứng, đòn nào đỡ ngồi, khởi động bao nhiêu", 3],
      ["Combo chính và sát thương sau khi giảm", "Ví dụ: 40 + 70 + 96 + 196 = 402", 3]
    ],
    check: [
      "Mỗi đòn có lợi thế khi bị đỡ đã tính",
      "Có đòn thăm dò, chống nhảy, phạt hụt",
      "Có ít nhất một đòn an toàn khi bị đỡ",
      "Đòn lừa có cách đỡ hoặc đoán",
      "Combo mạnh nhất không vượt trần đặt ra"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g14 = {
    ctx: "Bản nháp một game đối kháng 2D chơi qua mạng: máu 1.000. Đòn mạnh nhất của nhân vật chính khởi động 6 khung, ra đòn 4, hồi 10, kẹt đỡ 20. Combo chính gây 650 sát thương, không có giảm sát thương. Đòn trên đầu khởi động 8 khung, không có tư thế báo trước. Game không có bộ nhớ nút. Mạng dùng kiểu chờ. Nhóm muốn thêm kiểu điều khiển một nút cho người mới, sát thương bằng kiểu thường.",
    qs: [
      { q: "Đòn mạnh nhất có lợi thế khi bị đỡ là bao nhiêu?", o: ["+7 khung", "+10 khung", "−3 khung", "+4 khung"], a: 0, e: "20 − (3 + 10) = +7. Một đòn mạnh, nhanh mà còn được đi trước khi bị đỡ: quá mạnh, không có rủi ro." },
      { q: "Combo 650 trên 1.000 máu là vấn đề gì?", o: ["Quá yếu nên trận đấu kéo dài mãi", "Một lần trúng là gần hết trận", "Vừa phải cho một đòn chính", "Chỉ ảnh hưởng tới người mới"], a: 1, e: "65% máu sau một lần trúng làm thế trung lập mất nghĩa. Thêm giảm sát thương và đặt trần khoảng 40%." },
      { q: "Đòn trên đầu 8 khung không báo trước thì sao?", o: ["Người giỏi vẫn phản xạ kịp nhờ luyện tập", "Không ai phản xạ kịp, chỉ còn đoán mò", "Đòn này quá chậm nên vô dụng", "Đòn này cân bằng với đòn thấp"], a: 1, e: "8 khung ≈ 0,13 giây, nhanh hơn phản xạ nhìn. Nên kéo khởi động lên khoảng 20 khung, hoặc giữ nhanh nhưng yếu và có dấu hiệu." },
      { q: "Thiếu bộ nhớ nút bấm gây ra gì?", o: ["Nối đòn đòi bấm đúng từng khung", "Game chạy nhanh hơn ở máy yếu", "Người chơi giỏi bị thiệt thòi", "Mạng chơi trực tuyến ổn định hơn"], a: 0, e: "Bộ nhớ vài khung cho phép bấm hơi sớm vẫn ra đòn; thiếu nó, combo đòi chính xác 1 khung (0,017 giây)." },
      { q: "Nên đổi mạng chờ sang gì cho chơi qua mạng?", o: ["Giữ mạng chờ và tăng độ trễ cố định", "Chuyển sang mạng rollback", "Chỉ cho chơi cùng một máy", "Giảm số khung hình còn 30"], a: 1, e: "Rollback giữ cho tay mình luôn nhạy, chỉ thỉnh thoảng đối thủ giật nhẹ; cộng đồng gần như coi đây là bắt buộc." },
      { q: "Điều khiển một nút cho người mới nên cân thế nào?", o: ["Giữ sát thương bằng kiểu thường", "Bỏ hẳn kiểu điều khiển thường", "Đổi bằng sát thương thấp hơn chút", "Chỉ cho dùng trong chế độ luyện tập"], a: 2, e: "Làm dễ cách bấm nhưng trả giá nhỏ bằng sức mạnh, như kiểu Hiện đại của Street Fighter 6; không làm dễ quyết định." }
    ]
  };

  G.references = G.references || {};
  G.references.g14 = {
    play: ["Street Fighter 6 (thanh Drive, kiểu điều khiển Hiện đại, chế độ luyện tập hiện khung hình)", "Tekken 8 (đối kháng 3D, bước né sang bên)", "Guilty Gear Strive (đối kháng anime, mạng rollback)", "Super Smash Bros. Ultimate (platform fighter, phần trăm và văng)", "Dragon Ball FighterZ (đội 3, gọi trợ giúp)", "Nidhogg (một đòn chết, đọc vị và khoảng cách)"],
    read: ["Playing to Win – David Sirlin (tư duy thi đấu, đọc vị)", "Fighting Game Glossary – Infil (từ điển thuật ngữ đối kháng, có ví dụ động)", "GGPO – Tony Cannon (thư viện rollback, có giải thích cách hoạt động)", "Game Feel – Steve Swink (cảm giác điều khiển)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      sirlin06: { t: "Playing to Win: Becoming the Champion", by: "David Sirlin", y: 2006 },
      infilGlossary: { t: "Fighting Game Glossary", by: "Infil", url: "https://glossary.infil.net" },
      ggpo: { t: "GGPO: Rollback Networking SDK", by: "Tony Cannon", url: "https://www.ggpo.net" }
    });
    I.g14 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.weiner85, S.bandura77, S.festinger, S.elo, S.flow, S.sdtGames, S.sirlin06, S.infilGlossary, S.ggpo, S.swink].filter(Boolean),
      note: "Bảng khung hình, mức giảm sát thương và nhân vật “Cô Gánh” là số minh hoạ (đã tính lại), không phải số của một game cụ thể. Độ dài bộ nhớ nút 3–8 khung là khoảng thường gặp, mỗi game một khác."
    };
  }
})();
