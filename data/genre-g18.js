// Bài thể loại g18: Thế giới mở và sandbox.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g18")) return;

  G.genres.push({
    id: "g18", lane: "genre", tier: 3, time: "50 phút",
    title: "Thế giới mở và sandbox",
    summary: "Thế giới mở hay không nằm ở độ rộng mà ở chỗ người chơi có muốn đi tiếp hay không. Bài này mổ xẻ các ngách thế giới mở và sandbox, thế giới kiểu danh sách việc và thế giới hệ thống, mốc dẫn đường, mật độ nội dung, sự đa dạng hoạt động, đi nhanh và các luật tương tác tạo ra chuyện bất ngờ.",
    goals: [
      "Phân biệt thế giới mở kiểu danh sách việc, thế giới mở hệ thống và sandbox sáng tạo",
      "Đặt mốc dẫn đường theo 3 cỡ để người chơi đi mà không cần nhìn bản đồ",
      "Tính mật độ nội dung từ tốc độ di chuyển và chia tỷ lệ các loại hoạt động",
      "Chọn luật đi nhanh và viết bảng tương tác giữa các yếu tố của thế giới"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Thế giới mở (open world) là game cho người chơi tự chọn đi đâu, làm gì, theo thứ tự nào. Sandbox (hộp cát) đi xa hơn: game đưa công cụ và luật, người chơi tự tạo ra mục tiêu. Hai chữ hay dùng lẫn, nhưng mỗi ngách có thứ kéo người chơi đi khác nhau:</p>
<table><tr><th>Ngách</th><th>Khác ở đâu</th><th>Game tham chiếu</th></tr>
<tr><td>Thế giới mở kiểu danh sách việc</td><td>Leo tháp mở bản đồ, bản đồ đầy biểu tượng việc cần làm; rõ ràng nhưng dễ thành việc vặt</td><td>Assassin's Creed, Far Cry</td></tr>
<tr><td>Thế giới mở hệ thống</td><td>Luật vật lý và yếu tố tương tác với nhau, một vấn đề có nhiều cách giải không ai viết sẵn</td><td>Breath of the Wild, Tears of the Kingdom</td></tr>
<tr><td>Thế giới mở kể chuyện</td><td>Thế giới làm nền cho nhiệm vụ viết tay dày đặc</td><td>The Witcher 3, Red Dead Redemption 2</td></tr>
<tr><td>Thế giới mở khám phá không chỉ đường</td><td>Ít hoặc không có dấu chỉ đường, người chơi tự đọc địa hình</td><td>Elden Ring</td></tr>
<tr><td>Thế giới mở dựa trên hiểu biết</td><td>Tiến lên bằng hiểu biết chứ không bằng đồ hay cấp</td><td>Outer Wilds</td></tr>
<tr><td>Sandbox hỗn loạn</td><td>Thành phố đầy hệ thống (xe, cảnh sát, người đi đường) để người chơi tự quậy</td><td>Grand Theft Auto V</td></tr>
<tr><td>Sandbox sáng tạo</td><td>Công cụ xây dựng chính là nội dung; người chơi làm ra thế giới</td><td>Minecraft (chế độ sáng tạo), Garry's Mod, Teardown</td></tr>
<tr><td>Mô phỏng tự sinh chuyện</td><td>Rất nhiều hệ thống chồng nhau sinh ra chuyện không ai viết</td><td>Dwarf Fortress, Kenshi</td></tr></table>
<p>Sinh tồn sandbox đã có ở bài Sinh tồn và chế tạo; immersive sim ở bài Lén lút.</p>

<h3>Vòng lặp cốt lõi</h3>
<ol>
<li><b>Nhìn thấy điều tò mò:</b> một ngọn tháp, làn khói, hang tối ở xa.</li>
<li><b>Tự đặt mục tiêu:</b> “mình sẽ tới đó”.</li>
<li><b>Đi, và gặp chuyện trên đường:</b> một trận đánh, một câu đố, một người lạ.</li>
<li><b>Nhận phần thưởng:</b> đồ, hiểu biết, và quan trọng nhất là <b>một điều tò mò mới</b> nhìn thấy từ chỗ vừa tới.</li>
</ol>
<p>Nếu bước 4 không cho thấy điều tò mò mới, vòng lặp đứt và người chơi mở bản đồ tìm biểu tượng.</p>

<h3>Năm luật làm nên thế giới mở</h3>
<p><b>1. Mốc dẫn đường theo 3 cỡ.</b> Walt Disney gọi lâu đài cuối phố chính trong công viên là “weenie”: một thứ to, thấy từ xa, kéo người ta đi về phía nó. Thế giới mở cần mốc <b>lớn</b> (thấy từ mọi nơi, như Cây Erdtree trong Elden Ring), mốc <b>vừa</b> cho từng vùng, mốc <b>nhỏ</b> ở tầm vài trăm mét. Nhà quy hoạch Kevin Lynch (1960) thấy người ta nhớ thành phố qua đường đi, ranh giới, khu, nút giao và mốc; người chơi nhớ thế giới game cũng vậy.</p>
<p><b>2. Mật độ đo bằng thời gian, không bằng mét vuông.</b> Câu hỏi là: đi bao lâu thì gặp một thứ đáng dừng lại? Khoảng cách giữa hai điểm = tốc độ × thời gian. Đi bộ 6 m/giây, muốn cứ 40 giây có một điểm thì các điểm cách nhau khoảng 240 m. Có ngựa hay xe thì khoảng cách phải tăng theo, nếu không thế giới thấy chật.</p>
<p><b>3. Hoạt động phải đa dạng.</b> 50 trại lính giống hệt nhau là danh sách việc, không phải khám phá. Chia hoạt động theo loại (đánh, giải đố, khám phá, chuyện kể, thu thập) và không để loại nào quá khoảng 40%. Mỗi loại nên có biến thể: cùng là trại lính nhưng một trại ban đêm, một trại trên vách đá.</p>
<p><b>4. Luật tương tác thay cho nội dung viết tay.</b> Thế giới hệ thống viết <b>luật</b> chứ không viết <b>tình huống</b>: lửa đốt cỏ, gió đẩy lửa lan, kim loại dẫn điện, nước dập lửa. Với n yếu tố có n × (n − 1) ÷ 2 cặp; 4 yếu tố là 6 cặp, mỗi cặp nên có một phản ứng. Người chơi kết hợp luật và tạo ra những khoảnh khắc không ai thiết kế sẵn (emergent play, lối chơi tự sinh).</p>
<p><b>5. Đi nhanh là đánh đổi.</b> Dịch chuyển tức thời (fast travel) giảm thời gian chết, nhưng nếu quá dễ thì người chơi bỏ qua cả thế giới. Các cách hay gặp: chỉ mở điểm đến khi đã tự tới nơi, không dùng khi đang đánh, và làm cho việc đi lại tự nó đã vui (lượn, leo, cưỡi ngựa) để người chơi không muốn bỏ qua.</p>

<h3>Mổ xẻ: The Legend of Zelda: Breath of the Wild (2017)</h3>
<p>Game mở đầu ở Cao Nguyên Cổ, một vùng bao bởi vách đá dựng đứng: đủ rộng để tự do, đủ kín để dạy luật. Khi có tàu lượn, cả thế giới mở ra. Leo tháp không rải biểu tượng việc làm lên bản đồ mà chỉ cho bản đồ địa hình; từ đỉnh tháp, người chơi tự nhìn bằng ống nhòm và tự đánh dấu chỗ muốn tới. Gần như mọi bề mặt đều leo được, giới hạn bằng thanh thể lực, nên mọi đỉnh núi đều là một lời mời. Luật hoá học đơn giản (lửa, gió, điện, kim loại) cho phép giải một trại quái bằng cách đốt cỏ, thả đá lăn hoặc dẫn sét. Các điện thờ nhỏ rải khắp nơi vừa là câu đố, vừa là điểm đi nhanh. <b>Bài học nghề:</b> khi người chơi tự đặt mục tiêu bằng mắt, thế giới thành nơi khám phá; khi bản đồ đặt mục tiêu thay họ, thế giới thành danh sách việc.</p>

<div class="deep">
<h3>Vì sao người chơi muốn đi tiếp: góc nhìn tâm lý</h3>
<p><b>Khoảng trống hiểu biết.</b> Loewenstein (1994) cho rằng tò mò nảy sinh khi ta thấy một khoảng trống giữa điều mình biết và điều muốn biết. Một làn khói ở xa là một khoảng trống nhỏ, vừa đủ để muốn lấp.</p>
<p><b>Bí ẩn và dễ đọc.</b> Rachel và Stephen Kaplan (1989) thấy người ta thích những cảnh vừa <b>dễ đọc</b> (biết mình đang ở đâu) vừa có <b>bí ẩn</b> (một con đường khuất sau đồi hứa hẹn thêm điều mới). Thiếu dễ đọc thì lạc; thiếu bí ẩn thì chán.</p>
<p><b>Đứng trên cao nhìn xuống.</b> Thuyết “nhìn được mà không bị nhìn” của Appleton (1975) giải thích vì sao đỉnh tháp, mỏm núi cho cảm giác dễ chịu: vừa an toàn vừa thấy hết.</p>
<p><b>Phần thưởng bên ngoài có thể giết tò mò.</b> Theo tổng hợp của Deci, Koestner và Ryan (1999), phần thưởng bên ngoài có thể làm giảm động lực tự thân. Biến mọi góc khám phá thành biểu tượng “hoàn thành 47/120” dễ biến tò mò thành nghĩa vụ.</p>
<p><b>Tự chủ.</b> Thuyết tự quyết (Ryan, Rigby, Przybylski, 2006): cảm giác tự chọn là một trong những nguồn vui lớn nhất trong game, và thế giới mở bán chính cảm giác đó.</p>
<h3>Đánh đổi</h3>
<ul>
<li><b>Rộng hay dày:</b> thế giới càng rộng thì nội dung càng loãng, trừ khi có nhiều hệ thống tự sinh tình huống.</li>
<li><b>Dẫn dắt hay tự do:</b> chỉ đường rõ giúp người chơi bận ít thời gian, nhưng lấy đi niềm vui tự tìm thấy.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: thiết kế một vùng thế giới mở</h3>
<ol>
<li><b>Chốt cảm giác của vùng</b> và câu hỏi lớn kéo người chơi vào (ví dụ “điều gì đã làm ngọn hải đăng đổ?”).</li>
<li><b>Đặt mốc</b>: một mốc lớn, vài mốc vừa, rồi rải mốc nhỏ; kiểm tra từ mỗi mốc nhìn thấy được ít nhất một mốc khác.</li>
<li><b>Tính mật độ</b> từ tốc độ di chuyển và khoảng thời gian muốn có giữa hai điểm.</li>
<li><b>Chia tỷ lệ hoạt động</b> và lên danh sách biến thể.</li>
<li><b>Viết bảng tương tác</b> giữa các yếu tố.</li>
<li><b>Chọn luật đi nhanh.</b></li>
<li><b>Thử:</b> cho người chơi đi 20 phút không bản đồ, ghi họ đi về đâu, dừng ở đâu, mở bản đồ lúc nào.</li>
</ol>
<h3>Ví dụ làm mẫu: vùng “Bờ Hải Đăng Đổ” trong game giả định “Gió Mặn”</h3>
<p>Vùng bờ biển rộng 2 km × 2 km. Đi bộ 6 m/giây, đi thuyền ven bờ 12 m/giây. Mục tiêu: cứ khoảng 40 giây đi bộ có một điểm đáng dừng, tức cách nhau khoảng 240 m. 2.000 ÷ 240 ≈ 8,3 điểm mỗi chiều, nên cả vùng cần khoảng 8,3 × 8,3 ≈ 69, làm tròn 70 điểm.</p>
<table><tr><th>Cỡ điểm</th><th>Số lượng</th><th>Ví dụ</th></tr>
<tr><td>Lớn (viết tay, 20–40 phút)</td><td>6</td><td>Hải đăng đổ, làng chài bỏ hoang</td></tr>
<tr><td>Vừa (5–10 phút)</td><td>24</td><td>Câu đố thuỷ triều, trại cướp biển, người kể chuyện</td></tr>
<tr><td>Nhỏ (dưới 2 phút)</td><td>40</td><td>Chỗ ngắm cảnh, rương, một tình huống tự sinh từ luật</td></tr></table>
<p>Tổng 6 + 24 + 40 = 70. Tỷ lệ hoạt động: đánh 30%, giải đố 25%, khám phá 25%, chuyện kể 20%; không loại nào quá 40%. Mốc: hải đăng đổ cao 120 m thấy từ mọi nơi; 4 mốc vừa (cối xay gió, xác tàu, tháp chuông, cây đa trên đảo), mỗi góc vùng một cái.</p>
<p><b>Luật tương tác:</b> 4 yếu tố lửa, gió, nước, điện, tức 4 × 3 ÷ 2 = 6 cặp: gió đẩy lửa lan, nước dập lửa, nước dẫn điện, lửa tạo luồng khí nóng bốc lên, gió quay cối xay sinh điện, sét đánh vào cột kim loại làm cháy cỏ quanh đó.</p>
<p><b>Đi nhanh:</b> 8 bến thuyền, chỉ mở khi đã tới tận nơi, không dùng khi đang bị đuổi. Hai bến gần nhau trung bình 700 m: đi bộ khoảng 117 giây, đi thuyền khoảng 58 giây, đủ ngắn để người chơi vẫn chọn đi thường.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Bản đồ đầy biểu tượng giống nhau; người chơi đi từ biểu tượng này sang biểu tượng kia mà không nhìn thế giới.</li>
<li>Thế giới rộng mà trống: chạy 3 phút không gặp gì.</li>
<li>Không có mốc lớn, người chơi lạc phương hướng và phải mở bản đồ liên tục.</li>
<li>Hệ thống có nhưng không nói chuyện với nhau: lửa không đốt cỏ, nước không dập lửa.</li>
<li>Đi nhanh mở sẵn từ đầu, người chơi chưa từng đi qua phần lớn thế giới.</li>
<li>Phần thưởng khám phá toàn là tiền lẻ, không đáng công đi xa.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có mốc lớn thấy từ mọi nơi và mốc vừa cho từng vùng</li><li>Từ mỗi mốc nhìn thấy ít nhất một mốc khác</li><li>Mật độ tính bằng thời gian di chuyển giữa hai điểm</li><li>Không loại hoạt động nào quá khoảng 40%</li><li>Có bảng tương tác giữa các yếu tố</li><li>Đi nhanh có điều kiện mở rõ ràng</li><li>Đã thử cho người chơi đi không bản đồ</li></ul>
</div>`,
    takeaways: [
      "Vòng lặp: thấy điều tò mò, tự đặt mục tiêu, đi và gặp chuyện, phần thưởng là một điều tò mò mới",
      "Mốc dẫn đường theo 3 cỡ giúp người chơi đi bằng mắt thay vì bằng bản đồ",
      "Đo mật độ bằng thời gian giữa hai điểm, chia đều các loại hoạt động",
      "Thế giới hệ thống viết luật chứ không viết tình huống; đi nhanh phải có điều kiện"
    ],
    exercise: "Thiết kế một vùng thế giới mở cho game của bạn: câu hỏi lớn kéo người chơi vào, mốc 3 cỡ, phép tính mật độ từ tốc độ di chuyển, số điểm theo cỡ và tỷ lệ hoạt động, bảng tương tác cho 4 yếu tố, và luật đi nhanh.",
    quiz: [
      { q: "Điểm khác cốt lõi giữa thế giới mở hệ thống và thế giới mở kiểu danh sách việc là gì?", o: ["Thế giới hệ thống luôn rộng hơn nhiều", "Luật tương tác sinh cách giải mới", "Thế giới hệ thống không có nhiệm vụ nào", "Danh sách việc không có bản đồ để xem"], a: 1, e: "Thế giới hệ thống viết luật (lửa đốt cỏ, gió đẩy lửa), người chơi kết hợp để tạo cách giải; thế giới danh sách việc đưa sẵn biểu tượng việc cần làm." },
      { q: "Đi bộ 6 m/giây, muốn cứ 40 giây gặp một điểm đáng dừng. Các điểm nên cách nhau khoảng bao xa?", o: ["40 m", "120 m", "480 m", "240 m"], a: 3, e: "6 × 40 = 240 m." },
      { q: "Thế giới có 5 yếu tố tương tác. Có bao nhiêu cặp cần xét?", o: ["10 cặp", "5 cặp", "20 cặp", "25 cặp"], a: 0, e: "5 × 4 ÷ 2 = 10 cặp; mỗi cặp nên có một phản ứng hoặc một lý do rõ ràng vì sao không." },
      { q: "“Weenie” trong thiết kế thế giới mở là gì?", o: ["Biểu tượng việc cần làm hiện trên bản đồ", "Phần thưởng nhỏ đặt trong mỗi cái rương", "Mốc to, thấy từ xa, kéo người đi tới", "Điểm đi nhanh được mở sẵn ngay từ đầu"], a: 2, e: "Walt Disney dùng chữ này cho lâu đài cuối phố chính: một mốc lớn thấy từ xa, kéo người ta đi về phía nó." },
      { q: "Vì sao biến mọi góc khám phá thành “hoàn thành 47/120” có thể phản tác dụng?", o: ["Vì người chơi không biết đọc số trên màn hình", "Vì làm game nặng hơn và tải chậm hơn nhiều", "Vì người chơi sẽ không thấy gì để làm nữa", "Vì thưởng ngoài biến tò mò thành nghĩa vụ"], a: 3, e: "Theo Deci, Koestner và Ryan (1999), phần thưởng bên ngoài có thể làm giảm động lực tự thân; khám phá thành việc phải làm." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g18 = {
    ex: { title: "Vùng “Bờ Hải Đăng Đổ” của “Gió Mặn” trên một trang", html: `
<p><b>Câu hỏi lớn:</b> điều gì đã làm ngọn hải đăng đổ? <b>Cảm giác:</b> gió mặn, trống trải, bí ẩn sau mỗi mỏm đá.</p>
<p><b>Mốc:</b> lớn: hải đăng đổ cao 120 m · vừa: cối xay gió, xác tàu, tháp chuông, cây đa trên đảo · nhỏ: cách nhau khoảng 240 m.</p>
<p><b>Mật độ:</b> vùng 2 km × 2 km, đi bộ 6 m/giây, cứ 40 giây một điểm → 240 m → khoảng 70 điểm: 6 lớn, 24 vừa, 40 nhỏ. Đánh 30%, giải đố 25%, khám phá 25%, chuyện kể 20%.</p>
<p><b>Tương tác:</b> lửa, gió, nước, điện → 6 cặp, mỗi cặp một phản ứng.</p>
<p><b>Đi nhanh:</b> 8 bến thuyền, mở khi tới nơi, không dùng khi bị đuổi.</p>` },
    steps: [
      "Viết câu hỏi lớn kéo người chơi vào vùng và cảm giác của vùng",
      "Đặt một mốc lớn, vài mốc vừa và khoảng cách mốc nhỏ",
      "Tính mật độ từ tốc độ di chuyển, chia số điểm theo cỡ và tỷ lệ hoạt động",
      "Viết bảng tương tác cho 4 yếu tố (6 cặp)",
      "Chọn luật đi nhanh"
    ],
    fields: [
      ["Câu hỏi lớn và mốc 3 cỡ", "Ví dụ: điều gì làm hải đăng đổ? · lớn: hải đăng 120 m · vừa: xác tàu, cối xay · nhỏ: cách 240 m", 4],
      ["Phép tính mật độ, số điểm theo cỡ và tỷ lệ hoạt động", "Ví dụ: 6 m/giây × 40 giây = 240 m; 70 điểm: 6 lớn, 24 vừa, 40 nhỏ; đánh 30%, giải đố 25%…", 5],
      ["Bảng tương tác 4 yếu tố", "Ví dụ: gió + lửa: lửa lan theo gió; nước + điện: dẫn điện…", 4],
      ["Luật đi nhanh", "Mở khi nào, cấm khi nào, khoảng cách giữa hai điểm", 2]
    ],
    check: [
      "Có mốc lớn thấy từ mọi nơi",
      "Mật độ tính từ tốc độ và thời gian",
      "Không loại hoạt động nào quá khoảng 40%",
      "Đủ phản ứng cho mọi cặp yếu tố",
      "Đi nhanh có điều kiện mở"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g18 = {
    ctx: "Bản nháp một vùng thế giới mở rộng 3 km × 3 km, đi bộ 6 m/giây. Vùng có 15 điểm đáng ghé, trong đó 12 điểm là trại lính giống hệt nhau. Không có công trình cao nào, bản đồ hiện sẵn mọi biểu tượng ngay từ đầu. Lửa trong game không đốt được cỏ, nước không dập được lửa. Đi nhanh mở sẵn mọi nơi từ phút đầu tiên.",
    qs: [
      { q: "Không có công trình cao nào gây ra vấn đề gì?", o: ["Thiếu mốc, phải mở bản đồ liên tục", "Vùng trông quá đông đúc và quá chật", "Người chơi sẽ đi quá nhanh qua vùng", "Game sẽ phải tải nặng hơn rất nhiều"], a: 0, e: "Không có mốc lớn thấy từ xa thì người chơi không tự định hướng được, chỉ đi theo biểu tượng trên bản đồ." },
      { q: "15 điểm trong vùng 3 km × 3 km. Nếu chia đều, mỗi điểm phủ khoảng bao nhiêu diện tích?", o: ["0,2 km² mỗi điểm", "0,6 km² mỗi điểm", "6 km² mỗi điểm", "1,5 km² mỗi điểm"], a: 1, e: "3 × 3 = 9 km²; 9 ÷ 15 = 0,6 km², tức mỗi điểm cách nhau khoảng 775 m, đi bộ hơn 2 phút." },
      { q: "Muốn cứ 40 giây đi bộ có một điểm (cách 240 m), vùng 3 km cần khoảng bao nhiêu điểm?", o: ["Khoảng 50 điểm", "Khoảng 100 điểm", "Khoảng 156 điểm", "Khoảng 225 điểm"], a: 2, e: "3.000 ÷ 240 = 12,5 điểm mỗi chiều; 12,5 × 12,5 ≈ 156. Nhiều như vậy thì nên thu nhỏ vùng hoặc dùng luật tự sinh tình huống." },
      { q: "12 trên 15 điểm là trại lính giống nhau. Nên sửa thế nào?", o: ["Thêm trại lính cho đủ 30 điểm", "Giữ nguyên vì đánh là vui nhất", "Bỏ hết trại lính khỏi vùng này", "Trộn nhiều loại, mỗi loại ≤40%"], a: 3, e: "12 ÷ 15 = 80% một loại, thành danh sách việc. Trộn giải đố, khám phá, chuyện kể và làm biến thể cho từng trại." },
      { q: "Lửa không đốt cỏ, nước không dập lửa cho thấy điều gì?", o: ["Các hệ thống không tương tác nhau", "Vùng có quá nhiều yếu tố khác nhau", "Lửa trong game quá mạnh so với nước", "Người chơi sẽ chán vì quá nhiều luật"], a: 0, e: "Thế giới hệ thống cần luật giữa các yếu tố; viết bảng các cặp để chắc mỗi cặp có phản ứng." },
      { q: "Đi nhanh mở sẵn mọi nơi từ đầu nên đổi thế nào?", o: ["Bỏ hẳn đi nhanh khỏi game", "Chỉ mở khi tới tận nơi", "Cho đi nhanh cả khi đánh", "Đi nhanh tốn thật nhiều tiền"], a: 1, e: "Mở khi đã tự tới nơi buộc người chơi đi qua thế giới ít nhất một lần, rồi mới cho đi tắt." }
    ]
  };

  G.references = G.references || {};
  G.references.g18 = {
    play: ["The Legend of Zelda: Breath of the Wild (tháp không rải biểu tượng, luật hoá học, leo mọi nơi)", "Elden Ring (Cây Erdtree làm mốc lớn, khám phá không chỉ đường)", "Outer Wilds (thế giới mở dựa trên hiểu biết)", "Assassin's Creed hoặc Far Cry (thế giới kiểu danh sách việc, để so sánh)", "The Witcher 3: Wild Hunt (thế giới mở kể chuyện)", "Minecraft (chế độ sáng tạo) và Teardown (sandbox sáng tạo)", "Dwarf Fortress (mô phỏng tự sinh chuyện)"],
    read: ["An Architectural Approach to Level Design – Christopher W. Totten (mốc, weenie, dẫn đường bằng không gian)", "The Image of the City – Kevin Lynch (5 thứ giúp người ta nhớ một thành phố)", "Change and Constant: Breaking Conventions with The Legend of Zelda: Breath of the Wild – bài nói GDC 2017", "Advanced Game Design: A Systems Approach – Michael Sellers (hệ thống và lối chơi tự sinh)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      kaplan89: { t: "The Experience of Nature: A Psychological Perspective (sách, Cambridge University Press)", by: "Rachel Kaplan, Stephen Kaplan", y: 1989 }
    });
    I.g18 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.loewenstein94, S.kaplan89, S.appleton, S.deci99, S.sdtGames, S.lynch, S.totten, S.botw, S.sellers].filter(Boolean),
      note: "Kích thước vùng, tốc độ di chuyển, mật độ điểm, tỷ lệ hoạt động và khoảng cách đi nhanh trong bài là số minh hoạ (đã tính lại), không phải số của một game cụ thể."
    };
  }
})();
