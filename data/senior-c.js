// Giai đoạn 6 (Lên senior), phần C: thị trường và trang Steam (s07), định giá và lần trả tiền đầu (s08),
// bản địa hoá, xếp hạng độ tuổi và pháp lý (s09), tư duy senior (s10).
// Gồm bài học, thực hành, gợi ý từng ô, đọc thêm và nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.lessons = G.lessons || [];

  G.lessons.push(
  /* ───────────────────────── s07 ───────────────────────── */
  {
    id: "s07", tier: 5, time: "50 phút",
    title: "Thị trường, định vị và trang Steam",
    summary: "Game hay mà không ai biết thì như chưa ra đời. Bài này dạy cách đọc thị trường bằng tín hiệu công khai, tìm điểm cuốn hút, viết câu định vị và dựng trang Steam khiến người lạ bấm “Thêm vào danh sách mong muốn”.",
    goals: [
      "Chọn 5 game so sánh và ước lượng thị trường bằng tín hiệu công khai, biết giới hạn của cách ước lượng",
      "Viết điểm cuốn hút và câu định vị cho game của mình",
      "Mổ xẻ trang Steam theo thứ tự người xem lướt qua: ảnh bìa, mô tả ngắn, vài giây đầu trailer, thẻ",
      "Lên kế hoạch danh sách mong muốn, bản chơi thử và lễ hội game"
    ],
    body: `
<h3>Vì sao designer phải hiểu thị trường?</h3>
<p>Ở studio nhỏ, quyết định “làm game gì” thường được chốt trước khi có bộ phận marketing. Người đề xuất ý tưởng (thường là designer) phải trả lời được: <b>ai sẽ mua, họ đang chơi gì, và vì sao họ đổi sang game mình</b>. Senior không cần là chuyên gia marketing, nhưng phải biết đọc tín hiệu thị trường đủ để không đặt cả đội vào một ý tưởng không có người mua.</p>
<p>Lưu ý quan trọng: các con số và “quy tắc” trong bài là <b>kinh nghiệm thực hành của người làm indie</b>, không phải định luật. Thị trường, thuật toán và luật của cửa hàng thay đổi liên tục; mỗi con số đều cần kiểm tra lại vào lúc bạn dùng.</p>

<h3>Bước 1: chọn game so sánh (comparable games)</h3>
<p>Game so sánh là những game mà <b>chính người chơi mục tiêu của bạn</b> sẽ đặt cạnh game bạn khi quyết định mua. Không phải game bạn thích nhất, cũng không phải game bán chạy nhất thể loại.</p>
<ul>
<li><b>Cùng lời hứa trải nghiệm:</b> cùng cảm giác chính (sợ hãi chậm rãi, đánh nhau nhanh, đố mẹo yên tĩnh).</li>
<li><b>Cùng quy mô:</b> đội vài người thì đừng lấy game AAA ngân sách lớn làm mốc.</li>
<li><b>Ra mắt gần đây:</b> khoảng 2–4 năm trở lại; thị trường cũ không nói nhiều về hôm nay.</li>
<li><b>Có cả game thành công vừa phải và game thất bại.</b> Chỉ nhìn game thắng lớn là thiên lệch người sống sót (survivorship bias): bạn không thấy hàng trăm game giống hệt mà không ai mua.</li>
</ul>

<h3>Bước 2: ước lượng bằng tín hiệu công khai</h3>
<p>Doanh số thật hầu như không công khai. Người làm indie thường ước lượng bằng các tín hiệu nhìn thấy được:</p>
<table><tr><th>Tín hiệu</th><th>Đọc được gì</th><th>Giới hạn</th></tr>
<tr><td>Số lượt đánh giá trên Steam</td><td>Ước lượng số bản bán bằng cách nhân với một hệ số (cách này hay được gọi là “phương pháp Boxleiter”); hệ số người ta dùng dao động khoảng 20–60 tuỳ thể loại, giá, năm</td><td>Sai số rất lớn; game rẻ, game có cộng đồng sôi nổi, game nhiều người chơi Trung Quốc có tỉ lệ viết đánh giá khác nhau</td></tr>
<tr><td>Tỉ lệ đánh giá tích cực</td><td>Người mua có hài lòng với lời hứa không</td><td>Không nói về số lượng</td></tr>
<tr><td>Số người theo dõi trang, người chơi cùng lúc</td><td>Mức quan tâm, độ giữ chân</td><td>Phụ thuộc thể loại (game ngắn ít người chơi cùng lúc)</td></tr>
<tr><td>Thẻ (tags) và mục “Thêm như thế này”</td><td>Steam xếp game vào nhóm nào</td><td>Thuật toán đổi theo thời gian</td></tr>
<tr><td>Video của người phát trực tiếp</td><td>Game có “dễ xem” không, khoảnh khắc nào được cắt clip</td><td>Không quy ra được doanh số</td></tr></table>
<p><b>Độ bão hoà của thể loại:</b> đếm xem trong 1–2 năm gần đây có bao nhiêu game cùng thẻ chính ra mắt, và bao nhiêu trong số đó vượt qua một ngưỡng đánh giá bạn đặt ra (ví dụ 500). Thể loại đông mà ít game vượt ngưỡng nghĩa là cạnh tranh gắt và người chơi kén; thể loại ít game mà nhiều game vượt ngưỡng có thể là khoảng trống, hoặc chỉ là mẫu quá nhỏ để kết luận.</p>

<h3>Bước 3: điểm cuốn hút và câu định vị</h3>
<p><b>Điểm cuốn hút (hook)</b> là thứ khiến người lạ dừng cuộn chuột trong vài giây. Nó phải <b>nhìn thấy được trong một ảnh hoặc một câu</b>. “Cốt truyện sâu sắc” không phải điểm cuốn hút vì không ai thấy nó trong ảnh chụp. “Ngọn đèn lồng là vũ khí duy nhất, nhưng mỗi lần thắp nó lại gọi thứ trong bóng tối tới gần” thì có.</p>
<p>Kiểm tra điểm cuốn hút bằng 3 câu: <b>Có mới không</b> (khác game so sánh ở điểm cốt lõi)? <b>Có hiểu ngay không</b> (không cần giải thích luật)? <b>Có gắn với vòng lặp chơi không</b> (người chơi làm nó suốt game, không phải một cảnh)?</p>
<p><b>Câu định vị (positioning statement)</b> nói game của bạn đứng ở đâu so với các lựa chọn khác. Mẫu dưới đây phỏng theo mẫu định vị sản phẩm của Geoffrey Moore (Crossing the Chasm):</p>
<pre>Dành cho [người chơi mục tiêu] đang thích [game so sánh],
[tên game] là [thể loại] giúp họ [trải nghiệm chính].
Khác với [lựa chọn quen thuộc], game này [điểm khác biệt cốt lõi].</pre>
<p>Câu định vị là công cụ nội bộ để cả đội quyết định thống nhất (trailer làm gì, cắt tính năng nào), không phải câu quảng cáo đăng lên trang.</p>

<h3>Bước 4: giải phẫu trang Steam</h3>
<p>Người xem lướt trang theo thứ tự gần như cố định. Mỗi lớp chỉ có vài giây để kéo họ sang lớp tiếp theo:</p>
<ol>
<li><b>Ảnh bìa nhỏ (capsule):</b> xuất hiện ở danh sách, kết quả tìm kiếm, mục gợi ý. Thường rất nhỏ, nên phải đọc được tên game và hiểu thể loại chỉ bằng hình. Kích thước và quy định (ví dụ không được chèn chữ khuyến mãi) do trang hướng dẫn Steamworks đặt và đã từng thay đổi.</li>
<li><b>Vài giây đầu trailer hoặc ảnh động:</b> cho thấy <b>người chơi làm gì</b> ngay, không mở bằng logo nhà phát hành dài. Người xem quyết định rất nhanh.</li>
<li><b>Mô tả ngắn:</b> vài câu ngay dưới video, giới hạn số ký tự. Nêu thể loại, điểm cuốn hút, cảm giác. Tránh tính từ rỗng (“tuyệt đẹp”, “đầy cảm xúc”).</li>
<li><b>Ảnh chụp màn hình:</b> 4–5 ảnh đầu được xem nhiều nhất; ảnh đầu tiên nên là khoảnh khắc chơi đặc trưng nhất, có giao diện như thật.</li>
<li><b>Thẻ:</b> nhà phát triển chọn thẻ, người chơi cũng góp thẻ; Steam dùng thẻ để gợi ý game cho đúng người. Thẻ sai làm game hiện trước những người không thích nó, tỉ lệ bấm thấp, và gợi ý càng tệ hơn.</li>
<li><b>Mô tả dài:</b> cho người đã quan tâm; dùng ảnh động ngắn và tiêu đề, không viết khối chữ.</li>
</ol>

<h3>Bước 5: danh sách mong muốn, bản chơi thử, lễ hội</h3>
<ul>
<li><b>Danh sách mong muốn (wishlist):</b> khi game ra mắt hoặc giảm giá, Steam gửi thông báo cho người đã thêm game. Vì vậy có trang sớm (thường nhiều tháng trước ngày ra mắt) để tích luỹ là thực hành phổ biến.</li>
<li><b>Bản chơi thử (demo):</b> ngắn, chứa điểm cuốn hút trong vài phút đầu, kết thúc ở chỗ người chơi muốn chơi tiếp, và có nút thêm vào danh sách mong muốn ở cuối.</li>
<li><b>Lễ hội (festival):</b> Steam Next Fest diễn ra vài lần mỗi năm, cho game sắp ra mắt đăng bản chơi thử; ngoài ra có nhiều lễ hội theo chủ đề (kinh dị, giải đố…). Điều kiện tham gia thay đổi, cần đọc lại trang Steamworks.</li>
</ul>

<div class="deep">
<h3>Vì sao người lạ dừng lại và bấm: góc nhìn tâm lý</h3>
<p><b>Bằng chứng xã hội (social proof).</b> Cialdini (Influence, 1984) mô tả việc người ta dựa vào hành vi của người khác khi không chắc chắn. Số đánh giá, nhãn “Rất tích cực”, streamer đang chơi đều là bằng chứng xã hội. Đó là lý do game mới khó cất cánh: chưa có ai đi trước. Bản chơi thử và lễ hội giúp tạo những người “đi trước” đầu tiên.</p>
<p><b>Quá nhiều lựa chọn.</b> Khi mỗi ngày có rất nhiều game mới, người xem không so sánh kỹ mà dùng lối tắt: ảnh bìa có giống thứ mình thích không, thẻ có quen không. Trang của bạn đang cạnh tranh để <b>được nhận ra đúng thể loại trong một cái liếc</b>, chưa phải để được đánh giá.</p>
<p><b>Quen mặt dễ có cảm tình.</b> Hiệu ứng tiếp xúc nhiều lần (mere exposure; Zajonc, 1968): thứ ta thấy nhiều lần dễ được ưa hơn. Một lý do vì sao gặp lại game ở lễ hội, trong video, trong thông báo giảm giá làm người ta dễ mua hơn lần thấy đầu tiên.</p>
<div class="case"><b>Case study: Vampire Survivors</b><p>Game ra bản truy cập sớm cuối năm 2021 với giá rất thấp, hình pixel đơn giản. Điểm cuốn hút hiểu được trong một clip vài giây: nhân vật chỉ việc đi, vũ khí tự bắn, màn hình dần ngập quái và hiệu ứng. Nó “dễ xem” với người phát trực tiếp, và sau khi nhiều streamer chơi, game lan rộng rất nhanh. Bài học: điểm cuốn hút gắn với vòng lặp chơi, nhìn thấy ngay trên màn hình, và giá thấp hạ rào cản thử. Đây là kết quả hiếm, không phải công thức chắc thắng.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Game hay tự khắc bán được.”</b> Chất lượng là điều kiện cần. Người chưa thấy game thì không thể biết nó hay.</li>
<li><b>“Thể loại đông người chơi là thị trường tốt.”</b> Đông người chơi thường cũng đông game. Câu hỏi đúng là: người chơi thể loại này còn thiếu điều gì mà game của bạn đưa ra được?</li>
<li><b>“Hệ số đánh giá cho ra doanh số chính xác.”</b> Đó là ước lượng thô để so sánh tương đối. Dùng một khoảng (thấp, vừa, cao), không dùng một con số.</li>
<li><b>“Làm trang Steam lúc gần xong.”</b> Khi đó đã muộn để tích luỹ danh sách mong muốn và để thử nghiệm ảnh bìa, điểm cuốn hút.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Khác biệt và dễ hiểu:</b> càng mới lạ càng nổi bật, nhưng nếu người xem không nhận ra thể loại thì họ lướt qua. Thường nên “quen ở khung, mới ở một điểm”.</li>
<li><b>Ra mắt trang sớm và chất lượng hình:</b> trang sớm tích luỹ được lâu hơn, nhưng hình chưa đẹp có thể tạo ấn tượng đầu kém. Có thể ra trang sớm với ít ảnh nhưng ảnh nào cũng đại diện đúng.</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: bản đọc thị trường một trang</h3>
<ol>
<li>Viết lời hứa trải nghiệm của game trong một câu.</li>
<li>Chọn 5–10 game so sánh theo 4 tiêu chí ở trên; ghi giá, số đánh giá, tỉ lệ tích cực, năm ra mắt, thẻ chính.</li>
<li>Tính khoảng ước lượng (thấp, vừa, cao) và so với ngân sách làm game để biết cần bán bao nhiêu bản mới hoà vốn.</li>
<li>Viết điểm cuốn hút, kiểm tra bằng 3 câu hỏi; viết câu định vị.</li>
<li>Phác ảnh bìa nhỏ và mô tả ngắn; đưa cho 5 người lạ xem 5 giây rồi hỏi: “Đây là game gì? Bạn sẽ làm gì trong game?”.</li>
<li>Lên lịch: ngày ra trang, lễ hội tham gia, ngày có bản chơi thử, ngày ra mắt.</li>
</ol>
<h3>Ví dụ làm mẫu: “Đèn Lồng Đáy Giếng”</h3>
<p>Game giả định: giải đố kinh dị góc nhìn thứ nhất, chơi khoảng 5 giờ, đội 3 người, làm 18 tháng. Điểm cuốn hút: <b>đèn lồng là cách duy nhất để thấy đường và giải đố, nhưng ánh sáng gọi “thứ dưới giếng” tới gần</b>. Năm game so sánh dưới đây là game <b>giả định</b> để minh hoạ cách tính:</p>
<table><tr><th>Game so sánh</th><th>Giá</th><th>Số đánh giá</th><th>Ghi chú</th></tr>
<tr><td>A</td><td>12 USD</td><td>800</td><td>Cùng cảm giác, cùng quy mô</td></tr>
<tr><td>B</td><td>15 USD</td><td>2.400</td><td>Có streamer lớn chơi</td></tr>
<tr><td>C</td><td>10 USD</td><td>150</td><td>Trang Steam yếu</td></tr>
<tr><td>D</td><td>20 USD</td><td>5.000</td><td>Thắng lớn, coi là ngoại lệ</td></tr>
<tr><td>E</td><td>14 USD</td><td>600</td><td>Ra cùng tuần với game lớn</td></tr></table>
<p>Xếp số đánh giá: 150, 600, 800, 2.400, 5.000. Trung vị là 800. Bỏ D khi chọn kịch bản “cao” vì là ngoại lệ, lấy C làm “thấp”, A làm “vừa”, B làm “cao”. Dùng hệ số 40 (giữa khoảng 20–60):</p>
<table><tr><th>Kịch bản</th><th>Đánh giá</th><th>Bản bán (× 40)</th><th>Thu về (× 5,88 USD)</th></tr>
<tr><td>Thấp</td><td>150</td><td>6.000</td><td>35.280 USD</td></tr>
<tr><td>Vừa</td><td>800</td><td>32.000</td><td>188.160 USD</td></tr>
<tr><td>Cao</td><td>2.400</td><td>96.000</td><td>564.480 USD</td></tr></table>
<p>Vì sao 5,88 USD mỗi bản: giá niêm yết 14 USD, giả định giá bán trung bình chỉ còn 60% sau giảm giá theo mùa và giá theo vùng → 8,40 USD; cửa hàng giữ 30% → 8,40 × 0,7 = 5,88 USD. Chưa trừ thuế và hoàn tiền.</p>
<p><b>Hoà vốn:</b> 3 người × 18 tháng × 1.500 USD/tháng = 81.000 USD. 81.000 ÷ 5,88 ≈ 13.776 bản, tức khoảng 344 đánh giá theo hệ số 40. Kết luận cho đội: cần làm tốt hơn C rõ rệt; mức “vừa” đủ sống. Hai điều C thiếu (trang Steam yếu) và E gặp (trùng tuần với game lớn) là hai rủi ro đội kiểm soát được.</p>
<p><b>Câu định vị:</b> “Dành cho người thích giải đố kinh dị chậm rãi như A và B, Đèn Lồng Đáy Giếng là game giải đố kinh dị nơi ánh sáng vừa là công cụ vừa là mối nguy. Khác với game kinh dị chạy trốn quen thuộc, mỗi câu đố buộc bạn chọn: thấy rõ hơn hay an toàn hơn.”</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Chọn game so sánh toàn là game thắng lớn.</li>
<li>Ảnh bìa đẹp nhưng nhìn nhỏ thì không đọc được tên, không đoán được thể loại.</li>
<li>Trailer mở bằng 20 giây cảnh mây và logo.</li>
<li>Thẻ chọn theo mong muốn (“nhập vai”, “thế giới mở”) thay vì theo thứ người chơi thật sự làm.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có 5–10 game so sánh, có cả game thành công vừa và thất bại</li><li>Ước lượng là một khoảng, ghi rõ hệ số và giả định</li><li>Biết số bản cần bán để hoà vốn</li><li>Điểm cuốn hút qua được 3 câu hỏi; có câu định vị</li><li>5 người lạ xem ảnh bìa 5 giây nói đúng thể loại</li><li>Có lịch ra trang, bản chơi thử, lễ hội</li></ul>
</div>`,
    takeaways: [
      "Game so sánh là game người chơi mục tiêu đặt cạnh game bạn, có cả game thành công vừa và thất bại",
      "Ước lượng từ số đánh giá chỉ là một khoảng thô; luôn ghi hệ số và giả định",
      "Điểm cuốn hút phải nhìn thấy được trong một ảnh hoặc một câu và gắn với vòng lặp chơi",
      "Trang Steam được đọc theo lớp: ảnh bìa, vài giây đầu video, mô tả ngắn, ảnh, thẻ"
    ],
    exercise: "Chọn 5 game so sánh cho game của bạn, lập bảng giá và số đánh giá, tính khoảng ước lượng thấp/vừa/cao và số bản cần để hoà vốn. Viết điểm cuốn hút, câu định vị, mô tả ngắn và phác ảnh bìa; thử với 5 người trong 5 giây.",
    quiz: [
      { q: "Một game có 1.000 đánh giá trên Steam. Dùng khoảng hệ số 20–60, ước lượng số bản bán là bao nhiêu?", o: ["Đúng 40.000 bản, không hơn không kém", "Khoảng 20.000 đến 60.000 bản", "Khoảng 1.000 đến 6.000 bản", "Khoảng 200.000 bản trở lên"], a: 1, e: "1.000 × 20 = 20.000; 1.000 × 60 = 60.000. Đây là khoảng thô, không phải con số chính xác." },
      { q: "Vì sao chỉ chọn game thắng lớn làm game so sánh là sai?", o: ["Vì game lớn thường có giá bán đắt hơn hẳn game nhỏ", "Vì Steam cấm so sánh như vậy", "Vì game lớn ra mắt quá lâu rồi", "Vì bỏ qua game giống thế mà không bán được"], a: 3, e: "Đó là thiên lệch người sống sót: chỉ nhìn kẻ thắng thì đánh giá quá cao cơ hội." },
      { q: "Điều nào là điểm cuốn hút tốt cho trang Steam?", o: ["Cốt truyện sâu sắc, nhiều tầng ý nghĩa cho người chơi suy ngẫm", "Đồ hoạ tuyệt đẹp và âm nhạc hay", "Ánh sáng giúp thấy đường nhưng gọi quái tới gần", "Hơn 40 giờ chơi và nhiều kết thúc"], a: 2, e: "Điểm cuốn hút tốt nhìn thấy được, hiểu ngay và gắn với vòng lặp chơi." },
      { q: "Câu định vị chủ yếu dùng để làm gì?", o: ["Giúp cả đội thống nhất các quyết định", "Đăng nguyên văn làm mô tả ngắn trên trang Steam", "Gửi cho cơ quan xếp hạng độ tuổi", "Thay cho tài liệu thiết kế game"], a: 0, e: "Câu định vị là công cụ nội bộ: trailer làm gì, cắt tính năng nào đều đối chiếu với nó." },
      { q: "Theo phần đào sâu, vì sao game mới khó cất cánh dù chất lượng tốt?", o: ["Vì Steam ưu tiên game của các hãng lớn hơn game nhỏ", "Vì người chơi chỉ mua game giảm giá", "Vì chưa có bằng chứng xã hội như đánh giá", "Vì thuật toán chặn game dưới 10 USD"], a: 2, e: "Người xem dựa vào hành vi người khác khi không chắc; bản chơi thử và lễ hội tạo những người đi trước đầu tiên." }
    ]
  },

  /* ───────────────────────── s08 ───────────────────────── */
  {
    id: "s08", tier: 5, time: "50 phút",
    title: "Định giá và lần trả tiền đầu tiên",
    summary: "Giá là một phần của thiết kế: nó nói game đáng bao nhiêu và quyết định ai dám thử. Bài này dạy định giá game bán một lần, thiết kế lần trả tiền đầu tiên trong game miễn phí một cách minh bạch, và giữ niềm tin của người chơi.",
    goals: [
      "Định giá game bán một lần từ game so sánh, giá theo vùng, giảm giá ra mắt và gói",
      "Tính doanh thu thực nhận sau giảm giá, giá vùng, hoàn tiền và phần cửa hàng",
      "Thiết kế gói mua lần đầu trong game miễn phí rõ ràng, không thao túng",
      "Nhận ra các kỹ thuật bán hàng gây mất niềm tin và rủi ro đạo đức"
    ],
    body: `
<h3>Giá là thiết kế</h3>
<p>Giá không chỉ là con số marketing chọn vào phút chót. Nó là <b>lời hứa về giá trị</b>: người chơi so giá với thời lượng, độ hoàn thiện, game so sánh, rồi đặt kỳ vọng. Game 5 giờ bán giá game 40 giờ sẽ nhận đánh giá “ngắn quá so với giá”, dù 5 giờ đó rất hay. Senior designer tham gia quyết định giá vì nó ảnh hưởng tới phạm vi nội dung, độ dài, và cảm nhận công bằng.</p>
<p>Mọi quy tắc trong bài là thực hành phổ biến, không phải luật. Chính sách cửa hàng, phần phí và luật bảo vệ người tiêu dùng thay đổi theo thời gian và quốc gia; hãy đọc lại trang chính thức trước khi dùng.</p>

<h3>Game bán một lần (premium)</h3>
<ul>
<li><b>Bắt đầu từ game so sánh:</b> đặt giá trong khoảng giá của 5–10 game mà người chơi mục tiêu sẽ đặt cạnh. Cao hơn hẳn thì cần lý do nhìn thấy được; thấp hơn hẳn có thể bị hiểu là chất lượng kém.</li>
<li><b>Giá theo vùng (regional pricing):</b> Steam có bảng giá gợi ý cho từng loại tiền dựa trên mức sống. Giá vùng hợp lý giúp người chơi ở nước thu nhập thấp mua được, nhưng cũng làm giá bán trung bình thấp hơn giá niêm yết.</li>
<li><b>Giảm giá ra mắt:</b> nhiều game giảm khoảng 10–20% trong tuần đầu để thưởng người đã chờ. Giảm quá sâu ngay từ đầu dạy người chơi “chờ thêm sẽ rẻ hơn”.</li>
<li><b>Giảm giá theo mùa:</b> phần lớn doanh thu dài hạn của nhiều game đến từ các đợt giảm giá. Lên lịch để giá giảm từ từ, không lao dốc.</li>
<li><b>Gói (bundle):</b> bán chung với game cùng đội hoặc game bạn bè cùng thể loại; người đã có một game được giảm thêm phần còn lại.</li>
<li><b>Phần cửa hàng:</b> Steam giữ 30% và giảm dần ở các mốc doanh thu rất lớn; chính sách các cửa hàng khác nhau và có thể đổi.</li>
<li><b>Hoàn tiền:</b> Steam cho hoàn tiền theo yêu cầu trong thời hạn và số giờ chơi nhất định (hiện là trong 14 ngày và dưới 2 giờ chơi). Game quá ngắn hoặc phần đầu không giữ được người chơi sẽ chịu tỉ lệ hoàn tiền cao hơn.</li>
</ul>

<h3>Game miễn phí (F2P): lần trả tiền đầu tiên</h3>
<p>Trong game miễn phí có mua trong game, khoảnh khắc quan trọng nhất về kinh doanh thường là <b>lần trả tiền đầu tiên</b>: chuyển một người chơi từ “chưa bao giờ trả” thành “đã trả một lần”. Người đã trả một lần dễ trả lần nữa hơn nhiều. Vì thế nhiều game thiết kế một <b>gói người mới (starter pack)</b>: giá thấp, giá trị rõ, chỉ mua được một lần.</p>
<table><tr><th>Yếu tố</th><th>Làm có trách nhiệm</th><th>Làm thao túng</th></tr>
<tr><td>Giá trị</td><td>Liệt kê rõ món gì, bao nhiêu, dùng để làm gì</td><td>Ghi “giá trị 1000%” so với một mức giá không bao giờ có</td></tr>
<tr><td>Thời điểm</td><td>Mời sau khi người chơi đã hiểu game và thích nó</td><td>Bật lên ngay lúc vừa thua, lúc đang bực</td></tr>
<tr><td>Thời hạn</td><td>Thời hạn thật, báo trước, nói rõ sẽ có lại hay không</td><td>Đồng hồ đếm ngược giả, hết lại hiện</td></tr>
<tr><td>Giá tiền</td><td>Hiện giá bằng tiền thật</td><td>Đổi qua nhiều lớp tiền ảo để người chơi không biết mình tiêu bao nhiêu</td></tr>
<tr><td>Người mua</td><td>Có giới hạn chi tiêu, chú ý người chơi nhỏ tuổi</td><td>Nhắm vào người chi nhiều bất thường</td></tr></table>
<p><b>Mỏ neo giá (anchoring)</b>: người ta đánh giá một giá bằng cách so với con số đầu tiên họ thấy. Đặt gói lớn bên cạnh gói vừa làm gói vừa trông hợp lý. Dùng có trách nhiệm nghĩa là <b>mọi mức giá đem so đều là thật</b> và gói nào cũng đáng tiền khi đứng một mình.</p>

<h3>Niềm tin là tài sản dài hạn</h3>
<p>Người chơi nhớ cảm giác bị lừa lâu hơn nhiều so với cảm giác được giảm giá. Một lần làm mất niềm tin (hứa mà không làm, bán thứ phá cân bằng, đổi luật sau khi người chơi đã trả tiền) có thể kéo theo đánh giá xấu, hoàn tiền hàng loạt và mất cộng đồng. Một số nước đã có quy định riêng về hộp quà ngẫu nhiên (loot box) và cách hiện tỉ lệ; xem thêm bài bản địa hoá và pháp lý.</p>

<div class="deep">
<h3>Vì sao giá được cảm nhận như vậy: góc nhìn tâm lý</h3>
<p><b>Mỏ neo.</b> Tversky và Kahneman (1974) cho thấy con số đưa ra trước kéo ước lượng về phía nó, kể cả khi con số đó tình cờ. Trong cửa hàng, gói đầu tiên người chơi thấy trở thành mốc so sánh cho mọi gói sau.</p>
<p><b>Phương án mồi (decoy).</b> Huber, Payne và Puto (1982) cho thấy thêm một phương án kém hơn rõ rệt có thể làm một phương án khác trông hấp dẫn hơn. Đây là ranh giới mỏng: dùng để làm rõ gói nào đáng giá thì được; tạo gói vô lý chỉ để đẩy người chơi sang gói đắt là thao túng.</p>
<p><b>Kế toán trong đầu (mental accounting).</b> Thaler (1985) mô tả việc người ta chia tiền vào các “tài khoản” trong đầu. Tiền ảo trong game tạo một tài khoản riêng, làm người chơi bớt cảm giác đang tiêu tiền thật. Prelec và Loewenstein (1998) gọi đó là giảm “nỗi đau khi trả tiền”. Hiểu cơ chế này để <b>tránh lạm dụng</b>: luôn cho người chơi thấy giá tiền thật.</p>
<p><b>Né mất mát.</b> Mất đau hơn được (Kahneman và Tversky, 1979). “Ưu đãi sắp hết” chạm vào nỗi sợ bỏ lỡ; dùng thời hạn giả là khai thác nỗi sợ này.</p>
<div class="case"><b>Case study: Star Wars Battlefront II (2017)</b><p>Trước khi ra mắt, người chơi phản đối mạnh việc tiến trình và sức mạnh gắn với hộp quà ngẫu nhiên có thể mua bằng tiền thật, và việc mở khoá nhân vật nổi tiếng cần rất nhiều thời gian chơi. EA tạm gỡ mua bằng tiền thật ngay trước khi ra mắt rồi về sau làm lại hệ thống tiến trình. Cuối năm 2017, cơ quan quản lý cờ bạc của Bỉ mở cuộc điều tra hộp quà ngẫu nhiên bắt đầu từ chính game này. Bài học: khi thứ bán ra ảnh hưởng thẳng tới sức mạnh và cảm giác công bằng, phản ứng của người chơi có thể lớn hơn mọi doanh thu dự tính.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Giá thấp luôn bán được nhiều hơn.”</b> Giá thấp hạ rào cản thử, nhưng cũng có thể bị hiểu là game kém, và để lại ít chỗ cho giảm giá về sau.</li>
<li><b>“Gói người mới là để kiếm tiền.”</b> Doanh thu từ gói đó thường nhỏ; giá trị của nó là biến người chơi thành người đã trả một lần.</li>
<li><b>“Người chơi không đọc điều khoản nên không sao.”</b> Cửa hàng, cơ quan bảo vệ người tiêu dùng và cộng đồng đều đọc.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Doanh thu hôm nay và niềm tin ngày mai:</b> mỗi kỹ thuật bán hàng đều nên qua câu hỏi “nếu người chơi hiểu rõ cách nó hoạt động, họ có thấy bị lừa không?”.</li>
<li><b>Nhiều người trả ít và ít người trả nhiều:</b> gói rẻ làm nhiều người trả lần đầu hơn nhưng mỗi người trả ít hơn (xem ví dụ dưới).</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: đề xuất giá có số liệu</h3>
<ol>
<li>Lập bảng giá của game so sánh; ghi thời lượng chơi, độ hoàn thiện, điểm đánh giá.</li>
<li>Đề xuất giá niêm yết và lý do bằng một câu nhìn từ phía người chơi.</li>
<li>Lên kế hoạch giảm giá năm đầu: ra mắt, các đợt theo mùa, gói.</li>
<li>Tính doanh thu thực nhận với giả định ghi rõ; làm thêm một kịch bản xấu.</li>
<li>Với game miễn phí: viết gói người mới, thời điểm mời, và chạy qua bảng “có trách nhiệm / thao túng”.</li>
</ol>
<h3>Ví dụ làm mẫu 1: “Đèn Lồng Đáy Giếng” bán 15 USD</h3>
<p>Giả định năm đầu bán 20.000 bản (số minh hoạ):</p>
<table><tr><th>Nhóm</th><th>Bản</th><th>Giá</th><th>Doanh thu</th></tr>
<tr><td>Tuần ra mắt, giảm 15%</td><td>6.000</td><td>12,75 USD</td><td>76.500 USD</td></tr>
<tr><td>Giá gốc</td><td>8.000</td><td>15,00 USD</td><td>120.000 USD</td></tr>
<tr><td>Đợt giảm theo mùa, giảm 40%</td><td>6.000</td><td>9,00 USD</td><td>54.000 USD</td></tr>
<tr><td><b>Cộng</b></td><td>20.000</td><td>TB 12,525 USD</td><td>250.500 USD</td></tr></table>
<p>Tiếp theo, giả định 35% số bản bán ở vùng có giá bằng khoảng một nửa giá Mỹ: hệ số 0,65 × 1 + 0,35 × 0,5 = 0,825 → 250.500 × 0,825 = 206.662,5 USD. Hoàn tiền 5% → × 0,95 ≈ 196.329 USD. Cửa hàng giữ 30% → × 0,7 ≈ 137.431 USD. Mỗi bản thực nhận trung bình ≈ 6,87 USD, chưa trừ thuế, chưa chia cho nhà phát hành (nếu có). Đem so với giá niêm yết 15 USD, đội hiểu vì sao không thể lấy “giá × số bản” để lập ngân sách.</p>
<h3>Ví dụ làm mẫu 2: hai phương án gói người mới</h3>
<p>Game giả định: ARPG di động miễn phí “Kiếm Gió”. Mỗi ngày 4.500 người chơi xong chương 1 và được mời mua gói (số minh hoạ). Giả định 35% người đã trả lần đầu sẽ mua tiếp trong 30 ngày, trung bình 6 USD.</p>
<table><tr><th></th><th>Gói A: 1,99 USD</th><th>Gói B: 4,99 USD</th></tr>
<tr><td>Tỉ lệ mua</td><td>4% → 180 người</td><td>2% → 90 người</td></tr>
<tr><td>Doanh thu gói</td><td>180 × 1,99 = 358,20 USD</td><td>90 × 4,99 = 449,10 USD</td></tr>
<tr><td>Mua tiếp trong 30 ngày</td><td>180 × 0,35 × 6 = 378 USD</td><td>90 × 0,35 × 6 = 189 USD</td></tr>
<tr><td>Cộng</td><td>736,20 USD</td><td>638,10 USD</td></tr></table>
<p>Gói B thắng nếu chỉ nhìn doanh thu gói; gói A thắng khi tính cả lần mua sau vì tạo gấp đôi số người đã trả. Đây là số đơn giản hoá: thực tế tỉ lệ mua tiếp có thể khác giữa hai nhóm, nên cần thử nghiệm A/B thật. Cả hai gói đều liệt kê rõ nội dung, hiện giá tiền thật, chỉ mời sau khi xong chương 1 chứ không lúc vừa thua.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Lấy giá niêm yết nhân số bản để lập ngân sách.</li>
<li>Giảm giá 50% ngay tháng đầu, làm người chơi học cách chờ.</li>
<li>Gói “giá trị gốc” ghi một con số chưa bao giờ bán.</li>
<li>Mời mua ngay sau khi thua hoặc khi người chơi chưa hiểu game.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Giá đặt cạnh 5–10 game so sánh, có lý do nhìn từ người chơi</li><li>Có kế hoạch giảm giá năm đầu</li><li>Doanh thu thực nhận tính đủ giảm giá, giá vùng, hoàn tiền, phần cửa hàng</li><li>Gói mua lần đầu qua được bảng có trách nhiệm / thao túng</li><li>Giá luôn hiện bằng tiền thật; mọi mức giá đem so đều là thật</li><li>Đã đọc lại chính sách hiện hành của cửa hàng</li></ul>
</div>`,
    takeaways: [
      "Giá là lời hứa về giá trị; đặt nó cạnh game so sánh và thời lượng chơi",
      "Doanh thu thực nhận thấp hơn nhiều so với giá niêm yết nhân số bản",
      "Giá trị của gói người mới là tạo người đã trả một lần, không phải doanh thu của gói",
      "Mọi kỹ thuật bán hàng phải qua câu hỏi: hiểu rõ rồi người chơi có thấy bị lừa không?"
    ],
    exercise: "Với game của bạn: lập bảng giá 5 game so sánh, đề xuất giá và kế hoạch giảm giá năm đầu, tính doanh thu thực nhận. Nếu là game miễn phí: thiết kế gói người mới và kiểm tra bằng bảng có trách nhiệm / thao túng.",
    quiz: [
      { q: "Game giá 20 USD, hoàn tiền 10%, cửa hàng giữ 30%. Mỗi bản thực nhận khoảng bao nhiêu (bỏ qua thuế, giá vùng)?", o: ["14,00 USD", "18,00 USD", "12,60 USD", "11,00 USD"], a: 2, e: "20 × 0,9 = 18; 18 × 0,7 = 12,60 USD." },
      { q: "Vì sao gói người mới thường có giá thấp?", o: ["Để biến người chưa từng trả thành người đã trả", "Để bù cho chi phí máy chủ trong những tuần đầu ra mắt", "Vì cửa hàng bắt buộc có một gói thật rẻ", "Để người chơi không bao giờ phải mua thêm"], a: 0, e: "Người đã trả một lần dễ trả tiếp; doanh thu của bản thân gói thường nhỏ." },
      { q: "Cách dùng mỏ neo giá nào là có trách nhiệm?", o: ["Ghi giá gốc cao chưa từng bán rồi gạch đi cho người chơi thấy", "Đổi qua ba loại tiền ảo trước khi hiện giá", "Đếm ngược thời gian rồi lặp lại ưu đãi", "Đặt gói lớn có thật cạnh gói vừa, gói nào cũng đáng"], a: 3, e: "Mọi mức giá đem so phải là thật, và mỗi gói đáng tiền khi đứng một mình." },
      { q: "Giảm giá 50% ngay tháng đầu sau ra mắt dễ gây ra điều gì?", o: ["Tăng điểm đánh giá trên cửa hàng", "Người chơi học cách chờ giảm giá", "Cửa hàng giảm phần phí cho nhà làm game ở đợt sau", "Tỉ lệ hoàn tiền tăng lên rất mạnh"], a: 1, e: "Giảm quá sâu, quá sớm làm giá gốc mất ý nghĩa; nên giảm từ từ theo lịch." },
      { q: "Theo phần đào sâu, tiền ảo trong game làm người chơi cảm nhận gì?", o: ["Bớt cảm giác đang tiêu tiền thật", "Thấy game đắt hơn so với giá trị thực tế của nó", "Tin tưởng nhà làm game nhiều hơn", "Muốn hoàn tiền nhiều hơn"], a: 0, e: "Kế toán trong đầu và nỗi đau khi trả tiền: tiền ảo tạo tài khoản riêng. Vì vậy cần luôn hiện giá tiền thật." }
    ]
  },

  /* ───────────────────────── s09 ───────────────────────── */
  {
    id: "s09", tier: 5, time: "50 phút",
    title: "Bản địa hoá, xếp hạng độ tuổi và pháp lý",
    summary: "Đưa game tới người chơi ở nước khác không chỉ là dịch chữ. Bài này dạy quy trình bản địa hoá từ ngày đầu, cách các hệ thống xếp hạng độ tuổi hoạt động, và những vùng pháp lý designer phải biết để không vô tình gây rủi ro cho cả dự án.",
    goals: [
      "Thiết kế để bản địa hoá được ngay từ đầu: bảng chuỗi chữ, mã chuỗi, chừa chỗ chữ dài ra, font đủ dấu",
      "Hiểu bản địa hoá văn hoá và tính được ngân sách dịch",
      "Biết ESRB, PEGI, IARC hoạt động ở mức tổng quát và nội dung nào ảnh hưởng tới xếp hạng",
      "Nhận ra các vùng pháp lý cơ bản: hộp quà ngẫu nhiên, sở hữu trí tuệ, giấy phép tài nguyên, dữ liệu cá nhân"
    ],
    body: `
<h3>Bản địa hoá là thiết kế, không phải việc làm sau cùng</h3>
<p><b>Bản địa hoá (localization)</b> là đưa game tới người chơi một ngôn ngữ, một nền văn hoá khác sao cho họ cảm thấy game làm cho mình. Dịch chữ chỉ là một phần. Nếu chữ bị viết thẳng vào code, nút bấm chỉ vừa đúng chữ tiếng Việt, font thiếu dấu, thì việc dịch về sau sẽ đắt gấp nhiều lần. Designer quyết định phần lớn những thứ đó.</p>

<h3>Quy trình bản địa hoá</h3>
<ol>
<li><b>Bảng chuỗi chữ (string table):</b> mọi chữ người chơi thấy nằm trong một bảng riêng, không viết thẳng trong code hay trong ảnh. Mỗi dòng có một <b>mã chuỗi (string ID)</b> cố định, ví dụ <code>ui.menu.start</code>, <code>npc.ba_lai.greet_01</code>.</li>
<li><b>Ghi chú cho người dịch:</b> ai nói, với ai, trong tình huống nào, giới hạn số ký tự, chữ nào là tên riêng không dịch. Thiếu ngữ cảnh là lý do lớn nhất gây dịch sai.</li>
<li><b>Không ghép câu từ mảnh:</b> “Bạn nhận được ” + số + “ ” + tên đồ làm hỏng ngữ pháp ở nhiều ngôn ngữ (thứ tự từ, số nhiều, giống). Dùng cả câu có biến: “Bạn nhận được {so_luong} {ten_do}”.</li>
<li><b>Chừa chỗ chữ dài ra:</b> một quy tắc kinh nghiệm hay dùng là chừa khoảng <b>30%</b> chiều dài so với bản gốc tiếng Anh; chữ ngắn (nút, nhãn) có thể dài ra gấp đôi. Ví dụ “Settings” (8 ký tự) sang tiếng Đức là “Einstellungen” (13 ký tự). Khung chữ nên co giãn hoặc có cách xử lý khi tràn.</li>
<li><b>Font đủ ký tự:</b> tiếng Việt cần dấu chồng (ế, ặ, ữ); kiểm tra font có đủ ký tự và khoảng cách dòng không cắt dấu. Tiếng Trung, Nhật, Hàn cần font riêng rất lớn; tiếng Ả Rập viết từ phải sang trái.</li>
<li><b>Bản địa hoá văn hoá (culturalization):</b> kiểm tra biểu tượng, màu, cử chỉ, con số, lịch sử, tôn giáo, bản đồ có thể gây hiểu lầm hoặc xúc phạm ở thị trường đích.</li>
<li><b>Kiểm thử bản địa hoá (LQA):</b> người bản ngữ chơi bản đã dịch để tìm chữ tràn, sai ngữ cảnh, sai giọng nhân vật.</li>
</ol>

<h3>Xếp hạng độ tuổi</h3>
<table><tr><th>Hệ thống</th><th>Ở đâu</th><th>Cách làm (tổng quát)</th></tr>
<tr><td>ESRB</td><td>Bắc Mỹ</td><td>Phân loại theo nhóm tuổi kèm mô tả nội dung; game bán đĩa thường qua quy trình nộp hồ sơ</td></tr>
<tr><td>PEGI</td><td>Phần lớn châu Âu</td><td>Nhãn tuổi kèm biểu tượng nội dung (bạo lực, ngôn ngữ, sợ hãi, cờ bạc, mua trong game…)</td></tr>
<tr><td>IARC</td><td>Nhiều cửa hàng số</td><td>Nhà làm game trả lời một bảng câu hỏi về nội dung; hệ thống cho ra nhãn tương ứng của nhiều vùng cùng lúc</td></tr></table>
<p>Ngoài ra nhiều nước có hệ thống riêng; Việt Nam có quy định phân loại game trực tuyến theo nhóm tuổi. Điều designer cần nắm: <b>nội dung nào đẩy nhãn tuổi lên</b> (máu me chân thực, bạo lực với người, cảnh tình dục, ma tuý, ngôn ngữ thô, mô phỏng cờ bạc) để quyết định có chủ ý thay vì bị bất ngờ. Với game kinh dị, mức độ máu me và cảnh sợ hãi thường là yếu tố chính. Tiêu chí cụ thể từng hệ thống thay đổi, cần đọc trang chính thức.</p>

<h3>Pháp lý cơ bản designer phải biết</h3>
<ul>
<li><b>Hộp quà ngẫu nhiên (loot box):</b> một số nước đã xếp một số dạng hộp quà ngẫu nhiên vào luật cờ bạc hoặc bắt buộc công bố tỉ lệ; một số cửa hàng (Apple, Google Play) cũng yêu cầu công bố tỉ lệ. Luật ở mỗi nước khác nhau và vẫn đang thay đổi; khi thiết kế cơ chế quay thưởng bằng tiền thật, phải hỏi người phụ trách pháp lý cho từng thị trường.</li>
<li><b>Sở hữu trí tuệ:</b> nhìn chung, ý tưởng và luật chơi khó được bảo hộ, nhưng <b>cách thể hiện</b> (hình, nhạc, chữ, nhân vật, giao diện đặc trưng) thì có. Không sao chép tài sản của game khác, kể cả “chỉ để làm tạm”.</li>
<li><b>Hợp đồng:</b> trong studio, hợp đồng thường quy định công ty sở hữu sản phẩm nhân viên làm ra. Khi thuê người ngoài (hoạ sĩ, nhạc sĩ), hợp đồng phải ghi rõ ai sở hữu, được dùng ở đâu.</li>
<li><b>Giấy phép tài nguyên:</b> mỗi hình, âm thanh, font, nhạc tải về đều có giấy phép. Ví dụ: Creative Commons BY cho dùng thương mại nhưng phải ghi công; loại có NC thì không cho dùng thương mại; nhiều font dùng SIL Open Font License cho phép nhúng vào game. Ghi lại giấy phép của từng tài nguyên vào một bảng.</li>
<li><b>Dữ liệu cá nhân:</b> nếu game thu thập dữ liệu (tài khoản, phân tích hành vi, quảng cáo), có các luật như GDPR (Liên minh châu Âu) và COPPA (Mỹ, liên quan trẻ dưới 13 tuổi). Nguyên tắc chung: chỉ thu thứ cần, nói rõ thu gì, xin đồng ý khi luật yêu cầu, bảo vệ dữ liệu trẻ em đặc biệt cẩn thận.</li>
</ul>
<p>Bài này không phải tư vấn pháp lý. Vai trò của designer là <b>nhận ra rủi ro sớm và hỏi đúng người</b>.</p>

<div class="deep">
<h3>Vì sao bản địa hoá tốt giữ chân người chơi: góc nhìn tâm lý</h3>
<p><b>Dễ đọc thì dễ tin.</b> Nghiên cứu về độ trôi chảy khi xử lý thông tin (processing fluency) cho thấy thông tin dễ đọc, dễ hiểu thường được đánh giá là đúng hơn và dễ chịu hơn. Bản dịch vụng về, chữ tràn, dấu bị cắt làm người chơi liên tục “bị kéo ra khỏi game”, và cảm giác game được làm cẩn thận biến mất.</p>
<p><b>Thuộc về nhóm.</b> Người chơi gắn bó hơn khi thấy văn hoá của mình được tôn trọng: tên, câu đùa, cách xưng hô hợp với ngôn ngữ của họ. Tiếng Việt là ví dụ rõ: chọn “anh/em”, “ta/ngươi” hay “tôi/bạn” cho nhân vật đã là một quyết định thiết kế nhân vật.</p>
<p><b>Tải nhận thức.</b> Câu dài, từ hiếm, câu ghép rối làm người chơi phải gánh thêm việc đọc trong lúc đang chiến đấu hay giải đố. Viết bản gốc đơn giản giúp cả người chơi gốc lẫn người dịch.</p>
<div class="case"><b>Case study: Zero Wing và biểu tượng chữ thập đỏ</b><p>Bản châu Âu của game bắn máy bay Zero Wing (Mega Drive, 1991) có đoạn mở đầu dịch rất vụng; câu “All your base are belong to us” về sau trở thành trò đùa nổi tiếng trên mạng. Tên game được nhớ vì lỗi dịch hơn là vì lối chơi. Một trường hợp khác: biểu tượng chữ thập đỏ được bảo hộ theo Công ước Geneva, nên nhiều game đã đổi biểu tượng hộp cứu thương sang màu hoặc hình khác. Bài học: kiểm tra ngôn ngữ và biểu tượng là một phần của làm game, không phải trang trí.</p></div>
<div class="case"><b>Case study: Tetris Holding kiện Xio Interactive (Mỹ, 2012)</b><p>Xio làm game Mino giống Tetris tới mức hình dạng khối, màu, bảng chơi và cách hiển thị gần như trùng. Toà án Mỹ cho rằng dù luật chơi không được bảo hộ, cách thể hiện cụ thể bị sao chép quá sát nên vi phạm. Bài học: lấy cảm hứng từ cơ chế là bình thường; sao chép “vẻ ngoài và cảm giác” cụ thể thì có rủi ro thật.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Dịch bằng máy rồi sửa sơ là đủ.”</b> Có thể dùng để thử nghiệm nội bộ; bản phát hành cần người dịch và người kiểm thử bản ngữ.</li>
<li><b>“Tài nguyên miễn phí là dùng thoải mái.”</b> Miễn phí không có nghĩa là không có điều kiện (ghi công, không thương mại, không sửa).</li>
<li><b>“Game nhỏ thì không ai để ý luật.”</b> Cửa hàng có thể gỡ game; rủi ro không phụ thuộc quy mô đội.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Số ngôn ngữ và chất lượng:</b> 3 ngôn ngữ làm kỹ thường tốt hơn 10 ngôn ngữ làm vội. Chọn theo dữ liệu người chơi (danh sách mong muốn theo nước, game so sánh).</li>
<li><b>Lồng tiếng và phụ đề:</b> lồng tiếng đắt và khó sửa; phụ đề rẻ hơn, sửa dễ. Game ít thoại có lợi thế lớn khi bản địa hoá.</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: kế hoạch bản địa hoá và rà soát pháp lý một trang</h3>
<ol>
<li>Quy ước mã chuỗi và cấu trúc bảng chuỗi chữ ngay từ bản thử đầu tiên.</li>
<li>Viết hướng dẫn giọng văn: cách xưng hô, mức trang trọng, danh sách tên riêng không dịch.</li>
<li>Chọn ngôn ngữ theo dữ liệu, tính ngân sách dịch và kiểm thử.</li>
<li>Kiểm tra giao diện với chữ dài thêm 30% và với ngôn ngữ dài nhất dự kiến.</li>
<li>Lập bảng nội dung ảnh hưởng nhãn tuổi; chọn nhãn mục tiêu trước khi làm cảnh nặng đô.</li>
<li>Lập bảng giấy phép tài nguyên; đánh dấu cơ chế có tiền thật và dữ liệu cá nhân để hỏi người phụ trách pháp lý.</li>
</ol>
<h3>Ví dụ làm mẫu: “Đèn Lồng Đáy Giếng” ra 5 ngôn ngữ</h3>
<p>Game có khoảng 40.000 chữ (thoại, ghi chép, giao diện). Giả định giá dịch 0,10 USD mỗi chữ (số minh hoạ, giá thật dao động nhiều theo ngôn ngữ và nơi thuê):</p>
<table><tr><th>Hạng mục</th><th>Cách tính</th><th>Chi phí</th></tr>
<tr><td>Dịch 1 ngôn ngữ</td><td>40.000 × 0,10</td><td>4.000 USD</td></tr>
<tr><td>Dịch 5 ngôn ngữ</td><td>4.000 × 5</td><td>20.000 USD</td></tr>
<tr><td>Kiểm thử bản địa hoá (20%)</td><td>20.000 × 0,2</td><td>4.000 USD</td></tr>
<tr><td><b>Cộng</b></td><td></td><td>24.000 USD</td></tr></table>
<p>Đội nhận ra 24.000 USD là gần 30% ngân sách 81.000 USD. Quyết định: giảm chữ bằng cách kể nhiều hơn qua hình và âm thanh (40.000 → 28.000 chữ, chi phí còn 28.000 × 0,10 × 5 × 1,2 = 16.800 USD), và ra mắt 3 ngôn ngữ trước, thêm 2 sau khi có doanh thu.</p>
<p><b>Giao diện:</b> nút “Tiếp tục” được thiết kế cho bản gốc tiếng Anh “Continue” (8 ký tự); chừa 30% → 8 × 1,3 ≈ 10 ký tự; bản Đức “Fortsetzen” có 10 ký tự, vừa. Nhãn “Settings” → “Einstellungen” 13 ký tự, vượt, nên khung nhãn được đổi sang co giãn theo chữ.</p>
<p><b>Nhãn tuổi:</b> mục tiêu nhãn dành cho thiếu niên lớn; vì vậy cảnh “thứ dưới giếng” bắt người dùng bóng và âm thanh, không thể hiện máu me chân thực. Đây là quyết định thiết kế ghi vào tài liệu, không phải cắt bỏ phút chót.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Chữ viết thẳng trong ảnh giao diện, phải vẽ lại cho từng ngôn ngữ.</li>
<li>Ghép câu từ mảnh, sai ngữ pháp ở ngôn ngữ khác.</li>
<li>Font đẹp nhưng thiếu dấu tiếng Việt, phát hiện khi đã ghép xong giao diện.</li>
<li>Dùng nhạc, hình “tạm” tải trên mạng rồi quên thay trước khi phát hành.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mọi chữ nằm trong bảng chuỗi có mã, có ghi chú ngữ cảnh</li><li>Không ghép câu từ mảnh</li><li>Giao diện chịu được chữ dài thêm 30%; font đủ ký tự</li><li>Có ngân sách dịch và kiểm thử bản ngữ</li><li>Biết nhãn tuổi mục tiêu và nội dung ảnh hưởng tới nó</li><li>Có bảng giấy phép tài nguyên; đã hỏi pháp lý về cơ chế tiền thật và dữ liệu</li></ul>
</div>`,
    takeaways: [
      "Bản địa hoá bắt đầu từ ngày đầu: bảng chuỗi, mã chuỗi, không ghép câu, chừa chỗ chữ dài ra",
      "Dịch chữ chỉ là một phần; còn văn hoá, font, kiểm thử bản ngữ",
      "Biết nội dung nào đẩy nhãn tuổi lên để quyết định có chủ ý",
      "Designer không làm luật sư, nhưng phải nhận ra rủi ro sớm và hỏi đúng người"
    ],
    exercise: "Lấy 20 dòng chữ trong game của bạn, đưa vào bảng chuỗi có mã và ghi chú. Kiểm tra 3 màn hình với chữ dài thêm 30%. Tính ngân sách dịch cho 3 ngôn ngữ và lập bảng giấy phép cho 10 tài nguyên bạn đang dùng.",
    quiz: [
      { q: "Một game có 30.000 chữ, giá dịch giả định 0,10 USD mỗi chữ, dịch 4 ngôn ngữ, cộng 20% kiểm thử. Tổng chi phí là bao nhiêu?", o: ["12.000 USD", "15.000 USD", "14.400 USD", "3.600 USD"], a: 2, e: "30.000 × 0,10 = 3.000 USD/ngôn ngữ; × 4 = 12.000; × 1,2 = 14.400 USD." },
      { q: "Vì sao không nên ghép câu kiểu “Bạn nhận được ” + số + tên đồ?", o: ["Vì làm game chạy chậm hơn trên máy yếu", "Vì thứ tự từ, số nhiều ở ngôn ngữ khác sẽ sai", "Vì cửa hàng không cho phép kiểu câu như vậy trong game", "Vì làm tốn bộ nhớ cho font"], a: 1, e: "Dùng cả câu có biến để người dịch sắp xếp theo ngữ pháp của ngôn ngữ đích." },
      { q: "IARC hoạt động thế nào ở mức tổng quát?", o: ["Gửi bản game cho hội đồng chơi hết từ đầu tới cuối", "Chỉ áp dụng cho game bán đĩa ở Mỹ", "Nhà làm game tự chọn nhãn tuổi mình muốn", "Trả lời bảng câu hỏi, nhận nhãn nhiều vùng"], a: 3, e: "IARC dùng bảng câu hỏi về nội dung để cho ra nhãn tương ứng của nhiều hệ thống cùng lúc, dùng ở nhiều cửa hàng số." },
      { q: "Tài nguyên có giấy phép Creative Commons BY-NC có dùng được trong game bán tiền không?", o: ["Không, NC nghĩa là không dùng thương mại", "Được, chỉ cần ghi tên tác giả ở màn hình cuối game", "Được nếu sửa đổi đủ nhiều", "Được nếu game bán dưới 5 USD"], a: 0, e: "NC (NonCommercial) không cho dùng thương mại; BY yêu cầu ghi công." },
      { q: "Theo phần đào sâu, vì sao bản dịch vụng làm giảm trải nghiệm?", o: ["Vì người chơi phải đọc chậm hơn nhiều so với bản gốc", "Vì nó kéo người chơi ra khỏi game và mất tin", "Vì cửa hàng hạ thứ hạng của game đó", "Vì nó làm tăng nhãn độ tuổi của game"], a: 1, e: "Thông tin khó đọc bị đánh giá thấp hơn; chữ tràn, dịch sai làm mất cảm giác game được làm cẩn thận." }
    ]
  },

  /* ───────────────────────── s10 ───────────────────────── */
  {
    id: "s10", tier: 5, time: "50 phút",
    title: "Tư duy senior: phán đoán, đánh đổi và ảnh hưởng",
    summary: "Senior khác junior không ở số kỹ thuật biết, mà ở cách chịu trách nhiệm kết quả, nói rõ đánh đổi, thuyết phục khi không có quyền ra lệnh, và giúp người khác giỏi lên. Bài này biến những điều đó thành việc làm cụ thể.",
    goals: [
      "Phân biệt nhận việc và chịu trách nhiệm kết quả",
      "Viết một bản đánh đổi rõ ràng có tiêu chí, trọng số và khuyến nghị",
      "Thuyết phục không cần quyền, nói “không” kèm các lựa chọn",
      "Góp ý và nhận góp ý tốt, kèm người mới, rèn gu bằng chơi có chủ đích"
    ],
    body: `
<h3>Senior là gì?</h3>
<p>Mỗi studio định nghĩa cấp bậc khác nhau, nhưng có một hướng chung: càng lên cao, phạm vi ảnh hưởng càng rộng và càng ít được chỉ việc cụ thể.</p>
<table><tr><th>Cấp</th><th>Phạm vi</th><th>Người khác mong đợi</th></tr>
<tr><td>Junior</td><td>Một nhiệm vụ</td><td>Làm đúng việc được giao, hỏi khi bí, học nhanh</td></tr>
<tr><td>Mid</td><td>Một tính năng</td><td>Tự làm từ đầu đến cuối, biết khi nào cần báo</td></tr>
<tr><td>Senior</td><td>Một hệ thống hoặc một mảng game</td><td>Chịu trách nhiệm kết quả, nói rõ đánh đổi, làm việc với nhiều bộ phận, kèm người khác</td></tr>
<tr><td>Lead / Principal</td><td>Nhiều hệ thống, cả đội</td><td>Đặt hướng, chọn ưu tiên, phát triển con người hoặc nâng chuẩn chuyên môn cả studio</td></tr></table>
<p>Lên senior không phải phần thưởng cho số năm làm việc. Nó là khi người khác <b>tin bạn tự xử lý được những việc mơ hồ</b> mà không cần ai giám sát.</p>

<h3>Chịu trách nhiệm kết quả, không chỉ nhận việc</h3>
<p>Junior hỏi: “Việc của em là gì?”. Senior hỏi: “<b>Người chơi cần cảm thấy gì, và làm sao biết đã đạt?</b>”. Khác biệt cụ thể:</p>
<ul>
<li>Làm xong tài liệu hệ thống chế đồ chưa phải là xong; xong là khi người chơi dùng được nó và playtest cho thấy nó đạt mục tiêu.</li>
<li>Thấy một vấn đề ngoài phạm vi (âm thanh trận trùm bị lấn, chữ hướng dẫn khó đọc), senior không im lặng vì “không phải việc mình”: báo đúng người, kèm bằng chứng.</li>
<li>Khi sai, senior nói sớm, nói rõ ảnh hưởng, kèm cách sửa.</li>
</ul>

<h3>Nói rõ đánh đổi</h3>
<p>Mọi quyết định thiết kế đều đổi một thứ lấy một thứ. Junior thường trình bày một phương án; senior trình bày <b>các phương án, tiêu chí, cái được, cái mất, và khuyến nghị</b>. Làm vậy giúp người quyết định thấy toàn cảnh, và giúp đội không cãi nhau về cảm tính.</p>
<ul>
<li>Viết tiêu chí trước khi chấm phương án, để không “chọn trước rồi tìm lý do”.</li>
<li>Nối tiêu chí với trụ cột thiết kế (design pillars) đã chốt của game.</li>
<li>Ghi lại quyết định và lý do (bản ghi quyết định), để sau này không phải cãi lại từ đầu.</li>
</ul>

<h3>Thuyết phục khi không có quyền</h3>
<p>Designer hiếm khi là sếp của hoạ sĩ hay lập trình viên, nhưng phải khiến họ làm theo một hướng. Cách làm:</p>
<ul>
<li><b>Hiểu mục tiêu của họ:</b> lập trình viên lo hiệu năng và thời hạn, hoạ sĩ lo phong cách thống nhất. Đề xuất nào giúp mục tiêu của họ thì dễ được nhận.</li>
<li><b>Dùng bằng chứng:</b> video playtest, số liệu, bản thử chơi được thuyết phục hơn lời nói.</li>
<li><b>Hỏi trước, đề xuất sau:</b> “Theo anh, cách nào làm được trong 3 ngày?” thường hiệu quả hơn “Anh làm cái này đi”.</li>
<li><b>Để người khác cùng sở hữu:</b> ý tưởng người ta góp vào thì người ta bảo vệ.</li>
</ul>

<h3>Nói “không” kèm lựa chọn</h3>
<p>Khi được yêu cầu thêm việc trong khi lịch đã kín, “không” trống trơn làm mất lòng, “có” mọi thứ làm dự án trễ. Senior trả lời bằng các lựa chọn: “Làm được X nếu lùi Y một tuần; hoặc làm bản nhỏ hơn của X ngay bây giờ; hoặc để X cho bản cập nhật sau. Tôi khuyên phương án 2, vì…”.</p>

<h3>Góp ý, nhận góp ý và kèm người mới</h3>
<ul>
<li><b>Khi góp ý:</b> nói điều quan sát được → ảnh hưởng tới người chơi → đề xuất hoặc câu hỏi. “Ở phòng 3, 4/5 người chơi không thấy cửa ra; họ đi vòng 2 phút. Có thể đưa ánh sáng vào khung cửa không?” thay vì “phòng 3 tệ”.</li>
<li><b>Khi nhận góp ý:</b> hỏi lại cho rõ, tách ý kiến về tác phẩm khỏi cảm giác về bản thân, cảm ơn, rồi quyết định có làm hay không và nói lý do.</li>
<li><b>Kèm người mới:</b> giao việc vừa sức hơi khó, để họ tự thử trước, hỏi “bạn sẽ làm gì?” trước khi đưa đáp án, khen cụ thể.</li>
</ul>

<h3>Rèn gu bằng chơi có chủ đích</h3>
<p>Gu (taste) không phải năng khiếu bí ẩn; nó là kho ví dụ đã được phân tích. Chơi có chủ đích nghĩa là chơi với một câu hỏi (“game này dạy người chơi né đòn thế nào?”), ghi lại quan sát, rồi rút ra nguyên tắc có thể dùng lại. Mỗi tuần một ghi chép ngắn tốt hơn chơi nhiều mà không ghi gì.</p>

<div class="deep">
<h3>Vì sao những thói quen này hiệu quả: góc nhìn tâm lý</h3>
<p><b>An toàn tâm lý.</b> Edmondson (1999) cho thấy nhóm có an toàn tâm lý, nơi người ta dám nói sai và hỏi, học hỏi tốt hơn. Senior tạo ra điều đó bằng cách tự nhận lỗi trước và góp ý vào việc, không vào người.</p>
<p><b>Lập kế hoạch quá lạc quan.</b> Buehler, Griffin và Ross (1994) cho thấy người ta thường đánh giá thấp thời gian cần cho việc của chính mình. Senior bù trừ bằng cách so với việc tương tự đã làm, chứ không dựa vào cảm giác.</p>
<p><b>Rèn luyện có chủ đích.</b> Ericsson và cộng sự (1993) phân biệt luyện tập có mục tiêu, có phản hồi, ở ngưỡng hơi khó với lặp lại đơn thuần. Chơi có chủ đích và xin góp ý thường xuyên là cách designer áp dụng ý này.</p>
<p><b>Phán đoán dưới bất định.</b> Quyết định tốt và kết quả tốt không phải lúc nào cũng đi cùng nhau. Annie Duke (Thinking in Bets, 2018) gợi ý đánh giá quyết định theo thông tin có lúc đó, không theo may rủi của kết quả. Bản ghi quyết định giúp làm việc này.</p>
<div class="case"><b>Case study: Braintrust của Pixar và nhóm Cabal của Valve</b><p>Ed Catmull (Creativity, Inc.) mô tả Braintrust: nhóm người làm phim có kinh nghiệm xem bản dở dang và góp ý thẳng thắn, nhưng không có quyền ép đạo diễn làm theo; đạo diễn vẫn quyết. Valve mô tả nhóm Cabal khi làm Half-Life: người từ nhiều bộ phận cùng thiết kế, cùng soi bản chơi thử. Cả hai đều tách “góp ý” khỏi “ra lệnh”, và đặt chất lượng sản phẩm lên trên cái tôi cá nhân.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Senior là người có nhiều ý tưởng nhất.”</b> Senior là người biết chọn ý tưởng nào, bỏ ý tưởng nào, và làm cho ý tưởng được chọn đến tay người chơi.</li>
<li><b>“Nói không là thiếu hợp tác.”</b> Nói không kèm lựa chọn là bảo vệ dự án.</li>
<li><b>“Góp ý thẳng là phải gắt.”</b> Thẳng là rõ ràng và cụ thể, không phải nặng lời.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Tự làm và giao việc:</b> tự làm nhanh hơn trong ngắn hạn; giao việc và kèm người thì đội mạnh lên lâu dài.</li>
<li><b>Chắc chắn và tốc độ:</b> chờ đủ dữ liệu thì quá muộn; quyết với khoảng 70% thông tin, ghi rõ giả định, hẹn ngày xem lại.</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: bản đánh đổi một trang</h3>
<ol>
<li>Nêu vấn đề trong một câu và hạn chót phải quyết.</li>
<li>Viết 3–4 tiêu chí và trọng số, nối với trụ cột thiết kế, <b>trước</b> khi chấm.</li>
<li>Liệt kê 2–4 phương án, có cả phương án “không làm”.</li>
<li>Chấm từng phương án (1–5), tính điểm có trọng số, ghi cái được, cái mất.</li>
<li>Đưa khuyến nghị và giả định; nếu điểm gần nhau, nói rõ tiêu chí phân xử.</li>
<li>Ghi quyết định cuối cùng vào bản ghi quyết định.</li>
</ol>
<h3>Ví dụ làm mẫu: trùm cuối chương 2 của “Kiếm Gió”</h3>
<p>Game giả định: ARPG “Kiếm Gió”, còn 6 tuần tới mốc bản thử nghiệm. Trùm cuối chương 2 thiết kế 3 giai đoạn, nhưng lập trình và hoạt ảnh chỉ còn khoảng 20 ngày công cho phần nội dung. Trụ cột thiết kế: “trùm đáng nhớ”, “đánh nhau đọc được đòn”.</p>
<table><tr><th>Phương án</th><th>Giá trị cho người chơi (50%)</th><th>Chi phí (30%, 5 = rẻ nhất)</th><th>Rủi ro (20%, 5 = an toàn nhất)</th><th>Điểm</th></tr>
<tr><td>A. Giữ 3 giai đoạn (≈ 30 ngày công)</td><td>5</td><td>1</td><td>2</td><td>2,5 + 0,3 + 0,4 = 3,2</td></tr>
<tr><td>B. 2 giai đoạn, dùng lại đấu trường (≈ 15 ngày)</td><td>4</td><td>3</td><td>3</td><td>2,0 + 0,9 + 0,6 = 3,5</td></tr>
<tr><td>C. Bỏ trùm, thay bằng quái tinh nhuệ (≈ 5 ngày)</td><td>2</td><td>5</td><td>5</td><td>1,0 + 1,5 + 1,0 = 3,5</td></tr></table>
<p>A vượt 20 ngày công nên bị loại dù giá trị cao nhất. B và C hoà điểm; tiêu chí phân xử là trụ cột “trùm đáng nhớ”, nên khuyến nghị <b>B</b>. Giả định: dùng lại đấu trường không làm giảm cảm giác mới; sẽ kiểm tra bằng playtest với 5 người ở tuần 4. Nếu dưới 3/5 người nhớ được đòn đặc trưng của trùm thì xem lại.</p>
<p><b>Nói “không” kèm lựa chọn với trưởng nhóm:</b> “Không giữ được 3 giai đoạn trong mốc này. Phương án B xong trong 15 ngày, còn 5 ngày dự phòng; giai đoạn 3 để dành cho bản cập nhật nếu playtest cho thấy người chơi muốn thêm.”</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Chấm điểm trước, viết tiêu chí sau cho khớp với phương án mình thích.</li>
<li>Chỉ đưa một phương án và bắt người khác chọn có hoặc không.</li>
<li>Góp ý chung chung (“chưa đã”) không kèm quan sát.</li>
<li>Ôm hết việc khó, không giao cho người mới.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi việc lớn có câu “người chơi cần cảm thấy gì, đo bằng gì”</li><li>Bản đánh đổi có tiêu chí viết trước, có phương án “không làm”</li><li>Có giả định và ngày xem lại</li><li>Nói “không” luôn kèm ít nhất 2 lựa chọn</li><li>Góp ý theo quan sát → ảnh hưởng → đề xuất</li><li>Mỗi tuần một ghi chép chơi có chủ đích; mỗi tháng kèm một người</li></ul>
</div>`,
    takeaways: [
      "Senior chịu trách nhiệm kết quả với người chơi, không chỉ hoàn thành nhiệm vụ",
      "Nói rõ đánh đổi: tiêu chí viết trước, nhiều phương án, khuyến nghị, giả định",
      "Thuyết phục bằng mục tiêu của người khác và bằng chứng; nói không kèm lựa chọn",
      "Gu được rèn bằng chơi có chủ đích và góp ý thường xuyên"
    ],
    exercise: "Chọn một quyết định đang vướng trong dự án của bạn. Viết bản đánh đổi một trang: vấn đề, tiêu chí có trọng số, 3 phương án (có “không làm”), điểm, khuyến nghị, giả định và ngày xem lại. Sau đó viết một câu nói “không” kèm 2 lựa chọn cho một yêu cầu thêm việc.",
    quiz: [
      { q: "Tiêu chí: giá trị 50%, chi phí 30%, rủi ro 20%. Phương án chấm 4, 2, 5. Điểm có trọng số là bao nhiêu?", o: ["3,6", "3,4", "3,8", "11,0"], a: 0, e: "4 × 0,5 + 2 × 0,3 + 5 × 0,2 = 2,0 + 0,6 + 1,0 = 3,6." },
      { q: "Câu hỏi nào thể hiện tư duy chịu trách nhiệm kết quả?", o: ["Việc của em trong sprint này là gì vậy anh?", "Tài liệu này cần bao nhiêu trang?", "Người chơi cần thấy gì, đo bằng gì?", "Ai sẽ duyệt tài liệu này cho em?"], a: 2, e: "Senior bắt đầu từ trải nghiệm người chơi và cách kiểm chứng, không từ đầu việc." },
      { q: "Cách nói “không” nào phù hợp nhất với một senior?", o: ["Không, lịch đã kín rồi, xin lỗi.", "Có, tôi sẽ cố làm thêm buổi tối và cuối tuần.", "Để tôi hỏi lại sếp rồi báo sau nhé.", "Được nếu lùi việc Y, hoặc làm bản nhỏ."], a: 3, e: "Nói không kèm các lựa chọn và cái giá của từng lựa chọn giúp người quyết định chọn được." },
      { q: "Vì sao nên viết tiêu chí trước khi chấm phương án?", o: ["Để bản đánh đổi trông dài và đầy đủ hơn trong mắt sếp", "Để tránh chọn trước rồi tìm lý do", "Vì trưởng nhóm thích đọc tiêu chí", "Để chấm xong nhanh hơn một chút"], a: 1, e: "Tiêu chí viết sau dễ bị uốn cho khớp phương án mình đã thích." },
      { q: "Theo phần đào sâu, an toàn tâm lý trong nhóm (Edmondson) giúp gì?", o: ["Giảm số cuộc họp của cả nhóm mỗi tuần", "Không ai cần góp ý cho ai nữa", "Trưởng nhóm quyết định nhanh hơn nhiều so với trước", "Người ta dám nói sai, hỏi, nên học tốt hơn"], a: 3, e: "Senior tạo an toàn tâm lý bằng cách nhận lỗi trước và góp ý vào việc, không vào người." }
    ]
  }
  );

  /* ───────────── Thực hành ───────────── */
  G.practice = G.practice || {};
  G.practice.s07 = {
    ex: { title: "Bản đọc thị trường “Đèn Lồng Đáy Giếng”", html: `
<p><b>Lời hứa:</b> giải đố kinh dị chậm rãi, ánh sáng vừa là công cụ vừa là mối nguy.</p>
<p><b>Game so sánh (giả định):</b> A 800 đánh giá · B 2.400 · C 150 · D 5.000 (ngoại lệ) · E 600.</p>
<ul><li>Thấp 150 × 40 = 6.000 bản · Vừa 800 × 40 = 32.000 · Cao 2.400 × 40 = 96.000</li>
<li>Thực nhận mỗi bản: 14 × 0,6 × 0,7 = 5,88 USD; hoà vốn 81.000 ÷ 5,88 ≈ 13.776 bản</li></ul>
<p><b>Điểm cuốn hút:</b> đèn lồng giúp thấy đường nhưng gọi “thứ dưới giếng” tới gần.</p>
<p><b>Mô tả ngắn:</b> “Xuống đáy giếng cổ chỉ với một chiếc đèn lồng. Ánh sáng mở đường cho bạn, và cho cả thứ đang chờ trong bóng tối.”</p>` },
    steps: [
      "Viết lời hứa trải nghiệm trong một câu",
      "Chọn 5 game so sánh, ghi giá và số đánh giá, đánh dấu ngoại lệ",
      "Tính khoảng thấp, vừa, cao và số bản cần để hoà vốn",
      "Viết điểm cuốn hút, câu định vị và mô tả ngắn",
      "Cho 5 người xem ảnh bìa phác 5 giây, hỏi đây là game gì"
    ],
    fields: [["Game so sánh (giá, số đánh giá, ghi chú)", "", 5], ["Khoảng ước lượng và số bản hoà vốn", "", 3], ["Điểm cuốn hút và câu định vị", "", 4], ["Mô tả ngắn và kết quả thử 5 giây", "", 3]],
    check: ["Có cả game thành công vừa và thất bại", "Ước lượng là một khoảng, ghi hệ số và giả định", "Biết số bản cần để hoà vốn", "Điểm cuốn hút nhìn thấy được và gắn với vòng lặp chơi", "Phần lớn người xem nói đúng thể loại sau 5 giây"]
  };
  G.practice.s08 = {
    ex: { title: "Đề xuất giá “Đèn Lồng Đáy Giếng” và gói người mới “Kiếm Gió”", html: `
<p><b>Giá niêm yết:</b> 15 USD, nằm giữa game so sánh (10–20 USD) cho khoảng 5 giờ chơi.</p>
<ul><li>Ra mắt giảm 15%: 6.000 × 12,75 = 76.500 USD</li><li>Giá gốc: 8.000 × 15 = 120.000 USD</li><li>Giảm 40% theo mùa: 6.000 × 9 = 54.000 USD</li>
<li>Cộng 250.500 → giá vùng × 0,825 → hoàn tiền × 0,95 → cửa hàng × 0,7 ≈ 137.431 USD (≈ 6,87 USD/bản)</li></ul>
<p><b>Gói người mới “Kiếm Gió”:</b> 1,99 USD, ghi rõ nội dung, mời sau khi xong chương 1, chỉ mua một lần, hiện giá tiền thật.</p>` },
    steps: [
      "Lập bảng giá 5 game so sánh kèm thời lượng chơi",
      "Đề xuất giá và lý do từ phía người chơi",
      "Lên kế hoạch giảm giá năm đầu và tính doanh thu thực nhận",
      "Nếu là game miễn phí: thiết kế gói người mới, thời điểm mời",
      "Chạy qua bảng có trách nhiệm / thao túng"
    ],
    fields: [["Giá đề xuất và lý do", "", 3], ["Kế hoạch giảm giá năm đầu", "", 3], ["Tính doanh thu thực nhận (ghi giả định)", "", 5], ["Gói người mới hoặc kiểm tra đạo đức bán hàng", "", 4]],
    check: ["Giá đặt cạnh game so sánh, có lý do", "Có tính giá vùng, hoàn tiền, phần cửa hàng", "Phép tính đã kiểm lại", "Giá luôn hiện bằng tiền thật, không có giá gốc giả", "Không mời mua lúc người chơi vừa thua"]
  };
  G.practice.s09 = {
    ex: { title: "Kế hoạch bản địa hoá “Đèn Lồng Đáy Giếng”", html: `
<table><tr><th>Mã chuỗi</th><th>Tiếng Anh (gốc)</th><th>Ghi chú</th></tr>
<tr><td>ui.menu.continue</td><td>Continue</td><td>Nút, tối đa 10 ký tự</td></tr>
<tr><td>note.well_03</td><td>The rope is wet. Someone came up recently.</td><td>Ghi chép tìm thấy, giọng lo lắng</td></tr>
<tr><td>item.gain</td><td>You got {count} {item}</td><td>Không ghép mảnh; {item} là tên đồ</td></tr></table>
<ul><li>Ngân sách: 28.000 chữ × 0,10 × 5 ngôn ngữ × 1,2 = 16.800 USD</li><li>Nhãn tuổi mục tiêu: thiếu niên lớn, sợ hãi bằng bóng và âm thanh, không máu me chân thực</li><li>Giấy phép: font SIL OFL, 12 tiếng động CC0, nhạc thuê ngoài có hợp đồng chuyển quyền</li></ul>` },
    steps: [
      "Đưa 20 dòng chữ vào bảng chuỗi có mã và ghi chú",
      "Kiểm tra 3 màn hình với chữ dài thêm 30%",
      "Tính ngân sách dịch và kiểm thử cho 3 ngôn ngữ",
      "Liệt kê nội dung ảnh hưởng nhãn tuổi và nhãn mục tiêu",
      "Lập bảng giấy phép 10 tài nguyên, đánh dấu chỗ cần hỏi pháp lý"
    ],
    fields: [["Bảng chuỗi mẫu (mã · chữ · ghi chú)", "", 5], ["Ngân sách dịch và ngôn ngữ chọn", "", 3], ["Nhãn tuổi mục tiêu và nội dung ảnh hưởng", "", 3], ["Bảng giấy phép và rủi ro pháp lý", "", 4]],
    check: ["Mã chuỗi cố định, không ghép câu", "Có ghi chú ngữ cảnh cho người dịch", "Giao diện chịu được chữ dài thêm 30%", "Phép tính ngân sách đúng", "Mọi tài nguyên có giấy phép ghi rõ"]
  };
  G.practice.s10 = {
    ex: { title: "Bản đánh đổi trùm chương 2 “Kiếm Gió”", html: `
<p><b>Vấn đề:</b> trùm 3 giai đoạn cần ≈ 30 ngày công, chỉ còn ≈ 20. Quyết trước cuối tuần này.</p>
<p><b>Tiêu chí:</b> giá trị cho người chơi 50% · chi phí 30% · rủi ro 20%.</p>
<ul><li>A. Giữ 3 giai đoạn: 3,2 (vượt ngân sách ngày công)</li><li>B. 2 giai đoạn, dùng lại đấu trường: 3,5</li><li>C. Thay bằng quái tinh nhuệ: 3,5</li></ul>
<p><b>Khuyến nghị:</b> B, phân xử bằng trụ cột “trùm đáng nhớ”. <b>Giả định:</b> dùng lại đấu trường không làm giảm cảm giác mới. <b>Xem lại:</b> playtest tuần 4, cần ít nhất 3/5 người nhớ đòn đặc trưng.</p>` },
    steps: [
      "Nêu vấn đề và hạn chót quyết",
      "Viết tiêu chí và trọng số trước khi chấm",
      "Liệt kê 3 phương án, có “không làm”, chấm và tính điểm",
      "Viết khuyến nghị, giả định, ngày xem lại",
      "Viết một câu nói “không” kèm 2 lựa chọn"
    ],
    fields: [["Vấn đề và hạn chót", "", 2], ["Tiêu chí, trọng số, bảng chấm điểm", "", 5], ["Khuyến nghị, giả định, ngày xem lại", "", 3], ["Câu nói “không” kèm lựa chọn", "", 3]],
    check: ["Tiêu chí có trước khi chấm và nối với trụ cột", "Có phương án “không làm” hoặc thay thế rẻ", "Điểm có trọng số tính đúng", "Có giả định kiểm chứng được và ngày xem lại", "Câu nói không có ít nhất 2 lựa chọn"]
  };

  /* ───────────── Gợi ý từng ô ───────────── */
  G.fieldHelp = G.fieldHelp || {};
  Object.assign(G.fieldHelp, {
    s07: [
      ["Người chơi mục tiêu sẽ đặt game nào cạnh game bạn? Có game nào thất bại không?", "A 12 USD, 800 đánh giá · B 15 USD, 2.400 · C 10 USD, 150 (trang yếu) · D 20 USD, 5.000 (ngoại lệ) · E 14 USD, 600."],
      ["Nhân số đánh giá với hệ số nào? Cần bán bao nhiêu bản để hoà vốn?", "Hệ số 40: thấp 6.000, vừa 32.000, cao 96.000 bản. Hoà vốn 81.000 ÷ 5,88 ≈ 13.776 bản."],
      ["Điểm cuốn hút có nhìn thấy trong một ảnh không? Khác game so sánh ở đâu?", "Đèn lồng giúp thấy đường nhưng gọi quái tới. Định vị: giải đố kinh dị nơi mỗi câu đố buộc chọn thấy rõ hơn hay an toàn hơn."],
      ["Mô tả ngắn nói thể loại và điểm cuốn hút chưa? 5 người xem 5 giây nói gì?", "“Xuống đáy giếng cổ chỉ với một chiếc đèn lồng…”. 4/5 người nói đúng là game kinh dị giải đố."]
    ],
    s08: [
      ["Giá nằm ở đâu so với game so sánh? Người chơi thấy giá đó hợp lý vì sao?", "15 USD, giữa khoảng 10–20 USD của game so sánh, cho 5 giờ chơi trọn vẹn và nhiều câu đố mới."],
      ["Tuần đầu giảm bao nhiêu? Các đợt sau giảm thế nào?", "Ra mắt giảm 15%, sau 3 tháng giảm 25%, năm đầu sâu nhất 40%."],
      ["Từ giá niêm yết, trừ dần những gì để ra số thực nhận?", "250.500 × 0,825 (giá vùng) × 0,95 (hoàn tiền) × 0,7 (cửa hàng) ≈ 137.431 USD, ≈ 6,87 USD mỗi bản."],
      ["Gói có ghi rõ nội dung, giá thật, thời điểm mời hợp lý không?", "Gói 1,99 USD: 300 ngọc, 1 trang phục, 5 nguyên liệu; mời sau chương 1; mua một lần; không có giá gốc giả, không đếm ngược giả."]
    ],
    s09: [
      ["Mỗi dòng có mã cố định và ghi chú ngữ cảnh chưa? Có chỗ nào ghép câu không?", "ui.menu.continue · Continue · nút, tối đa 10 ký tự. item.gain · You got {count} {item} · không ghép mảnh."],
      ["Bao nhiêu chữ, giá mỗi chữ, mấy ngôn ngữ, cộng kiểm thử bao nhiêu?", "28.000 chữ × 0,10 × 5 × 1,2 = 16.800 USD. Ra 3 ngôn ngữ trước, thêm 2 sau."],
      ["Nhắm nhãn tuổi nào? Nội dung nào trong game có thể đẩy nhãn lên?", "Thiếu niên lớn. Rủi ro: cảnh “thứ dưới giếng” nếu thể hiện máu me chân thực; giải pháp: dùng bóng và âm thanh."],
      ["Mỗi tài nguyên dùng giấy phép gì? Chỗ nào cần hỏi pháp lý?", "Font SIL OFL, tiếng động CC0, nhạc thuê có hợp đồng chuyển quyền. Hỏi pháp lý: thu dữ liệu phân tích ở châu Âu."]
    ],
    s10: [
      ["Vấn đề là gì trong một câu? Khi nào phải quyết?", "Trùm chương 2 cần 30 ngày công, chỉ còn 20. Quyết trước thứ Sáu tuần này."],
      ["Tiêu chí nào, trọng số bao nhiêu? Điểm từng phương án?", "Giá trị 50%, chi phí 30%, rủi ro 20%. A 3,2 · B 3,5 · C 3,5."],
      ["Khuyến nghị gì, dựa trên giả định nào, khi nào xem lại?", "Chọn B theo trụ cột “trùm đáng nhớ”. Giả định dùng lại đấu trường vẫn thấy mới. Xem lại sau playtest tuần 4."],
      ["Câu trả lời có nói rõ cái giá của từng lựa chọn không?", "“Không giữ được 3 giai đoạn. Làm B trong 15 ngày, hoặc C trong 5 ngày; giai đoạn 3 để cho bản cập nhật.”"]
    ]
  });

  /* ───────────── Đọc thêm ───────────── */
  G.references = G.references || {};
  Object.assign(G.references, {
    s07: {
      play: ["Vampire Survivors (điểm cuốn hút hiểu được trong vài giây)", "Duyệt mục “Sắp ra mắt” trên Steam trong 15 phút và ghi lại ảnh bìa nào khiến bạn dừng lại", "Chơi 3 bản chơi thử trong một đợt Steam Next Fest và xem chúng kết thúc ở đâu"],
      read: ["Crossing the Chasm – Geoffrey Moore (mẫu câu định vị)", "Influence – Robert Cialdini (bằng chứng xã hội)", "Trang hướng dẫn Steamworks về tài nguyên trang cửa hàng và lễ hội", "Blog How To Market A Game – Chris Zukowski (trang Steam, danh sách mong muốn)"]
    },
    s08: {
      play: ["Một game miễn phí bất kỳ: ghi lại lần đầu tiên bạn được mời mua, khi nào, gói gì, giá bao nhiêu", "Hollow Knight (game bán một lần nhiều nội dung so với giá)"],
      read: ["Free-to-Play: Making Money From Games You Give Away – Will Luton", "Predictably Irrational – Dan Ariely (mỏ neo, phương án mồi)", "Trang chính sách hoàn tiền của Steam và hướng dẫn định giá Steamworks"]
    },
    s09: {
      play: ["Chơi một game bạn biết bằng một ngôn ngữ khác và ghi lại chữ tràn, câu khó hiểu", "Đọc nhãn PEGI hoặc ESRB của 3 game kinh dị và đoán vì sao chúng có nhãn đó"],
      read: ["The Game Localization Handbook – Heather Maxwell Chandler, Stephanie O'Malley Deming", "Game Localization – Minako O'Hagan, Carmen Mangiron", "Trang chính thức ESRB, PEGI, IARC", "Trang giấy phép Creative Commons và SIL Open Font License"]
    },
    s10: {
      play: ["Chọn một game, chơi 1 giờ với một câu hỏi duy nhất và viết 5 quan sát", "Xem lại một quyết định cũ của bạn: đánh giá theo thông tin lúc đó, không theo kết quả"],
      read: ["Creativity, Inc. – Ed Catmull (Braintrust)", "The Staff Engineer's Path – Tanya Reilly (ảnh hưởng không cần quyền)", "Radical Candor – Kim Scott (góp ý thẳng mà quan tâm)", "Thinking in Bets – Annie Duke (quyết định dưới bất định)"]
    }
  });

  /* ───────────── Nguồn và mức độ tin cậy ───────────── */
  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      moore91: { t: "Crossing the Chasm (sách)", by: "Geoffrey A. Moore", y: 1991 },
      cialdini: { t: "Influence: The Psychology of Persuasion (sách)", by: "Robert B. Cialdini", y: 1984 },
      zajonc68: { t: "Attitudinal effects of mere exposure (Journal of Personality and Social Psychology)", by: "Robert B. Zajonc", y: 1968 },
      steamworks: { t: "Tài liệu Steamworks (tài nguyên trang cửa hàng, định giá, lễ hội)", by: "Valve", url: "https://partner.steamgames.com/doc/home" },
      zukowski: { t: "How To Market A Game (blog)", by: "Chris Zukowski", url: "https://howtomarketagame.com" },
      tversky74: { t: "Judgment under Uncertainty: Heuristics and Biases (Science)", by: "Amos Tversky, Daniel Kahneman", y: 1974 },
      huber82: { t: "Adding Asymmetrically Dominated Alternatives (Journal of Consumer Research)", by: "Joel Huber, John W. Payne, Christopher Puto", y: 1982 },
      ariely: { t: "Predictably Irrational (sách)", by: "Dan Ariely", y: 2008 },
      steamRefund: { t: "Chính sách hoàn tiền của Steam", by: "Valve", url: "https://store.steampowered.com/steam_refunds/" },
      locHandbook: { t: "The Game Localization Handbook (sách, tái bản lần 2)", by: "Heather Maxwell Chandler, Stephanie O'Malley Deming", y: 2011 },
      ohagan13: { t: "Game Localization: Translating for the Global Digital Entertainment Industry (sách)", by: "Minako O'Hagan, Carmen Mangiron", y: 2013 },
      esrb: { t: "ESRB – hệ thống xếp hạng độ tuổi", by: "Entertainment Software Rating Board", url: "https://www.esrb.org" },
      pegi: { t: "PEGI – hệ thống xếp hạng độ tuổi", by: "Pan European Game Information", url: "https://pegi.info" },
      iarc: { t: "IARC – liên minh xếp hạng độ tuổi quốc tế", by: "International Age Rating Coalition", url: "https://www.globalratings.com" },
      ccLicenses: { t: "Giấy phép Creative Commons", by: "Creative Commons", url: "https://creativecommons.org/licenses/" },
      ofl: { t: "SIL Open Font License", by: "SIL International" },
      ericsson93: { t: "The role of deliberate practice in the acquisition of expert performance (Psychological Review)", by: "K. Anders Ericsson, Ralf Th. Krampe, Clemens Tesch-Römer", y: 1993 },
      duke18: { t: "Thinking in Bets (sách)", by: "Annie Duke", y: 2018 },
      reilly22: { t: "The Staff Engineer's Path (sách)", by: "Tanya Reilly", y: 2022 },
      scott17: { t: "Radical Candor (sách)", by: "Kim Scott", y: 2017 }
    });
    I.s07 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.moore91, S.cialdini, S.zajonc68, S.steamworks, S.zukowski].filter(Boolean),
      note: "Hệ số nhân số đánh giá (20–60) là quy tắc kinh nghiệm của cộng đồng làm indie, sai số lớn. Năm game so sánh và mọi con số trong ví dụ là giả định (đã tính lại). Quy định trang Steam, lễ hội và thuật toán gợi ý thay đổi theo thời gian."
    };
    I.s08 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.tversky74, S.huber82, S.thaler, S.prelec, S.prospect, S.luton, S.ariely, S.steamRefund, S.steamworks].filter(Boolean),
      note: "Phần phí cửa hàng (30% ở Steam, giảm ở các mốc doanh thu lớn) và chính sách hoàn tiền (14 ngày, dưới 2 giờ chơi) đúng vào lúc rà soát, có thể đổi. Các phép tính đã kiểm lại: 250.500 × 0,825 × 0,95 × 0,7 ≈ 137.431; gói A 736,20 và gói B 638,10 USD."
    };
    I.s09 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.locHandbook, S.ohagan13, S.esrb, S.pegi, S.iarc, S.ccLicenses, S.ofl, S.appleOdds, S.lootIntl].filter(Boolean),
      note: "Bài không phải tư vấn pháp lý. Luật về hộp quà ngẫu nhiên, dữ liệu cá nhân và phân loại game khác nhau theo nước và đang thay đổi. Mức chừa 30% là quy tắc kinh nghiệm; giá dịch 0,10 USD mỗi chữ là số minh hoạ."
    };
    I.s10 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.edmondson, S.buehler, S.ericsson93, S.duke18, S.catmull, S.cabal, S.reilly22, S.scott17].filter(Boolean),
      note: "Bảng cấp bậc là khái quát; mỗi studio định nghĩa khác. Điểm có trọng số trong ví dụ là số minh hoạ (đã tính lại)."
    };
  }
})();
