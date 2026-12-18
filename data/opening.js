// Bài lộ trình chính: Phần mở đầu và dựng thế giới (giai đoạn 2, đặt sau bài UX).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau mọi file dữ liệu tiếng Việt khác.
window.GD = window.GD || {};
(function () {
  const lesson = {
    id: "l23", tier: 2, time: "50 phút",
    title: "Phần mở đầu và dựng thế giới: kéo người chơi vào hành trình",
    summary: "Phần mở đầu chỉ có một việc: khiến người chơi muốn chơi tiếp. Bài này dạy cách dựng thế giới hợp lý, tạo động lực và mục tiêu, và dùng nhạc, hình để làm điều đó.",
    goals: [
      "Dựng phần mở đầu theo 5 nhịp và kiểm tra bằng 3 câu hỏi của người chơi",
      "Dựng thế giới hợp lý bằng 3 luật và kể bằng thứ nhìn thấy",
      "Tạo 3 tầng mục tiêu và chọn cách tạo động lực phù hợp",
      "Lên kế hoạch nhạc và màu đổi theo từng nhịp"
    ],
    body: `
<h3>Phần mở đầu để làm gì?</h3>
<p>Phần mở đầu (prologue) <b>không</b> phải chỗ kể hết thế giới, cũng không phải bài hướng dẫn. Nó chỉ có một việc: khiến người chơi <b>muốn chơi tiếp</b>. Khi phần mở đầu kết thúc, người chơi phải tự trả lời được 3 câu:</p>
<ol>
<li><b>Mình là ai, đang ở đâu?</b> Đủ để hiểu, không cần đầy đủ.</li>
<li><b>Thế giới này có gì không ổn?</b> Một vết nứt, một mất mát, một bí ẩn.</li>
<li><b>Bây giờ mình muốn làm gì, và vì sao?</b> Mục tiêu rõ, lý do có cảm xúc.</li>
</ol>
<p>Nếu người chơi không trả lời được câu 3 bằng lời của chính họ thì phần mở đầu chưa đạt, dù hình và nhạc đẹp đến đâu.</p>

<h3>Năm nhịp của một phần mở đầu</h3>
<table><tr><th>Nhịp</th><th>Mục đích</th><th>Người chơi làm gì</th><th>Lỗi hay gặp</th></tr>
<tr><td>1. Hình ảnh đầu tiên</td><td>Gây tò mò trong vài giây</td><td>Cầm điều khiển gần như ngay</td><td>Mở bằng một bức tường chữ</td></tr>
<tr><td>2. Cuộc sống bình thường</td><td>Cho thấy cái sắp mất</td><td>Đi lại, chạm thử, gặp 1 người quan trọng</td><td>Kéo quá dài, nhàm</td></tr>
<tr><td>3. Biến cố</td><td>Phá vỡ sự bình thường</td><td>Phản ứng, chạy, chiến đấu lần đầu</td><td>Biến cố chẳng liên quan gì tới nhân vật</td></tr>
<tr><td>4. Thử thách và cái giá</td><td>Dạy cơ chế qua tình huống thật, rồi lấy đi một thứ</td><td>Dùng cơ chế vừa học để vượt qua</td><td>Dạy bằng bảng chữ thay vì tình huống</td></tr>
<tr><td>5. Lời hứa</td><td>Cho mục tiêu và một câu hỏi mở</td><td>Thấy đích đến, nhận nhiệm vụ đầu</td><td>Kết thúc mà không có hướng đi rõ</td></tr></table>
<p>Có thể đảo thứ tự (mở thẳng vào biến cố rồi quay lại cuộc sống bình thường), nhưng phải đủ cả 5 nhịp.</p>

<h3>Dựng thế giới hợp lý</h3>
<ul>
<li><b>Ba luật của thế giới.</b> Viết ra 3 luật mà thế giới không bao giờ phá (ví dụ: “bóng tối nuốt mọi thứ ngoài vùng sáng”). Không chi tiết nào được trái với chúng.</li>
<li><b>Kể bằng thứ nhìn thấy, không bằng lời giảng.</b> Một ngôi làng có cửa đóng đinh <i>từ bên ngoài</i> nói nhiều hơn một đoạn chữ dẫn truyện.</li>
<li><b>Tảng băng chìm.</b> Người làm biết hết, người chơi chỉ thấy một phần nhỏ; phần nổi phải gợi ra câu hỏi “vì sao lại thế?”.</li>
<li><b>Tối đa 3 tên riêng mới</b> (người, nơi chốn, phe phái). Nhiều hơn thì người chơi không nhớ nổi.</li>
<li><b>Mọi thứ truy được về lịch sử:</b> trang phục, kiến trúc, quái vật đều có lý do từ bối cảnh.</li>
<li><b>Thế giới đang chuyển động:</b> có chuyện xảy ra dù người chơi có mặt hay không.</li>
</ul>

<h3>Động lực và mục tiêu</h3>
<p>Khi phần mở đầu kết thúc, người chơi cần đủ <b>ba tầng mục tiêu</b>:</p>
<table><tr><th>Tầng</th><th>Ví dụ</th><th>Vai trò</th></tr>
<tr><td>Gần (vài phút tới)</td><td>“Ra khỏi hầm mỏ”</td><td>Biết ngay phải làm gì</td></tr>
<tr><td>Giữa (chương này)</td><td>“Tìm thầy ở thành phía bắc”</td><td>Có hướng đi dài hơi</td></tr>
<tr><td>Xa (cả game)</td><td>“Biết ai đã giết cả làng”</td><td>Lý do để chơi tới cuối</td></tr></table>
<p><b>Các cách tạo động lực</b> (chọn 2–3, không cần tất cả):</p>
<ul>
<li><b>Mất mát cá nhân:</b> lấy đi một người hoặc một thứ người chơi vừa kịp quý.</li>
<li><b>Nếm sức mạnh rồi lấy lại:</b> cho dùng sức mạnh đầy đủ vài phút, rồi mất hết.</li>
<li><b>Hộp bí ẩn:</b> một câu hỏi rõ ràng mà chỉ đi tiếp mới có lời đáp.</li>
<li><b>Đích đến nhìn thấy được:</b> một ngọn tháp, một đỉnh núi luôn hiện trên đường chân trời.</li>
<li><b>Người đồng hành:</b> ai đó cần người chơi, hoặc người chơi cần họ.</li>
<li><b>Một lựa chọn nhỏ:</b> để người chơi thấy câu chuyện là của mình.</li>
</ul>
<p>Tránh động lực chỉ là “vì nhiệm vụ bảo thế”, và phản diện xuất hiện mà không làm gì ảnh hưởng tới nhân vật chính.</p>

<h3>Nhạc và hình kể cùng một câu chuyện</h3>
<ul>
<li><b>Nhạc đổi theo nhịp:</b> bình yên (ít nhạc cụ, hợp bối cảnh) → biến cố (nhịp dồn, đổi giọng) → cái giá (im lặng hoặc gần im lặng) → lời hứa (giai điệu chủ đề mở ra).</li>
<li><b>Giai điệu chủ đề:</b> chỉ cho nghe một mảnh trong phần mở đầu. Về sau giai điệu trọn vẹn quay lại sẽ có sức nặng.</li>
<li><b>Im lặng là công cụ.</b> Khoảnh khắc mất mát thường mạnh nhất khi tắt nhạc, chỉ còn tiếng gió, tiếng lửa.</li>
<li><b>Màu theo nhịp (color script):</b> ví dụ ấm (bình thường) → đỏ cam gắt (biến cố) → lạnh, tối (cái giá) → một điểm sáng phía xa (lời hứa).</li>
<li><b>Ánh sáng dẫn đường:</b> đường đi đúng luôn sáng hơn hoặc có màu nổi bật. Khung hình đầu tiên phải đủ đẹp để làm ảnh giới thiệu.</li>
</ul>
<div class="deep">
<h3>Vì sao phần mở đầu giữ được người chơi: góc nhìn tâm lý</h3>
<p><b>Khoảng trống thông tin.</b> Theo Loewenstein (1994), tò mò xuất hiện khi ta biết <i>một chút</i> và nhận ra mình đang thiếu phần còn lại. Không biết gì thì không tò mò; biết hết cũng không. Vì vậy phần mở đầu nên hé đúng một góc: đủ để đặt câu hỏi, chưa đủ để trả lời.</p>
<p><b>Việc dở dang.</b> Hiệu ứng Zeigarnik (1927) mô tả việc người ta nhớ những việc bị bỏ dở rõ hơn việc đã xong. Kết thúc phần mở đầu bằng một việc còn dang dở (em gái mất tích, lá thư chưa đọc hết) giữ người chơi lại tốt hơn một kết thúc trọn vẹn.</p>
<p><b>Né mất mát.</b> Mất một thứ đau hơn được một thứ tương đương (Kahneman &amp; Tversky, 1979). Đó là lý do “cho rồi lấy lại” mạnh hơn “chưa từng có”: người chơi đã nếm sức mạnh, đã quý nhân vật, nên muốn đòi lại.</p>
<p><b>Càng gần đích càng hăng.</b> Người ta cố hơn khi thấy mình gần đích (goal-gradient; Kivetz, Urminsky &amp; Zheng, 2006). Mục tiêu gần nhỏ, rõ, làm xong ngay cho người chơi cảm giác đang tiến lên trước khi mục tiêu xa đủ sức kéo.</p>
<p><b>Cuốn vào câu chuyện.</b> Khi đã “chìm” vào câu chuyện, người ta bớt soi lỗi và cảm xúc mạnh hơn (Green &amp; Brock, 2000). Mỗi lần ngắt bằng bảng chữ, màn hình tải dài hay cắt cảnh không bỏ qua được là một lần kéo người chơi ra ngoài.</p>
<div class="case"><b>Case study: God of War (2018)</b><p>Game mở bằng cảnh Kratos chặt một cái cây đã được đánh dấu bàn tay, để làm giàn hoả táng cho người vợ vừa mất. Không cần đoạn giới thiệu nào, người chơi biết ngay: có một mất mát, có một đứa con xa cách cha. Mục tiêu nói ra rất đơn giản: rải tro của bà từ đỉnh núi cao nhất. Đỉnh núi trở thành đích đến nhìn thấy được, còn quan hệ cha con là lý do cảm xúc cho cả hành trình.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Phải giải thích thế giới trước thì người chơi mới hiểu.”</b> Người chơi chịu được việc chưa hiểu, miễn là họ tò mò. Lời giảng dài đầu game là thứ dễ bị bỏ qua nhất.</li>
<li><b>“Mở đầu phải hoành tráng.”</b> Cảnh hoành tráng mà nhân vật chưa có gì để mất thì không chạm được ai. Cuộc sống bình thường ngắn ngủi mới làm biến cố có sức nặng.</li>
<li><b>“Prologue là màn hướng dẫn.”</b> Dạy cơ chế là việc phụ; việc chính là tạo lý do để học tiếp. Dạy qua tình huống của câu chuyện thì làm được cả hai.</li>
<li><b>“Trận thua có kịch bản luôn gây ấn tượng.”</b> Nếu người chơi không biết mình được phép thua, họ thấy bị lừa. Báo trước bằng hình (trùm quá lớn, thanh máu không giảm) hoặc cho thua ngay mà không phạt.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Bí ẩn và rõ ràng:</b> càng giấu nhiều càng tò mò, nhưng giấu cả mục tiêu gần thì người chơi lạc. Giấu “vì sao”, đừng giấu “làm gì tiếp”.</li>
<li><b>Cảm xúc và nhịp:</b> cuộc sống bình thường dài hơn làm mất mát đau hơn, nhưng dễ nhàm. Đo bằng việc người chơi còn được làm gì thú vị trong lúc đó.</li>
<li><b>Cắt cảnh và quyền điều khiển:</b> cắt cảnh truyền cảm xúc nhanh nhưng lấy tay cầm khỏi người chơi. Giữ ngắn, cho bỏ qua, trả điều khiển sớm.</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: thiết kế một phần mở đầu</h3>
<ol>
<li><b>Gom đầu vào:</b> thể loại và cảm giác chính, nhân vật chính và điều họ muốn sâu bên trong, câu hỏi lớn của cả game, cơ chế cốt lõi, thời lượng mong muốn, hướng nhạc và hình. Thiếu mục nào thì ghi “giả thuyết”.</li>
<li><b>Viết 3 luật của thế giới</b> và danh sách tên riêng (tối đa 3).</li>
<li><b>Viết 3 tầng mục tiêu</b> và chọn 2–3 cách tạo động lực.</li>
<li><b>Lập bảng nhịp:</b> mỗi nhịp ghi thời lượng, người chơi làm gì, học cơ chế gì, thế giới hé lộ gì, câu hỏi mở, nhạc, màu, cảm xúc muốn có.</li>
<li><b>Lập bảng truy chi tiết:</b> mỗi chi tiết xuất hiện → luật hoặc lịch sử giải thích nó. Chi tiết nào không có dòng giải thích thì bỏ hoặc bổ sung.</li>
<li><b>Làm bản thô chơi được</b> (blockout, nhạc tạm), rồi thử với 5 người: hỏi “Bạn muốn làm gì tiếp, và vì sao?”.</li>
</ol>
<h3>Ví dụ làm mẫu: ngân sách thời gian cho phần mở đầu 12 phút</h3>
<p>Game giả định: ARPG u tối “Ngọn Đèn Cuối”, thế giới đã mất mặt trời. Ba luật: <b>bóng tối nuốt mọi thứ ngoài vùng sáng</b> · <b>đèn cháy bằng ký ức của người thắp</b> · <b>người bị bóng tối nuốt không để lại xác</b>. Tên riêng: Lam (nhân vật chính), Tâm (em gái), Hải Đăng Bắc (đích đến).</p>
<table><tr><th>Nhịp</th><th>Phút</th><th>Người chơi làm gì</th><th>Nhạc</th><th>Màu</th></tr>
<tr><td>1. Hình ảnh đầu</td><td>0:00–0:30</td><td>Ngọn đèn duy nhất giữa biển đen; điều khiển Lam ngay</td><td>Gió, một nốt đàn</td><td>Đen, một điểm vàng</td></tr>
<tr><td>2. Bình thường</td><td>0:30–3:30</td><td>Cùng Tâm thay bấc đèn làng, học đi và cầm đèn</td><td>Đàn bầu, sáo, nhẹ</td><td>Vàng ấm</td></tr>
<tr><td>3. Biến cố</td><td>3:30–6:30</td><td>Đèn làng tắt, quái tràn vào; học đẩy quái bằng ánh đèn</td><td>Trống dồn, đổi giọng</td><td>Đỏ cam gắt</td></tr>
<tr><td>4. Cái giá</td><td>6:30–10:00</td><td>Tâm bị bóng tối nuốt; Lam thắp lại đèn và quên một ký ức về em</td><td>Im lặng, chỉ tiếng gió</td><td>Xanh lạnh, tối</td></tr>
<tr><td>5. Lời hứa</td><td>10:00–12:00</td><td>Thấy Hải Đăng Bắc vẫn sáng phía xa; nhận việc đi tới đó</td><td>Mảnh giai điệu chủ đề</td><td>Điểm sáng xa</td></tr></table>
<table><tr><th>Chỉ số</th><th>Mục tiêu</th><th>Bản này</th></tr>
<tr><td>Thời điểm cầm điều khiển</td><td>≤ 30 giây</td><td>5 giây</td></tr>
<tr><td>Tỉ lệ thời gian người chơi điều khiển</td><td>≥ 80%</td><td>Cắt cảnh 1 phút 30 giây / 12 phút → 87,5%</td></tr>
<tr><td>Số tên riêng mới</td><td>≤ 3</td><td>3</td></tr>
<tr><td>Số cơ chế mới</td><td>2–3</td><td>2 (cầm đèn, đẩy quái bằng ánh sáng)</td></tr>
<tr><td>Ba tầng mục tiêu</td><td>Đủ 3</td><td>Gần: rời làng trước khi đèn cạn · Giữa: tới Hải Đăng Bắc · Xa: tìm lại Tâm và biết ai đã tắt mặt trời</td></tr></table>
<p><b>Thử với người thật:</b> 5 người chơi, 4 người trả lời đúng mục tiêu gần và nhắc tới Tâm khi nói lý do → 80%, đạt ngưỡng 4/5. Người còn lại chỉ nói “đi theo đường sáng”: cần cho Lam nói một câu về em gái ngay trước nhịp 5.</p>
<h3>Mổ xẻ: phần mở đầu của Dark Souls</h3>
<ul>
<li><b>Chuyện gì xảy ra:</b> người chơi tỉnh dậy trong nhà giam xác sống (Undead Asylum), học đi, lăn, đánh qua các tình huống có sẵn trên đường. Ngay sau đó họ gặp một con quỷ khổng lồ; phần lớn người chơi nhận ra không thể thắng lúc này và chạy qua một cánh cửa.</li>
<li><b>Dạy bằng tình huống:</b> thay vì bảng chữ, game dạy điều quan trọng nhất của cả trò chơi: bỏ chạy cũng là một lựa chọn, và thế giới không chiều theo người chơi. Khi quay lại, người chơi đứng trên cao và có thể lao xuống đánh con quỷ: một lời hứa được giữ.</li>
<li><b>Bài học nghề:</b> trùm đầu tiên kiểm tra cơ chế vừa học, không đưa thêm cơ chế mới; và phần mở đầu nói rõ “luật chơi” về cảm xúc của cả game.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Cầm điều khiển trong khoảng 30 giây đầu</li><li>Đủ 5 nhịp, đủ 3 tầng mục tiêu, ít nhất 2 cách tạo động lực</li><li>Không quá 3 tên riêng mới; mọi chi tiết thế giới có dòng giải thích</li><li>Cơ chế dạy qua tình huống, không qua bức tường chữ</li><li>Nhạc và màu đổi theo nhịp, có ít nhất một khoảnh khắc lắng lại</li><li>Thử với 5 người, ít nhất 4 người nói đúng mục tiêu gần và lý do cảm xúc</li></ul>
</div>`,
    takeaways: [
      "Phần mở đầu chỉ có một việc: khiến người chơi muốn chơi tiếp",
      "Đủ 5 nhịp: hình ảnh đầu, bình thường, biến cố, cái giá, lời hứa",
      "Thế giới hợp lý nhờ 3 luật không bao giờ phá, kể bằng thứ nhìn thấy",
      "Ba tầng mục tiêu gần, giữa, xa; tò mò đến từ biết một chút chứ không phải không biết gì",
      "Nhạc và màu đổi theo nhịp; im lặng là công cụ"
    ],
    exercise: "Chọn một game bạn thích, chơi lại phần mở đầu và ghi lại 5 nhịp kèm phút. Sau đó viết phần mở đầu cho game của bạn: 3 luật thế giới, 3 tầng mục tiêu, bảng 5 nhịp có nhạc và màu.",
    quiz: [
      { q: "Phần mở đầu đạt khi người chơi trả lời được câu nào bằng lời của chính họ?", o: ["Game có bao nhiêu chương?", "Bây giờ mình muốn làm gì, và vì sao?", "Ai làm nhạc cho game?", "Có bao nhiêu loại vũ khí?"], a: 1, e: "Mục tiêu rõ kèm lý do có cảm xúc là dấu hiệu người chơi muốn đi tiếp." },
      { q: "Vì sao nên có “cuộc sống bình thường” ngắn trước biến cố?", o: ["Để kéo dài thời lượng", "Để người chơi kịp quý thứ sắp mất, biến cố mới có sức nặng", "Để giảm chi phí làm game", "Để giới thiệu hết bản đồ"], a: 1, e: "Không có gì để mất thì biến cố chỉ là cảnh đẹp." },
      { q: "Phần mở đầu nên giới thiệu tối đa bao nhiêu tên riêng mới?", o: ["1", "Khoảng 3", "10", "Càng nhiều càng thể hiện thế giới phong phú"], a: 1, e: "Nhiều tên hơn thì người chơi không nhớ nổi; phần còn lại để dành cho sau." },
      { q: "Theo lý thuyết khoảng trống thông tin (Loewenstein, 1994), tò mò mạnh nhất khi nào?", o: ["Khi không biết gì", "Khi biết một chút và nhận ra mình đang thiếu phần còn lại", "Khi đã biết hết", "Khi có phần thưởng tiền"], a: 1, e: "Hé đúng một góc: đủ để đặt câu hỏi, chưa đủ để trả lời." },
      { q: "Khoảnh khắc mất mát trong phần mở đầu thường nên dùng nhạc thế nào?", o: ["Nhạc to nhất game", "Im lặng hoặc gần im lặng, chỉ còn tiếng môi trường", "Nhạc vui để giảm buồn", "Lặp lại nhạc menu"], a: 1, e: "Im lặng làm khoảnh khắc nổi bật và để cảm xúc của người chơi tự lên tiếng." }
    ]
  };

  const L = GD.lessons || [];
  if (!L.find((l) => l.id === "l23")) {
    const at = L.findIndex((l) => l.id === "l12");
    L.splice(at >= 0 ? at + 1 : L.length, 0, lesson);
  }

  GD.practice = GD.practice || {};
  GD.practice.l23 = {
    ex: { title: "Phần mở đầu của “Ngọn Đèn Cuối” trên một trang", html: `
<p><b>Ba luật:</b> bóng tối nuốt mọi thứ ngoài vùng sáng · đèn cháy bằng ký ức của người thắp · người bị bóng tối nuốt không để lại xác.</p>
<p><b>Ba tầng mục tiêu:</b> gần “rời làng trước khi đèn cạn” · giữa “tới Hải Đăng Bắc” · xa “tìm lại Tâm, biết ai đã tắt mặt trời”.</p>
<p><b>Động lực chọn:</b> mất mát cá nhân (Tâm), đích đến nhìn thấy được (hải đăng), hộp bí ẩn (ai tắt mặt trời).</p>
<ul><li>Nhịp 1 (0:00–0:30): ngọn đèn giữa biển đen · gió, một nốt đàn · đen và một điểm vàng</li>
<li>Nhịp 2 (0:30–3:30): thay bấc đèn cùng Tâm · đàn bầu, sáo · vàng ấm</li>
<li>Nhịp 3 (3:30–6:30): đèn tắt, quái tràn vào, học đẩy quái bằng ánh đèn · trống dồn · đỏ cam</li>
<li>Nhịp 4 (6:30–10:00): Tâm bị nuốt, Lam thắp đèn và quên một ký ức · im lặng · xanh lạnh</li>
<li>Nhịp 5 (10:00–12:00): thấy hải đăng phía xa · mảnh giai điệu chủ đề · điểm sáng xa</li></ul>` },
    steps: [
      "Viết 3 luật của thế giới và tối đa 3 tên riêng",
      "Viết 3 tầng mục tiêu: gần, giữa, xa",
      "Chọn 2–3 cách tạo động lực và nói vì sao hợp với nhân vật",
      "Lập bảng 5 nhịp: phút, người chơi làm gì, cơ chế học được, nhạc, màu",
      "Đưa bảng cho một người đọc, hỏi “Bạn muốn làm gì tiếp, và vì sao?”"
    ],
    fields: [["Ba luật của thế giới và các tên riêng", "", 4], ["Ba tầng mục tiêu", "", 3], ["Cách tạo động lực đã chọn", "", 3], ["Bảng 5 nhịp (phút · làm gì · cơ chế · nhạc · màu)", "", 6], ["Người đọc trả lời gì?", "", 2]],
    check: ["Cầm điều khiển trong khoảng 30 giây đầu", "Đủ 5 nhịp và 3 tầng mục tiêu", "Không quá 3 tên riêng mới", "Nhạc và màu đổi theo nhịp, có một khoảnh khắc lắng lại", "Người đọc nói đúng mục tiêu gần và lý do cảm xúc"]
  };

  GD.guided = GD.guided || {};
  GD.guided.l23 = {
    ctx: "Bản nháp phần mở đầu của một ARPG: 3 phút chữ chạy kể lịch sử 5 vương quốc và 12 vị thần, rồi nhân vật tỉnh dậy trong rừng, một bảng chữ dạy đủ 8 nút, sau đó trùm xuất hiện và giết nhân vật, màn hình hiện “Chương 1”.",
    qs: [
      { q: "Vấn đề lớn nhất của 3 phút chữ chạy ở đầu là gì?", o: ["Chữ quá nhỏ", "Người chơi chưa có lý do để quan tâm, lại phải chờ rất lâu mới được cầm điều khiển", "Thiếu nhạc nền", "Lịch sử quá ngắn"], a: 1, e: "Nên cho cầm điều khiển trong khoảng 30 giây; lịch sử thế giới để người chơi tự khám phá dần qua thứ nhìn thấy." },
      { q: "Bản nháp giới thiệu 5 vương quốc và 12 vị thần ngay từ đầu. Nên sửa thế nào?", o: ["Giữ nguyên để thế giới có vẻ đồ sộ", "Giữ tối đa khoảng 3 tên riêng, phần còn lại để dành cho sau", "Thêm bảng tra cứu tên", "Bỏ hết tên riêng"], a: 1, e: "Nhiều tên một lúc thì người chơi không nhớ nổi tên nào. Tảng băng chìm: người làm biết hết, người chơi chỉ thấy phần nổi." },
      { q: "Bảng chữ dạy 8 nút một lúc nên đổi thành gì?", o: ["Video hướng dẫn 2 phút", "Dạy 2–3 cơ chế qua tình huống của câu chuyện, mỗi cái đúng lúc cần", "Bảng chữ to hơn", "Bỏ hẳn, để người chơi tự mò"], a: 1, e: "Dạy qua tình huống vừa dạy cơ chế vừa kể chuyện; dạy dồn dễ làm quá tải trí nhớ." },
      { q: "Trùm giết nhân vật rồi hiện “Chương 1”. Thiếu nhịp nào rõ nhất?", o: ["Hình ảnh đầu", "Cuộc sống bình thường (chưa có gì để mất) và lời hứa (chưa có mục tiêu rõ)", "Biến cố", "Không thiếu nhịp nào"], a: 1, e: "Không có gì để mất thì cái chết không chạm ai; không có lời hứa thì người chơi không biết đi đâu, vì sao." },
      { q: "Trận thua có kịch bản trước trùm sẽ gây cảm giác bị lừa khi nào?", o: ["Khi trùm có nhạc riêng", "Khi người chơi không biết mình được phép thua và đã cố hết sức", "Khi trùm to", "Khi trận đấu ngắn"], a: 1, e: "Báo trước bằng hình (trùm khổng lồ, thanh máu không giảm) hoặc cho thua ngay, không phạt." },
      { q: "Cách nào tạo mục tiêu xa tốt nhất cho bản nháp này?", o: ["Bảng nhiệm vụ ghi “Đánh bại trùm cuối”", "Một đích đến nhìn thấy được hoặc một câu hỏi gắn với mất mát của nhân vật", "Tăng phần thưởng vàng", "Thêm bảng xếp hạng"], a: 1, e: "Mục tiêu xa mạnh khi có lý do cảm xúc, không phải chỉ vì nhiệm vụ bảo thế." }
    ]
  };

  GD.references = GD.references || {};
  GD.references.l23 = {
    play: ["Dark Souls (nhà giam mở đầu và con quỷ đầu tiên)", "God of War 2018 (mất mát cá nhân, đích đến là đỉnh núi)", "Hollow Knight (kể bằng hình và tiếng, gần như không chữ)", "Inside (cầm điều khiển ngay, không thoại)"],
    read: ["Save the Cat! – Blake Snyder (hình ảnh mở đầu, nhịp truyện)", "The Writer's Journey – Christopher Vogler (thế giới bình thường, lời kêu gọi)", "The Art of Pixar: The Complete Colorscripts – Amid Amidi (bảng màu theo nhịp)"]
  };

  const S = GD.sourceCatalog, I = GD.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      loewenstein94: { t: "The psychology of curiosity: A review and reinterpretation (Psychological Bulletin)", by: "George Loewenstein", y: 1994 },
      zeigarnik: { t: "Über das Behalten von erledigten und unerledigten Handlungen (Psychologische Forschung)", by: "Bluma Zeigarnik", y: 1927 },
      kivetz06: { t: "The Goal-Gradient Hypothesis Resurrected (Journal of Marketing Research)", by: "Ran Kivetz, Oleg Urminsky, Yuhuang Zheng", y: 2006 },
      snyder: { t: "Save the Cat! The Last Book on Screenwriting You'll Ever Need", by: "Blake Snyder", y: 2005 },
      vogler: { t: "The Writer's Journey: Mythic Structure for Writers", by: "Christopher Vogler", y: 1992 },
      colorscripts: { t: "The Art of Pixar: The Complete Colorscripts and Select Art from 25 Years of Animation", by: "Amid Amidi", y: 2011 }
    });
    I.l23 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.loewenstein94, S.zeigarnik, S.prospect, S.kivetz06, S.greenBrock, S.snyder, S.vogler, S.colorscripts].filter(Boolean) };
  }
})();
