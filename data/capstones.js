// Nhóm mở rộng "Dự án tổng kết": 3 dự án làm ra game chơi được (c1 Action RPG, c2 giải đố, c3 kinh dị).
// Mỗi dự án có đề bài, tài liệu bắt buộc, mốc theo tuần, bảng chấm, cách playtest, trang portfolio.
window.GD = window.GD || {};
GD.capstones = GD.capstones || [];

(function () {
  const RULE_ORIGINAL = `<p class="note"><b>Luật bắt buộc:</b> mọi thứ trong dự án phải là của bạn: thế giới, tên, nhân vật, cơ chế cụ thể. Được học cách các game thật làm, nhưng <b>không làm lại một game đã có</b> (không “Dark Souls bản nhỏ”, không chép màn của game khác). Người tuyển dụng muốn thấy cách bạn ra quyết định, không phải khả năng sao chép.</p>`;

  GD.capstones.push(
    {
      id: "c1", lane: "capstone", tier: 4, time: "3–4 tuần",
      title: "Dự án 1: Một trận đánh Action RPG",
      summary: "Làm một trận đánh chơi được: một đấu trường, một loại quái thường, một trùm hai giai đoạn. Điều khiển có thể lực, né, đánh; mọi đòn của địch đều có báo hiệu. Kiểm chứng bằng 2 vòng playtest có số liệu.",
      goals: [
        "Giữ phạm vi nhỏ bằng đề bài có ràng buộc và danh sách “không làm”",
        "Viết trang một trang, đặc tả cơ chế chiến đấu và kế hoạch trận trùm có số liệu",
        "Chạy 2 vòng playtest với ít nhất 5 người, phân loại từng cái chết và sửa theo dữ liệu",
        "Đóng gói thành trang portfolio có video và số liệu trước/sau"
      ],
      body: `
<h3>Đề bài</h3>
<p><b>Mục tiêu:</b> làm một trận đánh dài khoảng 5–10 phút cho người chơi lần đầu, trong đó họ <b>học được trùm qua từng lần thua</b> và thắng sau vài lần thử. Thứ bạn chứng minh không phải là đồ hoạ đẹp, mà là: đòn đánh đọc được, cái chết công bằng, độ khó được chỉnh bằng số liệu.</p>
${RULE_ORIGINAL}
<table><tr><th>Phải có</th><th>Giới hạn</th></tr>
<tr><td>1 đấu trường kín</td><td>Một phòng, không có màn phụ, không bản đồ thế giới</td></tr>
<tr><td>Nhân vật: đi, đánh thường, né (lăn hoặc lướt), thanh thể lực</td><td>Tối đa 1 đòn đặc biệt; không cây kỹ năng, không trang bị</td></tr>
<tr><td>1 loại quái thường (xuất hiện 2–3 con trước trùm)</td><td>Tối đa 2 đòn tấn công cho quái thường</td></tr>
<tr><td>1 trùm có 2 giai đoạn (phase)</td><td>Giai đoạn 1: 3 đòn · giai đoạn 2: thêm tối đa 2 đòn hoặc biến tấu đòn cũ</td></tr>
<tr><td>Báo hiệu (telegraph) cho mọi đòn của địch: tư thế, âm thanh, có thể thêm vệt trên sàn</td><td>Không đòn nào ra mà không báo; thời gian báo tối thiểu 0,4 giây</td></tr>
<tr><td>Màn hình thua → thử lại nhanh (dưới 5 giây)</td><td>Không cắt cảnh dài; tối đa 2 câu thoại</td></tr></table>
<p><b>Không làm:</b> hệ thống lên cấp, kho đồ, nhiều vũ khí, thoại phân nhánh, bản đồ mở, nhiều loại quái, nhạc tự sáng tác nếu bạn chưa quen (dùng nhạc miễn phí có giấy phép rõ). Mỗi thứ trong danh sách này đều nghe hấp dẫn, và mỗi thứ đều có thể ăn hết 1 tuần.</p>
<p><b>Công cụ gợi ý:</b> Unity (2D hoặc 3D nhìn từ trên xuống là nhanh nhất) hoặc Godot (miễn phí, nhẹ). Dùng khối vuông, hình trụ, sprite đơn giản; đồ hoạ “hộp xám” (greybox) là đủ cho tới tuần 3.</p>

<h3>Tài liệu bắt buộc</h3>
<ol>
<li><b>Trang một trang (one-pager):</b> câu mô tả trải nghiệm (“một trận đấu tay đôi chậm, nặng, thắng nhờ đọc đòn”), người chơi mục tiêu, 3 trụ cột cảm giác, đề bài và danh sách không làm.</li>
<li><b>Đặc tả cơ chế (mechanic spec):</b> bảng số cho nhân vật (máu, thể lực, giá thể lực mỗi hành động, tốc độ hồi, khung bất tử khi né), cho quái thường và cho trùm. Mỗi đòn của trùm một dòng: báo hiệu bằng gì, thời gian báo, sát thương, tầm, thời gian hở sau đòn, cách né đúng.</li>
<li><b>Kế hoạch trận trùm:</b> giai đoạn 1 dạy gì, khi nào chuyển giai đoạn, giai đoạn 2 kiểm tra gì, nhạc và hình đổi ra sao, bản vẽ đấu trường nhìn từ trên xuống có kích thước.</li>
</ol>

<h3>Ví dụ làm mẫu: trùm “Đe Sắt Lang Thang”</h3>
<p>Game giả định: một lò rèn bỏ hoang, cái đe tự di chuyển. Số liệu là số minh hoạ, đã tính lại.</p>
<table><tr><th>Thông số nhân vật</th><th>Giá trị</th></tr>
<tr><td>Thể lực</td><td>100; đánh thường tốn 15, né tốn 25; hồi 30/giây sau 0,6 giây không dùng</td></tr>
<tr><td>Sát thương đánh thường</td><td>20, chuỗi tối đa 3 đòn trong 1,5 giây</td></tr>
<tr><td>Né</td><td>0,5 giây, trong đó 0,25 giây bất tử</td></tr></table>
<table><tr><th>Đòn của trùm</th><th>Báo hiệu</th><th>Thời gian báo</th><th>Hở sau đòn</th><th>Cách né đúng</th></tr>
<tr><td>Nện thẳng</td><td>Giơ cao, tiếng kim loại rít</td><td>0,8 giây</td><td>1,2 giây</td><td>Né sang ngang</td></tr>
<tr><td>Quét vòng</td><td>Xoay người, vệt đỏ trên sàn</td><td>0,7 giây</td><td>1,0 giây</td><td>Né ra xa hoặc né xuyên qua</td></tr>
<tr><td>Lao tới</td><td>Lùi một bước, tia lửa dưới chân</td><td>0,6 giây</td><td>1,5 giây (đâm vào tường)</td><td>Né ngang, đánh vào lưng</td></tr>
<tr><td>(GĐ2) Nện kép</td><td>Như nện thẳng nhưng lửa đỏ hơn</td><td>0,8 + 0,5 giây</td><td>1,2 giây</td><td>Né hai lần, giữ đủ 50 thể lực</td></tr></table>
<p><b>Tính nhanh độ dài trận:</b> trùm có 600 máu. Mỗi lần hở 1,2 giây người chơi đánh được 2 đòn = 40 sát thương → cần 15 lần hở. Trùm ra đòn khoảng 4 giây một lần → khoảng 60 giây nếu chơi hoàn hảo; người mới đánh trượt một nửa số lần hở → khoảng 2 phút mỗi lần thử thắng. Chuyển giai đoạn 2 ở 50% máu (300). Nện kép tốn của người chơi 2 × 25 = 50 thể lực, nên giai đoạn 2 dạy thêm một điều: <b>đừng đánh hết thể lực</b>.</p>

<h3>Các mốc theo tuần</h3>
<table><tr><th>Mốc</th><th>Thời điểm</th><th>Phải nộp</th></tr>
<tr><td>Giấy và hộp xám</td><td>Tuần 1, ngày 1–3</td><td>3 tài liệu trên; đấu trường hộp xám; nhân vật đi, đánh, né</td></tr>
<tr><td>Bản chơi được đầu tiên (first playable)</td><td>Cuối tuần 1</td><td>Đánh được trùm giai đoạn 1 từ đầu tới cuối, thua thì chơi lại được</td></tr>
<tr><td>Playtest vòng 1</td><td>Đầu tuần 2</td><td>Đủ 2 giai đoạn, quái thường, ghi chép của 5 người</td></tr>
<tr><td>Sửa</td><td>Giữa – cuối tuần 2</td><td>Danh sách vấn đề xếp theo mức nặng, mỗi sửa đổi ghi lý do</td></tr>
<tr><td>Playtest vòng 2</td><td>Đầu tuần 3</td><td>5 người mới (không dùng lại người vòng 1), cùng cách đo</td></tr>
<tr><td>Đánh bóng (polish)</td><td>Cuối tuần 3</td><td>Rung màn hình, dừng hình khi trúng (hit-stop), âm thanh, hình đơn giản nhưng thống nhất</td></tr>
<tr><td>Trang portfolio</td><td>Tuần 4</td><td>Bản chơi được trên itch.io, video, bài viết</td></tr></table>

<h3>Cách playtest</h3>
<ul>
<li><b>Ít nhất 5 người</b>, chưa từng xem game; nếu được, 2–3 người hay chơi game hành động và 2 người ít chơi.</li>
<li><b>Bạn im lặng.</b> Chỉ nói: “Cứ chơi như ở nhà, nói to điều bạn nghĩ.” Không giải thích, không xin lỗi.</li>
<li><b>Ghi mỗi lần chết:</b> chết vì đòn nào, giây thứ mấy, và hỏi ngay một câu “Vì sao bạn chết?”. Xếp vào 3 loại: <i>hiểu và tự sửa được</i> (“mình né sớm”), <i>không thấy đòn tới</i>, <i>điều khiển không nghe lời</i>.</li>
<li><b>Đo:</b> số lần thử tới khi thắng, thời gian mỗi lần thử, ai bỏ cuộc và ở đâu, thể lực còn lại khi chết (nếu ghi được trong game).</li>
<li><b>Hỏi sau khi chơi:</b> “Kể lại các đòn của trùm.” và “Lúc nào bạn thấy khó chịu nhất?”</li>
</ul>
<table><tr><th>Chỉ số</th><th>Ngưỡng đạt</th></tr>
<tr><td>Số lần thử tới khi thắng (trung vị)</td><td>3–8</td></tr>
<tr><td>Số người thắng trong 12 lần thử hoặc 25 phút</td><td>≥ 4/5</td></tr>
<tr><td>Tỉ lệ chết loại “không thấy đòn tới” + “điều khiển không nghe lời”</td><td>≤ 20%</td></tr>
<tr><td>Số người kể đúng ít nhất 3 đòn và báo hiệu của chúng</td><td>≥ 4/5</td></tr></table>
<p><b>Ví dụ dữ liệu trước/sau (minh hoạ):</b> vòng 1, trung vị 11 lần thử, chỉ 2/5 người thắng; 18 trong 45 lần chết (40%) là “không thấy đòn tới”, gần hết vì đòn quét vòng lúc đó chỉ báo 0,4 giây và không có vệt sàn. Sửa: báo 0,4 → 0,7 giây, thêm vệt đỏ và tiếng rít. Vòng 2: trung vị 5 lần thử, 5/5 thắng, “không thấy đòn tới” còn 3 trên 28 lần chết (≈ 11%).</p>

<h3>Bảng chấm</h3>
<table><tr><th>Tiêu chí</th><th>Đạt</th><th>Khá</th><th>Tốt</th></tr>
<tr><td>Báo hiệu đòn</td><td>Mọi đòn có báo hiệu bằng hình</td><td>Có cả hình và tiếng; ≥ 4/5 người kể đúng 3 đòn</td><td>Mỗi đòn có “chữ ký” riêng, phân biệt được kể cả khi nhắm mắt nghe</td></tr>
<tr><td>Điều khiển</td><td>Đánh, né, thể lực hoạt động không lỗi</td><td>Có bộ đệm nút (input buffer), né có khung bất tử rõ</td><td>Có hit-stop, rung, âm thanh; người chơi nói “đánh đã tay” mà không bị hỏi gợi ý</td></tr>
<tr><td>Trùm 2 giai đoạn</td><td>Có chuyển giai đoạn</td><td>Giai đoạn 2 kiểm tra điều giai đoạn 1 đã dạy</td><td>Chuyển giai đoạn có báo hiệu, nhạc/hình đổi, người chơi nhận ra luật mới không cần chữ</td></tr>
<tr><td>Độ khó dựa trên dữ liệu</td><td>Có playtest 5 người</td><td>2 vòng, có bảng phân loại cái chết</td><td>Đạt mọi ngưỡng; mỗi thay đổi có số trước/sau</td></tr>
<tr><td>Phạm vi và hoàn thành</td><td>Chơi được từ đầu tới cuối</td><td>Không lỗi chặn, đúng hạn</td><td>Có danh sách đã cắt kèm lý do; bản build chạy ngay trên máy người lạ</td></tr>
<tr><td>Portfolio</td><td>Có video và link chơi</td><td>Bài viết nêu 3 quyết định thiết kế</td><td>Có bảng số trước/sau, video 60–90 giây mở bằng khoảnh khắc hay nhất</td></tr></table>

<h3>Đưa vào portfolio</h3>
<ul>
<li><b>Video 60–90 giây:</b> 5 giây đầu là khoảnh khắc chuyển giai đoạn; sau đó mỗi đòn của trùm một cảnh ngắn; kết bằng cảnh thắng.</li>
<li><b>Bài viết 800–1.200 chữ:</b> đề bài và danh sách không làm · 3 quyết định thiết kế (vì sao chọn, bỏ gì) · bảng dữ liệu vòng 1 và vòng 2 · một điều bạn sẽ làm khác.</li>
<li><b>Ảnh:</b> bản vẽ đấu trường, bảng đặc tả đòn, biểu đồ số lần thử trước/sau.</li>
</ul>

<h3>Mổ xẻ: trùm đầu của Hollow Knight</h3>
<p>Trùm áo giáp to lớn đầu game (False Knight) có ít đòn, mỗi đòn có tư thế chuẩn bị rõ và lớn hơn nhân vật rất nhiều, nên người chơi đọc được dù mới cầm tay cầm. Sau khi bị đánh đủ, áo giáp ngã xuống và để lộ một điểm yếu trong thời gian ngắn: người chơi thấy rõ “lúc này là lúc tấn công”. Bài học nghề: trùm đầu không cần nhiều đòn, cần ít đòn đọc được và một nhịp “mở cửa” rõ ràng cho người chơi đáp trả.</p>

<h3>Lỗi hay gặp và bẫy phạm vi</h3>
<ul>
<li><b>Làm hệ thống trước khi có trận đánh:</b> tuần 1 dựng kho đồ, menu, lưu game. Trận đánh là sản phẩm; mọi thứ khác là phụ.</li>
<li><b>Đồ hoạ trước, cảm giác sau:</b> mua gói nhân vật đẹp rồi mất 4 ngày ghép animation. Hộp xám tới tuần 3.</li>
<li><b>Trùm khó vì nhanh chứ không vì đọc được:</b> rút thời gian báo xuống 0,3 giây cho “khó” thì người chơi đổ lỗi cho game.</li>
<li><b>Giai đoạn 2 chỉ là tăng máu và sát thương:</b> nó phải kiểm tra một điều mới hoặc kết hợp hai điều đã học.</li>
<li><b>Chỉ test với bạn bè hay chơi Souls:</b> số liệu đẹp giả. Cần cả người ít chơi.</li>
<li><b>Sửa mọi góp ý:</b> người chơi chỉ đúng triệu chứng, bạn quyết định cách chữa.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đề bài có danh sách không làm, ký tên với chính mình</li><li>Bảng đặc tả có thời gian báo và thời gian hở cho mọi đòn</li><li>Bản chơi được đầu tiên xong trong tuần 1</li><li>2 vòng playtest, mỗi vòng ≥ 5 người mới, cùng cách đo</li><li>Mọi cái chết được phân loại; tỉ lệ chết không công bằng ≤ 20%</li><li>Trang portfolio có video, link chơi, bảng số trước/sau</li></ul>

<div class="deep">
<h3>Đào sâu: dự án này luyện gì cho người làm lâu năm</h3>
<p><b>Tâm lý nhắm tới: thua mà vẫn muốn thử lại.</b> Theo thuyết quy nguyên nhân (Weiner, 1985), người ta tiếp tục cố khi tin nguyên nhân thất bại nằm ở mình và sửa được. Báo hiệu rõ, thời gian hở đủ và thử lại trong vài giây là ba công cụ để người chơi đổ lỗi đúng chỗ. Cảm giác “mình giỏi lên” chính là nhu cầu năng lực (competence) trong thuyết tự quyết (Ryan, Rigby, Przybylski, 2006); số lần thử giảm dần là bằng chứng đo được của nó.</p>
<p><b>Kỹ năng người làm lâu năm cần, dự án này ép bạn luyện:</b></p>
<ul>
<li><b>Giữ phạm vi:</b> người mới thêm tính năng; người lâu năm cắt tính năng để thứ còn lại tốt hơn. Danh sách “không làm” là bằng chứng bạn biết cắt.</li>
<li><b>Viết ra số trước khi làm:</b> thời gian báo, thời gian hở, giá thể lực là giả thuyết; playtest là thí nghiệm. Không có số thì không biết mình sửa đúng hay sai.</li>
<li><b>Đọc dữ liệu thay vì đọc cảm xúc:</b> “game khó quá” là triệu chứng; “40% cái chết do một đòn không ai thấy” là chẩn đoán.</li>
<li><b>Chịu trách nhiệm trọn một trải nghiệm:</b> từ giấy tới bản build người lạ chơi được. Nhà tuyển dụng tin bản build hơn tin tài liệu.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<p>Người làm nghề chạy dự án nhỏ như một đợt sản xuất thu nhỏ:</p>
<ol>
<li><b>Khoá đề bài ngày 1:</b> viết đề bài, danh sách không làm, ngày nộp. Dán lên chỗ dễ thấy. Mọi ý tưởng mới ghi vào “để sau”, không làm ngay.</li>
<li><b>Ước lượng rồi nhân đôi:</b> người ta hay đánh giá thấp thời gian cần (ảo tưởng lập kế hoạch, Buehler và cộng sự 1994). Mỗi việc ước lượng xong, nhân 1,5–2.</li>
<li><b>Bản build chạy được mỗi ngày:</b> cuối ngày luôn có một bản chơi được, lưu lên Git. Không bao giờ để game hỏng qua đêm.</li>
<li><b>Nhật ký quyết định:</b> mỗi thay đổi số một dòng: ngày, đổi gì, vì sao, số liệu nào. Đây là nguyên liệu của bài viết portfolio.</li>
<li><b>Kịch bản playtest giống nhau mỗi vòng:</b> cùng câu mở đầu, cùng câu hỏi, cùng bảng ghi. Đổi cách đo là mất khả năng so sánh.</li>
<li><b>Đóng băng tính năng cuối tuần 2:</b> sau đó chỉ chỉnh số, sửa lỗi, đánh bóng.</li>
</ol>
</div>`,
      takeaways: [
        "Phạm vi nhỏ là điều kiện để làm tốt: một đấu trường, một quái, một trùm hai giai đoạn",
        "Mọi đòn có báo hiệu và thời gian hở ghi bằng số; chết phải đổ lỗi được cho chính mình",
        "Phân loại từng cái chết; sửa theo dữ liệu, đo lại với người mới",
        "Portfolio cho thấy quyết định và số trước/sau, không chỉ cảnh đẹp"
      ],
      exercise: "Viết đề bài và danh sách không làm cho trận đánh của bạn, lập bảng đặc tả đòn của trùm, làm bản chơi được đầu tiên trong tuần 1, rồi chạy 2 vòng playtest theo đúng cách đo trong bài.",
      quiz: [
        { q: "Cuối tuần 1, trận trùm mới xong giai đoạn 1. Bạn có ý tưởng hệ thống trang bị rất hay. Nên làm gì?", o: ["Làm ngay, vì ý tưởng hay thường khó nghĩ lại lần nữa", "Ghi vào “để sau”, làm xong 2 giai đoạn trước", "Bỏ giai đoạn 2 của trùm, thay bằng hệ thống trang bị", "Hoãn playtest thêm một tuần để kịp làm trang bị"], a: 1, e: "Đề bài đã có danh sách không làm. Playtest đúng hạn quan trọng hơn mọi tính năng mới; ý tưởng ghi lại để dùng cho dự án sau." },
        { q: "Vòng 1 có 50 lần chết: 22 lần “không thấy đòn tới”, 4 lần “điều khiển không nghe lời”, còn lại là hiểu và tự sửa được. Tỉ lệ chết không công bằng là bao nhiêu, đã đạt ngưỡng 20% chưa?", o: ["44%, chưa đạt", "52%, chưa đạt", "18%, đã đạt", "8%, đã đạt"], a: 1, e: "(22 + 4) / 50 = 52%. Cao hơn nhiều ngưỡng 20%: cần sửa báo hiệu và điều khiển trước khi chỉnh độ khó." },
        { q: "Giai đoạn 2 của trùm nên làm gì là tốt nhất?", o: ["Nhân đôi máu và sát thương của trùm cho khó hơn", "Thêm 6 đòn mới hoàn toàn để người chơi bất ngờ", "Kiểm tra điều GĐ1 dạy, thêm tối đa 2 biến tấu", "Đổi sang một thể loại khác để tạo bất ngờ lớn"], a: 2, e: "Giai đoạn 2 là bài kiểm tra: dựa trên kiến thức người chơi vừa học và đẩy thêm một bước, không bắt học lại từ đầu." }
      ]
    },
    {
      id: "c2", lane: "capstone", tier: 4, time: "3–4 tuần",
      title: "Dự án 2: Chuỗi 8 màn giải đố",
      summary: "Làm 8 màn giải đố quanh một cơ chế chính: giới thiệu, luyện, biến tấu, kết hợp. Có sơ đồ phụ thuộc giữa các màn, kiểm tra lời giải và 2 vòng playtest đo thời gian giải.",
      goals: [
        "Chọn một cơ chế chính đủ sâu và viết luật của nó trong 3 câu",
        "Xếp 8 màn theo nhịp giới thiệu → luyện → biến tấu → kết hợp, có sơ đồ phụ thuộc",
        "Kiểm tra lời giải: không có đường tắt bỏ qua ý chính của màn",
        "Đo thời gian giải và số người kẹt qua 2 vòng playtest, sửa theo dữ liệu"
      ],
      body: `
<h3>Đề bài</h3>
<p><b>Mục tiêu:</b> một chuỗi 8 màn chơi trong khoảng 30 phút, xây quanh <b>một</b> cơ chế chính, sao cho người chơi tự khám phá ra hệ quả của luật mà không cần chữ hướng dẫn. Thứ bạn chứng minh: biết dạy bằng màn chơi, biết tạo khoảnh khắc “à, ra thế” (aha), và biết kiểm tra lời giải.</p>
${RULE_ORIGINAL}
<table><tr><th>Phải có</th><th>Giới hạn</th></tr>
<tr><td>1 cơ chế chính, viết được luật trong 3 câu</td><td>Tối đa 1 yếu tố phụ (thêm vào ở màn 4–5)</td></tr>
<tr><td>8 màn, có nút làm lại màn (reset) và lùi bước (undo) nếu là game theo lượt</td><td>Lưới nhỏ (tối đa khoảng 10 × 10), không có thời gian đếm ngược</td></tr>
<tr><td>Màn 1 dạy luật không cần chữ</td><td>Tối đa 1 dòng chữ trong cả chuỗi</td></tr>
<tr><td>Màn hình chọn màn hoặc chuyển màn liền mạch</td><td>Không truyện, không nhân vật nói, không cốt truyện phân nhánh</td></tr></table>
<p><b>Không làm:</b> nhiều cơ chế cho “phong phú”, sinh màn ngẫu nhiên, hệ thống sao và điểm, bảng xếp hạng, cửa hàng gợi ý. Mỗi yếu tố mới nhân số tổ hợp phải kiểm tra lên nhiều lần.</p>
<p><b>Công cụ gợi ý:</b> <b>PuzzleScript</b> (miễn phí, chạy trên trình duyệt, viết luật bằng vài dòng, rất hợp với game theo lượt trên lưới) là đường nhanh nhất. Nếu cơ chế cần vật lý hoặc thời gian thực, dùng Unity hoặc Godot. Trước mọi thứ: làm bản giấy bằng ô vuông và đồng xu.</p>

<h3>Tài liệu bắt buộc</h3>
<ol>
<li><b>Trang một trang:</b> câu mô tả trải nghiệm, luật chính trong 3 câu, yếu tố phụ, cảm giác muốn tạo, danh sách không làm.</li>
<li><b>Đặc tả cơ chế:</b> mọi tương tác giữa các vật trong game dưới dạng bảng (A gặp B thì sao), kể cả trường hợp lạ: đứng yên, đẩy vào góc, hai thứ cùng lúc.</li>
<li><b>Kế hoạch màn:</b> bảng 8 màn (ý chính, thời gian giải mục tiêu, cần biết gì trước) + sơ đồ phụ thuộc + lời giải viết ra cho từng màn.</li>
</ol>

<h3>Bốn nhịp: giới thiệu → luyện → biến tấu → kết hợp</h3>
<ul>
<li><b>Giới thiệu:</b> màn an toàn, gần như chỉ có một đường đi, người chơi thấy luật xảy ra.</li>
<li><b>Luyện:</b> dùng luật trong tình huống có lựa chọn; bắt đầu có cách đi sai.</li>
<li><b>Biến tấu (twist):</b> một hệ quả mới của chính luật cũ mà người chơi chưa nghĩ tới. Đây là chỗ tạo khoảnh khắc aha.</li>
<li><b>Kết hợp:</b> dùng hai điều đã biết cùng lúc. Không dạy điều mới ở đây.</li>
</ul>

<h3>Ví dụ làm mẫu: “Rễ Theo Chân”</h3>
<p>Game giả định: người chơi là một hạt mầm đi trên lưới. <b>Luật chính:</b> mỗi ô vừa rời đi mọc thành một bức tường dây leo; không ai đi qua dây leo được; tới chậu đất là thắng. <b>Yếu tố phụ (từ màn 4):</b> đá trên mặt băng trượt cho tới khi chạm tường. Thời gian là mục tiêu cho người chơi lần đầu.</p>
<table><tr><th>Màn</th><th>Nhịp</th><th>Ý chính</th><th>Cần biết trước</th><th>Mục tiêu</th></tr>
<tr><td>1</td><td>Giới thiệu</td><td>Hành lang chữ L: thấy dây leo mọc sau lưng</td><td>—</td><td>0:30</td></tr>
<tr><td>2</td><td>Luyện</td><td>Phải ghé 2 bông hoa trước khi tới chậu: thứ tự quan trọng</td><td>1</td><td>1:30</td></tr>
<tr><td>3</td><td>Luyện</td><td>Đi xoắn ốc để không tự nhốt mình</td><td>2</td><td>3:00</td></tr>
<tr><td>4</td><td>Giới thiệu B</td><td>Đá trượt trên băng, dừng ở tường có sẵn</td><td>1</td><td>1:00</td></tr>
<tr><td>5</td><td>Biến tấu</td><td>Dây leo của mình là tường: dùng nó chặn đá</td><td>3, 4</td><td>4:00</td></tr>
<tr><td>6</td><td>Kết hợp</td><td>Chặn đá và giữ đường về chậu</td><td>5</td><td>5:00</td></tr>
<tr><td>7</td><td>Kết hợp</td><td>2 hòn đá, thứ tự chặn quyết định</td><td>6</td><td>7:00</td></tr>
<tr><td>8</td><td>Tổng kết</td><td>Mọi ý trên trong một màn rộng hơn</td><td>7</td><td>8:00</td></tr></table>
<p>Tổng thời gian mục tiêu: 0,5 + 1,5 + 3 + 1 + 4 + 5 + 7 + 8 = 30 phút. <b>Sơ đồ phụ thuộc</b> viết dạng mũi tên: 1 → 2 → 3; 1 → 4; (3 + 4) → 5 → 6 → 7 → 8. Nếu một màn cần một ý mà không màn nào trước đó dạy, sơ đồ sẽ lộ ngay chỗ hổng.</p>
<p><b>Kiểm tra lời giải:</b> với mỗi màn, viết lời giải dạng chuỗi bước (vd. “phải, phải, lên, trái…”), chơi lại đúng chuỗi đó sau mỗi lần sửa màn. Rồi tự hỏi: “Có cách nào thắng mà <b>không cần</b> ý chính của màn không?” Nếu có (đường tắt, cheese), chặn nó lại; màn mà người chơi thắng bằng đường tắt thì không dạy được gì. Không bắt buộc chỉ có một lời giải, nhưng mọi lời giải phải đi qua ý chính.</p>

<h3>Các mốc theo tuần</h3>
<table><tr><th>Mốc</th><th>Thời điểm</th><th>Phải nộp</th></tr>
<tr><td>Bản giấy</td><td>Tuần 1, ngày 1–2</td><td>3 tài liệu, 8 màn vẽ trên giấy ô vuông, 2 người thử bản giấy</td></tr>
<tr><td>Bản chơi được đầu tiên</td><td>Cuối tuần 1</td><td>Cơ chế chạy đúng bảng tương tác; màn 1–5 chơi được</td></tr>
<tr><td>Playtest vòng 1</td><td>Đầu tuần 2</td><td>Đủ 8 màn, lời giải đã kiểm, ghi chép của 5 người</td></tr>
<tr><td>Sửa</td><td>Giữa – cuối tuần 2</td><td>Sửa màn theo dữ liệu, chạy lại chuỗi lời giải mọi màn</td></tr>
<tr><td>Playtest vòng 2</td><td>Đầu tuần 3</td><td>5 người mới, cùng cách đo</td></tr>
<tr><td>Đánh bóng</td><td>Cuối tuần 3</td><td>Âm thanh khi di chuyển, khi thắng; hiệu ứng nhỏ khi luật xảy ra</td></tr>
<tr><td>Trang portfolio</td><td>Tuần 4</td><td>Bản chơi trên web, video, bài viết</td></tr></table>

<h3>Cách playtest</h3>
<ul>
<li><b>Ít nhất 5 người</b> chưa thấy game, có cả người hay chơi giải đố và người ít chơi.</li>
<li><b>Không gợi ý.</b> Nếu ai kẹt quá 3 lần thời gian mục tiêu, cho phép bỏ qua màn và ghi lại.</li>
<li><b>Đo mỗi màn:</b> thời gian giải, số lần làm lại, có bỏ qua không, có giải bằng cách khác ý định không.</li>
<li><b>Sau mỗi màn hỏi một câu:</b> “Mẹo của màn này là gì?” Nếu họ nói đúng ý chính bằng lời của họ, màn đã dạy được.</li>
<li><b>Quan sát khoảnh khắc aha:</b> cười, nói “à”, ngồi thẳng dậy, đi một mạch không dừng sau lúc dừng lâu.</li>
</ul>
<table><tr><th>Chỉ số</th><th>Ngưỡng đạt</th></tr>
<tr><td>Thời gian giải trung vị mỗi màn</td><td>Trong khoảng 0,5–2 lần mục tiêu</td></tr>
<tr><td>Số người giải được màn biến tấu không cần bỏ qua</td><td>≥ 4/5</td></tr>
<tr><td>Số người nói đúng ý chính của mỗi màn</td><td>≥ 4/5</td></tr>
<tr><td>Số màn bị giải bằng đường tắt</td><td>0</td></tr>
<tr><td>Số người chơi hết 8 màn</td><td>≥ 4/5</td></tr></table>
<p><b>Ví dụ dữ liệu trước/sau (minh hoạ):</b> vòng 1, màn 5 có trung vị 11 phút (gần 3 lần mục tiêu 4:00), chỉ 2/5 người giải. Ba người kẹt nói “không biết đá dừng lại ở đâu ngoài tường”. Nguyên nhân: màn 4 chưa bao giờ cho thấy đá dừng ở dây leo. Sửa: trong màn 4 đặt sẵn một đoạn dây leo trên đường trượt (gieo trước ý), không thêm màn mới. Vòng 2: màn 5 trung vị 4:30, 4/5 người giải, 4/5 nói đúng mẹo.</p>

<h3>Bảng chấm</h3>
<table><tr><th>Tiêu chí</th><th>Đạt</th><th>Khá</th><th>Tốt</th></tr>
<tr><td>Cơ chế chính</td><td>Luật rõ, chạy đúng</td><td>Luật viết được trong 3 câu, có bảng tương tác đủ trường hợp</td><td>Từ luật đơn giản sinh ra ít nhất 1 hệ quả bất ngờ dùng làm màn biến tấu</td></tr>
<tr><td>Nhịp 8 màn</td><td>Màn khó dần</td><td>Đủ 4 nhịp, có sơ đồ phụ thuộc</td><td>Mỗi màn dạy đúng 1 ý; ≥ 4/5 người nói đúng ý chính mọi màn</td></tr>
<tr><td>Lời giải</td><td>Mọi màn giải được</td><td>Có chuỗi lời giải ghi lại, chạy lại sau mỗi lần sửa</td><td>0 đường tắt qua 2 vòng playtest</td></tr>
<tr><td>Dạy không cần chữ</td><td>Có hướng dẫn ngắn</td><td>Tối đa 1 dòng chữ</td><td>Không chữ; mọi người hiểu luật ở màn 1</td></tr>
<tr><td>Dữ liệu playtest</td><td>Có 5 người</td><td>2 vòng, có thời gian từng màn</td><td>Đạt mọi ngưỡng, có số trước/sau cho từng thay đổi</td></tr>
<tr><td>Portfolio</td><td>Video và link chơi</td><td>Bài viết có sơ đồ phụ thuộc</td><td>Có biểu đồ thời gian giải từng màn hai vòng và giải thích một lần sửa</td></tr></table>

<h3>Đưa vào portfolio</h3>
<ul>
<li><b>Video 60–90 giây:</b> màn 1 tua nhanh, rồi tập trung vào khoảnh khắc biến tấu ở màn 5 (để người xem tự đoán trước 2 giây), kết ở màn 8.</li>
<li><b>Bài viết 800–1.200 chữ:</b> luật 3 câu · bảng 8 màn và sơ đồ phụ thuộc · một màn bị sửa kèm số trước/sau · một màn bị cắt và vì sao.</li>
<li><b>Ảnh:</b> bản giấy và bản trong game cạnh nhau, biểu đồ thời gian giải.</li>
</ul>

<h3>Mổ xẻ: Portal</h3>
<p>Các phòng thử nghiệm đầu Portal dạy cổng dịch chuyển từng bước: đầu tiên người chơi chỉ đi qua cổng có sẵn, sau đó tự đặt một đầu, rồi mới tự đặt cả hai. Chỉ khi đã quen, game mới dạy một hệ quả của chính luật cũ: lao xuống một cổng thì bay ra cổng kia với cùng tốc độ. Bản chơi có phần bình luận của đội làm game (developer commentary) kể rằng nhiều phòng được sửa nhiều lần sau khi xem người chơi thử. Bài học nghề: biến tấu hay nhất không thêm luật, mà để người chơi thấy luật cũ theo một cách mới.</p>

<h3>Lỗi hay gặp và bẫy phạm vi</h3>
<ul>
<li><b>Màn khó vì rối, không vì hay:</b> nhiều vật trên màn che mất ý chính. Bỏ mọi thứ không cần cho lời giải.</li>
<li><b>Màn thử “đọc ý tác giả”:</b> chỉ có một bước đi đúng mà không có lý do nào để nghĩ tới nó. Biến tấu phải suy ra được từ luật đã biết.</li>
<li><b>Thêm cơ chế thứ 3, thứ 4:</b> 8 màn không đủ chỗ cho nhiều cơ chế; mỗi cơ chế mới chỉ kịp giới thiệu mà không kịp đào sâu.</li>
<li><b>Không kiểm lời giải sau khi sửa:</b> sửa một ô có thể làm màn không giải được hoặc mở đường tắt.</li>
<li><b>Tự test:</b> bạn biết lời giải, nên bạn không thể thấy màn khó thế nào.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Luật chính trong 3 câu, bảng tương tác đủ trường hợp lạ</li><li>8 màn đủ 4 nhịp, sơ đồ phụ thuộc không có ý nào chưa được dạy</li><li>Chuỗi lời giải mỗi màn, chạy lại sau mọi lần sửa; 0 đường tắt</li><li>2 vòng playtest, mỗi vòng ≥ 5 người mới, đo thời gian từng màn</li><li>≥ 4/5 người nói đúng ý chính của mỗi màn</li><li>Trang portfolio có biểu đồ trước/sau</li></ul>

<div class="deep">
<h3>Đào sâu: dự án này luyện gì cho người làm lâu năm</h3>
<p><b>Tâm lý nhắm tới: khoảnh khắc tự hiểu ra.</b> Người chơi giải đố không mua lời giải, họ mua cảm giác “mình đã nghĩ ra”. Cảm giác đó chỉ có khi lời giải suy ra được từ thứ họ đã biết, và họ phải tự đi bước cuối. Nếu bạn dạy quá kỹ thì không còn gì để tự hiểu; dạy quá ít thì người chơi đổ lỗi cho màn. Đó cũng là chuyện tải nhận thức (cognitive load, Sweller 1988): mỗi màn chỉ nên bắt người chơi giữ trong đầu một ý mới, các ý khác phải đã thành thói quen.</p>
<p><b>Kỹ năng người làm lâu năm cần:</b></p>
<ul>
<li><b>Thiết kế từ ràng buộc:</b> một cơ chế, 8 màn. Ít nguyên liệu buộc bạn đào sâu thay vì trải rộng.</li>
<li><b>Nghĩ theo phụ thuộc:</b> giống như sắp xếp nội dung một game lớn, mỗi màn là một mắt xích; sơ đồ phụ thuộc là công cụ dùng được cho cả nhiệm vụ, kỹ năng, khu vực.</li>
<li><b>Kiểm thử có hệ thống:</b> chuỗi lời giải ghi lại là bài kiểm tra tự động bằng tay; người làm lâu năm không tin “chắc vẫn chạy”.</li>
<li><b>Biết nhìn bằng mắt người lạ:</b> bạn không bao giờ thấy lại màn của mình lần đầu; chỉ playtest mới cho bạn thấy.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<ol>
<li><b>Giấy trước, máy sau:</b> vẽ 15–20 màn trên giấy ô vuông, giữ 8 màn tốt nhất. Cắt màn ở giấy rẻ hơn cắt màn trong máy rất nhiều.</li>
<li><b>Thiết kế ngược từ biến tấu:</b> tìm khoảnh khắc aha trước (màn 5), rồi hỏi “người chơi cần biết gì để tự nghĩ ra điều này?” và dựng các màn 1–4 để dạy đúng những thứ đó.</li>
<li><b>Mỗi màn một câu:</b> viết ý chính của màn trong một câu trên đầu file màn. Không viết được thì màn chưa có ý.</li>
<li><b>Kho lời giải:</b> một file lưu chuỗi lời giải mọi màn; sau mỗi lần sửa, chạy lại toàn bộ.</li>
<li><b>Sắp lại thứ tự theo dữ liệu:</b> nếu màn 7 giải nhanh hơn màn 6, đổi chỗ chúng; thứ tự là công cụ chỉnh độ khó rẻ nhất.</li>
</ol>
</div>`,
      takeaways: [
        "Một cơ chế chính, luật trong 3 câu; độ sâu đến từ hệ quả, không từ số cơ chế",
        "8 màn theo nhịp giới thiệu, luyện, biến tấu, kết hợp; sơ đồ phụ thuộc lộ chỗ hổng",
        "Mọi lời giải phải đi qua ý chính; chạy lại chuỗi lời giải sau mỗi lần sửa",
        "Đo thời gian giải từng màn và hỏi người chơi “mẹo là gì” để biết màn có dạy được không"
      ],
      exercise: "Chọn một cơ chế chính, viết luật trong 3 câu, vẽ 15 màn trên giấy rồi giữ lại 8 theo 4 nhịp. Lập sơ đồ phụ thuộc, ghi lời giải, làm bản chơi được và chạy 2 vòng playtest.",
      quiz: [
        { q: "Màn 6 có thời gian mục tiêu 5 phút. Thời gian giải của 5 người: 3, 4, 14, 6, 16 phút. Trung vị là bao nhiêu và có đạt ngưỡng 0,5–2 lần mục tiêu không?", o: ["8,6 phút, không đạt", "6 phút, đạt", "4 phút, đạt", "14 phút, không đạt"], a: 1, e: "Xếp lại: 3, 4, 6, 14, 16 → trung vị 6 phút, nằm trong 2,5–10 phút. Nhưng 2 người mất 14–16 phút: nên xem họ kẹt ở đâu dù trung vị đạt." },
        { q: "Một người giải màn biến tấu bằng một đường tắt không cần ý chính. Nên làm gì?", o: ["Giữ nguyên, vì người chơi đã sáng tạo ra cách riêng", "Thêm một dòng chữ nhắc người chơi đi đúng cách", "Bỏ luôn màn biến tấu khỏi chuỗi cho an toàn", "Sửa màn để chặn đường tắt, chạy lại mọi lời giải"], a: 3, e: "Màn bị đi tắt không dạy được ý chính, các màn sau dựa vào ý đó sẽ hỏng. Chặn đường tắt và kiểm lại toàn bộ chuỗi lời giải." },
        { q: "Màn kết hợp (màn 6–8) không nên làm điều gì?", o: ["Dạy một ý hoàn toàn mới", "Dùng hai điều đã biết cùng lúc", "Có lưới rộng hơn màn đầu", "Có thời gian giải dài hơn"], a: 0, e: "Màn kết hợp kiểm tra những gì đã học. Dạy ý mới ở đây làm người chơi vừa học vừa bị kiểm tra, dễ kẹt và bỏ cuộc." }
      ]
    },
    {
      id: "c3", lane: "capstone", tier: 4, time: "3–4 tuần",
      title: "Dự án 3: Một đoạn kinh dị 10 phút",
      summary: "Làm một đoạn kinh dị chơi khoảng 10 phút: một mối đe doạ, âm thanh làm trước, tối đa 2 cú hù, một phòng an toàn. Vẽ đường cong căng thẳng rồi đo nó trên người chơi thật.",
      goals: [
        "Lên đường cong căng thẳng theo phút trước khi dựng màn",
        "Thiết kế một mối đe doạ duy nhất, nhận ra được bằng âm thanh",
        "Dùng tối đa 2 cú hù và một phòng an toàn đúng lúc",
        "So đường cong dự kiến với đường cong người chơi vẽ lại qua 2 vòng playtest"
      ],
      body: `
<h3>Đề bài</h3>
<p><b>Mục tiêu:</b> một đoạn chơi khoảng 10 phút mà người chơi <b>sợ vì chờ đợi</b>, không chỉ vì giật mình. Thứ bạn chứng minh: biết điều khiển nhịp căng – chùng, biết dùng âm thanh làm công cụ thiết kế, biết đo một cảm xúc khó đo.</p>
${RULE_ORIGINAL}
<table><tr><th>Phải có</th><th>Giới hạn</th></tr>
<tr><td>1 không gian nhỏ (3–6 phòng hoặc một hành lang dài)</td><td>Không bản đồ lớn, không kho đồ, không chiến đấu</td></tr>
<tr><td>1 mối đe doạ duy nhất, có “chữ ký” âm thanh riêng</td><td>Không thêm quái thứ hai “cho đa dạng”</td></tr>
<tr><td>1 mục tiêu đơn giản (tìm 3 thứ, mở một cánh cửa…)</td><td>Tối đa 3 mục tiêu nhỏ; không giải đố khó (kẹt là hết sợ)</td></tr>
<tr><td>Tối đa 2 cú hù (jump scare)</td><td>Cú hù thứ 3 trở đi bị cấm</td></tr>
<tr><td>1 phòng an toàn: nơi mối đe doạ không vào được</td><td>Người chơi phải nhận ra nó an toàn mà không cần chữ</td></tr>
<tr><td>Kết thúc rõ (thoát ra, hoặc một hình ảnh cuối)</td><td>Không cần giải thích hết mối đe doạ là gì</td></tr></table>
<p><b>Không làm:</b> máu me thay cho căng thẳng, nhiều quái, hệ thống pin đèn phức tạp, câu đố mã số, cốt truyện dài trong ghi chú. <b>Công cụ gợi ý:</b> Unity hoặc Godot (3D góc nhìn thứ nhất hoặc 2D nhìn từ trên xuống đều được). Đồ hoạ thô, ánh sáng tối và âm thanh tốt đáng sợ hơn đồ hoạ đẹp mà im lặng.</p>

<h3>Tài liệu bắt buộc</h3>
<ol>
<li><b>Trang một trang:</b> câu mô tả cảm giác, mối đe doạ trong 2 câu (nó muốn gì, nó nhận ra người chơi bằng gì), luật của nó, danh sách không làm.</li>
<li><b>Đặc tả cơ chế:</b> người chơi làm được gì (đi, nấp, cầm đèn…), mối đe doạ hành xử thế nào (đi tuần, nghe tiếng, đuổi bao lâu), người chơi thua thì sao (trở lại điểm nào).</li>
<li><b>Kế hoạch căng thẳng:</b> bảng theo phút (mức căng thẳng dự kiến 1–5, chuyện xảy ra, âm thanh, ánh sáng) + bản vẽ không gian + <b>danh sách âm thanh</b> làm trước mọi hình ảnh.</li>
</ol>

<h3>Âm thanh trước</h3>
<p>Trong kinh dị, tai nhận tin trước mắt: tiếng đến từ chỗ không nhìn thấy, nên não phải tự tưởng tượng. Làm danh sách âm thanh trước khi làm hình: tiếng nền của từng phòng, tiếng chữ ký của mối đe doạ (khi xa, khi gần), tiếng bước chân người chơi trên từng mặt sàn, tiếng của phòng an toàn, và <b>chỗ im lặng</b>. Im lặng đột ngột sau tiếng nền đều là một trong những tín hiệu mạnh nhất bạn có.</p>

<h3>Ví dụ làm mẫu: “Trạm Bơm Ca Đêm”</h3>
<p>Game giả định: người chơi là nhân viên trực đêm ở trạm bơm nước, phải đóng 3 van trước khi nước lên. Mối đe doạ: một thứ sống trong mương thoát nước, đi theo tiếng động, báo trước bằng tiếng nước nhỏ giọt dồn dập. Phòng an toàn: phòng trực có đèn vàng và chiếc radio; khi radio còn phát, thứ đó không vào. Số liệu là số minh hoạ.</p>
<table><tr><th>Phút</th><th>Căng thẳng dự kiến (1–5)</th><th>Chuyện xảy ra</th><th>Âm thanh</th></tr>
<tr><td>0–2</td><td>1</td><td>Phòng trực, nghe radio, nhận việc</td><td>Radio, tiếng máy bơm đều</td></tr>
<tr><td>2–4</td><td>2</td><td>Đóng van 1, mọi thứ bình thường nhưng hơi lạ</td><td>Máy bơm, giọt nước xa</td></tr>
<tr><td>4–5</td><td>3</td><td>Thấy một cái bóng dưới mương, nó biến mất</td><td>Giọt nước dồn dập rồi tắt</td></tr>
<tr><td>5–7</td><td>4</td><td>Đi tới van 2, phải đi chậm để không gây tiếng</td><td>Máy bơm tắt, chỉ còn tiếng thở và bước chân</td></tr>
<tr><td>7</td><td>5</td><td><b>Cú hù 1:</b> đóng van 2, thứ đó trồi lên ngay mép mương</td><td>Im 2 giây trước, rồi tiếng nước vỡ</td></tr>
<tr><td>7–8</td><td>2</td><td>Chạy về phòng an toàn, thở</td><td>Radio, đèn vàng</td></tr>
<tr><td>8–9,5</td><td>4 → 5</td><td>Van 3 ở cuối đường hầm; bị đuổi trên đường về</td><td>Giọt nước gần dần</td></tr>
<tr><td>9,5</td><td>5</td><td><b>Cú hù 2:</b> radio tắt ngay khi về tới cửa phòng trực</td><td>Im lặng hoàn toàn</td></tr>
<tr><td>9,5–10</td><td>3</td><td>Hình ảnh cuối, màn hình đen</td><td>Một giọt nước</td></tr></table>
<p>Đường cong có hai đỉnh, giữa chúng là một lần chùng xuống ở phòng an toàn. Không có chùng thì người chơi chai lì; nhịp căng – chùng giống cách đạo diễn AI của Left 4 Dead (AI Director) dồn căng thẳng, giữ đỉnh, rồi cho người chơi nghỉ (Booth, 2009). Cú hù 2 phá chính phòng an toàn: nó chỉ hiệu quả vì người chơi đã tin phòng đó an toàn.</p>

<h3>Các mốc theo tuần</h3>
<table><tr><th>Mốc</th><th>Thời điểm</th><th>Phải nộp</th></tr>
<tr><td>Giấy và hộp xám</td><td>Tuần 1, ngày 1–3</td><td>3 tài liệu, danh sách âm thanh, không gian hộp xám đi lại được</td></tr>
<tr><td>Bản chơi được đầu tiên</td><td>Cuối tuần 1</td><td>Đi hết từ đầu tới cuối, có tiếng nền và tiếng chữ ký, mối đe doạ đơn giản</td></tr>
<tr><td>Playtest vòng 1</td><td>Đầu tuần 2</td><td>Đủ 2 cú hù, phòng an toàn, ghi chép của 5 người</td></tr>
<tr><td>Sửa</td><td>Giữa – cuối tuần 2</td><td>So đường cong, sửa chỗ phẳng và chỗ lạc đường</td></tr>
<tr><td>Playtest vòng 2</td><td>Đầu tuần 3</td><td>5 người mới, cùng cách đo</td></tr>
<tr><td>Đánh bóng</td><td>Cuối tuần 3</td><td>Ánh sáng, âm thanh 3D, chỉnh âm lượng từng tiếng</td></tr>
<tr><td>Trang portfolio</td><td>Tuần 4</td><td>Bản build, video, bài viết</td></tr></table>

<h3>Cách playtest</h3>
<ul>
<li><b>Ít nhất 5 người</b>, đeo tai nghe, phòng tối nếu được. Không báo trước có bao nhiêu cú hù.</li>
<li><b>Quay mặt người chơi</b> (xin phép trước) hoặc ngồi bên cạnh ghi: giật mình, nín thở, lùi người, nói “thôi”, cười căng.</li>
<li><b>Ghi chỗ lạc đường:</b> bất kỳ lúc nào người chơi đi vòng quá 60 giây không biết đi đâu. Lạc lâu là căng thẳng biến thành chán.</li>
<li><b>Sau khi chơi:</b> đưa tờ giấy có trục 0–10 phút, nhờ họ vẽ lại mức căng thẳng của mình (1–5). Hỏi: “Thứ đó trông thế nào, nghe thế nào?” và “Bạn thấy an toàn ở đâu?”</li>
</ul>
<table><tr><th>Chỉ số</th><th>Ngưỡng đạt</th></tr>
<tr><td>Số người có đỉnh căng thẳng tự vẽ lệch đỉnh dự kiến không quá 1 phút</td><td>≥ 4/5</td></tr>
<tr><td>Số người có phản ứng cơ thể thấy được ở ít nhất 1 cú hù</td><td>≥ 3/5</td></tr>
<tr><td>Số người tả mối đe doạ bằng âm thanh của nó</td><td>≥ 4/5</td></tr>
<tr><td>Số người nói phòng trực là nơi an toàn</td><td>≥ 4/5</td></tr>
<tr><td>Số lần lạc đường quá 60 giây (cả nhóm)</td><td>0–1</td></tr>
<tr><td>Thời gian chơi</td><td>8–13 phút</td></tr></table>
<p><b>Ví dụ dữ liệu trước/sau (minh hoạ):</b> vòng 1, đường cong người chơi vẽ phẳng ở mức 2 từ phút 2 tới phút 6 (dự kiến lên 4); 2/5 người lạc 3 phút tìm van 2, và khi gặp thứ đó họ đã hết sợ. Cú hù 1 chỉ 2/5 người thấy vì đang nhìn chỗ khác. Sửa: thêm vệt đèn dẫn tới van 2, cho giọt nước dồn dập phát <b>từ phía mép mương</b> 2 giây trước cú hù để kéo mắt người chơi. Vòng 2: 4/5 người có đỉnh khớp ±1 phút, 4/5 phản ứng ở cú hù 1, không ai lạc quá 60 giây, thời gian chơi trung vị 10,5 phút.</p>

<h3>Bảng chấm</h3>
<table><tr><th>Tiêu chí</th><th>Đạt</th><th>Khá</th><th>Tốt</th></tr>
<tr><td>Đường cong căng thẳng</td><td>Có kế hoạch theo phút</td><td>Có ít nhất 1 lần chùng xuống giữa hai đỉnh</td><td>≥ 4/5 người vẽ đỉnh khớp ±1 phút</td></tr>
<tr><td>Mối đe doạ</td><td>Một mối đe doạ có luật</td><td>Có chữ ký âm thanh, người chơi đoán được nó gần hay xa</td><td>≥ 4/5 người tả nó bằng tiếng; người chơi tự đổi cách đi vì nó</td></tr>
<tr><td>Cú hù</td><td>Tối đa 2</td><td>Mỗi cú có báo trước (im lặng, ánh sáng)</td><td>≥ 3/5 người phản ứng; cú thứ 2 dùng lại niềm tin người chơi đã có</td></tr>
<tr><td>Phòng an toàn</td><td>Có</td><td>Nhận ra không cần chữ (ánh sáng, âm thanh khác)</td><td>Phòng an toàn trở thành công cụ kể chuyện (bị phá hoặc thay đổi đúng lúc)</td></tr>
<tr><td>Dữ liệu playtest</td><td>5 người</td><td>2 vòng, có đường cong tự vẽ</td><td>Đạt mọi ngưỡng, có ảnh chồng đường cong dự kiến và thực tế</td></tr>
<tr><td>Portfolio</td><td>Video và link</td><td>Bài viết nêu 3 quyết định</td><td>Có hình chồng đường cong trước/sau và danh sách âm thanh</td></tr></table>

<h3>Đưa vào portfolio</h3>
<ul>
<li><b>Video 60–90 giây</b> có âm thanh tốt (người xem đeo tai nghe): một đoạn đi chậm có tiếng chữ ký, một cú hù, cảnh phòng an toàn. Không gộp cả hai cú hù vào video.</li>
<li><b>Bài viết 800–1.200 chữ:</b> đường cong dự kiến · danh sách âm thanh · ảnh chồng đường cong dự kiến với trung bình người chơi vẽ, vòng 1 và vòng 2 · vì sao chỉ 2 cú hù.</li>
</ul>

<h3>Mổ xẻ: Alien: Isolation</h3>
<p>Game xây gần như toàn bộ nỗi sợ quanh một sinh vật duy nhất không thể giết. Máy dò chuyển động phát tiếng bíp cho biết nó ở gần, nhưng khi giơ máy lên thì tầm nhìn bị che và tiếng bíp có thể khiến nó chú ý: âm thanh vừa là thông tin vừa là rủi ro. Trạm lưu game cần vài giây để lưu, trong lúc đó người chơi không làm gì được, nên ngay cả “chỗ an toàn” cũng không hoàn toàn an toàn. Bài học nghề: một mối đe doạ có luật rõ ràng đáng sợ hơn nhiều quái ngẫu nhiên, và công cụ giúp người chơi nên có cái giá.</p>

<h3>Lỗi hay gặp và bẫy phạm vi</h3>
<ul>
<li><b>Hù liên tục:</b> cú hù thứ 3, thứ 4 mất tác dụng vì người chơi quen dần (chai lì); đáng sợ là khoảng chờ trước cú hù.</li>
<li><b>Tối đến mức không thấy đường:</b> lạc đường giết chết nỗi sợ. Tối nhưng phải có đường dẫn rõ.</li>
<li><b>Mối đe doạ không luật:</b> nếu nó xuất hiện ngẫu nhiên và giết vô cớ, người chơi bực, không sợ.</li>
<li><b>Thua phạt quá nặng:</b> chơi lại 5 phút đầu thì lần thứ hai chẳng còn gì đáng sợ.</li>
<li><b>Làm hình trước âm thanh:</b> hết tuần 3 mới thêm tiếng thì không còn thời gian chỉnh nhịp.</li>
<li><b>Giải thích hết:</b> nói rõ thứ đó là gì thì trí tưởng tượng của người chơi ngừng làm việc.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Bảng căng thẳng theo phút có ít nhất 1 lần chùng</li><li>Một mối đe doạ, có luật và chữ ký âm thanh</li><li>Danh sách âm thanh xong trước hình ảnh</li><li>Tối đa 2 cú hù, mỗi cú có báo trước</li><li>Phòng an toàn nhận ra không cần chữ</li><li>2 vòng playtest, đường cong tự vẽ, không ai lạc quá 60 giây</li></ul>

<div class="deep">
<h3>Đào sâu: dự án này luyện gì cho người làm lâu năm</h3>
<p><b>Tâm lý nhắm tới: sợ cái chưa biết và chờ đợi.</b> Nỗi sợ cái chưa biết được một số nhà nghiên cứu coi là một nỗi sợ nền tảng (Carleton, 2016): không chắc chắn, không đoán trước được là thứ làm người ta bất an nhất. Vì vậy chờ đợi một thứ sắp tới thường căng hơn lúc nó tới thật. Âm thanh cho người chơi đủ thông tin để biết “có gì đó”, nhưng không đủ để biết “là gì, ở đâu”. Một kích thích lặp lại thì phản ứng giảm dần (quen), nên cú hù càng nhiều thì càng yếu. Cuối cùng, người chơi nhớ một trải nghiệm qua đỉnh và kết thúc (hiệu ứng đỉnh – kết, Redelmeier và Kahneman 1996): hai đỉnh và hình ảnh cuối quyết định họ kể gì về game của bạn.</p>
<p><b>Kỹ năng người làm lâu năm cần:</b></p>
<ul>
<li><b>Thiết kế cảm xúc theo thời gian:</b> đường cong căng thẳng là công cụ chung cho mọi thể loại: trận trùm, màn mở đầu, một nhiệm vụ.</li>
<li><b>Đo thứ khó đo:</b> biến cảm xúc thành số (đường cong tự vẽ, phản ứng quan sát được) mà không tự lừa mình.</li>
<li><b>Làm việc với âm thanh như với màn chơi:</b> viết danh sách âm thanh, nói chuyện với người làm âm thanh bằng mục đích (“báo nó đang gần”) chứ không bằng tính từ (“nghe ghê hơn”).</li>
<li><b>Kiềm chế:</b> 2 cú hù, 1 mối đe doạ. Biết dùng ít là dấu hiệu tay nghề.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<ol>
<li><b>Bắt đầu bằng bản nghe:</b> trước khi dựng phòng, ghép các tiếng trong danh sách theo thứ tự đường cong thành một bản nghe 10 phút. Nghe nhắm mắt; nếu bản nghe đã thấy căng thì phần hình chỉ cần không phá nó.</li>
<li><b>Hộp xám có ánh sáng:</b> dựng phòng bằng khối, nhưng làm ánh sáng sớm; trong kinh dị, ánh sáng là bố cục màn.</li>
<li><b>Đường dẫn trước, nỗi sợ sau:</b> chạy thử chỉ để kiểm tra không ai lạc; khi đường đã rõ mới thêm mối đe doạ.</li>
<li><b>Một nút chỉnh cho mỗi đỉnh:</b> các con số như tốc độ đuổi, khoảng nghe thấy, thời gian im trước cú hù để trong một file chỉnh được, không chôn trong code.</li>
<li><b>Lưu bản ghi vòng 1:</b> giữ video vòng 1 để cắt cảnh trước/sau cho portfolio.</li>
</ol>
</div>`,
      takeaways: [
        "Sợ đến từ chờ đợi và không chắc chắn, không từ số cú hù",
        "Một mối đe doạ có luật và chữ ký âm thanh; âm thanh làm trước hình",
        "Đường cong cần chùng xuống; phòng an toàn làm đỉnh sau mạnh hơn",
        "Đo bằng đường cong người chơi tự vẽ và phản ứng quan sát được, qua 2 vòng"
      ],
      exercise: "Viết mối đe doạ trong 2 câu, lập bảng căng thẳng 10 phút và danh sách âm thanh, làm bản chơi được trong tuần 1, rồi chạy 2 vòng playtest có đường cong tự vẽ.",
      quiz: [
        { q: "Vòng 1 có 2/5 người lạc 3 phút trước khi gặp mối đe doạ, và họ nói “lúc gặp thì hết sợ rồi”. Nên sửa gì trước?", o: ["Thêm cú hù thứ 3 ngay lúc họ đang lạc", "Tăng tốc độ di chuyển của mối đe doạ lên", "Làm đường dẫn rõ hơn tới mục tiêu", "Làm cả game tối hơn cho đáng sợ hơn"], a: 2, e: "Lạc đường biến căng thẳng thành chán. Sửa đường dẫn trước; nỗi sợ chỉ có tác dụng khi người chơi vẫn đang tiến lên." },
        { q: "Đỉnh căng thẳng dự kiến ở phút 7. Đỉnh 5 người tự vẽ: phút 7; 6,5; 9; 7,5; 6. Bao nhiêu người khớp ±1 phút, có đạt ngưỡng ≥ 4/5 không?", o: ["3/5, chưa đạt", "5/5, đạt", "2/5, chưa đạt", "4/5, đạt"], a: 3, e: "Khớp: 7; 6,5; 7,5; 6 (đúng 1 phút) → 4 người; phút 9 lệch 2 phút. 4/5 là đạt." },
        { q: "Vì sao phòng an toàn làm cả đoạn kinh dị đáng sợ hơn?", o: ["Vì nó kéo dài thời gian chơi của cả đoạn", "Vì chùng xuống giúp đỉnh sau mạnh hơn", "Vì nó thay được cho màn hình lưu game", "Vì người chơi thích trang trí phòng riêng"], a: 1, e: "Căng mãi thì chai lì. Một lần chùng xuống cho người chơi hồi lại, nên lần căng sau mạnh hơn; phá phòng an toàn đúng lúc còn tạo thêm một đỉnh." }
      ]
    }
  );

  GD.practice = GD.practice || {};
  Object.assign(GD.practice, {
    c1: {
      ex: { title: "Kế hoạch “Đe Sắt Lang Thang” rút gọn", html: `
<p><b>Đề bài:</b> 1 lò rèn bỏ hoang, 3 “Búa Rỉ” (quái thường, 2 đòn), trùm Đe Sắt 600 máu, chuyển giai đoạn ở 50%. <b>Không làm:</b> lên cấp, trang bị, nhiều vũ khí, thoại.</p>
<p><b>Đặc tả:</b> thể lực 100 (đánh 15, né 25, hồi 30/giây sau 0,6 giây) · nện thẳng báo 0,8 giây, hở 1,2 giây · quét vòng báo 0,7 giây · lao tới báo 0,6 giây, hở 1,5 giây · GĐ2 nện kép.</p>
<p><b>Vòng 1:</b> trung vị 11 lần thử, 2/5 thắng, 40% chết “không thấy đòn tới” (quét vòng báo 0,4 giây) → báo 0,7 giây, thêm vệt đỏ và tiếng rít.</p>
<p><b>Vòng 2:</b> trung vị 5 lần thử, 5/5 thắng, “không thấy đòn tới” ≈ 11%. Video 75 giây, bài viết 1.000 chữ.</p>` },
      steps: [
        "Viết đề bài, danh sách không làm và trang một trang",
        "Lập bảng đặc tả: thông số nhân vật và mỗi đòn của trùm (báo hiệu, thời gian báo, hở, cách né)",
        "Làm hộp xám và bản chơi được đầu tiên trong tuần 1",
        "Playtest vòng 1 với 5 người, phân loại từng cái chết, sửa theo dữ liệu",
        "Playtest vòng 2 với 5 người mới, đánh bóng, làm trang portfolio"
      ],
      fields: [["Trang một trang: mục tiêu, phải có, không làm", "", 5], ["Đặc tả cơ chế và kế hoạch trùm (bảng đòn)", "", 6], ["Playtest vòng 1: số liệu và những gì sửa", "", 5], ["Playtest vòng 2 so với vòng 1 và nội dung trang portfolio", "", 5]],
      check: ["Danh sách không làm có ít nhất 5 mục", "Mọi đòn có thời gian báo và thời gian hở bằng số", "Bản chơi được đầu tiên xong cuối tuần 1", "Mỗi vòng ≥ 5 người mới, cái chết được phân loại", "Tỉ lệ chết không công bằng ≤ 20% ở vòng 2", "Portfolio có video 60–90 giây và bảng số trước/sau"]
    },
    c2: {
      ex: { title: "Kế hoạch “Rễ Theo Chân” rút gọn", html: `
<p><b>Luật:</b> ô vừa rời đi mọc dây leo · không ai đi qua dây leo · tới chậu là thắng. <b>Yếu tố phụ:</b> đá trượt trên băng tới khi chạm tường.</p>
<p><b>8 màn:</b> 1 hành lang (0:30) · 2 thứ tự hoa (1:30) · 3 xoắn ốc (3:00) · 4 đá trên băng (1:00) · 5 dây leo chặn đá (4:00) · 6–8 kết hợp (5:00, 7:00, 8:00). Tổng 30 phút.</p>
<p><b>Phụ thuộc:</b> 1 → 2 → 3; 1 → 4; (3 + 4) → 5 → 6 → 7 → 8.</p>
<p><b>Vòng 1:</b> màn 5 trung vị 11 phút, 2/5 giải → màn 4 đặt sẵn dây leo trên đường trượt. <b>Vòng 2:</b> màn 5 trung vị 4:30, 4/5 giải, 4/5 nói đúng mẹo.</p>` },
      steps: [
        "Viết luật chính trong 3 câu, bảng tương tác và danh sách không làm",
        "Vẽ 15 màn trên giấy, giữ 8 theo 4 nhịp, lập sơ đồ phụ thuộc và ghi lời giải",
        "Làm bản chơi được, chạy lại chuỗi lời giải, chặn đường tắt",
        "Playtest vòng 1 với 5 người: thời gian từng màn, câu hỏi “mẹo là gì”",
        "Sửa, playtest vòng 2 với 5 người mới, làm trang portfolio"
      ],
      fields: [["Trang một trang: luật 3 câu, yếu tố phụ, không làm", "", 5], ["Bảng 8 màn, sơ đồ phụ thuộc và cách kiểm lời giải", "", 7], ["Playtest vòng 1: thời gian từng màn, chỗ kẹt, những gì sửa", "", 5], ["Playtest vòng 2 so với vòng 1 và nội dung trang portfolio", "", 5]],
      check: ["Luật chính viết được trong 3 câu", "Đủ 4 nhịp; mỗi màn có ý chính một câu", "Sơ đồ phụ thuộc không có ý nào chưa được dạy", "Chuỗi lời giải chạy lại sau mọi lần sửa; 0 đường tắt", "Trung vị mỗi màn trong 0,5–2 lần mục tiêu ở vòng 2", "Portfolio có biểu đồ thời gian giải hai vòng"]
    },
    c3: {
      ex: { title: "Kế hoạch “Trạm Bơm Ca Đêm” rút gọn", html: `
<p><b>Mối đe doạ:</b> thứ sống dưới mương, đi theo tiếng động; chữ ký là tiếng nước nhỏ giọt dồn dập. <b>Phòng an toàn:</b> phòng trực có radio và đèn vàng.</p>
<p><b>Đường cong:</b> 0–2 mức 1 · 2–4 mức 2 · 4–5 mức 3 · 5–7 mức 4 · phút 7 cú hù 1 (mức 5) · 7–8 nghỉ ở phòng trực (mức 2) · 8–9,5 bị đuổi (4 → 5) · 9,5 cú hù 2: radio tắt · 9,5–10 kết.</p>
<p><b>Vòng 1:</b> đường cong phẳng phút 2–6, 2/5 người lạc 3 phút, cú hù 1 chỉ 2/5 thấy → thêm vệt đèn dẫn, tiếng nước báo trước từ mép mương.</p>
<p><b>Vòng 2:</b> 4/5 đỉnh khớp ±1 phút, 4/5 phản ứng ở cú hù 1, không ai lạc quá 60 giây.</p>` },
      steps: [
        "Viết mối đe doạ trong 2 câu, luật của nó, danh sách không làm",
        "Lập bảng căng thẳng theo phút và danh sách âm thanh; dựng bản nghe 10 phút",
        "Làm hộp xám có ánh sáng và bản chơi được đầu tiên trong tuần 1",
        "Playtest vòng 1 với 5 người: đường cong tự vẽ, phản ứng, chỗ lạc",
        "Sửa, playtest vòng 2 với 5 người mới, làm trang portfolio"
      ],
      fields: [["Trang một trang: cảm giác, mối đe doạ 2 câu, không làm", "", 5], ["Bảng căng thẳng theo phút và danh sách âm thanh", "", 7], ["Playtest vòng 1: đường cong người chơi vẽ, phản ứng, những gì sửa", "", 5], ["Playtest vòng 2 so với vòng 1 và nội dung trang portfolio", "", 5]],
      check: ["Một mối đe doạ duy nhất, có chữ ký âm thanh", "Đường cong có ít nhất 1 lần chùng giữa hai đỉnh", "Tối đa 2 cú hù, mỗi cú có báo trước", "Phòng an toàn nhận ra không cần chữ", "Vòng 2: ≥ 4/5 đỉnh khớp ±1 phút, lạc quá 60 giây tối đa 1 lần", "Portfolio có hình chồng đường cong trước/sau"]
    }
  });

  GD.fieldHelp = GD.fieldHelp || {};
  Object.assign(GD.fieldHelp, {
    c1: [
      ["Trận đánh muốn tạo cảm giác gì trong một câu? Phải có gì, và 5 thứ nào bạn hứa không làm?", "Một trận tay đôi chậm, nặng, thắng nhờ đọc đòn.\nPhải có: 1 đấu trường, 3 quái thường, trùm 2 giai đoạn.\nKhông làm: lên cấp, trang bị, nhiều vũ khí, thoại, bản đồ."],
      ["Mỗi đòn của trùm: báo hiệu bằng gì, báo bao lâu, hở bao lâu, né thế nào? Giai đoạn 2 kiểm tra gì?", "Nện thẳng: giơ cao + tiếng rít, báo 0,8 giây, hở 1,2 giây, né ngang.\nGĐ2 (50% máu): nện kép, kiểm tra việc giữ đủ 50 thể lực."],
      ["Trung vị số lần thử? Bao nhiêu người thắng? Tỉ lệ từng loại cái chết? Sửa gì, vì sao?", "Trung vị 11 lần, 2/5 thắng; 40% chết vì không thấy đòn quét vòng.\nSửa: báo 0,4 → 0,7 giây, thêm vệt đỏ và tiếng rít."],
      ["Số liệu vòng 2 so với vòng 1 ra sao? Video mở bằng cảnh gì, bài viết nêu 3 quyết định nào?", "Vòng 2: trung vị 5 lần, 5/5 thắng, không thấy đòn ≈ 11%.\nVideo 75 giây mở bằng cảnh chuyển giai đoạn; bài viết: cắt trang bị, thời gian báo, nện kép."]
    ],
    c2: [
      ["Luật chính trong 3 câu là gì? Yếu tố phụ là gì? Bạn không làm những gì?", "Ô vừa rời mọc dây leo; không ai đi qua dây leo; tới chậu là thắng.\nPhụ: đá trượt trên băng.\nKhông làm: sinh màn ngẫu nhiên, điểm sao, cơ chế thứ 3."],
      ["Mỗi màn dạy ý gì, cần biết màn nào trước, giải mất bao lâu? Bạn kiểm lời giải thế nào?", "Màn 5 (biến tấu): dùng dây leo chặn đá, cần màn 3 và 4, mục tiêu 4:00.\nMỗi màn có chuỗi lời giải ghi sẵn, chạy lại sau mỗi lần sửa."],
      ["Màn nào lệch mục tiêu nhiều nhất? Người chơi kẹt vì sao? Bạn sửa ở màn đó hay ở màn trước?", "Màn 5 trung vị 11 phút, 2/5 giải; chưa từng thấy đá dừng ở dây leo.\nSửa màn 4: đặt sẵn dây leo trên đường trượt."],
      ["Vòng 2 thay đổi gì so với vòng 1? Video tập trung vào màn nào, bài viết có biểu đồ gì?", "Màn 5: trung vị 4:30, 4/5 giải, 4/5 nói đúng mẹo.\nVideo dừng 2 giây trước bước biến tấu; bài viết có biểu đồ thời gian giải 8 màn hai vòng."]
    ],
    c3: [
      ["Người chơi nên cảm thấy gì? Mối đe doạ muốn gì và nhận ra người chơi bằng gì? Không làm gì?", "Sợ vì chờ đợi, không vì máu me.\nThứ dưới mương đi theo tiếng động, báo trước bằng tiếng nước nhỏ giọt.\nKhông làm: chiến đấu, quái thứ hai, câu đố mã số."],
      ["Mỗi phút: căng thẳng mức mấy, chuyện gì xảy ra, nghe thấy gì? Chùng xuống ở đâu, 2 cú hù ở đâu?", "Phút 5–7 mức 4: máy bơm tắt, chỉ còn tiếng thở.\nPhút 7 cú hù 1; phút 7–8 nghỉ ở phòng trực; phút 9,5 cú hù 2: radio tắt."],
      ["Đường cong người chơi vẽ khác dự kiến ở đâu? Có ai lạc không? Cú hù có ai thấy không? Sửa gì?", "Phẳng mức 2 từ phút 2–6; 2/5 lạc 3 phút; cú hù 1 chỉ 2/5 thấy.\nSửa: vệt đèn dẫn, tiếng nước báo trước từ mép mương."],
      ["Vòng 2 đạt những ngưỡng nào? Video có cảnh gì, bài viết có hình gì?", "4/5 đỉnh khớp ±1 phút, 4/5 phản ứng, không ai lạc.\nVideo 80 giây có tiếng tốt; bài viết có hình chồng đường cong dự kiến và thực tế hai vòng."]
    ]
  });

  GD.references = GD.references || {};
  Object.assign(GD.references, {
    c1: {
      play: ["Hollow Knight (trùm đầu: ít đòn, tư thế chuẩn bị rõ, nhịp hở để đáp trả)", "Dark Souls (thể lực quyết định khi nào được đánh)", "Hades (thử lại rất nhanh sau khi thua)"],
      read: ["Game Feel – Steve Swink (cảm giác điều khiển)", "Spelunky – Derek Yu (Boss Fight Books; một người làm game nhỏ tới khi xong)", "Blood, Sweat, and Pixels – Jason Schreier (chuyện phạm vi và trễ hạn)"]
    },
    c2: {
      play: ["Portal (dạy cổng từng bước, biến tấu từ chính luật cũ)", "Baba Is You (một ý tưởng luật, rất nhiều hệ quả)", "Các game làm bằng PuzzleScript trên trang chính thức (màn nhỏ, luật gọn)"],
      read: ["A Game Design Vocabulary – Anna Anthropy, Naomi Clark (dạy bằng màn chơi)", "Game Maker's Toolkit (video về cách màn chơi dạy người chơi)", "PuzzleScript – tài liệu hướng dẫn chính thức"]
    },
    c3: {
      play: ["Alien: Isolation (một mối đe doạ, âm thanh vừa là thông tin vừa là rủi ro)", "Amnesia: The Dark Descent (không chiến đấu, chỉ trốn)", "Resident Evil (phòng lưu game có nhạc riêng làm chỗ nghỉ)"],
      read: ["The AI Systems of Left 4 Dead – Michael Booth (nhịp căng và chùng)", "The Gamer's Brain – Celia Hodent (chú ý, cảm xúc)", "Fear of the unknown: One fear to rule them all? – R. Nicholas Carleton"]
    }
  });

  const S = GD.sourceCatalog, I = GD.sourceInfo;
  if (S && I) {
    const add = {
      weiner85: { t: "An attributional theory of achievement motivation and emotion (Psychological Review)", by: "Bernard Weiner", y: 1985 },
      carleton16: { t: "Fear of the unknown: One fear to rule them all? (Journal of Anxiety Disorders)", by: "R. Nicholas Carleton", y: 2016 },
      spelunkyBook: { t: "Spelunky (Boss Fight Books)", by: "Derek Yu", y: 2016 },
      gdVocab: { t: "A Game Design Vocabulary: Exploring the Foundational Principles Behind Good Game Design", by: "Anna Anthropy, Naomi Clark", y: 2014 },
      puzzlescript: { t: "PuzzleScript", by: "Stephen Lavelle", url: "https://www.puzzlescript.net" }
    };
    Object.keys(add).forEach((k) => { if (!S[k]) S[k] = add[k]; });
    I.c1 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.weiner85, S.sdtGames, S.swink, S.buehler, S.spelunkyBook, S.schreier, S.nielsen].filter(Boolean) };
    I.c2 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.sweller, S.gdVocab, S.puzzlescript, S.gmtk, S.nielsen].filter(Boolean) };
    I.c3 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.carleton16, S.peakEnd, S.l4d, S.hodent, S.nielsen].filter(Boolean) };
  }
})();
