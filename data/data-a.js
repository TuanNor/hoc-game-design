// Đọc dữ liệu cho designer, đưa vào lộ trình chính:
// da1, da2 (giai đoạn 4, bắt buộc cho mọi chuyên ngành).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp trước data/quiz-fix.js.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.lessons = G.lessons || [];
  const add = (l) => { if (!G.lessons.some((x) => x.id === l.id)) G.lessons.push(l); };

  // ───────────────────────── da1 ─────────────────────────
  add({
    id: "da1", tier: 4, core: true, time: "50 phút",
    title: "Đo cái gì: từ câu hỏi thiết kế tới sự kiện cần ghi",
    summary: "Bài Playtest có phương pháp và đọc dữ liệu đã giới thiệu phễu, giữ chân và danh mục sự kiện. Bài này dạy designer tự lập kế hoạch đo: đi từ một câu hỏi thiết kế tới chỉ số rồi tới đúng những sự kiện cần ghi, đặt tên và tham số cho sự kiện, tách chỉ số làm đẹp báo cáo khỏi chỉ số dẫn tới quyết định, dùng chỉ số báo trước, chỉ số bảo vệ, chỉ ghi dữ liệu tối thiểu, và ghép số liệu với playtest.",
    goals: [
      "Biến một câu hỏi thiết kế thành giả thuyết, chỉ số và danh sách sự kiện cần ghi",
      "Viết bảng sự kiện có tên, lúc bắn, tham số và câu hỏi mà mỗi sự kiện trả lời",
      "Phân biệt chỉ số làm đẹp báo cáo với chỉ số dẫn tới quyết định, chỉ số báo trước với chỉ số báo sau",
      "Đặt chỉ số bảo vệ và giữ dữ liệu ở mức tối thiểu cần thiết"
    ],
    body: `
<h3>Hiện tượng: “cứ ghi hết đi, sau này tính”</h3>
<p>Một đội làm game hành động nhập vai sắp mở bản chơi thử rộng. Lập trình viên hỏi designer muốn ghi sự kiện gì; designer bảo “ghi hết đi, cần gì thì xem sau”. Ba tuần sau, kho dữ liệu có hơn hai trăm loại sự kiện. Khi đội hỏi “vì sao nhiều người bỏ ở trùm thứ hai?”, không ai trả lời được: sự kiện chết không ghi đòn nào gây chết, sự kiện vào trận không ghi lần thử thứ mấy, và không sự kiện nào cho biết người chơi bỏ đi ngay sau khi thua hay chơi tiếp chỗ khác.</p>
<p>Ghi nhiều không có nghĩa là biết nhiều. Dữ liệu trong game (telemetry, tức các sự kiện game tự gửi về khi người chơi làm gì đó) chỉ có ích khi được thiết kế để trả lời một câu hỏi. Designer nắm câu hỏi, nên designer phải lập kế hoạch đo, không đẩy hết cho lập trình viên hay người phân tích.</p>

<h3>Đi từ câu hỏi: câu hỏi → giả thuyết → chỉ số → sự kiện</h3>
<p>Kế hoạch đo tốt đi theo bốn bước, mỗi bước hẹp hơn:</p>
<ol>
<li><b>Câu hỏi thiết kế:</b> một câu bạn thật sự cần trả lời để ra quyết định. “Người chơi có thích game không?” quá rộng. “Vì sao người chơi bỏ ở trùm thứ hai?” đủ hẹp để hành động.</li>
<li><b>Giả thuyết:</b> các nguyên nhân có thể. Viết ít nhất ba, vì giả thuyết đầu tiên bạn nghĩ ra thường là giả thuyết bạn muốn đúng. Ví dụ: trùm quá khó; người chơi tới nơi khi nhân vật còn yếu; điểm hồi sinh xa nên mỗi lần thua phải đi bộ lại lâu; có một đòn khó đọc.</li>
<li><b>Chỉ số:</b> con số giúp phân biệt các giả thuyết. Tỉ lệ thắng mỗi lần thử, đòn nào gây chết, cấp nhân vật khi vào trận, thời gian đi từ điểm hồi sinh tới cửa trùm.</li>
<li><b>Sự kiện cần ghi:</b> những gì game phải gửi về để tính được các chỉ số đó, và chỉ những thứ đó.</li>
</ol>
<p>Cách kiểm tra nhanh: với mỗi chỉ số, hỏi “con số này ra cao thì làm gì, ra thấp thì làm gì?”. Nếu hai trường hợp dẫn tới cùng một hành động, hoặc không hành động nào, chỉ số đó chưa cần đo.</p>

<h3>Đặt tên sự kiện và tham số</h3>
<p>Một <b>sự kiện</b> (event) là một dòng dữ liệu ghi lại một việc đã xảy ra; <b>tham số</b> (parameter) là thông tin đi kèm, như mã trùm, lần thử thứ mấy, kết quả. Vài quy ước giúp dữ liệu dùng được lâu:</p>
<ul>
<li><b>Tên theo mẫu “đối tượng_hành động”</b>, chữ thường, nối bằng gạch dưới: <code>boss_started</code>, <code>boss_ended</code>, <code>player_died</code>. Cả đội dùng chung một mẫu.</li>
<li><b>Gộp hơn là tách:</b> một sự kiện <code>boss_ended</code> có tham số <code>result</code> (thắng, chết, thoát) tốt hơn ba sự kiện riêng: dễ so sánh, khó quên một nhánh.</li>
<li><b>Tham số chung cho mọi sự kiện:</b> mã người chơi ẩn danh, mã phiên chơi, phiên bản bản dựng, thời điểm, nền tảng. Thiếu phiên bản bản dựng thì không so được trước và sau bản cập nhật.</li>
<li><b>Ghi định nghĩa bằng chữ:</b> <code>boss_started</code> bắn khi cửa sương đóng, hay khi trùm bắt đầu cử động? Phải rõ tới mức hai lập trình viên làm ra cùng kết quả.</li>
<li><b>Không đổi tên sau khi đã phát hành:</b> đổi tên là cắt đứt lịch sử dữ liệu.</li>
</ul>

<h3>Chỉ số làm đẹp báo cáo và chỉ số dẫn tới quyết định</h3>
<p>Eric Ries trong sách The Lean Startup (2011) gọi những con số chỉ đi lên và làm đội thấy dễ chịu là <b>chỉ số phù phiếm</b> (vanity metrics). Trong game, đó thường là tổng lượt tải, tổng giờ chơi, tổng số trận. Chúng gần như luôn tăng, nên không bao giờ báo có gì sai.</p>
<p><b>Chỉ số dẫn tới quyết định</b> (actionable metrics) thường là một tỉ lệ, gắn với một chỗ cụ thể trong game, và so được giữa hai nhóm hoặc hai phiên bản.</p>
<table><tr><th>Phù phiếm</th><th>Dẫn tới quyết định</th></tr>
<tr><td>Tổng số lần trùm 2 bị đánh bại</td><td>Tỉ lệ thắng trùm 2 theo số lần thử</td></tr>
<tr><td>Tổng giờ chơi của cả đợt thử</td><td>Thời gian trung vị để qua từng màn</td></tr>
<tr><td>Số sự kiện đã ghi mỗi ngày</td><td>Phần trăm người bỏ game ngay sau một trận thua</td></tr></table>

<h3>Chỉ số báo trước và chỉ số báo sau</h3>
<p><b>Chỉ số báo sau</b> (lagging) là kết quả bạn thật sự quan tâm nhưng chỉ biết khi đã muộn: tỉ lệ còn chơi sau 7 hay 30 ngày, điểm đánh giá trên cửa hàng. <b>Chỉ số báo trước</b> (leading) đổi sớm và có liên quan tới kết quả đó: tỉ lệ qua trùm 2 trong phiên đầu, số lần thử trước khi thắng. Chỉ số báo trước cho biết nhanh một thay đổi có đi đúng hướng không; chỉ số báo sau kiểm lại rằng hướng đó thật sự dẫn tới kết quả. Mối liên hệ giữa hai loại phải được kiểm bằng dữ liệu, không tự giả định.</p>

<h3>Chỉ số bảo vệ: thứ không được xấu đi</h3>
<p>Mỗi thay đổi đều nhắm vào một chỉ số chính. <b>Chỉ số bảo vệ</b> (guardrail metrics) là những thứ không được phép xấu đi trong lúc chỉ số chính tốt lên. Sách Trustworthy Online Controlled Experiments (Kohavi, Tang, Xu, 2020) dùng khái niệm này cho các thử nghiệm trên sản phẩm số. Trong game: làm trùm 2 dễ hơn để giảm người bỏ, nhưng tỉ lệ thắng ngay lần đầu không được vượt mức đội đặt ra, vì cảm giác vượt qua trùm khó là một phần của game; thêm phần thưởng để giữ chân, nhưng phàn nàn về cày cuốc không được tăng. Viết chỉ số bảo vệ <b>trước</b> khi xem kết quả, để không tự bào chữa sau.</p>

<h3>Dữ liệu tối thiểu và quyền riêng tư</h3>
<p>Mỗi trường dữ liệu là một trách nhiệm. Quy định chung về bảo vệ dữ liệu của Liên minh châu Âu (GDPR) có nguyên tắc <b>tối thiểu hoá dữ liệu</b>: chỉ thu thập những gì cần cho mục đích đã nêu. Đây là thói quen tốt ở mọi thị trường:</p>
<ul>
<li>Dùng mã người chơi ngẫu nhiên, không ghi tên, thư điện tử, số điện thoại.</li>
<li>Không ghi nội dung trò chuyện, không ghi vị trí thật của người chơi; vị trí trong màn chơi là đủ.</li>
<li>Đặt thời hạn giữ dữ liệu thô; nói rõ cho người chơi biết game ghi gì, để làm gì.</li>
<li>Game có trẻ em chơi cần cẩn thận hơn; luật mỗi nước khác nhau và hay đổi, hãy hỏi người phụ trách pháp lý.</li>
</ul>
<p>Câu hỏi thiết kế là bộ lọc: sự kiện không phục vụ câu hỏi nào thì không ghi.</p>

<h3>Số liệu nói “cái gì”, playtest nói “vì sao”</h3>
<p>Dữ liệu từ hàng nghìn người cho biết <b>cái gì</b> xảy ra và <b>ở đâu</b>: 46% cái chết ở trùm 2 do một đòn. Nó không cho biết <b>vì sao</b>: người chơi không thấy đòn, thấy mà không hiểu cách né, hay nút né bị trễ? Năm người chơi thử, được quan sát và hỏi đúng cách (bài Đọc người chơi: cảm xúc, hành vi và lời nói), sẽ trả lời câu đó. Vòng làm việc: số liệu chỉ chỗ, playtest giải thích, sửa, số liệu kiểm lại.</p>

<div class="case"><b>Case study: Replica Island và vài sự kiện đơn giản</b><p>Replica Island là một game đi cảnh trên Android do Chris Pruett phát triển. Trong bài “Hot Failure: Tuning Gameplay With Simple Player Metrics” (Gamasutra, 2010), ông kể game chỉ gửi về vài loại sự kiện rất đơn giản, chủ yếu là chỗ người chơi chết và lúc họ qua màn. Vẽ các điểm chết lên bản đồ từng màn, ông thấy những chỗ chết dồn thành cục, chỉ ra các đoạn thiết kế có vấn đề, rồi sửa các màn đó trong bản cập nhật. Bài học: vài sự kiện chọn đúng câu hỏi có giá trị hơn hàng trăm sự kiện ghi cho đủ.</p></div>

<div class="deep">
<h3>Vì sao đi từ câu hỏi lại hiệu quả: góc nhìn chiều sâu</h3>
<p><b>Mục tiêu, câu hỏi, chỉ số.</b> Ngành phần mềm có cách làm tên là Goal-Question-Metric (Basili và cộng sự, 1994): viết mục tiêu, tách thành câu hỏi, rồi mới chọn chỉ số trả lời câu hỏi. Google có khung HEART (Rodden, Hutchinson, Fu, 2010) với ý tương tự: mục tiêu, tín hiệu, rồi chỉ số. Cả hai chống thói quen đo thứ dễ đo thay vì thứ cần biết.</p>
<p><b>Khi chỉ số thành mục tiêu.</b> Luật Goodhart nói rằng khi một con số bị biến thành mục tiêu, người ta sẽ tìm cách đẩy nó lên, và nó thôi phản ánh đúng điều nó từng đo. Đội được giao “tăng thời gian chơi mỗi ngày” có thể thêm thời gian chờ và đoạn đi bộ dài: con số tăng, game tệ đi. Vì vậy chỉ số chính luôn cần chỉ số bảo vệ đi kèm.</p>
<p><b>Dữ liệu cũng có thiên kiến.</b> Bạn chỉ thấy những gì mình chọn ghi. Chỉ ghi cái chết thì không thấy người bỏ đi giữa màn khi chưa chết lần nào.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Ghi hết cho chắc.”</b> Ghi nhiều làm chậm phân tích, tăng rủi ro quyền riêng tư, mà vẫn thiếu đúng tham số cần.</li>
<li><b>“Có số liệu thì khỏi playtest.”</b> Số liệu cho biết chỗ; chỉ quan sát mới cho biết lý do.</li>
<li><b>“Chỉ số báo trước tăng là kết quả sẽ tăng.”</b> Có khi tỉ lệ qua trùm tăng mà người chơi vẫn bỏ sau đó vì lý do khác.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Ghi chi tiết hay ghi gọn:</b> ghi vị trí mỗi giây cho bản đồ đường đi đẹp nhưng tốn; ghi ở khoảnh khắc quan trọng (chết, qua màn, thoát) rẻ hơn và thường đủ.</li>
<li><b>Thêm sự kiện sớm hay muộn:</b> thêm muộn thì mất dữ liệu của những người chơi đầu tiên; thêm quá sớm thì dễ ghi thứ về sau không ai dùng.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: lập kế hoạch đo cho một câu hỏi</h3>
<ol>
<li><b>Viết câu hỏi thiết kế</b> và quyết định nó dẫn tới.</li>
<li><b>Viết ít nhất ba giả thuyết</b>, mỗi giả thuyết kèm “nếu đúng thì số liệu sẽ trông thế nào”.</li>
<li><b>Chọn chỉ số chính, chỉ số báo trước và chỉ số bảo vệ</b>, kèm ngưỡng hành động.</li>
<li><b>Viết bảng sự kiện:</b> tên, khi nào bắn, tham số, câu hỏi nó trả lời. Gạch mọi dòng không trả lời câu hỏi nào.</li>
<li><b>Soát quyền riêng tư:</b> bỏ mọi trường nhận ra được người thật.</li>
<li><b>Chơi thử bản dựng và soát dữ liệu</b> trước khi phát hành.</li>
<li><b>Hẹn lịch playtest</b> để giải thích những gì số liệu chỉ ra.</li>
</ol>
<h3>Ví dụ làm mẫu: “Ấn Lửa Rừng Tro”</h3>
<p>Game giả định: hành động nhập vai góc nhìn từ trên xuống. Câu hỏi: <b>vì sao người chơi bỏ ở trùm thứ hai, Mẹ Nhện Tro?</b> Bảng sự kiện:</p>
<table><tr><th>Tên sự kiện</th><th>Khi nào bắn</th><th>Tham số</th><th>Câu hỏi nó trả lời</th></tr>
<tr><td>boss_started</td><td>Cửa sương đóng lại sau lưng người chơi</td><td>boss_id, attempt_no, player_level, potion_count</td><td>Người chơi tới nơi khi còn yếu không? Thử bao nhiêu lần?</td></tr>
<tr><td>boss_ended</td><td>Trận kết thúc vì bất kỳ lý do gì</td><td>boss_id, attempt_no, result, duration_s, boss_hp_left_pct</td><td>Tỉ lệ thắng mỗi lần thử, thua ở giai đoạn nào?</td></tr>
<tr><td>player_died</td><td>Máu nhân vật về 0</td><td>zone_id, source_attack_id, x, y</td><td>Đòn nào gây chết nhiều nhất, có giảm khi thử lại không?</td></tr>
<tr><td>checkpoint_left</td><td>Rời điểm hồi sinh gần trùm</td><td>checkpoint_id</td><td>Mất bao lâu để quay lại cửa trùm sau mỗi lần thua?</td></tr>
<tr><td>session_ended</td><td>Thoát ra menu hoặc đóng game</td><td>last_zone_id, seconds_since_last_death</td><td>Người chơi có bỏ đi ngay sau khi thua không?</td></tr></table>
<p><b>Tuần đầu:</b> 2.000 người tới trùm 2. 1.240 người thắng (62%), 600 người ngừng chơi (30%), 160 người vẫn đang thử (8%). Có 9.000 lần chết ở trùm 2, trung bình 4,5 lần mỗi người tới nơi. Cấp nhân vật khi vào trận gần như như nhau giữa người thắng và người bỏ, nên giả thuyết “tới nơi khi còn yếu” yếu đi. Quay lại cửa trùm mất khoảng 40 giây, chưa phải vấn đề lớn.</p>
<table><tr><th>Lần thử</th><th>Số lần chết</th><th>Do “Mưa tơ”</th><th>Do “Cắn lao”</th></tr>
<tr><td>1–2</td><td>4.000</td><td>48% (1.920)</td><td>34% (1.360)</td></tr>
<tr><td>3–5</td><td>3.000</td><td>46% (1.380)</td><td>21% (630)</td></tr>
<tr><td>6 trở lên</td><td>2.000</td><td>42% (840)</td><td>13% (260)</td></tr>
<tr><td><b>Tổng</b></td><td><b>9.000</b></td><td><b>46% (4.140)</b></td><td><b>25% (2.250)</b></td></tr></table>
<h3>Mổ xẻ: bảng này nói gì?</h3>
<ul>
<li><b>“Cắn lao” học được:</b> phần cái chết do nó giảm từ 34% xuống 13% khi người chơi thử lại. Đòn khó nhưng công bằng.</li>
<li><b>“Mưa tơ” gần như không học được:</b> sau sáu lần thử nó vẫn gây 42% cái chết. Đó là dấu hiệu của đòn khó đọc, không phải đòn khó.</li>
<li><b>Playtest giải thích:</b> 4 trên 5 người chơi thử không thấy bóng tơ trên nền tro xám; hai người nói “chết mà không biết vì sao”.</li>
<li><b>Thay đổi:</b> vòng đỏ mờ trên nền và tiếng rít báo trước 0,6 giây; không giảm sát thương.</li>
<li><b>Chỉ số chính:</b> phần cái chết do “Mưa tơ” ở lần thử 6 trở lên dưới 25%. <b>Báo trước:</b> tỉ lệ thắng trùm 2 trong 5 lần thử đầu. <b>Báo sau:</b> tỉ lệ còn chơi sau 7 ngày của người tới trùm 2. <b>Bảo vệ:</b> tỉ lệ thắng ngay lần đầu dưới 15%, trung bình lần thử không dưới 3.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Ghi sự kiện trước rồi mới nghĩ câu hỏi</li><li>Thiếu tham số quan trọng như lần thử thứ mấy hoặc đòn gây chết</li><li>Không ghi phiên bản bản dựng nên không so được trước và sau</li><li>Báo cáo bằng tổng số thay vì tỉ lệ</li><li>Không có chỉ số bảo vệ, làm game dễ đi mà không ai nhận ra</li><li>Ghi thông tin nhận ra được người thật</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi sự kiện trả lời ít nhất một câu hỏi đã viết ra</li><li>Có ít nhất ba giả thuyết trước khi xem số liệu</li><li>Mỗi chỉ số có ngưỡng hành động</li><li>Có chỉ số báo trước, chỉ số báo sau và chỉ số bảo vệ</li><li>Tên sự kiện theo một mẫu chung, có định nghĩa bằng chữ</li><li>Không có trường dữ liệu cá nhân thừa</li><li>Có lịch playtest để giải thích số liệu</li></ul>
</div>`,
    takeaways: [
      "Kế hoạch đo đi từ câu hỏi thiết kế, qua giả thuyết và chỉ số, rồi mới tới sự kiện cần ghi",
      "Sự kiện tốt có tên theo một mẫu chung, định nghĩa lúc bắn rõ ràng và đủ tham số để tách các giả thuyết",
      "Chỉ số dẫn tới quyết định thường là tỉ lệ ở một chỗ cụ thể; luôn đi kèm chỉ số báo trước, báo sau và chỉ số bảo vệ",
      "Ghi dữ liệu tối thiểu, và dùng playtest để hiểu vì sao sau khi số liệu chỉ ra ở đâu"
    ],
    exercise: "Chọn một chỗ trong game của bạn (hoặc game bạn biết rõ) nơi bạn nghi người chơi bỏ cuộc. Viết câu hỏi thiết kế, ba giả thuyết, các chỉ số phân biệt được ba giả thuyết đó, rồi lập bảng 4–6 sự kiện với tên, lúc bắn, tham số và câu hỏi mỗi sự kiện trả lời. Thêm một chỉ số bảo vệ.",
    quiz: [
      { q: "Bước đầu tiên đúng khi lập kế hoạch đo cho một bản chơi thử là gì?", o: ["Ghi mọi sự kiện có thể, phân tích sau", "Viết câu hỏi thiết kế cần trả lời", "Chọn công cụ phân tích dữ liệu", "Làm bảng điều khiển thật đẹp mắt"], a: 1, e: "Câu hỏi quyết định cần chỉ số nào và cần ghi sự kiện nào; ghi trước rồi mới hỏi thường thiếu đúng tham số cần." },
      { q: "Chỉ số nào là chỉ số phù phiếm rõ nhất?", o: ["Tỉ lệ thắng trùm theo lần thử", "Tỉ lệ bỏ game ngay sau trận thua", "Thời gian trung vị qua từng màn", "Tổng giờ chơi của mọi người chơi"], a: 3, e: "Tổng giờ chơi gần như luôn tăng và không chỉ ra chỗ nào cần sửa; ba lựa chọn kia là tỉ lệ gắn với một chỗ cụ thể." },
      { q: "Có 9.000 lần chết ở một trùm, 4.140 lần do một đòn. Đòn đó chiếm bao nhiêu phần trăm?", o: ["41%", "64%", "46%", "54%"], a: 2, e: "4.140 / 9.000 = 0,46 = 46%. Muốn biết đòn có học được không, xem tiếp phần trăm này thay đổi thế nào qua các lần thử." },
      { q: "Một đòn vẫn gây khoảng 42% cái chết sau sáu lần thử. Điều đó gợi ý gì nhất?", o: ["Đòn khó đọc, người chơi không học được", "Đòn khó nhưng công bằng, nên giữ nguyên", "Người chơi tới trùm khi nhân vật còn yếu", "Điểm hồi sinh đặt quá xa cửa vào trùm"], a: 0, e: "Một đòn khó nhưng đọc được sẽ giảm dần khi người chơi thử lại; đòn giữ nguyên tỉ lệ thường là đòn khó nhìn hoặc khó hiểu, cần playtest để xác nhận." },
      { q: "Vì sao cần viết chỉ số bảo vệ trước khi xem kết quả?", o: ["Để báo cáo có thêm nhiều con số đẹp", "Để không tự bào chữa khi thấy kết quả", "Để thay thế hẳn cho chỉ số chính", "Để lập trình viên bớt phải ghi sự kiện"], a: 1, e: "Viết trước giữ cho đội trung thực: nếu thay đổi làm xấu thứ không được xấu, đội đã cam kết từ trước là sẽ coi đó là vấn đề." }
    ]
  });

  // ───────────────────────── da2 ─────────────────────────
  add({
    id: "da2", tier: 4, core: true, time: "50 phút",
    title: "Đọc phễu, tỉ lệ giữ chân và nhóm người chơi",
    summary: "Bài này dạy designer đọc các biểu đồ quen thuộc mà không tự lừa mình: phễu màn chơi và chỗ người chơi rơi rụng, tỉ lệ quay lại D1, D7, D30 và bảng nhóm theo ngày cài, hình dạng đường giữ chân, trung bình và trung vị, tách người chơi theo hành vi, nghịch lý Simpson, thiên kiến kẻ sống sót, rồi biến một biểu đồ thành giả thuyết thiết kế và một buổi playtest.",
    goals: [
      "Đọc phễu theo tỉ lệ từng bước để tìm đúng chỗ người chơi rơi rụng",
      "Đọc bảng nhóm theo ngày cài và hình dạng đường giữ chân",
      "Nhận ra bẫy trung bình, nghịch lý Simpson và thiên kiến kẻ sống sót",
      "Biến một biểu đồ thành giả thuyết thiết kế có thể kiểm bằng playtest"
    ],
    body: `
<h3>Hiện tượng: “tuần này tệ hơn, chắc bản vá làm hỏng”</h3>
<p>Một đội làm game giải đố kinh dị nhìn bảng điều khiển sáng thứ Hai: tỉ lệ người mới quay lại ngày hôm sau giảm từ 41% xuống 39%. Một người đề nghị gỡ bản vá vừa ra. Một người khác tách số liệu theo nguồn người chơi và thấy cả nhóm tự tìm tới lẫn nhóm đến từ quảng cáo đều <b>tốt hơn</b> tuần trước. Con số chung giảm chỉ vì tuần này có nhiều người từ quảng cáo hơn. Nếu đội gỡ bản vá, họ đã bỏ đi một thay đổi tốt.</p>
<p>Đọc dữ liệu không khó vì phép tính; nó khó vì có nhiều cách để một con số đúng kể một câu chuyện sai. Bài này đi qua các biểu đồ designer gặp nhiều nhất và các bẫy đi kèm. Các chỉ số kinh doanh như số người chơi mỗi ngày, doanh thu trung bình mỗi người và giá trị trọn đời đã có ở bài Chỉ số kinh doanh của game; ở đây ta tập trung vào chỗ chúng chạm tới thiết kế.</p>

<h3>Phễu: đọc từng bước, không đọc từ đầu</h3>
<p><b>Phễu</b> (funnel) đếm số người còn lại sau mỗi bước theo thứ tự: mở game, xong hướng dẫn, xong màn 1, màn 2 và tiếp theo. Có hai cách đọc:</p>
<ul>
<li><b>So với lúc đầu:</b> bao nhiêu phần trăm người mở game đã tới bước này. Con số này luôn giảm, nên mọi bước sau trông đều “tệ”.</li>
<li><b>So với bước ngay trước:</b> bao nhiêu phần trăm người tới bước trước đã qua bước này. Đây mới là cách tìm chỗ hỏng: một bước bình thường giữ khoảng 90–95%, bước nào tụt hẳn xuống là nơi cần xem.</li>
</ul>
<p>Hai điều cần nhớ: phễu chỉ đúng khi mọi người đi qua các bước theo cùng thứ tự (game cho chọn đường thì phải vẽ nhiều phễu); và người “chưa qua” chưa chắc đã bỏ, có thể họ chỉ chưa chơi tới. Hãy chốt một khoảng thời gian, ví dụ “qua màn 4 trong 7 ngày đầu”.</p>

<h3>Giữ chân và bảng nhóm theo ngày cài</h3>
<p><b>Tỉ lệ giữ chân ngày N</b> (D1, D7, D30) là phần trăm người cài game vào một ngày và quay lại chơi vào ngày thứ N sau đó. Có hai cách tính hay bị lẫn: <b>kiểu cổ điển</b> chỉ đếm người quay lại đúng ngày N; <b>kiểu cuốn chiếu</b> đếm người quay lại vào ngày N hoặc bất kỳ ngày nào sau đó. Cùng một game, kiểu cuốn chiếu luôn cho số cao hơn. Khi so với game khác hay với bài báo, hỏi trước họ tính kiểu nào.</p>
<p>Đừng gộp mọi người chơi vào một con số. Hãy chia theo <b>nhóm người chơi cùng ngày cài</b> (cohort): mọi người cài trong tuần 1 là một nhóm, tuần 2 là nhóm khác. Bảng nhóm cho thấy một bản cập nhật có làm người mới ở lại lâu hơn không, điều mà con số tổng che mất vì nó trộn người cũ với người mới.</p>

<h3>Hình dạng đường giữ chân</h3>
<p>Vẽ tỉ lệ giữ chân theo ngày cho một nhóm, bạn được một đường đi xuống. Hình dạng của nó nói nhiều hơn từng con số:</p>
<ul>
<li><b>Tụt mạnh rồi đi ngang:</b> game mất những người không hợp ngay từ đầu, rồi giữ được một nhóm nòng cốt. Đây là hình dạng của một game có vòng chơi dài hạn.</li>
<li><b>Tụt đều về gần 0:</b> không có lý do để ở lại lâu. Có thể game được làm để chơi hết rồi thôi (một game cốt truyện ngắn thì hợp lý), hoặc vòng chơi dài hạn đang thiếu.</li>
<li><b>Tụt rất mạnh ngay ngày đầu:</b> nhìn vào phần mở đầu và hướng dẫn trước tiên (bài UX trong game: onboarding và tính dễ đọc).</li>
<li><b>Có chỗ nhô lên:</b> người chơi quay lại theo nhịp, ví dụ cuối tuần hay khi có sự kiện.</li>
</ul>

<h3>Trung bình và trung vị</h3>
<p>Thời gian chơi, số lần thử, số tiền chi thường <b>lệch</b> (skewed): đa số ở mức thấp, vài người ở mức rất cao. Mười người chơi lần lượt chơi 5, 8, 10, 12, 13, 15, 18, 20, 25 và 254 phút. Trung bình là 380 / 10 = 38 phút, nhưng 9 trên 10 người chơi ít hơn 30 phút. <b>Trung vị</b> (median), tức số đứng giữa khi xếp từ nhỏ tới lớn, là (13 + 15) / 2 = 14 phút, mô tả người chơi thường gặp tốt hơn nhiều. Với dữ liệu lệch, hãy báo trung vị kèm vài mốc như 25% và 75%, và xem riêng nhóm chơi rất nhiều.</p>

<h3>Tách người chơi theo hành vi</h3>
<p>Thay vì hỏi “người chơi thích gì”, hãy chia theo việc họ đã làm: người dùng gợi ý ở màn 2 và người không dùng, người đọc nhật ký phụ và người bỏ qua. Cách này nối thẳng với các nhóm người chơi ở bài Người chơi không giống nhau. Nhưng nhớ: nhóm đọc nhật ký ở lại lâu hơn <b>không</b> có nghĩa là bắt mọi người đọc nhật ký sẽ giữ chân được họ. Có thể những người vốn thích game mới chịu đọc. Tách nhóm cho bạn giả thuyết; muốn biết nguyên nhân, cần thử nghiệm chia ngẫu nhiên (bài Playtest có phương pháp và đọc dữ liệu).</p>

<h3>Nghịch lý Simpson</h3>
<p><b>Nghịch lý Simpson</b> là khi một xu hướng xuất hiện trong từng nhóm nhưng đảo ngược khi gộp các nhóm lại. Nó xảy ra khi tỉ trọng các nhóm thay đổi. Ở ví dụ đầu bài, tuần sau tốt hơn trong cả hai nhóm nguồn, nhưng vì nhóm quảng cáo (vốn quay lại ít hơn) chiếm nhiều chỗ hơn, con số chung lại giảm. Cách phòng: mỗi khi con số chung đổi, hỏi “thành phần người chơi có đổi không?” rồi tách theo nguồn, nền tảng, quốc gia, phiên bản.</p>

<h3>Thiên kiến kẻ sống sót</h3>
<p>Dữ liệu và ý kiến bạn thu được thường đến từ những người <b>còn ở lại</b>. Khảo sát người chơi đã qua 30 ngày, họ khen màn 4 khó mà hay; nhưng những người ghét màn 4 đã bỏ đi và không còn ở đó để trả lời. Câu chuyện nổi tiếng là nhà thống kê Abraham Wald trong Thế chiến II: khi xem vết đạn trên những máy bay trở về, ông lưu ý rằng chỗ cần gia cố là chỗ không có vết đạn, vì máy bay trúng đạn ở đó đã không về được. Muốn hiểu người bỏ đi, hãy nhìn vào sự kiện cuối cùng của họ, không hỏi người ở lại.</p>

<h3>Từ biểu đồ tới giả thuyết tới playtest</h3>
<p>Một biểu đồ chỉ là điểm bắt đầu. Viết giả thuyết theo mẫu: <i>“Chúng tôi thấy [số liệu] ở [nhóm, chỗ]. Chúng tôi nghĩ nguyên nhân là [lý do]. Nếu đúng, trong playtest ta sẽ thấy [hành vi cụ thể]. Nếu sửa [thay đổi], [chỉ số] sẽ đổi từ A sang B, và [chỉ số bảo vệ] không xấu đi.”</i> Phần “trong playtest ta sẽ thấy” bắt bạn nói trước điều gì sẽ chứng minh mình sai.</p>

<div class="case"><b>Case study: đọc phễu công khai bằng thành tựu Steam</b><p>Trang của nhiều game trên Steam hiện phần trăm người chơi đã mở từng thành tựu. Với game có thành tựu gắn theo chương truyện, dãy phần trăm đó là một phễu mà ai cũng đọc được: chỗ nào tụt mạnh giữa hai chương liền nhau là chỗ đáng chơi thử để tìm lý do. Bài tập này rất hợp để luyện mắt, nhưng phải đọc thận trọng: mẫu số gồm cả người mua mà chơi rất ít, người chơi có thể tắt hoặc chơi ngoại tuyến, và thành tựu tuỳ chọn không theo thứ tự. Đó chính là các câu hỏi bạn cần đặt cho mọi phễu: ai được đếm, đếm từ lúc nào, các bước có đúng thứ tự không.</p></div>

<div class="deep">
<h3>Vì sao con số đúng vẫn kể chuyện sai: góc nhìn chiều sâu</h3>
<p><b>Ví dụ kinh điển của nghịch lý Simpson.</b> Bickel, Hammel và O'Connell (1975) xem dữ liệu tuyển sinh sau đại học năm 1973 của Đại học California, Berkeley. Gộp chung, tỉ lệ nhận hồ sơ nữ thấp hơn nam. Tách theo khoa, phần lớn các khoa không cho thấy bất lợi cho nữ; khác biệt chung chủ yếu vì nữ nộp nhiều hơn vào các khoa có tỉ lệ nhận thấp. Con số chung đúng, nhưng câu chuyện “bị đối xử bất công ở từng khoa” lại không đúng.</p>
<p><b>Câu chuyện Wald được kể đơn giản hoá.</b> Mangel và Samaniego (1984) mô tả công trình thật của Wald: một phương pháp thống kê ước lượng độ dễ tổn thương của máy bay từ dữ liệu những chiếc trở về. Hình ảnh “gia cố chỗ không có lỗ đạn” là bản kể dễ nhớ, nhưng ý cốt lõi vẫn đúng: mẫu dữ liệu bị lọc bởi chính kết quả bạn đang muốn hiểu.</p>
<p><b>Mắt người thích câu chuyện.</b> Thấy hai đường cùng đi lên, ta muốn nói đường này gây ra đường kia. Thấy một nhóm tốt hơn, ta muốn có lý do. Thói quen tốt là viết ra ít nhất hai cách giải thích cho cùng một con số trước khi chọn một.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Phễu tụt ở bước cuối là bước cuối tệ nhất.”</b> Phải so với bước ngay trước, không so với lúc đầu.</li>
<li><b>“Trung bình thời gian chơi tăng là người chơi thích hơn.”</b> Có thể chỉ vài người chơi rất nhiều kéo con số lên.</li>
<li><b>“Nhóm làm việc X giữ chân tốt hơn, vậy ép mọi người làm X.”</b> Tương quan chưa phải nguyên nhân.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Tách nhóm nhỏ hay giữ nhóm lớn:</b> tách nhiều thì thấy rõ khác biệt, nhưng mỗi nhóm ít người và dễ thấy khác biệt do ngẫu nhiên.</li>
<li><b>Chờ D30 hay quyết định theo D1, D7:</b> chờ thì chắc hơn nhưng chậm; quyết theo số sớm thì nhanh nhưng phải kiểm lại sau.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: đọc một bảng số liệu trước khi kết luận</h3>
<ol>
<li><b>Hỏi ai được đếm:</b> nhóm nào, từ ngày nào, phiên bản nào, tính kiểu nào.</li>
<li><b>Đọc phễu theo bước ngay trước</b> và đánh dấu bước tụt bất thường.</li>
<li><b>Đọc bảng nhóm theo hàng</b> (một nhóm qua thời gian) rồi theo cột (các nhóm ở cùng ngày N).</li>
<li><b>Con số chung đổi thì tách</b> theo nguồn, nền tảng, phiên bản để kiểm nghịch lý Simpson.</li>
<li><b>Với dữ liệu lệch, xem trung vị</b> và nhóm chơi rất nhiều riêng.</li>
<li><b>Viết giả thuyết theo mẫu</b> và hẹn playtest.</li>
</ol>
<h3>Ví dụ làm mẫu: “Đèn Dầu Dưới Hầm”</h3>
<p>Game giả định: giải đố kinh dị, mỗi màn vài phút. Phễu của 10.000 người cài đầu tiên (bản 1.0, tuần 1 và 2):</p>
<table><tr><th>Bước</th><th>Số người</th><th>So với bước trước</th><th>So với lúc đầu</th></tr>
<tr><td>Mở game lần đầu</td><td>10.000</td><td></td><td>100%</td></tr>
<tr><td>Xong hướng dẫn</td><td>8.600</td><td>86,0%</td><td>86,0%</td></tr>
<tr><td>Xong màn 1</td><td>8.000</td><td>93,0%</td><td>80,0%</td></tr>
<tr><td>Xong màn 2</td><td>7.360</td><td>92,0%</td><td>73,6%</td></tr>
<tr><td>Xong màn 3</td><td>6.920</td><td>94,0%</td><td>69,2%</td></tr>
<tr><td>Xong màn 4</td><td>4.100</td><td><b>59,2%</b></td><td>41,0%</td></tr>
<tr><td>Xong màn 5</td><td>3.850</td><td>93,9%</td><td>38,5%</td></tr>
<tr><td>Xong màn 6</td><td>3.620</td><td>94,0%</td><td>36,2%</td></tr></table>
<p>Màn 4 (câu đố bánh răng) chỉ giữ 59,2%, trong khi các màn khác giữ 92–94%. Trong 2.820 người không qua màn 4, 1.950 người (69%) thoát game ngay giữa màn. Giả thuyết: người chơi không nhận ra bánh răng xoay được. Playtest 5 người: 3 người bấm vào cửa nhiều lần, không chạm bánh răng. Bản 1.1 cho bánh răng kêu lách cách và rung nhẹ khi đèn chiếu vào.</p>
<p><b>Bảng nhóm theo tuần cài</b> (bản 1.1 ra đầu tuần 3, quảng cáo chạy từ tuần 4):</p>
<table><tr><th>Tuần cài</th><th>Số người</th><th>D1</th><th>D7</th><th>D30</th></tr>
<tr><td>Tuần 1</td><td>4.000</td><td>37,0%</td><td>15,0%</td><td>6,0%</td></tr>
<tr><td>Tuần 2</td><td>6.000</td><td>36,0%</td><td>14,0%</td><td>5,6%</td></tr>
<tr><td>Tuần 3</td><td>4.500</td><td>41,2%</td><td>18,0%</td><td>chưa đủ ngày</td></tr>
<tr><td>Tuần 4</td><td>6.000</td><td>38,7%</td><td>15,0%</td><td>chưa đủ ngày</td></tr></table>
<h3>Mổ xẻ: tuần 4 tệ hơn tuần 3?</h3>
<table><tr><th>Nguồn</th><th>Tuần 3: người · D1</th><th>Tuần 4: người · D1</th></tr>
<tr><td>Tự tìm tới</td><td>3.500 · 1.505 (43,0%)</td><td>2.000 · 880 (44,0%)</td></tr>
<tr><td>Quảng cáo</td><td>1.000 · 350 (35,0%)</td><td>4.000 · 1.440 (36,0%)</td></tr>
<tr><td><b>Chung</b></td><td><b>4.500 · 1.855 (41,2%)</b></td><td><b>6.000 · 2.320 (38,7%)</b></td></tr></table>
<ul>
<li><b>Tách ra:</b> tuần 4 tốt hơn tuần 3 ở cả hai nguồn. Con số chung giảm vì nhóm quảng cáo tăng từ 1.000 lên 4.000 người. Đây là nghịch lý Simpson.</li>
<li><b>Bản 1.1 có tác dụng không?</b> D1 tăng từ 36–37% lên khoảng 41–44% ở nhóm tự tìm tới. Đây là dấu hiệu tốt, nhưng thời điểm trùng nhau chưa đủ chứng minh; cần xem riêng tỉ lệ qua màn 4 của bản 1.1 và chờ D30.</li>
<li><b>Bước tiếp:</b> theo dõi D7 và D30 theo nguồn; với nhóm quảng cáo, xem phễu riêng để biết họ rơi ở hướng dẫn hay ở màn 4.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Đọc phễu so với lúc đầu nên thấy bước nào cũng tệ</li><li>Gộp mọi người chơi vào một con số giữ chân</li><li>So giữ chân với game khác mà không hỏi cách tính</li><li>Báo trung bình cho dữ liệu lệch</li><li>Kết luận nguyên nhân từ một nhóm hành vi</li><li>Chỉ khảo sát người còn ở lại</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Biết rõ ai được đếm, từ lúc nào, tính kiểu nào</li><li>Phễu có tỉ lệ so với bước trước</li><li>Giữ chân đọc theo nhóm ngày cài</li><li>Con số chung đổi thì đã tách theo nguồn và phiên bản</li><li>Dữ liệu lệch được báo bằng trung vị</li><li>Có giả thuyết theo mẫu và lịch playtest</li></ul>
</div>`,
    takeaways: [
      "Đọc phễu theo tỉ lệ so với bước ngay trước để tìm đúng chỗ người chơi rơi rụng",
      "Giữ chân phải đọc theo nhóm cùng ngày cài, và phải biết đang tính kiểu cổ điển hay cuốn chiếu",
      "Dữ liệu lệch cần trung vị; con số chung đổi thì tách nhóm để tránh nghịch lý Simpson; người bỏ đi không trả lời khảo sát",
      "Mỗi biểu đồ chỉ là điểm bắt đầu cho một giả thuyết có thể kiểm bằng playtest"
    ],
    exercise: "Chọn một game trên Steam có thành tựu gắn theo chương. Ghi phần trăm từng chương thành một phễu, tính tỉ lệ so với chương trước, chọn bước tụt mạnh nhất, viết hai cách giải thích và một giả thuyết theo mẫu “chúng tôi thấy, chúng tôi nghĩ, trong playtest ta sẽ thấy”. Ghi rõ ba điều có thể làm phễu này sai lệch.",
    quiz: [
      { q: "Vì sao nên đọc phễu theo tỉ lệ so với bước ngay trước?", o: ["Vì số so với lúc đầu luôn tính sai", "Vì nó chỉ ra bước tụt bất thường", "Vì người phân tích quen dùng cách đó", "Vì nó luôn cho con số cao và đẹp hơn"], a: 1, e: "Số so với lúc đầu luôn giảm nên bước nào cũng trông tệ; so với bước trước mới cho thấy bước nào tụt khác thường." },
      { q: "Mười người chơi 5, 8, 10, 12, 13, 15, 18, 20, 25 và 254 phút. Trung vị là bao nhiêu?", o: ["38 phút", "13 phút", "15 phút", "14 phút"], a: 3, e: "Xếp theo thứ tự, hai số giữa là 13 và 15, trung vị = 14 phút. Trung bình là 38 phút vì một người chơi 254 phút kéo lên." },
      { q: "D1 chung giảm từ 41,2% xuống 38,7%, nhưng cả hai nguồn người chơi đều tăng. Chuyện gì xảy ra?", o: ["Tỉ trọng các nhóm đã thay đổi", "Bản vá mới đã làm hỏng game", "Dữ liệu chắc chắn đã bị ghi sai", "Người chơi cũ bỏ game hàng loạt"], a: 0, e: "Đây là nghịch lý Simpson: nhóm quay lại ít hơn chiếm nhiều chỗ hơn, nên con số chung giảm dù từng nhóm đều tốt lên." },
      { q: "Người đọc nhật ký phụ có D7 là 24%, người không đọc là 12%. Kết luận nào thận trọng nhất?", o: ["Bắt buộc mọi người phải đọc nhật ký phụ", "Bỏ nhật ký vì chỉ có ít người đọc nó", "Mới là giả thuyết, cần thử ngẫu nhiên", "Nhật ký phụ làm giữ chân tăng gấp đôi"], a: 2, e: "Có thể người vốn thích game mới chịu đọc nhật ký; tương quan chỉ cho giả thuyết, nguyên nhân cần thử nghiệm chia ngẫu nhiên." },
      { q: "Khảo sát người chơi đã qua 30 ngày cho thấy họ thích màn 4 khó. Bẫy nào cần nhớ?", o: ["Hiệu ứng mỏ neo trong lúc khảo sát", "Thiên kiến kẻ sống sót trong mẫu", "Nghịch lý Simpson giữa các nhóm", "Luật Goodhart với chỉ số giữ chân"], a: 1, e: "Những người ghét màn 4 đã bỏ đi nên không có mặt trong khảo sát; muốn hiểu họ, xem sự kiện cuối cùng của họ." }
    ]
  });

  // ───────────────────────── Thực hành ─────────────────────────
  G.practice = G.practice || {};
  G.practice.da1 = {
    ex: { title: "Kế hoạch đo trùm 2 của “Ấn Lửa Rừng Tro”", html: `
<p><b>Câu hỏi:</b> vì sao người chơi bỏ ở trùm 2? <b>Giả thuyết:</b> trùm quá khó · tới nơi khi còn yếu · đi bộ lại quá lâu · có đòn khó đọc.</p>
<table><tr><th>Sự kiện</th><th>Khi nào bắn</th><th>Tham số</th><th>Trả lời câu hỏi</th></tr>
<tr><td>boss_started</td><td>Cửa sương đóng</td><td>boss_id, attempt_no, player_level</td><td>Có tới nơi khi còn yếu không?</td></tr>
<tr><td>boss_ended</td><td>Trận kết thúc</td><td>result, duration_s, boss_hp_left_pct</td><td>Tỉ lệ thắng mỗi lần thử</td></tr>
<tr><td>player_died</td><td>Máu về 0</td><td>source_attack_id, x, y</td><td>Đòn nào giết nhiều, có học được không?</td></tr>
<tr><td>session_ended</td><td>Thoát game</td><td>last_zone_id, seconds_since_last_death</td><td>Có bỏ ngay sau khi thua không?</td></tr></table>
<p>Kết quả: “Mưa tơ” gây 46% cái chết (4.140 / 9.000) và vẫn 42% ở lần thử 6 trở lên. Chỉ số chính: dưới 25% ở lần thử 6 trở lên. Bảo vệ: thắng ngay lần đầu dưới 15%.</p>` },
    steps: [
      "Chọn một chỗ người chơi có thể bỏ cuộc và viết câu hỏi thiết kế cùng quyết định nó dẫn tới",
      "Viết ít nhất ba giả thuyết, mỗi giả thuyết kèm số liệu sẽ trông thế nào nếu nó đúng",
      "Chọn chỉ số chính, chỉ số báo trước, chỉ số báo sau và chỉ số bảo vệ, kèm ngưỡng",
      "Lập bảng 4–6 sự kiện: tên, khi nào bắn, tham số, câu hỏi nó trả lời",
      "Soát quyền riêng tư và gạch mọi sự kiện, tham số không phục vụ câu hỏi nào"
    ],
    fields: [["Câu hỏi thiết kế và quyết định nó dẫn tới", "", 2], ["Ba giả thuyết và số liệu mong đợi nếu mỗi giả thuyết đúng", "", 5], ["Bảng sự kiện (tên · khi nào bắn · tham số · câu hỏi)", "", 6], ["Chỉ số chính, báo trước, báo sau, bảo vệ và ngưỡng", "", 4]],
    check: ["Câu hỏi đủ hẹp để dẫn tới một quyết định", "Mỗi giả thuyết có số liệu phân biệt được nó với giả thuyết khác", "Mỗi sự kiện có lúc bắn rõ ràng và đủ tham số", "Có chỉ số bảo vệ viết trước khi xem kết quả", "Không có trường dữ liệu nhận ra được người thật"]
  };
  G.practice.da2 = {
    ex: { title: "Đọc phễu và bảng nhóm của “Đèn Dầu Dưới Hầm”", html: `
<table><tr><th>Bước</th><th>Số người</th><th>So với bước trước</th></tr>
<tr><td>Xong màn 3</td><td>6.920</td><td>94,0%</td></tr>
<tr><td>Xong màn 4</td><td>4.100</td><td><b>59,2%</b></td></tr>
<tr><td>Xong màn 5</td><td>3.850</td><td>93,9%</td></tr></table>
<p><b>Giả thuyết:</b> chúng tôi thấy màn 4 chỉ giữ 59,2% người chơi, 69% người không qua thoát ngay giữa màn. Chúng tôi nghĩ họ không nhận ra bánh răng xoay được. Nếu đúng, trong playtest ta sẽ thấy người chơi bấm vào cửa mà không chạm bánh răng.</p>
<p><b>Nghịch lý Simpson:</b> D1 chung tuần 4 (38,7%) thấp hơn tuần 3 (41,2%), nhưng cả nhóm tự tìm tới (44,0% so với 43,0%) và nhóm quảng cáo (36,0% so với 35,0%) đều tăng; nhóm quảng cáo tăng từ 1.000 lên 4.000 người.</p>` },
    steps: [
      "Lấy một phễu (game của bạn, số liệu giả định hoặc thành tựu Steam) và ghi rõ ai được đếm, từ lúc nào",
      "Tính tỉ lệ so với bước trước, đánh dấu bước tụt bất thường",
      "Lập một bảng nhóm theo tuần cài với D1, D7 và tách ít nhất một nhóm theo nguồn hoặc phiên bản",
      "Kiểm xem con số chung có đổi vì thành phần người chơi đổi không",
      "Viết một giả thuyết theo mẫu và kế hoạch playtest để kiểm nó"
    ],
    fields: [["Phễu: các bước, số người, tỉ lệ so với bước trước", "", 6], ["Bảng nhóm theo tuần cài và phần tách theo nguồn hoặc phiên bản", "", 5], ["Bẫy đã kiểm (trung bình, Simpson, kẻ sống sót) và kết luận", "", 4], ["Giả thuyết theo mẫu và kế hoạch playtest", "", 4]],
    check: ["Tỉ lệ phễu tính so với bước trước và đúng phép tính", "Ghi rõ ai được đếm và cách tính giữ chân", "Con số chung đổi thì đã tách theo nhóm", "Dữ liệu lệch được báo bằng trung vị", "Giả thuyết nói trước điều playtest sẽ thấy nếu nó đúng"]
  };

  // ───────────────────────── Bài tập dẫn dắt ─────────────────────────
  G.guided = G.guided || {};
  G.guided.da1 = {
    ctx: "Một game hành động nhập vai sắp mở bản chơi thử rộng. 30% người tới trùm thứ hai ngừng chơi ở đó. Lập trình viên hỏi nên ghi sự kiện gì. Bạn nghi có bốn nguyên nhân: trùm quá khó, người chơi tới nơi khi nhân vật còn yếu, điểm hồi sinh quá xa, hoặc có một đòn khó đọc. Đội muốn biết nên sửa gì mà không làm trùm mất đi cảm giác khó và đáng vượt qua.",
    qs: [
      { q: "Câu hỏi thiết kế nào đủ hẹp để dẫn tới quyết định?", o: ["Người chơi có thích game này không?", "Vì sao người chơi bỏ ở trùm hai?", "Game có đủ nội dung cho mọi người?", "Đồ hoạ của game có đủ đẹp hay chưa?"], a: 1, e: "Câu hỏi gắn với một chỗ cụ thể và một quyết định (sửa trùm hay không) mới cho biết cần đo gì." },
      { q: "Tham số nào cần thêm vào sự kiện chết để kiểm giả thuyết “có đòn khó đọc”?", o: ["Tên tài khoản của người chơi", "Màu áo giáp nhân vật đang mặc", "Mã đòn gây ra cái chết", "Âm lượng game người chơi chọn"], a: 2, e: "Biết đòn nào gây chết, và phần trăm đó đổi thế nào qua các lần thử, mới tách được đòn khó đọc với đòn khó." },
      { q: "Muốn biết người chơi bỏ đi ngay sau khi thua, cần sự kiện nào?", o: ["Thoát game, kèm giây kể từ lần chết", "Mở cửa hàng, kèm số vàng đang mang theo", "Đổi vũ khí, kèm mã của vũ khí vừa chọn", "Lên cấp, kèm cấp độ hiện tại của nhân vật"], a: 0, e: "Sự kiện thoát game kèm số giây kể từ lần chết gần nhất cho biết người chơi có rời game ngay sau trận thua không." },
      { q: "Chỉ số nào là chỉ số báo trước hợp lý cho thay đổi ở trùm 2?", o: ["Điểm đánh giá trên cửa hàng sau 3 tháng", "Tỉ lệ còn chơi sau 30 ngày", "Tổng doanh thu của cả quý sau", "Tỉ lệ thắng trong 5 lần thử đầu"], a: 3, e: "Tỉ lệ thắng ở các lần thử đầu thay đổi ngay sau bản vá; ba lựa chọn kia là kết quả đến muộn." },
      { q: "Chỉ số bảo vệ nào giữ được cảm giác trùm khó và đáng vượt qua?", o: ["Tỉ lệ thắng ngay lần đầu dưới 15%", "Tổng số trận trùm được đánh mỗi ngày", "Số sự kiện ghi được mỗi giờ chơi", "Số người tải bản chơi thử mỗi tuần"], a: 0, e: "Nếu sửa xong mà quá nhiều người thắng ngay lần đầu, trùm đã mất phần thử thách; đó là thứ không được xấu đi." },
      { q: "Lập trình viên đề nghị ghi thêm thư điện tử người chơi vào mọi sự kiện. Phản hồi hợp lý nhất?", o: ["Đồng ý, thêm thông tin thì càng tốt", "Đồng ý nhưng chỉ cho người ở châu Âu", "Không, mã ngẫu nhiên đủ cho câu hỏi", "Không ghi gì cả cho an toàn tuyệt đối"], a: 2, e: "Câu hỏi thiết kế không cần biết người chơi là ai; tối thiểu hoá dữ liệu nghĩa là dùng mã ngẫu nhiên." }
    ]
  };
  G.guided.da2 = {
    ctx: "Một game giải đố kinh dị có phễu: 6.920 người xong màn 3, 4.100 người xong màn 4, 3.850 người xong màn 5. Bảng nhóm cho thấy D1 chung tuần 4 là 38,7%, thấp hơn tuần 3 là 41,2%. Tách theo nguồn, nhóm tự tìm tới đạt 44,0% ở tuần 4 so với 43,0% ở tuần 3, nhóm quảng cáo đạt 36,0% so với 35,0%. Quảng cáo bắt đầu chạy từ tuần 4.",
    qs: [
      { q: "Tỉ lệ qua màn 4 so với bước trước là bao nhiêu?", o: ["41,0%", "59,2%", "93,9%", "68,4%"], a: 1, e: "4.100 / 6.920 ≈ 59,2%, thấp hẳn so với khoảng 92–94% ở các màn khác." },
      { q: "Đồng nghiệp muốn gỡ bản vá vì D1 chung giảm. Bạn nên nói gì?", o: ["Đồng ý gỡ bản vá ngay trong sáng hôm nay", "Chờ thêm hẳn một năm rồi mới quyết định", "Bỏ hẳn quảng cáo vì nó làm số liệu xấu đi", "Từng nguồn đều tăng, thành phần đã đổi"], a: 3, e: "Cả hai nguồn đều tốt lên; con số chung giảm vì nhóm quảng cáo chiếm nhiều chỗ hơn. Đây là nghịch lý Simpson." },
      { q: "Nên viết giả thuyết về màn 4 thế nào?", o: ["Thấy, nghĩ, playtest sẽ thấy gì", "Màn 4 khó, giảm độ khó toàn game", "Người chơi lười, không cần sửa gì", "Chờ có thêm dữ liệu rồi mới nghĩ"], a: 0, e: "Mẫu “chúng tôi thấy, chúng tôi nghĩ, trong playtest ta sẽ thấy” bắt bạn nói trước điều gì sẽ chứng minh mình sai." },
      { q: "Thời gian chơi mỗi ngày có trung bình 38 phút nhưng trung vị 14 phút. Điều đó gợi ý gì?", o: ["Dữ liệu chắc chắn đã bị ghi sai ở đâu đó", "Mọi người chơi đều chơi khoảng 38 phút", "Vài người chơi rất nhiều kéo trung bình", "Trung vị là con số luôn luôn không đáng tin"], a: 2, e: "Dữ liệu lệch: đa số chơi ít, vài người chơi rất nhiều. Trung vị mô tả người chơi thường gặp tốt hơn." },
      { q: "Muốn hiểu vì sao người chơi bỏ ở màn 4, nên nhìn vào đâu?", o: ["Khảo sát những người đã qua 30 ngày", "Sự kiện cuối của người bỏ, và playtest", "Đánh giá năm sao trên trang cửa hàng game", "Ý kiến của chính đội phát triển game"], a: 1, e: "Người ở lại không đại diện cho người bỏ đi; sự kiện cuối cùng của người bỏ và quan sát playtest mới cho thấy chuyện gì đã xảy ra." },
      { q: "Bản 1.1 ra cùng lúc D1 tăng. Kết luận nào thận trọng nhất?", o: ["Bản 1.1 chắc chắn là nguyên nhân", "Bản 1.1 không có tác dụng gì cả", "D1 tăng do may mắn, nên bỏ qua", "Dấu hiệu tốt, cần xem thêm màn 4"], a: 3, e: "Trùng thời điểm chưa đủ chứng minh; xem tỉ lệ qua màn 4 của bản 1.1 và chờ D7, D30 theo nguồn." }
    ]
  };

  // ───────────────────────── Đọc thêm ─────────────────────────
  G.references = G.references || {};
  G.references.da1 = {
    play: ["Replica Island (đọc bài “Hot Failure” của Chris Pruett rồi nghĩ xem bạn sẽ ghi sự kiện gì cho game đi cảnh của mình)", "Chọn một trận trùm bạn từng chết nhiều lần và tự ghi tay: lần thử, đòn gây chết, thời gian; xem đòn nào bạn học được, đòn nào không"],
    read: ["Game Analytics: Maximizing the Value of Player Data – Magy Seif El-Nasr, Anders Drachen, Alessandro Canossa (biên tập, 2013)", "Hot Failure: Tuning Gameplay With Simple Player Metrics – Chris Pruett (Gamasutra, 2010)", "Trustworthy Online Controlled Experiments – Ron Kohavi, Diane Tang, Ya Xu (2020)", "The Lean Startup – Eric Ries (2011, phần chỉ số phù phiếm)"]
  };
  G.references.da2 = {
    play: ["Mở trang thành tựu Steam của một game có thành tựu theo chương và vẽ phễu", "Chơi lại phần đầu một game giải đố bạn từng bỏ dở và ghi bước bạn dừng lại"],
    read: ["Sex Bias in Graduate Admissions: Data from Berkeley – Bickel, Hammel, O'Connell (Science, 1975)", "Abraham Wald's Work on Aircraft Survivability – Marc Mangel, Francisco Samaniego (1984)", "Lean Analytics – Alistair Croll, Benjamin Yoskovitz (2013)", "Game Analytics: Maximizing the Value of Player Data – Seif El-Nasr, Drachen, Canossa (biên tập, 2013)"]
  };

  // ───────────────────────── Nguồn ─────────────────────────
  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      daGameAnalytics: { t: "Game Analytics: Maximizing the Value of Player Data (sách, Springer)", by: "Magy Seif El-Nasr, Anders Drachen, Alessandro Canossa (biên tập)", y: 2013 },
      daPruett: { t: "Hot Failure: Tuning Gameplay With Simple Player Metrics (Gamasutra)", by: "Chris Pruett", y: 2010 },
      daRies: { t: "The Lean Startup (sách)", by: "Eric Ries", y: 2011 },
      daKohavi: { t: "Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (sách)", by: "Ron Kohavi, Diane Tang, Ya Xu", y: 2020 },
      daGqm: { t: "The Goal Question Metric Approach (Encyclopedia of Software Engineering)", by: "Victor Basili, Gianluigi Caldiera, H. Dieter Rombach", y: 1994 },
      daHeart: { t: "Measuring the User Experience on a Large Scale: User-Centered Metrics for Web Applications (CHI)", by: "Kerry Rodden, Hilary Hutchinson, Xin Fu", y: 2010 },
      daGdpr: { t: "Quy định chung về bảo vệ dữ liệu (GDPR, Quy định (EU) 2016/679)", by: "Liên minh châu Âu", y: 2016 },
      daBickel: { t: "Sex Bias in Graduate Admissions: Data from Berkeley (Science)", by: "P. J. Bickel, E. A. Hammel, J. W. O'Connell", y: 1975 },
      daMangel: { t: "Abraham Wald's Work on Aircraft Survivability (Journal of the American Statistical Association)", by: "Marc Mangel, Francisco Samaniego", y: 1984 },
      daLeanAnalytics: { t: "Lean Analytics (sách)", by: "Alistair Croll, Benjamin Yoskovitz", y: 2013 },
      daHuff: { t: "How to Lie with Statistics (sách)", by: "Darrell Huff", y: 1954 }
    });
    I.da1 = { tags: ["goc", "nganh", "minh-hoa", "thay-doi"], src: [S.daGameAnalytics, S.daPruett, S.daRies, S.daKohavi, S.daGqm, S.daHeart, S.daGdpr, S.gur].filter(Boolean), note: "Case study Replica Island tóm tắt theo bài viết của Chris Pruett, không dẫn số liệu cụ thể. Quy ước đặt tên sự kiện là thực hành phổ biến, mỗi studio có thể khác. Luật về dữ liệu cá nhân khác nhau giữa các nước và hay thay đổi; bài chỉ nêu nguyên tắc chung, không phải tư vấn pháp lý. Số liệu của “Ấn Lửa Rừng Tro” là số minh hoạ, đã tính lại." };
    I.da2 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.daBickel, S.daMangel, S.daLeanAnalytics, S.daGameAnalytics, S.daHuff, S.gur].filter(Boolean), note: "Câu chuyện Wald thường được kể đơn giản hoá; bài theo mô tả của Mangel và Samaniego (1984). Cách Steam tính phần trăm thành tựu có thể thay đổi, nên đọc như số tham khảo. Mức giữ 90–95% mỗi bước phễu là mốc thực hành, không phải chuẩn ngành. Số liệu của “Đèn Dầu Dưới Hầm” là số minh hoạ, đã tính lại." };
  }
})();
