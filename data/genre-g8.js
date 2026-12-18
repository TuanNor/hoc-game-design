// Bài theo thể loại: Game giải đố (g8). Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn.
// Nạp sau data/genres.js và data/sources.js.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (!G.genres.find((x) => x.id === "g8")) G.genres.push({
    id: "g8", lane: "genre", tier: 3, time: "60 phút",
    title: "Game giải đố",
    summary: "Câu đố hay không đo trí nhớ hay độ tinh mắt, mà dẫn người chơi tới khoảnh khắc “à ra thế”: tự phá được một hiểu lầm của chính mình. Bài này dạy cách tạo khoảnh khắc đó, dạy luật không cần chữ, xếp chuỗi câu đố và kiểm tra để câu đố công bằng.",
    goals: [
      "Viết một câu đố quanh đúng một hiểu lầm và một ý tưởng cần nghĩ ra",
      "Dạy cơ chế không cần chữ theo 4 bước: giới thiệu, luyện, bẻ cong, kết hợp",
      "Vẽ sơ đồ phụ thuộc câu đố và thiết kế thang gợi ý",
      "Kiểm tra câu đố: đếm trạng thái, tìm đường tắt, thử với người thật"
    ],
    body: `
<h3>Câu đố là gì, và câu đố hay là gì?</h3>
<p>Câu đố (puzzle) là thử thách mà lời giải đến từ <b>hiểu ra</b>, không phải từ phản xạ nhanh hay may rủi. Khi giải xong, người chơi không cần làm lại cũng biết cách; khác hẳn một trận đánh, nơi lần sau vẫn có thể thua.</p>
<p>Một câu đố hay có ba thứ:</p>
<ol>
<li><b>Một hiểu lầm (cái “bẫy” trong đầu).</b> Người chơi bước vào với một giả định có vẻ đúng: “cái hộp này để đứng lên”, “con quái này phải tránh”. Câu đố được dựng để giả định đó dẫn vào ngõ cụt.</li>
<li><b>Một ý tưởng cần nghĩ ra (insight).</b> Khi bỏ được giả định sai, lời giải hiện ra gần như ngay. Đó là khoảnh khắc “à ra thế” (aha). Mỗi câu đố nên có <b>đúng một</b> ý tưởng chính; hai ý tưởng trong một phòng thì người chơi không biết mình bí ở đâu.</li>
<li><b>Luật rõ, không giấu.</b> Mọi thứ cần để giải đều đã được dạy và đều nhìn thấy được. Người chơi bí vì <i>cách nghĩ</i>, không phải vì thiếu thông tin.</li>
</ol>
<p>Cách thử nhanh: viết được câu “Người chơi tưởng ___, nhưng thật ra ___” không? Viết không được thì có thể đó chỉ là một việc tốn thời gian, chưa phải câu đố.</p>

<h3>Ví dụ: một phòng giải đố viết ra từng bước</h3>
<p>Game giả định: <b>“Phòng Thờ Lặng”</b>, kinh dị giải đố nhìn từ trên xuống. Người chơi cầm đèn lồng, đèn chiếu theo hướng mặt. Luật đã dạy ở các phòng trước: <b>tượng đá chỉ bước khi không bị đèn chiếu vào</b>, mỗi lần bước một ô về phía người chơi; chạm vào người chơi là quay lại đầu phòng.</p>
<pre>
# # # # # # #
# T . X . . D
# . . . . . #
# . . P . . #
# # # # # # #
T: tượng   X: bàn đạp   D: cửa   P: người chơi
</pre>
<p>Cửa D chỉ mở khi có vật nặng trên bàn đạp X.</p>
<ol>
<li>Người chơi đứng lên X: cửa mở. Bước ra: cửa đóng. Không có hòn đá hay cái hộp nào trong phòng.</li>
<li>Người chơi luôn chiếu đèn vào tượng vì sợ nó. Đây là <b>hiểu lầm</b>: “tượng là mối nguy, phải giữ nó đứng yên”.</li>
<li>Thử đi thẳng ra cửa: phải quay lưng, tượng đuổi theo, bắt được.</li>
<li><b>Ý tưởng:</b> tượng là vật nặng duy nhất trong phòng, và người chơi điều khiển được nó bằng cách quay lưng. Đứng sao cho X nằm giữa mình và tượng, quay lưng hai nhịp, tượng bước lên X. Quay lại chiếu: tượng đứng im trên bàn đạp, cửa mở. Đi lùi ra cửa mà vẫn chiếu đèn (đi lùi đã được dạy ở phòng trước).</li>
</ol>
<p>Câu kiểm tra: “Người chơi tưởng tượng là thứ phải tránh, nhưng thật ra nó là quả nặng mình dắt được.” Phòng này dùng nỗi sợ của game kinh dị làm chính cái bẫy trong đầu.</p>

<h3>Dạy luật không cần chữ: 4 bước</h3>
<table><tr><th>Bước</th><th>Người chơi gặp gì</th><th>Ví dụ trong “Phòng Thờ Lặng”</th></tr>
<tr><td>1. Giới thiệu</td><td>Cơ chế một mình, gần như không thể sai</td><td>Hành lang hẹp, một tượng; chiếu thì đứng, quay lưng thì bước</td></tr>
<tr><td>2. Luyện</td><td>Dùng cơ chế trong tình huống dễ, an toàn</td><td>Hai tượng, phải chọn chiếu cái nào khi đi qua</td></tr>
<tr><td>3. Bẻ cong</td><td>Cơ chế dùng theo cách ngược với thói quen</td><td>Phòng trên: cố ý để tượng bước</td></tr>
<tr><td>4. Kết hợp</td><td>Ghép với cơ chế đã học khác</td><td>Gương phản chiếu đèn: giữ tượng đứng ở chỗ mình không nhìn thẳng</td></tr></table>
<p>Phòng giới thiệu nên được dựng để <b>cách duy nhất đi tiếp là làm đúng</b>: người chơi học luật bằng tay, không bằng đọc. Mỗi phòng chỉ thêm một thứ mới.</p>

<h3>Sơ đồ phụ thuộc câu đố</h3>
<p>Ron Gilbert (Maniac Mansion, Monkey Island) dùng sơ đồ phụ thuộc câu đố (puzzle dependency chart): mỗi ô là một việc cần làm, mũi tên chỉ “việc này cần việc kia xong trước”. Vẽ ngược từ đích về.</p>
<table><tr><th>Việc</th><th>Cần có trước</th></tr>
<tr><td>Mở cổng hầm mộ (đích của chương)</td><td>Chìa đồng + đèn còn dầu</td></tr>
<tr><td>Chìa đồng</td><td>Giải phòng tượng và bàn đạp</td></tr>
<tr><td>Đèn còn dầu</td><td>Lấy dầu ở nhà bếp (cần đuổi con chuột bằng tiếng chuông)</td></tr>
<tr><td>Chuông</td><td>Giải câu đố gương ở tháp chuông</td></tr></table>
<p>Đọc sơ đồ để thấy: có <b>hai nhánh song song</b> (chìa và dầu), người chơi bí nhánh này thì sang nhánh kia, đỡ nản. Nếu mọi thứ nằm trên một đường thẳng thì một chỗ bí là cả game dừng lại (nút thắt cổ chai). Sơ đồ cũng lộ ra món đồ được nhặt quá sớm, rất lâu trước khi dùng.</p>

<h3>Độ khó và gợi ý</h3>
<ul>
<li><b>Đường độ khó răng cưa:</b> câu khó xong thì cho một câu dễ để thở, rồi mới khó hơn. Câu cực khó nên để <b>không bắt buộc</b>, cho người thích thử thách.</li>
<li><b>Thang gợi ý 3 bậc:</b> (1) hướng chú ý: “Để ý cái bàn đạp.” (2) nhắc luật: “Tượng bước khi không bị chiếu.” (3) gần như lời giải. Mỗi bậc mở sau một khoảng bí, người chơi tự chọn có xem không.</li>
<li><b>Chặn đoán mò:</b> Return of the Obra Dinn chỉ xác nhận số phận các thuyền viên theo từng nhóm 3 câu đúng, nên khó thắng bằng cách đoán bừa từng câu.</li>
</ul>

<h3>Hai lỗi kinh điển: dò điểm ảnh và logic trên mặt trăng</h3>
<ul>
<li><b>Dò điểm ảnh (pixel hunting):</b> lời giải nằm ở một vật nhỏ, tối, lẫn vào nền. Câu đố thành bài kiểm tra mắt. Sửa: vật dùng được phải nổi bật về hình, sáng, tiếng, hoặc có viền khi lại gần.</li>
<li><b>Logic trên mặt trăng (moon logic):</b> lời giải chỉ hợp lý trong đầu người làm. Ví dụ hay bị nhắc là câu đố làm ria mép giả bằng lông mèo trong Gabriel Knight 3. Sửa: mỗi bước phải theo luật thế giới đã dạy, và người chơi nói thành lời được vì sao nó đúng.</li>
</ul>

<h3>Lời giải duy nhất và kiểm tra</h3>
<p>Người chơi rất giỏi tìm <b>đường tắt</b> (lời giải ngoài ý muốn). Với mỗi đường tắt, chọn: chặn lại, hoặc chấp nhận vì nó cũng cần đúng ý tưởng chính. Câu đố dạng lưới có thể đếm trạng thái: lưới 3×3 có một hòn đá và người chơi (không chung ô) có tối đa 9 × 8 = 72 trạng thái, đủ nhỏ để một chương trình dò hết các nước đi (solver) liệt kê mọi lời giải. Câu đố lớn hơn thì cần nhiều người thử và ghi lại họ đã làm gì.</p>

<h3>Câu đố trong game hành động, kinh dị, và game giải đố thuần</h3>
<table><tr><th>Loại game</th><th>Câu đố để làm gì</th><th>Lưu ý</th></tr>
<tr><td>ARPG, hầm ngục Zelda</td><td>Đổi nhịp sau trận đánh; món đồ mới dùng cho cả đánh và giải</td><td>Câu đố ngắn, không chặn mạch quá lâu</td></tr>
<tr><td>Kinh dị</td><td>Bắt người chơi suy nghĩ trong lúc sợ, tăng căng thẳng</td><td>Luật phải cực rõ; sợ làm trí nhớ ngắn hơn</td></tr>
<tr><td>Giải đố thuần (The Witness, Baba Is You)</td><td>Câu đố là cả game; chiều sâu từ luật đan vào nhau</td><td>Cần nhiều câu, độ khó tăng dài hơi</td></tr>
<tr><td>Dựa trên hiểu biết (Outer Wilds)</td><td>Thứ duy nhất người chơi mang theo là điều đã biết</td><td>Phải gieo đủ manh mối ở nhiều nơi</td></tr></table>
<p>Monument Valley chọn dễ có chủ đích: câu đố là cách để ngắm và chạm vào hình khối không thể có, không để làm khó.</p>

<h3>Mổ xẻ: Portal (2007)</h3>
<ul>
<li><b>Dạy từng bước:</b> các phòng thử nghiệm đầu chỉ cho một cổng, rồi hai cổng, rồi vật nặng và bàn đạp; mỗi phòng thêm đúng một thứ.</li>
<li><b>Hiểu lầm chính:</b> người chơi nghĩ cổng chỉ để đi tới chỗ khác. Ý tưởng lớn: vật đi vào cổng giữ nguyên tốc độ, nên rơi từ cao vào cổng dưới đất sẽ bắn vọt ra cổng trên tường.</li>
<li><b>Bẻ cong rồi kết hợp:</b> sau khi biết “bay”, các phòng sau đòi đặt cổng giữa lúc đang bay.</li>
<li><b>Bài học nghề:</b> một cơ chế đủ giàu có thể nuôi cả game, nếu xếp đúng thứ tự từ dễ hiểu tới bất ngờ.</li>
</ul>
<div class="deep">
<h3>Vì sao người chơi thích bị bí: góc nhìn tâm lý</h3>
<p><b>Dính vào công dụng quen.</b> Trong thí nghiệm cây nến của Duncker (1945), người ta phải gắn nến lên tường bằng một hộp đinh. Nhiều người bí vì chỉ thấy cái hộp là đồ đựng đinh, không thấy nó có thể làm giá đỡ. Hiện tượng này gọi là dính vào công dụng quen (functional fixedness). Câu đố hay khai thác đúng điều đó: cái hộp, con tượng, cánh cổng có một công dụng “hiển nhiên” che mất công dụng thứ hai.</p>
<p><b>Đổi cách nhìn bài toán.</b> Ohlsson (1992) giải thích khoảnh khắc “à ra thế” là lúc người ta <i>đổi cách hình dung bài toán</i> (restructuring): nới lỏng một ràng buộc tự đặt ra, hoặc gom các phần lại theo cách mới. Vì vậy người thiết kế nên biết chính xác ràng buộc nào người chơi sẽ tự đặt ra, và để thế giới khẽ đẩy họ nới nó.</p>
<p><b>Lời giải đến đột ngột.</b> Metcalfe và Wiebe (1987) thấy với bài toán cần ý tưởng, người giải thường không cảm thấy mình “đang gần” cho tới ngay trước lúc giải ra. Nghĩa là người chơi đang bí không biết mình còn bao xa, nên thang gợi ý quan trọng hơn ta tưởng.</p>
<p><b>Quen tay thành mù.</b> Luchins (1942) cho người ta giải nhiều bài đong nước bằng cùng một cách dài; tới bài có cách ngắn hơn, đa số vẫn dùng cách cũ (hiệu ứng Einstellung). Đây là cơ sở của bước “bẻ cong”: sau vài phòng cùng một kiểu giải, đổi luật ngầm để người chơi phải tỉnh lại.</p>
<p><b>Nghỉ rồi quay lại.</b> Wallas (1926) mô tả sáng tạo qua các giai đoạn chuẩn bị, ủ, loé sáng, kiểm lại. Cùng với hiệu ứng Zeigarnik (việc dở dang được nhớ rõ hơn), điều này giải thích vì sao để người chơi rời một câu đố rồi quay lại (nhờ có nhánh song song) thường giúp họ tự giải.</p>
<p><b>Dòng chảy.</b> Csikszentmihalyi (1990) mô tả trạng thái say mê khi thử thách vừa sức. Với câu đố, “vừa sức” nghĩa là bí đủ lâu để lời giải có giá trị, không lâu tới mức bỏ cuộc.</p>
<h3>Đánh đổi</h3>
<ul>
<li><b>Gợi ý và cảm giác tự giải:</b> gợi ý càng sớm càng ít người bỏ, nhưng càng ít “à ra thế”. Để người chơi tự xin gợi ý.</li>
<li><b>Tự do và kiểm soát:</b> nhiều cách giải làm người chơi thấy mình thông minh, nhưng khó kiểm tra hết và dễ lộ đường tắt.</li>
<li><b>Căng thẳng và suy nghĩ:</b> trong game kinh dị, đe doạ làm câu đố hồi hộp hơn nhưng cũng làm người chơi nghĩ kém đi; câu đố dưới áp lực nên dễ hơn.</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình làm một chuỗi câu đố</h3>
<ol>
<li><b>Liệt kê luật của cơ chế</b> rồi viết danh sách ý tưởng: mỗi dòng là một “người chơi tưởng ___, nhưng thật ra ___”. Ý tưởng nào chỉ là biến thể của ý tưởng khác thì gộp hoặc bỏ.</li>
<li><b>Xếp theo 4 bước</b> giới thiệu, luyện, bẻ cong, kết hợp; vẽ sơ đồ phụ thuộc cho cả chương.</li>
<li><b>Dựng trên giấy hoặc bản thô</b> (khối xám, không cần hình đẹp) và tự giải. Ghi lời giải dự kiến cho từng phòng.</li>
<li><b>Tìm đường tắt:</b> câu đố lưới thì đếm trạng thái và cho chương trình dò hết; câu đố lớn thì để người khác cố tình phá.</li>
<li><b>Thử im lặng:</b> người thử chơi, người làm chỉ quan sát, không nhắc. Ghi thời gian giải, chỗ người chơi nhìn, câu họ nói to, lúc họ định bỏ.</li>
<li><b>Sửa rồi thử với người mới:</b> người đã giải một lần thì không còn dùng được cho câu đó.</li>
</ol>
<h3>Ví dụ đọc số liệu thử nghiệm</h3>
<table><tr><th>Phòng</th><th>Giải được / số người</th><th>Thời gian giữa (phút)</th><th>Dùng gợi ý</th><th>Kết luận</th></tr>
<tr><td>1. Giới thiệu</td><td>8 / 8</td><td>0,5</td><td>0</td><td>Đạt</td></tr>
<tr><td>3. Bẻ cong</td><td>6 / 8</td><td>7</td><td>3</td><td>Đạt, nhưng gợi ý bậc 1 chưa đủ rõ</td></tr>
<tr><td>4. Kết hợp</td><td>3 / 8</td><td>15</td><td>6</td><td>Quá khó cho vị trí này: tách thành 2 phòng</td></tr></table>
<p>Số trên là số minh hoạ: 6/8 = 75% giải được; 3/8 ≈ 38% là dấu hiệu câu đố đang hỏi hai ý tưởng cùng lúc.</p>
<h3>Câu hỏi khi duyệt một câu đố</h3>
<ul><li>Hiểu lầm là gì, ý tưởng là gì? Có đúng một ý tưởng không?</li><li>Mọi luật cần dùng đã được dạy trước chưa?</li><li>Vật cần dùng có nổi bật, nhìn thấy được không?</li><li>Có đường tắt nào? Đã chặn hay chấp nhận có lý do?</li><li>Bí ở đây thì người chơi còn việc khác để làm không?</li></ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Hai ý tưởng mới trong một phòng.</li><li>Dạy luật bằng bảng chữ thay vì bằng phòng giới thiệu.</li><li>Dò điểm ảnh, logic trên mặt trăng.</li><li>Chuỗi câu đố một đường thẳng, không có nhánh song song.</li><li>Người làm tự thử câu đố của mình rồi kết luận “dễ mà”.</li></ul>
</div>
<p class="muted small">Game tham khảo: Portal, The Witness, Baba Is You, Stephen's Sausage Roll, Return of the Obra Dinn, Monument Valley, hầm ngục Zelda, Inscryption, Outer Wilds.</p>`,
    takeaways: [
      "Câu đố hay xoay quanh một hiểu lầm và đúng một ý tưởng cần nghĩ ra",
      "Dạy luật không cần chữ: giới thiệu, luyện, bẻ cong, kết hợp",
      "Sơ đồ phụ thuộc giúp có nhánh song song và tránh nút thắt",
      "Kiểm tra bằng đếm trạng thái, tìm đường tắt và thử im lặng với người mới"
    ],
    exercise: "Chọn một cơ chế đơn giản (hộp, công tắc, đèn, gương...). Viết 4 phòng theo 4 bước giới thiệu, luyện, bẻ cong, kết hợp; mỗi phòng ghi một câu “Người chơi tưởng ___, nhưng thật ra ___”. Vẽ sơ đồ phụ thuộc cho cả 4 phòng, viết thang gợi ý 3 bậc cho phòng khó nhất, rồi đưa bản giấy cho một người giải thử mà không nhắc.",
    quiz: [
      { q: "Trong một câu đố tốt, khoảnh khắc “à ra thế” thường đến từ đâu?", o: ["Thử đủ mọi tổ hợp tới khi trúng", "Bỏ một giả định sai về luật", "Thấy món đồ giấu ở góc thật tối", "Bấm đúng nút trước khi hết giờ"], a: 1, e: "Câu đố hay dựng sẵn một hiểu lầm; lời giải hiện ra khi người chơi tự bỏ được giả định sai đó." },
      { q: "Một câu đố có 4 công tắc, mỗi cái bật hoặc tắt độc lập. Có bao nhiêu trạng thái?", o: ["8 trạng thái, vì 4 nhân 2", "4 trạng thái, mỗi công tắc một", "10, vì cộng 4 + 3 + 2 + 1", "16, vì 2 mũ 4 bằng 16"], a: 3, e: "Mỗi công tắc có 2 khả năng và độc lập với nhau: 2 × 2 × 2 × 2 = 16." },
      { q: "Sơ đồ phụ thuộc câu đố (Ron Gilbert) dùng để làm gì?", o: ["Tính số giờ vẽ từng căn phòng", "Ghi lời thoại cho từng nhân vật", "Thấy việc nào phải xong trước", "Xếp hạng độ khó theo bình chọn"], a: 2, e: "Sơ đồ cho thấy thứ tự bắt buộc, nhánh song song và nút thắt cổ chai của chuỗi câu đố." },
      { q: "Bậc đầu tiên của thang gợi ý nên làm gì?", o: ["Hướng chú ý về chỗ cần nhìn", "Cho xem toàn bộ lời giải ngay", "Hạ độ khó xuống mức dễ nhất", "Cho bỏ qua câu đố đi tiếp luôn"], a: 0, e: "Bậc đầu chỉ nên hướng sự chú ý, để người chơi vẫn tự có khoảnh khắc “à ra thế”." },
      { q: "Trong thí nghiệm cây nến của Duncker (1945), điều gì làm nhiều người bí?", o: ["Không đủ thời gian thử hết cách", "Thiếu dụng cụ để làm cho xong", "Chỉ thấy hộp là đồ đựng đinh", "Đề bài viết quá dài, khó hiểu"], a: 2, e: "Dính vào công dụng quen: cái hộp “là đồ đựng” che mất khả năng nó làm giá đỡ nến." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g8 = {
    ex: { title: "Chuỗi 4 phòng của “Phòng Thờ Lặng”", html: `
<p><b>Cơ chế:</b> tượng đá chỉ bước khi không bị đèn chiếu, mỗi lần một ô về phía người chơi.</p>
<ul>
<li><b>Phòng 1, giới thiệu:</b> hành lang hẹp, một tượng. Người chơi tưởng tượng đứng yên như đồ trang trí, nhưng thật ra nó bước khi bị quay lưng.</li>
<li><b>Phòng 2, luyện:</b> hai tượng hai bên lối đi. Người chơi tưởng phải chạy nhanh, nhưng thật ra chỉ cần chọn chiếu đúng tượng gần hơn.</li>
<li><b>Phòng 3, bẻ cong:</b> bàn đạp giữ cửa. Người chơi tưởng tượng là thứ phải tránh, nhưng thật ra nó là vật nặng mình dắt được.</li>
<li><b>Phòng 4, kết hợp:</b> thêm gương. Người chơi tưởng phải nhìn thẳng vào tượng, nhưng thật ra ánh đèn phản qua gương cũng giữ được nó.</li>
</ul>
<p><b>Sơ đồ:</b> Phòng 1 → Phòng 2 → (Phòng 3 và phòng gương tập dượt, song song) → Phòng 4.</p>
<p><b>Gợi ý cho phòng 3:</b> (1) “Cái bàn đạp cần một thứ nặng.” (2) “Tượng bước khi bạn quay lưng.” (3) “Để bàn đạp nằm giữa bạn và tượng.”</p>` },
    steps: [
      "Chọn một cơ chế đơn giản và viết ra luật của nó trong 1–2 câu",
      "Viết 4 phòng theo 4 bước, mỗi phòng một câu “Người chơi tưởng ___, nhưng thật ra ___”",
      "Vẽ sơ đồ phụ thuộc: phòng nào cần xong trước phòng nào, có nhánh song song không",
      "Viết thang gợi ý 3 bậc cho phòng khó nhất",
      "Đưa bản giấy cho một người giải thử, không nhắc, ghi lại họ bí ở đâu"
    ],
    fields: [
      ["Cơ chế và luật của nó", "Ví dụ: hộp nặng giữ bàn đạp, đèn làm tượng đứng yên...", 3],
      ["4 phòng: người chơi tưởng ___, nhưng thật ra ___", "Phòng 1 giới thiệu, phòng 2 luyện, phòng 3 bẻ cong, phòng 4 kết hợp", 6],
      ["Sơ đồ phụ thuộc", "Phòng nào cần phòng nào; nhánh song song nằm đâu", 3],
      ["Thang gợi ý 3 bậc và kết quả người giải thử", "Bậc 1 hướng chú ý, bậc 2 nhắc luật, bậc 3 gần lời giải", 4]
    ],
    check: [
      "Mỗi phòng có đúng một ý tưởng mới",
      "Phòng giới thiệu chỉ đi tiếp được khi làm đúng luật",
      "Mọi luật dùng trong phòng 3 và 4 đã được dạy trước",
      "Có ít nhất một nhánh song song hoặc một việc khác để làm khi bí",
      "Gợi ý đi từ hướng chú ý tới gần lời giải, không lộ hết ở bậc 1",
      "Đã thử với ít nhất một người chưa biết lời giải"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g8 = {
    ctx: "Bản nháp chương giải đố của một game kinh dị nhìn từ trên xuống, đặt trong một bệnh viện bỏ hoang. (1) Chìa khoá phòng mổ là một chấm nhỏ 4 điểm ảnh nằm trong góc tối. (2) Muốn mở két, người chơi phải trộn tóc búp bê với mực in để làm giả vân tay; không có manh mối nào nói tới việc này. (3) Phòng đầu tiên dạy cùng lúc 3 cơ chế mới: gương, đèn và tượng. (4) Không có gợi ý nào. (5) Người thử phát hiện có thể đẩy một cái thùng chặn cửa và bỏ qua cả câu đố. (6) Có một câu đố đẩy đá trên lưới 3×3 chưa ai kiểm tra hết lời giải.",
    qs: [
      { q: "Chìa khoá là một chấm 4 điểm ảnh trong góc tối. Đây là lỗi gì?", o: ["Câu đố có hai ý tưởng cùng lúc", "Luật chưa được dạy từ phòng trước", "Dò điểm ảnh: giải nhờ mắt tinh", "Đường độ khó tăng quá chậm rãi"], a: 2, e: "Lời giải phụ thuộc vào việc nhìn thấy một vật nhỏ, không phụ thuộc vào cách nghĩ. Sửa: cho chìa nổi bật về hình, ánh sáng hoặc âm thanh." },
      { q: "Trộn tóc búp bê với mực để làm giả vân tay, không có manh mối. Vấn đề là gì?", o: ["Logic mặt trăng, thiếu luật nền", "Câu đố này quá dễ với người chơi", "Thiếu nhạc nền khi mở được két", "Két đặt quá xa chỗ để cái chìa"], a: 0, e: "Chuỗi suy luận chỉ hợp lý trong đầu người làm. Mỗi bước phải theo một luật đã dạy, và người chơi nói được vì sao nó đúng." },
      { q: "Phòng đầu tiên dạy cùng lúc gương, đèn và tượng. Nên sửa thế nào?", o: ["Thêm bảng chữ giải thích cả ba", "Cho cả ba vào một video ngắn", "Bỏ bớt hai cơ chế khỏi cả game", "Mỗi phòng dạy một cơ chế mới"], a: 3, e: "Mỗi phòng chỉ thêm một thứ mới; khi người chơi đã nắm từng cơ chế mới đến phòng kết hợp." },
      { q: "Chương không có gợi ý nào. Cách thêm gợi ý tốt nhất là gì?", o: ["Hiện lời giải sau 30 giây bí", "Gợi ý 3 bậc, tự chọn khi xem", "Cho bỏ qua mọi câu đố miễn phí", "Thêm trang hướng dẫn ở menu"], a: 1, e: "Đi từ hướng chú ý, nhắc luật rồi mới tới gần lời giải; người chơi tự quyết lúc nào xem, nên vẫn giữ được cảm giác tự giải." },
      { q: "Người thử đẩy thùng chặn cửa và bỏ qua cả câu đố. Nên làm gì?", o: ["Kệ nó, ít người phát hiện ra", "Xoá luôn câu đố khỏi chương này", "Chặn lại, hoặc nhận làm lời giải", "Phạt người chơi khi dùng đường tắt"], a: 2, e: "Đường tắt cần một quyết định rõ: chặn nếu nó bỏ qua ý tưởng chính, chấp nhận nếu nó cũng cần đúng ý tưởng đó." },
      { q: "Lưới 3×3, một hòn đá và người chơi, không đứng chung ô. Có tối đa bao nhiêu trạng thái?", o: ["81, vì 9 ô nhân với 9 ô", "72, vì 9 ô nhân 8 ô", "18, vì 9 ô cộng với 9 ô", "17, vì 9 ô cộng thêm 8 ô"], a: 1, e: "Đá có 9 chỗ, người chơi còn 8 chỗ: 9 × 8 = 72. Số nhỏ như vậy thì chương trình dò hết được mọi lời giải và đường tắt." }
    ]
  };

  G.references = G.references || {};
  G.references.g8 = {
    play: ["Portal (dạy một cơ chế qua từng phòng thử nghiệm)", "The Witness (luật học không cần chữ)", "Baba Is You (luật chính là vật để đẩy)", "Return of the Obra Dinn (suy luận, xác nhận theo nhóm 3)", "Outer Wilds (tiến lên bằng hiểu biết)", "Hầm ngục trong các game Zelda (món đồ dùng cho cả đánh và giải)"],
    read: ["Puzzle Dependency Charts – Ron Gilbert (bài trên blog Grumpy Gamer)", "The Art of Game Design – Jesse Schell (phần về câu đố)", "A Theory of Fun for Game Design – Raph Koster (học là niềm vui)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      duncker45: { t: "On problem-solving (Psychological Monographs, 58)", by: "Karl Duncker", y: 1945 },
      ohlsson92: { t: "Information-processing explanations of insight and related phenomena (Advances in the Psychology of Thinking)", by: "Stellan Ohlsson", y: 1992 },
      metcalfe87: { t: "Intuition in insight and noninsight problem solving (Memory & Cognition)", by: "Janet Metcalfe, David Wiebe", y: 1987 },
      luchins42: { t: "Mechanization in problem solving: The effect of Einstellung (Psychological Monographs)", by: "Abraham Luchins", y: 1942 },
      wallas26: { t: "The Art of Thought", by: "Graham Wallas", y: 1926 },
      gilbertCharts: { t: "Puzzle Dependency Charts (blog Grumpy Gamer)", by: "Ron Gilbert", y: 2014 }
    });
    I.g8 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.duncker45, S.ohlsson92, S.metcalfe87, S.luchins42, S.wallas26, S.zeigarnik, S.flow, S.gilbertCharts, S.schell, S.koster].filter(Boolean) };
  }
})();
