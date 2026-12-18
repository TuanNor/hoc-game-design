// Bài thể loại g10: Đi cảnh (platformer).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g10")) return;

  G.genres.push({
    id: "g10", lane: "genre", tier: 3, time: "50 phút",
    title: "Đi cảnh (platformer)",
    summary: "Thử thách chính là chạy và nhảy. Bài này mổ xẻ các ngách đi cảnh, cách chỉnh một cú nhảy cho “nghe lời” (trọng lực, thời gian coyote, nhớ nút), nhịp màn chơi và chỗ đặt điểm hồi sinh.",
    goals: [
      "Phân biệt các ngách đi cảnh theo luật và vòng lặp, không theo hình ảnh",
      "Đặt số cho cú nhảy từ độ cao và thời gian lên đỉnh, suy ra trọng lực và tầm xa",
      "Dùng các cách nới tay (coyote, nhớ nút, đẩy góc) đúng chỗ",
      "Xây một màn theo nhịp giới thiệu, phát triển, xoay, kết và đặt điểm hồi sinh hợp lý"
    ],
    body: `
<h3>Đi cảnh là gì, và có những ngách nào?</h3>
<p><b>Đi cảnh</b> (platformer) là game mà thử thách chính nằm ở việc di chuyển: chạy, nhảy, bám, lướt qua khoảng trống và chướng ngại. Có thể có đánh quái hay giải đố, nhưng nếu bỏ phần nhảy đi mà game vẫn nguyên vẹn thì đó không phải đi cảnh.</p>
<table><tr><th>Ngách</th><th>Khác ở luật hay vòng lặp nào</th><th>Game tham chiếu</th></tr>
<tr><td>Cổ điển 2D</td><td>Đi tới cờ đích, màn 2–5 phút, có điểm lưu giữa màn</td><td>Super Mario Bros., Super Mario Bros. Wonder</td></tr>
<tr><td>Chính xác (precision)</td><td>Mỗi phòng là thử thách 5–30 giây, chết là hồi sinh ngay đầu phòng, không có mạng</td><td>Super Meat Boy, Celeste</td></tr>
<tr><td>Nhặt đồ 3D (collect-a-thon)</td><td>Thế giới nhỏ nhiều mục tiêu, tự chọn làm gì trước; đủ số vật phẩm thì mở thế giới sau</td><td>Super Mario 64, Super Mario Odyssey, A Hat in Time</td></tr>
<tr><td>Đi cảnh giải đố</td><td>Nhảy dễ, khó nằm ở một luật lạ (tua ngược thời gian, xoay không gian); nghĩ nhiều hơn bấm</td><td>Braid, Fez</td></tr>
<tr><td>Tự chạy (auto-runner)</td><td>Nhân vật tự chạy, người chơi chỉ chọn lúc nhảy; thường bám nhịp nhạc hoặc chơi vô tận</td><td>Canabalt, Geometry Dash</td></tr>
<tr><td>Điện ảnh (cinematic)</td><td>Chuyển động nặng như người thật, ít đòi tay nhanh, mạnh về bầu không khí và kể chuyện bằng hình</td><td>Prince of Persia (1989), Limbo, Inside</td></tr>
<tr><td>Leo khó</td><td>Một ngọn tháp liền, rơi là mất hàng chục phút; cảm xúc đến từ rủi ro</td><td>Getting Over It, Jump King</td></tr>
<tr><td>Khám phá mở khả năng</td><td>Khả năng mới mở lối ở chỗ cũ</td><td>Xem bài “Metroidvania”</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<p>Nhìn chướng ngại → đoán đường đi → thử → qua hoặc chết → thử lại với hiểu biết mới. Vòng này có khi chỉ 5 giây. Vì vậy hai thứ quyết định tất cả: <b>nhân vật nghe lời tới đâu</b> và <b>mỗi lần chết tốn bao nhiêu</b>.</p>

<h3>Luật 1: cú nhảy được thiết kế, không để vật lý tự lo</h3>
<ul>
<li><b>Chọn độ cao và thời gian lên đỉnh trước, rồi suy ra trọng lực.</b> Kyle Pittman (GDC 2016) trình bày cách này: với độ cao h và thời gian lên đỉnh t, trọng lực g = 2h ÷ t², vận tốc bật v = 2h ÷ t. Designer nghĩ bằng “nhảy cao 3 ô, mất 0,4 giây”, không nghĩ bằng con số trọng lực.</li>
<li><b>Rơi nhanh hơn lên.</b> Trọng lực khi rơi gấp khoảng 1,5–3 lần lúc lên làm cú nhảy chắc, bớt bồng bềnh. Nhiều game giảm nhẹ trọng lực quanh đỉnh để người chơi kịp chỉnh hướng.</li>
<li><b>Giữ nút lâu nhảy cao hơn</b> (variable jump height): thả nút sớm thì cắt bớt vận tốc đi lên, ví dụ còn một nửa. Một nút cho cả nhảy thấp lẫn nhảy cao.</li>
<li><b>Đổi hướng giữa không trung:</b> ngoài đời không ai làm được, nhưng gần như mọi game đi cảnh đều cho, vì người chơi cần sửa sai.</li>
</ul>

<h3>Luật 2: nới tay ở những chỗ người chơi không nhìn thấy</h3>
<ul>
<li><b>Thời gian coyote</b> (coyote time): vẫn cho nhảy trong khoảng 0,07–0,15 giây (4–9 khung hình ở 60 khung/giây) sau khi đã chạy khỏi mép. Tên lấy từ chú chó sói hoạt hình chạy quá mép vực mà chưa rơi.</li>
<li><b>Nhớ nút nhảy</b> (jump buffer): bấm nhảy sớm chừng 0,1 giây trước khi chạm đất thì game nhớ và nhảy ngay khi đáp.</li>
<li><b>Đẩy góc</b> (corner correction): đầu chạm mép trần vài điểm ảnh thì đẩy nhẹ sang bên thay vì chặn cú nhảy.</li>
<li><b>Vùng chạm không bằng hình vẽ:</b> gai giết bằng vùng nhỏ hơn hình, vật phẩm nhặt bằng vùng lớn hơn hình.</li>
</ul>
<p>Người chơi không nhận ra những thứ này, họ chỉ thấy “game hiểu ý mình”. Celeste dùng nhiều cách nới tay như vậy, trong đó có thời gian coyote, nhớ nút nhảy và đẩy góc.</p>

<h3>Luật 3: chết rẻ, thử lại nhanh</h3>
<p>Giá của một lần chết = thời gian từ lúc chết tới lúc điều khiển lại + thời gian đi lại tới chỗ khó. Thử thách càng khó, điểm hồi sinh càng phải gần.</p>
<table><tr><th>Ngách</th><th>Điểm hồi sinh</th><th>Vì sao</th></tr>
<tr><td>Chính xác</td><td>Đầu mỗi phòng, hồi sinh dưới 1 giây</td><td>Người chơi sẽ chết hàng trăm lần</td></tr>
<tr><td>Cổ điển 2D</td><td>Giữa màn</td><td>Màn dễ hơn, có chút căng khi gần đích</td></tr>
<tr><td>Nhặt đồ 3D</td><td>Đầu thử thách hoặc cửa vào thế giới</td><td>Vật phẩm đã nhặt được giữ lại</td></tr>
<tr><td>Leo khó</td><td>Không có, cố ý</td><td>Rủi ro rơi chính là trò chơi</td></tr></table>

<h3>Luật 4: nhịp màn giới thiệu, phát triển, xoay, kết</h3>
<p>Mỗi màn xoay quanh <b>một ý</b> (một loại bục, một chướng ngại). Bốn bước: <b>giới thiệu</b> ở chỗ an toàn (trượt thì rơi xuống đất chứ không chết); <b>phát triển</b> bằng cách thêm nguy hiểm; <b>xoay</b> bằng cách ghép với ý khác hoặc lộn ngược ý; <b>kết</b> bằng một bài thi ngắn rồi thôi. Cách xây này hay được so với cấu trúc bốn hồi kishōtenketsu khi phân tích các màn Mario 3D. Xen giữa các đoạn khó là đoạn thở: nền phẳng, vài đồng xu, nhạc dịu.</p>

<h3>Luật 5: máy quay cho người chơi thấy thứ sẽ giết họ</h3>
<ul>
<li><b>2D:</b> máy quay nhìn trước về hướng đang chạy; chỉ đổi độ cao khi nhân vật đáp đất, không giật theo từng cú nhảy.</li>
<li><b>3D:</b> bóng đổ thẳng dưới chân để đoán điểm rơi; tự xoay máy quay ở đoạn hẹp.</li>
<li>Không bao giờ để người chơi chết vì thứ nằm ngoài khung hình.</li>
</ul>

<div class="deep">
<h3>Vì sao người chơi mê nhảy đi nhảy lại một đoạn: góc nhìn tâm lý</h3>
<p><b>Cảm giác mình giỏi lên.</b> Thuyết tự quyết (self-determination theory) cho rằng nhu cầu thấy mình có năng lực là một động lực gốc; Ryan, Rigby và Przybylski (2006) thấy nó gắn với độ thích game. Đi cảnh cho thấy năng lực rõ nhất: hôm qua không qua nổi, hôm nay qua mà không nghĩ.</p>
<p><b>Thất bại rẻ thì dễ chấp nhận.</b> Jesper Juul (2013) chỉ ra thất bại trong game có ích khi nó cho thấy mình còn thiếu gì. Một lần chết 5 giây, hồi sinh tức thì, là bài học rẻ; một lần chết mất 3 phút là hình phạt.</p>
<p><b>Cơ thể học trước đầu óc.</b> Lặp đi lặp lại một chuỗi nút bấm biến nó thành phản xạ; lúc đó người chơi rảnh đầu để nhìn đoạn tiếp theo, và rơi vào trạng thái nhập tâm (flow, Csikszentmihalyi 1990).</p>
<p><b>Cảm giác điều khiển.</b> Steve Swink (2008) gọi đây là cảm giác game (game feel): điều khiển theo thời gian thực, trong một không gian giả lập, cộng phần trau chuốt như bụi khi đáp, nhân vật co lại khi chạm đất.</p>
<div class="case"><b>Mổ xẻ: Celeste (2018)</b><p>Mỗi màn hình là một phòng; chết là về ngay đầu phòng sau chưa tới một giây, nên số lần chết lên tới hàng nghìn mà người chơi vẫn thử tiếp. Bộ điều khiển chỉ có nhảy, lướt (dash) và bám tường; lướt được nạp lại khi chạm đất, tạo ra nhịp “lướt, đáp, lướt”. Mỗi chương thêm một ý mới (chương 2 có khối mộng cho lướt xuyên qua) và đi đủ bốn bước giới thiệu, phát triển, xoay, kết. Dâu tây là vật phẩm tuỳ chọn, đặt ở nhánh khó cho người muốn thử thêm; chỉ được tính khi nhân vật đáp xuống chỗ an toàn. Chế độ Hỗ trợ (Assist Mode) cho giảm tốc độ game, lướt vô hạn hay bất tử, để người chơi tự chọn độ khó. <b>Bài học nghề:</b> khó mà vẫn dễ chịu nhờ chết rẻ, điều khiển chuẩn và phần thử thách thêm là tuỳ chọn.</p></div>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình</h3>
<ol>
<li><b>Chốt cú nhảy trong hộp cát</b> (một phòng trống): độ cao, thời gian lên đỉnh, hệ số rơi, tốc độ chạy, coyote, nhớ nút. Chưa vẽ màn nào trước khi cú nhảy thấy “đã”.</li>
<li><b>Lập bảng đo:</b> khoảng trống xa nhất nhảy được, bậc cao nhất, để mọi màn sau dùng đúng số.</li>
<li><b>Liệt kê ý cho từng màn</b>, mỗi màn một ý chính.</li>
<li><b>Dựng màn bằng khối xám</b> theo bốn bước, đặt điểm hồi sinh.</li>
<li><b>Thử với người mới</b>, ghi chỗ chết nhiều nhất và thời gian mỗi phòng.</li>
</ol>
<h3>Ví dụ làm mẫu: “Thư Gửi Mái Ngói” (game giả định)</h3>
<p>Đi cảnh chính xác 2D: một cậu bé đưa thư chạy trên mái ngói phố cổ. Đơn vị đo là ô (bằng một viên ngói).</p>
<table><tr><th>Thông số</th><th>Giá trị</th><th>Cách tính</th></tr>
<tr><td>Độ cao nhảy, thời gian lên đỉnh</td><td>3 ô, 0,4 giây</td><td>Chọn trước</td></tr>
<tr><td>Trọng lực khi lên</td><td>37,5 ô/giây²</td><td>2 × 3 ÷ 0,4²</td></tr>
<tr><td>Vận tốc bật</td><td>15 ô/giây</td><td>2 × 3 ÷ 0,4</td></tr>
<tr><td>Trọng lực khi rơi (gấp 2)</td><td>75 ô/giây²</td><td>Rơi 3 ô mất khoảng 0,28 giây</td></tr>
<tr><td>Thời gian trên không (nền phẳng)</td><td>khoảng 0,68 giây</td><td>0,4 + 0,28</td></tr>
<tr><td>Tầm xa ở tốc độ 8 ô/giây</td><td>khoảng 5,5 ô</td><td>8 × 0,68</td></tr>
<tr><td>Coyote</td><td>6 khung (0,1 giây)</td><td>Thêm khoảng 0,8 ô sau mép</td></tr></table>
<p>Từ bảng: khoảng trống thường rộng tối đa 4 ô (dễ), khoảng 5 ô chỉ dùng ở đoạn kết. Chương 1 có 24 phòng, mỗi phòng 10–25 giây nếu chơi trơn, hồi sinh 0,4 giây ở đầu phòng. Ý của chương: ngói vỡ, đứng quá 0,5 giây thì sụp.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Chỉnh màn trước khi chốt cú nhảy: đổi trọng lực là phải sửa lại cả trăm khoảng trống.</li>
<li>Chết rồi phải xem hoạt cảnh dài, đi lại cả phút mới tới chỗ khó.</li>
<li>Bục nào cũng giống nhau, người chơi không đoán được bục nào sụp, bục nào trơn.</li>
<li>Nhảy mù: điểm đáp nằm ngoài khung hình.</li>
<li>Khó dồn hết vào bắt buộc, không có nhánh tuỳ chọn cho người giỏi.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Cú nhảy định bằng độ cao và thời gian, có hệ số rơi riêng</li><li>Có coyote, nhớ nút và giữ nút nhảy cao hơn</li><li>Có bảng đo khoảng trống tối đa, mọi màn tuân theo</li><li>Thử thách khó nhất có điểm hồi sinh gần, hồi sinh dưới 1 giây</li><li>Mỗi màn một ý, đi đủ bốn bước</li><li>Không có điểm đáp nào nằm ngoài khung hình</li></ul>
</div>`,
    takeaways: [
      "Ngách đi cảnh khác nhau ở luật: phòng ngắn và hồi sinh tức thì, thế giới mở nhặt đồ, luật lạ, tự chạy, chuyển động nặng",
      "Cú nhảy định bằng độ cao và thời gian lên đỉnh, rơi nhanh hơn lên, giữ nút nhảy cao hơn",
      "Nới tay vô hình (coyote, nhớ nút, đẩy góc) làm game có cảm giác nghe lời",
      "Mỗi màn một ý theo bốn bước; khó càng cao thì điểm hồi sinh càng gần"
    ],
    exercise: "Thiết kế cú nhảy và một màn cho game đi cảnh của bạn: bảng thông số nhảy (độ cao, thời gian lên đỉnh, trọng lực, tầm xa, coyote), ý chính của màn, bốn đoạn giới thiệu, phát triển, xoay, kết và chỗ đặt điểm hồi sinh.",
    quiz: [
      { q: "Thời gian coyote (coyote time) trong game đi cảnh là gì?", o: ["Cho nhảy thêm một nhịp ngắn sau khi rời mép", "Cho nhân vật lơ lửng lâu hơn khi đang ở đỉnh", "Cho hồi sinh ngay tại chỗ vừa mới bị rơi", "Cho nhân vật nhảy hai lần khi đang ở trên không"], a: 0, e: "Coyote là khoảng 4–9 khung hình sau khi chạy khỏi mép mà vẫn nhảy được, để người chơi không thấy bị “nuốt nút”." },
      { q: "Muốn nhảy cao 2 ô và lên đỉnh mất 0,5 giây. Trọng lực khi lên bằng bao nhiêu?", o: ["8 ô/giây²", "4 ô/giây²", "16 ô/giây²", "32 ô/giây²"], a: 2, e: "g = 2h ÷ t² = 2 × 2 ÷ 0,25 = 16 ô/giây². Vận tốc bật là 2h ÷ t = 8 ô/giây." },
      { q: "Vì sao nhiều game cho trọng lực khi rơi lớn hơn khi lên?", o: ["Để nhân vật nhảy xa hơn được hẳn", "Để cú nhảy chắc tay, bớt bồng bềnh", "Để máy quay không cần đi theo nữa", "Để đỡ phải làm thêm thời gian coyote"], a: 1, e: "Rơi nhanh hơn lên làm cú nhảy có trọng lượng và dễ đoán điểm đáp; lên chậm cho người chơi thời gian chỉnh hướng." },
      { q: "Đoạn khó nhất của một màn đi cảnh chính xác nên đặt điểm hồi sinh ở đâu?", o: ["Ở đầu màn để tăng phần căng thẳng", "Không có, để người chơi phải tập trung", "Ở giữa màn, cách chỗ khó khoảng 2 phút", "Ngay trước đoạn khó, hồi sinh tức thì"], a: 3, e: "Thử thách càng khó thì giá mỗi lần chết càng phải rẻ: hồi sinh gần, nhanh, để người chơi thử lại ngay." },
      { q: "Trong nhịp bốn bước, bước “xoay” làm gì?", o: ["Ghép ý chính với ý khác hoặc lộn ngược nó", "Cho người chơi nghỉ bằng đoạn đường phẳng", "Giới thiệu ý mới ở một chỗ thật an toàn", "Bỏ ý chính đi và chuyển sang ý màn sau"], a: 0, e: "Giới thiệu an toàn, phát triển thêm nguy hiểm, xoay bằng cách ghép hoặc lộn ngược, kết bằng bài thi ngắn." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g10 = {
    ex: { title: "Cú nhảy và chương 1 của “Thư Gửi Mái Ngói”", html: `
<p><b>Cú nhảy:</b> cao 3 ô, lên đỉnh 0,4 giây → trọng lực lên 37,5 ô/giây², vận tốc bật 15 ô/giây; rơi gấp 2 (75 ô/giây²). Trên không khoảng 0,68 giây, chạy 8 ô/giây → tầm xa khoảng 5,5 ô. Coyote 6 khung, nhớ nút 6 khung, thả nút sớm thì vận tốc lên còn một nửa.</p>
<p><b>Ý của chương:</b> ngói vỡ, đứng quá 0,5 giây thì sụp.</p>
<ul><li>Giới thiệu: một hàng ngói vỡ ngay trên mặt đường, sụp thì chỉ rơi xuống đất</li>
<li>Phát triển: ngói vỡ trên khoảng trống 3 ô, phải đi liền không dừng</li>
<li>Xoay: ngói vỡ trên tường, bám vào là bắt đầu đếm giờ</li>
<li>Kết: chuỗi 6 viên ngói vỡ qua khoảng trống 4 ô, điểm hồi sinh ngay đầu phòng</li></ul>
<p><b>Hồi sinh:</b> đầu mỗi phòng, 0,4 giây. Lá thư tuỳ chọn đặt ở nhánh trên mái cao cho người muốn thử thêm.</p>` },
    steps: [
      "Chọn độ cao nhảy và thời gian lên đỉnh, tính trọng lực và vận tốc bật",
      "Chọn hệ số rơi và tốc độ chạy, tính tầm xa trên nền phẳng",
      "Đặt coyote, nhớ nút và luật giữ nút nhảy cao hơn",
      "Viết ý chính của một màn và bốn đoạn giới thiệu, phát triển, xoay, kết",
      "Đặt điểm hồi sinh và thời gian hồi sinh"
    ],
    fields: [
      ["Thông số nhảy (độ cao, thời gian lên đỉnh, trọng lực, vận tốc bật, hệ số rơi)", "Ví dụ: 3 ô, 0,4 giây → 37,5 ô/giây², 15 ô/giây; rơi gấp 2", 3],
      ["Tầm xa, coyote, nhớ nút", "Ví dụ: tầm xa khoảng 5,5 ô; coyote 6 khung; nhớ nút 6 khung", 2],
      ["Ý của màn và bốn đoạn", "Giới thiệu · phát triển · xoay · kết", 5],
      ["Điểm hồi sinh và phần tuỳ chọn cho người giỏi", "Ví dụ: đầu mỗi phòng, 0,4 giây; vật phẩm tuỳ chọn ở nhánh khó", 3]
    ],
    check: [
      "Trọng lực và vận tốc bật được tính từ độ cao và thời gian, không đoán",
      "Khoảng trống lớn nhất trong màn nhỏ hơn tầm xa tính được",
      "Có coyote và nhớ nút",
      "Màn có một ý chính, đủ bốn đoạn",
      "Đoạn khó nhất có điểm hồi sinh ngay trước"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g10 = {
    ctx: "Bản nháp một màn đi cảnh chính xác: màn dài 90 giây, có 6 cú nhảy khó, điểm hồi sinh duy nhất ở đầu màn, chết xong có hoạt cảnh 3 giây. Cú nhảy dùng cùng một trọng lực khi lên và khi rơi, độ cao cố định dù giữ nút lâu hay ngắn, không có thời gian coyote. Nhân vật nhảy cao 4 ô, lên đỉnh mất 0,5 giây, chạy 6 ô/giây. Màn có khoảng trống rộng 7 ô. Máy quay luôn đặt nhân vật ở chính giữa và giật lên xuống theo từng cú nhảy.",
    qs: [
      { q: "Người chơi chết ở cú nhảy khó thứ 6. Một lần thử lại tốn khoảng bao lâu?", o: ["Khoảng 3 giây hoạt cảnh", "Khoảng 93 giây hoặc hơn", "Khoảng 15 giây đi lại", "Khoảng 45 giây đi lại"], a: 1, e: "3 giây hoạt cảnh cộng gần như cả màn 90 giây để đi lại. Đoạn khó nhất phải có điểm hồi sinh ngay trước và hồi sinh dưới 1 giây." },
      { q: "Trọng lực khi lên của cú nhảy này bằng bao nhiêu?", o: ["16 ô/giây²", "8 ô/giây²", "64 ô/giây²", "32 ô/giây²"], a: 3, e: "g = 2h ÷ t² = 2 × 4 ÷ 0,25 = 32 ô/giây²; vận tốc bật = 2 × 4 ÷ 0,5 = 16 ô/giây." },
      { q: "Rơi với cùng trọng lực thì trên không 1 giây (0,5 lên, 0,5 xuống). Khoảng trống 7 ô có qua được không?", o: ["Được, tầm xa khoảng 9 ô", "Được, tầm xa vừa đúng 7 ô", "Không, tầm xa khoảng 6 ô", "Không, tầm xa chỉ 4 ô"], a: 2, e: "6 ô/giây × 1 giây = 6 ô trên nền phẳng, thiếu 1 ô. Khoảng trống này không bao giờ qua được; luôn so màn với bảng tầm xa." },
      { q: "Thiếu thời gian coyote gây ra cảm giác gì?", o: ["Hay bị “nuốt nút” khi nhảy sát mép", "Nhân vật trôi lơ lửng quá lâu trên đỉnh", "Máy quay bị giật mạnh khi người chơi nhảy", "Người chơi chạy nhanh hơn hẳn trên mặt đất"], a: 0, e: "Người chơi bấm khi mắt thấy còn ở mép nhưng nhân vật vừa rời đất vài khung, game không cho nhảy. Thêm 4–9 khung coyote là đỡ." },
      { q: "Nên sửa cú nhảy thế nào cho chắc tay và linh hoạt?", o: ["Tăng độ cao nhảy lên gấp đôi so với trước", "Rơi nhanh hơn lên, giữ lâu nhảy cao hơn", "Bỏ đổi hướng trên không cho giống thật", "Giảm tốc độ chạy để dễ canh chỗ đáp"], a: 1, e: "Trọng lực rơi gấp 1,5–3 lần làm cú nhảy chắc; thả nút sớm cắt vận tốc lên cho một nút cả nhảy thấp lẫn cao." },
      { q: "Máy quay nên sửa thế nào?", o: ["Phóng to sát vào nhân vật hơn nữa", "Đặt máy quay cố định ở giữa màn", "Giật theo nhân vật nhưng nhanh hơn", "Nhìn trước, đổi độ cao khi đáp đất"], a: 3, e: "Máy quay nhìn về hướng đang chạy để thấy chỗ đáp, chỉ đổi độ cao khi đáp đất để hình không giật theo mỗi cú nhảy." }
    ]
  };

  G.references = G.references || {};
  G.references.g10 = {
    play: ["Celeste (phòng ngắn, hồi sinh tức thì, chế độ Hỗ trợ)", "Super Meat Boy (đi cảnh chính xác, chiếu lại các lần chết cùng lúc)", "Super Mario Bros. Wonder (cổ điển 2D, mỗi màn một ý)", "Super Mario Odyssey (nhặt đồ 3D, nhiều mục tiêu trong một thế giới nhỏ)", "Braid (đi cảnh giải đố với luật tua ngược)", "Inside (đi cảnh điện ảnh)", "Jump King (leo khó, rơi là mất tiến độ)"],
    read: ["Game Feel – Steve Swink (cảm giác điều khiển)", "Math for Game Programmers: Building a Better Jump – Kyle Pittman, GDC 2016 (tính cú nhảy từ độ cao và thời gian)", "Level Up! – Scott Rogers (thiết kế màn và máy quay)", "Kênh Game Maker's Toolkit – Mark Brown (nhiều video phân tích màn đi cảnh)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    I.g10 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.jump, S.swink, S.juice, S.sdtGames, S.juul13, S.flow, S.rogers, S.gmtk].filter(Boolean),
      note: "Số nhảy, tầm xa, số phòng và thời gian trong ví dụ là số minh hoạ (đã tính lại), không phải số của một game cụ thể. Khoảng coyote 4–9 khung và hệ số rơi 1,5–3 lần là khoảng thường gặp, không phải chuẩn cố định."
    };
  }
})();
