// Bài thể loại g21: Đua xe và thể thao.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g21")) return;

  G.genres.push({
    id: "g21", lane: "genre", tier: 3, time: "50 phút",
    title: "Đua xe và thể thao",
    summary: "Từ mô phỏng sát thật tới đua kart ném chuối, từ bóng đá có giấy phép tới bóng đá bằng ô tô. Bài này mổ xẻ cách điều khiển ở mức khái niệm, thiết kế đường đua, AI và độ khó (kể cả “dây chun” và vật phẩm đuổi kịp), các ngách thể thao và những điều cần biết về giấy phép.",
    goals: [
      "Xếp một game đua hay thể thao lên thước sim – arcade và giải thích lựa chọn đó",
      "Thiết kế nhịp một vòng đua và tính khoảng đặt biển báo cua theo tốc độ",
      "Cân đối AI đuổi kịp (dây chun, vật phẩm theo thứ hạng) mà người chơi giỏi vẫn thấy công bằng",
      "Nhận ra khi nào cần giấy phép và cách làm game không có giấy phép"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<table><tr><th>Ngách</th><th>Điều khác về bản chất</th><th>Game tham khảo</th></tr>
<tr><td>Đua mô phỏng (sim)</td><td>Vật lý gần thật: lốp, tải trọng, điểm phanh; thắng nhờ đi đúng đường đua</td><td>Gran Turismo, Assetto Corsa, iRacing</td></tr>
<tr><td>Đua arcade</td><td>Bám đường dễ, trượt có thưởng, tăng tốc (boost), va chạm là trò chơi</td><td>Burnout, Need for Speed</td></tr>
<tr><td>Đua thế giới mở</td><td>Lái giữa các sự kiện tự chọn; bộ sưu tập xe là vòng dài</td><td>Forza Horizon</td></tr>
<tr><td>Đua kart</td><td>Vật phẩm tấn công và đuổi kịp; cả phòng chơi được cùng nhau</td><td>Mario Kart, Crash Team Racing</td></tr>
<tr><td>Đua tính giờ</td><td>Đua với đồng hồ và “bóng ma” của người khác; đường do người chơi tạo</td><td>Trackmania</td></tr>
<tr><td>Thể thao mô phỏng</td><td>Luật thật, đội thật (có giấy phép), điều khiển cả đội</td><td>EA Sports FC, NBA 2K</td></tr>
<tr><td>Thể thao arcade</td><td>Luật rút gọn, phóng đại, trận ngắn</td><td>Rocket League, Mario Tennis</td></tr>
<tr><td>Quản lý thể thao</td><td>Không điều khiển cầu thủ; chọn đội hình, chiến thuật, chuyển nhượng</td><td>Football Manager</td></tr>
<tr><td>Thể thao mạo hiểm</td><td>Ghép động tác thành chuỗi điểm, liều càng nhiều điểm càng cao</td><td>Tony Hawk's Pro Skater</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<p><b>Vòng ngắn</b> (vài giây) là một khúc cua: phanh → vào cua → ôm điểm sát trong (apex) → tăng tốc ra. <b>Vòng giữa</b> là một cuộc đua hay trận đấu. <b>Vòng dài</b> là sự nghiệp: tiền, xe mới, nâng cấp, mùa giải. Trong thể thao, vòng ngắn là một pha bóng: chiếm vị trí → chuyền → dứt điểm.</p>

<h3>Luật 1: chọn chỗ đứng trên thước sim – arcade</h3>
<p>Mô hình điều khiển (handling model) quyết định cảm giác cả game. Ở mức khái niệm, hãy trả lời ba câu: xe <b>bám đường</b> đến đâu trước khi trượt; trượt bị <b>phạt</b> (mất tốc độ) hay được <b>thưởng</b> (nạp tăng tốc); và người chơi được bao nhiêu <b>hỗ trợ</b> (chống bó phanh, chống trượt bánh, vạch chỉ đường). Sim cho trượt là lỗi; arcade biến trượt thành kỹ năng chính. Game ở giữa dùng hỗ trợ bật tắt được để một mô hình phục vụ cả hai nhóm.</p>

<h3>Luật 2: đường đua là chuỗi câu hỏi về điểm phanh</h3>
<ul>
<li><b>Nhịp:</b> xen cua nhanh với cua chậm, đoạn thẳng dài với chuỗi cua liên tiếp. Đoạn thẳng dài trước cua gắt là <b>chỗ vượt</b> tự nhiên.</li>
<li><b>Đọc được trước:</b> biển báo cua phải hiện ra đủ sớm. Muốn người chơi có 2,5 giây chuẩn bị ở 200 km/h (≈ 55,6 m/giây) thì biển đặt cách điểm phanh khoảng 139 m.</li>
<li><b>Độ dài vòng:</b> arcade thường 1–1,5 phút một vòng, 3 vòng một cuộc đua: đủ để học đường mà chưa chán.</li>
<li><b>Cảm giác tốc độ</b> đến từ vật ở gần lướt qua (hàng rào, cột đèn), góc nhìn rộng ra, tiếng gió, rung máy quay; đường đua trống trải làm 300 km/h trông như 80.</li>
</ul>

<h3>Luật 3: AI và độ khó, kể cả “dây chun”</h3>
<p>AI đua thường đi theo một <b>đường lý tưởng</b> cộng sai số; độ khó là sai số nhỏ hay lớn. <b>Dây chun</b> (rubber-banding) chỉnh tốc độ AI theo khoảng cách với người chơi để cả nhóm còn sát nhau. Làm thô thì người chơi giỏi thấy bị cướp: chạy hoàn hảo vẫn bị AI đuổi kịp bằng tốc độ không tưởng. Luật nghề:</p>
<ul>
<li>Ưu tiên <b>làm chậm AI dẫn đầu</b> hơn là cho AI phía sau vượt giới hạn tốc độ mà người chơi cũng đạt được.</li>
<li>Giới hạn mức chỉnh (ví dụ tối đa ±5%) và tắt hẳn ở chế độ đua tính giờ hay xếp hạng.</li>
<li>Vật phẩm đuổi kịp phải <b>nhìn thấy và phản được</b>: người chơi biết mình bị gì và có cách đỡ.</li>
</ul>

<h3>Luật 4: thể thao là trừu tượng hoá có chọn lọc</h3>
<p>Không ai điều khiển nổi mười một cầu thủ cùng lúc. Thể thao mô phỏng cho người chơi điều khiển <b>một người</b>, AI lo phần còn lại, và hỗ trợ ngắm khi chuyền. Thể thao arcade giữ cái lõi (đưa bóng vào lưới) rồi bỏ hoặc phóng đại phần còn lại: Rocket League là bóng đá bằng ô tô biết bay, trận 5 phút. Quản lý thể thao bỏ luôn phần điều khiển, giữ phần quyết định và dữ liệu. Câu hỏi thiết kế: <b>phần nào của môn thể thao là niềm vui, phần nào chỉ là ma sát?</b> Chế độ chơi online cần xếp cặp theo trình độ (ví dụ hệ Elo).</p>

<h3>Luật 5: biết về giấy phép</h3>
<p>Tên và hình thật của xe, đội, cầu thủ, giải đấu, sân vận động thường cần giấy phép riêng, có thời hạn và điều kiện. Vài điều nên biết:</p>
<ul>
<li>Dòng FIFA của EA đổi tên thành EA Sports FC từ năm 2023 sau khi thoả thuận dùng tên FIFA kết thúc; game vẫn giữ giấy phép riêng với các giải và câu lạc bộ.</li>
<li>Dòng Pro Evolution Soccer từng dùng tên đội chế cho những đội không có giấy phép.</li>
<li>Giấy phép có thời hạn: game đua có xe hay nhạc có bản quyền có thể bị gỡ khỏi cửa hàng khi giấy phép hết.</li>
<li>Game nhỏ nên dùng xe, đội, giải đấu hư cấu và tạo bản sắc riêng; đừng làm xe “trông gần giống” một mẫu có thật mà không hỏi ý kiến người làm luật.</li>
</ul>

<div class="case"><b>Mổ xẻ: Mario Kart 8 (Nintendo, 2014; bản Deluxe 2017)</b><p>Vật phẩm được phát theo thứ hạng: người dẫn đầu thường nhận đồ phòng thủ, người cuối nhận đồ tăng tốc mạnh. Mai rùa gai xanh lao thẳng tới người dẫn đầu, giữ cả nhóm sát nhau; bản này thêm vật phẩm Còi Siêu Cấp có thể phá nó, cho người dẫn đầu một cách phản đòn. Trượt cua nạp tia lửa, nhả ra được tăng tốc ngắn: kỹ năng chính của trò là trượt đúng lúc. Bản Deluxe thêm lái thông minh giữ xe khỏi rơi khỏi đường cho người mới. <b>Bài học nghề:</b> đuổi kịp phải đi kèm cách phản đòn, và hỗ trợ cho người mới nên bật tắt được.</p></div>

<div class="deep">
<h3>Vì sao người ta mê đua và thể thao: góc nhìn tâm lý</h3>
<p><b>Mức kích thích vừa phải.</b> Yerkes và Dodson (1908) cho thấy hiệu suất tăng theo mức kích thích tới một ngưỡng rồi giảm. Tốc độ, tiếng động cơ, đám đông đẩy kích thích lên; đường đua tốt cho đoạn nghỉ để người chơi không quá tải.</p>
<p><b>Thiếu một chút.</b> Medvec, Madey và Gilovich (1995) thấy vận động viên huy chương đồng Olympic trông vui hơn huy chương bạc: người về nhì nghĩ “suýt thì vàng”. Thua 0,2 giây kéo người ta đua lại mạnh hơn thua 20 giây.</p>
<p><b>So mình với người khác.</b> Festinger (1954): ta đánh giá năng lực bằng cách so với người gần mình. Bóng ma và bảng xếp hạng bạn bè trong game đua tính giờ dùng đúng điều này.</p>
<p><b>Hưởng ké vinh quang.</b> Cialdini và cộng sự (1976) gọi là “tắm trong vinh quang phản chiếu”: người hâm mộ thấy đội thắng là mình thắng. Game có giấy phép đội thật bán được cảm giác đó.</p>
<p><b>Nhập tâm.</b> Đua là hoạt động flow kinh điển (Csikszentmihalyi, 1990): mục tiêu rõ, phản hồi tức thì từng khúc cua.</p>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình</h3>
<ol>
<li><b>Chọn chỗ trên thước sim – arcade</b> và viết luật trượt: phạt hay thưởng.</li>
<li><b>Làm bãi thử điều khiển:</b> một vòng tròn, một chữ S, một đoạn thẳng. Chỉnh tới khi lái vui trước khi vẽ đường đua thật.</li>
<li><b>Phác đường đua</b> bằng nét: đánh dấu điểm phanh, chỗ vượt, chỗ đặt vật phẩm; đo thời gian một vòng.</li>
<li><b>Viết bảng AI:</b> sai số theo độ khó, mức dây chun tối đa, chế độ nào tắt dây chun.</li>
<li><b>Thử với ba nhóm:</b> người mới, người chơi thường, người giỏi. Ghi khoảng cách cuối cuộc đua và câu “có thấy bị ăn gian không”.</li>
</ol>
<h3>Ví dụ làm mẫu: game giả định “Ghe Đua Mùa Nước”</h3>
<p>Đua ghe kiểu kart trên sông mùa nước nổi, 8 ghe, 3 vòng, mỗi vòng khoảng 75 giây. Tốc độ tối đa 90 km/h (25 m/giây), nên biển báo khúc quanh đặt trước điểm giảm tốc 62,5 m để có 2,5 giây chuẩn bị. Số minh hoạ:</p>
<table><tr><th>Thứ hạng</th><th>Lục bình (thả chắn)</th><th>Khiên tre</th><th>Đẩy sóng nhỏ</th><th>Đẩy sóng lớn</th><th>Cá lóc đuổi</th></tr>
<tr><td>1–2</td><td>50%</td><td>40%</td><td>10%</td><td>0%</td><td>0%</td></tr>
<tr><td>3–5</td><td>25%</td><td>25%</td><td>30%</td><td>0%</td><td>20%</td></tr>
<tr><td>6–8</td><td>0%</td><td>0%</td><td>20%</td><td>40%</td><td>40%</td></tr></table>
<p><b>Dây chun:</b> mỗi giây người chơi dẫn trước, ghe AI đứng đầu nhóm sau được thêm 1% tốc độ, tối đa 5%; ghe AI dẫn trước người chơi bị bớt tương tự. Dẫn 3 giây thì AI bám sau nhanh hơn 3%. Tối đa 5% của 25 m/giây là 1,25 m/giây; trong 75 giây một vòng, AI chỉ rút ngắn được khoảng 94 m, chưa tới 4 giây, nên người chơi giỏi dẫn trên 4 giây vẫn giữ được ngôi đầu. Dây chun tắt hẳn ở chế độ tính giờ. <b>Phản đòn:</b> khiên tre đỡ được cá lóc đuổi.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Dây chun không giới hạn: chạy hoàn hảo vẫn bị đuổi kịp, người giỏi bỏ game.</li>
<li>Biển báo cua đặt quá sát ở tốc độ cao.</li>
<li>Đường đua trống trải, cảm giác tốc độ mất hẳn.</li>
<li>Vật phẩm trừng phạt người dẫn đầu mà không có cách đỡ.</li>
<li>Dùng tên hay hình dáng gần giống xe, đội thật mà chưa có giấy phép.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Luật trượt và hỗ trợ được viết rõ</li><li>Mỗi khúc cua có biển báo đủ sớm theo tốc độ</li><li>Có ít nhất một chỗ vượt mỗi vòng</li><li>Dây chun có mức tối đa và chế độ tắt</li><li>Mọi vật phẩm đuổi kịp có cách phản đòn</li><li>Danh sách tên thật cần giấy phép, hoặc thay bằng tên hư cấu</li></ul>
</div>`,
    takeaways: [
      "Chọn chỗ trên thước sim – arcade: bám đường, trượt bị phạt hay được thưởng, mức hỗ trợ",
      "Đường đua là chuỗi câu hỏi về điểm phanh; biển báo phải đặt theo tốc độ",
      "Đuổi kịp phải có giới hạn, có cách phản đòn, và tắt ở chế độ thi đấu nghiêm túc",
      "Thể thao là trừu tượng hoá có chọn lọc; tên thật cần giấy phép"
    ],
    exercise: "Thiết kế một game đua hay thể thao nhỏ: chỗ đứng trên thước sim – arcade và luật trượt, một vòng đua (hoặc một pha bóng) có nhịp, bảng vật phẩm hoặc luật đuổi kịp có giới hạn, và danh sách thứ cần giấy phép hoặc tên hư cấu thay thế.",
    quiz: [
      { q: "Ở 200 km/h (≈ 55,6 m/giây), muốn có 2,5 giây chuẩn bị thì biển báo đặt trước điểm phanh khoảng bao nhiêu mét?", o: ["Khoảng 22 mét", "Khoảng 80 mét", "Khoảng 500 mét", "Khoảng 139 mét"], a: 3, e: "55,6 × 2,5 ≈ 139 mét." },
      { q: "Điểm khác cốt lõi giữa đua sim và đua arcade về việc trượt bánh là gì?", o: ["Sim coi trượt là lỗi, arcade thưởng nó", "Sim không cho trượt, arcade luôn trượt", "Cả hai đều thưởng trượt như nhau cả", "Arcade coi trượt là lỗi, sim thưởng nó"], a: 0, e: "Sim phạt trượt bằng mất tốc độ; arcade thường biến trượt thành kỹ năng chính để nạp tăng tốc." },
      { q: "Cách làm dây chun nào ít khiến người chơi giỏi thấy bị cướp nhất?", o: ["AI phía sau được vượt mọi giới hạn tốc độ", "Có mức tối đa, ưu tiên làm chậm AI dẫn", "Bật dây chun mạnh hơn ở chế độ xếp hạng", "Giấu hoàn toàn vật phẩm đang nhắm tới mình"], a: 1, e: "Giới hạn mức chỉnh, ưu tiên làm chậm AI phía trước và tắt ở chế độ thi đấu nghiêm túc." },
      { q: "Vì sao người về nhì thường kém vui hơn người về ba (Medvec và cộng sự, 1995)?", o: ["Vì giải nhì có ít tiền thưởng hơn hẳn", "Vì người về ba thường lớn tuổi hơn hẳn", "Vì người về nhì nghĩ “suýt thì vàng”", "Vì giải ba luôn được trao sau cùng"], a: 2, e: "So với điều suýt xảy ra: nhì so với vàng, ba so với không có huy chương. Thua sát nút kéo người ta thử lại." },
      { q: "Một studio nhỏ muốn làm game bóng đá. Cách làm an toàn về giấy phép là gì?", o: ["Dùng tên đội thật nhưng đổi một chữ cái", "Dùng logo thật, chỉ đổi màu áo đi", "Dùng tên cầu thủ thật vì họ nổi tiếng", "Tạo đội, giải hư cấu có bản sắc riêng"], a: 3, e: "Tên, logo, hình ảnh thật cần giấy phép. Không có giấy phép thì tạo bản sắc hư cấu, đừng nhái gần giống." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g21 = {
    ex: { title: "“Ghe Đua Mùa Nước” trên một trang", html: `
<p><b>Thước sim – arcade:</b> arcade. Trượt khúc quanh nạp sóng, nhả ra được đẩy sóng nhỏ; có lái hỗ trợ bật tắt được cho người mới.</p>
<p><b>Vòng đua:</b> 75 giây, 3 vòng, 8 ghe. Bến chợ (đoạn thẳng dài, chỗ vượt) → khúc quanh cây gạo (gắt, biển báo trước 62,5 m) → rạch dừa (chuỗi 3 khúc nhẹ) → cầu khỉ (hộp vật phẩm) → về đích.</p>
<p><b>Đuổi kịp:</b> vật phẩm theo thứ hạng (bảng trong bài); dây chun ±1% mỗi giây cách biệt, tối đa 5%, tắt ở chế độ tính giờ; khiên tre đỡ được cá lóc đuổi.</p>
<p><b>Giấy phép:</b> không dùng tên giải đua ghe có thật; mọi đội ghe là làng hư cấu với màu cờ riêng.</p>` },
    steps: [
      "Chọn chỗ trên thước sim – arcade và viết luật trượt, mức hỗ trợ",
      "Phác một vòng đua (hoặc một pha bóng): đoạn thẳng, khúc cua, chỗ vượt, thời gian",
      "Tính khoảng đặt biển báo cho khúc cua gắt nhất theo tốc độ tối đa",
      "Viết luật đuổi kịp: bảng vật phẩm hoặc dây chun có giới hạn, kèm cách phản đòn",
      "Liệt kê thứ cần giấy phép hoặc tên hư cấu thay thế"
    ],
    fields: [
      ["Chỗ trên thước sim – arcade, luật trượt và hỗ trợ", "Ví dụ: arcade; trượt nạp tăng tốc; lái hỗ trợ bật tắt được", 3],
      ["Vòng đua và tính biển báo", "Ví dụ: 75 giây/vòng; 25 m/giây × 2,5 giây = 62,5 m", 4],
      ["Luật đuổi kịp và cách phản đòn", "Bảng vật phẩm theo thứ hạng; dây chun tối đa 5%; khiên đỡ đòn nhắm người dẫn", 4],
      ["Giấy phép", "Thứ gì cần giấy phép, thứ gì thay bằng tên hư cấu", 2]
    ],
    check: [
      "Luật trượt nói rõ phạt hay thưởng",
      "Biển báo đặt đủ sớm theo tốc độ tối đa",
      "Đuổi kịp có giới hạn và có cách phản đòn",
      "Không có tên, logo thật nào khi chưa có giấy phép"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g21 = {
    ctx: "Bản nháp một game đua arcade: xe đạt 180 km/h (50 m/giây), biển báo khúc cua gắt đặt trước điểm phanh 40 m. AI phía sau được tăng tốc không giới hạn để luôn bám sát người chơi, kể cả ở chế độ xếp hạng. Vật phẩm tia sét làm chậm mọi người trừ người dùng, không có cách đỡ. Đường đua chạy qua sa mạc trống trơn. Xe trong game mang tên một hãng xe có thật vì nhóm thấy xe đó đẹp.",
    qs: [
      { q: "Ở 50 m/giây, biển đặt trước 40 m cho người chơi bao nhiêu thời gian?", o: ["Khoảng 0,8 giây", "Khoảng 2,5 giây", "Khoảng 1,25 giây", "Khoảng 4 giây"], a: 0, e: "40 ÷ 50 = 0,8 giây, quá ngắn để đọc và phanh. Muốn 2,5 giây cần đặt biển trước 125 m." },
      { q: "Nên dời biển ra xa bao nhiêu để có 2,5 giây chuẩn bị?", o: ["Khoảng 80 mét", "Khoảng 250 mét", "Khoảng 100 mét", "Khoảng 125 mét"], a: 3, e: "50 m/giây × 2,5 giây = 125 m trước điểm phanh." },
      { q: "Dây chun không giới hạn gây hại cho ai nhất?", o: ["Người mới chơi lần đầu tiên", "Người chơi giỏi chạy hoàn hảo", "Người chơi chỉ thích ngắm cảnh", "Người chơi đua với bạn tại nhà"], a: 1, e: "Chạy hoàn hảo vẫn bị đuổi kịp bằng tốc độ không tưởng: người giỏi thấy bị cướp. Cần giới hạn và tắt ở chế độ xếp hạng." },
      { q: "Vật phẩm tia sét không có cách đỡ nên sửa thế nào?", o: ["Tăng thời gian làm chậm lên gấp đôi", "Cho tia sét xuất hiện ở mọi thứ hạng", "Thêm dấu báo trước và một cách đỡ", "Bỏ hết vật phẩm ra khỏi game đua"], a: 2, e: "Vật phẩm đuổi kịp phải nhìn thấy và phản được, như khiên hay né đúng lúc." },
      { q: "Vì sao đường đua sa mạc trống trơn làm hỏng cảm giác?", o: ["Thiếu vật gần lướt qua báo tốc độ", "Vì màu cát làm người chơi buồn ngủ", "Vì sa mạc không có chỗ đặt vật phẩm", "Vì xe chạy trên cát luôn trượt bánh"], a: 0, e: "Cảm giác tốc độ đến từ vật gần lướt qua; thêm cột mốc, đá, hàng rào sát đường, góc nhìn rộng và tiếng gió." },
      { q: "Dùng tên hãng xe thật khi chưa xin phép thì nên làm gì?", o: ["Giữ tên, chỉ đổi màu sơn xe đi", "Giữ tên nhưng ghi chú là game vui", "Đổi một chữ trong tên rồi giữ hình", "Tạo xe hư cấu có bản sắc riêng"], a: 3, e: "Tên và hình dáng xe thật thường cần giấy phép. Không có thì tạo mẫu xe hư cấu, đừng nhái gần giống." }
    ]
  };

  G.references = G.references || {};
  G.references.g21 = {
    play: ["Mario Kart 8 Deluxe (vật phẩm theo thứ hạng, trượt nạp tăng tốc, lái hỗ trợ)", "Gran Turismo 7 (đua mô phỏng, hỗ trợ bật tắt)", "Forza Horizon 5 (đua thế giới mở)", "Trackmania (đua tính giờ, bóng ma, đường tự tạo)", "Rocket League (thể thao arcade)", "Football Manager (quản lý thể thao)"],
    read: ["Game Feel – Steve Swink (cảm giác điều khiển và tốc độ)", "Game AI Pro – Steve Rabin biên tập (nhiều chương về AI trong game, đọc miễn phí)", "Juice It or Lose It – Martin Jonasson, Petri Purho (phản hồi làm game “đã”)", "Kênh Game Maker's Toolkit – Mark Brown (phân tích thiết kế)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      yerkes08: { t: "The relation of strength of stimulus to rapidity of habit-formation (Journal of Comparative Neurology and Psychology)", by: "Robert Yerkes, John Dodson", y: 1908 },
      medvec95: { t: "When less is more: Counterfactual thinking and satisfaction among Olympic medalists (Journal of Personality and Social Psychology)", by: "Victoria Medvec, Scott Madey, Thomas Gilovich", y: 1995 },
      cialdini76: { t: "Basking in reflected glory: Three (football) field studies (Journal of Personality and Social Psychology)", by: "Robert Cialdini và cộng sự", y: 1976 }
    });
    I.g21 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.yerkes08, S.medvec95, S.festinger, S.cialdini76, S.flow, S.swink, S.gameAIPro, S.juice, S.elo, S.gmtk].filter(Boolean),
      note: "Số của “Ghe Đua Mùa Nước” (tốc độ, tỉ lệ vật phẩm, mức dây chun) là số minh hoạ (đã tính lại). Chuyện giấy phép thể thao thay đổi theo từng năm; kiểm tra lại trước khi dùng làm căn cứ."
    };
  }
})();
