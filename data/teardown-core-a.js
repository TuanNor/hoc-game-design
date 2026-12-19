// Phân tích và mổ xẻ game thành kỹ năng bắt buộc (phần A):
// - Đào sâu bài l06 "Phân tích game như một designer": phương pháp mổ xẻ dùng xuyên suốt app.
// - Bài lộ trình chính m1 (giai đoạn 2): Mổ xẻ bắt buộc 1, một cơ chế trong Hollow Knight.
// Nạp sau deep-a.js / craft-a.js (cần GD.deepen) và sau các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;

  // ───────────────────────── Đào sâu l06 ─────────────────────────
  if (G.deepen && !G._teardownCoreA) {
    G._teardownCoreA = true;
    G.deepen("l06", `
<h3>Phương pháp mổ xẻ dùng xuyên suốt app</h3>
<p>Phần này là <b>bộ khung chung</b> cho mọi bài “Mổ xẻ bắt buộc” trong lộ trình và cho khoá Mổ xẻ game. Nắm chắc nó một lần, bạn dùng được cho mọi thể loại: từ một cú chém trong game hành động tới cửa hàng trong game di động.</p>

<h3>Năm tầng phân tích</h3>
<p>Một game là nhiều vòng lồng vào nhau. Mổ xẻ tốt luôn nói rõ mình đang đứng ở tầng nào, vì cùng một câu “game này cuốn” có nguyên nhân rất khác nhau ở từng tầng.</p>
<table><tr><th>Tầng</th><th>Thời lượng</th><th>Câu hỏi chính</th><th>Ví dụ thứ cần soi</th></tr>
<tr><td>1. Từng khoảnh khắc (moment-to-moment)</td><td>Dưới 1 giây tới vài giây</td><td>Bấm nút thì cảm thấy thế nào? Đọc tình huống có dễ không?</td><td>Độ trễ đòn đánh, tiếng va chạm, khoảng bất tử khi né</td></tr>
<tr><td>2. Vòng lặp (loop)</td><td>Vài giây tới vài phút</td><td>Người chơi lặp lại chuỗi hành động nào? Mỗi vòng cho gì?</td><td>Đánh – nhặt – nâng cấp; một lượt giải đố</td></tr>
<tr><td>3. Hệ thống (system)</td><td>Một buổi chơi</td><td>Các cơ chế nối với nhau qua tài nguyên nào? Lựa chọn nào có đánh đổi?</td><td>Kinh tế tiền, cây kỹ năng, bộ trang bị</td></tr>
<tr><td>4. Meta</td><td>Nhiều buổi, cả game</td><td>Vì sao người chơi quay lại? Tiến trình dài hạn ra sao?</td><td>Mở khu mới, chơi lại sau khi phá đảo, độ khó tăng dần</td></tr>
<tr><td>5. Kinh doanh (business)</td><td>Vòng đời sản phẩm</td><td>Game bán cho ai, kiếm tiền thế nào, điều đó đổi thiết kế ra sao?</td><td>Bán đứt hay miễn phí, gói mở rộng, cửa hàng trong game</td></tr></table>
<p>Quy tắc: <b>mỗi bài mổ xẻ chọn một tầng chính</b>, chỉ chạm sang tầng khác khi cần giải thích. Bài “đòn chém của game X” ở tầng 1–2; bài “vì sao game X giữ người chơi 200 giờ” ở tầng 3–4.</p>

<h3>Chu trình: quan sát → giả thuyết → kiểm chứng bằng chơi lại</h3>
<ol>
<li><b>Quan sát:</b> ghi điều đã xảy ra, cụ thể, có mốc thời gian. “Phút 12: chết lần 3 ở cùng một chỗ, lần này lùi lại thay vì lao vào.”</li>
<li><b>Giả thuyết:</b> đoán luật nào gây ra hành vi đó. “Có lẽ vì hồi máu mất thời gian nên tôi phải tạo khoảng trống trước.”</li>
<li><b>Kiểm chứng bằng chơi lại:</b> chơi lại đúng đoạn đó và <b>cố tình làm khác</b>. Thử hồi máu ngay sát quái: bị ngắt không? Mấy lần trên năm lần thử?</li>
<li><b>Kết luận tạm:</b> giả thuyết đứng vững, bị bác, hoặc cần sửa. Ghi cả ba trường hợp, vì giả thuyết bị bác cũng là kiến thức.</li>
</ol>
<p>Bước 3 là thứ tách designer khỏi người viết cảm nhận. Người viết cảm nhận dừng ở giả thuyết; designer biến game thành phòng thí nghiệm.</p>

<h3>Tách điều mình cảm thấy khỏi lý do</h3>
<p>Cảm giác là <b>dữ liệu</b>, không phải kết luận. Ghi chúng ở hai cột riêng:</p>
<ul>
<li><b>Cột “tôi cảm thấy”:</b> “Trận trùm này căng mà không ức chế.” Không cần giải thích, chỉ cần trung thực và có mốc thời gian.</li>
<li><b>Cột “vì sao (giả thuyết)”:</b> “Mỗi lần thua tôi biết rõ mình sai ở đâu; đòn của trùm có báo trước nửa giây.” Mỗi dòng phải chỉ vào một luật hoặc một chi tiết nhìn thấy được.</li>
</ul>
<p>Nhớ lại bài thiên kiến: người ta rất giỏi bịa ra lý do nghe hợp lý cho cảm giác của chính mình. Vì vậy cột thứ hai luôn được đánh dấu là giả thuyết cho tới khi chơi lại kiểm chứng.</p>

<h3>Dùng MDA theo chiều ngược</h3>
<p>Designer làm game đi từ cơ chế tới cảm xúc. Người mổ xẻ đi <b>ngược lại</b>, vì thứ đầu tiên bạn chạm tới khi chơi là cảm xúc:</p>
<ol>
<li><b>Cảm xúc (A):</b> gọi tên chính xác. Không phải “vui” mà là “hồi hộp khi liều”, “đã tay khi dọn sạch đám đông”, “sợ vì không biết nó ở đâu”.</li>
<li><b>Hành vi (D):</b> mình đã làm gì lặp đi lặp lại khi cảm thấy vậy? Lùi lại, đứng đợi, liều lao vào, đổi trang bị?</li>
<li><b>Cơ chế (M):</b> luật nào, con số nào khiến hành vi đó hợp lý? Tìm luật nhỏ nhất mà nếu bỏ đi thì hành vi biến mất.</li>
</ol>
<p>Câu kiểm tra: “Nếu bỏ luật M, hành vi D còn không?” Nếu vẫn còn, bạn chưa tìm đúng nguyên nhân.</p>

<h3>Mẫu ghi chép mổ xẻ</h3>
<pre>GAME / PHIÊN BẢN / NỀN TẢNG:
TẦNG PHÂN TÍCH CHÍNH: (khoảnh khắc / vòng lặp / hệ thống / meta / kinh doanh)
CÂU HỎI DUY NHẤT: Vì sao ... ?

NHẬT KÝ (mốc giờ | chuyện xảy ra | tôi cảm thấy | vì sao - giả thuyết)
00:00 |                |              |

MDA NGƯỢC
  Cảm xúc chính:
  Hành vi lặp lại:
  Luật / con số gây ra:

KIỂM CHỨNG (giả thuyết | cách thử khi chơi lại | kết quả x/5)

LUẬN ĐIỂM (một câu, có chữ "vì"):
BẰNG CHỨNG (3 ý, mỗi ý chỉ vào nhật ký hoặc luật):
CÁI GIÁ (game mất gì vì lựa chọn này):
PHẢN THỰC TẾ (đổi luật X thì hành vi Y đổi thế nào):
BÀI HỌC MANG VỀ GAME CỦA TÔI (dùng được khi nào):
ĐIỀU NHÀ LÀM NÓI / ĐIỀU TÔI SUY RA (tách rõ, ghi nguồn):</pre>

<h3>Giới hạn thời gian</h3>
<p>Mổ xẻ không có điểm dừng tự nhiên, nên phải đặt hạn trước. Một mức tham khảo cho một cơ chế, tổng khoảng 3 giờ:</p>
<ul>
<li>45 phút chơi tự nhiên, chỉ ghi cột cảm giác;</li>
<li>60 phút chơi lại có chủ đích, làm thí nghiệm;</li>
<li>45 phút viết luận điểm, bằng chứng, phản thực tế;</li>
<li>30 phút rút gọn và tự soát theo checklist.</li>
</ul>
<p>Hết giờ mà chưa có luận điểm thì <b>thu hẹp câu hỏi</b>, đừng kéo dài thời gian. Câu hỏi quá rộng là nguyên nhân số một khiến bài mổ xẻ không bao giờ xong.</p>

<h3>Trình bày một bài mổ xẻ</h3>
<table><tr><th>Dạng</th><th>Khi nào dùng</th><th>Cấu trúc</th></tr>
<tr><td>Một trang</td><td>Gửi trưởng nhóm, đưa vào hồ sơ xin việc</td><td>Câu hỏi → luận điểm → 3 bằng chứng → sơ đồ nhỏ → cái giá → phản thực tế → bài học</td></tr>
<tr><td>Slide (5–7 trang)</td><td>Họp nhóm, buổi chia sẻ nội bộ</td><td>Mỗi trang một ý; trang 1 là luận điểm, trang cuối là đề xuất cho game của đội</td></tr>
<tr><td>Video (3–5 phút)</td><td>Hồ sơ online, kênh cá nhân</td><td>Đoạn chơi minh hoạ cho từng bằng chứng; nói luận điểm trong 20 giây đầu</td></tr></table>
<p>Dạng nào cũng mở bằng luận điểm, không mở bằng giới thiệu game. Người nghe là đồng nghiệp đã biết game; họ cần ý của bạn.</p>

<h3>Lỗi hay gặp</h3>
<ul>
<li><b>Mô tả thay vì giải thích:</b> “Game có hệ thống bùa với 40 món” là mô tả. “Giới hạn số ô buộc người chơi đổi bùa theo từng trận, nên hệ thống tạo quyết định lặp lại” là giải thích.</li>
<li><b>Khen:</b> “thiết kế thiên tài”, “cực kỳ tinh tế” không chứa thông tin. Thay bằng: nó làm gì, cho ai, cái giá là gì.</li>
<li><b>Chép kết luận từ bài đánh giá hoặc video:</b> nếu kết luận của bạn trùng y một video nổi tiếng mà bạn không có nhật ký riêng làm bằng chứng, đó là tóm tắt, không phải mổ xẻ. Đọc người khác <b>sau</b> khi đã viết bản của mình, rồi so.</li>
<li><b>Bỏ quên cái giá:</b> mọi lựa chọn thiết kế đều mất một thứ. Bài chỉ có điểm mạnh là bài chưa xong.</li>
<li><b>Trộn tầng:</b> nói về cảm giác tay rồi nhảy sang cách kiếm tiền trong cùng một đoạn.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Checklist trước khi gửi bài mổ xẻ</h3>
<ul>
<li>Một câu hỏi, một tầng chính, ghi rõ phiên bản game</li>
<li>Nhật ký có mốc thời gian, tách cột cảm giác và cột giả thuyết</li>
<li>Ít nhất một giả thuyết đã kiểm chứng bằng chơi lại, có kết quả x/5</li>
<li>Luận điểm một câu có chữ “vì”; ba bằng chứng chỉ vào luật hoặc nhật ký</li>
<li>Có cái giá và có phản thực tế</li>
<li>Tách rõ điều nhà làm nói (có nguồn) và điều mình suy ra</li>
<li>Bài học mang về có điều kiện áp dụng, không phải “nên làm giống”</li>
</ul>
<p><b>Thói quen của người làm nghề:</b> giữ một “sổ mổ xẻ” chung cho mọi game đã chơi, mỗi mục một trang theo mẫu trên. Sau một năm, đó là kho tham chiếu bạn mở ra mỗi khi đội hỏi “có game nào đã giải bài toán này chưa?”.</p>
</div>`,
    { q: "Theo cách dùng MDA ngược, khi phân tích bạn nên đi theo thứ tự nào?", o: ["Cơ chế → hành vi → cảm xúc", "Cảm xúc → hành vi → cơ chế", "Hành vi → cơ chế → cảm xúc", "Cơ chế → cảm xúc → hành vi"], a: 1, e: "Người phân tích chạm tới cảm xúc trước, nên đi ngược: gọi tên cảm xúc, tìm hành vi lặp lại, rồi tìm luật nhỏ nhất gây ra hành vi đó." });
  }

  // ───────────────────────── Bài m1 ─────────────────────────
  const lesson = {
    id: "m1", tier: 2, time: "60 phút",
    title: "Mổ xẻ bắt buộc 1: một cơ chế — đòn chém và hồi máu bằng linh hồn trong Hollow Knight",
    summary: "Áp dụng phương pháp của bài Phân tích game vào đúng một cơ chế: đòn chém và việc hồi máu bằng Soul trong Hollow Knight. Bài mổ xẻ vòng rủi ro – phần thưởng mà nó tạo ra, cách nó dạy người chơi đánh chủ động, bùa thay đổi nó ra sao, và cái giá. Cuối bài bạn tự mổ xẻ một cơ chế của game bạn chọn.",
    goals: [
      "Dùng năm tầng, MDA ngược và chu trình quan sát – giả thuyết – kiểm chứng trên một cơ chế thật",
      "Giải thích vì sao hồi máu bằng tài nguyên kiếm từ đánh trúng lại dạy người chơi đánh chủ động",
      "Chỉ ra cái giá và viết phản thực tế có dự đoán hành vi",
      "Tự mổ xẻ một cơ chế của game khác theo mẫu ghi chép, có ít nhất một thí nghiệm khi chơi lại"
    ],
    body: `
<h3>Vì sao bắt đầu bằng một cơ chế</h3>
<p>Người mới thường muốn phân tích “cả game”, và kết quả là một bài liệt kê dài. Bài mổ xẻ bắt buộc đầu tiên làm ngược lại: <b>một cơ chế, một câu hỏi, tầng khoảnh khắc và vòng lặp</b>. Ta dùng đúng phương pháp ở bài <a href="#/bai/l06">Phân tích game như một designer</a>: năm tầng, MDA ngược, chu trình quan sát → giả thuyết → kiểm chứng, và mẫu ghi chép.</p>
<p><b>Câu hỏi của bài:</b> Vì sao trong Hollow Knight, người chơi đang thiếu máu lại thường lao vào đánh thay vì lùi ra?</p>

<h3>Game và cơ chế</h3>
<p><b>Hollow Knight</b> (Team Cherry, 2017) là game hành động khám phá 2D (metroidvania): một hiệp sĩ nhỏ đi sâu vào vương quốc côn trùng đổ nát Hallownest. Máu được tính bằng <b>mặt nạ</b> (mask): bắt đầu với 5, nhặt mảnh để tăng dần. Chạm vào kẻ địch hay bị đánh trúng là mất mặt nạ.</p>
<p>Cơ chế ta mổ xẻ gồm hai mảnh dính vào nhau:</p>
<ul>
<li><b>Đòn chém bằng Nail</b> (thanh kiếm): tầm ngắn, chém ngang, chém lên, và khi đang trên không thì chém xuống. Chém trúng thì nhân vật bị đẩy lùi một chút. Chém xuống trúng kẻ địch, gai nhọn hay một số vật thì nhân vật <b>bật nảy lên</b> (người chơi gọi là “pogo”).</li>
<li><b>Soul</b> (linh hồn): chém trúng kẻ địch thì bình Soul đầy dần. Giữ nút <b>Focus</b> để đổi Soul lấy một mặt nạ. Khi Focus, nhân vật phải đứng trên mặt đất, đứng yên, mất một khoảng thời gian; bị đánh trúng giữa chừng là bị ngắt. Soul cũng là “đạn” của các phép như quả cầu lửa Vengeful Spirit.</li>
</ul>
<p>Theo số liệu người chơi tổng hợp trên wiki cộng đồng: mỗi đòn chém trúng cho 11 Soul, mỗi lần Focus tốn 33 Soul, bình chính chứa 99. Nghĩa là <b>khoảng 3 đòn trúng đổi được 1 mặt nạ</b> và bình đầy đủ cho 3 lần hồi. Con số chính xác không quan trọng bằng tỉ lệ: hồi máu được “trả” bằng đòn đánh.</p>

<h3>Năm tầng: cơ chế này nằm ở đâu</h3>
<table><tr><th>Tầng</th><th>Vai trò của đòn chém và Soul</th></tr>
<tr><td>Khoảnh khắc</td><td>Tầm chém ngắn, độ đẩy lùi, cú nảy khi chém xuống; khoảnh khắc đứng yên khi Focus</td></tr>
<tr><td>Vòng lặp</td><td>Đánh trúng → tích Soul → tìm khoảng trống → hồi hoặc tung phép → đánh tiếp</td></tr>
<tr><td>Hệ thống</td><td>Bùa sửa từng mắt xích của vòng; nâng cấp Nail ở thợ rèn tăng sát thương; bình Soul phụ tăng sức chứa</td></tr>
<tr><td>Meta</td><td>Chết thì để lại “bóng” (Shade) và mất hết tiền Geo cho tới khi quay lại đánh bóng; trong lúc đó sức chứa Soul cũng bị giảm</td></tr>
<tr><td>Kinh doanh</td><td>Bán đứt, không có cửa hàng trong game: không có lý do làm hồi máu tốn tiền thật. Ở tầng này cơ chế gần như “sạch”</td></tr></table>
<p>Bài này đứng ở tầng 1–2, chỉ chạm tầng 3 khi nói về bùa.</p>

<h3>MDA ngược: từ cảm xúc về luật</h3>
<ol>
<li><b>Cảm xúc:</b> căng thẳng có kiểm soát, “liều mà đáng”. Thắng trùm khi còn một mặt nạ cho cảm giác mình đã tự kiếm ra từng giọt máu.</li>
<li><b>Hành vi lặp lại:</b> khi thiếu máu, người chơi không rút lui chờ hồi mà <b>chủ động đánh thêm vài đòn</b> để có Soul, rồi chờ đúng lúc trùm tung đòn dài hoặc bị hất ra xa để Focus.</li>
<li><b>Luật gây ra:</b> (a) Soul chỉ đến từ đánh trúng; (b) Focus đứng yên và bị ngắt được; (c) bình có trần, đầy rồi thì đánh trúng thêm cũng không được gì.</li>
</ol>
<p><b>Câu kiểm tra:</b> bỏ luật (a), cho Soul tự đầy theo thời gian, thì hành vi “lao vào khi thiếu máu” còn không? Gần như chắc chắn không: người chơi sẽ chạy vòng chờ đầy. Vậy (a) là nguyên nhân chính.</p>

<h3>Vòng rủi ro – phần thưởng</h3>
<p>Cơ chế này biến <b>hồi máu thành một khoản đầu tư</b>. Muốn có máu, bạn phải đặt máu ra cược:</p>
<ul>
<li><b>Tầm chém ngắn</b> buộc bạn đứng sát kẻ địch, đúng vùng dễ bị chạm và mất mặt nạ.</li>
<li><b>Mỗi đòn trúng</b> vừa gây sát thương vừa tích Soul: một hành động phục vụ hai mục tiêu, nên đánh luôn là lựa chọn hấp dẫn.</li>
<li><b>Focus đứng yên</b> là cửa sổ nguy hiểm. Hồi máu không phải nút an toàn mà là một quyết định đọc trận: trùm đang làm gì, mình còn bao xa.</li>
<li><b>Bị ngắt</b> trừng phạt lòng tham: hồi máu sát mặt kẻ địch thường thua.</li>
</ul>
<p>Kết quả là một nhịp rõ: <b>áp sát – tích – tách ra – hồi – áp sát</b>. Người chơi giỏi không phải người né hết đòn, mà là người biết tạo khoảng trống để hồi.</p>

<h3>Cơ chế dạy người chơi đánh chủ động như thế nào</h3>
<p>Hollow Knight gần như không có bảng chữ giảng giải về chuyện này. Nó dạy bằng luật:</p>
<ul>
<li><b>Thưởng ngay:</b> đánh trúng là bình Soul sáng lên tức thì. Phản hồi tức thì nối hành động với kết quả (bài <a href="#/bai/ps4">Phần thưởng</a>).</li>
<li><b>Phạt sự thụ động:</b> đứng xa né mãi thì bình không đầy, máu không hồi. Người chơi tự rút ra “phải đánh mới sống được”.</li>
<li><b>Trần bình chống tích trữ:</b> đầy bình rồi thì đánh thêm là phí. Người chơi học cách tiêu Soul đều đặn thay vì giữ cho chắc.</li>
<li><b>Chém xuống nảy lên</b> dùng chung một động tác cho cả đi cảnh và chiến đấu: kẻ địch và gai vừa là mối nguy vừa là bệ nhảy. Người chơi quen chủ động lao về phía nguy hiểm, kể cả khi không cần đánh.</li>
</ul>

<h3>Bùa thay đổi cơ chế ra sao</h3>
<p>Hệ thống bùa (đã mổ xẻ ở phần “Làm như người trong nghề” của bài <a href="#/bai/l06">Phân tích game</a>) cho phép người chơi <b>chỉnh từng mắt xích</b> của vòng trên, mỗi bùa tốn ô và ô có hạn:</p>
<table><tr><th>Mắt xích</th><th>Bùa (ví dụ)</th><th>Đổi điều gì</th></tr>
<tr><td>Tích Soul</td><td>Soul Catcher, Soul Eater</td><td>Mỗi đòn trúng cho nhiều Soul hơn: ít phải liều hơn mỗi lần hồi</td></tr>
<tr><td>Tốc độ hồi</td><td>Quick Focus</td><td>Cửa sổ đứng yên ngắn lại: hồi được giữa trận dày đòn</td></tr>
<tr><td>Lượng hồi</td><td>Deep Focus</td><td>Một lần hồi được 2 mặt nạ nhưng chậm hơn: cược lớn hơn</td></tr>
<tr><td>Đứng yên</td><td>Shape of Unn</td><td>Di chuyển được khi Focus (thành con sên): bỏ hẳn luật đứng yên, đổi lại đi rất chậm</td></tr>
<tr><td>Bị ngắt</td><td>Baldur Shell</td><td>Một lớp vỏ chặn đòn khi Focus, vỡ sau vài lần</td></tr>
<tr><td>Nguồn Soul</td><td>Grubsong</td><td>Bị đánh cũng được Soul: thêm nguồn ngoài đòn chém</td></tr>
<tr><td>Tầm chém</td><td>Longnail, Mark of Pride</td><td>Chém xa hơn: giảm rủi ro khi áp sát</td></tr></table>
<p>Điều đáng học: bùa không thêm cơ chế mới mà <b>vặn núm</b> của cơ chế cũ. Người chơi tự chọn mình muốn liều nhiều hay ít, nên cùng một trận trùm có nhiều cách chơi (bài <a href="#/bai/ps3">Động lực</a>: Tự chủ).</p>

<h3>Cái giá và đánh đổi</h3>
<ul>
<li><b>Soul dùng chung cho hồi và phép.</b> Mỗi quả cầu lửa là một lần hồi không dùng. Đây là đánh đổi hay cho người chơi giỏi, nhưng người mới thường tiêu Soul vào phép rồi không còn gì để hồi.</li>
<li><b>Người chơi thận trọng bị phạt kép:</b> né nhiều thì không có Soul, không có Soul thì không hồi được, càng phải né. Người không quen đánh áp sát dễ rơi vào vòng xoáy này và bỏ cuộc ở các trùm đầu.</li>
<li><b>Trùm có nhiều đòn liên tục làm cơ chế mất tác dụng:</b> khi không có khoảng trống, Focus gần như vô dụng; trận trở thành bài thi né thuần, và hồi máu chỉ còn ý nghĩa nếu đeo bùa hồi nhanh.</li>
<li><b>Chết làm giảm sức chứa Soul:</b> phạt nặng thêm đúng lúc người chơi đang yếu, dù có mục tiêu rõ (quay lại đánh bóng) để gỡ.</li>
</ul>

<div class="deep">
<h3>Tâm lý phía sau</h3>
<ul>
<li><b>Sợ mất hơn ham được</b> (Kahneman và Tversky, thuyết triển vọng, 1979): mất một mặt nạ đau hơn được một mặt nạ. Vì vậy mỗi lần Focus thành công tạo cảm giác nhẹ nhõm rất mạnh, và mỗi lần bị ngắt để lại bài học khó quên.</li>
<li><b>Năng lực</b> (thuyết tự quyết, Ryan, Rigby và Przybylski, 2006): máu hồi được là kết quả trực tiếp của kỹ năng, nên người chơi thấy rõ mình giỏi lên.</li>
<li><b>Niềm vui vất vả</b> (fiero, Nicole Lazzaro): thắng trùm với một mặt nạ cuối, tự kiếm từ đòn đánh, cho đỉnh cảm xúc mạnh hơn thắng bằng bình máu mua sẵn.</li>
<li><b>Flow:</b> nhịp áp sát – tách ra – hồi giữ người chơi ở mức thử thách vừa vượt kỹ năng; bùa hồi nhanh là cách tự hạ độ khó khi quá căng (bài <a href="#/bai/ps5">Cảm xúc và flow</a>).</li>
</ul>

<h3>So sánh để thấy rõ lựa chọn</h3>
<table><tr><th>Cách hồi máu</th><th>Game ví dụ</th><th>Hành vi tạo ra</th></tr>
<tr><td>Số lần hồi cố định, nạp lại ở điểm nghỉ</td><td>Dark Souls (bình Estus)</td><td>Tiết kiệm, tính trước cả đoạn đường; đánh chủ động không làm có thêm máu</td></tr>
<tr><td>Đánh trả ngay sau khi bị trúng để lấy lại máu</td><td>Bloodborne (lấy lại máu bằng phản đòn)</td><td>Bị đánh xong lao vào ngay thay vì lùi</td></tr>
<tr><td>Hạ kẻ địch kiểu kết liễu thì rơi máu</td><td>Doom (2016)</td><td>Thiếu máu thì tiến lên, không nấp</td></tr>
<tr><td>Hồi bằng tài nguyên kiếm từ đánh trúng, hồi phải đứng yên</td><td>Hollow Knight</td><td>Đánh để tích, rồi tách ra tạo khoảng trống mới hồi</td></tr></table>
<p>Ba game sau cùng muốn người chơi chủ động, nhưng Hollow Knight thêm một nhịp “tách ra” mà hai game kia không có. Đó là nét riêng cần ghi vào luận điểm.</p>
</div>

<h3>Ví dụ làm mẫu: phản thực tế có số</h3>
<p>Giả sử một trận trùm 3 phút, người chơi đánh trúng 45 đòn và mất 7 mặt nạ, máu tối đa 5. Ta so ba luật hồi máu (số liệu minh hoạ do bài đặt ra, không đo từ game):</p>
<table><tr><th>Luật</th><th>Máu có thể hồi</th><th>Tổng máu dùng được</th><th>Kết quả</th></tr>
<tr><td>A. Như Hollow Knight: 3 đòn = 1 mặt nạ, hồi đứng yên</td><td>45 ÷ 3 = 15 lần (nếu có đủ khoảng trống)</td><td>5 + số lần hồi được</td><td>Cần hồi ít nhất 3 lần để sống (7 − 5 + 1 = 3). Chỉ tạo được 2 khoảng trống thì thua</td></tr>
<tr><td>B. Bình cố định 3 lần, không cần đánh</td><td>3</td><td>5 + 3 = 8</td><td>Sống với 1 mặt nạ dù đánh nhiều hay ít</td></tr>
<tr><td>C. Soul tự đầy, 1 mặt nạ mỗi 30 giây</td><td>180 ÷ 30 = 6</td><td>5 + 6 = 11</td><td>Sống dư 4 mặt nạ; chạy vòng chờ là cách chơi tốt nhất</td></tr></table>
<p><b>Đọc kết quả:</b> với luật A, thứ quyết định sống chết là <b>số khoảng trống người chơi tạo ra</b>, không phải số đòn trúng (45 đòn dư thừa cho 15 lần hồi). Với luật B, kỹ năng tạo khoảng trống không quan trọng. Với luật C, chiến lược tối ưu là né và chờ: hành vi chủ động biến mất. Phản thực tế này xác nhận luận điểm: <b>Soul đến từ đánh trúng tạo động lực áp sát; Focus đứng yên tạo nhịp tách ra.</b></p>

<h3>Kiểm chứng bằng chơi lại</h3>
<p>Ba thí nghiệm bạn có thể tự làm với trùm đầu (False Knight) hoặc bất kỳ trùm sớm nào, mỗi cái 5 lần:</p>
<ol>
<li>Focus ngay khi đang sát trùm: bị ngắt mấy lần trên 5?</li>
<li>Focus ngay sau khi trùm tung đòn dài: thành công mấy lần trên 5?</li>
<li>Chỉ né, không đánh trong 60 giây: bình Soul có tăng không? (dự đoán: không)</li>
</ol>
<p>Ghi kết quả dạng x/5. Nếu thí nghiệm 2 thành công nhiều hơn rõ rệt thí nghiệm 1, giả thuyết “Focus đứng yên tạo nhịp tách ra” đứng vững.</p>

<h3>Lỗi hay gặp khi mổ xẻ cơ chế này</h3>
<ul>
<li><b>Dừng ở mô tả:</b> “Đánh quái được Soul, dùng Soul để hồi” là luật, chưa phải giải thích. Phải nói nó khiến người chơi <b>làm gì</b> và <b>vì sao</b>.</li>
<li><b>Chỉ khen:</b> bỏ qua vòng xoáy của người chơi thận trọng và các trùm không có khoảng trống.</li>
<li><b>Lẫn số liệu:</b> lấy con số từ trí nhớ hoặc từ một video. Ghi rõ nguồn (wiki cộng đồng) và phiên bản.</li>
<li><b>Bài học mang về là “làm giống Hollow Knight”:</b> bài học phải là nguyên lý có điều kiện, ví dụ “cho hồi máu bằng tài nguyên kiếm từ tấn công khi muốn người chơi áp sát, và chỉ khi kẻ địch có khoảng trống đọc được”.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Bản một trang mẫu</h3>
<p><b>Câu hỏi:</b> Vì sao người chơi thiếu máu lại lao vào đánh?<br>
<b>Luận điểm:</b> Vì máu chỉ hồi được bằng Soul kiếm từ đòn chém trúng, còn việc hồi phải đứng yên và bị ngắt được, nên Hollow Knight tạo nhịp “áp sát – tích – tách ra – hồi”.<br>
<b>Bằng chứng:</b> (1) thí nghiệm né 60 giây: bình Soul không tăng; (2) Focus sát trùm bị ngắt 4/5, Focus sau đòn dài thành công 4/5; (3) bùa Quick Focus và Shape of Unn được ưa chuộng chính vì chúng nới luật đứng yên.<br>
<b>Cái giá:</b> người chơi thận trọng rơi vào vòng xoáy thiếu Soul; trùm dồn đòn liên tục làm hồi máu gần vô dụng.<br>
<b>Phản thực tế:</b> cho Soul tự đầy thì hành vi áp sát biến mất (bảng luật C).<br>
<b>Bài học mang về:</b> muốn người chơi chủ động, cho tài nguyên hồi máu đến từ tấn công; muốn có nhịp, cho việc hồi có cửa sổ rủi ro; và luôn thiết kế kẻ địch có khoảng trống đọc được.</p>
<p><i>Các số x/5 ở trên là ví dụ cách ghi; bạn phải điền kết quả thật của mình.</i></p>
<h3>Đến lượt bạn: mổ xẻ một cơ chế của game bạn chọn</h3>
<ol>
<li><b>Chọn một cơ chế</b> có thể nói trong một câu: cú né, cú nảy, cơ chế đỡ đòn, đèn pin hết pin, khoá cửa bằng chìa…</li>
<li><b>Viết câu hỏi “vì sao”</b> về một hành vi bạn thấy mình hay làm.</li>
<li><b>Chơi 45 phút tự nhiên,</b> ghi cột cảm giác có mốc giờ.</li>
<li><b>Làm MDA ngược</b> và tìm luật nhỏ nhất gây ra hành vi.</li>
<li><b>Làm ít nhất 2 thí nghiệm,</b> mỗi cái 5 lần, ghi x/5.</li>
<li><b>Viết bản một trang</b> theo khung trên, kèm một bảng phản thực tế.</li>
</ol>
<h3>Checklist</h3>
<ul><li>Một cơ chế, một câu hỏi, tầng 1–2</li><li>Số liệu có nguồn và phiên bản</li><li>MDA ngược có câu kiểm tra “bỏ luật thì hành vi còn không”</li><li>Ít nhất 2 thí nghiệm có kết quả x/5</li><li>Có cái giá và phản thực tế có số</li><li>Bài học là nguyên lý có điều kiện</li></ul>
</div>`,
    takeaways: [
      "Mổ xẻ tốt bắt đầu hẹp: một cơ chế, một câu hỏi, một tầng chính",
      "Hồi máu bằng tài nguyên kiếm từ đánh trúng biến máu thành khoản đầu tư, dạy người chơi áp sát",
      "Hồi phải đứng yên và bị ngắt được tạo nhịp tách ra, nên kẻ địch phải có khoảng trống đọc được",
      "Bùa không thêm cơ chế mà vặn núm từng mắt xích, cho người chơi tự chọn mức liều",
      "Luận điểm chỉ đứng vững khi có thí nghiệm chơi lại và phản thực tế"
    ],
    exercise: "Chọn một cơ chế trong một game bạn đang chơi. Làm đủ mẫu ghi chép của bài Phân tích game: nhật ký 45 phút, MDA ngược, 2 thí nghiệm mỗi cái 5 lần, rồi viết bản một trang có luận điểm, cái giá, phản thực tế và bài học mang về.",
    quiz: [
      { q: "Trong Hollow Knight, luật nào là nguyên nhân chính khiến người chơi thiếu máu vẫn lao vào đánh?", o: ["Soul chỉ đến từ việc chém trúng", "Nhân vật bắt đầu chỉ với 5 mặt nạ", "Chết thì để lại bóng và mất hết tiền", "Bản đồ từng khu phải mua từ người bán"], a: 0, e: "Câu kiểm tra MDA ngược: cho Soul tự đầy theo thời gian thì hành vi áp sát biến mất. Vậy nguồn Soul từ đòn chém là nguyên nhân chính." },
      { q: "Luật Focus phải đứng yên và bị ngắt được tạo ra hành vi nào?", o: ["Người chơi hồi máu ngay mỗi khi vừa bị trúng đòn", "Người chơi tách ra, chờ khoảng trống rồi mới hồi", "Người chơi chỉ dùng Soul để bắn phép vào trùm", "Người chơi bỏ qua mọi kẻ địch nhỏ trên đường đi"], a: 1, e: "Hồi máu thành một cửa sổ rủi ro, nên người chơi học cách đọc trùm để tạo khoảng trống." },
      { q: "Một trận: đánh trúng 45 đòn, mất 7 mặt nạ, máu tối đa 5, 3 đòn đổi 1 mặt nạ. Cần hồi ít nhất mấy lần để sống?", o: ["2 lần", "15 lần", "3 lần", "7 lần"], a: 2, e: "Mất 7 mà chỉ có 5 thì cần thêm 7 − 5 + 1 = 3 mặt nạ để còn sống với 1. Soul dư đủ cho 15 lần; giới hạn thật là số khoảng trống." },
      { q: "Vì sao bùa Shape of Unn hay Quick Focus làm thay đổi trải nghiệm nhiều như vậy?", o: ["Vì chúng tăng mạnh sát thương của Nail lên", "Vì chúng mở thêm khu vực mới trên bản đồ", "Vì chúng tăng số tiền Geo nhặt được mỗi trận", "Vì chúng nới luật đứng yên khi hồi máu"], a: 3, e: "Bùa vặn núm của cơ chế cũ. Nới luật đứng yên làm giảm rủi ro của mỗi lần hồi, nên đổi cả nhịp trận đấu." },
      { q: "Câu nào là bài học mang về đúng kiểu người làm nghề?", o: ["Hãy làm hệ thống hồi máu giống hệt Hollow Knight cho mọi game hành động khác", "Hồi máu từ tấn công khi muốn người chơi áp sát, nếu kẻ địch có khoảng trống", "Hollow Knight có hệ thống hồi máu thiên tài mà game nào cũng nên học theo", "Mọi game hành động nên bỏ bình máu để chuyển hẳn sang hồi máu bằng đòn đánh"], a: 1, e: "Bài học tốt là nguyên lý có điều kiện áp dụng, không phải sao chép hay lời khen." }
    ]
  };

  const L = G.lessons || [];
  if (!L.some((l) => l.id === "m1")) L.push(lesson);

  // ───────────────────────── Thực hành ─────────────────────────
  G.practice = G.practice || {};
  G.practice.m1 = {
    ex: { title: "Mổ xẻ mẫu rút gọn: cú lướt của game giả định “Đèn Tro”", html: `
<p><b>Cơ chế:</b> lướt ngắn có 0,3 giây bất tử, hồi chiêu 1 giây; lướt xuyên qua đòn của kẻ địch thì hồi chiêu về 0.</p>
<p><b>Câu hỏi:</b> Vì sao người chơi lướt <i>vào</i> đòn thay vì lướt ra xa?</p>
<table><tr><th>Thí nghiệm</th><th>Kết quả</th></tr>
<tr><td>Lướt ra xa khi kẻ địch vung đòn</td><td>Tránh được 5/5, nhưng phải chờ 1 giây mới lướt tiếp</td></tr>
<tr><td>Lướt xuyên qua đòn đúng lúc</td><td>Thành công 3/5, lướt tiếp được ngay cả 3 lần</td></tr></table>
<p><b>Luận điểm:</b> vì lướt xuyên đòn xoá hồi chiêu, game thưởng cho việc lao vào nguy hiểm đúng lúc.<br><b>Cái giá:</b> người mới thất bại 2/5 lần nên thấy game khó hơn.<br><b>Phản thực tế:</b> bỏ luật xoá hồi chiêu thì lướt ra xa luôn tốt hơn, hành vi liều biến mất.</p>` },
    steps: [
      "Chọn một cơ chế nói được trong một câu và viết câu hỏi “vì sao” về một hành vi",
      "Chơi 45 phút tự nhiên, ghi nhật ký có mốc giờ, tách cột cảm giác và cột giả thuyết",
      "Làm MDA ngược: cảm xúc → hành vi lặp lại → luật nhỏ nhất gây ra",
      "Làm ít nhất 2 thí nghiệm khi chơi lại, mỗi cái 5 lần, ghi x/5",
      "Viết bản một trang: luận điểm, 3 bằng chứng, cái giá, phản thực tế có số, bài học mang về"
    ],
    fields: [
      ["Game, phiên bản, cơ chế và câu hỏi “vì sao”", "", 3],
      ["Nhật ký rút gọn (mốc giờ · chuyện xảy ra · tôi cảm thấy · giả thuyết)", "", 6],
      ["MDA ngược và các thí nghiệm (cách thử · kết quả x/5)", "", 5],
      ["Bản một trang: luận điểm, bằng chứng, cái giá, phản thực tế, bài học", "", 7]
    ],
    check: [
      "Chỉ một cơ chế, một câu hỏi, đứng ở tầng khoảnh khắc hoặc vòng lặp",
      "Cột cảm giác và cột giả thuyết được tách riêng",
      "Có câu kiểm tra “bỏ luật này thì hành vi còn không”",
      "Ít nhất 2 thí nghiệm có kết quả x/5",
      "Có cái giá, có phản thực tế, bài học là nguyên lý có điều kiện"
    ]
  };

  // ───────────────────────── Bài tập dẫn dắt ─────────────────────────
  G.guided = G.guided || {};
  G.guided.m1 = {
    ctx: "Bạn đang mổ xẻ một game hành động 2D giả định. Nhân vật có 5 điểm máu. Mỗi đòn chém trúng kẻ địch cho 10 năng lượng; 30 năng lượng đổi được 1 điểm máu, nhưng khi hồi phải đứng yên 1 giây và bị đánh trúng là bị ngắt. Bình năng lượng chứa tối đa 90. Năng lượng cũng dùng để bắn phép, mỗi phát 30.",
    qs: [
      { q: "Câu nào là quan sát, chưa phải giải thích?", o: ["Hồi máu đứng yên tạo ra nhịp tách ra", "Phút 8: tôi hồi máu sát trùm và bị ngắt", "Game này muốn người chơi đánh chủ động", "Luật đứng yên khi hồi máu này thật sự rất hay"], a: 1, e: "Quan sát ghi điều đã xảy ra, có mốc giờ. Giải thích và đánh giá đến sau." },
      { q: "Để biết đòn chém trúng có phải nguồn năng lượng duy nhất không, thí nghiệm nào hợp nhất?", o: ["Chỉ né, không đánh 60 giây rồi xem bình", "Đọc thật nhiều bình luận của người chơi trên mạng", "Chơi tiếp một mạch tới trùm sau rồi tính", "Hỏi một người bạn đã phá đảo game này"], a: 0, e: "Kiểm chứng bằng chơi lại: cố tình làm khác rồi đo. Bình không tăng thì giả thuyết đứng vững." },
      { q: "Người chơi đánh trúng 12 đòn khi bình đang trống và chưa tiêu gì. Lúc đó có thể hồi tối đa bao nhiêu điểm máu?", o: ["2 điểm", "4 điểm", "12 điểm", "3 điểm"], a: 3, e: "12 × 10 = 120 nhưng bình chỉ chứa 90, nên 30 năng lượng bị phí; 90 ÷ 30 = 3. Nếu đã hồi giữa chừng thì không bị phí. Trần bình phạt việc tích trữ." },
      { q: "Người chơi tiêu hết năng lượng vào phép rồi không còn gì để hồi. Đây là gì?", o: ["Một lỗi lập trình cần báo cho đội", "Một phần thưởng ngẫu nhiên của game", "Cái giá của việc dùng chung tài nguyên", "Một vòng phản hồi âm kéo trận cân bằng"], a: 2, e: "Năng lượng dùng chung tạo đánh đổi giữa sát thương và sống sót; người mới thường trả giá này." },
      { q: "Nếu đổi luật thành “năng lượng tự đầy theo thời gian”, dự đoán hành vi nào hợp lý nhất?", o: ["Người chơi áp sát trùm nhiều hơn trước", "Người chơi né và chạy vòng chờ bình đầy", "Hành vi của người chơi không thay đổi gì", "Người chơi bắn phép ít hơn hẳn so với trước"], a: 1, e: "Đây là phản thực tế: bỏ nguồn năng lượng từ đòn đánh thì động lực áp sát biến mất." },
      { q: "Bài học mang về nào viết đúng kiểu nguyên lý có điều kiện?", o: ["Game hành động nào cũng nên hồi máu bằng đòn đánh trúng kẻ địch", "Cơ chế này rất thông minh, đội mình nên học theo ngay lập tức", "Làm giống y hệt game này là chắc chắn sẽ thành công thôi mà", "Hồi máu bằng đòn đánh khi muốn áp sát, nếu địch có khoảng trống"], a: 3, e: "Nguyên lý tốt nói dùng khi nào và cần điều kiện gì để chạy." }
    ]
  };

  // ───────────────────────── Đọc thêm ─────────────────────────
  G.references = G.references || {};
  G.references.m1 = {
    play: ["Hollow Knight (trùm False Knight và Hornet lần đầu: thử Focus sát trùm và sau đòn dài)", "Bloodborne (lấy lại máu bằng phản đòn ngay sau khi bị trúng)", "Doom 2016 (kết liễu kẻ địch để rơi máu)", "Dark Souls (bình Estus số lần cố định để so sánh)"],
    read: ["MDA: A Formal Approach to Game Design and Game Research – Hunicke, LeBlanc, Zubek, 2004 (dùng theo chiều ngược)", "Game Feel – Steve Swink, 2008 (tầng khoảnh khắc)", "Prospect Theory – Kahneman &amp; Tversky, 1979 (sợ mất hơn ham được)", "Why We Play Games – Nicole Lazzaro, 2004 (niềm vui vất vả)"]
  };

  // ───────────────────────── Nguồn ─────────────────────────
  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      hkGame: { t: "Hollow Knight (game)", by: "Team Cherry", y: 2017 },
      hkWiki: { t: "Hollow Knight Wiki – Soul, Focus, Charms (wiki cộng đồng)", by: "cộng đồng người chơi" }
    });
    I.m1 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.hkGame, S.hkWiki, S.mda, S.swink, S.prospect, S.sdtGames, S.lazzaro, S.flow].filter(Boolean), note: "Các con số Soul (11 mỗi đòn, 33 mỗi lần hồi, bình 99) theo wiki cộng đồng, có thể khác theo bản cập nhật. Bảng ba luật hồi máu, các kết quả x/5 và game “Đèn Tro” là số và ví dụ minh hoạ do bài đặt ra, đã tính lại. Luận điểm về ý đồ thiết kế là suy luận của bài, không phải lời nhà làm game." };
  }
})();
