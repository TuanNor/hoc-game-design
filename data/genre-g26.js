// Bài thể loại g26: Game thẻ bài kỹ thuật số.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g26")) return;

  G.genres.push({
    id: "g26", lane: "genre", tier: 3, time: "50 phút",
    title: "Game thẻ bài kỹ thuật số",
    summary: "Mỗi lá bài là một luật nhỏ, cả bộ bài là một cỗ máy người chơi tự lắp. Bài này mổ xẻ các ngách thẻ bài, đường cong tài nguyên, lợi thế bài, từ khoá, độ hiếm, sức khoẻ của lối chơi phổ biến (meta) và xoay vòng bộ thẻ.",
    goals: [
      "Phân biệt các ngách thẻ bài theo cách người chơi có bài và cách bộ bài thay đổi",
      "Đặt giá cho lá bài bằng ngân sách chỉ số và kiểm tra đường cong tài nguyên của một bộ bài",
      "Tính lợi thế bài và xác suất rút được lá cần thiết",
      "Đặt tiêu chí theo dõi sức khoẻ meta và kế hoạch xoay vòng bộ thẻ"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Mọi game thẻ bài đều chung một ý: luật nằm trên từng lá bài, và người chơi chọn lá nào dùng. Khác nhau ở chỗ <b>người chơi có bài bằng cách nào</b> và <b>bộ bài thay đổi lúc nào</b>.</p>
<table><tr><th>Ngách</th><th>Khác biệt cốt lõi</th><th>Game tham khảo</th></tr>
<tr><td>Thẻ bài sưu tập cạnh tranh (CCG/TCG)</td><td>Sưu tập bài ngoài trận (mở gói ngẫu nhiên), xây bộ cố định trước trận, đấu người với người</td><td>Magic: The Gathering Arena, Hearthstone</td></tr>
<tr><td>Kiểu bộ cố định (giống LCG)</td><td>Có bài không qua gói ngẫu nhiên: mua hoặc mở khoá thẳng; cạnh tranh bằng cách xây bộ, không bằng may mắn khi mở gói</td><td>Legends of Runeterra, Android: Netrunner (bản giấy)</td></tr>
<tr><td>Thẻ bài trận ngắn</td><td>Ít lượt, ít bài, quyết định dồn nén; trận vài phút</td><td>Marvel Snap</td></tr>
<tr><td>Xây bộ trong trận (deckbuilder)</td><td>Mọi người bắt đầu bằng bộ yếu giống nhau, mua thêm bài ngay trong trận</td><td>Dominion (bản số), Ascension</td></tr>
<tr><td>Deckbuilder roguelike</td><td>Xây bộ dần qua một lượt chơi đơn, chết là làm lại; xem bài Roguelike (g1)</td><td>Slay the Spire, Monster Train, Balatro</td></tr>
<tr><td>Thẻ bài lai cờ tự động</td><td>Mua quân bằng bài trong cửa hàng, đặt lên bàn, trận tự đánh</td><td>Hearthstone Battlegrounds</td></tr>
<tr><td>Thẻ bài lai truyện, giải đố</td><td>Luật thẻ bài làm nền cho câu chuyện hoặc câu đố, luật bị bẻ dần</td><td>Inscryption</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<p><b>Trong trận:</b> rút bài → nhận tài nguyên → đánh bài → đổi chác trên bàn → hết lượt. <b>Ngoài trận:</b> chơi → nhận phần thưởng → có bài mới → sửa bộ → chơi lại. Vòng ngoài là chỗ người chơi tự thể hiện: bộ bài là “tác phẩm” của họ.</p>

<h3>Năm luật làm nên thể loại</h3>
<p><b>1. Đường cong tài nguyên.</b> Tài nguyên để đánh bài (mana) thường tăng 1 mỗi lượt. Hearthstone tăng từ 1 tới trần 10. Bộ bài tốt có <b>đường cong</b> (mana curve): đủ lá rẻ để lượt đầu không bỏ phí, đủ lá đắt để cuối trận có sức nặng. Lượt nào không tiêu hết tài nguyên là lượt mất nhịp (tempo).</p>
<p><b>2. Lợi thế bài (card advantage).</b> Một lá đổi lấy hai lá của đối thủ (đổi 2 lấy 1) là lời một lá. Hết bài trên tay nghĩa là hết lựa chọn. Rút thêm bài, diệt nhiều quân bằng một phép, quân để lại quân con khi chết đều là cách tạo lợi thế bài. Đối lại là <b>nhịp</b>: dùng tài nguyên hiệu quả từng lượt để ép đối thủ. Lối chơi nhanh (aggro) đổi lợi thế bài lấy nhịp, lối chơi kiểm soát (control) làm ngược lại.</p>
<p><b>3. Ngân sách chỉ số và từ khoá.</b> Mỗi lá có một “giá” và tổng sức mạnh phải khớp giá. Cách làm phổ biến: đặt một <b>đường chuẩn</b> (vanilla, lá không có khả năng gì), ví dụ quân giá N có tổng công + máu = 2N + 1; mỗi khả năng thêm vào thì trừ bớt chỉ số. <b>Từ khoá</b> (keyword) như “Canh gác”, “Xung phong” nén một luật dài thành một chữ; giữ ít từ khoá cốt lõi để người mới đọc nổi.</p>
<p><b>4. Độ hiếm nên đo độ phức tạp hơn là sức mạnh.</b> Trong game cạnh tranh, lá hiếm mạnh hẳn lá thường biến game thành “trả tiền để thắng”. Lá hiếm nên lạ hơn, phức tạp hơn, ít bản hơn; lá thường đơn giản, là xương sống của mọi bộ.</p>
<p><b>5. Sức khoẻ meta và xoay vòng.</b> Meta là các bộ bài đang được chơi nhiều. Meta khoẻ khi nhiều bộ cùng có cơ hội và khắc chế nhau theo vòng. Khi kho bài lớn dần, tổ hợp mạnh tăng lên và người mới khó bắt kịp; vì vậy nhiều game có <b>chế độ chuẩn xoay vòng</b> (rotation): chỉ các bộ thẻ gần đây được dùng trong chế độ chính, bộ cũ chuyển sang chế độ riêng.</p>

<div class="case"><b>Mổ xẻ: Hearthstone (2014)</b><p>Bộ bài 30 lá, tối đa 2 bản mỗi lá, lá huyền thoại 1 bản. Mana tăng 1 mỗi lượt tới 10, nên đường cong là bài toán chính của việc xây bộ. Người đi sau nhận thêm một lá “The Coin” cho thêm 1 mana một lần, bù cho bất lợi đi sau. Mỗi lớp nhân vật có một năng lực anh hùng giá 2 mana: vừa là chỗ tiêu mana thừa, vừa cho mỗi lớp một cá tính. Năm 2016 game chia chế độ Chuẩn (Standard) chỉ dùng các bộ gần đây và chế độ Tự do (Wild) dùng mọi lá. Khi giảm sức mạnh một lá, game hoàn lại đầy đủ nguyên liệu chế tạo cho người đã có lá đó. <b>Bài học nghề:</b> mỗi luật nhỏ (đồng xu, năng lực anh hùng, hoàn lại khi giảm sức mạnh) giải một vấn đề cụ thể: lượt đi trước, mana thừa, nỗi sợ mất giá trị bộ sưu tập.</p></div>

<div class="deep">
<h3>Vì sao người chơi mê thẻ bài</h3>
<p><b>Ba kiểu người chơi.</b> Mark Rosewater, nhà thiết kế chính của Magic: The Gathering, mô tả ba kiểu (Timmy, Johnny, Spike): người muốn khoảnh khắc lớn và lá bài hoành tráng, người muốn tự thể hiện bằng tổ hợp lạ, và người muốn thắng. Một bộ thẻ tốt có lá cho cả ba.</p>
<p><b>Tự chủ và năng lực.</b> Theo thuyết tự quyết (Ryan, Rigby và Przybylski, 2006), game hấp dẫn khi người chơi thấy mình được tự chọn và thấy mình giỏi lên. Xây bộ là tự chọn ở mức sâu nhất; thắng bằng bộ mình tự lắp là cảm giác giỏi rõ nhất.</p>
<p><b>Thứ mình làm ra.</b> Hiệu ứng IKEA (Norton, Mochon và Ariely, 2012): ta quý thứ mình tự tay làm hơn. Bộ bài tự xây đáng giá hơn bộ được phát sẵn, kể cả khi yếu hơn.</p>
<p><b>Phần thưởng không đoán trước.</b> Mở gói là lịch thưởng biến đổi (Ferster và Skinner, 1957); não phản ứng mạnh với phần thưởng khác kỳ vọng (Schultz, Dayan và Montague, 1997). Sức hút này cũng là lý do mở gói cần minh bạch tỉ lệ và có giới hạn.</p>
<p><b>Sợ mất giá trị.</b> Hiệu ứng sở hữu (Kahneman, Knetsch và Thaler, 1990) giải thích vì sao giảm sức mạnh hay xoay vòng một lá làm người chơi giận: họ thấy bị lấy mất thứ của mình. Hoàn lại nguyên liệu làm dịu nỗi đau đó.</p>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình làm một bộ thẻ mới</h3>
<ol>
<li><b>Chốt chủ đề và cơ chế mới</b> của bộ (1–2 cơ chế), và những bộ bài sẽ hưởng lợi.</li>
<li><b>Viết bảng ngân sách</b>: đường chuẩn chỉ số theo giá, giá của từng từ khoá.</li>
<li><b>Thiết kế theo khung</b> (set skeleton): số lá theo độ hiếm, theo giá, theo phe, trước khi nghĩ lá cụ thể.</li>
<li><b>Làm bản giấy hoặc bảng tính</b>, chơi thử nội bộ hàng trăm trận, ghi tỉ lệ thắng theo bộ.</li>
<li><b>Ra mắt rồi theo dõi</b>: tỉ lệ chơi và tỉ lệ thắng từng bộ, lá nào có mặt trong quá nhiều bộ.</li>
</ol>
<h3>Ví dụ làm mẫu: game giả định “Nước Lên”</h3>
<p>Game thẻ bài cạnh tranh, tài nguyên là <b>nước</b>, dâng thêm 1 mỗi lượt tới trần 10. Bộ bài 30 lá. Đường chuẩn: quân giá N có công + máu = 2N + 1. Từ khoá “Canh gác” (địch phải đánh quân này trước) trừ 1 điểm chỉ số, “Xung phong” (đánh ngay lượt ra bài) trừ 2 điểm.</p>
<table><tr><th>Lá</th><th>Giá</th><th>Ngân sách</th><th>Chỉ số</th><th>Kiểm tra</th></tr>
<tr><td>Lính Đê</td><td>2</td><td>5</td><td>2/3</td><td>5 = 5, đúng chuẩn</td></tr>
<tr><td>Rùa Canh Bến</td><td>3</td><td>7</td><td>1/5 + Canh gác</td><td>6 + 1 = 7, đúng</td></tr>
<tr><td>Cá Kình Lao</td><td>4</td><td>9</td><td>4/3 + Xung phong</td><td>7 + 2 = 9, đúng</td></tr></table>
<p><b>Đường cong một bộ mẫu:</b> 4 lá giá 1, 7 lá giá 2, 6 lá giá 3, 5 lá giá 4, 4 lá giá 5, 3 lá giá 6, 1 lá giá 7 (tổng 30). Giá trung bình = (4 + 14 + 18 + 20 + 20 + 18 + 7) ÷ 30 = 101 ÷ 30 ≈ 3,4.</p>
<p><b>Xác suất có lá giá 2 ở lượt 2:</b> đi trước, tới lượt 2 đã thấy 5 lá. 23 lá không phải giá 2. Xác suất không có lá nào = C(23,5) ÷ C(30,5) = 33.649 ÷ 142.506 ≈ 0,24. Vậy khoảng 76% có lá giá 2 (chưa tính đổi bài đầu trận).</p>
<p><b>Tiêu chí meta khoẻ</b> (đặt trước khi ra mắt): không bộ nào chiếm quá 15% số trận ở hạng cao; mọi bộ phổ biến có tỉ lệ thắng trong khoảng 45–55%; mỗi phe có ít nhất 2 bộ chơi được. <b>Xoay vòng:</b> mỗi năm 3 bộ thẻ, chế độ chuẩn giữ 6 bộ gần nhất.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Lá rút bài quá rẻ: lợi thế bài không còn giá, trận nào cũng giống nhau.</li>
<li>Quá nhiều từ khoá mới mỗi bộ: người mới không đọc nổi bàn.</li>
<li>Lá hiếm mạnh hẳn lá thường: cảm giác trả tiền để thắng.</li>
<li>Lá trung lập quá tốt, có mặt trong mọi bộ: mọi phe na ná nhau.</li>
<li>Giảm sức mạnh mà không hoàn lại gì: người chơi mất lòng tin vào bộ sưu tập.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Có đường chuẩn chỉ số và giá từng từ khoá</li><li>Đường cong bộ mẫu không bỏ phí lượt đầu</li><li>Độ hiếm đo độ phức tạp, không đo sức mạnh thô</li><li>Có tiêu chí meta khoẻ bằng con số</li><li>Có kế hoạch xoay vòng và chính sách hoàn lại khi giảm sức mạnh</li></ul>
</div>`,
    takeaways: [
      "Ngách thẻ bài khác nhau ở cách có bài và lúc bộ bài thay đổi",
      "Đường cong tài nguyên và lợi thế bài là hai trục của mọi quyết định trong trận",
      "Dùng đường chuẩn chỉ số và giá từ khoá để đặt giá lá bài; độ hiếm đo độ phức tạp",
      "Đặt tiêu chí meta khoẻ bằng con số, xoay vòng để kho bài không phình mãi"
    ],
    exercise: "Thiết kế 6 lá bài cho một game thẻ bài của bạn: đặt đường chuẩn chỉ số, giá 2 từ khoá, kiểm tra từng lá theo ngân sách, rồi lập đường cong một bộ 30 lá và tính xác suất có lá giá 2 ở lượt 2.",
    quiz: [
      { q: "Ngách “xây bộ trong trận” (kiểu Dominion) khác CCG ở điểm nào?", o: ["Không có bài hiếm hay bài huyền thoại", "Mọi người bắt đầu giống nhau, mua bài trong trận", "Mỗi trận chỉ dài đúng sáu lượt chơi", "Mọi lá bài được rút từ một bộ chung của cả bàn chơi"], a: 1, e: "Ở deckbuilder, bộ bài được xây ngay trong trận từ một khởi điểm chung; CCG xây bộ trước trận từ bộ sưu tập." },
      { q: "Bạn dùng 1 phép diệt 2 quân của đối thủ. Lợi thế bài là bao nhiêu?", o: ["Lời 2 lá so với đối thủ", "Hoà, không lời lá nào", "Lời 1 lá so với đối thủ", "Lỗ 1 lá so với đối thủ"], a: 2, e: "Bạn mất 1 lá, đối thủ mất 2 lá: đổi 2 lấy 1, lời 1 lá." },
      { q: "Đường chuẩn công + máu = 2N + 1. Quân giá 5 có “Canh gác” (trừ 1) thì tổng chỉ số là?", o: ["Tổng chỉ số là 11", "Tổng chỉ số là 9", "Tổng chỉ số là 12", "Tổng chỉ số là 10"], a: 3, e: "Ngân sách 2 × 5 + 1 = 11; trừ 1 cho Canh gác còn 10, ví dụ 3/7 hoặc 4/6." },
      { q: "Trong game cạnh tranh, độ hiếm nên chủ yếu đo điều gì?", o: ["Độ phức tạp và độ lạ của lá", "Sức mạnh thô của từng lá bài", "Giá mana cao nhất của mỗi lá", "Số chữ trong phần mô tả lá"], a: 0, e: "Lá hiếm mạnh hẳn lá thường tạo cảm giác trả tiền để thắng; độ hiếm nên đo độ phức tạp." },
      { q: "Vì sao nhiều game thẻ bài có chế độ chuẩn xoay vòng?", o: ["Để máy chủ phải lưu ít dữ liệu lá bài hơn", "Để kho bài không phình, meta còn mới", "Để người chơi không cần xây bộ nữa", "Để bỏ hẳn những lá bài hiếm cũ"], a: 1, e: "Kho bài lớn dần làm tổ hợp mạnh tăng, người mới khó bắt kịp; xoay vòng giữ kho bài chính vừa phải và meta thay đổi." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g26 = {
    ex: { title: "Bộ thẻ đầu của “Nước Lên” trên một trang", html: `
<p><b>Tài nguyên:</b> nước, dâng 1 mỗi lượt tới 10. <b>Đường chuẩn:</b> công + máu = 2N + 1. <b>Từ khoá:</b> Canh gác −1, Xung phong −2.</p>
<ul><li>Lính Đê · giá 2 · 2/3 · đúng chuẩn</li><li>Rùa Canh Bến · giá 3 · 1/5 + Canh gác · 6 + 1 = 7</li><li>Cá Kình Lao · giá 4 · 4/3 + Xung phong · 7 + 2 = 9</li></ul>
<p><b>Đường cong:</b> 4/7/6/5/4/3/1 lá cho giá 1 tới 7, giá trung bình ≈ 3,4. <b>Lá giá 2 ở lượt 2:</b> khoảng 76%.</p>
<p><b>Meta khoẻ:</b> không bộ nào quá 15% số trận hạng cao; tỉ lệ thắng 45–55%. <b>Xoay vòng:</b> 3 bộ mỗi năm, chế độ chuẩn giữ 6 bộ gần nhất; giảm sức mạnh thì hoàn lại đầy đủ.</p>` },
    steps: [
      "Chọn ngách và tài nguyên, viết luật tăng tài nguyên mỗi lượt",
      "Đặt đường chuẩn chỉ số và giá cho 2–3 từ khoá",
      "Thiết kế 6 lá và kiểm tra từng lá theo ngân sách",
      "Lập đường cong một bộ mẫu, tính giá trung bình và xác suất có lá rẻ đầu trận",
      "Viết tiêu chí meta khoẻ và kế hoạch xoay vòng"
    ],
    fields: [
      ["Ngách, tài nguyên và luật tăng tài nguyên", "Ví dụ: CCG; nước dâng 1 mỗi lượt tới 10", 2],
      ["Đường chuẩn và giá từ khoá", "Ví dụ: công + máu = 2N + 1; Canh gác −1; Xung phong −2", 3],
      ["6 lá bài và kiểm tra ngân sách", "Ví dụ: Lính Đê · giá 2 · 2/3 · đúng chuẩn", 6],
      ["Đường cong, xác suất, tiêu chí meta, xoay vòng", "Ví dụ: 4/7/6/5/4/3/1; 76% có lá giá 2; không bộ nào quá 15%", 4]
    ],
    check: [
      "Mọi lá đều khớp ngân sách hoặc có lý do lệch rõ ràng",
      "Đường cong có đủ lá rẻ cho lượt đầu",
      "Không có lá trung lập nào hợp với mọi bộ",
      "Có tiêu chí meta khoẻ bằng con số",
      "Có chính sách khi giảm sức mạnh và khi xoay vòng"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g26 = {
    ctx: "Bản nháp một game thẻ bài cạnh tranh: bộ bài 30 lá, mana tăng 1 mỗi lượt tới 10. Đường chuẩn là công cộng máu bằng 2 nhân giá cộng 1. Có một lá trung lập giá 2 rút 2 bài, có mặt trong 90% số bộ. Lá huyền thoại có chỉ số cao hơn đường chuẩn 3 điểm. Bộ thẻ mới thêm 9 từ khoá mới. Sau một tháng, một bộ chiếm 40% số trận ở hạng cao với tỉ lệ thắng 58%.",
    qs: [
      { q: "Lá giá 2 rút 2 bài có mặt trong 90% số bộ cho thấy điều gì?", o: ["Lá đó đang được thiết kế vừa đúng giá", "Lá quá rẻ so với lợi thế bài nó cho", "Bộ thẻ đang có quá ít lá trung lập", "Người chơi chưa hiểu cách xây bộ bài"], a: 1, e: "Một lá có mặt gần như mọi bộ là lá quá mạnh so với giá; lợi thế bài rẻ làm mọi bộ na ná nhau." },
      { q: "Quân huyền thoại giá 6 cao hơn chuẩn 3 điểm thì tổng chỉ số là?", o: ["Tổng chỉ số là 13", "Tổng chỉ số là 15", "Tổng chỉ số là 16", "Tổng chỉ số là 18"], a: 2, e: "Chuẩn 2 × 6 + 1 = 13; cộng 3 là 16. Lá hiếm mạnh thô như vậy tạo cảm giác trả tiền để thắng." },
      { q: "Nên sửa lá huyền thoại thế nào?", o: ["Giữ chỉ số theo chuẩn, thêm hiệu ứng lạ", "Tăng thêm chỉ số cho thật nổi bật", "Hạ giá xuống để dễ đánh ra sớm hơn", "Cho phép mang tới 3 bản trong cùng một bộ bài"], a: 0, e: "Độ hiếm nên đo độ phức tạp và độ lạ, không đo sức mạnh thô." },
      { q: "9 từ khoá mới trong một bộ thẻ gây vấn đề gì?", o: ["Người chơi lâu năm thấy quá dễ", "Thẻ không đủ chỗ để in hình minh hoạ", "Người mới khó đọc nổi bàn chơi", "Máy chủ phải xử lý quá nhiều luật"], a: 2, e: "Từ khoá nén luật nhưng mỗi từ phải học; mỗi bộ chỉ nên thêm 1–2 cơ chế mới." },
      { q: "Một bộ chiếm 40% số trận, thắng 58%. So với tiêu chí “không quá 15%, thắng 45–55%”, kết luận gì?", o: ["Meta khoẻ, chưa cần làm gì", "Chỉ vượt tỉ lệ thắng, tỉ lệ chơi ổn", "Chỉ vượt tỉ lệ chơi, tỉ lệ thắng ổn", "Vượt cả hai, cần xem lại bộ đó"], a: 3, e: "40% > 15% và 58% > 55%: bộ này lấn át meta. Cần giảm sức mạnh một lá cốt lõi hoặc tăng sức mạnh bộ khắc chế." },
      { q: "Khi giảm sức mạnh lá cốt lõi của bộ đó, nên làm gì thêm?", o: ["Hoàn lại nguyên liệu cho người đã có lá", "Xoá lá khỏi bộ sưu tập của mọi người", "Không thông báo để tránh người chơi giận", "Bán lại lá đó với giá rẻ hơn trước"], a: 0, e: "Hoàn lại nguyên liệu làm dịu nỗi sợ mất giá trị bộ sưu tập (hiệu ứng sở hữu) và giữ lòng tin." }
    ]
  };

  G.references = G.references || {};
  G.references.g26 = {
    play: ["Hearthstone (đường cong mana, đồng xu cho người đi sau, chế độ Chuẩn và Tự do)", "Magic: The Gathering Arena (lợi thế bài, nhiều phe màu)", "Marvel Snap (trận ngắn 6 lượt, quyết định dồn nén)", "Legends of Runeterra (có bài không qua gói trả tiền)", "Slay the Spire (deckbuilder roguelike, xem bài g1)", "Inscryption (thẻ bài lai truyện và giải đố)"],
    read: ["Kho bài Making Magic – Mark Rosewater (thiết kế bộ thẻ, các kiểu người chơi)", "Twenty Years, Twenty Lessons Learned – Mark Rosewater (bài nói GDC 2016)", "Game Balance – Ian Schreiber, Brenda Romero (đường chuẩn và đặt giá)", "Characteristics of Games – George Skaff Elias, Richard Garfield, K. Robert Gutschera (sách)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      rosewaterTJS: { t: "Timmy, Johnny, and Spike (Making Magic, Wizards of the Coast)", by: "Mark Rosewater", y: 2002 },
      rosewater16: { t: "Twenty Years, Twenty Lessons Learned (GDC)", by: "Mark Rosewater", y: 2016 },
      garfield12: { t: "Characteristics of Games (MIT Press)", by: "George Skaff Elias, Richard Garfield, K. Robert Gutschera", y: 2012 }
    });
    I.g26 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.rosewaterTJS, S.rosewater16, S.garfield12, S.sdtGames, S.ikea, S.ferster, S.schultz, S.endowment, S.balance].filter(Boolean),
      note: "Đường chuẩn 2N + 1, giá từ khoá, đường cong bộ mẫu và tiêu chí meta là số minh hoạ (đã tính lại). Luật và chính sách của Hearthstone và các game thẻ bài thay đổi theo thời gian."
    };
  }
})();
