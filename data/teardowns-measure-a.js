// Khoá "Mổ xẻ game", phần đo đạc A: t11 - Đo 60 phút đầu của một game mobile.
// Bài phương pháp: phiếu ghi trống, một phiếu mẫu đã điền (game giả định "Ải Than Hồng"), năm phép đo, cách đọc phiếu, mẫu báo cáo một trang.
// Mọi con số trong phiếu mẫu do bài đặt ra và đã được cộng lại từng dòng (vàng, quặng, ngọc, ô túi, thể lực).
window.GD = window.GD || {};
GD.teardowns = GD.teardowns || [];
(function () {
  const G = window.GD;
  const add = (l) => { if (!G.teardowns.find((x) => x.id === l.id)) G.teardowns.push(l); };

  add({
    id: "t11", lane: "teardown", tier: 3, time: "60 phút",
    title: "Đo 60 phút đầu của một game mobile: phần thưởng, chỗ chặn và lời mời mua",
    summary: "Bài thực hành: cài một game miễn phí bất kỳ, chơi đúng 60 phút với đồng hồ và phiếu ghi, rồi biến phiếu thành kết luận. Bạn sẽ đo năm thứ: nhịp phần thưởng, các lần thua sát nút, tỉ lệ rơi đồ và giới hạn túi, chỗ chặn đầu tiên, và giá của thời gian khi cày, xem quảng cáo hoặc trả tiền. Có phiếu trống, một phiếu mẫu điền đủ và mẫu báo cáo một trang.",
    goals: [
      "Ghi được phiếu 60 phút, trong đó mọi nhận xét đều có nguyên nhân và con số",
      "Tính được khoảng trống phần thưởng, thời gian cho mỗi đơn vị tài nguyên và cái giá của một chỗ chặn",
      "Giải thích được vì sao vài chục lần mở rương chưa đủ để kiểm tra tỉ lệ công bố",
      "Viết báo cáo một trang nhìn từ cả phía kinh doanh lẫn phía người chơi, tách rõ quan sát và giả thuyết"
    ],
    body: `
<h3>Tối nay bạn sẽ làm gì</h3>
<p>Bạn chơi 60 phút đầu của một game miễn phí, vừa chơi vừa ghi. Bài <a href="#/bai/l06">Phân tích game như một designer</a> đã cho bạn mẫu nhật ký bốn cột: mốc giờ, chuyện xảy ra, tôi cảm thấy, vì sao. Bài này thêm các cột <b>số</b> để trả lời một câu hỏi hẹp hơn: <b>game cho gì, chặn ở đâu, và mời mua đúng lúc nào?</b></p>
<p>Hai giới hạn cần nhớ trước khi bắt đầu:</p>
<ul>
<li><b>Không có “phút chuẩn”.</b> Chỗ chặn hay lời mời mua đầu tiên đến sớm hay muộn là tuỳ game, tuỳ phiên bản, có khi tuỳ cả tài khoản.</li>
<li><b>Phiếu của bạn là mẫu một người.</b> Nó cho ra giả thuyết, không chứng minh được người chơi nói chung nghĩ gì.</li>
</ul>

<h3>Chuẩn bị (10 phút)</h3>
<ul>
<li><b>Cài mới:</b> chọn game bạn chưa từng chơi. Đừng xoá game đang chơi để cài lại, vì có thể mất dữ liệu.</li>
<li><b>Quay màn hình:</b> bật trình quay có sẵn của máy. Chơi xong xem lại để điền số.</li>
<li><b>Đồng hồ:</b> bấm giờ từ lúc mở game lần đầu. Thời gian tải cũng tính.</li>
<li><b>Không tiêu tiền thật:</b> đọc giá ở cửa hàng rồi thoát. Đừng mở tới bước thanh toán, vì ở đó dễ bấm nhầm và thường hiện thông tin tài khoản.</li>
<li><b>Che thông tin riêng:</b> bật chế độ không làm phiền; che tên, mã người chơi, email, khung trò chuyện và tên người khác trước khi gửi ảnh cho ai.</li>
<li><b>Ghi đầu phiếu:</b> tên game, phiên bản, ngày, máy, có mạng hay không.</li>
</ul>

<h3>Luật ghi: không để tính từ đứng một mình</h3>
<p>Mỗi nhận xét phải có đủ <b>cảm giác + nguyên nhân + con số</b>.</p>
<table><tr><th>Chưa dùng được</th><th>Dùng được</th></tr>
<tr><td>“Chờ lâu”</td><td>“Sốt ruột vì tải dữ liệu 1 phút 40 giây mới được điều khiển”</td></tr>
<tr><td>“Trùm khó quá”</td><td>“Bực vì thua 3 lần, lần tốt nhất trùm còn 12% máu”</td></tr>
<tr><td>“Game hút tiền”</td><td>“Gói 49.000đ hiện 4 giây sau khi thua, và hiện lại sau lần thua kế tiếp”</td></tr></table>

<h3>Phiếu ghi trống</h3>
<p>Chép bảng này vào sổ hoặc bảng tính. Mỗi sự kiện một dòng; phút nào không có gì thì bỏ qua.</p>
<pre>GAME / PHIÊN BẢN / NGÀY / MÁY:
Giờ | Sự kiện | Tài nguyên vào/ra | Lời mời | Giá | Tôi thấy gì (vì sao, số) | Muốn thoát?
00:00 |         |                   |         |     |                            | có/không</pre>
<p><b>Lời mời</b> gồm cả tiền thật, tiền trong game và 30 giây xem quảng cáo. Cột <b>Muốn thoát</b> điền ngay lúc đó; nhớ lại sau thường sai.</p>

<h3>Phiếu mẫu đã điền: “Ải Than Hồng”</h3>
<p>Đây là game nhập vai hành động trên điện thoại do bài tự nghĩ ra, các con số cũng vậy. Quặng dùng để nâng kiếm. Thể lực có trần 60, mỗi lần vào ải tốn 5 (ải đầu miễn phí), hồi 1 điểm mỗi 4 phút. Túi có 30 ô.</p>
<table><tr><th>Giờ</th><th>Sự kiện</th><th>Vào / ra</th><th>Lời mời, giá</th><th>Tôi thấy gì</th><th>Thoát?</th></tr>
<tr><td>00:00</td><td>Mở game, tải dữ liệu</td><td>–</td><td>–</td><td>Sốt ruột: chờ 100 giây</td><td>không</td></tr>
<tr><td>01:40</td><td>Được điều khiển; thắng ải 1-1 lúc 03:30, nhận quà ngày đầu</td><td>+500 vàng, +100 ngọc</td><td>–</td><td>Đã tay: quái đầu ngã sau 2 đòn</td><td>không</td></tr>
<tr><td>04:30</td><td>Nâng kiếm lên cấp 2</td><td>−150 vàng</td><td>–</td><td>Rõ tác dụng: quái giáp từ 4 đòn còn 3</td><td>không</td></tr>
<tr><td>07:40</td><td>Thắng 1-2, mở chiêu lướt</td><td>+200 vàng</td><td>–</td><td>Thích: né được đòn đầu tiên</td><td>không</td></tr>
<tr><td>10:20</td><td>Thắng 1-3, mở cửa hàng</td><td>+200 vàng, +3 quặng</td><td>Gói khởi đầu, 25.000đ</td><td>Dửng dưng: chưa thiếu gì</td><td>không</td></tr>
<tr><td>11:30</td><td>Nâng kiếm lên cấp 3</td><td>−300 vàng, −3 quặng</td><td>–</td><td>Vui: vừa đủ quặng sau 1 ải</td><td>không</td></tr>
<tr><td>14:50</td><td>Thắng 1-4, mở ô khắc ấn</td><td>+200 vàng, +3 quặng</td><td>–</td><td>Tò mò: có 3 ấn để chọn</td><td>không</td></tr>
<tr><td>18:40</td><td>Thắng trùm 1-5, mở rương</td><td>+400 vàng, +6 quặng, +100 ngọc</td><td>–</td><td>Hồi hộp: thắng khi còn 20% máu</td><td>không</td></tr>
<tr><td>19:00</td><td>Mở 10 rương tặng, rồi 10 rương mua bằng ngọc</td><td>−200 ngọc, +20 món</td><td>–</td><td>Hụt: 2 món hiếm đều đòi cấp 10, tôi cấp 6</td><td>không</td></tr>
<tr><td>21:30</td><td>Nâng kiếm lên cấp 4</td><td>−500 vàng, −9 quặng</td><td>–</td><td>Hơi xót: hết sạch 9 quặng</td><td>không</td></tr>
<tr><td>25:10</td><td>Thắng 2-1</td><td>+300 vàng, +3 quặng</td><td>–</td><td>Bình thường: quái giống chương 1</td><td>không</td></tr>
<tr><td>27:30</td><td>Gục ở 2-2, quái đầu đàn còn 8% máu; xem quảng cáo hồi sinh, thắng lúc 28:50</td><td>+300 vàng, +3 quặng</td><td>Hồi sinh, 30 giây quảng cáo</td><td>Tiếc: chỉ thiếu 1–2 đòn</td><td>không</td></tr>
<tr><td>31:20</td><td>Thua trùm 2-3 lần 1, trùm còn 34%</td><td>–</td><td>–</td><td>Lo: sức mạnh 720, game gợi ý 900</td><td>không</td></tr>
<tr><td>34:00</td><td>Thua lần 2, trùm còn 12%</td><td>–</td><td>30 quặng + 1.000 vàng, 49.000đ</td><td>Bực: gói hiện sau 4 giây</td><td>không</td></tr>
<tr><td>36:50</td><td>Thua lần 3, trùm còn 21%</td><td>–</td><td>Lại gói 49.000đ</td><td>Nản: tệ hơn lần trước 9 điểm</td><td><b>có</b></td></tr>
<tr><td>38:30</td><td>Cày ải 2-1 ba lượt tới 45:40, hai lượt có quảng cáo nhân đôi quặng</td><td>+900 vàng, +15 quặng</td><td>Nhân đôi quặng, 30 giây; mời 3 lần, nhận 2</td><td>Buồn tay: cùng một ải 3 lần</td><td>không</td></tr>
<tr><td>45:40</td><td>Túi đầy 30/30, rã 18 món tới 47:10</td><td>+360 vàng</td><td>Thêm 10 ô, 100 ngọc</td><td>Khó chịu: mất 90 giây dọn túi</td><td>không</td></tr>
<tr><td>47:30</td><td>Nâng kiếm lên cấp 5</td><td>−1.000 vàng, −21 quặng</td><td>–</td><td>Nhẹ người: sức mạnh 720 lên 910</td><td>không</td></tr>
<tr><td>50:40</td><td>Thắng trùm 2-3, mở chiêu xoáy</td><td>+500 vàng, +6 quặng, +50 ngọc</td><td>–</td><td>Sướng: qua sau 21 phút 10 giây kẹt</td><td>không</td></tr>
<tr><td>53:50</td><td>Thắng 2-4, mở nhiệm vụ ngày</td><td>+300 vàng, +3 quặng</td><td>–</td><td>Hào hứng: chiêu xoáy dọn 5 quái</td><td>không</td></tr>
<tr><td>54:30</td><td>Còn 2 thể lực, cần 5</td><td>–</td><td>Đầy thể lực, 50 ngọc</td><td>Cụt hứng: phải chờ tới phút 65:30</td><td><b>có</b></td></tr>
<tr><td>57:00</td><td>Nhận thưởng nhiệm vụ ngày; ngồi xem kho tới 60:00</td><td>+200 vàng, +20 ngọc</td><td>–</td><td>Nhạt: 1 món quà, 0 ải vào được</td><td>không</td></tr></table>
<p><b>Cộng sổ cuối giờ:</b> còn 2.410 vàng, 9 quặng, 70 ngọc, 14 ô túi đã dùng. Hãy đối chiếu tổng vào trừ tổng ra với số trên màn hình. Quặng: vào 42, ra 33, còn 9, khớp.</p>

<h3>Phép đo 1: bản đồ phần thưởng và mở khoá</h3>
<p>Đánh dấu những <b>mốc lớn</b>: mở cách chơi mới, mở tính năng, hoặc mạnh lên thấy được. Vàng lẻ không tính. Sau đó đo khoảng cách giữa hai mốc liền nhau.</p>
<p>Phiếu mẫu có 10 mốc: 04:30, 07:40, 10:20, 11:30, 14:50, 18:40, 21:30, 47:30, 50:40, 53:50. Tám khoảng cách ngắn trung bình 2 phút 55 giây. Khoảng còn lại, từ 21:30 tới 47:30, dài <b>26 phút</b>. Hai mươi rương ở phút 19 cũng không lấp được khoảng này, vì chẳng món nào dùng được ngay.</p>

<h3>Phép đo 2: thua và suýt thắng</h3>
<p>Với mỗi lần thua, ghi bốn thứ: còn thiếu bao nhiêu, thiếu cái gì, game mời gì, sau mấy giây.</p>
<table><tr><th>Giờ</th><th>Còn thiếu</th><th>Thiếu gì (giả thuyết)</th><th>Được mời</th></tr>
<tr><td>27:30</td><td>8% máu quái</td><td>Một lần né</td><td>Hồi sinh bằng quảng cáo, ngay lập tức</td></tr>
<tr><td>31:20</td><td>34%</td><td>Chưa thuộc đòn của trùm</td><td>Không</td></tr>
<tr><td>34:00</td><td>12%</td><td>Sát thương: 720 so với 900</td><td>Gói 49.000đ, sau 4 giây</td></tr>
<tr><td>36:50</td><td>21%</td><td>Bình tĩnh, vì vừa bực vừa vội</td><td>Lại gói 49.000đ</td></tr></table>
<p>Suýt thắng trong game hành động có thể là thông tin thật: bạn đang tiến bộ. Nhưng một lần suýt thắng không chứng minh game cố ý sắp đặt. Muốn nghi ngờ có cơ sở, hãy chơi lại 5 lần và ghi số phần trăm còn lại của cả 5.</p>

<h3>Phép đo 3: sổ rơi đồ và giới hạn chứa</h3>
<p>Ghi số lần mở, số món hiếm, tỉ lệ công bố trong game và luật bảo đảm nếu có. Lần mở được bảo đảm phải để riêng, vì nó không theo tỉ lệ thường.</p>
<p>Ở phiếu mẫu, game công bố 5% ra món hiếm mỗi rương. Tôi mở 20 rương, được 2 món, tức <b>10%</b>, gấp đôi công bố. Game hào phóng với người mới? Tính thử, giả sử 5% là thật và các lần mở độc lập:</p>
<ul>
<li>Không được món nào: 0,95<sup>20</sup> ≈ 35,8%.</li>
<li>Được đúng 1 món: 20 × 0,05 × 0,95<sup>19</sup> ≈ 37,7%.</li>
<li>Được từ 2 món trở lên: 100 − 35,8 − 37,7 ≈ <b>26,4%</b> (tính từ số chưa làm tròn).</li>
</ul>
<p>Cứ khoảng 4 người thì 1 người gặp may như tôi, còn hơn 1/3 số người trắng tay, dù tỉ lệ vẫn đúng 5%. Muốn ước lượng với sai số chừng ±2 điểm phần trăm (độ tin cậy 95%), cần khoảng 457 lần mở. Một giờ chơi <b>không đủ</b> để nói tỉ lệ công bố đúng hay sai; phiếu chỉ ghi được trải nghiệm của bạn. Cách tính nằm ở bài <a href="#/bai/l14">Xác suất, ngẫu nhiên và cảm nhận công bằng</a>.</p>
<p><b>Giới hạn chứa</b> cũng là một chỗ chặn. Túi 30 ô đầy ở phút 45:40: 20 món từ rương và 10 món từ 10 lần thắng ải. Ghi ba số: đầy lúc nào, dọn mất bao lâu (90 giây), mở rộng giá bao nhiêu (100 ngọc).</p>

<h3>Phép đo 4: chỗ chặn đầu tiên</h3>
<p>Chỗ chặn là nơi chơi như cũ không đi tiếp được nữa. Tìm đúng thứ đang thiếu trước, rồi liệt kê mọi lối qua. Ở ải 2-3, vàng đã đủ (có 1.150, cần 1.000), <b>quặng</b> mới là thứ thiếu: có 6, cần 21, thiếu 15.</p>
<table><tr><th>Lối qua</th><th>Cần gì</th><th>Kết quả đo hoặc tính</th></tr>
<tr><td>Kỹ năng</td><td>Thắng khi sức mạnh mới 720</td><td>0/3 lần, tốt nhất còn 12%; chưa rõ có qua được không</td></tr>
<tr><td>Thời gian</td><td>5 lượt cày, 25 thể lực</td><td>10 phút cày; rồi hết thể lực, chờ tới 65:30 mới đánh lại trùm</td></tr>
<tr><td>Quảng cáo</td><td>3 lượt, 2 lần xem</td><td>7 phút 10 giây, 15 thể lực</td></tr>
<tr><td>Tiền</td><td>49.000đ</td><td>Đủ ngay, dư 15 quặng</td></tr></table>
<p>Dòng thứ hai là phát hiện đáng giá nhất: người không xem quảng cáo tưởng chỉ gặp một chỗ chặn (quặng), thật ra gặp <b>hai</b> (quặng rồi thể lực).</p>

<h3>Phép đo 5: cày, xem quảng cáo hay trả tiền</h3>
<p>Quy mọi lối về <b>thời gian hoặc tiền cho một đơn vị tài nguyên</b> đang thiếu.</p>
<table><tr><th>Cách</th><th>Đo được</th><th>Cho 1 quặng</th><th>Giới hạn</th></tr>
<tr><td>Cày</td><td>120 giây được 3 quặng</td><td>40 giây</td><td>5 thể lực mỗi lượt</td></tr>
<tr><td>Quảng cáo nhân đôi</td><td>Thêm 35 giây (gồm thao tác) được thêm 3 quặng</td><td>khoảng 11,7 giây</td><td>5 lần mỗi ngày, phải cày kèm</td></tr>
<tr><td>Cày kèm quảng cáo</td><td>155 giây được 6 quặng</td><td>khoảng 25,8 giây</td><td>Cả hai giới hạn trên</td></tr>
<tr><td>Gói tiền</td><td>49.000đ được 30 quặng</td><td>khoảng 1.633đ</td><td>Kèm 1.000 vàng, chưa tính vào đây</td></tr></table>
<p>30 quặng bằng 20 phút cày, nên gói này bán một giờ cày với giá 147.000đ. Nếu bạn chỉ cần 15 quặng, số tiền ấy mua 10 phút, tức 294.000đ mỗi giờ. Nhờ vậy bạn so được các gói với nhau.</p>

<h3>Đọc phiếu: ba câu hỏi</h3>
<ol>
<li><b>Khoảng trống phần thưởng dài nhất ở đâu?</b> 21:30 tới 47:30. Nó chứa trọn 4 lần gục và cả đoạn cày.</li>
<li><b>Lời mời có trùng lúc bực không?</b> Phiếu có 9 lần mời. Tám lần rơi vào lúc vừa gục hoặc đang kẹt: hồi sinh, gói 49.000đ (hai lần), nhân đôi quặng (ba lần), mở túi, thể lực. Chỉ gói khởi đầu hiện ra khi mọi chuyện đang suôn sẻ. Riêng tiền thật: 3 lần, trong đó 2 lần ngay sau khi thua.</li>
<li><b>Lúc nào muốn thoát?</b> 36:50 và 54:30. Cả hai lần đều có lời mời trên màn hình.</li>
</ol>
<p><b>Đừng nhảy tới kết luận.</b> “Lời mời làm tôi muốn thoát” mới là một giả thuyết. Lý do khác: thua ba lần đã đủ nản dù không có gói nào. Viết cả hai, kèm cách thử: ở lần thua lúc 31:20 không có lời mời, tôi có muốn thoát không? (Không, nhưng đó mới là lần đầu thua trùm.) Chơi thêm một game khác rồi đặt cạnh nhau là <b>so sánh</b>, không phải thử nghiệm A/B; muốn biết vì sao, đọc bài <a href="#/bai/da3">Thử nghiệm A/B và kết luận cho đúng</a>.</p>

<h3>Hai phía của cùng một chỗ chặn</h3>
<p>Chỗ chặn có lý do chính đáng: tạo mục tiêu, kéo dài nội dung, nuôi một game miễn phí. Nó có thể tăng số người mua, <b>và cũng</b> có thể đuổi người chơi đi. Ví dụ giả định cho 1.000 người chạm chỗ chặn, mỗi người ở lại về sau đem về trung bình 8.000đ:</p>
<table><tr><th>Bản</th><th>Mua gói 49.000đ</th><th>Bỏ game</th><th>Tổng thu</th></tr>
<tr><td>Chặn gắt</td><td>40 người = 1.960.000đ</td><td>300; còn 700 × 8.000 = 5.600.000đ</td><td>7.560.000đ</td></tr>
<tr><td>Chặn nhẹ</td><td>30 người = 1.470.000đ</td><td>200; còn 800 × 8.000 = 6.400.000đ</td><td>7.870.000đ</td></tr></table>
<p>Bản chặn gắt bán được nhiều gói hơn mà tổng thu thấp hơn. Nhưng nếu mỗi người ở lại chỉ đáng 3.000đ thì kết quả đảo ngược: 4.060.000đ so với 3.870.000đ. Người ngoài không thấy các số này, nên trong báo cáo hãy ghi cả hai khả năng.</p>
<p>Từ phía người chơi, hãy hỏi thêm: giá có rõ không, từ chối có dễ không, có lối miễn phí thật không, lời mời có nhắm vào lúc vừa thua không? Bộ câu hỏi đầy đủ ở bài <a href="#/bai/ps10">Đạo đức khi dùng tâm lý: thuyết phục hay thao túng</a>; cách làm gói bán tử tế ở bài <a href="#/bai/mo3">Cửa hàng và ưu đãi có trách nhiệm</a>.</p>
<p><b>Case study: Dungeon Keeper trên điện thoại (EA, 2014).</b> Cơ quan quản lý tiêu chuẩn quảng cáo của Anh (ASA) xử một email quảng cáo game này là “miễn phí”. ASA kết luận quảng cáo gây hiểu lầm: đồng hồ chờ dài và dày, cộng với cách bán hàng, khiến người không trả tiền có trải nghiệm khác với điều họ có lý do để mong đợi. EA phải nói rõ giới hạn của phần chơi miễn phí. Độ dài và tần suất chờ chính là thứ bạn đang đo.</p>

<div class="deep">
<h3>Tâm lý phía sau phiếu</h3>
<ul>
<li><b>Suýt thắng:</b> nghiên cứu của Luke Clark và cộng sự (2009) trên trò máy đánh bạc thấy kết quả suýt trúng ít dễ chịu hơn nhưng làm người ta muốn chơi tiếp hơn. Game hành động có kỹ năng thật, nên chỉ coi đây là gợi ý.</li>
<li><b>Tin vào mẫu nhỏ:</b> Tversky và Kahneman (1971) chỉ ra người ta hay tin một mẫu nhỏ đại diện cho tổng thể. “20 rương được 2 món” là cái bẫy đó.</li>
</ul>
</div>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Chỉ ghi lúc bực, quên lúc vui. Phiếu lệch thì kết luận lệch.</li>
<li>Bỏ qua thời gian ngoài trận. Ở phiếu mẫu, 21 phút 10 giây kẹt có tới 4 phút 40 giây là đọc bảng, chờ tải và chuyển màn.</li>
<li>Viết “game cố tình” trong khi chỉ biết “gói hiện sau 4 giây”. Ý định của đội làm game là điều bạn suy ra.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Checklist trước khi gửi</h3>
<ul>
<li>Có phiên bản, ngày, máy; ảnh đã che thông tin riêng</li>
<li>Sổ tài nguyên khớp với số cuối trên màn hình</li>
<li>Chỗ chặn có đủ bốn lối, lối chưa thử ghi “chưa thử”</li>
<li>Có một dòng cho phía kinh doanh và một dòng cho phía người chơi</li>
</ul>
</div>

<h3>Mẫu báo cáo một trang</h3>
<pre>GAME / PHIÊN BẢN / NGÀY / MÁY:
PHẠM VI: 60 phút đầu, 1 người chơi, 0đ chi tiêu
KẾT LUẬN (một câu, có chữ "vì" và một con số):

1. PHẦN THƯỞNG: ... mốc lớn; khoảng trống dài nhất ... tới ... (... phút)
2. THUA: ... lần; sát nhất còn ...%; được mời ... sau ... giây
3. RƠI ĐỒ: ... món / ... lần = ...%; công bố ...%; đủ mẫu? chưa / rồi
   GIỚI HẠN CHỨA: đầy lúc ...; dọn mất ...; mở rộng giá ...
4. CHỖ CHẶN ĐẦU: lúc ...; thiếu ... (có ... / cần ...)
   Kỹ năng ... | Thời gian ... | Quảng cáo ... | Tiền ...
5. MỘT ĐƠN VỊ TÀI NGUYÊN: cày ... giây | quảng cáo ... giây | tiền ...đ

LỜI MỜI: ... lần, trong đó ... lần lúc vừa thua hoặc đang kẹt
MUỐN THOÁT: lúc ... vì ...
PHÍA KINH DOANH ĐƯỢC GÌ / PHÍA NGƯỜI CHƠI MẤT GÌ:
GIẢ THUYẾT (2 ý) VÀ CÁCH THỬ TIẾP:
ĐỀ XUẤT CHO GAME CỦA TÔI (một thay đổi, có số):</pre>`,
    takeaways: [
      "Mỗi nhận xét cần cảm giác, nguyên nhân và con số; tính từ đứng một mình không giúp ai sửa được game",
      "Tìm đúng tài nguyên đang thiếu ở chỗ chặn, rồi so bốn lối qua: kỹ năng, thời gian, quảng cáo, tiền",
      "Vài chục lần mở rương không kiểm chứng được tỉ lệ công bố; một phiếu là mẫu một người, chỉ cho ra giả thuyết",
      "Chỗ chặn có thể vừa tăng người mua vừa tăng người bỏ, nên luôn ghi cả lời mời lẫn lúc muốn thoát"
    ],
    exercise: "Tối nay cài một game miễn phí bạn chưa từng chơi, quay màn hình và ghi phiếu đúng 60 phút, không tiêu tiền thật. Hôm sau xem lại video để điền số, làm năm phép đo rồi viết báo cáo một trang theo mẫu. Nếu trong 60 phút không gặp chỗ chặn hay lời mời nào, hãy ghi đúng như vậy: đó cũng là một kết quả.",
    quiz: [
      { q: "Dòng nào đúng luật ghi của phiếu?", o: ["Trùm này quá khó và thiếu công bằng với người mới chơi", "Game rất tham tiền, cứ thua là lại thấy mời mua gói", "Bực vì thua 3 lần, lần tốt nhất trùm còn 12% máu", "Đoạn giữa chán hẳn vì phải cày đi cày lại khá lâu"], a: 2, e: "Câu này có cảm giác (bực), nguyên nhân (thua 3 lần) và con số (12%). Ba câu kia có tính từ hoặc phỏng đoán nhưng không có số." },
      { q: "Bạn thiếu 24 gỗ. Một lượt cày 90 giây được 4 gỗ; xem thêm quảng cáo 30 giây thì lượt đó được 8 gỗ. Xem quảng cáo ở mọi lượt thì tiết kiệm bao lâu so với chỉ cày?", o: ["3 phút", "6 phút", "9 phút", "1 phút 30 giây"], a: 0, e: "Chỉ cày: 24 ÷ 4 = 6 lượt × 90 giây = 9 phút. Có quảng cáo: 24 ÷ 8 = 3 lượt × 120 giây = 6 phút. Tiết kiệm 3 phút." },
      { q: "Game công bố 5% ra món hiếm. Bạn mở 20 rương và không được món nào. Kết luận nào hợp lý nhất?", o: ["Tỉ lệ công bố sai, vì 20 rương phải có đúng 1 món", "Rương kế tiếp chắc chắn dễ ra món hiếm hơn hẳn", "Game đã âm thầm hạ tỉ lệ của người không trả tiền", "Chuyện thường gặp, khoảng 36% số người sẽ như vậy"], a: 3, e: "0,95 mũ 20 ≈ 35,8%. Trung bình 1 món trong 20 rương không có nghĩa là ai cũng được 1 món; mẫu này quá nhỏ để kết luận về tỉ lệ." },
      { q: "Phiếu cho thấy cả hai lần bạn muốn thoát đều có lời mời mua trên màn hình. Nên viết gì trong báo cáo?", o: ["Đã chứng minh lời mời mua làm người chơi bỏ game", "Giả thuyết: do lời mời, hoặc do thua liên tiếp", "Lời mời không liên quan, vì phiếu chỉ có một người", "Đội làm game cố tình đặt lời mời để người chơi nản"], a: 1, e: "Hai việc xảy ra cùng lúc chưa cho biết việc nào gây ra việc nào, và đây là mẫu một người. Ghi giả thuyết, nêu lý do khác và cách thử tiếp." },
      { q: "1.000 người chạm chỗ chặn. Bản gắt: 50 người mua gói 40.000đ, 600 người ở lại. Bản nhẹ: 30 người mua, 750 người ở lại. Mỗi người ở lại đáng 6.000đ. Bản nào thu nhiều hơn?", o: ["Bản gắt, hơn 800.000đ", "Bản nhẹ, hơn 100.000đ", "Bản nhẹ, hơn 900.000đ", "Hai bản thu bằng nhau"], a: 1, e: "Bản gắt: 50 × 40.000 + 600 × 6.000 = 5.600.000đ. Bản nhẹ: 30 × 40.000 + 750 × 6.000 = 5.700.000đ. Bản nhẹ hơn 100.000đ dù bán ít gói hơn." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.t11 = {
    ex: { title: "Báo cáo một trang mẫu cho “Ải Than Hồng”", html: `
<p><b>Phạm vi:</b> 60 phút đầu, một người chơi, 0đ chi tiêu. Game và số liệu do bài đặt ra.</p>
<p><b>Kết luận:</b> Phần giữa giờ đầu hụt hơi vì thiếu 15 quặng làm 26 phút liền không có mốc lớn nào.</p>
<table><tr><th>Phép đo</th><th>Kết quả</th></tr>
<tr><td>1. Phần thưởng</td><td>10 mốc lớn; tám khoảng ngắn trung bình 2 phút 55 giây; khoảng dài nhất 21:30 tới 47:30</td></tr>
<tr><td>2. Thua</td><td>4 lần gục; sát nhất còn 8% (được mời hồi sinh); trùm sát nhất còn 12% (gói 49.000đ hiện sau 4 giây)</td></tr>
<tr><td>3. Rơi đồ và túi</td><td>2 món hiếm / 20 rương = 10%, công bố 5%, chưa đủ mẫu; túi đầy lúc 45:40, dọn 90 giây</td></tr>
<tr><td>4. Chỗ chặn</td><td>Từ 29:30 tới 50:40 (21 phút 10 giây); có 6 quặng, cần 21</td></tr>
<tr><td>5. Một quặng</td><td>Cày 40 giây; thêm quảng cáo 11,7 giây; tiền 1.633đ</td></tr></table>
<p><b>Lời mời:</b> 9 lần, 8 lần lúc vừa gục hoặc đang kẹt. <b>Muốn thoát:</b> 36:50 (thua lần 3) và 54:30 (hết thể lực).</p>
<p><b>Hai phía:</b> kinh doanh có 2 lần chào gói đúng lúc người chơi đang thiếu; người chơi gặp hai chỗ chặn nối nhau nếu không xem quảng cáo.</p>
<p><b>Giả thuyết:</b> (a) gói hiện ngay sau khi thua làm tăng ý muốn thoát; (b) chỉ riêng ba lần thua đã đủ nản. <b>Thử tiếp:</b> chơi thử với 5 người, hỏi ý muốn thoát sau từng lần thua, trước khi cho họ thấy lời mời.</p>
<p><b>Đề xuất:</b> trùm 2-3 cho 3 quặng ở mỗi lần thua, tối đa 3 lần. Sau ba lần thua người chơi có 6 + 9 = 15 quặng, còn thiếu 6, tức 2 lượt cày (4 phút) thay vì 5 lượt (10 phút).</p>` },
    steps: [
      "Chọn game miễn phí chưa từng chơi, ghi phiên bản, bật quay màn hình và chế độ không làm phiền",
      "Chơi đúng 60 phút, ghi mỗi sự kiện một dòng và điền cột “muốn thoát” ngay lúc đó; không tiêu tiền thật",
      "Xem lại video để điền số, cộng sổ tài nguyên và đối chiếu với màn hình cuối",
      "Làm năm phép đo; lối nào chưa thử thì ghi “chưa thử”, không đoán",
      "Viết báo cáo một trang, tách quan sát với giả thuyết, kết bằng một đề xuất có con số"
    ],
    fields: [
      ["Phiếu ghi: ít nhất 12 dòng sự kiện", "Giờ | sự kiện | vào/ra | lời mời, giá | thấy gì (vì sao, số) | muốn thoát?", 8],
      ["Bản đồ phần thưởng, các lần thua và sổ rơi đồ", "Khoảng trống dài nhất; mỗi lần thua còn thiếu gì; số món / số lần", 5],
      ["Chỗ chặn đầu tiên và giá của một đơn vị tài nguyên", "Thiếu gì; bốn lối qua; giây hoặc đồng cho 1 đơn vị", 5],
      ["Kết luận, hai giả thuyết và một đề xuất có số", "Kinh doanh được gì, người chơi mất gì; thử tiếp thế nào", 5]
    ],
    check: [
      "Mỗi nhận xét có đủ cảm giác, nguyên nhân và con số",
      "Tổng tài nguyên vào trừ ra khớp với số cuối trên màn hình",
      "Tỉ lệ quan sát được ghi kèm số lần mở và câu “chưa đủ mẫu” khi cần",
      "Chỗ chặn nêu đúng tài nguyên thiếu và đủ bốn lối qua",
      "Báo cáo có cả phía kinh doanh và phía người chơi",
      "Ảnh gửi đi đã che tên, mã người chơi và email"
    ]
  };

  G.fieldHelp = G.fieldHelp || {};
  Object.assign(G.fieldHelp, {
    t11: [
      ["Phút nào bạn được điều khiển, được thưởng, bị thua, được mời mua? Bạn thấy gì, vì sao, con số nào?", "02:10 | được điều khiển | – | – | sốt ruột vì chờ 130 giây | không\n16:40 | thua màn 8, còn 1 quái | – | hồi sinh, 30 giây quảng cáo | tiếc vì chỉ thiếu 1 phát bắn | không"],
      ["Hai mốc lớn nào cách nhau xa nhất? Lần thua sát nhất còn thiếu bao nhiêu? Bạn mở mấy lần, được mấy món hiếm?", "Trống dài nhất: 18:00 tới 31:00 (13 phút).\nThua 3 lần, sát nhất còn 1 quái, được mời hồi sinh.\n1 món hiếm / 12 lần = 8,3%; công bố 6%; chưa đủ mẫu."],
      ["Bạn kẹt vì thiếu chỉ số hay tài nguyên nào? Qua bằng kỹ năng, thời gian, quảng cáo, tiền thì mỗi lối tốn gì?", "Thiếu 20 da thú (có 4, cần 24).\nKỹ năng: 0/2 lần. Cày: 60 giây được 2 da = 30 giây mỗi da, tổng 10 phút.\nQuảng cáo: không có. Tiền: 29.000đ được 40 da = 725đ mỗi da."],
      ["Một câu kết luận có chữ “vì” là gì? Có cách giải thích nào khác? Bạn sẽ đổi con số nào trong game của mình?", "Tôi muốn thoát ở phút 27 vì cày 6 lượt giống nhau.\nGiả thuyết khác: tôi mệt vì chơi lúc khuya. Thử lại vào buổi sáng.\nĐề xuất: giảm da cần từ 24 xuống 16, còn thiếu 12, cày 6 phút."]
    ]
  });

  G.references = G.references || {};
  G.references.t11 = {
    play: ["Một game nhập vai hành động miễn phí bạn chưa từng chơi (đối tượng đo chính)", "Archero (đo năng lượng và quảng cáo có thưởng, so với bài mổ xẻ trong khoá)", "Royal Match (đo các lần thua sát nút và lời mời thêm nước đi)", "Một game trả tiền một lần trên điện thoại như Monument Valley (so nhịp thưởng khi không có lời mời)"],
    read: ["ASA Ruling on Electronic Arts Ltd – Advertising Standards Authority, 2014 (vụ Dungeon Keeper)", "Dark Patterns in the Design of Games – José Zagal, Staffan Björk, Chris Lewis", "Belief in the Law of Small Numbers – Amos Tversky, Daniel Kahneman", "Tìm: rewarded ads placement mobile games (cách đặt quảng cáo có thưởng)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      tmeAsaDk: { t: "ASA Ruling on Electronic Arts Ltd (Dungeon Keeper)", by: "Advertising Standards Authority", y: 2014, url: "https://www.asa.org.uk/rulings/electronic-arts-ltd-a14-258907.html", checked: true }
    });
    I.t11 = { tags: ["goc", "nganh", "minh-hoa", "thay-doi"], src: [S.tmeAsaDk, S.nearMiss, S.tversky71, S.paZagal, S.appleOdds].filter(Boolean) };
  }
})();
