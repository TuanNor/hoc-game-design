// Đào sâu 6 bài Tâm lý người chơi (ps1–ps6, giai đoạn 1, bắt buộc).
// Mỗi bài thêm: nghiên cứu sâu hơn (tìm thấy gì, giới hạn, bị hiểu sai ra sao), 2 game thật mổ xẻ cụ thể,
// cách áp dụng từng bước, ví dụ làm mẫu trên game tự nghĩ ra, lỗi hay gặp, checklist, và phần "Làm như người trong nghề".
// Dùng GD.deepen (định nghĩa trong data/deep-a.js). Không đụng tới bộ guided.
window.GD = window.GD || {};
(function () {
  if (!GD.deepen) return;
  // Câu hỏi tiếng Anh được đẩy cùng lúc với câu tiếng Việt (giống data/quiz-add.js) để thứ tự hai bản luôn khớp.
  GD.psyDeepEnQ = GD.psyDeepEnQ || {};
  function D(id, html, qVI, qEN) {
    GD.deepen(id, html, qVI);
    const E = window.GD_EN, el = E && E.lessons && E.lessons[id];
    if (el && el.quiz) el.quiz.push(qEN);
    else GD.psyDeepEnQ[id] = { q: qEN, done: false };
  }

  D("ps1", `
<h3>Đi sâu vào nghiên cứu: chú ý chọn cái gì, bỏ cái gì</h3>
<p><b>Thứ gì “tự bật ra” khỏi màn hình.</b> Treisman &amp; Gelade (1980) cho người xem tìm một vật giữa nhiều vật nhiễu. Khi vật cần tìm khác các vật còn lại ở <b>một đặc điểm duy nhất</b> (chỉ nó màu đỏ giữa toàn màu xanh), người ta thấy gần như ngay lập tức, dù có 5 hay 50 vật nhiễu. Khi vật cần tìm chỉ khác ở <b>một tổ hợp</b> đặc điểm (hình tròn đỏ giữa hình tròn xanh và hình vuông đỏ), thời gian tìm tăng theo số vật nhiễu: mắt phải dò từng cái. Bài học cho game: tín hiệu nguy hiểm chỉ nổi bật khi nó sở hữu một đặc điểm <b>không thứ gì khác trên màn hình dùng</b>.</p>
<p><b>Thứ gì bị bỏ qua.</b> Trong thí nghiệm khỉ đột, Simons &amp; Chabris còn thấy tỉ lệ nhận ra phụ thuộc vào việc người xem đang theo dõi đội áo trắng hay áo đen: vật bất ngờ càng giống thứ đang được theo dõi thì càng dễ được thấy. Các nghiên cứu sau (Most và cộng sự, 2001) xác nhận điều này. Mù thay đổi cũng được đo kỹ: trong kiểu thí nghiệm “nhấp nháy” của Rensink, O'Regan &amp; Clark (1997), chỉ cần một khung trống chen giữa hai ảnh là người xem mất rất lâu mới thấy một chi tiết lớn đã đổi.</p>
<p><b>Hai kiểu chú ý.</b> Posner (1980) phân biệt chú ý bị <i>kéo</i> (một tia sáng loé lên, tiếng động lạ) và chú ý do người chơi <i>chủ động hướng</i> (đang tìm chìa khoá). Chú ý bị kéo nhanh nhưng dễ bị lạm dụng; chú ý chủ động bền hơn nhưng chỉ dành cho thứ khớp với mục tiêu hiện tại.</p>
<p><b>Giới hạn.</b> Phần lớn thí nghiệm dùng người xem thụ động và một vật bất ngờ duy nhất. Người chơi game thì chủ động, có kỳ vọng, và học dần ngôn ngữ thị giác của game. Vì vậy con số “một nửa không thấy” không chuyển thẳng vào game được; nó chỉ nói rằng <i>không thấy là chuyện bình thường</i>.</p>
<p><b>Bị hiểu sai thế nào.</b> (1) “Người chơi mù nên cứ thêm mũi tên” bỏ qua việc mỗi mũi tên mới làm mờ tín hiệu cũ. (2) Quy tắc 0,1 giây là về cảm nhận phản hồi giao diện, không phải thời gian người chơi kịp phản ứng với đòn đánh. (3) Mô hình đọc chữ hình chữ F từ nghiên cứu web bị đem áp lên HUD game, trong khi mắt người chơi bám quanh nhân vật và tâm màn hình.</p>

<div class="case"><b>Mổ xẻ: Sekiro: Shadows Die Twice và ký hiệu “nguy”</b><p><b>Người chơi trải nghiệm:</b> giữa một chuỗi đòn chém có thể đỡ, một ký tự đỏ hiện trên đầu kẻ địch kèm một âm thanh riêng, báo đòn không đỡ được (đâm, quét chân, tóm). <b>Cơ chế:</b> ký hiệu đỏ là đặc điểm duy nhất trên màn hình, nên bật ra kể cả giữa tia lửa va kiếm; âm thanh đi kèm cho người chơi kênh thứ hai khi mắt đang dán vào thanh thế. <b>Vì sao hiệu quả:</b> một tín hiệu chung cho ba loại đòn, rồi người chơi đọc tư thế để chọn cách đáp (nhảy, đạp, né). Tín hiệu báo “có nguy”, kỹ năng đọc tư thế quyết định “nguy gì”. Đây là chia việc giữa chú ý bị kéo và chú ý chủ động.</p></div>
<div class="case"><b>Mổ xẻ: DOOM (2016) và quỷ choáng phát sáng</b><p><b>Người chơi trải nghiệm:</b> bắn đủ, con quỷ khựng lại và nhấp nháy màu xanh, khi lại đủ gần thì chuyển cam; lao tới là được đòn kết liễu rơi máu. <b>Cơ chế:</b> nhấp nháy là chuyển động cộng màu bão hoà, hai thứ mắt bắt nhanh nhất, trên nền màu đất tối của địa ngục. <b>Vì sao hiệu quả:</b> tín hiệu xuất hiện đúng lúc người chơi đang tìm mục tiêu tiếp theo (khớp mục tiêu), nên không bị bỏ lỡ dù cảnh rất hỗn loạn, và nó dẫn người chơi lao lên phía trước, đúng lối chơi game muốn.</p></div>

<h3>Cách áp dụng khi thiết kế</h3>
<ol>
<li><b>Liệt kê tín hiệu</b> trong một khung hình: mọi thứ phát sáng, nhấp nháy, phát tiếng.</li>
<li><b>Xếp hạng theo mức cần</b>: thứ gì phải thấy trong 0,5 giây tới để không chết.</li>
<li><b>Gán cho tín hiệu hạng 1 một đặc điểm độc quyền</b> (màu, hình, âm) và cấm mọi hiệu ứng khác dùng đặc điểm đó.</li>
<li><b>Tính thời gian báo tối thiểu</b> = phản ứng + quyết định + thời gian khởi động hành động đáp trả + một khoảng dư.</li>
<li><b>Thêm kênh thứ hai</b> (âm thanh, rung) cho tín hiệu hạng 1; không chỉ dựa vào màu vì khoảng 8% nam giới có khó khăn phân biệt màu.</li>
<li><b>Kiểm bằng playtest</b>: hỏi sau trận người chơi đã thấy gì, đối chiếu với nguyên nhân chết.</li>
</ol>

<h3>Ví dụ làm mẫu: boss “Thợ Rèn Gỉ” (game tự nghĩ ra)</h3>
<p>Action RPG góc nhìn từ trên. Né của nhân vật mất 0,1 giây khởi động. Lấy phản ứng 0,25 giây, quyết định 0,1 giây, khoảng dư 0,15 giây: thời gian báo tối thiểu = 0,25 + 0,1 + 0,1 + 0,15 = <b>0,6 giây</b>.</p>
<table><tr><th>Đòn</th><th>Bản đầu</th><th>Vấn đề</th><th>Bản sửa</th></tr>
<tr><td>Búa bổ</td><td>Báo 0,4 giây, nhấc búa</td><td>Dưới mức tối thiểu 0,6</td><td>Báo 0,7 giây, giữ tư thế nhấc búa</td></tr>
<tr><td>Quét lửa</td><td>Báo 0,3 giây, búa phát sáng cam</td><td>Cam trùng màu lò rèn và hiệu ứng trúng đòn</td><td>Báo 0,9 giây, lửa trắng xanh (màu độc quyền) và tiếng rít tăng dần</td></tr>
<tr><td>Tóm (không đỡ được)</td><td>Chỉ có hoạt ảnh</td><td>Chết nhiều nhất, người chơi không biết vì sao</td><td>Báo 1,0 giây, ký hiệu đỏ trên đầu, âm riêng, rung nhẹ tay cầm</td></tr></table>
<p>Kết quả mong đợi để kiểm lại bằng playtest: tỉ lệ chết do “Tóm” giảm, và khi hỏi, người chơi gọi tên được đòn đã giết họ.</p>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Dùng cùng một màu cho “nguy hiểm”, “trúng đòn” và “vật phẩm hiếm”.</li>
<li>Hiệu ứng của chính người chơi (nổ, chém) sáng hơn tín hiệu báo đòn của kẻ địch.</li>
<li>Thời gian báo đặt theo cảm giác của designer, người đã thuộc mọi đòn.</li>
<li>Chỉ báo bằng hình khi camera có thể quay đi chỗ khác.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>Mỗi tín hiệu hạng 1 có một đặc điểm không thứ gì khác dùng.</li>
<li>Thời gian báo của từng đòn được tính, không đoán.</li>
<li>Tín hiệu quan trọng có ít nhất hai kênh.</li>
<li>Đã thử khung hình ở chế độ mô phỏng mù màu và ở độ sáng thấp.</li>
<li>Đã có số liệu chết theo từng đòn từ playtest.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<p><b>Thử nheo mắt.</b> Senior chụp màn hình cảnh đông nhất, làm mờ ảnh hoặc thu nhỏ còn bằng con tem, rồi hỏi: thứ còn nhìn rõ có phải thứ quan trọng nhất không. Việc này mất một phút và bắt được phần lớn lỗi “hiệu ứng lấn tín hiệu” trước khi tốn tiền playtest.</p>
<p><b>Không gợi ý trước khi hỏi.</b> Trong playtest, họ không hỏi “bạn có thấy vòng đỏ không?” (câu hỏi đã chỉ chỗ). Họ hỏi “trận vừa rồi bạn chết vì gì?” rồi so với log.</p>
<p><b>Một bảng “ai được dùng màu gì”.</b> Trong review, senior yêu cầu đội VFX và UI cùng giữ một bảng màu dành riêng; ai muốn dùng màu nguy hiểm cho hiệu ứng mới phải xin, giống như xin dùng một phím đã có chức năng.</p>
</div>`,
    { q: "Mọi đòn của boss đều phát sáng cam trước khi đánh. Người chơi liên tục trúng một đòn quét không đỡ được. Cách sửa nào dựa đúng vào nghiên cứu về thứ “tự bật ra”?", o: ["Làm hiệu ứng cam của mọi đòn to và sáng hơn nhiều", "Làm chậm tất cả các đòn thêm khoảng nửa giây", "Cho riêng đòn quét một màu và âm thanh độc quyền", "Thêm dòng chữ cảnh báo ở góc trên màn hình"], a: 2, e: "Một tín hiệu bật ra khi nó có đặc điểm mà không thứ gì khác trên màn hình dùng. Làm cam to hơn vẫn trùng với các đòn khác; chữ ở góc nằm ngoài vùng mắt đang nhìn." },
    { q: "Every boss attack glows orange before striking. Players keep getting hit by one unblockable sweep. Which fix correctly follows the research on what \"pops out\"?", o: ["Make the orange effect of every attack bigger and brighter", "Slow every one of the boss's attacks by about half a second", "Give only the sweep its own exclusive colour and sound", "Add a warning line of text at the top corner of the screen"], e: "A signal pops out when it has a feature nothing else on screen uses. A bigger orange still matches the other attacks; text in a corner sits outside where the eyes are looking." });

  D("ps2", `
<h3>Đi sâu vào nghiên cứu: học bền thì cần gì</h3>
<p><b>Gom cụm là lý do chuyên gia “nhớ nhiều”.</b> Chase &amp; Simon (1973) cho kỳ thủ cờ vua xem bàn cờ vài giây rồi xếp lại. Kỳ thủ giỏi xếp đúng nhiều hơn hẳn người mới với thế cờ thật, nhưng gần như ngang người mới khi quân cờ đặt ngẫu nhiên. Họ không có trí nhớ to hơn; họ gom nhiều quân thành một mẫu quen. Designer là chuyên gia của game mình: một màn hình mà họ thấy “chỉ có 3 thứ” có thể là 9 thứ rời rạc với người mới.</p>
<p><b>Tự nhớ lại mạnh hơn đọc lại.</b> Roediger &amp; Karpicke (2006): nhóm học rồi làm bài kiểm tra nhớ lại giữ kiến thức sau một tuần tốt hơn nhóm đọc lại nhiều lần, dù nhóm đọc lại <i>cảm thấy</i> mình nhớ tốt hơn. Đây gọi là hiệu ứng kiểm tra. Trong game, một tình huống buộc người chơi tự dùng lại kỹ năng mà không có gợi ý chính là bài kiểm tra nhớ lại.</p>
<p><b>Giãn cách và xen kẽ.</b> Tổng hợp của Cepeda và cộng sự (2006) trên hàng trăm thí nghiệm xác nhận ôn giãn cách tốt hơn ôn dồn. Kornell &amp; Bjork (2008) cho thấy học xen kẽ nhiều loại (nhiều hoạ sĩ trộn lẫn) giúp phân biệt tốt hơn học từng loại một khối, dù người học lại tin điều ngược lại.</p>
<p><b>Hỗ trợ có thể phản tác dụng.</b> Hiệu ứng “đảo ngược theo trình độ” (Kalyuga và cộng sự, 2003): hướng dẫn chi tiết giúp người mới nhưng làm chậm và gây khó chịu cho người đã biết, vì họ phải xử lý thêm thông tin thừa.</p>
<p><b>Giới hạn.</b> Phần lớn nghiên cứu này làm với kiến thức dạng chữ (từ vựng, sự kiện). Kỹ năng tay trong game có yếu tố vận động mà các thí nghiệm này không đo trực tiếp. Hướng chung vẫn dùng được, nhưng khoảng giãn cách cụ thể phải tìm bằng playtest.</p>
<p><b>Bị hiểu sai thế nào.</b> (1) “Người chơi có kiểu học nhìn, nghe, làm”: tổng quan của Pashler và cộng sự (2008) không tìm thấy bằng chứng rằng dạy theo “kiểu học” của từng người giúp học tốt hơn. (2) “Hướng dẫn là xấu, cứ để tự khám phá”: khám phá hoàn toàn không dẫn dắt thường kém hơn khám phá có dẫn dắt. (3) “Người chơi cảm thấy dễ thì đã học xong”: cảm giác trơn tru khi đọc lại là cảm giác sai.</p>

<div class="case"><b>Mổ xẻ: Super Mario Bros., màn 1-1</b><p><b>Người chơi trải nghiệm:</b> đứng ở bên trái, khoảng trống bên phải, khối dấu hỏi lơ lửng phía trên, rồi một con Goomba đi thẳng về phía mình. <b>Cơ chế:</b> không có chữ; mỗi vật được đặt để chỉ có một cách hợp lý mà phản ứng. Cây nấm chui ra sẽ trượt sang phải, chạm ống và bật ngược lại về phía người chơi, nên rất khó tránh. <b>Vì sao hiệu quả:</b> người chơi tự rút ra luật (nhảy lên đầu thì hạ được, đội khối thì có quà) qua làm, tức là tự nhớ lại thay vì đọc. Sau đó các ống, hố và khối xuất hiện lại theo tổ hợp mới: luyện xen kẽ ngay trong màn đầu.</p></div>
<div class="case"><b>Mổ xẻ: The Legend of Zelda: Breath of the Wild, Cao nguyên Khởi đầu</b><p><b>Người chơi trải nghiệm:</b> một vùng kín có bốn đền thử thách, mỗi đền cho đúng một năng lực (bom, nam châm, đóng băng thời gian, tạo khối băng). <b>Cơ chế:</b> một kỹ năng mới mỗi đền, được dạy trong phòng chỉ xoay quanh kỹ năng đó; ra ngoài, cao nguyên đầy tình huống cho dùng lại (nam châm kéo hòm sắt, bom phá đá). <b>Vì sao hiệu quả:</b> rời cao nguyên, người chơi đã tự dùng mỗi năng lực nhiều lần ở bối cảnh khác nhau, và cả thế giới mở sau đó là chuỗi ôn giãn cách tự nhiên không cần bảng nhắc.</p></div>

<h3>Cách áp dụng khi thiết kế</h3>
<ol>
<li><b>Liệt kê mọi thứ cần học</b> (phím, luật, ký hiệu, loại kẻ địch) thành danh sách đánh số.</li>
<li><b>Xếp lịch giới thiệu</b>: tối đa một thứ mới mỗi đoạn chơi.</li>
<li><b>Lên lịch ôn giãn dần</b> cho mỗi thứ: gặp lại sau 1, rồi 2, rồi 3–4 đoạn.</li>
<li><b>Đặt điểm kiểm tra nhớ lại</b>: tình huống cần kỹ năng mà không hiện gợi ý; gợi ý chỉ hiện sau vài lần thất bại.</li>
<li><b>Trộn</b>: khi người chơi đã biết 2–3 thứ, tạo tình huống phải chọn đúng kỹ năng nào.</li>
<li><b>Cho người giỏi lối tắt</b>: phần dạy kín đáo hoặc bỏ qua được.</li>
</ol>

<h3>Ví dụ làm mẫu: game giải đố kinh dị “Đèn Dầu” (game tự nghĩ ra)</h3>
<p>Bốn cơ chế: A = đèn soi lộ ký hiệu ẩn, B = dầu có hạn, C = tượng chỉ di chuyển khi ở trong bóng tối, D = gương phản chiếu ánh đèn. Mười phòng:</p>
<table><tr><th>Phòng</th><th>Thứ mới</th><th>Dùng lại</th><th>Ghi chú</th></tr>
<tr><td>1</td><td>A</td><td>–</td><td>Chỉ có một bức tường có ký hiệu</td></tr>
<tr><td>2</td><td>–</td><td>A</td><td>Luyện, ký hiệu ở chỗ khó thấy hơn</td></tr>
<tr><td>3</td><td>B</td><td>–</td><td>Hành lang dài, dầu cạn dần</td></tr>
<tr><td>4</td><td>–</td><td>A, B</td><td>Phải chọn soi chỗ nào cho đủ dầu</td></tr>
<tr><td>5</td><td>C</td><td>B</td><td>Tắt đèn tiết kiệm dầu thì tượng tiến lại</td></tr>
<tr><td>6</td><td>–</td><td>B, C</td><td>Trộn, không có A</td></tr>
<tr><td>7</td><td>–</td><td>A, C</td><td>Kiểm tra nhớ lại A: không gợi ý, gợi ý sau 3 lần sai</td></tr>
<tr><td>8</td><td>D</td><td>A</td><td>Gương chiếu ánh đèn lên ký hiệu ở trần</td></tr>
<tr><td>9</td><td>–</td><td>B, C, D</td><td>Trộn ba cơ chế</td></tr>
<tr><td>10</td><td>–</td><td>A, B, C, D</td><td>Phòng tổng kết</td></tr></table>
<p>Kiểm tra lịch: mỗi phòng tối đa một thứ mới. A xuất hiện ở phòng 1, 2, 4, 7, 10: khoảng cách 1, 2, 3, 3, giãn dần. Không phòng nào giới thiệu thứ mới cùng lúc với một phòng trộn khó.</p>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Dạy một cơ chế rồi bỏ quên tới tận boss cuối.</li>
<li>Gợi ý luôn hiện, nên người chơi không bao giờ phải tự nhớ lại.</li>
<li>Đo phần dạy bằng câu hỏi “bạn hiểu chưa?” thay vì bằng việc họ làm được.</li>
<li>Bắt người chơi quay lại sau thời gian dài học lại từ đầu, hoặc không giúp gì cả.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>Có danh sách mọi thứ cần học và lịch giới thiệu.</li>
<li>Mỗi thứ có ít nhất ba lần gặp lại, khoảng cách giãn dần.</li>
<li>Có ít nhất một điểm kiểm tra nhớ lại không gợi ý cho mỗi kỹ năng chính.</li>
<li>Có tình huống trộn buộc chọn đúng kỹ năng.</li>
<li>Người giỏi bỏ qua hoặc lướt nhanh được phần dạy.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<p><b>Đo bằng lần đầu làm đúng.</b> Senior không hỏi người chơi đã hiểu chưa. Họ đo ở mỗi nhịp dạy: bao nhiêu người làm đúng ở lần thử đầu, mất bao lâu. Nhịp dạy mà nhiều người sai lần đầu là nhịp dạy hỏng, dù tester nói “dễ mà”.</p>
<p><b>Playtest quay lại.</b> Mời lại cùng tester sau khoảng một tuần, cho chơi tiếp từ file lưu cũ, không nhắc gì. Kỹ năng nào họ quên là kỹ năng chưa được ôn đủ.</p>
<p><b>Đọc lịch dạy như đọc bảng tính.</b> Trong review màn, họ yêu cầu một bảng giống bảng “Đèn Dầu” cho cả game. Hai cơ chế mới liền nhau, hoặc một cơ chế biến mất quá lâu, sẽ hiện ra ngay trên bảng trước khi ai phải chơi.</p>
</div>`,
    { q: "Người chơi nghỉ một tuần rồi quay lại và quên mất cách lướt huỷ đòn. Thiết kế nào dùng đúng hiệu ứng tự nhớ lại?", o: ["Phòng cần lướt huỷ, không gợi ý, gợi ý chỉ hiện sau hai lần sai", "Mỗi lần mở game hiện lại toàn bộ bảng hướng dẫn phím từ đầu tới cuối", "Thêm trang sổ tay ghi cách lướt huỷ để người chơi đọc khi cần", "Giảm sát thương kẻ địch để người chơi không cần dùng lướt huỷ"], a: 0, e: "Tự nhớ lại trong tình huống thật giữ kỹ năng tốt hơn đọc lại. Gợi ý trễ là lưới an toàn cho người thật sự quên." },
    { q: "A player returns after a week off and has forgotten how to dash-cancel. Which design correctly uses the recall effect?", o: ["A room needing a dash-cancel, no hint, a hint only after two failures", "Show the entire button tutorial from start to end every time the game opens", "Add a journal page describing dash-cancelling for players to read when needed", "Lower enemy damage so players never need to use the dash-cancel at all"], e: "Recalling in a real situation keeps a skill better than rereading. The delayed hint is a safety net for players who have truly forgotten." });

  D("ps3", `
<h3>Đi sâu vào nghiên cứu: phần thưởng không xấu, cách đưa mới quyết định</h3>
<p><b>Thí nghiệm gốc nói gì.</b> Deci (1971) cho sinh viên giải câu đố khối; nhóm được trả tiền ở giai đoạn giữa, khi hết tiền, dành ít thời gian tự nguyện chơi tiếp hơn nhóm không được trả. Trong thí nghiệm vẽ của Lepper, Greene &amp; Nisbett (1973) còn có một nhóm thứ ba: trẻ nhận phần thưởng <b>bất ngờ</b>, không được hứa trước. Nhóm này <b>không</b> giảm hứng thú. Nghĩa là thứ gây hại không phải bản thân phần thưởng, mà là phần thưởng được hứa trước như điều kiện để làm.</p>
<p><b>Thông tin hay kiểm soát.</b> Thuyết Đánh giá nhận thức, một nhánh của SDT, giải thích: cùng một phần thưởng có thể được đọc như <i>thông tin</i> (“bạn đã giỏi”) hoặc như <i>kiểm soát</i> (“làm đi để được trả”). Đọc theo kiểu nào phụ thuộc cách trình bày.</p>
<p><b>Không chỉ có hai loại động lực.</b> SDT mô tả một dải từ ngoại tại tới nội tại: làm vì thưởng phạt bên ngoài; làm vì <i>áy náy hoặc sợ mất</i> (động lực “nội nhập”, ví dụ sợ đứt chuỗi đăng nhập); làm vì thấy việc đó có giá trị với mình; rồi tới làm vì bản thân việc đó vui. Mức “áy náy” giữ chân được nhưng thường đi kèm căng thẳng.</p>
<p><b>Trong game.</b> Ryan, Rigby &amp; Przybylski (2006) và Przybylski, Rigby &amp; Ryan (2010) đo mức thoả mãn ba nhu cầu bằng bảng hỏi PENS và thấy nó dự đoán mức thích và ý định chơi tiếp tốt hơn chỉ hỏi “game có vui không”. Rigby &amp; Ryan viết lại cho người làm game trong sách “Glued to Games” (2011).</p>
<p><b>Giới hạn.</b> Cameron &amp; Pierce (1994) tổng hợp và cho rằng tác hại của phần thưởng rất nhỏ; Deci, Koestner &amp; Ryan (1999) phân tích lại và phản bác. Cuộc tranh luận cho thấy tác hại có điều kiện: rõ nhất với phần thưởng vật chất, hứa trước, gắn với việc vốn đã vui. Phần lớn số liệu game là tự báo cáo qua bảng hỏi.</p>
<p><b>Bị hiểu sai thế nào.</b> (1) “Nội tại tốt, ngoại tại xấu”: game nào cũng có điểm, cấp, đồ; vấn đề là chúng nói gì với người chơi. (2) “Tự chủ là thêm lựa chọn”: mười lựa chọn vô nghĩa không bằng hai lựa chọn có đánh đổi. (3) Dùng SDT như nhãn dán sau khi làm xong tính năng, thay vì câu hỏi trước khi làm.</p>

<div class="case"><b>Mổ xẻ: Monster Hunter: World</b><p><b>Người chơi trải nghiệm:</b> chọn một trong 14 loại vũ khí, mỗi loại như một lối chơi riêng; săn một con quái nhiều lần tới khi đọc được từng động tác; bắn pháo hiệu cầu cứu để người lạ vào giúp. <b>Cơ chế:</b> Tự chủ đến từ chọn vũ khí và cách chuẩn bị; Năng lực đến từ việc lần săn sau nhanh hơn, ít trúng đòn hơn, thấy rõ bằng thời gian săn; Gắn kết đến từ săn chung. <b>Vì sao hiệu quả:</b> trang bị làm từ bộ phận quái là phần thưởng mang thông tin: nó chứng minh bạn đã hạ được con đó, và giúp bạn đi săn con mạnh hơn. Phần thưởng nuôi Năng lực thay vì thay thế niềm vui săn.</p></div>
<div class="case"><b>Mổ xẻ: Animal Crossing: New Horizons</b><p><b>Người chơi trải nghiệm:</b> trang trí đảo tuỳ ý, trò chuyện với dân làng, thăm đảo bạn bè; song song có điểm Nook Miles cho nhiều việc nhỏ. <b>Cơ chế:</b> phần ngoại tại (Nook Miles) trải rộng trên rất nhiều hoạt động khác nhau, nên nó gợi ý việc để thử chứ không ép lặp một việc. Phần nội tại (sắp xếp, sáng tạo, quan hệ với dân làng) là trung tâm. <b>Vì sao hiệu quả:</b> game ít phạt nặng khi người chơi vắng mặt, nên động lực “áy náy” yếu hơn nhiều so với kiểu chuỗi đăng nhập mất trắng. Người chơi quay lại vì muốn, không vì sợ.</p></div>

<h3>Cách áp dụng khi thiết kế</h3>
<ol>
<li><b>Viết lý do người chơi làm việc này nếu bỏ hết phần thưởng.</b> Không viết được thì vấn đề nằm ở hoạt động, không ở phần thưởng.</li>
<li><b>Chấm từng tính năng</b> theo Năng lực, Tự chủ, Gắn kết, mỗi mục 0–2.</li>
<li><b>Đọc phần thưởng</b>: nó nói “bạn đã giỏi” hay “làm đi để được trả”?</li>
<li><b>Kiểm tra mức áy náy</b>: có gì người chơi mất nếu nghỉ vài ngày không?</li>
<li><b>Sửa tính năng điểm thấp</b> bằng cách đổi phần thưởng sang thông tin, thêm lựa chọn có đánh đổi, hoặc thêm lý do xã hội. Không sửa được thì cắt.</li>
</ol>

<h3>Ví dụ làm mẫu: Action RPG “Kiếm Sương” (game tự nghĩ ra)</h3>
<table><tr><th>Tính năng</th><th>Năng lực</th><th>Tự chủ</th><th>Gắn kết</th><th>Tổng</th></tr>
<tr><td>Nhiệm vụ ngày “hạ 50 sói, nhận 200 vàng”</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>Thử thách vũ khí: hạ quái tinh anh chỉ bằng đỡ, mở một đòn kỹ thuật</td><td>2</td><td>1</td><td>0</td><td>3</td></tr>
<tr><td>Ba thế kiếm tự ghép</td><td>1</td><td>2</td><td>0</td><td>3</td></tr>
<tr><td>Săn chung với bang hội</td><td>1</td><td>1</td><td>2</td><td>4</td></tr></table>
<p><b>Sửa nhiệm vụ ngày:</b> đổi thành “Lời nhờ của làng”, mỗi ngày ba lời nhờ để chọn một, mỗi lời nhờ gắn một dân làng và một kiểu thử thách (hạ nhanh, không trúng đòn, dùng thế kiếm lạ). Phần thưởng là manh mối đòn kỹ thuật mới, không phải vàng. Không làm cũng không mất gì. Chấm lại: Năng lực 1, Tự chủ 2, Gắn kết 1, tổng 4.</p>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Gắn tiền tệ vào chính hoạt động cốt lõi đang vui.</li>
<li>Dùng chuỗi đăng nhập mất trắng làm công cụ giữ chân chính.</li>
<li>Thêm lựa chọn mà mọi lựa chọn cho cùng một kết quả.</li>
<li>Nghĩ Gắn kết chỉ có ở game nhiều người; nhân vật đồng hành viết tốt cũng nuôi được nó.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>Mỗi tính năng có lý do tồn tại khi bỏ phần thưởng.</li>
<li>Đã chấm ba nhu cầu cho mọi tính năng lớn.</li>
<li>Phần thưởng chính mang thông tin về năng lực.</li>
<li>Nghỉ vài ngày không bị phạt nặng.</li>
<li>Game có 1–2 động lực chính được viết rõ trong tài liệu.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<p><b>Hỏi để lộ ra nhu cầu.</b> Sau playtest, senior hỏi câu mở: “Lúc nào bạn thấy mình giỏi lên?”, “Có lúc nào bạn thấy bị ép làm gì không?”, “Bạn có muốn kể cho ai về đoạn nào không?”. Ba câu tương ứng ba nhu cầu, nhưng không dùng thuật ngữ.</p>
<p><b>Xem người chơi tắt game ở đâu.</b> Nếu phần lớn phiên chơi kết thúc ngay sau khi nhận quà ngày, đó là dấu hiệu người chơi đến vì phần thưởng, không vì game. Senior đưa số liệu này vào review như một cảnh báo, không phải một thành tích.</p>
<p><b>Câu hỏi trước khi duyệt tính năng thưởng:</b> “Nếu ngày mai tắt phần thưởng này, người chơi còn làm việc đó không?”. Câu trả lời “không” không có nghĩa là cắt ngay, mà là phải biết mình đang mua giữ chân bằng gì.</p>
</div>`,
    { q: "Số liệu cho thấy phần lớn phiên chơi kết thúc trong 2 phút sau khi nhận quà ngày. Cách đọc hợp lý nhất?", o: ["Quà ngày đang quá ít nên người chơi chưa đủ lý do ở lại lâu", "Game quá khó nên người chơi bỏ cuộc sau khi đăng nhập vào", "Người chơi bận nên chỉ đủ thời gian ghé vào vài phút mỗi ngày", "Người chơi đến vì phần thưởng, chưa vì bản thân hoạt động"], a: 3, e: "Rời đi ngay sau khi nhận thưởng cho thấy động lực ngoại tại hoặc áy náy. Tăng quà chỉ làm phụ thuộc thêm; cần làm hoạt động chính đáng ở lại." },
    { q: "Data shows most sessions end within 2 minutes of claiming the daily reward. What is the most sensible reading?", o: ["The daily reward is too small, so players lack a reason to stay longer", "The game is too hard, so players give up right after logging in", "Players are busy and only have time to drop in for a few minutes", "Players come for the reward, not yet for the in-game activity itself"], e: "Leaving right after the reward points to external or guilt-driven motivation. A bigger reward only deepens the dependence; the core activity must be worth staying for." });

  D("ps4", `
<h3>Đi sâu vào nghiên cứu: muốn khác với thích</h3>
<p><b>Muốn và thích là hai hệ khác nhau.</b> Berridge &amp; Robinson (1998) cho thấy ở chuột, làm suy giảm dopamine khiến con vật không còn chủ động tìm phần thưởng nhưng vẫn có biểu hiện thích vị ngọt khi được đưa vào miệng. Họ gọi phần dopamine là <i>sự nổi bật thôi thúc</i>: nó làm tín hiệu báo thưởng trở nên hút. Hệ quả cho game: một hệ thống có thể làm người chơi <b>muốn</b> bấm tiếp mà không làm họ <b>thích</b> hơn.</p>
<p><b>Gần đích thì tăng tốc.</b> Kivetz, Urminsky &amp; Zheng (2006) thấy khách có thẻ tích điểm cà phê mua dày hơn khi gần đủ điểm. Nunes &amp; Drèze (2006) phát thẻ rửa xe: thẻ cần 8 dấu, hoặc thẻ cần 10 dấu nhưng được tặng sẵn 2. Số lần còn phải đi bằng nhau, nhưng nhóm được tặng sẵn hoàn thành nhiều hơn rõ rệt (khoảng 34% so với 19%). Thanh tiến độ và “đã có 2/10” đều dùng hai hiệu ứng này.</p>
<p><b>Thưởng ngắt quãng làm hành vi khó tắt.</b> Hành vi được thưởng không đều sẽ kéo dài lâu hơn sau khi phần thưởng dừng hẳn, so với hành vi được thưởng mọi lần. Đây là lý do người chơi vẫn đánh quái sau khi một bản cập nhật đã bỏ món đồ họ săn.</p>
<p><b>Thói quen mất bao lâu.</b> Lally và cộng sự (2010) theo dõi người tập một thói quen mới mỗi ngày: thời gian tới khi hành vi tự động có trung vị khoảng 66 ngày, dao động rất rộng từ 18 tới 254 ngày. “21 ngày tạo thói quen” không có cơ sở.</p>
<p><b>Giới hạn.</b> Lịch thưởng được đo trên động vật đói trong hộp thí nghiệm. Người chơi có nhiều nguồn thưởng chồng lên nhau, có mục tiêu riêng, và biết mình đang chơi game. Gọi mọi game có phần thưởng là “hộp Skinner” là đơn giản hoá quá mức.</p>
<p><b>Bị hiểu sai thế nào.</b> (1) “Dopamine hit” như một liều sung sướng: dopamine gắn với thôi thúc và học. (2) “Thưởng biến đổi luôn tốt hơn”: không có phần cố định, người chơi xui mất phương hướng. (3) “Nhiều thưởng hơn thì vui hơn”: người chơi nhanh chóng quen với mức thưởng mới.</p>

<div class="case"><b>Mổ xẻ: Vampire Survivors và cái rương</b><p><b>Người chơi trải nghiệm:</b> hạ quái lớn, rương rơi; mở ra là một đoạn hoạt ảnh vài giây với tiền vàng phun lên, nhạc dồn, rồi mới lộ 1, 3 hoặc 5 món nâng cấp. <b>Cơ chế:</b> số món là biến đổi; đoạn chờ được kéo dài và “làm to” bằng âm thanh, ánh sáng. Đúng điều nghiên cứu lỗi dự đoán nói: hưng phấn nằm ở lúc chờ. <b>Vì sao hiệu quả:</b> phần thưởng thật sự đổi lối chơi (nâng cấp vũ khí, tiến hoá), nên khoảnh khắc chờ có ý nghĩa, không phải chỉ là đèn nháy. Game bán một lần, không bán rương, nên cơ chế này không chạm vào tiền thật.</p></div>
<div class="case"><b>Mổ xẻ: Genshin Impact và bảo hiểm khi quay nhân vật</b><p><b>Người chơi trải nghiệm:</b> tỉ lệ ra nhân vật 5 sao mỗi lượt quay rất thấp, nhưng theo quy tắc game công bố, tối đa 90 lượt chắc chắn có một nhân vật 5 sao; cộng đồng quan sát thấy tỉ lệ tăng mạnh từ khoảng lượt 74. <b>Cơ chế:</b> kết hợp tỉ lệ biến đổi với một đích cố định; bộ đếm lượt cho hiệu ứng gần đích. <b>Vì sao hiệu quả và vì sao gây tranh cãi:</b> bảo hiểm đặt giới hạn cho chuỗi xui, nên người chơi thấy “có điểm kết thúc”. Nhưng chính hiệu ứng gần đích cũng thúc người ở lượt 70 nạp thêm tiền để “không phí” các lượt đã quay. Một cơ chế, hai mặt.</p></div>

<h3>Cách áp dụng khi thiết kế</h3>
<ol>
<li><b>Vẽ dòng thời gian phần thưởng</b>: trong 30 phút đầu, phần thưởng nào tới ở phút nào.</li>
<li><b>Tách lớp</b>: lớp cố định (mục tiêu chắc chắn), lớp biến đổi (bất ngờ), lớp bảo hiểm (giới hạn xui).</li>
<li><b>Tính phân bố, không chỉ trung bình</b>: bao nhiêu phần trăm người chơi sẽ xui hơn mức chấp nhận được.</li>
<li><b>Thiết kế khoảnh khắc chờ</b> tương xứng độ hiếm, và cho phần thưởng thay đổi lối chơi.</li>
<li><b>Kiểm tra đạo đức</b>: lớp biến đổi có gắn với tiền thật không, có đếm ngược giả không, tỉ lệ có công khai không.</li>
</ol>

<h3>Ví dụ làm mẫu: tỉ lệ rơi đồ huyền thoại (game tự nghĩ ra)</h3>
<p>Action RPG, mỗi quái tinh anh có 1% rơi vũ khí huyền thoại. Trung bình cần 100 lần hạ. Nhưng trung vị chỉ khoảng 69 lần, và xác suất hạ 200 con vẫn trắng tay là 0,99<sup>200</sup> ≈ <b>13,4%</b>: cứ khoảng 7–8 người thì một người xui tới mức đó.</p>
<table><tr><th>Phương án</th><th>Ai được lợi</th><th>Rủi ro</th></tr>
<tr><td>Giữ nguyên 1%</td><td>Bất ngờ thuần tuý</td><td>13,4% người chơi trắng tay sau 200 lần</td></tr>
<tr><td>Bảo hiểm cứng ở lần 150</td><td>Không ai phải quá 150 lần</td><td>0,99<sup>149</sup> ≈ 22,4% người chơi sẽ chạm mốc này</td></tr>
<tr><td>Bảo hiểm cứng ở lần 150 + thanh “mảnh huyền thoại” hiện số lần</td><td>Thêm hiệu ứng gần đích, người xui vẫn thấy tiến độ</td><td>Cần kiểm tra không biến thành việc cày bắt buộc</td></tr></table>
<p>Chọn phương án 3, vì game bán một lần, không có tiền thật trong vòng lặp này.</p>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Chỉ nhìn tỉ lệ trung bình, bỏ qua đuôi xui.</li>
<li>Khoảnh khắc chờ dài như nhau cho mọi độ hiếm, nên người chơi chán chờ.</li>
<li>Phần thưởng chỉ là chỉ số nhỏ, không đổi cách chơi.</li>
<li>Đặt đích quá gần đầu game rồi không còn đích nào sau đó.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>Có dòng thời gian phần thưởng cho 30 phút đầu và cho một phiên chơi điển hình.</li>
<li>Mỗi lớp biến đổi có tính đuôi xui và có bảo hiểm.</li>
<li>Khoảnh khắc chờ tăng theo độ hiếm.</li>
<li>Không có lớp biến đổi nào gắn trực tiếp với tiền thật mà không công khai tỉ lệ.</li>
<li>Đã trả lời: người chơi còn vui khi biết rõ cơ chế không.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<p><b>Mô phỏng trước khi tranh luận.</b> Senior không cãi “1% là ít hay nhiều”. Họ mô phỏng mười nghìn người chơi trong bảng tính, xem người xui nhất 10% phải hạ bao nhiêu con, rồi đặt câu hỏi cho đội: ta chấp nhận để những người đó chờ bao lâu.</p>
<p><b>Đo thời gian tới phần thưởng có ý nghĩa đầu tiên.</b> Trong playtest, họ ghi phút người chơi nhận món đầu tiên làm đổi lối chơi, và so với phút người chơi bắt đầu tỏ ra chán.</p>
<p><b>Một vòng review riêng cho đạo đức.</b> Với mọi hệ thống có ngẫu nhiên và tiền, họ yêu cầu ghi rõ trong tài liệu: tỉ lệ công khai ở đâu, bảo hiểm ở mức nào, có giới hạn chi tiêu hay không. Viết ra giấy làm những chỗ đáng ngại khó bị lướt qua.</p>
</div>`,
    { q: "Một món đồ có 1% rơi mỗi lần hạ quái, các lần độc lập. Sau 100 lần hạ, khoảng bao nhiêu người chơi vẫn chưa có món đó?", o: ["Gần như không ai, vì 100 lần là đủ", "Khoảng 37% người chơi", "Khoảng 63% người chơi", "Đúng một nửa số người chơi"], a: 1, e: "Xác suất trắng tay là 0,99 mũ 100 ≈ 0,366. Hơn một phần ba người chơi chưa có đồ sau đúng số lần “trung bình”, nên cần tính đuôi xui và bảo hiểm." },
    { q: "An item has a 1% drop chance per kill, each kill independent. After 100 kills, roughly how many players still don't have it?", o: ["Almost nobody, since 100 kills is enough", "About 37% of players", "About 63% of players", "Exactly half of all players"], e: "The chance of having nothing is 0.99 to the power 100 ≈ 0.366. More than a third of players still lack the item after exactly the \"average\" number of kills, so you need to compute the bad-luck tail and add pity." });

  D("ps5", `
<h3>Đi sâu vào nghiên cứu: flow, đỉnh và kết được đo thế nào</h3>
<p><b>Flow được đo ra sao.</b> Csikszentmihalyi dùng phương pháp lấy mẫu trải nghiệm: người tham gia mang máy nhắn tin, khi máy kêu vào thời điểm ngẫu nhiên thì ghi lại đang làm gì, thử thách và kỹ năng cảm thấy ra sao, tâm trạng thế nào. Từ đó mới có bản đồ “thử thách cao, kỹ năng cao thì flow”. Các nhóm nghiên cứu sau (như Massimini và Carli) chia bản đồ thành 4 hoặc 8 vùng: lo âu, chán, thư thái, thờ ơ… Điểm quan trọng: đó là thử thách và kỹ năng <b>cảm nhận được</b>, không phải chỉ số thật.</p>
<p><b>Đỉnh và kết.</b> Trong thí nghiệm nước lạnh của Kahneman và cộng sự (1993), người tham gia nhúng tay vào nước lạnh 60 giây; ở lần khác là 60 giây như thế cộng thêm 30 giây nước ấm lên một chút. Khi được chọn làm lại một lần, phần lớn chọn bản <b>dài hơn</b>, vì nó kết thúc dễ chịu hơn. Thời lượng gần như bị bỏ qua khi nhớ lại.</p>
<p><b>Chờ đợi thường mạnh hơn sự kiện.</b> Với game kinh dị, điều này rất thực tế: khoảng thời gian người chơi <i>biết</i> có thứ gì đó sắp tới nhưng chưa biết khi nào thường tạo căng thẳng lâu hơn chính cú hù. Cú hù cho một đỉnh ngắn; sự chờ đợi kéo dài cường độ mà không làm người chơi mệt vì phải chiến đấu. Lạm dụng cú hù thì người chơi học được nhịp và bắt đầu đoán trước, đúng như cách phản ứng chuyển sang tín hiệu báo trước ở bài Phần thưởng.</p>
<p><b>Giới hạn.</b> Các nghiên cứu sau thấy quy tắc đỉnh – kết mạnh với trải nghiệm ngắn, liền mạch; với trải nghiệm dài nhiều phần (một game 40 giờ), xu hướng chung (càng lúc càng tốt hay càng tệ) và các khoảnh khắc đáng nhớ ở giữa cũng có vai trò. Flow chủ yếu đo bằng tự báo cáo nên khó tách khỏi “đơn giản là thích”.</p>
<p><b>Bị hiểu sai thế nào.</b> (1) Vẽ đường cong Yerkes–Dodson hình chữ U ngược như định luật: thí nghiệm gốc năm 1908 làm trên chuột với sốc điện, rất hẹp. (2) “Flow nghĩa là phải có độ khó tự động”: flow cũng có thể đến từ người chơi tự chọn thử thách. (3) “Đỉnh – kết nghĩa là chỉ cần kết hay”: phần giữa nhạt vẫn làm người chơi bỏ game trước khi tới kết.</p>

<div class="case"><b>Mổ xẻ: Resident Evil 2 (2019) và Mr. X</b><p><b>Người chơi trải nghiệm:</b> giữa game, một gã khổng lồ mặc áo khoác bắt đầu đi theo khắp đồn cảnh sát; tiếng bước chân nặng vang qua tường trước khi thấy hắn. Phòng lưu game là nơi hắn không vào. <b>Cơ chế:</b> tiếng bước chân giữ người chơi ở mức căng cao kéo dài mà không cần đánh nhau liên tục; phòng lưu là khoảng nghỉ chắc chắn. <b>Vì sao hiệu quả:</b> nhịp căng – nghỉ được giao cho chính người chơi điều khiển: họ chọn khi nào rời phòng an toàn. Căng thẳng không giảm vì tê liệt, vì luôn có một chỗ để thở rồi chủ động bước ra lại.</p></div>
<div class="case"><b>Mổ xẻ: Shadow of the Colossus</b><p><b>Người chơi trải nghiệm:</b> cưỡi ngựa qua những vùng đất rộng, trống, gần như không nhạc và không kẻ địch, đôi khi vài phút liền; rồi gặp một gã khổng lồ, nhạc nổi lên, trận leo trèo nghẹt thở. <b>Cơ chế:</b> khoảng nghỉ rất dài và yên tĩnh làm tương phản cho đỉnh. Game chỉ có 16 trận chính, mỗi trận là một đỉnh. <b>Vì sao hiệu quả:</b> khoảng nghỉ không phải “thời gian chết” mà là chỗ dựng cảm giác cô độc và câu hỏi đạo đức; khi trận đánh bắt đầu, cường độ cảm thấy cao hơn nhiều so với nếu game đầy quái nhỏ ở giữa.</p></div>

<h3>Cách áp dụng khi thiết kế</h3>
<ol>
<li><b>Viết cảm xúc mục tiêu</b> cho màn và cho từng đoạn.</li>
<li><b>Vẽ đường cường độ dự định</b> (1–10) theo phút trước khi dựng màn.</li>
<li><b>Giới hạn thời gian ở mức cao</b>: thường không quá khoảng một phần ba thời lượng màn ở mức 7 trở lên.</li>
<li><b>Đặt đỉnh và kết có chủ đích</b>: đỉnh không ở quá sớm; kết là khoảnh khắc dễ chịu hoặc hé mở, không phải đi bộ về.</li>
<li><b>Thiết kế khoảng nghỉ có nội dung</b>: phần thưởng, cốt truyện, khung cảnh.</li>
<li><b>So đường dự định với đường thật</b> từ playtest.</li>
</ol>

<h3>Ví dụ làm mẫu: hầm ngục “Giếng Cạn” (game tự nghĩ ra)</h3>
<p>Action RPG, màn 20 phút. Bản đầu: đánh liên tục, 14 phút ở mức 7 trở lên (70%), boss ở phút 11, sau boss phải đi bộ 5 phút về cổng. Bản sửa:</p>
<table><tr><th>Phút</th><th>Đoạn</th><th>Cường độ</th></tr>
<tr><td>0–3</td><td>Vào hầm, khám phá, ánh đuốc</td><td>3</td></tr>
<tr><td>3–6</td><td>Nhóm quái đầu tiên</td><td>6</td></tr>
<tr><td>6–8</td><td>Phòng bích hoạ, hé lộ boss (nghỉ)</td><td>2</td></tr>
<tr><td>8–11</td><td>Hành lang bẫy và quái tinh anh</td><td>7</td></tr>
<tr><td>11–13</td><td>Mở lối tắt, điểm lưu (nghỉ)</td><td>3</td></tr>
<tr><td>13–17</td><td>Boss hai giai đoạn</td><td>9 (đỉnh)</td></tr>
<tr><td>17–20</td><td>Thang máy cổ đưa thẳng lên mặt đất, lộ phần thưởng và khung cảnh</td><td>6 (kết)</td></tr></table>
<p>Thời gian ở mức 7 trở lên: 3 + 4 = 7 phút trên 20, tức 35%. Đường về 5 phút được thay bằng thang máy, nên phiên chơi kết thúc ngay sau đỉnh bằng một khoảnh khắc dễ chịu.</p>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Đỉnh nằm ở giữa màn, phần sau đều đều tới hết.</li>
<li>Sau boss là đoạn đi bộ hoặc dọn dẹp dài.</li>
<li>Khoảng nghỉ trống rỗng, không có gì để xem hay làm.</li>
<li>Âm nhạc căng suốt, nên không còn gì để “tăng” khi tới đỉnh.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>Có đường cường độ dự định theo phút.</li>
<li>Thời gian ở mức cao được tính và có giới hạn.</li>
<li>Mỗi màn có một đỉnh rõ và một kết dễ chịu.</li>
<li>Khoảng nghỉ có nội dung.</li>
<li>Đã so đường dự định với đường thật từ playtest.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<p><b>Bài kiểm tra kể lại.</b> Một ngày sau playtest, senior nhắn tester: “Kể ba khoảnh khắc bạn nhớ nhất”. Những gì được kể là đỉnh thật; nếu không trùng với đỉnh đội dự định, màn cần sửa, dù số liệu hoàn thành đẹp.</p>
<p><b>Chồng hai đường lên nhau.</b> Người quan sát ghi theo phút: người chơi chết, dừng lại, nói gì, ngả người ra sau hay chồm tới. Ghép thành đường cường độ thật rồi đặt cạnh đường dự định trong buổi review.</p>
<p><b>Hỏi về đoạn kết riêng.</b> Trong review màn, họ luôn hỏi một câu: “Mười giây cuối trước khi người chơi có thể tắt game là gì?”. Câu này bắt được rất nhiều đoạn kết bị bỏ quên.</p>
</div>`,
    { q: "Hầm ngục 40 phút kết thúc bằng 5 phút đi bộ quay lại cổng sau khi hạ boss. Theo quy tắc đỉnh – kết, thay đổi nào hợp lý nhất?", o: ["Thêm nhiều quái trên đường về để đoạn đi bộ bớt nhàm chán", "Kéo dài hầm ngục thêm một đoạn trước boss cho đáng tiền", "Mở lối ra ngay sau boss, kết bằng phần thưởng, khung cảnh", "Đưa boss lên giữa hầm ngục để người chơi gặp đỉnh sớm hơn"], a: 2, e: "Ký ức dựa nhiều vào đỉnh và đoạn kết. Cắt đoạn nhạt sau boss và kết bằng khoảnh khắc dễ chịu giúp cả hầm ngục được nhớ tốt hơn." },
    { q: "A 40-minute dungeon ends with a 5-minute walk back to the gate after the boss. Following the peak-end rule, which change makes the most sense?", o: ["Add more enemies on the walk back so it feels less boring", "Extend the dungeon with one more section before the boss", "Open an exit right after the boss, ending on reward and view", "Move the boss to the middle so players reach the peak sooner"], e: "Memory leans heavily on the peak and the ending. Cutting the bland stretch after the boss and ending on a pleasant moment makes the whole dungeon better remembered." });

  D("ps6", `
<h3>Đi sâu vào nghiên cứu: não cân xác suất và lỗi lầm thế nào</h3>
<p><b>Xác suất bị bóp méo.</b> Phiên bản 1992 của thuyết triển vọng (Tversky &amp; Kahneman) mô tả người ta <b>thổi phồng xác suất nhỏ</b> và <b>xem nhẹ xác suất lớn</b> nhưng chưa chắc chắn. Vì thế 1% rơi đồ hiếm “cảm thấy” có cơ hội hơn thực tế, còn 90% trúng “cảm thấy” như chắc chắn, nên trượt là bị coi là gian lận.</p>
<p><b>Mọi thứ so với điểm tham chiếu.</b> Được hay mất được tính so với điều người chơi đang kỳ vọng, không so với số không. Người chơi quen nhận 3 món mỗi rương sẽ cảm thấy rương 2 món là “mất một”.</p>
<p><b>Tranh luận cần biết.</b> Gal &amp; Rucker (2018) cho rằng né mất mát được nói quá mạnh và không phải lúc nào cũng xuất hiện. Plott &amp; Zeiler (2005) thấy hiệu ứng sở hữu thay đổi nhiều theo cách làm thí nghiệm. Gilovich, Vallone &amp; Tversky (1985) kết luận “tay đang nóng” trong bóng rổ là ảo giác; Miller &amp; Sanjurjo (2018) phân tích lại và thấy có dấu hiệu tay nóng thật. Bài học: dùng các hiệu ứng như xu hướng, không như hằng số.</p>
<p><b>Công bằng nằm ở cách người chơi giải thích kết quả.</b> Thuyết quy kết của Weiner xét ba mặt: nguyên nhân ở trong hay ngoài mình, ổn định hay thay đổi, kiểm soát được hay không. Thua vì nguyên nhân <i>mình kiểm soát được và thay đổi được</i> (“mình né muộn”) khiến người ta muốn thử lại. Thua vì nguyên nhân <i>ngoài mình và không kiểm soát được</i> (“game xui”) khiến người ta bỏ.</p>
<p><b>Bị hiểu sai thế nào.</b> (1) “Mất đau gấp 2,25 lần được” được dùng như hằng số để tính phần thưởng; đó là ước lượng trung bình trong thí nghiệm cờ bạc, không phải thông số game. (2) Biến danh sách thiên kiến thành danh sách mẹo bán hàng. (3) Nghĩ ngẫu nhiên “thật” là công bằng nhất: người chơi không cảm nhận như vậy.</p>

<div class="case"><b>Mổ xẻ: Dota 2 và ngẫu nhiên “giả”</b><p><b>Người chơi trải nghiệm:</b> một kỹ năng có 25% chí mạng ra đòn khá đều, hiếm khi trắng tay quá lâu hay chí mạng liên tục nhiều lần. <b>Cơ chế:</b> nhiều hiệu ứng dùng phân phối giả ngẫu nhiên: lần đầu cơ hội thấp hơn con số hiển thị, mỗi lần trượt lại cộng thêm, trúng thì về lại mức thấp. Trung bình dài hạn vẫn là 25%. <b>Vì sao hiệu quả:</b> chuỗi xui dài và chuỗi may dài đều bị cắt. Trong game đối kháng nhiều người, chuỗi may dài của đối thủ cảm thấy bất công không kém chuỗi xui của mình. Người chơi chủ yếu nhớ cảm giác “đều tay”.</p></div>
<div class="case"><b>Mổ xẻ: Tetris và “túi bảy khối”</b><p><b>Người chơi trải nghiệm:</b> trong các bản Tetris hiện đại theo chuẩn chung, hiếm khi phải chờ thanh dài quá lâu. <b>Cơ chế:</b> bảy loại khối được bỏ vào một “túi”, xáo trộn, lấy ra hết rồi mới làm túi mới. Mỗi bảy khối luôn có đủ bảy loại. <b>Vì sao hiệu quả:</b> thua giờ gần như luôn là do người chơi xếp sai, không phải do máy “không cho thanh dài”. Kết quả được quy cho nguyên nhân kiểm soát được, nên người chơi muốn chơi lại thay vì giận.</p></div>

<h3>Cách áp dụng khi thiết kế</h3>
<ol>
<li><b>Liệt kê mọi chỗ có ngẫu nhiên hoặc mất mát</b>: trúng, chí mạng, rơi đồ, hình phạt khi chết.</li>
<li><b>Tính chuỗi xui</b>: xác suất trắng tay N lần liền ở mức người chơi sẽ để ý.</li>
<li><b>Chọn cách điều khiển ngẫu nhiên</b>: tăng dần sau mỗi lần trượt, túi xáo trộn, hoặc bảo hiểm.</li>
<li><b>Kiểm tra quy kết</b>: khi thua, màn hình có cho thấy nguyên nhân mà người chơi kiểm soát được không.</li>
<li><b>Khung mất mát</b>: mất gì, có lấy lại được không, có báo trước không.</li>
<li><b>Ranh giới</b>: hỗ trợ ẩn giúp người chơi là ổn; điều khiển ngẫu nhiên để bán hàng là không.</li>
</ol>

<h3>Ví dụ làm mẫu: chí mạng 25% (game tự nghĩ ra)</h3>
<p>Action RPG, kiếm có 25% chí mạng. Tester phàn nàn “đánh mãi không ra”. Tính cho 8 đòn liên tiếp không chí mạng:</p>
<table><tr><th>Cách tính</th><th>Không chí mạng 8 đòn liền</th><th>Chuỗi trượt dài nhất có thể</th></tr>
<tr><td>Ngẫu nhiên độc lập 25%</td><td>0,75<sup>8</sup> ≈ 10%</td><td>Không giới hạn</td></tr>
<tr><td>Tăng dần: lần thứ n sau lần trúng gần nhất có cơ hội n × 8,47%</td><td>≈ 1,4%</td><td>12 đòn (đòn thứ 12 chắc chắn trúng)</td></tr></table>
<p>Trung bình dài hạn của cả hai đều là 25%. Một trận đánh boss có khoảng 80 đòn, nên với ngẫu nhiên độc lập, gần như trận nào cũng có ít nhất một chuỗi xui dài đáng chú ý. Chọn cách tăng dần, giữ con số hiển thị 25%, và ghi rõ trong tài liệu thiết kế.</p>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Tính trung bình mà không tính chuỗi.</li>
<li>Màn hình thua chỉ ghi “Thất bại”, người chơi đổ lỗi cho game.</li>
<li>Hình phạt mất vĩnh viễn mà không báo trước.</li>
<li>Hỗ trợ ẩn trong chế độ đấu người khiến một bên được lợi bí mật.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>Mỗi chỗ ngẫu nhiên có tính chuỗi xui và chuỗi may.</li>
<li>Đã chọn và ghi lại cách điều khiển ngẫu nhiên.</li>
<li>Mỗi lần thua cho thấy một nguyên nhân người chơi sửa được.</li>
<li>Mất mát được báo trước và có đường lấy lại, trừ khi chủ đích khác và đã nói rõ.</li>
<li>Không có hỗ trợ ẩn nào gắn với chi tiêu tiền thật.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<p><b>Ghi lại câu người chơi nói khi thua.</b> Senior phân loại từng câu: “tại mình” hay “tại game”. Tỉ lệ “tại game” cao ở một đoạn là dấu hiệu đoạn đó đọc không được hoặc ngẫu nhiên quá gắt, dù số liệu độ khó trông ổn.</p>
<p><b>Xem lại cái chết.</b> Họ xin đội lập trình một công cụ phát lại vài giây trước khi chết. Khi review, cả đội xem cùng nhau và hỏi: người chơi có đủ thông tin để tránh không. Nếu không, đó là lỗi thiết kế, không phải lỗi người chơi.</p>
<p><b>Viết hỗ trợ ẩn vào tài liệu.</b> Mọi điều chỉnh ngẫu nhiên kín đáo được ghi rõ: áp dụng ở đâu, vì sao, ở chế độ nào. Không ghi ra thì sau vài bản cập nhật không ai nhớ, và có thể bị dùng sai chỗ.</p>
</div>`,
    { q: "Kiếm hiển thị 25% chí mạng, người chơi phàn nàn có lúc đánh mãi không ra. Cách sửa nào giữ đúng con số mà cảm thấy công bằng hơn?", o: ["Tăng dần cơ hội sau mỗi lần trượt, giữ trung bình 25%", "Nâng chí mạng lên 40% để chuỗi xui ít xảy ra hơn", "Ẩn con số chí mạng đi để người chơi không so sánh", "Bán vật phẩm tăng chí mạng cho người chơi muốn chắc ăn"], a: 0, e: "Ngẫu nhiên có điều khiển cắt chuỗi xui dài mà trung bình dài hạn không đổi. Nâng lên 40% đổi cân bằng; ẩn số hay bán vật phẩm không giải quyết cảm nhận công bằng." },
    { q: "A sword shows a 25% crit chance, and players complain it sometimes never procs. Which fix keeps the number honest but feels fairer?", o: ["Raise the chance after each miss, keeping a 25% average", "Raise the crit chance to 40% so bad streaks happen less", "Hide the crit number so players stop comparing results", "Sell a crit-boosting item to players who want certainty"], e: "Controlled randomness cuts long bad streaks without changing the long-run average. Raising it to 40% changes the balance; hiding the number or selling items doesn't fix the sense of fairness." });
})();
