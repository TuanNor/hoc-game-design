// Bài thể loại g22: Nhịp điệu và âm nhạc.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g22")) return;

  G.genres.push({
    id: "g22", lane: "genre", tier: 3, time: "50 phút",
    title: "Nhịp điệu và âm nhạc",
    summary: "Game nhịp điệu bắt người chơi bấm đúng lúc nhạc gọi. Bài này đi qua các ngách từ làn nốt rơi tới chiến đấu theo nhịp, cách đặt cửa sổ chấm điểm theo mili giây, chỉnh độ trễ âm thanh, soạn bản nốt, chia mức khó và những điều cần biết về bản quyền nhạc.",
    goals: [
      "Phân biệt các ngách game nhịp điệu và luật cốt lõi của từng ngách",
      "Đặt cửa sổ chấm điểm (hoàn hảo, tốt, được) theo mili giây và kiểm tra chúng không chồng nhau",
      "Thiết kế bước chỉnh độ trễ và soạn bản nốt cho 3–4 mức khó",
      "Nêu được rủi ro bản quyền khi dùng nhạc có sẵn"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Game nhịp điệu (rhythm game) là game mà <b>thời điểm</b> bấm quan trọng hơn vị trí bấm: nhạc là đồng hồ, người chơi là nhạc công. Gia đình này có nhiều ngách khác nhau ở tận gốc:</p>
<table><tr><th>Ngách</th><th>Khác ở đâu (vòng lặp, luật)</th><th>Game tham chiếu</th></tr>
<tr><td>Làn nốt rơi (note highway)</td><td>Nốt chạy dọc làn về vạch đánh, bấm đúng phím đúng lúc; điểm và chuỗi liên tiếp (combo)</td><td>Guitar Hero, Beatmania IIDX</td></tr>
<tr><td>Chạm theo hình trên màn</td><td>Nốt hiện ở chỗ bất kỳ, phải nhắm và bấm; tay di chuyển là một phần độ khó</td><td>osu!</td></tr>
<tr><td>Nhịp điệu cơ thể và thực tế ảo</td><td>Cả người là tay cầm: chém, né, nhảy theo nhạc</td><td>Beat Saber, Just Dance, Dance Dance Revolution</td></tr>
<tr><td>Trò nhỏ theo nhịp</td><td>Mỗi màn một luật ngắn, học bằng tai hơn bằng mắt</td><td>Rhythm Heaven, Rhythm Doctor</td></tr>
<tr><td>Chiến đấu theo nhịp</td><td>Game hành động bình thường, nhưng đánh trúng nhịp được thưởng thêm</td><td>Hi-Fi Rush, Metal: Hellsinger</td></tr>
<tr><td>Roguelike theo nhịp</td><td>Mỗi bước đi là một phách; lỡ phách thì mất lượt hoặc mất điểm nhân</td><td>Crypt of the NecroDancer</td></tr>
<tr><td>Lướt theo nhạc</td><td>Đường đi và chướng ngại dựng theo bài hát; né là chính</td><td>Thumper, Geometry Dash, Sayonara Wild Hearts</td></tr>
<tr><td>Ra lệnh theo nhịp</td><td>Gõ chuỗi trống đúng nhịp để điều khiển đội quân</td><td>Patapon</td></tr></table>
<p>Hai nhánh lớn: <b>nhịp điệu thuần</b> (bài hát là màn chơi, điểm là mục tiêu) và <b>lai nhịp điệu</b> (một thể loại khác mượn nhịp làm luật phụ). Nhánh lai khó hơn vì phải giữ cả hai trò chơi cùng vui.</p>

<h3>Vòng lặp cốt lõi</h3>
<ol>
<li><b>Nghe và đọc:</b> nhạc gợi nhịp, màn hình báo nốt sắp tới.</li>
<li><b>Bấm:</b> hành động vào đúng phách.</li>
<li><b>Chấm:</b> game so lệch giữa lúc bấm và lúc lẽ ra phải bấm, báo ngay “hoàn hảo”, “tốt”, “trượt”.</li>
<li><b>Chơi lại:</b> hết bài thấy điểm và hạng, muốn thử lại để lên hạng hay mở mức khó cao hơn.</li>
</ol>
<p>Vòng ngắn chỉ dài vài trăm mili giây, vòng giữa là một bài 2–4 phút, vòng dài là cả danh sách bài và mức khó. Nhạc vừa là nội dung vừa là phần thưởng: chơi tốt thì nghe bài hát trọn vẹn, chơi tệ thì nhạc vấp (Guitar Hero tắt tiếng đàn khi người chơi trượt nốt).</p>

<h3>Năm luật làm nên gia đình này</h3>
<p><b>1. Cửa sổ chấm điểm tính bằng mili giây.</b> Mỗi mức chấm là một khoảng lệch cho phép quanh thời điểm đúng. Ở 120 BPM (phách mỗi phút), một phách dài 60.000 ÷ 120 = 500 ms, móc đơn 250 ms, móc kép 125 ms. Một bộ số minh hoạ:</p>
<table><tr><th>Mức</th><th>Lệch cho phép</th><th>Điểm</th><th>Giữ chuỗi?</th></tr>
<tr><td>Hoàn hảo</td><td>±30 ms</td><td>300</td><td>Có</td></tr>
<tr><td>Tốt</td><td>±60 ms</td><td>200</td><td>Có</td></tr>
<tr><td>Được</td><td>±100 ms</td><td>100</td><td>Có</td></tr>
<tr><td>Trượt</td><td>quá ±100 ms</td><td>0</td><td>Đứt chuỗi</td></tr></table>
<p>Kiểm tra quan trọng: cửa sổ ngoài cùng của hai nốt sát nhau <b>không được chồng</b>. Hai nốt cách nhau một móc kép (125 ms) mà cửa “được” là ±100 ms thì chồng nhau 75 ms, game không biết lần bấm thuộc nốt nào. Cách sửa: thu cửa ở đoạn dày, hoặc luôn chấm cho nốt sớm nhất chưa đánh.</p>
<p><b>2. Chỉnh độ trễ là bắt buộc.</b> Tiếng đi qua loa Bluetooth có thể trễ hơn 150 ms, tivi có độ trễ hình riêng. Không chỉnh thì người chơi giỏi vẫn bị chấm trượt. Bước chỉnh cần tách <b>lệch âm thanh</b> (gõ theo tiếng tíc tắc) và <b>lệch hình</b> (gõ khi vạch chạm vạch), lưu riêng cho từng thiết bị. Trong code, thời điểm nốt phải lấy theo đồng hồ của bộ phát nhạc, không theo số khung hình, vì khung hình dao động.</p>
<p><b>3. Bản nốt phải “nghe ra”.</b> Soạn bản nốt (charting) là đặt nốt lên bài hát. Luật vàng: mỗi nốt bám một âm có thật mà tai nghe được (tiếng trống, tiếng đàn, tiếng hát). Nốt đặt vào khoảng lặng khiến người chơi thấy game sai, dù về số thì vẫn đúng.</p>
<p><b>4. Mức khó là bản nốt khác, không phải tốc độ khác.</b> Dễ chỉ bám phách chính; Thường thêm móc đơn; Khó thêm nhịp nghịch (syncopation, nốt rơi giữa phách); Chuyên gia thêm móc kép và hai tay độc lập. Đo bằng mật độ nốt mỗi giây và độ dài đoạn dày nhất.</p>
<p><b>5. Thất bại mềm hay cứng.</b> Nhịp điệu thuần thường có thanh sức sống: trượt nhiều thì hết bài sớm. Lai nhịp điệu thường chọn phạt mềm: lỡ phách chỉ mất điểm nhân hay sát thương thưởng, vì người chơi đến để đánh nhau chứ không phải thi nhạc. Hi-Fi Rush vẫn cho đánh lệch phách, chỉ là đánh trúng thì mạnh hơn và đẹp hơn.</p>

<h3>Lai nhịp điệu: chiến đấu và roguelike theo nhịp</h3>
<ul>
<li><b>Khoá vào phách hay thưởng theo phách:</b> khoá (mọi hành động chờ phách kế tiếp) dễ học nhưng có cảm giác lỳ; thưởng (hành động ngay, đúng phách thì mạnh hơn) giữ được cảm giác điều khiển.</li>
<li><b>Quái cũng phải theo nhịp:</b> kẻ địch ra đòn trên phách, báo trước 1–2 phách. Người chơi đọc nhạc như đọc tư thế ra đòn (xem bài Action RPG và soulslike).</li>
<li><b>Nhịp nhanh dần theo độ căng:</b> tầng sâu hơn thì BPM cao hơn, nhạc dày hơn, tay bận hơn.</li>
</ul>

<h3>Bản quyền nhạc: cần biết trước khi chọn bài</h3>
<p>Dùng một bài hát có sẵn thường cần hai quyền: quyền với <b>bản nhạc</b> (giai điệu, lời, do nhạc sĩ hoặc nhà xuất bản giữ) và quyền với <b>bản ghi âm</b> (do hãng đĩa giữ). Giấy phép thường có hạn: hết hạn có thể phải gỡ bài khỏi cửa hàng. Người phát trực tiếp có thể bị tắt tiếng hay đánh dấu vi phạm. Vì vậy nhiều studio nhỏ đặt nhạc riêng, mua nhạc trọn quyền, hoặc làm “chế độ phát trực tiếp” thay bài có rủi ro. Đây là kiến thức chung, khi làm thật hãy hỏi người có chuyên môn pháp lý.</p>

<div class="deep">
<h3>Vì sao người chơi mê nhịp điệu</h3>
<p><b>Đoán trước và được đúng.</b> Huron (2006) cho rằng niềm vui âm nhạc đến từ <b>dự đoán</b>: não đoán âm kế tiếp, đoán đúng thì thấy dễ chịu. Game nhịp điệu biến dự đoán đó thành hành động, và chấm điểm cho từng lần đoán.</p>
<p><b>Phần thưởng trước cao trào.</b> Salimpoor và cộng sự (2011) đo được dopamine tiết ra ở hai lúc: khi chờ đoạn cao trào và khi nó tới. Bản nốt hay đặt đoạn dày nhất trước cao trào, để đoạn điệp khúc vừa khó vừa sướng.</p>
<p><b>Nhịp kéo cơ thể.</b> Grahn và Brett (2007) thấy nghe nhạc có phách rõ làm hoạt động các vùng não điều khiển vận động. Janata và cộng sự (2012) mô tả “groove”: cảm giác muốn nhún theo nhạc. Game nhịp điệu cho cơ thể một lối ra cho cảm giác đó.</p>
<p><b>Đồng bộ là kỹ năng đo được.</b> Repp (2005) tổng kết nghiên cứu gõ theo nhịp: người thường có xu hướng gõ hơi sớm hơn phách vài chục mili giây, và độ dao động tăng khi nhịp chậm. Vì vậy cửa sổ chấm không nên quá hẹp, và khi thử nên ghi người chơi hay lệch sớm hay lệch muộn.</p>
<p><b>Nhập tâm.</b> Mục tiêu rõ, phản hồi tức thì, độ khó vừa sức: đủ cả ba điều kiện của flow (Csikszentmihalyi, 1990).</p>
<div class="case"><b>Mổ xẻ: Crypt of the NecroDancer (Brace Yourself Games, 2015)</b><p>Một roguelike đi theo ô, nhưng mỗi bước phải rơi trúng phách nhạc. Quái cũng di chuyển theo phách, mỗi loài một kiểu lặp riêng, nên người chơi vừa nghe nhạc vừa đọc quy luật của quái. Đi trúng phách liên tiếp thì tăng hệ số nhân tiền; lỡ phách thì mất hệ số. Bài nhạc mỗi tầng có độ dài giới hạn, hết bài là bị đẩy xuống tầng dưới, nên nhạc vừa là nhịp vừa là đồng hồ. Game có bước chỉnh độ trễ, và có một nhân vật chơi được mà không cần đi theo phách cho người chưa quen nhịp. <b>Bài học nghề:</b> một luật nhịp đơn giản (mỗi phách một hành động) cộng với quái có quy luật đủ để biến một thể loại cũ thành mới.</p></div>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình làm một bài</h3>
<ol>
<li><b>Chọn bài và đo nhịp:</b> BPM, chỗ phách đầu tiên (độ lệch so với đầu file), có đổi nhịp giữa bài không.</li>
<li><b>Dựng bản nốt Chuyên gia trước</b> bám mọi âm đáng đánh, rồi gỡ dần xuống Khó, Thường, Dễ.</li>
<li><b>Đo mật độ:</b> nốt mỗi giây trung bình và đoạn dày nhất cho từng mức.</li>
<li><b>Kiểm cửa sổ chấm:</b> khoảng cách ngắn nhất giữa hai nốt phải lớn hơn hai lần cửa “được”.</li>
<li><b>Chơi thử trên nhiều thiết bị</b> (loa ngoài, tai nghe Bluetooth, tivi) sau bước chỉnh độ trễ.</li>
<li><b>Ghi số liệu:</b> tỉ lệ hoàn hảo, chỗ người chơi trượt nhiều nhất, độ lệch trung bình (sớm hay muộn).</li>
</ol>
<h3>Ví dụ làm mẫu: “Trống Đồng Dội” (game giả định)</h3>
<p>Roguelike chiến đấu theo nhịp: người chơi là tay trống làng, mỗi tầng là một bài trống hội, quái ra đòn trên phách. Bài tầng 1 dài 2 phút ở 120 BPM, tức 240 phách.</p>
<table><tr><th>Mức</th><th>Nốt nhỏ nhất</th><th>Mật độ trung bình</th><th>Số nốt (120 giây)</th></tr>
<tr><td>Dễ</td><td>Phách (500 ms)</td><td>1 nốt/giây</td><td>120</td></tr>
<tr><td>Thường</td><td>Móc đơn (250 ms)</td><td>2 nốt/giây</td><td>240</td></tr>
<tr><td>Khó</td><td>Móc đơn, nhịp nghịch</td><td>3 nốt/giây</td><td>360</td></tr>
<tr><td>Chuyên gia</td><td>Móc kép (125 ms)</td><td>5 nốt/giây</td><td>600</td></tr></table>
<p>Điểm tối đa mức Chuyên gia: 600 × 300 = 180.000. Kiểm cửa sổ: ở Dễ, Thường và Khó, nốt gần nhất cách 250 ms, hai lần cửa “được” là 200 ms, không chồng. Ở Chuyên gia, hai nốt móc kép chỉ cách 125 ms, nên trong đoạn móc kép cửa “được” thu còn ±60 ms (tổng 120 ms, dưới 125 ms). Luật lai: đánh trúng “hoàn hảo” gây gấp đôi sát thương, “trượt” không bị khoá nhưng mất hệ số nhân.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Lấy thời gian theo khung hình thay vì theo đồng hồ âm thanh: nốt trôi dần sau vài phút.</li>
<li>Không có bước chỉnh độ trễ, hoặc gộp lệch âm và lệch hình làm một.</li>
<li>Đặt nốt vào chỗ không có âm để “cho khó”.</li>
<li>Mức Dễ chỉ là mức Chuyên gia chạy chậm lại.</li>
<li>Lai nhịp điệu phạt quá nặng khi lỡ phách, làm hỏng phần game còn lại.</li>
<li>Chọn nhạc có bản quyền mà không tính hạn giấy phép và người phát trực tiếp.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Cửa sổ chấm ghi bằng mili giây, không chồng ở đoạn dày nhất</li><li>Có chỉnh lệch âm và lệch hình riêng, lưu theo thiết bị</li><li>Mỗi nốt bám một âm nghe được</li><li>Mỗi mức khó có mật độ và đoạn dày nhất được đo</li><li>Đã chọn phạt mềm hay cứng và có lý do</li><li>Đã kiểm quyền của từng bài nhạc</li></ul>
</div>`,
    takeaways: [
      "Nhạc là đồng hồ: thời điểm bấm quan trọng hơn vị trí bấm",
      "Cửa sổ chấm tính bằng mili giây, không được chồng nhau ở đoạn nốt dày",
      "Chỉnh độ trễ âm và hình riêng là bắt buộc; thời gian lấy theo đồng hồ âm thanh",
      "Mức khó là bản nốt khác; mỗi nốt phải bám một âm người chơi nghe được"
    ],
    exercise: "Chọn một đoạn nhạc 30 giây bạn thích. Đo BPM, soạn bản nốt cho 2 mức khó (ghi mật độ nốt mỗi giây), đặt cửa sổ chấm điểm và chứng minh chúng không chồng nhau ở đoạn dày nhất.",
    quiz: [
      { q: "Ở 150 BPM, một phách dài bao nhiêu mili giây?", o: ["Khoảng 250 mili giây", "Khoảng 600 mili giây", "Khoảng 400 mili giây", "Khoảng 150 mili giây"], a: 2, e: "60.000 ÷ 150 = 400 ms." },
      { q: "Hai nốt cách nhau 125 ms, cửa “được” là ±100 ms. Chuyện gì xảy ra?", o: ["Hai cửa chồng nhau đúng 75 ms", "Hai cửa cách nhau đúng 25 ms", "Hai cửa vừa khít, không chồng", "Hai cửa chồng nhau đúng 25 ms"], a: 0, e: "Nửa sau cửa của nốt đầu (100 ms) cộng nửa trước cửa của nốt sau (100 ms) là 200 ms, lớn hơn 125 ms, nên chồng 75 ms." },
      { q: "Vì sao thời điểm nốt nên lấy theo đồng hồ của bộ phát nhạc?", o: ["Vì đồng hồ nhạc giúp hình ảnh mượt và đẹp hơn", "Vì khung hình dao động nên nốt trôi dần", "Vì máy yếu không đếm được khung hình", "Vì bộ phát nhạc tự soạn sẵn bản nốt"], a: 1, e: "Số khung mỗi giây lên xuống; cộng dồn sau vài phút nốt sẽ lệch khỏi nhạc." },
      { q: "Cách làm mức Dễ đúng nghề nhất là gì?", o: ["Giữ bản nốt cũ, giảm tốc độ bài hát", "Giữ bản nốt cũ, nới rộng cửa chấm", "Bỏ nhạc, chỉ hiện nốt cho dễ nhìn", "Soạn bản nốt thưa hơn, bám phách"], a: 3, e: "Mức khó là bản nốt khác: Dễ bám phách chính, các mức trên thêm móc đơn, nhịp nghịch, móc kép." },
      { q: "Trong game chiến đấu theo nhịp, phạt mềm khi lỡ phách nghĩa là gì?", o: ["Lỡ phách thì nhân vật chết ngay lập tức", "Lỡ phách chỉ mất phần thưởng thêm", "Lỡ phách thì nhạc dừng và chơi lại bài", "Lỡ phách thì quái hồi đầy máu ngay"], a: 1, e: "Người chơi đến để đánh nhau; lỡ phách chỉ mất điểm nhân hay sát thương thưởng để không phá phần game còn lại." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g22 = {
    ex: { title: "Tầng 1 của “Trống Đồng Dội” trên một trang", html: `
<p><b>Bài:</b> trống hội, 120 BPM, 2 phút (240 phách). <b>Luật lai:</b> hoàn hảo gây gấp đôi sát thương; lỡ phách mất hệ số nhân, không bị khoá.</p>
<p><b>Cửa sổ chấm:</b> hoàn hảo ±30 ms · tốt ±60 ms · được ±100 ms; đoạn móc kép thu cửa “được” còn ±60 ms.</p>
<ul><li>Dễ: bám phách, 1 nốt/giây, 120 nốt</li><li>Thường: móc đơn, 2 nốt/giây, 240 nốt</li><li>Khó: nhịp nghịch, 3 nốt/giây, 360 nốt</li><li>Chuyên gia: móc kép, 5 nốt/giây, 600 nốt, tối đa 180.000 điểm</li></ul>
<p><b>Chỉnh độ trễ:</b> bước 1 gõ theo tiếng tíc tắc (lệch âm), bước 2 gõ khi vạch chạm vạch (lệch hình), lưu theo thiết bị.</p>` },
    steps: [
      "Chọn ngách và viết luật nhịp chính trong một câu",
      "Đo BPM, tính độ dài phách, móc đơn, móc kép bằng mili giây",
      "Đặt cửa sổ chấm điểm và kiểm không chồng ở đoạn dày nhất",
      "Soạn bảng mức khó: nốt nhỏ nhất, mật độ, số nốt",
      "Thiết kế bước chỉnh độ trễ và kiểm quyền của bài nhạc"
    ],
    fields: [
      ["Ngách, luật nhịp chính và kiểu phạt (mềm hay cứng)", "Ví dụ: roguelike theo nhịp, mỗi phách một bước; lỡ phách mất hệ số nhân", 2],
      ["Bài nhạc: BPM, độ dài, phách, móc đơn, móc kép (ms)", "Ví dụ: 120 BPM, 2 phút, phách 500 ms, móc đơn 250, móc kép 125", 3],
      ["Cửa sổ chấm và phép kiểm không chồng", "Ví dụ: ±30/±60/±100 ms; nốt gần nhất 250 ms > 200 ms", 4],
      ["Bảng mức khó và bước chỉnh độ trễ", "Mỗi mức: nốt nhỏ nhất, nốt/giây, số nốt; chỉnh âm và hình riêng", 5]
    ],
    check: [
      "Cửa sổ chấm ghi bằng mili giây",
      "Hai lần cửa ngoài cùng nhỏ hơn khoảng cách nốt ngắn nhất",
      "Các mức khó khác nhau ở bản nốt, không chỉ ở tốc độ",
      "Có chỉnh lệch âm và lệch hình riêng",
      "Đã ghi bài nhạc lấy từ đâu và quyền dùng ra sao"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g22 = {
    ctx: "Bản nháp một game chiến đấu theo nhịp: bài nhạc 140 BPM, mọi đòn của người chơi bị khoá chờ tới phách kế tiếp. Cửa sổ chấm “được” là ±120 ms, đoạn khó nhất có nốt móc kép. Lỡ phách ba lần liên tiếp thì nhân vật mất nửa máu. Thời điểm nốt được đếm theo số khung hình. Game không có bước chỉnh độ trễ. Mức Dễ là bản nốt Chuyên gia chạy ở 70% tốc độ. Bài nhạc là một bài hát nổi tiếng, nhóm chưa hỏi quyền.",
    qs: [
      { q: "Ở 140 BPM, nốt móc kép cách nhau bao nhiêu?", o: ["Khoảng 214 mili giây", "Khoảng 107 mili giây", "Khoảng 429 mili giây", "Khoảng 140 mili giây"], a: 1, e: "Phách = 60.000 ÷ 140 ≈ 429 ms; móc kép = một phần tư phách ≈ 107 ms." },
      { q: "Cửa “được” ±120 ms ở đoạn móc kép có vấn đề gì?", o: ["Không có vấn đề, cửa rộng giúp người mới", "Cửa quá hẹp nên người giỏi cũng bị trượt", "Hai cửa chồng nhau khoảng 133 mili giây", "Cửa chỉ ảnh hưởng tới điểm, không tới luật"], a: 2, e: "Hai nửa cửa cộng lại 240 ms, khoảng cách nốt chỉ ≈ 107 ms: chồng ≈ 133 ms, game không biết lần bấm thuộc nốt nào." },
      { q: "Luật khoá đòn chờ tới phách kế tiếp dễ gây cảm giác gì?", o: ["Điều khiển lỳ, bấm rồi phải chờ", "Quá dễ vì luôn trúng phách đúng", "Quá khó vì cửa chấm hẹp lại", "Nhạc nghe hay hơn và rõ hơn"], a: 0, e: "Khoá vào phách dễ học nhưng tạo độ trễ giữa bấm và thấy; thưởng theo phách giữ được cảm giác điều khiển." },
      { q: "Mất nửa máu khi lỡ ba phách là kiểu phạt nào, và có hợp không?", o: ["Phạt mềm, hợp với lai nhịp điệu", "Không phải phạt, chỉ là phản hồi", "Phạt cứng, hợp mọi game nhịp điệu", "Phạt cứng, dễ phá phần đánh nhau"], a: 3, e: "Với lai nhịp điệu, phạt mềm (mất điểm nhân, mất sát thương thưởng) thường hợp hơn vì người chơi đến để đánh nhau." },
      { q: "Hai lỗi kỹ thuật nào cần sửa trước tiên?", o: ["Đếm theo khung hình và thiếu chỉnh trễ", "Bài nhạc quá nhanh và quá nhiều nốt", "Màu nốt quá tối và vạch đánh quá mỏng", "Thiếu bảng xếp hạng và thiếu thành tích"], a: 0, e: "Đếm theo khung hình làm nốt trôi; thiếu chỉnh trễ làm người chơi giỏi vẫn bị chấm trượt trên loa Bluetooth hay tivi." },
      { q: "Nên làm gì với mức Dễ và bài hát nổi tiếng?", o: ["Giữ cả hai vì người chơi thích bài quen", "Soạn bản nốt thưa riêng, kiểm quyền bài", "Bỏ mức Dễ, giữ bài vì đã quá quen tai", "Giảm tốc xuống 50%, giữ bài hát cũ"], a: 1, e: "Mức khó là bản nốt khác; bài có sẵn cần quyền với bản nhạc và bản ghi âm, có hạn dùng và ảnh hưởng người phát trực tiếp." }
    ]
  };

  G.references = G.references || {};
  G.references.g22 = {
    play: ["Crypt of the NecroDancer (roguelike theo nhịp, quái có quy luật)", "Hi-Fi Rush (chiến đấu thưởng theo phách, không khoá)", "Beat Saber (nhịp điệu thực tế ảo, cả người là tay cầm)", "Rhythm Heaven (trò nhỏ học bằng tai)", "osu! (bản nốt do cộng đồng soạn, nhiều mức khó)", "Thumper (lướt theo nhạc, cảm giác tốc độ)"],
    read: ["Sweet Anticipation – David Huron (âm nhạc và dự đoán)", "Bài tổng kết về gõ theo nhịp – Bruno Repp (2005)", "Game Feel – Steve Swink (phản hồi tức thì)", "Game Accessibility Guidelines (tuỳ chọn thời gian, độ trễ, phụ đề)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      huron06: { t: "Sweet Anticipation: Music and the Psychology of Expectation (sách, MIT Press)", by: "David Huron", y: 2006 },
      salimpoor11: { t: "Anatomically distinct dopamine release during anticipation and experience of peak emotion to music (Nature Neuroscience)", by: "Valorie Salimpoor và cộng sự", y: 2011 },
      grahn07: { t: "Rhythm and beat perception in motor areas of the brain (Journal of Cognitive Neuroscience)", by: "Jessica Grahn, Matthew Brett", y: 2007 },
      janata12: { t: "Sensorimotor coupling in music and the psychology of the groove (Journal of Experimental Psychology: General)", by: "Petr Janata, Stefan Tomic, Jason Haberman", y: 2012 },
      repp05: { t: "Sensorimotor synchronization: A review of the tapping literature (Psychonomic Bulletin & Review)", by: "Bruno Repp", y: 2005 }
    });
    I.g22 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.huron06, S.salimpoor11, S.grahn07, S.janata12, S.repp05, S.flow, S.swink, S.gag].filter(Boolean),
      note: "Cửa sổ chấm điểm, mật độ nốt và điểm số trong bài là số minh hoạ (đã tính lại), không phải số của một game cụ thể. Phần bản quyền nhạc là kiến thức chung, không phải tư vấn pháp lý."
    };
  }
})();
