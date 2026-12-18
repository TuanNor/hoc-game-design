// Bài thể loại g29: Party, suy luận xã hội và co-op.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g29")) return;

  G.genres.push({
    id: "g29", lane: "genre", tier: 3, time: "50 phút",
    title: "Party, suy luận xã hội và co-op",
    summary: "Với nhóm game này, thứ người chơi mang về không phải chiến thắng mà là câu chuyện kể lại với bạn bè. Bài này mổ xẻ game party nhiều trò nhỏ, game tìm kẻ giấu mặt, co-op chung màn hình và qua mạng, co-op vật lý vụng về, và công cụ giao tiếp như đánh dấu (ping).",
    goals: [
      "Phân biệt các ngách party, suy luận xã hội và co-op cùng vòng lặp của từng ngách",
      "Thiết kế bất cân xứng thông tin và tỉ lệ người giấu mặt cho một game suy luận xã hội",
      "Tạo sự phụ thuộc giữa các vai trong co-op để người chơi buộc phải nói chuyện với nhau",
      "Giữ người bị loại vẫn có việc làm và chọn công cụ giao tiếp hợp với nhóm chơi"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Điểm chung của cả họ: <b>người chơi khác chính là nội dung</b>. Luật chỉ dựng sân khấu, còn tiếng cười, cãi nhau và phản bội đến từ con người.</p>
<table><tr><th>Ngách</th><th>Khác ở đâu</th><th>Game tiêu biểu</th></tr>
<tr><td>Tuyển tập trò nhỏ (party minigame)</td><td>Nhiều trò 10 giây đến 1 phút, luật hiểu ngay, may rủi đủ để người kém vẫn thắng</td><td>Mario Party, WarioWare</td></tr>
<tr><td>Party dùng điện thoại</td><td>Điện thoại là tay cầm, ai cũng chơi được; thường là viết, vẽ, đoán</td><td>Jackbox Party Pack</td></tr>
<tr><td>Đánh nhau vật lý vụng về</td><td>Nhân vật mềm oặt, điều khiển khó vừa đủ để ngã là buồn cười</td><td>Gang Beasts, Fall Guys</td></tr>
<tr><td>Suy luận xã hội (social deduction)</td><td>Có người giấu vai; phe đông thiếu thông tin, phe ít biết hết; thắng bằng nói dối và bắt nói dối</td><td>Ma sói / Mafia, Among Us, Town of Salem</td></tr>
<tr><td>Co-op chung màn hình</td><td>Cùng ngồi một ghế, một màn hình; việc dồn dập phải chia nhau</td><td>Overcooked, Moving Out</td></tr>
<tr><td>Co-op phụ thuộc vai (asymmetric co-op)</td><td>Mỗi người thấy hoặc làm được thứ khác nhau, buộc phải nói</td><td>Keep Talking and Nobody Explodes, It Takes Two</td></tr>
<tr><td>Co-op vật lý “vui với bạn” (friendslop)</td><td>Đồ hoạ thô, vật lý vụng, nói chuyện theo khoảng cách; vui vì hỏng cùng nhau</td><td>Lethal Company, R.E.P.O., PEAK</td></tr>
<tr><td>Co-op đội nhiệm vụ online</td><td>4 người, mỗi người một lớp nhân vật, nhiệm vụ lặp lại có độ khó tăng</td><td>Deep Rock Galactic, Left 4 Dead 2</td></tr></table>
<p>“Friendslop” là tiếng lóng mạng gần đây cho loại game co-op rẻ, hơi lởm, nhưng rất vui khi chơi với bạn. Tên có thể đổi, nhưng ngách này là có thật và bán rất chạy.</p>

<h3>Vòng lặp cốt lõi</h3>
<p><b>Party:</b> vào trò → hiểu luật trong vài giây → chơi ngắn → cười, so điểm → trò tiếp. <b>Suy luận xã hội:</b> làm việc và quan sát → có biến cố (một người chết) → họp, cãi, bỏ phiếu → loại một người → lặp lại tới khi một phe thắng. <b>Co-op:</b> nhận việc → chia vai → hỗn loạn → cứu nhau → xong hoặc hỏng cùng nhau. Phần đáng giá nhất thường nằm <b>sau</b> trận: “lúc nãy ông đẩy tôi xuống vực đúng không”.</p>

<h3>Năm luật làm nên thể loại</h3>
<p><b>1. Hiểu luật trong 10 giây, nhưng có chỗ cho khéo.</b> Party có người không chơi game. Luật một câu, điều khiển ít nút, và có yếu tố may để người mới thỉnh thoảng thắng người giỏi. Mario Party có sao thưởng cuối ván (nhiều phần chọn ngẫu nhiên loại thưởng), một cách giữ cơ hội lật ngược cho người đang thua.</p>
<p><b>2. Bất cân xứng thông tin là động cơ của suy luận xã hội.</b> Phe đông (dân) không biết ai là ai; phe ít (kẻ giấu mặt) biết nhau. Phe ít thường chiếm khoảng 1/5 đến 1/4 số người: 8 người thì 2 kẻ giấu mặt. Ít hơn thì dân dò ra quá dễ, nhiều hơn thì dân không kịp suy luận.</p>
<p><b>3. Phải có bằng chứng kiểm chứng được và lời nói dối hợp lý.</b> Nếu không có gì để kiểm chứng, bỏ phiếu chỉ là đoán bừa. Nếu mọi thứ kiểm chứng được, kẻ giấu mặt không thể nói dối. Game hay cho những manh mối “gần chắc chắn”: ai đứng gần ai, ai làm việc gì, ai im lặng.</p>
<p><b>4. Phụ thuộc vai: không ai làm một mình được.</b> Trong co-op tốt, việc lớn hơn sức một người và mỗi người giữ một mảnh. Keep Talking and Nobody Explodes đẩy tới cực: một người nhìn quả bom, người kia cầm sách hướng dẫn, chỉ có lời nói nối hai người. Overcooked không chia vai sẵn nhưng bếp hẹp và việc dồn dập buộc nhóm tự chia.</p>
<p><b>5. Người bị loại vẫn phải có việc.</b> Ngồi nhìn 15 phút là cách nhanh nhất làm hỏng buổi chơi. Hoặc trận ngắn, hoặc người chết vẫn chơi tiếp dưới dạng khác (làm ma, xem và nhắc nhỏ, chơi trò phụ).</p>

<h3>Co-op chung màn hình và qua mạng</h3>
<ul>
<li><b>Chung màn hình:</b> chọn một màn hình chung (máy quay kéo theo cả nhóm, có giới hạn khoảng cách) hoặc chia đôi màn hình. Cho vào và ra giữa chừng (drop-in/drop-out) để người tới muộn chơi ngay.</li>
<li><b>Độ khó theo số người:</b> 2 người và 4 người cần lượng quái, thời gian hoặc số đơn khác nhau.</li>
<li><b>Bắn nhầm đồng đội</b> (friendly fire): trong co-op nghiêm túc thì tắt hoặc giảm; trong party thì là nguồn hài.</li>
<li><b>Vật lý vụng là cố ý:</b> người chơi cười khi nhân vật ngã đúng lúc quan trọng. Nhưng thất bại phải rẻ: hồi sinh nhanh, mất ít.</li>
</ul>

<h3>Công cụ giao tiếp</h3>
<ul>
<li><b>Đánh dấu</b> (ping): bấm một nút để đặt dấu lên vật, kẻ địch, chỗ cần đi, kèm câu nói sẵn của nhân vật. Apex Legends (2019) làm hệ thống này nổi tiếng: chơi với người lạ mà không cần mic vẫn phối hợp được.</li>
<li><b>Nói theo khoảng cách</b> (proximity chat): chỉ nghe người ở gần, tiếng nhỏ dần khi xa. Lethal Company dùng điều này để tạo cảnh bạn mình hét rồi im bặt ở phòng bên.</li>
<li><b>Câu nói nhanh và biểu cảm:</b> “cảm ơn”, “xin lỗi”, “cẩn thận” cho người không muốn nói.</li>
<li><b>An toàn:</b> chặn tiếng, báo cáo, tắt chat cho người lạ, nhất là game có trẻ em.</li>
</ul>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Người bị loại sớm ngồi chờ 15 phút không có gì làm.</li>
<li>Suy luận xã hội không có manh mối: bỏ phiếu thành đoán bừa, người giỏi nói luôn thắng.</li>
<li>Co-op mà một người giỏi làm hết được: những người còn lại chỉ đứng xem.</li>
<li>Party có trò dài 5 phút luật phức tạp: người không chơi game bỏ tay cầm xuống.</li>
<li>Không có đánh dấu hay câu nói nhanh: chơi với người lạ thành mỗi người một hướng.</li>
</ul>

<div class="deep">
<h3>Vì sao người ta mê chơi cùng nhau: góc nhìn tâm lý</h3>
<p><b>Niềm vui từ con người.</b> Nicole Lazzaro (2004) chia cảm xúc khi chơi thành bốn loại, trong đó có <b>niềm vui từ người khác</b> (people fun): hả hê, tự hào trước bạn bè, gắn bó. Nhóm game này sống gần như hoàn toàn bằng loại niềm vui đó.</p>
<p><b>Nhu cầu gắn kết.</b> Thuyết tự quyết (Ryan, Rigby và Przybylski, 2006) coi gắn kết với người khác (relatedness) là một trong ba nhu cầu cốt lõi khi chơi, cùng với cảm giác giỏi và cảm giác tự chọn. Co-op phụ thuộc vai làm cảm giác “mình cần bạn, bạn cần mình” rất rõ.</p>
<p><b>Cười là chuyện xã hội.</b> Robert Provine (2000) quan sát thấy người ta cười khi ở cùng người khác nhiều hơn hẳn khi ở một mình. Vật lý vụng, ngã đúng lúc, bị bạn phản bội đều là lý do cười chung, và cười chung làm nhóm thân hơn.</p>
<p><b>Đọc người khác.</b> Suy luận xã hội là trò chơi về việc đoán người khác đang nghĩ gì. Người chơi thích nó vì được thử khả năng đọc mặt, đọc giọng, và được nói dối trong một khung an toàn mà không ai bị tổn thương thật.</p>
<p><b>Mặt tối.</b> Hiệu ứng mất kiềm chế trên mạng (Suler, 2004): ẩn danh và không thấy mặt làm người ta nói những điều không nói ngoài đời. Game có giọng nói với người lạ phải tính tới chặn, báo cáo và chế độ chỉ chơi với bạn.</p>
<div class="case"><b>Mổ xẻ: Among Us (Innersloth, 2018, bùng nổ năm 2020)</b><p>4 đến 15 người trên một con tàu. Thuyền viên làm nhiệm vụ nhỏ rải khắp bản đồ; 1 đến 3 kẻ giả mạo phá hoại và giết người, có thời gian hồi giữa hai lần giết. Thấy xác hoặc bấm nút khẩn cấp thì cả nhóm họp, cãi nhau, bỏ phiếu đẩy một người ra ngoài. Ba quyết định hay: <b>nhiệm vụ</b> cho thuyền viên việc để làm và tạo chứng cứ ngoại phạm (ai ở đâu lúc nào); một số nhiệm vụ <b>hiện ra cho người khác thấy</b>, nên làm nó là bằng chứng mình vô tội; <b>người chết thành ma</b>, vẫn làm nhiệm vụ để giúp phe mình thắng nên không ai ngồi không. Thuyền viên cũng thắng được nếu làm xong hết nhiệm vụ, nên kẻ giả mạo luôn bị thời gian ép. <b>Bài học nghề:</b> cho phe đông một con đường thắng không cần suy luận, cho người bị loại việc để làm, và để luật tạo bằng chứng “gần chắc chắn”.</p></div>
<h3>Đánh đổi</h3>
<ul>
<li><b>May và giỏi:</b> may nhiều thì người mới vui, người giỏi khó chịu; may ít thì ngược lại. Party nghiêng về may, co-op đội nhiệm vụ nghiêng về giỏi.</li>
<li><b>Tự do và phụ thuộc:</b> vai càng tách bạch càng phải nói chuyện, nhưng một người bỏ đi thì cả nhóm kẹt.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: làm một game chơi cùng nhau</h3>
<ol>
<li><b>Chốt khoảnh khắc muốn người chơi kể lại</b> sau trận trong một câu (ví dụ “tôi biết là ông từ đầu”).</li>
<li><b>Thử bằng giấy trước</b> với suy luận xã hội: thẻ vai, đồng hồ, giấy ghi. Luật hỏng trên giấy thì hỏng trong máy.</li>
<li><b>Viết bảng số người:</b> với 4, 6, 8 người thì bao nhiêu kẻ giấu mặt, bao nhiêu việc, trận dài bao lâu.</li>
<li><b>Tính cảnh xấu nhất:</b> phe đông đoán sai liên tiếp thì thua sau mấy vòng; người bị loại đầu tiên chờ bao lâu.</li>
<li><b>Thêm công cụ giao tiếp</b> ngay từ bản thử đầu, không để cuối.</li>
<li><b>Thử với nhóm thật, cả người không chơi game:</b> ghi chỗ cười, chỗ im lặng, chỗ ai đó cầm điện thoại lướt.</li>
</ol>
<h3>Ví dụ làm mẫu: “Đêm Hội Đèn Lồng” (game giả định)</h3>
<p>8 người ở một phố cổ đêm hội. 6 người là <b>thợ đèn</b>, phải thắp 48 cây đèn (6 cây mỗi người) trước khi trời sáng. 2 người là <b>kẻ thổi đèn</b>, biết nhau, có thể “thổi tắt” một người (loại khỏi cuộc chơi) mỗi 40 giây và thổi tắt đèn đã thắp. Đoán bừa một người thì trúng kẻ thổi đèn với xác suất 2/8 = 25%.</p>
<table><tr><th>Vòng</th><th>Sau khi bị thổi tắt</th><th>Nếu bỏ phiếu sai</th></tr>
<tr><td>1</td><td>5 thợ, 2 kẻ</td><td>4 thợ, 2 kẻ</td></tr>
<tr><td>2</td><td>3 thợ, 2 kẻ</td><td>2 thợ, 2 kẻ: kẻ thổi đèn thắng</td></tr></table>
<p>Nghĩa là phe thợ chỉ chịu được <b>khoảng một lần bỏ phiếu sai</b>: căng nhưng không vô vọng, vì họ còn đường thắng thứ hai là thắp đủ đèn. Mỗi vòng dài khoảng 3 phút, trận đầy đủ 8–12 phút. <b>Manh mối gần chắc chắn:</b> đèn thắp sáng thì cả phố thấy, nên thắp đèn trước mặt người khác là bằng chứng mình vô tội; kẻ thổi đèn thì có thể “giả thắp” nhưng đèn không sáng. <b>Người bị loại</b> thành đom đóm, vẫn thắp được đèn (chậm hơn một nửa) và bay theo một người để quan sát nhưng không được nói.</p>
<h3>Câu hỏi hay gặp trong buổi duyệt thiết kế</h3>
<ul>
<li>Người bị loại đầu tiên chờ bao lâu, và họ làm gì trong lúc đó?</li>
<li>Bằng chứng nào trong game là “gần chắc chắn”, và kẻ giấu mặt làm giả nó được không?</li>
<li>Một người giỏi có làm hết phần việc của cả nhóm được không?</li>
<li>Chơi với người lạ không mic thì phối hợp bằng gì?</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Luật hiểu được trong khoảng 10 giây với người không chơi game</li><li>Có bảng số người: vai, số việc, độ dài trận cho 4, 6, 8 người</li><li>Phe giấu mặt chiếm khoảng 1/5 đến 1/4 số người</li><li>Phe đông có ít nhất một đường thắng không cần đoán đúng</li><li>Người bị loại vẫn có việc làm</li><li>Có đánh dấu hoặc câu nói nhanh, có chặn và báo cáo</li><li>Thất bại trong co-op rẻ: hồi sinh nhanh, mất ít</li></ul>
</div>`,
    takeaways: [
      "Người chơi khác là nội dung: luật dựng sân khấu, câu chuyện kể lại sau trận là sản phẩm",
      "Suy luận xã hội chạy bằng bất cân xứng thông tin, tỉ lệ người giấu mặt và bằng chứng gần chắc chắn",
      "Co-op tốt khi việc lớn hơn một người và mỗi người giữ một mảnh",
      "Người bị loại phải có việc; đánh dấu và câu nói nhanh giúp chơi với người lạ"
    ],
    exercise: "Thiết kế một game suy luận xã hội hoặc co-op cho 4–8 người: khoảnh khắc muốn người chơi kể lại, bảng số người (vai, việc, độ dài trận), bảng tính vòng xấu nhất, việc cho người bị loại và công cụ giao tiếp.",
    quiz: [
      { q: "Game suy luận xã hội 10 người nên có khoảng bao nhiêu kẻ giấu mặt?", o: ["2 đến 3 người", "1 người duy nhất", "5 người, một nửa", "7 đến 8 người"], a: 0, e: "Khoảng 1/5 đến 1/4 số người: 10 người thì 2–3 kẻ giấu mặt." },
      { q: "Vì sao Among Us cho người chết thành ma vẫn làm nhiệm vụ?", o: ["Để kẻ giả mạo dễ thắng nhanh hơn", "Để trận đấu ngắn lại một nửa", "Để người bị loại vẫn có việc làm", "Để thuyền viên biết ai đã chết"], a: 2, e: "Người bị loại ngồi không là cách nhanh nhất làm hỏng buổi chơi; làm ma vẫn giúp phe mình thắng." },
      { q: "Keep Talking and Nobody Explodes tạo phụ thuộc vai bằng cách nào?", o: ["Cho mỗi người một vũ khí khác nhau", "Một người thấy bom, người kia có sách", "Chia màn hình làm bốn phần bằng nhau", "Cho phe thua được hồi sinh ngay lập tức"], a: 1, e: "Người gỡ bom không có hướng dẫn, người cầm hướng dẫn không thấy bom; chỉ lời nói nối hai người." },
      { q: "8 người, 2 kẻ giấu mặt, mỗi vòng giết 1 rồi bỏ phiếu loại 1. Nếu phe đông bỏ phiếu sai liên tục, kẻ giấu mặt thắng sau mấy vòng?", o: ["Sau 1 vòng", "Sau 4 vòng", "Sau 3 vòng", "Sau 2 vòng"], a: 3, e: "Vòng 1: 6→5→4 dân. Vòng 2: 4→3→2 dân, bằng 2 kẻ giấu mặt, kẻ giấu mặt thắng." },
      { q: "Hệ thống đánh dấu (ping) giải quyết vấn đề gì?", o: ["Phối hợp với người lạ không cần mic", "Giảm thời gian tải của màn chơi xuống", "Làm cho đồ hoạ của game đẹp hơn", "Cho phép người chơi bỏ phiếu nhanh"], a: 0, e: "Bấm một nút để chỉ vật, kẻ địch, chỗ cần đi kèm câu nói sẵn; người lạ vẫn phối hợp được." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g29 = {
    ex: { title: "“Đêm Hội Đèn Lồng” trên một trang", html: `
<p><b>Khoảnh khắc muốn kể lại:</b> “ông giả thắp đèn ngay trước mặt tôi mà tôi không để ý”.</p>
<p><b>Bảng số người:</b> 6 người → 1 kẻ thổi đèn, 36 đèn · 8 người → 2 kẻ, 48 đèn · 10 người → 2 kẻ, 60 đèn. Mỗi vòng khoảng 3 phút, trận 8–12 phút.</p>
<p><b>Vòng xấu nhất (8 người):</b> vòng 1: 6 thợ → bị thổi 1 → 5 → phiếu sai → 4. Vòng 2: 4 → 3 → phiếu sai → 2 thợ, 2 kẻ: kẻ thổi đèn thắng. Phe thợ chịu được khoảng một lần phiếu sai, còn đường thắng thứ hai là thắp đủ đèn.</p>
<ul><li>Bằng chứng gần chắc chắn: đèn thắp sáng cả phố thấy; giả thắp thì đèn không sáng</li>
<li>Người bị loại: thành đom đóm, thắp đèn chậm một nửa, bay theo quan sát, không được nói</li>
<li>Giao tiếp: bấm đánh dấu lên người hoặc đèn kèm câu “thấy người này ở đây”; nói theo khoảng cách ngoài cuộc họp</li></ul>` },
    steps: [
      "Viết khoảnh khắc bạn muốn người chơi kể lại sau trận",
      "Lập bảng số người: vai, số việc, độ dài trận cho từng mức người",
      "Tính vòng xấu nhất: phe đông sai liên tục thì thua sau mấy vòng",
      "Thiết kế bằng chứng gần chắc chắn và việc cho người bị loại",
      "Chọn công cụ giao tiếp và tính năng an toàn"
    ],
    fields: [
      ["Khoảnh khắc muốn kể lại và ngách", "Ví dụ: suy luận xã hội; “ông giả thắp đèn ngay trước mặt tôi”", 2],
      ["Bảng số người (số người · vai · số việc · độ dài trận)", "Ví dụ: 8 người · 2 kẻ giấu mặt · 48 đèn · 8–12 phút", 4],
      ["Vòng xấu nhất và đường thắng thứ hai", "Ví dụ: sai 2 lần là thua; thắp đủ đèn cũng thắng", 3],
      ["Bằng chứng, người bị loại và giao tiếp", "Manh mối gần chắc chắn, người bị loại làm gì, đánh dấu và an toàn", 4]
    ],
    check: [
      "Phe giấu mặt chiếm khoảng 1/5 đến 1/4 số người",
      "Có bảng tính vòng xấu nhất",
      "Phe đông có đường thắng không cần đoán đúng",
      "Người bị loại vẫn có việc làm",
      "Có công cụ giao tiếp cho người không dùng mic"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g29 = {
    ctx: "Bản nháp một game co-op 4 người: bốn người cùng một màn hình, mỗi người có cùng một bộ kỹ năng. Màn chơi dài 20 phút, chết thì phải chờ tới hết màn. Độ khó như nhau dù chơi 2 hay 4 người. Không có nút đánh dấu, game giả định người chơi luôn dùng mic. Nhóm làm muốn thêm một chế độ suy luận xã hội 6 người với 3 kẻ giấu mặt và không có manh mối nào ngoài lời nói.",
    qs: [
      { q: "Mọi người có cùng bộ kỹ năng gây ra rủi ro gì?", o: ["Một người giỏi làm hết, người khác đứng xem", "Người chơi không biết chọn nhân vật nào", "Màn chơi trở nên quá ngắn so với dự kiến ban đầu", "Máy chủ phải xử lý quá nhiều thứ một lúc"], a: 0, e: "Không có phụ thuộc vai thì người giỏi gánh cả nhóm; nên chia vai hoặc làm việc lớn hơn sức một người." },
      { q: "Chết phải chờ tới hết màn 20 phút nên sửa thế nào?", o: ["Kéo màn lên 30 phút để bù lại", "Cấm chết bằng cách bỏ hẳn sát thương", "Hồi sinh nhanh hoặc cho việc khi chờ", "Giữ nguyên để người chơi cẩn thận"], a: 2, e: "Thất bại trong co-op phải rẻ; người bị loại cần được quay lại sớm hoặc có việc để làm." },
      { q: "Độ khó như nhau cho 2 và 4 người dẫn tới đâu?", o: ["Hai người thấy quá dễ, bốn người quá khó", "Hai người thấy quá khó, bốn người quá dễ", "Không thay đổi gì vì độ khó là cố định", "Bốn người sẽ thấy màn chơi quá ngắn"], a: 1, e: "Lượng việc chia cho ít người hơn; cần chỉnh số quái, thời gian hoặc số việc theo số người." },
      { q: "Không có đánh dấu, giả định ai cũng dùng mic, có vấn đề gì?", o: ["Không có vấn đề vì ai cũng có mic", "Game sẽ chạy chậm hơn trên máy yếu", "Người chơi sẽ nói chuyện quá nhiều", "Người lạ, người ngại nói bị bỏ rơi"], a: 3, e: "Nhiều người chơi với người lạ hoặc không muốn nói; đánh dấu và câu nói nhanh cho họ cách phối hợp." },
      { q: "6 người với 3 kẻ giấu mặt là tỉ lệ bao nhiêu và có hợp lý không?", o: ["1/2, quá nhiều, dân khó kịp suy luận", "1/6, quá ít, dân dò ra quá dễ dàng", "1/3, vừa phải, đúng với thể loại này", "1/4, hợp lý cho mọi game cùng loại"], a: 0, e: "3/6 = 1/2, vượt xa khoảng 1/5–1/4. Với 6 người nên có 1, nhiều nhất 2 kẻ giấu mặt." },
      { q: "Không có manh mối nào ngoài lời nói thì bỏ phiếu thành gì?", o: ["Thành một bài toán logic thuần tuý", "Đoán bừa, người khéo nói thắng", "Công bằng hơn cho người mới chơi", "Nhanh hơn vì không cần kiểm chứng"], a: 1, e: "Cần bằng chứng gần chắc chắn (ai ở đâu, việc nhìn thấy được) để suy luận có cơ sở." }
    ]
  };

  G.references = G.references || {};
  G.references.g29 = {
    play: ["Among Us (nhiệm vụ làm chứng cứ ngoại phạm, người chết thành ma)", "Keep Talking and Nobody Explodes (phụ thuộc vai bằng lời nói)", "Overcooked! 2 (co-op chung màn hình, việc dồn dập)", "It Takes Two (co-op bắt buộc 2 người, mỗi màn một cặp kỹ năng)", "Lethal Company (nói theo khoảng cách, vật lý vụng)", "Jackbox Party Pack (điện thoại làm tay cầm)", "Apex Legends (hệ thống đánh dấu)"],
    read: ["Why We Play Games: Four Keys to More Emotion Without Story – Nicole Lazzaro (niềm vui từ người khác)", "Characteristics of Games – Elias, Garfield, Gutschera (game nhiều người, may và giỏi)", "Laughter: A Scientific Investigation – Robert Provine", "Kênh Game Maker's Toolkit – Mark Brown"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      provine00: { t: "Laughter: A Scientific Investigation (sách)", by: "Robert R. Provine", y: 2000 }
    });
    I.g29 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.lazzaro, S.sdtGames, S.provine00, S.suler, S.coc, S.gmtk].filter(Boolean),
      note: "Tỉ lệ người giấu mặt, độ dài vòng và số đèn trong ví dụ là số minh hoạ (đã tính lại). Chữ “friendslop” là tiếng lóng mạng mới, nghĩa và cách dùng có thể đổi."
    };
  }
})();
