// Bài thể loại g20: Mô phỏng đời sống, nông trại và game cozy.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g20")) return;

  G.genres.push({
    id: "g20", lane: "genre", tier: 3, time: "50 phút",
    title: "Mô phỏng đời sống, nông trại và game cozy",
    summary: "Không có kẻ thù, không có màn thua, nhưng người chơi vẫn quay lại mỗi ngày suốt hàng trăm giờ. Bài này mổ xẻ nhịp ngày và lịch mùa, mục tiêu nhẹ áp lực, quan hệ với dân làng, chăm thú, trang trí như cách thể hiện bản thân, và cách giữ cho việc thường ngày không biến thành việc vặt.",
    goals: [
      "Phân biệt các ngách nông trại, life sim, cộng đồng theo giờ thật, chăm thú và cozy nhẹ nhàng",
      "Chia ngân sách thời gian một ngày trong game giữa việc bắt buộc và việc tự chọn",
      "Thiết kế hệ thống thân thiết có bậc, có nội dung mở khoá, tính được số ngày tới bậc cao nhất",
      "Nhận ra và sửa “mệt vì việc vặt” bằng tự động hoá, giới hạn mỗi ngày và hình phạt mềm"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Game cozy (ấm áp, dễ chịu) không phải một luật chơi mà là một <b>lời hứa cảm xúc</b>: ở đây bạn an toàn, không bị vội, và việc bạn làm có ý nghĩa. Nhiều ngách cùng giữ lời hứa đó theo cách khác nhau:</p>
<table><tr><th>Ngách</th><th>Điều khác về bản chất</th><th>Game tham khảo</th></tr>
<tr><td>Nông trại</td><td>Ngày và mùa là đồng hồ chính; cây lớn theo ngày, hết mùa thì chết</td><td>Story of Seasons, Stardew Valley</td></tr>
<tr><td>Nông trại + phiêu lưu</td><td>Thêm hầm ngục đánh quái; nông trại nuôi sức cho trận đánh</td><td>Rune Factory</td></tr>
<tr><td>Life sim xã hội</td><td>Điều khiển nhu cầu và cuộc đời một gia đình; người chơi tự kể chuyện</td><td>The Sims</td></tr>
<tr><td>Cộng đồng theo giờ thật</td><td>Đồng hồ trong game khớp đồng hồ thật; mỗi ngày chỉ có một ít việc mới</td><td>Animal Crossing: New Horizons</td></tr>
<tr><td>Chăm thú, sinh vật</td><td>Nhu cầu của một sinh vật giảm dần theo thời gian; chăm thì nó gắn bó</td><td>Tamagotchi, Nintendogs</td></tr>
<tr><td>Cozy nhẹ nhàng</td><td>Không thua, phiên ngắn, thường kể chuyện qua đồ vật</td><td>Unpacking, A Short Hike</td></tr>
<tr><td>Cozy chăm sóc người</td><td>Quản lý nhỏ phục vụ cảm xúc: chăm, lắng nghe, tiễn biệt</td><td>Spiritfarer, Coffee Talk</td></tr></table>

<h3>Vòng lặp cốt lõi: ba vòng lồng nhau</h3>
<ul>
<li><b>Vòng ngày:</b> thức dậy → việc thường ngày (tưới, cho ăn) → chọn hoạt động (khai thác, câu cá, gặp người) → bán, trang trí → đi ngủ.</li>
<li><b>Vòng mùa:</b> mỗi mùa có cây, cá, lễ hội riêng; hết mùa thì đổi kế hoạch. Stardew Valley dùng mùa 28 ngày.</li>
<li><b>Vòng dài:</b> nâng nhà, mở vùng mới, lên bậc quan hệ, khôi phục một nơi chung của cả làng.</li>
</ul>
<p>Cảm giác cốt lõi là <b>“hôm nay mình đã chăm chút được một chút”</b>: tiến triển nhỏ, đều, không bao giờ bị lấy lại.</p>

<h3>Luật 1: chia ngân sách thời gian của một ngày</h3>
<p>Một ngày trong game có giới hạn (đồng hồ chạy, thể lực cạn). Người thiết kế phải chia nó: <b>việc bắt buộc</b> (không làm thì mất) nên chiếm khoảng 15–25% ngày, phần còn lại dành cho việc tự chọn. Khi việc bắt buộc vượt quá nửa ngày, game đã thành việc nhà. Con số này phải được giữ suốt game: trang trại to ra thì phải có công cụ để việc bắt buộc không to theo.</p>

<h3>Luật 2: mục tiêu nhẹ áp lực nhưng có hướng</h3>
<ul>
<li><b>Không có màn thua</b>, nhưng luôn có vài mục tiêu tự chọn trên màn hình: bộ sưu tập (bảo tàng trong Animal Crossing), danh sách gói đồ cần góp, đơn đặt hàng của dân làng.</li>
<li><b>Hạn mềm</b>: lễ hội cuối mùa, mùa vụ sắp hết. Lỡ thì chờ năm sau, không mất gì đã có.</li>
<li><b>Mục tiêu nối mọi hoạt động:</b> một danh sách cần cá, cây, quặng, đồ nấu kéo người chơi thử mọi thứ thay vì chỉ cày một việc.</li>
</ul>

<h3>Luật 3: quan hệ có bậc và có nội dung mở khoá</h3>
<p>Mỗi người dân có điểm thân thiết chia thành bậc. Điểm đến từ trò chuyện và tặng quà; mỗi bậc mở một thứ: một cảnh ngắn, một công thức, một lời mời. Người dân phải có <b>lịch trình</b> (sáng ở chợ, chiều ở bến) và <b>sở thích riêng</b> để việc tìm và tặng quà là một trò nhỏ. Quan trọng nhất: nội dung mở ra phải cho thấy người dân thay đổi vì người chơi, không chỉ là con số tăng.</p>

<h3>Luật 4: chăm thú bằng gắn bó, không bằng sợ hãi</h3>
<p>Tamagotchi cho thú chết nếu bỏ bê; game cozy hiện đại thường chỉ để thú buồn hay xa cách một chút. Nguyên tắc: <b>thưởng sự chăm sóc rõ ràng, phạt sự bỏ bê nhẹ và hồi phục được</b>. Thú nhớ người chơi (chạy ra đón, có trò riêng) quan trọng hơn thanh chỉ số đầy.</p>

<h3>Luật 5: trang trí là thể hiện bản thân</h3>
<p>Nhà, vườn, đảo là nơi người chơi nói “mình là ai”. Vì vậy: kho chứa rộng, xoay và đặt dễ, dời đồ không mất gì, có catalogue để mua lại thứ đã có. Nếu game chấm điểm trang trí, điểm chỉ nên mở quà thêm, đừng phạt ai trang trí theo kiểu riêng.</p>

<h3>Chống “mệt vì việc vặt”</h3>
<ul>
<li><b>Tự động hoá dần:</b> bình tưới tự động trong Stardew Valley biến việc tưới tay thành việc sắp đặt.</li>
<li><b>Giới hạn mỗi ngày:</b> Animal Crossing chỉ cho vài hoá thạch, vài cục đá mỗi ngày; người chơi được phép dừng sau 20 phút mà không thấy thiệt.</li>
<li><b>Vắng mặt bị phạt mềm:</b> bỏ game lâu thì cỏ mọc, dân hỏi han, không ai chết, không mất đồ.</li>
<li><b>Không dùng phần thưởng chuỗi ngày bị xoá</b> khi lỡ một hôm: nó biến niềm vui thành nghĩa vụ.</li>
</ul>

<div class="case"><b>Mổ xẻ: Stardew Valley (Eric Barone, 2016)</b><p>Barone làm game gần như một mình trong khoảng bốn năm, lấy cảm hứng từ dòng Harvest Moon. Người chơi nhận lại trang trại cũ của ông, sống theo mùa 28 ngày, mỗi ngày bị giới hạn bởi đồng hồ và thể lực. Trục dài là Nhà Cộng Đồng: các “gói đồ” cần góp đủ loại cây, cá, quặng, đồ nấu, nên mỗi hoạt động trong game đều có lý do. Bình tưới tự động giảm việc tưới tay khi trang trại lớn lên. Dân làng có lịch trình, sở thích, và các cảnh riêng mở ra theo mức thân thiết. <b>Bài học nghề:</b> một mục tiêu dài nối mọi hoạt động, cộng với tự động hoá đúng lúc, giữ người chơi hàng trăm giờ mà không cần đe doạ.</p></div>

<div class="deep">
<h3>Vì sao người ta thấy dễ chịu: góc nhìn tâm lý</h3>
<p><b>Nơi hồi sức.</b> Thuyết hồi phục sự chú ý (Kaplan, 1995) cho rằng môi trường thiên nhiên, êm và cuốn hút nhẹ giúp đầu óc hồi lại sau khi căng thẳng. Đồng ruộng, mưa, tiếng chim trong game cozy làm đúng việc đó.</p>
<p><b>Ba nhu cầu gốc.</b> Thuyết tự quyết (Ryan, Rigby, Przybylski, 2006): tự chủ (chọn làm gì hôm nay), năng lực (vụ mùa tốt hơn), gắn kết (dân làng nhớ tên mình). Game cozy nuôi cả ba mà không cần thử thách gắt.</p>
<p><b>Gặp nhiều thì quý.</b> Hiệu ứng tiếp xúc (Zajonc, 1968): thấy một thứ nhiều lần làm ta thích nó hơn. Gặp cùng người dân mỗi sáng dần biến họ thành “người quen”. Horton và Wohl (1956) gọi mối gắn bó một chiều với nhân vật là quan hệ cận xã hội (parasocial).</p>
<p><b>Yêu thứ mình bày.</b> Hiệu ứng IKEA: căn nhà tự tay sắp xếp đáng giá hơn căn nhà có sẵn.</p>
<p><b>Thưởng bên ngoài làm nguội niềm vui bên trong.</b> Deci, Koestner và Ryan (1999) tổng hợp nhiều thí nghiệm: phần thưởng có điều kiện có thể làm giảm động lực tự thân. Chuỗi ngày bắt buộc biến việc chăm vườn thành chấm công.</p>
<p>Một nhóm tại Project Horseshoe (2017) mô tả cozy bằng ba ý: an toàn, mềm mại, nhu cầu được đáp ứng; một cách gọn để soát lời hứa của game.</p>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình</h3>
<ol>
<li><b>Viết lời hứa cảm xúc</b> trong một câu và danh sách thứ bị cấm (ví dụ: không có thứ gì chết vì bỏ bê).</li>
<li><b>Lập bảng ngân sách ngày</b> cho đầu game, giữa game, cuối game: giây cho việc bắt buộc, giây cho việc tự chọn.</li>
<li><b>Lập lịch mùa:</b> mỗi mùa có gì mới (cây, cá, lễ hội) và việc gì kết thúc.</li>
<li><b>Lập bảng quan hệ:</b> điểm mỗi hành động, số bậc, nội dung mở khoá, số ngày tới bậc cao nhất.</li>
<li><b>Thử phiên dài:</b> cho người thử chơi 10 ngày trong game, hỏi ngày nào thấy “phải làm” thay vì “muốn làm”.</li>
</ol>
<h3>Ví dụ làm mẫu: game giả định “Vườn Chè Sương Sớm”</h3>
<p>Người chơi về chăm một đồi chè trên núi. Một ngày trong game dài 12 phút thật (720 giây). Số minh hoạ:</p>
<table><tr><th>Giai đoạn</th><th>Việc bắt buộc</th><th>Giây</th><th>Tỉ lệ ngày</th></tr>
<tr><td>Đầu game</td><td>Tưới 30 luống × 3 giây + cho gà ăn 30 giây</td><td>120</td><td>≈ 16,7%</td></tr>
<tr><td>Giữa game, chưa tự động</td><td>Tưới 120 luống × 3 giây + gà 30 giây</td><td>390</td><td>≈ 54%</td></tr>
<tr><td>Giữa game, có ống tre dẫn nước</td><td>Gà 30 giây + đi kiểm tra 60 giây</td><td>90</td><td>12,5%</td></tr></table>
<p>Dòng giữa là lỗi: quá nửa ngày là việc vặt. Ống tre dẫn nước (mỗi ống phủ 8 luống, 120 luống cần 15 ống) mở ra ngay khi đồi chè vượt 60 luống. <b>Quan hệ:</b> 5 bậc, mỗi bậc 100 điểm (500 điểm tổng). Trò chuyện 10 điểm mỗi ngày, quà thích 40, mỗi ngày tối đa một quà. Nói chuyện và tặng quà thích mỗi ngày: 50 điểm, 10 ngày tới bậc 5. Chỉ trò chuyện: 50 ngày, gần hai mùa. Mỗi bậc mở một cảnh ngắn; bậc 3 mở công thức chè ướp hoa.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Việc bắt buộc phình theo quy mô, không có tự động hoá.</li>
<li>Hình phạt cứng (cây chết hết sau một ngày quên, thú bỏ đi) phá lời hứa an toàn.</li>
<li>Người dân chỉ là máy nhận quà: tặng quà xong không có gì thay đổi.</li>
<li>Chuỗi đăng nhập bị xoá khi lỡ một hôm.</li>
<li>Không có mục tiêu nào trên màn hình: người chơi lạc, “cozy” thành “trống”.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Một câu lời hứa cảm xúc và danh sách thứ bị cấm</li><li>Việc bắt buộc ≤ khoảng 25% ngày ở mọi giai đoạn</li><li>Lịch mùa có thứ mới và thứ kết thúc</li><li>Bảng quan hệ tính được số ngày tới bậc cao nhất</li><li>Bỏ bê chỉ bị phạt nhẹ và hồi phục được</li><li>Trang trí dời được, không mất gì</li></ul>
</div>`,
    takeaways: [
      "Cozy là lời hứa cảm xúc: an toàn, không vội, việc mình làm có ý nghĩa",
      "Ba vòng lồng nhau: ngày, mùa, dài; việc bắt buộc giữ ở khoảng 15–25% ngày suốt game",
      "Quan hệ có bậc, có lịch trình và sở thích, mỗi bậc mở nội dung cho thấy người dân thay đổi",
      "Chống việc vặt bằng tự động hoá dần, giới hạn mỗi ngày và hình phạt mềm, hồi phục được"
    ],
    exercise: "Thiết kế lõi cho một game cozy của bạn: một câu lời hứa cảm xúc, bảng ngân sách ngày ở đầu và giữa game, công cụ tự động hoá, bảng quan hệ (điểm, bậc, nội dung mở khoá, số ngày tới bậc cao nhất) và luật khi người chơi vắng mặt.",
    quiz: [
      { q: "Trong game cozy, việc bắt buộc mỗi ngày nên chiếm khoảng bao nhiêu?", o: ["Khoảng 15–25% thời gian một ngày", "Khoảng 60–70% thời gian một ngày", "Gần như toàn bộ thời gian một ngày", "Không có việc gì phải làm hằng ngày"], a: 0, e: "Việc bắt buộc tạo nhịp nhưng phải để phần lớn ngày cho việc tự chọn. Quá nửa ngày là thành việc nhà." },
      { q: "Mỗi bậc 100 điểm, có 5 bậc. Trò chuyện 10, quà thích 40, mỗi ngày một quà. Làm cả hai mỗi ngày thì mấy ngày tới bậc 5?", o: ["5 ngày", "50 ngày", "25 ngày", "10 ngày"], a: 3, e: "500 ÷ (10 + 40) = 10 ngày. Chỉ trò chuyện thì 500 ÷ 10 = 50 ngày." },
      { q: "Hình phạt khi bỏ bê nào hợp với lời hứa cozy nhất?", o: ["Thú cưng bỏ đi vĩnh viễn khỏi nhà", "Mất toàn bộ cây trồng và hạt giống", "Cỏ mọc, dân làng hỏi han, sửa được", "Xoá luôn bản lưu sau một tuần vắng"], a: 2, e: "Phạt sự bỏ bê nhẹ và hồi phục được; không ai chết, không mất đồ đã có." },
      { q: "Vì sao chuỗi thưởng đăng nhập bị xoá khi lỡ một ngày lại hại game cozy?", o: ["Vì nó làm game tốn bộ nhớ hơn", "Vì biến niềm vui thành nghĩa vụ", "Vì người chơi sẽ được quá nhiều quà", "Vì nó làm mùa vụ trôi nhanh hơn"], a: 1, e: "Thưởng có điều kiện có thể làm nguội động lực tự thân (Deci và cộng sự, 1999); sợ mất chuỗi biến chăm vườn thành chấm công." },
      { q: "Trang trại lớn gấp bốn, việc tưới tay cũng tăng gấp bốn. Nên sửa gì?", o: ["Giảm giá mọi hạt giống trong cửa hàng", "Thêm công cụ tự động hoá việc tưới", "Kéo dài một ngày trong game gấp bốn", "Cho cây trồng lớn nhanh gấp đôi"], a: 1, e: "Quy mô tăng thì công sức bắt buộc không nên tăng theo; tự động hoá biến việc lặp lại thành việc sắp đặt." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g20 = {
    ex: { title: "Lõi “Vườn Chè Sương Sớm” trên một trang", html: `
<p><b>Lời hứa:</b> sáng sương trên đồi chè, không vội, không có gì chết vì bỏ bê.</p>
<p><b>Ngân sách ngày (720 giây):</b> đầu game 120 giây việc bắt buộc (≈ 16,7%); giữa game có ống tre dẫn nước còn 90 giây (12,5%).</p>
<p><b>Tự động hoá:</b> ống tre phủ 8 luống, mở khi đồi vượt 60 luống; 120 luống cần 15 ống.</p>
<p><b>Quan hệ:</b> 5 bậc × 100 điểm; trò chuyện 10, quà thích 40, một quà mỗi ngày → 10 ngày nếu chăm, 50 ngày nếu chỉ trò chuyện. Bậc 3 mở công thức chè ướp hoa.</p>
<p><b>Vắng mặt:</b> chè mọc um, gà gầy một chút, cô bán hàng hỏi “dạo này đi đâu thế”; không mất gì.</p>` },
    steps: [
      "Viết lời hứa cảm xúc trong một câu và danh sách thứ bị cấm",
      "Lập ngân sách ngày cho đầu game và giữa game, tính tỉ lệ việc bắt buộc",
      "Chọn công cụ tự động hoá và mốc mở nó",
      "Lập bảng quan hệ: điểm mỗi hành động, số bậc, nội dung mở khoá, số ngày tới bậc cao nhất",
      "Viết luật khi người chơi vắng mặt"
    ],
    fields: [
      ["Lời hứa cảm xúc và thứ bị cấm", "Ví dụ: không vội, không có gì chết vì bỏ bê", 2],
      ["Ngân sách ngày ở đầu và giữa game", "Ví dụ: ngày 720 giây; việc bắt buộc 120 giây (16,7%) → 90 giây (12,5%)", 4],
      ["Bảng quan hệ và số ngày tới bậc cao nhất", "Ví dụ: 5 bậc × 100; trò chuyện 10, quà 40 → 10 ngày", 4],
      ["Tự động hoá và luật vắng mặt", "Công cụ gì, mở lúc nào; vắng lâu thì chuyện gì xảy ra", 3]
    ],
    check: [
      "Việc bắt buộc ≤ khoảng 25% ngày ở mọi giai đoạn",
      "Có công cụ tự động hoá trước khi quy mô làm việc vặt phình to",
      "Mỗi bậc quan hệ mở nội dung, không chỉ tăng số",
      "Vắng mặt chỉ bị phạt nhẹ và hồi phục được"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g20 = {
    ctx: "Bản nháp một game nông trại cozy: một ngày dài 10 phút thật (600 giây). Giữa game người chơi có 80 ô ruộng, tưới tay mỗi ô 4 giây, và không có công cụ tưới tự động. Cây không được tưới một ngày là chết. Con chó bỏ đi nếu hai ngày không được cho ăn. Có thưởng đăng nhập theo chuỗi, lỡ một ngày thì về 0. Nhà được chấm điểm trang trí; điểm thấp thì dân làng chuyển đi.",
    qs: [
      { q: "Tưới 80 ô × 4 giây chiếm bao nhiêu phần trăm một ngày 600 giây?", o: ["Khoảng 13% một ngày", "Khoảng 27% một ngày", "Khoảng 53% một ngày", "Khoảng 80% một ngày"], a: 2, e: "80 × 4 = 320 giây; 320 ÷ 600 ≈ 53%. Quá nửa ngày là việc vặt, chưa tính việc bắt buộc khác." },
      { q: "Cách sửa việc tưới nào giữ được nhịp ngày tốt nhất?", o: ["Bỏ luôn việc tưới ra khỏi game", "Thêm công cụ tưới tự động dần", "Kéo dài một ngày lên 30 phút", "Cho mưa mỗi ngày trong năm"], a: 1, e: "Tưới tay đầu game tạo nhịp; khi quy mô tăng, công cụ tự động hoá giữ việc bắt buộc ở mức khoảng 15–25%." },
      { q: "“Cây chết sau một ngày quên tưới” vi phạm điều gì?", o: ["Lời hứa an toàn, phạt quá nặng", "Luật chia mùa vụ theo lịch năm", "Luật quan hệ có bậc với dân làng", "Luật giới hạn việc mỗi ngày"], a: 0, e: "Phạt bỏ bê nên nhẹ và hồi phục được, ví dụ cây héo, ngừng lớn một ngày, tưới lại thì hồi." },
      { q: "Nên đổi luật “chó bỏ đi sau hai ngày đói” thế nào?", o: ["Giữ nguyên để người chơi có trách nhiệm", "Cho chó chết để người chơi thấy bài học", "Bỏ nhu cầu ăn, chó luôn vui vẻ mãi", "Chó buồn, lủi thủi, cho ăn là vui lại"], a: 3, e: "Thưởng chăm sóc rõ, phạt bỏ bê nhẹ: thú buồn rồi hồi phục giữ được gắn bó mà không gây sợ hãi." },
      { q: "Chuỗi đăng nhập về 0 khi lỡ một ngày gây hại vì sao?", o: ["Vì làm tốn thêm dung lượng bản lưu", "Vì người chơi được quá nhiều quà", "Vì biến niềm vui thành nghĩa vụ", "Vì làm lịch mùa trôi lệch đi"], a: 2, e: "Thưởng có điều kiện kèm sợ mất làm nguội động lực tự thân; nên đổi thành quà nhỏ mỗi lần ghé, không bị xoá." },
      { q: "Chấm điểm trang trí khiến dân chuyển đi nên sửa ra sao?", o: ["Bỏ hẳn tính năng trang trí nhà", "Điểm chỉ mở quà thêm, không phạt", "Bắt buộc theo một kiểu chuẩn duy nhất", "Tăng số dân chuyển đi để căng hơn"], a: 1, e: "Trang trí là thể hiện bản thân; điểm có thể thưởng thêm nhưng không nên phạt ai trang trí theo kiểu riêng." }
    ]
  };

  G.references = G.references || {};
  G.references.g20 = {
    play: ["Stardew Valley (mùa 28 ngày, Nhà Cộng Đồng, bình tưới tự động)", "Animal Crossing: New Horizons (đồng hồ thật, giới hạn mỗi ngày, bảo tàng)", "The Sims 4 (nhu cầu và cuộc đời nhân vật)", "Spiritfarer (chăm sóc và tiễn biệt)", "Unpacking (kể chuyện qua đồ vật)", "Rune Factory 4 Special (nông trại kèm hầm ngục)"],
    read: ["Coziness in Games – báo cáo nhóm Project Horseshoe 2017 (an toàn, mềm mại, nhu cầu được đáp ứng)", "The Gamer's Brain – Celia Hodent (động lực và trải nghiệm người chơi)", "The Art of Game Design – Jesse Schell (lăng kính về trải nghiệm)", "Designing Games – Tynan Sylvester (cảm xúc từ hệ thống)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      kaplan95: { t: "The restorative benefits of nature: Toward an integrative framework (Journal of Environmental Psychology)", by: "Stephen Kaplan", y: 1995 },
      zajonc68: { t: "Attitudinal effects of mere exposure (Journal of Personality and Social Psychology)", by: "Robert Zajonc", y: 1968 },
      hortonWohl56: { t: "Mass communication and para-social interaction (Psychiatry)", by: "Donald Horton, R. Richard Wohl", y: 1956 },
      horseshoe17: { t: "Coziness in Games: An Exploration of Safety, Softness and Satisfied Needs (báo cáo Project Horseshoe)", by: "Nhóm Project Horseshoe 2017", y: 2017 }
    });
    I.g20 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.kaplan95, S.sdtGames, S.zajonc68, S.hortonWohl56, S.ikea, S.deci99, S.horseshoe17, S.hodent, S.schell].filter(Boolean),
      note: "Độ dài ngày, số luống, số điểm thân thiết của “Vườn Chè Sương Sớm” là số minh hoạ (đã tính lại). Mức 15–25% việc bắt buộc là gợi ý thực hành, không phải chuẩn công bố."
    };
  }
})();
