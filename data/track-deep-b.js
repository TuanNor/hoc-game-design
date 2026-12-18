// Đào sâu bài chuyên ngành: Monetization, Level, Encounter.
(function (D) {
  D("mo1", `
<h3>Senior đọc chỉ số khác junior ở đâu</h3>
<p>Junior nhìn một con số tổng (DAU tháng này tăng 8%) rồi kết luận. Senior hỏi ngay ba câu: <b>số này của nhóm người chơi nào</b>, <b>đo trong khoảng thời gian nào</b>, và <b>nó có thể tăng vì lý do không liên quan tới thiết kế không</b> (mùa lễ, đợt quảng cáo, lỗi đếm). Vì vậy họ làm việc chủ yếu với <b>cohort</b> (nhóm người chơi cài game cùng một ngày hoặc tuần) thay vì con số gộp. DAU gộp có thể tăng chỉ vì tuần này chạy quảng cáo mạnh, trong khi retention của từng cohort đang đi xuống.</p>
<h3>Quy trình khi đề xuất một thay đổi</h3>
<ol>
<li><b>Đặt câu hỏi và giả thuyết.</b> “Nếu rút FTUE từ 12 xuống 7 phút thì D1 tăng, vì log cho thấy 30% người bỏ ở phút 8–10.”</li>
<li><b>Chọn một chỉ số chính và vài chỉ số canh gác (guardrail).</b> Chỉ số chính: D1. Canh gác: D7, conversion, số phiên mỗi ngày. Thay đổi làm D1 tăng nhưng D7 giảm là thay đổi xấu.</li>
<li><b>Thiết kế thử nghiệm A/B</b> (chia người chơi mới thành hai nhóm ngẫu nhiên, một nhóm nhận bản cũ, một nhóm nhận bản mới). Ước lượng trước cần bao nhiêu người.</li>
<li><b>Đọc kết quả theo cohort và theo phân khúc</b> (người trả tiền và không trả, theo quốc gia, theo thiết bị).</li>
<li><b>Quyết định và ghi lại</b>: giữ, bỏ hay chỉnh tiếp, kèm lý do, để sau này không ai thử lại đúng thứ đã thất bại.</li>
</ol>
<p>Khi duyệt bài của junior, senior thường gạch đúng những chỗ sau: không ghi định nghĩa chỉ số (D1 là “quay lại đúng ngày thứ 1” hay “quay lại trong 24 giờ”), không có chỉ số canh gác, cỡ mẫu quá nhỏ, và so sánh hai giai đoạn khác mùa.</p>
<h3>Ví dụ làm mẫu: chọn giữa “tăng giá” và “sửa FTUE”</h3>
<p>Ước lượng số ngày hoạt động trong 30 ngày đầu bằng cách cộng retention từng ngày (ngày 0 luôn là 100%). Chia thành ba đoạn và dùng retention trung bình của mỗi đoạn. ARPDAU hiện tại 1.500đ.</p>
<table><tr><th>Phương án</th><th>Ngày 0</th><th>Ngày 1–6 (6 ngày)</th><th>Ngày 7–29 (23 ngày)</th><th>Số ngày hoạt động</th><th>ARPDAU</th><th>LTV 30 ngày</th></tr>
<tr><td>Hiện tại</td><td>1</td><td>6 × 25% = 1,5</td><td>23 × 10% = 2,3</td><td>4,8</td><td>1.500đ</td><td>7.200đ</td></tr>
<tr><td>A: tăng giá gói</td><td>1</td><td>6 × 22% = 1,32</td><td>23 × 8,5% = 1,955</td><td>4,275</td><td>1.800đ</td><td>7.695đ</td></tr>
<tr><td>B: sửa FTUE</td><td>1</td><td>6 × 30% = 1,8</td><td>23 × 12% = 2,76</td><td>5,56</td><td>1.500đ</td><td>8.340đ</td></tr></table>
<p>Phương án A tăng ARPDAU 20% nhưng làm một số người bỏ sớm, nên LTV chỉ tăng khoảng 7%. Phương án B không đổi giá mà LTV tăng khoảng 16%, và còn giữ thêm người chơi cho cộng đồng, sự kiện, bảng xếp hạng. Đây là lý do bài chính nói “tăng D30 thường đáng giá hơn tăng giá”.</p>
<p><b>Cần bao nhiêu người để thử?</b> Một quy tắc kinh nghiệm hay dùng (quy tắc Lehr, cho độ tin cậy 95% và khả năng phát hiện 80%): mỗi nhóm cần khoảng 16 × p × (1 − p) / δ² người, với p là tỉ lệ hiện tại và δ là mức chênh muốn phát hiện. Conversion 3%, muốn phát hiện tăng lên 3,3% (δ = 0,003): 16 × 0,03 × 0,97 / 0,000009 ≈ 51.700 người mỗi nhóm. Game có 2.000 lượt cài mỗi ngày sẽ cần gần 52 ngày để đủ hai nhóm. Senior biết điều này trước khi hứa với producer “hai tuần là có kết quả”.</p>
<div class="case"><b>Case study: Supercell và giai đoạn soft launch</b><p>Supercell nổi tiếng với việc phát hành thử (soft launch) game ở một vài thị trường nhỏ trước khi ra toàn cầu, rồi dừng hẳn những game có chỉ số không đạt kỳ vọng dù đã làm nhiều tháng. Smash Land là ví dụ được công khai: game được phát hành thử năm 2015 rồi bị huỷ. Bài học cho designer: chỉ số giai đoạn đầu (retention, số phiên mỗi ngày) được dùng như một cửa kiểm tra thật sự, không phải để trang trí báo cáo, và đội phải đồng ý trước con số nào thì đi tiếp, con số nào thì dừng.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Nhầm do thay đổi cơ cấu người chơi.</b> ARPDAU tăng có thể chỉ vì người chơi không trả tiền bỏ đi nhiều hơn, không phải vì ai mua thêm.</li>
<li><b>Dừng thử nghiệm ngay khi thấy kết quả đẹp.</b> Nhìn kết quả mỗi ngày rồi dừng lúc nó “có ý nghĩa” làm tăng mạnh khả năng kết luận sai.</li>
<li><b>Tối ưu theo người trả tiền nhiều nhất.</b> Một nhóm rất nhỏ người chi lớn có thể kéo ARPPU, nhưng thiết kế xoay quanh họ dễ làm hỏng trải nghiệm của số đông và tạo rủi ro đạo đức.</li>
<li><b>Chỉ báo trung bình.</b> Trung bình che mất phân phối; nên xem thêm trung vị và các phân khúc.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Định nghĩa chỉ số ghi rõ trong tài liệu</li><li>Có một chỉ số chính và ít nhất hai chỉ số canh gác</li><li>Ước lượng cỡ mẫu và thời gian thử trước khi bắt đầu</li><li>Đọc theo cohort và phân khúc, không chỉ số gộp</li><li>Ghi lại quyết định và lý do</li></ul>`,
  { q: "Ngày 0 tính 1 ngày, ngày 1–6 retention trung bình 20%, ngày 7–29 trung bình 10%, ARPDAU 2.000đ. LTV 30 ngày khoảng bao nhiêu?", o: ["Khoảng 4.500đ mỗi người", "Khoảng 6.600đ mỗi người", "Khoảng 9.000đ mỗi người", "Khoảng 12.000đ mỗi người"], a: 2, e: "Số ngày hoạt động = 1 + 6 × 0,2 + 23 × 0,1 = 1 + 1,2 + 2,3 = 4,5 ngày. LTV 30 ngày ≈ 4,5 × 2.000đ = 9.000đ. Nếu quên rằng retention giảm dần theo thời gian, bạn sẽ ra con số cao hơn nhiều." });

  D("mo2", `
<h3>Lịch live ops ở mức senior: kế hoạch năng lực, không phải danh sách ý tưởng</h3>
<p>Junior viết lịch như một danh sách sự kiện hay. Senior viết lịch như một <b>kế hoạch sản xuất</b>: mỗi ô trên lịch phải trả lời được ai làm, mất bao nhiêu ngày công, nội dung nào dùng lại, rủi ro vận hành là gì, và đo thành công bằng chỉ số nào. Ở các game đang vận hành, lịch thường được <b>khoá trước 6–8 tuần</b> vì art, âm thanh, bản dịch, kiểm thử và duyệt của cửa hàng ứng dụng đều cần thời gian.</p>
<h3>Quy trình một sự kiện từ đầu tới cuối</h3>
<ol>
<li><b>Mục tiêu</b>: sự kiện này nhằm kéo người chơi cũ quay lại, giữ người chơi giữa mùa, hay ra mắt nội dung mới? Một sự kiện chỉ nên có một mục tiêu chính.</li>
<li><b>Chọn khung (template)</b>: dùng lại khung có sẵn (thu thập, bảng xếp hạng, cộng đồng) và chỉ thay dữ liệu. Khung mới chỉ làm khi có lý do rõ.</li>
<li><b>Ngân sách thời gian chơi</b>: tính người chơi trung vị cần bao nhiêu phút mỗi ngày để hoàn thành (xem ví dụ dưới).</li>
<li><b>Sổ tay vận hành (runbook)</b>: giờ bật/tắt theo múi giờ, ai trực, cách tắt khẩn cấp, chính sách đền bù nếu lỗi.</li>
<li><b>Tổng kết sau sự kiện (post-mortem)</b>: tỉ lệ tham gia, tỉ lệ hoàn thành, ảnh hưởng tới retention và doanh thu, phản hồi cộng đồng, và một điều sẽ làm khác lần sau.</li>
</ol>
<p>Khi duyệt lịch của junior, senior kiểm tra: có hai sự kiện đòi nhiều thời gian chồng nhau không; sự kiện có “ăn” doanh thu của nhau không (hai gói ưu đãi lớn cùng tuần thường làm mỗi gói bán kém đi); có tuần nào đội phải làm nội dung mới hoàn toàn trong lúc đang sửa lỗi bản cập nhật lớn không.</p>
<h3>Ví dụ làm mẫu: ngân sách thời gian chơi</h3>
<p>Dữ liệu cho thấy người chơi trung vị chơi 35 phút mỗi ngày, trong đó việc hằng ngày (nhiệm vụ ngày, thu hoạch, trận xếp hạng) đã chiếm 20 phút. Vậy sự kiện chỉ nên đòi khoảng <b>15 phút mỗi ngày</b> nếu muốn người chơi trung vị hoàn thành mà không thấy bị ép.</p>
<table><tr><th>Phương án</th><th>Điểm sự kiện cần</th><th>Điểm mỗi phút chơi</th><th>Tổng phút</th><th>Số ngày</th><th>Phút mỗi ngày</th><th>Đánh giá</th></tr>
<tr><td>A</td><td>1.400</td><td>15</td><td>≈ 93</td><td>7</td><td>≈ 13</td><td>Vừa ngân sách</td></tr>
<tr><td>B</td><td>2.100</td><td>15</td><td>140</td><td>7</td><td>20</td><td>Vượt 5 phút, chỉ người chơi nhiều mới xong</td></tr>
<tr><td>B sửa</td><td>2.100</td><td>15</td><td>140</td><td>10</td><td>14</td><td>Kéo dài sự kiện để vừa ngân sách</td></tr></table>
<p>Senior thường đặt hai mốc: phần thưởng chính đạt được với ngân sách của người chơi trung vị, phần thưởng phụ (thường là trang trí) cho người chơi nhiều hơn. Mục tiêu đo: khoảng 55–65% người tham gia đạt phần thưởng chính. Thấp hơn nhiều là sự kiện quá nặng; gần 100% là quá dễ và phí phần thưởng.</p>
<h3>Chi phí của khung dùng lại</h3>
<p>Giả sử khung “thu thập” lần đầu tốn 15 ngày công lập trình và giao diện, mỗi lần dùng lại tốn 3 ngày công cho dữ liệu, art và kiểm thử. Dùng 8 lần trong năm: 15 + 8 × 3 = 39 ngày công, so với 8 × 15 = 120 ngày công nếu lần nào cũng làm mới. Đây là lý do senior đầu tư vào khung linh hoạt trước khi lên lịch dày.</p>
<div class="case"><b>Case study: nhịp mùa của Fortnite</b><p>Fortnite xây lịch theo mùa: mỗi mùa có battle pass riêng, thử thách mới mở theo tuần, và thỉnh thoảng có sự kiện trực tiếp chỉ diễn ra một lần trong game. Sự kiện kết thúc Chapter 1 năm 2019 là ví dụ nổi tiếng: một hố đen nuốt bản đồ, game gần như không chơi được khoảng hai ngày cho tới khi Chapter 2 ra mắt. Bài học: nhịp đều đặn (thử thách tuần, mùa) giữ thói quen, còn khoảnh khắc lớn hiếm hoi tạo chuyện để cộng đồng bàn tán. Một khoảnh khắc như vậy cần cả đội chuẩn bị nhiều tháng, nên không thể là việc mỗi tuần.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Đo sự kiện chỉ bằng doanh thu trong tuần.</b> Sự kiện nặng có thể bán tốt nhưng làm retention tuần sau giảm; phải xem cả hai.</li>
<li><b>Lịch không chừa chỗ cho sự cố.</b> Bản cập nhật trễ một tuần là chuyện thường; lịch tốt có sự kiện dự phòng dùng nội dung cũ.</li>
<li><b>Sợ bỏ lỡ (FOMO) quá mức.</b> Phần thưởng chỉ có một lần, không bao giờ quay lại, làm người chơi mệt và lo; nhiều game cho phần thưởng cũ quay lại sau một thời gian.</li>
<li><b>Quên múi giờ và người chơi bận.</b> Sự kiện 48 giờ rơi vào ngày làm việc ở một khu vực sẽ thiệt cho người chơi ở đó.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Mỗi sự kiện có một mục tiêu chính và chỉ số đo</li><li>Phút mỗi ngày của người chơi trung vị nằm trong ngân sách</li><li>Có runbook và chính sách đền bù</li><li>Không hai sự kiện nặng hoặc hai gói lớn cùng tuần</li><li>Có post-mortem sau mỗi sự kiện</li></ul>`,
  { q: "Sự kiện cần 1.800 điểm, người chơi kiếm 15 điểm mỗi phút, sự kiện kéo dài 8 ngày, ngân sách là 15 phút mỗi ngày. Nhận xét nào đúng?", o: ["Cần 15 phút mỗi ngày, vừa đủ ngân sách", "Cần 12 phút mỗi ngày, còn dư ngân sách", "Cần 20 phút mỗi ngày, vượt ngân sách", "Cần 18 phút mỗi ngày, hơi vượt ngân sách"], a: 0, e: "1.800 / 15 = 120 phút; 120 / 8 = 15 phút mỗi ngày, đúng bằng ngân sách." });

  D("mo3", `
<h3>Giá cả là thiết kế, không chỉ là con số</h3>
<p>Người chơi không so giá với chi phí làm game; họ so với <b>một mốc trong đầu</b>: giá gói bên cạnh, giá lần trước, giá một ly cà phê. Senior hiểu các cơ chế tâm lý này để làm cửa hàng dễ hiểu và công bằng, và cũng để <b>nhận ra khi nào chính mình đang thao túng</b>. Ranh giới đơn giản: kỹ thuật giúp người chơi hiểu đúng giá trị là được; kỹ thuật làm họ hiểu sai hoặc quyết định trong lúc không tỉnh táo là không được.</p>
<h3>Các khái niệm cần nắm</h3>
<ul>
<li><b>Mốc neo giá (anchoring)</b>: con số đầu tiên người ta thấy ảnh hưởng tới cảm nhận các con số sau. Cách dùng có trách nhiệm: xếp gói từ nhỏ tới lớn, ghi rõ lượng và giá. Không được tạo “giá gốc” giả bị gạch ngang khi giá đó chưa từng được bán; nhiều nước có luật bảo vệ người tiêu dùng cấm việc này.</li>
<li><b>Bậc giá (price points)</b>: cửa hàng ứng dụng chỉ cho chọn giá theo các bậc cố định. Thang gói thường có 5–6 bậc, cách nhau đủ xa để mỗi gói có lý do tồn tại.</li>
<li><b>Cảm nhận giá trị (value perception)</b>: người chơi đánh giá gói qua “được bao nhiêu trên mỗi đồng”. Thưởng thêm theo gói lớn phải thật và tính được.</li>
<li><b>Lần mua đầu tiên</b>: rào cản lớn nhất là chuyển từ “chưa từng trả” sang “đã trả một lần”. Gói khởi đầu hạ rào cản đó bằng giá thấp và giá trị rõ.</li>
<li><b>Giá theo khu vực (regional pricing)</b>: cùng một gói nhưng đặt giá theo sức mua từng nước. Steam có công cụ gợi ý giá theo khu vực cho nhà phát hành.</li>
</ul>
<h3>Ví dụ làm mẫu: thang gói kim cương</h3>
<p>Mốc cơ bản: 5 kim cương cho mỗi 1.000đ ở gói nhỏ nhất.</p>
<table><tr><th>Giá</th><th>Kim cương</th><th>Kim cương / 1.000đ</th><th>Thưởng so với gói nhỏ nhất</th></tr>
<tr><td>20.000đ</td><td>100</td><td>5,0</td><td>0%</td></tr>
<tr><td>50.000đ</td><td>260</td><td>5,2</td><td>+4%</td></tr>
<tr><td>100.000đ</td><td>550</td><td>5,5</td><td>+10%</td></tr>
<tr><td>200.000đ</td><td>1.150</td><td>5,75</td><td>+15%</td></tr>
<tr><td>500.000đ</td><td>3.000</td><td>6,0</td><td>+20%</td></tr>
<tr><td>1.000.000đ</td><td>6.250</td><td>6,25</td><td>+25%</td></tr></table>
<p>Thưởng tăng đều, nhỏ, không nhảy vọt ở gói lớn nhất, để không đẩy người chơi lên gói vượt khả năng chỉ vì “lời hơn”. Vật phẩm nổi bật giá 550 kim cương khớp đúng gói 100.000đ, không để lại số dư lẻ.</p>
<p><b>Gói khởi đầu</b>: 25.000đ, mua một lần, được 300 kim cương và một trang phục. Riêng 300 kim cương theo mốc cơ bản đáng 300 / 5 = 60 nghìn đồng, tức giá trị gấp 60 / 25 = 2,4 lần. Senior cân nhắc hai điều: giá trị phải đủ rõ để người chơi thử, nhưng nếu quá cao, mọi gói sau trông “đắt” và tạo cảm giác hụt hẫng. Vì vậy gói khởi đầu ghi rõ “chỉ một lần cho người mới”, không dùng đồng hồ đếm ngược giả, và không bật lên chặn màn hình nhiều lần.</p>
<h3>Thiết kế có trách nhiệm: những gì senior đòi trong spec</h3>
<ul>
<li>Giá tiền thật hiển thị cạnh tiền ảo ở mọi nơi có nút mua.</li>
<li>Bước xác nhận rõ trước khi trừ tiền; không đặt nút mua ở chỗ dễ bấm nhầm.</li>
<li>Giới hạn chi tiêu và kiểm soát của phụ huynh cho người chưa thành niên.</li>
<li>Không nhắm ưu đãi vào lúc người chơi đang thua liên tục hoặc đang bực.</li>
<li>Vật phẩm ngẫu nhiên: công bố tỉ lệ, có mốc đảm bảo (pity) và hiển thị số lượt còn lại tới mốc. Genshin Impact là ví dụ phổ biến về việc công bố mốc đảm bảo cho banner nhân vật.</li>
</ul>
<div class="case"><b>Case study: Epic Games và FTC năm 2022</b><p>Cuối năm 2022, Ủy ban Thương mại Liên bang Mỹ (FTC) đạt thoả thuận với Epic Games, trong đó Epic trả 245 triệu USD để hoàn tiền cho người chơi Fortnite. FTC cho rằng giao diện khiến người chơi dễ mua nhầm chỉ bằng một nút bấm và trẻ em có thể mua mà phụ huynh không đồng ý. Epic đã thay đổi luồng mua hàng. Bài học cho designer: bố cục nút, bước xác nhận và chính sách hoàn tiền không phải chi tiết UI nhỏ, mà là quyết định có hậu quả pháp lý và niềm tin.</p></div>
<h3>Về quy định vật phẩm ngẫu nhiên (thông tin dễ thay đổi)</h3>
<p>Ngoài các mốc ở phần trên: năm 2022, Hội đồng Nhà nước Hà Lan phán quyết rằng gói thẻ trong game FIFA không vi phạm luật cờ bạc nước này, đảo ngược một khoản phạt trước đó; ESRB ở Mỹ từ năm 2020 có nhãn riêng cho game bán vật phẩm ngẫu nhiên. Đây là lĩnh vực thay đổi liên tục; luôn kiểm tra lại với bộ phận pháp lý trước khi phát hành.</p>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Thưởng gói lớn nhảy vọt</b> (+100% ở gói cao nhất) khiến người chơi chi vượt khả năng.</li>
<li><b>Copy nguyên thang giá USD</b> sang thị trường khác mà không tính sức mua.</li>
<li><b>Gói khởi đầu quá hời</b> làm mọi gói sau trông tệ.</li>
<li><b>Ưu đãi cá nhân hoá</b> dựa trên dấu hiệu người chơi dễ bị tổn thương.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Thưởng theo gói tăng đều và tính được</li><li>Giá vật phẩm khớp bội số gói</li><li>Gói khởi đầu một lần, không đếm ngược giả</li><li>Có bước xác nhận và giới hạn cho trẻ em</li><li>Đã hỏi pháp lý về từng thị trường</li></ul>`,
  { q: "Mốc cơ bản 5 kim cương cho mỗi 1.000đ. Gói khởi đầu 25.000đ cho 300 kim cương. Riêng phần kim cương có giá trị gấp khoảng bao nhiêu lần giá gói?", o: ["Khoảng 1,25 lần giá trả", "Khoảng 3 lần giá trả", "Khoảng 6 lần giá trả", "Khoảng 2,4 lần giá trả"], a: 3, e: "300 kim cương / 5 = 60 nghìn đồng giá trị; 60 / 25 = 2,4 lần." });

  D("lv1", `
<h3>Senior khoá kích thước trước, rồi mới dựng màn</h3>
<p>Ở studio, thay đổi chiều cao nhảy sau khi đã dựng 20 màn nghĩa là kiểm tra lại mọi khe, mọi bậc, mọi bức tường. Vì vậy senior <b>chốt bảng kích thước cùng lập trình viên gameplay và người làm camera trước khi dựng màn thật</b>, rồi coi nó như luật. Họ dựng một <b>màn thử kích thước (metrics gym)</b>: một khu chỉ có khối xám, gồm khe 2–6 m cách nhau 0,5 m, bậc 0,5–2,5 m, cửa, hành lang, vật nấp các cỡ. Mỗi khi thông số nhân vật đổi, chỉ cần chạy lại màn này là biết ngay cái gì bị ảnh hưởng.</p>
<h3>Quy trình blockout ở cấp senior</h3>
<ol>
<li><b>Lưới chuẩn</b>: chọn bước lưới (thường 0,5 m hoặc 1 m) và bắt mọi khối theo lưới, để art dễ thay bằng bộ khối lắp ghép (modular kit) cùng kích thước.</li>
<li><b>Camera trước, trang trí sau</b>: game góc nhìn thứ ba cần trần cao hơn nhiều so với chiều cao nhân vật (thường từ 4 m trở lên) để camera không đâm vào trần ở hành lang.</li>
<li><b>Đo đường chính bằng đồng hồ</b>: chạy thử, bấm giờ từng đoạn, so với nhịp mong muốn.</li>
<li><b>Buổi duyệt blockout</b>: lead xem màn khi chưa có art. Ở giai đoạn này sửa rẻ nhất.</li>
<li><b>Bàn giao cho art</b>: kèm ghi chú những kích thước không được đổi (khe nhảy, độ cao vật nấp, đường nhìn tới điểm mốc).</li>
</ol>
<p>Khi duyệt blockout của junior, senior đi bộ trong màn và tìm: khe nằm trong vùng mơ hồ, bậc cao đúng ngưỡng nhảy, chỗ camera bị kẹt, đường chính không có điểm mốc, và khối không bắt lưới.</p>
<h3>Ví dụ làm mẫu: tính quãng nhảy từ thông số vật lý</h3>
<p>Lập trình viên cho biết: vận tốc bật nhảy 7 m/giây, trọng lực 20 m/giây² (game thường dùng trọng lực mạnh hơn thực tế để nhảy dứt khoát), tốc độ chạy 6 m/giây.</p>
<ul>
<li>Nhảy cao tối đa = v² / (2g) = 49 / 40 ≈ 1,2 m.</li>
<li>Thời gian trên không khi rơi về cùng độ cao = 2v / g = 14 / 20 = 0,7 giây.</li>
<li>Nhảy xa trên mặt phẳng = 6 × 0,7 = 4,2 m.</li>
</ul>
<p>Nhảy lên hoặc xuống bậc làm quãng nhảy thay đổi. Độ cao theo thời gian: y = 7t − 10t².</p>
<table><tr><th>Tình huống</th><th>Phương trình</th><th>Thời gian chạm</th><th>Quãng xa tối đa</th><th>Khe an toàn (thiết kế)</th></tr>
<tr><td>Mặt phẳng</td><td>7t − 10t² = 0</td><td>0,7 giây</td><td>4,2 m</td><td>≤ 3,5 m</td></tr>
<tr><td>Lên bậc cao 1 m</td><td>7t − 10t² = 1</td><td>0,5 giây</td><td>3,0 m</td><td>≤ 2,5 m</td></tr>
<tr><td>Xuống bậc thấp 2 m</td><td>7t − 10t² = −2</td><td>≈ 0,92 giây</td><td>≈ 5,5 m</td><td>≤ 4,5 m</td></tr></table>
<p>Với bậc cao 1 m: 10t² − 7t + 1 = 0 cho t = 0,2 hoặc 0,5; nhân vật chạm mép trên đường rơi xuống, tức t = 0,5 giây, quãng xa 3 m. Nhiều junior lấy con số 4 m trong bảng rồi đặt khe 3,5 m lên một bậc 1 m, và người chơi không bao giờ qua được. Khe “không qua được” nên rộng hơn hẳn mức tối đa (ví dụ từ 5,5 m trên mặt phẳng) để người chơi không thử mãi.</p>
<p>Nếu game có <b>thời gian ân hạn (coyote time)</b>, cho phép nhảy thêm 0,1 giây sau khi rời mép, nhân vật có thể bật nhảy muộn hơn tối đa 6 × 0,1 = 0,6 m. Đó là vùng tha thứ, không nên tính vào khe thiết kế.</p>
<div class="case"><b>Case study: màu dẫn đường đi từ blockout vào art thật</b><p>Nhiều game hành động góc nhìn thứ ba như Uncharted hay Tomb Raider (các bản gần đây) đánh dấu mép leo được bằng màu sáng, thường là vàng hoặc trắng. Năm 2023, “sơn vàng” trở thành chủ đề tranh luận trong cộng đồng: có người thấy nó phá cảm giác thế giới thật, có người cần nó để không bị lạc. Mirror's Edge (2008) chọn cách khác: tô đỏ những vật thể nằm trên đường chạy, biến màu dẫn đường thành phong cách hình ảnh của cả game. Bài học: màu quy ước trong blockout là một quyết định thiết kế cần chốt sớm cùng art, không phải để art tự xử lý cuối dự án.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Dùng một con số nhảy xa cho mọi tình huống</b>, quên nhảy lên bậc ngắn hơn nhiều.</li>
<li><b>Không cập nhật màn thử kích thước</b> khi lập trình viên chỉnh vật lý.</li>
<li><b>Thiết kế theo bàn phím chuột</b> rồi thử bằng tay cầm: tay cầm khó nhắm và di chuyển chính xác hơn, khe sát ngưỡng trở nên quá khó.</li>
<li><b>Bỏ qua camera</b>: màn đúng kích thước nhân vật nhưng camera bị tường che.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Có màn thử kích thước, cập nhật theo thông số mới</li><li>Khe an toàn tính riêng cho mặt phẳng, lên bậc, xuống bậc</li><li>Mọi khối bắt lưới chuẩn</li><li>Trần và hành lang đủ chỗ cho camera</li><li>Ghi chú kích thước không được đổi khi bàn giao cho art</li></ul>`,
  { q: "Vận tốc bật nhảy 7 m/giây, trọng lực 20 m/giây², chạy 6 m/giây. Nhân vật nhảy lên một bậc cao 1 m thì khe xa tối đa khoảng bao nhiêu?", o: ["Khoảng 2 m tính từ mép", "Khoảng 3 m tính từ mép", "Khoảng 4,2 m tính từ mép", "Khoảng 5,5 m tính từ mép"], a: 1, e: "7t − 10t² = 1 cho t = 0,5 giây trên đường rơi xuống; 6 × 0,5 = 3 m. 4,2 m là quãng trên mặt phẳng, 5,5 m là khi nhảy xuống bậc 2 m." });

  D("lv2", `
<h3>Dẫn đường ở mức senior: nhiều tín hiệu cùng chỉ một hướng</h3>
<p>Junior thường dẫn đường bằng một thứ: một ngọn đèn, một mũi tên. Senior dùng <b>tín hiệu chồng nhau</b> để người chơi không bị lạc dù bỏ lỡ một tín hiệu: hình khối (lối đi rộng hơn, đường dẫn hướng), ánh sáng (chỗ sáng hút mắt), chuyển động (chim bay, cờ bay), âm thanh (tiếng nước, tiếng nhạc), và điểm mốc ở xa. Disney gọi điểm mốc lớn ở cuối tầm nhìn kéo khách đi tới là <b>“weenie”</b>, ví dụ toà lâu đài ở cuối phố chính công viên; designer màn chơi mượn ý này rất nhiều.</p>
<p>Senior cũng dùng thuyết <b>“tầm nhìn và chỗ trú” (prospect – refuge)</b> của nhà địa lý Jay Appleton (sách <i>The Experience of Landscape</i>, 1975): con người thích chỗ vừa nhìn được xa vừa có chỗ ẩn. Đứng trên một gờ đá có mái che nhìn xuống thung lũng là cảm giác an toàn; đứng giữa bãi trống bị nhìn từ mọi hướng là cảm giác bất an. Game kinh dị và game hành động dùng hai cảm giác này theo hai cách ngược nhau.</p>
<h3>Quy trình</h3>
<ol>
<li><b>Bảng nhịp (beat chart)</b>: liệt kê từng đoạn của màn với cảm xúc mục tiêu, độ khó, thời gian dự kiến, cơ chế mới.</li>
<li><b>Đánh dấu điểm ra quyết định</b>: mỗi ngã rẽ ghi rõ đường chính, đường phụ và ít nhất hai tín hiệu cho đường chính.</li>
<li><b>Playtest với người chưa từng chơi</b>, không nói gì, ghi lại: số lần đi sai hướng, thời gian đứng nhìn quanh ở mỗi ngã rẽ, chỗ quay đầu.</li>
<li><b>Sửa bằng tín hiệu nhẹ nhất có hiệu quả</b>: thử ánh sáng và hình khối trước, mũi tên và chữ sau cùng.</li>
</ol>
<p>Khi duyệt màn của junior, senior hỏi: “Đứng ở ngã rẽ này, trong 3 giây người chơi có biết đi đâu không?” và “Đường tắt này tiết kiệm được bao nhiêu thời gian, có đáng để người chơi cảm thấy vui không?”.</p>
<h3>Ví dụ làm mẫu: đường tắt đáng giá bao nhiêu</h3>
<p>Từ điểm hồi sinh tới cửa trùm: đường vòng 540 m, tốc độ 6 m/giây là 90 giây đi bộ, thêm khoảng 60 giây đánh 3 phòng quái, tổng 150 giây. Sau khi mở đường tắt (thang máy ngắn 24 m), quãng đường còn 24 / 6 = 4 giây.</p>
<table><tr><th></th><th>Không đường tắt</th><th>Có đường tắt</th></tr>
<tr><td>Mỗi lần quay lại đánh trùm</td><td>150 giây</td><td>4 giây</td></tr>
<tr><td>8 lần thử</td><td>1.200 giây (20 phút)</td><td>32 giây</td></tr>
<tr><td>Tiết kiệm</td><td colspan="2">146 × 8 = 1.168 giây ≈ 19,5 phút</td></tr></table>
<p>Hai mươi phút chạy lại là quá nhiều cho một trùm khó, nên đường tắt nên mở <b>trước</b> cửa trùm. Nhưng nếu đường tắt mở quá sớm, người chơi bỏ qua cả khu vực. Một con số senior hay theo dõi là <b>tỉ lệ đi lại</b>: tổng quãng đường người chơi thực sự đi chia cho quãng đường chính. Tỉ lệ khoảng 1,3–1,6 thường cho cảm giác khám phá; trên 2,5 thường là lạc hoặc phải đi lại quá nhiều (đây là con số kinh nghiệm để bắt đầu, mỗi game tự hiệu chỉnh).</p>
<div class="case"><b>Case study: Dark Souls (2011) và thế giới móc nối</b><p>Phần đầu Dark Souls nổi tiếng vì các khu vực nối với nhau bằng đường tắt mở ngược: sau khi vượt Undead Burg và Undead Parish, người chơi đi thang máy và bất ngờ về đúng Firelink Shrine, khu trung tâm ban đầu. Khoảnh khắc đó vừa là đường tắt giảm thời gian chạy lại, vừa là “hé lộ” về cấu trúc thế giới: người chơi nhận ra mình đã đi một vòng lớn. Bài học: đường tắt tốt phục vụ cả hai mục đích, giảm sự phiền và tạo hiểu biết về không gian.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Điểm mốc chỉ nhìn thấy từ một góc.</b> Điểm mốc cần nhìn thấy từ nhiều nơi trong khu vực, nếu không nó chỉ là trang trí.</li>
<li><b>Dùng ánh sáng dẫn đường rồi đặt đồ trang trí sáng ở chỗ khác</b>, làm tín hiệu bị loãng.</li>
<li><b>Hé lộ mà không có gì để nhìn.</b> Không gian lớn phải cho thấy mục tiêu hoặc điều mới, không chỉ rộng.</li>
<li><b>Đường tắt mở từ phía sai</b>: người chơi thấy cửa từ phía không mở được nhưng không hiểu sẽ mở từ đâu.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Mỗi ngã rẽ có ít nhất hai tín hiệu cho đường chính</li><li>Điểm mốc nhìn thấy từ nhiều vị trí</li><li>Tính thời gian tiết kiệm của từng đường tắt</li><li>Đo tỉ lệ đi lại trong playtest</li><li>Bảng nhịp có cảm xúc mục tiêu cho từng đoạn</li></ul>`,
  { q: "Chạy lại tới trùm mất 120 giây, đường tắt rút còn 10 giây. Người chơi thua trùm 6 lần. Đường tắt tiết kiệm tổng cộng bao nhiêu?", o: ["Khoảng 6 phút chạy lại", "Khoảng 12 phút chạy lại", "Khoảng 11 phút chạy lại", "Khoảng 19,5 phút chạy lại"], a: 2, e: "(120 − 10) × 6 = 660 giây = 11 phút. 12 phút là quên trừ 10 giây của đường tắt." });

  D("lv3", `
<h3>Senior cân bằng bản đồ bằng số đo, không bằng cảm giác</h3>
<p>Junior nhìn bản đồ từ trên xuống và thấy “có vẻ cân”. Senior biết bản đồ chỉ cân khi <b>thời gian, đường nhìn và dữ liệu trận đấu</b> nói vậy. Ba loại số đo họ luôn có:</p>
<ul>
<li><b>Bảng thời gian</b>: từ điểm hồi sinh mỗi bên tới từng khu tranh chấp, và thời gian chuyển khu (rotation) giữa các khu.</li>
<li><b>Bảng đường nhìn (sightline)</b>: mọi đường nhìn dài hơn tầm hiệu quả của vũ khí phổ biến, kèm chỗ có vật cản cắt ngang.</li>
<li><b>Dữ liệu trận</b>: tỉ lệ thắng theo bên, bản đồ nhiệt (heatmap) nơi chết và nơi giết, vị trí giao tranh đầu tiên.</li>
</ul>
<h3>Quy trình</h3>
<ol>
<li><b>Sơ đồ giấy và bảng thời gian mục tiêu</b>: quyết định trước bên nào tới khu nào trước, và trước bao nhiêu giây.</li>
<li><b>Blockout và đo</b>: chạy từng tuyến, bấm giờ, chỉnh độ dài hành lang cho khớp bảng.</li>
<li><b>Playtest nội bộ nhiều vòng</b>: đổi bên giữa các ván để tách kỹ năng người chơi khỏi lợi thế bản đồ.</li>
<li><b>Thu dữ liệu</b> từ đủ nhiều trận trước khi kết luận (xem ví dụ dưới).</li>
<li><b>Điểm hồi sinh an toàn</b>: kiểm tra không có đường nhìn từ khu của đối thủ vào điểm hồi sinh, để người chơi không bị bắn ngay khi vừa xuất hiện.</li>
</ol>
<p>Khi duyệt bản đồ của junior, senior mở bảng đường nhìn đầu tiên: một hành lang thẳng 55 m không có vật cản trong game mà súng trường hiệu quả tới 40 m, súng tiểu liên 15 m, nghĩa là chỉ súng bắn tỉa có cơ hội ở đó. Cách sửa phổ biến là đặt vật nấp hoặc khúc gãy khoảng mỗi 20 m, chia đường nhìn thành các đoạn phù hợp nhiều loại vũ khí.</p>
<h3>Ví dụ làm mẫu: tỉ lệ thắng 58% có phải lệch thật không?</h3>
<p>Sau 400 trận, bên Tấn công thắng 232 trận, tức 58%. Nếu bản đồ cân bằng hoàn toàn (50%), độ dao động ngẫu nhiên của tỉ lệ thắng được đo bằng <b>sai số chuẩn</b> = √(0,5 × 0,5 / 400) = √0,000625 = 0,025, tức 2,5 điểm phần trăm.</p>
<table><tr><th>Số trận</th><th>Sai số chuẩn</th><th>Khoảng dao động thường gặp (± 2 sai số chuẩn)</th><th>58% có vượt khoảng không?</th></tr>
<tr><td>40</td><td>≈ 7,9%</td><td>≈ 34% – 66%</td><td>Không, chưa kết luận được</td></tr>
<tr><td>400</td><td>2,5%</td><td>45% – 55%</td><td>Có, lệch thật</td></tr>
<tr><td>4.000</td><td>≈ 0,8%</td><td>≈ 48,4% – 51,6%</td><td>Có, rất chắc chắn</td></tr></table>
<p>Với 400 trận, 58% cách 50% đúng 8 / 2,5 = 3,2 sai số chuẩn, gần như chắc chắn không phải do may rủi. Nhưng với 40 trận, cùng tỉ lệ đó vẫn nằm trong dao động bình thường. Senior không sửa bản đồ sau một buổi playtest 10 trận; họ ghi nhận cảm giác, rồi chờ đủ dữ liệu. Khi sửa, họ đổi một thứ mỗi lần (ví dụ kéo dài đường của bên Tấn công thêm 1 giây) để biết thay đổi nào có tác dụng.</p>
<div class="case"><b>Case study: Dust2 trong Counter-Strike</b><p>Dust2 là một trong những bản đồ được phân tích nhiều nhất trong game bắn súng. Bố cục ba tuyến rõ ràng (Long A, giữa và đường hầm sang B) cho mỗi bên các lựa chọn dễ đọc. Thời gian di chuyển được sắp đặt để hai bên gặp nhau ở những điểm quen thuộc như cửa Long hay khu giữa, tạo ra các tình huống đấu súng mở đầu mà người chơi có thể học và dự đoán. Bản đồ này cũng được chỉnh sửa và làm lại qua nhiều phiên bản, cho thấy ngay cả bản đồ kinh điển cũng được cân bằng liên tục dựa trên cách người chơi thật sử dụng nó.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Kết luận từ quá ít trận</b> hoặc từ một nhóm người chơi kỹ năng không đều.</li>
<li><b>Sửa nhiều thứ cùng lúc</b>, không biết thay đổi nào làm tỉ lệ thắng thay đổi.</li>
<li><b>Chỉ đo thời gian từ hồi sinh</b>, quên thời gian chuyển khu: bên phòng thủ chuyển giữa hai khu nhanh hơn bên tấn công quá nhiều thì mọi đòn nghi binh đều vô dụng.</li>
<li><b>Chỗ cao không có cái giá</b>: vị trí trên cao vừa nhìn rộng vừa an toàn sẽ trở thành chỗ ai cũng phải chiếm.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Có bảng thời gian hồi sinh và chuyển khu cho cả hai bên</li><li>Mọi đường nhìn dài có vật cản cắt ngang</li><li>Điểm hồi sinh không bị nhìn thấy từ khu đối thủ</li><li>Kết luận cân bằng dựa trên đủ số trận</li><li>Mỗi lần chỉnh chỉ đổi một yếu tố</li></ul>`,
  { q: "Sau 100 trận, một bên thắng 56%. Sai số chuẩn khi bản đồ cân bằng là √(0,25 / 100) = 5%. Kết luận nào hợp lý?", o: ["Chưa kết luận được, cần thêm trận", "Lệch rõ, nên sửa bản đồ ngay", "Bên thua chơi kém hơn, cứ giữ nguyên", "Lệch đúng 6%, giảm bên thắng 6%"], a: 0, e: "56% chỉ cách 50% khoảng 1,2 sai số chuẩn, vẫn trong dao động bình thường. Cần thêm dữ liệu trước khi sửa." });

  D("en1", `
<h3>Senior thiết kế kẻ địch như một câu hỏi đặt cho người chơi</h3>
<p>Với senior, mỗi kẻ địch là <b>một câu hỏi</b>: “Bạn có biết né đòn đánh tầm xa không?”, “Bạn có biết ưu tiên mục tiêu không?”, “Bạn có giữ được khoảng cách không?”. Tài liệu kẻ địch của họ vì vậy luôn có: vai trò, câu hỏi nó đặt ra, cách người chơi trả lời (phản đòn), thời gian báo hiệu đòn đánh, bán kính đe doạ, và <b>chi phí sản xuất</b> (bao nhiêu animation, âm thanh, hiệu ứng). Một kẻ địch cần 40 animation phải xứng đáng với chi phí đó; nhiều khi một biến thể (đổi màu, đổi một hành vi) của kẻ địch cũ cho cùng giá trị với chi phí bằng một phần nhỏ.</p>
<h3>Quy trình</h3>
<ol>
<li><b>Ma trận vai trò – động từ người chơi</b>: hàng là kẻ địch, cột là các động từ (né, đỡ, bắn, lướt, dùng kỹ năng). Mỗi kẻ địch nên làm nổi bật ít nhất một động từ.</li>
<li><b>Thang giới thiệu</b>: giới thiệu kẻ địch mới một mình ở nơi an toàn, sau đó ghép với kẻ địch quen, cuối cùng là biến tấu (môi trường khác, số lượng nhiều hơn).</li>
<li><b>Hiệu chỉnh điểm ngân sách bằng số đo</b>, không chỉ bằng cảm giác (xem ví dụ).</li>
<li><b>Kiểm tra tổ hợp</b>: điểm cộng dồn không tính được sự cộng hưởng giữa các vai trò, nên tổ hợp mới phải được chơi thử.</li>
</ol>
<p>Khi duyệt bộ kẻ địch của junior, senior hỏi: “Hai kẻ địch này đặt cùng một câu hỏi phải không? Nếu đúng thì bỏ một con”, và “Điểm ngân sách này lấy từ đâu?”.</p>
<h3>Ví dụ làm mẫu: đo điểm đe doạ thay vì đoán</h3>
<p>Người chơi gây 50 sát thương mỗi giây. Ta đo <b>sát thương kỳ vọng</b> mỗi kẻ địch gây ra trước khi chết = sát thương mỗi giây của kẻ địch × thời gian nó còn đe doạ × tỉ lệ trúng. Lấy lính thường làm mốc 1 điểm.</p>
<table><tr><th>Kẻ địch</th><th>Máu</th><th>Thời gian đe doạ</th><th>Sát thương/giây</th><th>Tỉ lệ trúng</th><th>Sát thương kỳ vọng</th><th>Điểm đo</th><th>Điểm trên giấy</th></tr>
<tr><td>Lính</td><td>100</td><td>2 giây</td><td>8</td><td>50%</td><td>8</td><td>1</td><td>1</td></tr>
<tr><td>Tầm xa</td><td>150</td><td>5 giây (3 giây giết + 2 giây tiếp cận)</td><td>6</td><td>60%</td><td>18</td><td>2,25</td><td>2</td></tr>
<tr><td>Tank</td><td>600</td><td>12 giây</td><td>10</td><td>25%</td><td>30</td><td>3,75</td><td>3</td></tr>
<tr><td>Tinh nhuệ</td><td>1.000</td><td>20 giây</td><td>15</td><td>25%</td><td>75</td><td>≈ 9,4</td><td>6</td></tr></table>
<p>Tinh nhuệ trên giấy chỉ 6 điểm nhưng đo được gần 9,4: mọi trận có tinh nhuệ đang khó hơn dự tính. Senior chọn một trong hai: tăng điểm lên 9, hoặc giảm sức mạnh (ví dụ hạ máu xuống 700 thì thời gian đe doạ còn 14 giây, sát thương kỳ vọng 15 × 14 × 0,25 = 52,5, khoảng 6,6 điểm).</p>
<p><b>Cộng hưởng</b>: khi tank đứng chắn, người chơi mất thêm 4 giây mới tới được kẻ địch tầm xa. Thời gian đe doạ của tầm xa thành 9 giây: 6 × 9 × 0,6 = 32,4, khoảng 4 điểm thay vì 2. Tổ hợp “tank + 2 tầm xa” trên giấy là 3 + 2 + 2 = 7 điểm, đo được khoảng 3,75 + 4,05 × 2 = 11,85. Đây là lý do tổ hợp mới luôn phải chơi thử.</p>
<div class="case"><b>Case study: bộ kẻ địch Covenant trong Halo: Combat Evolved (2001)</b><p>Halo có một bộ kẻ địch nhỏ nhưng mỗi loại đặt một câu hỏi khác: Grunt yếu, đông, hoảng loạn bỏ chạy khi chỉ huy bị hạ; Jackal cầm khiên năng lượng, buộc người chơi nhắm vào khe hở hoặc ném lựu đạn; Elite có khiên hồi phục, né tránh, là đối thủ ngang tầm; Hunter đi theo cặp, rất trâu, chỉ yếu ở vài điểm lộ ra ở lưng và thân, buộc người chơi đánh vòng. Việc ghép các loại này với nhau (Elite chỉ huy nhóm Grunt) tạo ra rất nhiều tình huống từ ít kẻ địch. Đây là ví dụ thường được nhắc khi bàn về thiết kế bộ kẻ địch theo vai trò.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Tin vào điểm cộng dồn</b> mà không chơi thử tổ hợp.</li>
<li><b>Hai kẻ địch cùng một câu hỏi</b>, khác nhau chỉ ở ngoại hình.</li>
<li><b>Không tính sức mạnh người chơi tăng lên</b>: ngân sách giữ nguyên trong khi người chơi đã mạnh gấp đôi làm cuối game dễ hơn đầu game.</li>
<li><b>Thêm kẻ địch mới thay vì biến tấu</b>, làm phình chi phí animation.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Mỗi kẻ địch ghi rõ câu hỏi nó đặt ra và cách trả lời</li><li>Điểm ngân sách có số đo đi kèm</li><li>Tổ hợp mới đã được chơi thử</li><li>Có thang giới thiệu cho từng kẻ địch mới</li><li>Ghi chi phí sản xuất trước khi duyệt kẻ địch mới</li></ul>`,
  { q: "Kẻ địch tầm xa gây 6 sát thương/giây, trúng 60%. Có tank chắn đường nên nó đe doạ được 9 giây. Lính thường là 8 sát thương kỳ vọng = 1 điểm. Điểm đo của tầm xa khoảng bao nhiêu?", o: ["Khoảng 2 điểm ngân sách", "Khoảng 3 điểm ngân sách", "Khoảng 6,75 điểm ngân sách", "Khoảng 4 điểm ngân sách"], a: 3, e: "6 × 9 × 0,6 = 32,4 sát thương kỳ vọng; 32,4 / 8 ≈ 4,05, khoảng 4 điểm, gấp đôi điểm trên giấy." });

  D("en2", `
<h3>Senior làm AI để người chơi đọc được, không để nó thắng</h3>
<p>AI trong game hành động không thua người chơi vì “ngu”; nó được thiết kế để <b>thua một cách đẹp</b>. Senior đặt mục tiêu theo thứ tự: người chơi hiểu kẻ địch đang nghĩ gì → người chơi có thời gian phản ứng → kẻ địch có vẻ thông minh → kẻ địch thực sự thông minh. Phần lớn công sức dồn vào ba mục đầu: báo hiệu đòn đánh, thanh nhận biết (awareness), câu nói thông báo hành động (bark), và giới hạn số kẻ địch cùng tấn công.</p>
<h3>Quy trình làm việc với lập trình viên AI</h3>
<ol>
<li><b>Bảng tham số cảm nhận</b>: góc nhìn, tầm nhìn, bán kính nghe theo loại âm thanh, hệ số ánh sáng, hệ số tư thế (đứng, ngồi).</li>
<li><b>Bảng thời gian báo hiệu</b>: mỗi đòn đánh có thời gian chuẩn bị (thường 0,4–0,8 giây cho đòn cận chiến thường, lâu hơn cho đòn nặng) và tín hiệu hình ảnh, âm thanh.</li>
<li><b>Công cụ gỡ lỗi trực quan</b>: yêu cầu hiển thị nón tầm nhìn, thanh nhận biết, trạng thái hiện tại trên đầu kẻ địch. Không có công cụ này thì designer không chỉnh được AI.</li>
<li><b>Kiểm thử theo tình huống</b>: viết 10–20 tình huống (người chơi núp sau cột, chạy vòng, đứng trên cao) và mong đợi hành vi của AI cho mỗi tình huống.</li>
</ol>
<p>Ngoài behavior tree, senior biết thêm hai cách tổ chức: <b>utility AI</b> (chấm điểm từng hành động theo hoàn cảnh rồi chọn điểm cao nhất) và <b>lập kế hoạch theo mục tiêu (GOAP)</b>, trong đó AI tự ghép chuỗi hành động để đạt mục tiêu. Mỗi cách có đánh đổi: càng tự do, AI càng khó đoán với cả designer.</p>
<h3>Ví dụ làm mẫu: thanh nhận biết của lính canh</h3>
<p>Thanh nhận biết chạy từ 0 tới 100. Mỗi giây người chơi ở trong nón nhìn, thanh tăng:</p>
<pre>tốc độ tăng = 120 × (1 − khoảng cách / 20) × hệ số ánh sáng × hệ số tư thế</pre>
<p>Tầm nhìn tối đa 20 m. Ánh sáng: sáng 1, tối 0,4. Tư thế: đứng 1, ngồi 0,5. Từ 50 trở lên lính “nghi ngờ” và đi kiểm tra; tới 100 là “phát hiện”. Ra khỏi tầm nhìn thì thanh giảm 10 mỗi giây.</p>
<table><tr><th>Tình huống</th><th>Tốc độ tăng</th><th>Tới 50 (nghi ngờ)</th><th>Tới 100 (phát hiện)</th></tr>
<tr><td>10 m, sáng, đứng</td><td>120 × 0,5 × 1 × 1 = 60/giây</td><td>≈ 0,83 giây</td><td>≈ 1,67 giây</td></tr>
<tr><td>10 m, sáng, ngồi</td><td>120 × 0,5 × 1 × 0,5 = 30/giây</td><td>≈ 1,67 giây</td><td>≈ 3,33 giây</td></tr>
<tr><td>10 m, tối, ngồi</td><td>120 × 0,5 × 0,4 × 0,5 = 12/giây</td><td>≈ 4,17 giây</td><td>≈ 8,33 giây</td></tr>
<tr><td>15 m, tối, ngồi</td><td>120 × 0,25 × 0,4 × 0,5 = 6/giây</td><td>≈ 8,33 giây</td><td>≈ 16,7 giây</td></tr></table>
<p>Bảng này cho designer nói chuyện bằng con số: “Người chơi đứng ngoài sáng ở 10 m phải bị phát hiện dưới 2 giây; ngồi trong tối ở 15 m gần như an toàn”. Nếu playtest cho thấy người chơi thấy lính “mù”, chỉ cần chỉnh hệ số 120 hoặc hệ số ánh sáng, không cần viết lại hành vi.</p>
<div class="case"><b>Case study: AI của F.E.A.R. (2005)</b><p>Lính trong F.E.A.R. thường được khen là thông minh: đánh vòng, ném lựu đạn đuổi người chơi ra khỏi chỗ nấp, phối hợp với nhau. Jeff Orkin, người làm AI của game, đã trình bày tại GDC 2006 trong bài “Three States and a Plan: The AI of F.E.A.R.” cách hệ thống dùng lập kế hoạch theo mục tiêu thay cho một state machine lớn. Một phần quan trọng của cảm giác “thông minh” đến từ việc lính hô to điều chúng đang làm, như báo đang đánh vòng hay gọi chi viện: người chơi nghe được ý định, nên đọc được và tin rằng AI đang suy nghĩ. Bài học: làm cho suy nghĩ của AI hiện ra trước người chơi thường đáng giá hơn làm AI suy nghĩ phức tạp hơn.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>AI quá giỏi</b>: bắn trúng ngay phát đầu ở xa, phản ứng tức thì. Người chơi thấy bị ăn gian, không thấy thử thách.</li>
<li><b>AI “ăn gian” mà lộ</b>: biết vị trí người chơi xuyên tường. Đôi khi cần, nhưng không được để người chơi nhận ra.</li>
<li><b>Không có trạng thái trung gian</b> giữa “không biết” và “phát hiện”, làm trò chơi lén lút trở nên bất công.</li>
<li><b>Chỉnh AI không có công cụ gỡ lỗi trực quan</b>, đoán mò nguyên nhân hành vi lạ.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Có bảng tham số cảm nhận và thời gian báo hiệu</li><li>Thanh nhận biết có ngưỡng nghi ngờ và phát hiện</li><li>Kẻ địch thông báo hành động quan trọng bằng âm thanh hoặc hình ảnh</li><li>Giới hạn số kẻ địch tấn công cùng lúc</li><li>Có công cụ hiển thị trạng thái AI khi chơi thử</li></ul>`,
  { q: "Theo công thức trong bài, người chơi ngồi ở chỗ sáng, cách lính 10 m. Sau bao lâu thì lính bắt đầu nghi ngờ (thanh đạt 50)?", o: ["Khoảng 0,83 giây", "Khoảng 1,67 giây", "Khoảng 3,33 giây", "Khoảng 10 giây trở lên"], a: 1, e: "120 × (1 − 10/20) × 1 × 0,5 = 30 mỗi giây; 50 / 30 ≈ 1,67 giây. 3,33 giây là thời gian tới mức phát hiện." });

  D("en3", `
<h3>Senior dàn dựng trận như đạo diễn: viết tay khung, để hệ thống lấp chỗ trống</h3>
<p>Có hai cực: trận viết tay hoàn toàn (mỗi đợt, mỗi điểm xuất hiện đều cố định) và trận do hệ thống tự sinh. Senior hiếm khi chọn một cực. Họ viết tay các <b>khoảnh khắc chính</b> (lần đầu gặp tinh nhuệ, cao trào ở cổng thành), rồi để một hệ thống đạo diễn điều chỉnh <b>phần giữa</b> theo tình trạng người chơi. Việc của designer là viết luật cho hệ thống đó bằng những con số đo được, đặt giới hạn để nó không làm điều phá trải nghiệm, và xem dữ liệu sau playtest.</p>
<h3>Quy trình</h3>
<ol>
<li><b>Vẽ đường cong cường độ mong muốn</b> cho cả màn, không chỉ một trận: các đỉnh phải có thung lũng xen giữa.</li>
<li><b>Định nghĩa “cường độ” bằng số đo</b>: sát thương nhận, số kẻ địch trong bán kính gần, số lần bị hạ gục, đạn còn lại.</li>
<li><b>Viết luật đạo diễn</b> và các giới hạn cứng: không sinh kẻ địch trong tầm nhìn, không gần hơn 25 m, không sinh sau lưng ở lối vừa dọn sạch.</li>
<li><b>Ghi log cường độ</b> mỗi playtest, vẽ đường thực tế chồng lên đường mong muốn để so.</li>
<li><b>Kiểm thử trường hợp xấu</b>: người chơi đứng yên ở góc, người chơi chạy thẳng qua, người chơi rất giỏi và rất kém.</li>
</ol>
<p>Khi duyệt bản dàn dựng của junior, senior tìm ba thứ: đường cong không có thung lũng (người chơi kiệt sức), luật đạo diễn dựa vào thứ không đo được (“khi người chơi chán”), và điểm xuất hiện có thể lộ trước mắt người chơi.</p>
<h3>Ví dụ làm mẫu: chạy tay một đạo diễn đơn giản</h3>
<p>Luật: cường độ (0–100) tăng 0,5 cho mỗi điểm máu mất và 5 cho mỗi kẻ địch bị hạ trong bán kính 5 m. Khi không có kẻ địch gần, cường độ giảm 4 mỗi giây. Chạm 70 thì đạo diễn giữ đỉnh 5 giây, rồi sang <b>nghỉ</b>: không sinh đợt mới cho tới khi cường độ dưới 20 <b>và</b> đã nghỉ ít nhất 20 giây.</p>
<table><tr><th>Thời điểm</th><th>Diễn biến</th><th>Thay đổi</th><th>Cường độ</th></tr>
<tr><td>0–20 giây</td><td>Mất 40 máu, hạ 6 kẻ địch ở gần</td><td>+20 +30</td><td>50</td></tr>
<tr><td>20–30 giây</td><td>Mất 30 máu, hạ 2 kẻ địch ở gần</td><td>+15 +10</td><td>75: chạm đỉnh</td></tr>
<tr><td>30–35 giây</td><td>Giữ đỉnh, không sinh thêm</td><td>—</td><td>≈ 75</td></tr>
<tr><td>35 giây trở đi</td><td>Nghỉ, giảm 4 mỗi giây</td><td>(75 − 20) / 4 ≈ 13,75 giây</td><td>Dưới 20 lúc ≈ 48,75 giây</td></tr>
<tr><td>55 giây</td><td>Đủ 20 giây nghỉ</td><td>—</td><td>Mở lại đợt mới</td></tr></table>
<p>Thời gian nghỉ là giá trị lớn hơn trong hai điều kiện: 13,75 giây theo cường độ và 20 giây tối thiểu, nên đợt mới mở ở giây 55. Giới hạn tối thiểu này đảm bảo người chơi giỏi (cường độ giảm nhanh) vẫn có khoảng thở để nhặt đồ và nhìn quanh.</p>
<div class="case"><b>Case study: AI Director của Left 4 Dead (2008)</b><p>Michael Booth của Valve đã trình bày hệ thống này trong bài nói “The AI Systems of Left 4 Dead” (hội nghị AIIDE 2009). Đạo diễn theo dõi cường độ cảm xúc của từng người sống sót dựa trên sát thương nhận, bị hạ gục và kẻ địch chết gần họ; cường độ giảm dần theo thời gian. Nó chạy theo các pha: tăng dần, giữ đỉnh, đỉnh giảm, và nghỉ, trong đó pha nghỉ hạn chế sinh mối đe doạ lớn cho tới khi nhóm hồi lại. Đạo diễn cũng quyết định vị trí sinh kẻ địch ngoài tầm nhìn của người chơi và phân bố vật phẩm. Kết quả là cùng một bản đồ cho mỗi lượt chơi một nhịp khác nhau, điều giúp game có giá trị chơi lại cao.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Đạo diễn quá lộ</b>: cứ người chơi yếu đi là đồ hồi máu xuất hiện ngay, người chơi học cách lợi dụng.</li>
<li><b>Không có giới hạn tối thiểu cho pha nghỉ</b>, người chơi giỏi bị dội đợt liên tục.</li>
<li><b>Chỉ đo cường độ của người chơi khá nhất</b> trong game nhiều người, bỏ quên người đang gặp khó.</li>
<li><b>Để đạo diễn kiểm soát cả khoảnh khắc viết tay</b>, làm cao trào chính lúc có lúc không.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Cường độ định nghĩa bằng số đo được</li><li>Có giới hạn cứng cho vị trí sinh kẻ địch</li><li>Pha nghỉ có thời gian tối thiểu</li><li>Khoảnh khắc chính viết tay, không phụ thuộc đạo diễn</li><li>So đường cong thực tế với đường mong muốn sau mỗi playtest</li></ul>`,
  { q: "Cường độ đạt đỉnh 80 rồi sang pha nghỉ, giảm 5 mỗi giây. Đợt mới mở khi cường độ dưới 20 và đã nghỉ ít nhất 10 giây. Pha nghỉ kéo dài bao lâu?", o: ["10 giây, theo mức tối thiểu", "16 giây, tính từ 100 xuống 20", "12 giây, theo tốc độ giảm", "22 giây, cộng cả hai điều kiện"], a: 2, e: "(80 − 20) / 5 = 12 giây, lớn hơn mức tối thiểu 10 giây, nên pha nghỉ kéo dài 12 giây." });
})(GD.trackDeep);
