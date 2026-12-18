// Bài thể loại: Game kinh dị (g9). Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn.
// Nạp sau data/genres.js và data/sources.js.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((x) => x.id === "g9")) return;

  G.genres.push({
    id: "g9", lane: "genre", tier: 3, time: "60 phút",
    title: "Game kinh dị",
    summary: "Nỗi sợ trong game không đến từ quái vật xấu xí mà từ việc chờ đợi, không chắc chắn và cảm giác yếu đuối. Bài này dạy cách dựng nhịp căng – thả, thiết kế quái vật, dùng âm thanh, ánh sáng và giữ nỗi sợ sau nhiều lần chết.",
    goals: [
      "Phân biệt lo sợ chờ đợi, hoảng sợ và ghê sợ, và biết vì sao chờ đợi mạnh hơn lúc lộ diện",
      "Dựng đường căng – thả cho một màn chơi 10 phút và chia ngân sách cú hù",
      "Thiết kế quái vật theo các trạng thái hành vi, có tín hiệu âm thanh cho từng trạng thái",
      "Giữ nỗi sợ khi người chơi chết nhiều lần và thêm tuỳ chọn cho người dễ bị sốc"
    ],
    body: `
<h3>Nỗi sợ có ba loại</h3>
<p>Người làm game kinh dị hay chia nỗi sợ thành ba loại, mỗi loại dùng công cụ khác nhau:</p>
<table><tr><th>Loại</th><th>Cảm giác</th><th>Ví dụ trong game</th><th>Kéo dài</th></tr>
<tr><td><b>Lo sợ chờ đợi</b> (dread)</td><td>Biết có gì đó sắp tới nhưng chưa biết là gì, lúc nào</td><td>Hành lang tối, tiếng bước chân ở tầng trên</td><td>Vài phút đến cả chương</td></tr>
<tr><td><b>Hoảng sợ</b> (terror, startle)</td><td>Giật mình khi mối đe doạ lộ ra đột ngột</td><td>Quái lao ra khỏi tủ</td><td>Vài giây</td></tr>
<tr><td><b>Ghê sợ</b> (horror, disgust)</td><td>Ghê tởm, khó chịu khi nhìn rõ thứ đáng sợ</td><td>Thấy rõ hình dạng con quái</td><td>Ngắn, nhanh nhờn</td></tr></table>
<p>Quy tắc quan trọng nhất của thể loại: <b>chờ đợi mạnh hơn lúc lộ diện</b>. Khi người chơi đã nhìn rõ con quái, trí tưởng tượng thôi làm việc. Một cánh cửa khép hờ đáng sợ hơn thứ đứng sau nó. Vì vậy phần lớn thời gian của một game kinh dị là dựng lo sợ chờ đợi, còn hoảng sợ và ghê sợ chỉ là điểm nhấn.</p>
<p>Nhà văn Stephen King (Danse Macabre, 1981) cũng xếp ba tầng tương tự, theo thứ tự từ cao xuống thấp: cảm giác rợn khi chưa thấy gì (ông gọi là terror), cú sốc khi nhìn thấy thứ đáng sợ (horror), và ghê tởm (revulsion). Tên gọi khác nhau giữa các tác giả, nhưng ý chung là một: thứ chưa thấy mạnh hơn thứ đã thấy.</p>

<h3>Nhịp căng – thả</h3>
<p>Không ai sợ mãi được. Căng thẳng kéo dài quá lâu sẽ thành mệt mỏi rồi thành chai lì. Game kinh dị chạy theo chu kỳ: <b>yên → dồn → đỉnh → thả → yên</b>. Khoảng yên không phải chỗ nghỉ thừa: nó làm lần dồn sau mạnh hơn, giống tiếng nói to nghe rõ hơn sau im lặng.</p>
<p><b>Ví dụ đường căng một màn 10 phút</b> (game tự nghĩ ra, mức căng tính trên thang 1–10):</p>
<table><tr><th>Phút</th><th>Chuyện gì xảy ra</th><th>Công cụ</th><th>Mức căng</th></tr>
<tr><td>0–1</td><td>Phòng có đèn, có điểm lưu, nhặt một cuộn băng</td><td>Nhạc nhẹ, ánh sáng ấm</td><td>2</td></tr>
<tr><td>1–3</td><td>Hành lang tối, đèn pin chập chờn, tiếng nước nhỏ giọt</td><td>Âm thanh môi trường, tầm nhìn hẹp</td><td>4</td></tr>
<tr><td>3–4</td><td>Nghe tiếng kéo lê ở phòng bên, rồi im bặt</td><td>Âm thanh ngoài khung hình</td><td>6</td></tr>
<tr><td>4–6</td><td>Phải đi qua phòng đó để lấy chìa khoá; không thấy gì</td><td>Chờ đợi, không có gì xảy ra</td><td>7</td></tr>
<tr><td>6–7</td><td>Quay ra thì cửa đã đóng; quái xuất hiện cuối hành lang</td><td>Một tiếng nhạc giật (stinger), lộ diện một phần</td><td>9</td></tr>
<tr><td>7–8</td><td>Chạy trốn, trốn vào tủ, nghe nó đi ngang</td><td>Rượt đuổi, nhịp thở của nhân vật</td><td>10</td></tr>
<tr><td>8–10</td><td>Tới phòng an toàn, nhạc lưu game vang lên</td><td>Thả: ánh sáng, nhạc dịu, đồ tiếp tế</td><td>2</td></tr></table>
<p>Để ý phút 4–6: <b>không có gì xảy ra</b> nhưng mức căng vẫn tăng. Đó là lo sợ chờ đợi làm việc. Nếu cho quái nhảy ra ngay ở phút 3, người chơi giật mình một giây rồi thôi.</p>

<h3>Yếu đuối và sức mạnh</h3>
<p>Người chơi sợ khi họ tin mình <b>có thể thua</b>. Càng mạnh, họ càng bớt sợ. Mỗi game kinh dị chọn một chỗ trên thanh trượt:</p>
<ul>
<li><b>Không đánh được</b> (Amnesia: The Dark Descent, Outlast): chỉ chạy và trốn. Sợ nhất, nhưng dễ thành “né mãi rồi chán” nếu không có gì khác để làm.</li>
<li><b>Kinh dị sinh tồn</b> (survival horror: Resident Evil bản đầu, Signalis): có vũ khí nhưng <b>thiếu đạn, thiếu thuốc, túi đồ nhỏ</b>. Mỗi viên đạn là một quyết định: bắn con này hay chạy vòng qua?</li>
<li><b>Kinh dị hành động</b> (action horror: Dead Space, Resident Evil 4): đủ sức đánh, nỗi sợ đến từ áp lực, quái dồn tới và hình ảnh ghê.</li>
</ul>
<p>Thiếu tài nguyên tạo sợ vì nó biến mỗi trận đánh thành một <b>cái giá</b>. Nhưng thiếu quá thì người chơi rơi vào ngõ cụt (hết đạn trước trùm, không thể đi tiếp). Cách làm phổ biến là “thiếu mà đủ”: cảm giác luôn sắp cạn nhưng game kín đáo bù thêm khi người chơi thật sự túng.</p>

<h3>Quái vật và kẻ săn đuổi</h3>
<p>Quái đáng sợ nhất thường là thứ <b>không thể đánh bại</b> và <b>đi tìm người chơi</b> (kẻ săn đuổi, stalker): Nemesis, Mr. X trong Resident Evil, con Alien trong Alien: Isolation. Thiết kế loại quái này bằng các <b>trạng thái hành vi</b>, mỗi trạng thái có tín hiệu riêng để người chơi đọc được:</p>
<table><tr><th>Trạng thái</th><th>Nó làm gì</th><th>Tín hiệu cho người chơi</th></tr>
<tr><td>Lang thang</td><td>Đi tuần ở vùng gần người chơi, không biết họ ở đâu</td><td>Tiếng bước đều, xa</td></tr>
<tr><td>Nghi ngờ</td><td>Nghe tiếng động, đi tới chỗ đó xem</td><td>Một tiếng gầm ngắn, bước chậm lại</td></tr>
<tr><td>Săn</td><td>Đã thấy người chơi, đuổi theo</td><td>Nhạc rượt đuổi, tiếng chạy</td></tr>
<tr><td>Mất dấu</td><td>Lục soát quanh chỗ cuối cùng thấy người chơi</td><td>Tiếng mở tủ, lật đồ, đánh hơi</td></tr>
<tr><td>Rút lui</td><td>Bỏ đi một lúc để người chơi thở</td><td>Tiếng xa dần, nhạc tắt</td></tr></table>
<p>Trạng thái <b>rút lui</b> rất quan trọng: không có nó thì kẻ săn đuổi biến cả màn thành một trận rượt bất tận, người chơi kiệt sức chứ không sợ. Kẻ săn đuổi cũng phải <b>công bằng</b>: người chơi bị bắt phải hiểu vì sao (mình chạy gây tiếng động, mình đứng ngoài chỗ trốn quá lâu).</p>

<h3>Âm thanh là công cụ chính</h3>
<ul>
<li><b>Im lặng:</b> tắt nhạc làm người chơi nghe kỹ hơn và tự bịa ra tiếng động. Im lặng ngay trước biến cố mạnh hơn nhạc dồn.</li>
<li><b>Âm thanh ngoài khung hình:</b> tiếng động ở chỗ không nhìn thấy (sau lưng, tầng trên, trong tường) buộc người chơi tưởng tượng. Âm thanh vòm và tiếng vọng cho biết hướng và khoảng cách.</li>
<li><b>Tiếng nhạc giật</b> (stinger): một tiếng chói, ngắn khi lộ diện. Dùng ít, nếu không người chơi quen và bỏ qua.</li>
<li><b>Âm thanh mang thông tin:</b> tiếng thở của nhân vật nhanh dần khi quái tới gần, tiếng đèn pin rè khi pin yếu. Âm thanh vừa doạ vừa giúp người chơi ra quyết định.</li>
</ul>

<h3>Ánh sáng, bóng tối và tầm nhìn</h3>
<p>Bóng tối đáng sợ vì nó che thông tin, không phải vì nó màu đen. Giới hạn tầm nhìn bằng đèn pin hẹp, sương mù (Silent Hill), góc máy cố định (Resident Evil bản đầu) hoặc camera đeo vai che một phần màn hình. Biến ánh sáng thành <b>tài nguyên</b>: dầu đèn cạn dần, đèn pin cần pin, bật đèn thì quái dễ thấy mình. Lúc đó người chơi phải chọn giữa “thấy đường” và “được an toàn”. Luôn giữ đường đi chính đọc được: tối để sợ, không phải tối để lạc.</p>

<h3>Cú hù (jump scare): ít mà đúng chỗ</h3>
<p>Cú hù là tiếng trống lớn trong bản nhạc. Đánh liên tục thì thành tiếng ồn. Ba quy tắc: <b>(1) phải có dồn trước</b>, cú hù không có lo sợ chờ đợi phía trước chỉ là làm giật mình rẻ tiền; <b>(2) có khoảng lắng sau</b> để người chơi hoàn hồn và tự cười mình; <b>(3) đánh lừa kỳ vọng</b>: khi người chơi đã đoán quái sẽ ra từ tủ, hãy để tủ trống và cho tiếng động ở sau lưng. Có nhiều cú hù giả (con mèo, tấm rèm) làm người chơi mất cảnh giác, nhưng nếu toàn giả thì người chơi thôi tin.</p>

<h3>Kinh dị tâm lý và môi trường không đáng tin</h3>
<p>Silent Hill 2 và P.T. đáng sợ vì <b>thế giới không giữ luật</b>: hành lang lặp lại nhưng mỗi vòng sai đi một chút, căn phòng vừa đi qua đã đổi chỗ, cánh cửa từng mở giờ không còn. Người chơi mất chỗ dựa cuối cùng là sự hiểu biết về không gian. Kỹ thuật hay dùng: đổi một chi tiết nhỏ khi người chơi quay lưng, lặp một căn phòng với sai khác tinh tế, cho quái mang ý nghĩa về tội lỗi của nhân vật. Nhưng phá luật quá nhiều thì người chơi thấy “gì cũng có thể xảy ra” và thôi quan tâm: phá một luật mỗi lần.</p>

<h3>Phòng an toàn và cái chết</h3>
<p><b>Phòng an toàn</b> (safe room) là khoảng thả trong nhịp: ánh sáng, nhạc dịu, chỗ lưu game. Nó làm mọi chỗ <i>ngoài</i> nó đáng sợ hơn. Đừng cho quái vào phòng an toàn, trừ một khoảnh khắc dựng có chủ đích, và chỉ một lần.</p>
<p><b>Cái chết giết nỗi sợ.</b> Lần đầu gặp quái thì sợ. Chết lần thứ năm ở cùng chỗ thì người chơi chỉ thấy bực và học thuộc kịch bản. Cách giữ sợ:</p>
<ul>
<li>Điểm lưu gần, chơi lại ngắn.</li>
<li>Quái chạy theo trạng thái hành vi, không theo kịch bản cứng, nên mỗi lần đi một đường khác.</li>
<li>Cú hù có kịch bản chỉ chạy một lần.</li>
<li>Sau nhiều lần chết ở cùng chỗ, kín đáo giảm áp lực (quái tuần xa hơn, thêm đồ tiếp tế).</li>
</ul>

<h3>Tuỳ chọn cho người dễ bị sốc</h3>
<p>Nên có: tắt nháy sáng, chỉnh rung màn hình, phụ đề ghi cả âm thanh quan trọng và hướng của nó (“[tiếng bước chân, bên trái]”), chế độ quái săn đuổi dễ hơn, cảnh báo nội dung, tạm dừng mọi lúc. Tuỳ chọn tốt không làm game bớt sợ với người muốn sợ; nó cho thêm người được bước vào.</p>

<div class="deep">
<h3>Vì sao người ta tự tìm đến nỗi sợ: góc nhìn tâm lý</h3>
<p><b>Không chắc chắn làm lo âu tăng.</b> Nghiên cứu về lo âu (ví dụ bài tổng quan của Grupe &amp; Nitschke, 2013) cho thấy một mối đe doạ <i>không đoán được</i> gây lo âu kéo dài hơn mối đe doạ biết trước. Đây là lý do lo sợ chờ đợi mạnh hơn lúc lộ diện: khi đã biết con quái ở đâu, não chuyển từ “canh chừng” sang “xử lý”.</p>
<p><b>Đánh giá mối đe doạ.</b> Theo Lazarus &amp; Folkman (1984), cảm giác căng thẳng phụ thuộc vào hai câu hỏi: “cái này có nguy hiểm không?” và “mình có đủ sức đối phó không?”. Game kinh dị chỉnh câu thứ hai: bớt đạn, bớt tầm nhìn, cho quái không giết được. Đưa súng mạnh cho người chơi là trả lời “có” cho câu hỏi đó, và nỗi sợ giảm theo.</p>
<p><b>Phản xạ giật mình.</b> Phản xạ giật mình (startle reflex) là phản ứng tự động với kích thích đột ngột, và nó mạnh hơn khi người ta đang ở trạng thái lo sợ (Lang, Bradley &amp; Cuthbert, 1990). Nói cách khác, cú hù chỉ thật sự “ăn” khi đã có dồn trước. Phản xạ này cũng quen dần khi bị lặp lại, nên cú hù dùng nhiều sẽ yếu đi.</p>
<p><b>Chuyển kích thích.</b> Zillmann (1971) mô tả việc sự hưng phấn của cơ thể từ một cảm xúc không tắt ngay mà “chảy” sang cảm xúc kế tiếp. Nỗi sợ còn sót lại làm cảm giác nhẹ nhõm khi tới phòng an toàn mạnh hơn. Đó là cơ sở tâm lý của nhịp căng – thả.</p>
<p><b>Khổ mà vui.</b> Rozin và cộng sự (2013) gọi việc thích những trải nghiệm tiêu cực trong vùng an toàn (ăn ớt cay, xem phim buồn, đi tàu lượn) là “khổ có lợi” (benign masochism): cơ thể báo nguy, nhưng đầu óc biết mình không thật sự gặp nguy, và cái khoảng cách đó gây thích thú.</p>
<p><b>Tò mò về điều đáng sợ.</b> Scrivner (2021) xây dựng thang đo tò mò bệnh hoạn (morbid curiosity): muốn biết về những thứ nguy hiểm như bạo lực, kẻ nguy hiểm hay hiện tượng siêu nhiên. Clasen (Why Horror Seduces, 2017) cho rằng truyện kinh dị là cách tập dượt an toàn với nỗi sợ. Một nghiên cứu ở nhà ma (Andersen và cộng sự, 2020) thấy niềm vui cao nhất ở mức sợ <i>vừa phải</i>: quá ít thì chán, quá nhiều thì khó chịu. Với người làm game: đích không phải “sợ nhất có thể” mà là giữ người chơi ở vùng sợ vừa đủ.</p>
<div class="case"><b>Mổ xẻ: Alien: Isolation (2014)</b><p>Cả game xoay quanh một con quái không giết được. Theo những gì đội làm game và các bài phân tích kể lại, con quái có hai lớp điều khiển: một lớp “đạo diễn” luôn biết người chơi ở đâu và kín đáo hướng con quái về vùng đó, và một lớp hành vi của chính con quái, chỉ biết những gì nó nghe và thấy. Nhờ vậy con quái luôn ở gần nhưng không gian lận khi bắt người chơi. Khi căng thẳng tích luỹ đủ lâu, đạo diễn cho con quái rút vào ống thông gió để người chơi thở. Con quái còn mở dần hành vi mới, như lục những chỗ trốn người chơi hay dùng. Bài học nghề: một kẻ săn đuổi hay cần cả “luôn ở gần” lẫn “biết lùi lại”, và phải công bằng để người chơi tin rằng mình bị bắt là do lỗi của mình.</p></div>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: thiết kế một chương kinh dị</h3>
<ol>
<li><b>Chọn nỗi sợ trung tâm:</b> bị săn, bị bỏ rơi, mất trí, cơ thể biến dạng, thứ quen thuộc trở nên lạ. Một chương, một nỗi sợ chính.</li>
<li><b>Chọn chỗ trên thanh yếu – mạnh</b> và viết luật tài nguyên (bao nhiêu đạn, bao nhiêu đèn, túi đồ mấy ô).</li>
<li><b>Vẽ đường căng</b> theo phút cho cả chương, đánh dấu đỉnh và khoảng thả.</li>
<li><b>Lập ngân sách cú hù:</b> bao nhiêu cú lớn, bao nhiêu cú giả, cách nhau ít nhất bao lâu.</li>
<li><b>Thiết kế quái theo trạng thái</b> kèm tín hiệu âm thanh cho mỗi trạng thái.</li>
<li><b>Làm âm thanh nhiều lượt:</b> lượt 1 chỉ có âm thanh môi trường, lượt 2 thêm tiếng của quái và tiếng mang thông tin, lượt 3 thêm nhạc và nhạc giật. Mỗi lượt chơi thử lại.</li>
<li><b>Thử với người thật:</b> quan sát mặt và tay (khựng lại, nghiêng người, buông tay cầm), ghi lại lúc người chơi nói “ôi” hay cười, đo nhịp tim bằng đồng hồ thông minh nếu có, rồi so với đường căng đã vẽ.</li>
</ol>
<h3>Ví dụ làm mẫu: “Trạm Nước Đen”</h3>
<p>Game giả định: kinh dị sinh tồn góc nhìn thứ nhất. Người chơi là kỹ thuật viên được cử tới một trạm đo nước bỏ hoang giữa vùng lũ. Trong nước có “Kẻ Lội”: một sinh vật không đánh được, săn bằng tai. <b>Luật chính:</b> lội nước tạo tiếng động, đi trên sàn khô thì im; đèn bão giúp nhìn nhưng làm Kẻ Lội tìm tới nhanh hơn. Nỗi sợ trung tâm: bị săn trong chính môi trường mình phải đi qua.</p>
<table><tr><th>Mục</th><th>Thiết kế</th></tr>
<tr><td>Chỗ trên thanh yếu – mạnh</td><td>Không vũ khí; có pháo sáng (tối đa 2) để đuổi Kẻ Lội 20 giây</td></tr>
<tr><td>Ngân sách cú hù (chương 40 phút)</td><td>3 cú lớn, 4 cú giả, mỗi cú lớn cách nhau ít nhất 8 phút</td></tr>
<tr><td>Trạng thái của Kẻ Lội</td><td>Lang thang (sóng nước xa) → nghi ngờ (bọt nổi, im lặng) → săn (tiếng rẽ nước nhanh) → mất dấu (tiếng cào dưới sàn) → rút lui (tiếng chìm xuống)</td></tr>
<tr><td>Phòng an toàn</td><td>Phòng máy phát trên tầng cao: có đèn điện, radio phát bản tin thời tiết</td></tr>
<tr><td>Khi chết nhiều lần</td><td>Sau 3 lần chết ở cùng đoạn, Kẻ Lội bắt đầu đi tuần xa hơn 5 mét, có thêm 1 pháo sáng</td></tr></table>
<p><b>Kiểm tra số:</b> 3 cú lớn cách nhau ít nhất 8 phút chiếm tối thiểu 16 phút giữa cú đầu và cú cuối, còn dư 24 phút cho dồn đầu chương và lắng cuối chương: đủ chỗ. Nếu muốn 6 cú lớn thì cần 40 phút chỉ cho khoảng cách, không còn chỗ dồn: phải cắt.</p>
<p><b>Thử với 5 người:</b> 4 người khựng lại ở đoạn lần đầu nghe bọt nổi rồi im (đúng chỗ đỉnh dồn đã vẽ). Có 2 người chết 4 lần ở cầu tàu và nói “biết trước rồi, không sợ nữa”: chuyển điểm lưu tới sát cầu tàu và cho Kẻ Lội đổi hướng tới mỗi lần.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Cú hù dồn dập, không có khoảng lắng, người chơi chai lì sau 15 phút.</li>
<li>Kẻ săn đuổi không bao giờ rút lui, màn chơi thành rượt đuổi bất tận.</li>
<li>Tối đến mức không thấy đường, người chơi lạc thay vì sợ.</li>
<li>Bắt chơi lại một đoạn dài sau mỗi lần chết, nỗi sợ thành bực bội.</li>
<li>Quái bắt người chơi mà họ không hiểu vì sao: thấy bị chơi xấu, không phải sợ.</li>
<li>Cho người chơi quá mạnh ở nửa sau, game kinh dị thành game bắn súng.</li>
<li>Tưởng quái càng ghê càng sợ: ghê thì khó chịu, thứ chưa thấy rõ mới đáng sợ.</li>
</ul>
<h3>Câu hỏi khi duyệt bài</h3>
<ul><li>Nỗi sợ trung tâm của chương này là gì, nói trong một câu?</li><li>Trên đường căng, khoảng thả ở đâu, dài bao lâu?</li><li>Mỗi cú hù lớn có dồn trước và lắng sau chưa?</li><li>Người chơi nghe thấy gì để biết quái đang ở trạng thái nào?</li><li>Chết lần thứ ba ở cùng chỗ thì người chơi thấy sợ hay thấy bực?</li><li>Người dễ bị sốc có tắt được nháy sáng và có phụ đề âm thanh không?</li></ul>
</div>`,
    takeaways: [
      "Lo sợ chờ đợi mạnh hơn lúc lộ diện; thứ chưa thấy rõ luôn đáng sợ hơn",
      "Nhịp căng – thả: khoảng yên làm lần dồn sau mạnh hơn; cú hù cần dồn trước và lắng sau",
      "Quái săn đuổi thiết kế theo trạng thái, mỗi trạng thái có tín hiệu âm thanh, và phải biết rút lui",
      "Cái chết lặp lại giết nỗi sợ: điểm lưu gần, quái không theo kịch bản cứng, cú hù chỉ chạy một lần"
    ],
    exercise: "Chọn một game kinh dị bạn từng chơi, ghi lại đường căng của 10 phút đầu theo từng phút (mức 1–10) và đánh dấu từng cú hù. Sau đó thiết kế một màn 10 phút cho game của bạn: nỗi sợ trung tâm, đường căng, ngân sách cú hù, các trạng thái của quái kèm tín hiệu âm thanh, và cách giữ sợ khi người chơi chết.",
    quiz: [
      { q: "Vì sao lo sợ chờ đợi thường mạnh hơn lúc quái lộ diện?", o: ["Vì người chơi thích nhìn thấy quái", "Vì trí tưởng tượng lấp chỗ trống", "Vì quái lộ diện tốn nhiều chi phí", "Vì nhạc nền chưa kịp bật lên to"], a: 1, e: "Khi chưa thấy rõ, người chơi tự tưởng tượng ra thứ đáng sợ nhất với họ. Lộ diện rồi thì não chuyển sang xử lý và nỗi sợ giảm." },
      { q: "Mỗi cú hù lớn cần 6 phút dồn trước và 4 phút lắng sau, không được chồng lên nhau. Chương 40 phút có tối đa bao nhiêu cú hù lớn?", o: ["2 cú", "3 cú", "4 cú", "10 cú"], a: 2, e: "Mỗi cú chiếm 6 + 4 = 10 phút. 40 : 10 = 4 cú. Trên thực tế nên ít hơn để có chỗ cho khám phá và giải đố." },
      { q: "Kẻ săn đuổi không thể đánh bại thiếu trạng thái nào sẽ làm màn chơi thành rượt đuổi bất tận?", o: ["Rút lui", "Nghi ngờ", "Lang thang", "Lục soát"], a: 0, e: "Không có lúc rút lui thì người chơi không bao giờ được thở; căng thẳng thành kiệt sức chứ không còn là sợ." },
      { q: "Người chơi chết 5 lần ở cùng một đoạn và nói “không sợ nữa”. Cách sửa nào đúng hướng nhất?", o: ["Thêm một cú hù to hơn ở đúng chỗ đó", "Tắt hẳn đèn ở đoạn đó cho tối hơn", "Bắt chơi lại từ đầu chương cho sợ", "Lưu gần hơn, quái đổi đường đi"], a: 3, e: "Lặp lại làm người chơi học thuộc kịch bản. Chơi lại ngắn và quái không đi cùng một đường giữ được sự không chắc chắn." },
      { q: "Theo ý “khổ có lợi” của Rozin và cộng sự (2013), vì sao người ta thích trải nghiệm đáng sợ?", o: ["Vì họ thật sự muốn được gặp nguy hiểm thật", "Vì cơ thể báo nguy nhưng biết là an toàn", "Vì game kinh dị thường ngắn và rẻ hơn", "Vì người chơi không hề cảm thấy sợ thật"], a: 1, e: "“Khổ có lợi” (benign masochism): thích thú đến từ khoảng cách giữa phản ứng của cơ thể và việc biết mình đang an toàn." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g9 = {
    ex: { title: "Một màn 10 phút của “Trạm Nước Đen”", html: `
<p><b>Nỗi sợ trung tâm:</b> bị săn trong chính dòng nước mình phải lội qua.</p>
<p><b>Chỗ trên thanh yếu – mạnh:</b> không vũ khí, tối đa 2 pháo sáng (đuổi Kẻ Lội 20 giây).</p>
<ul><li>0–1: phòng máy phát, radio, lưu game · mức 2</li>
<li>1–3: lội hành lang ngập tới gối, tiếng nước nhỏ giọt · mức 4</li>
<li>3–5: nghe bọt nổi ở phòng bơm, rồi im hẳn · mức 7</li>
<li>5–6: lấy van ở phòng bơm, không có gì xảy ra · mức 7</li>
<li>6–8: Kẻ Lội trồi lên giữa đường về, chạy lên bậc thang khô · mức 10</li>
<li>8–10: về phòng máy phát, radio lại phát bản tin · mức 2</li></ul>
<p><b>Ngân sách:</b> 1 cú lớn (phút 6), 1 cú giả (phút 2: một cái thùng nổi trôi va vào chân). <b>Khi chết:</b> điểm lưu ở chân cầu thang, Kẻ Lội đổi hướng tới mỗi lần.</p>` },
    steps: [
      "Viết nỗi sợ trung tâm của màn trong một câu",
      "Chọn chỗ trên thanh yếu – mạnh và ghi luật tài nguyên",
      "Vẽ đường căng theo phút (mức 1–10), đánh dấu đỉnh và khoảng thả",
      "Lập ngân sách cú hù: bao nhiêu cú lớn, bao nhiêu cú giả, cách nhau bao lâu",
      "Viết các trạng thái của quái và tín hiệu âm thanh cho từng trạng thái",
      "Viết cách giữ sợ khi người chơi chết nhiều lần"
    ],
    fields: [
      ["Nỗi sợ trung tâm và chỗ trên thanh yếu – mạnh", "Ví dụ: bị săn trong bóng tối · không vũ khí, đèn pin hết pin sau 5 phút", 3],
      ["Đường căng theo phút (phút · chuyện gì xảy ra · mức 1–10)", "0–1: phòng có đèn, lưu game · 2\n1–3: hành lang tối, tiếng nhỏ giọt · 4\n…", 7],
      ["Ngân sách cú hù và các trạng thái của quái kèm tín hiệu", "1 cú lớn, 1 cú giả · lang thang: bước xa · nghi ngờ: … · săn: … · rút lui: …", 5],
      ["Khi người chơi chết nhiều lần thì sao?", "Điểm lưu ở đâu, quái thay đổi gì, cú hù nào không chạy lại", 3]
    ],
    check: [
      "Có ít nhất một đoạn dồn mà không có gì xảy ra",
      "Mỗi cú hù lớn có dồn trước và khoảng lắng sau",
      "Có khoảng thả rõ (phòng an toàn hoặc lúc quái rút lui)",
      "Mỗi trạng thái của quái có một tín hiệu âm thanh khác nhau",
      "Chết lại không bắt chơi lại đoạn dài và không lặp y hệt"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g9 = {
    ctx: "Bản nháp màn đầu của một game kinh dị: người chơi vào bệnh viện bỏ hoang. Trong 10 phút có 7 cú hù (quái lao ra từ tủ, xác rơi từ trần, tiếng hét bất ngờ), nhạc dồn liên tục từ đầu tới cuối, cả màn rất tối, người chơi có súng trường với 200 viên đạn. Cuối màn có một con quái không giết được đuổi theo không ngừng. Chết thì chơi lại từ đầu màn.",
    qs: [
      { q: "7 cú hù trong 10 phút. Vấn đề chính là gì?", o: ["Hù quá dày, không có dồn và lắng", "Cú hù còn ít, cần thêm cho đủ sợ", "Cú hù đặt quá gần điểm lưu của màn", "Cú hù chưa có hình ảnh đủ ghê tởm"], a: 0, e: "Không có thời gian dồn trước và lắng sau, người chơi quen nhanh và mỗi cú sau yếu hơn cú trước. Giữ 1–2 cú lớn cho màn 10 phút." },
      { q: "Nhạc dồn liên tục từ đầu tới cuối. Nên sửa thế nào?", o: ["Tăng âm lượng nhạc ở đoạn cuối màn", "Đổi sang một bản nhạc dồn khác hơn", "Bỏ hết nhạc nền, chỉ giữ tiếng hù", "Để im lặng, tiếng môi trường dẫn"], a: 3, e: "Nhạc dồn mãi thành nền, người chơi không còn nghe. Im lặng và tiếng ngoài khung hình làm họ tự lắng nghe; nhạc để dành cho đỉnh." },
      { q: "Người chơi có 200 viên đạn. Điều này ảnh hưởng tới nỗi sợ thế nào?", o: ["Không ảnh hưởng vì quái vẫn rất ghê", "Người chơi thấy đủ sức nên bớt sợ", "Người chơi sợ hơn vì phải bắn nhiều", "Làm game khó hơn nên người chơi sợ"], a: 1, e: "Khi người chơi tin mình đủ sức đối phó, đánh giá mối đe doạ hạ xuống. Bớt đạn để mỗi phát bắn là một quyết định." },
      { q: "Màn rất tối. Khi nào bóng tối trở thành lỗi?", o: ["Khi nó che quái ở đoạn cao trào", "Khi nó làm màn chơi trông u ám", "Khi không còn thấy đường để đi", "Khi nó dùng cùng với tiếng động"], a: 2, e: "Tối để sợ chứ không phải tối để lạc. Đường đi chính phải đọc được bằng ánh sáng, màu hoặc âm thanh." },
      { q: "Quái không giết được đuổi theo không ngừng. Thêm gì để nó đáng sợ mà không làm người chơi kiệt sức?", o: ["Tăng tốc độ chạy cho con quái", "Trạng thái rút lui và mất dấu", "Thanh máu để người chơi bắn", "Thêm một con quái thứ hai đuổi"], a: 1, e: "Kẻ săn đuổi cần lúc lục soát và lúc bỏ đi để người chơi thở. Nhịp căng – thả giữ nỗi sợ lâu hơn rượt đuổi liên tục." },
      { q: "Chết thì chơi lại từ đầu màn 10 phút. Sau 3 lần chết ở đoạn cuối, người chơi đã lặp lại khoảng bao nhiêu phút?", o: ["Khoảng 3 phút", "Khoảng 10 phút", "Khoảng 30 phút", "Gần một giờ đồng hồ"], a: 2, e: "3 lần × gần 10 phút = khoảng 30 phút chơi lại cùng nội dung. Lúc đó người chơi thuộc hết cú hù và chỉ còn bực. Đặt điểm lưu ngay trước đoạn rượt đuổi." }
    ]
  };

  G.references = G.references || {};
  G.references.g9 = {
    play: [
      "Alien: Isolation (kẻ săn đuổi không giết được, biết lùi lại)",
      "Amnesia: The Dark Descent (không vũ khí, chỉ trốn và chạy)",
      "Resident Evil bản làm lại 2019 (tài nguyên thiếu, Mr. X đi tìm người chơi)",
      "Silent Hill 2 (sương mù, kinh dị tâm lý, quái mang ý nghĩa)",
      "Signalis (kinh dị sinh tồn túi đồ nhỏ, phòng an toàn)",
      "Darkwood (ngày khám phá, đêm cố thủ: nhịp căng – thả theo giờ)"
    ],
    read: [
      "Why Horror Seduces – Mathias Clasen (vì sao con người tìm đến nỗi sợ)",
      "Horror Video Games: Essays on the Fusion of Fear and Play – Bernard Perron biên tập",
      "Danse Macabre – Stephen King (ba tầng của nỗi sợ)",
      "Game Accessibility Guidelines (tuỳ chọn cho nháy sáng, phụ đề âm thanh)"
    ]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      grupe13: { t: "Uncertainty and anticipation in anxiety: an integrated neurobiological and psychological perspective (Nature Reviews Neuroscience)", by: "Dan Grupe, Jack Nitschke", y: 2013 },
      lazarus84: { t: "Stress, Appraisal, and Coping (sách)", by: "Richard Lazarus, Susan Folkman", y: 1984 },
      lang90: { t: "Emotion, attention, and the startle reflex (Psychological Review)", by: "Peter Lang, Margaret Bradley, Bruce Cuthbert", y: 1990 },
      zillmann71: { t: "Excitation transfer in communication-mediated aggressive behavior (Journal of Experimental Social Psychology)", by: "Dolf Zillmann", y: 1971 },
      rozin13: { t: "Glad to be sad, and other examples of benign masochism (Judgment and Decision Making)", by: "Paul Rozin và cộng sự", y: 2013 },
      scrivner21: { t: "The psychology of morbid curiosity: Development and initial validation of the morbid curiosity scale (Personality and Individual Differences)", by: "Coltan Scrivner", y: 2021 },
      clasen17: { t: "Why Horror Seduces (sách, Oxford University Press)", by: "Mathias Clasen", y: 2017 },
      andersen20: { t: "Playing with fear: A field study in recreational horror (Psychological Science)", by: "Marc Malmdorf Andersen và cộng sự", y: 2020 },
      perron09: { t: "Horror Video Games: Essays on the Fusion of Fear and Play (sách)", by: "Bernard Perron (biên tập)", y: 2009 },
      kingDanse: { t: "Danse Macabre (sách)", by: "Stephen King", y: 1981 }
    });
    I.g9 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.grupe13, S.lazarus84, S.lang90, S.zillmann71, S.rozin13, S.scrivner21, S.clasen17, S.andersen20, S.perron09, S.kingDanse, S.gag].filter(Boolean) };
  }
})();
