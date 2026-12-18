// Giai đoạn 6 "Lên senior" (tier 5), phần A: sản xuất và các mốc, ước lượng và cắt phạm vi, rút kinh nghiệm và ra quyết định.
// Gồm bài học, thực hành, gợi ý từng ô, đọc thêm và nguồn. Nạp sau mọi file dữ liệu tiếng Việt khác.
window.GD = window.GD || {};
(function () {
  const G = window.GD;

  G.lessons.push(
  // ───────────────────────── s01 ─────────────────────────
  {
    id: "s01", tier: 5, time: "50 phút",
    title: "Sản xuất và các mốc phát triển",
    summary: "Một game đi qua nhiều cổng: ý tưởng, tiền sản xuất, lát cắt dọc, sản xuất, alpha, beta, bản phát hành và sau phát hành. Bài này dạy designer phải giao gì ở mỗi cổng, “xong” nghĩa là gì, và vì sao dự án hay vỡ ở đúng những chỗ đó.",
    goals: [
      "Kể đúng thứ tự các mốc và mục đích của từng mốc",
      "Viết tiêu chí “xong” đo được cho một cổng duyệt",
      "Biết designer phải giao gì ở mỗi giai đoạn",
      "Nhận ra khác biệt giữa studio nhỏ và studio lớn khi qua cùng một mốc"
    ],
    body: `
<h3>Vì sao phải chia mốc?</h3>
<p>Làm game là bỏ tiền và thời gian vào một thứ chưa ai biết có vui không. Các mốc (milestone) chia hành trình đó thành nhiều đoạn, mỗi đoạn trả lời một câu hỏi lớn. Cuối mỗi đoạn là một <b>cổng duyệt</b> (gate review, có nơi gọi là greenlight): người cầm tiền và người cầm dự án ngồi lại, xem bằng chứng, rồi quyết định <b>đi tiếp, sửa hướng, hay dừng</b>.</p>
<p>Câu hỏi mỗi đoạn phải trả lời đổi dần theo thời gian:</p>
<ol>
<li><b>Có nên làm không?</b> (ý tưởng)</li>
<li><b>Có vui không, và làm được không?</b> (tiền sản xuất, lát cắt dọc)</li>
<li><b>Làm đủ được không, đúng hạn không?</b> (sản xuất)</li>
<li><b>Có đủ tốt để bán không?</b> (alpha, beta, phát hành)</li>
<li><b>Có giữ được người chơi không?</b> (sau phát hành)</li>
</ol>
<p>Tên gọi và ranh giới mỗi nơi một khác. Bảng dưới là cách chia phổ biến; khi vào studio mới, việc đầu tiên là hỏi định nghĩa của chính họ.</p>

<h3>Các mốc và “xong” nghĩa là gì</h3>
<table><tr><th>Mốc</th><th>Câu hỏi chính</th><th>“Xong” khi</th><th>Designer phải giao</th></tr>
<tr><td><b>Ý tưởng</b> (concept)</td><td>Có đáng làm không?</td><td>Người duyệt hiểu game là gì trong 2 phút và đồng ý cấp tiền cho tiền sản xuất</td><td>One-pager, 3 design pillar, người chơi mục tiêu, game tham chiếu, danh sách rủi ro lớn</td></tr>
<tr><td><b>Tiền sản xuất</b> (pre-production)</td><td>Vòng chơi cốt lõi có vui không? Làm bằng cách nào?</td><td>Prototype chứng minh vòng chơi cốt lõi; quy trình làm nội dung đã chạy thử; có kế hoạch sản xuất</td><td>GDD các hệ thống lõi, prototype, kết quả playtest, đặc tả lát cắt dọc</td></tr>
<tr><td><b>Lát cắt dọc</b> (vertical slice)</td><td>Bản cuối cùng trông và chơi ra sao?</td><td>Khoảng 10–20 phút chơi ở chất lượng gần bản cuối, đi qua đủ các lớp: điều khiển, chiến đấu, màn, hình, tiếng, giao diện</td><td>Màn chơi hoàn chỉnh, bảng chỉnh số, ghi chú những gì còn là giả định</td></tr>
<tr><td><b>Sản xuất</b> (production)</td><td>Làm đủ khối lượng được không?</td><td>Từng đợt nội dung xong theo kế hoạch; tốc độ làm thực tế đo được và khớp ước lượng</td><td>Đặc tả từng màn, quái, trùm, vật phẩm; dữ liệu chỉnh số; duyệt nội dung của người khác</td></tr>
<tr><td><b>Alpha</b></td><td>Đủ tính năng chưa?</td><td>Mọi tính năng đã có trong game, chơi được từ đầu tới cuối; vẫn được dùng hình, tiếng tạm</td><td>Mọi hệ thống chạy và đã chỉnh sơ bộ; khoá danh sách tính năng (không thêm tính năng mới)</td></tr>
<tr><td><b>Beta</b></td><td>Đủ nội dung và đủ ổn chưa?</td><td>Hết nội dung tạm; chỉ còn sửa lỗi, cân bằng, tối ưu</td><td>Các lượt cân bằng, đường cong độ khó, khoá chữ để dịch (text lock)</td></tr>
<tr><td><b>Bản phát hành</b> (release candidate, gold)</td><td>Bán được chưa?</td><td>Không còn lỗi chặn (blocker) đã biết; qua kiểm duyệt của nền tảng nếu lên console</td><td>Kiểm lại thiết kế trên bản cuối, danh sách cho bản vá ngày đầu, ghi chú phát hành</td></tr>
<tr><td><b>Sau phát hành</b> (post-launch)</td><td>Người chơi thật làm gì?</td><td>Có số liệu, có bản vá, có kế hoạch cập nhật</td><td>Đọc số liệu và phản hồi, đề xuất cân bằng, nội dung cập nhật</td></tr></table>
<p>Hai mốc người mới hay nhầm:</p>
<ul>
<li><b>Prototype khác lát cắt dọc.</b> Prototype trả lời “có vui không” và được phép xấu. Lát cắt dọc trả lời “bản cuối sẽ như thế nào” và phải gần đẹp như bản cuối, vì nó còn dùng để thuyết phục nhà phát hành và để đo chi phí làm một phút nội dung thật.</li>
<li><b>Alpha khác beta.</b> Alpha là <i>đủ tính năng</i> (feature complete); beta là <i>đủ nội dung</i> (content complete) và chỉ còn đánh bóng. Sau alpha mà còn thêm tính năng là dấu hiệu dự án đang trôi.</li>
</ul>

<h3>Cổng duyệt diễn ra thế nào?</h3>
<p>Một buổi duyệt mốc tốt không phải buổi trình chiếu cho vui. Nó có bốn phần:</p>
<ol>
<li><b>Tiêu chí đã chốt từ trước.</b> Viết ra từ đầu giai đoạn, đo được: không phải “xong chiến đấu” mà “3 loại quái và 1 trùm chơi được từ đầu tới cuối, 5 người chơi thử thì 4 người thắng trùm trong 3 lần”.</li>
<li><b>Bằng chứng.</b> Bản chơi được, số liệu playtest, tốc độ làm thực tế so với kế hoạch, danh sách rủi ro cập nhật.</li>
<li><b>Chơi thử tại chỗ.</b> Người duyệt tự cầm tay cầm. Video dàn dựng che được nhiều thứ.</li>
<li><b>Quyết định rõ ràng.</b> Đi tiếp / đi tiếp có điều kiện (sửa X trước ngày Y) / quay lại giai đoạn trước / dừng. Ghi lại lý do.</li>
</ol>
<p>Designer thường là người giữ phần “có vui không” trong buổi duyệt. Việc của bạn là nói thật: cái gì đã chứng minh được, cái gì còn là hy vọng.</p>

<h3>Khác nhau giữa studio nhỏ và studio lớn</h3>
<table><tr><th></th><th>Indie (2–10 người)</th><th>Studio lớn (100+ người)</th></tr>
<tr><td>Người duyệt</td><td>Chính đội, nhà phát hành, quỹ hỗ trợ</td><td>Ban lãnh đạo, nhà phát hành, nhiều cấp</td></tr>
<tr><td>Cổng duyệt</td><td>Ít, mềm; dễ tự lừa mình vì không ai bắt dừng</td><td>Nhiều, cứng; dễ thành thủ tục, báo cáo đẹp hơn thực tế</td></tr>
<tr><td>Tiền sản xuất</td><td>Thường quá ngắn vì nóng lòng làm nội dung</td><td>Có thể kéo dài nhiều năm khi tầm nhìn chưa chốt</td></tr>
<tr><td>Vai designer</td><td>Ôm nhiều vai: hệ thống, màn, chữ, có khi cả sản xuất</td><td>Chuyên sâu một mảng; phải làm việc qua nhiều tầng giao tiếp</td></tr>
<tr><td>Sau phát hành</td><td>Vá nhanh, nói chuyện thẳng với cộng đồng</td><td>Có đội riêng, lịch cập nhật dài hạn</td></tr></table>
<p>Với indie, mốc còn gắn với tiền: nhà phát hành thường trả theo mốc (milestone payment), không đạt mốc thì không có tiền tháng sau. Vì vậy tiêu chí mốc trong hợp đồng phải là thứ đội <b>thật sự làm được</b>, không phải thứ nghe hay.</p>

<h3>Những chỗ hay vỡ</h3>
<ul>
<li><b>Tiền sản xuất quá ngắn.</b> Vào sản xuất khi vòng chơi cốt lõi chưa vui; đội 20 người làm nội dung cho một cơ chế sẽ phải sửa, và mọi thứ phải làm lại.</li>
<li><b>Lát cắt dọc “dựng cảnh”.</b> Làm thủ công từng chi tiết cho đẹp để qua buổi duyệt, nhưng không ai biết làm hàng loạt sẽ tốn bao nhiêu. Lát cắt dọc phải được làm bằng đúng quy trình sẽ dùng khi sản xuất.</li>
<li><b>Alpha giả.</b> Báo “đủ tính năng” nhưng nửa số tính năng chỉ là khung. Lỗi dồn sang beta, beta thành sản xuất kéo dài, và crunch (làm thêm giờ kéo dài) bắt đầu.</li>
<li><b>Không có thời gian cho sau phát hành.</b> Kế hoạch dừng ở ngày phát hành, trong khi tuần đầu luôn có lỗi và phản hồi cần xử lý ngay.</li>
</ul>

<div class="deep">
<h3>Vì sao các cổng nằm ở đó: góc nhìn chiều sâu</h3>
<p><b>Hình nón bất định.</b> Steve McConnell (2006), dựa trên các nghiên cứu cũ hơn của Barry Boehm, mô tả “hình nón bất định” (cone of uncertainty): ở giai đoạn ý tưởng, ước lượng có thể lệch nhiều lần so với thực tế; càng qua nhiều quyết định thì khoảng lệch càng hẹp. Các mốc đặt đúng ở chỗ một loại bất định lớn được gỡ: tiền sản xuất gỡ câu hỏi “có vui không”, lát cắt dọc gỡ câu hỏi “làm một phút nội dung tốn bao nhiêu”, alpha gỡ câu hỏi “các hệ thống có ghép được với nhau không”.</p>
<p><b>Sửa càng muộn càng đắt.</b> Đổi một cơ chế ở tiền sản xuất là sửa một prototype. Đổi nó ở giữa sản xuất là sửa mọi màn, mọi con quái, mọi đoạn chữ đã dựa vào nó. Vì vậy tiền sản xuất nên tiêu nhiều thời gian của người giỏi nhất, dù trên bảng chi phí nó chỉ chiếm phần nhỏ.</p>
<p><b>Người ta làm đầy mọi khoảng trống.</b> Parkinson (1955) viết rằng công việc phình ra cho vừa thời gian được giao. Không có mốc giữa chừng, đội nào cũng thấy “còn lâu mới tới hạn” cho tới khi đã quá muộn. Mốc ngắn, có tiêu chí cụ thể, tạo áp lực vừa phải và đều đặn thay vì dồn hết vào cuối.</p>
<div class="case"><b>Case study: Destiny (2014)</b><p>Theo cuốn Blood, Sweat, and Pixels của Jason Schreier (2017), phần cốt truyện ban đầu của Destiny bị bỏ và dựng lại khi game chỉ còn khoảng hơn một năm nữa là phát hành, vì lãnh đạo studio thấy nó không ổn. Game vẫn phát hành vào tháng 9/2014, nhưng người chơi chê cốt truyện rời rạc. Bài học nghề: khi một câu hỏi lớn (ở đây là câu chuyện) không được trả lời trong tiền sản xuất, nó không biến mất; nó dời sang lúc đắt nhất để trả lời.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Mốc là để báo cáo cho sếp.”</b> Mốc là để chính đội biết mình đang ở đâu. Báo cáo đẹp mà sai chỉ dời nỗi đau sang sau.</li>
<li><b>“Lát cắt dọc đẹp nghĩa là dự án ổn.”</b> Nó chỉ chứng minh một màn đẹp được. Phải đi kèm con số: làm màn đó mất bao nhiêu người·tuần.</li>
<li><b>“Indie không cần mốc.”</b> Indie càng cần, vì không ai bên ngoài bắt dừng; mốc là cách tự hỏi “mình còn đúng hướng không” trước khi hết tiền.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Tiền sản xuất dài hay ngắn:</b> dài thì chắc hơn nhưng tốn tiền khi chưa có gì để bán; ngắn thì nhanh nhưng dễ phải làm lại. Mốc thoát hợp lý: khi vòng chơi cốt lõi đã được người lạ chơi và thích, chứ không phải khi hết ngày trên lịch.</li>
<li><b>Cổng cứng hay mềm:</b> cổng cứng giúp dừng đúng lúc nhưng dễ thành giấy tờ; cổng mềm linh hoạt nhưng dễ trôi. Giữ ít tiêu chí nhưng tiêu chí nào cũng đo được.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: chuẩn bị một cổng duyệt</h3>
<ol>
<li><b>Đầu giai đoạn, viết tiêu chí “xong”</b> cùng producer và các trưởng nhóm: 3–6 dòng, dòng nào cũng đo được.</li>
<li><b>Chia tiêu chí theo bộ môn:</b> thiết kế, hình, tiếng, lập trình, QA. Mỗi dòng có một người chịu trách nhiệm.</li>
<li><b>Hằng tuần, đánh dấu từng tiêu chí</b> xanh / vàng / đỏ. Vàng hai tuần liền thì báo lên, đừng đợi tới buổi duyệt.</li>
<li><b>Hai tuần trước buổi duyệt:</b> khoá bản chơi, chạy playtest với người ngoài đội, gom số liệu.</li>
<li><b>Viết bản tóm tắt một trang:</b> đã chứng minh gì, chưa chứng minh gì, rủi ro mới, đề xuất (đi tiếp / có điều kiện / quay lại).</li>
<li><b>Sau buổi duyệt:</b> ghi quyết định và lý do vào nhật ký quyết định; cập nhật kế hoạch giai đoạn sau.</li>
</ol>
<h3>Ví dụ làm mẫu: lịch 18 tháng cho “Muối Đen”</h3>
<p>Game giả định: “Muối Đen”, ARPG pha giải đố trong một mỏ muối bị bỏ hoang, đội tối đa 6 người, chi phí giả định 30 triệu đồng mỗi người·tháng.</p>
<table><tr><th>Giai đoạn</th><th>Tháng</th><th>Số người</th><th>Người·tháng</th><th>Chi phí (triệu đồng)</th></tr>
<tr><td>Ý tưởng</td><td>1</td><td>2</td><td>2</td><td>60</td></tr>
<tr><td>Tiền sản xuất + lát cắt dọc</td><td>2–5</td><td>4</td><td>16</td><td>480</td></tr>
<tr><td>Sản xuất (alpha cuối tháng 12)</td><td>6–12</td><td>6</td><td>42</td><td>1.260</td></tr>
<tr><td>Alpha → beta</td><td>13–15</td><td>6</td><td>18</td><td>540</td></tr>
<tr><td>Beta → bản phát hành</td><td>16–17</td><td>5</td><td>10</td><td>300</td></tr>
<tr><td>Phát hành và vá tháng đầu</td><td>18</td><td>3</td><td>3</td><td>90</td></tr>
<tr><td><b>Tổng</b></td><td>18</td><td></td><td><b>91</b></td><td><b>2.730</b></td></tr></table>
<p><b>Đọc bảng:</b> tiền sản xuất chỉ chiếm 16 / 91 ≈ 17,6% công sức, nhưng quyết định gần như mọi thứ phía sau. Giả sử lát cắt dọc cho thấy cơ chế “muối đông cứng thành bậc thang” chưa vui và cần thêm 2 tháng:</p>
<ul>
<li>Sửa ngay trong tiền sản xuất: 2 tháng × 4 người = 8 người·tháng = <b>240 triệu</b>.</li>
<li>Phát hiện ở giữa sản xuất: 2 tháng × 6 người = 12 người·tháng = 360 triệu, <b>cộng</b> làm lại khoảng 1/3 số màn đã dựng (giả định 3 tháng sản xuất đã qua, tức 18 người·tháng, làm lại 1/3 là 6 người·tháng = 180 triệu) → <b>540 triệu</b>, gấp 2,25 lần.</li>
</ul>
<p><b>Tiêu chí “xong” của lát cắt dọc (tháng 5):</b></p>
<ul>
<li>1 tầng mỏ hoàn chỉnh, 15 phút chơi, hình và tiếng gần bản cuối</li>
<li>2 câu đố dùng muối, 3 loại quái, 1 trùm</li>
<li>5 người lạ chơi thử: ít nhất 4 người tự giải được câu đố đầu không cần gợi ý; ít nhất 4 người nói muốn chơi tầng tiếp</li>
<li>Đo được: dựng 1 tầng mất bao nhiêu người·tuần, để tính lại kế hoạch 6 tầng</li>
</ul>
<h3>Mổ xẻ: lát cắt dọc như một phép đo</h3>
<ul>
<li><b>Chuyện gì xảy ra (giả định):</b> lát cắt dọc của “Muối Đen” mất 12 người·tuần cho 1 tầng. Kế hoạch sản xuất ban đầu cho 6 tầng tính 8 người·tuần mỗi tầng.</li>
<li><b>Tính lại:</b> 6 × 12 = 72 người·tuần so với 6 × 8 = 48, thiếu 24 người·tuần, tức khoảng 1 tháng của cả đội 6 người. Giả sử tầng đầu tốn công dựng công cụ, các tầng sau nhanh hơn 25%: 12 + 5 × 9 = 57, vẫn thiếu 9 người·tuần.</li>
<li><b>Quyết định ở cổng:</b> đi tiếp có điều kiện: cắt xuống 5 tầng hoặc tái sử dụng bộ đồ vật giữa các tầng, chốt trước ngày bắt đầu sản xuất.</li>
<li><b>Bài học nghề:</b> lát cắt dọc có giá trị nhất không phải vì đẹp mà vì cho con số thật về chi phí một đơn vị nội dung.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Tiêu chí mốc kiểu “xong phần lớn chiến đấu”: không ai kiểm được</li><li>Thêm tính năng sau alpha “vì nhỏ thôi”</li><li>Lát cắt dọc làm thủ công, không theo quy trình sản xuất thật</li><li>Không chừa thời gian cho kiểm duyệt nền tảng và bản vá ngày đầu</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Biết studio của mình định nghĩa từng mốc thế nào</li><li>Mỗi mốc có 3–6 tiêu chí đo được, mỗi tiêu chí có người chịu trách nhiệm</li><li>Lát cắt dọc cho ra con số chi phí một đơn vị nội dung</li><li>Sau alpha không thêm tính năng; sau beta không thêm nội dung</li><li>Kế hoạch có phần sau phát hành</li><li>Quyết định ở mỗi cổng được ghi lại kèm lý do</li></ul>
</div>`,
    takeaways: [
      "Mỗi mốc trả lời một câu hỏi lớn; cổng duyệt quyết định đi tiếp, sửa hướng hay dừng",
      "Alpha là đủ tính năng, beta là đủ nội dung; prototype khác lát cắt dọc",
      "Tiêu chí “xong” phải đo được và chốt từ đầu giai đoạn",
      "Sửa càng muộn càng đắt: tiền sản xuất nhỏ về chi phí nhưng quyết định gần như mọi thứ"
    ],
    exercise: "Chọn game bạn đang làm hoặc muốn làm. Viết lịch các mốc (tháng, số người, người·tháng) và 3–6 tiêu chí “xong” đo được cho lát cắt dọc.",
    quiz: [
      { q: "Điểm khác nhau chính giữa alpha và beta là gì?", o: ["Alpha có đủ tính năng, beta có đủ nội dung", "Alpha dành cho người chơi, beta cho nội bộ", "Alpha có nhạc, beta thì chưa có nhạc", "Alpha làm trên PC, beta làm trên console"], a: 0, e: "Alpha: mọi tính năng đã vào game (được dùng hình, tiếng tạm). Beta: hết nội dung tạm, chỉ còn sửa lỗi, cân bằng, tối ưu." },
      { q: "Lát cắt dọc có giá trị nhất ở điểm nào?", o: ["Nó luôn đẹp hơn bản cuối", "Nó thay thế hoàn toàn cho bản prototype", "Nó cho con số thật về chi phí nội dung", "Nó được phép bỏ qua phần âm thanh"], a: 2, e: "Ngoài việc cho thấy bản cuối trông ra sao, lát cắt dọc làm bằng quy trình thật đo được một phút hay một màn nội dung tốn bao nhiêu công." },
      { q: "Tiêu chí nào đo được, dùng tốt cho một cổng duyệt?", o: ["Phần chiến đấu đã xong phần lớn", "Đội cảm thấy game đã khá là vui", "Hình ảnh đẹp hơn so với tháng trước", "4/5 người lạ thắng trùm trong 3 lần"], a: 3, e: "Tiêu chí tốt có con số và cách kiểm cụ thể; ba lựa chọn kia không ai kiểm được." },
      { q: "“Muối Đen”: sửa cơ chế mất 2 tháng. Trong tiền sản xuất đội có 4 người, trong sản xuất có 6 người và phải làm lại thêm 6 người·tháng. Chênh lệch chi phí là bao nhiêu người·tháng?", o: ["4 người·tháng", "10 người·tháng", "12 người·tháng", "6 người·tháng"], a: 1, e: "Tiền sản xuất: 2 × 4 = 8. Sản xuất: 2 × 6 = 12, cộng 6 làm lại = 18. Chênh lệch 18 − 8 = 10 người·tháng." },
      { q: "Sau alpha, một thành viên muốn thêm một tính năng nhỏ. Cách xử lý phù hợp nhất?", o: ["Thêm ngay vào game vì tính năng rất nhỏ", "Ghi lại, cân nhắc cho bản cập nhật", "Thêm vào và bỏ qua bước kiểm thử", "Hoãn lịch beta để làm cho xong"], a: 1, e: "Sau alpha danh sách tính năng đã khoá; tính năng mới kéo theo lỗi và công cân bằng mới. Ghi vào danh sách cho bản sau." }
    ]
  },

  // ───────────────────────── s02 ─────────────────────────
  {
    id: "s02", tier: 5, time: "50 phút",
    title: "Ước lượng, lập kế hoạch và cắt phạm vi",
    summary: "Bài Phạm vi và sản xuất đã dạy ước lượng ba điểm. Bài này đi sâu hơn: chia tính năng thành việc của từng bộ môn, ước lượng bằng khoảng có độ tin cậy, tìm đường găng, đặt vùng đệm cho cả chuỗi, cắt phạm vi mà không giết design pillar, và báo trễ sớm.",
    goals: [
      "Chia một tính năng thành việc của từng bộ môn kèm phụ thuộc",
      "Ước lượng bằng khoảng 50% / 90% và tính vùng đệm cho cả chuỗi việc",
      "Dùng phải có / nên có / có thì tốt và thang cắt để giữ pillar",
      "Báo trễ sớm bằng số liệu, kèm phương án"
    ],
    body: `
<h3>Từ tính năng tới việc cụ thể</h3>
<p>“Làm một con trùm” không ước lượng được. “Viết đặc tả trùm 3 pha”, “dựng hình và khung xương (rig)”, “làm 8 đoạn chuyển động”, “lập trình hành vi”, “hiệu ứng hình và tiếng”, “2 vòng chơi thử và chỉnh số” thì ước lượng được. Quy tắc chia việc:</p>
<ul>
<li><b>Mỗi việc có một người hoặc một bộ môn chịu trách nhiệm</b> và một đầu ra nhìn thấy được.</li>
<li><b>Việc dài hơn khoảng 2 tuần thì chia tiếp.</b> Việc càng to càng dễ đoán sai.</li>
<li><b>Ghi phụ thuộc:</b> việc nào phải xong trước việc nào. Phần lớn chậm trễ trong game đến từ chỗ nối giữa các bộ môn, không phải từ trong một bộ môn.</li>
<li><b>Ghi “định nghĩa xong”</b> cho từng việc: “8 đoạn chuyển động đã vào game, chạy đúng sự kiện gây sát thương”, không phải “xong chuyển động”.</li>
</ul>

<h3>Ước lượng bằng khoảng, không bằng một con số</h3>
<p>Một con số (“10 ngày”) nghe chắc chắn nhưng không cho biết nó chắc tới đâu. Cách làm của người có kinh nghiệm là đưa <b>hai con số</b>:</p>
<ul>
<li><b>Mức 50%</b>: một nửa khả năng xong sớm hơn, một nửa muộn hơn. Đây là con số “nếu mọi thứ bình thường”.</li>
<li><b>Mức 90%</b>: gần như chắc xong trong khoảng này, trừ khi có sự cố lớn.</li>
</ul>
<p>Khoảng cách giữa hai con số cho biết <b>độ bất định</b>. Việc quen tay (làm màn thứ 5 cùng kiểu) có khoảng hẹp; việc chưa ai làm (hệ thống vật lý muối mới) có khoảng rộng. Khoảng rộng là tín hiệu: hoặc làm prototype nhỏ để thu hẹp, hoặc chuẩn bị phương án cắt.</p>
<p>Nguồn ước lượng tốt nhất là <b>số liệu cũ</b>: lần trước làm một con quái mất bao lâu. Lát cắt dọc chính là chỗ tạo ra số liệu này. Khi không có số liệu, hỏi chính người sẽ làm việc đó, không phải người quản lý họ.</p>

<h3>Đường găng và vùng đệm cho cả chuỗi</h3>
<p><b>Đường găng</b> (critical path) là chuỗi việc nối tiếp dài nhất từ đầu tới cuối. Việc nằm trên đường găng trễ một ngày thì cả tính năng trễ một ngày; việc nằm ngoài thì có độ trễ cho phép. Muốn kéo lịch sớm lại, chỉ có cách rút ngắn đường găng.</p>
<p>Nếu cộng mức 90% của mọi việc, lịch sẽ quá dài, vì hiếm khi mọi việc cùng gặp xui. Nếu cộng mức 50%, lịch gần như chắc chắn trễ. Cách cân bằng, theo tinh thần “chuỗi găng” (critical chain) của Goldratt (1997): lập lịch bằng mức 50%, rồi đặt <b>một vùng đệm chung ở cuối chuỗi</b>. Một cách tính phổ biến:</p>
<p style="text-align:center"><b>Vùng đệm ≈ căn bậc hai của tổng (mức 90% − mức 50%)² của các việc trên đường găng</b></p>
<p>Cách tính này giả định các việc trễ độc lập với nhau. Nếu chúng cùng phụ thuộc một rủi ro (ví dụ cùng chờ một công cụ chưa xong), vùng đệm phải lớn hơn.</p>

<h3>Phải có, nên có, có thì tốt</h3>
<p>Phân loại MoSCoW (Must / Should / Could / Won't this time), xuất phát từ phương pháp DSDM, chia danh sách thành bốn nhóm. Điều người mới hay bỏ qua: <b>nhóm “phải có” không nên chiếm quá khoảng 60% công sức</b> (khuyến nghị của DSDM). Phần còn lại là vùng đệm tự nhiên: khi trễ, ta cắt từ “có thì tốt” lên, mà không đụng tới thứ làm nên game.</p>
<p>“Phải có” nghĩa là thiếu nó thì <b>game không đứng được</b> hoặc phá một design pillar, không phải “ai đó rất thích”.</p>

<h3>Cắt mà không giết pillar: thang cắt</h3>
<p>Cắt phạm vi không chỉ có bỏ hẳn. Trước khi bỏ một tính năng, đi lần lượt xuống thang:</p>
<ol>
<li><b>Giảm số lượng:</b> 8 đoạn chuyển động còn 6; 6 tầng còn 5.</li>
<li><b>Tái sử dụng:</b> dùng lại hiệu ứng có sẵn, đổi màu quái cũ thành quái mới với một đòn khác.</li>
<li><b>Đơn giản hoá:</b> trùm 3 pha còn 2 pha; hệ thống chế tạo còn công thức cố định.</li>
<li><b>Dời sang bản cập nhật:</b> giữ thiết kế và prototype, làm sau khi phát hành.</li>
<li><b>Bỏ hẳn.</b></li>
</ol>
<p>Ở mỗi bậc, hỏi: <b>pillar nào còn được phục vụ?</b> Nếu pillar của “Muối Đen” là “mỗi trận đánh là một câu đố”, thì cắt bớt số loại vũ khí ít đau hơn nhiều so với cắt cơ chế muối trong trận.</p>

<h3>Báo trễ sớm</h3>
<p>Tin xấu báo sớm là một lựa chọn; báo muộn là một sự cố. Cách báo của người có kinh nghiệm có ba phần: <b>con số</b> (trễ bao nhiêu, vì sao), <b>ảnh hưởng</b> (việc nào, mốc nào bị kéo theo), <b>phương án</b> (2–3 lựa chọn, mỗi cái kèm cái giá, và bạn đề xuất cái nào). Không ai thích nghe tin trễ, nhưng ai cũng ghét nghe nó ở tuần cuối.</p>

<div class="deep">
<h3>Vì sao ước lượng luôn lạc quan: góc nhìn chiều sâu</h3>
<p><b>Ngụy biện lập kế hoạch</b> (planning fallacy) đã nói ở bài Phạm vi và sản xuất: Buehler, Griffin và Ross (1994) thấy người ta dự đoán thời gian làm việc của mình theo kịch bản suôn sẻ, dù biết lần trước đã trễ. Cách chống hiệu quả nhất là <b>nhìn từ bên ngoài</b>: “những tính năng giống thế này trước đây mất bao lâu?” thay vì “mình sẽ làm việc này thế nào?”.</p>
<p><b>Hội chứng sinh viên và luật Parkinson.</b> Goldratt (1997) chỉ ra hai lý do vùng đệm cài sẵn trong từng việc thường bị tiêu hết: người ta chỉ bắt đầu nghiêm túc khi gần hạn (hội chứng sinh viên), và việc xong sớm hiếm khi được báo sớm, nó phình ra cho vừa thời gian được giao (Parkinson, 1955). Gom vùng đệm về một chỗ ở cuối chuỗi làm nó hiện ra rõ và được dùng đúng lúc.</p>
<p><b>Thêm người không cứu được dự án đã trễ.</b> Frederick Brooks (1975) nêu luật: thêm người vào một dự án phần mềm đã trễ làm nó trễ thêm, vì người mới cần được hướng dẫn và số kênh trao đổi tăng nhanh theo số người. Với game cũng vậy: người mới cần thời gian hiểu công cụ, quy ước và tầm nhìn.</p>
<div class="case"><b>Case study: Shovel Knight</b><p>Yacht Club Games gọi vốn trên Kickstarter năm 2013 và hứa nhiều mục mở rộng (stretch goal), trong đó có các chiến dịch chơi bằng các hiệp sĩ trùm và một chế độ đối kháng. Bản phát hành năm 2014 tập trung vào chiến dịch chính; các phần đã hứa được làm và phát hành dần trong nhiều năm sau dưới dạng bản cập nhật miễn phí. Đây là bậc “dời sang bản cập nhật” của thang cắt: giữ lời hứa, nhưng không để nó kéo chậm phần lõi.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Ước lượng là lời hứa.”</b> Ước lượng là dự đoán kèm độ bất định. Lời hứa (cam kết) là quyết định đặt ra sau khi đã thấy khoảng ước lượng và rủi ro.</li>
<li><b>“Cộng thêm 20% cho mọi việc là đủ an toàn.”</b> Việc chắc chắn không cần 20%, việc mới tinh có thể cần 100%. Vùng đệm phải theo độ bất định của từng việc.</li>
<li><b>“Thêm người là xong kịp.”</b> Chỉ đúng khi việc chia nhỏ được, ít phụ thuộc và người mới đã quen công cụ.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Cam kết ở mức 50% hay 90%:</b> 50% làm lịch hấp dẫn nhưng thường trễ; 90% an toàn nhưng có thể làm nhà phát hành thấy dự án quá đắt. Cách phổ biến: lập lịch nội bộ theo 50%, cam kết bên ngoài theo 50% cộng vùng đệm.</li>
<li><b>Cắt sớm hay chờ thêm dữ liệu:</b> cắt sớm tiết kiệm công nhưng có thể bỏ nhầm một điểm nhấn; chờ thêm thì công đã bỏ ra càng nhiều càng khó cắt.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: lập kế hoạch cho một tính năng</h3>
<ol>
<li><b>Viết đặc tả ngắn</b> và pillar mà tính năng phục vụ.</li>
<li><b>Chia việc theo bộ môn</b>, mỗi việc ≤ 2 tuần, có định nghĩa xong và người làm.</li>
<li><b>Xin ước lượng 50% / 90% từ chính người làm</b>; so với số liệu lần trước nếu có.</li>
<li><b>Vẽ phụ thuộc</b>, tìm đường găng.</li>
<li><b>Lập lịch theo 50%</b> và tính vùng đệm chung cho đường găng.</li>
<li><b>So với thời gian có:</b> thiếu thì đi xuống thang cắt, bắt đầu từ “có thì tốt”.</li>
<li><b>Theo dõi hằng tuần:</b> phần trăm chuỗi đã xong so với phần trăm vùng đệm đã dùng; lệch thì báo ngay kèm phương án.</li>
</ol>
<h3>Ví dụ làm mẫu: trùm “Thợ Đào Câm” trong “Muối Đen”</h3>
<p>Đơn vị: ngày làm việc. Các con số do bài đặt ra để minh hoạ.</p>
<table><tr><th>#</th><th>Việc</th><th>Bộ môn</th><th>Phụ thuộc</th><th>50%</th><th>90%</th><th>90% − 50%</th></tr>
<tr><td>1</td><td>Đặc tả trùm 3 pha</td><td>Thiết kế</td><td>—</td><td>3</td><td>5</td><td>2</td></tr>
<tr><td>2</td><td>Dựng khối đấu trường (greybox)</td><td>Màn</td><td>1</td><td>4</td><td>7</td><td>3</td></tr>
<tr><td>3</td><td>Dựng hình và khung xương</td><td>Hình</td><td>1</td><td>10</td><td>16</td><td>6</td></tr>
<tr><td>4</td><td>8 đoạn chuyển động</td><td>Hoạt hình</td><td>3</td><td>12</td><td>20</td><td>8</td></tr>
<tr><td>5</td><td>Lập trình hành vi và đòn đánh</td><td>Lập trình</td><td>1, 2</td><td>8</td><td>14</td><td>6</td></tr>
<tr><td>6</td><td>Hiệu ứng hình và tiếng</td><td>VFX / âm thanh</td><td>4</td><td>5</td><td>9</td><td>4</td></tr>
<tr><td>7</td><td>2 vòng chơi thử và chỉnh số</td><td>Thiết kế</td><td>5, 6</td><td>4</td><td>8</td><td>4</td></tr>
<tr><td></td><td><b>Tổng công</b></td><td></td><td></td><td><b>46</b></td><td><b>79</b></td><td></td></tr></table>
<p><b>Bước 1 – đường găng.</b> Nhánh hình: 1 → 3 → 4 → 6 → 7 = 3 + 10 + 12 + 5 + 4 = <b>34 ngày</b>. Nhánh lập trình: 1 → 2 → 5 = 3 + 4 + 8 = 15 ngày, rồi chờ việc 6 xong mới vào việc 7. Vậy đường găng là nhánh hình, 34 ngày theo mức 50%.</p>
<p><b>Bước 2 – vùng đệm.</b> Hiệu số trên đường găng: 2, 6, 8, 4, 4. Bình phương: 4 + 36 + 64 + 16 + 16 = 136. Căn bậc hai của 136 ≈ 11,7 → <b>12 ngày</b>. Lịch cam kết: 34 + 12 = <b>46 ngày</b>. So sánh: cộng mức 90% trên đường găng là 5 + 16 + 20 + 9 + 8 = 58 ngày, dài hơn 12 ngày mà không an toàn hơn bao nhiêu.</p>
<p><b>Bước 3 – so với thời gian có.</b> Mốc chỉ còn 40 ngày, thiếu 6 ngày. Đi xuống thang cắt, giữ pillar “mỗi trận đánh là một câu đố” (cơ chế muối trong trận không đụng tới):</p>
<table><tr><th>Bậc</th><th>Thay đổi</th><th>50%</th><th>90%</th><th>Hiệu số</th></tr>
<tr><td>Giảm số lượng</td><td>Việc 4: 8 → 6 đoạn chuyển động (bỏ 2 đòn phụ)</td><td>12 → 9</td><td>20 → 15</td><td>8 → 6</td></tr>
<tr><td>Tái sử dụng</td><td>Việc 6: dùng lại hiệu ứng bụi muối có sẵn</td><td>5 → 3</td><td>9 → 5</td><td>4 → 2</td></tr></table>
<p>Đường găng mới: 3 + 10 + 9 + 3 + 4 = <b>29 ngày</b>. Hiệu số: 2, 6, 6, 2, 4 → bình phương 4 + 36 + 36 + 4 + 16 = 96, căn bậc hai ≈ 9,8 → <b>10 ngày</b>. Lịch cam kết: 29 + 10 = <b>39 ngày ≤ 40</b>. Đạt, với 1 ngày dư. Không cắt vòng chơi thử thứ hai, vì đó là chỗ duy nhất kiểm được trùm có thành câu đố hay không.</p>
<p><b>Bước 4 – theo dõi.</b> Ngày thứ 15: chuỗi đã xong 12 / 29 ≈ 41%, vùng đệm đã dùng 6 / 10 = 60%. Vùng đệm tiêu nhanh hơn tiến độ: báo ngay, kèm phương án (ví dụ dời đòn phụ thứ 6 sang bản cập nhật), đừng đợi hết vùng đệm.</p>
<h3>Mổ xẻ: một email báo trễ tốt</h3>
<ul>
<li><b>Con số:</b> “Trùm Thợ Đào Câm đang dùng 60% vùng đệm khi mới xong 41% việc. Nguyên nhân: khung xương phải làm lại vì trùm cần cúi người đào đất.”</li>
<li><b>Ảnh hưởng:</b> “Nếu không đổi gì, khả năng cao trễ 3–5 ngày so với mốc ngày 40.”</li>
<li><b>Phương án:</b> “A. Dời 1 đòn phụ sang bản cập nhật, giữ mốc. B. Giữ đủ đòn, mốc lùi 4 ngày. C. Mượn 1 người hoạt hình 1 tuần từ nhóm quái thường, nhóm đó trễ 3 ngày. Tôi đề xuất A, vì đòn phụ không phục vụ pillar.”</li>
<li><b>Bài học nghề:</b> người nhận có thể quyết trong 5 phút, không cần họp thêm.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Ước lượng hộ người khác thay vì hỏi chính người làm</li><li>Một vùng đệm 20% cho mọi việc, bất kể độ bất định</li><li>Quên các việc “keo dán”: tích hợp, sửa lỗi, chơi thử, chờ duyệt</li><li>“Phải có” chiếm gần hết công sức nên không còn gì để cắt</li><li>Cắt thứ dễ cắt thay vì thứ ít phục vụ pillar nhất</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi việc ≤ 2 tuần, có người làm, có định nghĩa xong</li><li>Ước lượng 50% / 90% từ chính người làm</li><li>Đã vẽ phụ thuộc và biết đường găng</li><li>Vùng đệm chung tính theo độ bất định, ghi rõ giả định</li><li>“Phải có” ≤ khoảng 60% công sức</li><li>Có thang cắt chuẩn bị sẵn, gắn với pillar</li><li>Báo trễ bằng con số, ảnh hưởng và 2–3 phương án</li></ul>
</div>`,
    takeaways: [
      "Chia tính năng thành việc ≤ 2 tuần theo bộ môn; phần lớn chậm trễ nằm ở chỗ nối giữa các bộ môn",
      "Ước lượng bằng khoảng 50% / 90%; lập lịch theo 50% và đặt một vùng đệm chung cho đường găng",
      "“Phải có” không quá khoảng 60% công sức; cắt theo thang: giảm, tái sử dụng, đơn giản hoá, dời, bỏ",
      "Báo trễ sớm bằng con số, ảnh hưởng và phương án"
    ],
    exercise: "Chọn một tính năng trong game của bạn. Chia thành 5–8 việc theo bộ môn, ghi phụ thuộc, ước lượng 50% / 90%, tìm đường găng và tính vùng đệm. Nếu thiếu thời gian, viết thang cắt và chỉ ra pillar nào vẫn được giữ.",
    quiz: [
      { q: "Ba việc nối tiếp trên đường găng có hiệu số (90% − 50%) là 3, 4 và 12 ngày. Vùng đệm chung theo cách tính căn bậc hai tổng bình phương là bao nhiêu?", o: ["19 ngày", "13 ngày", "16 ngày", "9 ngày"], a: 1, e: "3² + 4² + 12² = 9 + 16 + 144 = 169; căn bậc hai = 13 ngày. Cộng thẳng 3 + 4 + 12 = 19 sẽ quá dài vì hiếm khi mọi việc cùng gặp xui." },
      { q: "Vì sao nên gom vùng đệm về cuối chuỗi thay vì cài vào từng việc?", o: ["Vì vùng đệm cài vào từng việc hay bị tiêu hết", "Vì như thế cấp trên sẽ không biết có vùng đệm", "Vì việc nào cũng có độ bất định như nhau", "Vì như thế có thể bỏ qua bước ước lượng"], a: 0, e: "Hội chứng sinh viên và luật Parkinson làm vùng đệm riêng của từng việc bị dùng hết; gom lại thì nó hiện rõ và chỉ dùng khi thật sự cần." },
      { q: "Theo khuyến nghị của DSDM, nhóm “phải có” nên chiếm khoảng bao nhiêu công sức?", o: ["Toàn bộ, để chắc game hoàn chỉnh", "Không quá khoảng 30%", "Bao nhiêu cũng được nếu đội đồng ý", "Không quá khoảng 60%"], a: 3, e: "Phần còn lại (nên có, có thì tốt) là chỗ để cắt khi trễ mà không đụng tới thứ làm nên game." },
      { q: "Tính năng đang thiếu thời gian. Bậc nào nên thử trước khi bỏ hẳn?", o: ["Thêm người vào ngay để kịp hạn", "Cắt các vòng chơi thử cuối cùng", "Giảm số lượng hoặc tái sử dụng", "Ép đội làm thêm giờ vài tuần liền"], a: 2, e: "Thang cắt: giảm số lượng → tái sử dụng → đơn giản hoá → dời sang bản cập nhật → bỏ hẳn. Thêm người vào việc đang trễ thường làm trễ thêm (luật Brooks)." },
      { q: "Ngày 15, chuỗi việc xong 40%, vùng đệm đã dùng 70%. Nên làm gì?", o: ["Chờ tới khi hết vùng đệm rồi mới báo", "Báo ngay, kèm 2–3 phương án và đề xuất", "Âm thầm cắt bớt việc mà không cần hỏi ai", "Tăng mức 90% của các việc còn lại"], a: 1, e: "Vùng đệm tiêu nhanh hơn tiến độ là tín hiệu sớm. Báo sớm kèm phương án cho người quyết thời gian để chọn." }
    ]
  },

  // ───────────────────────── s03 ─────────────────────────
  {
    id: "s03", tier: 5, time: "50 phút",
    title: "Rút kinh nghiệm và ra quyết định",
    summary: "Senior không phải người không bao giờ sai, mà là người sai rẻ, sửa nhanh và học được từ lần sai. Bài này dạy cách viết postmortem không đổ lỗi, ghi nhật ký quyết định, phân biệt quyết định đảo ngược được và không đảo ngược được, tránh bẫy chi phí chìm và đặt tiêu chí dừng một tính năng từ trước.",
    goals: [
      "Tổ chức và viết một postmortem không đổ lỗi",
      "Ghi nhật ký quyết định đủ để người sau hiểu vì sao",
      "Chọn tốc độ quyết định theo mức đảo ngược được",
      "Đặt tiêu chí dừng và quyết định giữ hay bỏ một tính năng bằng số liệu"
    ],
    body: `
<h3>Postmortem: nhìn lại để làm lần sau tốt hơn</h3>
<p>Postmortem (nhìn lại sau dự án hoặc sau một mốc) là buổi cả đội cùng trả lời: <b>chuyện gì đã xảy ra, vì sao, và lần sau làm gì khác</b>. Tạp chí Game Developer (trước là Game Developer Magazine, cùng nhà với Gamasutra) nổi tiếng với chuyên mục postmortem: mỗi bài do chính đội làm game viết, chia thành phần “những gì đã đúng” và “những gì đã sai”, thường mỗi phần khoảng năm mục. Định dạng này đơn giản và đáng học theo.</p>
<p>Không cần đợi hết dự án. Postmortem sau mỗi mốc lớn (lát cắt dọc, alpha) giúp sửa ngay trong dự án này, không chỉ dự án sau.</p>

<h3>Không đổ lỗi: vì sao và làm thế nào</h3>
<p>Postmortem không đổ lỗi (blameless) được John Allspaw mô tả năm 2012 khi viết về văn hoá kỹ thuật ở Etsy: nếu ai kể thật chuyện mình làm sai cũng bị phạt, mọi người sẽ giấu, và tổ chức mất đúng thông tin nó cần nhất. Không đổ lỗi <b>không có nghĩa là không ai chịu trách nhiệm</b>; nó có nghĩa là ta hỏi “hệ thống nào khiến một người có năng lực đưa ra quyết định đó” thay vì “ai ngu”.</p>
<ul>
<li>Nói về <b>quyết định và thông tin lúc đó</b>, không nói về tính cách.</li>
<li>Đổi câu “Nam làm vỡ bản build” thành “bản build không có bước kiểm tự động, nên một thay đổi lỗi lọt qua”.</li>
<li>Mỗi điều “đã sai” phải ra được <b>một việc làm cụ thể</b>, có người nhận và có hạn, nếu không buổi nhìn lại chỉ là xả bực.</li>
</ul>

<h3>Cấu trúc một buổi postmortem</h3>
<ol>
<li><b>Dòng thời gian:</b> các sự kiện chính và quyết định chính, kèm ngày. Viết trước buổi họp.</li>
<li><b>Số liệu:</b> kế hoạch so với thực tế (thời gian, phạm vi, chất lượng, kết quả với người chơi).</li>
<li><b>Đã đúng / đã sai:</b> mỗi người viết riêng trước rồi mới gom, để người nói to không lấn người im lặng.</li>
<li><b>Gom nhóm và chọn 3 điều quan trọng nhất</b> để hành động. Mười việc cần làm nghĩa là không việc nào được làm.</li>
<li><b>Việc cần làm:</b> ai, làm gì, trước ngày nào; lần postmortem sau kiểm lại.</li>
</ol>

<h3>Nhật ký quyết định</h3>
<p>Sáu tháng sau, không ai nhớ vì sao trùm có 3 pha thay vì 4, hay vì sao bỏ hệ thống chế tạo. Không có ghi chép, đội sẽ tranh cãi lại chuyện cũ, hoặc tệ hơn, lặp lại sai lầm đã biết. <b>Nhật ký quyết định</b> (decision log; bên lập trình gọi là ADR, Architecture Decision Record, theo cách Michael Nygard đề xuất năm 2011) ghi mỗi quyết định quan trọng thành một mục ngắn:</p>
<table><tr><th>Mục</th><th>Nội dung</th></tr>
<tr><td>Bối cảnh</td><td>Vấn đề là gì, ràng buộc nào (thời gian, tiền, pillar)</td></tr>
<tr><td>Các phương án</td><td>Đã xét những gì, mỗi cái được và mất gì</td></tr>
<tr><td>Quyết định</td><td>Chọn gì, ai chọn, ngày nào</td></tr>
<tr><td>Hệ quả dự kiến</td><td>Điều mong xảy ra và rủi ro chấp nhận</td></tr>
<tr><td>Khi nào xem lại</td><td>Tín hiệu nào cho thấy quyết định sai (tiêu chí xem lại)</td></tr></table>

<h3>Quyết định đảo ngược được hay không</h3>
<p>Trong thư gửi cổ đông năm 2015 của Amazon, Jeff Bezos chia quyết định thành hai loại: loại không quay lại được (ông ví như cửa một chiều) và loại quay lại được (cửa hai chiều). Loại thứ nhất cần chậm và cẩn thận; loại thứ hai nên quyết nhanh, bởi người gần việc nhất. Sai lầm hay gặp là dùng quy trình nặng nề của loại một cho mọi quyết định.</p>
<table><tr><th>Đảo ngược được (quyết nhanh)</th><th>Khó đảo ngược (quyết chậm)</th></tr>
<tr><td>Chỉ số sát thương, thời gian hồi chiêu</td><td>Engine, nền tảng phát hành</td></tr>
<tr><td>Thứ tự màn trong một chương</td><td>Mô hình kiếm tiền sau khi đã phát hành</td></tr>
<tr><td>Màu giao diện, chữ hướng dẫn</td><td>Góc nhìn camera khi đã làm xong nửa số màn</td></tr>
<tr><td>Thử một cơ chế trong prototype</td><td>Cắt một nhân vật đã công bố với người chơi</td></tr></table>
<p>Một quyết định có thể đổi loại theo thời gian: góc camera là cửa hai chiều ở tiền sản xuất, nhưng gần như cửa một chiều khi đã dựng xong nửa số màn. Đó là thêm một lý do để chốt những thứ này sớm.</p>

<h3>Khi nào dừng một tính năng</h3>
<p>Câu hỏi đúng không phải “ta đã bỏ bao nhiêu công vào nó” mà là <b>“từ giờ trở đi, bỏ thêm công vào nó có đáng hơn dùng số công đó cho việc khác không”</b>. Cách làm của người có kinh nghiệm là đặt <b>tiêu chí dừng</b> (kill criteria) ngay khi bắt đầu, lúc đầu óc còn tỉnh táo: “nếu tới ngày X mà chỉ số Y chưa đạt Z, ta dừng hoặc đổi hướng”.</p>

<div class="deep">
<h3>Vì sao người giỏi vẫn quyết định sai: góc nhìn chiều sâu</h3>
<p><b>Bẫy chi phí chìm.</b> Arkes và Blumer (1985) cho thấy người đã trả giá đầy đủ cho vé xem kịch cả mùa đi xem nhiều buổi hơn người được giảm giá, dù số tiền đã trả không lấy lại được trong cả hai trường hợp. Trong làm game, “đã làm 6 tuần rồi” là câu nghe rất hợp lý nhưng không phải lý do để làm tiếp.</p>
<p><b>Thiên kiến nhìn lại.</b> Fischhoff (1975) cho thấy khi đã biết kết quả, người ta tin rằng mình “đã biết từ trước” và đánh giá kết quả đó dễ đoán hơn thực tế. Trong postmortem, điều này làm ta trách quyết định cũ quá nặng. Dòng thời gian ghi lại thông tin <i>lúc đó</i> là cách chống.</p>
<p><b>Thiên kiến kết quả.</b> Baron và Hershey (1988) cho thấy người ta chấm một quyết định tốt hay xấu dựa nhiều vào kết quả, kể cả khi kết quả do may rủi. Annie Duke (2018) gọi thói quen này là “resulting”. Một quyết định tốt có thể ra kết quả xấu và ngược lại; postmortem nên chấm cả hai riêng: <b>quy trình quyết định</b> và <b>kết quả</b>.</p>
<p><b>Tiền-postmortem.</b> Gary Klein (2007) đề xuất “premortem”: trước khi bắt đầu, cả đội tưởng tượng dự án đã thất bại và viết ra lý do. Cách này giúp người ta dám nói rủi ro mà bình thường sẽ giữ trong lòng.</p>
<div class="case"><b>Case study: định dạng postmortem của Game Developer</b><p>Chuyên mục postmortem của Game Developer chạy nhiều năm và được gom thành sách (Postmortems from Game Developer, Austin Grossman biên tập, 2003). Điểm mạnh: định dạng cố định giúp so sánh nhiều dự án, và người đọc thấy các lỗi lặp đi lặp lại ở rất nhiều studio (lịch quá lạc quan, tính năng thêm muộn, công cụ yếu). Giới hạn: bài được viết để đăng công khai, gần như chỉ về game đã phát hành, nên ít nói về những dự án bị huỷ và thường nói giảm những chuyện khó nói. Khi đọc, hãy coi chúng là dữ liệu có chọn lọc, không phải toàn bộ sự thật.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Không đổ lỗi là không ai chịu trách nhiệm.”</b> Mỗi việc cần làm vẫn có người nhận; chỉ có việc trừng phạt vì kể thật là bị bỏ.</li>
<li><b>“Kết quả tốt nghĩa là quyết định đúng.”</b> Có thể chỉ là may. Hỏi: với thông tin lúc đó, quyết định có hợp lý không?</li>
<li><b>“Quyết định quan trọng thì phải họp lâu.”</b> Chỉ quyết định khó đảo ngược mới cần chậm. Quyết định đảo ngược được mà họp lâu là phí thời gian của cả đội.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Quyết nhanh hay chờ thêm thông tin:</b> chờ thì chắc hơn nhưng đội đứng yên. Một cách nhớ: khi đã có khoảng 70% thông tin cần thiết và quyết định đảo ngược được, cứ quyết.</li>
<li><b>Ghi chép kỹ hay nhẹ:</b> ghi mọi thứ thì không ai đọc; không ghi gì thì cãi lại chuyện cũ. Chỉ ghi quyết định ảnh hưởng tới pillar, lịch hoặc nhiều bộ môn.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: giữ hay dừng một tính năng</h3>
<ol>
<li><b>Từ đầu, viết tiêu chí dừng</b>: chỉ số, ngưỡng, ngày kiểm. Ghi vào nhật ký quyết định.</li>
<li><b>Tới ngày kiểm, gom số liệu</b>: playtest, chi phí đã dùng, ước lượng 50% / 90% phần còn lại.</li>
<li><b>Bỏ cột “đã bỏ ra” khỏi bảng so sánh.</b> Chỉ so phần còn lại: công còn cần, giá trị mang lại, pillar phục vụ.</li>
<li><b>So với phương án dùng số công đó cho việc khác.</b></li>
<li><b>Quyết, ghi lại, báo đội.</b> Nếu dừng: lưu prototype và tài liệu, ghi điều đã học.</li>
</ol>
<h3>Ví dụ làm mẫu: móc kéo muối trong “Muối Đen”</h3>
<p>Tính năng: móc kéo (bắn móc vào khối muối để kéo mình hoặc kéo quái). Đã làm 6 tuần·người. Tiêu chí dừng ghi từ đầu: “Sau 2 vòng playtest, ít nhất 50% người chơi tự dùng móc kéo trong trận đánh (không chỉ khi game bắt buộc), và điểm thích trung bình ≥ 3,5/5.” Các con số do bài đặt ra để minh hoạ.</p>
<table><tr><th>Chỉ số</th><th>Ngưỡng</th><th>Kết quả</th></tr>
<tr><td>Tự dùng trong trận</td><td>≥ 50%</td><td>3 / 10 người = 30%</td></tr>
<tr><td>Điểm thích trung bình</td><td>≥ 3,5</td><td>(4 + 3 + 2 + 3 + 4 + 2 + 3 + 3 + 4 + 2) / 10 = 30 / 10 = 3,0</td></tr></table>
<p>Cả hai chỉ số không đạt. Người làm ước lượng phần còn lại: 5 tuần·người (50%), 9 tuần·người (90%). Phương án thay thế: dùng 5 tuần·người đó làm thêm 1 trùm và 4 câu đố muối, phần mà playtest chấm 4,2/5.</p>
<table><tr><th>Phương án</th><th>Công còn cần (50% / 90%)</th><th>Giá trị dự kiến</th><th>Pillar “trận đánh là câu đố”</th></tr>
<tr><td>A. Làm tiếp móc kéo</td><td>5 / 9 tuần·người</td><td>Chưa chứng minh (3,0 / 5)</td><td>Có thể, nếu người chơi dùng</td></tr>
<tr><td>B. Đổi hướng: móc kéo chỉ dùng trong câu đố</td><td>2 / 3 tuần·người</td><td>Trung bình; 2 người chơi khen ở phần câu đố</td><td>Một phần</td></tr>
<tr><td>C. Dừng, chuyển công sang trùm và câu đố</td><td>5 / 7 tuần·người</td><td>Đã chứng minh (4,2 / 5)</td><td>Có</td></tr></table>
<p><b>Quyết định:</b> chọn B trong 2 tuần với tiêu chí dừng mới (≥ 6 / 10 người giải được câu đố móc kéo mà không cần gợi ý); nếu không đạt thì chuyển sang C. 6 tuần đã bỏ ra không xuất hiện trong bảng, vì không lấy lại được trong phương án nào. Đây là quyết định đảo ngược được, nên designer chính và producer quyết trong một buổi họp 30 phút, ghi vào nhật ký.</p>
<h3>Mổ xẻ: một trang postmortem lát cắt dọc của “Muối Đen”</h3>
<ul>
<li><b>Đã đúng:</b> playtest với người lạ từ tuần 3 nên phát hiện sớm câu đố đầu quá khó; tiêu chí mốc có số nên buổi duyệt chỉ mất 1 giờ.</li>
<li><b>Đã sai:</b> khung xương trùm phải làm lại vì đặc tả không ghi trùm cần cúi người đào; móc kéo được làm 6 tuần trước khi có tiêu chí dừng rõ ràng.</li>
<li><b>Viết lại theo kiểu không đổ lỗi:</b> không viết “người làm hình làm sai khung xương”; viết “mẫu đặc tả trùm chưa có mục danh sách tư thế đặc biệt, nên thông tin không tới được người dựng khung xương”.</li>
<li><b>Việc cần làm:</b> thêm mục “tư thế đặc biệt” vào mẫu đặc tả (designer chính, tuần sau); mọi tính năng mới phải có tiêu chí dừng trước khi bắt đầu (producer, áp dụng ngay).</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Postmortem thành buổi kể công hoặc buổi trách nhau</li><li>Có danh sách bài học nhưng không có người nhận, không có hạn</li><li>Chấm quyết định theo kết quả, quên hỏi lúc đó biết gì</li><li>Giữ tính năng vì “đã làm lâu rồi”</li><li>Đặt tiêu chí dừng sau khi đã thấy số liệu</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Postmortem sau mỗi mốc lớn, có dòng thời gian viết trước</li><li>Mỗi người viết riêng trước khi thảo luận chung</li><li>Tối đa 3 việc cần làm, có người nhận và hạn</li><li>Quyết định quan trọng có mục trong nhật ký: bối cảnh, phương án, lý do, tiêu chí xem lại</li><li>Phân loại quyết định đảo ngược được hay không trước khi chọn cách quyết</li><li>Tính năng mới có tiêu chí dừng từ ngày đầu</li><li>Bảng so sánh chỉ có phần còn lại, không có phần đã bỏ ra</li></ul>
</div>`,
    takeaways: [
      "Postmortem không đổ lỗi hỏi hệ thống nào dẫn tới quyết định, và luôn kết thúc bằng việc cần làm có người nhận",
      "Nhật ký quyết định ghi bối cảnh, phương án, lý do và tiêu chí xem lại",
      "Quyết định đảo ngược được thì quyết nhanh; khó đảo ngược thì quyết chậm và chốt sớm",
      "Đặt tiêu chí dừng từ đầu; khi quyết giữ hay bỏ, chỉ so phần còn lại, không tính công đã bỏ"
    ],
    exercise: "Viết một postmortem một trang cho dự án hoặc game jam gần nhất của bạn: dòng thời gian, 3 điều đã đúng, 3 điều đã sai (viết theo kiểu không đổ lỗi), 3 việc cần làm có hạn. Sau đó viết một mục nhật ký quyết định cho một quyết định lớn trong dự án đó.",
    quiz: [
      { q: "Câu nào được viết theo kiểu postmortem không đổ lỗi?", o: ["Nam quá cẩu thả nên bản build mới bị hỏng", "Không có bước kiểm tự động nên lỗi lọt qua", "Cả đội đều có lỗi nên không cần sửa gì", "Lần sau mọi người nên cẩn thận hơn nhiều nữa"], a: 1, e: "Không đổ lỗi tìm chỗ hở trong hệ thống và dẫn tới việc sửa được; nó không phải là bỏ qua trách nhiệm hay chỉ kêu gọi chung chung." },
      { q: "Quyết định nào khó đảo ngược nhất, nên quyết chậm và cẩn thận?", o: ["Chỉnh sát thương của một thanh kiếm", "Đổi thứ tự hai màn trong chương 2", "Đổi engine khi đã làm xong nửa game", "Đổi chữ trên màn hình hướng dẫn"], a: 2, e: "Engine giữa chừng là cửa một chiều: mọi thứ đã làm phải chuyển hoặc làm lại. Ba thứ kia sửa được trong vài giờ." },
      { q: "10 người chấm một tính năng: 4, 3, 2, 3, 4, 2, 3, 3, 4, 2. Tiêu chí dừng là trung bình ≥ 3,5. Kết luận nào đúng?", o: ["Trung bình 3,0, chưa đạt ngưỡng", "Trung bình 3,5, vừa đạt ngưỡng", "Trung bình 3,2, gần đạt ngưỡng", "Trung bình 2,8, không đạt ngưỡng"], a: 0, e: "Tổng 4+3+2+3+4+2+3+3+4+2 = 30; 30 / 10 = 3,0 < 3,5." },
      { q: "Vì sao nên đặt tiêu chí dừng ngay khi bắt đầu một tính năng?", o: ["Để làm vui lòng nhà phát hành", "Để sau này không cần chơi thử nữa", "Để tính năng chắc chắn được giữ", "Để tránh bẫy chi phí chìm về sau"], a: 3, e: "Lúc bắt đầu chưa có công sức nào bị chôn vào, nên ngưỡng đặt ra khách quan hơn. Đặt sau khi đã thấy số liệu thì dễ tự chỉnh ngưỡng cho vừa." },
      { q: "Một quyết định có kết quả tốt. Postmortem nên chấm nó thế nào?", o: ["Đúng, vì kết quả đã chứng minh", "Chấm riêng quy trình và kết quả", "Bỏ qua, vì chỉ cần xem điều sai", "Sai, vì có thể chỉ do may mắn"], a: 1, e: "Thiên kiến kết quả (Baron & Hershey, 1988) làm ta chấm theo kết quả. Hỏi riêng: với thông tin lúc đó, quy trình có hợp lý không?" }
    ]
  }
  );

  // ───────────────────────── Thực hành ─────────────────────────
  G.practice = G.practice || {};
  G.practice.s01 = {
    ex: { title: "Tiêu chí “xong” cho lát cắt dọc của “Muối Đen”", html: `
<table><tr><th>Bộ môn</th><th>Tiêu chí</th><th>Cách kiểm</th></tr>
<tr><td>Thiết kế</td><td>2 câu đố muối, 3 loại quái, 1 trùm chơi được từ đầu tới cuối</td><td>Chơi hết tầng không cần lệnh gỡ lỗi</td></tr>
<tr><td>Thiết kế</td><td>Người lạ hiểu câu đố đầu</td><td>≥ 4/5 người tự giải không cần gợi ý</td></tr>
<tr><td>Hình / tiếng</td><td>Chất lượng gần bản cuối cho 1 tầng</td><td>Trưởng nhóm hình duyệt; không còn hình tạm</td></tr>
<tr><td>Sản xuất</td><td>Đo chi phí 1 tầng</td><td>Ghi người·tuần thực tế, tính lại kế hoạch 6 tầng</td></tr></table>
<p>Lịch 18 tháng: 91 người·tháng, tiền sản xuất chiếm 16 (≈ 17,6%).</p>` },
    steps: [
      "Chọn game của bạn (hoặc một game giả định) và quy mô đội",
      "Lập bảng các mốc: tháng, số người, người·tháng",
      "Viết câu hỏi chính mà mỗi mốc phải trả lời",
      "Viết 3–6 tiêu chí “xong” đo được cho lát cắt dọc, mỗi dòng có cách kiểm",
      "Ghi 3 rủi ro lớn nhất và mốc nào sẽ gỡ từng rủi ro"
    ],
    fields: [["Bảng các mốc (tháng · số người · người·tháng)", "", 6], ["Câu hỏi chính của từng mốc", "", 4], ["Tiêu chí “xong” của lát cắt dọc và cách kiểm", "", 5], ["3 rủi ro lớn và mốc gỡ từng rủi ro", "", 3]],
    check: ["Đủ các mốc từ ý tưởng tới sau phát hành", "Tổng người·tháng được cộng đúng", "Mỗi tiêu chí có con số hoặc cách kiểm cụ thể", "Lát cắt dọc đo được chi phí một đơn vị nội dung", "Mỗi rủi ro lớn được gắn với một mốc"]
  };
  G.practice.s02 = {
    ex: { title: "Đường găng và vùng đệm cho trùm “Thợ Đào Câm”", html: `
<table><tr><th>Việc trên đường găng</th><th>50%</th><th>90%</th><th>Hiệu số</th></tr>
<tr><td>Đặc tả</td><td>3</td><td>5</td><td>2</td></tr><tr><td>Hình + khung xương</td><td>10</td><td>16</td><td>6</td></tr><tr><td>Chuyển động</td><td>12</td><td>20</td><td>8</td></tr><tr><td>Hiệu ứng</td><td>5</td><td>9</td><td>4</td></tr><tr><td>Chơi thử + chỉnh</td><td>4</td><td>8</td><td>4</td></tr></table>
<p>Đường găng 34 ngày; vùng đệm √136 ≈ 12; cam kết 46 ngày. Mốc còn 40 ngày → giảm chuyển động 8 → 6 đoạn, dùng lại hiệu ứng → 29 + √96 ≈ 29 + 10 = 39 ngày.</p>` },
    steps: [
      "Chọn một tính năng và viết pillar nó phục vụ",
      "Chia thành 5–8 việc theo bộ môn, ghi phụ thuộc",
      "Ghi mức 50% và 90% cho từng việc",
      "Tìm đường găng, tính vùng đệm bằng căn bậc hai tổng bình phương hiệu số",
      "Nếu thiếu thời gian, viết thang cắt và tính lại"
    ],
    fields: [["Tính năng và pillar nó phục vụ", "", 2], ["Bảng việc (bộ môn · phụ thuộc · 50% · 90%)", "", 7], ["Đường găng, vùng đệm và lịch cam kết", "", 3], ["Thang cắt nếu thiếu thời gian (và pillar còn giữ)", "", 4]],
    check: ["Mỗi việc ≤ 2 tuần, có bộ môn chịu trách nhiệm", "Có ghi phụ thuộc và chỉ ra đường găng", "Vùng đệm được tính, không phải đoán", "Thang cắt bắt đầu từ thứ ít phục vụ pillar nhất", "Các phép tính đã được kiểm lại"]
  };
  G.practice.s03 = {
    ex: { title: "Giữ hay dừng móc kéo trong “Muối Đen”", html: `
<table><tr><th>Phương án</th><th>Công còn cần (50% / 90%)</th><th>Giá trị</th></tr>
<tr><td>A. Làm tiếp</td><td>5 / 9 tuần·người</td><td>Chưa chứng minh (3,0/5)</td></tr>
<tr><td>B. Chỉ dùng trong câu đố</td><td>2 / 3 tuần·người</td><td>Trung bình</td></tr>
<tr><td>C. Dừng, làm trùm và câu đố</td><td>5 / 7 tuần·người</td><td>Đã chứng minh (4,2/5)</td></tr></table>
<p>Chọn B trong 2 tuần với tiêu chí dừng mới; không đạt thì sang C. 6 tuần đã bỏ ra không có trong bảng.</p>` },
    steps: [
      "Chọn một dự án hoặc game jam đã xong",
      "Viết dòng thời gian các quyết định chính",
      "Viết 3 điều đã đúng và 3 điều đã sai theo kiểu không đổ lỗi",
      "Chọn 3 việc cần làm, có người nhận và hạn",
      "Viết một mục nhật ký quyết định, ghi rõ đảo ngược được hay không và tiêu chí xem lại"
    ],
    fields: [["Dòng thời gian các quyết định chính", "", 4], ["3 điều đã đúng · 3 điều đã sai (không đổ lỗi)", "", 6], ["3 việc cần làm (ai · làm gì · hạn)", "", 3], ["Một mục nhật ký quyết định", "", 5]],
    check: ["Dòng thời gian ghi thông tin lúc đó, không phải nhìn lại", "Không có câu nào trách tính cách một người", "Mỗi điều đã sai dẫn tới một việc làm cụ thể", "Mục nhật ký có phương án, lý do và tiêu chí xem lại", "Phân loại được quyết định đảo ngược được hay không"]
  };

  G.fieldHelp = G.fieldHelp || {};
  G.fieldHelp.s01 = [
    ["Mỗi giai đoạn kéo dài mấy tháng, bao nhiêu người? Nhân lại ra người·tháng rồi cộng tổng.", "Ý tưởng: tháng 1, 2 người, 2\nTiền sản xuất: tháng 2–5, 4 người, 16\nSản xuất: tháng 6–12, 6 người, 42\nAlpha → beta: 13–15, 6 người, 18\nBeta → phát hành: 16–17, 5 người, 10\nSau phát hành: 18, 3 người, 3\nTổng 91 người·tháng"],
    ["Mỗi mốc gỡ câu hỏi lớn nào? Viết một câu cho mỗi mốc.", "Ý tưởng: có đáng làm không?\nTiền sản xuất: vòng chơi có vui không?\nLát cắt dọc: bản cuối ra sao, một tầng tốn bao nhiêu?\nAlpha: đủ tính năng chưa?\nBeta: đủ nội dung và ổn chưa?"],
    ["Mỗi dòng có con số hoặc cách kiểm không? Người khác đọc có tự kiểm được không?", "1 tầng 15 phút chơi, hết hình tạm (trưởng nhóm hình duyệt)\n≥ 4/5 người lạ tự giải câu đố đầu\n≥ 4/5 người nói muốn chơi tầng tiếp\nGhi người·tuần thực tế của 1 tầng"],
    ["Điều gì có thể làm dự án vỡ? Mốc nào là lúc sớm nhất biết được?", "Cơ chế muối không vui → tiền sản xuất\nChi phí 1 tầng cao hơn dự tính → lát cắt dọc\nCác hệ thống không ghép được → alpha"]
  ];
  G.fieldHelp.s02 = [
    ["Tính năng là gì, và nó phục vụ pillar nào của game?", "Trùm “Thợ Đào Câm”, phục vụ pillar “mỗi trận đánh là một câu đố”."],
    ["Mỗi việc thuộc bộ môn nào, chờ việc nào, và mức 50% / 90% là bao nhiêu ngày?", "1 Đặc tả · Thiết kế · — · 3 / 5\n2 Greybox · Màn · 1 · 4 / 7\n3 Hình + khung xương · Hình · 1 · 10 / 16\n4 Chuyển động · Hoạt hình · 3 · 12 / 20\n5 Hành vi · Lập trình · 1, 2 · 8 / 14\n6 Hiệu ứng · VFX · 4 · 5 / 9\n7 Chơi thử · Thiết kế · 5, 6 · 4 / 8"],
    ["Chuỗi dài nhất là chuỗi nào? Bình phương các hiệu số trên chuỗi đó, cộng lại, lấy căn.", "Đường găng 1 → 3 → 4 → 6 → 7 = 34 ngày\nHiệu số 2, 6, 8, 4, 4 → 136 → √136 ≈ 12\nCam kết 46 ngày"],
    ["Thiếu bao nhiêu ngày? Đi xuống thang: giảm, tái sử dụng, đơn giản hoá, dời, bỏ.", "Thiếu 6 ngày.\nGiảm chuyển động 8 → 6 đoạn; dùng lại hiệu ứng bụi muối.\nMới: 29 + √96 ≈ 39 ngày. Giữ cơ chế muối trong trận và 2 vòng chơi thử."]
  ];
  G.fieldHelp.s03 = [
    ["Những quyết định nào đổi hướng dự án, và lúc đó đội biết gì?", "Tuần 2: chọn cơ chế muối (đã có prototype).\nTuần 5: bắt đầu móc kéo, chưa có tiêu chí dừng.\nTuần 9: chơi thử với người lạ lần đầu."],
    ["Viết về hệ thống và quyết định, không viết về tính cách người.", "Đúng: playtest người lạ từ tuần 3; tiêu chí mốc có số; dùng lại công cụ cũ.\nSai: mẫu đặc tả thiếu mục tư thế đặc biệt; móc kéo không có tiêu chí dừng; không có bước kiểm bản build tự động."],
    ["Ai làm, làm gì, trước ngày nào? Tối đa 3 việc.", "Designer chính: thêm mục tư thế vào mẫu đặc tả, tuần sau.\nProducer: tính năng mới phải có tiêu chí dừng, áp dụng ngay.\nLập trình: thêm bước kiểm bản build, 2 tuần."],
    ["Bối cảnh · các phương án · quyết định · đảo ngược được không · khi nào xem lại?", "Bối cảnh: móc kéo đạt 30% tự dùng, 3,0/5.\nPhương án: làm tiếp / chỉ dùng trong câu đố / dừng.\nQuyết định: chỉ dùng trong câu đố, 2 tuần (đảo ngược được).\nXem lại: nếu < 6/10 người tự giải được thì dừng."]
  ];

  G.references = G.references || {};
  G.references.s01 = {
    play: ["Xem: Double Fine Adventure (loạt phim tài liệu theo quá trình làm Broken Age)", "Xem: các phim tài liệu về quá trình làm game của kênh Noclip", "Chơi một game có bản demo cũ và bản cuối để so lát cắt dọc với bản phát hành"],
    read: ["Blood, Sweat, and Pixels – Jason Schreier (nhiều câu chuyện về các mốc và crunch)", "The Game Production Handbook – Heather Maxwell Chandler (các giai đoạn sản xuất)", "Agile Game Development with Scrum – Clinton Keith (mốc và vòng lặp ngắn trong làm game)"]
  };
  G.references.s02 = {
    play: ["Shovel Knight (so bản gốc với các chiến dịch cập nhật sau này)", "Chơi lại một game jam của bạn và ghi lại việc nào tốn thời gian hơn dự tính"],
    read: ["Software Estimation: Demystifying the Black Art – Steve McConnell (ước lượng bằng khoảng, hình nón bất định)", "Critical Chain – Eliyahu M. Goldratt (vùng đệm cho cả chuỗi)", "The Mythical Man-Month – Frederick P. Brooks Jr. (vì sao thêm người không cứu được dự án trễ)"]
  };
  G.references.s03 = {
    play: ["Đọc một postmortem trên Game Developer (gamedeveloper.com) và ghi lại các mục “đã sai” lặp lại", "Chơi một game có tính năng bị bỏ trong lúc làm (thường được kể trong postmortem hoặc phỏng vấn) và đoán vì sao"],
    read: ["Blameless PostMortems and a Just Culture – John Allspaw (Etsy, 2012)", "Thinking in Bets – Annie Duke (quyết định và kết quả là hai chuyện khác nhau)", "Performing a Project Premortem – Gary Klein (Harvard Business Review, 2007)", "Postmortems from Game Developer – Austin Grossman biên tập"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      snChandlerProd: { t: "The Game Production Handbook (sách)", by: "Heather Maxwell Chandler", y: 2006 },
      snKeith: { t: "Agile Game Development with Scrum (sách)", by: "Clinton Keith", y: 2010 },
      snMcConnell: { t: "Software Estimation: Demystifying the Black Art (sách)", by: "Steve McConnell", y: 2006 },
      snParkinson: { t: "Parkinson's Law (The Economist)", by: "C. Northcote Parkinson", y: 1955 },
      snGoldratt: { t: "Critical Chain (sách)", by: "Eliyahu M. Goldratt", y: 1997 },
      snBrooks: { t: "The Mythical Man-Month (sách)", by: "Frederick P. Brooks Jr.", y: 1975 },
      snAllspaw: { t: "Blameless PostMortems and a Just Culture (Etsy Code as Craft)", by: "John Allspaw", y: 2012 },
      snNygard: { t: "Documenting Architecture Decisions", by: "Michael Nygard", y: 2011 },
      snBezos: { t: "2015 Letter to Shareholders (Amazon)", by: "Jeff Bezos", y: 2016 },
      snArkes: { t: "The psychology of sunk cost (Organizational Behavior and Human Decision Processes)", by: "Hal Arkes, Catherine Blumer", y: 1985 },
      snFischhoff: { t: "Hindsight ≠ foresight: The effect of outcome knowledge on judgment under uncertainty (Journal of Experimental Psychology: Human Perception and Performance)", by: "Baruch Fischhoff", y: 1975 },
      snBaron: { t: "Outcome bias in decision evaluation (Journal of Personality and Social Psychology)", by: "Jonathan Baron, John Hershey", y: 1988 },
      snDuke: { t: "Thinking in Bets (sách)", by: "Annie Duke", y: 2018 },
      snKlein: { t: "Performing a Project Premortem (Harvard Business Review)", by: "Gary Klein", y: 2007 },
      snGrossman: { t: "Postmortems from Game Developer (sách)", by: "Austin Grossman", y: 2003 }
    });
    I.s01 = { tags: ["nganh", "minh-hoa"], src: [S.snChandlerProd, S.snKeith, S.snMcConnell, S.snParkinson, S.schreier].filter(Boolean), note: "Tên và ranh giới các mốc khác nhau giữa các studio; bảng trong bài là cách chia phổ biến. Lịch 18 tháng, chi phí và các con số của “Muối Đen” là số minh hoạ, đã tính lại. Chi tiết về Destiny lấy theo sách của Jason Schreier." };
    I.s02 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.snMcConnell, S.snGoldratt, S.snBrooks, S.buehler, S.snParkinson].filter(Boolean), note: "Cách tính vùng đệm bằng căn bậc hai tổng bình phương là một cách phổ biến khi áp dụng chuỗi găng, giả định các việc trễ độc lập. Ngưỡng “phải có” khoảng 60% là khuyến nghị của DSDM. Các con số của trùm “Thợ Đào Câm” là số minh hoạ, đã tính lại." };
    I.s03 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.snAllspaw, S.snNygard, S.snBezos, S.snArkes, S.snFischhoff, S.snBaron, S.snDuke, S.snKlein, S.snGrossman].filter(Boolean), note: "Ý “khoảng 70% thông tin thì quyết” là một cách nhớ phổ biến, không phải kết quả nghiên cứu. Số liệu playtest của móc kéo là số minh hoạ, đã tính lại." };
  }
})();
