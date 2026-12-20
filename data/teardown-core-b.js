// Lộ trình chính: hai bài mổ xẻ bắt buộc.
// m2 (giai đoạn 4, bắt buộc cho mọi chuyên ngành): cả một hệ thống — Monster Hunter: World.
// m3 (giai đoạn 6): thiết kế và kinh doanh — Genshin Impact.
// Gồm bài học, thực hành, bài dẫn dắt, gợi ý từng ô, đọc thêm và nguồn. Nạp sau deep-a.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;

  // ───────────────────────── m2 ─────────────────────────
  if (!G.lessons.some((l) => l.id === "m2")) G.lessons.push({
    id: "m2", tier: 4, core: true, time: "60 phút",
    title: "Mổ xẻ bắt buộc 2: cả một hệ thống — vòng săn, chế tạo và vũ khí của Monster Hunter: World",
    summary: "Monster Hunter: World (Capcom, 2018) bắt người chơi đánh đi đánh lại cùng một con quái hàng chục lần, vậy mà rất nhiều người thấy việc đó có mục đích. Bài này dùng phương pháp mổ xẻ của bài l06 để tháo cả một hệ thống: vòng săn, bộ phận và độ hiếm, cây chế tạo, 14 loại vũ khí, theo dấu và chơi chung, kèm cái giá phải trả và cách mỗi chuyên ngành đọc cùng hệ thống đó.",
    goals: [
      "Vẽ được vòng săn → xẻ thịt → chế đồ → săn con mạnh hơn và chỉ ra chỗ các vòng nhỏ nối vào",
      "Giải thích vì sao bộ phận quái và độ hiếm biến việc cày thành mục tiêu có hướng",
      "Tính xác suất và số chuyến săn kỳ vọng cho một món hiếm, và tác dụng của cơ chế bù xui",
      "Đọc cùng một hệ thống bằng con mắt của combat, kinh tế, level, UX và narrative designer"
    ],
    body: `
<h3>Vì sao phải mổ xẻ cả một hệ thống?</h3>
<p>Bài mổ xẻ bắt buộc đầu tiên tập trung vào khoảnh khắc và vòng lặp. Bài này lên hai tầng nữa trong phương pháp mổ xẻ của bài l06 (<i>Phân tích game như một designer</i>): <b>tầng hệ thống</b> (các bộ phận nối với nhau ra sao) và một phần <b>tầng meta</b> (điều gì khiến người chơi quay lại sau 50 giờ). Quy trình vẫn như cũ: <b>quan sát → đặt giả thuyết → chơi lại để kiểm</b>. Bài không dạy lại phương pháp, chỉ áp dụng nó lên một hệ thống đủ lớn để bạn thấy các bộ phận kéo nhau như thế nào.</p>
<p>Monster Hunter: World (từ đây gọi MHW) là đối tượng tốt vì nó có một điều nghe vô lý: game yêu cầu bạn đánh cùng một con quái 5, 10, đôi khi 20 lần để đủ đồ. Ở nhiều game khác, như thế gọi là “cày” và người chơi ghét. Ở MHW, theo số Capcom công bố, game đã bán hơn 20 triệu bản và là game bán chạy nhất của hãng. Câu hỏi của bài: <b>hệ thống nào làm cho việc lặp lại có ý nghĩa?</b></p>

<h3>Bức tranh lớn: một vòng lặp lớn, ba vòng nhỏ</h3>
<div class="loop"><span>Nhận nhiệm vụ săn</span><span>Chuẩn bị (ăn, đồ, vũ khí)</span><span>Theo dấu và đánh</span><span>Bẻ bộ phận, bắt hoặc giết, xẻ thịt</span><span>Về làng chế đồ</span><span>Săn con mạnh hơn</span></div>
<p>Vòng lớn nối với ba vòng nhỏ:</p>
<ul>
<li><b>Vòng học quái</b>: mỗi lần đánh, bạn đọc chiêu của nó rõ hơn; lần sau ít trúng đòn hơn, đánh nhanh hơn.</li>
<li><b>Vòng chế đồ</b>: vật liệu từ quái → vũ khí, giáp mới → mở ra con quái tiếp theo mà trước đó bạn không đánh nổi.</li>
<li><b>Vòng nghiên cứu</b>: theo dấu chân, vết cào, chất nhầy của quái làm tăng cấp nghiên cứu, mở thêm thông tin về điểm yếu và vật liệu.</li>
</ul>
<p>Điểm quan trọng: <b>mỗi vòng nhỏ cho một loại tiến bộ khác nhau</b> (kỹ năng tay, sức mạnh đồ, hiểu biết). Một chuyến săn thất bại vẫn có thể tăng kỹ năng và nghiên cứu, nên ít khi là thời gian mất trắng.</p>

<h3>Tầng khoảnh khắc: vũ khí là một bộ chiêu riêng, không phải một con số</h3>
<p>MHW có 14 loại vũ khí. Điều đáng học không phải con số 14 mà là mỗi loại gần như là <b>một cách chơi riêng</b>: nhịp, tầm, cách phòng thủ và nhiệm vụ trong nhóm khác nhau.</p>
<table><tr><th>Vũ khí</th><th>Nhịp và luật riêng</th><th>Câu hỏi người chơi tự hỏi</th></tr>
<tr><td>Kiếm lớn (Great Sword)</td><td>Chậm, gồng đòn để tăng sát thương</td><td>Con quái sẽ đứng yên đủ lâu để tôi gồng không?</td></tr>
<tr><td>Thương (Lance)</td><td>Khiên lớn, đỡ đòn, đâm liên tục</td><td>Đòn nào đỡ được, đòn nào phải né?</td></tr>
<tr><td>Kèn săn (Hunting Horn)</td><td>Đánh đồng thời chơi các nốt để tạo bài hát tăng sức cho cả nhóm</td><td>Lúc nào nên đánh, lúc nào nên thổi cho đồng đội?</td></tr>
<tr><td>Rìu sạc (Charge Blade)</td><td>Đổi giữa kiếm–khiên và rìu; tích năng lượng vào bình rồi xả</td><td>Tôi đã tích đủ chưa, có an toàn để xả không?</td></tr>
<tr><td>Gậy côn trùng (Insect Glaive)</td><td>Nhảy lên không, thả côn trùng hút tinh chất để tự tăng sức</td><td>Tôi đã có đủ tinh chất chưa, có nên nhảy lên cưỡi quái không?</td></tr>
<tr><td>Cung (Bow)</td><td>Tầm xa, vừa bắn vừa di chuyển, quản lý thể lực</td><td>Tôi đứng đâu để bắn trúng điểm yếu mà không cạn thể lực?</td></tr></table>
<p><b>Giả thuyết:</b> vì vũ khí khác nhau về cách chơi chứ không chỉ về chỉ số, cùng một con quái đánh bằng vũ khí khác là một trải nghiệm khác. Kho nội dung thật nhân lên theo kiểu “số quái × số vũ khí” mà không cần thêm màn. <b>Cách kiểm:</b> đánh cùng một con quái bằng kiếm lớn rồi bằng cung; ghi lại những chiêu của quái mà bạn phải học lại. Nếu danh sách dài, giả thuyết đứng vững.</p>

<h3>Tầng vòng lặp: giải phẫu một chuyến săn</h3>
<ol>
<li><b>Chuẩn bị:</b> ăn ở căng tin để nhận hiệu ứng tạm thời, chọn vũ khí hợp điểm yếu của quái, mang bình thuốc, bẫy. Quyết định trước trận có trọng lượng.</li>
<li><b>Theo dấu:</b> đàn đom đóm dẫn đường (scoutflies) bám theo dấu vết quái. Đây là thay đổi lớn so với các bản trước, nơi người chơi phải tự tìm và ném bóng sơn để đánh dấu quái.</li>
<li><b>Đánh:</b> quái có các trạng thái đọc được bằng mắt: nổi giận, mệt (chảy dãi, chậm lại), yếu (đi khập khiễng, bỏ chạy về tổ ngủ).</li>
<li><b>Bẻ bộ phận:</b> đánh đủ vào sừng, đuôi, cánh thì bộ phận gãy và cho thêm vật liệu. Người chơi có lý do chọn <i>đánh vào đâu</i>, không chỉ <i>đánh bao nhiêu</i>.</li>
<li><b>Kết thúc:</b> giết thì được xẻ thịt lấy vật liệu; bắt bằng bẫy khi quái đủ yếu thì nhận phần thưởng bắt. Hai cách cho bảng phần thưởng khác nhau.</li>
<li><b>Về làng:</b> xem vật liệu, chế hoặc nâng cấp, chọn chuyến săn tiếp.</li>
</ol>
<p>Một chuyến thường kéo dài từ vài phút đến vài chục phút, có giới hạn thời gian và số lần ngã (ngã ba lần là thất bại). Độ dài này đủ để có câu chuyện riêng, đủ ngắn để “thêm một chuyến nữa”.</p>

<h3>Tầng hệ thống: bộ phận, độ hiếm và cây chế tạo</h3>
<p>Mỗi con quái có một bảng vật liệu: món thường (vảy, da), món theo bộ phận (sừng chỉ có khi bẻ sừng) và món hiếm (ví dụ các loại ngọc của rồng). Mỗi món có ba nguồn: xẻ thịt, bẻ bộ phận, phần thưởng cuối chuyến. Vũ khí và giáp được chế từ <b>đúng</b> vật liệu của <b>đúng</b> con quái.</p>
<table><tr><th>Thiết kế</th><th>Tác dụng lên người chơi</th></tr>
<tr><td>Đồ mang hình dáng con quái làm ra nó</td><td>Món đồ là kỷ niệm của trận đánh; nhìn bộ giáp là biết bạn đã săn gì</td></tr>
<tr><td>Cây nâng cấp vũ khí có nhánh</td><td>Người chơi tự lập kế hoạch: muốn tới vũ khí X thì phải săn A rồi B</td></tr>
<tr><td>Giáp có kỹ năng; ghép nhiều bộ khác nhau</td><td>Câu hỏi xây đồ (build) không có một lời giải duy nhất</td></tr>
<tr><td>Bộ phận chỉ có khi bẻ đúng chỗ</td><td>Mục tiêu cụ thể trong trận, nối tầng khoảnh khắc với tầng hệ thống</td></tr>
<tr><td>Món hiếm rơi ngẫu nhiên</td><td>Lý do săn lại; cũng là nguồn bực bội lớn nhất</td></tr></table>
<p><b>Theo dấu và nghiên cứu.</b> Mỗi dấu vết vừa dẫn đường vừa cộng điểm nghiên cứu. Cấp nghiên cứu cao mở thông tin điểm yếu, vật liệu. Hệ thống này biến cả việc <i>tìm</i> quái thành tiến bộ.</p>
<p><b>Chơi chung.</b> Tối đa 4 người; có thể bắn pháo hiệu cầu cứu (SOS) để người lạ vào giúp. Máu quái tăng khi chơi nhiều người để trận không quá dễ. Vật liệu không bị chia: mỗi người nhận phần thưởng riêng, nên giúp người khác cũng là cày cho mình.</p>

<h3>Vì sao cày mà thấy có mục đích</h3>
<p>Đặt các giả thuyết sau, mỗi cái kèm cách kiểm bằng chơi lại:</p>
<ul>
<li><b>Mục tiêu do người chơi tự đặt.</b> Cây chế tạo hiện rõ cần gì; người chơi tự chọn “tuần này làm thanh kiếm lửa”. <i>Kiểm:</i> mở cây vũ khí, đếm số bước để biết cần săn gì; nếu đọc ra được kế hoạch trong 1 phút, mục tiêu đủ rõ.</li>
<li><b>Mỗi chuyến đều tiến một chút.</b> Vật liệu thường gần như chắc chắn có; chỉ món hiếm là ngẫu nhiên. <i>Kiểm:</i> ghi lại 5 chuyến liên tiếp, đếm chuyến nào ra về tay trắng.</li>
<li><b>Lặp lại nhưng không giống nhau.</b> Quái đánh nhau với quái khác, chạy sang khu khác, môi trường có bẫy tự nhiên. <i>Kiểm:</i> so hai chuyến cùng một con quái, ghi những gì khác nhau.</li>
<li><b>Kỹ năng tay lớn lên thấy được.</b> Lần thứ 10 đánh nhanh hơn rõ rệt so với lần đầu. <i>Kiểm:</i> ghi thời gian từng chuyến.</li>
</ul>

<h3>Cái giá phải trả</h3>
<ul>
<li><b>Xui kéo dài.</b> Món hiếm có thể không rơi sau rất nhiều chuyến; mảnh ngọc gắn kỹ năng (decoration) rơi ngẫu nhiên là nguồn phàn nàn quen thuộc của cộng đồng.</li>
<li><b>Đường học dốc.</b> Nhiều menu, nhiều loại vật liệu, 14 vũ khí với luật riêng; giờ đầu dễ làm người mới bỏ cuộc.</li>
<li><b>Ma sát khi chơi chung.</b> Ở các nhiệm vụ cốt truyện, người chơi phải tự xem đoạn phim trước khi bạn bè vào được; nhiều người phàn nàn điều này lúc game ra mắt.</li>
<li><b>Mệt mỏi cuối game.</b> Khi đồ gần hoàn chỉnh, mục tiêu còn lại chỉ là món hiếm nhỏ, cảm giác tiến bộ mỏng dần.</li>
</ul>

<div class="deep">
<h3>Chiều sâu: tâm lý đằng sau việc cày có mục đích</h3>
<p><b>Mục tiêu càng gần càng gắng sức.</b> Kivetz và cộng sự (2006) cho thấy người ta tăng nỗ lực khi tới gần đích (goal-gradient). Cây chế tạo cho thấy rõ “còn thiếu 1 cái sừng”; câu đó kéo người chơi vào thêm một chuyến mạnh hơn một thanh kinh nghiệm chung chung.</p>
<p><b>Trộn phần thưởng chắc chắn và phần thưởng ngẫu nhiên.</b> Theo nghiên cứu về lịch thưởng (Ferster và Skinner), phần thưởng theo tỉ lệ biến đổi tạo hành vi lặp lại bền. MHW dùng nó cho món hiếm nhưng đặt trên nền vật liệu thường gần như chắc chắn, giống cách bài ps4 phân tích phần thưởng cố định và biến đổi.</p>
<p><b>Năng lực, tự chủ, gắn kết.</b> Theo thuyết tự quyết (Ryan, Rigby, Przybylski 2006): vòng học quái nuôi năng lực, việc tự chọn vũ khí và build nuôi tự chủ, săn chung và cầu cứu nuôi gắn kết. Một hệ thống cày “sống” lâu thường chạm cả ba.</p>
<p><b>Đồ do mình làm ra quý hơn.</b> Hiệu ứng IKEA (Norton và cộng sự, 2012): thứ mình bỏ công làm ra được đánh giá cao hơn. Bộ giáp bằng da con quái từng giết bạn 4 lần mang giá trị cảm xúc mà đồ mua bằng tiền không có.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Cứ có tỉ lệ rơi thấp là người chơi sẽ săn nhiều.”</b> Tỉ lệ thấp chỉ có tác dụng khi mỗi chuyến vẫn cho tiến bộ khác (vật liệu thường, kỹ năng, nghiên cứu). Không có nền đó, nó thành hình phạt.</li>
<li><b>“Nhiều vũ khí là nhiều nội dung.”</b> Chỉ đúng khi mỗi vũ khí đổi cách người chơi đọc con quái. 14 bản sao chỉ khác chỉ số thì không thêm gì.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Ngẫu nhiên nhiều hay ít:</b> nhiều thì kéo dài thời gian chơi nhưng tăng bực bội; ít thì công bằng nhưng hết mục tiêu sớm. Lối ra phổ biến: cơ chế bù xui (đổi vật liệu, phần thưởng chắc chắn sau một số lần).</li>
<li><b>Sâu hay dễ vào:</b> MHW giữ chiều sâu của dòng game nhưng thêm nhiều thứ giúp người mới (đom đóm dẫn đường, số sát thương hiện lên, uống thuốc khi đi bộ). Mỗi chỗ giảm ma sát được chọn sao cho không đụng vào phần khó cốt lõi là đọc và đánh con quái.</li>
</ul>
</div>

<h3>Mỗi chuyên ngành đọc cùng hệ thống khác nhau</h3>
<table><tr><th>Chuyên ngành</th><th>Nhìn vào đâu</th><th>Câu hỏi đặt ra</th></tr>
<tr><td>Combat</td><td>Bộ chiêu từng vũ khí, chiêu báo trước của quái, vùng đánh vào hiệu quả hơn</td><td>Vì sao mỗi vũ khí đổi cách đọc cùng một con quái? Cửa sổ trừng phạt dài bao nhiêu?</td></tr>
<tr><td>Kinh tế / hệ thống</td><td>Bảng vật liệu, nguồn và hố tài nguyên, độ hiếm</td><td>Một vũ khí cần trung bình bao nhiêu chuyến? Chỗ nghẽn là món nào?</td></tr>
<tr><td>Level</td><td>Các khu (Ancient Forest, Wildspire Waste…), trại, lối tắt, tầng cao thấp</td><td>Bản đồ tạo ra những trận đánh khác nhau thế nào? Quái chạy đi đâu khi bị thương?</td></tr>
<tr><td>UX</td><td>Đom đóm dẫn đường, trạng thái quái đọc bằng mắt, menu vật phẩm, cây chế tạo</td><td>Người mới hiểu “còn thiếu gì” sau bao lâu? Chỗ nào ma sát chỉ là ma sát?</td></tr>
<tr><td>Narrative</td><td>Khung truyện đoàn nghiên cứu ở Tân Thế Giới, sinh thái quái, quái đánh nhau giành lãnh thổ</td><td>Thế giới tự kể chuyện qua sinh thái ra sao khi cốt truyện chính khá mỏng?</td></tr></table>
<p>Một designer giỏi đọc được ít nhất hai cột ngoài chuyên ngành của mình, vì quyết định ở cột này luôn kéo cột khác: tăng độ hiếm (kinh tế) là thay đổi cảm giác của mỗi trận (combat) và độ rõ của cây chế tạo (UX).</p>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: mổ xẻ một hệ thống trong 3 buổi chơi</h3>
<ol>
<li><b>Buổi 1, chơi tự nhiên</b> và chỉ ghi cảm giác: lúc nào muốn chơi thêm, lúc nào chán.</li>
<li><b>Vẽ sơ đồ hệ thống:</b> các vòng lớn, vòng nhỏ, thứ gì chảy từ vòng này sang vòng kia (vật liệu, hiểu biết, kỹ năng).</li>
<li><b>Lập bảng nguồn và đích:</b> mỗi tài nguyên đến từ đâu, đi đâu, có hiếm không.</li>
<li><b>Viết 3–5 giả thuyết</b> dạng “vì X nên người chơi Y”, mỗi cái có cách kiểm.</li>
<li><b>Buổi 2 và 3, chơi lại để kiểm:</b> đo thời gian, đếm số chuyến, ghi kết quả từng chuyến.</li>
<li><b>Viết kết luận một trang:</b> giả thuyết nào đứng, cái nào đổ, cái giá của hệ thống, và một đề xuất thay đổi kèm dự đoán hệ quả.</li>
</ol>
<h3>Ví dụ làm mẫu: chỗ nghẽn của “Đầm Vôi”</h3>
<p>Game giả định: “Đầm Vôi”, săn quái góc nhìn thứ ba. Thanh kiếm “Nanh Vôi” cần: 10 vảy, 2 sừng, 1 ngọc Thằn Lằn Đá Vôi. Số liệu (minh hoạ):</p>
<table><tr><th>Vật liệu</th><th>Nguồn mỗi chuyến</th><th>Số chuyến trung bình</th></tr>
<tr><td>Vảy</td><td>Trung bình 4 cái</td><td>10 / 4 = 2,5</td></tr>
<tr><td>Sừng</td><td>1 cái nếu bẻ được sừng, bẻ được 70% số chuyến</td><td>2 / 0,7 ≈ 2,9</td></tr>
<tr><td>Ngọc</td><td>3 lần xẻ, mỗi lần 5%; phần thưởng cuối 3%</td><td>≈ 5,9</td></tr></table>
<p><b>Tính ngọc:</b> xác suất một chuyến không có ngọc = 0,95 × 0,95 × 0,95 × 0,97 ≈ 0,832, nên một chuyến có ngọc ≈ 16,8%. Trung bình cần 1 / 0,168 ≈ 5,9 chuyến. Nhưng trung bình che mất cái đuôi: sau 6 chuyến chỉ khoảng 67% người chơi có ngọc (1 − 0,832<sup>6</sup>); sau 10 chuyến vẫn còn khoảng 16% chưa có.</p>
<p><b>Đọc kết quả:</b> chỗ nghẽn là ngọc, không phải vảy hay sừng. Khoảng 1/6 người chơi sẽ đánh 10 chuyến mà vẫn thiếu đúng một món, đó là lúc họ bỏ game.</p>
<p><b>Đề xuất:</b> thêm bù xui: chuyến thứ 8 liên tiếp không có ngọc thì phần thưởng cuối chắc chắn có ngọc. Số chuyến trung bình giảm từ ≈ 5,9 xuống ≈ 4,6; khoảng 27,5% người chơi chạm mốc bù xui (0,832<sup>7</sup>). Người may vẫn có cảm giác may; người xui có điểm dừng biết trước.</p>
<h3>Lỗi hay gặp</h3>
<ul><li>Kể lại game thay vì đặt giả thuyết và kiểm</li><li>Chỉ nhìn trung bình, bỏ qua nhóm người chơi xui nhất</li><li>Mổ xẻ một bộ phận mà quên nó nối với bộ phận nào</li><li>Đánh giá hệ thống chỉ bằng chuyên ngành của mình</li><li>Khen hoặc chê mà không nêu cái giá đổi lại</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có sơ đồ vòng lớn và các vòng nhỏ, ghi rõ thứ chảy giữa chúng</li><li>Mỗi tài nguyên có nguồn, đích và độ hiếm</li><li>Mỗi giả thuyết có cách kiểm bằng chơi lại hoặc số đo</li><li>Có tính trung bình và cả nhóm xui nhất</li><li>Nêu ít nhất 2 cái giá của hệ thống</li><li>Đọc hệ thống bằng ít nhất hai chuyên ngành</li></ul>
</div>`,
    takeaways: [
      "Hệ thống cày tốt cho nhiều loại tiến bộ cùng lúc: kỹ năng tay, đồ, hiểu biết",
      "Vũ khí đáng giá khi đổi cách đọc con quái, không phải khi chỉ đổi chỉ số",
      "Món hiếm chỉ là động lực khi đặt trên nền vật liệu gần như chắc chắn; phải tính cả nhóm người xui",
      "Cùng một hệ thống, mỗi chuyên ngành thấy một câu hỏi khác; designer giỏi đọc được nhiều cột"
    ],
    exercise: "Chọn một game có hệ thống cày hoặc chế tạo mà bạn đã chơi trên 10 giờ. Vẽ sơ đồ vòng lớn và các vòng nhỏ, lập bảng nguồn và đích của 3 tài nguyên, viết 3 giả thuyết kèm cách kiểm, tính số lần cần lặp trung bình cho một món hiếm.",
    quiz: [
      { q: "Vì sao một chuyến săn thất bại trong MHW ít khi là thời gian mất trắng?", o: ["Game luôn trả lại toàn bộ vật liệu đã dùng", "Kỹ năng đọc quái và điểm nghiên cứu vẫn tăng", "Thua thì quái yếu đi ở chuyến kế tiếp", "Người chơi được nhận đồ hiếm bù cho lần thua"], a: 1, e: "Vòng học quái và vòng nghiên cứu vẫn tiến dù chuyến săn thua; đó là một loại tiến bộ khác với vật liệu." },
      { q: "Một món có 15% rơi mỗi chuyến. Xác suất có ít nhất một món sau 10 chuyến là khoảng bao nhiêu?", o: ["Khoảng 80%", "Đúng 100%", "Khoảng 15%", "Khoảng 150%"], a: 0, e: "1 − 0,85^10 ≈ 1 − 0,197 ≈ 0,80. Mười chuyến không đảm bảo có: vẫn khoảng 1/5 người chơi chưa có." },
      { q: "Điều gì làm 14 loại vũ khí thật sự nhân lên nội dung?", o: ["Mỗi loại có chỉ số sát thương cao hơn loại trước", "Mỗi loại cần một loại vật liệu riêng để chế", "Mỗi loại có hình dáng và màu sắc khác nhau", "Mỗi loại buộc người chơi đọc lại con quái"], a: 3, e: "Khi bộ chiêu, nhịp và tầm khác nhau, cùng một con quái là một bài toán mới; khác chỉ số hay hình dáng thì không." },
      { q: "Thêm cơ chế bù xui cho món hiếm chủ yếu giúp nhóm người chơi nào?", o: ["Nhóm người may mắn nhất", "Nhóm người xui nhất ở đuôi", "Nhóm người chơi chung với bạn", "Nhóm người mới chơi giờ đầu"], a: 1, e: "Trung bình thay đổi ít, nhưng nhóm xui có điểm dừng biết trước, đây là nhóm dễ bỏ game nhất." },
      { q: "Economy designer muốn giảm độ hiếm của ngọc. Ai nên được hỏi thêm trước khi chốt?", o: ["Chỉ cần hỏi riêng đội âm thanh", "Không cần hỏi ai, chỉ là con số", "Combat và UX, vì cảm giác trận đổi", "Chỉ cần hỏi đội phát hành và marketing"], a: 2, e: "Độ hiếm quyết định số trận phải đánh lại (combat) và độ rõ của mục tiêu trên cây chế tạo (UX); quyết định ở cột này kéo các cột khác." }
    ]
  });

  // ───────────────────────── m3 ─────────────────────────
  if (!G.lessons.some((l) => l.id === "m3")) G.lessons.push({
    id: "m3", tier: 5, time: "60 phút",
    title: "Mổ xẻ bắt buộc 4: thiết kế và kinh doanh — Genshin Impact",
    summary: "Genshin Impact (miHoYo, nay là HoYoverse, 2020) là game nhập vai hành động thế giới mở miễn phí, kiếm tiền bằng gacha nhân vật. Bài này mổ xẻ ở tầng kinh doanh: vòng rút có tỉ lệ công bố và cơ chế bảo hiểm, nhựa giới hạn tiến độ, lịch phiên bản khoảng 6 tuần, nhân vật như một sản phẩm, ra mắt đa nền tảng, điều gì làm người chơi trả tiền hay bỏ đi, và câu hỏi đạo đức của mô hình này.",
    goals: [
      "Tách được phần thiết kế game và phần thiết kế kinh doanh, và chỉ ra chỗ chúng chạm nhau",
      "Đọc đúng tỉ lệ công bố, cơ chế bảo hiểm và tính được số lượt rút kỳ vọng và tệ nhất",
      "Giải thích vai trò của giới hạn tiến độ và lịch phiên bản trong giữ chân và doanh thu",
      "Đánh giá một mô hình kiếm tiền bằng ngẫu nhiên theo cả hiệu quả lẫn đạo đức"
    ],
    body: `
<h3>Mổ xẻ ở tầng kinh doanh nghĩa là gì?</h3>
<p>Phương pháp của bài l06 có tầng cuối là <b>tầng kinh doanh</b>: game kiếm tiền thế nào, và cách kiếm tiền đó kéo thiết kế đi đâu. Ở game trả tiền một lần (bài s07 và s08), quyết định kinh doanh chủ yếu xảy ra trước khi mua. Ở game miễn phí sống bằng cập nhật, kinh doanh nằm <b>bên trong</b> game mỗi ngày. Genshin Impact là ví dụ lớn và rõ nhất trong nhóm nhập vai hành động, rất gần với hướng Action RPG mà nhiều bạn theo.</p>
<p>Quy trình vẫn là quan sát → giả thuyết → chơi lại để kiểm. Khác ở chỗ: nhiều câu hỏi ở tầng này không kiểm được bằng tay cầm mà bằng <b>số</b>: lượt rút, giá, thời gian, lịch phát hành. Mọi con số trong bài nếu không ghi nguồn đều là <b>số minh hoạ</b>.</p>

<h3>Bức tranh: game miễn phí, bán nhân vật</h3>
<p>Genshin ra mắt tháng 9/2020 cùng lúc trên PC, điện thoại (Android, iOS) và PS4, chơi chéo giữa các nền tảng; các nền tảng khác được thêm sau. Phần lõi là thế giới mở để khám phá (leo, lượn, bơi), đội 4 nhân vật đổi qua lại trong trận, và hệ <b>phản ứng nguyên tố</b>: đòn lửa trúng mục tiêu ướt nước thì sinh phản ứng mạnh hơn. Hệ phản ứng là điểm nối giữa thiết kế và kinh doanh: nó làm <b>mỗi nhân vật mới có thể đổi cách đánh của cả đội</b>, nên nhân vật đáng mua.</p>
<table><tr><th>Lớp</th><th>Thiết kế game</th><th>Thiết kế kinh doanh</th></tr>
<tr><td>Thế giới mở</td><td>Khám phá, câu đố, rương</td><td>Kéo người mới vào miễn phí; mỗi vùng mới là lý do quay lại</td></tr>
<tr><td>Nhân vật</td><td>Bộ chiêu, nguyên tố, vai trò trong đội</td><td>Sản phẩm chính được bán qua vòng rút</td></tr>
<tr><td>Nâng cấp</td><td>Cấp, vũ khí, thánh di vật</td><td>Nhựa giới hạn tốc độ; tạo thói quen vào mỗi ngày</td></tr>
<tr><td>Phiên bản</td><td>Vùng mới, truyện, sự kiện</td><td>Nhịp ra nhân vật, lịch doanh thu</td></tr></table>

<h3>Vòng rút: tỉ lệ công bố và bảo hiểm</h3>
<p>Người chơi dùng Nguyên Thạch (Primogem) đổi lấy lượt cầu nguyện, 160 Nguyên Thạch một lượt. Nguyên Thạch kiếm được trong game hoặc đổi từ tiền thật. Theo bảng thông tin trong game ở vòng nhân vật sự kiện (tại thời điểm soạn bài; có thể đổi):</p>
<ul>
<li>Tỉ lệ gốc ra 5 sao là 0,6%; tỉ lệ tổng hợp (tính cả bảo hiểm) là 1,6%.</li>
<li><b>Bảo hiểm cứng</b> (pity): chậm nhất ở lượt thứ 90 chắc chắn có một 5 sao. Ít nhất mỗi 10 lượt có một món 4 sao trở lên.</li>
<li><b>50/50:</b> khi ra 5 sao, có 50% đó là nhân vật đang được giới thiệu. Nếu không phải, 5 sao kế tiếp chắc chắn là nhân vật giới thiệu.</li>
<li>Vòng vũ khí có luật riêng (bảo hiểm 80 lượt, cơ chế chọn trước vũ khí muốn nhắm), và các luật này đã được điều chỉnh qua các phiên bản.</li>
</ul>
<p><b>Tính nhanh (ước lượng thô):</b> tỉ lệ tổng hợp 1,6% nghĩa là trung bình khoảng 1 / 0,016 = 62,5 lượt cho một 5 sao. Vì có 50/50, nhân vật giới thiệu cần trung bình khoảng 62,5 × 1,5 ≈ 94 lượt. Tệ nhất: 90 lượt ra 5 sao sai, rồi thêm 90 lượt nữa = 180 lượt = 28.800 Nguyên Thạch.</p>
<p>Điểm thiết kế: bảo hiểm biến một vòng quay may rủi <b>không có đáy</b> thành một vòng có <b>trần biết trước</b>. Người chơi có thể lập kế hoạch tiết kiệm (“để dành đủ 180 lượt cho nhân vật X”). Kế hoạch đó kéo dài nhiều tuần và giữ họ ở lại.</p>

<h3>Nhựa: giới hạn tiến độ là giới hạn cả lượng chơi</h3>
<p>Phần thưởng nâng cấp quan trọng (vật liệu đột phá, thánh di vật) phải trả bằng Nhựa Nguyên Chất (Original Resin). Nhựa hồi 1 điểm mỗi 8 phút; một lượt bí cảnh tốn 20. Với trần 160 (mức áp dụng nhiều năm, sau này đã được điều chỉnh), đầy bình mất 160 × 8 = 1.280 phút ≈ 21 giờ 20 phút.</p>
<ul>
<li><b>Tác dụng mong muốn:</b> không ai cày hết nội dung trong một tuần; người chơi vào mỗi ngày một chút; khoảng cách giữa người chơi nhiều và người chơi ít bị nén lại.</li>
<li><b>Tác dụng phụ:</b> người muốn chơi nhiều bị chặn; cảm giác “đăng nhập để làm việc nhà”; nhiều người bỏ đi giữa hai phiên bản vì “hết việc để làm”.</li>
</ul>

<h3>Lịch phiên bản và vận hành trực tiếp</h3>
<p>Genshin ra phiên bản mới theo nhịp khoảng 6 tuần, mỗi phiên bản thường chia hai đợt vòng rút. Mỗi phiên bản mang tới một số thứ: nhân vật mới hoặc chạy lại nhân vật cũ, sự kiện có thời hạn, đôi khi vùng đất mới và chương truyện mới. Nhịp đều này là <b>hợp đồng ngầm</b> với người chơi: luôn có thứ mới để chờ, và luôn có lý do để tiết kiệm hoặc chi tiêu. Phía sau là một dây chuyền sản xuất phải giao đúng hạn liên tục, đắt hơn rất nhiều so với một game ra một lần.</p>

<h3>Nhân vật là một sản phẩm</h3>
<p>Một nhân vật 5 sao được “ra mắt” như một sản phẩm, gồm ba phần:</p>
<ol>
<li><b>Bộ chiêu (kit):</b> kỹ năng nguyên tố, chiêu cuối, vai trò trong đội. Bản sao trùng của nhân vật mở các chòm sao (constellation) tăng sức, nên vẫn còn thứ để rút sau khi đã có nhân vật.</li>
<li><b>Câu chuyện:</b> xuất hiện trong cốt truyện chính hoặc sự kiện trước khi được bán; có nhiệm vụ riêng. Người chơi gắn bó trước, rồi mới được mời mua.</li>
<li><b>Tiếp thị:</b> video giới thiệu nhân vật, video trình diễn lối chơi, thông báo trên mạng xã hội trước mỗi đợt.</li>
</ol>
<p>Ba phần nhắm vào ba lý do trả tiền khác nhau: muốn mạnh hơn, muốn sở hữu nhân vật mình thích, muốn không lỡ đợt. Bài tâm lý “Tâm lý tiền bạc và chi tiêu trong game” và “Đạo đức khi dùng tâm lý” bàn về các động lực này ở mức nâng cao; ở đây chỉ cần thấy cả ba được thiết kế có chủ đích.</p>

<div class="deep">
<h3>Chiều sâu: vì sao người ta trả tiền, vì sao người ta bỏ đi</h3>
<p><b>Trả tiền.</b> Một số cơ chế tâm lý hiện rõ trong mô hình này:</p>
<ul>
<li><b>Thời hạn và sợ lỡ:</b> nhân vật giới thiệu chỉ ở vòng rút trong khoảng ba tuần; người chơi không biết bao giờ chạy lại. Đây là áp lực khan hiếm (xem Cialdini và bài s08).</li>
<li><b>Chi phí đã bỏ ra:</b> “đã rút 70 lượt, còn ít nữa là tới bảo hiểm” làm người chơi khó dừng (Arkes và Blumer 1985 về chi phí chìm).</li>
<li><b>Tiền ảo che tiền thật:</b> giá ghi bằng lượt và Nguyên Thạch, không bằng đồng; theo nghiên cứu về kế toán tinh thần (Thaler), tách tiền tiêu khỏi đơn vị quen thuộc làm người ta khó cảm nhận đã chi bao nhiêu.</li>
<li><b>Lần trả tiền đầu tiên rẻ:</b> gói tháng (Blessing of the Welkin Moon) cho 300 tinh thể ngay và 90 Nguyên Thạch mỗi ngày trong 30 ngày, tổng 3.000, tức khoảng 18,75 lượt. Giá trị mỗi lượt cao hơn hẳn gói lớn, đúng kiểu “biến người không trả thành người trả” ở bài s08.</li>
</ul>
<p><b>Bỏ đi.</b> Lý do thường gặp: hết nội dung giữa hai phiên bản, nhựa chặn người muốn chơi nhiều, thua 50/50 ở nhân vật mình chờ lâu, và mệt mỏi với việc hằng ngày. Mô hình này đổi lấy doanh thu lớn ở nhóm nhỏ bằng rủi ro người chơi thường cảm thấy bị đối xử như ví tiền.</p>
<h3>Phê phán đạo đức</h3>
<ul>
<li><b>Gần với cờ bạc:</b> trả tiền thật cho kết quả ngẫu nhiên. Zendle và Cairns (2018) tìm thấy mối liên hệ giữa chi tiêu cho hộp quà ngẫu nhiên và mức độ cờ bạc có vấn đề (đây là tương quan, không chứng minh nguyên nhân). King và Delfabbro (2018) gọi một số cách kiếm tiền là “săn mồi” khi chúng che giấu chi phí thật.</li>
<li><b>Luật đang thay đổi:</b> Trung Quốc yêu cầu công bố tỉ lệ từ 2017; Apple yêu cầu công bố tỉ lệ trên App Store từ 2017; Nhật cấm kiểu “gacha hoàn tất bộ” (kompu gacha) từ 2012; Bỉ xếp một số hộp quà ngẫu nhiên vào cờ bạc từ 2018. Luật mỗi nước một khác và còn đổi.</li>
<li><b>Điều Genshin làm tốt hơn nhiều game:</b> công bố tỉ lệ, có trần biết trước, cốt truyện chính và thế giới mở chơi được mà không phải trả tiền. Điều vẫn đáng phê phán: thời hạn tạo áp lực, tiền ảo che giá thật, khó tính tổng đã chi.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Trần bảo hiểm thấp hay cao:</b> thấp thì công bằng, dễ lập kế hoạch nhưng doanh thu mỗi nhân vật giảm; cao thì doanh thu tăng nhưng đuôi xui dài, dễ mất lòng tin.</li>
<li><b>Nhịp phiên bản nhanh hay chậm:</b> nhanh thì giữ chú ý nhưng đốt sức đội làm; chậm thì chất lượng hơn nhưng người chơi trôi sang game khác.</li>
</ul>
</div>

<h3>Ra mắt đa nền tảng: một quyết định kinh doanh</h3>
<p>Ra cùng lúc trên PC, điện thoại và console làm tăng chi phí (tối ưu cho máy yếu, nhiều kiểu điều khiển, kiểm duyệt nhiều cửa hàng). Đổi lại, người chơi chơi trên máy tính ở nhà và tiếp tục trên điện thoại khi ra ngoài, nên thói quen vào mỗi ngày dễ giữ hơn; thị trường cũng rộng hơn ngay từ ngày đầu. Theo các ước tính bên ngoài như của Sensor Tower, doanh thu riêng trên di động vượt 1 tỷ USD chỉ trong khoảng nửa năm đầu.</p>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: mổ xẻ kinh doanh một game miễn phí</h3>
<ol>
<li><b>Vẽ dòng tiền:</b> người chơi trả tiền ở đâu, mua được gì, có thể kiếm thứ đó miễn phí không, nhanh chậm thế nào.</li>
<li><b>Đọc tỉ lệ công bố và luật bảo hiểm;</b> tính trung bình và trường hợp tệ nhất.</li>
<li><b>Tìm các giới hạn tiến độ</b> (năng lượng, thời gian chờ, giới hạn ngày) và tính lượng chơi tối đa mỗi ngày.</li>
<li><b>Đọc lịch:</b> nhịp phiên bản, thời hạn từng vòng rút, chạy lại bao lâu một lần.</li>
<li><b>Đặt giả thuyết</b> về nhóm trả tiền và lý do bỏ đi; kiểm bằng cách chơi như một người không trả tiền trong 2–3 tuần và ghi lại.</li>
<li><b>Viết phần đạo đức:</b> cơ chế nào giúp người chơi tự quyết, cơ chế nào làm họ khó thấy giá thật.</li>
</ol>
<h3>Ví dụ làm mẫu: kế hoạch rút của người không trả tiền (số minh hoạ)</h3>
<p>Giả sử một người chơi không trả tiền gom được khoảng 60 lượt mỗi phiên bản từ nhiệm vụ, sự kiện và khám phá (số minh hoạ, thực tế dao động).</p>
<table><tr><th>Mục tiêu</th><th>Số lượt</th><th>Số phiên bản cần để dành</th></tr>
<tr><td>Một 5 sao bất kỳ (trung bình)</td><td>≈ 62,5</td><td>≈ 1</td></tr>
<tr><td>Nhân vật giới thiệu (trung bình thô)</td><td>≈ 94</td><td>≈ 1,6</td></tr>
<tr><td>Nhân vật giới thiệu (tệ nhất)</td><td>180</td><td>3</td></tr></table>
<p><b>Người trả tiền chênh bao nhiêu?</b> Giả sử một lượt quy ra khoảng 2 USD (minh hoạ; giá thật đổi theo vùng và gói). Người đang có 20 lượt muốn chắc chắn có nhân vật trong đợt này: trung bình cần thêm 94 − 20 = 74 lượt ≈ 148 USD; tệ nhất cần thêm 180 − 20 = 160 lượt ≈ 320 USD. Khoảng cách lớn giữa trung bình và tệ nhất chính là chỗ người chơi cảm thấy “bị lừa” khi xui.</p>
<p><b>Doanh thu minh hoạ:</b> 1.000.000 người chơi trong tháng, 5% trả tiền, trung bình mỗi người trả 40 USD/tháng → 50.000 × 40 = 2.000.000 USD. Nếu nhân vật mới làm tỉ lệ trả tiền tăng lên 6% trong tháng đó: 60.000 × 40 = 2.400.000 USD. Một điểm phần trăm người trả tiền đáng 400.000 USD, đó là lý do mỗi nhân vật được đầu tư như một sản phẩm.</p>
<h3>Lỗi hay gặp</h3>
<ul><li>Chỉ chê “hút máu” mà không chỉ ra cơ chế cụ thể và lý do nó hiệu quả</li><li>Dùng tỉ lệ gốc 0,6% thay cho tỉ lệ tổng hợp khi tính trung bình</li><li>Quên tính trường hợp tệ nhất và nhóm người xui</li><li>Coi số doanh thu ước tính bên ngoài là số công bố chính thức</li><li>Phân tích kinh doanh mà bỏ qua phần game: vì sao nhân vật đáng mua về mặt lối chơi</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có sơ đồ dòng tiền: trả ở đâu, mua gì, miễn phí thì mất bao lâu</li><li>Có tính trung bình và tệ nhất từ tỉ lệ công bố</li><li>Có tính lượng chơi tối đa mỗi ngày do giới hạn tiến độ</li><li>Có đọc lịch phiên bản và thời hạn vòng rút</li><li>Có lý do trả tiền và lý do bỏ đi, mỗi cái có cách kiểm</li><li>Có phần đạo đức nêu cả điểm tốt và điểm đáng phê phán</li></ul>
</div>
<p>Đọc thêm trong web: bài s07 (thị trường, định vị) và s08 (định giá, lần trả tiền đầu tiên) cho game trả tiền một lần; bài tâm lý “Tâm lý tiền bạc và chi tiêu trong game” và “Đạo đức khi dùng tâm lý” cho động lực nâng cao; khoá Mổ xẻ game (Dark Souls, Portal, Alien: Isolation, Hades, Celeste, Slay the Spire) cho các tầng thấp hơn của phương pháp.</p>`,
    takeaways: [
      "Ở game miễn phí, kinh doanh nằm bên trong game mỗi ngày; phải mổ xẻ cả hai lớp và chỗ chúng chạm nhau",
      "Bảo hiểm biến vòng rút không đáy thành vòng có trần; luôn tính cả trung bình lẫn tệ nhất",
      "Giới hạn tiến độ và nhịp phiên bản điều khiển lượng chơi, thói quen và lịch doanh thu",
      "Nhân vật được bán như sản phẩm: bộ chiêu, câu chuyện, tiếp thị; và mô hình này luôn kèm câu hỏi đạo đức"
    ],
    exercise: "Chọn một game miễn phí bạn biết. Vẽ dòng tiền, đọc tỉ lệ công bố và tính trung bình, tệ nhất cho món người chơi muốn nhất, tính lượng chơi tối đa mỗi ngày, viết 3 lý do trả tiền và 3 lý do bỏ đi, và một đoạn đánh giá đạo đức.",
    quiz: [
      { q: "Vòng rút có bảo hiểm 90 lượt và luật 50/50. Tệ nhất cần bao nhiêu Nguyên Thạch (160 một lượt) để chắc có nhân vật giới thiệu?", o: ["14.400 Nguyên Thạch", "25.600 Nguyên Thạch", "28.800 Nguyên Thạch", "32.000 Nguyên Thạch"], a: 2, e: "90 lượt ra 5 sao sai, thêm 90 lượt chắc chắn đúng: 180 × 160 = 28.800. 14.400 chỉ là một lần bảo hiểm." },
      { q: "Khi tính số lượt trung bình cho một 5 sao, nên dùng tỉ lệ nào?", o: ["Tỉ lệ tổng hợp tính cả bảo hiểm", "Tỉ lệ gốc ghi đầu bảng thông tin", "Tỉ lệ 50% của luật 50/50", "Tỉ lệ ra 4 sao của mỗi 10 lượt"], a: 0, e: "Tỉ lệ tổng hợp (1,6%) đã tính tác động của bảo hiểm; dùng tỉ lệ gốc 0,6% sẽ ra trung bình quá cao." },
      { q: "Tác dụng phụ lớn nhất của nhựa (giới hạn tiến độ) là gì?", o: ["Làm người chơi mới không thể tự do khám phá thế giới", "Làm phần thế giới mở phải trả tiền", "Làm nhân vật mạnh lên quá nhanh", "Chặn người muốn chơi nhiều, dễ thấy hết việc"], a: 3, e: "Nhựa nén khoảng cách và tạo thói quen hằng ngày, đổi lại người muốn chơi nhiều bị chặn và dễ bỏ đi giữa hai phiên bản." },
      { q: "Vì sao nhân vật xuất hiện trong truyện trước khi được bán ở vòng rút?", o: ["Để giảm chi phí làm các video giới thiệu nhân vật", "Để người chơi gắn bó trước khi được mời mua", "Vì luật bắt buộc phải làm như vậy", "Để nhân vật yếu đi khi lên vòng rút"], a: 1, e: "Câu chuyện là một phần của sản phẩm: gắn bó cảm xúc trước làm lý do “muốn sở hữu” mạnh hơn." },
      { q: "Điểm nào của mô hình gacha vẫn đáng phê phán dù tỉ lệ đã công bố?", o: ["Thế giới mở chơi được mà không cần trả tiền", "Có trần bảo hiểm biết trước cho mỗi đợt", "Thời hạn tạo áp lực và tiền ảo che giá thật", "Cốt truyện chính mở cho mọi người chơi"], a: 2, e: "Công bố tỉ lệ và trần là điểm tốt; áp lực thời hạn và việc giá tính bằng tiền ảo vẫn làm người chơi khó thấy tổng đã chi." }
    ]
  });

  // ───────────────────────── Thực hành ─────────────────────────
  G.practice = G.practice || {};
  G.practice.m2 = {
    ex: { title: "Mổ xẻ hệ thống mẫu: thanh kiếm “Nanh Vôi” của “Đầm Vôi”", html: `
<div class="loop"><span>Săn Thằn Lằn Đá Vôi</span><span>Bẻ sừng, xẻ thịt</span><span>Chế “Nanh Vôi”</span><span>Săn quái vùng đầm sâu</span></div>
<table><tr><th>Tài nguyên</th><th>Nguồn</th><th>Đích</th><th>Hiếm?</th></tr>
<tr><td>Vảy</td><td>Xẻ thịt, trung bình 4 / chuyến</td><td>Kiếm, giáp</td><td>Không</td></tr>
<tr><td>Sừng</td><td>Bẻ sừng (70% chuyến)</td><td>Kiếm</td><td>Vừa</td></tr>
<tr><td>Ngọc</td><td>Xẻ 3 × 5%, thưởng 3%</td><td>Kiếm</td><td>Có, ≈ 16,8% / chuyến</td></tr></table>
<p><b>Giả thuyết:</b> người chơi bỏ cuộc vì ngọc, không vì vảy. <b>Kiểm:</b> 10 chuyến, ghi chuyến nào có ngọc. <b>Kết quả tính:</b> trung bình ≈ 5,9 chuyến, sau 10 chuyến còn ≈ 16% chưa có. <b>Đề xuất:</b> bù xui ở chuyến thứ 8 → trung bình ≈ 4,6.</p>` },
    steps: [
      "Chọn một game có hệ thống cày, chế tạo hoặc nâng cấp mà bạn đã chơi trên 10 giờ",
      "Vẽ vòng lớn và các vòng nhỏ, ghi thứ gì chảy giữa chúng",
      "Lập bảng nguồn, đích và độ hiếm cho ít nhất 3 tài nguyên",
      "Viết 3 giả thuyết “vì X nên người chơi Y”, mỗi cái kèm cách kiểm; chơi lại để kiểm",
      "Tính số lần lặp trung bình và nhóm xui cho một món hiếm; viết cái giá và một đề xuất, đọc bằng ít nhất hai chuyên ngành"
    ],
    fields: [["Sơ đồ vòng lớn và các vòng nhỏ", "", 4], ["Bảng nguồn · đích · độ hiếm (≥ 3 tài nguyên)", "", 5], ["3 giả thuyết và kết quả kiểm khi chơi lại", "", 6], ["Phép tính món hiếm, cái giá, đề xuất và góc nhìn hai chuyên ngành", "", 6]],
    check: ["Sơ đồ có ít nhất một vòng nhỏ nối vào vòng lớn", "Mỗi tài nguyên có nguồn, đích và độ hiếm", "Mỗi giả thuyết có cách kiểm và kết quả thật từ lần chơi lại", "Có tính cả trung bình và nhóm xui nhất", "Nêu ít nhất 2 cái giá và đọc bằng ít nhất 2 chuyên ngành"]
  };
  G.practice.m3 = {
    ex: { title: "Mổ xẻ kinh doanh mẫu: game giả định “Thành Cổ Mây”", html: `
<p><b>Dòng tiền:</b> trả tiền → Ngọc Mây → lượt rút nhân vật (100 Ngọc Mây / lượt). Gói tháng: 1.500 Ngọc Mây trong 30 ngày.</p>
<table><tr><th>Luật công bố (giả định)</th><th>Tính</th></tr>
<tr><td>Tỉ lệ tổng hợp 2%</td><td>Trung bình 1 / 0,02 = 50 lượt</td></tr>
<tr><td>Bảo hiểm 70 lượt, 50/50</td><td>Tệ nhất 140 lượt = 14.000 Ngọc Mây</td></tr>
<tr><td>Năng lượng hồi 1 / 6 phút, trần 120, mỗi màn 20</td><td>Đầy sau 12 giờ; tối đa 12 màn / ngày nếu vào 2 lần</td></tr></table>
<p><b>Lý do trả tiền:</b> nhân vật hết hạn sau 3 tuần; gói tháng rẻ. <b>Lý do bỏ đi:</b> hết việc giữa phiên bản; thua 50/50. <b>Đạo đức:</b> có trần và công bố tỉ lệ (tốt); đếm ngược đỏ ở cửa hàng (đáng bỏ).</p>` },
    steps: [
      "Chọn một game miễn phí bạn đã chơi ít nhất 2 tuần",
      "Vẽ dòng tiền: trả ở đâu, mua gì, miễn phí thì mất bao lâu",
      "Đọc tỉ lệ công bố và luật bảo hiểm; tính trung bình và tệ nhất cho món người chơi muốn nhất",
      "Tìm giới hạn tiến độ và lịch phiên bản; tính lượng chơi tối đa mỗi ngày",
      "Viết 3 lý do trả tiền, 3 lý do bỏ đi và một đoạn đạo đức nêu cả điểm tốt lẫn điểm đáng phê phán"
    ],
    fields: [["Dòng tiền (trả ở đâu · mua gì · đường miễn phí)", "", 4], ["Tỉ lệ, bảo hiểm và phép tính trung bình / tệ nhất", "", 5], ["Giới hạn tiến độ, lịch phiên bản, lượng chơi tối đa mỗi ngày", "", 4], ["3 lý do trả tiền · 3 lý do bỏ đi · đánh giá đạo đức", "", 6]],
    check: ["Dòng tiền có cả đường trả tiền và đường miễn phí", "Phép tính dùng tỉ lệ tổng hợp và có cả trường hợp tệ nhất", "Giới hạn tiến độ được quy ra số lượt chơi mỗi ngày", "Mỗi lý do trả tiền hoặc bỏ đi gắn với một cơ chế cụ thể", "Phần đạo đức có cả điểm tốt và điểm đáng phê phán, số ước tính được ghi rõ là ước tính"]
  };

  // ───────────────────────── Bài dẫn dắt ─────────────────────────
  G.guided = G.guided || {};
  G.guided.m2 = {
    ctx: "Ví dụ: game giả định “Đầm Vôi”. Người chơi cần thanh kiếm “Nanh Vôi”: 10 vảy (trung bình 4 mỗi chuyến), 2 sừng (bẻ được sừng ở 70% số chuyến, mỗi lần 1 cái) và 1 ngọc (khoảng 16,8% mỗi chuyến). Có 6 loại vũ khí, mỗi loại một bộ chiêu riêng. Chơi chung tối đa 4 người, mỗi người nhận phần thưởng riêng.",
    qs: [
      { q: "Vật liệu nào là chỗ nghẽn?", o: ["Vảy, vì cần nhiều nhất", "Ngọc, vì trung bình cần khoảng 6 chuyến", "Sừng, vì phải bẻ đúng chỗ", "Không có chỗ nghẽn"], a: 1, e: "Vảy cần 2,5 chuyến, sừng khoảng 2,9, ngọc khoảng 1 / 0,168 ≈ 5,9 chuyến." },
      { q: "Sau 10 chuyến, khoảng bao nhiêu người chơi vẫn chưa có ngọc?", o: ["Khoảng 0%", "Khoảng 16%", "Khoảng 50%", "Khoảng 84%"], a: 1, e: "0,832^10 ≈ 0,16. Trung bình 5,9 che mất nhóm xui này." },
      { q: "Vì sao bẻ sừng là thiết kế tốt?", o: ["Làm trận dài hơn", "Cho người chơi lý do chọn đánh vào đâu, nối trận đánh với cây chế tạo", "Giảm số vảy cần", "Làm quái dễ hơn"], a: 1, e: "Mục tiêu trong trận gắn trực tiếp với mục tiêu chế đồ." },
      { q: "Điều gì làm 6 vũ khí thực sự là nội dung mới?", o: ["Mỗi loại một màu", "Mỗi loại buộc người chơi đọc lại chiêu của quái", "Mỗi loại mạnh hơn loại trước", "Mỗi loại tốn nhiều vảy hơn"], a: 1, e: "Khác cách chơi, không chỉ khác chỉ số." },
      { q: "Vì sao “mỗi người nhận phần thưởng riêng” quan trọng khi chơi chung?", o: ["Đỡ tốn bộ nhớ", "Giúp người khác cũng là cày cho mình, nên người ta sẵn lòng vào giúp", "Để quái yếu đi", "Không quan trọng"], a: 1, e: "Không phải chia đồ, nên chơi chung không mâu thuẫn với lợi ích riêng." },
      { q: "Thêm bù xui ở chuyến thứ 8. Ai đánh giá kỹ nhất trước khi chốt?", o: ["Chỉ economy designer", "Economy, combat và UX cùng xem", "Chỉ đội âm thanh", "Không cần ai"], a: 1, e: "Số chuyến đổi cảm giác lặp lại của trận và cách cây chế tạo hiển thị tiến độ." }
    ]
  };
  G.guided.m3 = {
    ctx: "Ví dụ: game giả định “Thành Cổ Mây”. Mỗi lượt rút 100 Ngọc Mây. Tỉ lệ tổng hợp ra 5 sao là 2%, bảo hiểm cứng ở lượt 70, luật 50/50 cho nhân vật giới thiệu. Năng lượng hồi 1 điểm mỗi 6 phút, trần 120, mỗi màn nâng cấp tốn 20. Phiên bản mới mỗi 6 tuần. Gói tháng giá rẻ cho 1.500 Ngọc Mây trong 30 ngày.",
    qs: [
      { q: "Trung bình cần bao nhiêu lượt cho một 5 sao bất kỳ?", o: ["2 lượt", "50 lượt", "70 lượt", "140 lượt"], a: 1, e: "1 / 0,02 = 50 lượt, dùng tỉ lệ tổng hợp." },
      { q: "Tệ nhất cần bao nhiêu Ngọc Mây để chắc có nhân vật giới thiệu?", o: ["7.000", "10.000", "14.000", "5.000"], a: 2, e: "70 lượt ra sai + 70 lượt chắc đúng = 140 × 100 = 14.000." },
      { q: "Năng lượng đầy từ 0 lên 120 mất bao lâu?", o: ["2 giờ", "6 giờ", "12 giờ", "20 giờ"], a: 2, e: "120 × 6 = 720 phút = 12 giờ." },
      { q: "Gói tháng 1.500 Ngọc Mây tương đương bao nhiêu lượt, và vai trò kinh doanh là gì?", o: ["15 lượt; biến người không trả thành người trả lần đầu", "150 lượt; thay cho vòng rút", "1,5 lượt; quà tặng", "15 lượt; chỉ để trang trí"], a: 0, e: "1.500 / 100 = 15. Gói rẻ, giá trị cao là cửa vào của lần trả tiền đầu tiên." },
      { q: "Lý do bỏ đi nào gắn với nhịp phiên bản 6 tuần?", o: ["Thua 50/50", "Hết việc để làm ở cuối phiên bản", "Giá gói tháng", "Nhân vật quá đẹp"], a: 1, e: "Nội dung mới dồn ở đầu phiên bản; cuối phiên bản dễ trống." },
      { q: "Điểm nào của “Thành Cổ Mây” tốt về mặt đạo đức?", o: ["Đếm ngược đỏ ở cửa hàng", "Có trần biết trước và công bố tỉ lệ", "Giá chỉ ghi bằng Ngọc Mây", "Nhân vật chỉ bán 3 tuần"], a: 1, e: "Trần và tỉ lệ công bố giúp người chơi lập kế hoạch và tự quyết; ba cái kia tạo áp lực hoặc che giá." }
    ]
  };

  // ───────────────────────── Gợi ý từng ô ─────────────────────────
  G.fieldHelp = G.fieldHelp || {};
  G.fieldHelp.m2 = [
    ["Vòng lớn người chơi lặp lại là gì? Những vòng nhỏ nào nối vào, và thứ gì chảy giữa chúng?", "Vòng lớn: săn → xẻ → chế → săn con mạnh hơn.\nVòng nhỏ: học chiêu quái (kỹ năng), nghiên cứu dấu vết (hiểu biết), cây chế tạo (đồ)."],
    ["Mỗi tài nguyên đến từ đâu, dùng vào đâu, hiếm cỡ nào?", "Vảy: xẻ thịt, 4 / chuyến → kiếm, giáp · không hiếm\nSừng: bẻ sừng 70% → kiếm · vừa\nNgọc: xẻ 3 × 5%, thưởng 3% → kiếm · hiếm"],
    ["Mỗi giả thuyết có dạng “vì X nên người chơi Y” không? Bạn kiểm thế nào, và kết quả ra sao?", "Vì vật liệu thường gần như chắc chắn nên ít chuyến về tay trắng → 5 chuyến, 0 chuyến tay trắng (đứng).\nVì quái đánh nhau với quái khác nên mỗi chuyến khác nhau → 2/3 chuyến có quái khác chen vào (đứng một phần)."],
    ["Món hiếm trung bình cần bao nhiêu lần? Bao nhiêu người vẫn chưa có sau 10 lần? Cái giá là gì, và hai chuyên ngành thấy gì?", "Ngọc 16,8% / chuyến → trung bình 5,9; sau 10 chuyến còn 16% chưa có.\nCái giá: đuôi xui dài; học vũ khí khó.\nĐề xuất: bù xui chuyến 8 → 4,6.\nCombat: trận lặp lại nhiều; UX: hiện tiến độ bù xui."]
  ];
  G.fieldHelp.m3 = [
    ["Người chơi trả tiền ở đâu, nhận được gì, và nếu không trả thì kiếm thứ đó mất bao lâu?", "Tiền → tinh thể → lượt rút. Gói tháng rẻ.\nMiễn phí: khoảng 60 lượt / phiên bản (minh hoạ)."],
    ["Tỉ lệ tổng hợp là bao nhiêu? Trần bảo hiểm ở đâu? Trung bình và tệ nhất là bao nhiêu lượt?", "Tổng hợp 1,6% → trung bình 62,5 lượt cho 5 sao.\nNhân vật giới thiệu ≈ 94 (thô); tệ nhất 180 lượt = 28.800."],
    ["Giới hạn nào chặn tốc độ? Hồi bao nhanh, trần bao nhiêu, một lượt chơi tốn bao nhiêu?", "Hồi 1 / 8 phút, trần 160 → đầy sau ≈ 21 giờ 20 phút; 20 / lượt → 8 lượt / ngày.\nPhiên bản ≈ 6 tuần, hai đợt rút."],
    ["Mỗi lý do có gắn với một cơ chế cụ thể không? Phần đạo đức có cả mặt tốt lẫn mặt đáng phê phán không?", "Trả: thời hạn 3 tuần; gói tháng rẻ; chi phí chìm gần bảo hiểm.\nBỏ: hết việc cuối phiên bản; thua 50/50; mệt việc hằng ngày.\nĐạo đức: có trần, công bố tỉ lệ (tốt); tiền ảo che giá (đáng phê phán)."]
  ];

  // ───────────────────────── Đọc thêm ─────────────────────────
  G.references = G.references || {};
  G.references.m2 = {
    play: ["Monster Hunter: World (đánh cùng một con quái bằng hai vũ khí khác nhau, ghi lại những gì phải học lại)", "Monster Hunter Rise (so cách nó giảm ma sát di chuyển và chơi chung với MHW)", "Một game nhặt đồ như Diablo III hoặc Destiny 2 để so cách dùng đồ rơi ngẫu nhiên"],
    read: ["Kivetz, Urminsky, Zheng – The Goal-Gradient Hypothesis Resurrected (2006)", "Ryan, Rigby, Przybylski – The Motivational Pull of Video Games (2006)", "Game Mechanics: Advanced Game Design – Ernest Adams, Joris Dormans (nguồn, hố và dòng tài nguyên)", "Bảng số bán của Capcom (Platinum Titles) để xem quy mô của dòng game"]
  };
  G.references.m3 = {
    play: ["Genshin Impact (chơi như người không trả tiền 2–3 tuần, ghi lại Nguyên Thạch kiếm được mỗi ngày và nhựa đã dùng)", "Honkai: Star Rail (so cách cùng hãng áp dụng mô hình cho game theo lượt)", "Một game miễn phí bán đồ trang trí, không bán sức mạnh, để so cảm giác khi trả tiền"],
    read: ["Free-to-Play: Making Money From Games You Give Away – Will Luton", "Social Game Design: Monetization Methods and Mechanics – Tim Fields, Brandon Cotton", "Zendle, Cairns – Video game loot boxes are linked to problem gambling (PLOS ONE, 2018)", "King, Delfabbro – Predatory monetization schemes in video games (Addiction, 2018)"]
  };

  // ───────────────────────── Nguồn ─────────────────────────
  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      mdMhw: { t: "Monster Hunter: World (game)", by: "Capcom", y: 2018 },
      mdCapcomPlat: { t: "Platinum Titles (số bán các game Capcom)", by: "Capcom" },
      mdGenshin: { t: "Genshin Impact (game và trang chính thức)", by: "miHoYo / HoYoverse", y: 2020, url: "https://genshin.hoyoverse.com" },
      mdFieldsCotton: { t: "Social Game Design: Monetization Methods and Mechanics (sách)", by: "Tim Fields, Brandon Cotton", y: 2011 },
      mdLehdonvirta: { t: "Virtual Economies: Design and Analysis (sách, MIT Press)", by: "Vili Lehdonvirta, Edward Castronova", y: 2014 },
      mdZendle: { t: "Video game loot boxes are linked to problem gambling: Results of a large-scale survey (PLOS ONE)", by: "David Zendle, Paul Cairns", y: 2018 },
      mdKing: { t: "Predatory monetization schemes in video games (e.g. ‘loot boxes’) and internet gaming disorder (Addiction)", by: "Daniel L. King, Paul H. Delfabbro", y: 2018 },
    });
    I.m2 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.mdMhw, S.mdCapcomPlat, S.kivetz06, S.ferster, S.sdtGames, S.ikea, S.adams, S.mdLehdonvirta].filter(Boolean),
      note: "Chi tiết lối chơi của Monster Hunter: World mô tả theo bản gốc 2018, không gồm thay đổi của bản mở rộng Iceborne. Số bán (hơn 20 triệu bản, bán chạy nhất của Capcom) theo bảng Platinum Titles và còn tăng. Không nêu tỉ lệ rơi thật của game. “Đầm Vôi” và mọi con số của nó là minh hoạ, đã tính lại: 0,95³ × 0,97 ≈ 0,832; trung bình ≈ 5,9 chuyến; bù xui ở chuyến 8 cho trung bình ≈ 4,6."
    };
    I.m3 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.mdGenshin, S.luton, S.mdFieldsCotton, S.mdZendle, S.mdKing, S.appleOdds, S.lootIntl, S.thaler || null, S.arkes85 || S.snArkes || null, S.cialdini].filter(Boolean),
      note: "Tỉ lệ (0,6% gốc, 1,6% tổng hợp), bảo hiểm 90 lượt, luật 50/50, 160 Nguyên Thạch mỗi lượt, nhựa hồi 1 điểm mỗi 8 phút, gói tháng 300 + 90 × 30 theo thông tin trong game tại thời điểm soạn; HoYoverse đã điều chỉnh một số luật (vòng vũ khí, trần nhựa) qua các phiên bản. “Khoảng 94 lượt” là ước lượng thô (62,5 × 1,5), không tính chính xác ảnh hưởng của bảo hiểm. Doanh thu từ Sensor Tower là ước tính bên ngoài. Giá 2 USD mỗi lượt, 60 lượt mỗi phiên bản và các số doanh thu là minh hoạ, đã tính lại. Thông tin luật pháp có thể đổi."
    };
  }
})();
