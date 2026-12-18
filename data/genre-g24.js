// Bài thể loại g24: MOBA và hero game.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g24")) return;

  G.genres.push({
    id: "g24", lane: "genre", tier: 3, time: "50 phút",
    title: "MOBA và hero game",
    summary: "Hai đội, mỗi người một tướng có bộ chiêu riêng, tranh nhau bản đồ và mục tiêu. Bài này mổ xẻ đường, ăn lính, rừng, mục tiêu lớn, cơ chế lăn cầu tuyết và lật kèo, cách thiết kế bộ chiêu tướng theo vai và thế khắc, hero shooter, ghép trận, hành vi độc hại và cách đưa người mới vào một game rất phức tạp.",
    goals: [
      "Phân biệt các ngách MOBA và hero game theo luật cốt lõi",
      "Tính được vàng từ ăn lính và cân lăn cầu tuyết với lật kèo",
      "Thiết kế bộ chiêu tướng theo vai, có điểm mạnh, điểm yếu và thế khắc",
      "Đề xuất cách ghép trận, giảm độc hại và dẫn người mới vào game"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p><b>MOBA</b> (multiplayer online battle arena, đấu trường trực tuyến nhiều người) là game hai đội, mỗi người điều khiển một <b>tướng</b> (hero), cùng phá nhà chính của đối thủ. <b>Hero game</b> rộng hơn: mọi game đội mà mỗi người chọn một nhân vật có bộ kỹ năng cố định.</p>
<table><tr><th>Ngách</th><th>Khác ở đâu (vòng lặp, luật)</th><th>Game tham chiếu</th></tr>
<tr><td>MOBA cổ điển 5 đấu 5 trên máy tính</td><td>3 đường, rừng, mua đồ, trận 30–45 phút; ăn lính để lấy vàng</td><td>Dota 2, League of Legends</td></tr>
<tr><td>MOBA di động</td><td>Như trên nhưng trận 12–20 phút, điều khiển cảm ứng, tự gợi ý đồ</td><td>Liên Quân Mobile (Arena of Valor), Mobile Legends, Honor of Kings</td></tr>
<tr><td>MOBA chia kinh nghiệm cả đội</td><td>Không ăn lính, không mua đồ; kinh nghiệm chung, nhiều bản đồ có mục tiêu riêng</td><td>Heroes of the Storm</td></tr>
<tr><td>MOBA góc nhìn thứ ba</td><td>Nhắm bằng tay như game bắn, vẫn có đường và đồ</td><td>Smite</td></tr>
<tr><td>Đấu trường nhỏ</td><td>2–3 người mỗi đội, không có đường hay lính, đánh theo hiệp</td><td>Battlerite</td></tr>
<tr><td>MOBA ghi điểm</td><td>Mang điểm về cổng đối thủ thay vì phá nhà</td><td>Pokémon Unite</td></tr>
<tr><td>Hero shooter</td><td>Bắn góc nhìn thứ nhất, tướng có vai, tranh điểm hoặc đẩy xe; không có tiền vàng trong trận</td><td>Overwatch 2, Team Fortress 2, Marvel Rivals</td></tr>
<tr><td>Bắn chiến thuật có tướng</td><td>Một mạng mỗi hiệp, mua súng; kỹ năng tướng là công cụ phụ</td><td>Valorant</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<ol>
<li><b>Đi đường:</b> ăn lính lấy vàng và kinh nghiệm, quấy đối thủ cùng đường.</li>
<li><b>Mạnh lên:</b> lên cấp mở chiêu, mua đồ đổi chỉ số.</li>
<li><b>Giao tranh:</b> gom đội đánh nhau quanh một mục tiêu.</li>
<li><b>Chiếm mục tiêu:</b> trụ, quái lớn, cổng; dùng lợi thế để đẩy vào nhà đối thủ.</li>
</ol>
<p>Vòng ngắn là từng lần ăn lính (vài giây), vòng giữa là một trận (15–40 phút), vòng dài là leo hạng và học thêm tướng qua hàng trăm trận.</p>

<h3>Năm luật của MOBA</h3>
<p><b>1. Ăn lính: chỉ đòn kết liễu mới có vàng.</b> Lính hai bên tự chạy theo đường từng đợt. Người chơi chỉ nhận vàng khi ra đòn cuối (last hit). Một kỹ năng nhỏ, lặp hàng trăm lần mỗi trận, tách người giỏi với người mới. Dota 2 thêm <b>chặn lính</b> (deny): đánh chết lính phe mình để đối thủ mất vàng và mất bớt kinh nghiệm.</p>
<p><b>2. Rừng và mục tiêu tạo lý do rời đường.</b> Quái rừng là nguồn vàng thứ hai và là chỗ cho một người đi “gank” (đánh úp đường khác). Mục tiêu lớn như Roshan (Dota 2), Rồng và Baron (League of Legends) cho phần thưởng cả đội, buộc hai bên phải gặp nhau.</p>
<p><b>3. Lăn cầu tuyết và lật kèo phải cân nhau.</b> Lăn cầu tuyết (snowball): bên thắng sớm mạnh hơn và thắng tiếp dễ hơn. Không có thì giữa trận vô nghĩa; quá mạnh thì 10 phút cuối là đi dạo. Cách lật kèo thường dùng:</p>
<ul>
<li><b>Tiền thưởng theo chuỗi:</b> tướng đang giết liên tục có giá đầu cao; giết được thì bên yếu nhận nhiều vàng.</li>
<li><b>Thưởng thêm cho bên thua vàng</b> khi giết hoặc chiếm mục tiêu.</li>
<li><b>Thời gian hồi sinh dài dần:</b> cuối trận, một pha giao tranh thắng có thể đổi cả trận.</li>
<li><b>Thủ nhà có lợi:</b> trụ gần nhà mạnh hơn, đường đi dài cho bên tấn công.</li>
</ul>
<p><b>4. Bộ chiêu tướng là lời hứa về vai.</b> Thường có 3 chiêu thường và 1 chiêu cuối (ultimate) cộng một nội tại. Bộ chiêu tốt có <b>một điểm mạnh rõ</b>, <b>một điểm yếu rõ</b> và <b>một cách bị khắc</b>. Các vai thường gặp: đỡ đòn (tank), hỗ trợ, gánh đội (carry, yếu đầu trận, mạnh cuối trận), pháp sư, sát thủ.</p>
<p><b>5. Đọc được trong 1 giây.</b> 10 tướng, hàng chục chiêu trên màn hình: mỗi chiêu phải có hình, màu và tiếng riêng. Chiêu nguy hiểm nhất phải dễ nhận nhất.</p>

<h3>Hero shooter: khác gì MOBA</h3>
<ul>
<li>Không có vàng trong trận; năng lượng chiêu cuối nạp theo sát thương và hồi máu gây ra.</li>
<li><b>Đổi tướng giữa trận</b> (Overwatch): thế khắc chơi ngay trong trận, không chỉ ở lượt chọn.</li>
<li><b>Xếp hàng theo vai</b> (role queue): Overwatch 2 đấu 5 người, chia đỡ đòn, sát thương, hỗ trợ. Luật này giữ đội hình cân, đổi lại người chơi vai đông phải chờ lâu hơn.</li>
</ul>

<h3>Ghép trận, độc hại và người mới</h3>
<p><b>Ghép trận</b> (matchmaking) dùng điểm kỹ năng ẩn (MMR). Elo là gốc; TrueSkill (Microsoft Research, 2006) mở rộng cho game đội và có độ bất định riêng cho mỗi người. Ghép trận luôn đánh đổi giữa <b>trận cân</b> và <b>chờ ngắn</b>.</p>
<p><b>Độc hại</b> (toxicity) là rủi ro lớn của thể loại: trận dài, thua do đồng đội, nói chuyện ẩn danh. Công cụ: báo cáo có phản hồi, tắt chat mặc định cho người mới, ping (đánh dấu nhanh) thay cho chữ, phạt theo mức tăng dần.</p>
<p><b>Người mới</b>: chơi với máy trước, rổ tướng nhỏ được chọn sẵn cho người mới, ghép riêng với người mới, gợi ý đồ tự động. Mở khoá dần, không ném cả trăm tướng ngay ngày đầu.</p>

<div class="deep">
<h3>Vì sao người chơi gắn bó hàng nghìn giờ</h3>
<p><b>Năng lực, tự chủ, kết nối.</b> Ryan, Rigby và Przybylski (2006) thấy ba nhu cầu này dự báo độ thích game. MOBA cho đủ cả ba: kỹ năng đo được bằng hạng, tự chọn tướng và lối chơi, chơi cùng đồng đội.</p>
<p><b>So sánh xã hội.</b> Festinger (1954) cho rằng ta tự đánh giá bằng cách so với người khác. Hạng và điểm là thước so liên tục, vừa kéo người chơi leo, vừa làm thua thêm đau.</p>
<p><b>Thắng nhờ mình, thua tại đồng đội.</b> Thiên kiến tự phục vụ (Miller và Ross, 1975): người ta hay nhận công khi thành công và đổ lỗi bên ngoài khi thất bại. Trong game 5 người, “bên ngoài” là 4 đồng đội, nên cơn giận đổ về họ.</p>
<p><b>Mất phanh khi ẩn danh.</b> Suler (2004) gọi đó là hiệu ứng mất kiềm chế trên mạng: ẩn danh, không thấy mặt, không hậu quả tức thì làm người ta nói điều ngoài đời không nói. Thiết kế phải bù lại các phanh bị mất.</p>
<div class="case"><b>Mổ xẻ: ăn lính trong Dota 2 và lựa chọn ngược của Heroes of the Storm</b><p>Dota 2 giữ luật ăn lính và chặn lính: vàng chỉ đến từ đòn cuối, và người chơi có thể giết lính phe mình để đối thủ mất phần. Đường giữa vì thế là một cuộc đấu kỹ năng tay tách bạch giữa hai người. Roshan cho Aegis, một mạng thêm cho người cầm, tạo lý do cả hai đội tranh nhau một chỗ. Heroes of the Storm (Blizzard) đi hướng ngược: bỏ ăn lính và bỏ mua đồ, kinh nghiệm chia cho cả đội, mỗi bản đồ có mục tiêu riêng. Trận ngắn hơn và người mới đỡ ngợp, đổi lại mất một lớp kỹ năng cá nhân mà người chơi Dota quý. <b>Bài học nghề:</b> mỗi luật nền là một lựa chọn về việc tách người giỏi khỏi người mới ở đâu; không có lựa chọn đúng cho mọi khán giả.</p></div>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình làm một tướng mới</h3>
<ol>
<li><b>Viết lời hứa của tướng</b> trong một câu (vai, cảm giác chơi) và lỗ hổng nó lấp trong danh sách tướng.</li>
<li><b>Thiết kế bộ chiêu</b>: điểm mạnh, điểm yếu, cách bị khắc; chiêu cuối đổi được một pha giao tranh.</li>
<li><b>Lập bảng số</b>: sát thương, hồi chiêu, tầm, thời gian báo trước của từng chiêu.</li>
<li><b>Kiểm độ đọc</b>: hình, màu, tiếng của chiêu nguy hiểm nhất có nhận ra trong một giây không.</li>
<li><b>Thử nội bộ</b> theo cặp đấu: tướng gặp tướng khắc nó và tướng nó khắc.</li>
<li><b>Theo dõi số sau ra mắt</b>: tỉ lệ thắng theo bậc hạng, tỉ lệ chọn, tỉ lệ cấm (ban).</li>
</ol>
<h3>Ví dụ làm mẫu: “Ba Ngả Sông” (game giả định)</h3>
<p>MOBA di động 5 đấu 5, trận khoảng 15 phút. Mỗi đợt lính ra mỗi 30 giây: 3 lính cận chiến (20 vàng) và 3 lính đánh xa (15 vàng), tức 105 vàng mỗi đợt nếu ăn đủ.</p>
<table><tr><th>Tình huống</th><th>Phép tính</th><th>Kết quả</th></tr>
<tr><td>10 phút đầu, một đường</td><td>20 đợt × 105</td><td>2.100 vàng tối đa</td></tr>
<tr><td>Người mới ăn 50% lính</td><td>2.100 × 0,5</td><td>1.050 vàng</td></tr>
<tr><td>Người giỏi ăn 80% lính</td><td>2.100 × 0,8</td><td>1.680 vàng</td></tr>
<tr><td>Giá đầu theo chuỗi</td><td>200 + 50 × (chuỗi − 1), tối đa 500</td><td>chuỗi 4 = 350; chuỗi 7 trở lên = 500</td></tr></table>
<p>Chênh 630 vàng chỉ từ ăn lính, gần bằng một món đồ nhỏ. Lật kèo: bên kém hơn từ 2.000 vàng trở lên được thêm 25% vàng khi chiếm mục tiêu. <b>Tướng mẫu “Lão Lái Đò”</b> (đỡ đòn): chiêu 1 móc kéo một kẻ địch (báo trước 0,4 giây, hồi 12 giây), chiêu 2 giảm 30% sát thương nhận vào trong 3 giây, chiêu 3 húc lùi, chiêu cuối dựng sóng chắn đường 4 giây. Điểm mạnh: mở giao tranh. Điểm yếu: chậm, ít sát thương. Bị khắc bởi tướng có lá chắn chặn móc.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Lăn cầu tuyết không phanh: ai thua 5 phút đầu thì đầu hàng.</li>
<li>Lật kèo quá mạnh: chơi tốt cả trận vẫn thua vì một pha.</li>
<li>Tướng không có điểm yếu: tỉ lệ cấm vọt lên, cả danh sách tướng mất cân.</li>
<li>Chiêu nguy hiểm khó đọc giữa giao tranh đông.</li>
<li>Ném người mới vào trận xếp hạng với cả trăm tướng và chat mở.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đã tính vàng từ ăn lính và chênh lệch giữa người giỏi và người mới</li><li>Có ít nhất 2 cách lật kèo, có ngưỡng rõ</li><li>Mỗi tướng có một điểm mạnh, một điểm yếu, một cách bị khắc</li><li>Chiêu nguy hiểm nhất đọc được trong một giây</li><li>Ghép trận ghi rõ đánh đổi trận cân và thời gian chờ</li><li>Có lộ trình người mới và công cụ giảm độc hại</li></ul>
</div>`,
    takeaways: [
      "Ăn lính, rừng và mục tiêu là ba nguồn lý do để người chơi đứng ở đâu trên bản đồ",
      "Lăn cầu tuyết làm lợi thế có nghĩa; lật kèo giữ trận còn sống; hai thứ phải cân",
      "Bộ chiêu tướng tốt có một điểm mạnh, một điểm yếu, một cách bị khắc, và đọc được trong một giây",
      "Ghép trận, chống độc hại và lộ trình người mới là thiết kế, không phải việc phụ"
    ],
    exercise: "Thiết kế một tướng cho một MOBA hoặc hero shooter: lời hứa một câu, bộ 4 chiêu có số liệu, điểm mạnh, điểm yếu, tướng khắc nó. Sau đó tính vàng ăn lính 10 phút cho người mới và người giỏi trong game của bạn và đề xuất một luật lật kèo.",
    quiz: [
      { q: "Trong MOBA có ăn lính, người chơi nhận vàng khi nào?", o: ["Khi đứng gần lính lúc lính chết", "Khi đánh trúng lính một lần bất kỳ", "Khi ra đòn kết liễu con lính đó", "Khi lính phe mình đi qua trụ đối thủ"], a: 2, e: "Chỉ đòn cuối (last hit) mới có vàng; đó là kỹ năng nhỏ lặp hàng trăm lần mỗi trận." },
      { q: "Mỗi đợt lính đủ là 105 vàng, 30 giây một đợt. Ăn 60% lính trong 10 phút được bao nhiêu?", o: ["1.260 vàng", "2.100 vàng", "1.050 vàng", "630 vàng"], a: 0, e: "10 phút = 20 đợt; 20 × 105 = 2.100; × 0,6 = 1.260 vàng." },
      { q: "Cơ chế nào là cơ chế lật kèo?", o: ["Tướng giết nhiều thì được giảm hồi chiêu", "Giết tướng đang chuỗi dài được thêm vàng", "Bên dẫn trước được thêm vàng mỗi phút", "Trụ của bên đang thua yếu dần đi"], a: 1, e: "Giá đầu theo chuỗi thưởng bên yếu khi hạ được tướng đang mạnh; các lựa chọn còn lại làm cầu tuyết lăn nhanh hơn." },
      { q: "Một bộ chiêu tướng tốt cần gì?", o: ["Mạnh ở mọi giai đoạn và mọi vai trò", "Nhiều chiêu nhất có thể để khó học", "Sát thương cao nhất trong cả game", "Điểm mạnh, điểm yếu, cách bị khắc"], a: 3, e: "Điểm mạnh rõ, điểm yếu rõ và một cách bị khắc tạo lựa chọn khi chọn tướng và giữ danh sách tướng cân." },
      { q: "Vì sao người chơi MOBA hay đổ lỗi cho đồng đội khi thua?", o: ["Do thiên kiến tự phục vụ khi thua", "Do đồng đội luôn chơi tệ hơn mình", "Do game không có bảng điểm sau trận", "Do ghép trận luôn ghép sai người"], a: 0, e: "Thiên kiến tự phục vụ: nhận công khi thắng, đổ lỗi bên ngoài khi thua; trong game 5 người, bên ngoài là đồng đội." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g24 = {
    ex: { title: "Kinh tế đường và tướng “Lão Lái Đò” của “Ba Ngả Sông”", html: `
<p><b>Lính:</b> mỗi 30 giây, 3 cận chiến (20 vàng) + 3 đánh xa (15 vàng) = 105 vàng. 10 phút = 20 đợt = 2.100 vàng tối đa; người mới 50% = 1.050, người giỏi 80% = 1.680.</p>
<p><b>Lật kèo:</b> giá đầu 200 + 50 mỗi mạng trong chuỗi, tối đa 500; bên kém từ 2.000 vàng được thêm 25% vàng mục tiêu.</p>
<ul><li>Chiêu 1, móc kéo: báo trước 0,4 giây, hồi 12 giây</li><li>Chiêu 2, giảm 30% sát thương nhận vào trong 3 giây</li><li>Chiêu 3, húc lùi</li><li>Chiêu cuối, sóng chắn đường 4 giây</li></ul>
<p><b>Mạnh:</b> mở giao tranh. <b>Yếu:</b> chậm, ít sát thương. <b>Bị khắc:</b> tướng có lá chắn chặn móc.</p>` },
    steps: [
      "Chọn ngách và viết luật nền về vàng hoặc năng lượng",
      "Tính kinh tế đường: vàng mỗi đợt, vàng 10 phút, chênh lệch theo tỉ lệ ăn lính",
      "Viết luật lăn cầu tuyết và ít nhất 2 luật lật kèo có ngưỡng",
      "Thiết kế một tướng: lời hứa, 4 chiêu có số, mạnh, yếu, bị khắc",
      "Viết lộ trình người mới và công cụ giảm độc hại"
    ],
    fields: [
      ["Ngách và luật nền (vàng, kinh nghiệm, năng lượng chiêu cuối)", "Ví dụ: MOBA di động, vàng chỉ từ đòn cuối, trận 15 phút", 2],
      ["Kinh tế đường và luật lật kèo", "Ví dụ: 105 vàng mỗi đợt; 10 phút 2.100; giá đầu 200 + 50 theo chuỗi", 4],
      ["Tướng: lời hứa, 4 chiêu có số, mạnh, yếu, bị khắc", "Ví dụ: đỡ đòn mở giao tranh; móc kéo báo trước 0,4 giây, hồi 12 giây", 5],
      ["Lộ trình người mới và chống độc hại", "Ví dụ: chơi với máy, rổ 10 tướng, chat tắt mặc định, ping thay chữ", 3]
    ],
    check: [
      "Phép tính vàng đúng và có chênh lệch người giỏi, người mới",
      "Có ít nhất 2 luật lật kèo có ngưỡng",
      "Tướng có đủ điểm mạnh, điểm yếu, cách bị khắc",
      "Chiêu nguy hiểm nhất có thời gian báo trước và dấu hiệu riêng",
      "Có lộ trình người mới và ít nhất 2 công cụ giảm độc hại"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g24 = {
    ctx: "Bản nháp một MOBA di động 5 đấu 5: mỗi đợt lính 120 vàng, 30 giây một đợt, vàng chia đều cho ai đứng gần lính khi lính chết. Đội giết được tướng đầu tiên được cộng 20% vàng cả trận. Không có giá đầu theo chuỗi. Tướng mới “Hoả Long” có sát thương cao nhất game, chạy nhanh nhất, chiêu cuối báo trước 0,1 giây. Người chơi mới vào thẳng trận xếp hạng với cả 80 tướng và chat mở.",
    qs: [
      { q: "Vàng 10 phút tối đa từ một đường là bao nhiêu?", o: ["1.200 vàng", "4.800 vàng", "3.600 vàng", "2.400 vàng"], a: 3, e: "10 phút = 20 đợt; 20 × 120 = 2.400 vàng." },
      { q: "Chia vàng cho ai đứng gần làm mất gì?", o: ["Mất cảm giác giao tranh đông người trên bản đồ", "Mất kỹ năng ăn lính tách người giỏi", "Mất lý do để đi rừng và mục tiêu", "Mất độ đọc của các chiêu trên màn"], a: 1, e: "Không cần ra đòn cuối thì kỹ năng nhỏ lặp hàng trăm lần mất đi. Có thể là lựa chọn có chủ đích (như Heroes of the Storm), nhưng phải bù bằng lớp kỹ năng khác." },
      { q: "“Cộng 20% vàng cả trận cho đội có mạng đầu” gây ra gì?", o: ["Lăn cầu tuyết quá mạnh từ rất sớm", "Lật kèo quá mạnh về cuối trận đấu", "Không ảnh hưởng vì chỉ có một mạng", "Làm trận đấu dài hơn và cân hơn"], a: 0, e: "Một pha đầu trận quyết định lợi thế cả trận; bên thua không có cách gỡ." },
      { q: "Nên thêm gì để có lật kèo?", o: ["Thêm vàng mỗi phút cho bên đang dẫn", "Giảm thời gian hồi sinh cho bên dẫn", "Giá đầu theo chuỗi, thưởng bên kém", "Bỏ trụ để trận kết thúc nhanh hơn"], a: 2, e: "Giá đầu theo chuỗi và thưởng thêm khi bên kém chiếm mục tiêu cho bên thua một đường gỡ có điều kiện." },
      { q: "Vấn đề lớn nhất của “Hoả Long” là gì?", o: ["Tên tướng quá dài khó nhớ", "Không có điểm yếu, chiêu khó đọc", "Chiêu cuối hồi quá chậm", "Hình vẽ của tướng quá tối màu so với nền"], a: 1, e: "Mạnh mọi mặt thì không có thế khắc; báo trước 0,1 giây thì không ai phản ứng kịp." },
      { q: "Nên sửa đường vào của người mới thế nào?", o: ["Giữ nguyên vì xếp hạng tự lọc người", "Tặng hết cả 80 tướng để người mới chọn tự do", "Chơi với máy, rổ tướng nhỏ, tắt chat", "Bắt chơi 100 trận thường trước"], a: 2, e: "Chơi với máy, rổ tướng nhỏ chọn sẵn, ghép riêng người mới, chat tắt mặc định và ping thay chữ." }
    ]
  };

  G.references = G.references || {};
  G.references.g24 = {
    play: ["Dota 2 (ăn lính, chặn lính, Roshan và Aegis)", "League of Legends (rừng, Rồng, Baron, ghép trận theo vị trí)", "Liên Quân Mobile (MOBA di động, trận ngắn, gợi ý đồ)", "Heroes of the Storm (kinh nghiệm chung, không mua đồ)", "Overwatch 2 (hero shooter, đổi tướng giữa trận, xếp hàng theo vai)", "Pokémon Unite (MOBA ghi điểm, dễ vào)"],
    read: ["TrueSkill: A Bayesian Skill Rating System – Herbrich, Minka, Graepel (ghép trận cho game đội)", "The Online Disinhibition Effect – John Suler (vì sao ẩn danh làm người ta nặng lời)", "The Motivational Pull of Video Games – Ryan, Rigby, Przybylski", "Game Balance – Ian Schreiber, Brenda Romero (cân bằng nhân vật bất đối xứng)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      trueskill06: { t: "TrueSkill: A Bayesian Skill Rating System (NIPS 2006)", by: "Ralf Herbrich, Tom Minka, Thore Graepel", y: 2006 },
      millerRoss75: { t: "Self-serving biases in the attribution of causality: Fact or fiction? (Psychological Bulletin)", by: "Dale Miller, Michael Ross", y: 1975 }
    });
    I.g24 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.sdtGames, S.festinger, S.millerRoss75, S.suler, S.elo, S.trueskill06, S.balance].filter(Boolean),
      note: "Vàng, thời gian đợt lính, giá đầu và số liệu tướng trong ví dụ là số minh hoạ (đã tính lại), không phải số của một game cụ thể. Luật của các game thật có thể đổi qua các bản cập nhật."
    };
  }
})();
