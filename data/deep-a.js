// Giai đoạn 2 của bản sửa: đào sâu các bài lộ trình chính.
// Mỗi bài thêm: góc nhìn tâm lý, case study, hiểu lầm, đánh đổi, và một câu hỏi kiểm tra phần mới.
window.GD = window.GD || {};
GD.deepen = function (id, html, q) {
  const l = (GD.lessons || []).find((x) => x.id === id);
  if (!l) return;
  l.body += `<div class="deep">${html}</div>`;
  if (q) l.quiz.push(q);
};

GD.deepen("l01", `
<h3>Vì sao nó khó: góc nhìn tâm lý</h3>
<p>Khó khăn lớn nhất của designer không phải nghĩ ra ý tưởng, mà là <b>nhìn game bằng mắt người chưa biết gì</b>. Tâm lý học gọi đó là <i>lời nguyền hiểu biết</i> (curse of knowledge): khi đã biết một điều, ta rất khó tưởng tượng cảm giác của người chưa biết. Một thí nghiệm nổi tiếng (Newton, 1990): người gõ nhịp một bài hát quen thuộc đoán khoảng một nửa người nghe sẽ nhận ra bài; thực tế chỉ khoảng 1 trên 40 người nhận ra. Designer làm game hàng tháng trời luôn ở vị trí người gõ nhịp.</p>
<p>Vì vậy công việc thật của designer xoay quanh <b>kiểm chứng</b>: viết rõ để người khác hiểu (bài Tài liệu), cho người khác chơi và quan sát (bài Playtest), và hiểu cách người chơi nhìn, nhớ, cảm (chương <a href="#/bai/ps1">Tâm lý người chơi</a>).</p>
<div class="case"><b>Case study: “The Cabal” của Valve khi làm Half-Life</b><p>Theo bài viết của Ken Birdwell (1999) về quy trình làm Half-Life, Valve lập các nhóm nhỏ gồm nhiều bộ phận cùng thiết kế từng phần game, viết tài liệu chung, và cho người ngoài chơi thử liên tục. Người thiết kế phải ngồi im xem người chơi bị kẹt mà không được giải thích. Đây là cách chủ động chống lại lời nguyền hiểu biết: thay cảm nhận của designer bằng hành vi của người chơi thật.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Designer là người có ý tưởng hay nhất đội.”</b> Ý tưởng đến từ mọi người; designer chịu trách nhiệm biến ý tưởng thành trải nghiệm chạy được và đúng.</li>
<li><b>“Làm game mình thích là đủ.”</b> Sở thích của designer là điểm xuất phát tốt, nhưng người chơi mục tiêu có thể khác bạn rất nhiều về kỹ năng, thời gian, động lực.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Nghe người chơi quá nhiều thì game mất bản sắc; nghe quá ít thì game chỉ hay với chính đội làm. Designer giỏi giữ tầm nhìn (bài Pillar) nhưng dùng dữ liệu chơi thử để kiểm tra tầm nhìn đó có tới được người chơi hay không.</p>`,
{ q: "“Lời nguyền hiểu biết” ảnh hưởng tới designer thế nào?", o: ["Designer quên mất game của mình", "Designer biết game quá rõ nên khó thấy chỗ người mới bị rối", "Designer không biết lập trình", "Designer có quá nhiều ý tưởng"], a: 1, e: "Vì vậy cần cho người khác chơi và quan sát thay vì tự đánh giá." });

GD.deepen("l02", `
<h3>Vì sao core loop giữ chân người chơi: góc nhìn tâm lý</h3>
<p>Một vòng lặp tốt là một chuỗi <b>hành động → phản hồi → tiến bộ</b> lặp lại nhanh. Mỗi vòng cho người chơi một chút cảm giác <b>Năng lực</b> (thấy mình giỏi lên, theo thuyết SDT ở bài <a href="#/bai/ps3">Động lực</a>), và mỗi vòng mới mở ra một <b>kỳ vọng</b> nhỏ về phần thưởng tiếp theo (bài <a href="#/bai/ps4">Phần thưởng</a>). Khi vòng lặp lặp lại đủ nhiều trong cùng bối cảnh, nó trở thành thói quen: người chơi bắt đầu vòng mới mà gần như không phải quyết định.</p>
<p>Vòng giây quyết định cảm giác tay (bài Game feel), vòng phút quyết định quyết định có ý nghĩa, vòng meta cho lý do quay lại. Thiếu cảm giác năng lực ở vòng giây thì không vòng meta nào cứu được.</p>
<div class="case"><b>Case study: Tetris</b><p>Tetris cổ điển gần như không có vòng meta: không mở khoá, không trang bị, không cốt truyện. Người chơi vẫn chơi hàng giờ vì vòng giây (xoay, đặt khối) và vòng phút (xếp hàng, xoá dòng, tốc độ tăng dần) tự nó đã đủ hấp dẫn: mục tiêu rõ, phản hồi tức thì, thử thách tăng theo kỹ năng. Đây là ví dụ điển hình của một core loop tạo flow mà không cần phần thưởng bên ngoài.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Vòng meta giữ chân thay cho core loop vui.”</b> Meta chỉ cho lý do; nếu bản thân vòng phút không vui, người chơi sẽ bỏ khi lý do đó hết.</li>
<li><b>“Core loop càng nhiều bước càng sâu.”</b> Chiều sâu đến từ lựa chọn có đánh đổi trong vòng, không đến từ số bước.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Vòng lặp ngắn, nhanh dễ hiểu và dễ quay lại, nhưng dễ đơn điệu. Vòng lặp dài cho cảm giác hành trình, nhưng mỗi lần thua mất nhiều hơn. Chọn độ dài theo thời lượng một phiên chơi của người chơi mục tiêu.</p>`,
{ q: "Vì sao Tetris cổ điển vẫn cuốn hút dù gần như không có vòng meta?", o: ["Vì đồ hoạ đẹp", "Vì core loop tự nó tạo flow: mục tiêu rõ, phản hồi tức thì, thử thách tăng theo kỹ năng", "Vì có cốt truyện", "Vì có phần thưởng mỗi ngày"], a: 1, e: "Core loop phải vui khi đứng một mình." });

GD.deepen("l03", `
<h3>Vì sao cùng một cơ chế lại cho cảm xúc khác nhau: góc nhìn tâm lý</h3>
<p>MDA nói designer chỉnh cơ chế, người chơi cảm nhận cảm xúc. Nhưng cảm xúc không chỉ phụ thuộc vào cơ chế, mà còn vào <b>người chơi</b>. Cùng một cơ chế “mất đồ khi chết”: người thích Thử thách thấy hồi hộp, người thích Hoá thân thấy phiền vì bị kéo khỏi câu chuyện (12 động lực ở bài <a href="#/bai/ps3">Động lực</a>). Vì vậy lớp Dynamics phải được kiểm chứng với đúng người chơi mục tiêu, không phải với chính đội làm game.</p>
<p>MDA cũng bị phê bình vì nhìn game chủ yếu từ cơ chế. Khung DDE (Walk, Görlich &amp; Barrett, 2017) đề xuất nhìn thêm từ trải nghiệm: hình ảnh, âm thanh, câu chuyện cũng là thứ designer chỉnh để tạo cảm xúc. Dùng MDA như một chiếc kính, không phải bức tranh đầy đủ.</p>
<div class="case"><b>Case study: Papers, Please</b><p>Cơ chế rất khô: kiểm tra giấy tờ, so con dấu, đóng dấu chấp nhận hoặc từ chối, có giới hạn thời gian và tiền lương theo số hồ sơ. Nhưng gia đình nhân vật cần tiền ăn, sưởi, thuốc. Áp lực thời gian và tiền tạo hành vi “làm nhanh, ít hỏi”, và khi một người xin được qua vì lý do nhân đạo, người chơi phải chọn giữa lương tâm và gia đình. Cảm xúc đạo đức nặng nề nảy sinh hoàn toàn từ cơ chế, không cần cắt cảnh.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Cơ chế X luôn tạo cảm xúc Y.”</b> Cảm xúc phụ thuộc người chơi, bối cảnh và các cơ chế xung quanh.</li>
<li><b>“Muốn cảm xúc thì thêm cắt cảnh.”</b> Cảm xúc mạnh nhất trong game thường đến từ lựa chọn người chơi tự làm, như Papers, Please.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Cơ chế tạo cảm xúc càng mạnh thì càng kén người chơi. Papers, Please được nhớ lâu chính vì nó không cố làm vừa lòng tất cả mọi người.</p>`,
{ q: "Vì sao cùng một cơ chế có thể tạo cảm xúc khác nhau ở hai người chơi?", o: ["Vì máy tính khác nhau", "Vì cảm xúc còn phụ thuộc động lực và kỳ vọng của từng người chơi", "Vì cơ chế bị lỗi", "Không thể xảy ra"], a: 1, e: "Kiểm chứng dynamics với đúng người chơi mục tiêu." });

GD.deepen("l05", `
<h3>Vì sao phải quan sát hành vi: góc nhìn tâm lý</h3>
<p>Con người không giỏi giải thích chính mình. Tổng hợp kinh điển của Nisbett &amp; Wilson (1977) cho thấy người ta thường đưa ra lý do nghe hợp lý cho hành động của mình, nhưng lý do đó không phải nguyên nhân thật. Người chơi nói “đoạn này hơi khó” khi thật ra họ không thấy cánh cửa (bài <a href="#/bai/ps1">Tri giác</a>). Vì vậy quy tắc vàng của playtest: <b>tin hành vi hơn lời nói</b>, dùng lời nói để hiểu hành vi.</p>
<p>Người chơi cũng muốn làm vừa lòng người đang hỏi: hỏi “đoạn này vui chứ?” sẽ nhận được “vui”. Câu hỏi mở và phương pháp <i>nói to suy nghĩ</i> (think-aloud, người chơi vừa chơi vừa nói điều đang nghĩ) giúp thấy được quá trình nhận thức thay vì đánh giá đã được làm đẹp.</p>
<div class="case"><b>Case study: Hades phát triển cùng người chơi</b><p>Supergiant Games đưa Hades vào giai đoạn truy cập sớm (early access) từ cuối 2018 tới bản chính thức năm 2020, cập nhật lớn theo từng đợt và theo dõi cách cộng đồng chơi. Thay vì hỏi người chơi muốn gì, đội xem người chơi thật sự làm gì với từng bản cập nhật, rồi điều chỉnh. Prototype không nhất thiết là giấy; quan trọng là vòng “làm – cho chơi – quan sát – sửa” ngắn.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Người chơi nói thích là thích.”</b> Lời khen trong buổi playtest thường là lịch sự; hành vi (chơi lại không, dừng lại ở đâu) mới là dữ liệu.</li>
<li><b>“Cần nhiều người mới playtest được.”</b> Vài người quan sát kỹ đã đủ để thấy vấn đề lớn; các vòng nhỏ lặp lại tốt hơn một vòng lớn.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Prototype càng thô thì càng rẻ và người chơi càng dám góp ý thẳng, nhưng có thứ (cảm giác tay, không khí) chỉ thử được khi đã khá hoàn thiện. Chọn mức độ hoàn thiện theo câu hỏi prototype cần trả lời.</p>`,
{ q: "Theo Nisbett & Wilson (1977), vì sao không nên tin hoàn toàn lời giải thích của người chơi?", o: ["Vì người chơi hay nói dối", "Vì người ta thường đưa ra lý do nghe hợp lý nhưng không phải nguyên nhân thật của hành động", "Vì người chơi không biết nói", "Vì lời giải thích luôn đúng"], a: 1, e: "Tin hành vi hơn lời nói; dùng lời nói để hiểu hành vi." });

GD.deepen("l06", `
<h3>Vì sao tự phân tích dễ sai: góc nhìn tâm lý</h3>
<p>Khi phân tích một game mình đã thuộc lòng, bạn mang theo mọi thứ đã học: bạn không còn nhớ cảm giác bối rối ở phút đầu. Đây lại là lời nguyền hiểu biết (bài Game designer làm gì). Thêm nữa, ký ức về một game bị chi phối bởi <b>đỉnh và kết</b> (bài <a href="#/bai/ps5">Cảm xúc</a>): bạn nhớ trận boss và đoạn kết, quên phần giữa nơi phần lớn thời gian chơi diễn ra.</p>
<p>Phân tích tốt vì vậy có ba nguồn: <b>chơi lại có ghi chép</b> (không dựa vào trí nhớ), <b>xem người khác chơi lần đầu</b> (thấy lại góc nhìn người mới), và <b>gọi tên cơ chế tâm lý</b> đứng sau cảm giác của bạn (động lực nào, thiên kiến nào, nhịp căng – nghỉ ra sao).</p>
<div class="case"><b>Case study: Cao nguyên khởi đầu của Zelda: Breath of the Wild</b><p>Phần mở đầu là một cao nguyên bị vách đá bao quanh, người chơi chưa thể rời đi khi chưa có tàu lượn. Bốn đền thờ trên cao nguyên dạy bốn năng lực cốt lõi; các hệ thống (lửa, nhiệt độ, nấu ăn, leo trèo) xuất hiện tự nhiên khi khám phá. Phân tích tốt không dừng ở “mở đầu hay”, mà chỉ ra: không gian khép kín giảm lo lắng của người mới, mỗi đền dạy đúng một thứ (bài <a href="#/bai/ps2">Trí nhớ và học</a>), và tháp cao làm điểm mốc kéo người chơi đi.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Mình chơi nhiều nên phân tích đúng.”</b> Kinh nghiệm làm bạn bỏ sót trải nghiệm của người mới.</li>
<li><b>“Phân tích là liệt kê điểm hay, điểm dở.”</b> Phân tích giải thích nguyên nhân và đề xuất thay đổi kèm dự đoán.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Phân tích sâu một hệ thống mất nhiều thời gian hơn lướt cả game, nhưng dạy bạn nhiều hơn. Khi mới học, một bài phân tích sâu tốt hơn mười bài nhận xét chung.</p>`,
{ q: "Vì sao nên xem người khác chơi lần đầu khi phân tích một game bạn đã quen?", o: ["Để tiết kiệm thời gian", "Vì bạn không còn nhớ cảm giác của người mới (lời nguyền hiểu biết)", "Để có người nói chuyện", "Không cần thiết"], a: 1, e: "Ghi chép khi chơi lại và quan sát người mới giúp bù cho trí nhớ thiên lệch." });

GD.deepen("l07", `
<h3>Vì sao vòng phản hồi ảnh hưởng cảm xúc: góc nhìn tâm lý</h3>
<p>Vòng dương mạnh tạo cảm giác <b>bất lực</b> cho người đang thua: dù cố thế nào cũng không lật được. Khi nỗ lực không còn liên quan tới kết quả, người ta có xu hướng bỏ cuộc (hiện tượng <i>bất lực tập nhiễm</i>, Seligman và cộng sự, nghiên cứu từ cuối thập niên 1960). Ngược lại, vòng âm cho người đang thua <b>hy vọng</b>, nhưng nếu quá lộ liễu, người đang thắng cảm thấy bị phạt vì chơi giỏi, chạm vào cảm nhận công bằng (bài <a href="#/bai/ps6">Thiên kiến</a>).</p>
<p>Vì thiên kiến tự đề cao, người thắng nhờ vòng âm sẽ nghĩ mình giỏi, còn người thua vì vòng âm sẽ thấy bất công. Thiết kế tốt làm vòng âm <b>có điều kiện và nhìn thấy được lý do</b>.</p>
<div class="case"><b>Case study: mai rùa xanh trong Mario Kart</b><p>Mai rùa xanh (có từ Mario Kart 64) nhắm thẳng vào người đang dẫn đầu, và vật phẩm mạnh hay rơi cho người ở cuối đoàn. Đây là vòng âm rất mạnh: giữ cho cả nhóm bạn có cơ hội tới vòng cuối, rất hợp chơi cùng gia đình, bạn bè. Nhưng nó cũng là một trong những vật phẩm bị người chơi giỏi than phiền nhiều nhất, đúng như cảm nhận công bằng dự đoán. Nintendo chấp nhận đánh đổi đó vì nhóm người chơi mục tiêu.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Vòng âm luôn tốt vì giữ trận căng.”</b> Vòng âm quá mạnh làm kỹ năng mất ý nghĩa, người giỏi bỏ đi.</li>
<li><b>“Game cạnh tranh không nên có vòng âm.”</b> Hầu hết game cạnh tranh có vòng âm nhẹ, kín đáo, để trận không kết thúc quá sớm.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Vòng âm mạnh hợp game chơi cùng người thân, khác trình độ; vòng âm nhẹ hợp game thi đấu nơi kỹ năng phải quyết định. Chọn theo người chơi mục tiêu, không theo một quy tắc chung.</p>`,
{ q: "Vòng phản hồi dương quá mạnh có thể dẫn tới trạng thái tâm lý nào ở người đang thua?", o: ["Flow", "Bất lực: thấy nỗ lực không còn liên quan tới kết quả nên bỏ cuộc", "Hiệu ứng IKEA", "Hưng phấn"], a: 1, e: "Đây là lý do cần cơ hội lật kèo hợp lý." });

GD.deepen("l08", `
<h3>Vì sao độ khó đúng lại vui: góc nhìn tâm lý</h3>
<p>Độ khó đúng giữ người chơi trong <b>flow</b>: thử thách vừa vượt kỹ năng một chút (bài <a href="#/bai/ps5">Cảm xúc và flow</a>). Bốn bước giới thiệu – luyện – kết hợp – thử thách khớp với cách con người học kỹ năng: từ phải nghĩ từng bước tới làm tự động (bài <a href="#/bai/ps2">Trí nhớ và học</a>).</p>
<p>Điều quyết định người chơi thử lại hay bỏ đi là <b>cách họ giải thích thất bại</b>. Thất bại được hiểu là “do mình chưa làm đúng, lần sau làm được” thì thúc đẩy thử lại. Thất bại được hiểu là “do game bất công, không kiểm soát được” thì dẫn tới bỏ cuộc. Vì vậy cái chết công bằng phải rõ nguyên nhân và có thể học được.</p>
<div class="case"><b>Case study: Celeste và chế độ hỗ trợ</b><p>Celeste là game đi cảnh rất khó, nhưng có chế độ hỗ trợ (Assist Mode) cho chỉnh tốc độ game, thêm lượt lướt, hoặc bất tử. Game nói rõ đây là lựa chọn hợp lệ, không phạt người dùng nó. Cùng lúc, màn chơi được chia thành nhiều phòng ngắn, chết là thử lại ngay trong vài giây: thất bại rẻ, nguyên nhân rõ. Người chơi chết hàng nghìn lần mà vẫn thấy mình đang giỏi lên.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Game khó là game tốt.”</b> Game khó mà công bằng, thất bại rẻ và học được thì tốt; game khó vì luật mơ hồ hay báo đòn quá ngắn thì chỉ gây bực.</li>
<li><b>“Thêm chế độ dễ làm mất giá trị game.”</b> Tuỳ thiết kế: chế độ hỗ trợ mở game cho nhiều người hơn mà không bắt người muốn thử thách phải dùng.</li>
</ul>
<h3>Đánh đổi</h3>
<p>Một mức độ khó duy nhất cho mọi người tạo trải nghiệm chung để bàn luận và tự hào, nhưng loại bớt người chơi. Nhiều mức độ khó mở rộng người chơi nhưng làm cảm giác chinh phục khác nhau giữa mỗi người. Đây là lựa chọn về tầm nhìn, không có đáp án đúng chung.</p>`,
{ q: "Điều gì quyết định người chơi thử lại hay bỏ cuộc sau khi thất bại?", o: ["Số lần chết", "Cách họ giải thích thất bại: do mình chưa làm đúng (học được) hay do game bất công", "Màu sắc màn hình thua", "Độ dài màn chơi"], a: 1, e: "Thất bại rõ nguyên nhân và rẻ thì thúc đẩy thử lại." });
