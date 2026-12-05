// Chương Tâm lý người chơi (phần 2): phần thưởng, cảm xúc, thiên kiến.
window.GD = window.GD || {};
GD.psychology = GD.psychology || [];
GD.psychology.push(
  {
    id: "ps4", tier: 1, time: "50 phút", psych: true,
    title: "Phần thưởng, kỳ vọng và thói quen",
    summary: "Cảm giác hồi hộp nằm ở lúc chờ phần thưởng, không phải lúc nhận. Đây là công cụ mạnh nhất và cũng dễ bị lạm dụng nhất của game.",
    goals: ["Phân biệt các lịch thưởng và tác dụng của chúng lên hành vi", "Hiểu vì sao phần thưởng bất ngờ hấp dẫn hơn phần thưởng đoán trước", "Nhận ra lúc thiết kế phần thưởng chuyển từ cuốn hút sang ép buộc"],
    body: `
<h3>Hiện tượng: “thêm một trận nữa thôi”</h3>
<p>Người chơi game nhặt đồ kiểu Diablo biết rằng phần lớn món rơi ra là vô dụng. Họ vẫn đánh thêm một con quái, rồi thêm con nữa. Thứ giữ họ lại không phải món đồ, mà là <b>khả năng</b> món tiếp theo sẽ tốt.</p>

<h3>Cơ chế tâm lý</h3>
<ul>
<li><b>Học qua hệ quả</b> (operant conditioning). Hành vi được thưởng có xu hướng lặp lại. Ferster &amp; Skinner (1957) mô tả các <b>lịch thưởng</b>: <i>tỉ lệ cố định</i> (cứ N lần thì thưởng), <i>tỉ lệ biến đổi</i> (trung bình N lần, không đoán trước), <i>khoảng cố định</i> (cứ mỗi X phút), <i>khoảng biến đổi</i>. Lịch tỉ lệ biến đổi tạo ra nhịp hành động cao, đều, và khó dừng nhất. Kết quả này rất vững trong nghiên cứu động vật và được thấy lại ở người.</li>
<li><b>Lỗi dự đoán phần thưởng.</b> Schultz, Dayan &amp; Montague (1997) ghi nhận ở khỉ: tế bào thần kinh dopamine phản ứng mạnh với phần thưởng <i>bất ngờ</i>; khi phần thưởng đã đoán trước được, phản ứng chuyển sang <i>tín hiệu báo trước</i> nó; khi phần thưởng được chờ mà không tới, phản ứng giảm xuống. Nói đơn giản: não phản ứng với chênh lệch giữa kỳ vọng và thực tế. Lưu ý: “dopamine = khoái cảm” là cách hiểu sai phổ biến; dopamine gắn nhiều hơn với học và thôi thúc.</li>
<li><b>Chờ đợi và nhận.</b> Từ đó ra một hệ quả thực hành: khoảnh khắc hồi hộp (rương đang mở, vòng quay đang chạy) thường mạnh hơn khoảnh khắc nhận thưởng.</li>
<li><b>Thói quen.</b> Khi một chuỗi “tín hiệu → hành động → phần thưởng” lặp lại đủ nhiều trong cùng bối cảnh, hành động dần chạy tự động, ít cần quyết định. Đăng nhập nhận quà mỗi sáng là ví dụ.</li>
</ul>

<h3>Áp dụng vào thiết kế</h3>
<ol>
<li><b>Kết hợp cố định và biến đổi.</b> Phần cố định cho mục tiêu rõ ràng (xong 10 trận nhận rương). Phần biến đổi cho bất ngờ (cơ hội rơi đồ hiếm). Thêm <b>bảo hiểm</b> (pity) để người xui có điểm kết thúc.</li>
<li><b>Thiết kế khoảnh khắc chờ.</b> Âm thanh, ánh sáng theo độ hiếm khi rương mở; hiệu ứng tăng dần trước khi lộ kết quả.</li>
<li><b>Phần thưởng có ý nghĩa với lối chơi.</b> Món đồ đổi cách chơi được nhớ hơn món “+2% sát thương”.</li>
<li><b>Đừng để hệ thống thưởng thay thế niềm vui cốt lõi</b> (xem bài Động lực). Phần thưởng nên làm vòng lặp vui hơn, không phải là lý do duy nhất để làm.</li>
</ol>

<div class="case"><b>Case study: Diablo và bảng màu độ hiếm</b><p>Dòng Diablo dùng màu tên vật phẩm theo độ hiếm (trắng, xanh dương, vàng, cam…) và hiệu ứng, âm thanh riêng khi món hiếm rơi. Người chơi học được tín hiệu báo trước: một cột sáng màu cam tạo hồi hộp trước khi đọc chỉ số. Đây là đúng điều nghiên cứu về lỗi dự đoán mô tả: phản ứng chuyển dần sang tín hiệu.</p></div>

<div class="case"><b>Case study: loot box và luật pháp</b><p>Khi lịch tỉ lệ biến đổi gắn với tiền thật, nó tiến rất gần cờ bạc. Năm 2018 Uỷ ban Trò chơi Bỉ kết luận loot box trả phí là cờ bạc trái phép; Apple (2017) và Google Play (2019) bắt buộc công bố tỉ lệ. Đây là ví dụ rõ về việc một cơ chế tâm lý mạnh cần giới hạn đạo đức.</p></div>

<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Phần thưởng càng lớn càng tốt.”</b> Phần thưởng lớn mà đoán trước được nhanh chóng mất sức hút. Bất ngờ và ý nghĩa quan trọng hơn kích thước.</li>
<li><b>“Dopamine là hormone sung sướng.”</b> Nó liên quan nhiều hơn tới kỳ vọng, học và thôi thúc tìm kiếm.</li>
<li><b>“Nhiệm vụ ngày luôn tăng giữ chân.”</b> Nó tăng số lần mở game, nhưng có thể làm người chơi cảm thấy bổn phận và kiệt sức.</li>
</ul>

<h3>Mặt tối</h3>
<p>Thưởng biến đổi gắn với tiền thật, cận thắng được dàn dựng để bán, đếm ngược giả, mất chuỗi khi nghỉ một ngày: đều là dùng đúng cơ chế tâm lý theo hướng có hại. Câu hỏi kiểm tra: người chơi có còn vui khi hiểu chính xác cơ chế này hoạt động thế nào không?</p>`,
    takeaways: ["Lịch tỉ lệ biến đổi tạo hành vi bền nhất, và cũng dễ bị lạm dụng nhất", "Não phản ứng với chênh lệch giữa kỳ vọng và thực tế; khoảnh khắc chờ rất quan trọng", "Kết hợp thưởng cố định, biến đổi và bảo hiểm; giữ ranh giới đạo đức"],
    exercise: "Chọn một game có phần thưởng. Vẽ các lịch thưởng nó dùng (cố định, biến đổi, theo thời gian), mô tả khoảnh khắc chờ của phần thưởng lớn nhất, và đánh giá có chỗ nào chuyển sang ép buộc không.",
    quiz: [
      { q: "Lịch thưởng nào tạo hành vi lặp lại bền nhất, khó dừng nhất?", o: ["Tỉ lệ cố định", "Tỉ lệ biến đổi", "Không thưởng", "Khoảng cố định"], a: 1, e: "Không đoán được lần thưởng tiếp theo nên người ta tiếp tục." },
      { q: "Theo nghiên cứu về lỗi dự đoán phần thưởng, khi phần thưởng đã được đoán trước, phản ứng của não chuyển sang đâu?", o: ["Không còn phản ứng gì", "Tín hiệu báo trước phần thưởng", "Phần thưởng lớn hơn", "Thời điểm tắt game"], a: 1, e: "Vì vậy khoảnh khắc chờ (cột sáng, rương rung) có sức hút lớn." },
      { q: "Câu hỏi kiểm tra đạo đức cho một hệ thống phần thưởng?", o: ["Nó có tăng doanh thu không?", "Người chơi còn vui khi hiểu chính xác cơ chế hoạt động thế nào không?", "Nó có đẹp không?", "Đối thủ có làm không?"], a: 1, e: "Minh bạch là ranh giới giữa cuốn hút và thao túng." }
    ],
    practice: {
      ex: { title: "Phân tích phần thưởng của một game bắn súng nhặt đồ", html: `<ul><li><b>Cố định:</b> xong nhiệm vụ tuần nhận 1 món chắc chắn hiếm.</li><li><b>Biến đổi:</b> mỗi quái có cơ hội rơi đồ hiếm.</li><li><b>Theo thời gian:</b> cửa hàng đổi hàng mỗi tuần.</li><li><b>Khoảnh khắc chờ:</b> món hiếm rơi có cột sáng màu và âm thanh riêng trước khi đọc chỉ số.</li><li><b>Chỗ có nguy cơ:</b> cửa hàng tuần có hàng “chỉ còn 2 giờ” để giục mua bằng tiền thật → đề xuất: hiện rõ lịch đổi hàng, không đếm ngược đỏ.</li></ul>` },
      steps: ["Chọn một game có phần thưởng", "Liệt kê các lịch thưởng nó dùng", "Mô tả khoảnh khắc chờ của phần thưởng lớn nhất", "Tìm chỗ hệ thống chuyển sang ép buộc hoặc thao túng", "Đề xuất sửa mà vẫn giữ sức hút"],
      fields: [["Game", "", 1], ["Các lịch thưởng (cố định / biến đổi / theo thời gian)", "", 4], ["Khoảnh khắc chờ của phần thưởng lớn nhất", "", 3], ["Chỗ có nguy cơ ép buộc và đề xuất sửa", "", 4]],
      check: ["Phân loại đúng các lịch thưởng", "Mô tả cụ thể khoảnh khắc chờ (hình, âm thanh, thời gian)", "Đánh giá đạo đức có lý do, đề xuất sửa cụ thể"]
    }
  },
  {
    id: "ps5", tier: 1, time: "50 phút", psych: true,
    title: "Cảm xúc, nhịp căng và flow",
    summary: "Người chơi nhớ cảm xúc chứ không nhớ cơ chế. Họ nhớ đỉnh và đoạn kết nhiều hơn mọi thứ ở giữa.",
    goals: ["Hiểu điều kiện tạo trạng thái flow", "Dùng nhịp căng – nghỉ để điều khiển cảm xúc", "Áp dụng quy tắc đỉnh – kết vào thiết kế màn chơi và phiên chơi"],
    body: `
<h3>Hiện tượng: màn chơi hay nhưng không ai nhớ</h3>
<p>Một màn chơi dài 30 phút, mọi đoạn đều “ổn”. Hỏi người chơi một tuần sau, họ không nhớ gì. Một màn khác có một trận boss nghẹt thở và một đoạn kết bất ngờ, người chơi kể lại cho bạn bè. Cảm xúc không được nhớ theo kiểu cộng dồn.</p>

<h3>Cơ chế tâm lý</h3>
<ul>
<li><b>Flow</b> (Csikszentmihalyi, 1990). Trạng thái đắm chìm, quên thời gian, xuất hiện khi: <b>mục tiêu rõ</b>, <b>phản hồi tức thì</b>, và <b>thử thách vừa khớp kỹ năng</b>. Thử thách cao hơn kỹ năng → lo âu; thấp hơn → chán. Jenova Chen đã đưa ý tưởng này vào game qua luận văn “Flow in Games” (2006) và game flOw, nơi người chơi tự điều chỉnh độ khó bằng cách lặn sâu hoặc nổi lên.</li>
<li><b>Mức kích thích.</b> Cảm xúc mạnh (sợ, phấn khích) đi kèm mức kích thích cơ thể cao. Kích thích cao liên tục gây mệt và giảm cảm nhận; vì vậy cần khoảng nghỉ. (Quy luật Yerkes–Dodson, “hiệu suất tốt nhất ở mức kích thích vừa phải”, hay được trích nhưng bằng chứng gốc hẹp; dùng như hình ảnh gợi ý, không phải công thức.)</li>
<li><b>Quy tắc đỉnh – kết</b> (peak-end rule). Kahneman và cộng sự (1993) và Redelmeier &amp; Kahneman (1996) cho thấy người ta đánh giá một trải nghiệm chủ yếu theo <b>khoảnh khắc mạnh nhất</b> và <b>đoạn kết</b>, ít phụ thuộc vào thời lượng. Bằng chứng khá vững trong nhiều bối cảnh.</li>
<li><b>Các loại “vui”.</b> Nicole Lazzaro (2004) quan sát người chơi và chia 4 nguồn cảm xúc: <i>vui khó</i> (vượt thử thách, cảm giác chiến thắng “fiero”), <i>vui dễ</i> (tò mò, khám phá), <i>vui nghiêm túc</i> (thay đổi trạng thái bản thân: thư giãn, tập trung), <i>vui với người</i> (bạn bè). LeBlanc và cộng sự đưa ra danh sách 8 loại thẩm mỹ trong MDA. Hai khung này giúp gọi tên cảm xúc mục tiêu.</li>
</ul>

<h3>Áp dụng vào thiết kế</h3>
<ol>
<li><b>Viết cảm xúc mục tiêu trước khi viết cơ chế.</b> “Màn này người chơi phải thấy bị săn đuổi” rồi mới chọn kẻ địch, ánh sáng, nhịp.</li>
<li><b>Nhịp răng cưa.</b> Căng → nghỉ → căng hơn. Khoảng nghỉ để người chơi hồi sức và tận hưởng sức mạnh mới.</li>
<li><b>Đầu tư vào đỉnh và kết.</b> Mỗi màn có một khoảnh khắc đáng kể lại; mỗi phiên chơi kết thúc ở chỗ dễ chịu (vừa thắng, vừa mở thứ mới), không phải giữa một lần thất bại.</li>
<li><b>Giữ flow bằng điều chỉnh độ khó</b> hoặc cho người chơi tự chọn độ khó, nhưng giữ phản hồi rõ để họ biết mình đang giỏi lên.</li>
</ol>

<div class="case"><b>Case study: Left 4 Dead và “đạo diễn AI”</b><p>Theo bài nói của Michael Booth (Valve) về hệ thống AI của Left 4 Dead, game ước lượng “độ căng” của từng người chơi (sát thương nhận, quái ở gần…) rồi điều khiển nhịp theo chu kỳ: <b>dồn lên</b> → <b>giữ đỉnh</b> ngắn → <b>giảm dần</b> → <b>thư giãn</b> (ít quái xuất hiện). Nhờ vậy mỗi lần chơi khác nhau nhưng vẫn giữ nhịp căng – nghỉ.</p></div>

<div class="case"><b>Case study: Journey</b><p>Journey của thatgamecompany được xây quanh một đường cong cảm xúc rõ ràng: cô đơn, tò mò, gắn kết với người chơi lạ, khó khăn ở vùng tuyết, rồi đỉnh cảm xúc ở đoạn kết. Game ngắn (khoảng 2 giờ), nhưng nhiều người nhớ rất lâu: đúng điều quy tắc đỉnh – kết dự đoán.</p></div>

<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Căng liên tục thì hấp dẫn.”</b> Căng liên tục làm người chơi tê liệt cảm xúc; không có nghỉ thì không có đỉnh.</li>
<li><b>“Game dài hơn thì đáng giá hơn.”</b> Theo quy tắc đỉnh – kết, kéo dài phần giữa nhạt có thể làm trải nghiệm tệ đi.</li>
<li><b>“Flow nghĩa là dễ.”</b> Flow cần thử thách vừa vượt kỹ năng một chút; quá dễ thì chán.</li>
</ul>

<h3>Đánh đổi</h3>
<p>Điều chỉnh độ khó tự động giữ flow, nhưng nếu người chơi phát hiện, họ có thể thấy chiến thắng “không thật”. Nhiều game chọn điều chỉnh kín đáo (ít quái hơn, rơi thêm máu) thay vì giảm sát thương rõ rệt.</p>`,
    takeaways: ["Flow cần mục tiêu rõ, phản hồi tức thì, thử thách vừa khớp kỹ năng", "Nhịp răng cưa: căng – nghỉ – căng hơn", "Người chơi nhớ đỉnh và kết: đầu tư vào hai chỗ đó"],
    exercise: "Vẽ đường cong cảm xúc của một màn chơi bạn nhớ (trục thời gian, trục cường độ). Đánh dấu đỉnh, đoạn kết và các khoảng nghỉ, rồi giải thích vì sao bạn nhớ nó.",
    quiz: [
      { q: "Điều kiện nào KHÔNG thuộc điều kiện tạo flow?", o: ["Mục tiêu rõ", "Phản hồi tức thì", "Thử thách vừa khớp kỹ năng", "Phần thưởng tiền thật"], a: 3, e: "Flow đến từ chính hoạt động, không cần phần thưởng bên ngoài." },
      { q: "Theo quy tắc đỉnh – kết, người chơi đánh giá một trải nghiệm chủ yếu dựa vào?", o: ["Tổng thời lượng", "Khoảnh khắc mạnh nhất và đoạn kết", "Phần mở đầu", "Số phần thưởng"], a: 1, e: "Thời lượng ảnh hưởng rất ít tới ký ức." },
      { q: "Đạo diễn AI của Left 4 Dead làm gì khi người chơi đã căng quá lâu?", o: ["Tăng thêm quái", "Chuyển sang giai đoạn giảm dần và thư giãn", "Kết thúc game", "Không làm gì"], a: 1, e: "Nhịp dồn lên – giữ đỉnh – giảm – thư giãn giữ cảm xúc không bị tê liệt." }
    ],
    practice: {
      ex: { title: "Đường cong cảm xúc của một màn kinh dị", html: `<table><tr><th>Phút</th><th>Sự kiện</th><th>Cường độ (1–10)</th></tr><tr><td>0–3</td><td>Khám phá căn nhà, nhạc nhỏ</td><td>3</td></tr><tr><td>3–6</td><td>Nghe tiếng động trên lầu</td><td>5</td></tr><tr><td>6–7</td><td>Bị quái đuổi qua hành lang</td><td>9 (đỉnh)</td></tr><tr><td>7–10</td><td>Trốn trong phòng an toàn, lưu game</td><td>2 (nghỉ)</td></tr><tr><td>10–12</td><td>Mở cửa tầng hầm, ánh sáng lộ ra lối thoát</td><td>7 (kết)</td></tr></table><p><b>Vì sao nhớ:</b> đỉnh bị đuổi rất ngắn nhưng mạnh, có khoảng nghỉ ngay sau, đoạn kết hé lộ hy vọng.</p>` },
      steps: ["Chọn một màn chơi bạn nhớ rõ", "Chia màn thành các đoạn theo thời gian", "Chấm cường độ cảm xúc 1–10 cho mỗi đoạn", "Đánh dấu đỉnh, khoảng nghỉ, đoạn kết", "Giải thích vì sao bạn nhớ màn này bằng các khái niệm trong bài"],
      fields: [["Game và màn chơi", "", 1], ["Bảng: thời gian · sự kiện · cường độ", "", 6], ["Đỉnh, khoảng nghỉ, đoạn kết", "", 3], ["Vì sao bạn nhớ màn này", "", 3]],
      check: ["Đường cong có cả căng và nghỉ", "Chỉ ra được đỉnh và đoạn kết", "Giải thích dùng flow, nhịp hoặc quy tắc đỉnh – kết"]
    }
  },
  {
    id: "ps6", tier: 1, time: "50 phút", psych: true,
    title: "Thiên kiến và cảm nhận công bằng",
    summary: "Người chơi không tính xác suất, không cân đo lợi hại như máy. Game cảm thấy công bằng là game được thiết kế cho cách não thật sự suy nghĩ.",
    goals: ["Nhận ra các thiên kiến nhận thức thường gặp ở người chơi", "Thiết kế xác suất, mất mát, phần thưởng để cảm thấy công bằng", "Phân biệt dùng thiên kiến để giúp người chơi và để bóc lột họ"],
    body: `
<h3>Hiện tượng: “75% trúng mà trượt 3 lần liền, game gian lận!”</h3>
<p>Về toán, trượt 3 lần liền với tỉ lệ trúng 75% có xác suất khoảng 1,6%, nghĩa là cứ vài chục trận lại gặp một lần. Người chơi không cảm nhận như vậy. Với họ, game đang chơi xấu. Designer có thể đúng về toán và vẫn thất bại về trải nghiệm.</p>

<h3>Cơ chế tâm lý</h3>
<ul>
<li><b>Né mất mát</b> (loss aversion). Theo thuyết triển vọng của Kahneman &amp; Tversky (1979; 1992), mất một thứ gây cảm giác mạnh hơn được một thứ cùng giá trị, thường được ước lượng khoảng gấp đôi. Mức độ chính xác còn tranh luận, nhưng hướng chung được thấy nhiều lần.</li>
<li><b>Hiệu ứng khung</b> (framing). Cùng một kết quả, cách nói “được thêm” và “bị trừ” tạo cảm nhận khác nhau.</li>
<li><b>Hiệu ứng sở hữu</b> (endowment). Kahneman, Knetsch &amp; Thaler (1990): người ta đòi giá bán một chiếc cốc vừa được tặng cao hơn giá họ sẵn sàng bỏ ra để mua chính chiếc cốc đó. Thứ đã là “của mình” trở nên quý hơn.</li>
<li><b>Hiệu ứng IKEA</b> (Norton, Mochon &amp; Ariely, 2012): người ta đánh giá cao thứ mình tự làm ra.</li>
<li><b>Ngụy biện con bạc</b> (gambler's fallacy): tin rằng sau nhiều lần trượt thì “sắp trúng”, dù mỗi lần độc lập.</li>
<li><b>Thiên kiến tự đề cao</b> (self-serving bias): thắng là nhờ mình giỏi, thua là do xui hoặc do game.</li>
<li><b>Chi phí chìm</b>: tiếp tục vì đã bỏ nhiều công, dù không còn vui.</li>
<li><b>Cận thắng</b> (near-miss): suýt thắng làm muốn thử lại ngay. Nghiên cứu về cờ bạc (ví dụ Clark và cộng sự, 2009) cho thấy cận thắng làm tăng mong muốn chơi tiếp dù đó vẫn là thua.</li>
</ul>

<h3>Áp dụng vào thiết kế</h3>
<ol>
<li><b>Thiết kế cho cảm nhận, không chỉ cho toán.</b> Nhiều game hiển thị một con số nhưng âm thầm giảm chuỗi xui (tăng dần tỉ lệ sau mỗi lần trượt, bảo hiểm).</li>
<li><b>Khung theo hướng “được thêm”.</b> Thưởng thêm khi nghỉ ngơi dễ chịu hơn phạt khi chơi quá lâu, dù con số giống nhau.</li>
<li><b>Mất mát phải học được và lấy lại được.</b> Hình phạt khi chết tạo căng thẳng, nhưng người chơi phải hiểu vì sao và có cách giành lại.</li>
<li><b>Tận dụng sở hữu và tự làm theo hướng tốt.</b> Cho đặt tên, tuỳ biến, tự xây: người chơi gắn bó hơn với thứ của mình.</li>
<li><b>Cho thua có thông tin.</b> Vì thiên kiến tự đề cao, người chơi dễ đổ lỗi cho game. Màn hình thua cho thấy rõ nguyên nhân (đòn nào, từ đâu) giúp họ học thay vì giận.</li>
</ol>

<div class="case"><b>Case study: Sid Meier và tỉ lệ thắng</b><p>Trong bài nói “The Psychology of Game Design” (GDC 2010), Sid Meier kể khi thử nghiệm Civilization Revolution: người chơi có lợi thế 3:1 mà thua thì cho rằng game gian lận, dù về toán vẫn có khả năng thua. Đội phát triển chỉnh cách tính để lợi thế lớn gần như luôn thắng, vì đó là điều người chơi tin là công bằng. Bài học: cảm nhận công bằng của người chơi quan trọng hơn sự chính xác của xác suất hiển thị.</p></div>

<div class="case"><b>Case study: Dark Souls và mất mát lấy lại được</b><p>Khi chết, người chơi đánh rơi toàn bộ “souls” (tiền tệ) tại chỗ chết; quay lại được chỗ đó thì nhặt lại, chết lần nữa trên đường thì mất hẳn. Né mất mát tạo căng thẳng rất mạnh trên đường quay lại, nhưng vì có cơ hội lấy lại, cảm giác là thử thách chứ không phải trừng phạt vô lý.</p></div>

<div class="case"><b>Case study: “rested XP” của World of Warcraft</b><p>Một câu chuyện hay được kể trong ngành: ở giai đoạn thử nghiệm, nhân vật chơi quá lâu bị giảm kinh nghiệm nhận được, và người chơi không thích. Hệ thống được khung lại: chơi bình thường là mức 100%, nghỉ ngơi thì được <b>thưởng thêm</b> kinh nghiệm. Về con số gần như tương đương, nhưng cảm nhận đổi từ “bị phạt” sang “được thưởng”.</p></div>

<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Hiển thị đúng tỉ lệ là đủ công bằng.”</b> Người chơi không cảm nhận xác suất như máy; chuỗi xui thật vẫn bị coi là gian lận.</li>
<li><b>“Phạt nặng thì người chơi cẩn thận hơn.”</b> Phạt nặng mà không lấy lại được thường khiến người chơi bỏ game thay vì học.</li>
<li><b>“Thiên kiến là điểm yếu của người chơi để khai thác.”</b> Hiểu thiên kiến là để thiết kế cho đúng con người, không phải để bẫy họ.</li>
</ul>

<h3>Mặt tối</h3>
<p>Chi phí chìm (“đã nạp nhiều rồi, không bỏ được”), cận thắng được dàn dựng trên vòng quay, neo giá để che giá thật, sợ mất chuỗi đăng nhập: đây là cách biến thiên kiến thành công cụ bóc lột. Một designer có trách nhiệm dùng thiên kiến để giảm cảm giác bất công, không để tăng chi tiêu bằng mọi giá.</p>`,
    takeaways: ["Mất mát được cảm nhận mạnh hơn được: thiết kế hình phạt học được và lấy lại được", "Thiết kế xác suất cho cảm nhận công bằng, không chỉ cho toán", "Dùng thiên kiến để giúp người chơi, không để bóc lột họ"],
    exercise: "Chọn một game có yếu tố ngẫu nhiên hoặc hình phạt khi thua. Tìm 3 thiên kiến mà thiết kế đang chạm vào, đánh giá mỗi chỗ là giúp người chơi hay bóc lột, và đề xuất một thay đổi.",
    quiz: [
      { q: "Vì sao “thưởng thêm khi nghỉ ngơi” dễ chịu hơn “trừ khi chơi quá lâu” dù con số tương đương?", o: ["Vì game đẹp hơn", "Hiệu ứng khung và né mất mát: bị trừ cảm thấy nặng hơn được thêm", "Vì thưởng nhiều hơn", "Không có khác biệt"], a: 1, e: "Cùng kết quả, cách khung quyết định cảm nhận." },
      { q: "Người chơi có lợi thế 3:1 mà thua, cho rằng game gian lận. Bài học từ Sid Meier là?", o: ["Người chơi sai, giữ nguyên toán", "Thiết kế theo cảm nhận công bằng của người chơi", "Bỏ hết ngẫu nhiên", "Ẩn tỉ lệ đi"], a: 1, e: "Cảm nhận công bằng quan trọng hơn độ chính xác của con số hiển thị." },
      { q: "Cơ chế nào dùng né mất mát theo hướng tốt?", o: ["Mất vĩnh viễn toàn bộ đồ khi chết, không cảnh báo", "Đánh rơi tiền tệ khi chết nhưng có thể quay lại nhặt", "Bán gói “cứu đồ” bằng tiền thật ngay khi chết", "Đếm ngược giả để giục mua"], a: 1, e: "Mất mát tạo căng thẳng nhưng vẫn học được và lấy lại được." }
    ],
    practice: {
      ex: { title: "Ba thiên kiến trong một game chiến thuật theo lượt", html: `<table><tr><th>Thiết kế</th><th>Thiên kiến</th><th>Giúp hay bóc lột</th></tr><tr><td>Tỉ lệ trúng 90% vẫn trượt liên tục</td><td>Ngụy biện con bạc, tự đề cao</td><td>Gây cảm giác bất công</td></tr><tr><td>Lính đặt tên được, chết là mất hẳn</td><td>Sở hữu, né mất mát</td><td>Giúp: tăng gắn bó và căng thẳng</td></tr><tr><td>Màn hình thua không nói vì sao</td><td>Tự đề cao</td><td>Người chơi đổ lỗi cho game</td></tr></table><p><b>Đề xuất:</b> âm thầm tăng tỉ lệ trúng sau mỗi lần trượt ở độ khó thấp; màn hình thua hiện đòn và hướng gây chết.</p>` },
      steps: ["Chọn một game có ngẫu nhiên hoặc hình phạt", "Tìm 3 chỗ thiết kế chạm vào thiên kiến", "Gọi tên thiên kiến và giải thích cách nó hoạt động", "Đánh giá mỗi chỗ: giúp người chơi hay bóc lột", "Đề xuất một thay đổi cụ thể"],
      fields: [["Game", "", 1], ["3 thiết kế · thiên kiến · giúp hay bóc lột", "", 6], ["Đề xuất thay đổi và lý do", "", 4]],
      check: ["Gọi đúng tên thiên kiến và giải thích được", "Đánh giá đạo đức có lý do", "Đề xuất cải thiện cảm nhận công bằng"]
    }
  }
);

// Ghép chương tâm lý vào lộ trình chính: thay bài l04 cũ, đứng sau bài MDA (l03).
// Hai bài prototype (l05) và phân tích game (l06) chuyển sang giai đoạn 2.
(function () {
  const L = GD.lessons;
  if (!L || !GD.psychology) return;
  const i04 = L.findIndex((l) => l.id === "l04");
  if (i04 >= 0) L.splice(i04, 1);
  L.forEach((l) => { if (l.id === "l05" || l.id === "l06") l.tier = 2; });
  const at = L.findIndex((l) => l.id === "l03") + 1;
  L.splice(at, 0, ...GD.psychology);
})();
