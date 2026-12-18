// Bài thể loại g17: Sinh tồn và chế tạo.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g17")) return;

  G.genres.push({
    id: "g17", lane: "genre", tier: 3, time: "50 phút",
    title: "Sinh tồn và chế tạo",
    summary: "Đói, lạnh, đêm tối đẩy người chơi ra ngoài; thứ họ mang về biến thành công cụ, căn cứ và đường đi tới vùng nguy hiểm hơn. Bài này mổ xẻ các ngách sinh tồn, thanh nhu cầu, cây chế tạo theo tầng, áp lực ngày đêm, hình phạt khi chết và cách tránh cày cuốc nhàm chán.",
    goals: [
      "Phân biệt sinh tồn sandbox, sinh tồn kinh dị, xây căn cứ, sinh tồn thuộc địa và sinh tồn nhiều người",
      "Đặt tốc độ tụt cho thanh nhu cầu sao cho mỗi thanh buộc người chơi ra một quyết định khác",
      "Chia cây chế tạo thành tầng tài nguyên gắn với vùng đất nguy hiểm dần",
      "Tính được thời gian cày cho mỗi bước nâng cấp và chọn hình phạt khi chết hợp lý"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Game sinh tồn và chế tạo (survival crafting) đặt người chơi vào một nơi thiếu thốn: phải tự kiếm ăn, giữ ấm, làm công cụ, dựng chỗ ở. Các ngách khác nhau ở chỗ <b>áp lực đến từ đâu</b> và <b>người chơi xây để làm gì</b>:</p>
<table><tr><th>Ngách</th><th>Khác ở đâu</th><th>Game tham chiếu</th></tr>
<tr><td>Sinh tồn sandbox</td><td>Thế giới tạo ngẫu nhiên, không có đường chính, người chơi tự đặt mục tiêu</td><td>Minecraft, Don't Starve</td></tr>
<tr><td>Sinh tồn khám phá có cốt truyện</td><td>Thế giới dựng tay, tiến lên bằng cách tìm công thức và nơi mới</td><td>Subnautica, The Long Dark</td></tr>
<tr><td>Sinh tồn kinh dị</td><td>Thiếu thốn để tạo sợ chứ không để xây; chế tạo rất ít (xem bài Kinh dị)</td><td>Resident Evil, The Forest</td></tr>
<tr><td>Xây căn cứ và phòng thủ</td><td>Căn cứ là phần thưởng chính; có đợt tấn công định kỳ thử thách căn cứ</td><td>Valheim, 7 Days to Die</td></tr>
<tr><td>Sinh tồn thuộc địa</td><td>Điều khiển gián tiếp nhiều người, mỗi người có nhu cầu và tâm trạng riêng</td><td>RimWorld, Oxygen Not Included, Frostpunk</td></tr>
<tr><td>Sinh tồn kể chuyện theo ngày</td><td>Ít nhân vật, mỗi ngày chọn ai đi kiếm đồ, ai ở nhà; nặng về lựa chọn đạo đức</td><td>This War of Mine</td></tr>
<tr><td>Sinh tồn nhiều người đối đầu</td><td>Mối nguy lớn nhất là người chơi khác; căn cứ có thể bị cướp</td><td>Rust, DayZ</td></tr>
<tr><td>Sinh tồn nhiều người hợp tác</td><td>Cả nhóm chia việc: người đi săn, người xây, người nấu</td><td>Don't Starve Together, Grounded</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<ol>
<li><b>Áp lực tăng:</b> thanh đói tụt, trời sắp tối, mùa đông tới.</li>
<li><b>Ra ngoài thu thập:</b> gỗ, đá, thức ăn, càng đi xa càng có đồ tốt và càng nguy hiểm.</li>
<li><b>Về chế tạo và xây:</b> biến đồ thô thành công cụ, chỗ ở, đồ ăn tốt hơn.</li>
<li><b>Mở tầng mới:</b> công cụ mới cho phép tới vùng mới, lấy tài nguyên mới, và vòng lặp lặp lại ở mức cao hơn.</li>
</ol>
<p>Vòng ngắn là một chuyến đi (vài phút): ra ngoài, về kịp trước khi tối. Vòng dài là chuỗi tầng (hàng chục giờ): từ cái rìu đá tới lò rèn. Cảm giác cốt lõi là <b>“từ trắng tay thành làm chủ”</b>.</p>

<h3>Năm luật làm nên game sinh tồn</h3>
<p><b>1. Thanh nhu cầu là đồng hồ, không phải việc vặt.</b> Mỗi thanh (đói, khát, lạnh, tinh thần) phải buộc một quyết định khác nhau. Đói đẩy ra ngoài; lạnh kéo về gần lửa; tinh thần bắt tránh chỗ tối. Nếu hai thanh cùng được giải bằng một việc (ăn là đủ cả hai) thì bỏ bớt một. Lúc đầu game chỉ nên có 2–3 thanh. Thanh cạn thì nên mất máu từ từ chứ không chết ngay, để người chơi còn kịp xoay xở.</p>
<p><b>2. Cây chế tạo đi theo tầng, mỗi tầng gắn một vùng đất.</b> Tầng mới cần tài nguyên ở vùng nguy hiểm hơn, và công cụ tầng trước giúp sống sót ở vùng đó. Valheim là ví dụ rõ: đồng và thiếc ở Rừng Đen làm ra đồng thau, đồng thau giúp sống ở Đầm Lầy, nơi có sắt. Mỗi công thức mới nên mở ra một <b>việc mới làm được</b> (bơi xa hơn, đào đá cứng, giữ ấm qua đêm), không chỉ tăng con số.</p>
<p><b>3. Ngày và đêm chia nhịp chơi.</b> Ngày để đi xa và thu thập, đêm để về nhà, chế tạo, phòng thủ. Tỷ lệ hay gặp là ngày dài gấp đôi đêm. Trong Don't Starve, đứng trong bóng tối hoàn toàn sẽ bị một thứ vô hình tấn công, nên lửa là thứ đầu tiên phải lo. 7 Days to Die đẩy áp lực lên một nhịp lớn hơn: cứ đêm thứ 7 là một đợt quái tràn vào.</p>
<p><b>4. Hình phạt khi chết phải tương xứng với thời gian chơi.</b> Có ba mức hay gặp: chết hẳn mất cả thế giới (Don't Starve mặc định, chế độ khó nhất của nhiều game), rơi túi đồ tại chỗ chết và phải quay lại nhặt (Minecraft, Valheim), hoặc chỉ mất một phần nhỏ. Game càng dài thì càng nên giữ <b>căn cứ và công thức đã mở</b>, chỉ phạt đồ đang mang.</p>
<p><b>5. Kiểm soát rủi ro cày cuốc (grind).</b> Mỗi bước nâng cấp tính được thời gian: <b>số tài nguyên cần ÷ tốc độ thu thập</b>. Nếu một bước nâng cấp chính cần hơn vài ngày trong game toàn chặt cây, người chơi sẽ thấy đang làm việc chứ không đang chơi. Cách gỡ: công cụ tốt hơn thu nhanh hơn, tài nguyên tầng cao đổi được nhiều tài nguyên tầng thấp, và tới giữa game thì có máy tự động thu gom.</p>

<h3>Sinh tồn kinh dị khác sinh tồn chế tạo thế nào?</h3>
<p>Cả hai đều thiếu thốn, nhưng mục đích khác hẳn. Trong sinh tồn kinh dị (bài Kinh dị), thiếu đạn và thuốc là để mỗi trận đánh thành một quyết định đáng sợ; chế tạo chỉ là trộn vài thứ. Trong sinh tồn chế tạo, thiếu thốn là <b>điểm xuất phát</b> để người chơi thấy mình đi lên. Lai hai thứ (The Forest) thì phải chọn: căn cứ càng chắc, nỗi sợ càng nhạt.</p>

<h3>Mổ xẻ: Don't Starve (Klei, 2013)</h3>
<p>Ba thanh: máu, đói, tinh thần. Mỗi thanh đẩy người chơi theo một hướng: đói buộc đi kiếm ăn, tinh thần tụt khi ở trong bóng tối hay gần quái, xuống thấp thì những bóng ma bắt đầu hiện ra và tấn công. Đêm tối buộc phải có lửa, mà lửa tốn cỏ và gỗ, nên ban ngày luôn có việc. Mùa đông khiến chuyện giữ ấm thành thử thách mới, phải chuẩn bị từ mùa trước. Chết là mất thế giới, trừ khi người chơi đã làm sẵn vật phẩm hồi sinh. <b>Bài học nghề:</b> ba thanh ít ỏi nhưng mỗi thanh kéo một hướng, cộng với nhịp ngày đêm và mùa, đủ tạo ra hàng trăm quyết định nhỏ mà không cần cây chế tạo khổng lồ.</p>

<div class="deep">
<h3>Vì sao người chơi mê chặt cây hàng chục giờ: góc nhìn tâm lý</h3>
<p><b>Leo tháp nhu cầu.</b> Maslow (1943) xếp nhu cầu con người thành bậc: sống còn, an toàn, rồi mới tới thuộc về và khẳng định bản thân. Mô hình này còn bị tranh cãi, nhưng game sinh tồn đi đúng con đường đó: ăn no, có mái nhà, rồi trang trí căn cứ cho đẹp và khoe với bạn.</p>
<p><b>Tự tay làm nên quý.</b> Hiệu ứng IKEA (Norton, Mochon, Ariely, 2012): người ta đánh giá cao hơn những thứ mình tự làm ra. Căn nhà dựng từng tấm gỗ quý hơn căn nhà được tặng.</p>
<p><b>Sợ mất thứ đã có.</b> Hiệu ứng sở hữu (Kahneman, Knetsch, Thaler, 1990) và thuyết triển vọng cho thấy mất đau hơn được. Vì thế đợt tấn công căn cứ, hay một người chơi khác có thể cướp nhà mình, tạo căng thẳng rất lớn, nhưng cũng dễ đẩy người chơi bỏ game nếu mất quá nhiều.</p>
<p><b>Càng gần đích càng hăng.</b> Theo giả thuyết dốc mục tiêu (Kivetz và cộng sự, 2006), người ta cố nhanh hơn khi gần xong. “Còn 3 thỏi sắt nữa là có lò rèn” khiến người chơi đi thêm một chuyến dù trời sắp tối.</p>
<h3>Đánh đổi</h3>
<ul>
<li><b>Thực tế hay vui:</b> thêm thanh khát, thanh ngủ, thanh vệ sinh làm game giống đời thật nhưng biến thành việc vặt.</li>
<li><b>An toàn hay căng thẳng:</b> căn cứ càng chắc thì người chơi càng thoải mái nhưng áp lực sinh tồn càng mất; nhiều game giữ áp lực bằng đợt tấn công hoặc mùa khắc nghiệt.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: thiết kế vòng sinh tồn và cây chế tạo</h3>
<ol>
<li><b>Chốt cảm giác</b> trong một câu (ví dụ “lạnh, cô độc, mỗi đêm là một cuộc vượt qua”).</li>
<li><b>Chọn 2–3 thanh nhu cầu</b> và viết mỗi thanh buộc quyết định gì.</li>
<li><b>Vẽ cây chế tạo theo tầng</b>: mỗi tầng ghi vùng đất, tài nguyên mới, mối nguy mới, việc mới làm được.</li>
<li><b>Lập bảng tốc độ</b>: thanh tụt bao nhiêu mỗi phút, mỗi tài nguyên thu bao nhiêu mỗi phút, mỗi bước nâng cấp tốn bao lâu.</li>
<li><b>Chọn hình phạt khi chết</b> và ghi rõ mất gì, giữ gì.</li>
<li><b>Thử 3 ngày đầu trong game</b> với người mới: họ chết vì gì, có kịp dựng chỗ ở trước đêm đầu không.</li>
</ol>
<h3>Ví dụ làm mẫu: game giả định “Đèo Sương”</h3>
<p>Người chơi kẹt lại trên một con đèo núi vào mùa đông. Một ngày đêm trong game dài 12 phút thật: ngày 8 phút, đêm 4 phút. Hai thanh nhu cầu:</p>
<table><tr><th>Thanh</th><th>Tụt</th><th>Hồi</th><th>Buộc quyết định</th></tr>
<tr><td>Đói (100)</td><td>10 mỗi phút</td><td>Cơm nắm +25, canh nóng +40</td><td>Đi xa kiếm ăn hay ở gần nhà</td></tr>
<tr><td>Ấm (100)</td><td>Ngày 5, đêm 15 mỗi phút khi ở ngoài trời</td><td>Gần lửa +30 mỗi phút, canh nóng +20</td><td>Về kịp trước đêm hay liều ở lại</td></tr></table>
<p>Thanh nào về 0 thì mất 1 máu mỗi giây; máu 100 nên còn 100 giây để xoay xở. Một đêm ở ngoài trời tốn 4 × 15 = 60 điểm ấm: người đang 70 ấm vẫn sống qua được nhưng còn 10, rất sát.</p>
<table><tr><th>Tầng</th><th>Vùng</th><th>Tài nguyên</th><th>Việc mới làm được</th></tr>
<tr><td>1. Gỗ và đá</td><td>Thung lũng</td><td>Gỗ, đá, cỏ</td><td>Lửa trại, lều, rìu đá</td></tr>
<tr><td>2. Sắt</td><td>Rừng thông (có sói)</td><td>Quặng sắt, da</td><td>Áo da giảm tụt ấm một nửa, đi được đêm ngắn</td></tr>
<tr><td>3. Thép đen</td><td>Mỏ bỏ hoang (có quái ban đêm)</td><td>Quặng đen</td><td>Bếp lò giữ ấm cả căn nhà, đào được băng đá</td></tr></table>
<p><b>Kiểm tra cày cuốc:</b> bếp lò cần 20 thỏi thép đen, mỗi thỏi 3 quặng, tức 60 quặng. Đào 4 quặng mỗi phút thì mất 15 phút, gần 2 ngày trong game (ngày 8 phút): chấp nhận được cho một bước nâng cấp lớn. Bản nháp đầu cần 40 thỏi, tức 30 phút đào, gần 4 ngày chỉ để đào: quá dài, nên đã giảm.</p>
<p><b>Khi chết:</b> rơi túi vật liệu tại chỗ chết, túi nằm đó tới khi nhặt; giữ đồ đang mặc, căn nhà và công thức. Chế độ khó: chết là mất thế giới.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Quá nhiều thanh nhu cầu ngay từ đầu, người chơi chỉ lo nạp thanh.</li>
<li>Cây chế tạo rộng mà nông: 200 công thức nhưng phần lớn chỉ khác số.</li>
<li>Bước nâng cấp cần hàng trăm tài nguyên giống nhau, không có công cụ thu nhanh hơn.</li>
<li>Không có lý do rời căn cứ khi căn cứ đã đủ: giữa game chết lặng.</li>
<li>Chết mất cả căn cứ sau 20 giờ chơi mà không báo trước.</li>
<li>Đêm đầu tiên tới khi người mới chưa kịp hiểu phải làm gì.</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi thanh nhu cầu buộc một quyết định khác nhau</li><li>Đầu game không quá 3 thanh</li><li>Mỗi tầng chế tạo gắn một vùng và mở một việc mới làm được</li><li>Có bảng tốc độ thu thập và thời gian mỗi bước nâng cấp</li><li>Nâng cấp lớn không quá vài ngày trong game</li><li>Ghi rõ khi chết mất gì, giữ gì</li><li>Có lý do mới để rời căn cứ ở mỗi tầng</li></ul>
</div>`,
    takeaways: [
      "Vòng lặp: áp lực tăng, ra ngoài thu thập, về chế tạo, mở tầng mới; cảm giác cốt lõi là từ trắng tay thành làm chủ",
      "Mỗi thanh nhu cầu phải buộc một quyết định khác; ít thanh mà kéo nhiều hướng tốt hơn nhiều thanh giống nhau",
      "Cây chế tạo đi theo tầng, mỗi tầng gắn một vùng nguy hiểm hơn và mở một việc mới làm được",
      "Tính thời gian cày bằng số tài nguyên chia tốc độ thu; phạt đồ đang mang, giữ căn cứ và công thức"
    ],
    exercise: "Thiết kế vòng sinh tồn cho game của bạn: câu cảm giác, 2–3 thanh nhu cầu (tụt, hồi, quyết định nó buộc), cây chế tạo 3 tầng gắn với vùng đất, phép tính thời gian cho một bước nâng cấp lớn, và luật khi chết.",
    quiz: [
      { q: "Ngách sinh tồn thuộc địa khác sinh tồn sandbox ở điểm cốt lõi nào?", o: ["Không có bất kỳ thanh nhu cầu nào", "Điều khiển gián tiếp nhiều người", "Không bao giờ có đêm tối nguy hiểm", "Người chơi chỉ có một nhân vật duy nhất"], a: 1, e: "Trong RimWorld hay Oxygen Not Included, người chơi ra lệnh cho nhiều nhân vật, mỗi người có nhu cầu và tâm trạng riêng." },
      { q: "Bếp lò cần 20 thỏi, mỗi thỏi 3 quặng, đào 4 quặng mỗi phút. Mất bao lâu để đào đủ?", o: ["5 phút", "60 phút", "15 phút", "20 phút"], a: 2, e: "20 × 3 = 60 quặng; 60 ÷ 4 = 15 phút." },
      { q: "Khi nào nên bỏ bớt một thanh nhu cầu?", o: ["Khi nó được giải cùng cách với thanh khác", "Khi nó làm người chơi phải rời nhà đi xa", "Khi nó chỉ tụt vào ban đêm chứ không ban ngày", "Khi nó buộc người chơi phải đứng gần lửa"], a: 0, e: "Mỗi thanh phải buộc một quyết định khác. Hai thanh cùng giải bằng một việc chỉ thêm việc vặt." },
      { q: "Với một game sinh tồn dài, hình phạt khi chết nào hợp lý nhất?", o: ["Xoá cả thế giới mà không hề báo trước", "Không phạt gì để người chơi đỡ nản lòng", "Mất hết công thức đã mở trong cả game", "Rơi đồ đang mang, giữ căn cứ, công thức"], a: 3, e: "Phạt đồ đang mang tạo căng thẳng; mất căn cứ hay công thức sau hàng chục giờ đẩy người chơi bỏ game. Chết hẳn nên là chế độ người chơi tự chọn." },
      { q: "Trong sinh tồn kinh dị, sự thiếu thốn chủ yếu phục vụ điều gì?", o: ["Làm cho căn cứ ngày càng to và đẹp hơn", "Khiến mỗi trận đánh thành điều đáng sợ", "Làm cây chế tạo dài và có nhiều tầng hơn", "Làm người chơi muốn khoe nhà với bạn bè"], a: 1, e: "Trong sinh tồn kinh dị, thiếu đạn và thuốc là để tạo sợ; trong sinh tồn chế tạo, thiếu thốn là điểm xuất phát để đi lên." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g17 = {
    ex: { title: "Vòng sinh tồn của “Đèo Sương” trên một trang", html: `
<p><b>Cảm giác:</b> lạnh, cô độc, mỗi đêm là một cuộc vượt qua. Ngày 8 phút, đêm 4 phút.</p>
<ul><li>Đói 100: tụt 10 mỗi phút; cơm nắm +25, canh nóng +40 · buộc chọn đi xa hay ở gần</li>
<li>Ấm 100: ngoài trời ngày tụt 5, đêm tụt 15 mỗi phút; gần lửa +30 mỗi phút · buộc chọn về kịp hay liều ở lại</li></ul>
<p><b>Cây chế tạo:</b> Gỗ và đá (thung lũng: lửa, lều) → Sắt (rừng thông có sói: áo da giảm tụt ấm một nửa) → Thép đen (mỏ bỏ hoang: bếp lò giữ ấm cả nhà).</p>
<p><b>Cày cuốc:</b> bếp lò 20 thỏi × 3 quặng = 60 quặng, đào 4 mỗi phút → 15 phút, gần 2 ngày trong game.</p>
<p><b>Khi chết:</b> rơi túi vật liệu, giữ đồ đang mặc, nhà và công thức. Chế độ khó: mất thế giới.</p>` },
    steps: [
      "Viết cảm giác của game trong một câu và độ dài ngày, đêm",
      "Chọn 2–3 thanh nhu cầu, ghi tốc độ tụt, cách hồi và quyết định mỗi thanh buộc",
      "Vẽ cây chế tạo 3 tầng: vùng đất, tài nguyên, mối nguy, việc mới làm được",
      "Tính thời gian cho một bước nâng cấp lớn và sửa nếu quá dài",
      "Viết luật khi chết: mất gì, giữ gì, có chế độ khó không"
    ],
    fields: [
      ["Cảm giác và nhịp ngày đêm", "Ví dụ: lạnh, cô độc; ngày 8 phút, đêm 4 phút", 2],
      ["Thanh nhu cầu (tụt · hồi · quyết định buộc)", "Ví dụ: Ấm: đêm tụt 15/phút · gần lửa +30/phút · về kịp hay liều ở lại", 4],
      ["Cây chế tạo 3 tầng và phép tính cày cuốc", "Ví dụ: Gỗ và đá → Sắt → Thép đen; bếp lò 60 quặng ÷ 4 mỗi phút = 15 phút", 5],
      ["Luật khi chết", "Mất gì, giữ gì, nhặt lại thế nào; chế độ khó ra sao", 3]
    ],
    check: [
      "Mỗi thanh nhu cầu buộc một quyết định khác nhau",
      "Không quá 3 thanh ở đầu game",
      "Mỗi tầng gắn một vùng và mở một việc mới làm được",
      "Có phép tính thời gian cho một bước nâng cấp lớn",
      "Khi chết giữ được căn cứ và công thức, trừ chế độ khó"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g17 = {
    ctx: "Bản nháp một game sinh tồn: ngay từ phút đầu có 6 thanh là đói, khát, lạnh, ngủ, tinh thần, vệ sinh; ăn một món canh hồi cả đói lẫn khát. Cây chế tạo có 150 công thức, phần lớn là cùng một món với chỉ số cao hơn. Một bước nâng cấp lớn cần 300 gỗ, chặt bằng tay được 5 gỗ mỗi phút và không có rìu tốt hơn. Chết là mất cả căn cứ. Đêm đầu tiên tới sau 3 phút chơi.",
    qs: [
      { q: "Vấn đề lớn nhất của 6 thanh nhu cầu ngay từ đầu là gì?", o: ["Người chơi chỉ lo nạp thanh, thành việc vặt", "Game trở nên quá dễ cho người mới vào chơi", "Thế giới game sẽ trông quá trống trải và buồn", "Người chơi sẽ không bao giờ muốn rời căn cứ"], a: 0, e: "Đầu game nên có 2–3 thanh, mỗi thanh buộc một quyết định khác. Thêm thanh sau nếu thật cần." },
      { q: "Canh hồi cả đói lẫn khát cho thấy điều gì?", o: ["Món canh mạnh quá, nên giảm số hồi xuống", "Hai thanh giải cùng cách, nên gộp hoặc bỏ", "Cần thêm nhiều món canh khác nhau vào game", "Cần thêm một thanh nữa để người chơi bận"], a: 1, e: "Nếu một việc giải được cả hai thanh thì hai thanh đó không tạo thêm quyết định nào; gộp lại hoặc bỏ một." },
      { q: "300 gỗ, chặt 5 gỗ mỗi phút. Mất bao lâu, và vấn đề là gì?", o: ["30 phút, vừa đủ cho một bước nâng cấp lớn", "6 phút, quá nhanh nên mất cảm giác cố gắng", "15 phút, chấp nhận được với một bước nhỏ", "60 phút chặt cây, thành việc chứ không vui"], a: 3, e: "300 ÷ 5 = 60 phút. Cần công cụ thu nhanh hơn, giảm số lượng, hoặc trộn nhiều loại tài nguyên từ nhiều vùng." },
      { q: "150 công thức mà phần lớn chỉ khác chỉ số nên sửa thế nào?", o: ["Thêm công thức cho đủ 300 món mới", "Giữ nguyên vì nhiều món là đủ sâu", "Ít món hơn, mỗi tầng mở việc mới", "Bỏ hẳn chế tạo khỏi game sinh tồn"], a: 2, e: "Mỗi công thức mới nên mở một việc mới làm được (đi vùng lạnh, đào đá cứng), gắn với một vùng đất mới." },
      { q: "Luật “chết là mất cả căn cứ” nên đổi thế nào?", o: ["Rơi đồ đang mang, giữ căn cứ nguyên vẹn", "Mất cả căn cứ lẫn công thức để thêm căng thẳng", "Không phạt gì, hồi sinh ngay tại chỗ đã chết", "Mất một nửa căn cứ, chọn ngẫu nhiên mỗi lần"], a: 0, e: "Phạt đồ đang mang tạo căng thẳng mà không xoá hàng chục giờ chơi; ai muốn khó thì chọn chế độ chết hẳn." },
      { q: "Đêm đầu tiên tới sau 3 phút có vấn đề gì?", o: ["Đêm quá dài so với độ dài của ban ngày", "Người mới chưa kịp học cách qua đêm", "Người chơi có quá nhiều thời gian rảnh rỗi", "Quái ban đêm sẽ trở nên quá yếu và quá dễ"], a: 1, e: "Ngày đầu nên đủ dài để người mới học lửa và chỗ ở; ví dụ ngày 8 phút, đêm 4 phút." }
    ]
  };

  G.references = G.references || {};
  G.references.g17 = {
    play: ["Don't Starve (ba thanh kéo ba hướng, đêm tối và mùa)", "Minecraft (chế độ sinh tồn, cây chế tạo theo vật liệu)", "Valheim (tầng tài nguyên gắn vùng đất, rơi đồ ở bia mộ)", "Subnautica (sinh tồn khám phá có cốt truyện)", "RimWorld (sinh tồn thuộc địa, nhu cầu và tâm trạng của từng người)", "7 Days to Die (đợt quái định kỳ thử thách căn cứ)", "This War of Mine (sinh tồn kể chuyện, lựa chọn đạo đức)"],
    read: ["Designing Games – Tynan Sylvester (người làm RimWorld viết về hệ thống và cảm xúc)", "Advanced Game Design: A Systems Approach – Michael Sellers (vòng lặp và hệ thống tài nguyên)", "A Theory of Fun for Game Design – Raph Koster (học và làm chủ)", "Kênh Game Maker's Toolkit – Mark Brown (nhiều video về vòng lặp và tiến triển)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      maslow43: { t: "A theory of human motivation (Psychological Review)", by: "Abraham Maslow", y: 1943 }
    });
    I.g17 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.maslow43, S.ikea, S.endowment, S.prospect, S.kivetz06, S.sdtGames, S.sylvester, S.sellers, S.koster, S.gmtk].filter(Boolean),
      note: "Tốc độ tụt của thanh nhu cầu, độ dài ngày đêm, số tài nguyên và thời gian cày trong bài là số minh hoạ (đã tính lại), không phải số của một game cụ thể."
    };
  }
})();
