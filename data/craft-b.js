// "Làm như người trong nghề", đợt 2: bài 9–15.
window.GD = window.GD || {};

GD.craft("l09", `
<h3>Quy trình: viết một spec mà lập trình viên làm được ngay</h3>
<ol>
<li><b>Dàn ý trước:</b> mục đích, trải nghiệm, luật, trạng thái, tham số, phản hồi, trường hợp biên, ngoài phạm vi.</li>
<li><b>Luật đánh số</b>, mỗi luật một điều kiện → kết quả.</li>
<li><b>Bảng tham số</b> có tên biến, giá trị, đơn vị, khoảng cho phép.</li>
<li><b>Ma trận trạng thái × sự kiện</b> để tìm trường hợp biên một cách có hệ thống, thay vì nghĩ ngẫu nhiên.</li>
<li><b>Duyệt với lập trình viên:</b> đếm số câu họ phải hỏi; mỗi câu là một chỗ cần sửa.</li>
<li><b>Đánh phiên bản</b> và ghi lịch sử thay đổi ở đầu tài liệu.</li>
</ol>
<h3>Ví dụ làm mẫu: ma trận trạng thái × sự kiện cho cú lướt</h3>
<table><tr><th>Trạng thái \\ Sự kiện</th><th>Bấm lướt</th><th>Bị đánh</th><th>Mất kết nối</th></tr>
<tr><td>Đứng / chạy</td><td>Lướt bình thường</td><td>Nhận sát thương</td><td>Máy chủ giữ vị trí cuối</td></tr>
<tr><td>Đang lướt</td><td>Bỏ qua (ghi đệm 0,1 giây)</td><td>Bất tử khung 2–8, sau đó nhận</td><td>Dừng lướt tại vị trí máy chủ</td></tr>
<tr><td>Trên không</td><td>Lướt nếu còn lượt</td><td>Rơi, mất lượt lướt</td><td>Như trên</td></tr>
<tr><td>Bị choáng</td><td>Không lướt được, nút nháy đỏ</td><td>Cộng thời gian choáng tối đa 2 giây</td><td>Như trên</td></tr>
<tr><td>Mở menu</td><td>Bỏ qua</td><td>Game không dừng ở chế độ online</td><td>Đóng menu, hiện thông báo</td></tr></table>
<p>15 ô = 15 câu hỏi được trả lời trước khi lập trình viên phải hỏi. Ô nào bạn không trả lời được ngay là chỗ cần quyết định thiết kế.</p>
<h3>Mổ xẻ: “Doom Bible” và số phận của tài liệu thiết kế</h3>
<ul>
<li><b>Chuyện gì xảy ra:</b> năm 1992, Tom Hall viết “Doom Bible”, tài liệu thiết kế cho DOOM với cốt truyện, nhân vật và nhiều chi tiết. Phần lớn nội dung đó bị bỏ khi đội (đặc biệt John Carmack) chọn hướng tập trung vào hành động nhanh, ít cốt truyện. Tom Hall rời id Software năm 1993.</li>
<li><b>Bài học nghề:</b> tài liệu dài viết trước khi có prototype dễ lệch với game thật. Tài liệu tốt đi theo sau quyết định đã được chứng minh bằng prototype, và được cập nhật khi hướng game đổi.</li>
<li><b>Mặt khác:</b> chính việc viết ra giúp đội thấy rõ bất đồng sớm. Tài liệu bị bỏ không có nghĩa là viết nó vô ích.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có ma trận trạng thái × sự kiện cho tính năng có nhiều trạng thái</li><li>Mọi tham số có đơn vị và khoảng cho phép</li><li>Đã đếm số câu lập trình viên phải hỏi lại</li><li>Có số phiên bản và lịch sử thay đổi</li></ul>`);

GD.craft("l10", `
<h3>Quy trình: cân bằng có hệ thống</h3>
<ol>
<li><b>Chọn đơn vị chuẩn</b> (ví dụ 1 điểm = 1 sát thương).</li>
<li><b>Suy ra trọng số</b> từ vài món tham chiếu mà cả đội đồng ý là “đúng giá”, thay vì đoán.</li>
<li><b>Tính giá trị và độ lệch</b> cho mọi món bằng công thức.</li>
<li><b>Tính chỉ số tình huống</b> (DPS, TTK theo từng loại giáp, theo khoảng cách).</li>
<li><b>Sau khi ra mắt:</b> đọc tỉ lệ chọn và tỉ lệ thắng của từng món, xếp vào 4 ô.</li>
<li><b>Chỉnh từng bước nhỏ</b>, ưu tiên tăng món yếu hơn giảm món mạnh (bài Cân bằng, phần tâm lý).</li>
</ol>
<h3>Ví dụ làm mẫu: suy trọng số và đọc số liệu</h3>
<p><b>Món tham chiếu:</b> Kiếm (2 sát thương, giá 2) → 1 sát thương = 1 điểm. Khiên (6 máu, giá 3) → 1 máu = 0,5 điểm. Chuỳ (1 sát thương + choáng, giá 4) → choáng = 3 điểm. Công thức trong bảng tính: <code>=SUMPRODUCT(chỉ_số; trọng_số) − giá</code>.</p>
<table><tr><th></th><th>Tỉ lệ thắng cao</th><th>Tỉ lệ thắng thấp</th></tr>
<tr><td><b>Tỉ lệ chọn cao</b></td><td>Ứng viên giảm sức mạnh, kiểm tra trước</td><td>Dễ dùng hoặc “bẫy người mới”: thêm hướng dẫn, không vội tăng</td></tr>
<tr><td><b>Tỉ lệ chọn thấp</b></td><td>Mạnh nhưng ít người biết hoặc khó dùng: theo dõi, có thể là món chuyên dụng</td><td>Ứng viên tăng sức mạnh hoặc làm lại</td></tr></table>
<p class="muted small">Tỉ lệ thắng của món ít người chọn dễ lệch vì mẫu nhỏ và vì chỉ người giỏi mới chọn; luôn xem kèm số trận.</p>
<h3>Mổ xẻ: đường cong năng lượng của Slay the Spire</h3>
<ul>
<li><b>Đơn vị:</b> mỗi lượt có 3 năng lượng. Lá Strike cơ bản tốn 1 năng lượng gây 6 sát thương; Defend tốn 1 năng lượng cho 5 giáp. Đây là “đường cong chi phí” ngầm: 1 năng lượng ≈ 6 sát thương ≈ 5 giáp.</li>
<li><b>So sánh:</b> Bash tốn 2 năng lượng, gây 8 sát thương và 2 lượt Vulnerable (nhận thêm sát thương). Theo sát thương thuần nó “yếu” hơn hai lá Strike (12), nhưng hiệu ứng làm các đòn sau mạnh hơn, nên giá trị nằm ở kết hợp.</li>
<li><b>Bài học nghề:</b> có một đơn vị chuẩn rõ ràng (năng lượng) giúp cân bằng hàng trăm lá bài; giá trị của hiệu ứng phải tính theo cách chúng nhân lên với lá khác, không chỉ cộng.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Trọng số suy ra từ món tham chiếu, không đoán</li><li>Mọi món có cột độ lệch tính bằng công thức</li><li>Đọc tỉ lệ chọn và tỉ lệ thắng cùng nhau, kèm số trận</li><li>Mỗi lần chỉnh có ghi lý do và số liệu trước/sau</li></ul>`);

GD.craft("l11", `
<h3>Quy trình: làm một màn chơi từ đầu tới cuối</h3>
<ol>
<li><b>Brief màn:</b> mục tiêu dạy/kiểm tra/kể, thời lượng, cơ chế dùng, kẻ địch có sẵn.</li>
<li><b>Sơ đồ bong bóng:</b> các khu vực và cách chúng nối nhau, chưa cần tỉ lệ.</li>
<li><b>Sơ đồ có tỉ lệ</b> theo bảng metrics nhân vật.</li>
<li><b>Biểu đồ nhịp:</b> cường độ theo thời gian.</li>
<li><b>Blockout</b> trong engine, chơi lại nhiều lần.</li>
<li><b>Playtest</b> với bản đồ nhiệt (chết, dừng, quay đầu).</li>
<li><b>Bàn giao art</b> khi luồng đã ổn; kiểm lại tầm nhìn sau khi có art (art có thể che mất dẫn đường).</li>
</ol>
<h3>Ví dụ làm mẫu: brief và nhịp của màn “Nhà máy bỏ hoang”</h3>
<table><tr><th>Mục</th><th>Nội dung</th></tr>
<tr><td>Mục tiêu</td><td>Kiểm tra kỹ năng dùng độ cao; giới thiệu kẻ địch bắn tỉa</td></tr>
<tr><td>Thời lượng</td><td>10–12 phút (người chơi lần đầu)</td></tr>
<tr><td>Điểm mốc</td><td>Ống khói thấy từ cổng, cầu trục ở xưởng lớn</td></tr>
<tr><td>Đường chính / phụ</td><td>Chính qua sân kho; phụ trên mái, nhanh hơn 40 giây nhưng lộ trước bắn tỉa</td></tr></table>
<table><tr><th>Phút</th><th>Khu</th><th>Cường độ (1–10)</th><th>Ghi chú</th></tr>
<tr><td>0–2</td><td>Cổng</td><td>2</td><td>Thấy ống khói, chưa có địch</td></tr>
<tr><td>2–5</td><td>Sân kho</td><td>5</td><td>3 lính, nhiều chỗ nấp</td></tr>
<tr><td>5–7</td><td>Hành lang</td><td>6</td><td>Tối, gặp bắn tỉa đầu tiên ở góc an toàn</td></tr>
<tr><td>7–10</td><td>Xưởng lớn</td><td>9</td><td>Trận chính, 3 tầng</td></tr>
<tr><td>10–12</td><td>Mái nhà</td><td>2</td><td>Phần thưởng, nhìn lại toàn cảnh</td></tr></table>
<h3>Mổ xẻ: thế giới nối vòng của Dark Souls</h3>
<ul>
<li><b>Cấu trúc:</b> các khu nối với nhau thành mạng, không phải chuỗi màn tách rời. Người chơi liên tục mở đường tắt quay về khu cũ; nổi tiếng nhất là thang máy từ khu nhà thờ (Undead Parish) xuống thẳng Firelink Shrine, nơi bắt đầu.</li>
<li><b>Tâm lý:</b> đường tắt biến nỗi sợ mất tiến độ (né mất mát) thành cảm giác chinh phục; mỗi lần mở được là một khoảnh khắc “à hoá ra nó ở đây” (khoảng trống tò mò được lấp).</li>
<li><b>Kỹ thuật:</b> cửa khoá thấy trước từ phía bên kia, đồng lửa (bonfire) đặt thưa để đường tắt có giá trị.</li>
<li><b>Bài học nghề:</b> vị trí điểm lưu và đường tắt là công cụ điều chỉnh độ khó mạnh như sức mạnh kẻ địch.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có brief một trang trước khi dựng</li><li>Có biểu đồ nhịp với khoảng nghỉ</li><li>Đã đo thời gian đi các đường bằng tốc độ nhân vật</li><li>Kiểm tra lại dẫn đường sau khi có art</li></ul>`);

GD.craft("l12", `
<h3>Quy trình: thiết kế UX cho một tính năng</h3>
<ol>
<li><b>Phân tích tác vụ:</b> người chơi muốn làm gì, bao lâu một lần, trong tình huống nào (đang đánh hay đang nghỉ).</li>
<li><b>Luồng màn hình</b> và số lần bấm cho từng tác vụ.</li>
<li><b>Ma trận ưu tiên thông tin</b> theo tần suất × mức khẩn cấp.</li>
<li><b>Wireframe → prototype bấm được</b> → thử với 5 người.</li>
<li><b>Đánh giá theo nguyên tắc</b> và danh sách tiếp cận.</li>
<li><b>Đo sau khi làm:</b> thời gian hoàn thành tác vụ, tỉ lệ bấm nhầm, số lần mở trang trợ giúp.</li>
</ol>
<h3>Ví dụ làm mẫu: ma trận ưu tiên HUD và đo trước/sau</h3>
<table><tr><th></th><th>Khẩn cấp cao</th><th>Khẩn cấp thấp</th></tr>
<tr><td><b>Cần thường xuyên</b></td><td>Máu, đạn: luôn hiện, gần tâm màn hình</td><td>Bản đồ nhỏ: góc màn hình, thu nhỏ được</td></tr>
<tr><td><b>Cần thỉnh thoảng</b></td><td>Cảnh báo bị nhắm: chỉ hiện khi xảy ra, có âm thanh</td><td>Nhiệm vụ phụ, tiền: ẩn, hiện khi thay đổi hoặc khi mở menu</td></tr></table>
<table><tr><th>Tác vụ</th><th>Trước: số lần bấm · thời gian</th><th>Sau: số lần bấm · thời gian</th></tr>
<tr><td>Trang bị món mới</td><td>6 · 21 giây</td><td>3 · 8 giây</td></tr>
<tr><td>So sánh 2 vũ khí</td><td>Không làm được</td><td>1 (giữ nút) · 3 giây</td></tr></table>
<h3>Mổ xẻ: tuỳ chọn tiếp cận của The Last of Us Part II</h3>
<ul>
<li><b>Quy mô:</b> khi ra mắt (2020), Naughty Dog công bố hơn 60 tuỳ chọn tiếp cận: đổi phím hoàn toàn, chế độ đọc màn hình bằng giọng nói, chế độ tương phản cao, gợi ý điều hướng, bỏ qua câu đố, làm chậm game…</li>
<li><b>Cách tổ chức:</b> có các bộ cài sẵn cho nhóm nhu cầu (thị giác, thính giác, vận động) để người chơi không phải chỉnh từng mục.</li>
<li><b>Bài học nghề:</b> tiếp cận không phải một danh sách thêm vào cuối dự án; nó cần thiết kế từ đầu (âm thanh mang thông tin, mọi thứ quan trọng có hơn một kênh) và được nhiều người chơi không khuyết tật dùng.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi tác vụ chính có số lần bấm trước và sau</li><li>Thông tin HUD xếp theo tần suất × khẩn cấp</li><li>Đã thử prototype với ít nhất 5 người</li><li>Mọi thông tin quan trọng có ít nhất 2 kênh (hình, tiếng, rung)</li></ul>`);

GD.craft("l13", `
<h3>Quy trình: thiết kế và vận hành một nền kinh tế</h3>
<ol>
<li><b>Danh sách tiền tệ</b>, mỗi loại ghi một câu “tồn tại để làm gì”.</li>
<li><b>Nguồn và hố theo giờ chơi</b> cho từng phân khúc người chơi.</li>
<li><b>Đường giá vật phẩm:</b> mỗi bậc đắt hơn bao nhiêu, tương ứng bao nhiêu giờ chơi.</li>
<li><b>Mô phỏng 60–90 ngày</b>, tìm ngày lạm phát và giả định nhạy nhất.</li>
<li><b>Chỉ số theo dõi</b> sau ra mắt với ngưỡng cảnh báo.</li>
<li><b>Báo cáo định kỳ</b> và kế hoạch phản ứng.</li>
</ol>
<h3>Ví dụ làm mẫu: đường giá theo giờ chơi</h3>
<p>Thu nhập trung bình 600 vàng/giờ. Mỗi bậc trang bị đắt gấp 1,6 lần bậc trước: <code>giá_bậc_n = 600 × 1,6^(n−1)</code>.</p>
<table><tr><th>Bậc</th><th>Giá</th><th>Giờ chơi để mua</th><th>Nhận xét</th></tr>
<tr><td>1</td><td>600</td><td>1,0</td><td>Mục tiêu buổi đầu</td></tr>
<tr><td>2</td><td>960</td><td>1,6</td><td></td></tr>
<tr><td>3</td><td>1.536</td><td>2,6</td><td>Mục tiêu một tối</td></tr>
<tr><td>4</td><td>2.458</td><td>4,1</td><td></td></tr>
<tr><td>5</td><td>3.932</td><td>6,6</td><td>Mục tiêu cuối tuần</td></tr>
<tr><td>6</td><td>6.291</td><td>10,5</td><td>Mục tiêu dài; cần thu nhập tăng theo bậc, nếu không sẽ thành “tường”</td></tr></table>
<p>Nếu thu nhập cũng tăng (quái khu sau rơi nhiều hơn), thời gian mua mỗi bậc có thể giữ gần đều. Hệ số 1,6 là ví dụ; quan trọng là quyết định nhịp “mua được một món mới mỗi bao lâu” trước, rồi suy ra con số.</p>
<h3>Mổ xẻ: EVE Online và nhà kinh tế học trong studio</h3>
<ul>
<li><b>Chuyện gì xảy ra:</b> EVE Online có nền kinh tế gần như hoàn toàn do người chơi vận hành: khai thác, chế tạo, buôn bán, chiến tranh phá huỷ tàu (một hố tiêu rất lớn). Năm 2007, CCP thuê một nhà kinh tế học (Eyjólfur Guðmundsson) để phân tích dữ liệu và công bố báo cáo kinh tế định kỳ cho cộng đồng.</li>
<li><b>Vì sao hố tiêu hoạt động:</b> tàu bị phá là mất thật, nên nhu cầu đóng tàu mới luôn còn; chiến tranh giữa người chơi chính là hố tiêu.</li>
<li><b>Bài học nghề:</b> kinh tế có giao dịch giữa người chơi cần đo lường như kinh tế thật; một hố tiêu tốt là thứ người chơi tự nguyện làm vì nó vui.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi tiền tệ có một câu lý do tồn tại</li><li>Giá viết bằng giờ chơi, không chỉ bằng số</li><li>Đã mô phỏng nhiều phân khúc người chơi</li><li>Có ngưỡng cảnh báo và kế hoạch phản ứng</li></ul>`);

GD.craft("l14", `
<h3>Quy trình: thiết kế một hệ thống ngẫu nhiên</h3>
<ol>
<li><b>Mô tả trải nghiệm mong muốn bằng phân bố:</b> “một nửa người chơi có món sau X lần, 90% sau Y lần, không ai quá Z lần”.</li>
<li><b>Chọn cơ chế:</b> độc lập, bảo hiểm (pity), ngẫu nhiên giả (PRD), hoặc túi.</li>
<li><b>Tính phân vị</b> bằng công thức hoặc mô phỏng.</li>
<li><b>Kiểm tra trường hợp xấu nhất</b> (10% hoặc 1% người kém may nhất).</li>
<li><b>Kiểm chứng cảm nhận</b> bằng playtest; công bố tỉ lệ nếu có trả tiền.</li>
</ol>
<h3>Ví dụ làm mẫu: phân vị với tỉ lệ 1%</h3>
<p>Số lần thử để có ít nhất 1 lần trúng với xác suất q: <code>n = ln(1 − q) / ln(1 − p)</code>.</p>
<table><tr><th>Mức</th><th>Số lần (p = 1%)</th><th>Ý nghĩa</th></tr>
<tr><td>50% người chơi</td><td>≈ 69</td><td>“Trung bình” người chơi cảm nhận</td></tr>
<tr><td>90% người chơi</td><td>≈ 230</td><td>10% người còn lại vẫn chưa có</td></tr>
<tr><td>99% người chơi</td><td>≈ 459</td><td>1% người kém may nhất</td></tr></table>
<p>Nếu thiết kế muốn “không ai quá 100 lần”, chỉ có bảo hiểm ở lần 100 làm được điều đó; tăng tỉ lệ đơn thuần không đủ.</p>
<h3>Mổ xẻ: ngẫu nhiên giả trong Dota 2</h3>
<ul>
<li><b>Cơ chế:</b> nhiều hiệu ứng theo xác suất (chí mạng, choáng) trong Dota 2 (kế thừa từ Warcraft III) dùng phân bố ngẫu nhiên giả: lần đầu tỉ lệ thấp hơn danh nghĩa, mỗi lần trượt tỉ lệ tăng thêm một lượng cố định, trúng thì quay về mức đầu. Với hiệu ứng ghi 25%, tỉ lệ khởi đầu khoảng 8,5%.</li>
<li><b>Kết quả:</b> trung bình dài hạn vẫn là 25%, nhưng chuỗi trượt dài và chuỗi trúng liên tiếp hiếm hơn nhiều.</li>
<li><b>Bài học nghề:</b> trong game cạnh tranh, giảm phương sai làm kết quả phụ thuộc kỹ năng nhiều hơn, mà vẫn giữ con số dễ hiểu cho người chơi.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Trải nghiệm mong muốn viết bằng phân vị, không chỉ trung bình</li><li>Đã tính 50%, 90%, 99%</li><li>Cơ chế chọn khớp với giới hạn trường hợp xấu nhất</li><li>Tỉ lệ được công bố khi có trả tiền</li></ul>`);

GD.craft("l15", `
<h3>Quy trình: chỉnh cảm giác tay</h3>
<ol>
<li><b>Mô tả cảm giác bằng lời:</b> “nặng, chắc, có quán tính” hay “nhẹ, nhạy, dừng ngay”.</li>
<li><b>Đổi lời thành tham số:</b> gia tốc, giảm tốc, độ cao, thời gian lên đỉnh, trọng lực khi rơi.</li>
<li><b>Làm bảng chỉnh trong game</b> để đổi tham số khi đang chơi, không phải biên dịch lại.</li>
<li><b>So sánh từng cặp:</b> chơi bản A và B liên tiếp, ghi bản nào gần mô tả hơn.</li>
<li><b>Thêm lớp đánh bóng</b> từng lớp một (âm thanh, hit-stop, rung, hạt).</li>
<li><b>Đo độ trễ</b> từ lúc bấm tới khung hình phản hồi.</li>
</ol>
<h3>Ví dụ làm mẫu: suy trọng lực từ cảm giác nhảy</h3>
<p>Thay vì chỉnh trọng lực và vận tốc nhảy mò mẫm, designer đặt hai con số dễ hình dung: <b>độ cao h</b> và <b>thời gian lên đỉnh t</b>, rồi suy ra:</p>
<p><code>trọng lực g = 2h / t²</code> · <code>vận tốc nhảy v = 2h / t</code></p>
<table><tr><th>Mục</th><th>Giá trị</th></tr>
<tr><td>h (độ cao)</td><td>3 ô</td></tr>
<tr><td>t (lên đỉnh)</td><td>0,35 giây</td></tr>
<tr><td>g</td><td>≈ 49 ô/giây²</td></tr>
<tr><td>v</td><td>≈ 17,1 ô/giây</td></tr>
<tr><td>Trọng lực khi rơi (× 1,6)</td><td>≈ 78,4 ô/giây²</td></tr></table>
<p>Lợi ích: muốn nhảy cao hơn mà vẫn nhanh, chỉ cần đổi h; muốn nhảy “bồng” hơn, tăng t. Con số mang nghĩa thiết kế, không chỉ là hằng số vật lý.</p>
<h3>Mổ xẻ: “The Art of Screenshake”</h3>
<ul>
<li><b>Nguồn:</b> trong bài nói năm 2013, Jan Willem Nijman (Vlambeer) lấy một game bắn súng đơn giản và thêm từng thay đổi nhỏ, cho khán giả thấy cảm giác đổi thế nào sau mỗi bước.</li>
<li><b>Các lớp được thêm:</b> đạn to hơn, chớp sáng đầu nòng, hiệu ứng khi trúng, kẻ địch bị đẩy lùi, xác và vỏ đạn ở lại trên sàn, rung màn hình, dừng hình ngắn khi trúng, máy quay hơi lệch về hướng bắn, âm thanh mạnh hơn.</li>
<li><b>Bài học nghề:</b> không lớp nào đổi luật chơi, nhưng tổng của chúng biến một game nhạt thành một game “đã”. Thêm từng lớp và kiểm tra từng lớp là cách duy nhất biết lớp nào thật sự có tác dụng.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Cảm giác mục tiêu viết bằng lời trước khi chỉnh số</li><li>Tham số chỉnh được khi đang chơi</li><li>Thêm và đánh giá từng lớp đánh bóng một</li><li>Đã đo độ trễ đầu vào</li></ul>`);
