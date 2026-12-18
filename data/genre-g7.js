// Bài thể loại g7: Action RPG và soulslike.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g7")) return;

  G.genres.push({
    id: "g7", lane: "genre", tier: 3, time: "60 phút",
    title: "Action RPG và soulslike",
    summary: "Đánh nhau phải trả giá, chết là để học, bản đồ tự gập lại bằng đường tắt. Bài này mổ xẻ vòng lặp, chiến đấu theo thể lực, tín hiệu báo đòn của quái và trùm, điểm nghỉ, hình phạt khi chết và cách làm game khó mà vẫn công bằng.",
    goals: [
      "Vẽ được vòng lặp khám phá → đánh → chết hoặc nghỉ → mở đường tắt của một khu vực",
      "Đặt số liệu cho đòn đánh theo khung hình và thể lực, kiểm tra được độ dài tín hiệu báo đòn",
      "Bố trí điểm nghỉ và đường tắt sao cho đường chạy lại tới trùm đủ ngắn",
      "Chọn hình phạt khi chết và các cách giảm độ khó mà không cần bảng chọn độ khó"
    ],
    body: `
<h3>Action RPG và soulslike khác nhau thế nào?</h3>
<p><b>Action RPG</b> (game nhập vai hành động) là game nhập vai mà trận đánh diễn ra theo thời gian thực: người chơi tự né, tự chém, chứ không chọn lệnh theo lượt. Dưới cái tên chung đó có nhiều nhánh rất khác nhau:</p>
<table><tr><th>Nhánh</th><th>Thứ người chơi theo đuổi</th><th>Ví dụ</th></tr>
<tr><td>Cày đồ (loot ARPG)</td><td>Đồ rơi ngẫu nhiên, chỉ số tăng dần, đánh hàng chục quái một lúc</td><td>Diablo, Path of Exile</td></tr>
<tr><td>Săn quái</td><td>Học một con quái lớn, lấy bộ phận của nó làm đồ</td><td>Monster Hunter</td></tr>
<tr><td>Soulslike</td><td>Làm chủ từng trận đánh khó, khám phá một thế giới tự nối vào nhau</td><td>Dark Souls, Elden Ring, Sekiro, Lies of P</td></tr>
<tr><td>Soulslike 2D (metroidvania)</td><td>Như trên, cộng mở khả năng mới để đi tới chỗ cũ chưa tới được</td><td>Hollow Knight</td></tr></table>
<p>Cảm giác cốt lõi của soulslike là <b>“mình đã giỏi lên thật”</b>: lần đầu gặp trùm thấy không thể thắng, lần thứ mười hai thắng mà không bị trúng đòn nào. Mọi luật trong bài này phục vụ cảm giác đó.</p>

<h3>Vòng lặp cốt lõi</h3>
<ol>
<li><b>Khám phá:</b> rời điểm nghỉ, đi vào vùng chưa biết, nhặt đồ, đọc môi trường.</li>
<li><b>Đánh:</b> mỗi trận nhỏ tiêu máu, thể lực và bình hồi máu.</li>
<li><b>Chết hoặc nghỉ:</b> chết thì đánh rơi tiền đang cầm và quay về điểm nghỉ; nghỉ thì hồi đầy nhưng quái thường cũng sống lại.</li>
<li><b>Mở đường tắt:</b> một cánh cửa mở từ phía bên kia, một cái thang đạp xuống, nối vùng mới về điểm nghỉ cũ. Lần sau đi lại ngắn hơn.</li>
</ol>
<p>Hai vòng chồng lên nhau: <b>vòng ngắn</b> (một lần thử, vài phút) dạy kỹ năng; <b>vòng dài</b> (cả khu vực) cho cảm giác chinh phục bản đồ. Đường tắt là thứ nối hai vòng: nó biến những lần chết thành tiến triển nhìn thấy được.</p>

<h3>Chiến đấu theo thể lực: mỗi đòn là một lời cam kết</h3>
<p>Mỗi động tác chia làm 3 đoạn: <b>khởi động</b> (windup, chưa gây sát thương), <b>ra đòn</b> (active, lúc đòn trúng được) và <b>hồi</b> (recovery, chưa làm được gì khác). Đếm theo khung hình (frame), game chạy 60 khung hình mỗi giây thì 1 khung ≈ 0,017 giây. Khi đã bấm, người chơi <b>không huỷ được</b> giữa chừng: đó là sự cam kết (commitment). Chém tham là bị phạt, nên mỗi nút bấm đều có sức nặng.</p>
<table><tr><th>Động tác</th><th>Khởi động</th><th>Ra đòn</th><th>Hồi</th><th>Tổng</th><th>Thể lực</th></tr>
<tr><td>Chém nhẹ</td><td>12</td><td>4</td><td>20</td><td>36 khung (0,6 giây)</td><td>15</td></tr>
<tr><td>Chém nặng</td><td>30</td><td>6</td><td>34</td><td>70 khung (≈ 1,17 giây)</td><td>30</td></tr>
<tr><td>Lăn né</td><td colspan="3">Miễn sát thương từ khung 4 tới 16 (13 khung)</td><td>30 khung (0,5 giây)</td><td>12</td></tr></table>
<p>Thanh thể lực 100, hồi 40 điểm mỗi giây nhưng chỉ bắt đầu hồi sau 0,5 giây không tiêu. Phép tính nhanh: lăn một lần (12) rồi chém nhẹ liên tục thì còn 88, đủ 5 nhát (75), còn 13, không đủ nhát thứ 6. Từ 10 thể lực hồi lại 100 mất 0,5 + 90 ÷ 40 = 2,75 giây. Thanh thể lực vì thế là <b>nhịp thở</b> của trận đánh: tấn công một đợt, lùi lại thở, rồi tấn công tiếp.</p>
<p>Sekiro thay thể lực bằng <b>thanh thế đứng</b> (posture): đỡ đúng lúc làm đầy thế đứng của địch, đầy thì được đòn kết liễu. Luật đổi, nhưng ý vẫn vậy: mỗi đòn phải được cân nhắc.</p>

<h3>Tín hiệu báo đòn của quái và trùm</h3>
<p>Người chơi chỉ chấp nhận chết khi họ <b>nhìn thấy được</b> đòn sắp tới. Phản xạ nhìn của người thường vào khoảng 0,2–0,25 giây, tức 12–15 khung hình. Vì vậy:</p>
<ul>
<li><b>Quái thường:</b> khởi động đòn ít nhất 24 khung (0,4 giây), có tư thế rõ (giơ vũ khí lên cao, lùi chân).</li>
<li><b>Đòn nặng của trùm:</b> 30–40 khung, kèm âm thanh riêng.</li>
<li><b>Đòn nhanh dưới 15 khung:</b> chỉ dùng khi đã báo trước bằng một tư thế khác (trùm đổi thế cầm vũ khí), để người chơi đoán được chứ không phải phản xạ được.</li>
<li><b>Đòn không đỡ được:</b> một dấu hiệu riêng dùng nhất quán cả game. Sekiro hiện một chữ đỏ trên đầu kẻ địch trước đòn nguy hiểm.</li>
<li><b>Khoảng trừng phạt</b> (punish window): sau mỗi chuỗi đòn, trùm đứng hồi đủ lâu cho người chơi chém 1–3 nhát.</li>
</ul>
<p>Trùm hay có 2 giai đoạn: giai đoạn 2 (thường ở 50% máu) thêm 1–2 đòn mới nhưng giữ lại phần lớn đòn cũ, để những gì người chơi đã học vẫn còn giá trị.</p>

<h3>Thiết kế màn: điểm nghỉ, đường tắt và đường chạy lại</h3>
<ul>
<li><b>Điểm nghỉ</b> (kiểu đống lửa trong Dark Souls, cọc Marika trong Elden Ring): hồi đầy, nạp lại bình máu, lưu chỗ hồi sinh, làm quái sống lại. Nó là nơi an toàn duy nhất, nên khoảnh khắc tìm thấy nó rất nhẹ nhõm.</li>
<li><b>Khoảng cách:</b> lần đầu đi từ điểm nghỉ tới cửa trùm có thể mất 5–8 phút; sau khi mở đường tắt, đường chạy lại nên còn dưới khoảng 45 giây và không quá 2 trận bắt buộc.</li>
<li><b>Đường tắt một chiều:</b> cửa khoá nhìn thấy từ phía điểm nghỉ nhưng chỉ mở được từ phía bên kia. Người chơi thấy cánh cửa từ sớm, nhớ nó, và vỡ oà khi mở được.</li>
<li><b>Gập bản đồ:</b> khu vực vòng tròn về chỗ cũ, không chỉ là một đường thẳng. Người chơi hiểu bản đồ bằng các mốc nhìn thấy (tháp chuông, cây cháy), không cần bản đồ trên màn hình.</li>
</ul>

<h3>Hình phạt khi chết và đi nhặt lại</h3>
<p>Kiểu phổ biến: chết thì đánh rơi toàn bộ tiền đang cầm (dùng để lên cấp, mua đồ) tại chỗ chết. Có <b>một</b> cơ hội quay lại nhặt (corpse run, đi nhặt xác); chết lần nữa trước khi nhặt thì mất hẳn. Hollow Knight làm biến thể: phải đánh bại cái bóng của mình mới lấy lại tiền.</p>
<p>Hình phạt này tạo căng thẳng ở lần đi lại thứ hai mà không làm mất <b>tiến triển thật</b>: cấp, đồ đã có, đường tắt đã mở đều giữ nguyên. Luật nghề: <b>phạt thứ đang cầm trên tay, không phạt thứ đã làm được</b>.</p>

<h3>Chỉ số, lối chơi và bộ chiêu vũ khí</h3>
<ul>
<li><b>Chỉ số có ngưỡng giảm dần</b> (soft cap): ví dụ mỗi điểm Sức tăng 3% sát thương tới mốc 40, 1% tới mốc 60, sau đó rất ít. Ngưỡng ép người chơi rải điểm, tạo nhiều lối chơi khác nhau.</li>
<li><b>Vũ khí khác nhau bằng bộ chiêu, không chỉ bằng con số:</b> dao găm ra đòn nhanh, tốn ít thể lực, tầm ngắn; kiếm lớn chậm, quét rộng, làm địch loạng choạng; giáo đâm thẳng qua khe khiên. Đổi vũ khí phải đổi cách chơi.</li>
</ul>

<h3>Độ khó không cần bảng chọn độ khó</h3>
<p>Soulslike thường không có nút “Dễ”, nhưng có nhiều van xả áp lực để người chơi tự hạ độ khó mà không thấy mất mặt:</p>
<ul>
<li><b>Gọi trợ giúp:</b> gọi người chơi khác hoặc linh hồn đồng hành (Spirit Ash trong Elden Ring).</li>
<li><b>Cày cấp:</b> đi đánh lại khu cũ để mạnh hơn trùm.</li>
<li><b>Đổi công cụ:</b> khiên, phép, cung, đồ ném, dầu tẩm vũ khí.</li>
<li><b>Đi chỗ khác:</b> thế giới mở cho phép bỏ trùm khó lại, quay về sau.</li>
</ul>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Khó bằng cách <b>che thông tin</b>: đòn khởi động quá nhanh, quái nấp ngay sau góc mà không có dấu hiệu, máy quay khoá mất trùm.</li>
<li>Khó bằng cách <b>tăng máu</b>: trùm 10.000 máu, đánh 20 phút; dài chứ không khó, người chơi chán trước khi giỏi lên.</li>
<li>Đường chạy lại 3 phút đầy quái: người chơi chết vì mệt chứ không vì trùm.</li>
<li>Phạt mất tiến triển thật (mất cấp, mất đồ): người chơi bỏ game thay vì thử lại.</li>
<li>Bộ chiêu giống nhau, chỉ khác số: hệ thống vũ khí to mà nông.</li>
</ul>

<div class="deep">
<h3>Vì sao người chơi chịu chết hàng chục lần: góc nhìn tâm lý</h3>
<p><b>Niềm tin vào năng lực của bản thân.</b> Bandura (1977) cho rằng nguồn mạnh nhất của niềm tin “mình làm được” (self-efficacy) là <b>trải nghiệm tự làm chủ</b>: tự mình vượt qua một việc khó. Thắng một trùm sau nhiều lần thử tạo đúng loại trải nghiệm đó. Thắng nhờ may hay nhờ trùm quá dễ thì không.</p>
<p><b>Thất bại có nghĩa.</b> Jesper Juul (2013) gọi đây là nghịch lý của thất bại: ta né thất bại ngoài đời nhưng lại tìm đến game có nhiều thất bại. Lý do là thất bại trong game chỉ cho ta thấy mình còn thiếu gì và cho cơ hội sửa. Thất bại không chỉ ra được nguyên nhân thì chỉ còn đau.</p>
<p><b>Đổ lỗi cho ai.</b> Theo thuyết quy nguyên nhân của Weiner (1985), người ta còn cố tiếp khi tin nguyên nhân thất bại nằm ở mình và <b>sửa được</b> (“mình lăn sớm quá”). Khi tin nguyên nhân nằm ngoài và không kiểm soát được (“đòn này không né nổi”), họ bỏ cuộc. Tín hiệu báo đòn rõ ràng chính là công cụ để người chơi đổ lỗi đúng chỗ.</p>
<p><b>Sợ mất.</b> Mất một thứ đau hơn được một thứ tương đương (Kahneman &amp; Tversky, 1979). Đống tiền rơi lại ở chỗ chết biến lần đi lại thứ hai thành một hành trình đòi lại, căng thẳng hơn hẳn. Nhưng nếu thứ mất quá lớn, nỗi sợ lấn át niềm vui và người chơi bỏ đi.</p>
<p><b>Cánh cửa chưa mở.</b> Hiệu ứng Zeigarnik (1927): việc dở dang được nhớ rõ hơn việc đã xong. Một cánh cửa khoá thấy từ sớm là một việc dở dang treo trong đầu người chơi suốt cả khu vực.</p>
<p><b>Thử thách vừa sức.</b> Trạng thái nhập tâm (flow, Csikszentmihalyi, 1990) cần thử thách nhỉnh hơn kỹ năng một chút; van xả độ khó cho người chơi tự chỉnh mức đó.</p>
<div class="case"><b>Mổ xẻ: thế giới nối vào nhau của Dark Souls (2011)</b><p>Đền Lửa (Firelink Shrine) là điểm nghỉ trung tâm. Người chơi rời đền, leo lên Thị Trấn Bất Tử, đánh nhiều trận, mở các cửa nối về những đoạn đã qua. Lên tới Giáo Xứ Bất Tử, họ tìm được một thang máy, và thang máy đưa thẳng về Đền Lửa: một chuyến đi dài hàng chục phút gập lại thành vài giây. Khoảnh khắc nhận ra “à, chỗ này nối về đó” là phần thưởng không cần vật phẩm nào. Game cũng dạy luật chết rõ từ sớm: đánh rơi linh hồn tại chỗ chết, có một cơ hội nhặt lại. <b>Bài học nghề:</b> đường tắt là phần thưởng cho việc khám phá; bản đồ tự gập lại khiến người chơi nhớ thế giới như nhớ một nơi có thật.</p></div>
<h3>Đánh đổi</h3>
<ul>
<li><b>Khó và rộng cửa:</b> càng giữ khó cố định càng có cảm giác chinh phục, nhưng càng nhiều người bỏ giữa chừng. Van xả (trợ giúp, cày cấp) giữ cả hai.</li>
<li><b>Phạt nặng và giữ chân:</b> phạt nhẹ thì không có căng thẳng; phạt nặng thì bỏ game. Thước đo: người chơi có muốn thử lại ngay không.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: làm một khu vực và một trùm</h3>
<ol>
<li><b>Chốt cảm giác của khu vực</b> trong một câu (ví dụ “ngộp thở, đi chậm, sợ góc khuất”) và cơ chế mới khu vực dạy.</li>
<li><b>Làm hộp cát chiến đấu</b> (combat sandbox): một sàn trống, một nhân vật, một con quái. Chỉnh khung hình và thể lực tới khi một trận 1-đối-1 thấy “đã”.</li>
<li><b>Lập bảng bộ chiêu</b> cho người chơi và từng quái: khởi động, ra đòn, hồi, thể lực, sát thương, tầm.</li>
<li><b>Vẽ sơ đồ khu vực</b>: điểm nghỉ, đường chính, các trận, cửa đường tắt (ghi chiều mở), mốc nhìn thấy được, cửa trùm.</li>
<li><b>Dựng bản thô</b> (blockout) bằng khối xám, đo thời gian đi lần đầu và đường chạy lại.</li>
<li><b>Viết tài liệu trùm:</b> mỗi đòn có tín hiệu (hình, tiếng), số khung khởi động, cách né đúng, khoảng trừng phạt; giai đoạn 2 thêm gì.</li>
<li><b>Thử với người thật và ghi số:</b> số lần chết trước khi thắng trùm, thời gian tới lần thắng đầu, chỗ người chơi bỏ cuộc, đòn nào giết nhiều nhất.</li>
</ol>
<h3>Ví dụ làm mẫu: khu “Chợ Nổi Chìm” trong game giả định “Chuông Đồng Rỉ”</h3>
<p>Game giả định: soulslike góc nhìn thứ ba, một thành phố chùa chiền bị nước ngập. Điểm nghỉ là những quả chuông đồng; tiền dùng để lên cấp là <b>tro hương</b>. Cảm giác của khu vực: ngộp, ẩm, nước ngập tới gối làm lăn né chậm đi.</p>
<table><tr><th>Hạng mục</th><th>Mục tiêu</th><th>Bản này</th></tr>
<tr><td>Thời gian đi lần đầu từ Chuông A tới cửa trùm</td><td>5–8 phút</td><td>7 phút</td></tr>
<tr><td>Đường chạy lại sau khi mở đường tắt</td><td>≤ 45 giây, ≤ 2 trận bắt buộc</td><td>35 giây, 1 trận (né được)</td></tr>
<tr><td>Số đường tắt</td><td>2–3</td><td>3 (thang đạp xuống, cửa kho, cầu kéo)</td></tr>
<tr><td>Số quái trong khu</td><td>15–20</td><td>18</td></tr>
<tr><td>Cơ chế mới</td><td>1</td><td>Nước sâu: lăn tốn 18 thể lực thay vì 12</td></tr></table>
<p><b>Trùm “Gã Giữ Chuông”:</b> 1.500 máu, chém nhẹ của người chơi gây 60 sát thương, vậy cần 25 nhát. Mỗi khoảng trừng phạt cho 2 nhát, nên cần ít nhất 13 khoảng (12,5 làm tròn lên). Mỗi chuỗi đòn của trùm kéo dài khoảng 6 giây, vậy trận đánh hoàn hảo dài khoảng 80 giây, trận thật khoảng 2–3 phút. Đòn nặng khởi động 36 khung kèm tiếng chuông rè; giai đoạn 2 ở 750 máu thêm một đòn quét nước 40 khung.</p>
<p><b>Hình phạt khi chết:</b> giả sử người chơi đang cầm 2.400 tro hương trong khi một cấp tốn 1.800, chết là đánh rơi khoảng 1,33 cấp. Đủ đau để lần đi lại căng thẳng, không đủ để bỏ game; cấp đã lên vẫn giữ nguyên.</p>
<h3>Câu hỏi hay gặp trong buổi duyệt thiết kế</h3>
<ul>
<li>Người chơi chết ở đòn này thì họ có nói được vì sao không?</li>
<li>Đòn nào khởi động dưới 15 khung, và nó được báo trước bằng gì?</li>
<li>Từ điểm nghỉ gần nhất tới cửa trùm mất bao nhiêu giây?</li>
<li>Khi chết, người chơi mất gì, và thứ gì chắc chắn được giữ?</li>
<li>Nếu kẹt ở trùm này, người chơi có những cách nào để tự làm dễ hơn?</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mọi đòn của quái khởi động ít nhất 24 khung hoặc có dấu hiệu báo trước</li><li>Bảng bộ chiêu ghi đủ khung hình, thể lực, sát thương, tầm</li><li>Đường chạy lại tới trùm dưới khoảng 45 giây sau khi mở đường tắt</li><li>Mỗi khu có ít nhất một cửa thấy trước, mở sau</li><li>Chết chỉ mất thứ đang cầm, có một cơ hội nhặt lại</li><li>Ít nhất 3 cách tự giảm độ khó</li><li>Ghi số lần chết và chỗ bỏ cuộc trong mỗi buổi thử</li></ul>
</div>`,
    takeaways: [
      "Vòng lặp: khám phá, đánh, chết hoặc nghỉ, mở đường tắt; đường tắt biến cái chết thành tiến triển",
      "Mỗi đòn là một cam kết: khởi động, ra đòn, hồi, cộng thể lực làm nhịp thở của trận đánh",
      "Khó phải công bằng: tín hiệu báo đòn đủ dài, người chơi nói được vì sao mình chết",
      "Phạt thứ đang cầm, không phạt thứ đã làm được; cho người chơi nhiều cách tự giảm độ khó"
    ],
    exercise: "Thiết kế một khu vực soulslike nhỏ cho game của bạn: một câu cảm giác, sơ đồ có điểm nghỉ, 2–3 đường tắt và cửa trùm, bảng 3 đòn của trùm (tín hiệu, khung khởi động, cách né, khoảng trừng phạt) và luật khi chết.",
    quiz: [
      { q: "Trong soulslike, điểm nghỉ (kiểu đống lửa) thường làm những việc gì?", o: ["Hồi đầy, nạp bình, lưu chỗ hồi sinh, quái sống lại", "Hồi đầy và nhân đôi số tiền đang cầm trong túi của bạn", "Lưu game và xoá hẳn mọi con quái trong cả khu vực", "Mở hết cửa đường tắt và tặng sẵn thêm một cấp"], a: 0, e: "Điểm nghỉ là nơi an toàn duy nhất: hồi đầy, nạp lại bình máu, lưu chỗ hồi sinh, đổi lại quái thường sống lại." },
      { q: "Thể lực 100. Người chơi lăn một lần (12) rồi chém nhẹ liên tục (15 mỗi nhát). Chém được mấy nhát?", o: ["4 nhát, còn dư 28 thể lực", "6 nhát, còn dư 0 thể lực", "7 nhát, vẫn còn dư 1 thể lực", "5 nhát, còn dư 13 thể lực"], a: 3, e: "100 − 12 = 88; 88 ÷ 15 = 5 nhát (75), còn 13, không đủ nhát thứ 6." },
      { q: "Đòn khởi động 10 khung (60 khung/giây) là không công bằng khi nào?", o: ["Khi có âm thanh riêng đi kèm đòn", "Khi không có tư thế nào báo trước", "Khi trùm đang ở giai đoạn thứ hai", "Khi người chơi dùng vũ khí rất nặng"], a: 1, e: "10 khung ≈ 0,17 giây, ngắn hơn phản xạ thường (12–15 khung). Chỉ công bằng khi đã báo trước bằng tư thế khác để người chơi đoán được." },
      { q: "Luật nghề về hình phạt khi chết là gì?", o: ["Phạt mất cấp để người chơi sợ chết", "Phạt xoá các đường tắt đã mở trong khu", "Phạt thứ đang cầm, giữ thứ làm được", "Không phạt gì để người chơi đỡ nản"], a: 2, e: "Mất tiền đang cầm tạo căng thẳng; mất cấp hay đường tắt làm mất tiến triển thật và đẩy người chơi bỏ game." },
      { q: "Trùm 1.500 máu, mỗi nhát 60, mỗi khoảng trừng phạt cho 2 nhát. Cần ít nhất bao nhiêu khoảng?", o: ["12 khoảng trừng phạt", "25 khoảng trừng phạt", "13 khoảng trừng phạt", "12,5 khoảng trừng phạt"], a: 2, e: "1.500 ÷ 60 = 25 nhát; 25 ÷ 2 = 12,5, làm tròn lên 13 khoảng." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g7 = {
    ex: { title: "Khu “Chợ Nổi Chìm” của “Chuông Đồng Rỉ” trên một trang", html: `
<p><b>Cảm giác:</b> ngộp, ẩm, nước ngập tới gối làm lăn né chậm đi. <b>Cơ chế mới:</b> nước sâu, lăn tốn 18 thể lực thay vì 12.</p>
<p><b>Sơ đồ:</b> Chuông A → cầu gỗ (2 quái) → nhà kho (3 quái, cửa kho mở từ trong ra về Chuông A) → mái chợ (thang đạp xuống về cầu gỗ) → bến nước (cầu kéo nối về Chuông A) → cửa trùm. Đi lần đầu 7 phút, đường chạy lại 35 giây.</p>
<ul><li>Đòn 1, chém dọc: giơ chuông lên cao, 36 khung, tiếng chuông rè · lăn sang bên · khoảng trừng phạt 2 nhát</li>
<li>Đòn 2, quét ngang 3 lần: lùi chân trái, 24 khung mỗi đòn · lăn về trước qua đòn thứ 3 · 1 nhát</li>
<li>Đòn 3 (giai đoạn 2), quét nước: cúi người chạm nước, 40 khung · chạy ra xa · 3 nhát</li></ul>
<p><b>Luật khi chết:</b> rơi toàn bộ tro hương tại chỗ chết, một cơ hội nhặt lại; cấp, đồ, đường tắt giữ nguyên. <b>Cách tự giảm độ khó:</b> gọi linh hồn đồng hành ở Chuông A, cày cấp ở nhà kho, dầu lửa bán ở chợ.</p>` },
    steps: [
      "Viết cảm giác của khu vực trong một câu và một cơ chế mới khu vực dạy",
      "Vẽ sơ đồ: điểm nghỉ, đường chính, các trận, đường tắt (ghi chiều mở), cửa trùm",
      "Ước thời gian đi lần đầu và đường chạy lại sau khi mở đường tắt",
      "Lập bảng 3 đòn của trùm: tín hiệu, khung khởi động, cách né, khoảng trừng phạt",
      "Viết luật khi chết và ít nhất 3 cách người chơi tự giảm độ khó"
    ],
    fields: [
      ["Cảm giác của khu vực và cơ chế mới", "Ví dụ: ngộp, ẩm; nước sâu làm lăn tốn thêm thể lực", 2],
      ["Sơ đồ khu vực (điểm nghỉ → các trận → đường tắt → cửa trùm) và thời gian", "Ví dụ: Chuông A → cầu gỗ → nhà kho (cửa mở về Chuông A) → cửa trùm; lần đầu 7 phút, chạy lại 35 giây", 5],
      ["Bảng 3 đòn của trùm (tín hiệu · khung khởi động · cách né · khoảng trừng phạt)", "Ví dụ: chém dọc · giơ vũ khí, 36 khung · lăn sang bên · 2 nhát", 5],
      ["Luật khi chết và cách tự giảm độ khó", "Mất gì, giữ gì, nhặt lại thế nào; 3 cách làm dễ hơn", 3]
    ],
    check: [
      "Có ít nhất một cửa thấy trước, mở sau",
      "Đường chạy lại tới trùm dưới khoảng 45 giây",
      "Mọi đòn của trùm có tín hiệu và khởi động ít nhất 24 khung, hoặc được báo trước",
      "Chết chỉ mất thứ đang cầm, có một cơ hội nhặt lại",
      "Có ít nhất 3 cách tự giảm độ khó"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g7 = {
    ctx: "Bản nháp khu vực đầu tiên của một soulslike: điểm nghỉ duy nhất nằm ở đầu khu, đường tới cửa trùm mất 4 phút và có 9 con quái, không có đường tắt nào. Trùm có 6.000 máu, đòn mạnh nhất khởi động 8 khung, không có tiếng hay tư thế báo trước. Chết thì mất một cấp. Game không có cách nào gọi trợ giúp.",
    qs: [
      { q: "Vấn đề lớn nhất của đường 4 phút với 9 con quái tới cửa trùm là gì?", o: ["Quái trên đường quá ít nên khu vực trống", "Người chơi mệt vì chạy lại, không vì trùm", "Đường quá ngắn nên khu vực thiếu hẳn chiều sâu", "Điểm nghỉ nằm quá gần nên game trở nên dễ"], a: 1, e: "Mỗi lần thua trùm lại mất 4 phút đánh lại 9 con quái. Nên có đường tắt hoặc điểm nghỉ gần để đường chạy lại còn dưới khoảng 45 giây." },
      { q: "Cách sửa nào giữ được cảm giác khám phá tốt nhất?", o: ["Đặt thêm điểm nghỉ ngay trước cửa trùm", "Xoá bớt quái để đường chạy nhanh hơn", "Mở đường tắt từ gần trùm về điểm nghỉ", "Cho dịch chuyển tức thời tới cửa trùm"], a: 2, e: "Đường tắt mở từ phía bên kia là phần thưởng cho việc khám phá, đồng thời rút ngắn đường chạy lại. Đặt điểm nghỉ ngay cửa trùm cũng được nhưng mất cảm giác chinh phục." },
      { q: "Đòn khởi động 8 khung (60 khung/giây) dài khoảng bao lâu?", o: ["Khoảng 0,13 giây", "Khoảng 0,8 giây", "Khoảng 0,48 giây", "Khoảng 0,013 giây"], a: 0, e: "8 ÷ 60 ≈ 0,13 giây, ngắn hơn phản xạ nhìn thường (0,2–0,25 giây). Không có báo trước thì người chơi không thể né bằng kỹ năng." },
      { q: "Nên sửa đòn 8 khung thế nào?", o: ["Giữ nguyên để trận đánh khó hơn hẳn lên", "Tăng sát thương để đòn đáng sợ hơn", "Giảm máu trùm để bù cho đòn khó né", "Kéo dài khởi động hoặc thêm dấu báo"], a: 3, e: "Hoặc kéo khởi động lên ít nhất khoảng 30 khung cho đòn nặng, hoặc giữ nhanh nhưng báo trước bằng một tư thế riêng, để người chơi đổ lỗi đúng chỗ." },
      { q: "Trùm 6.000 máu, mỗi nhát của người chơi 60. Cần bao nhiêu nhát, và vấn đề là gì?", o: ["25 nhát, trận đánh hơi ngắn so với trùm", "100 nhát, trận đánh dài chứ không khó", "60 nhát, trận đánh vừa phải cho trùm đầu", "600 nhát, trận đánh gần như không thể"], a: 1, e: "6.000 ÷ 60 = 100 nhát. Tăng máu chỉ làm trận dài, người chơi chán trước khi giỏi lên. Khó nên đến từ đòn đánh, không đến từ thanh máu." },
      { q: "Luật “chết mất một cấp” và “không gọi trợ giúp” nên đổi thế nào?", o: ["Giữ mất cấp và bỏ luôn bình hồi máu", "Mất cả cấp lẫn đồ để tăng căng thẳng", "Rơi tiền đang cầm, thêm cách làm dễ", "Không phạt gì và thêm nút chọn độ khó"], a: 2, e: "Phạt thứ đang cầm, giữ thứ đã làm được; thêm van xả như gọi trợ giúp, cày cấp, đổi công cụ để người chơi tự điều chỉnh." }
    ]
  };

  G.references = G.references || {};
  G.references.g7 = {
    play: ["Dark Souls (Đền Lửa và thang máy nối về, luật rơi linh hồn)", "Sekiro: Shadows Die Twice (thanh thế đứng, dấu báo đòn nguy hiểm)", "Elden Ring (cọc gần cửa trùm, linh hồn đồng hành, thế giới mở để né trùm khó)", "Hollow Knight (soulslike 2D, đánh cái bóng để lấy lại tiền)", "Monster Hunter: World (sức mạnh từ đồ làm bằng bộ phận quái)", "Diablo IV (nhánh cày đồ, để so sánh)"],
    read: ["The Art of Failure – Jesper Juul (vì sao ta tìm đến thất bại trong game)", "Game Feel – Steve Swink (cảm giác điều khiển và phản hồi)", "An Architectural Approach to Level Design – Christopher W. Totten (bố cục màn, mốc nhìn thấy)", "Kênh Game Maker's Toolkit – Mark Brown (nhiều video phân tích thiết kế màn và trùm)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      bandura77: { t: "Self-efficacy: Toward a unifying theory of behavioral change (Psychological Review)", by: "Albert Bandura", y: 1977 },
      juul13: { t: "The Art of Failure: An Essay on the Pain of Playing Video Games (sách, MIT Press)", by: "Jesper Juul", y: 2013 },
      weiner85: { t: "An attributional theory of achievement motivation and emotion (Psychological Review)", by: "Bernard Weiner", y: 1985 }
    });
    I.g7 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.bandura77, S.juul13, S.weiner85, S.prospect, S.zeigarnik, S.flow, S.swink, S.totten, S.gmtk].filter(Boolean),
      note: "Số khung hình, thể lực, máu trùm và thời gian trong bài là số minh hoạ (đã tính lại), không phải số của một game cụ thể. Phản xạ nhìn 0,2–0,25 giây là con số ước lượng thường dùng."
    };
  }
})();
