// Đào sâu các bài lộ trình chính (phần 3): bài 16–22.
window.GD = window.GD || {};

GD.deepen("l16", `
<h3>Vì sao câu chuyện trong game chạm tới người chơi: góc nhìn tâm lý</h3>
<p>Nghiên cứu về <b>sự cuốn vào câu chuyện</b> (narrative transportation, Green &amp; Brock, 2000) cho thấy khi đã “chìm” vào một câu chuyện, người ta bớt soi lỗi và cảm xúc mạnh hơn. Game có thêm một thứ sách và phim không có: <b>người chơi tự làm</b>. Câu chuyện mình góp tay tạo ra được nhớ và quý hơn (gần với hiệu ứng IKEA ở bài <a href="#/bai/ps6">Thiên kiến</a>), và lựa chọn có hệ quả nuôi nhu cầu Tự chủ (bài <a href="#/bai/ps3">Động lực</a>).</p>
<p>Kể chuyện bằng môi trường dựa vào khả năng <b>tự suy luận</b> của não: ta thấy vài đồ vật và tự lấp chỗ trống thành một câu chuyện. Câu chuyện tự suy ra được nhớ lâu hơn câu chuyện được kể thẳng, vì người chơi đã bỏ công nghĩ.</p>
<div class="case"><b>Case study: Gone Home</b><p>Gone Home (2013) gần như không có nhân vật xuất hiện trên màn hình. Người chơi đi qua một ngôi nhà trống, đọc thư, xem đồ đạc, và tự ghép lại câu chuyện của một gia đình. Không có chiến đấu, không có lựa chọn phân nhánh, nhưng nhiều người chơi kể lại câu chuyện như thể họ tự khám phá ra nó, đúng vì họ đã tự suy luận.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Câu chuyện hay thì cần nhiều cắt cảnh.”</b> Cắt cảnh lấy quyền điều khiển khỏi tay người chơi; câu chuyện mạnh nhất thường đến từ việc họ tự làm hoặc tự suy ra.</li>
<li><b>“Lựa chọn phải đổi kết thúc mới có ý nghĩa.”</b> Hệ quả nhỏ mà thế giới nhớ (một nhân vật nhắc lại) đã đủ tạo cảm giác tự chủ.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Kể chuyện qua môi trường tôn trọng người chơi nhưng nhiều người sẽ bỏ lỡ; kể thẳng chắc chắn ai cũng hiểu nhưng kém sâu. Nhiều game làm cả hai: mạch chính kể rõ, chi tiết sâu để người tò mò tự tìm.</p>`,
{ q: "Vì sao câu chuyện người chơi tự suy ra từ môi trường thường được nhớ lâu?", o: ["Vì có nhiều chữ hơn", "Vì người chơi đã bỏ công suy luận, giống việc tự làm ra thì quý hơn", "Vì có nhạc nền", "Vì ngắn hơn"], a: 1, e: "Kể chuyện bằng môi trường dựa vào khả năng tự lấp chỗ trống của não." });

GD.deepen("l17", `
<h3>Vì sao dữ liệu và designer đều có thể sai: góc nhìn tâm lý</h3>
<p>Người chơi nói một đằng làm một nẻo (bài Prototype), nên dữ liệu hành vi rất quý. Nhưng dữ liệu cũng có bẫy: <b>thiên kiến kẻ sống sót</b> (chỉ đo những người còn chơi, quên những người đã bỏ đi trước khi kịp gửi dữ liệu), và <b>thiên kiến xác nhận</b> của chính designer (tìm số liệu ủng hộ điều mình đã tin). Khi người chơi biết mình đang bị quan sát, họ cũng có thể cư xử khác đi; mức độ của hiệu ứng này còn tranh luận, nhưng đủ để cẩn thận.</p>
<p>Cách chống: đặt câu hỏi và tiêu chí thành công <b>trước</b> khi xem số liệu, đo cả những người bỏ đi, và kết hợp số liệu (cái gì, ở đâu) với quan sát (vì sao).</p>
<div class="case"><b>Case study: phòng nghiên cứu người dùng của Halo 3</b><p>Một bài báo của tạp chí Wired (2007) mô tả cách Microsoft và Bungie thử nghiệm Halo 3: hàng nghìn giờ chơi thử trong phòng lab, ghi lại vị trí người chơi chết, rồi vẽ bản đồ nhiệt lên từng màn. Khi một khu có quá nhiều cái chết dồn vào một chỗ, đội xem lại video người chơi để hiểu vì sao, rồi sửa bố cục hoặc kẻ địch. Số liệu chỉ chỗ, quan sát giải thích lý do.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Có số liệu thì không cần quan sát.”</b> Số liệu cho biết người chơi bỏ ở đâu, không cho biết vì sao.</li>
<li><b>“A/B test thắng là đúng mãi.”</b> Kết quả ngắn hạn (bấm mua nhiều hơn) có thể làm hại dài hạn (người chơi rời game).</li>
</ul>
<h3>Đánh đổi</h3>
<p>Thu thập nhiều dữ liệu cho bức tranh đầy đủ nhưng tốn công phân tích và đặt ra câu hỏi về quyền riêng tư. Chỉ ghi những sự kiện trả lời được câu hỏi bạn đã đặt.</p>`,
{ q: "“Thiên kiến kẻ sống sót” trong dữ liệu game là gì?", o: ["Chỉ người chơi giỏi mới chơi game", "Chỉ đo những người còn chơi, bỏ sót những người đã rời đi trước khi gửi dữ liệu", "Dữ liệu luôn đúng", "Người chơi nói dối"], a: 1, e: "Cần đo cả điểm người chơi bỏ đi, không chỉ người còn ở lại." });

GD.deepen("l18", `
<h3>Vì sao dự án luôn trễ: góc nhìn tâm lý</h3>
<p>Kahneman &amp; Tversky gọi đó là <b>ngụy biện lập kế hoạch</b> (planning fallacy): ta ước lượng thời gian cho việc của mình theo kịch bản suôn sẻ nhất, dù biết các dự án trước đều trễ. Buehler, Griffin &amp; Ross (1994) thấy sinh viên dự đoán thời gian làm luận văn quá lạc quan, kể cả khi được yêu cầu nghĩ tới các lần trễ trước.</p>
<p>Thêm hai thiên kiến khi cắt tính năng: <b>chi phí chìm</b> (đã làm 3 tuần nên tiếc không cắt) và <b>hiệu ứng IKEA</b> (tính năng mình làm ra luôn có vẻ quý hơn thực tế) (bài <a href="#/bai/ps6">Thiên kiến</a>). Cách chống: ước lượng dựa trên dự án tương tự đã xong (không phải cảm giác), thêm vùng đệm, và quyết định cắt dựa trên giá trị còn lại, không dựa trên công đã bỏ.</p>
<div class="case"><b>Case study: Stardew Valley</b><p>Eric Barone làm Stardew Valley gần như một mình trong khoảng bốn năm rưỡi trước khi phát hành (2016), lâu hơn nhiều so với dự tính ban đầu. Câu chuyện của game cho thấy cả hai mặt: phạm vi lớn với một người có thể làm được nếu đủ kiên trì, nhưng ngụy biện lập kế hoạch là thật, và với một studio có lương phải trả, trễ nhiều năm thường là dấu chấm hết.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Lần này sẽ khác.”</b> Đây chính là ngụy biện lập kế hoạch. Dùng số liệu dự án trước, không dùng cảm giác.</li>
<li><b>“Đã làm gần xong thì giữ lại.”</b> Công đã bỏ không phải lý do; chỉ giá trị với người chơi và chi phí còn lại mới quan trọng.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Cắt sớm giữ được hạn và chất lượng nhưng có thể bỏ lỡ một tính năng sẽ thành điểm nhấn. Giữ prototype nhỏ của tính năng bị cắt để thử lại ở bản cập nhật sau là cách cân bằng phổ biến.</p>`,
{ q: "Ngụy biện lập kế hoạch là gì?", o: ["Lập kế hoạch quá chi tiết", "Ước lượng thời gian theo kịch bản suôn sẻ nhất, dù các dự án trước đều trễ", "Không lập kế hoạch", "Cắt quá nhiều tính năng"], a: 1, e: "Cách chống: ước lượng theo dự án tương tự đã xong và thêm vùng đệm." });

GD.deepen("l19", `
<h3>Vì sao pillar giúp cả đội: góc nhìn tâm lý</h3>
<p>Một đội làm game đưa ra hàng nghìn quyết định nhỏ mỗi tuần. Không ai giữ được toàn bộ tầm nhìn trong trí nhớ làm việc (bài <a href="#/bai/ps2">Trí nhớ và học</a>). Pillar ngắn, dễ nhớ tạo ra một <b>mô hình tư duy chung</b>: mỗi người tự hỏi “cái này có phục vụ pillar không?” mà không cần đợi lead trả lời.</p>
<p>Pillar cũng là cách đặt <b>lời hứa cảm xúc</b> với người chơi: một câu “chơi game này bạn sẽ cảm thấy ___”. Mọi tính năng không nuôi lời hứa đó là ứng viên cắt, kể cả khi nó hay.</p>
<div class="case"><b>Case study: “chiến đấu tiến lên” của DOOM (2016)</b><p>Đội làm DOOM (2016) đã nói về ý tưởng “push-forward combat”: người chơi phải lao vào giao tranh thay vì nấp. Cơ chế phục vụ thẳng ý đó: hạ kẻ địch bằng đòn kết liễu (glory kill) rơi ra máu, hạ bằng cưa máy rơi ra đạn. Muốn sống thì phải tiến lên. Một câu định hướng rõ khiến cả hệ thống máu, đạn, kẻ địch, màn chơi cùng kéo về một cảm giác.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Pillar càng nhiều càng đầy đủ.”</b> Quá 5 pillar thì không ai nhớ, và chúng bắt đầu mâu thuẫn nhau.</li>
<li><b>“Pillar đặt một lần là xong.”</b> Pillar có thể sửa khi prototype cho thấy cảm xúc thật khác dự kiến, nhưng sửa có chủ đích và báo cả đội.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Pillar chặt giúp game có bản sắc rõ nhưng loại bớt người chơi và ý tưởng hay. Pillar lỏng thì dễ đồng thuận nhưng không giúp quyết định.</p>`,
{ q: "Vì sao pillar ngắn, dễ nhớ giúp cả đội ra quyết định?", o: ["Vì dễ in ra", "Vì tạo mô hình tư duy chung, mỗi người tự kiểm tra quyết định mà không cần hỏi lead", "Vì giảm số người trong đội", "Vì thay thế tài liệu"], a: 1, e: "Không ai nhớ được toàn bộ tầm nhìn; pillar là bản rút gọn ai cũng giữ được." });

GD.deepen("l20", `
<h3>Vì sao live ops dễ trượt sang thao túng: góc nhìn tâm lý</h3>
<p>Live ops dùng nhiều cơ chế tâm lý mạnh nhất: lịch thưởng biến đổi và thói quen (bài <a href="#/bai/ps4">Phần thưởng</a>), né mất mát với chuỗi đăng nhập và đồ giới hạn thời gian, chi phí chìm với battle pass đã mua (bài <a href="#/bai/ps6">Thiên kiến</a>). Một hiệu ứng nữa: <b>tiến độ được tặng sẵn</b> (endowed progress). Nunes &amp; Drèze (2006) phát thẻ tích điểm rửa xe: thẻ cần 8 dấu, và thẻ 10 dấu nhưng tặng sẵn 2 dấu. Nhóm được tặng sẵn hoàn thành nhiều hơn rõ rệt, dù số dấu thật cần làm như nhau. Battle pass mở đầu bằng vài cấp miễn phí dùng đúng hiệu ứng này.</p>
<p>Ranh giới đạo đức: các cơ chế này có giúp người chơi tận hưởng game, hay chỉ khiến họ chơi vì sợ mất và tiêu tiền vì áp lực?</p>
<div class="case"><b>Case study: thẻ rửa xe và battle pass</b><p>Thí nghiệm của Nunes &amp; Drèze cho thấy cảm giác “đã đi được một đoạn” thúc đẩy người ta đi tiếp. Nhiều battle pass hiện đại cho người chơi vài cấp đầu rất nhanh hoặc tặng sẵn tiến độ khi mua: một cách dùng tâm lý hợp lý nếu phần thưởng có giá trị thật, nhưng thành áp lực nếu kết hợp với đếm ngược và “mua cấp để kịp hết mùa”.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Giữ chân cao là game tốt.”</b> Giữ chân bằng nghĩa vụ và sợ mất khác với giữ chân vì người chơi muốn quay lại.</li>
<li><b>“Người chơi tự chọn trả tiền nên không có vấn đề.”</b> Khi thiết kế cố ý khai thác thiên kiến, đặc biệt với người chưa thành niên, lựa chọn đó không hoàn toàn tự do.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Live ops nhịp dày giữ cộng đồng sôi động nhưng làm người chơi kiệt sức và tốn chi phí nội dung. Nhịp thưa, có tuần nghỉ, làm số liệu ngắn hạn thấp hơn nhưng giữ được người chơi lâu dài.</p>`,
{ q: "Hiệu ứng “tiến độ được tặng sẵn” (Nunes & Drèze, 2006) cho thấy điều gì?", o: ["Người ta thích quà", "Cảm giác đã đi được một đoạn thúc đẩy người ta hoàn thành, dù khối lượng thật như nhau", "Thẻ tích điểm vô dụng", "Người chơi ghét battle pass"], a: 1, e: "Battle pass mở đầu bằng vài cấp nhanh dùng đúng hiệu ứng này." });

GD.deepen("l21", `
<h3>Vì sao người chơi online cư xử khác ngoài đời: góc nhìn tâm lý</h3>
<p>John Suler (2004) mô tả <b>hiệu ứng mất kiềm chế trực tuyến</b> (online disinhibition): ẩn danh, không thấy mặt người kia, không có hậu quả tức thì khiến người ta nói những điều không bao giờ nói trực tiếp. Thêm vào đó, <b>so sánh xã hội</b> (Festinger, 1954) làm thứ hạng và thắng thua chạm vào lòng tự trọng: thua trước mặt người khác đau hơn thua một mình, và người ta dễ đổ lỗi cho đồng đội (thiên kiến tự đề cao ở bài <a href="#/bai/ps6">Thiên kiến</a>).</p>
<p>Thiết kế vì vậy ảnh hưởng hành vi: giảm kênh tấn công cá nhân, tăng cách giao tiếp hữu ích, và thưởng hành vi tốt để nuôi nhu cầu Gắn kết (bài <a href="#/bai/ps3">Động lực</a>).</p>
<div class="case"><b>Case study: hệ thống ping của Apex Legends và khen thưởng của Overwatch</b><p>Apex Legends (2019) có hệ thống ping cho phép báo vị trí kẻ địch, vật phẩm, hướng đi chỉ bằng một nút, kèm câu thoại của nhân vật. Người chơi phối hợp được mà không cần mở mic, giảm cơ hội nói lời khó nghe. Overwatch (2018) thêm hệ thống khen (endorsement) để người chơi ghi nhận đồng đội tốt sau trận: một cách thưởng hành vi tích cực thay vì chỉ phạt hành vi xấu.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Toxic là do người chơi xấu.”</b> Thiết kế (ẩn danh, áp lực thứ hạng, kênh chat mở) làm hành vi xấu dễ xảy ra hơn với cả người bình thường.</li>
<li><b>“Chỉ cần phạt nặng.”</b> Phạt cần thiết nhưng thưởng hành vi tốt và giảm cơ hội gây hại cũng quan trọng.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Hạn chế giao tiếp giảm độc hại nhưng làm mất phần “vui với người”. Nhiều game mặc định tắt chat với người lạ nhưng giữ ping và chat cho nhóm bạn.</p>`,
{ q: "Hiệu ứng mất kiềm chế trực tuyến (Suler, 2004) giải thích điều gì?", o: ["Vì sao game online lag", "Vì sao ẩn danh và không thấy mặt khiến người ta nói điều không nói trực tiếp", "Vì sao người chơi thích xếp hạng", "Vì sao người chơi mua skin"], a: 1, e: "Thiết kế giao tiếp (ping, khen) giảm cơ hội cho hành vi này." });

GD.deepen("l22", `
<h3>Vì sao đội giỏi không chỉ là tập hợp người giỏi: góc nhìn tâm lý</h3>
<p>Amy Edmondson (1999) nghiên cứu các nhóm làm việc và đưa ra khái niệm <b>an toàn tâm lý</b> (psychological safety): niềm tin rằng mình có thể nói ra sai sót, ý tưởng dở, câu hỏi “ngớ ngẩn” mà không bị trừng phạt. Dự án Aristotle của Google (công bố 2015) khi tìm điều gì làm nên nhóm hiệu quả cũng xếp an toàn tâm lý đứng đầu. Trong làm game, nơi phải thử sai liên tục, đội không an toàn sẽ giấu vấn đề tới khi quá muộn.</p>
<p>Lead cũng chịu các thiên kiến như ai: thiên kiến xác nhận khi duyệt thiết kế của mình, hiệu ứng IKEA với ý tưởng của mình. Buổi duyệt tốt tách ý kiến khỏi người đưa ra nó và hỏi “người chơi sẽ cảm thấy gì?” thay vì “tôi có thích không?”.</p>
<div class="case"><b>Case study: Braintrust của Pixar</b><p>Trong sách <i>Creativity, Inc.</i>, Ed Catmull mô tả “Braintrust”: các buổi họp định kỳ nơi đạo diễn trình bày phim đang làm dở và nhận góp ý thẳng thắn từ những người làm phim giàu kinh nghiệm. Quy tắc then chốt: Braintrust <b>không có quyền ra lệnh</b>, đạo diễn tự quyết định nghe gì. Nhờ vậy góp ý thẳng mà không thành áp đặt, và người trình bày không phải tự vệ.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Lead giỏi là người có câu trả lời.”</b> Lead giỏi tạo môi trường để câu trả lời tốt nhất xuất hiện, kể cả từ người mới.</li>
<li><b>“An toàn tâm lý nghĩa là không chỉ trích.”</b> Ngược lại: an toàn là để chỉ trích thẳng thắn về công việc mà không sợ bị tấn công cá nhân.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Thảo luận mở giúp ý tưởng tốt lên, nhưng cần một người quyết cuối cùng để không bàn mãi. Tách rõ “thời gian góp ý” và “thời điểm quyết định” giúp có cả hai.</p>`,
{ q: "“An toàn tâm lý” trong một đội là gì?", o: ["Không ai bị chỉ trích", "Niềm tin rằng có thể nói ra sai sót và ý tưởng mà không bị trừng phạt", "Lương cao", "Làm việc ở nhà"], a: 1, e: "Nó giúp vấn đề được nói ra sớm, điều sống còn khi làm game phải thử sai liên tục." });
