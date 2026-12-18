// Bài thể loại g11: Metroidvania.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g11")) return;

  G.genres.push({
    id: "g11", lane: "genre", tier: 3, time: "50 phút",
    title: "Metroidvania",
    summary: "Một thế giới liền mạch, lúc đầu bị chặn gần hết; mỗi khả năng mới mở lối ở những chỗ đã đi qua. Bài này mổ xẻ các ngách, luật “khoá trước, chìa sau”, cách vẽ bản đồ cho quay lui không chán, màn hình bản đồ, chuyện phá thứ tự và các bản lai soulslike, 3D.",
    goals: [
      "Phân biệt các ngách metroidvania theo thứ mở đường: khả năng, chỉ số hay hiểu biết",
      "Lập bảng khả năng và cửa chặn, kiểm tra mỗi khả năng mở đủ nhiều lối",
      "Vẽ bản đồ có trung tâm, vòng lặp, đường tắt để quay lui ngắn",
      "Quyết định cho phép hay chặn phá thứ tự và thiết kế màn hình bản đồ đi kèm"
    ],
    body: `
<h3>Metroidvania là gì, và có những ngách nào?</h3>
<p>Tên ghép từ <b>Metroid</b> và <b>Castlevania</b>. Đặc điểm chung: một thế giới liền mạch, lúc đầu phần lớn bị chặn; mỗi <b>khả năng mới</b> (nhảy đôi, bám tường, biến thành quả cầu lăn qua khe) mở lối ở nhiều chỗ đã đi qua. Tiến triển nằm ở <b>nhân vật làm được gì</b>, không chỉ ở chỉ số.</p>
<table><tr><th>Ngách</th><th>Khác ở luật hay vòng lặp nào</th><th>Game tham chiếu</th></tr>
<tr><td>Khám phá cổ điển</td><td>Khả năng là chìa khoá, ít chỉ số, nhiều bí mật giấu trong tường</td><td>Super Metroid, Metroid Dread</td></tr>
<tr><td>Nặng nhập vai</td><td>Thêm cấp, đồ, nhiều vũ khí; mạnh lên bằng cày cũng là một cách mở đường</td><td>Castlevania: Symphony of the Night, Bloodstained: Ritual of the Night</td></tr>
<tr><td>Lai soulslike</td><td>Điểm nghỉ, rơi tiền khi chết, trận khó (xem bài “Action RPG và soulslike”)</td><td>Hollow Knight, Blasphemous</td></tr>
<tr><td>Thiên về di chuyển</td><td>Khả năng chủ yếu để di chuyển, có đoạn chạy trốn dàn dựng</td><td>Ori and the Will of the Wisps</td></tr>
<tr><td>Khoá bằng hiểu biết</td><td>Không nhận khả năng mới; lối mở khi người chơi hiểu ra một điều về thế giới</td><td>Outer Wilds, Tunic</td></tr>
<tr><td>3D</td><td>Bản đồ ba chiều, khó đọc hơn, dựa nhiều vào mốc nhìn thấy</td><td>Metroid Prime, Star Wars Jedi: Fallen Order</td></tr>
<tr><td>Lai roguelite</td><td>Bản đồ đổi mỗi lượt; khả năng mở vĩnh viễn để vào nhánh mới (xem bài “Roguelike”)</td><td>Dead Cells</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<p>Khám phá tới khi bị chặn → nhớ chỗ bị chặn → tìm được khả năng mới (thường sau một trùm) → nhớ lại các chỗ chặn cũ → quay lại mở → thấy vùng mới và bí mật → lại bị chặn. Phần thưởng thật không phải món đồ mà là lúc người chơi nghĩ: <b>“à, giờ mình lên được cái gờ hồi nãy rồi”</b>.</p>

<h3>Luật 1: khoá trước, chìa sau</h3>
<ul>
<li><b>Cho thấy cửa chặn trước khi có khả năng.</b> Người chơi gặp gờ cao, khe hẹp, tường nứt từ sớm và ghi nhớ. Khả năng nhận được sau đó tự trả lời câu hỏi đã treo sẵn.</li>
<li><b>Cửa chặn phải đọc được.</b> Mỗi loại cửa có một hình riêng dùng nhất quán: tường nứt là cần nổ, khe thấp là cần lăn, gờ có rêu là bám được. Người chơi nhìn là biết mình thiếu gì.</li>
<li><b>Một khả năng mở nhiều lối.</b> Một khả năng chỉ mở đúng một cửa là chìa khoá đội lốt. Khả năng tốt mở từ khoảng 4–6 lối rải khắp bản đồ và dùng được cả khi đánh nhau.</li>
<li><b>Cửa chặn mềm</b> (soft gate): không chặn hẳn mà nguy hiểm (vùng độc, quái mạnh). Người giỏi vào sớm được, người thường để sau.</li>
</ul>

<h3>Luật 2: bản đồ cho quay lui không chán</h3>
<ul>
<li><b>Mỗi vùng một bản sắc:</b> màu, nhạc, quái, kiến trúc riêng để người chơi nhớ “cái gờ ở vùng nấm xanh”.</li>
<li><b>Trung tâm và vòng lặp:</b> các vùng nối về một trung tâm, mỗi vùng có ít nhất một đường tắt mở từ phía trong.</li>
<li><b>Khả năng mới cũng làm đi nhanh hơn:</b> lướt, bay, bám tường khiến lần quay lui ngắn hơn lần đi đầu.</li>
<li><b>Trạm dịch chuyển và phòng lưu</b> đặt sao cho từ trạm gần nhất tới một cửa chặn cũ chỉ mất khoảng dưới 1–2 phút.</li>
</ul>

<h3>Luật 3: màn hình bản đồ là một phần của lối chơi</h3>
<ul>
<li>Tự vẽ phòng đã đi qua; tô khác những phòng còn thứ chưa lấy.</li>
<li>Đánh dấu cửa chặn theo loại khả năng cần, để khi có khả năng mới người chơi biết ngay phải quay về đâu.</li>
<li>Cho người chơi tự ghim dấu.</li>
<li>Hiện phần trăm hoàn thành cho người thích nhặt hết.</li>
</ul>
<p>Hollow Knight chọn cách khác: phải mua bản đồ từng vùng và chỉ cập nhật khi ngồi nghỉ ở ghế. Lạc nhiều hơn nhưng khám phá căng hơn. Đó là lựa chọn có chủ ý, đánh đổi sự tiện để lấy cảm giác lạc lối.</p>

<h3>Luật 4: phá thứ tự, cấm hay cho?</h3>
<p><b>Phá thứ tự</b> (sequence breaking) là khi người chơi giỏi tới được chỗ lẽ ra cần khả năng chưa có, nhờ kỹ thuật như nhảy tường sớm. Ba cách xử lý:</p>
<ul>
<li><b>Chặn cứng</b> chỉ ở chỗ cốt truyện thật sự cần (cửa trùm, đoạn kể chuyện).</li>
<li><b>Cho phép</b> ở những chỗ còn lại, và kiểm tra rằng đi sai thứ tự không làm người chơi kẹt vĩnh viễn (softlock).</li>
<li><b>Thưởng</b> cho người phá: vật phẩm sớm, câu thoại riêng. Cộng đồng chạy nhanh (speedrun) giữ game sống nhiều năm.</li>
</ul>

<h3>Luật 5: dẫn đường không dắt tay</h3>
<p>Đường chính rộng và sáng hơn, mốc lớn nhìn thấy từ xa. Lạc vài phút là một phần của thể loại; kẹt quá khoảng 10–15 phút mà không có manh mối là lỗi. Cần một gợi ý: nhân vật phụ nhắc chỗ, bản đồ đánh dấu cửa hợp với khả năng mới.</p>

<div class="deep">
<h3>Vì sao người chơi thích bị chặn: góc nhìn tâm lý</h3>
<p><b>Khoảng trống thông tin.</b> Loewenstein (1994) cho rằng tò mò sinh ra khi ta thấy có một khoảng trống giữa điều mình biết và điều muốn biết. Một cái gờ không với tới chính là một khoảng trống: “trên đó có gì?”.</p>
<p><b>Việc dở dang.</b> Hiệu ứng Zeigarnik (1927): việc chưa xong được nhớ rõ hơn. Mỗi cửa chặn là một việc dở treo trong đầu; nhận khả năng mới làm hàng chục việc dở cùng lúc có lời giải.</p>
<p><b>Bản đồ trong đầu.</b> Kevin Lynch (1960) thấy người ta nhớ một thành phố qua đường đi, ranh giới, khu vực, nút giao và mốc. Metroidvania tốt cho đủ năm thứ đó, nên người chơi dần thuộc thế giới như thuộc khu phố nhà mình.</p>
<p><b>Thế giới cũ đổi nghĩa.</b> Khả năng mới làm nơi đã chán trở thành nơi đầy lối mới; cảm giác lớn lên hiện ra ngay trong không gian.</p>
<p><b>Gần đích thì cố thêm.</b> Hiệu ứng đích đến gần (goal gradient, Kivetz và cộng sự 2006): càng gần hoàn thành người ta càng cố. Con số 94% trên bản đồ kéo người chơi đi tìm nốt.</p>
<div class="case"><b>Mổ xẻ: Super Metroid (1994)</b><p>Samus đáp xuống hành tinh Zebes; vài phòng đầu đã cho thấy những khe thấp và tường lạ chưa vào được. Quả cầu lăn (Morph Ball) đến rất sớm và mở ngay vài lối gần đó, dạy luật “khả năng mới, quay lại chỗ cũ”. Game dạy kỹ thuật bằng hình chứ không bằng chữ: những con thú nhỏ nhảy tường cho người chơi bắt chước, một con khác chạy lấy đà để chỉ cách tăng tốc. Phòng bản đồ mở hình cả vùng, phòng lưu rải đều. Rất nhiều chỗ có thể phá thứ tự bằng kỹ thuật, và cộng đồng chạy nhanh vẫn chơi game này tới nay. <b>Bài học nghề:</b> cửa chặn hiện trước, khả năng mở nhiều lối, dạy bằng hình, và để chỗ cho người giỏi đi tắt.</p></div>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình</h3>
<ol>
<li><b>Liệt kê khả năng</b> và mỗi khả năng dùng để đi lẫn để đánh thế nào.</li>
<li><b>Vẽ sơ đồ phụ thuộc</b> (dependency chart, như Ron Gilbert dùng cho game phiêu lưu): khả năng nào cần trước khả năng nào, cửa nào cần gì.</li>
<li><b>Lập bảng cửa chặn</b>: vùng, loại cửa, khả năng cần, thứ ở phía sau.</li>
<li><b>Vẽ bản đồ ô vuông</b> trên giấy: trung tâm, vùng, đường tắt, trạm dịch chuyển, phòng lưu.</li>
<li><b>Dựng khối xám và chơi thử</b>; ghi chỗ người chơi lạc lâu nhất và thời gian quay lui.</li>
</ol>
<h3>Ví dụ làm mẫu: “Giếng Chín Tầng” (game giả định)</h3>
<p>Metroidvania 2D: một người thợ đèn đi xuống một cái giếng cổ có chín tầng. 9 vùng, 140 phòng, 8 khả năng, 44 cửa chặn.</p>
<table><tr><th>Khả năng</th><th>Để đi</th><th>Để đánh</th><th>Số cửa mở</th></tr>
<tr><td>Đèn lồng sáng</td><td>Soi tường giả</td><td>Làm loá quái bóng tối</td><td>6</td></tr>
<tr><td>Móc dây</td><td>Đu qua vực</td><td>Kéo quái lại gần</td><td>7</td></tr>
<tr><td>Ủng bám rêu</td><td>Leo tường có rêu</td><td>Đạp tường né đòn</td><td>6</td></tr>
<tr><td>Lặn nước</td><td>Qua tầng ngập</td><td>Tránh đòn lửa</td><td>5</td></tr>
<tr><td>4 khả năng còn lại</td><td colspan="2">Lướt, nhảy đôi, phá đá, hoá khói</td><td>20</td></tr></table>
<p>Kiểm tra: 6 + 7 + 6 + 5 + 20 = 44 cửa, trung bình 5,5 cửa mỗi khả năng, không có khả năng nào dưới 4. Tốc độ đi 6 ô/giây, mỗi phòng rộng khoảng 40 ô; từ trạm dịch chuyển xa nhất tới cửa chặn cũ là 12 phòng, mất khoảng 12 × 40 ÷ 6 = 80 giây, dưới mốc 2 phút. Chặn cứng duy nhất là cửa tầng chín (cần đủ 3 chìa trùm); phá thứ tự lên tầng ba bằng móc dây sớm được thưởng một ngọn đèn hiếm.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Cửa chặn trông giống tường thường, người chơi không biết mình thiếu gì.</li>
<li>Khả năng chỉ mở một cửa rồi hết dùng.</li>
<li>Quay lui dài, không có trạm dịch chuyển, quái ở vùng cũ vẫn tốn thời gian.</li>
<li>Không thử đi sai thứ tự, để lọt chỗ kẹt vĩnh viễn.</li>
<li>Bản đồ không đánh dấu cửa chặn, người chơi phải tự ghi ra giấy.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi khả năng mở ít nhất 4 lối và có công dụng khi đánh</li><li>Mỗi loại cửa chặn có hình riêng, dùng nhất quán</li><li>Cửa chặn hiện ra trước khi có khả năng</li><li>Quay lui từ trạm gần nhất dưới khoảng 2 phút</li><li>Bản đồ đánh dấu cửa chặn và phòng còn đồ</li><li>Đã thử các đường phá thứ tự, không có chỗ kẹt vĩnh viễn</li></ul>
</div>`,
    takeaways: [
      "Metroidvania mở đường bằng khả năng; các ngách khác nhau ở thứ mở đường: khả năng, chỉ số hay hiểu biết",
      "Khoá trước, chìa sau; cửa chặn đọc được và mỗi khả năng mở nhiều lối",
      "Bản đồ có trung tâm, đường tắt, trạm dịch chuyển để quay lui ngắn; màn hình bản đồ đánh dấu cửa chặn",
      "Chỉ chặn cứng chỗ cốt truyện cần; còn lại cho phép phá thứ tự nhưng kiểm tra không kẹt vĩnh viễn"
    ],
    exercise: "Thiết kế khung một metroidvania nhỏ: 5–8 khả năng (mỗi cái để đi và để đánh), bảng cửa chặn có số cửa mỗi khả năng mở, sơ đồ vùng với trung tâm, đường tắt và trạm dịch chuyển, và quyết định về phá thứ tự.",
    quiz: [
      { q: "Luật “khoá trước, chìa sau” trong metroidvania nghĩa là gì?", o: ["Phát khả năng mới trước rồi mới xây cửa", "Cho thấy cửa chặn trước khi có khả năng", "Khoá hết bản đồ cho tới tận trùm cuối", "Giấu chìa khoá ở nơi khó tìm nhất"], a: 1, e: "Người chơi gặp và nhớ cửa chặn từ sớm, nên khi có khả năng mới họ tự nhớ ra phải quay về đâu." },
      { q: "Game có 8 khả năng và 44 cửa chặn. Trung bình mỗi khả năng mở bao nhiêu cửa?", o: ["4,4 cửa mỗi khả năng", "8 cửa mỗi khả năng", "36 cửa mỗi khả năng", "5,5 cửa mỗi khả năng"], a: 3, e: "44 ÷ 8 = 5,5. Nên kiểm thêm từng khả năng, không để cái nào chỉ mở 1–2 cửa." },
      { q: "Cách xử lý phá thứ tự nào hợp lý nhất?", o: ["Chặn cứng chỗ cốt truyện cần, còn lại cho", "Chặn cứng mọi lối để giữ đúng thứ tự đã định", "Cho phép hết, không cần kiểm tra gì", "Phạt người chơi khi họ đi sai thứ tự"], a: 0, e: "Chặn cứng ít chỗ thật cần; chỗ khác cho phép và kiểm tra không có kẹt vĩnh viễn, có thể thưởng người phá." },
      { q: "Tính năng bản đồ nào giúp quay lui nhất?", o: ["Bản đồ ba chiều có thể xoay quanh", "Đánh dấu cửa chặn theo loại khả năng", "Hiện thời gian đã chơi ở góc màn hình", "Tô màu từng vùng thật nổi bật và đẹp"], a: 1, e: "Có khả năng mới, người chơi mở bản đồ là thấy ngay những cửa nào giờ đã mở được." },
      { q: "Ngách “khoá bằng hiểu biết” khác metroidvania cổ điển ở đâu?", o: ["Có nhiều trùm hơn và các trùm khó hơn hẳn", "Bản đồ được tạo lại mỗi lần chơi", "Mở lối khi hiểu ra, không nhận khả năng", "Chỉ có góc nhìn thứ nhất trong 3D"], a: 2, e: "Ở Outer Wilds hay Tunic, nhân vật gần như không mạnh lên; người chơi mở đường nhờ hiểu luật của thế giới." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g11 = {
    ex: { title: "Khung “Giếng Chín Tầng” trên một trang", html: `
<p><b>Thế giới:</b> 9 vùng (9 tầng giếng), 140 phòng, trung tâm là xưởng đèn ở tầng một. 8 khả năng, 44 cửa chặn.</p>
<ul><li>Đèn lồng sáng: soi tường giả · làm loá quái bóng tối · 6 cửa</li>
<li>Móc dây: đu qua vực · kéo quái lại gần · 7 cửa</li>
<li>Ủng bám rêu: leo tường rêu · đạp tường né đòn · 6 cửa</li>
<li>Lặn nước: qua tầng ngập · tránh đòn lửa · 5 cửa</li>
<li>Lướt, nhảy đôi, phá đá, hoá khói: 20 cửa</li></ul>
<p><b>Quay lui:</b> mỗi tầng một trạm dịch chuyển; xa nhất 12 phòng × 40 ô ÷ 6 ô/giây = 80 giây. <b>Bản đồ:</b> tự vẽ, cửa chặn có biểu tượng theo khả năng, phòng còn đồ có chấm vàng. <b>Phá thứ tự:</b> chỉ chặn cứng cửa tầng chín; lên tầng ba sớm bằng móc dây được thưởng đèn hiếm.</p>` },
    steps: [
      "Liệt kê 5–8 khả năng, mỗi cái ghi công dụng để đi và để đánh",
      "Lập bảng cửa chặn: vùng, hình dạng cửa, khả năng cần, thứ phía sau",
      "Đếm số cửa mỗi khả năng mở, sửa những khả năng mở dưới 4 cửa",
      "Vẽ sơ đồ vùng: trung tâm, đường tắt, trạm dịch chuyển, tính thời gian quay lui xa nhất",
      "Quyết định chỗ chặn cứng, chỗ cho phá thứ tự, và màn hình bản đồ đánh dấu gì"
    ],
    fields: [
      ["Danh sách khả năng (để đi · để đánh)", "Ví dụ: móc dây · đu qua vực · kéo quái lại gần", 5],
      ["Bảng cửa chặn và số cửa mỗi khả năng mở", "Ví dụ: tường nứt = phá đá, 5 cửa; gờ rêu = ủng bám, 6 cửa", 5],
      ["Sơ đồ vùng và thời gian quay lui", "Trung tâm, đường tắt, trạm dịch chuyển; quay lui xa nhất bao nhiêu giây", 4],
      ["Phá thứ tự và màn hình bản đồ", "Chặn cứng ở đâu, cho phép ở đâu, bản đồ đánh dấu những gì", 3]
    ],
    check: [
      "Mỗi khả năng mở ít nhất 4 cửa và dùng được khi đánh",
      "Mỗi loại cửa có hình riêng, nhìn là biết cần gì",
      "Quay lui xa nhất dưới khoảng 2 phút",
      "Chặn cứng chỉ ở chỗ cốt truyện cần",
      "Bản đồ đánh dấu cửa chặn"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g11 = {
    ctx: "Bản nháp một metroidvania: 6 khả năng và 18 cửa chặn. Nhảy đôi chỉ mở đúng 1 cửa, còn móc dây mở 8 cửa. Mọi cửa chặn đều là một cánh cửa đá xám giống nhau. Người chơi nhận móc dây trước khi từng thấy cửa nào cần nó. Không có trạm dịch chuyển; quay lui từ vùng cuối về vùng đầu mất 6 phút. Bản đồ chỉ hiện các phòng đã đi qua. Nhảy tường khéo có thể lên vùng 3 trước khi có móc dây, nhưng lối ra của vùng 3 lại cần móc dây.",
    qs: [
      { q: "Trung bình mỗi khả năng mở bao nhiêu cửa, và vấn đề nằm ở đâu?", o: ["6 cửa, đều nhau giữa các khả năng", "3 cửa, nhưng rất lệch giữa các khả năng", "18 cửa, quá nhiều cho một game nhỏ như vậy", "1 cửa, nên cần thêm nhiều khả năng"], a: 1, e: "18 ÷ 6 = 3, nhưng nhảy đôi chỉ mở 1 cửa còn móc dây mở 8. Nhảy đôi gần như là chìa khoá đội lốt; nên thêm lối cho nó." },
      { q: "Cửa chặn nào cũng là cửa đá xám giống nhau gây ra chuyện gì?", o: ["Bản đồ trông gọn gàng và dễ đọc hơn", "Người chơi tiết kiệm thời gian khám phá", "Người chơi không biết mình thiếu gì", "Game chạy nhẹ hơn vì ít hình vẽ"], a: 2, e: "Mỗi loại cửa cần một hình riêng (gờ cao, khe thấp, tường nứt) để nhìn là biết cần khả năng nào." },
      { q: "Nhận móc dây trước khi thấy cửa nào cần nó thì mất gì?", o: ["Mất khoảnh khắc nhớ ra chỗ cũ", "Mất bớt độ khó của các trận đánh", "Mất phần cốt truyện của vùng", "Mất bớt thời gian quay lui"], a: 0, e: "Khoá trước, chìa sau: thấy cửa trước thì khả năng mới trả lời một câu hỏi đã treo sẵn, tạo cảm giác “à, giờ mình qua được”." },
      { q: "Quay lui 6 phút nên sửa thế nào?", o: ["Thêm thật nhiều quái dọc đường cho vui", "Bỏ hẳn quay lui, mỗi vùng tự đóng lại", "Tăng tốc độ chạy lên gấp ba lần", "Thêm trạm dịch chuyển và đường tắt"], a: 3, e: "Trạm dịch chuyển, đường tắt mở từ trong và khả năng di chuyển nhanh đưa quay lui về dưới khoảng 1–2 phút." },
      { q: "Lên vùng 3 sớm bằng nhảy tường mà lối ra cần móc dây. Đây là lỗi gì?", o: ["Lỗi cân bằng sát thương của quái", "Kẹt vĩnh viễn khi đi sai thứ tự", "Lỗi bản đồ hiện thiếu một phòng", "Lỗi dịch chuyển giữa các vùng"], a: 1, e: "Người chơi vào được nhưng không ra được. Phải thử mọi đường phá thứ tự: thêm lối ra không cần móc dây, hoặc đặt móc dây trong vùng 3." },
      { q: "Màn hình bản đồ nên thêm gì trước tiên?", o: ["Hiện tên của từng phòng nhỏ trên bản đồ", "Bản đồ xoay được ba chiều", "Ảnh minh hoạ cho từng vùng", "Biểu tượng cửa chặn theo khả năng"], a: 3, e: "Đánh dấu cửa chặn theo loại khả năng giúp người chơi biết ngay phải quay về đâu khi có khả năng mới." }
    ]
  };

  G.references = G.references || {};
  G.references.g11 = {
    play: ["Super Metroid (khoá trước chìa sau, dạy bằng hình, phá thứ tự)", "Metroid Dread (bản đồ đánh dấu cửa chặn rõ)", "Castlevania: Symphony of the Night (nhánh nặng nhập vai)", "Hollow Knight (lai soulslike, mua bản đồ, cập nhật ở ghế nghỉ)", "Ori and the Will of the Wisps (thiên về di chuyển)", "Metroid Prime (metroidvania 3D)", "Outer Wilds (khoá bằng hiểu biết)"],
    read: ["The Image of the City – Kevin Lynch (con người nhớ không gian thế nào)", "Puzzle Dependency Charts – Ron Gilbert (sơ đồ phụ thuộc)", "An Architectural Approach to Level Design – Christopher W. Totten (mốc và bố cục)", "Kênh Game Maker's Toolkit – Mark Brown (loạt video phân tích bản đồ metroidvania)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    I.g11 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.loewenstein94, S.zeigarnik, S.lynch, S.kivetz06, S.gilbertCharts, S.totten, S.gmtk].filter(Boolean),
      note: "Số khả năng, cửa chặn, phòng và thời gian quay lui trong ví dụ là số minh hoạ (đã tính lại). Mốc 4–6 lối mỗi khả năng, quay lui dưới 1–2 phút và kẹt quá 10–15 phút là khoảng kinh nghiệm thường dùng, không phải chuẩn cố định."
    };
  }
})();
