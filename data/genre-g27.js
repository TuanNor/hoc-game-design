// Bài thể loại g27: Chiến thuật theo lượt, thủ thành và auto battler.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g27")) return;

  G.genres.push({
    id: "g27", lane: "genre", tier: 3, time: "50 phút",
    title: "Chiến thuật theo lượt, thủ thành và auto battler",
    summary: "Ba họ game chiến thuật ở quy mô nhỏ: điều từng người lính trên ô lưới, xây tháp chặn quái đi theo đường, và sắp đội hình rồi xem trận tự đánh. Bài này bổ sung cho bài Chiến thuật và quản lý (g3): tỉ lệ trúng, chỗ nấp, canh bắn, vai trò tháp, thiết kế đợt quái, cửa hàng, cộng hưởng và tiền lãi.",
    goals: [
      "Phân biệt các ngách chiến thuật quy mô nhỏ theo thứ người chơi điều khiển",
      "Đặt tỉ lệ trúng, chỗ nấp và canh bắn sao cho người chơi thấy công bằng",
      "Thiết kế vai trò tháp và một đợt quái, tính được sát thương cần để không lọt",
      "Thiết kế cửa hàng, cộng hưởng và tiền lãi của một auto battler"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Bài Chiến thuật và quản lý (g3) nói về kinh tế, quân đội và bản đồ lớn. Bài này đi vào ba họ nhỏ hơn, nơi mỗi quyết định nhắm vào <b>một người lính, một ô, một tháp</b>.</p>
<table><tr><th>Ngách</th><th>Khác biệt cốt lõi</th><th>Game tham khảo</th></tr>
<tr><td>Nhập vai chiến thuật (tactics RPG)</td><td>Ô lưới, đơn vị có nghề và lên cấp, truyện dài; có game chết là mất hẳn đơn vị</td><td>Fire Emblem, Final Fantasy Tactics</td></tr>
<tr><td>Chiến thuật kiểu XCOM</td><td>Tỉ lệ trúng hiện rõ, chỗ nấp, mỗi lính 2 hành động; căn cứ quản lý giữa các trận</td><td>XCOM 2, Phoenix Point</td></tr>
<tr><td>Chiến thuật đủ thông tin</td><td>Không có may rủi; địch báo trước đòn, người chơi giải như câu đố</td><td>Into the Breach</td></tr>
<tr><td>Thủ thành theo đường (tower defense)</td><td>Quái đi đường cố định, người chơi đặt tháp dọc đường</td><td>Kingdom Rush, Bloons TD 6</td></tr>
<tr><td>Thủ thành theo làn</td><td>Nhiều làn song song, mỗi làn là một trận nhỏ</td><td>Plants vs. Zombies</td></tr>
<tr><td>Thủ thành lai hành động</td><td>Người chơi tự chạy, tự đánh, đặt bẫy giữa trận</td><td>Orcs Must Die!</td></tr>
<tr><td>Auto battler</td><td>Mua quân, sắp đội hình, trận tự đánh; 8 người cùng tranh một kho quân</td><td>Teamfight Tactics, Dota Auto Chess</td></tr>
<tr><td>Auto battler không đồng thời</td><td>Đấu với đội hình đã lưu của người khác, không cần chờ ai</td><td>Super Auto Pets</td></tr></table>

<h3>Chiến thuật theo lượt: tỉ lệ trúng, chỗ nấp, canh bắn</h3>
<ul>
<li><b>Tỉ lệ trúng hiện rõ.</b> Ví dụ: độ chính xác gốc 75%, địch nấp nửa người trừ 20, nấp kín trừ 40. Đánh vào sườn (từ chỗ địch không có vật che) thì bỏ phần trừ của chỗ nấp. Hai lính cùng bắn một địch nấp nửa người: mỗi phát 55%, xác suất ít nhất một phát trúng = 1 − 0,45 × 0,45 ≈ 80%.</li>
<li><b>Kinh tế hành động.</b> Mỗi lính 2 hành động: di chuyển rồi bắn, hoặc chạy xa bằng cả hai. Bắn thường kết thúc lượt của lính đó. Một con số nhỏ nhưng ép người chơi chọn thứ tự.</li>
<li><b>Canh bắn</b> (overwatch): bỏ lượt để bắn kẻ đầu tiên di chuyển trong tầm nhìn, thường kém chính xác hơn. Nó biến lượt của địch thành mối đe doạ của mình.</li>
<li><b>Báo trước đòn của địch.</b> Into the Breach hiện mọi đòn địch sắp đánh và cho người chơi đẩy địch lệch hướng. Bỏ may rủi đi, chiều sâu đến từ việc đọc bàn.</li>
</ul>
<p>Thua vì trượt phát 95% vẫn đau, nên nhiều game nghiêng nhẹ xác suất về phía người chơi ở độ khó thấp, hoặc thêm phần thưởng nhỏ khi trượt (sát thương sượt).</p>

<h3>Thủ thành: đường đi, vai trò tháp, đợt quái</h3>
<ul>
<li><b>Đường đi</b> quyết định mọi thứ: đoạn vòng, góc cua là chỗ quái ở lâu trong tầm bắn. Game cho người chơi tự xếp tháp thành mê cung thì chính đường đi là thứ người chơi thiết kế.</li>
<li><b>Vai trò tháp:</b> bắn một mục tiêu (diệt quái máu trâu), bắn lan (diệt bầy), làm chậm, bắn trên không, phát hiện quái tàng hình, tăng sức cho tháp bên cạnh. Mỗi vai trò cần có quái “khắc” nó, để không tháp nào đủ một mình.</li>
<li><b>Đợt quái</b> là câu hỏi; bố trí tháp là câu trả lời. Đợt dạy (một loại quái mới, ít), đợt thử (trộn hai loại), đợt nghỉ (dễ, cho người chơi xây lại), rồi đợt trùm.</li>
<li><b>Kinh tế:</b> tiền từ mỗi con quái, thưởng khi gọi đợt sớm. Người chơi luôn chọn: tiêu bây giờ để an toàn hay để dành cho tháp đắt hơn.</li>
</ul>

<h3>Auto battler: cửa hàng, cộng hưởng, tiền lãi, đội hình</h3>
<ul>
<li><b>Cửa hàng ngẫu nhiên:</b> mỗi vòng hiện vài quân, trả tiền để đổi lượt mới (làm mới cửa hàng). Ba quân giống nhau ghép thành một quân mạnh hơn.</li>
<li><b>Cộng hưởng</b> (synergy): quân cùng tộc hoặc cùng nghề mở thưởng ở các mốc 2/4/6. Người chơi bám một hướng nhưng phải đổi khi người khác tranh cùng quân.</li>
<li><b>Tiền lãi:</b> cứ 10 vàng để dành thì được thêm 1 vàng mỗi vòng, tối đa 5. Đây là bài toán tham lam hay an toàn: giữ 50 vàng để ăn lãi tối đa, hay tiêu để không mất máu.</li>
<li><b>Đội hình:</b> quân trâu đứng trước, quân bắn xa đứng sau góc; đặt để né quân sát thủ nhảy vào hàng sau. Vị trí là kỹ năng duy nhất trong lúc trận tự đánh.</li>
</ul>

<div class="case"><b>Mổ xẻ: Teamfight Tactics (2019)</b><p>Tám người chơi cùng một sảnh, đánh cặp với nhau từng vòng, ai hết máu thì bị loại. Mọi người mua quân từ <b>một kho chung</b>: hai người cùng gom một quân thì cả hai khó ghép đủ ba bản, nên phải nhìn bàn của người khác để đổi hướng. Tiền lãi theo số vàng để dành, cộng thưởng chuỗi thắng hoặc chuỗi thua, khiến “cố tình thua để ăn tiền” trở thành một lối chơi có tính toán. Vòng chọn chung (băng chuyền) cho người ít máu nhất chọn trước, một cách kéo người đang thua lại gần. Bộ quân và cộng hưởng thay mới theo từng mùa. <b>Bài học nghề:</b> kho chung và vòng chọn ưu tiên người thua biến một game tự đánh thành game đọc đối thủ.</p></div>

<div class="deep">
<h3>Vì sao người chơi mê chiến thuật quy mô nhỏ</h3>
<p><b>Cảm nhận xác suất khác toán.</b> Trong bài nói GDC 2010, Sid Meier kể rằng người chơi coi tỉ lệ có lợi gần như là chắc thắng và thấy bị lừa khi thua, nên game cần tính tới cảm nhận chứ không chỉ con số. Tversky và Kahneman (1971) mô tả “luật số nhỏ”: người ta tin chuỗi ngắn phải giống tỉ lệ dài hạn, nên trượt hai phát 80% liền thì thấy game gian lận.</p>
<p><b>Đổ lỗi đúng chỗ.</b> Theo thuyết quy nguyên nhân (Weiner, 1985), người chơi cố tiếp khi tin thất bại do mình và sửa được. Game đủ thông tin như Into the Breach cho thua là do mình đọc sai bàn, không do xui.</p>
<p><b>Thấy mình giỏi.</b> Một kế hoạch chạy đúng như dự tính (đẩy hai địch đâm vào nhau, mê cung tháp không lọt con nào) là cảm giác năng lực rất rõ, nhu cầu cốt lõi trong thuyết tự quyết (Ryan, Rigby và Przybylski, 2006).</p>
<p><b>Suýt được.</b> “Còn một bản nữa là ghép đủ” giữ người chơi làm mới cửa hàng thêm lần nữa, giống hiệu ứng suýt trúng (Clark và cộng sự, 2009). Thiết kế tốt dùng cảm giác này để tạo hồi hộp, không để rút tiền thật.</p>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình làm một màn thủ thành</h3>
<ol>
<li><b>Vẽ đường đi</b> và đo thời gian quái ở trong tầm của từng ô đặt tháp.</li>
<li><b>Lập bảng tháp</b>: vai trò, sát thương mỗi giây (DPS), tầm, giá; và bảng quái: máu, tốc độ, khắc tháp nào.</li>
<li><b>Viết danh sách đợt</b> theo nhịp dạy, thử, nghỉ, trùm.</li>
<li><b>Tính sát thương cần</b> cho từng đợt, so với tiền người chơi có tới lúc đó.</li>
<li><b>Chơi thử</b> và ghi: đợt nào lọt nhiều nhất, tháp nào không ai mua.</li>
</ol>
<h3>Ví dụ làm mẫu: game giả định “Đê Làng Đêm Rằm”</h3>
<p>Thủ thành theo đường: dân làng giữ đê trước bầy ma nước. Tháp Nỏ bắn một mục tiêu, 25 sát thương mỗi giây, giá 100 vàng. Đợt 5: 10 con ma 200 máu, cách nhau 1 giây, đi 1,5 m/giây qua đoạn đường dài 12 m nằm trong tầm các tháp.</p>
<table><tr><th>Bước tính</th><th>Kết quả</th></tr>
<tr><td>Thời gian mỗi con trong tầm: 12 ÷ 1,5</td><td>8 giây</td></tr>
<tr><td>Từ con đầu vào tới con cuối ra: 9 + 8</td><td>17 giây</td></tr>
<tr><td>Tổng máu cả đợt: 10 × 200</td><td>2.000</td></tr>
<tr><td>Sát thương cần (bỏ qua bắn thừa): 2.000 ÷ 17</td><td>≈ 118 mỗi giây</td></tr>
<tr><td>Số Tháp Nỏ: 118 ÷ 25 = 4,7, làm tròn lên</td><td>5 tháp, 500 vàng</td></tr></table>
<p>Nếu tới đợt 5 người chơi chỉ có khoảng 400 vàng, đợt này sẽ lọt. Cách sửa: thêm đợt nghỉ ở đợt 4, hoặc cho Tháp Chuông bắn lan để diệt bầy rẻ hơn. Đợt 6 dạy ma bay, chỉ tháp bắn trên không đánh được.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Tỉ lệ trúng hiện 95% mà trượt liên tục, không có cơ chế làm dịu.</li>
<li>Một tháp hoặc một đội hình thắng mọi đợt: không có quái khắc nó.</li>
<li>Đợt quái chỉ tăng máu, không đặt câu hỏi mới.</li>
<li>Auto battler không cho người chơi thấy vì sao thua: thiếu thông tin sát thương sau trận.</li>
<li>Tiền lãi quá cao: để dành luôn thắng, không ai tiêu sớm.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Tỉ lệ trúng hiện rõ, có cách xử lý chuỗi trượt</li><li>Mỗi tháp hoặc quân có ít nhất một thứ khắc nó</li><li>Mỗi đợt quái có một câu hỏi mới hoặc là đợt nghỉ</li><li>Đã tính sát thương cần so với tiền có</li><li>Auto battler có báo cáo sau trận và trần tiền lãi</li></ul>
</div>`,
    takeaways: [
      "Chiến thuật theo lượt: tỉ lệ trúng hiện rõ, chỗ nấp, canh bắn và tính tới cảm nhận xác suất của người chơi",
      "Thủ thành: đường đi, vai trò tháp có khắc chế, đợt quái là câu hỏi mới",
      "Auto battler: cửa hàng ngẫu nhiên, cộng hưởng theo mốc, tiền lãi có trần, đội hình là kỹ năng",
      "Luôn tính: xác suất trúng, sát thương cần cho mỗi đợt, tiền người chơi có"
    ],
    exercise: "Chọn một trong ba ngách và thiết kế một màn hoặc một vòng: với chiến thuật theo lượt là bảng tỉ lệ trúng và chỗ nấp; với thủ thành là đường đi, 4 tháp, 6 đợt và phép tính sát thương cần; với auto battler là cửa hàng, 3 cộng hưởng và luật tiền lãi.",
    quiz: [
      { q: "Into the Breach khác chiến thuật kiểu XCOM ở điểm cốt lõi nào?", o: ["Không có ô lưới, đơn vị đi tự do", "Không có may rủi, địch báo đòn trước", "Không có trùm, mọi trận đều giống", "Không chia lượt, mọi thứ diễn ra liền một mạch"], a: 1, e: "Into the Breach bỏ tỉ lệ trúng và hiện đòn địch sắp đánh; chiều sâu đến từ đọc bàn như câu đố." },
      { q: "Hai lính cùng bắn, mỗi phát trúng 60%. Xác suất ít nhất một phát trúng?", o: ["Khoảng 84%", "Khoảng 36%", "Đúng 100%", "Khoảng 120%"], a: 0, e: "Cả hai trượt: 0,4 × 0,4 = 0,16; ít nhất một trúng = 1 − 0,16 = 0,84." },
      { q: "Luật lãi: cứ 10 vàng được 1, tối đa 5. Đang giữ 37 vàng thì được bao nhiêu lãi?", o: ["4 vàng tiền lãi", "5 vàng tiền lãi", "37 vàng tiền lãi", "3 vàng tiền lãi"], a: 3, e: "37 ÷ 10 = 3,7, làm tròn xuống 3 vàng; chưa chạm trần 5." },
      { q: "Trong thủ thành, vì sao mỗi vai trò tháp cần có quái khắc nó?", o: ["Để màn chơi có nhiều màu sắc khác nhau hơn", "Để người chơi bán bớt tháp cũ đi", "Để không tháp nào đủ dùng một mình", "Để đợt quái kết thúc nhanh hơn"], a: 2, e: "Nếu một tháp xử lý được mọi đợt, người chơi chỉ xây mỗi tháp đó và mất hết lựa chọn." },
      { q: "Đợt quái có tổng 3.000 máu, đi qua vùng bắn trong 20 giây. Tháp 30 sát thương mỗi giây. Cần mấy tháp?", o: ["4 tháp là vừa đủ", "6 tháp là vừa đủ", "5 tháp là vừa đủ", "10 tháp là vừa đủ"], a: 2, e: "3.000 ÷ 20 = 150 sát thương mỗi giây; 150 ÷ 30 = 5 tháp (bỏ qua bắn thừa)." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g27 = {
    ex: { title: "Màn “Bến Đình” của “Đê Làng Đêm Rằm” trên một trang", html: `
<p><b>Đường đi:</b> từ cửa sông, vòng qua sân đình (góc cua dài 12 m trong tầm tháp), lên đê. <b>Tiền:</b> 300 vàng đầu màn, mỗi con ma 10 vàng.</p>
<ul><li>Tháp Nỏ · một mục tiêu · 25 sát thương/giây · 100 vàng · yếu trước bầy đông</li><li>Tháp Chuông · bắn lan · 12 sát thương/giây mỗi con trong vùng · 150 vàng · yếu trước ma máu trâu</li><li>Tháp Lưới · làm chậm 40% · 120 vàng</li><li>Tháp Đèn Trời · bắn trên không · 140 vàng</li></ul>
<p><b>Đợt:</b> 1–2 dạy ma thường · 3 thử bầy đông · 4 nghỉ · 5 mười ma 200 máu (cần ≈ 118 sát thương/giây, 5 Tháp Nỏ) · 6 dạy ma bay.</p>` },
    steps: [
      "Chọn ngách và viết thứ người chơi điều khiển trong mỗi lượt hoặc mỗi vòng",
      "Lập bảng công cụ của người chơi (lính, tháp hoặc quân) với vai trò và thứ khắc nó",
      "Viết luật cốt lõi có số: tỉ lệ trúng và chỗ nấp, hoặc đợt quái, hoặc cửa hàng và tiền lãi",
      "Làm ít nhất một phép tính kiểm tra: xác suất trúng, sát thương cần, hoặc lãi",
      "Ghi một lỗi có thể xảy ra và cách sửa"
    ],
    fields: [
      ["Ngách và thứ người chơi điều khiển", "Ví dụ: thủ thành theo đường; đặt tháp dọc một đường vòng", 2],
      ["Bảng công cụ (vai trò · số liệu · bị khắc bởi)", "Ví dụ: Tháp Nỏ · 25/giây, 100 vàng · yếu trước bầy đông", 5],
      ["Luật cốt lõi có số và danh sách đợt hoặc vòng", "Ví dụ: đợt 1–2 dạy, 3 thử, 4 nghỉ, 5 thử lớn, 6 dạy quái mới", 5],
      ["Phép tính kiểm tra và một lỗi cần sửa", "Ví dụ: 2.000 máu ÷ 17 giây ≈ 118/giây, cần 5 tháp; tiền chỉ có 400", 3]
    ],
    check: [
      "Mỗi công cụ có ít nhất một thứ khắc nó",
      "Có ít nhất một phép tính đã làm lại đúng",
      "Có nhịp dạy, thử, nghỉ hoặc tương đương",
      "Người chơi biết vì sao mình thua",
      "Không trùng nội dung kinh tế và quân đội của bài g3"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g27 = {
    ctx: "Bản nháp một auto battler 8 người: mỗi vòng nhận 5 vàng, lãi 1 vàng cho mỗi 5 vàng để dành và không có trần. Làm mới cửa hàng giá 2 vàng. Có một cộng hưởng Rồng ở mốc 2 làm cả đội mạnh gấp đôi. Mỗi người có kho quân riêng. Sau trận chỉ hiện thắng hay thua. Đội cũng muốn thêm một chế độ chiến thuật theo lượt với tỉ lệ trúng ẩn.",
    qs: [
      { q: "Giữ 60 vàng với luật lãi hiện tại thì được bao nhiêu lãi mỗi vòng?", o: ["6 vàng mỗi vòng", "12 vàng mỗi vòng", "5 vàng mỗi vòng", "60 vàng mỗi vòng"], a: 1, e: "60 ÷ 5 = 12 vàng, hơn gấp đôi thu nhập cơ bản. Không có trần nên để dành luôn thắng." },
      { q: "Nên sửa luật lãi thế nào?", o: ["Bỏ hẳn tiền lãi khỏi game", "Tăng lãi để người chơi để dành", "Giữ nguyên, chỉ giảm giá làm mới", "Mỗi 10 vàng được 1, trần là 5"], a: 3, e: "Lãi theo 10 vàng với trần 5 giữ được bài toán tham lam hay an toàn mà không để để dành luôn thắng." },
      { q: "Cộng hưởng Rồng mạnh gấp đôi ở mốc 2 gây ra gì?", o: ["Mọi người cùng gom Rồng, mất lựa chọn", "Người chơi sẽ chơi lâu hơn hẳn trong mỗi trận", "Cửa hàng sẽ hiện ít Rồng hơn trước", "Đội hình trở nên đa dạng hơn hẳn"], a: 0, e: "Một cộng hưởng rẻ mà quá mạnh thành lựa chọn duy nhất; nên chia mốc 2/4/6 với thưởng tăng dần." },
      { q: "Kho quân riêng thay vì kho chung làm mất điều gì?", o: ["Làm mất thời gian chờ giữa các vòng", "Làm mất khả năng ghép quân lên sao", "Làm mất lý do đọc bàn của đối thủ", "Làm mất các cộng hưởng của từng tộc"], a: 2, e: "Kho chung khiến hai người tranh cùng quân phải đổi hướng; kho riêng xoá mất tương tác này." },
      { q: "Sau trận chỉ hiện thắng hay thua thì nên thêm gì?", o: ["Báo cáo sát thương của từng quân", "Một đoạn phim dài về trận đánh", "Thêm thật nhiều hiệu ứng ánh sáng", "Bảng xếp hạng của cả máy chủ"], a: 0, e: "Người chơi cần biết vì sao thua để sửa đội hình; báo cáo sát thương giúp đổ lỗi đúng chỗ." },
      { q: "Chế độ chiến thuật với tỉ lệ trúng ẩn có vấn đề gì?", o: ["Người chơi sẽ thắng quá dễ mọi trận", "Người chơi không lập kế hoạch được", "Máy cần tính quá nhiều phép xác suất", "Lính sẽ di chuyển quá chậm trên ô lưới"], a: 1, e: "Không thấy tỉ lệ thì không so được các lựa chọn, thua thành xui. Nên hiện tỉ lệ và có cách làm dịu chuỗi trượt." }
    ]
  };

  G.references = G.references || {};
  G.references.g27 = {
    play: ["XCOM 2 (tỉ lệ trúng, chỗ nấp, canh bắn)", "Into the Breach (chiến thuật đủ thông tin, địch báo đòn)", "Fire Emblem: Three Houses (nhập vai chiến thuật)", "Kingdom Rush (thủ thành theo đường, vai trò tháp rõ)", "Plants vs. Zombies (thủ thành theo làn)", "Teamfight Tactics (auto battler, kho chung, tiền lãi)"],
    read: ["The Psychology of Game Design (Everything You Know Is Wrong) – Sid Meier (bài nói GDC 2010)", "Belief in the Law of Small Numbers – Amos Tversky, Daniel Kahneman (vì sao chuỗi trượt bị thấy là gian lận)", "Game Balance – Ian Schreiber, Brenda Romero (tính sát thương, kinh tế)", "Bài Chiến thuật và quản lý (g3) trong lộ trình này"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      tversky71: { t: "Belief in the law of small numbers (Psychological Bulletin)", by: "Amos Tversky, Daniel Kahneman", y: 1971 }
    });
    I.g27 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.meier, S.tversky71, S.weiner85, S.sdtGames, S.nearMiss, S.balance, S.schell].filter(Boolean),
      note: "Độ chính xác, phần trừ của chỗ nấp, số tháp, máu quái và luật tiền lãi trong bài là số minh hoạ (đã tính lại), không phải số của một game cụ thể. Luật của Teamfight Tactics thay đổi theo mùa."
    };
  }
})();
