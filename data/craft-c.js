// "Làm như người trong nghề", đợt 3: bài 16–22.
window.GD = window.GD || {};

GD.craft("l16", `
<h3>Quy trình: thiết kế tường thuật cho một chương</h3>
<ol>
<li><b>Tiền đề và chủ đề:</b> câu chuyện nói về điều gì, ở mức cảm xúc.</li>
<li><b>Bảng nhịp truyện ghép với nhịp chơi</b> (bài Cấu trúc câu chuyện trong chuyên ngành Narrative).</li>
<li><b>Sơ đồ nhánh</b> và <b>bảng biến trạng thái</b>: mỗi lựa chọn ghi vào biến nào, dùng lại ở đâu.</li>
<li><b>Ngân sách nội dung:</b> đếm số cảnh phải viết cho mỗi cấu trúc nhánh trước khi chọn.</li>
<li><b>Kịch bản thoại có ID</b>, ghi chú cho diễn viên lồng tiếng và người dịch.</li>
<li><b>Playtest câu chuyện:</b> hỏi người chơi kể lại; chỗ họ kể sai là chỗ truyện chưa tới.</li>
</ol>
<h3>Ví dụ làm mẫu: ngân sách nhánh</h3>
<table><tr><th>Cấu trúc (3 lựa chọn có/không)</th><th>Số cảnh phải viết</th><th>Số kết thúc</th><th>Cảm giác hệ quả</th></tr>
<tr><td>Cây nhánh đầy đủ</td><td>15 (1 + 2 + 4 + 8)</td><td>8</td><td>Rất mạnh, nhưng người chơi chỉ thấy 4/15 cảnh trong một lần chơi</td></tr>
<tr><td>Nhánh – nút thắt</td><td>7 (1 cảnh chung + 2 biến thể × 3 đoạn)</td><td>1–2</td><td>Vừa đủ; mọi cảnh đều được nhiều người thấy</td></tr>
<tr><td>Biến trạng thái + chi tiết nhỏ</td><td>4 cảnh + khoảng 20 dòng thoại biến thể</td><td>1</td><td>Nhẹ nhưng rẻ; hợp game dài</td></tr></table>
<p>Ngân sách quyết định cấu trúc, không phải ngược lại: biết đội viết được bao nhiêu cảnh trước khi hứa với người chơi “mọi lựa chọn đều quan trọng”.</p>
<h3>Mổ xẻ: nhiệm vụ “Bloody Baron” của The Witcher 3</h3>
<ul>
<li><b>Cấu trúc:</b> nhiệm vụ bắt đầu như một việc tìm người bình thường rồi lộ ra câu chuyện gia đình phức tạp, không có lựa chọn nào hoàn toàn đúng.</li>
<li><b>Hệ quả trì hoãn:</b> kết cục của gia đình Nam tước phụ thuộc một lựa chọn ở một nhiệm vụ khác, trước đó (có giải thoát linh hồn bị nhốt trong cái cây hay không). Người chơi thường chỉ hiểu mối nối khi đã quá muộn để đổi.</li>
<li><b>Bài học nghề:</b> hệ quả trì hoãn và không báo trước làm lựa chọn có trọng lượng; người chơi cảm thấy thế giới vận hành theo luật riêng chứ không xoay quanh họ.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Đã đếm số cảnh trước khi chọn cấu trúc nhánh</li><li>Mỗi biến trạng thái được dùng lại ít nhất một lần</li><li>Mọi dòng thoại có ID và ghi chú ngữ cảnh</li><li>Playtest bằng cách cho người chơi kể lại câu chuyện</li></ul>`);

GD.craft("l17", `
<h3>Quy trình: một kế hoạch dữ liệu hoàn chỉnh</h3>
<ol>
<li><b>Câu hỏi trước, sự kiện sau:</b> mỗi sự kiện ghi lại phải trả lời một câu hỏi cụ thể.</li>
<li><b>Danh mục sự kiện:</b> tên, tham số, lúc nào bắn, phục vụ câu hỏi nào.</li>
<li><b>Định nghĩa chỉ số</b> chính xác (D1 tính theo ngày lịch hay 24 giờ?).</li>
<li><b>Phễu và nhóm theo ngày cài</b> (cohort) để so các bản cập nhật.</li>
<li><b>A/B test có cỡ mẫu tính trước</b>, không dừng sớm khi thấy kết quả đẹp.</li>
<li><b>Bảng điều khiển</b> chỉ gồm chỉ số dẫn tới quyết định.</li>
</ol>
<h3>Ví dụ làm mẫu: danh mục sự kiện và cỡ mẫu A/B</h3>
<table><tr><th>Sự kiện</th><th>Tham số</th><th>Khi nào</th><th>Câu hỏi</th></tr>
<tr><td>tutorial_step</td><td>step_id, thời gian</td><td>Xong mỗi bước hướng dẫn</td><td>Người chơi bỏ ở bước nào?</td></tr>
<tr><td>player_death</td><td>level_id, x, y, nguyên nhân</td><td>Mỗi lần chết</td><td>Chỗ nào khó bất thường?</td></tr>
<tr><td>session_end</td><td>độ dài, màn cuối</td><td>Thoát game</td><td>Người chơi dừng ở đâu?</td></tr></table>
<p><b>Cỡ mẫu:</b> muốn phát hiện D1 tăng từ 40% lên 44% (độ tin cậy 95%, độ mạnh 80%), công thức so sánh hai tỉ lệ cho khoảng <b>2.400 người mỗi nhóm</b>. Thay đổi nhỏ hơn cần nhiều người hơn rất nhiều; vì vậy game nhỏ thường không A/B test được các khác biệt nhỏ.</p>
<h3>Mổ xẻ: đo phản ứng sinh lý ở Valve</h3>
<ul>
<li><b>Nguồn:</b> trong bài nói về biofeedback (GDC 2011), Mike Ambinder (nhà tâm lý học thực nghiệm ở Valve) kể việc thử đo phản ứng cơ thể như độ dẫn điện của da khi người chơi thử, và thử cho “đạo diễn AI” của Left 4 Dead 2 dùng tín hiệu đó để điều chỉnh độ căng.</li>
<li><b>Vì sao:</b> lời người chơi nói và hành vi trong game chưa đủ để biết họ đang căng hay chán từng giây; đo sinh lý là thêm một nguồn dữ liệu, cùng với quan sát và telemetry.</li>
<li><b>Bài học nghề:</b> playtest chuyên nghiệp kết hợp nhiều nguồn dữ liệu, mỗi nguồn trả lời một loại câu hỏi; không nguồn nào một mình là đủ.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi sự kiện gắn với một câu hỏi</li><li>Chỉ số được định nghĩa chính xác bằng văn bản</li><li>Cỡ mẫu A/B tính trước khi chạy</li><li>Bảng điều khiển chỉ có chỉ số dẫn tới quyết định</li></ul>`);

GD.craft("l18", `
<h3>Quy trình: lên kế hoạch và giữ phạm vi</h3>
<ol>
<li><b>Danh sách tính năng</b> chấm giá trị và chi phí 1–5.</li>
<li><b>Phân loại MoSCoW:</b> phải có, nên có, có thì tốt, không làm lần này.</li>
<li><b>Ước lượng ba điểm</b> cho mỗi việc: tốt nhất, khả năng cao nhất, tệ nhất.</li>
<li><b>Mốc có tiêu chí hoàn thành đo được</b> (không phải “xong chiến đấu” mà “3 loại quái, 1 boss chơi được từ đầu tới cuối”).</li>
<li><b>Vùng đệm</b> 20–30% cho việc chưa biết.</li>
<li><b>Theo dõi hằng tuần:</b> việc đã xong so với kế hoạch; lệch thì cắt sớm.</li>
</ol>
<h3>Ví dụ làm mẫu: ước lượng ba điểm (PERT)</h3>
<p>Công thức: <code>kỳ vọng = (tốt nhất + 4 × khả năng cao + tệ nhất) / 6</code>, độ không chắc chắn ≈ <code>(tệ nhất − tốt nhất) / 6</code>.</p>
<table><tr><th>Tính năng</th><th>Tốt nhất</th><th>Khả năng cao</th><th>Tệ nhất</th><th>Kỳ vọng (tuần·người)</th><th>± </th></tr>
<tr><td>Chiến đấu</td><td>5</td><td>8</td><td>14</td><td>8,5</td><td>1,5</td></tr>
<tr><td>Chế tạo</td><td>3</td><td>5</td><td>12</td><td>5,8</td><td>1,5</td></tr>
<tr><td>Co-op online</td><td>10</td><td>15</td><td>30</td><td>16,7</td><td>3,3</td></tr>
<tr><td>3 boss</td><td>6</td><td>9</td><td>15</td><td>9,5</td><td>1,5</td></tr></table>
<p>Tổng kỳ vọng 40,5 tuần·người. Đội 3 người, 3 tháng (khoảng 39 tuần·người) đã thiếu trước khi tính vùng đệm: co-op online là ứng viên cắt rõ nhất vì đắt nhất và bất định nhất.</p>
<h3>Mổ xẻ: Minecraft phát triển công khai</h3>
<ul>
<li><b>Chuyện gì xảy ra:</b> Minecraft ra bản thử công khai năm 2009 khi còn rất sơ khai, bán bản alpha với giá thấp và cập nhật liên tục cho tới bản chính thức năm 2011.</li>
<li><b>Về phạm vi:</b> thay vì cố hoàn thiện mọi thứ trước khi ra mắt, game ra mắt với lõi nhỏ (đặt và phá khối, sinh tồn đơn giản) rồi mở rộng dựa trên cách người chơi thật sự chơi, đồng thời có nguồn thu để tiếp tục.</li>
<li><b>Bài học nghề:</b> cắt phạm vi không chỉ là bỏ tính năng; đôi khi là đổi thứ tự, ra mắt lõi sớm và để dữ liệu thật quyết định thứ làm tiếp.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Ước lượng ba điểm, không phải một con số</li><li>Mốc có tiêu chí đo được</li><li>Có vùng đệm cho việc chưa biết</li><li>Quyết định cắt dựa trên giá trị và chi phí còn lại, không dựa trên công đã bỏ</li></ul>`);

GD.craft("l19", `
<h3>Quy trình: viết và dùng pillar</h3>
<ol>
<li><b>Viết 5–8 pillar ứng viên</b> từ cảm xúc mục tiêu.</li>
<li><b>Thử với 10 tính năng</b> đang có: pillar nào giúp quyết định giữ hay cắt? Pillar không loại được gì thì bỏ.</li>
<li><b>Giữ 3–5 pillar</b>, mỗi cái có “nghĩa là / không có nghĩa là”.</li>
<li><b>Làm thành áp phích</b> treo nơi cả đội thấy, đưa vào đầu mọi tài liệu.</li>
<li><b>Dùng trong buổi duyệt:</b> mọi đề xuất phải trả lời “phục vụ pillar nào?”.</li>
<li><b>Xem lại ở mỗi mốc</b> lớn; đổi có chủ đích nếu prototype cho thấy cần.</li>
</ol>
<h3>Ví dụ làm mẫu: ma trận tính năng × pillar</h3>
<table><tr><th>Tính năng</th><th>Bão là đối thủ</th><th>Chuyến đi 20 phút</th><th>Chuẩn bị hơn phản xạ</th><th>Quyết định</th></tr>
<tr><td>Dự báo thời tiết trước chuyến</td><td>✓</td><td>✓</td><td>✓</td><td>Giữ, ưu tiên</td></tr>
<tr><td>Chế tạo đồ chống bão</td><td>✓</td><td></td><td>✓</td><td>Giữ</td></tr>
<tr><td>Combo chiến đấu 10 đòn</td><td></td><td></td><td>✗</td><td>Cắt</td></tr>
<tr><td>Hầm ngục 2 giờ</td><td></td><td>✗</td><td></td><td>Cắt</td></tr>
<tr><td>Thú cưng đi theo</td><td></td><td></td><td></td><td>Không phục vụ pillar nào: để sau</td></tr></table>
<h3>Mổ xẻ: máy quay một cảnh quay liền của God of War (2018)</h3>
<ul>
<li><b>Quyết định:</b> đạo diễn Cory Barlog chọn để toàn bộ game không có cắt cảnh máy quay: từ đầu tới cuối là một cảnh quay liền theo sát nhân vật.</li>
<li><b>Cái giá:</b> quyết định này làm việc dàn dựng, chuyển cảnh và sản xuất khó hơn nhiều; nhiều thứ phải thiết kế lại để không cần cắt.</li>
<li><b>Vì sao giữ:</b> nó phục vụ trực tiếp cảm giác gần gũi, liên tục trong hành trình của hai cha con, và ai trong đội cũng hiểu luật này mà không cần hỏi.</li>
<li><b>Bài học nghề:</b> một quy tắc tầm nhìn rõ, dễ kiểm tra (có cắt máy quay hay không) có sức mạnh định hướng hơn nhiều so với một mô tả cảm xúc chung chung.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi pillar đã loại được ít nhất một tính năng thật</li><li>Có “nghĩa là / không có nghĩa là”</li><li>Mọi đề xuất trong buổi duyệt gắn với pillar</li><li>Pillar được xem lại ở mỗi mốc lớn</li></ul>`);

GD.craft("l20", `
<h3>Quy trình: thiết kế một mùa live ops</h3>
<ol>
<li><b>Chủ đề và mục tiêu mùa</b> (giữ chân người mới, kéo người cũ quay lại…).</li>
<li><b>Lịch</b> theo tuần, xen sự kiện nặng – nhẹ – nghỉ.</li>
<li><b>Battle pass:</b> số cấp, điểm mỗi cấp, điểm kiếm được mỗi giờ, quà mỗi nhánh.</li>
<li><b>Kiểm tra đạo đức</b> theo danh sách dark pattern trước khi ra mắt.</li>
<li><b>Chỉ số mục tiêu</b> cho từng sự kiện.</li>
<li><b>Tổng kết cuối mùa</b> (postmortem): giữ gì, bỏ gì cho mùa sau.</li>
</ol>
<h3>Ví dụ làm mẫu: tính thời gian hoàn thành battle pass</h3>
<table><tr><th>Mục</th><th>Giá trị</th></tr>
<tr><td>Số cấp</td><td>50</td></tr>
<tr><td>Điểm mỗi cấp</td><td>1.000</td></tr>
<tr><td>Tổng điểm</td><td>50.000</td></tr>
<tr><td>Điểm kiếm được khi chơi bình thường</td><td>1.500 / giờ</td></tr>
<tr><td>Giờ chơi để xong</td><td>≈ 33 giờ</td></tr>
<tr><td>Độ dài mùa</td><td>8 tuần → ≈ 4,2 giờ / tuần</td></tr></table>
<p><b>Đọc kết quả:</b> với người chơi đều đặn khoảng 4–5 giờ một tuần, mùa này hoàn thành được mà không cần mua cấp. Nếu chỉnh thành 2.000 điểm mỗi cấp, cần ≈ 8,3 giờ mỗi tuần: phần lớn người chơi sẽ không kịp, và áp lực “mua cấp cuối mùa” xuất hiện. Con số này là một quyết định đạo đức, không chỉ là cân bằng.</p>
<h3>Mổ xẻ: battle pass của Fortnite</h3>
<ul>
<li><b>Cơ chế:</b> battle pass trả phí của Fortnite trả lại cho người hoàn thành nó một lượng tiền ảo đủ để mua battle pass mùa sau.</li>
<li><b>Tâm lý:</b> người chơi cảm thấy mua một lần là “dùng mãi” nếu chơi đều, tạo cảm giác giá trị cao và thói quen quay lại mỗi mùa; đồng thời cũng gắn họ với nhịp chơi đều đặn (nếu không xong, họ phải mua lại).</li>
<li><b>Bài học nghề:</b> thiết kế kiếm tiền tốt nhất thường là thứ người chơi thấy công bằng và hào phóng, nhưng vẫn cần kiểm tra xem nó có biến thành nghĩa vụ hay không.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Đã tính số giờ mỗi tuần để hoàn thành battle pass</li><li>Người chơi miễn phí vẫn có trải nghiệm trọn vẹn</li><li>Mọi sự kiện có chỉ số mục tiêu</li><li>Đã đối chiếu danh sách dark pattern trước khi ra mắt</li></ul>`);

GD.craft("l21", `
<h3>Quy trình: thiết kế hệ thống ghép trận và xếp hạng</h3>
<ol>
<li><b>Chọn mô hình kỹ năng ẩn</b> (Elo, Glicko-2, TrueSkill…), ước lượng kỹ năng kèm độ không chắc chắn.</li>
<li><b>Luật ghép trận:</b> khoảng chênh kỹ năng cho phép, nới dần theo thời gian chờ.</li>
<li><b>Hạng hiển thị</b> tách khỏi kỹ năng ẩn, tạo cảm giác tiến bộ.</li>
<li><b>Luật bỏ trận và hành vi.</b></li>
<li><b>Đo chất lượng ghép trận:</b> phân bố xác suất thắng dự đoán, tỉ lệ trận chênh lệch lớn, thời gian chờ.</li>
</ol>
<h3>Ví dụ làm mẫu: Elo và nới khoảng ghép trận</h3>
<p>Xác suất A thắng B theo Elo: <code>E = 1 / (1 + 10^((R_B − R_A) / 400))</code>. Cập nhật: <code>R_mới = R_cũ + K × (kết_quả − E)</code>.</p>
<table><tr><th>Tình huống</th><th>Giá trị</th></tr>
<tr><td>A hơn B 200 điểm</td><td>E ≈ 0,76</td></tr>
<tr><td>A thắng (K = 32)</td><td>+7,7 điểm</td></tr>
<tr><td>A thua (K = 32)</td><td>−24,3 điểm</td></tr></table>
<table><tr><th>Thời gian chờ</th><th>Khoảng chênh cho phép</th></tr>
<tr><td>0–30 giây</td><td>± 50</td></tr><tr><td>30–60 giây</td><td>± 100</td></tr><tr><td>60–120 giây</td><td>± 200</td></tr><tr><td>&gt; 120 giây</td><td>± 300, ưu tiên ghép với người cũng đã chờ lâu</td></tr></table>
<p class="muted small">Các mốc nới là ví dụ minh hoạ; số thật phụ thuộc lượng người chơi và độ nhạy với chênh lệch của thể loại.</p>
<h3>Mổ xẻ: hàng chờ theo vai trò của Overwatch</h3>
<ul>
<li><b>Vấn đề:</b> trước 2019, người chơi Overwatch tự chọn nhân vật trong trận; nhiều trận có đội hình lệch (ai cũng muốn gây sát thương, không ai đỡ đòn hay hồi máu), dẫn tới tranh cãi và thua do đội hình chứ không do kỹ năng.</li>
<li><b>Giải pháp:</b> năm 2019 Blizzard thêm hàng chờ theo vai trò: người chơi chọn vai trước khi vào hàng chờ, mỗi đội có 2 đỡ đòn, 2 sát thương, 2 hỗ trợ.</li>
<li><b>Đánh đổi:</b> trận công bằng và ít tranh cãi hơn, nhưng thời gian chờ cho vai sát thương (vai đông người chọn nhất) dài hơn hẳn.</li>
<li><b>Bài học nghề:</b> nhiều vấn đề “người chơi cư xử tệ” thật ra là vấn đề cấu trúc; sửa luật ghép trận có thể giảm xung đột hơn là phạt người chơi.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Kỹ năng ẩn tách khỏi hạng hiển thị</li><li>Luật nới khoảng ghép trận theo thời gian chờ</li><li>Đo phân bố xác suất thắng dự đoán của các trận</li><li>Xem vấn đề hành vi có nguyên nhân cấu trúc không trước khi chỉ phạt</li></ul>`);

GD.craft("l22", `
<h3>Quy trình: điều phối một đội thiết kế</h3>
<ol>
<li><b>Buổi duyệt thiết kế có cấu trúc:</b> tài liệu gửi trước, mục tiêu rõ, góp ý theo thời gian giới hạn, quyết định ghi lại.</li>
<li><b>Nhật ký quyết định:</b> bối cảnh, lựa chọn, quyết định, lý do, người quyết, cách đảo ngược.</li>
<li><b>Họp 1-1</b> theo mẫu cố định, là thời gian của người kia.</li>
<li><b>Khung năng lực</b> cho từng bậc để đánh giá và định hướng phát triển.</li>
<li><b>Case study cho portfolio</b> của chính mình và của đội.</li>
</ol>
<h3>Ví dụ làm mẫu: chương trình buổi duyệt 45 phút và khung năng lực</h3>
<table><tr><th>Phút</th><th>Nội dung</th></tr>
<tr><td>0–5</td><td>Người trình bày nêu mục tiêu và 2–3 câu hỏi cần góp ý</td></tr>
<tr><td>5–20</td><td>Chơi build hoặc xem prototype (mọi người đã đọc tài liệu trước)</td></tr>
<tr><td>20–35</td><td>Góp ý theo câu hỏi, tách vấn đề và giải pháp</td></tr>
<tr><td>35–45</td><td>Chốt: quyết định, việc cần làm, người phụ trách, hạn; ghi vào nhật ký quyết định</td></tr></table>
<table><tr><th>Năng lực</th><th>Junior</th><th>Designer</th><th>Senior</th></tr>
<tr><td>Phạm vi</td><td>Một nhiệm vụ</td><td>Một tính năng</td><td>Một hệ thống</td></tr>
<tr><td>Tài liệu</td><td>Theo mẫu</td><td>Tự viết spec đầy đủ</td><td>Đặt chuẩn tài liệu</td></tr>
<tr><td>Dữ liệu</td><td>Đọc báo cáo</td><td>Đặt câu hỏi, đọc số liệu</td><td>Thiết kế kế hoạch đo</td></tr>
<tr><td>Ảnh hưởng</td><td>Trong đội</td><td>Với các bộ phận khác</td><td>Hướng dẫn người khác</td></tr></table>
<h3>Mổ xẻ: sổ tay nhân viên của Valve</h3>
<ul>
<li><b>Chuyện gì xảy ra:</b> năm 2012, sổ tay cho nhân viên mới của Valve được công khai. Nó mô tả cấu trúc phẳng: không có quản lý theo nghĩa truyền thống, bàn làm việc có bánh xe để ai cũng tự chuyển sang dự án mình thấy giá trị nhất.</li>
<li><b>Điểm mạnh:</b> người giỏi có tự chủ cao, chọn được việc mình tin là quan trọng (nhu cầu Tự chủ ở bài Động lực).</li>
<li><b>Mặt trái được nhắc tới:</b> nhiều người từng làm ở đó nói rằng cấu trúc phẳng vẫn có thứ bậc ngầm, và việc ai làm gì có thể phụ thuộc vào mối quan hệ nhiều hơn là quy trình rõ ràng.</li>
<li><b>Bài học nghề:</b> không có cấu trúc đội hoàn hảo; điều quan trọng là quyết định được đưa ra và ghi lại rõ ràng, và mọi người biết cách góp ý an toàn.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Buổi duyệt có mục tiêu, giới hạn thời gian và ghi quyết định</li><li>Có nhật ký quyết định đọc lại được</li><li>Khung năng lực rõ cho từng bậc</li><li>1-1 tập trung vào người kia, không phải tiến độ</li></ul>`);
