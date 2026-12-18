// Bài thể loại g15: Hành động chặt chém (hack and slash, beat 'em up, character action).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g15")) return;

  G.genres.push({
    id: "g15", lane: "genre", tier: 3, time: "50 phút",
    title: "Hành động chặt chém: hack and slash, beat 'em up, character action",
    summary: "Không hỏi “sống sót được không” mà hỏi “đánh đẹp tới đâu”. Bài này mổ xẻ các ngách chặt chém, cây combo, tung hứng địch trên không, khống chế đám đông, luật lượt tấn công của quái, cửa sổ huỷ đòn, khựng hình khi trúng, chấm điểm phong cách, và vì sao nó khác soulslike.",
    goals: [
      "Phân biệt beat 'em up, musou, character action, freeflow và soulslike",
      "Vẽ cây combo với cửa sổ huỷ đòn và số khung khựng hình",
      "Thiết kế luật lượt tấn công cho đám đông quái",
      "Lập công thức chấm điểm phong cách khuyến khích đổi đòn"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<table><tr><th>Ngách</th><th>Khác nhau ở luật cốt lõi</th><th>Ví dụ</th></tr>
<tr><td>Beat 'em up cuộn màn</td><td>Đi ngang theo một dải đường, đánh từng đợt đám đông, chơi chung 2–4 người</td><td>Streets of Rage 4, Teenage Mutant Ninja Turtles: Shredder's Revenge</td></tr>
<tr><td>Musou (một chọi nghìn)</td><td>Một người quét hàng trăm lính yếu, chiếm cứ điểm trên bản đồ lớn</td><td>Dynasty Warriors, Hyrule Warriors</td></tr>
<tr><td>Character action</td><td>Combo sâu, huỷ đòn tự do, chấm điểm phong cách, chơi lại để đánh đẹp hơn</td><td>Devil May Cry 5, Bayonetta, Ninja Gaiden</td></tr>
<tr><td>Freeflow (đánh dòng chảy)</td><td>Một nút đánh, một nút phản đòn; nhảy qua lại giữa vòng vây theo nhịp</td><td>Batman: Arkham City, Marvel's Spider-Man</td></tr>
<tr><td>Hành động phiêu lưu</td><td>Chặt chém nặng tay hơn, xen giải đố và khám phá, máy quay sau vai</td><td>God of War (2018)</td></tr>
<tr><td>Hack and slash roguelite</td><td>Combo đơn giản, sức mạnh đến từ phần thưởng ngẫu nhiên mỗi lượt (xem bài Roguelike)</td><td>Hades</td></tr></table>

<h3>Khác soulslike ở đâu</h3>
<p>Bài “Action RPG và soulslike” (g7) dựa trên <b>cam kết</b>: bấm là không huỷ được, mỗi đòn là một lời hứa. Chặt chém thì ngược lại: <b>huỷ đòn rộng rãi</b>, người chơi được sửa sai giữa chừng. Soulslike coi trận đánh là cuộc tay đôi sống còn; chặt chém coi quái là <b>đồ chơi</b> để tung hứng. Thước đo của soulslike là “thắng chưa”, của chặt chém là “đánh đẹp tới đâu”: thắng là điểm sàn, phong cách mới là đích.</p>

<h3>Vòng lặp cốt lõi</h3>
<p>Vào trận → gom quái → combo, tung hứng, né → điểm phong cách lên → hết đợt → chấm điểm → mở đòn mới → chơi lại màn ở độ khó cao hơn. Vòng dài là <b>bộ chiêu lớn dần</b> và kỹ năng tự thể hiện.</p>

<h3>Luật 1: cây combo và cửa sổ huỷ đòn</h3>
<ul>
<li><b>Cây combo</b> (combo tree): cùng một nút nhưng nhịp bấm hoặc hướng khác thì rẽ nhánh khác. Bayonetta có combo ngắt nhịp: dừng một chút giữa chuỗi sẽ ra nhánh khác. Cây tốt có ít nút nhưng nhiều nhánh.</li>
<li><b>Cửa sổ huỷ đòn</b> (cancel window): khoảng khung hình mà đòn đang hồi có thể bị cắt ngang bằng né, nhảy hoặc đòn khác. Cửa sổ rộng cho cảm giác thoát, cửa sổ hẹp đòi kỹ năng.</li>
<li><b>Né hoàn hảo có thưởng:</b> Bayonetta né đúng lúc thì làm chậm thời gian (Witch Time), biến phòng thủ thành cơ hội tấn công.</li>
</ul>

<h3>Luật 2: tung hứng và khống chế đám đông</h3>
<ul>
<li><b>Tung hứng</b> (juggle): đòn hất lên đưa địch lên không, nối combo trên không. Mỗi lần trúng trên không, trọng lực tăng dần hoặc thời gian kẹt giảm, để combo không kéo vô tận.</li>
<li><b>Khống chế đám đông</b> (crowd control): đòn đánh trúng nhiều địch, đẩy lùi, làm ngã. Cần ít nhất một đòn quét vòng tròn để thoát vây.</li>
<li><b>Khựng hình</b> (hitstop): khi đòn trúng, cả người đánh lẫn người bị đánh đứng hình vài khung. Đòn nhẹ khoảng 3–5 khung, đòn nặng 8–12 khung (số thường gặp, mỗi game khác). Đây là nguồn lớn nhất của cảm giác “đòn có sức nặng”, kèm rung màn hình và tiếng động.</li>
</ul>

<h3>Luật 3: quái xếp hàng, không cùng lao vào</h3>
<p>Mười con quái cùng chém một lúc thì không ai đỡ nổi và cũng không đọc được gì. Giải pháp là <b>vé tấn công</b> (attack token): người chơi chỉ có vài vé, quái muốn tấn công phải lấy được vé, đánh xong trả lại. Ví dụ: 2 vé cận chiến và 1 vé đánh xa; quái không có vé thì đi vòng, gầm, đổi chỗ để trông vẫn đông và nguy hiểm. DOOM (2016) dùng cách giới hạn số quỷ tấn công cùng lúc tương tự; Batman: Arkham dùng dấu báo trên đầu quái sắp đánh để người chơi phản đòn đúng lúc. Vé có thể tăng theo độ khó.</p>

<h3>Luật 4: chấm điểm phong cách</h3>
<p>Thanh phong cách (style meter) tăng khi đánh trúng, tăng nhiều hơn khi đổi đòn, tụt khi lặp một đòn và tụt mạnh khi bị trúng. Nó dạy người chơi đổi đòn mà không cần lời giải thích. Cuối màn chấm hạng tổng hợp từ thời gian, điểm phong cách, số lần bị trúng.</p>

<h3>Luật 5: máy quay, khoá mục tiêu và đọc trận</h3>
<ul>
<li><b>Máy quay lùi đủ xa</b> để thấy quái sau lưng; quái ngoài màn hình sắp đánh phải có dấu báo ở mép màn hình hoặc tiếng riêng.</li>
<li><b>Khoá mục tiêu</b> (lock-on) mềm: đòn tự hướng về quái gần nhất theo hướng cần gạt, để người chơi nghĩ về combo chứ không về góc đánh.</li>
<li><b>Mỗi loại quái dạy một đòn:</b> quái cầm khiên dạy đòn phá thủ, quái bay dạy đòn hất lên, quái to dạy né. Trộn chúng trong một đợt buộc người chơi đổi đòn tự nhiên.</li>
</ul>

<h3>Mổ xẻ: Devil May Cry 5 (2019)</h3>
<p>Thanh phong cách đi qua 7 hạng từ D (Dismal) tới SSS (Smokin' Sexy Style!!). Dùng lại cùng một đòn liên tục thì điểm cộng giảm; bị trúng đòn thì hạng tụt. Nhân vật Dante có 4 kiểu đánh đổi bất cứ lúc nào giữa trận, mỗi kiểu thêm một bộ đòn. Nhạc nền còn dày thêm lớp khi hạng tăng. <b>Bài học nghề:</b> một thanh điểm rõ ràng, có phản hồi bằng hình và tiếng, dạy “đổi đòn” tốt hơn mọi bảng hướng dẫn.</p>

<div class="deep">
<h3>Vì sao người chơi mê: góc nhìn tâm lý</h3>
<p><b>Tự thể hiện.</b> Theo thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006), người chơi cần cảm giác tự chủ và năng lực. Cây combo nhiều nhánh cho mỗi người một “chữ ký” riêng, khác với game chỉ có một cách thắng.</p>
<p><b>Phản hồi tức thì.</b> Khựng hình, rung màn hình, tia lửa, tiếng chém là phần thưởng sau mỗi nút bấm. Bài nói “Juice It or Lose It” (Jonasson &amp; Purho, 2012) cho thấy cùng một trò chơi, thêm phản hồi thì cảm giác khác hẳn.</p>
<p><b>Thử thách vừa sức.</b> Trạng thái nhập tâm (Csikszentmihalyi, 1990) cần thử thách khớp kỹ năng; Jenova Chen (2006) gợi ý cho người chơi tự chọn độ khó. Chặt chém làm việc đó bằng điểm phong cách: người mới thắng là đủ, người giỏi tự đặt mục tiêu hạng S.</p>
<p><b>Giỏi lên thấy được.</b> Hạng cuối màn là thước đo năng lực rõ ràng; chơi lại và nhảy từ hạng B lên S là trải nghiệm tự làm chủ (Bandura, 1977).</p>
<h3>Đánh đổi</h3>
<ul><li><b>Chiều sâu và người mới:</b> cây combo sâu đuổi người mới; nhiều game có chế độ tự ra combo bằng một nút.</li><li><b>Đông và đọc được:</b> nhiều quái trông hoành tráng nhưng khó đọc; vé tấn công giữ cả hai.</li></ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình</h3>
<ol>
<li>Chốt ngách và thước đo chính (sống sót, thời gian hay phong cách).</li>
<li>Vẽ cây combo cho một vũ khí; ghi khung khởi động, cửa sổ huỷ đòn, khựng hình từng đòn.</li>
<li>Làm hộp cát: một nhân vật, ba con quái; chỉnh khựng hình và rung cho tới khi “đã tay”.</li>
<li>Viết luật vé tấn công và các hành vi chờ của quái.</li>
<li>Lập công thức điểm phong cách và ngưỡng hạng.</li>
<li>Thử với người thật: đếm đòn dùng nhiều nhất, hạng trung bình, chỗ bị vây chết.</li>
</ol>
<h3>Ví dụ làm mẫu: game giả định “Gánh Hát Lửa”</h3>
<p>Character action, nhân vật chính là đào hát dùng quạt sắt. Luật điểm (số minh hoạ): mỗi đòn trúng cộng điểm gốc; đòn giống đòn ngay trước chỉ được 50%; bị trúng mất 50% điểm hiện có. Hạng: D 0, C 100, B 250, A 450, S 700.</p>
<table><tr><th>Đòn</th><th>Khởi động</th><th>Cửa sổ huỷ (khung)</th><th>Khựng hình</th><th>Điểm gốc</th></tr>
<tr><td>Quạt nhẹ</td><td>6</td><td>12–20</td><td>4</td><td>40</td></tr>
<tr><td>Quạt hất (đòn hất lên)</td><td>14</td><td>22–30</td><td>8</td><td>80</td></tr>
<tr><td>Múa quạt trên không</td><td>8</td><td>14–22</td><td>5</td><td>60</td></tr>
<tr><td>Đáp xuống (đòn kết)</td><td>18</td><td>không huỷ</td><td>12</td><td>150</td></tr></table>
<p><b>Chuỗi đổi đòn:</b> nhẹ, hất, trên không, trên không, đáp xuống = 40 + 80 + 60 + 30 + 150 = 360, hạng B. <b>Chuỗi lặp:</b> 7 lần quạt nhẹ = 40 + 6 × 20 = 160, hạng C. Người chơi tự thấy đổi đòn có lợi. Nếu chuỗi đổi đòn bị trúng giữa chừng ở 180 điểm, còn 90, rơi về D.</p>
<p><b>Vé tấn công:</b> 2 vé cận chiến, 1 vé đánh xa ở độ khó thường; 3 và 2 ở độ khó cao. Quái chờ vé thì đi vòng ở khoảng cách 4–6 m.</p>
<h3>Lỗi hay gặp</h3>
<ul><li>Không có khựng hình: đòn trúng mà như chém vào không khí.</li><li>Mọi quái cùng lao vào: vây chết không đọc được.</li><li>Điểm phong cách không phạt lặp đòn: ai cũng bấm một nút.</li><li>Cây combo nhiều nút nhưng ít nhánh dùng được.</li><li>Quên đòn thoát vây.</li></ul>
<h3>Checklist</h3>
<ul><li>Mỗi đòn có khựng hình và cửa sổ huỷ ghi rõ</li><li>Có đòn hất lên và giới hạn tung hứng</li><li>Có ít nhất một đòn quét vòng tròn</li><li>Có luật vé tấn công và hành vi chờ</li><li>Điểm phong cách thưởng đổi đòn, phạt lặp và bị trúng</li></ul>
</div>`,
    takeaways: [
      "Chặt chém hỏi “đánh đẹp tới đâu”: huỷ đòn rộng, quái là đồ chơi, khác soulslike dựa trên cam kết",
      "Cây combo ít nút nhiều nhánh; cửa sổ huỷ và khựng hình quyết định cảm giác tay",
      "Vé tấn công giữ đám đông vừa đông vừa đọc được",
      "Điểm phong cách dạy đổi đòn: thưởng đa dạng, phạt lặp lại và bị trúng"
    ],
    exercise: "Thiết kế bộ đòn cho một vũ khí trong game chặt chém: cây combo 4–6 đòn (khởi động, cửa sổ huỷ, khựng hình, điểm gốc), luật vé tấn công của quái, và công thức điểm phong cách có ngưỡng hạng.",
    quiz: [
      { q: "Khác biệt cốt lõi giữa chặt chém và soulslike là gì?", o: ["Chặt chém không có trùm cuối màn", "Chặt chém huỷ đòn rộng, soulslike cam kết", "Soulslike luôn có nhiều quái hơn", "Soulslike không bao giờ có đòn đánh trên không"], a: 1, e: "Soulslike: bấm là cam kết, không huỷ được. Chặt chém cho huỷ đòn rộng để người chơi tự do biểu diễn." },
      { q: "Vé tấn công (attack token) giải quyết vấn đề gì?", o: ["Quá nhiều quái cùng lao vào một lúc", "Người chơi tiêu hết thể lực quá sớm", "Combo trên không kéo dài vô tận", "Máy quay mất dấu nhân vật chính"], a: 0, e: "Chỉ quái có vé mới được tấn công; số còn lại đi vòng chờ. Trận vẫn đông nhưng đọc được." },
      { q: "Khựng hình (hitstop) là gì?", o: ["Màn hình tối dần đi khi nhân vật chính chết", "Quái đứng yên chờ tới lượt đánh", "Game dừng lại để hiện bảng điểm", "Hai bên đứng hình vài khung khi trúng"], a: 3, e: "Khi đòn trúng, cả hai đứng hình vài khung (đòn nặng nhiều hơn). Đây là nguồn chính của cảm giác đòn có sức nặng." },
      { q: "Đòn gốc 40 điểm, lặp lại thì chỉ được 50%. Bấm đòn đó 5 lần liên tiếp được bao nhiêu?", o: ["200 điểm", "120 điểm", "100 điểm", "80 điểm"], a: 1, e: "Lần đầu 40, bốn lần sau mỗi lần 20: 40 + 4 × 20 = 120." },
      { q: "Vì sao tung hứng trên không cần trọng lực tăng dần?", o: ["Để quái rơi xuống nhanh cho đẹp", "Để người chơi phải dùng đòn kết", "Để combo không kéo dài vô tận", "Để giảm số khung khựng hình"], a: 2, e: "Mỗi lần trúng trên không, địch rơi nhanh hơn hoặc kẹt ngắn hơn, nên combo có điểm dừng tự nhiên." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g15 = {
    ex: { title: "Quạt sắt của “Gánh Hát Lửa” trên một trang", html: `
<p><b>Thước đo chính:</b> phong cách. Hạng D 0, C 100, B 250, A 450, S 700. Lặp đòn ngay trước được 50%; bị trúng mất 50% điểm hiện có.</p>
<ul><li>Quạt nhẹ: khởi động 6, huỷ 12–20, khựng 4, 40 điểm</li>
<li>Quạt hất: khởi động 14, huỷ 22–30, khựng 8, 80 điểm</li>
<li>Múa quạt trên không: khởi động 8, huỷ 14–22, khựng 5, 60 điểm</li>
<li>Đáp xuống: khởi động 18, không huỷ, khựng 12, 150 điểm</li></ul>
<p><b>Chuỗi mẫu:</b> nhẹ, hất, trên không, trên không, đáp xuống = 360 (hạng B). <b>Vé tấn công:</b> 2 cận chiến + 1 đánh xa; quái chờ đi vòng ở 4–6 m.</p>` },
    steps: [
      "Chọn ngách và thước đo chính",
      "Vẽ cây combo 4–6 đòn: khởi động, cửa sổ huỷ, khựng hình, điểm gốc",
      "Viết luật vé tấn công và hành vi chờ của quái",
      "Viết công thức điểm phong cách và ngưỡng hạng",
      "Tính hai chuỗi: một đổi đòn, một lặp đòn; kiểm tra đổi đòn có lợi rõ"
    ],
    fields: [
      ["Ngách và thước đo chính", "Ví dụ: character action, chấm theo phong cách", 2],
      ["Cây combo (đòn · khởi động · cửa sổ huỷ · khựng hình · điểm)", "Ví dụ: quạt nhẹ · 6 · 12–20 · 4 · 40", 6],
      ["Luật vé tấn công", "Ví dụ: 2 cận chiến + 1 đánh xa; quái chờ đi vòng ở 4–6 m", 3],
      ["Công thức điểm phong cách và phép tính hai chuỗi", "Ví dụ: đổi đòn 360 (B), lặp 160 (C)", 3]
    ],
    check: [
      "Mỗi đòn có khựng hình và cửa sổ huỷ",
      "Có đòn hất lên và giới hạn tung hứng",
      "Có đòn thoát vây",
      "Có luật vé tấn công",
      "Chuỗi đổi đòn được điểm cao hơn rõ so với chuỗi lặp"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g15 = {
    ctx: "Bản nháp một game chặt chém: mọi đòn đều không huỷ được, không có khựng hình. Mỗi đợt có 8 quái, tất cả tấn công cùng lúc. Điểm phong cách cộng 50 cho mỗi đòn trúng, không phân biệt đòn gì, không trừ khi bị trúng. Combo trên không không có giới hạn. Nhóm nói game “giống soulslike nhưng nhanh hơn”.",
    qs: [
      { q: "“Mọi đòn không huỷ được” làm game giống thể loại nào hơn?", o: ["Giống beat 'em up cuộn màn", "Giống musou một chọi nghìn", "Giống soulslike dựa trên cam kết", "Giống freeflow đánh theo nhịp phản đòn"], a: 2, e: "Không huỷ đòn là luật cam kết của soulslike. Muốn là chặt chém thì cần cửa sổ huỷ đòn rộng." },
      { q: "Thiếu khựng hình thì người chơi cảm thấy gì?", o: ["Đòn đánh như chém vào không khí", "Đòn đánh quá chậm và nặng nề hơn hẳn", "Game khó hơn nhưng công bằng", "Quái trở nên dễ đọc hơn hẳn"], a: 0, e: "Khựng vài khung khi trúng là nguồn chính của cảm giác sức nặng; thiếu nó, đòn trúng như đòn hụt." },
      { q: "8 quái cùng tấn công một lúc nên sửa thế nào?", o: ["Giảm còn 2 quái mỗi đợt cho dễ thở hơn", "Tăng máu người chơi lên gấp đôi", "Cho quái đánh chậm đi một nửa", "Thêm vé tấn công, quái chờ đi vòng"], a: 3, e: "Vé tấn công giữ đợt quái đông mà vẫn đọc được: chỉ 2–3 con có vé mới được đánh." },
      { q: "Điểm cộng 50 mọi đòn, không trừ gì: 10 lần cùng một đòn được bao nhiêu và vấn đề là gì?", o: ["250, người chơi bị phạt quá nặng tay", "500, bấm một nút cũng như đổi đòn", "50, thanh điểm gần như đứng yên", "1.000, điểm tăng quá nhanh"], a: 1, e: "10 × 50 = 500, y như chuỗi đổi đòn. Thanh điểm không dạy gì; cần giảm khi lặp và trừ khi bị trúng." },
      { q: "Combo trên không không giới hạn gây ra gì?", o: ["Người chơi giữ quái trên trời mãi", "Quái rơi xuống quá nhanh khó nối", "Máy quay luôn giữ đúng góc nhìn đẹp nhất", "Người mới không bao giờ hất lên"], a: 0, e: "Không có trọng lực tăng dần hay giảm thời gian kẹt, một vòng lặp đơn giản giữ quái vô tận, phá thử thách." },
      { q: "Nên trả lời câu “giống soulslike nhưng nhanh hơn” thế nào?", o: ["Đúng, chỉ cần tăng tốc độ đòn", "Chọn rõ cam kết hay biểu diễn", "Bỏ hẳn quái thường cho nhanh", "Thêm điểm nghỉ là đủ khác biệt"], a: 1, e: "Hai thể loại có thước đo khác nhau (sống sót và phong cách). Chọn một làm gốc rồi để mọi luật phục vụ nó." }
    ]
  };

  G.references = G.references || {};
  G.references.g15 = {
    play: ["Devil May Cry 5 (thanh phong cách 7 hạng, đổi kiểu đánh)", "Bayonetta (combo ngắt nhịp, né hoàn hảo làm chậm thời gian)", "Streets of Rage 4 (beat 'em up cuộn màn, chơi chung)", "Batman: Arkham City (freeflow, dấu báo phản đòn)", "Dynasty Warriors (musou một chọi nghìn)", "DOOM (2016) (giới hạn số quỷ tấn công cùng lúc)"],
    read: ["Game Feel – Steve Swink (cảm giác điều khiển, phản hồi)", "Juice It or Lose It – Martin Jonasson và Petri Purho (phản hồi làm game “đã”)", "The Art of Screenshake – Jan Willem Nijman (rung màn hình, khựng hình)", "Kênh Masahiro Sakurai on Creating Games (nhiều video về khựng hình và cảm giác đòn)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      sakuraiYT: { t: "Kênh YouTube Masahiro Sakurai on Creating Games", by: "Masahiro Sakurai" }
    });
    I.g15 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.sdtGames, S.juice, S.screenshake, S.flow, S.chenFlow, S.bandura77, S.swink, S.sakuraiYT, S.gmtk].filter(Boolean),
      note: "Số khung, điểm phong cách, ngưỡng hạng và số vé tấn công là số minh hoạ (đã tính lại). Khựng hình 3–5 và 8–12 khung là khoảng thường gặp, mỗi game một khác."
    };
  }
})();
