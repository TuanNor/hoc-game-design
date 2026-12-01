// Xưởng viết cơ chế: các bài thực hành viết đặc tả cơ chế từ đơn giản tới phức tạp.
// Học song song, nên bắt đầu sau giai đoạn 2 (đã học bài viết tài liệu thiết kế).
window.GD = window.GD || {};

// Khung ô bài làm dùng chung cho một bản đặc tả cơ chế đầy đủ
const SPEC_FIELDS = (hint) => [
  ["Câu cơ chế: Khi người chơi [động từ], [kết quả], để [mục đích]", hint.statement || "", 2],
  ["Cảm xúc / mục đích thiết kế", hint.goal || "", 2],
  ["Luật chi tiết (đánh số, mỗi luật: điều kiện → kết quả)", hint.rules || "1. Khi … thì …", 7],
  ["Trạng thái và chuyển trạng thái", hint.states || "Trạng thái A → B: khi …", 4],
  ["Bảng tham số (tên · giá trị · đơn vị · ghi chú)", hint.params || "jump_height · 3 · ô · …", 6],
  ["Phản hồi: hình ảnh, âm thanh, rung, giao diện", hint.feedback || "", 4],
  ["Trường hợp biên", hint.edges || "Nếu … thì …", 5],
  ["Tương tác với cơ chế khác", hint.links || "", 3]
];

GD.workshop = [
  {
    id: "w1", workshop: true, tier: 2, time: "30 phút",
    title: "Viết cơ chế trong một câu",
    summary: "Trước khi viết trang đặc tả nào, hãy viết được cơ chế thành một câu: động từ, kết quả, mục đích.",
    goals: ["Tách động từ của người chơi khỏi kết quả của hệ thống", "Viết câu cơ chế ngắn, kiểm chứng được", "Nhận ra câu cơ chế mơ hồ"],
    body: `
<h3>Công thức câu cơ chế</h3>
<div class="callout"><b>Khi người chơi</b> [động từ cụ thể], <b>thì</b> [kết quả đo được], <b>để</b> [mục đích trải nghiệm].</div>
<p>Ví dụ: “Khi người chơi <b>giữ nút nhảy</b>, nhân vật <b>nhảy cao hơn tối đa 50%</b>, để người chơi <b>kiểm soát chính xác</b> độ cao cú nhảy.”</p>
<h3>Ba phần, ba câu hỏi</h3>
<ul><li><b>Động từ</b>: người chơi bấm, giữ, kéo, chọn gì? Động từ phải là thứ người chơi <i>làm</i>, không phải thứ nhân vật <i>là</i>.</li>
<li><b>Kết quả</b>: điều gì thay đổi trong game, có số không?</li>
<li><b>Mục đích</b>: cơ chế này phục vụ cảm xúc hay quyết định nào?</li></ul>
<h3>Mơ hồ và rõ ràng</h3>
<table><tr><th>Mơ hồ</th><th>Rõ ràng</th></tr>
<tr><td>Nhân vật có thể chạy nhanh.</td><td>Khi người chơi giữ Shift, tốc độ tăng từ 5 lên 8 m/giây và tiêu 10 thể lực/giây, để người chơi đổi thể lực lấy tốc độ.</td></tr>
<tr><td>Kẻ địch thông minh.</td><td>Khi kẻ địch mất hơn 50% máu, nó lùi về chỗ nấp gần nhất trong 3 giây, để người chơi phải truy đuổi hoặc ném lựu đạn.</td></tr>
<tr><td>Có hệ thống chế tạo.</td><td>Khi người chơi ghép 2 nguyên liệu ở bàn chế tạo, tạo ra 1 vật phẩm theo công thức đã mở, để người chơi biến đồ nhặt được thành công cụ.</td></tr></table>
<p>Nếu không viết được câu này, cơ chế chưa đủ rõ để viết tiếp.</p>`,
    takeaways: ["Khi [động từ] thì [kết quả] để [mục đích]", "Động từ là hành động của người chơi", "Kết quả có số hoặc điều kiện kiểm chứng được"],
    exercise: "Viết câu cơ chế cho 10 cơ chế: nhảy, nạp đạn, câu cá, mở khoá, nấu ăn, tàng hình, đổi vũ khí, xây tường, thuần hoá thú, bỏ phiếu loại người chơi.",
    quiz: [
      { q: "Câu nào là câu cơ chế tốt?", o: ["Nhân vật rất mạnh", "Khi người chơi giữ nút đỡ, sát thương nhận vào giảm 70% và tiêu thể lực, để người chơi chọn giữa đỡ và né", "Game có chiến đấu hay", "Kẻ địch đa dạng"], a: 1, e: "Có động từ, kết quả đo được và mục đích." },
      { q: "“Nhân vật dũng cảm” thiếu phần nào?", o: ["Thiếu động từ của người chơi và kết quả đo được", "Thiếu tên", "Thiếu màu", "Không thiếu gì"], a: 0, e: "Đó là mô tả tính cách, không phải cơ chế." }
    ],
    practice: {
      ex: { title: "5 câu cơ chế mẫu", html: `<ol><li><b>Nạp đạn:</b> Khi người chơi bấm R, nhân vật nạp đầy băng đạn sau 1,8 giây và không bắn được trong lúc đó, để mỗi lần nạp là một rủi ro phải tính.</li><li><b>Câu cá:</b> Khi người chơi thả câu, sau 3–10 giây cá cắn; bấm đúng trong 0,6 giây thì bắt được, để câu cá là thử thách phản xạ nhẹ nhàng.</li><li><b>Tàng hình:</b> Khi người chơi đứng yên trong bụi cỏ, kẻ địch không phát hiện được trừ khi ở gần hơn 2 m, để người chơi có chỗ an toàn tạm thời.</li><li><b>Mở khoá:</b> Khi người chơi xoay chốt tới vị trí rung, khoá mở; xoay sai 3 lần thì gãy kẹp, để mở khoá cần kiên nhẫn và tài nguyên.</li><li><b>Bỏ phiếu:</b> Khi hơn một nửa người chơi chọn cùng một người, người đó bị loại cuối vòng, để người chơi phải thuyết phục nhau.</li></ol>` },
      steps: ["Đọc lại công thức và bảng mơ hồ / rõ ràng", "Viết câu cơ chế cho 10 cơ chế", "Gạch chân động từ, khoanh kết quả có số", "Sửa câu nào thiếu một trong ba phần"],
      fields: [["Câu 1–5", "Nhảy: Khi người chơi …", 8], ["Câu 6–10", "", 8], ["Câu khó viết nhất và lý do", "", 3]],
      check: ["Mỗi câu có động từ của người chơi", "Ít nhất 7/10 câu có con số hoặc điều kiện kiểm chứng được", "Mỗi câu có mục đích trải nghiệm"]
    }
  },
  {
    id: "w2", workshop: true, tier: 2, time: "50 phút",
    title: "Viết cơ chế Nhảy cho game đi cảnh",
    summary: "Viết đặc tả đầy đủ đầu tiên: luật, trạng thái, tham số, phản hồi và trường hợp biên của một cú nhảy.",
    goals: ["Viết đặc tả cơ chế theo khung 8 phần", "Biến cảm giác thành tham số", "Liệt kê trường hợp biên trước khi lập trình viên hỏi"],
    body: `
<h3>Khung 8 phần của một đặc tả cơ chế</h3>
<ol><li>Câu cơ chế</li><li>Cảm xúc / mục đích</li><li>Luật chi tiết</li><li>Trạng thái</li><li>Bảng tham số</li><li>Phản hồi</li><li>Trường hợp biên</li><li>Tương tác với cơ chế khác</li></ol>
<p>Khung này dùng cho mọi bài trong xưởng. Bài này là bài đầu tiên viết đủ cả 8 phần.</p>
<h3>Biến cảm giác thành số</h3>
<p>“Cú nhảy phải nhẹ nhàng” không làm được. Hãy hỏi: nhảy cao bao nhiêu, lên trong bao lâu, rơi nhanh hơn hay chậm hơn lúc lên, có điều khiển được trên không không? Rơi nhanh hơn lúc lên (trọng lực khi rơi lớn hơn) là mẹo phổ biến để cú nhảy không “bồng bềnh”.</p>
<h3>Luật viết thế nào?</h3>
<p>Mỗi luật một dòng, dạng <b>điều kiện → kết quả</b>, đánh số để người khác trích dẫn (“theo luật 4…”). Dùng “phải” cho bắt buộc, “có thể” cho tuỳ chọn.</p>
<h3>Trường hợp biên của cú nhảy</h3>
<p>Đụng trần khi đang lên? Nhảy khi đứng trên dốc? Bị đánh trúng khi đang nhảy? Bấm nhảy liên tục? Đứng trên bệ đang di chuyển? Mỗi câu hỏi chưa trả lời là một lỗi đang chờ xảy ra.</p>`,
    takeaways: ["Dùng khung 8 phần cho mọi cơ chế", "Cảm giác phải dịch ra thành tham số", "Luật đánh số, dạng điều kiện → kết quả"],
    exercise: "Viết đặc tả đầy đủ cho cơ chế nhảy của một game đi cảnh 2D theo khung 8 phần, có nhảy cao thấp theo thời gian giữ nút, coyote time và input buffer.",
    quiz: [
      { q: "Vì sao nên đánh số các luật?", o: ["Cho đẹp", "Để mọi người trích dẫn chính xác khi trao đổi", "Bắt buộc", "Để dài hơn"], a: 1, e: "“Luật 4 sai ở trường hợp X” rõ hơn nhiều so với “chỗ nhảy ấy”." },
      { q: "Mẹo để cú nhảy không “bồng bềnh”?", o: ["Nhảy thấp hơn", "Trọng lực khi rơi lớn hơn khi lên", "Bỏ hoạt ảnh", "Tăng tốc chạy"], a: 1, e: "Rơi nhanh giúp cú nhảy dứt khoát." }
    ],
    practice: {
      ex: { title: "Đặc tả mẫu: Nhảy (rút gọn)", html: `
<p><b>Câu cơ chế:</b> Khi người chơi bấm nút Nhảy lúc đang đứng trên mặt đất, nhân vật bật lên; giữ nút càng lâu nhảy càng cao, để người chơi kiểm soát chính xác đường bay.</p>
<p><b>Luật:</b></p><ol><li>Khi đang trên mặt đất (hoặc trong coyote time) và bấm Nhảy → bật lên với vận tốc <code>jump_velocity</code>.</li><li>Khi thả nút trong lúc đang lên → vận tốc lên nhân với <code>jump_cut</code> (cắt ngắn cú nhảy).</li><li>Khi đang rơi → trọng lực nhân <code>fall_gravity_mult</code>.</li><li>Khi bấm Nhảy lúc còn trên không và chạm đất trong <code>buffer_time</code> → tự nhảy ngay khi chạm đất.</li><li>Trên không, người chơi điều khiển ngang với <code>air_control</code> so với trên đất.</li></ol>
<table><tr><th>Tham số</th><th>Giá trị</th><th>Đơn vị</th></tr><tr><td>jump_height_max</td><td>3</td><td>ô</td></tr><tr><td>time_to_apex</td><td>0,35</td><td>giây</td></tr><tr><td>jump_cut</td><td>0,5</td><td>hệ số</td></tr><tr><td>fall_gravity_mult</td><td>1,6</td><td>hệ số</td></tr><tr><td>coyote_time</td><td>0,1</td><td>giây</td></tr><tr><td>buffer_time</td><td>0,12</td><td>giây</td></tr><tr><td>air_control</td><td>0,8</td><td>hệ số</td></tr></table>
<p><b>Trường hợp biên:</b> đụng trần → vận tốc lên = 0, bắt đầu rơi ngay. Bị đánh trên không → mất quyền điều khiển 0,2 giây, không huỷ trọng lực. Đứng trên bệ di chuyển → cộng vận tốc bệ vào lúc bật.</p>` },
      steps: ["Viết câu cơ chế", "Viết 5–8 luật đánh số dạng điều kiện → kết quả", "Lập bảng ít nhất 6 tham số có đơn vị", "Viết phản hồi (bụi, âm thanh, co giãn hình khi tiếp đất)", "Liệt kê ít nhất 5 trường hợp biên", "Bấm “Soát lỗi bài viết” và sửa"],
      fields: SPEC_FIELDS({ statement: "Khi người chơi bấm Nhảy …", params: "jump_height_max · 3 · ô\ncoyote_time · 0,1 · giây", edges: "Đụng trần khi đang lên → …\nBị đánh khi đang nhảy → …" }),
      check: ["Đủ 8 phần của khung", "Mọi tham số có đơn vị", "Có ít nhất 5 trường hợp biên", "Không còn từ mơ hồ như “nhanh”, “cao”, “mượt” mà không kèm số"]
    }
  },
  {
    id: "w3", workshop: true, tier: 3, time: "50 phút",
    title: "Viết cơ chế Đỡ đòn (Parry)",
    summary: "Cơ chế dựa trên thời điểm: cửa sổ thời gian, phần thưởng khi đúng, cái giá khi sai.",
    goals: ["Viết cơ chế theo khung thời gian (khung hình)", "Cân bằng rủi ro và phần thưởng", "Mô tả phản hồi đủ rõ để người chơi học"],
    body: `
<h3>Cơ chế thời điểm cần ba con số</h3>
<ul><li><b>Cửa sổ thành công</b>: bao nhiêu khung hình quanh lúc đòn chạm thì tính là đỡ đúng.</li>
<li><b>Phần thưởng</b>: chuyện gì xảy ra khi đúng (đối thủ mất thăng bằng, phản đòn, hồi thể lực).</li>
<li><b>Hình phạt</b>: chuyện gì xảy ra khi sai (thời gian hồi chiêu, bị đánh mạnh hơn).</li></ul>
<h3>Rủi ro phải tương xứng phần thưởng</h3>
<p>Cửa sổ rộng + phần thưởng lớn = người chơi chỉ đỡ đòn, các cơ chế khác bị bỏ. Cửa sổ hẹp + hình phạt lớn = không ai dùng. Viết rõ lý do bạn chọn từng con số.</p>
<h3>Viết theo khung hình</h3>
<p>Dùng 60 khung = 1 giây. Ví dụ: “khung 1–8 sau khi bấm là cửa sổ đỡ; khung 9–30 là thu thế, không làm gì được”. Lập trình viên và animator đều đọc được.</p>
<h3>Ngoại lệ phải ghi</h3>
<p>Đòn nào không đỡ được (đòn chụp, đòn đỏ)? Đỡ đạn bắn xa được không? Nhiều đòn tới cùng lúc thì sao?</p>`,
    takeaways: ["Cơ chế thời điểm: cửa sổ, thưởng, phạt", "Rủi ro tương xứng phần thưởng, ghi lý do", "Ghi rõ đòn nào là ngoại lệ"],
    exercise: "Viết đặc tả đầy đủ cơ chế đỡ đòn cho một game hành động cận chiến: cửa sổ theo khung hình, phần thưởng, hình phạt, ngoại lệ và phản hồi.",
    quiz: [
      { q: "Cửa sổ đỡ rộng kèm phần thưởng lớn dẫn tới?", o: ["Game cân bằng", "Người chơi chỉ dùng đỡ đòn, bỏ cơ chế khác", "Không ai dùng đỡ đòn", "Game khó hơn"], a: 1, e: "Một lựa chọn quá tốt sẽ thống trị." },
      { q: "Vì sao nên viết theo khung hình?", o: ["Cho chuyên nghiệp", "Lập trình viên và animator cùng đọc chính xác một con số", "Bắt buộc", "Ngắn hơn"], a: 1, e: "Đơn vị chung tránh hiểu lầm." }
    ],
    practice: {
      ex: { title: "Trích đặc tả mẫu: Đỡ đòn", html: `<ol><li>Khi bấm Đỡ → vào trạng thái <i>Đỡ</i> trong 30 khung.</li><li>Nếu đòn địch chạm trong khung 1–8 → <b>Đỡ hoàn hảo</b>: không mất máu, địch choáng 40 khung, người chơi hồi 15 thể lực.</li><li>Nếu chạm trong khung 9–30 → <b>Chặn thường</b>: giảm 70% sát thương, mất 20 thể lực.</li><li>Nếu không có đòn chạm → sau 30 khung về trạng thái thường, hồi chiêu 20 khung.</li><li>Đòn có viền đỏ không đỡ được, phải né.</li></ol><p><b>Phản hồi đỡ hoàn hảo:</b> tia lửa trắng, âm kim loại cao, dừng hình 6 khung, rung tay cầm mạnh 0,1 giây.</p>` },
      steps: ["Viết câu cơ chế và mục đích", "Chia trạng thái theo khung hình", "Đặt phần thưởng và hình phạt, ghi lý do", "Liệt kê đòn ngoại lệ", "Viết phản hồi riêng cho đỡ hoàn hảo và chặn thường", "Soát lỗi bài viết"],
      fields: SPEC_FIELDS({ statement: "Khi người chơi bấm Đỡ đúng lúc đòn địch chạm …", states: "Thường → Đỡ (khung 1–30) → Hồi chiêu …", params: "parry_window · 8 · khung\nstagger_time · 40 · khung", edges: "Hai đòn tới cùng lúc → …\nĐỡ đạn tầm xa → …" }),
      check: ["Mọi mốc thời gian ghi bằng khung hoặc giây", "Có lý do cho kích thước cửa sổ", "Có danh sách đòn không đỡ được", "Phản hồi đỡ hoàn hảo khác chặn thường"]
    }
  },
  {
    id: "w4", workshop: true, tier: 2, time: "45 phút",
    title: "Viết cơ chế Thể lực (Stamina)",
    summary: "Cơ chế tài nguyên: tiêu hao, hồi phục, trễ hồi, trạng thái kiệt sức, và hành động nào được phép khi hết.",
    goals: ["Viết cơ chế tài nguyên có tiêu và hồi", "Thiết kế trạng thái kiệt sức", "Liệt kê mọi hành động dùng chung tài nguyên"],
    body: `
<h3>Bốn câu hỏi của mọi tài nguyên</h3>
<ol><li>Cái gì <b>tiêu</b> nó, mỗi lần bao nhiêu?</li><li>Nó <b>hồi</b> thế nào, bao nhiêu mỗi giây, sau bao lâu thì bắt đầu hồi?</li>
<li>Khi <b>hết</b> thì sao?</li><li>Người chơi <b>thấy</b> nó thế nào?</li></ol>
<h3>Trễ hồi (regen delay)</h3>
<p>Nếu thể lực hồi ngay sau khi dùng, người chơi spam liên tục. Trễ hồi 0,5–1 giây tạo nhịp “dùng – nghỉ”.</p>
<h3>Trạng thái kiệt sức</h3>
<p>Khi về 0: có cấm mọi hành động tiêu thể lực tới khi hồi được 30%? Có làm chậm di chuyển? Hình phạt rõ giúp người chơi tôn trọng tài nguyên.</p>
<h3>Bảng tiêu hao</h3>
<p>Liệt kê <b>mọi</b> hành động tiêu thể lực vào một bảng: chạy, né, đánh nhẹ, đánh nặng, đỡ. Bảng này giúp cân bằng: nếu né rẻ hơn đỡ mà hiệu quả hơn, không ai đỡ.</p>`,
    takeaways: ["Tiêu – hồi – hết – hiển thị", "Trễ hồi tạo nhịp dùng và nghỉ", "Một bảng cho mọi hành động tiêu tài nguyên"],
    exercise: "Viết đặc tả cơ chế thể lực cho một game hành động: bảng tiêu hao cho 6 hành động, tốc độ hồi, trễ hồi, trạng thái kiệt sức và cách hiển thị.",
    quiz: [
      { q: "Trễ hồi thể lực giúp gì?", o: ["Game chậm hơn", "Tạo nhịp dùng – nghỉ, chống spam", "Giảm lỗi", "Tăng sát thương"], a: 1, e: "Người chơi phải dừng để hồi." },
      { q: "Vì sao cần bảng tiêu hao cho mọi hành động?", o: ["Cho đủ trang", "Để so sánh chi phí và cân bằng giữa các hành động", "Lập trình viên yêu cầu", "Không cần"], a: 1, e: "Thấy ngay hành động nào quá rẻ." }
    ],
    practice: {
      ex: { title: "Trích đặc tả mẫu: Thể lực", html: `<table><tr><th>Hành động</th><th>Tiêu</th></tr><tr><td>Chạy nhanh</td><td>12/giây</td></tr><tr><td>Né</td><td>25/lần</td></tr><tr><td>Đánh nhẹ</td><td>10/lần</td></tr><tr><td>Đánh nặng</td><td>30/lần</td></tr><tr><td>Đỡ (bị trúng)</td><td>20/lần</td></tr></table><p>Tối đa 100. Hồi 35/giây sau trễ 0,8 giây kể từ lần tiêu cuối. Về 0 → <i>Kiệt sức</i>: tốc độ −40%, không né/đánh nặng được tới khi hồi lên 30. Thanh thể lực nhấp nháy đỏ khi dưới 25.</p>` },
      steps: ["Liệt kê mọi hành động tiêu thể lực", "Đặt mức tiêu cho từng hành động và kiểm tra so sánh", "Viết luật hồi và trễ hồi", "Thiết kế trạng thái kiệt sức", "Viết cách hiển thị và cảnh báo", "Soát lỗi bài viết"],
      fields: SPEC_FIELDS({ statement: "Khi người chơi né, chạy hoặc đánh, thể lực giảm …", params: "stamina_max · 100 · điểm\nregen_rate · 35 · điểm/giây\nregen_delay · 0,8 · giây", edges: "Thể lực không đủ cho đòn nặng → …\nĐang chạy thì hết thể lực → …" }),
      check: ["Có bảng tiêu hao đầy đủ", "Có trễ hồi", "Kiệt sức có luật vào và ra rõ ràng", "Có cảnh báo trước khi hết"]
    }
  },
  {
    id: "w5", workshop: true, tier: 2, time: "50 phút",
    title: "Viết cơ chế Chế tạo (Crafting)",
    summary: "Cơ chế có dữ liệu: công thức, mở khoá công thức, giao diện, và rất nhiều trường hợp biên về kho đồ.",
    goals: ["Tách luật chung khỏi bảng công thức", "Viết luật mở khoá công thức", "Xử lý trường hợp biên về kho đồ"],
    body: `
<h3>Luật chung, dữ liệu riêng</h3>
<p>Đặc tả chỉ viết <b>luật chung</b> (“ghép nguyên liệu theo công thức đã mở tại bàn chế tạo”). Danh sách 80 công thức nằm trong <b>bảng dữ liệu</b> riêng. Đặc tả chỉ cần mô tả các cột của bảng.</p>
<h3>Mở khoá công thức</h3>
<p>Ba cách phổ biến: nhặt bản vẽ; tự thử ghép (khám phá); lên cấp. Mỗi cách tạo cảm giác khác: sưu tầm, tò mò, tiến bộ. Chọn và ghi lý do.</p>
<h3>Trường hợp biên của kho đồ</h3>
<ul><li>Kho đầy khi chế xong → đồ rơi xuống đất? Không cho chế?</li><li>Nguyên liệu nằm trong rương, không ở túi → có dùng được không?</li>
<li>Chế nhiều cùng lúc → tối đa bao nhiêu?</li><li>Huỷ giữa chừng → trả lại nguyên liệu?</li></ul>
<p>Hệ thống có kho đồ luôn có nhiều trường hợp biên nhất. Dành thời gian cho phần này.</p>`,
    takeaways: ["Đặc tả viết luật chung, công thức để trong bảng", "Cách mở khoá quyết định cảm giác", "Kho đồ là nơi nhiều trường hợp biên nhất"],
    exercise: "Viết đặc tả cơ chế chế tạo cho một game sinh tồn: luật chung, cấu trúc bảng công thức (các cột), cách mở khoá, giao diện và ít nhất 6 trường hợp biên về kho đồ.",
    quiz: [
      { q: "80 công thức chế tạo nên nằm ở đâu?", o: ["Trong đoạn văn của đặc tả", "Trong bảng dữ liệu riêng, đặc tả mô tả các cột", "Trong code", "Không cần ghi"], a: 1, e: "Tách luật khỏi dữ liệu." },
      { q: "Mở khoá công thức bằng tự thử ghép tạo cảm giác gì?", o: ["Sưu tầm", "Tò mò, khám phá", "Cạnh tranh", "Không cảm giác gì"], a: 1, e: "Người chơi tự tìm ra điều mới." }
    ],
    practice: {
      ex: { title: "Trích đặc tả mẫu: Cột của bảng công thức", html: `<table><tr><th>Cột</th><th>Ý nghĩa</th><th>Ví dụ</th></tr><tr><td>recipe_id</td><td>ID không dấu</td><td>rcp_torch</td></tr><tr><td>inputs</td><td>Danh sách ID:số lượng</td><td>wood:2, cloth:1</td></tr><tr><td>output</td><td>ID:số lượng</td><td>torch:1</td></tr><tr><td>station</td><td>Nơi chế</td><td>hand / bench / forge</td></tr><tr><td>time_sec</td><td>Thời gian chế</td><td>1.5</td></tr><tr><td>unlock</td><td>Cách mở</td><td>default / blueprint / discover</td></tr></table><p><b>Biên:</b> túi đầy → sản phẩm rơi trước mặt và hiện thông báo. Nguyên liệu trong rương cách ≤ 5 m được dùng.</p>` },
      steps: ["Viết câu cơ chế và luật chung", "Mô tả các cột của bảng công thức", "Chọn cách mở khoá và ghi lý do", "Mô tả giao diện chế tạo", "Viết ít nhất 6 trường hợp biên về kho đồ", "Soát lỗi bài viết"],
      fields: SPEC_FIELDS({ statement: "Khi người chơi chọn công thức ở bàn chế tạo và đủ nguyên liệu …", params: "Mô tả các cột của bảng công thức, hoặc tham số chung (craft_queue_max · 5 · lần)", edges: "Túi đầy khi chế xong → …\nNguyên liệu nằm trong rương → …" }),
      check: ["Luật chung tách khỏi danh sách công thức", "Bảng công thức có ID và đơn vị", "Ít nhất 6 trường hợp biên về kho đồ", "Có lý do chọn cách mở khoá"]
    }
  },
  {
    id: "w6", workshop: true, tier: 3, time: "50 phút",
    title: "Viết cơ chế Hồi sinh đồng đội (co-op)",
    summary: "Cơ chế nhiều người chơi: trạng thái gục, đồng hồ chảy máu, tương tác cứu, bị cắt ngang, và đồng bộ mạng.",
    goals: ["Viết cơ chế có nhiều người tham gia", "Thiết kế trạng thái trung gian (gục)", "Nghĩ tới trường hợp mạng và người chơi rời trận"],
    body: `
<h3>Trạng thái trung gian</h3>
<p>Thay vì chết ngay, người chơi vào trạng thái <b>Gục</b>: bò chậm, có thể bắn súng lục, đồng hồ đếm ngược. Đồng đội tới cứu. Trạng thái này tạo ra khoảnh khắc hợp tác căng thẳng.</p>
<h3>Hai vai trong một cơ chế</h3>
<p>Viết luật cho <b>người bị gục</b> (làm được gì, thấy gì) và <b>người cứu</b> (đứng gần bao xa, giữ nút bao lâu, có di chuyển được không, bị đánh thì sao). Cả hai đều cần phản hồi riêng.</p>
<h3>Cắt ngang và điều kiện thua</h3>
<ul><li>Người cứu bị trúng đòn → tiến trình cứu dừng hay giữ lại?</li><li>Cả đội gục cùng lúc → thua ngay hay còn thời gian?</li><li>Gục lần thứ hai trong thời gian ngắn → đồng hồ ngắn hơn?</li></ul>
<h3>Trường hợp mạng</h3>
<p>Người chơi rời trận khi đang gục; hai người cùng cứu một người; độ trễ khiến người cứu thấy đã xong nhưng máy chủ chưa. Ghi rõ máy chủ là bên quyết định.</p>`,
    takeaways: ["Trạng thái trung gian tạo khoảnh khắc hợp tác", "Viết luật cho cả hai vai", "Máy chủ quyết định khi có tranh chấp"],
    exercise: "Viết đặc tả cơ chế hồi sinh đồng đội cho một game bắn súng co-op 4 người: trạng thái gục, luật cho người cứu, cắt ngang, gục nhiều lần, điều kiện thua và các trường hợp mạng.",
    quiz: [
      { q: "Trạng thái “Gục” có tác dụng gì?", o: ["Phạt người chơi", "Tạo khoảnh khắc hợp tác căng thẳng trước khi chết thật", "Tăng độ khó ngẫu nhiên", "Giảm lỗi mạng"], a: 1, e: "Đồng đội có cơ hội cứu." },
      { q: "Khi hai người cùng cứu một người, ai quyết định kết quả?", o: ["Người nhanh tay hơn trên máy mình", "Máy chủ", "Ngẫu nhiên", "Người bị gục"], a: 1, e: "Một nguồn sự thật tránh lỗi đồng bộ." }
    ],
    practice: {
      ex: { title: "Trích đặc tả mẫu: Hồi sinh", html: `<ol><li>Máu về 0 → <i>Gục</i>: tốc độ 1,5 m/giây, chỉ dùng súng lục, đồng hồ 30 giây.</li><li>Đồng đội đứng ≤ 1,5 m và giữ nút Tương tác 4 giây → người gục đứng dậy với 30% máu.</li><li>Người cứu không di chuyển được khi đang cứu; bị trúng đòn → tiến trình dừng nhưng giữ lại, tiếp tục nếu giữ lại trong 2 giây.</li><li>Gục lần 2 trong 60 giây → đồng hồ còn 15 giây.</li><li>Cả đội gục → thua sau 3 giây.</li></ol><p><b>Mạng:</b> người gục rời trận → coi như chết, trang bị rơi tại chỗ.</p>` },
      steps: ["Viết luật trạng thái Gục cho người bị gục", "Viết luật cho người cứu", "Xử lý cắt ngang và gục nhiều lần", "Viết điều kiện thua", "Liệt kê trường hợp mạng", "Soát lỗi bài viết"],
      fields: SPEC_FIELDS({ statement: "Khi máu người chơi về 0, họ vào trạng thái Gục …", states: "Bình thường → Gục → (được cứu) Bình thường / (hết giờ) Chết", params: "bleedout_time · 30 · giây\nrevive_time · 4 · giây\nrevive_range · 1,5 · m", edges: "Người cứu bị đánh → …\nHai người cùng cứu → …\nNgười gục rời trận → …" }),
      check: ["Có luật cho cả người gục và người cứu", "Có xử lý cắt ngang", "Có ít nhất 2 trường hợp mạng", "Có điều kiện thua rõ ràng"]
    }
  },
  {
    id: "w7", workshop: true, tier: 3, time: "45 phút",
    title: "Viết cơ chế Rương ngẫu nhiên có bảo hiểm",
    summary: "Cơ chế xác suất: bảng rơi, cơ chế bảo hiểm (pity), cách hiển thị tỉ lệ và các ràng buộc minh bạch.",
    goals: ["Viết bảng rơi đồ có tổng 100%", "Viết luật pity chính xác", "Viết phần minh bạch cho người chơi"],
    body: `
<h3>Bảng rơi đồ</h3>
<p>Liệt kê mọi độ hiếm và tỉ lệ. Tổng phải là 100%. Ghi rõ tỉ lệ áp dụng cho <b>mỗi lần mở</b> hay cho cả gói.</p>
<h3>Pity phải viết chính xác</h3>
<p>“Mở nhiều thì sẽ có đồ hiếm” là mơ hồ. Viết: “Bộ đếm tăng 1 mỗi lần mở không ra Huyền thoại. Khi bộ đếm đạt 89, lần mở thứ 90 chắc chắn ra Huyền thoại. Bộ đếm về 0 khi ra Huyền thoại.” Ghi rõ: bộ đếm có giữ qua các sự kiện không?</p>
<h3>Minh bạch</h3>
<p>Ghi tỉ lệ hiển thị cho người chơi, bộ đếm pity hiển thị ở đâu, và lịch sử mở rương. Nhiều thị trường bắt buộc công bố tỉ lệ; đặc tả nên ghi “cần pháp lý xác nhận”.</p>
<p>Dùng công cụ xác suất bên dưới để kiểm tra con số trước khi viết.</p>`,
    takeaways: ["Bảng rơi tổng 100%, ghi rõ đơn vị áp dụng", "Pity viết bằng bộ đếm và điều kiện reset", "Có phần minh bạch và ghi chú pháp lý"],
    exercise: "Viết đặc tả cơ chế rương cho một game: bảng rơi 4 độ hiếm, luật pity bằng bộ đếm, cách hiển thị tỉ lệ và lịch sử, kèm kết quả kiểm tra từ công cụ xác suất.",
    quiz: [
      { q: "Luật pity tốt cần ghi gì?", o: ["“Mở nhiều sẽ có”", "Bộ đếm, ngưỡng, và khi nào bộ đếm về 0", "Chỉ tỉ lệ", "Không cần ghi"], a: 1, e: "Ba thứ này đủ để lập trình chính xác." },
      { q: "Tổng tỉ lệ trong bảng rơi đồ phải là?", o: ["Tuỳ ý", "100%", "Lớn hơn 100%", "50%"], a: 1, e: "Mỗi lần mở chắc chắn ra đúng một kết quả." }
    ],
    practice: {
      lab: "prob",
      ex: { title: "Trích đặc tả mẫu: Rương Sao", html: `<table><tr><th>Độ hiếm</th><th>Tỉ lệ mỗi lần mở</th></tr><tr><td>Thường</td><td>79,4%</td></tr><tr><td>Hiếm</td><td>18%</td></tr><tr><td>Sử thi</td><td>2%</td></tr><tr><td>Huyền thoại</td><td>0,6%</td></tr></table><p><b>Pity:</b> <code>legend_counter</code> +1 mỗi lần không ra Huyền thoại; lần mở khi counter = 89 chắc chắn ra Huyền thoại; về 0 khi ra Huyền thoại. Counter giữ nguyên giữa các rương cùng loại, không chuyển sang loại khác.</p><p><b>Hiển thị:</b> nút “Tỉ lệ” trên màn mở rương; dòng “Còn tối đa N lần tới Huyền thoại”; lịch sử 90 ngày.</p>` },
      steps: ["Lập bảng rơi 4 độ hiếm, kiểm tra tổng 100%", "Dùng công cụ để tính số lần trung bình có và không có pity", "Viết luật pity bằng bộ đếm", "Viết phần hiển thị và lịch sử", "Ghi chú các điểm cần pháp lý xác nhận", "Soát lỗi bài viết"],
      fields: SPEC_FIELDS({ statement: "Khi người chơi mở rương, nhận một vật phẩm theo bảng tỉ lệ …", params: "rate_legend · 0,6 · %\npity_threshold · 90 · lần", edges: "Rương mở khi mất mạng → …\nĐổi loại rương → bộ đếm …" }),
      check: ["Tổng tỉ lệ đúng 100%", "Pity có bộ đếm, ngưỡng, điều kiện reset", "Có số liệu từ công cụ xác suất", "Có phần minh bạch cho người chơi"]
    }
  },
  {
    id: "w8", workshop: true, tier: 3, time: "60 phút",
    title: "Từ ý tưởng mơ hồ đến đặc tả hoàn chỉnh",
    summary: "Bài tổng kết: nhận một ý tưởng lớn và mơ hồ, đặt câu hỏi, cắt phạm vi, rồi viết đặc tả cơ chế của riêng bạn.",
    goals: ["Đặt câu hỏi để làm rõ ý tưởng", "Cắt ý tưởng thành phiên bản làm được", "Viết đặc tả hoàn chỉnh cho cơ chế của chính bạn"],
    body: `
<h3>Ý tưởng mơ hồ là điểm bắt đầu</h3>
<p>“Người chơi có thể điều khiển thời gian” là ý tưởng hay nhưng chưa phải cơ chế. Làm rõ bằng câu hỏi:</p>
<ul><li><b>Động từ</b>: tua lại, làm chậm, dừng hẳn? Bấm hay giữ?</li><li><b>Phạm vi</b>: ảnh hưởng cả thế giới hay một vật?</li>
<li><b>Giới hạn</b>: dùng được bao lâu, bao nhiêu lần, tốn gì?</li><li><b>Mục đích</b>: giải đố, chiến đấu, hay sửa sai?</li>
<li><b>Ngoại lệ</b>: thứ gì không bị ảnh hưởng (chính người chơi?)</li></ul>
<h3>Cắt về phiên bản nhỏ nhất</h3>
<p>Chọn <b>một</b> động từ và <b>một</b> mục đích. “Giữ nút để tua lại 5 giây gần nhất của riêng nhân vật, tối đa 3 lần mỗi màn, để sửa sai khi nhảy hụt.” Phần còn lại ghi vào “ngoài phạm vi”.</p>
<h3>Viết, soát, đưa người khác đọc</h3>
<p>Viết đủ 8 phần, dùng công cụ soát lỗi, rồi đưa cho một người khác đọc. Mỗi câu họ phải hỏi lại là một chỗ cần sửa trong đặc tả.</p>`,
    takeaways: ["Làm rõ bằng câu hỏi: động từ, phạm vi, giới hạn, mục đích, ngoại lệ", "Cắt về một động từ và một mục đích", "Người đọc hỏi lại = chỗ cần sửa"],
    exercise: "Chọn một ý tưởng mơ hồ của riêng bạn (hoặc “điều khiển thời gian”, “biến hình thành đồ vật”, “nói chuyện với quái vật”). Viết danh sách câu hỏi, chọn phiên bản nhỏ nhất, viết đặc tả đủ 8 phần và ghi lại các câu người đọc hỏi lại.",
    quiz: [
      { q: "Bước đầu tiên với ý tưởng mơ hồ?", o: ["Viết code ngay", "Đặt câu hỏi để làm rõ động từ, phạm vi, giới hạn, mục đích", "Vẽ concept art", "Bỏ ý tưởng"], a: 1, e: "Câu hỏi biến ý tưởng thành quyết định." },
      { q: "Phiên bản nhỏ nhất của cơ chế nên có?", o: ["Mọi tính năng có thể", "Một động từ và một mục đích", "Không có giới hạn", "Ba chế độ chơi"], a: 1, e: "Nhỏ để làm được và thử được sớm." }
    ],
    practice: {
      ex: { title: "Từ “điều khiển thời gian” tới đặc tả", html: `<p><b>Câu hỏi đã trả lời:</b> tua lại (không làm chậm); chỉ nhân vật; tối đa 5 giây, 3 lần/màn; mục đích sửa sai khi nhảy; kẻ địch không tua lại.</p><p><b>Câu cơ chế:</b> Khi người chơi giữ nút Tua, nhân vật quay ngược theo đúng đường đã đi trong tối đa 5 giây gần nhất, để sửa một cú nhảy hụt mà không phải chơi lại cả đoạn.</p><p><b>Ngoài phạm vi:</b> tua cả thế giới, làm chậm thời gian, tua lại kẻ địch.</p><p><b>Người đọc hỏi lại:</b> “Đang tua thì bị đánh có sao không?” → thêm luật: không bị sát thương khi đang tua.</p>` },
      steps: ["Chọn ý tưởng mơ hồ", "Viết danh sách câu hỏi và câu trả lời", "Chọn phiên bản nhỏ nhất, ghi phần ngoài phạm vi", "Viết đặc tả đủ 8 phần", "Soát lỗi bài viết", "Đưa người khác đọc và ghi câu họ hỏi lại, sửa đặc tả"],
      fields: [
        ["Ý tưởng mơ hồ ban đầu", "", 2],
        ["Câu hỏi làm rõ và câu trả lời", "Động từ: … / Phạm vi: … / Giới hạn: … / Mục đích: … / Ngoại lệ: …", 6],
        ["Ngoài phạm vi", "", 3],
        ...SPEC_FIELDS({}),
        ["Câu người đọc hỏi lại và cách bạn sửa", "", 4]
      ],
      check: ["Ý tưởng được cắt về một động từ và một mục đích", "Đủ 8 phần đặc tả", "Công cụ soát lỗi không còn cảnh báo lớn", "Đã có người khác đọc và đặc tả đã được sửa theo câu hỏi của họ"]
    }
  }
];
