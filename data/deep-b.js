// Đào sâu các bài lộ trình chính (phần 2): bài 9–15.
window.GD = window.GD || {};

GD.deepen("l09", `
<h3>Vì sao tài liệu hay không được đọc: góc nhìn tâm lý</h3>
<p>Người đọc tài liệu cũng là “người dùng” với trí nhớ làm việc hẹp và chú ý có hạn (bài <a href="#/bai/ps2">Trí nhớ và học</a>). Nghiên cứu theo dõi mắt trên trang web của Nielsen Norman Group (2006) cho thấy người đọc thường quét theo hình chữ F: đọc kỹ vài dòng đầu, rồi chỉ lướt phần đầu các dòng sau. Đồng nghiệp của bạn đọc spec giữa hàng chục việc khác cũng làm đúng như vậy.</p>
<p>Người viết cũng mắc lời nguyền hiểu biết: thứ hiển nhiên với bạn (vì bạn đã nghĩ về nó nhiều tuần) không hiển nhiên với lập trình viên đọc lần đầu. Vì vậy: tóm tắt ở đầu, mỗi đoạn một ý, bảng thay cho đoạn văn, và kiểm tra bằng cách đếm câu hỏi người đọc phải hỏi lại.</p>
<div class="case"><b>Case study: thiết kế một trang của Stone Librande</b><p>Trong bài nói “One-Page Designs” (GDC 2010), Stone Librande (từng làm ở Maxis với Spore, SimCity) giới thiệu cách gói thiết kế một hệ thống vào <b>một trang lớn nhiều hình</b>: sơ đồ, chú thích ngắn, mũi tên, treo lên tường cho cả đội thấy. Lý do: người ta nhìn và hiểu hình nhanh hơn đọc văn bản dài, và một trang thì ai cũng đọc hết. Đó là cách giảm tải nhận thức cho người đọc tài liệu.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Tài liệu càng dài càng kỹ.”</b> Tài liệu dài mà không ai đọc thì không có tác dụng gì. Kỹ là đủ trường hợp biên, không phải đủ chữ.</li>
<li><b>“Viết xong là xong.”</b> Tài liệu không được cập nhật còn tệ hơn không có, vì đội sẽ làm theo thông tin sai.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Tài liệu ngắn, nhiều hình đọc nhanh nhưng dễ bỏ sót chi tiết; tài liệu chi tiết đầy đủ nhưng nặng. Cách phổ biến: một trang tổng quan nhiều hình, link tới bảng dữ liệu và phần chi tiết cho người cần.</p>`,
{ q: "Vì sao nên đặt tóm tắt ở đầu tài liệu?", o: ["Cho đẹp", "Người đọc thường đọc kỹ phần đầu rồi chỉ lướt phần sau", "Vì quy định", "Để tài liệu dài hơn"], a: 1, e: "Kiểu đọc quét chữ F: phần đầu được đọc nhiều nhất." });

GD.deepen("l10", `
<h3>Vì sao cân bằng không chỉ là toán: góc nhìn tâm lý</h3>
<p>Người chơi không cảm nhận sức mạnh bằng bảng tính. Họ cảm nhận bằng <b>con số bay lên, âm thanh, hiệu ứng, và vài trận gần nhất</b>. Một vũ khí cân bằng trên giấy nhưng tiếng yếu, hiệu ứng nhỏ sẽ bị coi là yếu. Một vũ khí vừa thắng hai trận may mắn sẽ bị coi là quá mạnh.</p>
<p>Thêm nữa, giảm sức mạnh (nerf) một món người chơi đang có chạm vào <b>né mất mát</b> và <b>hiệu ứng sở hữu</b> (bài <a href="#/bai/ps6">Thiên kiến</a>): mất sức mạnh đau hơn nhiều so với niềm vui khi một món khác được tăng (buff). Vì vậy nhiều đội ưu tiên tăng món yếu hơn là giảm món mạnh, khi có thể.</p>
<div class="case"><b>Case study: Hearthstone và hoàn lại khi giảm sức mạnh</b><p>Khi Blizzard giảm sức mạnh một lá bài trong Hearthstone, người chơi đang sở hữu lá đó thường được phép phân rã nó để nhận lại toàn bộ giá trị nguyên liệu trong một khoảng thời gian. Đây là cách giảm cảm giác mất mát: người chơi không bị phạt vì đã đầu tư vào một lá bài mà nhà phát triển quyết định thay đổi.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Bảng tính nói cân bằng thì người chơi sẽ thấy cân bằng.”</b> Cảm nhận phụ thuộc phản hồi hình, tiếng và trải nghiệm gần nhất.</li>
<li><b>“Cân bằng nghĩa là mọi lựa chọn mạnh như nhau.”</b> Cân bằng là mỗi lựa chọn có lúc đáng chọn; các lựa chọn khác nhau càng rõ càng tốt.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Cân bằng chặt làm game công bằng nhưng có thể nhạt: mọi thứ na ná nhau. Để một vài lựa chọn hơi mạnh trong thời gian ngắn tạo “meta” để người chơi khám phá và bàn luận, nhưng phải theo dõi để không thành lựa chọn duy nhất.</p>`,
{ q: "Vì sao giảm sức mạnh một món người chơi đang dùng thường gây phản ứng mạnh hơn tăng một món khác?", o: ["Vì người chơi không thích thay đổi màu", "Vì né mất mát và hiệu ứng sở hữu: mất thứ của mình đau hơn được thêm", "Vì món mạnh đắt hơn", "Không có khác biệt"], a: 1, e: "Vì vậy nhiều đội ưu tiên tăng món yếu, hoặc bù cho người chơi khi phải giảm." });

GD.deepen("l11", `
<h3>Vì sao người chơi tìm được đường: góc nhìn tâm lý</h3>
<p>Nhà quy hoạch Kevin Lynch (sách <i>The Image of the City</i>, 1960) phỏng vấn người dân và thấy họ nhớ thành phố qua 5 yếu tố: <b>đường</b>, <b>ranh giới</b>, <b>khu vực</b>, <b>nút giao</b>, <b>điểm mốc</b>. Level designer dùng đúng các yếu tố này: đường đi rõ, ranh giới ngăn người chơi lạc, khu vực có bản sắc riêng, điểm mốc nhìn thấy từ xa.</p>
<p>Thuyết <i>triển vọng – nơi ẩn náu</i> (prospect–refuge, Appleton, 1975) gợi ý con người thích chỗ vừa nhìn được xa vừa có chỗ che chắn. Trong game chiến đấu, những chỗ như vậy tự nhiên thành vị trí người chơi muốn đứng; designer có thể đặt chúng có chủ đích. Và vì chú ý có hạn (bài <a href="#/bai/ps1">Tri giác</a>), dẫn đường bằng ánh sáng, màu, chuyển động hiệu quả hơn mũi tên.</p>
<div class="case"><b>Case study: “quy tắc tam giác” của Zelda: Breath of the Wild</b><p>Trong bài nói tại GDC 2017, đội phát triển giải thích cách dùng địa hình hình tam giác (đồi, núi) để <b>che rồi hé lộ</b>: người chơi phải đi vòng hoặc leo lên mới thấy thứ phía sau, tạo tò mò liên tục. Cùng lúc, tháp cao và đền phát sáng là điểm mốc nhìn thấy từ xa, kéo người chơi tiến về phía trước mà không cần mũi tên.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Thế giới mở thì không cần dẫn đường.”</b> Thế giới mở càng cần điểm mốc mạnh, vì người chơi phải tự định hướng.</li>
<li><b>“Màn chơi đẹp là màn chơi tốt.”</b> Màn chơi đẹp mà người chơi lạc thì vẫn thất bại; blockout trước, đẹp sau.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Dẫn đường rõ làm màn chơi trôi nhưng giảm cảm giác tự khám phá; dẫn đường kín đáo cho cảm giác tự tìm ra nhưng dễ làm người chơi lạc. Kiểm chứng bằng bản đồ nhiệt nơi người chơi dừng lại và quay đầu.</p>`,
{ q: "Theo Kevin Lynch, người ta nhớ không gian qua những yếu tố nào?", o: ["Màu, mùi, âm thanh", "Đường, ranh giới, khu vực, nút giao, điểm mốc", "Kẻ địch và phần thưởng", "Số tầng và số phòng"], a: 1, e: "Level designer dùng chính các yếu tố này để người chơi định hướng." });

GD.deepen("l12", `
<h3>Vì sao người chơi hiểu hoặc không hiểu: góc nhìn tâm lý</h3>
<p>Donald Norman (sách <i>The Design of Everyday Things</i>) dùng hai khái niệm: <b>khả năng gợi dùng</b> (affordance, thứ một vật cho phép làm) và <b>tín hiệu</b> (signifier, dấu hiệu cho người dùng biết làm gì ở đâu). Một cánh cửa có tay nắm kéo nhưng phải đẩy gây bối rối, vì tín hiệu nói sai. Trong game, một bức tường trông như leo được nhưng không leo được gây cảm giác bị lừa.</p>
<p>Người chơi cũng xây <b>mô hình tư duy</b> về cách game hoạt động từ những gì đã gặp. Giao diện nhất quán giúp mô hình đó đúng; mỗi ngoại lệ làm người chơi phải học lại. Celia Hodent (sách <i>The Gamer's Brain</i>) gọi đây là phần <b>dễ dùng</b> (usability), đi cùng phần <b>cuốn hút</b> (engage-ability) đến từ động lực và cảm xúc.</p>
<div class="case"><b>Case study: màn 1-1 của Super Mario Bros.</b><p>Trong một phỏng vấn năm 2015, Shigeru Miyamoto kể màn đầu tiên được thiết kế để người chơi tự học mà không cần chữ: nhân vật đứng bên trái màn hình nên người chơi hiểu phải đi sang phải; con Goomba đầu tiên lao tới khiến người chơi nhảy (và học rằng nhảy lên đầu thì hạ được nó); khối “?” nhấp nháy mời người chơi nhảy lên đập. Mỗi thứ là một tín hiệu đặt đúng chỗ, đúng lúc.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“UX là làm giao diện đẹp.”</b> UX là làm cho người chơi hiểu đúng và làm được điều họ muốn với ít công sức nhất.</li>
<li><b>“Người chơi giỏi không cần hướng dẫn.”</b> Ai cũng cần tín hiệu rõ; người giỏi chỉ học nhanh hơn.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Giao diện tối giản cho cảm giác đắm chìm nhưng dễ thiếu thông tin; giao diện đầy đủ rõ ràng nhưng che thế giới. Nhiều game cho người chơi tự chọn mức hiển thị HUD.</p>`,
{ q: "Một bức tường trông như leo được nhưng không leo được vi phạm điều gì?", o: ["Quy tắc đỉnh – kết", "Tín hiệu (signifier) nói sai về khả năng gợi dùng (affordance)", "Lịch thưởng biến đổi", "Hiệu ứng IKEA"], a: 1, e: "Tín hiệu phải khớp với điều người chơi thực sự làm được." });

GD.deepen("l13", `
<h3>Vì sao kinh tế game là chuyện tâm lý: góc nhìn tâm lý</h3>
<p>Richard Thaler mô tả <b>kế toán tinh thần</b> (mental accounting): người ta chia tiền vào các “túi” trong đầu và tiêu khác nhau tuỳ túi, dù tiền nào cũng là tiền. Trong game, vàng, đá quý, điểm sự kiện là các túi khác nhau. Tiền tệ cao cấp mua bằng tiền thật còn làm mờ <b>cảm giác đau khi trả tiền</b> (Prelec &amp; Loewenstein, 1998): tiêu 500 đá quý ít đau hơn tiêu 5 đô la, dù giá trị như nhau. Đây là lý do minh bạch giá thật là vấn đề đạo đức (bài <a href="#/bai/ps4">Phần thưởng</a>).</p>
<p>Lạm phát cũng là chuyện cảm nhận: khi phần thưởng đến dồn dập, người chơi <b>quen dần</b> và phần thưởng mất sức hút. Một kinh tế khoẻ giữ cho phần thưởng vẫn có ý nghĩa với người chơi.</p>
<div class="case"><b>Case study: nhà đấu giá tiền thật của Diablo III</b><p>Diablo III ra mắt (2012) với nhà đấu giá cho phép mua bán đồ bằng tiền thật. Blizzard đóng nó vào năm 2014, với lý do nó làm hỏng vòng lặp cốt lõi: khi mua được món tốt nhất trên chợ, việc tự đánh quái nhặt đồ mất ý nghĩa. Đây là ví dụ kinh tế ảnh hưởng thẳng tới động lực: phần thưởng từ chơi bị thay bằng phần thưởng từ ví tiền.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Nhiều tiền tệ thì kinh tế phong phú.”</b> Mỗi tiền tệ thêm là một túi người chơi phải nhớ (tải nhận thức) và có thể che giá thật.</li>
<li><b>“Phát nhiều thưởng thì người chơi vui.”</b> Thưởng dồn dập làm người chơi quen và thưởng mất giá trị.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Cho người chơi giao dịch tự do tạo nền kinh tế sống động và cộng đồng, nhưng mở cửa cho bot, lừa đảo và làm hỏng vòng nhặt đồ như Diablo III. Kinh tế đóng an toàn hơn nhưng ít bất ngờ.</p>`,
{ q: "Vì sao tiền tệ cao cấp (đá quý) làm việc chi tiêu ít “đau” hơn?", o: ["Vì đá quý rẻ", "Vì nó tách hành động tiêu khỏi số tiền thật, làm mờ cảm giác đau khi trả tiền", "Vì đá quý đẹp", "Không có tác dụng"], a: 1, e: "Đây là lý do cần hiển thị giá thật bên cạnh." });

GD.deepen("l14", `
<h3>Vì sao người chơi thấy ngẫu nhiên “không ngẫu nhiên”: góc nhìn tâm lý</h3>
<p>Con người kỳ vọng chuỗi ngẫu nhiên trông <b>đều hơn</b> thực tế: chuỗi thật hay có các cụm lặp lại, và ta thấy chúng là “có quy luật” hoặc “bị gian lận” (bài <a href="#/bai/ps6">Thiên kiến</a>). Ngụy biện con bạc khiến người chơi nghĩ sau nhiều lần trượt thì “sắp trúng”; khi game không chiều theo, họ thấy bất công.</p>
<p>Vì vậy nhiều game dùng <b>ngẫu nhiên giả</b> (pseudo-random) hoặc <b>túi ngẫu nhiên</b>: kết quả vẫn khó đoán nhưng phân bố đều hơn, khớp với trực giác. Đây không phải lừa người chơi mà là thiết kế cho cảm nhận công bằng.</p>
<div class="case"><b>Case study: túi 7 khối của Tetris hiện đại</b><p>Nhiều bản Tetris hiện đại dùng cơ chế túi 7: bảy loại khối được xếp ngẫu nhiên trong một túi, phát hết túi mới xáo túi mới. Người chơi không bao giờ phải chờ quá lâu cho khối dài, nên thua là do mình chứ không do “xui không có khối”. Ngoài game, khi nhiều người phàn nàn chế độ phát ngẫu nhiên “không ngẫu nhiên” vì nghe liền mấy bài của cùng một ca sĩ, Spotify (2014) đã đổi thuật toán cho kết quả trải đều hơn: kém ngẫu nhiên hơn về toán, nhưng có cảm giác ngẫu nhiên hơn.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Ngẫu nhiên thật mới công bằng.”</b> Ngẫu nhiên thật tạo chuỗi xui mà người chơi cảm thấy bất công.</li>
<li><b>“Chỉnh xác suất ngầm là gian lận.”</b> Nếu nó làm trải nghiệm công bằng hơn và không dùng để bán hàng thì đó là thiết kế; nếu dùng để giấu tỉ lệ thật khi người chơi trả tiền thì đó là vấn đề đạo đức và pháp lý.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Túi ngẫu nhiên giảm xui nhưng người chơi giỏi có thể đếm và đoán trước. Với game thi đấu, có khi đó là chiều sâu; với game may rủi, nó làm mất bất ngờ.</p>`,
{ q: "Vì sao Spotify đổi thuật toán phát ngẫu nhiên cho trải đều hơn?", o: ["Để tiết kiệm máy chủ", "Người dùng thấy ngẫu nhiên thật “không ngẫu nhiên” vì các cụm lặp lại", "Vì luật pháp", "Để bán quảng cáo"], a: 1, e: "Con người kỳ vọng ngẫu nhiên trông đều hơn thực tế." });

GD.deepen("l15", `
<h3>Vì sao “cảm giác tay” quan trọng: góc nhìn tâm lý</h3>
<p>Não nối hành động với kết quả khi chúng xảy ra <b>gần nhau về thời gian</b>. Phản hồi dưới khoảng 0,1 giây được cảm nhận là do chính mình gây ra (bài <a href="#/bai/ps1">Tri giác</a>). Chậm hơn, cảm giác điều khiển trực tiếp giảm, nhân vật trở nên “ì”.</p>
<p>Não cũng <b>gộp nhiều giác quan</b> thành một cảm nhận: cùng một đòn đánh, âm thanh trầm và mạnh làm người ta đánh giá đòn nặng hơn. Đó là lý do “juice” (hit-stop, rung, âm thanh) thay đổi cảm nhận sức mạnh mà không đổi con số. Và các cơ chế ân hạn (coyote time, input buffer) bù cho việc thời gian bấm nút của người chơi không chính xác tuyệt đối: họ cảm thấy mình bấm đúng lúc, và game đồng ý.</p>
<div class="case"><b>Case study: những cơ chế ân hạn của Celeste</b><p>Nhà phát triển Celeste từng chia sẻ danh sách các cơ chế ân hạn ẩn trong game: coyote time, ghi nhận nút nhảy sớm, tự đẩy nhân vật qua góc khi đầu chạm mép trần một chút, và nhiều điều chỉnh nhỏ khác. Người chơi không thấy chúng, chỉ thấy game “công bằng” và “nhạy”. Game rất khó nhưng hầu như không ai thấy mình chết vì điều khiển.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Game feel là thêm hiệu ứng.”</b> Hiệu ứng không cứu được điều khiển chậm; độ trễ và ân hạn quan trọng trước.</li>
<li><b>“Càng nhiều rung màn hình càng đã.”</b> Rung quá nhiều gây mệt, che thông tin và có thể gây khó chịu; cần tuỳ chọn giảm rung.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Ân hạn nhiều làm game dễ chịu nhưng người chơi giỏi có thể thấy điều khiển “trơn”, kém chính xác. Game thi đấu thường ân hạn ít hơn game một người chơi.</p>`,
{ q: "Vì sao âm thanh mạnh có thể làm người chơi thấy đòn đánh nặng hơn dù sát thương không đổi?", o: ["Vì âm thanh tăng sát thương", "Vì não gộp nhiều giác quan thành một cảm nhận về sức mạnh", "Vì người chơi nghe nhầm", "Không thể"], a: 1, e: "Juice thay đổi cảm nhận, không thay đổi con số." });
