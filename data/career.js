// Chuẩn bị đi làm: bài học về CV, portfolio, phỏng vấn, tìm việc + các đề bài thử thiết kế có hẹn giờ.
window.GD = window.GD || {};

GD.career = [
  {
    id: "cr1", lane: "career", after: 4, tier: 3, time: "50 phút",
    title: "Portfolio và CV của game designer",
    summary: "Nhà tuyển dụng đọc portfolio trong vài phút. Cần cho họ thấy cách bạn nghĩ, không chỉ thành phẩm.",
    goals: ["Chọn và sắp xếp dự án cho portfolio", "Viết case study theo khung vấn đề → quyết định → kết quả", "Viết CV một trang đúng vị trí ứng tuyển"],
    body: `
<h3>Người đọc portfolio làm gì?</h3>
<p>Người tuyển dụng thường lướt rất nhanh: nhìn trang đầu, mở một dự án, đọc vài đoạn. Vì vậy: <b>dự án tốt nhất đặt đầu tiên</b>, mỗi dự án có một câu tóm tắt và một hình đại diện rõ ràng.</p>
<h3>Chọn dự án</h3>
<ul><li>3–5 dự án sâu, đúng ngành ứng tuyển. Systems designer cần bảng tính và đặc tả; level designer cần màn chơi chơi được.</li>
<li>Game nhỏ đã hoàn thành, mod, game jam, bài phân tích game đều tính.</li>
<li>Làm nhóm thì ghi rõ <b>phần bạn làm</b>.</li></ul>
<h3>Case study: khung 5 phần</h3>
<ol><li><b>Bối cảnh</b>: dự án gì, vai trò của bạn, thời gian, công cụ.</li><li><b>Vấn đề</b>: thử thách thiết kế cụ thể.</li>
<li><b>Quá trình</b>: các phương án đã thử, sơ đồ, bản nháp.</li><li><b>Quyết định và kết quả</b>: chọn gì, vì sao, đo được gì.</li><li><b>Bài học</b>: nếu làm lại sẽ khác gì.</li></ol>
<h3>CV một trang</h3>
<ul><li>Đầu trang: tên, vị trí muốn ứng tuyển, link portfolio, email.</li>
<li>Kinh nghiệm và dự án: mỗi dòng bắt đầu bằng động từ + kết quả (“Thiết kế 12 màn chơi, tỉ lệ hoàn thành màn 3 tăng từ 60% lên 85% sau 2 vòng chơi thử”).</li>
<li>Kỹ năng và công cụ: chỉ ghi thứ bạn dùng được thật.</li>
<li>Viết lại phần tóm tắt cho từng vị trí: dùng đúng từ khoá trong tin tuyển dụng.</li></ul>
<h3>Lỗi phổ biến</h3>
<p>Portfolio toàn ảnh đẹp nhưng không có lập luận; dự án không ghi vai trò; link hỏng; video dài 10 phút không có mốc thời gian; CV liệt kê “chăm chỉ, ham học hỏi” thay vì kết quả.</p>`,
    takeaways: ["Dự án tốt nhất đặt đầu, mỗi dự án có tóm tắt một câu", "Case study cho thấy cách bạn nghĩ", "CV một trang, mỗi dòng là động từ + kết quả"],
    exercise: "Chọn 3 dự án cho portfolio theo ngành bạn đang học, viết một case study đầy đủ theo khung 5 phần, và viết CV một trang cho một tin tuyển dụng game designer bạn tìm được.",
    quiz: [
      { q: "Phần nào trong case study cho thấy rõ nhất cách bạn tư duy?", o: ["Ảnh bìa", "Quá trình và quyết định có lý do", "Tên dự án", "Danh sách công cụ"], a: 1, e: "Nhà tuyển dụng muốn thấy bạn cân nhắc và chọn thế nào." },
      { q: "Dòng CV nào tốt hơn?", o: ["Chăm chỉ, ham học hỏi", "Thiết kế 12 màn chơi, tỉ lệ hoàn thành màn 3 tăng từ 60% lên 85%", "Biết dùng máy tính", "Yêu game từ nhỏ"], a: 1, e: "Động từ + kết quả đo được." }
    ],
    practice: {
      ex: { title: "Tóm tắt dự án trên trang đầu portfolio", html: `<p><b>Nhà máy bỏ hoang</b> · Level designer (làm một mình) · 3 tuần · Unreal Engine 5</p><p>Một màn bắn súng 10 phút dạy người chơi dùng độ cao. Sau 2 vòng chơi thử với 8 người, thời gian kẹt trung bình ở xưởng lớn giảm từ 90 xuống 20 giây nhờ đổi vị trí đèn và thêm một đường leo.</p>` },
      steps: ["Liệt kê mọi dự án bạn có, chọn 3 hợp ngành nhất", "Viết tóm tắt một câu + vai trò cho từng dự án", "Viết một case study đầy đủ theo khung 5 phần", "Tìm một tin tuyển dụng và viết CV một trang cho tin đó", "Nhờ một người lướt portfolio trong 2 phút rồi kể lại"],
      fields: [["3 dự án chọn: tên · vai trò · tóm tắt một câu", "", 6], ["Case study: bối cảnh", "", 3], ["Case study: vấn đề", "", 3], ["Case study: quá trình", "", 5], ["Case study: quyết định và kết quả", "", 4], ["Case study: bài học", "", 2], ["CV một trang (dán bản nháp)", "", 10], ["Người lướt 2 phút đã nhớ được gì?", "", 3]],
      check: ["Mỗi dự án ghi rõ vai trò của bạn", "Case study có ít nhất một con số kết quả", "CV dùng từ khoá của tin tuyển dụng", "Người lướt nhớ được dự án đầu tiên"]
    }
  },
  {
    id: "cr2", lane: "career", after: 4, tier: 3, time: "45 phút",
    title: "Phỏng vấn game designer",
    summary: "Các vòng phỏng vấn thường gặp, câu hỏi hay gặp, và cách trả lời bằng ví dụ thật.",
    goals: ["Biết các vòng tuyển dụng phổ biến", "Trả lời câu hỏi hành vi bằng khung STAR", "Phân tích một game ngay tại buổi phỏng vấn"],
    body: `
<h3>Các vòng thường gặp</h3>
<ol><li><b>Lọc hồ sơ</b>: CV + portfolio.</li><li><b>Trao đổi ngắn</b> với bộ phận tuyển dụng: mong muốn, thời gian, mức lương.</li>
<li><b>Bài thử thiết kế (design test)</b>: làm tại nhà trong vài ngày hoặc vài giờ (xem trang Chuẩn bị đi làm).</li>
<li><b>Phỏng vấn chuyên môn</b> với designer/lead: thảo luận bài thử, phân tích game, câu hỏi tình huống.</li>
<li><b>Phỏng vấn văn hoá / quản lý</b>.</li></ol>
<p>Quy trình khác nhau tuỳ studio; hãy hỏi trước để chuẩn bị.</p>
<h3>Câu hỏi hành vi: khung STAR</h3>
<p><b>S</b>ituation (bối cảnh) → <b>T</b>ask (nhiệm vụ) → <b>A</b>ction (bạn đã làm gì) → <b>R</b>esult (kết quả). Ví dụ câu hỏi: “Kể về một lần thiết kế của bạn bị phản đối.”</p>
<h3>Câu hỏi chuyên môn hay gặp</h3>
<ul><li>Game bạn chơi gần đây, bạn sẽ thay đổi điều gì? Vì sao?</li><li>Phân tích core loop của game của chúng tôi.</li>
<li>Bạn sẽ cân bằng lại vũ khí X thế nào?</li><li>Làm sao biết một tính năng đã thành công?</li>
<li>Bạn xử lý thế nào khi lập trình viên nói tính năng của bạn không làm kịp?</li></ul>
<h3>Phân tích game tại chỗ</h3>
<p>Dùng khung đã học: fantasy → core loop → hệ thống → điểm mạnh → một đề xuất cụ thể kèm hệ quả dự đoán. Nói ra suy nghĩ thay vì im lặng tìm câu trả lời hoàn hảo.</p>
<h3>Câu bạn nên hỏi lại</h3>
<p>Designer ở đây sở hữu phạm vi nào? Quy trình duyệt thiết kế ra sao? Đội đang gặp khó khăn gì nhất? Người mới được hướng dẫn thế nào?</p>`,
    takeaways: ["Hỏi trước quy trình tuyển dụng của studio", "Trả lời câu hỏi hành vi bằng STAR", "Phân tích game: fantasy → loop → hệ thống → đề xuất"],
    exercise: "Chuẩn bị 3 câu chuyện STAR từ dự án của bạn, viết câu trả lời cho 5 câu hỏi chuyên môn hay gặp, và tự ghi âm phần phân tích một game trong 5 phút.",
    quiz: [
      { q: "STAR là viết tắt của?", o: ["Start, Try, Act, Repeat", "Situation, Task, Action, Result", "Story, Theme, Art, Rule", "Skill, Team, Aim, Review"], a: 1, e: "Bối cảnh, nhiệm vụ, hành động, kết quả." },
      { q: "Khi được hỏi “bạn sẽ đổi gì trong game X”, câu trả lời tốt cần có?", o: ["Ý kiến thích hay không", "Đề xuất cụ thể kèm lý do và hệ quả dự đoán", "Kể cốt truyện", "Điểm số đánh giá"], a: 1, e: "Nhà tuyển dụng nghe cách bạn lập luận." }
    ],
    practice: {
      ex: { title: "Một câu trả lời STAR", html: `<p><b>S:</b> Dự án game jam 48 giờ, nhóm 4 người. <b>T:</b> Tôi phụ trách thiết kế boss cuối, lập trình viên nói chỉ còn 6 giờ. <b>A:</b> Tôi cắt từ 3 giai đoạn xuống 2, dùng lại đòn của quái thường với báo đòn dài hơn, viết bảng thông số trong 30 phút để lập trình viên nhập ngay. <b>R:</b> Boss xong trước hạn 1 giờ; 9/10 người chơi thử đánh bại được trong 3 lần.</p>` },
      steps: ["Chọn 3 tình huống thật từ dự án của bạn", "Viết mỗi tình huống theo STAR", "Viết câu trả lời cho 5 câu hỏi chuyên môn", "Chọn một game, tự ghi âm phân tích 5 phút, nghe lại", "Viết 3 câu bạn sẽ hỏi lại nhà tuyển dụng"],
      fields: [["Câu chuyện STAR 1", "", 5], ["Câu chuyện STAR 2", "", 5], ["Câu chuyện STAR 3", "", 5], ["Trả lời 5 câu hỏi chuyên môn", "", 10], ["Nhận xét sau khi nghe lại bản ghi âm", "", 3], ["3 câu hỏi lại nhà tuyển dụng", "", 3]],
      check: ["Mỗi câu chuyện có kết quả cụ thể", "Câu trả lời chuyên môn có lý do và hệ quả", "Bản phân tích 5 phút không bị lặng quá 10 giây"]
    }
  },
  {
    id: "cr3", lane: "career", after: 4, tier: 3, time: "35 phút",
    title: "Tìm việc và bắt đầu sự nghiệp",
    summary: "Tìm cơ hội ở đâu, đọc tin tuyển dụng thế nào, xây mạng lưới, và đánh giá một lời mời làm việc.",
    goals: ["Biết các kênh tìm việc", "Đọc tin tuyển dụng để biết studio thực sự cần gì", "Tự đánh giá một lời mời làm việc"],
    body: `
<h3>Kênh tìm cơ hội</h3>
<ul><li><b>Trang tuyển dụng của studio</b> và trang việc làm phổ biến; lọc theo “game designer”, “level designer”, “game design intern”.</li>
<li><b>Cộng đồng</b>: nhóm làm game, diễn đàn, Discord của engine, sự kiện game jam. Nhiều vị trí được giới thiệu qua người quen.</li>
<li><b>LinkedIn</b>: hồ sơ có link portfolio, đăng bài về dự án bạn làm.</li>
<li><b>Thực tập và vị trí khởi đầu</b>: QA, nhập liệu nội dung, level builder là cửa vào phổ biến.</li></ul>
<h3>Đọc tin tuyển dụng</h3>
<p>Tách ba nhóm: <b>bắt buộc</b> (thường là công cụ, kinh nghiệm thể loại), <b>ưu tiên</b>, và <b>mô tả công việc thật</b>. Nếu bạn đạt khoảng 60–70% phần bắt buộc, vẫn nên nộp. Ghi lại các từ khoá để dùng trong CV.</p>
<h3>Thị trường</h3>
<p>Thị trường game thay đổi nhanh: có giai đoạn tuyển nhiều, có giai đoạn cắt giảm. Mobile, live ops và outsourcing (làm thuê cho studio nước ngoài) thường có nhiều vị trí khởi đầu. Mức lương và yêu cầu khác nhau lớn giữa studio, thành phố và loại hợp đồng: hãy tham khảo khảo sát lương mới nhất và hỏi người đang làm, đừng dựa vào một con số trên mạng.</p>
<h3>Mạng lưới không phải xin việc</h3>
<p>Chia sẻ dự án, góp ý cho người khác, tham gia game jam. Người ta giới thiệu những ai họ đã thấy làm việc.</p>
<h3>Đánh giá lời mời</h3>
<p>Ngoài lương: bạn sẽ học được gì, ai hướng dẫn bạn, sản phẩm có ra mắt không, thời gian làm việc, quyền sở hữu dự án cá nhân trong hợp đồng.</p>`,
    takeaways: ["Nhiều cửa vào: thực tập, QA, nhập nội dung, game jam", "Đạt 60–70% yêu cầu bắt buộc vẫn nên nộp", "Đánh giá lời mời bằng cơ hội học và người hướng dẫn, không chỉ lương"],
    exercise: "Tìm 5 tin tuyển dụng game designer, phân tích yêu cầu bắt buộc và ưu tiên, lập danh sách 10 từ khoá chung, và lên kế hoạch 30 ngày để lấp khoảng trống lớn nhất.",
    quiz: [
      { q: "Bạn đạt khoảng 65% yêu cầu bắt buộc. Nên?", o: ["Không nộp", "Vẫn nộp và nêu rõ thế mạnh", "Nói dối cho đủ", "Đợi 5 năm"], a: 1, e: "Tin tuyển dụng thường mô tả ứng viên lý tưởng." },
      { q: "Khi đánh giá lời mời đầu tiên, điều gì quan trọng ngoài lương?", o: ["Màu logo công ty", "Cơ hội học, người hướng dẫn, sản phẩm có ra mắt không", "Số máy pha cà phê", "Không có gì"], a: 1, e: "Công việc đầu tiên định hình kỹ năng của bạn." }
    ],
    practice: {
      ex: { title: "Phân tích một tin tuyển dụng", html: `<p><b>Bắt buộc:</b> 1+ năm thiết kế game mobile, Excel tốt, viết tài liệu rõ ràng. <b>Ưu tiên:</b> biết SQL, đã chơi nhiều game nhập vai. <b>Công việc thật:</b> cân bằng chỉ số và thiết kế sự kiện live ops.</p><p>→ Từ khoá: live ops, cân bằng, bảng tính, sự kiện. Khoảng trống: chưa có kinh nghiệm đi làm → bù bằng dự án mô phỏng kinh tế + kế hoạch mùa giải trong portfolio.</p>` },
      steps: ["Tìm 5 tin tuyển dụng", "Tách bắt buộc / ưu tiên / công việc thật cho từng tin", "Lập danh sách từ khoá chung", "Xác định khoảng trống lớn nhất của bạn", "Lên kế hoạch 30 ngày để lấp khoảng trống"],
      fields: [["Phân tích 5 tin tuyển dụng", "", 10], ["10 từ khoá chung", "", 3], ["Khoảng trống lớn nhất", "", 2], ["Kế hoạch 30 ngày (theo tuần)", "", 6]],
      check: ["Có đủ 5 tin, tách 3 nhóm", "Kế hoạch có sản phẩm cụ thể mỗi tuần", "Khoảng trống được bù bằng dự án portfolio"]
    }
  },
  {
    id: "cr4", lane: "career", after: 4, tier: 3, time: "40 phút",
    title: "Cách làm bài thử thiết kế (design test)",
    summary: "Đọc đề, cắt phạm vi, trình bày rõ và nộp đúng hạn: bài thử chấm cách bạn làm việc, không chỉ ý tưởng.",
    goals: ["Đọc và phân tích đề bài thử", "Phân bổ thời gian và cắt phạm vi", "Trình bày bài nộp dễ chấm"],
    body: `
<h3>Bài thử chấm điều gì?</h3>
<ul><li>Hiểu đề và trả lời <b>đúng câu hỏi</b>.</li><li>Tư duy: lập luận, cân nhắc phương án.</li>
<li>Giao tiếp: tài liệu rõ, người chấm đọc nhanh.</li><li>Chuyên môn: số liệu, trường hợp biên, tính khả thi.</li><li>Quản lý thời gian: nộp đúng hạn, đúng định dạng.</li></ul>
<h3>Quy trình làm bài</h3>
<ol><li><b>Đọc đề 2 lần</b>, gạch chân yêu cầu nộp, giới hạn (số trang, định dạng).</li>
<li><b>Ghi giả định</b> khi đề mơ hồ (“Tôi giả định game chơi trên điện thoại, mỗi phiên 5 phút”).</li>
<li><b>Chia thời gian</b>: 15% hiểu đề, 60% thiết kế, 25% trình bày và soát lại.</li>
<li><b>Cắt phạm vi</b>: một ý tưởng làm sâu tốt hơn ba ý tưởng làm hời hợt.</li>
<li><b>Trình bày</b>: trang đầu tóm tắt toàn bộ đề xuất; hình và bảng thay chữ; đánh số mục.</li></ol>
<h3>Đừng</h3>
<p>Đừng nộp quá giới hạn trang, đừng bỏ qua phần đề yêu cầu, đừng đổi đề thành game bạn thích, và đừng dùng tài sản (asset) của studio vào mục đích khác.</p>
<p>Trang <a href="#/di-lam">Chuẩn bị đi làm</a> có 6 đề luyện có hẹn giờ.</p>`,
    takeaways: ["Trả lời đúng câu hỏi của đề", "Ghi rõ giả định khi đề mơ hồ", "Trang đầu tóm tắt, một ý làm sâu"],
    exercise: "Làm một đề luyện ở trang Chuẩn bị đi làm với đúng thời gian giới hạn. Sau đó tự chấm theo thang điểm của đề và viết lại 3 điều sẽ làm khác.",
    quiz: [
      { q: "Đề bài mơ hồ về nền tảng. Nên làm gì?", o: ["Bỏ qua", "Ghi rõ giả định ở đầu bài", "Thiết kế cho mọi nền tảng", "Hỏi lại liên tục"], a: 1, e: "Giả định rõ giúp người chấm hiểu bối cảnh lời giải." },
      { q: "Trang đầu của bài nộp nên là?", o: ["Lời cảm ơn", "Tóm tắt toàn bộ đề xuất", "Mục lục dài", "Ảnh đẹp"], a: 1, e: "Người chấm đọc trang đầu kỹ nhất." }
    ],
    practice: {
      ex: { title: "Trang tóm tắt mẫu", html: `<p><b>Đề:</b> Thiết kế một tính năng tăng giữ chân ngày 7 cho game nông trại.</p><p><b>Giả định:</b> mobile, người chơi 25–40 tuổi, phiên 5–8 phút.</p><p><b>Đề xuất:</b> “Chợ phiên cuối tuần” – mỗi thứ Bảy mở một chợ bán hạt giống hiếm, cần chuẩn bị hàng từ thứ Hai. <b>Vì sao:</b> tạo mục tiêu xuyên tuần. <b>Đo bằng:</b> D7, tỉ lệ quay lại thứ Bảy. <b>Rủi ro:</b> người chơi bận cuối tuần → chợ mở 48 giờ.</p>` },
      steps: ["Chọn một đề luyện ở trang Chuẩn bị đi làm", "Đọc đề 2 lần, gạch yêu cầu nộp", "Ghi giả định và chia thời gian", "Làm bài đúng giới hạn thời gian", "Tự chấm theo thang điểm và viết 3 điều sẽ làm khác"],
      fields: [["Đề đã chọn và yêu cầu nộp", "", 3], ["Giả định", "", 3], ["Kế hoạch thời gian", "", 2], ["Tự chấm theo thang điểm", "", 5], ["3 điều sẽ làm khác", "", 3]],
      check: ["Làm đúng giới hạn thời gian", "Có trang tóm tắt", "Đã tự chấm theo thang điểm của đề"]
    }
  }
];

// Đề luyện bài thử thiết kế. Thời gian tính bằng phút.
GD.designTests = [
  {
    id: "dt1", title: "Thêm một cơ chế cho game giải đố", area: "Systems / Level", minutes: 120,
    brief: "Một game giải đố đẩy hộp trên lưới có 40 màn. Người chơi đã quen sau màn 20 và bắt đầu chán. Thiết kế MỘT cơ chế mới cho màn 21–40.",
    deliver: ["Câu cơ chế và luật chi tiết", "4 màn mẫu dạy cơ chế theo 4 bước (vẽ lưới bằng chữ hoặc ảnh)", "Cơ chế kết hợp với cơ chế cũ thế nào", "Rủi ro và cách kiểm tra bằng chơi thử"],
    rubric: ["Cơ chế rõ, viết được thành luật", "Kết hợp được với cơ chế cũ, tạo lời giải mới", "4 màn dạy đúng thứ tự giới thiệu – luyện – kết hợp – thử thách", "Trình bày dễ đọc, có hình"]
  },
  {
    id: "dt2", title: "Cân bằng lại 6 vũ khí", area: "Combat / Systems", minutes: 150,
    brief: "Dữ liệu trận đấu cho thấy Súng ngắn được chọn 55% số trận, Súng bắn tỉa 3%. Bảng chỉ số: Súng ngắn (ST 22, tốc độ 6 phát/giây, tầm 15 m), Tiểu liên (ST 14, 10/giây, 25 m), Súng trường (ST 30, 5/giây, 40 m), Bắn tỉa (ST 100, 0,8/giây, 100 m), Súng săn (ST 8×8 viên, 1,2/giây, 8 m), Súng lục (ST 25, 3/giây, 30 m). Người chơi 100 máu. Đề xuất thay đổi.",
    deliver: ["Phân tích vì sao Súng ngắn mạnh, Bắn tỉa yếu (có tính toán DPS/TTK)", "Bảng chỉ số mới", "Lý do từng thay đổi", "Chỉ số sẽ theo dõi sau cập nhật"],
    rubric: ["Có tính toán, không chỉ cảm tính", "Thay đổi nhỏ, có lý do", "Giữ bản sắc từng vũ khí", "Có kế hoạch đo sau cập nhật"]
  },
  {
    id: "dt3", title: "Blockout một màn chơi 5 phút", area: "Level", minutes: 180,
    brief: "Thiết kế màn chơi 5 phút cho game hành động góc nhìn thứ ba: người chơi phải vào một trạm radio trên đồi, có 2 nhóm kẻ địch và một bí mật.",
    deliver: ["Sơ đồ từ trên xuống có tỉ lệ", "Đường chính, đường phụ, bí mật", "Vị trí kẻ địch và cách người chơi tiếp cận", "Nhịp cảm xúc theo thời gian", "Cách dẫn đường không dùng mũi tên"],
    rubric: ["Sơ đồ có tỉ lệ và chú thích rõ", "Có nhiều cách tiếp cận trận đánh", "Nhịp có căng và nghỉ", "Dẫn đường bằng ánh sáng, mốc, bố cục"]
  },
  {
    id: "dt4", title: "Tính năng tăng giữ chân ngày 7", area: "Monetization / LiveOps", minutes: 120,
    brief: "Game nông trại mobile có D1 45%, D7 9%. Thiết kế một tính năng giúp tăng D7 mà không bán sức mạnh.",
    deliver: ["Chẩn đoán vì sao D7 thấp", "Mô tả tính năng và vòng lặp", "Phần thưởng và nhịp", "Chỉ số đo và cách A/B test", "Rủi ro"],
    rubric: ["Chẩn đoán dựa trên số liệu", "Tính năng nhắm đúng khoảng ngày 2–7", "Không dùng dark pattern", "Có kế hoạch A/B test cụ thể"]
  },
  {
    id: "dt5", title: "Nhiệm vụ phụ có lựa chọn", area: "Narrative / Quest", minutes: 120,
    brief: "Viết một nhiệm vụ phụ 15 phút cho game nhập vai giả tưởng, ở một làng chài. Nhiệm vụ phải có ít nhất một lựa chọn đạo đức và một hệ quả xuất hiện về sau.",
    deliver: ["Tóm tắt 5 phần: mồi, mục tiêu, biến cố, thưởng, kết", "Sơ đồ nhánh", "8–12 dòng thoại mẫu có ID", "Hệ quả trì hoãn", "Trường hợp phá luồng"],
    rubric: ["Mồi gắn với nhân vật cụ thể", "Lựa chọn thực sự khó", "Thoại ngắn, có giọng", "Có xử lý phá luồng"]
  },
  {
    id: "dt6", title: "Thiết kế lại màn hình kho đồ", area: "UX / UI", minutes: 120,
    brief: "Người chơi phàn nàn kho đồ khó dùng: mất 6 lần bấm để trang bị một món, không so sánh được chỉ số, không biết món nào mới nhặt. Thiết kế lại.",
    deliver: ["Luồng cũ và luồng mới (số lần bấm)", "Wireframe các màn chính", "Trạng thái: món mới, không trang bị được, kho đầy", "Cách kiểm thử với người chơi"],
    rubric: ["Giảm số lần bấm rõ rệt", "Có so sánh chỉ số trực quan", "Có đủ trạng thái đặc biệt", "Có kế hoạch kiểm thử khả dụng"]
  }
];
