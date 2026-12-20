// Đọc dữ liệu cho designer (phần B), đưa vào lộ trình chính giai đoạn 4, bắt buộc cho mọi chuyên ngành:
// da3 (thử nghiệm A/B và kết luận cho đúng) và xh1 (người chơi thời video ngắn: đọc xu hướng cho đúng).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp trước data/quiz-fix.js.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  const add = (l) => { if (!G.lessons.some((x) => x.id === l.id)) G.lessons.push(l); };

  // ───────────────────────── da3 ─────────────────────────
  add({
    id: "da3", tier: 4, core: true, time: "50 phút",
    title: "Thử nghiệm A/B và kết luận cho đúng",
    summary: "Thử nghiệm A/B là cách chắc nhất để biết một thay đổi có thật sự làm game tốt hơn hay không, nhưng cũng là cách dễ tự lừa mình nhất nếu làm ẩu. Bài này dạy designer đặt giả thuyết trước, chia người chơi ngẫu nhiên, ước lượng cần bao nhiêu người, hiểu đúng chữ “có ý nghĩa thống kê”, tránh bốn cái bẫy hay gặp và biết khi nào nên dùng chơi thử thay cho A/B.",
    goals: [
      "Viết giả thuyết, chỉ số chính và chỉ số bảo vệ trước khi chạy thử nghiệm",
      "Ước lượng thô số người chơi cần cho mỗi nhóm và số ngày cần chạy",
      "Giải thích “có ý nghĩa thống kê” bằng lời thường và nói được nó không có nghĩa gì",
      "Nhận ra lúc A/B là công cụ sai và chọn cách khác, như chơi thử có quan sát"
    ],
    body: `
<h3>Hiện tượng: “bản mới tốt hơn hẳn” sau một tuần</h3>
<p>Một đội sửa phần hướng dẫn đầu game. Tuần sau, tỉ lệ người chơi mới qua chương 1 tăng từ 40% lên 45%. Nhưng cùng tuần đó có chiến dịch quảng cáo mới và kỳ nghỉ lễ. Con số tăng vì hướng dẫn, vì quảng cáo, vì kỳ nghỉ, hay vì may? So “trước và sau” không trả lời được.</p>
<p><b>Thử nghiệm A/B</b> (A/B test, giới nghiên cứu gọi là thử nghiệm có đối chứng trực tuyến, online controlled experiment) giải quyết đúng chuyện này: cho hai nhóm người chơi chơi cùng lúc, giống hệt nhau, chỉ khác đúng một thứ. Nếu hai nhóm khác nhau rõ, thứ duy nhất khác kia là nguyên nhân đáng tin nhất.</p>

<h3>Ba thành phần: giả thuyết, hai nhóm, chia ngẫu nhiên</h3>
<ul>
<li><b>Giả thuyết viết trước.</b> Theo mẫu: “Nếu ta [thay đổi], thì [chỉ số] sẽ [tăng/giảm khoảng bao nhiêu], vì [lý do về người chơi]”. Phần “vì” buộc bạn nghĩ như designer. Không có giả thuyết, bạn sẽ chọn con số đẹp nhất sau khi xem.</li>
<li><b>Nhóm đối chứng và nhóm thử.</b> Nhóm đối chứng (control, nhóm A) chơi bản hiện tại. Nhóm thử (variant, nhóm B) chơi bản có thay đổi. Hai nhóm chạy cùng thời gian, nên kỳ nghỉ hay quảng cáo ảnh hưởng cả hai như nhau.</li>
<li><b>Chia ngẫu nhiên.</b> Máy chủ tung đồng xu cho từng người chơi mới để xếp vào A hoặc B. Không để người chơi tự chọn: nếu người chọn bản mới là người hăng hái hơn, bạn đang so hai kiểu người chứ không phải hai thiết kế.</li>
</ul>
<p>Chốt trước hai loại chỉ số: <b>chỉ số chính</b> (một con số quyết định thắng thua, như tỉ lệ qua chương 1) và <b>chỉ số bảo vệ</b> (guardrail metric: thứ không được xấu đi, như tỉ lệ quay lại ngày 7, lỗi văng game).</p>

<h3>Vì sao cần đủ người: trực giác trước, công thức sau</h3>
<p>Tung đồng xu 10 lần ra 7 mặt ngửa là thường; tung 1.000 lần ra 700 thì đồng xu gần như chắc bị lệch. Với ít người, hai nhóm giống hệt nhau vẫn chênh vài điểm chỉ do may. Khoảng “nhiễu do may” này gọi là <b>sai số chuẩn</b> (standard error). Với tỉ lệ, cách tính chỉ cần bảng tính:</p>
<p>Sai số chuẩn của chênh lệch = căn( p<sub>A</sub>(1 − p<sub>A</sub>) / n<sub>A</sub> + p<sub>B</sub>(1 − p<sub>B</sub>) / n<sub>B</sub> ), với p là tỉ lệ, n là số người mỗi nhóm.</p>
<p><b>Ví dụ:</b> bạn hy vọng tỉ lệ qua chương 1 tăng từ 40% lên 43%. Nếu mỗi nhóm chỉ có 500 người: căn(0,40 × 0,60 / 500 + 0,43 × 0,57 / 500) ≈ 0,031, tức khoảng 3,1 điểm phần trăm. Chênh lệch bạn mong (3 điểm) chỉ bằng chừng một lần nhiễu. Không phân biệt được tác dụng thật với may rủi.</p>
<p><b>Ước lượng cần bao nhiêu người.</b> Sách của Kohavi, Tang và Xu (2020) đưa ra một quy tắc nhanh: số người mỗi nhóm ≈ 16 × p(1 − p) / d², với d là mức chênh nhỏ nhất bạn muốn phát hiện. Ở đây p ≈ 0,415 (giữa 40% và 43%), d = 0,03: 16 × 0,415 × 0,585 / 0,0009 ≈ 4.300 người mỗi nhóm. Đây là con số <b>gần đúng</b>, ứng với quy ước thường dùng (mức 5% và khả năng phát hiện khoảng 80%); công cụ tính cỡ mẫu sẽ cho số hơi khác (khoảng 4.200), nhưng cùng cỡ. Điều cần nhớ: muốn phát hiện chênh lệch nhỏ gấp đôi thì cần số người gấp bốn.</p>

<h3>“Có ý nghĩa thống kê” nghĩa là gì, và không nghĩa là gì</h3>
<p>Nói bằng lời thường: <b>nếu hai bản thật ra như nhau, thì một khoảng chênh lớn cỡ này hiếm khi xuất hiện chỉ do may</b> (thường lấy ngưỡng dưới 5% số lần). Cách đọc nhanh: lấy chênh lệch chia sai số chuẩn; nếu được khoảng 2 trở lên thì thường được gọi là có ý nghĩa ở mức 5%.</p>
<p>Nó <b>không</b> có nghĩa là:</p>
<ul>
<li>“Chắc 95% bản B tốt hơn.” Con số 5% nói về dữ liệu khi giả định không có khác biệt, không phải xác suất giả thuyết của bạn đúng.</li>
<li>“Khác biệt lớn và quan trọng.” Với hàng triệu người, chênh 0,1 điểm cũng có ý nghĩa thống kê nhưng có thể chẳng đáng công làm.</li>
<li>“Đúng cho mọi nhóm người chơi.” Kết quả là trung bình; nhóm nhỏ bên trong có thể khác.</li>
<li>“Không có ý nghĩa thì hai bản như nhau.” Có thể chỉ là chưa đủ người để thấy.</li>
</ul>
<p>Vì vậy hãy báo cáo kèm <b>khoảng tin cậy</b> (confidence interval): chênh lệch ± khoảng 2 lần sai số chuẩn. “B hơn A từ 0,9 đến 5,1 điểm” nói nhiều hơn hẳn câu “B thắng”.</p>

<div class="case"><b>Case study: tiêu đề quảng cáo của Bing</b><p>Kohavi và Thomke (Harvard Business Review, 2017) và sách của Kohavi, Tang, Xu kể lại: năm 2012, một nhân viên Bing đề xuất làm dài dòng tiêu đề quảng cáo bằng cách ghép thêm chữ từ dòng bên dưới. Ý tưởng bị xếp xó nhiều tháng vì không ai thấy nó quan trọng. Khi cuối cùng được thử A/B, doanh thu tăng cao bất thường tới mức hệ thống bật cảnh báo “tốt quá khó tin”. Đội kiểm tra lỗi, không thấy lỗi, rồi lặp lại thử nghiệm nhiều lần. Kết quả giữ nguyên: doanh thu tăng khoảng 12%, theo sách là hơn 100 triệu USD mỗi năm chỉ riêng ở Mỹ, mà không làm xấu các chỉ số trải nghiệm chính. Bài học: trực giác về giá trị ý tưởng thường sai; kết quả quá đẹp phải bị nghi ngờ trước; có chỉ số bảo vệ mới dám tin con số chính.</p></div>

<h3>Bốn cái bẫy làm sai kết luận</h3>
<ol>
<li><b>Nhìn trộm và dừng sớm</b> (peeking). Mở bảng số mỗi ngày và dừng ngay khi B dẫn là cách chắc chắn nhất để “thắng” giả. Kết quả dao động lên xuống; nếu bạn dừng ở lúc nó đẹp, bạn đang chọn đúng lúc may. Chốt trước số người và số ngày, rồi chỉ kết luận khi đủ.</li>
<li><b>Hiệu ứng mới lạ</b> (novelty effect). Người chơi cũ bấm nút mới vì tò mò, rồi chán; tuần đầu B tăng, tuần ba về như cũ. Chạy trọn một hoặc hai tuần và xem riêng người chơi mới.</li>
<li><b>Thử quá nhiều thứ cùng lúc</b> (multiple comparisons, so sánh nhiều lần). Nếu bạn so 20 chỉ số hay 20 nhóm nhỏ, mỗi cái có 5% khả năng “có ý nghĩa” do may, thì khả năng có ít nhất một cái “thắng” giả là 1 − 0,95<sup>20</sup> ≈ 64%. Chọn một chỉ số chính từ trước; các phát hiện ở nhóm nhỏ chỉ là gợi ý cho thử nghiệm sau.</li>
<li><b>Nhầm tương quan với nhân quả.</b> “Người vào bang hội chơi lâu gấp ba” không có nghĩa là bắt mọi người vào bang hội sẽ giữ được họ; có thể người vốn mê game mới chịu vào bang hội. Dữ liệu quan sát chỉ gợi ý; chỉ thử nghiệm có chia ngẫu nhiên mới tách được nguyên nhân.</li>
</ol>

<h3>Khi nào A/B là công cụ sai</h3>
<ul>
<li><b>Game nhỏ, ít người chơi.</b> Với 300 người chơi mới mỗi tuần, cần nhiều tháng mới đủ 8.600 người như ví dụ trên; 8 buổi chơi thử có quan sát cho bạn nhiều hơn.</li>
<li><b>Cảm giác cốt lõi.</b> Độ khựng khi chém trúng, đường nhảy, độ trễ nút bấm: con số trung bình không nói người chơi thấy “đã” hay không. Hãy chơi thử và xem mặt người chơi (xem bài “Game feel: cảm giác tay và độ 'đã'”).</li>
<li><b>Quyết định tầm nhìn.</b> A/B tối ưu cái đã có, không tìm ra hướng mới.</li>
<li><b>Hai nhóm ảnh hưởng nhau.</b> Trong game nhiều người chơi, đổi giá chợ của nhóm B sẽ lan sang nhóm A qua mua bán.</li>
<li><b>Thay đổi có thể gây hại</b> cho người chơi thật.</li>
</ul>
<p>Tốt nhất là ghép hai loại bằng chứng: <b>con số cho biết chuyện gì xảy ra, quan sát cho biết vì sao</b>. B thắng thì xem vài người chơi B để hiểu lý do; B thua thì phỏng vấn để biết họ vướng đâu. Bài “Playtest có phương pháp và đọc dữ liệu” và “Đọc người chơi: cảm xúc, hành vi và lời nói” là nửa còn lại của bài này.</p>

<div class="deep">
<h3>Vì sao não ta dễ tự lừa với con số: góc nhìn chiều sâu</h3>
<p><b>Thấy quy luật trong nhiễu.</b> Não người tìm quy luật cả ở nơi không có: biểu đồ đi lên ba ngày liền trông như xu hướng, dù chỉ là dao động ngẫu nhiên. Sai số chuẩn cho biết dao động bình thường lớn cỡ nào.</p>
<p><b>Lùi về mức trung bình</b> (regression to the mean). Bạn sửa màn có tỉ lệ bỏ cao nhất tuần trước, tuần sau nó tốt lên: một phần do sửa, một phần vì tuần trước nó xấu bất thường. Không có nhóm đối chứng, mọi thay đổi đều trông như có tác dụng.</p>
<p><b>Luật Twyman.</b> Sách của Kohavi và cộng sự nhắc một câu quen thuộc trong giới phân tích: con số trông thú vị hay khác thường thì thường là sai. Kết quả quá tốt cần được kiểm lỗi ghi dữ liệu, lỗi chia nhóm và lỗi đếm trước khi tin.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Dữ liệu sẽ tự nói.”</b> Không có câu hỏi đặt trước, dữ liệu trả lời bất cứ điều gì bạn muốn nghe.</li>
<li><b>“A/B làm designer thừa.”</b> A/B chỉ chọn giữa các phương án designer nghĩ ra.</li>
<li><b>“Không có ý nghĩa thống kê là thất bại.”</b> Biết một thay đổi không đáng làm cũng có giá trị.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Nhanh hay chắc:</b> chạy ngắn thì quyết sớm nhưng dễ dính hiệu ứng mới lạ; chạy dài thì chắc hơn nhưng giữ nửa người chơi ở bản có thể kém hơn.</li>
<li><b>Chênh nhỏ hay chênh lớn:</b> thử thay đổi táo bạo thì cần ít người để thấy khác biệt; thử tinh chỉnh nhỏ thì cần rất nhiều người.</li>
</ul>
<h3>Đạo đức khi thử nghiệm trên người chơi</h3>
<p>Thử nghiệm A/B là thử trên người thật. Không thử thứ bạn không dám công khai: giá khác nhau cho người dễ bị tổn thương, đồng hồ đếm ngược giả. Luôn có chỉ số bảo vệ về lợi ích lâu dài của người chơi, không chỉ doanh thu. Bài “Đạo đức khi dùng tâm lý: thuyết phục hay thao túng” có một ví dụ A/B mà bản thắng tuần đầu lại thua sau một tháng.</p>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: một thử nghiệm A/B từ đầu đến cuối</h3>
<ol>
<li><b>Viết giả thuyết</b> theo mẫu “nếu… thì… vì…”, kèm mức chênh nhỏ nhất đáng làm.</li>
<li><b>Chọn một chỉ số chính và hai tới ba chỉ số bảo vệ</b>, ghi ngưỡng chấp nhận cho từng chỉ số bảo vệ.</li>
<li><b>Ước lượng cỡ mẫu</b> bằng quy tắc 16 × p(1 − p) / d², rồi chia cho số người mới mỗi ngày; làm tròn lên trọn tuần.</li>
<li><b>Kiểm tra chia nhóm:</b> chạy một ngày đầu, xem hai nhóm có số người gần bằng nhau không. Lệch nhiều là có lỗi chia nhóm.</li>
<li><b>Không nhìn trộm để quyết định.</b> Chỉ được xem để phát hiện lỗi nghiêm trọng.</li>
<li><b>Đọc kết quả</b> bằng chênh lệch, sai số chuẩn và khoảng tin cậy; xem chỉ số bảo vệ.</li>
<li><b>Xem vài người chơi mỗi nhóm</b> để hiểu vì sao.</li>
<li><b>Ghi quyết định</b> vào nhật ký thử nghiệm, kể cả khi không có kết quả.</li>
</ol>
<h3>Ví dụ làm mẫu: “Đèo Gió Bấc”</h3>
<p>Game giả định: hành động nhập vai trên PC và điện thoại, khoảng 630 người chơi mới mỗi ngày. Nhiều người bỏ ở trùm đầu tiên vì chưa biết né. Giả thuyết: “Nếu thêm một trận luyện né ngắn, an toàn ngay trước trùm đầu, thì tỉ lệ qua chương 1 tăng từ 40% lên ít nhất 43%, vì người chơi tới trùm đã biết né”. Chỉ số bảo vệ: tỉ lệ quay lại ngày 7 không giảm quá 1 điểm; thời gian tới trùm không tăng quá 1 phút.</p>
<p>Cỡ mẫu: khoảng 4.300 người mỗi nhóm, tức khoảng 8.600 người, chia cho 630 người mỗi ngày ≈ 13,7 ngày. Đội chạy tròn 14 ngày (hai tuần đủ), được khoảng 8.800 người.</p>
<table><tr><th>Chỉ số</th><th>A: bản cũ</th><th>B: có trận luyện né</th></tr>
<tr><td>Số người</td><td>4.400</td><td>4.400</td></tr>
<tr><td>Qua chương 1</td><td>1.760 (40,0%)</td><td>1.892 (43,0%)</td></tr>
<tr><td>Quay lại ngày 7</td><td>792 (18,0%)</td><td>774 (17,6%)</td></tr>
<tr><td>Thời gian tới trùm đầu</td><td>9 phút</td><td>9 phút 40 giây</td></tr></table>
<h3>Mổ xẻ</h3>
<ul>
<li><b>Sai số chuẩn:</b> căn(0,40 × 0,60 / 4.400 + 0,43 × 0,57 / 4.400) = căn(0,000110) ≈ 0,0105, tức 1,05 điểm.</li>
<li><b>Chênh lệch chia sai số:</b> 3,0 / 1,05 ≈ 2,9, lớn hơn 2: có ý nghĩa ở mức 5%. Khoảng tin cậy: 3,0 ± 1,96 × 1,05 ≈ từ 0,9 đến 5,1 điểm.</li>
<li><b>Chỉ số bảo vệ:</b> ngày 7 giảm 0,4 điểm, trong ngưỡng 1 điểm; thời gian tăng 40 giây, trong ngưỡng 1 phút.</li>
<li><b>Bẫy đã tránh:</b> ngày thứ hai, mỗi nhóm mới khoảng 630 người, B dẫn 46% so với 40% và trông “có ý nghĩa” (6 / 2,8 ≈ 2,2). Nếu dừng lúc đó, đội sẽ báo cáo mức tăng gấp đôi sự thật.</li>
<li><b>Bẫy thứ hai:</b> một người tách 12 nhóm nhỏ và thấy B tăng 9 điểm ở người chơi máy tính bảng. Với 12 lần so, khả năng có ít nhất một kết quả giả là 1 − 0,95<sup>12</sup> ≈ 46%. Ghi làm gợi ý, không kết luận.</li>
<li><b>Quyết định:</b> giữ bản B. Xem lại 6 đoạn ghi hình người chơi B để chắc họ thật sự né ở trùm.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Chạy thử nghiệm mà không viết giả thuyết trước</li><li>Dừng ngay khi bản B dẫn trước</li><li>Báo “B thắng” mà không có khoảng tin cậy</li><li>Lục nhóm nhỏ tới khi tìm được kết quả đẹp</li><li>Chỉ nhìn doanh thu, không có chỉ số bảo vệ</li><li>Dùng A/B cho game quá ít người hoặc cho cảm giác tay</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có giả thuyết “nếu… thì… vì…” và mức chênh đáng làm</li><li>Một chỉ số chính, các chỉ số bảo vệ có ngưỡng</li><li>Cỡ mẫu và số ngày chốt từ trước, tròn tuần</li><li>Chia ngẫu nhiên, đã kiểm hai nhóm cân số người</li><li>Kết quả có sai số chuẩn và khoảng tin cậy</li><li>Có quan sát người chơi để hiểu vì sao</li><li>Đã soát đạo đức trước khi chạy</li></ul>
</div>`,
    takeaways: [
      "Viết giả thuyết, chỉ số chính và chỉ số bảo vệ trước khi chạy; chia người chơi ngẫu nhiên vào hai nhóm chạy cùng lúc",
      "Muốn phát hiện chênh lệch nhỏ cần rất nhiều người: chênh nhỏ đi một nửa thì cần gấp bốn",
      "“Có ý nghĩa thống kê” chỉ nói khoảng chênh khó do may; nó không nói khác biệt lớn hay đúng cho mọi nhóm",
      "Game nhỏ, cảm giác tay và quyết định tầm nhìn nên dùng chơi thử có quan sát thay cho A/B"
    ],
    exercise: "Chọn một thay đổi bạn muốn làm trong game của mình. Viết giả thuyết “nếu… thì… vì…”, chọn một chỉ số chính và hai chỉ số bảo vệ, ước lượng số người mỗi nhóm bằng quy tắc 16 × p(1 − p) / d² và số ngày cần chạy. Nếu game không đủ người, viết kế hoạch chơi thử thay thế.",
    quiz: [
      { q: "Tỉ lệ hiện tại khoảng 50%, muốn phát hiện chênh 5 điểm. Theo quy tắc 16 × p(1 − p) / d², mỗi nhóm cần khoảng bao nhiêu người?", o: ["Khoảng 400 người", "Khoảng 3.200 người", "Khoảng 1.600 người", "Khoảng 800 người"], a: 2, e: "16 × 0,5 × 0,5 / 0,05² = 4 / 0,0025 = 1.600 người mỗi nhóm. Đây là con số gần đúng để biết cỡ, không phải con số chính xác." },
      { q: "“Kết quả có ý nghĩa thống kê ở mức 5%” nên hiểu thế nào?", o: ["Chắc chắn 95% rằng bản B tốt hơn bản A", "Nếu như nhau, chênh cỡ này hiếm khi do may", "Khác biệt đủ lớn để đưa ngay vào game bản chính", "Bản B tốt hơn cho mọi nhóm người chơi nhỏ"], a: 1, e: "Ý nghĩa thống kê chỉ nói khoảng chênh khó xuất hiện do may nếu hai bản như nhau. Nó không đo độ lớn, không phải xác suất B tốt hơn, và không nói về từng nhóm." },
      { q: "Đội mở bảng số mỗi sáng và định dừng ngay khi bản B dẫn rõ. Vấn đề chính là gì?", o: ["Dễ chọn trúng lúc may và báo thắng giả", "Người chơi sẽ biết mình đang bị thử", "Máy chủ phải tính toán nhiều hơn bình thường", "Bản A sẽ bị thiệt vì chạy lâu hơn bản B"], a: 0, e: "Kết quả dao động; dừng khi nó đẹp là chọn đúng lúc may. Hãy chốt trước số người và số ngày, chỉ kết luận khi đủ." },
      { q: "Một game độc lập có 200 người chơi mới mỗi tuần muốn chỉnh độ khựng khi chém trúng. Cách nào hợp nhất?", o: ["Chạy A/B trong nửa năm cho thật chắc", "Hỏi khảo sát mọi người chơi hiện có", "Chơi thử có quan sát vài nhóm nhỏ", "Đổi luôn rồi xem tỉ lệ bỏ tuần sau"], a: 2, e: "Ít người thì A/B mất quá lâu, và cảm giác tay không hiện rõ trong con số trung bình. Chơi thử có quan sát cho biết người chơi thấy “đã” hay không." },
      { q: "Tuần đầu bản có nút mới tăng 6 điểm, tuần thứ ba chỉ còn hơn 1 điểm. Lý do khả dĩ nhất?", o: ["Chia nhóm ngẫu nhiên đã bị lỗi", "Hiệu ứng mới lạ đã phai dần", "Cỡ mẫu tuần ba quá lớn để tin", "Chỉ số bảo vệ đã kéo kết quả xuống"], a: 1, e: "Người chơi cũ bấm vì tò mò rồi chán. Chạy đủ lâu và xem riêng người chơi mới để thấy tác dụng thật." }
    ]
  });

  // ───────────────────────── xh1 ─────────────────────────
  add({
    id: "xh1", tier: 4, core: true, time: "50 phút",
    title: "Người chơi thời video ngắn: đọc xu hướng cho đúng",
    summary: "Một infographic lan truyền trên mạng nói video ngắn đã “lập trình lại dopamine” của người chơi, nên game phải rút ngắn thời gian tới lúc vui, làm vỏ dễ lõi sâu và tăng phản hồi đa giác quan. Bài này tách phần hữu ích khỏi phần nói quá, đưa ra phản ví dụ, dạy một cách đọc mọi xu hướng trong ngành, rồi áp vào game hành động nhập vai và kinh dị.",
    goals: [
      "Chỉ ra phần hữu ích và phần nói quá trong một nhận định xu hướng phổ biến",
      "Giải thích ngắn gọn vai trò thật của dopamine và vì sao chuyện “não cá vàng 8 giây” là chuyện không có cơ sở",
      "Dùng năm câu hỏi để đọc bất kỳ xu hướng nào và dịch nó thành giả thuyết cho game của mình",
      "Thiết kế phần đầu game hành động nhập vai hoặc kinh dị tới nhanh khoảnh khắc có nghĩa mà không giết chiều sâu"
    ],
    body: `
<h3>Hiện tượng: một infographic nói thay cả ngành</h3>
<p>Một infographic lan truyền trên mạng có ý chính thế này: video ngắn và AI đã “lập trình lại dopamine” của người chơi; người chơi bây giờ thiếu kiên nhẫn, xoá game nếu 30 giây đầu nhàm, muốn phần thưởng ngay mà không phải nghĩ, và chơi từng mẩu 2–5 phút. Vì vậy game phải dựa trên ba trụ cột: rút ngắn <b>thời gian tới lúc vui</b> (time-to-fun), làm <b>vỏ casual lõi mid-core</b> (dễ vào lúc đầu, chiều sâu mở dần sau), và tối ưu <b>game feel</b> bằng phản hồi nhiều giác quan.</p>
<p>Đọc xong, nhiều người mới vào nghề sẽ muốn cắt hết phần mở đầu chậm của game mình. Khoan đã. Infographic này có những phần rất đáng dùng, có những phần nói quá, và có những phần chỉ đúng với một nhóm người chơi trên một nền tảng. Kỹ năng cần học ở đây không phải là thuộc ba trụ cột, mà là <b>đọc một xu hướng cho đúng</b>.</p>

<h3>Phần đúng và hữu ích</h3>
<ul>
<li><b>Thời gian tới lúc vui là thứ đáng đo.</b> Đếm số giây từ lúc bấm “Bắt đầu” tới lần đầu người chơi làm một việc có ý nghĩa: chém trúng, né qua, giải được một câu đố nhỏ. Rất nhiều game để logo, phim mở đầu, tạo nhân vật và chữ hướng dẫn chiếm vài phút đầu mà không ai đo.</li>
<li><b>Người chơi bỏ sớm là có thật, nhất là trên điện thoại.</b> Nhiều báo cáo của các công ty phân tích cho thấy phần lớn người cài một game di động không còn quay lại sau vài ngày. Con số cụ thể khác nhau theo thể loại và nguồn, nhưng hướng chung khá nhất quán: phút đầu và ngày đầu rất quan trọng.</li>
<li><b>Vỏ dễ, lõi sâu là ý tưởng cũ và tốt.</b> Câu “dễ học, khó giỏi” thường được gắn với Nolan Bushnell, người sáng lập Atari, từ thời máy arcade. Nhóm game di động hay được gọi là hybrid-casual làm đúng việc này: điều khiển một ngón như game casual, bên dưới là hệ thống nâng cấp và lối chơi roguelite sâu hơn; Archero (2019) thường được nhắc như một ví dụ sớm. Vampire Survivors cho người chơi chỉ điều khiển việc di chuyển, vui gần như ngay lập tức, nhưng tổ hợp vũ khí và nâng cấp đủ sâu để người ta chơi hàng chục giờ.</li>
<li><b>Phản hồi “đã tay” làm hành động có cảm giác.</b> Rung màn hình, khựng hình khi trúng, âm thanh, hạt hiệu ứng: ngành đã bàn kỹ từ sách Game Feel của Steve Swink (2008) và bài nói “Juice It or Lose It” (GDC Europe 2012). Xem thêm bài “Game feel: cảm giác tay và độ 'đã'”.</li>
</ul>

<h3>Phần nói quá</h3>
<ul>
<li><b>“Lập trình lại dopamine” là khoa học đại chúng, không phải khoa học.</b> Dopamine không phải “chất sướng”. Nghiên cứu của Schultz, Dayan và Montague (1997) cho thấy tế bào dopamine phản ứng mạnh với <b>sai lệch so với dự đoán</b>: phần thưởng đến bất ngờ hơn mong đợi. Berridge và Robinson (1998) phân biệt <b>muốn</b> (wanting, sức hút thôi thúc tìm tới) với <b>thích</b> (liking, cảm giác dễ chịu khi có được), và cho rằng dopamine gắn với “muốn” nhiều hơn. Không có bằng chứng video ngắn “lập trình lại” hệ thống này theo kiểu infographic nói. Các nghiên cứu về video ngắn và khả năng tập trung hiện phần lớn là tương quan và kết quả chưa thống nhất.</li>
<li><b>“Tập trung kém hơn cá vàng” là chuyện không có cơ sở.</b> Con số “8 giây” lan rộng sau một báo cáo năm 2015 của nhóm Consumer Insights thuộc Microsoft Canada, nhưng con số đó được dẫn lại từ một trang tổng hợp số liệu bên ngoài, không phải từ nghiên cứu của chính báo cáo. BBC (2017) và nhiều bài khác đã truy nguồn và không tìm được cơ sở nào; cũng không có bằng chứng cá vàng có khả năng tập trung đặc biệt ngắn. Nếu ai đó trích con số này, hãy coi đó là dấu hiệu họ chưa kiểm nguồn.</li>
<li><b>“Người chơi bây giờ” không phải một người.</b> Cùng một người có thể lướt video ngắn lúc chờ xe buýt và chơi một game nhập vai 100 giờ vào cuối tuần. Độ dài phiên chơi và độ kiên nhẫn khác rất xa giữa điện thoại và máy console, giữa game giải trí nhanh và game nhập vai, giữa người chơi mới và người chơi lâu năm. Một câu nói về “mọi người chơi” gần như chắc chắn sai với nhiều nhóm.</li>
</ul>

<div class="case"><b>Case study: ba game mở đầu chậm hoặc đòi hỏi mà vẫn thành công</b><p><b>Elden Ring (2022)</b> cho người chơi vào trận rất sớm, nhưng trận đầu với trùm gần như chắc chắn thua, hướng dẫn ít và phần lớn là tuỳ chọn; game không dễ chút nào, vẫn bán được hơn 20 triệu bản. Bài học: <b>nhanh tới hành động không có nghĩa là dễ</b>. <b>Baldur's Gate 3 (2023)</b> có phần tạo nhân vật mà nhiều người dành rất lâu, luật chiến đấu theo lượt dày đặc từ Dungeons & Dragons, và vẫn đoạt giải Game của năm tại The Game Awards 2023. <b>Death Stranding (2019)</b> có những giờ đầu chậm, nhiều đoạn phim, bị nhiều người chê là khó vào; nhưng nó tìm được một nhóm người chơi đủ lớn và đủ trung thành để có phần tiếp theo năm 2025. Ba game này không “sai xu hướng”; chúng chọn đúng người chơi của mình, và người chơi đó sẵn lòng kiên nhẫn vì biết sẽ được gì.</p></div>

<h3>Cách đọc bất kỳ xu hướng nào: năm câu hỏi</h3>
<ol>
<li><b>Ai nói, và họ được gì?</b> Một công ty bán dịch vụ quảng cáo, một khoá học hay một trang cần lượt chia sẻ đều có lý do để nói to hơn sự thật.</li>
<li><b>Bằng chứng là gì?</b> Có số liệu không, số liệu từ đâu, đo bằng cách nào? “Nghiên cứu cho thấy” mà không có tên nghiên cứu thì chưa phải bằng chứng.</li>
<li><b>Đúng cho nhóm nào, nền tảng nào?</b> Phần lớn nhận định về “người chơi thời nay” thực ra nói về game miễn phí trên điện thoại, nơi người chơi chưa trả đồng nào và xoá game không tốn gì.</li>
<li><b>Phản ví dụ là gì?</b> Nếu có nhiều game thành công làm ngược lại, nhận định chỉ đúng một phần.</li>
<li><b>Nó nghĩa là gì cho game của tôi?</b> Dịch câu khẩu hiệu thành một giả thuyết kiểm được. Ví dụ: “Nếu người chơi của tôi chém trúng quái đầu tiên trong 90 giây, tỉ lệ chơi hết màn 1 sẽ tăng”.</li>
</ol>

<h3>Áp vào game hành động nhập vai và kinh dị</h3>
<p><b>Hành động nhập vai:</b> cho người chơi một hành động có ý nghĩa thật sớm, đòn chém đầu tiên, cú né đầu tiên, nhưng giữ chiều sâu cho sau: hệ thống chỉ số, chế đồ, cốt truyện dày có thể chờ. Phần tạo nhân vật dài có thể dời ra sau màn đầu, hoặc cho chọn nhanh rồi chỉnh sau. Chữ giới thiệu thế giới có thể rải vào đồ vật thay vì dồn vào một màn hình (xem bài “Phần mở đầu và dựng thế giới: kéo người chơi vào hành trình” và “UX trong game: onboarding và tính dễ đọc”).</p>
<p><b>Kinh dị:</b> nỗi sợ cần thời gian để dâng lên. Nếu cắt hết đoạn chậm để có “hành động ngay”, bạn giết đúng thứ người chơi tới tìm. Resident Evil 7 (2017) để người chơi đi khám phá căn nhà bỏ hoang khá lâu trước khi có mối đe doạ thật. Với kinh dị, hãy đổi “thời gian tới lúc vui” thành <b>“thời gian tới cảm giác có nghĩa đầu tiên”</b>: một tiếng động sai chỗ, một bóng người thoáng qua, cánh cửa vừa mở giờ đã đóng. Cảm giác bất an có thể đến trong vài chục giây đầu, dù trận đánh đầu tiên đến sau nhiều phút. Đó là khác biệt giữa chậm có chủ đích và chậm vì quên đo.</p>

<div class="deep">
<h3>Dopamine, “muốn” và “thích”: góc nhìn chiều sâu</h3>
<p><b>Sai lệch dự đoán.</b> Theo Schultz và cộng sự (1997), khi phần thưởng đến đúng như dự đoán, phản ứng dopamine yếu đi; khi phần thưởng tốt hơn dự đoán, phản ứng mạnh; khi thiếu phần thưởng đã mong, phản ứng giảm xuống dưới mức nền. Vì thế phần thưởng ngẫu nhiên và bất ngờ có sức hút mạnh, như bài “Phần thưởng, kỳ vọng và thói quen” đã nói.</p>
<p><b>Muốn khác thích.</b> Berridge và Robinson cho rằng một thứ có thể rất “muốn” mà không còn “thích”: người ta vẫn lướt tiếp dù không thấy vui. Đây là điểm designer cần cẩn thận: thiết kế chỉ để tạo “muốn” mà không tạo “thích” là trượt sang thao túng.</p>
<p><b>Kiên nhẫn phụ thuộc kỳ vọng.</b> Người chơi kiên nhẫn với thứ họ tin là đáng. Ảnh cửa hàng, đoạn giới thiệu, giá tiền, tên thể loại và lời bạn bè đều đặt kỳ vọng trước khi game bắt đầu. Người mua một game nhập vai giá cao đã sẵn lòng cho nó một giờ; người tải game miễn phí từ quảng cáo thì chưa.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Nhanh tới lúc vui nghĩa là bỏ hết phần đầu.”</b> Nghĩa là phần đầu phải có thứ để làm và để cảm, không phải là ngắn.</li>
<li><b>“Phản hồi càng nhiều càng tốt.”</b> Rung, nổ và chớp ở mọi hành động làm mất thứ bậc; đòn quan trọng không còn nổi bật.</li>
<li><b>“Xu hướng lan rộng thì chắc đúng.”</b> Độ lan truyền đo độ dễ chia sẻ, không đo độ đúng.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Vào nhanh hay hiểu sâu:</b> càng đẩy hành động lên sớm, càng ít chỗ để dựng thế giới và đặt câu hỏi cho câu chuyện.</li>
<li><b>Rộng hay đúng người:</b> mở đầu cho người chơi lướt nhanh có thể làm nhạt trải nghiệm với nhóm người chơi chính thích chậm và đắm chìm.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: biến một xu hướng thành quyết định thiết kế</h3>
<ol>
<li><b>Viết lại nhận định</b> bằng lời của mình, tách thành từng ý riêng.</li>
<li><b>Chấm từng ý</b> theo năm câu hỏi: ai nói, bằng chứng, nhóm nào, phản ví dụ, nghĩa là gì cho game.</li>
<li><b>Giữ ý hữu ích, dịch thành giả thuyết</b> có con số đo được.</li>
<li><b>Đo hiện trạng:</b> ghi dòng thời gian mười phút đầu và tỉ lệ người chơi còn lại ở từng mốc.</li>
<li><b>Sửa ít nhất có thể,</b> giữ thứ làm nên bản sắc game.</li>
<li><b>Kiểm lại</b> bằng chơi thử, hoặc bằng A/B nếu đủ người (xem bài “Thử nghiệm A/B và kết luận cho đúng”), kèm một chỉ số bảo vệ chiều sâu.</li>
</ol>
<h3>Ví dụ làm mẫu: “Đèn Lồng Dưới Giếng”</h3>
<p>Game giả định: hành động nhập vai kinh dị, người chơi cầm đèn lồng xuống một cái giếng cổ dưới làng. Đội đo phần đầu với 1.000 người chơi ở bản 1, sửa lại, rồi đo bản 2 với 1.000 người chơi khác.</p>
<table><tr><th>Mốc</th><th>Bản 1</th><th>Bản 2</th></tr>
<tr><td>Phim mở đầu</td><td>1 phút 30 giây, không bỏ qua được</td><td>40 giây, điều khiển được từ giây thứ 10</td></tr>
<tr><td>Cảm giác có nghĩa đầu tiên</td><td>Không rõ</td><td>Giây 25: tiếng gõ từ đáy giếng</td></tr>
<tr><td>Tạo nhân vật</td><td>2 phút 30 giây, ngay đầu game</td><td>Dời ra sau màn 1, chọn qua tấm gương</td></tr>
<tr><td>Trận đầu tiên bắt đầu</td><td>Phút 7</td><td>Phút 1 giây 50</td></tr>
<tr><td>Người tới trận đầu</td><td>700 / 1.000 (70%)</td><td>900 / 1.000 (90%)</td></tr>
<tr><td>Người thắng trận đầu</td><td>640 / 1.000 (64%)</td><td>850 / 1.000 (85%)</td></tr></table>
<h3>Mổ xẻ</h3>
<ul>
<li><b>Tới trận đầu:</b> tăng 90% − 70% = 20 điểm phần trăm, tức tăng 200 / 700 ≈ 29% so với bản 1.</li>
<li><b>Thời gian tới hành động:</b> từ 7 phút xuống 1 phút 50 giây, nhưng cảm giác bất an đến ở giây 25, trước cả trận đánh. Chậm vẫn còn, nhưng là chậm có chủ đích.</li>
<li><b>Chỉ số bảo vệ chiều sâu:</b> 12 người chơi thử chấm “độ căng” của màn 1 trên thang 1–5: bản 1 được 3,1, bản 2 được 3,8. Không đánh đổi nỗi sợ lấy tốc độ.</li>
<li><b>Thận trọng:</b> hai bản đo ở hai tuần khác nhau, chưa phải A/B. Nếu kênh quảng cáo đổi giữa hai tuần, một phần chênh lệch có thể do người chơi khác đi. Bước sau: chạy A/B khi ra mắt thử.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Lấy một infographic làm luật thiết kế</li><li>Trích con số mà không truy được nguồn gốc</li><li>Áp nhận định về game điện thoại miễn phí cho mọi nền tảng</li><li>Cắt hết đoạn chậm của game kinh dị</li><li>Thêm phản hồi ồn ào ở mọi hành động</li><li>Đổi phần đầu mà không đo trước và sau</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Đã chấm nhận định bằng năm câu hỏi</li><li>Đã tìm ít nhất hai phản ví dụ</li><li>Biết nhóm người chơi và nền tảng chính của game mình</li><li>Có dòng thời gian mười phút đầu với tỉ lệ ở từng mốc</li><li>Biết thời điểm của hành động và cảm giác có nghĩa đầu tiên</li><li>Có chỉ số bảo vệ chiều sâu khi rút ngắn phần đầu</li></ul>
</div>`,
    takeaways: [
      "Thời gian tới lúc vui, vỏ dễ lõi sâu và phản hồi đã tay là ý hữu ích; “lập trình lại dopamine” và “não cá vàng 8 giây” là nói quá hoặc không có cơ sở",
      "Dopamine gắn với sai lệch dự đoán và cảm giác “muốn”, không phải một công tắc sướng mà video ngắn đã vặn lại",
      "Đọc xu hướng bằng năm câu hỏi: ai nói, bằng chứng gì, nhóm nào, phản ví dụ, nghĩa là gì cho game của tôi",
      "Game kinh dị đo thời gian tới cảm giác có nghĩa đầu tiên; chậm có chủ đích khác với chậm vì quên đo"
    ],
    exercise: "Chọn một nhận định xu hướng bạn gặp gần đây (bài viết, video, infographic). Viết lại từng ý, chấm bằng năm câu hỏi, tìm hai phản ví dụ, rồi dịch một ý hữu ích thành giả thuyết có con số cho game của bạn. Ghi dòng thời gian mười phút đầu của game đó và đánh dấu hành động có nghĩa đầu tiên, cảm giác có nghĩa đầu tiên.",
    quiz: [
      { q: "Theo nghiên cứu của Schultz và cộng sự (1997), tế bào dopamine phản ứng mạnh nhất khi nào?", o: ["Khi phần thưởng đến đúng như đã đoán", "Khi phần thưởng tốt hơn điều đã đoán", "Khi người chơi xem video thật ngắn", "Khi người chơi đang thấy rất thoải mái"], a: 1, e: "Dopamine phản ứng với sai lệch dự đoán: phần thưởng tốt hơn mong đợi thì phản ứng mạnh, đúng như mong đợi thì yếu đi." },
      { q: "Con số “tập trung 8 giây, kém hơn cá vàng” có cơ sở thế nào?", o: ["Đo trực tiếp bằng thí nghiệm trên cá vàng", "Là kết luận chính của một nghiên cứu não", "Dẫn từ nguồn ngoài, không truy được gốc", "Được đo lại nhiều lần và cho cùng kết quả"], a: 2, e: "Con số lan rộng sau báo cáo năm 2015 của Microsoft Canada nhưng được dẫn từ một trang tổng hợp bên ngoài; các bài truy nguồn không tìm được cơ sở." },
      { q: "1.000 người chơi: bản cũ có 700 người tới trận đầu, bản mới có 900. Bản mới tăng bao nhiêu so với bản cũ?", o: ["20 điểm, tức tăng khoảng 29%", "20 điểm, tức tăng khoảng 20%", "29 điểm, tức tăng khoảng 20%", "90 điểm, tức tăng khoảng 22%"], a: 0, e: "90% − 70% = 20 điểm phần trăm; tính theo bản cũ là 200 / 700 ≈ 29%. Hai cách nói khác nhau, cần ghi rõ đang dùng cách nào." },
      { q: "Áp “rút ngắn thời gian tới lúc vui” vào game kinh dị thế nào cho đúng?", o: ["Đưa trận đánh đầu tiên lên ngay giây đầu", "Bỏ hết đoạn đi khám phá chậm ở phần đầu", "Thêm nhiều cảnh hù doạ bất ngờ liên tiếp", "Đo thời gian tới cảm giác có nghĩa đầu"], a: 3, e: "Nỗi sợ cần thời gian dâng lên. Thứ cần đến sớm là cảm giác bất an có chủ đích, không nhất thiết là trận đánh." },
      { q: "Khi gặp một nhận định về “người chơi thời nay”, câu hỏi nào giúp tránh áp sai nhất?", o: ["Nhận định này được bao nhiêu lượt chia sẻ?", "Nó đúng cho nhóm nào, trên nền tảng nào?", "Người viết có phải người rất nổi tiếng không?", "Nhận định có được trình bày thật đẹp không?"], a: 1, e: "Phần lớn nhận định kiểu này nói về game miễn phí trên điện thoại. Biết nhóm và nền tảng giúp bạn quyết định nó có liên quan tới game mình không." }
    ]
  });

  // ───────────────────────── Thực hành ─────────────────────────
  G.practice = G.practice || {};
  G.practice.da3 = {
    ex: { title: "Kế hoạch và kết quả thử nghiệm ở “Đèo Gió Bấc”", html: `
<table><tr><th>Mục</th><th>Nội dung</th></tr>
<tr><td>Giả thuyết</td><td>Nếu thêm trận luyện né trước trùm đầu, tỉ lệ qua chương 1 tăng từ 40% lên ít nhất 43%, vì người chơi tới trùm đã biết né</td></tr>
<tr><td>Chỉ số bảo vệ</td><td>Quay lại ngày 7 không giảm quá 1 điểm; thời gian tới trùm không tăng quá 1 phút</td></tr>
<tr><td>Cỡ mẫu</td><td>16 × 0,415 × 0,585 / 0,03² ≈ 4.300 mỗi nhóm; 630 người mới mỗi ngày → 14 ngày</td></tr>
<tr><td>Kết quả</td><td>40,0% so với 43,0%; sai số chuẩn ≈ 1,05 điểm; khoảng tin cậy 0,9 đến 5,1 điểm</td></tr>
<tr><td>Quyết định</td><td>Giữ bản B; xem lại ghi hình 6 người chơi B để hiểu vì sao</td></tr></table>` },
    steps: [
      "Chọn một thay đổi trong game của bạn và viết giả thuyết “nếu… thì… vì…”",
      "Chọn một chỉ số chính và hai chỉ số bảo vệ có ngưỡng",
      "Ước lượng cỡ mẫu bằng quy tắc 16 × p(1 − p) / d² và số ngày cần chạy",
      "Nếu không đủ người trong vài tuần, viết kế hoạch chơi thử thay thế",
      "Viết trước cách bạn sẽ đọc kết quả và quyết định"
    ],
    fields: [["Giả thuyết “nếu… thì… vì…” và mức chênh đáng làm", "", 3], ["Chỉ số chính · các chỉ số bảo vệ và ngưỡng", "", 3], ["Cỡ mẫu, số người mới mỗi ngày, số ngày chạy (hoặc kế hoạch chơi thử thay thế)", "", 4], ["Cách đọc kết quả và quyết định cho từng trường hợp", "", 4]],
    check: ["Giả thuyết có phần “vì” nói về người chơi", "Chỉ có một chỉ số chính, chỉ số bảo vệ có ngưỡng cụ thể", "Cỡ mẫu tính đúng và số ngày làm tròn lên trọn tuần", "Có kế hoạch cho cả trường hợp thắng, thua và không rõ"]
  };
  G.practice.xh1 = {
    ex: { title: "Chấm infographic về người chơi thời video ngắn", html: `
<table><tr><th>Ý</th><th>Bằng chứng</th><th>Nhóm, nền tảng</th><th>Phản ví dụ</th><th>Giữ gì cho game của tôi</th></tr>
<tr><td>Rút ngắn thời gian tới lúc vui</td><td>Có, từ dữ liệu bỏ sớm của game di động</td><td>Mạnh nhất ở game miễn phí trên điện thoại</td><td>Death Stranding</td><td>Trận đầu tới trước phút 2</td></tr>
<tr><td>Video ngắn lập trình lại dopamine</td><td>Không; nghiên cứu chủ yếu tương quan</td><td>Nói cho mọi người</td><td>Người chơi game nhập vai 100 giờ</td><td>Bỏ</td></tr>
<tr><td>Vỏ dễ, lõi sâu</td><td>Ý cũ, nhiều game minh chứng</td><td>Rộng</td><td>Baldur's Gate 3 vào khó</td><td>Điều khiển cơ bản trước, chế đồ sau</td></tr></table>` },
    steps: [
      "Chọn một nhận định xu hướng và viết lại từng ý bằng lời của bạn",
      "Chấm từng ý theo năm câu hỏi",
      "Tìm ít nhất hai phản ví dụ",
      "Dịch một ý hữu ích thành giả thuyết có con số cho game của bạn",
      "Ghi dòng thời gian mười phút đầu và đánh dấu hành động, cảm giác có nghĩa đầu tiên"
    ],
    fields: [["Nhận định, viết lại thành từng ý riêng", "", 3], ["Bảng chấm năm câu hỏi cho từng ý", "", 6], ["Phản ví dụ và giả thuyết cho game của bạn", "", 4], ["Dòng thời gian mười phút đầu, chỉ số bảo vệ chiều sâu", "", 4]],
    check: ["Mỗi ý được chấm riêng, không gộp cả nhận định", "Bằng chứng có nguồn cụ thể hoặc ghi rõ là chưa có", "Giả thuyết có con số đo được", "Có chỉ số bảo vệ chiều sâu hoặc cảm xúc"]
  };

  // ───────────────────────── Bài tập dẫn dắt ─────────────────────────
  G.guided = G.guided || {};
  G.guided.da3 = {
    ctx: "Một game hành động nhập vai có khoảng 630 người chơi mới mỗi ngày. Đội thêm trận luyện né trước trùm đầu và chạy thử A/B 14 ngày, mỗi nhóm 4.400 người. Bản cũ có 40,0% người qua chương 1, bản mới có 43,0%. Quay lại ngày 7 là 18,0% và 17,6%. Ngày thứ hai, bản mới từng dẫn 46% so với 40%. Một người còn tách 12 nhóm nhỏ và thấy bản mới tăng 9 điểm ở người chơi máy tính bảng.",
    qs: [
      { q: "Sai số chuẩn của chênh lệch là khoảng 1,05 điểm. Kết quả 3 điểm nên đọc thế nào?", o: ["Không có ý nghĩa vì 3 điểm quá nhỏ", "Có ý nghĩa, tỉ số khoảng 2,9", "Chắc chắn 95% bản mới tốt hơn", "Cần thêm người vì chưa thể đọc"], a: 1, e: "3,0 / 1,05 ≈ 2,9, lớn hơn 2, nên có ý nghĩa ở mức 5%. Nhưng đó không phải xác suất 95% bản mới tốt hơn." },
      { q: "Khoảng tin cậy gần đúng của chênh lệch là bao nhiêu?", o: ["Từ 0,9 đến 5,1 điểm", "Từ 2,0 đến 4,0 điểm", "Từ 1,9 đến 4,1 điểm", "Từ 0 đến 6,0 điểm"], a: 0, e: "3,0 ± 1,96 × 1,05 ≈ 3,0 ± 2,1, tức từ 0,9 đến 5,1 điểm." },
      { q: "Nếu đội dừng ở ngày thứ hai khi bản mới dẫn 6 điểm thì sao?", o: ["Kết quả sẽ chính xác hơn vì nhanh hơn", "Không khác gì, vì bản mới vẫn thắng", "Báo cáo mức tăng gấp đôi sự thật", "Người chơi sẽ biết mình đang bị thử"], a: 2, e: "Kết quả dao động; ngày hai là lúc may. Mức thật khoảng 3 điểm, bằng một nửa." },
      { q: "Phát hiện “tăng 9 điểm ở máy tính bảng” nên xử lý thế nào?", o: ["Làm riêng bản cho máy tính bảng ngay", "Ghi làm gợi ý cho một thử nghiệm sau", "Bỏ hẳn kết quả của cả thử nghiệm", "Báo cáo đây là phát hiện chính"], a: 1, e: "Với 12 lần so, khả năng có ít nhất một kết quả giả là khoảng 46%. Đây chỉ là gợi ý." },
      { q: "Quay lại ngày 7 giảm từ 18,0% xuống 17,6%. Đọc thế nào?", o: ["Bản mới làm hỏng việc giữ người chơi", "Phải huỷ bản mới vì có chỉ số xấu đi", "Chỉ số bảo vệ không cần xem nữa", "Trong ngưỡng 1 điểm đã chốt trước"], a: 3, e: "Ngưỡng đã chốt là không giảm quá 1 điểm; 0,4 điểm nằm trong ngưỡng và cũng nhỏ so với nhiễu." },
      { q: "Bước tiếp theo hợp lý nhất sau khi giữ bản mới là gì?", o: ["Xem ghi hình vài người để hiểu vì sao", "Tắt mọi chỉ số bảo vệ ở lần thử sau", "Chạy lại y hệt để kết quả đẹp hơn", "Thêm trận luyện cho mọi trùm ngay lập tức"], a: 0, e: "Con số nói chuyện gì xảy ra, quan sát nói vì sao. Cần biết người chơi thật sự né ở trùm hay chỉ may." }
    ]
  };
  G.guided.xh1 = {
    ctx: "Đội của bạn làm một game hành động nhập vai kinh dị trên PC. Một đồng nghiệp gửi infographic lan truyền trên mạng, nói video ngắn đã lập trình lại dopamine, người chơi xoá game nếu 30 giây đầu nhàm, và đề nghị cắt hết đoạn đi khám phá chậm ở đầu game. Hiện trận đầu tiên bắt đầu ở phút 7, chỉ 70% người chơi thử tới được trận đó.",
    qs: [
      { q: "Phản hồi đầu tiên hợp lý nhất với đồng nghiệp là gì?", o: ["Đồng ý cắt hết, vì xu hướng đã rõ", "Bỏ qua hẳn, vì infographic không đáng đọc", "Tách từng ý, xem bằng chứng và nhóm", "Hỏi xem infographic có bao nhiêu lượt xem"], a: 2, e: "Infographic có ý hữu ích và ý nói quá. Tách ra và chấm từng ý trước khi quyết định." },
      { q: "Ý “lập trình lại dopamine” nên đánh giá thế nào?", o: ["Là khoa học đại chúng, không có cơ sở", "Đúng, vì dopamine là chất tạo cảm giác sướng", "Đúng với người dưới 25 tuổi mà thôi", "Đã được chứng minh bằng chụp não người"], a: 0, e: "Dopamine gắn với sai lệch dự đoán và cảm giác “muốn”. Không có bằng chứng video ngắn lập trình lại nó theo kiểu được nói." },
      { q: "Vì sao không nên cắt hết đoạn đi khám phá chậm của game này?", o: ["Vì làm lại phần đầu tốn quá nhiều tiền", "Vì nỗi sợ cần thời gian để dâng lên", "Vì người chơi PC không bao giờ bỏ game", "Vì đoạn chậm giúp giấu lỗi đồ hoạ"], a: 1, e: "Trong kinh dị, nhịp chậm có chủ đích là công cụ tạo căng thẳng. Cắt hết là giết thứ người chơi tới tìm." },
      { q: "Ý nào trong infographic đáng giữ nhất cho game này?", o: ["Phiên chơi phải dưới năm phút", "Phần thưởng phải đến mà không cần nghĩ", "Phải có hù doạ trong 30 giây đầu", "Đo thời gian tới khoảnh khắc có nghĩa"], a: 3, e: "Đo thời gian tới hành động và cảm giác có nghĩa đầu tiên là hữu ích cho mọi thể loại, kể cả kinh dị." },
      { q: "Sửa phần đầu thế nào cho hợp?", o: ["Tiếng động lạ sớm, trận đầu trước phút 2", "Bỏ phim mở đầu và vào trận ngay giây thứ 1", "Giữ nguyên vì người chơi PC kiên nhẫn", "Thêm rung màn hình vào mọi bước đi"], a: 0, e: "Cảm giác bất an đến sớm giữ nhịp kinh dị; trận đầu đến sớm hơn giúp người chơi có hành động có nghĩa." },
      { q: "Sau khi sửa, chỉ số nào giúp biết chiều sâu không bị mất?", o: ["Số lượt chia sẻ infographic trên mạng", "Thời gian tải game lúc vừa mở lên", "Điểm độ căng người chơi thử chấm", "Số người xem hết phim mở đầu"], a: 2, e: "Rút ngắn phần đầu cần một chỉ số bảo vệ cảm xúc; điểm độ căng màn 1 cho biết nỗi sợ có bị đánh đổi không." }
    ]
  };

  // ───────────────────────── Đọc thêm ─────────────────────────
  G.references = G.references || {};
  G.references.da3 = {
    play: ["Mở một game trực tuyến bạn chơi lâu năm và ghi những thay đổi giao diện mà bạn nghi là đang được thử A/B", "Chọn hai game cùng thể loại và so cách mỗi game dạy kỹ năng né trước trùm đầu"],
    read: ["Trustworthy Online Controlled Experiments – Ron Kohavi, Diane Tang, Ya Xu (2020)", "The Surprising Power of Online Experiments – Ron Kohavi, Stefan Thomke (Harvard Business Review, 2017)", "Statistics Done Wrong – Alex Reinhart (2015)", "Games User Research – Drachen, Mirza-Babaei, Nacke (biên tập)"]
  };
  G.references.xh1 = {
    play: ["Vampire Survivors (vui gần như ngay, chiều sâu đến từ tổ hợp nâng cấp)", "Elden Ring (vào trận sớm nhưng không dễ)", "Resident Evil 7 (đoạn đầu chậm có chủ đích)", "Một game hybrid-casual trên điện thoại: ghi dòng thời gian năm phút đầu"],
    read: ["What is the role of dopamine in reward – Kent Berridge, Terry Robinson (1998)", "A neural substrate of prediction and reward – Schultz, Dayan, Montague (1997)", "Game Feel – Steve Swink (2008)", "The Gamer's Brain – Celia Hodent"]
  };

  // ───────────────────────── Nguồn ─────────────────────────
  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      dbKohavi: { t: "Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (sách, Cambridge University Press)", by: "Ron Kohavi, Diane Tang, Ya Xu", y: 2020 },
      dbKohaviHbr: { t: "The Surprising Power of Online Experiments (Harvard Business Review)", by: "Ron Kohavi, Stefan Thomke", y: 2017, url: "https://exp-platform.com/hbr-the-surprising-power-of-online-experiments/" },
      dbReinhart: { t: "Statistics Done Wrong: The Woefully Complete Guide (sách)", by: "Alex Reinhart", y: 2015 },
      dbBerridge: { t: "What is the role of dopamine in reward: hedonic impact, reward learning, or incentive salience? (Brain Research Reviews)", by: "Kent Berridge, Terry Robinson", y: 1998 },
      dbMsAttention: { t: "Attention Spans (báo cáo Consumer Insights)", by: "Microsoft Canada", y: 2015 },
      dbBbcGoldfish: { t: "Busting the attention span myth (BBC World Service)", by: "Simon Maybin", y: 2017 }
    });
    I.da3 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.dbKohavi, S.dbKohaviHbr, S.dbReinhart, S.gur, S.nielsen].filter(Boolean), note: "Quy tắc 16 × p(1 − p) / d² là ước lượng nhanh nêu trong sách của Kohavi, Tang, Xu, ứng với mức 5% và khả năng phát hiện khoảng 80%; công cụ tính cỡ mẫu cho số hơi khác. Mức tăng khoảng 12% và hơn 100 triệu USD mỗi năm của Bing lấy theo sách và bài HBR. Số liệu “Đèo Gió Bấc” là số minh hoạ, đã tính lại." };
    I.xh1 = { tags: ["goc", "nganh", "minh-hoa", "thay-doi"], src: [S.schultz, S.dbBerridge, S.dbMsAttention, S.dbBbcGoldfish, S.swink, S.juice, S.hodent].filter(Boolean), note: "Infographic được tóm ý, không chép lại. Nghiên cứu về video ngắn và khả năng tập trung còn mới, phần lớn là tương quan; hãy xem các tổng hợp mới nhất. Tỉ lệ giữ chân game di động khác nhau theo thể loại và nguồn nên bài không nêu con số. Thông tin về Elden Ring, Baldur's Gate 3, Death Stranding, Resident Evil 7, Archero và Vampire Survivors là thông tin công khai; số bản bán ra có thể đã thay đổi. Số liệu “Đèn Lồng Dưới Giếng” là số minh hoạ, đã tính lại." };
  }
})();
