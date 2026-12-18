// Bài thể loại g25: MMO và game dịch vụ (live service).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g25")) return;

  G.genres.push({
    id: "g25", lane: "genre", tier: 3, time: "50 phút",
    title: "MMO và game dịch vụ (live service)",
    summary: "Game không bao giờ “xong”: nội dung ra theo mùa, người chơi ở lại vì bạn bè và vì luôn có mục tiêu tiếp theo. Bài này mổ xẻ các ngách, vai trò trong nhóm, đánh trùm theo đội, tiến triển dọc và ngang, lạm phát sức mạnh, mùa và nhịp ra nội dung.",
    goals: [
      "Phân biệt được các ngách MMO và game dịch vụ theo vòng lặp và thứ giữ chân người chơi",
      "Thiết kế vai trò trong nhóm và một trận đánh trùm theo đội có lý do để phối hợp",
      "Tính được tốc độ người chơi tiêu nội dung so với tốc độ đội làm ra nội dung",
      "Chọn giữa tiến triển dọc và ngang, và kiểm soát lạm phát sức mạnh qua các mùa"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p><b>MMO</b> (massively multiplayer online, game trực tuyến đông người) là game mà hàng nghìn người cùng ở chung một thế giới. <b>Game dịch vụ</b> (live service) là game được bán như một dịch vụ kéo dài nhiều năm: đội làm game liên tục thêm nội dung, sự kiện, mùa mới. Hai khái niệm chồng lên nhau nhưng không trùng nhau.</p>
<table><tr><th>Ngách</th><th>Khác biệt cốt lõi</th><th>Game tham khảo</th></tr>
<tr><td>MMORPG kiểu công viên (theme-park)</td><td>Nhà làm game dựng sẵn nhiệm vụ, hầm ngục, trùm; người chơi đi theo lộ trình rồi lặp lại nội dung cuối game</td><td>World of Warcraft, Final Fantasy XIV</td></tr>
<tr><td>MMO hộp cát (sandbox)</td><td>Người chơi tự tạo nội dung: kinh tế, chiến tranh giữa các bang hội, lãnh thổ</td><td>EVE Online, Albion Online</td></tr>
<tr><td>Sinh tồn trực tuyến</td><td>Xây, giữ, bị cướp; máy chủ xoá sạch định kỳ (wipe) để mọi người bắt đầu lại</td><td>Rust, ARK: Survival Evolved</td></tr>
<tr><td>Bắn súng nhặt đồ (looter-shooter)</td><td>Cảm giác bắn tốt + đồ rơi có chỉ số; lặp lại nhiệm vụ để tìm món tốt hơn</td><td>Destiny 2, Warframe, The Division 2</td></tr>
<tr><td>Bắn súng thoát hiểm (extraction)</td><td>Mang đồ vào trận, chỉ giữ được nếu sống sót chạy ra; mất trắng nếu chết</td><td>Escape from Tarkov, Hunt: Showdown</td></tr>
<tr><td>ARPG theo mùa</td><td>Mỗi mùa mọi người bắt đầu nhân vật mới trên cùng vạch xuất phát, kèm một luật mới</td><td>Path of Exile, Diablo IV</td></tr>
<tr><td>RPG gacha dịch vụ</td><td>Nhân vật mới ra theo lịch, rút ngẫu nhiên; nội dung truyện và sự kiện theo phiên bản</td><td>Genshin Impact, Honkai: Star Rail</td></tr>
<tr><td>Game cạnh tranh theo mùa</td><td>Trận ngắn, xếp hạng reset mỗi mùa, bản đồ và vật phẩm xoay vòng</td><td>Fortnite, Apex Legends</td></tr></table>

<h3>Vòng lặp cốt lõi: ba vòng chồng nhau</h3>
<ol>
<li><b>Vòng phiên chơi</b> (30–90 phút): đăng nhập, làm việc hằng ngày, đánh một hầm ngục hoặc vài trận.</li>
<li><b>Vòng tuần</b>: phần thưởng giới hạn mỗi tuần (khoá theo tuần, weekly lockout), đánh trùm theo đội cùng bang hội vào lịch cố định.</li>
<li><b>Vòng mùa</b> (8–16 tuần): luật mới, nội dung mới, mức sức mạnh mới, bảng xếp hạng làm lại.</li>
</ol>
<p>Người chơi mới ở lại vì vòng phiên; người chơi lâu năm ở lại vì vòng tuần và vì <b>người khác</b>.</p>

<h3>Năm luật làm nên thể loại</h3>
<p><b>1. Vai trò rõ ràng để cần nhau.</b> Bộ ba kinh điển (holy trinity): <b>đỡ đòn</b> (tank) giữ sự chú ý của quái, <b>hồi máu</b> (healer) giữ cả đội sống, <b>gây sát thương</b> (DPS) hạ quái. Không ai làm được hết, nên phải lập nhóm. Hầm ngục 5 người hay dùng tỉ lệ 1/1/3. Mặt trái: số người chơi đỡ đòn và hồi máu luôn ít hơn, hàng chờ của người gây sát thương dài hơn. Nhiều game thưởng thêm cho vai trò đang thiếu.</p>
<p><b>2. Trận trùm theo đội đòi phối hợp, không chỉ chỉ số.</b> Một trận đánh đội (raid) hay có cơ chế ép chia việc: hai người đứng hai bệ cùng lúc, cả đội chụm lại chia sát thương, một người mang vòng độc chạy ra xa. Trận được chia giai đoạn và có <b>giới hạn thời gian ngầm</b> (enrage): quá lâu thì trùm nổi giận diệt cả đội, ép đội phải đủ sát thương.</p>
<p><b>3. Keo dán xã hội.</b> Bang hội (guild), lịch đánh cố định, chợ trao đổi, kênh trò chuyện. Người chơi bỏ một game khó hơn nhiều khi bỏ đi đồng nghĩa với rời một nhóm bạn.</p>
<p><b>4. Tiến triển dọc hay ngang.</b> <b>Dọc</b> (vertical): con số tăng mãi, đồ mùa mới mạnh hơn đồ mùa cũ. <b>Ngang</b> (horizontal): thêm lựa chọn chứ không thêm sức mạnh, ví dụ thêm vũ khí khác kiểu, trang phục, nhân vật phụ. Dọc dễ tạo động lực nhưng sinh ra <b>lạm phát sức mạnh</b> (power creep): mỗi mùa phải mạnh hơn mùa trước, nội dung cũ thành vô nghĩa, người mới bị bỏ xa. Các game lâu năm thường xoá bớt con số (nén chỉ số, item level squish) hoặc reset theo mùa.</p>
<p><b>5. Nhịp ra nội dung.</b> Người chơi tiêu nội dung nhanh hơn đội làm ra nhiều lần. Vì thế nội dung phải <b>chơi lại được</b>: độ khó nhiều bậc, phần thưởng giới hạn mỗi tuần, luật biến đổi. Mùa và vé mùa (battle pass, một dải phần thưởng mở dần khi chơi trong mùa) cho người chơi một lý do quay lại mỗi tuần. Cách bán vé mùa được học ở bài kinh tế và kiếm tiền; ở đây chỉ cần nhớ: vé mùa là công cụ tạo nhịp, không phải nội dung.</p>

<div class="case"><b>Mổ xẻ: World of Warcraft (2004) giữ người chơi gần hai mươi năm</b><p>Game dựng bộ ba vai trò ngay từ đầu, và nội dung cuối game là hầm ngục rồi raid. Mỗi bản mở rộng nâng cấp độ tối đa, nên đồ của bản cũ mất giá trị: tiến triển dọc điển hình. Năm 2009 (bản 3.3) game thêm công cụ tìm nhóm tự động liên máy chủ: lập nhóm dễ hơn hẳn, nhưng nhiều người chơi cho rằng nó làm yếu đi cộng đồng trên từng máy chủ, vì người lạ ghép vào rồi biến mất. Bản Legion (2016) thêm hầm ngục Mythic+: đánh hầm ngục cũ với chìa khoá có cấp, giới hạn thời gian và luật biến đổi mỗi tuần, biến vài hầm ngục thành nội dung chơi lại được vô hạn. Năm 2019, Blizzard mở máy chủ Classic chơi lại phiên bản cũ, cho thấy có một nhóm lớn nhớ cảm giác phải dựa vào người khác. <b>Bài học nghề:</b> mỗi tiện ích bớt ma sát xã hội đều phải hỏi “nó bớt luôn lý do để quen nhau không?”.</p></div>

<div class="deep">
<h3>Vì sao người chơi ở lại hàng năm trời</h3>
<p><b>Ba nhóm động lực.</b> Khảo sát của Nick Yee (2006) trên người chơi MMORPG tách ra ba nhóm: <b>thành tích</b> (lên cấp, đồ, xếp hạng), <b>xã hội</b> (trò chuyện, làm việc nhóm, quan hệ) và <b>nhập vai, khám phá</b>. Một game dịch vụ khoẻ cho cả ba nhóm thứ để làm.</p>
<p><b>Một mình giữa đám đông.</b> Ducheneaut và cộng sự (2006) quan sát người chơi World of Warcraft và thấy nhiều người chơi phần lớn thời gian một mình, nhưng vẫn thích có người khác quanh mình, như ngồi một mình trong quán cà phê đông khách. Steinkuehler và Williams (2006) gọi thế giới trực tuyến là <b>nơi chốn thứ ba</b> (third place): không phải nhà, không phải chỗ làm, mà là nơi gặp gỡ thoải mái.</p>
<p><b>So mình với người.</b> Theo Festinger (1954), người ta tự đánh giá bằng cách so với người xung quanh. Đồ hiếm, danh hiệu, bảng xếp hạng mùa là những tấm gương để so.</p>
<p><b>Phần thưởng không đoán trước.</b> Đồ rơi theo tỉ lệ là lịch thưởng biến đổi (Ferster và Skinner, 1957), loại lịch thưởng giữ hành vi lâu nhất. Đây là lý do cày một trùm lần thứ bốn mươi vẫn có hồi hộp, và cũng là lý do cần giới hạn để không thành vắt kiệt người chơi.</p>
<p><b>Thứ đã là của mình.</b> Hiệu ứng sở hữu (Kahneman, Knetsch và Thaler, 1990): ta đánh giá cao thứ mình đã có. Nhân vật nuôi ba năm, nhà, bang hội đều làm việc rời game đắt hơn.</p>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình lên kế hoạch một mùa</h3>
<ol>
<li><b>Đo tốc độ tiêu nội dung</b>: người chơi chăm chơi bao nhiêu giờ mỗi tuần, mất bao lâu để làm hết nội dung mới.</li>
<li><b>Chọn trục tiến triển</b> của mùa: dọc (mức sức mạnh mới) hay ngang (lựa chọn mới), và đặt trần sức mạnh.</li>
<li><b>Xếp lịch</b>: tuần 1 ra phần lớn nội dung, giữa mùa ra một đợt nhỏ để có lý do quay lại, cuối mùa có sự kiện kết thúc.</li>
<li><b>Gắn giới hạn tuần</b> cho phần thưởng lớn, để người chơi ít giờ không bị bỏ quá xa.</li>
<li><b>Kiểm thử trên máy chủ thử</b> (public test) và theo dõi: tỉ lệ người chơi quay lại sau 7 và 30 ngày, thời gian tới lúc làm hết nội dung, hàng chờ theo vai trò.</li>
</ol>
<h3>Ví dụ làm mẫu: game giả định “Thành Tro Mười Hai Cửa”</h3>
<p>ARPG trực tuyến, mỗi mùa 10 tuần. Người chơi chăm chơi khoảng 6 giờ mỗi tuần, vậy cả mùa khoảng 60 giờ. Nội dung mới: 1 raid 8 người (lần đầu thắng mất khoảng 8 giờ), 3 hầm ngục mới, 1 luật mùa (“Lửa Tro”: quái chết để lại vũng lửa). Đội làm ra được khoảng 20 giờ nội dung mới, phần còn lại 40 giờ phải đến từ chơi lại: hầm ngục có 10 bậc khó, raid khoá phần thưởng theo tuần.</p>
<table><tr><th>Nguồn điểm vé mùa</th><th>Mỗi tuần</th></tr>
<tr><td>Nhiệm vụ tuần</td><td>3.000</td></tr>
<tr><td>Nhiệm vụ ngày: 300 × 7 ngày</td><td>2.100</td></tr>
<tr><td>Tổng</td><td>5.100</td></tr></table>
<p>Vé mùa 50 bậc × 1.000 điểm = 50.000 điểm. Chơi đều mỗi ngày: 50.000 ÷ 5.100 ≈ 9,8 tuần, xong ở tuần thứ 10. Chỉ làm nhiệm vụ tuần: 3.000 × 10 = 30.000, đạt bậc 30. Đủ để người chơi thưa vẫn nhận phần lớn phần thưởng, mà người chơi đều có đích rõ.</p>
<p><b>Lạm phát sức mạnh:</b> mùa này nâng trần cấp đồ từ 400 lên 430. Nếu mỗi cấp đồ tăng khoảng 1% sức mạnh, người chơi mùa mới mạnh hơn khoảng 30% so với nội dung mùa trước. Sau 4 mùa trần là 520, raid đầu tiên thành dễ như đi dạo. Đội chọn: mùa sau nâng thêm 30 nhưng ra 2 vũ khí mới khác kiểu (ngang), và cứ 4 mùa thì nén chỉ số về lại 400.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Việc hằng ngày thành “đi làm”: quá nhiều, bắt buộc, phạt nặng nếu bỏ một ngày.</li>
<li>Lạm phát sức mạnh không phanh: người mới không bao giờ đuổi kịp.</li>
<li>Tiện ích xoá mất lý do quen nhau (ghép nhóm tự động khắp nơi, không cần nói chuyện).</li>
<li>Hứa nhịp ra nội dung mà đội không theo kịp, dẫn tới “mùa rỗng”.</li>
<li>Một vai trò thiếu người kinh niên mà không có ưu đãi.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Có đủ ba vòng: phiên, tuần, mùa</li><li>Mỗi vai trò có lý do để cần vai trò khác</li><li>Đã tính giờ nội dung mới so với giờ người chơi chơi trong mùa</li><li>Có trần sức mạnh và kế hoạch nén chỉ số</li><li>Người chơi thưa vẫn đạt phần lớn phần thưởng mùa</li><li>Theo dõi tỉ lệ quay lại 7 và 30 ngày</li></ul>
</div>`,
    takeaways: [
      "Ba vòng chồng nhau: phiên chơi, tuần, mùa; người chơi lâu năm ở lại vì vòng tuần và vì người khác",
      "Vai trò rõ ràng tạo lý do lập nhóm; raid ép phối hợp bằng cơ chế, không chỉ bằng chỉ số",
      "Tiến triển dọc dễ tạo động lực nhưng gây lạm phát sức mạnh; cần trần, nén chỉ số và lựa chọn ngang",
      "Người chơi tiêu nội dung nhanh hơn đội làm ra: nội dung phải chơi lại được"
    ],
    exercise: "Lên kế hoạch một mùa 10 tuần cho một game dịch vụ của bạn: ngách, ba vòng lặp, nội dung mới (tính bằng giờ) so với giờ người chơi chơi, cách chơi lại, trục tiến triển và trần sức mạnh, bảng điểm vé mùa.",
    quiz: [
      { q: "Điểm khác biệt cốt lõi của MMO hộp cát so với MMO kiểu công viên là gì?", o: ["Người chơi tự tạo ra phần lớn nội dung", "Hộp cát không có bang hội hay chợ trao đổi", "Hộp cát chỉ chơi được một mình, ngoại tuyến", "Công viên không có trùm và không có nhiệm vụ"], a: 0, e: "Ở hộp cát như EVE Online, kinh tế, chiến tranh và lãnh thổ do người chơi tạo ra; công viên thì nhà làm game dựng sẵn nội dung." },
      { q: "Vé mùa 40 bậc, mỗi bậc 1.000 điểm, mùa 8 tuần. Mỗi tuần cần trung bình bao nhiêu điểm để xong đúng hạn?", o: ["4.000 điểm mỗi tuần", "8.000 điểm mỗi tuần", "5.000 điểm mỗi tuần", "6.500 điểm mỗi tuần"], a: 2, e: "40 × 1.000 = 40.000 điểm; 40.000 ÷ 8 = 5.000 điểm mỗi tuần." },
      { q: "Lạm phát sức mạnh (power creep) gây hại chính ở đâu?", o: ["Làm cho bang hội tan rã ngay giữa mùa giải", "Nội dung cũ vô nghĩa, người mới bị bỏ xa", "Làm cho vé mùa không bán được nữa", "Làm cho máy chủ chạy chậm hơn hẳn"], a: 1, e: "Mỗi mùa phải mạnh hơn mùa trước; nội dung cũ thành quá dễ và khoảng cách với người mới ngày càng lớn." },
      { q: "Vì sao hàng chờ của người gây sát thương thường dài nhất?", o: ["Vì người gây sát thương có ít nhân vật để chọn", "Vì game giới hạn số người gây sát thương mỗi ngày chơi", "Vì máy chủ ưu tiên ghép người đỡ đòn trước nhất", "Vì nhóm cần nhiều họ nhưng còn nhiều người chọn hơn"], a: 3, e: "Nhóm 5 người cần 3 người gây sát thương nhưng tỉ lệ người chọn vai này còn cao hơn nữa, nên họ thừa và phải chờ." },
      { q: "Cách nào là tiến triển ngang (horizontal)?", o: ["Đồ mùa mới có chỉ số cao hơn hẳn đồ mùa cũ", "Nâng cấp độ tối đa thêm mười cấp", "Thêm vũ khí khác kiểu, cùng sức mạnh", "Tăng máu toàn bộ quái trong game"], a: 2, e: "Ngang là thêm lựa chọn chứ không thêm sức mạnh; ba lựa chọn còn lại đều tăng con số (dọc)." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g25 = {
    ex: { title: "Mùa “Lửa Tro” của “Thành Tro Mười Hai Cửa” trên một trang", html: `
<p><b>Ngách:</b> ARPG trực tuyến theo mùa. <b>Mùa:</b> 10 tuần. <b>Luật mùa:</b> quái chết để lại vũng lửa, người chơi có thể dụ quái vào lửa.</p>
<p><b>Ba vòng:</b> phiên 45 phút (2 hầm ngục) · tuần (raid 8 người khoá phần thưởng theo tuần, nhiệm vụ tuần) · mùa (bảng xếp hạng hầm ngục bậc 10, vé mùa 50 bậc).</p>
<p><b>Giờ chơi:</b> 6 giờ × 10 tuần = 60 giờ; nội dung mới khoảng 20 giờ; 40 giờ còn lại đến từ 10 bậc khó hầm ngục và raid khoá tuần.</p>
<p><b>Tiến triển:</b> trần cấp đồ 400 → 430; thêm 2 vũ khí khác kiểu; nén chỉ số về 400 sau mỗi 4 mùa. <b>Vé mùa:</b> 50.000 điểm; mỗi tuần 5.100 nếu chơi đều; chỉ làm nhiệm vụ tuần thì đạt bậc 30.</p>` },
    steps: [
      "Chọn ngách và viết thứ chính giữ chân người chơi (thành tích, xã hội hay khám phá)",
      "Viết ba vòng: phiên, tuần, mùa",
      "Tính giờ người chơi chơi trong mùa so với giờ nội dung mới, và cách lấp phần chênh",
      "Chọn trục tiến triển, đặt trần sức mạnh và kế hoạch chống lạm phát",
      "Lập bảng điểm vé mùa, kiểm tra người chơi thưa đạt tới bậc nào"
    ],
    fields: [
      ["Ngách và thứ giữ chân người chơi", "Ví dụ: ARPG theo mùa; giữ chân bằng xếp hạng và nhóm bạn", 2],
      ["Ba vòng lặp: phiên, tuần, mùa", "Ví dụ: phiên 45 phút · raid khoá tuần · vé mùa và bảng xếp hạng", 4],
      ["Giờ chơi so với giờ nội dung, cách chơi lại", "Ví dụ: 60 giờ chơi, 20 giờ nội dung mới, 10 bậc khó", 4],
      ["Tiến triển, trần sức mạnh và bảng điểm vé mùa", "Ví dụ: trần 400 → 430; 50 bậc × 1.000 điểm; 5.100 điểm mỗi tuần", 4]
    ],
    check: [
      "Có đủ ba vòng lặp và mỗi vòng có phần thưởng riêng",
      "Đã tính giờ nội dung so với giờ chơi trong mùa",
      "Có trần sức mạnh và cách chống lạm phát",
      "Người chơi thưa vẫn đạt phần lớn vé mùa",
      "Có ít nhất một lý do để người chơi cần người khác"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g25 = {
    ctx: "Bản nháp một game bắn súng nhặt đồ trực tuyến: mỗi mùa 12 tuần, đội chỉ làm được 10 giờ nội dung mới mỗi mùa, mà người chơi chăm chơi 8 giờ mỗi tuần. Mỗi mùa trần sức mạnh tăng 25%, không bao giờ nén lại. Mọi hoạt động đều ghép người lạ tự động, không có bang hội. Có 12 việc hằng ngày, bỏ một ngày thì mất chuỗi thưởng. Đội muốn thêm một raid 6 người.",
    qs: [
      { q: "Người chơi chăm chơi bao nhiêu giờ trong một mùa, so với nội dung mới?", o: ["48 giờ, gấp gần 5 lần nội dung", "96 giờ, gần gấp 10 lần nội dung", "120 giờ, đúng 12 lần nội dung", "12 giờ, chỉ hơn nội dung chút ít"], a: 1, e: "8 × 12 = 96 giờ, trong khi nội dung mới chỉ 10 giờ. 86 giờ còn lại phải đến từ nội dung chơi lại được." },
      { q: "Cách lấp phần chênh nào hợp lý nhất?", o: ["Kéo mùa dài thêm thành 24 tuần", "Tăng tỉ lệ rơi đồ cho nhanh xong", "Thêm thật nhiều việc hằng ngày", "Thêm bậc khó và luật biến đổi"], a: 3, e: "Nội dung chơi lại được (bậc khó, luật thay đổi theo tuần, phần thưởng khoá tuần) kéo dài 10 giờ nội dung mà không thành việc vặt." },
      { q: "Trần tăng 25% mỗi mùa, không nén. Sau 4 mùa, sức mạnh gấp khoảng bao nhiêu lần ban đầu?", o: ["Khoảng 2,4 lần ban đầu", "Đúng 2,0 lần ban đầu", "Khoảng 1,25 lần ban đầu", "Khoảng 4,0 lần ban đầu"], a: 0, e: "1,25 × 1,25 × 1,25 × 1,25 ≈ 2,44. Nội dung đầu tiên thành quá dễ và người mới bị bỏ xa." },
      { q: "Thiếu bang hội và chỉ ghép tự động gây ra vấn đề gì?", o: ["Hàng chờ sẽ dài hơn rất nhiều", "Thiếu keo dán xã hội, dễ bỏ game", "Máy chủ phải xử lý quá nhiều việc", "Người chơi sẽ chơi giỏi lên quá nhanh"], a: 1, e: "Bỏ game dễ hơn nhiều khi không phải rời một nhóm bạn. Raid 6 người cố định là cơ hội để thêm nhóm và lịch chơi chung." },
      { q: "12 việc hằng ngày và mất chuỗi khi bỏ một ngày nên sửa thế nào?", o: ["Giữ nguyên để người chơi đăng nhập đều", "Tăng lên 20 việc để có thêm nội dung", "Giảm số việc, cho tích luỹ theo tuần", "Bỏ hẳn mọi phần thưởng của tuần"], a: 2, e: "Việc hằng ngày bắt buộc và phạt nặng biến game thành đi làm. Ít việc hơn, tích luỹ theo tuần giữ nhịp mà không ép." },
      { q: "Raid 6 người nên có cơ chế gì để thật sự cần phối hợp?", o: ["Trùm có thật nhiều máu để đánh lâu", "Hai người giữ hai bệ cùng một lúc", "Đồ rơi tốt hơn hẳn mọi hoạt động", "Cho phép vào raid một mình bất kỳ lúc nào"], a: 1, e: "Cơ chế ép chia việc (giữ bệ, chụm lại chia sát thương, mang vòng độc ra xa) tạo lý do phối hợp; thêm máu chỉ làm trận dài." }
    ]
  };

  G.references = G.references || {};
  G.references.g25 = {
    play: ["World of Warcraft (bộ ba vai trò, raid, Mythic+)", "Final Fantasy XIV (MMORPG kiểu công viên, cốt truyện theo bản mở rộng)", "EVE Online (MMO hộp cát, kinh tế do người chơi tạo)", "Destiny 2 (bắn súng nhặt đồ, mùa và raid)", "Path of Exile (ARPG theo mùa, mỗi mùa một luật mới)", "Rust (sinh tồn trực tuyến, xoá máy chủ định kỳ)"],
    read: ["Motivations for Play in Online Games – Nick Yee (ba nhóm động lực của người chơi trực tuyến)", "“Alone Together?” – Ducheneaut, Yee, Nickell, Moore (hành vi xã hội trong World of Warcraft)", "Hearts, Clubs, Diamonds, Spades – Richard Bartle (bốn kiểu người chơi trong thế giới trực tuyến)", "Game Balance – Ian Schreiber, Brenda Romero (tiến triển và lạm phát sức mạnh)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      yee06: { t: "Motivations for Play in Online Games (CyberPsychology & Behavior)", by: "Nick Yee", y: 2006 },
      ducheneaut06: { t: "“Alone Together?” Exploring the Social Dynamics of Massively Multiplayer Online Games (CHI)", by: "Nicolas Ducheneaut, Nick Yee, Eric Nickell, Robert J. Moore", y: 2006 },
      steinkuehler06: { t: "Where Everybody Knows Your (Screen) Name: Online Games as “Third Places” (Journal of Computer-Mediated Communication)", by: "Constance Steinkuehler, Dmitri Williams", y: 2006 }
    });
    I.g25 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.yee06, S.ducheneaut06, S.steinkuehler06, S.bartle, S.festinger, S.ferster, S.endowment, S.balance].filter(Boolean),
      note: "Số giờ chơi, điểm vé mùa, cấp đồ và tỉ lệ 1% sức mạnh mỗi cấp đồ là số minh hoạ (đã tính lại). Lịch mùa, công cụ và luật của các game dịch vụ thay đổi thường xuyên."
    };
  }
})();
