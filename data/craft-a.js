// "Làm như người trong nghề": quy trình studio, ví dụ làm mẫu có số liệu, mổ xẻ game thật, checklist.
// Đợt 1: bài 1, 2, 3, 5, 6, 7, 8.
window.GD = window.GD || {};
GD.craft = function (id, html) {
  const l = (GD.lessons || []).find((x) => x.id === id);
  if (l) l.body += `<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>${html}</div>`;
};

GD.craft("l01", `
<h3>Quy trình: nhận một tính năng tới khi bàn giao</h3>
<ol>
<li><b>Đọc brief và hỏi lại.</b> Tính năng phục vụ pillar nào, cho người chơi nào, hạn khi nào, ai làm cùng. Ghi lại các giả định.</li>
<li><b>Viết câu cơ chế và cảm xúc mục tiêu</b> (bài Xưởng 1): “Khi người chơi …, …, để …”.</li>
<li><b>Liệt kê câu hỏi theo bộ phận</b> (lập trình, art, animation, âm thanh, UI, QA, producer). Câu nào chưa trả lời được là rủi ro.</li>
<li><b>Prototype nhanh</b> câu hỏi lớn nhất (thường là cảm giác tay hoặc độ vui của vòng lặp).</li>
<li><b>Spec bản 1</b> với bảng tham số và trường hợp biên; họp kickoff với các bộ phận.</li>
<li><b>Vòng chỉnh:</b> chơi build mỗi ngày, ghi vấn đề, chỉnh tham số, playtest với người ngoài mỗi 1–2 tuần.</li>
<li><b>Khoá thiết kế</b> khi đạt tiêu chí, cập nhật spec theo cái đã làm thật.</li>
<li><b>Bàn giao và theo dõi:</b> danh sách việc cho QA, ghi chú cho người bảo trì, số liệu cần theo dõi sau phát hành.</li>
</ol>
<h3>Ví dụ làm mẫu: 2 tuần làm cú lướt (dash)</h3>
<table><tr><th>Ngày</th><th>Việc của designer</th><th>Sản phẩm</th></tr>
<tr><td>1</td><td>Câu cơ chế, cảm xúc mục tiêu “né đòn dứt khoát”, 18 câu hỏi theo bộ phận</td><td>Trang ghi chú 1 trang</td></tr>
<tr><td>2–3</td><td>Prototype với lập trình viên: thử 3 bộ tham số (khoảng cách 3/4/5 ô, thời gian 0,15/0,2/0,25 giây)</td><td>Build thử + ghi cảm nhận</td></tr>
<tr><td>4</td><td>Spec bản 1: 9 luật, 8 tham số, 7 trường hợp biên</td><td>Spec + bảng tham số</td></tr>
<tr><td>5</td><td>Kickoff: animator cần 3 tư thế, âm thanh cần 2 tiếng, UI cần biểu tượng hồi chiêu</td><td>Danh sách việc từng bộ phận</td></tr>
<tr><td>6–9</td><td>Chơi build mỗi ngày, chỉnh: hồi chiêu 0,6 → 0,45 giây vì người chơi thấy “bị kẹt”</td><td>Nhật ký thay đổi tham số</td></tr>
<tr><td>10</td><td>Playtest 5 người: 4/5 dùng lướt để né boss sau 3 phút</td><td>Báo cáo 1 trang</td></tr>
<tr><td>11–12</td><td>Sửa 2 trường hợp biên phát hiện khi test (lướt xuyên tường mỏng, lướt khi đang bị choáng)</td><td>Spec bản 2</td></tr>
<tr><td>13–14</td><td>Khoá thiết kế, viết danh sách kiểm thử cho QA</td><td>Checklist QA 25 mục</td></tr></table>
<p>Để ý: designer viết rất ít văn bản dài, nhưng tạo ra nhiều thứ cụ thể: bảng tham số, nhật ký thay đổi, báo cáo ngắn, danh sách kiểm thử.</p>
<h3>Mổ xẻ: cú lướt của Celeste qua mắt từng bộ phận</h3>
<ul>
<li><b>Luật:</b> lướt theo 8 hướng; trên không chỉ lướt một lần, chạm đất thì được lướt lại. Đây là nguồn của gần như mọi câu đố trong game.</li>
<li><b>Phản hồi:</b> tóc nhân vật đổi màu khi đã dùng lướt, nên người chơi biết mình còn lượt hay không mà không cần nhìn HUD.</li>
<li><b>Màn chơi:</b> nhiều vật thể tương tác với lướt (pha lê nạp lại lượt lướt trên không), nên một động từ sinh ra rất nhiều tình huống.</li>
<li><b>Bài học nghề:</b> một tính năng tốt được thiết kế cùng lúc ở luật, phản hồi và nội dung màn chơi; designer phải nghĩ cả ba ngay từ đầu.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có câu cơ chế và cảm xúc mục tiêu trước khi viết spec</li><li>Mọi bộ phận đã nhận câu hỏi và trả lời</li><li>Có nhật ký thay đổi tham số kèm lý do</li><li>Đã playtest với người ngoài đội ít nhất một lần</li><li>Spec cuối khớp với cái đã làm thật</li></ul>`);

GD.craft("l02", `
<h3>Quy trình: vẽ và kiểm tra sức khoẻ một vòng lặp</h3>
<ol>
<li><b>Liệt kê động từ</b> người chơi làm nhiều nhất (bấm, chọn, mua…).</li>
<li><b>Nhóm thành các vòng</b> theo thời lượng: giây, phút, phiên chơi, nhiều ngày.</li>
<li><b>Đo thời lượng thật</b> mỗi vòng bằng đồng hồ khi chơi thử, không đoán.</li>
<li><b>Ghi phần thưởng và quyết định</b> ở cuối mỗi vòng: người chơi nhận gì, phải chọn gì.</li>
<li><b>Hai phép thử:</b> bỏ vòng meta, vòng phút còn vui không? Bỏ phần thưởng, người chơi còn muốn lặp không?</li>
<li><b>Kiểm tra nối vòng:</b> mỗi vòng lớn có cho lý do để bắt đầu vòng nhỏ tiếp theo không?</li>
</ol>
<h3>Ví dụ làm mẫu: bảng sức khoẻ vòng lặp của một roguelite</h3>
<table><tr><th>Vòng</th><th>Thời lượng đo được</th><th>Quyết định</th><th>Phần thưởng</th><th>Nhận xét</th></tr>
<tr><td>Đòn đánh</td><td>0,4–1 giây</td><td>Đánh hay né</td><td>Hit-stop, quái bật lùi</td><td>Ổn</td></tr>
<tr><td>Một phòng</td><td>45–90 giây</td><td>Thứ tự diệt quái</td><td>Vàng, đôi khi vật phẩm</td><td>Phòng 5–8 giống nhau → nhàm</td></tr>
<tr><td>Chọn phần thưởng</td><td>Sau mỗi 2 phòng</td><td>1 trong 3 nâng cấp</td><td>Sức mạnh mới</td><td>Lựa chọn tốt nhất quá rõ → không phải quyết định</td></tr>
<tr><td>Một lượt</td><td>25–35 phút</td><td>Đường đi, build</td><td>Tiền meta</td><td>Ổn</td></tr>
<tr><td>Meta</td><td>Giữa các lượt</td><td>Mở khoá gì trước</td><td>Vũ khí, nhân vật mới</td><td>Mở khoá chỉ tăng chỉ số → yếu</td></tr></table>
<p><b>Kết luận ví dụ:</b> sửa vòng phòng (thêm biến thể phòng), sửa lựa chọn phần thưởng (để 3 lựa chọn có đánh đổi), đổi meta từ “+5% sát thương” sang mở cách chơi mới.</p>
<h3>Mổ xẻ: các vòng lặp của Hades</h3>
<ul>
<li><b>Vòng giây và phòng:</b> đánh, lướt, kỹ năng; mỗi phòng xong được chọn phần thưởng có ký hiệu báo trước trên cửa, nên người chơi tự chọn đường.</li>
<li><b>Vòng một lượt:</b> 4 vùng (Tartarus, Asphodel, Elysium, đền Styx), cuối mỗi vùng có boss. Ân huệ của các vị thần cộng hưởng với nhau (bài Thiết kế theo thể loại: roguelike).</li>
<li><b>Vòng meta:</b> tiền tệ mang về sau mỗi lượt dùng để nâng cấp vĩnh viễn, mở vũ khí, sửa sang nhà.</li>
<li><b>Vòng câu chuyện:</b> mỗi lần chết quay về nhà, nói chuyện với nhân vật, câu chuyện tiến thêm. Cái chết, thứ thường là hình phạt, trở thành phần thưởng câu chuyện.</li>
<li><b>Bài học nghề:</b> vòng câu chuyện gắn chặt vào vòng thất bại là cách hiếm thấy để biến thua thành động lực chơi tiếp.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Thời lượng mỗi vòng được đo, không đoán</li><li>Mỗi vòng kết thúc bằng một quyết định có ý nghĩa</li><li>Vòng phút vẫn vui khi bỏ meta</li><li>Vòng lớn cho lý do bắt đầu vòng nhỏ tiếp theo</li></ul>`);

GD.craft("l03", `
<h3>Quy trình: thiết kế ngược từ cảm xúc</h3>
<ol>
<li><b>Viết cảm xúc mục tiêu</b> bằng một câu cụ thể (“căng thẳng có kiểm soát”, không chỉ “vui”).</li>
<li><b>Mô tả hành vi mong muốn</b> người chơi sẽ làm khi cảm thấy vậy.</li>
<li><b>Liệt kê cơ chế ứng viên</b> có thể dẫn tới hành vi đó, mỗi cơ chế có tham số chỉnh được.</li>
<li><b>Dự đoán cách hỏng:</b> hành vi nào ngoài ý muốn có thể xuất hiện (lách luật, quá dễ, quá khó).</li>
<li><b>Chọn tín hiệu quan sát được</b> khi playtest để biết cảm xúc có tới không.</li>
<li><b>Thử, đo, chỉnh tham số;</b> đổi cơ chế nếu tín hiệu không xuất hiện.</li>
</ol>
<h3>Ví dụ làm mẫu: màn lén lút “căng thẳng có kiểm soát”</h3>
<table><tr><th>Lớp</th><th>Thiết kế</th></tr>
<tr><td>Cảm xúc</td><td>Căng nhưng người chơi cảm thấy mình làm chủ, không hoảng loạn</td></tr>
<tr><td>Hành vi mong muốn</td><td>Quan sát nhịp tuần tra, chờ thời cơ, di chuyển từng đoạn ngắn</td></tr>
<tr><td>Cơ chế</td><td>Lính tuần theo vòng 24 giây · tầm nhìn hình nón 60°, 12 m · thanh phát hiện đầy trong 1,5 giây · có 3 chỗ trốn trên đường</td></tr>
<tr><td>Cách hỏng dự đoán</td><td>Chạy ào qua nếu thanh phát hiện quá chậm; nản nếu vòng tuần không đoán được</td></tr>
<tr><td>Tín hiệu playtest</td><td>Người chơi dừng lại quan sát ≥ 5 giây trước khi đi; tỉ lệ bị phát hiện lần đầu 30–50%; người chơi nói “suýt nữa” chứ không “vô lý”</td></tr></table>
<h3>Mổ xẻ: Into the Breach</h3>
<ul>
<li><b>Cơ chế:</b> kẻ địch báo trước chính xác ô sẽ tấn công ở lượt sau; bản đồ lưới 8×8; người chơi điều khiển 3 robot, có thể đẩy kẻ địch.</li>
<li><b>Hành vi:</b> vì thấy trước mọi đòn, người chơi không “đánh cho chết” mà tính cách đẩy kẻ địch để chúng đánh trượt hoặc đánh nhau.</li>
<li><b>Cảm xúc:</b> cảm giác như giải câu đố, thông minh khi tìm được nước đi cứu được mọi ô. Ngẫu nhiên đầu ra gần như bị loại bỏ (bài Xác suất), nên thua là do mình.</li>
<li><b>Bài học nghề:</b> thay đổi một luật (thông tin hoàn hảo về đòn sắp tới) biến cả thể loại chiến thuật theo lượt từ đoán xác suất thành giải đố.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Cảm xúc mục tiêu viết thành câu cụ thể</li><li>Mỗi cơ chế có tham số chỉnh được</li><li>Đã viết trước các cách hỏng</li><li>Có tín hiệu quan sát được để biết cảm xúc có tới không</li></ul>`);

GD.craft("l05", `
<h3>Quy trình: một buổi playtest chuyên nghiệp</h3>
<ol>
<li><b>Chuẩn bị:</b> 1–3 câu hỏi nghiên cứu, build ổn định, kịch bản lời mở đầu, phiếu quan sát, người chơi đúng nhóm mục tiêu.</li>
<li><b>Hai vai trò:</b> người dẫn (nói với người chơi, không giúp) và người ghi (ghi theo mốc thời gian).</li>
<li><b>Lời mở đầu</b> giống hệt nhau cho mọi người.</li>
<li><b>Chơi và nói to suy nghĩ;</b> người dẫn chỉ nhắc “bạn đang nghĩ gì?” khi người chơi im lâu.</li>
<li><b>Phỏng vấn ngắn sau buổi</b> bằng câu mở.</li>
<li><b>Tổng hợp:</b> gom các quan sát giống nhau, chấm mức độ nghiêm trọng, quyết định sửa gì trước.</li>
</ol>
<h3>Ví dụ làm mẫu: lời mở đầu, phiếu quan sát, bảng mức độ</h3>
<div class="callout">“Cảm ơn bạn. Chúng tôi đang thử game, không phải thử bạn, nên không có cách chơi sai. Hãy nói to điều bạn đang nghĩ khi chơi, kể cả khi bạn bối rối. Tôi sẽ không giúp bạn trong lúc chơi, vì chúng tôi muốn biết chỗ nào game chưa rõ.”</div>
<table><tr><th>Thời điểm</th><th>Quan sát (hành vi)</th><th>Lời người chơi</th><th>Câu hỏi nghiên cứu</th></tr>
<tr><td>03:20</td><td>Đi qua cửa hang 2 lần không vào</td><td>“Chắc lối này chưa mở”</td><td>Q2 (tìm đường)</td></tr>
<tr><td>07:45</td><td>Chết 3 lần ở cùng đòn quét</td><td>“Không thấy nó đánh”</td><td>Q1 (đọc đòn)</td></tr></table>
<table><tr><th>Mức</th><th>Ý nghĩa</th><th>Ví dụ</th></tr>
<tr><td>4 – chặn</td><td>Không qua được nếu không giúp</td><td>Không tìm thấy cửa hang</td></tr>
<tr><td>3 – nặng</td><td>Qua được nhưng rất bực hoặc mất nhiều thời gian</td><td>Chết 3 lần vì không thấy báo đòn</td></tr>
<tr><td>2 – vừa</td><td>Bối rối ngắn, tự gỡ được</td><td>Nhầm nút đổi vũ khí</td></tr>
<tr><td>1 – nhẹ</td><td>Góp ý thẩm mỹ</td><td>“Màu menu hơi tối”</td></tr></table>
<p><b>Ưu tiên sửa</b> = mức độ × số người gặp. Lỗi mức 4 gặp ở 3/5 người sửa trước lỗi mức 2 gặp ở 5/5.</p>
<h3>Mổ xẻ: Celeste bắt đầu từ một prototype 4 ngày</h3>
<ul>
<li><b>Prototype:</b> Celeste bản đầu là game làm cho PICO-8 trong một game jam năm 2015 (Maddy Thorson và Noel Berry), khoảng 4 ngày.</li>
<li><b>Câu hỏi được trả lời:</b> bộ ba nhảy – lướt – leo trên một màn hình nhỏ đã đủ vui chưa? Bản PICO-8 trả lời “có” trước khi đầu tư nhiều năm.</li>
<li><b>Từ prototype tới game:</b> bản đầy đủ (2018) giữ nguyên lõi điều khiển, thêm cơ chế mới theo từng chương, câu chuyện và chế độ hỗ trợ.</li>
<li><b>Bài học nghề:</b> prototype nhỏ, giới hạn chặt trả lời câu hỏi quan trọng nhất (cảm giác tay) rẻ và nhanh.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Lời mở đầu giống nhau cho mọi người</li><li>Ghi theo mốc thời gian, tách hành vi và lời nói</li><li>Chấm mức độ nghiêm trọng trước khi quyết định sửa</li><li>Mỗi vấn đề gắn với một câu hỏi nghiên cứu</li></ul>`);

GD.craft("l06", `
<h3>Quy trình: mổ xẻ một game như người làm nghề</h3>
<ol>
<li><b>Khung:</b> chọn đúng một hệ thống và một câu hỏi (“vì sao hệ thống bùa khiến người chơi thử nhiều cách chơi?”).</li>
<li><b>Nhật ký chơi có mốc thời gian:</b> ghi mỗi quyết định, mỗi lần đổi ý, mỗi lần chết.</li>
<li><b>Sơ đồ hệ thống:</b> tài nguyên, luật, đầu vào, đầu ra, hệ thống nối với nó.</li>
<li><b>Luận điểm:</b> một câu giải thích nguyên nhân.</li>
<li><b>Bằng chứng:</b> từ nhật ký và từ luật, không từ cảm giác.</li>
<li><b>Phản thực tế:</b> nếu đổi luật X thì hành vi Y sẽ đổi thế nào?</li>
<li><b>Viết ngắn:</b> 1–2 trang, có sơ đồ.</li>
</ol>
<h3>Ví dụ làm mẫu: nhật ký chơi rút gọn</h3>
<table><tr><th>Thời điểm</th><th>Sự kiện</th><th>Quyết định / cảm nhận</th></tr>
<tr><td>00:42</td><td>Nhặt bùa mới tốn 3 ô</td><td>Không đủ ô, phải tháo 2 bùa cũ</td></tr>
<tr><td>01:05</td><td>Thua boss 2 lần</td><td>Đổi sang bùa tăng máu, bỏ bùa tốc độ</td></tr>
<tr><td>01:20</td><td>Thắng boss</td><td>Đổi lại bùa tốc độ để khám phá</td></tr></table>
<p><b>Luận điểm rút ra:</b> giới hạn số ô buộc người chơi đổi bùa theo tình huống, nên hệ thống tạo ra lựa chọn lặp lại thay vì một lần chọn rồi quên.</p>
<h3>Mổ xẻ: hệ thống bùa (charm) của Hollow Knight</h3>
<ul>
<li><b>Luật:</b> mỗi bùa tốn một số ô (notch); người chơi bắt đầu với ít ô và mở thêm dần, tối đa 11 ô. Có thể vượt giới hạn (overcharm) nhưng sẽ nhận gấp đôi sát thương.</li>
<li><b>Hành vi:</b> người chơi đổi bộ bùa theo khu vực và theo boss, thử kết hợp lạ.</li>
<li><b>Tâm lý:</b> lựa chọn có đánh đổi nuôi Tự chủ; tìm ra bộ bùa mạnh tự mình nghĩ ra tạo cảm giác làm chủ (hiệu ứng IKEA). Vượt giới hạn là lựa chọn rủi ro – phần thưởng rõ ràng.</li>
<li><b>Phản thực tế:</b> nếu không giới hạn ô, người chơi gắn mọi bùa và thôi quyết định; nếu ô quá ít, chỉ 1–2 bộ là hợp lý và hệ thống mất chiều sâu.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Chỉ một hệ thống, một câu hỏi</li><li>Có nhật ký mốc thời gian làm bằng chứng</li><li>Có sơ đồ hệ thống</li><li>Có phản thực tế: đổi luật thì hành vi đổi thế nào</li></ul>`);

GD.craft("l07", `
<h3>Quy trình: mô hình hoá vòng phản hồi bằng bảng tính</h3>
<ol>
<li><b>Liệt kê tài nguyên</b> và ai giữ chúng.</li>
<li><b>Viết luật thành công thức:</b> mỗi lượt tài nguyên tăng/giảm theo gì.</li>
<li><b>Mô phỏng theo lượt</b> trong bảng tính, với hai người chơi chênh nhau một chút ở lượt 0.</li>
<li><b>Đo khoảng cách</b> giữa người dẫn và người theo sau theo thời gian.</li>
<li><b>Thêm cơ chế cân bằng</b> và mô phỏng lại; so hai đường.</li>
<li><b>Kiểm chứng bằng chơi thật:</b> mô phỏng chỉ cho hướng, không thay chơi thử.</li>
</ol>
<h3>Ví dụ làm mẫu: lãi kép và bù cho người theo sau</h3>
<p>Mỗi lượt, người chơi nhận <code>10 + 10% số vàng đang có</code>. A bắt đầu 110, B bắt đầu 100. Bản thứ hai thêm luật: người ít vàng hơn nhận thêm <code>25% khoảng cách</code>.</p>
<table><tr><th>Lượt</th><th>A</th><th>B</th><th>Khoảng cách</th><th>Có bù: A</th><th>Có bù: B</th><th>Khoảng cách</th></tr>
<tr><td>0</td><td>110</td><td>100</td><td>10</td><td>110</td><td>100</td><td>10</td></tr>
<tr><td>2</td><td>154</td><td>142</td><td>12</td><td>154</td><td>147</td><td>7</td></tr>
<tr><td>4</td><td>207</td><td>193</td><td>15</td><td>207</td><td>202</td><td>5</td></tr>
<tr><td>6</td><td>272</td><td>254</td><td>18</td><td>272</td><td>268</td><td>4</td></tr>
<tr><td>8</td><td>350</td><td>329</td><td>21</td><td>350</td><td>347</td><td>3</td></tr>
<tr><td>10</td><td>445</td><td>419</td><td>26</td><td>445</td><td>443</td><td>2</td></tr></table>
<p><b>Đọc kết quả:</b> không có bù, khoảng cách tăng gấp 2,6 lần sau 10 lượt (vòng dương). Có bù, khoảng cách gần như biến mất: vòng âm này quá mạnh, kỹ năng gần như không còn ý nghĩa. Mức hợp lý nằm giữa, ví dụ bù 5–10% và chỉ khi khoảng cách vượt một ngưỡng.</p>
<h3>Mổ xẻ: Monopoly và Catan</h3>
<ul>
<li><b>Monopoly:</b> có nhiều đất → thu nhiều tiền thuê → mua thêm nhà → thu nhiều hơn. Vòng dương mạnh, hầu như không có vòng âm, nên người thua sớm phải ngồi chờ rất lâu tới khi hết game. Đây là ví dụ kinh điển của “quả cầu tuyết”.</li>
<li><b>Catan:</b> cũng có vòng dương (nhiều làng → nhiều tài nguyên → nhiều làng hơn), nhưng có các vòng âm: kẻ cướp do người chơi đặt (thường nhắm vào người dẫn đầu), luật bỏ bớt bài khi giữ quá nhiều khi tung ra số 7, và đàm phán (không ai muốn đổi bài với người sắp thắng).</li>
<li><b>Bài học nghề:</b> vòng âm tốt nhất thường do <b>chính người chơi</b> điều khiển (đặt kẻ cướp, từ chối giao dịch), nên cảm thấy công bằng hơn vòng âm do luật tự động.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Luật viết được thành công thức</li><li>Đã mô phỏng ít nhất 10 lượt với hai người chênh nhau</li><li>Đo khoảng cách theo thời gian, không chỉ kết quả cuối</li><li>Vòng âm có ngưỡng hoặc điều kiện, không bù vô điều kiện</li></ul>`);

GD.craft("l08", `
<h3>Quy trình: dựng đường cong độ khó có số đo</h3>
<ol>
<li><b>Thang kỹ năng:</b> liệt kê kỹ năng theo thứ tự dạy.</li>
<li><b>Tham số thử thách</b> cho mỗi kỹ năng (tốc độ bẫy, khoảng cách nhảy, thời gian báo đòn).</li>
<li><b>Xếp các đoạn chơi</b> theo nhịp giới thiệu – luyện – kết hợp – thử thách, xen khoảng nghỉ.</li>
<li><b>Đặt chỉ tiêu</b> tỉ lệ qua đoạn ngay lần đầu cho từng loại đoạn.</li>
<li><b>Ghi dữ liệu</b> số lần chết theo phòng khi playtest.</li>
<li><b>So với chỉ tiêu và chỉnh</b> đoạn lệch nhiều nhất trước.</li>
</ol>
<h3>Ví dụ làm mẫu: chương dạy “lướt qua bẫy”</h3>
<table><tr><th>Phòng</th><th>Loại</th><th>Tham số</th><th>Chỉ tiêu qua lần đầu</th><th>Đo được</th><th>Hành động</th></tr>
<tr><td>1</td><td>Giới thiệu</td><td>1 bẫy, chu kỳ 2 giây, không mất máu</td><td>≥ 95%</td><td>100%</td><td>Giữ</td></tr>
<tr><td>2</td><td>Luyện</td><td>3 bẫy, chu kỳ 1,5 giây</td><td>70–90%</td><td>85%</td><td>Giữ</td></tr>
<tr><td>3</td><td>Nghỉ</td><td>Không bẫy, có phần thưởng</td><td>100%</td><td>100%</td><td>Giữ</td></tr>
<tr><td>4</td><td>Kết hợp</td><td>Lướt + nhảy qua hố 3 ô</td><td>50–70%</td><td>20%</td><td>Quá khó: hố 3 → 2,5 ô</td></tr>
<tr><td>5</td><td>Thử thách</td><td>Hành lang 6 bẫy, chu kỳ 1 giây</td><td>30–50%</td><td>45%</td><td>Giữ</td></tr></table>
<p class="muted small">Các chỉ tiêu trên là ví dụ minh hoạ; mỗi studio và mỗi thể loại đặt khác nhau. Điều quan trọng là có chỉ tiêu trước khi đo.</p>
<h3>Mổ xẻ: cấu trúc 4 nhịp của Super Mario 3D Land</h3>
<ul>
<li><b>Nguồn:</b> trong một phỏng vấn (2012) về Super Mario 3D Land, Koichi Hayashida (Nintendo) mô tả cách đội thiết kế màn theo cấu trúc 4 nhịp kishōtenketsu: giới thiệu một cơ chế, phát triển nó, tạo một bước ngoặt, rồi kết.</li>
<li><b>Áp dụng:</b> mỗi màn xoay quanh một cơ chế mới; người chơi gặp nó an toàn, rồi khó dần, rồi bị đặt trong tình huống bất ngờ, và màn kết thúc trước khi cơ chế kịp nhàm.</li>
<li><b>Bài học nghề:</b> độ khó không chỉ là tăng con số; bước ngoặt (dùng cơ chế theo cách mới) tạo thử thách mà không làm người chơi thấy bị phạt.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có chỉ tiêu tỉ lệ qua đoạn trước khi playtest</li><li>Ghi số lần chết theo từng phòng</li><li>Mỗi đoạn khó có khoảng nghỉ sau</li><li>Chỉnh đoạn lệch chỉ tiêu nhiều nhất trước</li></ul>`);
