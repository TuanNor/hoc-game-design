// Bài thể loại g13: Battle royale và extraction.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g13")) return;

  G.genres.push({
    id: "g13", lane: "genre", tier: 3, time: "50 phút",
    title: "Battle royale và extraction",
    summary: "Một trăm người nhảy xuống, chỉ một đội còn đứng; hoặc mang đồ quý vào trận và cầu cho mình thoát ra được. Bài này mổ xẻ nhịp vòng bo, đường cong nhặt đồ, nạn bên thứ ba, chơi theo đội, hồi sinh, và với extraction là nỗi sợ mất đồ, giờ trận, kho đồ.",
    goals: [
      "Phân biệt các ngách battle royale và extraction theo luật cốt lõi",
      "Lập bảng nhịp vòng bo và kiểm tra tốc độ co so với tốc độ chạy",
      "Thiết kế đường cong nhặt đồ, luật hạ gục và hồi sinh cho đội",
      "Tính được giá trị kỳ vọng của một lần vào trận extraction và cân lưới an toàn"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p><b>Battle royale</b> (đấu sinh tồn đông người): nhiều người vào cùng một bản đồ, vùng an toàn co dần, ai còn sống cuối cùng thắng. <b>Extraction</b> (vào nhặt rồi thoát): không cần thắng ai, chỉ cần mang được đồ ra trước khi hết giờ.</p>
<table><tr><th>Ngách</th><th>Khác nhau ở luật cốt lõi</th><th>Ví dụ</th></tr>
<tr><td>Battle royale bắn súng cổ điển</td><td>60–100 người, chết là hết trận, nhặt đồ từ tay trắng</td><td>PUBG: Battlegrounds</td></tr>
<tr><td>BR có kỹ năng nhân vật</td><td>Đội 3, mỗi nhân vật có chiêu riêng, có hồi sinh đồng đội</td><td>Apex Legends</td></tr>
<tr><td>BR có xây dựng</td><td>Dựng tường, dốc ngay giữa trận; kỹ năng xây quan trọng như bắn</td><td>Fortnite</td></tr>
<tr><td>BR cho quay lại</td><td>Chết lần đầu được đấu tay đôi để trở lại trận</td><td>Call of Duty: Warzone (Gulag)</td></tr>
<tr><td>BR ngắn trên di động</td><td>Ít người hơn, trận khoảng 10–15 phút, điều khiển cảm ứng</td><td>Free Fire, PUBG Mobile</td></tr>
<tr><td>BR không bắn súng</td><td>Giữ khung loại dần người chơi nhưng đổi cách đấu: xếp gạch, chạy party</td><td>Tetris 99, Fall Guys</td></tr>
<tr><td>Extraction hardcore</td><td>Mang đồ thật vào, chết mất hết; có cả người lẫn quái (PvPvE)</td><td>Escape from Tarkov</td></tr>
<tr><td>Extraction dễ vào hơn</td><td>Trận ngắn hơn, đồ rẻ hơn, mục tiêu rõ (săn quái lấy tiền thưởng)</td><td>Hunt: Showdown, Arc Raiders, Dark and Darker</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<p><b>Battle royale:</b> chọn chỗ nhảy → nhặt đồ → đi theo vòng bo → giao tranh → co vòng → trận cuối. Một trận 15–30 phút, chỉ 1 người hoặc 1 đội thắng. <b>Extraction:</b> chọn đồ trong kho mang vào → nhặt, đánh người và quái → tìm điểm thoát trước khi hết giờ → thoát thì giữ hết, chết thì mất đồ mang vào. Vòng dài nằm ở <b>kho đồ</b>: mỗi trận làm kho dày lên hoặc mỏng đi.</p>

<h3>Luật 1: vòng bo là cái nhạc trưởng</h3>
<p>Vòng bo (vùng an toàn co dần, tiếng Anh: zone, storm, circle) chạy theo nhịp <b>chờ – co</b>: hiện vòng mới, cho thời gian chạy vào, rồi co lại. Nó làm 3 việc: dồn người lại để ép giao tranh, không cho ai núp mãi, và tạo cao trào cuối trận.</p>
<ul>
<li><b>Đầu trận chậm, cuối trận gắt:</b> thời gian chờ giảm dần, sát thương ngoài bo tăng dần. Đầu trận ngoài bo vài chục giây vẫn sống; cuối trận ra ngoài vài giây là chết.</li>
<li><b>Mép bo chậm hơn người chạy</b> ở các vòng đầu. Lưu ý: vòng co từ đường kính 4.000 m xuống 2.400 m thì mép chỉ đi 800 m (một nửa hiệu đường kính), không phải 1.600 m.</li>
<li><b>Tâm vòng mới nằm trong vòng cũ, ngẫu nhiên:</b> người chơi đoán được hướng chung nhưng không chắc chỗ nào an toàn.</li>
</ul>

<h3>Luật 2: đường cong nhặt đồ và chọn chỗ nhảy</h3>
<ul>
<li><b>Có súng trong 30–60 giây đầu:</b> không ai muốn chết tay không ngay khi tiếp đất; nhà nhỏ cũng phải có ít nhất một vũ khí.</li>
<li><b>Chỗ giàu đồ là chỗ đông người:</b> chọn điểm nhảy chính là chọn mức rủi ro. Người mới nhảy chỗ vắng, người giỏi nhảy chỗ nóng.</li>
<li><b>Đồ mạnh nhất rơi muộn và công khai:</b> hòm tiếp tế thả giữa trận ai cũng nhìn thấy, vừa là phần thưởng vừa là cái bẫy kéo các đội lại gần nhau.</li>
<li><b>Giữa trận chuyển từ nhặt sang đánh:</b> sau khoảng 5–8 phút, đồ tốt đến từ người bị hạ nhiều hơn từ sàn nhà.</li>
</ul>

<h3>Luật 3: bên thứ ba và chơi theo đội</h3>
<p><b>Bên thứ ba</b> (third-partying): hai đội đánh nhau gây tiếng súng, đội thứ ba tới hạ cả hai khi họ đang yếu. Một chút thì hay (không ai an toàn), quá nhiều thì không ai dám đánh trước. Các cách cân: tiếng súng nghe xa có giới hạn, hồi giáp nhanh, đồ hồi rơi ra từ người bị hạ, bản đồ có chỗ che chắn để rút lui.</p>
<ul>
<li><b>Hạ gục trước khi chết:</b> hết máu thì bò trên đất (knocked), đồng đội kéo dậy được trong vài giây. Đây là luật làm cho đội có nghĩa.</li>
<li><b>Hồi sinh sau khi chết:</b> nhặt thẻ của đồng đội mang tới trạm, hoặc đấu tay đôi để quay lại. Mục đích: bớt thời gian ngồi xem, nhất là với người mới chết sớm.</li>
<li><b>Giao tiếp không cần nói:</b> đánh dấu kẻ địch, đồ, hướng đi bằng một nút. Đội gồm người lạ vẫn phối hợp được.</li>
</ul>

<h3>Luật 4: extraction, đồ mang vào là tiền cược</h3>
<ul>
<li><b>Giờ trận và điểm thoát:</b> trận có giới hạn (thường 20–45 phút); điểm thoát có thể cố định, ngẫu nhiên hoặc đòi điều kiện (trả tiền, kéo cần gạt gây ồn). Ở lại tham nhặt thêm là đánh cược với đồng hồ.</li>
<li><b>PvPvE:</b> quái do máy điều khiển vừa là nguồn đồ, vừa gây tiếng ồn báo vị trí cho người khác.</li>
<li><b>Lưới an toàn:</b> túi an toàn nhỏ không bao giờ mất, bộ đồ miễn phí để đi trận không rủi ro, bảo hiểm trả lại đồ nếu không ai nhặt. Thiếu lưới, người thua liên tiếp sẽ cạn kho và bỏ game.</li>
<li><b>Kinh tế kho:</b> kho giới hạn ô bắt người chơi chọn giữ gì; phải có chỗ đốt đồ (sửa chữa, nhiệm vụ nộp đồ, phí) để kho không phình mãi. Tarkov còn định kỳ xoá tiến trình (wipe) để mọi người bắt đầu lại ngang nhau.</li>
</ul>
<p><b>Phép tính giá trị kỳ vọng</b> (số minh hoạ): mang bộ đồ trị giá 40.000 vào, tỉ lệ thoát 60%, nếu thoát thì mang ra được đồ cũ cộng 50.000 nhặt thêm. Kỳ vọng: 0,6 × 90.000 = 54.000, tức lãi trung bình 14.000 mỗi trận. Đi bộ đồ miễn phí: tỉ lệ thoát 45%, nhặt trung bình 30.000, kỳ vọng 0,45 × 30.000 = 13.500 mà không mất gì. Hai con số gần bằng nhau thì người chơi thích đi miễn phí: designer phải để trận mang đồ thật lãi rõ hơn, nhưng không đến mức bộ miễn phí thành vô nghĩa.</p>

<h3>Mổ xẻ: Apex Legends (2019) và đội của người lạ</h3>
<p>Apex Legends của Respawn chia trận thành các đội 3 người. Một người dẫn nhảy cho cả đội, nên đội luôn tiếp đất cùng nhau. Hệ thống đánh dấu (ping) cho phép chỉ kẻ địch, đồ, hướng đi bằng một nút, nhân vật tự nói câu tương ứng, nên đội người lạ không cần bật mic vẫn phối hợp được. Khi chết hẳn, đồng đội có một khoảng thời gian để nhặt thẻ của bạn và mang tới trạm hồi sinh. <b>Bài học nghề:</b> trong game đội, luật giao tiếp và luật cứu nhau quan trọng ngang luật bắn.</p>

<div class="deep">
<h3>Vì sao người chơi mê: góc nhìn tâm lý</h3>
<p><b>Sợ mất mạnh hơn mừng được.</b> Theo thuyết triển vọng (Kahneman &amp; Tversky, 1979), mất một thứ đau hơn được thứ tương đương. Hiệu ứng sở hữu (Kahneman, Knetsch &amp; Thaler, 1990) thêm rằng đồ đã là của mình thì mình định giá cao hơn. Đó là lý do tim đập mạnh khi chạy về điểm thoát với balo đầy: game extraction bán đúng nỗi sợ này.</p>
<p><b>Phần thưởng không đoán trước.</b> Mở một cái hòm mà không biết bên trong có gì là lịch thưởng ngẫu nhiên (Ferster &amp; Skinner, 1957), loại lịch giữ hành vi bền nhất.</p>
<p><b>Suýt thắng.</b> Về nhì trong 100 người tạo cảm giác “chỉ thiếu chút nữa”; nghiên cứu về cờ bạc cho thấy suýt thắng làm tăng động lực chơi tiếp (Clark và cộng sự, 2009). Đây là lực kéo mạnh nhưng cũng là chỗ cần cẩn trọng về đạo đức.</p>
<p><b>Gắn bó với đội.</b> Thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006) coi gắn kết với người khác là một nhu cầu gốc. Kéo đồng đội dậy giữa làn đạn là khoảnh khắc gắn kết rất mạnh.</p>
<p><b>Kết thúc quyết định ký ức.</b> Người ta nhớ một trải nghiệm theo đỉnh và đoạn cuối (Redelmeier &amp; Kahneman, 1996). Vòng bo co nhỏ dần bảo đảm mọi trận đều kết thúc ở đỉnh căng thẳng.</p>
<h3>Đánh đổi</h3>
<ul><li><b>Bản đồ rộng và nhịp nhanh:</b> rộng thì nhiều lối chơi, nhưng đoạn chạy không gặp ai dài ra.</li><li><b>Phạt nặng và giữ chân:</b> mất đồ tạo căng thẳng thật; mất quá nhiều liên tiếp thì người chơi rời đi.</li></ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình</h3>
<ol>
<li>Chốt số người, cỡ đội, độ dài trận mục tiêu.</li>
<li>Chọn cỡ bản đồ theo mật độ: chia diện tích cho số đội, thử đi bộ giữa hai đội gần nhất.</li>
<li>Lập bảng vòng bo (chờ, co, đường kính, sát thương), tính tốc độ mép bo, tổng thời gian.</li>
<li>Đặt bảng rơi đồ theo khu và theo thời điểm; đánh dấu khu nóng, khu vắng.</li>
<li>Viết luật hạ gục, hồi sinh, giao tiếp; với extraction thêm luật thoát, lưới an toàn, nguồn vào và ra của kho.</li>
<li>Thử bằng bot rồi người thật; ghi thời điểm chết, nơi chết, tỉ lệ thoát, thời gian không gặp ai.</li>
</ol>
<h3>Ví dụ làm mẫu: game giả định “Đảo Đèn Lồng”</h3>
<p>Battle royale 48 người, 16 đội 3, bản đồ 4 × 4 km, tốc độ chạy 6 m/s, máu 100. Mục tiêu: trận dưới 18 phút.</p>
<table><tr><th>Vòng</th><th>Chờ (giây)</th><th>Co (giây)</th><th>Đường kính (m)</th><th>Mép bo đi (m/s)</th><th>Sát thương/giây</th></tr>
<tr><td>1</td><td>120</td><td>180</td><td>4.000 → 2.400</td><td>800 ÷ 180 ≈ 4,4</td><td>1</td></tr>
<tr><td>2</td><td>90</td><td>120</td><td>2.400 → 1.400</td><td>500 ÷ 120 ≈ 4,2</td><td>2</td></tr>
<tr><td>3</td><td>75</td><td>90</td><td>1.400 → 800</td><td>300 ÷ 90 ≈ 3,3</td><td>4</td></tr>
<tr><td>4</td><td>60</td><td>60</td><td>800 → 400</td><td>200 ÷ 60 ≈ 3,3</td><td>8</td></tr>
<tr><td>5</td><td>45</td><td>45</td><td>400 → 150</td><td>125 ÷ 45 ≈ 2,8</td><td>15</td></tr>
<tr><td>6</td><td>30</td><td>60</td><td>150 → 0</td><td>75 ÷ 60 = 1,25</td><td>25</td></tr></table>
<p>Tổng chờ 420 giây, tổng co 555 giây, cộng 60 giây nhảy dù: 1.035 giây ≈ 17,3 phút, đạt mục tiêu. Mép bo luôn chậm hơn 6 m/s. Ngoài bo ở vòng 1 sống được 100 giây; ở vòng 6 chỉ 4 giây.</p>
<h3>Lỗi hay gặp</h3>
<ul><li>Đầu trận 5 phút không gặp ai: bản đồ quá rộng so với số người.</li><li>Mép bo nhanh hơn người chạy ngay vòng đầu: người chơi chết vì đen, không vì sai.</li><li>Bên thứ ba quá dễ: cả trận ai cũng núp chờ.</li><li>Extraction không có lưới an toàn: người thua cạn kho rồi bỏ game.</li><li>Kho đồ chỉ có nguồn vào, không có chỗ đốt: vài tuần sau ai cũng giàu, đồ hết giá trị.</li></ul>
<h3>Checklist</h3>
<ul><li>Bảng vòng bo có tốc độ mép bo và tổng thời gian</li><li>Có vũ khí trong 30–60 giây sau khi tiếp đất</li><li>Có luật hạ gục và ít nhất một cách hồi sinh</li><li>Giao tiếp được không cần nói</li><li>Extraction: tính kỳ vọng trận mang đồ và trận miễn phí</li><li>Kho có cả nguồn vào và chỗ đốt đồ</li></ul>
</div>`,
    takeaways: [
      "Vòng bo là nhạc trưởng: chờ giảm dần, sát thương tăng dần, mép bo chậm hơn người chạy ở đầu trận",
      "Chỗ nhảy là lựa chọn rủi ro; đồ mạnh nhất nên rơi muộn và công khai",
      "Game đội sống nhờ luật hạ gục, hồi sinh và giao tiếp không cần nói",
      "Extraction bán nỗi sợ mất đồ: cần lưới an toàn, kỳ vọng hợp lý và chỗ đốt đồ trong kho"
    ],
    exercise: "Thiết kế khung một battle royale hoặc extraction nhỏ: số người, cỡ đội, bảng vòng bo (hoặc giờ trận và điểm thoát), luật hạ gục và hồi sinh, và một phép tính kỳ vọng cho lần vào trận.",
    quiz: [
      { q: "Vòng bo co đường kính từ 4.000 m xuống 2.400 m trong 180 giây. Mép bo đi khoảng bao nhiêu m/s?", o: ["Khoảng 8,9 m/s", "Khoảng 13,3 m/s", "Khoảng 4,4 m/s", "Khoảng 2,2 m/s"], a: 2, e: "Mép bo đi nửa hiệu đường kính: (4.000 − 2.400) ÷ 2 = 800 m; 800 ÷ 180 ≈ 4,4 m/s. Lấy cả 1.600 m là nhầm thành 8,9." },
      { q: "“Bên thứ ba” (third-partying) trong battle royale là gì?", o: ["Đội thứ ba tới hạ hai đội đang đánh nhau", "Người chơi thứ ba trong đội dẫn nhảy dù", "Máy chủ thứ ba dùng để ghép trận cho đội", "Quái máy thứ ba xuất hiện giữa bản đồ"], a: 0, e: "Hai đội đánh nhau gây ồn và mất máu, đội thứ ba tới ăn cả hai. Một chút thì tốt, quá nhiều khiến không ai dám đánh trước." },
      { q: "Vì sao luật hạ gục (bò trên đất trước khi chết) quan trọng với game đội?", o: ["Vì nó giúp trận đấu kết thúc nhanh hơn", "Vì nó cho đồng đội cơ hội cứu nhau", "Vì nó làm bản đồ có vẻ rộng hơn hẳn", "Vì nó cho người chết được nhặt thêm đồ"], a: 1, e: "Kéo đồng đội dậy là hành động đội có nghĩa nhất, tạo lý do để ở gần và phối hợp." },
      { q: "Mang đồ 40.000 vào, tỉ lệ thoát 60%, thoát thì có đồ cũ cộng 50.000. Kỳ vọng mỗi trận là bao nhiêu?", o: ["50.000", "90.000", "30.000", "54.000"], a: 3, e: "0,6 × (40.000 + 50.000) = 54.000, lãi trung bình 14.000 so với 40.000 mang vào." },
      { q: "Kho đồ extraction chỉ có nguồn vào, không có chỗ đốt đồ. Hậu quả thường gặp?", o: ["Người chơi nghèo dần qua từng mùa", "Đồ mất giá vì ai cũng dư thừa", "Trận đấu trở nên ngắn hơn hẳn", "Tỉ lệ thoát khỏi trận giảm mạnh"], a: 1, e: "Không có chỗ đốt (sửa chữa, phí, nhiệm vụ nộp đồ) thì đồ tích mãi; vài tuần sau ai cũng giàu và nỗi sợ mất đồ biến mất." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g13 = {
    ex: { title: "Khung “Đảo Đèn Lồng” trên một trang", html: `
<p><b>Khung:</b> 48 người, 16 đội 3, bản đồ 4 × 4 km, chạy 6 m/s, trận mục tiêu dưới 18 phút.</p>
<p><b>Vòng bo:</b> 6 vòng, chờ 120 → 30 giây, co 180 → 45 giây, sát thương 1 → 25 mỗi giây. Tổng 1.035 giây ≈ 17,3 phút. Mép bo nhanh nhất 4,4 m/s, chậm hơn người chạy.</p>
<ul><li><b>Nhặt đồ:</b> mỗi nhà có ít nhất 1 súng; chợ đèn và bến cảng là 2 khu nóng; hòm tiếp tế rơi ở vòng 3, có khói đỏ ai cũng thấy.</li>
<li><b>Đội:</b> hạ gục thì bò 60 giây; kéo dậy mất 5 giây; chết hẳn thì đồng đội có 90 giây để nhặt đèn lồng của bạn mang tới miếu hồi sinh.</li>
<li><b>Giao tiếp:</b> một nút đánh dấu kẻ địch, đồ, hướng đi.</li></ul>` },
    steps: [
      "Chốt số người, cỡ đội và độ dài trận mục tiêu",
      "Lập bảng vòng bo hoặc giờ trận và điểm thoát; tính tốc độ mép bo và tổng thời gian",
      "Viết đường cong nhặt đồ: khu nóng, khu vắng, đồ mạnh rơi khi nào",
      "Viết luật hạ gục, hồi sinh, giao tiếp; với extraction thêm lưới an toàn và chỗ đốt đồ",
      "Tính kỳ vọng hoặc kiểm tra một con số then chốt bằng phép tính"
    ],
    fields: [
      ["Khung trận (số người, cỡ đội, bản đồ, độ dài)", "Ví dụ: 48 người, đội 3, 4 × 4 km, dưới 18 phút", 2],
      ["Bảng vòng bo hoặc giờ trận và điểm thoát", "Ví dụ: vòng 1 chờ 120 giây, co 180 giây, 4.000 → 2.400 m, mép bo 4,4 m/s", 5],
      ["Nhặt đồ, hạ gục, hồi sinh, giao tiếp", "Khu nóng ở đâu; bò bao lâu; hồi sinh thế nào", 4],
      ["Phép tính kiểm tra (tốc độ mép bo hoặc kỳ vọng)", "Ví dụ: 0,6 × 90.000 = 54.000 so với bộ miễn phí 13.500", 3]
    ],
    check: [
      "Mép bo chậm hơn tốc độ chạy ở các vòng đầu",
      "Có vũ khí trong 30–60 giây sau khi tiếp đất",
      "Có luật hạ gục và một cách hồi sinh",
      "Extraction: có lưới an toàn và chỗ đốt đồ",
      "Có ít nhất một phép tính được kiểm lại"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g13 = {
    ctx: "Bản nháp một battle royale: 30 người chơi đơn trên bản đồ 8 × 8 km. Vòng bo đầu co từ 8.000 m xuống 3.000 m trong 120 giây, sát thương ngoài bo 10 mỗi giây ngay từ vòng đầu, máu 100. Súng chỉ có trong 5 khu quân sự. Không có hạ gục hay hồi sinh. Nhà sản xuất muốn thêm chế độ đội 3 và một chế độ extraction không có túi an toàn.",
    qs: [
      { q: "Mép bo vòng đầu đi bao nhiêu m/s?", o: ["Khoảng 41,7 m/s", "Khoảng 20,8 m/s", "Khoảng 25 m/s", "Khoảng 10,4 m/s"], a: 1, e: "(8.000 − 3.000) ÷ 2 = 2.500 m; 2.500 ÷ 120 ≈ 20,8 m/s, nhanh gấp mấy lần người chạy. Người chơi ở rìa sẽ chết vì đen." },
      { q: "Ngoài bo 10 sát thương mỗi giây ngay vòng đầu, máu 100, nghĩa là gì?", o: ["Sống được 100 giây, quá dễ chịu", "Sống được 10 giây, quá gắt ở đầu trận", "Sống được 1 giây, vẫn vừa phải", "Sống được 50 giây, đúng chuẩn chung cả trận"], a: 1, e: "100 ÷ 10 = 10 giây. Đầu trận nên nhẹ (khoảng 1–2 mỗi giây) để người chơi kịp chạy vào." },
      { q: "30 người trên 64 km² có vấn đề gì?", o: ["Quá đông nên trận nào cũng hỗn loạn từ đầu", "Vừa đủ nên không cần đổi gì cả", "Quá nhỏ nên ai cũng nhảy cùng một chỗ", "Quá vắng, đầu trận dài mà không gặp ai"], a: 3, e: "Hơn 2 km² mỗi người: đoạn chạy không gặp ai rất dài. Giảm bản đồ hoặc tăng số người." },
      { q: "Súng chỉ có ở 5 khu quân sự gây ra điều gì?", o: ["Ai nhảy chỗ khác chết tay không", "Trận đấu kết thúc nhanh và gọn hơn", "Người mới dễ thắng hơn người giỏi", "Vòng bo trở nên không cần thiết"], a: 0, e: "Cần có vũ khí trong 30–60 giây ở mọi nơi; khu nóng chỉ nên có đồ tốt hơn, không phải đồ duy nhất." },
      { q: "Chuyển sang đội 3 mà không có hạ gục hay hồi sinh thì sao?", o: ["Đội phối hợp tốt hơn hẳn vì ai cũng sợ chết", "Trận đấu tự động cân bằng hơn", "Người chết sớm ngồi xem lâu, đội rời rạc", "Không ảnh hưởng gì đến cảm giác"], a: 2, e: "Hạ gục và hồi sinh là luật làm cho đội có nghĩa; thiếu chúng, đội chỉ là ba người chơi đơn đi cạnh nhau." },
      { q: "Extraction không có túi an toàn hay bộ đồ miễn phí sẽ dẫn tới gì?", o: ["Người thua liên tiếp cạn kho và bỏ game", "Kinh tế kho cân bằng tự nhiên hơn", "Người chơi mạo hiểm nhiều hơn hẳn mỗi trận", "Trận đấu ngắn hơn và vui hơn"], a: 0, e: "Lưới an toàn giữ cho người thua vẫn có thứ để đi trận tiếp; thiếu nó, nỗi sợ mất đồ biến thành bỏ cuộc." }
    ]
  };

  G.references = G.references || {};
  G.references.g13 = {
    play: ["PUBG: Battlegrounds (khung battle royale cổ điển, vòng bo)", "Apex Legends (đội 3, đánh dấu một nút, nhặt thẻ hồi sinh)", "Fortnite (xây dựng giữa trận)", "Call of Duty: Warzone (Gulag: đấu tay đôi để quay lại)", "Tetris 99 (battle royale không bắn súng)", "Escape from Tarkov (extraction hardcore, túi an toàn, bảo hiểm)", "Hunt: Showdown (PvPvE săn quái lấy tiền thưởng rồi thoát)"],
    read: ["Prospect Theory – Kahneman và Tversky (vì sao sợ mất)", "Game Balance – Ian Schreiber và Brenda Romero (kinh tế, nguồn vào và chỗ đốt)", "Advanced Game Design – Michael Sellers (nhìn game như hệ thống)", "Kênh Game Maker's Toolkit – Mark Brown (nhiều video phân tích thiết kế game nhiều người)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    I.g13 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.prospect, S.endowment, S.ferster, S.nearMiss, S.sdtGames, S.peakEnd, S.balance, S.sellers, S.gmtk].filter(Boolean),
      note: "Số người, cỡ bản đồ, bảng vòng bo, tỉ lệ thoát và giá trị đồ là số minh hoạ (đã tính lại), không phải số của một game cụ thể."
    };
  }
})();
