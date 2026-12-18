// Bài thể loại g12: Bắn súng FPS và TPS.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g12")) return;

  G.genres.push({
    id: "g12", lane: "genre", tier: 3, time: "50 phút",
    title: "Bắn súng: FPS và TPS",
    summary: "Cùng là ngắm và bắn, nhưng một trận đấu trường, một hiệp chiến thuật và một chuyến cày đồ là ba trò chơi khác nhau. Bài này mổ xẻ các ngách bắn súng, thời gian hạ gục, độ giật và độ toả, vai trò vũ khí, làn và tầm nhìn trên bản đồ, và hỗ trợ ngắm khi chơi bằng tay cầm.",
    goals: [
      "Phân biệt các ngách bắn súng theo thời gian hạ gục, luật chết và vòng lặp phần thưởng",
      "Tính thời gian hạ gục từ máu, sát thương và tốc độ bắn",
      "Chia vai trò vũ khí theo tầm và khớp tầm nhìn của bản đồ với vũ khí",
      "Hiểu các kiểu hỗ trợ ngắm cho tay cầm và chỗ chúng gây mất cân bằng"
    ],
    body: `
<h3>FPS, TPS và các ngách</h3>
<p><b>FPS</b> (first-person shooter) là bắn súng góc nhìn thứ nhất: màn hình là mắt nhân vật. <b>TPS</b> (third-person shooter) đặt máy quay sau vai, thấy cả nhân vật và nhìn được qua góc tường, nên vật chắn và góc khuất đổi nghĩa. Còn các ngách thì khác nhau ở luật cốt lõi:</p>
<table><tr><th>Ngách</th><th>Khác ở luật nào</th><th>Game tham chiếu</th></tr>
<tr><td>Đấu trường (arena)</td><td>Chạy rất nhanh, nhặt súng và giáp trên bản đồ, hạ gục lâu nên kỹ năng bám mục tiêu quyết định</td><td>Quake III Arena, Unreal Tournament</td></tr>
<tr><td>Kiểu cũ (boomer shooter)</td><td>Chơi đơn, đông quái, chạy liên tục, không núp, không tự hồi máu</td><td>DOOM (1993), DOOM (2016), Dusk</td></tr>
<tr><td>Chiến thuật thi đấu</td><td>Một mạng mỗi hiệp, hạ gục rất nhanh, mua súng bằng tiền thắng thua, nghe bước chân</td><td>Counter-Strike 2, Valorant, Rainbow Six Siege</td></tr>
<tr><td>Anh hùng (hero shooter)</td><td>Mỗi nhân vật một bộ kỹ năng và vai trò, đội phải phối hợp</td><td>Overwatch 2, Team Fortress 2</td></tr>
<tr><td>Quân sự chân thực</td><td>Bản đồ rất rộng, đạn rơi theo trọng lực, chỉ huy và liên lạc đội</td><td>Arma 3, Squad</td></tr>
<tr><td>Arcade quân sự và đại chiến</td><td>Hạ gục nhanh, hồi sinh ngay, nhiều xe cộ hoặc chuỗi tiêu diệt</td><td>Call of Duty, Battlefield</td></tr>
<tr><td>Sinh tồn loại trừ (battle royale)</td><td>Rất đông người, vòng an toàn thu hẹp, nhặt đồ từ đầu, một mạng</td><td>PUBG: Battlegrounds, Fortnite, Apex Legends</td></tr>
<tr><td>Thoát hiểm (extraction)</td><td>Phải thoát ra mới giữ được đồ, chết mất đồ mang theo</td><td>Escape from Tarkov, Hunt: Showdown</td></tr>
<tr><td>Cày đồ (looter shooter)</td><td>Súng rơi ngẫu nhiên có chỉ số, quái có thanh máu, chơi dài hạn</td><td>Borderlands, Destiny 2, The Division</td></tr>
<tr><td>TPS núp chắn (cover-based)</td><td>Bấm để dính vào vật chắn, ló ra bắn; nhịp núp, ló, đổi chỗ</td><td>Gears of War</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<p>Thu thông tin (nghe, nhìn, bản đồ nhỏ) → chọn vị trí → ngắm, bắn, né → thắng thì lấy vị trí hoặc phần thưởng, thua thì hồi sinh hoặc chờ hiệp sau → điều chỉnh. Vòng ngắn chỉ vài giây; vòng giữa là một hiệp hay một trận; vòng dài là lên cấp, mở súng, leo hạng.</p>

<h3>Luật 1: thời gian hạ gục quyết định cả thể loại</h3>
<p><b>Thời gian hạ gục</b> (time to kill, TTK) là thời gian bắn liên tục, trúng hết, để hạ một đối thủ đầy máu. Phát đầu ra ngay nên:</p>
<p><b>TTK = (số phát cần − 1) × (60 ÷ số phát mỗi phút)</b></p>
<p>Ví dụ: 100 máu, mỗi phát 25, súng bắn 600 phát mỗi phút (0,1 giây một phát) → cần 4 phát → TTK = 3 × 0,1 = 0,3 giây. So với phản xạ người thường khoảng 0,2–0,25 giây: TTK dưới mức đó thì ai thấy trước người đó thắng, nên vị trí và thông tin quan trọng hơn tay. TTK dài (trên khoảng 1 giây) cho người bị bắn kịp phản công, nên di chuyển và bám mục tiêu quan trọng hơn. Chọn TTK là chọn ngách.</p>

<h3>Luật 2: độ giật học được, độ toả để phạt</h3>
<ul>
<li><b>Độ giật</b> (recoil): tâm súng bị đẩy đi theo một mẫu. Mẫu cố định thì người chơi học được cách kéo ngược, thành kỹ năng; Counter-Strike nổi tiếng với kiểu mẫu này.</li>
<li><b>Độ toả</b> (spread): đạn lệch ngẫu nhiên trong một vòng. Dùng để phạt việc bắn khi đang chạy, đang nhảy hoặc xả quá lâu, không phải để làm phát đầu trượt vô cớ.</li>
<li><b>Ngắm qua ống ngắm</b> giảm toả nhưng chậm di chuyển và mất góc nhìn: một đánh đổi rõ ràng.</li>
</ul>

<h3>Luật 3: mỗi vũ khí mạnh ở một tầm</h3>
<table><tr><th>Loại</th><th>Tầm mạnh</th><th>Đổi lại</th></tr>
<tr><td>Súng ngắn liên thanh (SMG)</td><td>0–15 m</td><td>Sát thương giảm mạnh khi xa</td></tr>
<tr><td>Súng trường</td><td>10–40 m</td><td>Giật nhiều khi xả gần</td></tr>
<tr><td>Súng hoa cải (shotgun)</td><td>0–8 m</td><td>Gần như vô dụng khi xa</td></tr>
<tr><td>Súng bắn tỉa</td><td>Trên 40 m</td><td>Chậm, mở ống ngắm mất góc nhìn</td></tr></table>
<p>Sát thương giảm theo khoảng cách (damage falloff) là công cụ chính để giữ vai trò. Nếu một khẩu mạnh nhất ở mọi tầm, mọi người sẽ cầm nó và các khẩu khác chết.</p>

<h3>Luật 4: bản đồ là làn, tầm nhìn và thời gian</h3>
<ul>
<li><b>Ba làn</b> (three-lane): làn trái, giữa, phải, có lối nối ngang. Mỗi làn hợp một kiểu vũ khí: làn hẹp, ngoặt nhiều cho cận chiến; làn dài cho súng trường và bắn tỉa.</li>
<li><b>Tầm nhìn</b> (sightline): đoạn thẳng dài nhất không bị chắn. Tầm nhìn dài hơn tầm mạnh của mọi vũ khí trừ bắn tỉa thì bắn tỉa thống trị chỗ đó.</li>
<li><b>Vật chắn</b> đặt đủ dày để chạy từ chỗ núp này sang chỗ núp khác không quá vài giây phơi mình.</li>
<li><b>Thời gian tới điểm giữa:</b> hai đội tới cùng lúc nếu bản đồ đối xứng; lệch thì phải có chủ ý (bên thủ tới trước để dựng thế).</li>
<li><b>Bản đồ nhiệt</b> (heatmap) chỗ chết từ các buổi thử là cách đọc bản đồ thật; đội làm Halo 3 dùng cách này để chỉnh bản đồ.</li>
</ul>

<h3>Luật 5: hỗ trợ ngắm cho tay cầm</h3>
<p>Ngắm bằng cần analog khó hơn chuột rất nhiều, nên game dùng <b>hỗ trợ ngắm</b> (aim assist):</p>
<ul>
<li><b>Chậm tâm</b> (slowdown): tâm chậm lại khi lướt qua đối thủ, dễ dừng đúng chỗ.</li>
<li><b>Bám theo</b> (rotational): tâm tự xoay một phần theo đối thủ đang chạy.</li>
<li><b>Hút đạn</b> (bullet magnetism): phát bắn sát mép người vẫn tính trúng.</li>
<li><b>Bắt tâm khi bật ống ngắm</b> (snap): tâm nhảy về đối thủ gần nhất.</li>
</ul>
<p>Khi người dùng chuột và tay cầm đấu chung, chỉnh mạnh quá thì tay cầm thắng ở tầm gần, yếu quá thì tay cầm bị lép. Nhiều game tách hàng chờ theo thiết bị hoặc giảm hỗ trợ trong chế độ xếp hạng.</p>

<div class="deep">
<h3>Vì sao bắn súng cuốn: góc nhìn tâm lý</h3>
<p><b>Phản hồi tức thì.</b> Mỗi phát trúng có dấu trúng, tiếng, máu văng: năng lực được xác nhận trong chưa tới một giây. Swink (2008) xem phản hồi tức thì là phần lõi của cảm giác điều khiển; Jonasson và Purho (2012) cho thấy chỉ thêm hiệu ứng là cùng một luật đã thấy “đã” hơn hẳn.</p>
<p><b>Phần thưởng thất thường.</b> Ferster và Skinner (1957) thấy phần thưởng theo tỉ lệ thay đổi giữ hành vi lâu nhất. Súng rơi ngẫu nhiên trong game cày đồ dùng đúng cơ chế này, nên cần cân nhắc đạo đức khi gắn với tiền thật.</p>
<p><b>Sợ mất.</b> Theo thuyết triển vọng (Kahneman và Tversky, 1979), mất đau hơn được. Game thoát hiểm biến mỗi lần thoát ra thành một cơn hồi hộp vì túi đồ mang theo có thể mất sạch.</p>
<p><b>So mình với người khác.</b> Festinger (1954): người ta tự đánh giá bằng cách so với người xung quanh. Bảng xếp hạng và tỉ lệ hạ gục/bị hạ là động lực mạnh, và cũng là nguồn căng thẳng.</p>
<div class="case"><b>Mổ xẻ: DOOM (2016)</b><p>Game muốn người chơi lao lên chứ không núp. Máu không tự hồi; thay vào đó, quái bị bắn tới loạng choạng sẽ phát sáng, và đòn kết liễu tay không (Glory Kill) làm chúng rơi máu. Cưa máy giết ngay quái thường và làm rơi nhiều đạn. Vậy khi thiếu máu hay thiếu đạn, cách tốt nhất là lao vào giữa đám quái. Trận đánh diễn ra trong những khu đấu đóng cửa, quái ra theo từng đợt. DOOM Eternal (2020) đẩy ý này xa hơn: phun lửa làm quái rơi giáp. <b>Bài học nghề:</b> muốn người chơi làm gì, hãy đặt tài nguyên vào chính hành động đó.</p></div>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình</h3>
<ol>
<li><b>Chọn ngách và TTK mục tiêu</b> trước mọi thứ khác.</li>
<li><b>Lập bảng vũ khí:</b> sát thương, tốc độ bắn, tầm giảm sát thương, độ giật, độ toả, thời gian ngắm; tính TTK ở từng tầm.</li>
<li><b>Làm trường bắn</b> có bia ở 5, 15, 30, 50 m để chỉnh cảm giác và kiểm số.</li>
<li><b>Dựng khối xám bản đồ</b>, đo tầm nhìn dài nhất từng làn, thời gian chạy tới điểm giữa.</li>
<li><b>Thử với người thật</b>, ghi bản đồ nhiệt chỗ chết, tỉ lệ dùng từng súng.</li>
</ol>
<h3>Ví dụ làm mẫu: bản đồ “Trạm Bơm” của “Mạch Ngầm” (game giả định)</h3>
<p>FPS chiến thuật 5 đấu 5, mỗi người 100 máu, đầu nhận sát thương gấp 3.</p>
<table><tr><th>Súng</th><th>Thân / phát</th><th>Phát mỗi phút</th><th>Số phát thân</th><th>TTK thân</th></tr>
<tr><td>Súng trường</td><td>34</td><td>600 (0,1 giây)</td><td>3</td><td>0,2 giây</td></tr>
<tr><td>SMG, dưới 15 m</td><td>22</td><td>900 (khoảng 0,067 giây)</td><td>5</td><td>khoảng 0,27 giây</td></tr>
<tr><td>SMG, trên 15 m</td><td>15</td><td>900</td><td>7</td><td>0,4 giây</td></tr>
<tr><td>Bắn tỉa</td><td>120</td><td>40 (1,5 giây)</td><td>1</td><td>Tức thì</td></tr></table>
<p>Súng trường trúng đầu: 34 × 3 = 102, hạ bằng một phát. Bản đồ: làn giữa là sân bơm, tầm nhìn dài nhất 45 m (cho súng trường và bắn tỉa); làn trái là ống cống hẹp, tầm nhìn tối đa 12 m (cho SMG); làn phải là kho, 25 m. Tốc độ chạy 5 m/giây, mỗi đội cách điểm giữa 60 m, cùng tới sau 12 giây.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Một khẩu mạnh ở mọi tầm, các khẩu khác thành đồ trang trí.</li>
<li>Độ toả ngẫu nhiên lớn ngay phát đầu, người giỏi trượt như người mới.</li>
<li>Tầm nhìn quá dài, trống trải, bắn tỉa giữ cả trận.</li>
<li>Một đội tới điểm giữa sớm hơn mà không có lý do thiết kế.</li>
<li>Hỗ trợ ngắm chỉnh một lần rồi quên, không xem số liệu chơi chéo.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>TTK mục tiêu ghi rõ và hợp với ngách</li><li>Mỗi súng có một tầm mạnh, có giảm sát thương theo khoảng cách</li><li>Độ giật học được, độ toả chỉ phạt khi chạy, nhảy hoặc xả lâu</li><li>Đã đo tầm nhìn từng làn và khớp với vũ khí</li><li>Thời gian tới điểm giữa của hai đội đã tính</li><li>Có số liệu chỗ chết và tỉ lệ dùng súng sau mỗi buổi thử</li></ul>
</div>`,
    takeaways: [
      "Các ngách bắn súng khác nhau ở thời gian hạ gục, luật chết và vòng lặp phần thưởng",
      "TTK = (số phát − 1) × thời gian giữa hai phát; chọn TTK là chọn kỹ năng nào quan trọng",
      "Mỗi vũ khí mạnh ở một tầm; bản đồ chia làn và tầm nhìn khớp với vũ khí",
      "Độ giật để học, độ toả để phạt; hỗ trợ ngắm cần chỉnh theo số liệu, nhất là khi chơi chéo"
    ],
    exercise: "Thiết kế bộ súng và một bản đồ cho game bắn súng của bạn: chọn ngách và TTK mục tiêu, bảng 4 súng (sát thương, tốc độ bắn, tầm mạnh, TTK), ba làn với tầm nhìn dài nhất mỗi làn, và thời gian hai đội tới điểm giữa.",
    quiz: [
      { q: "100 máu, mỗi phát 25, súng bắn 600 phát mỗi phút, trúng hết. TTK bằng bao nhiêu?", o: ["0,4 giây", "0,3 giây", "0,25 giây", "0,1 giây"], a: 1, e: "Cần 4 phát; 600 phát mỗi phút là 0,1 giây một phát; phát đầu ra ngay nên TTK = 3 × 0,1 = 0,3 giây." },
      { q: "TTK dài (trên khoảng 1 giây) làm kỹ năng nào quan trọng hơn?", o: ["Chọn chỗ đứng trước khi đối thủ tới", "Nghe bước chân từ thật xa trên bản đồ", "Di chuyển né và bám theo mục tiêu", "Mua súng tốt hơn bằng tiền của đội"], a: 2, e: "TTK dài cho người bị bắn kịp phản công, nên né và giữ tâm trên mục tiêu đang chạy quyết định trận đấu, như ở game đấu trường." },
      { q: "Khác biệt giữa độ giật theo mẫu và độ toả ngẫu nhiên là gì?", o: ["Độ giật học được, độ toả dùng để phạt", "Độ giật chỉ có ở súng bắn tỉa lớn", "Độ toả học được, độ giật để phạt", "Hai thứ như nhau, chỉ khác nhau tên gọi"], a: 0, e: "Mẫu giật cố định thì luyện được cách kéo ngược; toả ngẫu nhiên nên dùng để phạt bắn khi chạy, nhảy hay xả lâu." },
      { q: "Làn giữa có tầm nhìn 70 m, không vật chắn; SMG và súng trường mạnh tới 40 m. Chuyện gì xảy ra?", o: ["Người dùng SMG thống trị làn giữa", "Không có gì, làn giữa vẫn cân bằng tốt", "Hai đội sẽ né hẳn làn giữa mãi mãi", "Bắn tỉa giữ làn giữa gần như cả trận"], a: 3, e: "Tầm nhìn dài hơn tầm mạnh của mọi súng trừ bắn tỉa thì bắn tỉa thống trị. Thêm vật chắn hoặc bẻ đường để cắt tầm nhìn." },
      { q: "Hỗ trợ ngắm kiểu “chậm tâm” (slowdown) làm gì?", o: ["Tự bắn khi tâm nằm trên người đối thủ", "Làm tâm chậm lại khi lướt qua đối thủ", "Làm đạn bay chậm cho dễ nhìn thấy", "Giảm độ giật khi người chơi bắn xa"], a: 1, e: "Tâm chậm lại khi đi qua đối thủ giúp người dùng cần analog dừng đúng chỗ, bù cho việc cần analog kém chính xác hơn chuột." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g12 = {
    ex: { title: "Bộ súng và bản đồ “Trạm Bơm” của “Mạch Ngầm”", html: `
<p><b>Ngách:</b> FPS chiến thuật 5 đấu 5, một mạng mỗi hiệp. <b>TTK mục tiêu:</b> khoảng 0,2–0,4 giây trúng thân, một phát đầu bằng súng trường. 100 máu, đầu gấp 3.</p>
<ul><li>Súng trường: 34 · 600 phát/phút · 10–40 m · TTK thân 0,2 giây</li>
<li>SMG: 22 (15 khi quá 15 m) · 900 phát/phút · 0–15 m · TTK khoảng 0,27 giây, xa 0,4 giây</li>
<li>Hoa cải: 8 viên × 15 · 70 phát/phút · 0–8 m · một phát nếu trúng 7/8 viên</li>
<li>Bắn tỉa: 120 · 40 phát/phút · trên 40 m · một phát</li></ul>
<p><b>Bản đồ:</b> làn trái ống cống (tầm nhìn tối đa 12 m), làn giữa sân bơm (45 m, có thùng chắn mỗi 8 m), làn phải kho (25 m). Chạy 5 m/giây, mỗi đội cách điểm giữa 60 m, cùng tới sau 12 giây.</p>` },
    steps: [
      "Chọn ngách và TTK mục tiêu",
      "Lập bảng 4 súng: sát thương, tốc độ bắn, tầm mạnh, giảm sát thương khi xa",
      "Tính TTK của từng súng ở tầm mạnh và ngoài tầm mạnh",
      "Vẽ ba làn, ghi tầm nhìn dài nhất mỗi làn và súng hợp với làn đó",
      "Tính thời gian hai đội tới điểm giữa và chọn hỗ trợ ngắm cho tay cầm"
    ],
    fields: [
      ["Ngách và TTK mục tiêu", "Ví dụ: chiến thuật 5 đấu 5, TTK thân 0,2–0,4 giây", 2],
      ["Bảng súng (sát thương · tốc độ bắn · tầm mạnh · TTK)", "Ví dụ: súng trường · 34 · 600 phát/phút · 10–40 m · 0,2 giây", 5],
      ["Ba làn và tầm nhìn dài nhất", "Ví dụ: ống cống 12 m (SMG), sân bơm 45 m (súng trường), kho 25 m", 4],
      ["Thời gian tới điểm giữa và hỗ trợ ngắm", "Ví dụ: 60 m ÷ 5 m/giây = 12 giây mỗi đội; chậm tâm nhẹ, tắt bắt tâm ở xếp hạng", 3]
    ],
    check: [
      "TTK được tính bằng công thức, không đoán",
      "Không súng nào mạnh nhất ở mọi tầm",
      "Mỗi làn có tầm nhìn khớp với ít nhất một loại súng",
      "Tầm nhìn dài nhất có vật chắn ngắt quãng",
      "Thời gian tới điểm giữa của hai đội đã tính và có lý do nếu lệch"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g12 = {
    ctx: "Bản nháp một FPS đối kháng 5 đấu 5: mỗi người 100 máu. Súng trường gây 20 mỗi phát, bắn 750 phát mỗi phút, không giảm sát thương theo khoảng cách. SMG gây 15, bắn 900 phát mỗi phút, mạnh tới 15 m. Súng trường có độ toả ngẫu nhiên rất lớn ngay từ phát đầu. Bản đồ có làn giữa dài 80 m, không vật chắn. Đội A cách điểm giữa 40 m, đội B cách 60 m, cùng chạy 5 m/giây. Người chơi tay cầm đấu chung với người dùng chuột mà không có hỗ trợ ngắm nào.",
    qs: [
      { q: "TTK của súng trường khi trúng hết là bao nhiêu?", o: ["0,4 giây", "0,32 giây", "0,08 giây", "0,5 giây"], a: 1, e: "100 ÷ 20 = 5 phát; 60 ÷ 750 = 0,08 giây một phát; TTK = 4 × 0,08 = 0,32 giây." },
      { q: "TTK của SMG ở tầm dưới 15 m là bao nhiêu?", o: ["Khoảng 0,40 giây", "Khoảng 0,47 giây", "Khoảng 0,07 giây", "Khoảng 0,35 giây"], a: 0, e: "100 ÷ 15 = 6,67, làm tròn lên 7 phát; khoảng 0,067 giây một phát; TTK = 6 × 0,067 ≈ 0,40 giây. Chậm hơn súng trường ngay ở tầm của chính nó." },
      { q: "Từ hai con số trên, chuyện gì sẽ xảy ra với bộ súng?", o: ["Hai khẩu sẽ được dùng đều nhau", "SMG thống trị nhờ bắn nhanh hơn", "Súng trường thống trị mọi tầm", "Người chơi bỏ súng, chỉ dùng dao"], a: 2, e: "Súng trường hạ nhanh hơn cả ở tầm gần và không giảm sát thương khi xa. Cần cho SMG TTK ngắn hơn ở dưới 15 m và thêm giảm sát thương cho súng trường." },
      { q: "Độ toả lớn ngay phát đầu gây vấn đề gì?", o: ["Súng trường trở nên quá mạnh hơn hẳn", "Bản đồ trông trống trải hơn hẳn", "Trận đấu kéo dài thêm nhiều phút", "Người giỏi trượt như người mới chơi"], a: 3, e: "Toả ngẫu nhiên nên phạt bắn khi chạy, nhảy hay xả lâu; phát đầu đứng yên phải chính xác để kỹ năng được thưởng." },
      { q: "Đội A tới điểm giữa sớm hơn đội B bao lâu?", o: ["4 giây", "2 giây", "20 giây", "12 giây"], a: 0, e: "Đội A: 40 ÷ 5 = 8 giây; đội B: 60 ÷ 5 = 12 giây; lệch 4 giây, đủ để đội A dựng thế. Nếu không cố ý thì cân lại khoảng cách." },
      { q: "Chơi chéo không có hỗ trợ ngắm nên sửa thế nào?", o: ["Cấm hẳn tay cầm trong mọi chế độ", "Tăng máu cho người dùng tay cầm", "Thêm chậm tâm, bám theo và đo số", "Bật bắt tâm thật mạnh cho mọi người"], a: 2, e: "Thêm hỗ trợ ngắm vừa phải (chậm tâm, bám theo), rồi xem tỉ lệ thắng theo thiết bị; có thể tách hàng chờ theo thiết bị." }
    ]
  };

  G.references = G.references || {};
  G.references.g12 = {
    play: ["DOOM (2016) (đẩy người chơi lao lên bằng tài nguyên)", "Counter-Strike 2 (TTK ngắn, mẫu giật học được, kinh tế mỗi hiệp)", "Quake III Arena (đấu trường, canh giờ vật phẩm)", "Overwatch 2 (bắn súng anh hùng)", "Gears of War (TPS núp chắn)", "Destiny 2 (cày đồ, cảm giác bắn)", "Escape from Tarkov (thoát hiểm, chết mất đồ)"],
    read: ["Game Feel – Steve Swink (phản hồi và cảm giác điều khiển)", "Juice It or Lose It – Martin Jonasson, Petri Purho, GDC Europe 2012", "Halo 3: How Microsoft Labs Invented a New Science of Play – Clive Thompson, Wired 2007 (bản đồ nhiệt từ buổi thử)", "Level Up! – Scott Rogers (bản đồ và vũ khí)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    I.g12 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.swink, S.juice, S.ferster, S.prospect, S.festinger, S.halo3, S.rogers].filter(Boolean),
      note: "Bảng súng, máu, tầm và thời gian trong ví dụ là số minh hoạ (đã tính lại), không phải số của một game cụ thể. Phản xạ 0,2–0,25 giây và tầm mạnh từng loại súng là khoảng ước lượng thường dùng."
    };
  }
})();
