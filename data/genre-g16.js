// Bài thể loại g16: Lén lút (stealth).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g16")) return;

  G.genres.push({
    id: "g16", lane: "genre", tier: 3, time: "50 phút",
    title: "Lén lút (stealth)",
    summary: "Game lén lút vui vì người chơi biết rõ lính đang biết gì. Bài này mổ xẻ các ngách lén lút, cách lính nhìn và nghe, các mức báo động, ánh sáng và bóng tối, đường tuần tra đọc được, thất bại có đường lui và bộ đồ nghề của người chơi.",
    goals: [
      "Phân biệt được lén lút thuần, lén lút hành động, immersive sim và lén lút xã hội",
      "Đặt số cho tầm nhìn, vùng tiếng động và thanh phát hiện, tính được thời gian bị lộ",
      "Thiết kế đường tuần tra người chơi quan sát và đoán được từ một chỗ nấp",
      "Làm cho việc bị phát hiện thành một tình huống mới chứ không phải màn hình thua"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Game lén lút (stealth) là game mà cách chơi tốt nhất thường là <b>không bị nhìn thấy</b>. Cùng một ý đó, mỗi ngách đặt luật khác nhau cho chuyện bị lộ:</p>
<table><tr><th>Ngách</th><th>Khác ở đâu</th><th>Game tham chiếu</th></tr>
<tr><td>Lén lút thuần</td><td>Đánh trực diện rất yếu; bị lộ gần như là phải chạy trốn hoặc chơi lại</td><td>Thief, Mark of the Ninja</td></tr>
<tr><td>Lén lút hành động</td><td>Lộ thì vẫn đánh được; lén lút là cách chơi khéo hơn, không bắt buộc</td><td>Metal Gear Solid, Splinter Cell</td></tr>
<tr><td>Immersive sim</td><td>Nhiều hệ thống chồng lên nhau, mỗi tình huống có nhiều cách giải; lén lút chỉ là một lối</td><td>Deus Ex, Dishonored</td></tr>
<tr><td>Lén lút xã hội</td><td>Trốn giữa đám đông và cải trang: nguy hiểm là “đứng sai chỗ, sai vai” chứ không phải đứng chỗ sáng</td><td>Hitman, Assassin's Creed</td></tr>
<tr><td>Lén lút kinh dị</td><td>Không đánh lại được, trốn là cách duy nhất để sống (xem bài Kinh dị)</td><td>Alien: Isolation, Outlast</td></tr>
<tr><td>Lén lút chiến thuật nhìn từ trên</td><td>Điều khiển cả nhóm, nhìn thấy hình nón tầm nhìn của lính, lên kế hoạch như giải đố</td><td>Commandos, Shadow Tactics</td></tr>
<tr><td>Phi vụ đột nhập theo nhóm</td><td>Chơi chung nhiều người, mỗi người một vai, lộ thì kế hoạch đổ dây chuyền</td><td>Monaco, Payday 2</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<ol>
<li><b>Quan sát</b> từ một chỗ an toàn: lính đi đâu, nhìn hướng nào, chỗ nào tối.</li>
<li><b>Lên kế hoạch:</b> chọn đường, chọn công cụ, chọn thời điểm.</li>
<li><b>Thực hiện:</b> đi qua, đánh lạc hướng, hạ gục hoặc né.</li>
<li><b>Ứng biến khi kế hoạch hỏng:</b> trốn, chạy, đánh, rồi quay về bước 1 ở chỗ nấp mới.</li>
</ol>
<p>Người chơi thấy giỏi nhất ở bước 4: kế hoạch hỏng mà vẫn thoát được. Vì vậy thất bại phải để lại đường lui.</p>

<h3>Năm luật làm nên game lén lút</h3>
<p><b>1. Người chơi phải đọc được lính đang biết gì.</b> Lính có ít nhất 3–4 mức báo động và mỗi mức có dấu hiệu riêng (tiếng nói, dáng đi, biểu tượng trên đầu). Metal Gear Solid 2 và 3 có các mức như Báo động, Lẩn trốn, Cảnh giác: lính lần lượt đuổi, đi lục soát rồi tuần tra dày hơn một lúc.</p>
<table><tr><th>Mức</th><th>Lính làm gì</th><th>Lối ra</th></tr>
<tr><td>Bình thường</td><td>Đi tuần đúng lộ trình</td><td>-</td></tr>
<tr><td>Nghi ngờ</td><td>Dừng, quay lại nhìn, đi tới chỗ vừa thấy động</td><td>Không thấy gì thêm thì về như cũ</td></tr>
<tr><td>Truy lùng</td><td>Gọi đồng đội, chạy tới chỗ cuối cùng thấy người chơi</td><td>Mất dấu thì chuyển sang lục soát</td></tr>
<tr><td>Cảnh giác</td><td>Đi tuần rộng hơn, thêm lính một lúc</td><td>Hết giờ thì giảm dần về bình thường</td></tr></table>
<p><b>2. Bị nhìn thấy là một quá trình, không phải công tắc.</b> Lính nhìn trong một hình nón (vision cone), thường 60–90 độ. Trong hình nón, <b>thanh phát hiện</b> đầy dần, nhanh hay chậm tuỳ khoảng cách, ánh sáng và tư thế. Ra khỏi tầm nhìn thì thanh tụt dần (decay). Luật quen thuộc: ở giữa tầm nhìn, chỗ sáng, người chơi vẫn có ít nhất khoảng 0,5 giây để phản ứng, trừ khi đứng sát mặt lính.</p>
<p><b>3. Ánh sáng và tiếng động phải nhất quán.</b> Bóng tối làm thanh phát hiện đầy chậm hẳn lại (Thief có viên ngọc sáng, Splinter Cell có đồng hồ đo ánh sáng). Mỗi bước đi phát ra một vùng tiếng động: chạy to, đi thường vừa, cúi người nhỏ, sàn kim loại to hơn sàn cỏ. Cùng một hành động trên cùng một mặt sàn phải luôn kêu to như nhau.</p>
<p><b>4. Tuần tra phải đọc được.</b> Đường tuần tra là một vòng lặp lại, dài khoảng 30–60 giây, có chỗ dừng và có <b>khoảng trống</b> đủ cho người chơi đi qua. Phải có ít nhất một chỗ nấp từ đó nhìn trọn vòng tuần. Theo nghiên cứu về trí nhớ ngắn hạn, người ta chỉ giữ được khoảng 4 thứ cùng lúc (Cowan, 2001), nên một cảnh không nên bắt người chơi theo dõi quá 3–4 lính một lúc.</p>
<p><b>5. Đồ nghề mở ra lựa chọn, có giới hạn.</b> Bốn nhóm công cụ quen thuộc: <b>đánh lạc hướng</b> (ném đá, tiếng động giả), <b>đổi ánh sáng</b> (tắt đèn, bắn đèn), <b>di chuyển</b> (leo, lướt, dịch chuyển ngắn), <b>vô hiệu hoá</b> (đánh ngất, giết, giấu xác). Mỗi công cụ có hạn: số lượng, thời gian hồi, hoặc để lại dấu vết (xác bị tìm thấy làm cả khu chuyển sang Cảnh giác).</p>

<h3>Mổ xẻ: Mark of the Ninja (Klei, 2012)</h3>
<p>Game lén lút 2D nhìn ngang. Thay vì giấu thông tin trong một con số nhỏ ở góc màn hình, game <b>vẽ thông tin ra ngay trong thế giới</b>: mỗi tiếng động hiện thành một vòng tròn lan ra, ai đứng trong vòng thì nghe thấy; nhân vật đứng trong bóng tối được vẽ tối màu, bước ra chỗ sáng thì hiện đủ màu; những gì nằm ngoài tầm nhìn của nhân vật bị tối đi. Khi ngắm ném đồ, thời gian dừng lại để người chơi tính toán. <b>Bài học nghề:</b> game lén lút công bằng khi người chơi nhìn thấy đúng thứ lính dùng để phát hiện họ. Khi người chơi bị lộ, họ biết ngay vì sao.</p>

<div class="deep">
<h3>Vì sao người chơi mê nín thở: góc nhìn tâm lý</h3>
<p><b>Chỗ nấp là chỗ dễ chịu nhất.</b> Thuyết “nhìn được mà không bị nhìn” (prospect–refuge) của Jay Appleton (1975) cho rằng con người thích những nơi vừa nhìn ra xa được vừa có chỗ che chắn. Bụi cây, mái nhà, góc tối nhìn ra sân lính tuần là đúng loại nơi đó: người chơi thấy an toàn và thấy mình nắm quyền.</p>
<p><b>Căng thẳng vì chờ đợi.</b> Không chắc chuyện gì sắp xảy ra làm nỗi lo tăng lên (Grupe &amp; Nitschke, 2013). Đứng sau lưng lính, thanh phát hiện nhích lên một nửa rồi tụt xuống: đó là căng thẳng kéo dài chứ không phải giật mình một lần.</p>
<p><b>Nhẹ nhõm thành sung sướng.</b> Theo thuyết chuyển kích thích (Zillmann, 1971), cơ thể vẫn còn hưng phấn sau lúc căng thẳng, và cảm giác ngay sau đó (thoát được) được khuếch đại lên. Vì thế lách qua sát nút vui hơn đi qua chỗ không ai canh.</p>
<p><b>Tự chọn và thấy mình giỏi.</b> Thuyết tự quyết (Ryan, Rigby, Przybylski, 2006) cho rằng game cuốn khi cho người chơi cảm giác tự chủ và năng lực. Lén lút cho cả hai: tự chọn đường, rồi thấy kế hoạch của chính mình chạy trơn tru.</p>
<h3>Đánh đổi</h3>
<ul>
<li><b>Hiện rõ hay giấu bớt:</b> hiện hình nón tầm nhìn làm game dễ đọc nhưng giống giải đố; giấu đi thì căng hơn nhưng dễ thấy bất công.</li>
<li><b>Lính thông minh hay lính đoán được:</b> lính quá khôn thì người chơi không lập kế hoạch được; lính quá ngốc thì không còn căng thẳng.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: làm một khu lén lút</h3>
<ol>
<li><b>Viết bảng luật phát hiện</b> trước khi dựng màn: góc nhìn, tầm nhìn, tốc độ đầy và tụt, hệ số ánh sáng và tư thế, vùng tiếng động.</li>
<li><b>Làm phòng thử</b>: một lính, một đèn, vài chỗ nấp; chỉnh tới khi người thử nói được vì sao mình bị lộ.</li>
<li><b>Vẽ sơ đồ khu</b>: ít nhất 3 lối đi (lối tối, lối trên cao, lối có rủi ro nhưng nhanh), chỗ quan sát đầu khu, chỗ thoát khi bị lộ.</li>
<li><b>Đặt tuần tra</b> và đo khoảng trống bằng đồng hồ.</li>
<li><b>Thử và ghi:</b> chỗ bị lộ nhiều nhất, số lần chơi lại, người chơi có nói được lính đang ở mức nào không.</li>
</ol>
<h3>Ví dụ làm mẫu: khu “Bến Chợ Đêm” trong game giả định “Đèn Lồng Tắt”</h3>
<p>Game giả định: người chơi là một tay trộm đêm trong một thị trấn bến sông treo đầy đèn lồng. Lính nhìn trong hình nón 80 độ, xa tới 12 m. Thanh phát hiện từ 0 tới 100, tốc độ gốc 50 điểm mỗi giây; tới 40 thì lính Nghi ngờ, tới 100 thì Truy lùng. Ra khỏi tầm nhìn, thanh tụt 20 điểm mỗi giây.</p>
<table><tr><th>Tình huống</th><th>Hệ số</th><th>Tốc độ</th><th>Tới Nghi ngờ (40)</th><th>Tới Truy lùng (100)</th></tr>
<tr><td>Đứng, chỗ sáng, cách 3 m</td><td>gần ×2</td><td>100/giây</td><td>0,4 giây</td><td>1 giây</td></tr>
<tr><td>Đứng, chỗ sáng, cách 6 m</td><td>×1</td><td>50/giây</td><td>0,8 giây</td><td>2 giây</td></tr>
<tr><td>Cúi, bóng tối, cách 6 m</td><td>×1 × 0,3 × 0,7</td><td>10,5/giây</td><td>≈ 3,8 giây</td><td>≈ 9,5 giây</td></tr></table>
<p>Hệ số khoảng cách: dưới 4 m nhân 2, từ 4 tới 8 m nhân 1, từ 8 tới 12 m nhân 0,5; bóng tối nhân 0,3; cúi người nhân 0,7. Tiếng động: chạy 8 m, đi thường 3 m, cúi 1 m; viên sỏi ném rơi xuống kêu trong bán kính 6 m quanh chỗ rơi. Thanh đang ở 60 mà người chơi lủi vào bóng tối ngoài tầm nhìn thì sau 3 giây tụt về 0.</p>
<p>Tuần tra: lính A đi vòng 40 giây qua 3 điểm, dừng 4 giây ở mỗi điểm; khoảng trống ở cầu gỗ dài 9 giây, đi thường qua cầu mất 6 giây, cúi mất 10 giây. Vậy cúi qua cầu là <b>không kịp</b>: người chơi phải chọn đi thường (kêu 3 m, lính đứng cách 5 m nên không nghe) hoặc ném sỏi kéo lính đi chỗ khác. Bị lộ thì có hai lối thoát: nhảy xuống sông, hoặc chui gầm sạp hàng; lính lục soát 30 giây rồi Cảnh giác thêm 60 giây.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Bị lộ là thua ngay, không có cách gỡ: người chơi tải lại liên tục thay vì ứng biến.</li>
<li>Lính phát hiện qua tường hoặc từ ngoài hình nón mà không có tiếng động nào giải thích.</li>
<li>Đường tuần tra ngẫu nhiên: người chơi không lên kế hoạch được.</li>
<li>Không có chỗ quan sát an toàn ở đầu khu.</li>
<li>Một công cụ giải được mọi tình huống (ví dụ dịch chuyển không giới hạn), các công cụ khác thành thừa.</li>
<li>Lính quên quá nhanh: vừa bị thấy, 2 giây sau đã đi tuần như chưa có gì.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có bảng luật phát hiện với số cụ thể</li><li>Mỗi mức báo động có dấu hiệu nhìn và nghe riêng</li><li>Ở giữa tầm nhìn, chỗ sáng, vẫn có ít nhất khoảng 0,5 giây để phản ứng</li><li>Mỗi khu có chỗ quan sát và ít nhất 3 lối đi</li><li>Vòng tuần tra lặp lại, có khoảng trống đo bằng giây</li><li>Bị lộ có ít nhất 2 cách thoát</li><li>Mỗi công cụ có giới hạn hoặc để lại dấu vết</li></ul>
</div>`,
    takeaways: [
      "Vòng lặp: quan sát, lên kế hoạch, thực hiện, ứng biến khi lộ; bước ứng biến là chỗ người chơi thấy mình giỏi",
      "Bị phát hiện là một thanh đầy dần theo khoảng cách, ánh sáng, tư thế, có tụt dần, không phải công tắc bật tắt",
      "Người chơi phải đọc được lính đang biết gì và đoán được đường tuần tra",
      "Bị lộ mở ra tình huống mới có đường thoát; đồ nghề mở lựa chọn nhưng có giới hạn"
    ],
    exercise: "Thiết kế một khu lén lút cho game của bạn: bảng luật phát hiện (góc nhìn, tầm nhìn, tốc độ đầy và tụt, hệ số ánh sáng và tư thế), các mức báo động, sơ đồ có 3 lối đi và chỗ quan sát, một vòng tuần tra có khoảng trống tính bằng giây, và 2 cách thoát khi bị lộ.",
    quiz: [
      { q: "Điểm khác cốt lõi của lén lút xã hội so với lén lút thuần là gì?", o: ["Không có lính canh nào trong cả màn chơi", "Nguy hiểm là đứng sai chỗ, sai vai trong đám đông", "Người chơi luôn phải đi trong bóng tối mới an toàn", "Bị phát hiện thì luôn luôn phải chơi lại từ đầu"], a: 1, e: "Lén lút xã hội (Hitman, Assassin's Creed) dùng đám đông và cải trang; thứ làm lộ là hành vi lạc chỗ, không phải ánh sáng." },
      { q: "Tốc độ gốc 50/giây, cúi người (×0,7) trong bóng tối (×0,3) cách 6 m (×1). Bao lâu thì lính Truy lùng (100)?", o: ["Khoảng 2 giây", "Khoảng 3,8 giây", "Khoảng 9,5 giây", "Khoảng 14 giây"], a: 2, e: "50 × 1 × 0,3 × 0,7 = 10,5 điểm mỗi giây; 100 ÷ 10,5 ≈ 9,5 giây." },
      { q: "Vì sao không nên để lính đi tuần hoàn toàn ngẫu nhiên?", o: ["Người chơi không quan sát rồi lên kế hoạch được", "Máy tính sẽ phải tính toán nặng hơn nhiều lần", "Lính ngẫu nhiên luôn luôn dễ hơn lính đi theo vòng", "Lính sẽ đi lạc ra ngoài bản đồ của màn chơi"], a: 0, e: "Vòng lặp lén lút bắt đầu bằng quan sát và lên kế hoạch; tuần tra lặp lại, đo được khoảng trống mới cho người chơi làm việc đó." },
      { q: "Cách nào giữ được căng thẳng mà vẫn công bằng khi người chơi bị lộ?", o: ["Hiện màn hình thua và tải lại ngay lập tức", "Cho lính bắn trúng chắc chắn từ mọi khoảng cách", "Xoá hết công cụ người chơi đang có trong túi", "Lính truy lùng, có chỗ trốn, báo động tụt dần"], a: 3, e: "Bị lộ nên mở ra tình huống mới: chạy, trốn, đánh. Lính lục soát rồi Cảnh giác một lúc, sau đó về bình thường." },
      { q: "Vì sao một cảnh không nên bắt người chơi theo dõi quá 3–4 lính một lúc?", o: ["Vì máy chơi game không vẽ nổi nhiều lính", "Vì trí nhớ ngắn hạn chỉ giữ khoảng 4 thứ", "Vì lính càng nhiều càng dễ đi lạc khỏi vòng", "Vì người chơi luôn muốn hạ hết mọi tên lính"], a: 1, e: "Theo Cowan (2001), trí nhớ ngắn hạn giữ khoảng 4 thứ cùng lúc; quá mức đó người chơi không lập kế hoạch được mà chỉ đoán mò." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g16 = {
    ex: { title: "Khu “Bến Chợ Đêm” của “Đèn Lồng Tắt” trên một trang", html: `
<p><b>Luật phát hiện:</b> hình nón 80 độ, xa 12 m; thanh 0–100, gốc 50/giây, tụt 20/giây; Nghi ngờ ở 40, Truy lùng ở 100. Gần dưới 4 m ×2, 8–12 m ×0,5; bóng tối ×0,3; cúi ×0,7.</p>
<p><b>Tiếng động:</b> chạy 8 m, đi 3 m, cúi 1 m, sỏi rơi 6 m.</p>
<p><b>Sơ đồ:</b> mái chòi đầu bến (chỗ quan sát) → ba lối: gầm cầu tối (chậm, an toàn) · mái sạp hàng (nhanh, phải nhảy, kêu 3 m) · cầu gỗ giữa chợ (khoảng trống 9 giây).</p>
<p><b>Tuần tra:</b> lính A vòng 40 giây, 3 điểm, dừng 4 giây mỗi điểm. Đi thường qua cầu 6 giây, cúi 10 giây.</p>
<p><b>Khi bị lộ:</b> nhảy sông hoặc chui gầm sạp; lính lục soát 30 giây, Cảnh giác 60 giây rồi về bình thường.</p>` },
    steps: [
      "Viết bảng luật phát hiện: góc nhìn, tầm nhìn, tốc độ đầy và tụt, hệ số ánh sáng, khoảng cách, tư thế",
      "Liệt kê các mức báo động, lính làm gì ở mỗi mức và dấu hiệu người chơi thấy",
      "Vẽ sơ đồ khu có chỗ quan sát và ít nhất 3 lối đi",
      "Đặt một vòng tuần tra và tính khoảng trống bằng giây",
      "Viết 2 cách thoát khi bị lộ và thời gian lính quên"
    ],
    fields: [
      ["Bảng luật phát hiện và tiếng động", "Ví dụ: hình nón 80 độ, 12 m; gốc 50/giây, tụt 20/giây; bóng tối ×0,3; chạy kêu 8 m", 4],
      ["Các mức báo động và dấu hiệu", "Ví dụ: Nghi ngờ: dừng, quay đầu, dấu hỏi vàng; Truy lùng: hét gọi, chạy tới chỗ cuối thấy", 4],
      ["Sơ đồ khu, 3 lối đi và vòng tuần tra", "Ví dụ: chòi quan sát → gầm cầu / mái sạp / cầu gỗ; lính A vòng 40 giây, trống 9 giây", 5],
      ["Khi bị lộ: cách thoát và lính quên ra sao", "Ví dụ: nhảy sông, gầm sạp; lục soát 30 giây, Cảnh giác 60 giây", 3]
    ],
    check: [
      "Có số cụ thể cho tầm nhìn, tốc độ đầy và tụt",
      "Mỗi mức báo động có dấu hiệu riêng",
      "Có chỗ quan sát an toàn và ít nhất 3 lối đi",
      "Khoảng trống tuần tra đủ cho ít nhất một cách đi qua",
      "Bị lộ có ít nhất 2 cách thoát"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g16 = {
    ctx: "Bản nháp màn đầu của một game lén lút: lính nhìn thấy người chơi là báo động toàn khu và hiện màn hình thua ngay. Lính đi tuần theo hướng ngẫu nhiên. Không có thanh phát hiện, cũng không có dấu hiệu nào cho biết lính đang nghi ngờ. Cả khu là một sân sáng đèn, chỉ có một lối đi duy nhất, và cảnh đầu có 7 lính cùng lúc. Công cụ duy nhất là dịch chuyển ngắn, dùng không giới hạn.",
    qs: [
      { q: "Vấn đề lớn nhất của luật “nhìn thấy là thua ngay” là gì?", o: ["Người chơi tải lại liên tục, không ứng biến", "Game trở nên quá dễ cho người mới chơi lần đầu", "Lính trở nên quá ngốc và quá dễ đoán trước", "Màn chơi sẽ ngắn hơn hẳn so với dự định"], a: 0, e: "Bước ứng biến khi kế hoạch hỏng là phần vui nhất. Thua ngay thì bước đó biến mất." },
      { q: "Nên thay “nhìn thấy là thua” bằng gì?", o: ["Thêm nhiều mạng hơn cho người chơi", "Cho lính nhìn kém đi hẳn về mọi mặt", "Thanh phát hiện và các mức báo động", "Bỏ hẳn lính canh ra khỏi màn đầu"], a: 2, e: "Thanh đầy dần theo khoảng cách, ánh sáng, tư thế; các mức Nghi ngờ, Truy lùng, Cảnh giác có dấu hiệu riêng và có lối ra." },
      { q: "Với thanh 100 và tốc độ 50/giây khi đứng chỗ sáng cách 6 m, người chơi có bao lâu trước khi bị Truy lùng?", o: ["0,5 giây", "1 giây", "5 giây", "2 giây"], a: 3, e: "100 ÷ 50 = 2 giây; tới mức Nghi ngờ (40) chỉ mất 0,8 giây." },
      { q: "Sửa đường tuần tra ngẫu nhiên thế nào?", o: ["Cho lính đứng im một chỗ suốt cả màn", "Vòng lặp 30–60 giây có chỗ dừng", "Cho lính chạy thật nhanh để thêm căng", "Đổi đường đi mỗi lần người chơi chết"], a: 1, e: "Vòng lặp đều, có chỗ dừng và khoảng trống đo được, nhìn trọn từ một chỗ nấp, thì người chơi mới lên kế hoạch được." },
      { q: "7 lính cùng lúc trong cảnh đầu nên xử lý ra sao?", o: ["Giữ nguyên để người chơi thấy thử thách", "Thêm lính để khu trông đông vui hơn", "Giảm còn 2–3 lính, thêm dần về sau", "Cho tất cả lính đi chung một đường"], a: 2, e: "Trí nhớ ngắn hạn giữ khoảng 4 thứ; cảnh đầu nên dạy luật với ít lính, sau đó mới tăng dần." },
      { q: "Dịch chuyển ngắn không giới hạn gây ra vấn đề gì?", o: ["Một công cụ giải hết, lối đi thành vô nghĩa", "Người chơi sẽ quên mất cách điều khiển nhân vật", "Lính sẽ không bao giờ đi tuần được nữa", "Màn chơi sẽ cần nhiều ánh sáng hơn trước"], a: 0, e: "Cho nó giới hạn (năng lượng, thời gian hồi, phát tiếng động) và thêm công cụ khác như đánh lạc hướng, tắt đèn để có lựa chọn thật." }
    ]
  };

  G.references = G.references || {};
  G.references.g16 = {
    play: ["Mark of the Ninja (tiếng động vẽ thành vòng tròn, sáng tối rõ ràng)", "Thief: The Dark Project (viên ngọc sáng, mặt sàn kêu to nhỏ khác nhau)", "Metal Gear Solid (các mức báo động, lính đi lục soát)", "Dishonored (immersive sim, nhiều cách giải mỗi nhiệm vụ)", "Hitman (2016) (lén lút xã hội, cải trang)", "Shadow Tactics: Blades of the Shogun (lén lút chiến thuật, hình nón tầm nhìn)", "Alien: Isolation (lén lút kinh dị, nối với bài Kinh dị)"],
    read: ["Game AI Pro – Steve Rabin biên tập (nhiều chương về cảm nhận và trạng thái của AI)", "Postmortem: Ion Storm's Deus Ex – Warren Spector (immersive sim nhìn từ bên trong)", "The Gamer's Brain – Celia Hodent (nhận thức, sự chú ý của người chơi)", "An Architectural Approach to Level Design – Christopher W. Totten (chỗ nấp, nhìn và bị nhìn)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      spectorDX: { t: "Postmortem: Ion Storm's Deus Ex (Game Developer / Gamasutra)", by: "Warren Spector", y: 2000 }
    });
    I.g16 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.appleton, S.grupe13, S.zillmann71, S.sdtGames, S.cowan, S.gameAIPro, S.spectorDX, S.hodent, S.totten].filter(Boolean),
      note: "Góc nhìn, tầm nhìn, tốc độ thanh phát hiện, vùng tiếng động và thời gian tuần tra trong bài là số minh hoạ (đã tính lại), không phải số của một game cụ thể."
    };
  }
})();
