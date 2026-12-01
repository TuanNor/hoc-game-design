// Thiết kế theo thể loại: mỗi bài là vòng lặp, luật nền, cách tạo chiều sâu và lỗi hay gặp của một thể loại.
window.GD = window.GD || {};

GD.genres = [
  {
    id: "g1", lane: "genre", tier: 3, time: "45 phút",
    title: "Roguelike / roguelite",
    summary: "Chết là bắt đầu lại, nhưng mỗi lần chơi khác nhau và người chơi giỏi dần lên.",
    goals: ["Nắm vòng lặp lượt chơi và vòng lặp meta", "Thiết kế lựa chọn xây dựng (build) trong một lượt", "Cân bằng ngẫu nhiên với kỹ năng"],
    body: `
<h3>Hai vòng lặp</h3>
<ul><li><b>Vòng một lượt (run)</b>: vào màn → đánh → chọn phần thưởng → mạnh lên → boss → chết hoặc thắng.</li>
<li><b>Vòng meta</b> (roguelite): mở khoá nhân vật, vật phẩm mới, nâng cấp vĩnh viễn nhỏ.</li></ul>
<h3>Chiều sâu đến từ lựa chọn build</h3>
<p>Mỗi phần thưởng là một lựa chọn 1-trong-3. Lựa chọn hay khi các món <b>kết hợp với nhau</b> (cộng hưởng/synergy): “đạn nảy” + “đạn xuyên” mạnh hơn tổng hai món. Người chơi bắt đầu lượt với một kế hoạch và thích nghi theo thứ rơi ra.</p>
<h3>Ngẫu nhiên đầu vào, kỹ năng quyết định</h3>
<p>Ngẫu nhiên nên nằm ở <b>thứ người chơi nhận</b> (phần thưởng, bản đồ) hơn là kết quả đòn đánh. Người chơi thua nên nghĩ “mình chọn sai” chứ không phải “xui”.</p>
<h3>Lỗi hay gặp</h3>
<ul><li>Nâng cấp vĩnh viễn quá mạnh: game thắng bằng cày, không bằng kỹ năng.</li><li>Một build luôn tốt nhất.</li><li>Lượt quá dài: thua ở phút 50 rất nản. Lượt 20–40 phút là phổ biến.</li></ul>
<p class="muted small">Game tham khảo: Hades, Slay the Spire, Dead Cells, The Binding of Isaac, Vampire Survivors.</p>`,
    takeaways: ["Vòng một lượt + vòng meta", "Chiều sâu từ lựa chọn kết hợp với nhau", "Ngẫu nhiên đầu vào, thua vì quyết định"],
    exercise: "Thiết kế một roguelite nhỏ: vòng một lượt, 12 phần thưởng có ít nhất 3 cặp cộng hưởng, cấu trúc bản đồ một lượt, và hệ thống meta không làm mất vai trò kỹ năng.",
    quiz: [
      { q: "Chiều sâu chính của roguelike thường đến từ?", o: ["Đồ hoạ", "Lựa chọn phần thưởng kết hợp với nhau (synergy)", "Cốt truyện dài", "Nâng cấp vĩnh viễn mạnh"], a: 1, e: "Mỗi lượt là một bài toán xây dựng khác nhau." },
      { q: "Nâng cấp vĩnh viễn quá mạnh dẫn tới?", o: ["Game công bằng hơn", "Thắng nhờ cày thay vì kỹ năng", "Lượt ngắn hơn", "Không ảnh hưởng"], a: 1, e: "Người chơi chỉ cần chơi đủ lâu." }
    ],
    practice: {
      ex: { title: "12 phần thưởng, 3 cặp cộng hưởng", html: `<p>Đạn nảy · Đạn xuyên · Lửa · Gió · Khiên gai · Hồi máu khi hạ địch · Tăng tốc · Bom khi lướt · Đạn tách đôi · Choáng · Hút vật phẩm · Chí mạng.</p><p>Cộng hưởng: <b>Đạn nảy + Đạn xuyên</b> (dọn hành lang), <b>Lửa + Gió</b> (lửa lan theo hướng gió), <b>Bom khi lướt + Tăng tốc</b> (lướt nhiều hơn, nổ nhiều hơn).</p>` },
      steps: ["Viết vòng một lượt và vòng meta", "Thiết kế 12 phần thưởng", "Đánh dấu ít nhất 3 cặp cộng hưởng", "Mô tả cấu trúc bản đồ một lượt (số phòng, nhánh, boss)", "Kiểm tra: meta có làm mất vai trò kỹ năng không?"],
      fields: [["Vòng một lượt và vòng meta", "", 4], ["12 phần thưởng", "", 8], ["3 cặp cộng hưởng", "", 4], ["Cấu trúc bản đồ một lượt", "", 4], ["Hệ thống meta và giới hạn", "", 3]],
      check: ["Có ít nhất 3 cộng hưởng rõ ràng", "Không có phần thưởng luôn là lựa chọn tốt nhất", "Meta có giới hạn sức mạnh"]
    }
  },
  {
    id: "g2", lane: "genre", tier: 3, time: "45 phút",
    title: "Nhập vai (RPG)",
    summary: "Nhân vật lớn lên theo lựa chọn của người chơi: chỉ số, kỹ năng, trang bị, câu chuyện.",
    goals: ["Thiết kế hệ chỉ số và lớp nhân vật", "Cân bằng tiến trình nhân vật với độ khó", "Gắn lựa chọn xây dựng với lối chơi"],
    body: `
<h3>Vòng lặp nhập vai</h3>
<div class="loop"><span>Khám phá / nhiệm vụ</span><span>Chiến đấu</span><span>Kinh nghiệm & đồ</span><span>Nâng nhân vật</span></div>
<h3>Hệ chỉ số</h3>
<p>Ít chỉ số mà mỗi chỉ số đổi cách chơi tốt hơn nhiều chỉ số chỉ đổi con số. Mỗi chỉ số nên trả lời: tăng nó thì người chơi <b>làm được gì khác</b>?</p>
<h3>Lớp nhân vật và build</h3>
<p>Lớp (chiến binh, pháp sư…) là điểm bắt đầu; cây kỹ năng và trang bị tạo biến thể. Lựa chọn tốt có <b>đánh đổi</b>: máu hay sát thương, tầm xa hay cận chiến.</p>
<h3>Đường cong độ khó</h3>
<p>Kẻ địch mạnh lên theo khu vực; người chơi mạnh lên theo cấp và đồ. Nếu người chơi cày được quá nhiều, nội dung sau trở nên dễ. Dùng khu vực có cấp, phần thưởng giảm khi đánh quái thấp cấp.</p>
<h3>Lỗi hay gặp</h3>
<ul><li>Chỉ số vô dụng (không ai tăng).</li><li>Một build vượt trội mọi tình huống.</li><li>Đồ mới chỉ “+2%”, không thay đổi gì.</li></ul>
<p class="muted small">Game tham khảo: Divinity: Original Sin 2, The Witcher 3, Final Fantasy, Diablo, Baldur's Gate 3.</p>`,
    takeaways: ["Mỗi chỉ số nên đổi cách chơi", "Build tốt có đánh đổi", "Kiểm soát cày để giữ độ khó"],
    exercise: "Thiết kế hệ nhân vật cho một RPG: 4–5 chỉ số, 3 lớp nhân vật, mỗi lớp 6 kỹ năng với đánh đổi rõ, và cách giữ độ khó khi người chơi cày nhiều.",
    quiz: [
      { q: "Câu hỏi kiểm tra một chỉ số tốt?", o: ["Tên có hay không", "Tăng nó thì người chơi làm được gì khác", "Có màu đẹp không", "Có nhiều số lẻ không"], a: 1, e: "Chỉ số nên mở ra lối chơi." },
      { q: "Cách giữ độ khó khi người chơi cày quá nhiều?", o: ["Không làm gì", "Phần thưởng giảm khi đánh quái thấp cấp, khu vực có cấp", "Xoá nhân vật", "Tăng giá đồ"], a: 1, e: "Giảm động lực cày ở khu dễ." }
    ],
    practice: {
      ex: { title: "Ba chỉ số đổi cách chơi", html: `<ul><li><b>Sức mạnh:</b> mở khoá vũ khí nặng, phá được tường gỗ.</li><li><b>Khéo léo:</b> lướt xa hơn, mở khoá bằng tay.</li><li><b>Trí tuệ:</b> thêm ô phép, đọc được bia cổ (mở nhiệm vụ ẩn).</li></ul>` },
      steps: ["Thiết kế 4–5 chỉ số, ghi chỉ số đổi cách chơi thế nào", "Thiết kế 3 lớp nhân vật", "Mỗi lớp 6 kỹ năng, ghi đánh đổi", "Viết luật giữ độ khó khi cày"],
      fields: [["Chỉ số và tác dụng", "", 5], ["3 lớp nhân vật", "", 4], ["Kỹ năng của từng lớp (6 × 3)", "", 10], ["Luật giữ độ khó", "", 3]],
      check: ["Mỗi chỉ số đổi được cách chơi", "Kỹ năng có đánh đổi", "Có luật chống cày làm game quá dễ"]
    }
  },
  {
    id: "g3", lane: "genre", tier: 3, time: "45 phút",
    title: "Chiến thuật và quản lý (strategy)",
    summary: "Kinh tế, quân đội, bản đồ và thông tin: người chơi thắng bằng quyết định dài hạn.",
    goals: ["Thiết kế vòng kinh tế – quân sự", "Dùng bất đối xứng và khắc chế", "Quản lý thông tin và nhịp trận"],
    body: `
<h3>Vòng lặp chiến thuật</h3>
<div class="loop"><span>Thu tài nguyên</span><span>Xây dựng / nghiên cứu</span><span>Tạo đơn vị</span><span>Chiếm bản đồ</span></div>
<h3>Đánh đổi kinh tế và quân sự</h3>
<p>Mỗi đồng tài nguyên dùng cho kinh tế (đầu tư dài hạn) hoặc quân sự (an toàn ngắn hạn). Căng thẳng giữa hai thứ này là trái tim của thể loại.</p>
<h3>Khắc chế và bất đối xứng</h3>
<p>Đơn vị khắc chế nhau theo vòng; phe khác nhau có điểm mạnh khác nhau. Không có đơn vị “tốt nhất”, chỉ có đơn vị đúng lúc.</p>
<h3>Thông tin</h3>
<p>Sương mù chiến tranh tạo phỏng đoán và trinh sát. Ít thông tin quá → may rủi; nhiều quá → giải bài toán khô khan.</p>
<h3>Nhịp trận</h3>
<p>Đầu trận: xây dựng; giữa: va chạm nhỏ; cuối: trận quyết định. Dùng phản hồi âm (chi phí duy trì quân đội lớn) để trận không kết thúc quá sớm.</p>
<p class="muted small">Game tham khảo: StarCraft II, Age of Empires II, Civilization VI, XCOM 2, Into the Breach.</p>`,
    takeaways: ["Căng thẳng kinh tế – quân sự là trái tim", "Khắc chế theo vòng, không có đơn vị tốt nhất", "Thông tin vừa đủ để phỏng đoán"],
    exercise: "Thiết kế một game chiến thuật nhỏ: 3 tài nguyên, 6 đơn vị có vòng khắc chế, 2 phe bất đối xứng và mô tả nhịp một trận 20 phút.",
    quiz: [
      { q: "Căng thẳng cốt lõi của game chiến thuật thời gian thực?", o: ["Đồ hoạ và âm thanh", "Đầu tư kinh tế dài hạn hay quân sự ngắn hạn", "Cốt truyện", "Tốc độ mạng"], a: 1, e: "Mỗi quyết định chi tiêu là một đánh đổi." },
      { q: "Quá nhiều thông tin trong game chiến thuật dẫn tới?", o: ["Hồi hộp hơn", "Giải bài toán khô khan, ít phỏng đoán", "May rủi hơn", "Không ảnh hưởng"], a: 1, e: "Sương mù chiến tranh tạo phỏng đoán." }
    ],
    practice: {
      ex: { title: "Vòng khắc chế 6 đơn vị", html: `<p>Giáo binh &gt; Kỵ binh &gt; Cung thủ &gt; Giáo binh. Máy bắn đá &gt; công trình, yếu trước Kỵ binh. Pháp sư &gt; nhóm đông, yếu trước Cung thủ. Trinh sát: nhanh, yếu, lộ bản đồ.</p>` },
      steps: ["Thiết kế 3 tài nguyên và cách thu", "Thiết kế 6 đơn vị, vẽ vòng khắc chế", "Thiết kế 2 phe với điểm mạnh khác nhau", "Mô tả nhịp trận 20 phút theo mốc 5 phút"],
      fields: [["3 tài nguyên", "", 3], ["6 đơn vị và vòng khắc chế", "", 6], ["2 phe bất đối xứng", "", 4], ["Nhịp trận 20 phút", "", 5]],
      check: ["Không có đơn vị luôn thắng", "Hai phe khác nhau về cách chơi, không chỉ chỉ số", "Nhịp trận có xây dựng – va chạm – quyết định"]
    }
  },
  {
    id: "g4", lane: "genre", tier: 3, time: "40 phút",
    title: "Game mobile casual",
    summary: "Phiên chơi ngắn, điều khiển một chạm, học trong vài giây và có lý do quay lại mỗi ngày.",
    goals: ["Thiết kế phiên chơi 1–5 phút", "Điều khiển một chạm dễ hiểu", "Vòng meta và giữ chân không ép buộc"],
    body: `
<h3>Ràng buộc của mobile</h3>
<ul><li>Chơi bằng một tay, trên xe buýt, có thể bị gián đoạn bất cứ lúc nào.</li>
<li>Màn hình nhỏ: chữ ít, nút lớn, ngón tay che màn hình.</li>
<li>Người chơi quyết định giữ hay xoá game trong vài phút đầu.</li></ul>
<h3>Ba giây đầu</h3>
<p>Người chơi phải hiểu cần làm gì mà không đọc chữ: chạm để nhảy, kéo để ngắm. Màn đầu không thể thua.</p>
<h3>Vòng meta</h3>
<p>Phiên ngắn cần lý do quay lại: trang trí, sưu tầm, mở màn mới, sự kiện ngày. Thưởng ngày nên là món quà, không phải hình phạt khi lỡ một ngày.</p>
<h3>Kiếm tiền trong casual</h3>
<p>Quảng cáo có thưởng (người chơi chọn xem để nhận thưởng), gói bỏ quảng cáo, mỹ phẩm. Quảng cáo ép buộc giữa các màn làm giảm giữ chân; đo cẩn thận bằng A/B test.</p>
<p class="muted small">Game tham khảo: Candy Crush Saga, Alto's Odyssey, Monument Valley, Subway Surfers, Two Dots.</p>`,
    takeaways: ["Một tay, phiên ngắn, chịu gián đoạn", "Hiểu trong 3 giây không cần chữ", "Thưởng ngày là quà, không phải hình phạt"],
    exercise: "Thiết kế một game casual một chạm: cơ chế, 3 giây đầu, 10 màn đầu (đường cong độ khó), vòng meta và cách kiếm tiền không ép buộc.",
    quiz: [
      { q: "Màn đầu tiên của game casual nên?", o: ["Khó để thử thách", "Không thể thua, hiểu mà không cần đọc", "Có quảng cáo", "Dài 10 phút"], a: 1, e: "Người chơi quyết định giữ game rất sớm." },
      { q: "Quảng cáo có thưởng là?", o: ["Quảng cáo bật lên ép xem", "Người chơi tự chọn xem để nhận thưởng", "Gói trả phí", "Dark pattern"], a: 1, e: "Người chơi có quyền chọn." }
    ],
    practice: {
      ex: { title: "“Nhảy mái nhà” một chạm", html: `<p>Chạm để nhảy, giữ lâu nhảy xa. 3 giây đầu: nhân vật tự chạy, mái nhà đầu cách nhau rất gần, hình bàn tay nhấp nháy. 10 màn: khoảng cách tăng dần, màn 4 thêm mái nghiêng, màn 7 thêm chim bay. Meta: sưu tầm mũ. Tiền: xem quảng cáo để hồi sinh một lần mỗi màn, gói bỏ quảng cáo.</p>` },
      steps: ["Thiết kế cơ chế một chạm", "Thiết kế 3 giây đầu không cần chữ", "Lên đường cong 10 màn đầu", "Thiết kế vòng meta", "Chọn cách kiếm tiền và kiểm tra dark pattern"],
      fields: [["Cơ chế một chạm", "", 3], ["3 giây đầu", "", 3], ["10 màn đầu", "", 6], ["Vòng meta", "", 3], ["Kiếm tiền", "", 3]],
      check: ["Chơi được bằng một tay", "Màn đầu không thể thua", "Không có quảng cáo ép buộc giữa mỗi màn"]
    }
  },
  {
    id: "g5", lane: "genre", tier: 3, time: "45 phút",
    title: "Board game và thẻ bài trên bàn",
    summary: "Không có máy tính để tính hộ: luật phải ngắn, rõ, và mọi người chơi cùng hiểu.",
    goals: ["Viết luật chơi ngắn, không mơ hồ", "Thiết kế tương tác giữa người chơi", "Chơi thử và sửa luật nhanh"],
    body: `
<h3>Luật là giao diện</h3>
<p>Trong board game, người chơi tự thực thi luật. Luật dài, có ngoại lệ là thứ làm game chậm và gây cãi nhau. Mục tiêu: dạy được trong 5–10 phút.</p>
<h3>Thứ tự một lượt</h3>
<p>Viết rõ các bước của một lượt (rút – hành động – dọn). Dùng thẻ tham chiếu nhỏ cho mỗi người chơi.</p>
<h3>Tương tác</h3>
<ul><li><b>Trực tiếp</b>: tấn công, cướp.</li><li><b>Gián tiếp</b>: lấy mất thứ người khác cần, chặn vị trí.</li><li><b>Hợp tác</b>: cùng chống lại game.</li></ul>
<p>Chọn mức tương tác phù hợp nhóm người chơi mục tiêu.</p>
<h3>Thời gian chết</h3>
<p>Khi không phải lượt mình, người chơi có làm gì không? Lượt ngắn, hành động đồng thời, hoặc phản ứng trong lượt người khác giúp giảm thời gian chờ.</p>
<h3>Vấn đề “người dẫn đầu chạy mất”</h3>
<p>Dùng phản hồi âm: người dẫn đầu bị nhắm, điểm ẩn đến cuối, điểm thưởng cho người đi sau.</p>
<p class="muted small">Game tham khảo: Catan, Ticket to Ride, Pandemic, Codenames, Splendor.</p>`,
    takeaways: ["Luật dạy được trong 5–10 phút", "Chọn mức tương tác theo nhóm người chơi", "Giảm thời gian chờ khi không phải lượt mình"],
    exercise: "Thiết kế một board game 2–4 người, chơi 20 phút, luật trên một trang A4, có thẻ tham chiếu lượt chơi. Làm bản giấy và chơi thử ít nhất 2 lần.",
    quiz: [
      { q: "Vì sao luật board game cần ngắn?", o: ["Tiết kiệm giấy", "Người chơi tự thực thi luật, luật dài gây chậm và tranh cãi", "Cho đẹp", "Không cần"], a: 1, e: "Không có máy tính tính hộ." },
      { q: "Cách giảm thời gian chờ giữa các lượt?", o: ["Lượt dài hơn", "Lượt ngắn, hành động đồng thời, phản ứng trong lượt người khác", "Thêm người chơi", "Bỏ luật"], a: 1, e: "Giữ mọi người cùng tham gia." }
    ],
    practice: {
      ex: { title: "Thẻ tham chiếu lượt chơi", html: `<ol><li><b>Rút</b> 1 lá từ chồng bài chung.</li><li><b>Hành động</b> (chọn 1): xây 1 công trình / đổi 2 lá với chợ / tấn công người bên trái.</li><li><b>Dọn</b>: giữ tối đa 6 lá trên tay.</li></ol><p>Kết thúc khi có người đủ 10 điểm; mọi người chơi nốt vòng đó.</p>` },
      steps: ["Viết mục tiêu và thành phần (bài, xúc xắc, bảng)", "Viết luật trên một trang", "Làm thẻ tham chiếu lượt", "Làm bản giấy và chơi thử 2 lần", "Ghi vấn đề và sửa luật"],
      fields: [["Mục tiêu và thành phần", "", 3], ["Luật một trang", "", 10], ["Thẻ tham chiếu lượt", "", 3], ["Kết quả chơi thử 1 và 2", "", 5], ["Thay đổi luật", "", 3]],
      check: ["Luật vừa một trang", "Dạy được trong 10 phút", "Đã chơi thử ít nhất 2 lần và sửa luật"]
    }
  },
  {
    id: "g6", lane: "genre", tier: 4, time: "40 phút",
    title: "Thực tế ảo (VR)",
    summary: "Cơ thể người chơi là bộ điều khiển: thiết kế quanh sự thoải mái, quy mô và tương tác bằng tay.",
    goals: ["Nắm các nguyên tắc chống say", "Thiết kế tương tác bằng tay", "Dùng quy mô và sự hiện diện"],
    body: `
<h3>Thoải mái trước tiên</h3>
<p>Say khi chơi VR xảy ra khi mắt thấy di chuyển mà cơ thể không cảm nhận. Nguyên tắc:</p>
<ul><li>Không di chuyển camera thay người chơi (không rung, không xoay đột ngột).</li>
<li>Có nhiều tuỳ chọn di chuyển: dịch chuyển tức thời (teleport), di chuyển mượt kèm thu hẹp tầm nhìn, xoay theo nấc.</li>
<li>Giữ tốc độ khung hình ổn định.</li></ul>
<h3>Tương tác bằng tay</h3>
<p>Người chơi muốn cầm, ném, đẩy mọi thứ. Vật tương tác được cần trông như cầm được. Phản hồi rung khi chạm giúp tay “cảm thấy” vật.</p>
<h3>Quy mô và hiện diện</h3>
<p>Đứng cạnh một con rồng cao 20 m trong VR khác hẳn trên màn hình. Thiết kế khoảnh khắc dùng quy mô: nhìn lên, cúi xuống, ngó ra sau.</p>
<h3>Ràng buộc thực tế</h3>
<p>Phòng chơi nhỏ, dây cáp, mỏi tay khi giơ lâu. Phiên chơi thường ngắn hơn game màn hình. Đặt giao diện trong thế giới (cổ tay, bàn) thay vì dán lên mắt.</p>
<p class="muted small">Game tham khảo: Beat Saber, Half-Life: Alyx, Superhot VR, Job Simulator, Moss.</p>`,
    takeaways: ["Không điều khiển camera thay người chơi", "Tương tác bằng tay cần phản hồi", "Dùng quy mô và giữ phiên chơi ngắn"],
    exercise: "Thiết kế một trải nghiệm VR 10 phút: cách di chuyển (có tuỳ chọn thoải mái), 3 tương tác bằng tay, một khoảnh khắc dùng quy mô và cách đặt giao diện.",
    quiz: [
      { q: "Điều gì dễ gây say trong VR nhất?", o: ["Màu sắc", "Camera di chuyển hoặc rung mà người chơi không điều khiển", "Âm thanh", "Chữ nhỏ"], a: 1, e: "Mắt và cơ thể cảm nhận khác nhau." },
      { q: "Giao diện trong VR nên đặt ở đâu?", o: ["Dán cố định trước mắt", "Trong thế giới: cổ tay, bàn, vật thể", "Không có giao diện", "Góc màn hình"], a: 1, e: "Tự nhiên và ít gây khó chịu." }
    ],
    practice: {
      ex: { title: "“Xưởng đồng hồ” 10 phút", html: `<p>Di chuyển: dịch chuyển tức thời mặc định, có tuỳ chọn đi mượt + thu hẹp tầm nhìn. Tương tác: vặn bánh răng bằng cổ tay, kéo dây cót, gõ chuông. Quy mô: cuối trải nghiệm người chơi thu nhỏ, đứng bên trong chiếc đồng hồ đang chạy. Giao diện: nhiệm vụ hiện trên một tờ giấy ghim ở bàn làm việc.</p>` },
      steps: ["Chọn cách di chuyển và tuỳ chọn thoải mái", "Thiết kế 3 tương tác bằng tay", "Thiết kế một khoảnh khắc dùng quy mô", "Đặt giao diện trong thế giới", "Kiểm tra các điểm có thể gây say"],
      fields: [["Di chuyển và tuỳ chọn", "", 3], ["3 tương tác bằng tay", "", 4], ["Khoảnh khắc quy mô", "", 3], ["Giao diện", "", 2], ["Điểm có thể gây say và cách tránh", "", 3]],
      check: ["Có ít nhất 2 tuỳ chọn di chuyển", "Không có chuyển động camera ngoài ý muốn", "Tương tác có phản hồi"]
    }
  }
];
