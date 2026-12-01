// Bài chuyên sâu theo ngành (phần 2): UX/UI, Narrative, Quest, Content, Technical, Lead.
window.GD = window.GD || {};
GD.trackLessons = GD.trackLessons || [];

GD.trackLessons.push(
  // ───── UX / UI ─────
  {
    id: "ux1", track: "ux", tier: 3, time: "45 phút",
    title: "Luồng màn hình và wireframe",
    summary: "Vẽ đường đi của người chơi qua các màn hình trước khi vẽ bất kỳ nút bấm nào.",
    goals: ["Vẽ user flow cho một tác vụ", "Tổ chức kiến trúc thông tin", "Làm wireframe mức thấp rồi mức cao"],
    body: `
<h3>User flow trước, giao diện sau</h3>
<p>Chọn một tác vụ (ví dụ: trang bị vũ khí mới) và vẽ từng bước: Màn chính → Kho đồ → Chọn món → So sánh → Trang bị → Quay lại. Đếm số lần bấm. Mỗi lần bấm bớt được là một lần người chơi đỡ khó chịu.</p>
<h3>Kiến trúc thông tin</h3>
<p>Nhóm chức năng theo cách người chơi nghĩ, không theo cách hệ thống lưu. Người chơi nghĩ “đồ của nhân vật này”, không nghĩ “bảng item_slots”. Tác vụ dùng nhiều nhất phải nông nhất (ít bước nhất).</p>
<h3>Mức độ chi tiết của wireframe</h3>
<ul><li><b>Thấp</b>: ô vuông, chữ, mũi tên. Mục đích: đúng luồng, đúng thứ bậc.</li>
<li><b>Cao</b>: kích thước thật, trạng thái nút (thường, chọn, khoá, thông báo đỏ).</li>
<li><b>Prototype bấm được</b> (Figma): cho người khác thử trước khi lập trình.</li></ul>
<div class="callout">Đừng quên các màn hình trạng thái: kho đầy, chưa có đồ, đang tải, lỗi mạng.</div>`,
    takeaways: ["User flow và số lần bấm trước tiên", "Tổ chức theo cách người chơi nghĩ", "Wireframe có đủ trạng thái rỗng, đầy, lỗi"],
    exercise: "Vẽ user flow và wireframe mức thấp cho tác vụ “nâng cấp vũ khí” trong một game nhập vai, gồm cả trạng thái thiếu nguyên liệu và kho đầy. Đếm số lần bấm và tìm cách giảm.",
    quiz: [
      { q: "Tác vụ dùng nhiều nhất nên nằm ở đâu?", o: ["Sâu trong menu", "Nông nhất, ít bước nhất", "Trong cài đặt", "Không quan trọng"], a: 1, e: "Giảm thao tác cho việc người chơi làm thường xuyên." },
      { q: "Mục đích của wireframe mức thấp là?", o: ["Chọn màu", "Kiểm tra luồng và thứ bậc thông tin", "Làm hiệu ứng", "Viết code"], a: 1, e: "Chi tiết thị giác để sau." }
    ],
    practice: {
      ex: { title: "Rút gọn luồng nâng cấp", html: `<p>Ban đầu: Màn chính → Menu → Thợ rèn → Chọn vũ khí → Nâng cấp → Xác nhận = 6 lần bấm. Cải tiến: nút “Nâng cấp” ngay trong chi tiết vũ khí ở kho đồ → 3 lần bấm. Trạng thái thiếu nguyên liệu: nút mờ + hiện nguyên liệu thiếu và nơi kiếm.</p>` },
      steps: ["Chọn tác vụ và vẽ user flow hiện tại", "Đếm số lần bấm", "Vẽ wireframe mức thấp cho từng màn", "Thêm màn hình trạng thái và rút gọn luồng"],
      fields: [["User flow ban đầu và số lần bấm", "", 3], ["Wireframe từng màn (mô tả hoặc link Figma)", "", 5], ["Trạng thái đặc biệt và luồng rút gọn", "", 4]],
      check: ["Có đếm số lần bấm trước và sau", "Có trạng thái rỗng/thiếu/lỗi", "Nhóm theo cách người chơi nghĩ"]
    }
  },
  {
    id: "ux2", track: "ux", tier: 3, time: "40 phút",
    title: "HUD và phản hồi trong trận",
    summary: "Bốn loại giao diện trong game, thứ bậc thông tin và nguyên tắc phản hồi ngay lập tức.",
    goals: ["Phân biệt 4 loại UI trong game", "Xếp thứ bậc thông tin HUD", "Thiết kế phản hồi đa kênh"],
    body: `
<h3>Bốn loại UI</h3>
<ul><li><b>Diegetic</b>: nằm trong thế giới, nhân vật cũng thấy (đồng hồ đeo tay, máu hiện trên bộ giáp).</li>
<li><b>Non-diegetic</b>: lớp phủ chỉ người chơi thấy (thanh máu góc màn hình).</li>
<li><b>Spatial</b>: đặt trong không gian 3D nhưng nhân vật không thấy (đường viền vật tương tác).</li>
<li><b>Meta</b>: hiệu ứng lên màn hình thể hiện trạng thái (màn hình đỏ khi sắp chết).</li></ul>
<h3>Thứ bậc HUD</h3>
<p>Hỏi: người chơi cần thông tin này <b>bao lâu một lần</b> và <b>trong bao lâu</b>? Máu, đạn: liên tục → gần tầm mắt. Nhiệm vụ: thỉnh thoảng → góc màn hình, có thể ẩn. Thông tin hiếm: chỉ hiện khi thay đổi.</p>
<h3>Phản hồi đa kênh</h3>
<p>Một sự kiện quan trọng (bị trúng đòn) nên báo qua nhiều kênh: hình (nháy đỏ, chỉ hướng), âm thanh, rung tay cầm. Người chơi không nhìn thấy kênh này thì vẫn nhận được kênh kia.</p>`,
    takeaways: ["Chọn loại UI theo mức đắm chìm mong muốn", "Thứ bậc theo tần suất và thời gian cần", "Sự kiện quan trọng báo qua nhiều kênh"],
    exercise: "Thiết kế HUD cho một game hành động: liệt kê mọi thông tin, xếp theo tần suất, chọn loại UI cho mỗi thông tin, và mô tả phản hồi đa kênh cho 3 sự kiện quan trọng.",
    quiz: [
      { q: "Thanh máu hiện trên lưng bộ giáp nhân vật là loại UI gì?", o: ["Non-diegetic", "Diegetic", "Meta", "Spatial"], a: 1, e: "Nó tồn tại trong thế giới game." },
      { q: "Vì sao phản hồi nên đa kênh?", o: ["Cho vui", "Để người chơi nhận được dù bỏ lỡ một kênh", "Bắt buộc", "Tăng hiệu năng"], a: 1, e: "Đồng thời giúp tiếp cận người khiếm thị hoặc khiếm thính." }
    ],
    practice: {
      ex: { title: "Bảng thông tin HUD", html: `<table><tr><th>Thông tin</th><th>Tần suất</th><th>Loại UI</th><th>Vị trí</th></tr><tr><td>Máu</td><td>Liên tục</td><td>Non-diegetic + meta khi thấp</td><td>Dưới trái</td></tr><tr><td>Đạn</td><td>Liên tục</td><td>Diegetic trên súng</td><td>Trên súng</td></tr><tr><td>Mục tiêu</td><td>Thỉnh thoảng</td><td>Spatial (điểm đánh dấu)</td><td>Trong thế giới</td></tr></table>` },
      steps: ["Liệt kê mọi thông tin người chơi cần", "Xếp theo tần suất và thời gian cần", "Chọn loại UI và vị trí", "Thiết kế phản hồi đa kênh cho 3 sự kiện"],
      fields: [["Bảng thông tin HUD", "", 7], ["Phản hồi đa kênh cho 3 sự kiện", "", 4]],
      check: ["Thông tin liên tục ở gần tầm mắt", "Có ít nhất một loại UI không phải non-diegetic", "Mỗi sự kiện quan trọng có ≥ 2 kênh"]
    }
  },
  {
    id: "ux3", track: "ux", tier: 4, time: "45 phút",
    title: "Nghiên cứu người chơi và accessibility",
    summary: "Kiểm thử khả dụng, đánh giá theo nguyên tắc, và các tuỳ chọn tiếp cận nên có.",
    goals: ["Chạy kiểm thử khả dụng 5 người", "Đánh giá giao diện theo nguyên tắc", "Lập danh sách tuỳ chọn tiếp cận"],
    body: `
<h3>Kiểm thử khả dụng</h3>
<p>Giao cho người chơi một nhiệm vụ cụ thể (“hãy trang bị chiếc mũ mới”), yêu cầu họ nói to suy nghĩ, ghi lại: thời gian hoàn thành, chỗ do dự, lỗi bấm.</p>
<p>Bao nhiêu người là đủ? Mô hình của Jakob Nielsen (2000) cho rằng khoảng 5 người cùng kiểu người dùng phát hiện được khoảng 85% vấn đề, với giả định mỗi người gặp trung bình khoảng 31% số vấn đề. Các phân tích sau chỉ ra: vấn đề hiếm (chỉ 10% người gặp) cần khoảng 18 người mới có 85% cơ hội thấy một lần, và nhóm người chơi khác nhau cần thử riêng. Cách dùng thực tế: nhiều vòng nhỏ 5 người, sửa giữa các vòng, thay vì một vòng lớn.</p>
<h3>Đánh giá theo nguyên tắc (heuristic)</h3>
<ul><li>Trạng thái hệ thống luôn hiển thị.</li><li>Nhất quán: cùng nút, cùng chức năng ở mọi màn.</li>
<li>Cho phép hoàn tác (huỷ bán đồ).</li><li>Ngăn lỗi trước khi xảy ra (hỏi lại khi bán món hiếm).</li><li>Nhận ra thay vì phải nhớ (hiện biểu tượng phím).</li></ul>
<h3>Tuỳ chọn tiếp cận nên có</h3>
<ul><li>Phụ đề chỉnh cỡ, có nền, ghi tên người nói.</li><li>Đổi phím hoàn toàn, chế độ giữ ↔ bấm.</li>
<li>Chế độ mù màu, không truyền thông tin chỉ bằng màu.</li><li>Giảm rung, nháy, chuyển động camera.</li><li>Tuỳ chọn độ khó hoặc hỗ trợ.</li></ul>`,
    takeaways: ["5 người thử với nhiệm vụ cụ thể là đủ để bắt đầu", "Đánh giá theo nguyên tắc tìm lỗi nhanh", "Tuỳ chọn tiếp cận cơ bản không tốn nhiều"],
    exercise: "Chạy kiểm thử khả dụng (hoặc mô phỏng) trên menu của một game với 3 nhiệm vụ, đánh giá theo 5 nguyên tắc, và đề xuất bộ tuỳ chọn tiếp cận cho game đó.",
    quiz: [
      { q: "Hỏi lại khi người chơi bán món hiếm là nguyên tắc nào?", o: ["Nhất quán", "Ngăn lỗi", "Thẩm mỹ", "Tốc độ"], a: 1, e: "Ngăn hành động khó khôi phục." },
      { q: "Vì sao không truyền thông tin chỉ bằng màu?", o: ["Tốn bộ nhớ", "Người mù màu không phân biệt được", "Xấu", "Engine không hỗ trợ"], a: 1, e: "Cần kèm biểu tượng, hình dạng hoặc chữ." }
    ],
    practice: {
      ex: { title: "Kết quả kiểm thử 3 nhiệm vụ", html: `<table><tr><th>Nhiệm vụ</th><th>Hoàn thành</th><th>Thời gian TB</th><th>Vấn đề</th></tr><tr><td>Trang bị mũ</td><td>5/5</td><td>12 giây</td><td>—</td></tr><tr><td>Bán 3 món</td><td>3/5</td><td>48 giây</td><td>Không thấy chọn nhiều</td></tr><tr><td>Đổi phím nhảy</td><td>2/5</td><td>70 giây</td><td>Cài đặt nằm sâu 4 cấp</td></tr></table>` },
      steps: ["Chọn game và 3 nhiệm vụ", "Cho người chơi thử, ghi thời gian và vấn đề", "Đánh giá theo 5 nguyên tắc", "Đề xuất bộ tuỳ chọn tiếp cận"],
      fields: [["3 nhiệm vụ và kết quả", "", 5], ["Đánh giá theo nguyên tắc", "", 5], ["Bộ tuỳ chọn tiếp cận đề xuất", "", 4]],
      check: ["Có số liệu thời gian và tỉ lệ hoàn thành", "Vấn đề gắn với nguyên tắc cụ thể", "Tuỳ chọn tiếp cận phủ hình, tiếng, điều khiển"]
    }
  },

  // ───── NARRATIVE ─────
  {
    id: "na1", track: "narrative", tier: 3, time: "45 phút",
    title: "Cấu trúc câu chuyện cho game",
    summary: "Chia câu chuyện thành các nhịp và khớp nhịp kể với nhịp chơi.",
    goals: ["Dùng cấu trúc 3 hồi cho game", "Viết bảng nhịp (beat sheet)", "Khớp nhịp truyện với nhịp gameplay"],
    body: `
<h3>Ba hồi trong game</h3>
<ul><li><b>Hồi 1</b> (~25%): giới thiệu thế giới, mục tiêu, sự kiện kích động. Gameplay: dạy cơ chế.</li>
<li><b>Hồi 2</b> (~50%): thử thách tăng, đồng minh, phản bội, điểm giữa đổi hướng. Gameplay: mở rộng hệ thống.</li>
<li><b>Hồi 3</b> (~25%): khủng hoảng, đối đầu, kết thúc. Gameplay: kiểm tra mọi kỹ năng.</li></ul>
<h3>Bảng nhịp</h3>
<p>Mỗi nhịp là một thay đổi: nhân vật biết điều mới, mất thứ gì đó, chọn hướng đi. Ghi cùng lúc: nhịp truyện, gameplay đi kèm, cảm xúc người chơi.</p>
<h3>Khớp truyện và chơi</h3>
<p>Cắt cảnh dài ngay sau trận boss căng thẳng là lúc nghỉ tốt. Cắt cảnh dài ngay khi người chơi vừa có kỹ năng mới là lúc tồi. Người chơi thường muốn <b>làm</b> nhiều hơn <b>xem</b>.</p>`,
    takeaways: ["Mỗi hồi gắn với một giai đoạn gameplay", "Mỗi nhịp là một thay đổi", "Đặt cắt cảnh ở khoảng nghỉ, không ở lúc người chơi muốn chơi"],
    exercise: "Viết bảng nhịp 12 nhịp cho một game phiêu lưu 8 giờ, mỗi nhịp gồm: sự kiện truyện, gameplay đi kèm, cảm xúc mong muốn, và vị trí cắt cảnh.",
    quiz: [
      { q: "Một nhịp (beat) trong câu chuyện là gì?", o: ["Một đoạn nhạc", "Một thay đổi trong tình thế hoặc nhân vật", "Một màn chơi", "Một câu thoại"], a: 1, e: "Không có thay đổi thì không có nhịp." },
      { q: "Thời điểm nào không nên chèn cắt cảnh dài?", o: ["Sau boss", "Ngay khi người chơi vừa nhận kỹ năng mới", "Cuối chương", "Đầu game"], a: 1, e: "Lúc đó người chơi muốn thử kỹ năng ngay." }
    ],
    practice: {
      ex: { title: "4 nhịp đầu", html: `<table><tr><th>#</th><th>Truyện</th><th>Gameplay</th><th>Cảm xúc</th></tr><tr><td>1</td><td>Làng bị tấn công</td><td>Dạy di chuyển, né</td><td>Hoảng loạn</td></tr><tr><td>2</td><td>Gặp người thầy</td><td>Dạy chiến đấu</td><td>Hy vọng</td></tr><tr><td>3</td><td>Thầy bị bắt</td><td>Boss đầu tiên</td><td>Tức giận</td></tr><tr><td>4</td><td>Lên đường</td><td>Mở bản đồ</td><td>Tự do</td></tr></table>` },
      steps: ["Viết tóm tắt câu chuyện 3 câu", "Chia 12 nhịp theo 3 hồi", "Gắn gameplay và cảm xúc cho từng nhịp", "Đánh dấu vị trí cắt cảnh và kiểm tra thời điểm"],
      fields: [["Tóm tắt 3 câu", "", 3], ["Bảng 12 nhịp", "#: truyện · gameplay · cảm xúc · cắt cảnh?", 12]],
      check: ["Mỗi nhịp là một thay đổi", "Gameplay khớp với nhịp truyện", "Cắt cảnh không chặn lúc người chơi muốn chơi"]
    }
  },
  {
    id: "na2", track: "narrative", tier: 3, time: "40 phút",
    title: "Viết thoại và văn bản trong game",
    summary: "Ngắn, có giọng, đọc được trong lúc chơi, và sẵn sàng để dịch.",
    goals: ["Viết thoại ngắn có giọng riêng", "Viết “bark” cho hệ thống", "Viết thân thiện với bản địa hoá"],
    body: `
<h3>Ngắn hơn bạn nghĩ</h3>
<p>Người chơi đọc trong lúc làm việc khác. Một dòng thoại nên dưới 2 dòng hiển thị. Cắt mọi chữ không mang thông tin hay cảm xúc.</p>
<h3>Giọng nhân vật</h3>
<p>Che tên người nói đi, người đọc vẫn đoán được ai đang nói: đó là giọng tốt. Cho mỗi nhân vật 2–3 đặc điểm lời nói (câu ngắn cộc, hay hỏi ngược, dùng từ cổ).</p>
<h3>Bark: thoại hệ thống</h3>
<p>Câu ngắn kẻ địch/đồng đội nói khi có sự kiện: phát hiện người chơi, nạp đạn, đồng đội ngã. Viết 3–5 biến thể mỗi sự kiện để không lặp lại nhàm chán.</p>
<h3>Thân thiện với bản địa hoá</h3>
<ul><li>Mỗi dòng có ID riêng (<code>npc_smith_greet_01</code>).</li><li>Không ghép câu từ mảnh (“Bạn nhận được” + số + “vàng”) vì ngữ pháp mỗi ngôn ngữ khác nhau.</li>
<li>Để dư 30% độ dài cho ngôn ngữ dài hơn.</li><li>Ghi chú ngữ cảnh cho người dịch.</li></ul>`,
    takeaways: ["Dưới 2 dòng hiển thị mỗi câu", "Che tên vẫn đoán được người nói", "Có ID, không ghép mảnh câu, có ghi chú ngữ cảnh"],
    exercise: "Viết một đoạn thoại 8 dòng giữa 2 nhân vật có giọng khác biệt, và 3 bộ bark (mỗi bộ 4 biến thể) cho kẻ địch, tất cả kèm ID và ghi chú cho người dịch.",
    quiz: [
      { q: "Vì sao không nên ghép câu từ nhiều mảnh?", o: ["Tốn bộ nhớ", "Ngữ pháp các ngôn ngữ khác nhau, dịch sẽ sai", "Khó đọc", "Không vấn đề gì"], a: 1, e: "Trật tự từ thay đổi theo ngôn ngữ." },
      { q: "Bark là gì?", o: ["Tiếng chó", "Câu thoại ngắn hệ thống phát theo sự kiện", "Cắt cảnh", "Nhạc nền"], a: 1, e: "Bark phản hồi hành động của người chơi." }
    ],
    practice: {
      ex: { title: "Bảng thoại có ID", html: `<table><tr><th>ID</th><th>Người nói</th><th>Thoại</th><th>Ghi chú dịch</th></tr><tr><td>smith_greet_01</td><td>Thợ rèn</td><td>Lại gãy à? Đưa đây.</td><td>Cộc lốc nhưng quý người chơi</td></tr><tr><td>guard_spot_01</td><td>Lính</td><td>Ai đó!</td><td>Hét, phát hiện</td></tr><tr><td>guard_spot_02</td><td>Lính</td><td>Có kẻ lạ!</td><td>Biến thể</td></tr></table>` },
      steps: ["Đặt 2–3 đặc điểm lời nói cho mỗi nhân vật", "Viết đoạn thoại 8 dòng", "Viết 3 bộ bark × 4 biến thể", "Gắn ID và ghi chú dịch"],
      fields: [["Đặc điểm giọng của 2 nhân vật", "", 2], ["Đoạn thoại 8 dòng (ID · người nói · thoại)", "", 8], ["3 bộ bark", "", 6]],
      check: ["Che tên vẫn nhận ra người nói", "Mỗi dòng dưới 2 dòng hiển thị", "Có ID và ghi chú dịch"]
    }
  },
  {
    id: "na3", track: "narrative", tier: 4, time: "50 phút",
    title: "Thiết kế phân nhánh và trạng thái",
    summary: "Nhánh – nút thắt, biến ghi nhớ, phản ứng trì hoãn; và công cụ Ink/Twine.",
    goals: ["Dùng mô hình nhánh – nút thắt", "Thiết kế biến trạng thái", "Tạo hệ quả trì hoãn có ý nghĩa"],
    body: `
<h3>Mô hình nhánh – nút thắt</h3>
<p>Câu chuyện tách nhánh ở lựa chọn, rồi hội tụ lại ở các nút thắt (sự kiện bắt buộc). Giữa các nút thắt, các nhánh có nội dung riêng. Kiểm soát được khối lượng viết.</p>
<h3>Biến trạng thái</h3>
<p>Thay vì tách cả câu chuyện, ghi nhớ lựa chọn vào biến: <code>cuu_dan_lang = true</code>, <code>danh_tieng += 10</code>. Sau đó đổi chi tiết nhỏ: NPC chào khác, giá rẻ hơn, một nhân vật xuất hiện ở cảnh cuối.</p>
<h3>Hệ quả trì hoãn</h3>
<p>Lựa chọn ở chương 1 được nhắc lại ở chương 4 tạo cảm giác thế giới “nhớ” người chơi. Một hệ quả trì hoãn có giá trị hơn ba hệ quả tức thì.</p>
<h3>Công cụ</h3>
<p><b>Twine</b> (kéo thả, xuất HTML) và <b>Ink</b> (viết như văn bản, tích hợp Unity) rất hợp để thử phân nhánh nhanh.</p>`,
    takeaways: ["Nhánh – nút thắt kiểm soát khối lượng nội dung", "Biến trạng thái tạo hệ quả rẻ", "Hệ quả trì hoãn làm thế giới có trí nhớ"],
    exercise: "Viết một câu chuyện tương tác ngắn (Twine hoặc Ink, hoặc sơ đồ) có 3 lựa chọn lớn, 2 nút thắt, ít nhất 3 biến trạng thái và 1 hệ quả trì hoãn.",
    quiz: [
      { q: "Lợi ích chính của nút thắt (bottleneck)?", o: ["Thêm kết thúc", "Hội tụ các nhánh, kiểm soát khối lượng viết", "Bỏ lựa chọn", "Tăng độ khó"], a: 1, e: "Các nhánh gặp lại ở sự kiện chung." },
      { q: "NPC chào người chơi khác đi vì đã cứu làng là ví dụ của?", o: ["Phân nhánh toàn bộ", "Biến trạng thái tạo hệ quả nhỏ", "Bark", "Cắt cảnh"], a: 1, e: "Một biến ghi nhớ đổi chi tiết nhỏ." }
    ],
    practice: {
      ex: { title: "Đoạn Ink mẫu", html: `<pre>VAR cuu_dan_lang = false
=== lang_chay ===
Làng đang cháy. Kẻ thù chạy về phía rừng.
* [Cứu dân làng] ~ cuu_dan_lang = true
  -> nut_that_1
* [Đuổi theo kẻ thù]
  -> nut_that_1
=== nut_that_1 ===
{cuu_dan_lang: Bà lão đưa bạn tấm bản đồ cũ.|Làng im lặng khi bạn đi qua.}</pre>` },
      steps: ["Vẽ sơ đồ 3 lựa chọn và 2 nút thắt", "Định nghĩa ít nhất 3 biến trạng thái", "Viết nội dung (Twine/Ink hoặc văn bản)", "Đặt 1 hệ quả trì hoãn ở cuối"],
      fields: [["Sơ đồ nhánh – nút thắt", "", 5], ["Biến trạng thái và nơi dùng", "", 3], ["Hệ quả trì hoãn", "", 2], ["Link Twine/Ink (nếu có)", "", 1]],
      check: ["Các nhánh hội tụ ở nút thắt", "Mỗi biến được dùng lại ít nhất một lần", "Hệ quả trì hoãn cách lựa chọn ít nhất một nút thắt"]
    }
  },

  // ───── QUEST ─────
  {
    id: "qu1", track: "quest", tier: 3, time: "40 phút",
    title: "Giải phẫu một nhiệm vụ",
    summary: "Mồi, mục tiêu, biến cố, phần thưởng, kết: cấu trúc giúp nhiệm vụ đáng nhớ hơn “giết 10 con sói”.",
    goals: ["Dùng cấu trúc 5 phần", "Phân loại nhiệm vụ", "Thêm biến cố có ý nghĩa"],
    body: `
<h3>Năm phần của nhiệm vụ</h3>
<ol><li><b>Mồi (hook)</b>: lý do người chơi quan tâm, gắn với nhân vật cụ thể.</li>
<li><b>Mục tiêu</b>: rõ ràng, đo được.</li><li><b>Biến cố</b>: điều bất ngờ làm thay đổi tình huống.</li>
<li><b>Phần thưởng</b>: vật chất và cảm xúc (câu chuyện, quan hệ).</li><li><b>Kết</b>: hệ quả nhìn thấy được trong thế giới.</li></ol>
<h3>Các dạng mục tiêu</h3>
<p>Đi tới, tiêu diệt, thu thập, hộ tống, bảo vệ, điều tra, thuyết phục. Kết hợp 2–3 dạng trong một nhiệm vụ để tránh đơn điệu; hạn chế hộ tống (dễ gây khó chịu).</p>
<h3>Biến cố biến nhiệm vụ thường thành đáng nhớ</h3>
<p>“Giết con sói ăn trộm gà” → hoá ra sói đang bảo vệ đàn con, kẻ trộm thật là người hàng xóm. Người chơi phải chọn.</p>`,
    takeaways: ["Mồi – Mục tiêu – Biến cố – Thưởng – Kết", "Kết hợp 2–3 dạng mục tiêu", "Biến cố tạo lựa chọn và ký ức"],
    exercise: "Lấy một nhiệm vụ nhàm chán (“thu thập 10 thảo dược”) và viết lại theo 5 phần, có biến cố tạo ra lựa chọn và kết thúc có hệ quả trong thế giới.",
    quiz: [
      { q: "Phần nào biến nhiệm vụ thường thành đáng nhớ?", o: ["Mục tiêu", "Biến cố", "Phần thưởng vàng", "Điểm đánh dấu"], a: 1, e: "Sự bất ngờ tạo câu chuyện và lựa chọn." },
      { q: "Dạng mục tiêu nào nên hạn chế vì dễ gây khó chịu?", o: ["Đi tới", "Hộ tống", "Điều tra", "Thu thập"], a: 1, e: "Hộ tống phụ thuộc AI và tốc độ của NPC." }
    ],
    practice: {
      ex: { title: "“Thảo dược cho bà lang”", html: `<p><b>Mồi:</b> con gái bà lang sốt cao. <b>Mục tiêu:</b> hái 5 nhánh lá bạc ở bờ suối. <b>Biến cố:</b> bờ suối đã bị một nhóm thợ săn rào lại, họ cũng cần lá để chữa cho đồng đội. <b>Lựa chọn:</b> lấy hết, chia sẻ, hoặc tìm nguồn khác trong hang. <b>Kết:</b> thợ săn trở thành đồng minh hoặc kẻ thù ở chương sau.</p>` },
      steps: ["Chọn một nhiệm vụ nhàm chán", "Viết lại theo 5 phần", "Thêm biến cố tạo lựa chọn", "Viết hệ quả nhìn thấy trong thế giới"],
      fields: [["Nhiệm vụ gốc", "", 1], ["Mồi · Mục tiêu", "", 3], ["Biến cố và lựa chọn", "", 4], ["Phần thưởng và kết", "", 3]],
      check: ["Mồi gắn với nhân vật cụ thể", "Biến cố tạo ít nhất 2 lựa chọn", "Kết có thay đổi nhìn thấy được"]
    }
  },
  {
    id: "qu2", track: "quest", tier: 3, time: "45 phút",
    title: "Logic nhiệm vụ và trường hợp phá luồng",
    summary: "Trạng thái nhiệm vụ, điều kiện kích hoạt, và cách chống kẹt khi người chơi làm sai thứ tự.",
    goals: ["Viết logic nhiệm vụ bằng trạng thái và điều kiện", "Liệt kê trường hợp phá luồng", "Thiết kế cơ chế chống kẹt"],
    body: `
<h3>Trạng thái nhiệm vụ</h3>
<p>Chưa nhận → Đã nhận → Bước 1 → Bước 2 → … → Hoàn thành / Thất bại. Mỗi bước có điều kiện chuyển (vào vùng, nhặt vật, nói chuyện) và hành động khi chuyển (bật NPC, đổi điểm đánh dấu).</p>
<h3>Người chơi luôn phá luồng</h3>
<ul><li>Nhặt vật phẩm nhiệm vụ <b>trước khi</b> nhận nhiệm vụ.</li><li>Giết NPC quan trọng.</li>
<li>Rời khu vực giữa chừng, lưu – tải lại.</li><li>Làm hai nhiệm vụ xung đột cùng lúc.</li></ul>
<h3>Chống kẹt</h3>
<ul><li>Kiểm tra điều kiện khi nhận: đã có vật thì nhảy thẳng tới bước sau.</li>
<li>NPC quan trọng bất tử hoặc có người thay thế.</li><li>Mọi bước có cách khôi phục sau khi tải lại.</li>
<li>Ghi log trạng thái để QA kiểm tra.</li></ul>`,
    takeaways: ["Nhiệm vụ là máy trạng thái", "Liệt kê cách người chơi phá luồng trước khi họ làm", "Mỗi bước phải khôi phục được sau khi tải lại"],
    exercise: "Viết logic đầy đủ cho một nhiệm vụ 4 bước (trạng thái, điều kiện, hành động), liệt kê 5 cách người chơi có thể phá luồng và cách xử lý từng cách.",
    quiz: [
      { q: "Người chơi nhặt vật phẩm trước khi nhận nhiệm vụ. Cách xử lý tốt?", o: ["Xoá vật phẩm", "Khi nhận nhiệm vụ, kiểm tra và nhảy tới bước sau", "Báo lỗi", "Bắt nhặt lại"], a: 1, e: "Ghi nhận việc người chơi đã làm." },
      { q: "Vì sao cần ghi log trạng thái nhiệm vụ?", o: ["Cho đẹp", "Giúp QA tìm và tái hiện lỗi kẹt", "Bắt buộc", "Tăng tốc game"], a: 1, e: "Lỗi nhiệm vụ thường khó tái hiện nếu không có log." }
    ],
    practice: {
      ex: { title: "Phá luồng và cách xử lý", html: `<table><tr><th>Phá luồng</th><th>Xử lý</th></tr><tr><td>Có chìa trước khi nhận</td><td>Bỏ qua bước “tìm chìa”</td></tr><tr><td>Giết người đưa tin</td><td>Thư rơi ra từ xác</td></tr><tr><td>Tải lại giữa trận hộ tống</td><td>NPC xuất hiện ở điểm kiểm tra gần nhất</td></tr></table>` },
      steps: ["Viết 4 bước với trạng thái, điều kiện, hành động", "Liệt kê 5 cách phá luồng", "Viết cách xử lý từng cách", "Ghi các sự kiện cần log"],
      fields: [["Logic 4 bước", "Bước · điều kiện · hành động", 6], ["5 cách phá luồng và xử lý", "", 6], ["Sự kiện cần log", "", 2]],
      check: ["Mỗi bước có điều kiện và hành động", "Có xử lý lưu – tải lại", "Không bước nào có thể kẹt vĩnh viễn"]
    }
  },
  {
    id: "qu3", track: "quest", tier: 4, time: "45 phút",
    title: "Nhiệm vụ thế giới mở và nhiều cách giải",
    summary: "Thiết kế mục tiêu thay vì con đường, để người chơi tự tìm cách bằng hệ thống của game.",
    goals: ["Thiết kế nhiệm vụ theo mục tiêu", "Đặt nhiều con đường giải", "Phản hồi theo cách người chơi đã chọn"],
    body: `
<h3>Mục tiêu, không phải con đường</h3>
<p>“Lấy tài liệu trong dinh thự” thay vì “đi cửa sau, leo lên tầng 2”. Designer đặt mục tiêu và tạo nhiều lối vào; người chơi chọn.</p>
<h3>Các trục giải phổ biến</h3>
<ul><li><b>Chiến đấu</b>: xông vào.</li><li><b>Lén lút</b>: đường ống, mái nhà, giờ đổi ca lính.</li>
<li><b>Xã hội</b>: hối lộ, cải trang, thuyết phục.</li><li><b>Hệ thống</b>: đốt kho để đánh lạc hướng, đầu độc nguồn nước.</li></ul>
<h3>Phản hồi theo cách giải</h3>
<p>Người giao nhiệm vụ nhận xét về cách người chơi làm (“không ai bị thương, ấn tượng đấy”). Thế giới phản ứng: lính canh tăng cường nếu có báo động. Điều này khiến lựa chọn có trọng lượng.</p>`,
    takeaways: ["Đặt mục tiêu, không vẽ sẵn đường đi", "Ít nhất 3 trục giải khác nhau", "Thế giới phản ứng theo cách người chơi giải"],
    exercise: "Thiết kế một nhiệm vụ thâm nhập có ít nhất 4 cách giải theo 4 trục, kèm sơ đồ địa điểm và phản ứng khác nhau của thế giới cho từng cách.",
    quiz: [
      { q: "Đốt kho để lính bỏ vị trí là cách giải thuộc trục nào?", o: ["Chiến đấu", "Xã hội", "Hệ thống", "Lén lút thuần"], a: 2, e: "Dùng luật của hệ thống (lửa, AI phản ứng) để tạo cơ hội." },
      { q: "Vì sao cần phản hồi theo cách giải?", o: ["Cho dài", "Để lựa chọn có trọng lượng", "Để dễ lập trình", "Không cần"], a: 1, e: "Nếu mọi cách đều dẫn tới cùng phản ứng, lựa chọn mất ý nghĩa." }
    ],
    practice: {
      ex: { title: "“Tài liệu trong dinh thự”", html: `<ul><li>Chiến đấu: đánh cổng chính → lính tăng cường ở thành phố 1 ngày.</li><li>Lén lút: mái nhà phía đông, giờ đổi ca 22:00.</li><li>Xã hội: cải trang người giao rượu (cần mua trang phục).</li><li>Hệ thống: thả chuột vào bếp, quản gia đi gọi thợ, phòng làm việc bỏ trống.</li></ul>` },
      steps: ["Đặt mục tiêu nhiệm vụ", "Mô tả địa điểm và các lối vào", "Thiết kế 4 cách giải theo 4 trục", "Viết phản ứng thế giới cho từng cách"],
      fields: [["Mục tiêu và địa điểm", "", 3], ["4 cách giải", "", 6], ["Phản ứng thế giới", "", 4]],
      check: ["Có ít nhất 4 trục khác nhau", "Không cách nào bắt buộc", "Mỗi cách có phản ứng riêng"]
    }
  },

  // ───── CONTENT ─────
  {
    id: "ct1", track: "content", tier: 3, time: "40 phút",
    title: "Thiết kế nội dung theo khuôn",
    summary: "Một khuôn tốt cho phép tạo hàng trăm vật phẩm, lá bài, kỹ năng mà vẫn đa dạng.",
    goals: ["Xây khuôn nội dung có trục biến thể", "Đặt quy tắc đặt tên", "Kiểm tra đa dạng bằng ma trận"],
    body: `
<h3>Khuôn = khung + trục biến thể</h3>
<p>Khuôn “vũ khí” gồm: loại (kiếm, cung…), nguyên tố (lửa, băng…), độ hiếm, và một đặc tính đặc biệt. 6 loại × 4 nguyên tố × 4 độ hiếm = 96 tổ hợp từ một khuôn.</p>
<h3>Trục biến thể có ý nghĩa</h3>
<p>Mỗi trục phải đổi <b>cách chơi</b>, không chỉ đổi số. “Lửa” gây cháy theo thời gian, “băng” làm chậm: hai lựa chọn khác nhau. “+5% sát thương” và “+6% sát thương” không phải là biến thể.</p>
<h3>Quy tắc đặt tên</h3>
<p>Tên theo cấu trúc nhất quán (tiền tố nguyên tố + loại + hậu tố độ hiếm), nhưng món huyền thoại có tên riêng và câu chuyện. Người chơi đọc tên là đoán được chức năng.</p>
<h3>Ma trận đa dạng</h3>
<p>Kẻ bảng trục × trục, đánh dấu ô đã có nội dung. Ô trống = cơ hội; một ô quá đông = trùng lặp.</p>`,
    takeaways: ["Khuôn = khung + trục biến thể", "Mỗi trục phải đổi cách chơi", "Ma trận cho thấy chỗ trống và chỗ trùng"],
    exercise: "Thiết kế khuôn cho kỹ năng của một game nhập vai: 3 trục biến thể có ý nghĩa, quy tắc đặt tên, rồi tạo 12 kỹ năng và kiểm tra bằng ma trận.",
    quiz: [
      { q: "Trục biến thể nào có ý nghĩa hơn?", o: ["+5% hay +6% sát thương", "Gây cháy hay làm chậm", "Màu đỏ hay đỏ đậm", "Tên dài hay ngắn"], a: 1, e: "Nó thay đổi cách người chơi dùng nội dung." },
      { q: "Ma trận đa dạng giúp phát hiện điều gì?", o: ["Lỗi chính tả", "Chỗ trống và chỗ trùng lặp", "Hiệu năng", "Giá bán"], a: 1, e: "Nhìn toàn cảnh bộ nội dung." }
    ],
    practice: {
      ex: { title: "Khuôn kỹ năng", html: `<p>Trục: Hình dạng (đơn mục tiêu / vùng / đường thẳng) × Hiệu ứng (sát thương / khống chế / hồi phục) × Thời gian (tức thì / kéo dài). Tên: [Hiệu ứng] + [Hình dạng] — “Băng Trận” (khống chế, vùng). Ma trận 3×3 cho thấy ô “hồi phục – đường thẳng” còn trống.</p>` },
      steps: ["Chọn 3 trục biến thể có ý nghĩa", "Viết quy tắc đặt tên", "Tạo 12 nội dung từ khuôn", "Kiểm tra bằng ma trận"],
      fields: [["3 trục và ý nghĩa với cách chơi", "", 3], ["Quy tắc đặt tên", "", 2], ["12 nội dung", "", 8], ["Ma trận: ô trống và ô trùng", "", 3]],
      check: ["Mỗi trục đổi cách chơi", "Tên đoán được chức năng", "Có nhận xét từ ma trận"]
    }
  },
  {
    id: "ct2", track: "content", tier: 3, time: "45 phút",
    title: "Thiết kế một bộ bài / bộ vật phẩm",
    summary: "Chủ đề, nhóm lối chơi (archetype), phân bố độ hiếm và đường cong chi phí của cả bộ.",
    goals: ["Xác định chủ đề và archetype", "Phân bố chi phí và độ hiếm", "Kiểm tra cả bộ, không chỉ từng lá"],
    body: `
<h3>Bắt đầu từ chủ đề và archetype</h3>
<p>Chủ đề tạo cảm xúc (bộ “Biển sâu”). Archetype là lối chơi người chơi xây dựng quanh nó (“bộ bài hy sinh”, “bộ bài kéo dài”). Mỗi bộ nên có 3–5 archetype rõ ràng.</p>
<h3>Phân bố</h3>
<ul><li><b>Đường cong chi phí</b>: nhiều lá rẻ, ít lá đắt.</li>
<li><b>Độ hiếm</b>: lá thường đơn giản, dễ hiểu; lá hiếm phức tạp, tạo khoảnh khắc.</li>
<li>Mỗi archetype cần đủ lá ở mọi mức chi phí.</li></ul>
<h3>Lá “keo” và lá “khoá”</h3>
<p>Lá keo nối hai archetype (khuyến khích kết hợp). Lá khoá cực mạnh trong một archetype (tạo mục tiêu xây bộ). Cẩn thận: lá khoá quá mạnh sẽ thành lựa chọn duy nhất.</p>`,
    takeaways: ["Chủ đề tạo cảm xúc, archetype tạo lối chơi", "Kiểm tra phân bố chi phí và độ hiếm của cả bộ", "Lá keo nối archetype, lá khoá tạo mục tiêu"],
    exercise: "Thiết kế bộ 30 lá bài (hoặc 30 vật phẩm) có chủ đề, 3 archetype, đường cong chi phí và phân bố độ hiếm, kèm 2 lá keo và 3 lá khoá.",
    quiz: [
      { q: "Archetype là gì?", o: ["Hình minh hoạ", "Lối chơi người chơi xây dựng quanh một nhóm lá", "Độ hiếm", "Giá bán"], a: 1, e: "Một chiến lược xây bộ có bản sắc." },
      { q: "Lá thường nên như thế nào?", o: ["Phức tạp nhất", "Đơn giản, dễ hiểu", "Mạnh nhất", "Không cần"], a: 1, e: "Người chơi gặp chúng nhiều nhất." }
    ],
    practice: {
      ex: { title: "Bộ “Biển sâu” (rút gọn)", html: `<p>Archetype: Hy sinh (thả lá xuống “đáy” để nhận lợi), Thuỷ triều (lá mạnh dần theo lượt), Bầy đàn (nhiều sinh vật nhỏ). Chi phí: 1 (8 lá) · 2 (9) · 3 (7) · 4 (4) · 5+ (2). Lá keo: “Cá mập đầu đàn” mạnh hơn khi có 3 sinh vật nhỏ bị hy sinh.</p>` },
      steps: ["Chọn chủ đề và 3 archetype", "Lập bảng phân bố chi phí, độ hiếm", "Thiết kế 30 lá (tên · chi phí · hiệu ứng · archetype)", "Đánh dấu lá keo, lá khoá và kiểm tra cả bộ"],
      fields: [["Chủ đề và 3 archetype", "", 3], ["Phân bố chi phí và độ hiếm", "", 3], ["30 lá", "", 12], ["Lá keo, lá khoá và nhận xét", "", 3]],
      check: ["Mỗi archetype có lá ở mọi mức chi phí", "Lá thường đơn giản", "Lá khoá không phải lựa chọn duy nhất"]
    }
  },
  {
    id: "ct3", track: "content", tier: 4, time: "40 phút",
    title: "Quy trình sản xuất nội dung số lượng lớn",
    summary: "Đường ống từ ý tưởng tới dữ liệu trong game: mẫu, kiểm tra tự động, duyệt và nhất quán.",
    goals: ["Thiết kế quy trình sản xuất nội dung", "Dùng kiểm tra dữ liệu tự động", "Giữ nhất quán khi nhiều người cùng làm"],
    body: `
<h3>Đường ống nội dung</h3>
<ol><li>Ý tưởng (bảng đề xuất)</li><li>Thiết kế theo khuôn</li><li>Nhập dữ liệu</li><li>Kiểm tra tự động</li><li>Chơi thử</li><li>Duyệt</li><li>Bàn giao (art, âm thanh, dịch)</li></ol>
<h3>Kiểm tra tự động</h3>
<p>Quy tắc trong bảng tính hoặc công cụ: ID không trùng, giá trị trong khoảng cho phép, mọi tham chiếu tồn tại (vật phẩm trong bảng rơi phải có trong bảng vật phẩm), chuỗi văn bản có bản dịch. Bắt lỗi trước khi vào game.</p>
<h3>Nhất quán khi nhiều người</h3>
<ul><li>Tài liệu phong cách: giọng văn, quy tắc đặt tên, giới hạn chỉ số.</li>
<li>Ví dụ chuẩn cho mỗi loại nội dung.</li><li>Duyệt chéo: người này duyệt nội dung của người kia.</li></ul>`,
    takeaways: ["Nội dung đi qua đường ống có bước kiểm tra", "Kiểm tra tự động bắt lỗi dữ liệu sớm", "Tài liệu phong cách + ví dụ chuẩn + duyệt chéo"],
    exercise: "Thiết kế quy trình sản xuất 100 vật phẩm cho một bản cập nhật: các bước, người phụ trách, 6 quy tắc kiểm tra tự động, và tài liệu phong cách 1 trang.",
    quiz: [
      { q: "Kiểm tra “mọi vật phẩm trong bảng rơi đồ đều tồn tại” thuộc loại nào?", o: ["Chơi thử", "Kiểm tra tham chiếu tự động", "Duyệt art", "Dịch"], a: 1, e: "Bắt lỗi tham chiếu hỏng trước khi vào game." },
      { q: "Công cụ nào giúp giữ giọng văn nhất quán giữa nhiều người viết?", o: ["Tài liệu phong cách", "Thêm người", "Viết nhanh hơn", "Không cần"], a: 0, e: "Quy tắc chung + ví dụ chuẩn." }
    ],
    practice: {
      ex: { title: "6 quy tắc kiểm tra", html: `<ol><li>ID duy nhất, chỉ chữ thường không dấu và gạch dưới.</li><li>Sát thương trong khoảng theo độ hiếm.</li><li>Giá bán &lt; giá mua.</li><li>Mọi icon_id tồn tại trong thư mục art.</li><li>Có tên và mô tả ở mọi ngôn ngữ.</li><li>Mô tả ≤ 120 ký tự.</li></ol>` },
      steps: ["Vẽ đường ống và người phụ trách từng bước", "Viết 6 quy tắc kiểm tra tự động", "Viết tài liệu phong cách 1 trang", "Ước lượng thời gian cho 100 vật phẩm"],
      fields: [["Đường ống và người phụ trách", "", 5], ["6 quy tắc kiểm tra", "", 6], ["Tài liệu phong cách", "", 6]],
      check: ["Có bước kiểm tra trước chơi thử", "Quy tắc kiểm tra được bằng máy", "Tài liệu phong cách có ví dụ"]
    }
  },

  // ───── TECHNICAL ─────
  {
    id: "td1", track: "technical", tier: 3, time: "50 phút",
    title: "Scripting gameplay cho designer",
    summary: "Sự kiện, biến, điều kiện, component: những khái niệm đủ để tự dựng gameplay trong Unity hoặc Unreal.",
    goals: ["Nắm tư duy sự kiện – điều kiện – hành động", "Hiểu component và dữ liệu", "Viết script nhỏ dễ đọc"],
    body: `
<h3>Sự kiện – điều kiện – hành động</h3>
<p>Phần lớn script gameplay có dạng: <b>Khi</b> (người chơi vào vùng) <b>nếu</b> (đã có chìa) <b>thì</b> (mở cửa, phát âm thanh). Viết được câu này bằng lời là đã viết được 80% script.</p>
<h3>Ví dụ Unity C#</h3>
<pre>public class Door : MonoBehaviour {
  public string requiredKey = "key_red";
  void OnTriggerEnter(Collider other) {
    var inv = other.GetComponent&lt;Inventory&gt;();
    if (inv != null &amp;&amp; inv.Has(requiredKey)) Open();
  }
  void Open() { GetComponent&lt;Animator&gt;().SetTrigger("Open"); }
}</pre>
<p>Trong Unreal, cùng logic dùng Blueprint: sự kiện <i>OnComponentBeginOverlap</i> → nhánh <i>Branch</i> → hành động.</p>
<h3>Component và dữ liệu</h3>
<p>Ghép hành vi từ nhiều component nhỏ (Máu, Có thể nhặt, Có thể phá) thay vì một script khổng lồ. Biến <code>public</code> để designer chỉnh trong editor.</p>
<h3>Script dễ đọc</h3>
<p>Tên biến rõ nghĩa, mỗi hàm làm một việc, không “số ma thuật” (viết <code>doorOpenTime</code> thay vì 2.5).</p>`,
    takeaways: ["Khi – nếu – thì là khung của mọi script", "Ghép component nhỏ thay vì script khổng lồ", "Biến có tên, không có số ma thuật"],
    exercise: "Viết (bằng lời rồi bằng code hoặc Blueprint) 3 script: cửa cần chìa, bẫy gai bật theo chu kỳ, và công tắc mở cầu sau khi đứng lên 2 giây.",
    quiz: [
      { q: "Khung cơ bản của script gameplay?", o: ["Vòng lặp vô hạn", "Khi – nếu – thì", "Chỉ biến", "Chỉ hàm"], a: 1, e: "Sự kiện, điều kiện, hành động." },
      { q: "“Số ma thuật” là gì?", o: ["Số ngẫu nhiên", "Con số viết thẳng trong code không có tên", "Số lớn", "Hằng số vật lý"], a: 1, e: "Nên đặt tên và cho designer chỉnh." }
    ],
    practice: {
      ex: { title: "Bẫy gai theo chu kỳ (bằng lời)", html: `<p>Biến: <code>upTime = 1.0</code>, <code>downTime = 2.0</code>. Khi bắt đầu: hạ gai. Lặp: chờ downTime → báo trước (rung nhẹ 0,3 giây) → nâng gai → chờ upTime → hạ gai. Khi người chơi chạm gai lúc đang nâng: trừ 20 máu, đẩy lùi.</p>` },
      steps: ["Viết 3 script bằng lời theo khung khi – nếu – thì", "Đặt tên các biến designer cần chỉnh", "Làm trong engine (C# hoặc Blueprint)", "Ghi lại lỗi gặp phải và cách sửa"],
      fields: [["3 script bằng lời", "", 6], ["Biến chỉnh được", "", 3], ["Code / Blueprint (dán hoặc mô tả) và lỗi gặp phải", "", 6]],
      check: ["Mỗi script có đủ khi – nếu – thì", "Không có số ma thuật", "Chạy được trong engine (hoặc mô tả đủ để lập trình)"]
    }
  },
  {
    id: "td2", track: "technical", tier: 3, time: "40 phút",
    title: "Prototype nhanh: thứ chơi được trong 48 giờ",
    summary: "Chọn câu hỏi, cắt phạm vi, giả lập phần không quan trọng, và biết khi nào vứt bỏ.",
    goals: ["Chọn câu hỏi prototype phải trả lời", "Cắt phạm vi tới mức tối thiểu", "Biết khi nào dừng và vứt bỏ"],
    body: `
<h3>Prototype là câu hỏi</h3>
<p>“Kéo – thả để ném bom có vui không?” là câu hỏi tốt. “Làm game phiêu lưu” không phải. Mọi thứ không giúp trả lời câu hỏi đều cắt.</p>
<h3>Giả lập thay vì làm thật</h3>
<ul><li>Hình khối thay cho art.</li><li>Nút bấm debug thay cho menu.</li><li>Kẻ địch đứng yên thay cho AI.</li><li>Dùng asset miễn phí, plugin có sẵn.</li></ul>
<h3>Lịch 48 giờ</h3>
<p>Giờ 0–4: điều khiển cơ bản. Giờ 4–20: vòng lặp cốt lõi chạy được. Giờ 20–36: chỉnh feel và tham số. Giờ 36–48: cho người khác chơi, ghi nhận xét.</p>
<h3>Vứt bỏ</h3>
<p>Code prototype thường bẩn. Khi câu trả lời đã có, viết lại sạch cho sản xuất, đừng “nâng cấp” prototype thành game thật.</p>`,
    takeaways: ["Prototype trả lời một câu hỏi", "Giả lập mọi thứ không liên quan", "Vứt code prototype khi đã có câu trả lời"],
    exercise: "Lập kế hoạch và (nếu có thể) làm một prototype 48 giờ: câu hỏi, danh sách cắt, lịch theo giờ, và kết quả sau khi cho 3 người chơi thử.",
    quiz: [
      { q: "Câu hỏi prototype tốt là?", o: ["Làm game nhập vai", "Kéo – thả để ném bom có vui không?", "Game có đẹp không?", "Bán được bao nhiêu?"], a: 1, e: "Cụ thể và trả lời được bằng chơi thử." },
      { q: "Sau khi prototype trả lời xong câu hỏi, code nên?", o: ["Dùng luôn cho sản xuất", "Viết lại sạch cho sản xuất", "Xoá câu hỏi", "Bán"], a: 1, e: "Code prototype được viết nhanh, không bền." }
    ],
    practice: {
      ex: { title: "Kế hoạch “Ném bom kéo – thả”", html: `<p>Câu hỏi: kéo – thả để ném bom theo quỹ đạo có tạo cảm giác “đã” không? Cắt: menu, âm nhạc, tiến trình, AI. Giữ: quỹ đạo, nổ, vật bị phá. Kết quả 3 người: cả 3 chơi &gt; 10 phút, nhưng thấy khó ngắm xa → thêm đường dự đoán quỹ đạo.</p>` },
      steps: ["Viết câu hỏi prototype", "Liệt kê thứ giữ và thứ cắt", "Lên lịch theo giờ", "Cho 3 người chơi và ghi kết quả"],
      fields: [["Câu hỏi", "", 1], ["Giữ / cắt", "", 4], ["Lịch theo giờ", "", 4], ["Kết quả chơi thử và câu trả lời", "", 4]],
      check: ["Câu hỏi trả lời được bằng chơi thử", "Danh sách cắt dài hơn danh sách giữ", "Có kết luận rõ: tiếp tục, đổi, hay bỏ"]
    }
  },
  {
    id: "td3", track: "technical", tier: 4, time: "45 phút",
    title: "Xây công cụ cho designer",
    summary: "Công cụ editor, bảng dữ liệu và kiểm tra tự động giúp cả đội thiết kế nhanh gấp nhiều lần.",
    goals: ["Nhận diện công việc lặp cần công cụ", "Thiết kế công cụ thân thiện", "Đo giá trị của công cụ"],
    body: `
<h3>Khi nào cần công cụ?</h3>
<p>Khi một việc lặp lại nhiều lần, dễ sai, hoặc cần lập trình viên làm hộ designer. Ví dụ: đặt 200 điểm xuất hiện quái, nhập dữ liệu từ bảng tính vào engine, kiểm tra màn chơi có lối đi tới mọi điểm.</p>
<h3>Loại công cụ phổ biến</h3>
<ul><li><b>Nhập dữ liệu</b>: đọc bảng tính (CSV/Google Sheets) vào engine.</li>
<li><b>Editor tùy chỉnh</b>: nút “tạo đợt quái”, cửa sổ chỉnh nhiệm vụ.</li>
<li><b>Kiểm tra</b>: quét màn chơi tìm lỗi (rương không với tới, thiếu điểm lưu).</li>
<li><b>Hiển thị debug</b>: vẽ tầm nhìn AI, bán kính âm thanh trong editor.</li></ul>
<h3>Thân thiện với người dùng</h3>
<p>Người dùng là designer khác: tên nút rõ, giá trị mặc định hợp lý, không làm mất dữ liệu, có hướng dẫn ngắn. Ngồi xem họ dùng lần đầu.</p>
<h3>Đo giá trị</h3>
<p>Thời gian tiết kiệm = (thời gian cũ − thời gian mới) × số lần dùng. Công cụ mất 2 ngày làm, tiết kiệm 10 phút mỗi lần, dùng 100 lần → hoà vốn rất nhanh.</p>`,
    takeaways: ["Công việc lặp, dễ sai là ứng viên làm công cụ", "Người dùng công cụ là designer khác", "Đo thời gian tiết kiệm để ưu tiên"],
    exercise: "Chọn một việc lặp lại trong quy trình thiết kế. Viết đặc tả công cụ (đầu vào, đầu ra, giao diện, trường hợp lỗi) và tính thời gian tiết kiệm. Nếu có thể, làm phiên bản đầu.",
    quiz: [
      { q: "Ứng viên tốt nhất để làm công cụ?", o: ["Việc làm một lần", "Việc lặp lại nhiều, dễ sai", "Việc vui", "Việc của art"], a: 1, e: "Đó là nơi công cụ tiết kiệm nhiều nhất." },
      { q: "Công cụ 2 ngày, tiết kiệm 10 phút × 100 lần. Kết luận?", o: ["Không đáng", "Đáng, tiết kiệm ~16 giờ", "Không đo được", "Hoà"], a: 1, e: "1.000 phút ≈ 16,7 giờ, gần gấp đôi chi phí làm." }
    ],
    practice: {
      ex: { title: "Đặc tả “Nhập bảng quái từ Google Sheets”", html: `<p>Đầu vào: link bảng (ID, máu, sát thương, prefab). Đầu ra: ScriptableObject cho mỗi quái. Giao diện: 1 nút “Đồng bộ” + log kết quả. Lỗi: ID trùng → báo đỏ, không ghi đè; prefab không tồn tại → bỏ qua dòng đó. Tiết kiệm: 15 phút × 3 lần/tuần × 40 tuần = 30 giờ.</p>` },
      steps: ["Chọn việc lặp lại và đo thời gian hiện tại", "Viết đầu vào, đầu ra, giao diện", "Viết các trường hợp lỗi", "Tính thời gian tiết kiệm"],
      fields: [["Việc lặp lại và thời gian hiện tại", "", 2], ["Đặc tả công cụ", "", 6], ["Trường hợp lỗi", "", 3], ["Thời gian tiết kiệm", "", 2]],
      check: ["Không làm mất dữ liệu khi lỗi", "Giao diện tối giản cho designer", "Có con số tiết kiệm"]
    }
  },

  // ───── LEAD ─────
  {
    id: "ld1", track: "lead", tier: 4, time: "45 phút",
    title: "Giữ tầm nhìn trong sản xuất",
    summary: "Tài liệu tầm nhìn, buổi duyệt định kỳ, và cách ra quyết định khi thiếu thông tin.",
    goals: ["Viết tài liệu tầm nhìn một trang", "Tổ chức duyệt build định kỳ", "Ra quyết định có khung"],
    body: `
<h3>Tài liệu tầm nhìn một trang</h3>
<p>Câu mô tả game · cảm xúc người chơi · 3–5 pillar · khán giả · những gì game <b>không</b> phải. Treo ở nơi cả đội thấy, đọc lại ở mỗi buổi duyệt.</p>
<h3>Duyệt build định kỳ</h3>
<p>Cả đội chơi build mới mỗi 1–2 tuần. Câu hỏi: build này gần hay xa tầm nhìn hơn tuần trước? Ghi 3 điều tốt, 3 điều cần sửa, và người phụ trách.</p>
<h3>Ra quyết định khi thiếu thông tin</h3>
<ul><li>Quyết định có thể đảo ngược → quyết nhanh, thử, đo.</li>
<li>Quyết định khó đảo ngược (engine, thể loại, phạm vi lớn) → thu thêm dữ liệu, prototype.</li>
<li>Ghi lại lý do quyết định để sau này không tranh luận lại từ đầu.</li></ul>`,
    takeaways: ["Tầm nhìn vừa một trang, ai cũng đọc được", "Duyệt build định kỳ so với tầm nhìn", "Phân biệt quyết định đảo ngược được và không"],
    exercise: "Viết tài liệu tầm nhìn một trang cho một game, kế hoạch duyệt build trong 8 tuần, và ghi lại một quyết định khó theo khung: bối cảnh, lựa chọn, quyết định, lý do, cách đảo ngược.",
    quiz: [
      { q: "Quyết định đổi engine giữa dự án thuộc loại nào?", o: ["Dễ đảo ngược, quyết nhanh", "Khó đảo ngược, cần dữ liệu và prototype", "Không quan trọng", "Để QA quyết"], a: 1, e: "Chi phí đổi lại rất lớn." },
      { q: "Vì sao ghi lại lý do quyết định?", o: ["Để đổ lỗi", "Tránh tranh luận lại từ đầu, giúp người mới hiểu", "Bắt buộc pháp lý", "Không cần"], a: 1, e: "Tài liệu quyết định là trí nhớ của đội." }
    ],
    practice: {
      ex: { title: "Ghi một quyết định", html: `<p><b>Bối cảnh:</b> co-op online tốn 40% thời gian lập trình còn lại. <b>Lựa chọn:</b> giữ / chuyển co-op cùng máy / cắt. <b>Quyết định:</b> co-op cùng máy. <b>Lý do:</b> pillar “chơi cùng bạn bè” vẫn giữ, chi phí giảm 70%. <b>Đảo ngược:</b> thêm online sau phát hành nếu doanh thu đạt mục tiêu.</p>` },
      steps: ["Viết tài liệu tầm nhìn một trang", "Lên lịch duyệt build 8 tuần", "Chọn một quyết định khó", "Ghi lại theo khung 5 phần"],
      fields: [["Tài liệu tầm nhìn", "", 7], ["Kế hoạch duyệt build", "", 3], ["Ghi chép quyết định", "", 5]],
      check: ["Tầm nhìn có phần “không phải là”", "Duyệt build có người phụ trách hành động", "Quyết định có cách đảo ngược"]
    }
  },
  {
    id: "ld2", track: "lead", tier: 4, time: "40 phút",
    title: "Dẫn dắt và phát triển đội thiết kế",
    summary: "Giao việc, họp 1-1, góp ý giúp người khác tiến bộ và xây môi trường an toàn để thử sai.",
    goals: ["Giao việc theo mức sở hữu", "Họp 1-1 hiệu quả", "Góp ý để phát triển người khác"],
    body: `
<h3>Giao việc theo mức sở hữu</h3>
<p>Junior: giao nhiệm vụ cụ thể kèm ví dụ. Designer: giao vấn đề, để họ đề xuất giải pháp. Senior: giao mục tiêu, để họ định nghĩa vấn đề. Giao quá chi tiết cho người giỏi làm họ chán; giao quá mở cho người mới làm họ hoảng.</p>
<h3>Họp 1-1</h3>
<p>Định kỳ 30 phút, là thời gian của <b>người kia</b>: họ đang vướng gì, muốn học gì, cảm thấy thế nào về dự án. Không biến thành họp báo cáo tiến độ.</p>
<h3>Góp ý để phát triển</h3>
<ul><li>Cụ thể: dẫn ví dụ trong công việc gần đây.</li><li>Hướng tới tương lai: lần sau thử làm gì.</li>
<li>Khen công khai, góp ý riêng tư.</li><li>Hỏi trước khi nói: “bạn thấy phần này thế nào?”</li></ul>
<h3>An toàn để thử sai</h3>
<p>Nếu thất bại bị phạt, người ta sẽ ngừng thử ý tưởng mới. Lead chia sẻ thất bại của chính mình trước.</p>`,
    takeaways: ["Mức giao việc theo năng lực người nhận", "1-1 là thời gian của người kia", "Góp ý cụ thể, hướng tương lai, riêng tư"],
    exercise: "Viết kế hoạch phát triển cho 3 designer giả định (junior, mid, senior): cách giao việc, chủ đề 1-1 tháng tới, và một góp ý mẫu cho mỗi người.",
    quiz: [
      { q: "Với Senior Designer, nên giao gì?", o: ["Danh sách bước chi tiết", "Mục tiêu, để họ định nghĩa vấn đề", "Nhập dữ liệu", "Không giao gì"], a: 1, e: "Người giỏi cần không gian để định nghĩa vấn đề." },
      { q: "Họp 1-1 nên tập trung vào?", o: ["Báo cáo tiến độ", "Vướng mắc, phát triển và cảm nhận của người kia", "Lịch phát hành", "Đánh giá lương"], a: 1, e: "Tiến độ đã có kênh khác." }
    ],
    practice: {
      ex: { title: "Góp ý mẫu", html: `<p>“Trong spec hệ thống chế tạo tuần trước, phần trường hợp biên rất kỹ (ví dụ túi đầy). Phần mục đích thì còn mơ hồ: chưa nói tính năng phục vụ pillar nào. Lần sau thử viết mục đích trước rồi mới viết luật, mình xem cùng bạn nhé.”</p>` },
      steps: ["Mô tả 3 designer giả định", "Viết cách giao việc cho từng người", "Lên chủ đề 1-1 tháng tới", "Viết góp ý mẫu theo nguyên tắc"],
      fields: [["3 designer và cách giao việc", "", 5], ["Chủ đề 1-1", "", 3], ["3 góp ý mẫu", "", 6]],
      check: ["Mức giao việc khác nhau rõ", "Góp ý có ví dụ cụ thể và hướng tương lai", "1-1 không phải báo cáo tiến độ"]
    }
  },
  {
    id: "ld3", track: "lead", tier: 4, time: "40 phút",
    title: "Làm việc với producer, publisher và marketing",
    summary: "Đàm phán phạm vi, lộ trình sản phẩm, và trình bày thiết kế cho người không làm thiết kế.",
    goals: ["Đàm phán phạm vi bằng lựa chọn", "Lập lộ trình sản phẩm", "Trình bày cho người ngoài nghề"],
    body: `
<h3>Đàm phán bằng lựa chọn</h3>
<p>Thay vì “không làm được”, đưa ra 2–3 phương án: làm đủ và trễ 3 tuần; làm bản rút gọn đúng hạn; cắt tính năng X để giữ Y. Ghi rõ đánh đổi của từng phương án. Người ra quyết định cần lựa chọn, không cần lời từ chối.</p>
<h3>Lộ trình sản phẩm</h3>
<p>Chia theo mốc (prototype, vertical slice, alpha, beta, phát hành), mỗi mốc có tiêu chí hoàn thành đo được và rủi ro lớn nhất cần giải quyết.</p>
<h3>Nói chuyện với người ngoài nghề</h3>
<ul><li>Publisher quan tâm: khán giả, rủi ro, chi phí, điểm khác biệt.</li>
<li>Marketing quan tâm: khoảnh khắc đáng chia sẻ, hình ảnh, câu mô tả ngắn.</li>
<li>Dùng video gameplay, ít thuật ngữ, nói về cảm xúc người chơi.</li></ul>`,
    takeaways: ["Đưa phương án kèm đánh đổi, không chỉ từ chối", "Mỗi mốc có tiêu chí đo được", "Nói theo mối quan tâm của người nghe"],
    exercise: "Viết đề xuất 3 phương án cho tình huống: publisher muốn thêm chế độ PvP trước phát hành 2 tháng. Kèm lộ trình sửa đổi và bản tóm tắt 5 dòng gửi marketing.",
    quiz: [
      { q: "Khi được yêu cầu thêm tính năng lớn sát hạn, cách tốt nhất?", o: ["Từ chối thẳng", "Đưa 2–3 phương án kèm đánh đổi", "Đồng ý rồi làm thêm giờ", "Im lặng"], a: 1, e: "Người ra quyết định cần lựa chọn rõ ràng." },
      { q: "Marketing thường quan tâm nhất tới?", o: ["Công thức sát thương", "Khoảnh khắc đáng chia sẻ và câu mô tả ngắn", "Cấu trúc code", "Bảng tính kinh tế"], a: 1, e: "Đó là thứ họ dùng để kể về game." }
    ],
    practice: {
      ex: { title: "3 phương án cho PvP", html: `<ol><li><b>Đầy đủ</b>: PvP xếp hạng, trễ phát hành 6 tuần.</li><li><b>Rút gọn</b>: PvP 1v1 không xếp hạng, đúng hạn, cắt 2 màn phụ.</li><li><b>Sau phát hành</b>: PvP ở bản cập nhật tháng thứ 2, dùng làm sự kiện ra mắt mùa 1.</li></ol>` },
      steps: ["Viết 3 phương án kèm đánh đổi", "Đề xuất phương án bạn chọn và lý do", "Sửa lộ trình theo phương án", "Viết tóm tắt 5 dòng cho marketing"],
      fields: [["3 phương án và đánh đổi", "", 6], ["Phương án chọn và lý do", "", 3], ["Lộ trình sửa đổi", "", 4], ["Tóm tắt cho marketing", "", 4]],
      check: ["Mỗi phương án có chi phí và rủi ro", "Khuyến nghị có lý do gắn với tầm nhìn", "Tóm tắt không dùng thuật ngữ thiết kế"]
    }
  }
);
