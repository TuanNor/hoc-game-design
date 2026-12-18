// Mổ xẻ game (phần A): t1 Dark Souls, t2 Portal, t3 Alien: Isolation.
// Mỗi bài: game là gì, 6 quyết định (quyết định → vì sao hiệu quả → cái giá), tâm lý phía sau,
// cách tự mổ xẻ, bài học mang về game của bạn. Kèm thực hành, gợi ý ô bài làm, đọc thêm và nguồn.
window.GD = window.GD || {};
GD.teardowns = GD.teardowns || [];
(function () {
  const G = window.GD;
  if (G.teardowns.find((l) => l.id === "t1")) return;

  G.teardowns.push(
  // ───────────────────────── t1 · Dark Souls ─────────────────────────
  {
    id: "t1", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Dark Souls (2011): thế giới gập lại và cái khó có ý nghĩa",
    summary: "Ai cũng nói Dark Souls khó, nhưng cái khó chỉ là bề mặt. Bài này mổ xẻ 6 quyết định làm nên game: thế giới nối bằng đường tắt, đống lửa nghỉ chân, chiến đấu buộc cam kết, kể chuyện bằng môi trường, lời nhắn giữa người chơi với nhau, và cái khó như một chủ đề.",
    goals: [
      "Giải thích 6 quyết định cốt lõi của Dark Souls theo khuôn: quyết định → vì sao hiệu quả → cái giá",
      "Nối mỗi quyết định với nguyên lý tâm lý người chơi đã học trong app",
      "Dùng mẫu ghi chép mổ xẻ để phân tích một game khác, tách rõ điều nhà làm nói và điều mình suy ra",
      "Áp dụng đường tắt và điểm nghỉ cho một khu của game của bạn, có tính thời gian chạy lại"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Dark Souls</b> (FromSoftware, 2011, đạo diễn Hidetaka Miyazaki) là game nhập vai hành động góc nhìn thứ ba: người chơi là một kẻ bất tử bị nguyền (Undead) đi xuyên một vương quốc đổ nát tên Lordran.</p>
<p>Chiến đấu chậm và nặng, đòn nào cũng tốn thể lực; chết thì đánh rơi toàn bộ linh hồn (souls, vừa là tiền vừa là điểm kinh nghiệm) tại chỗ chết và chỉ có một cơ hội quay lại nhặt.</p>

<h3>Cách đọc một bài mổ xẻ</h3>
<p>Mổ xẻ (teardown) không phải viết cảm nhận hay liệt kê tính năng. Mỗi mục dưới đây là một <b>quyết định</b>: một lựa chọn mà nhà làm game hoàn toàn có thể làm khác. Với mỗi quyết định, bài trả lời 3 câu:</p>
<ol>
<li><b>Quyết định là gì?</b> Viết sao cho người chưa chơi cũng hình dung được.</li>
<li><b>Vì sao hiệu quả?</b> Nối với một nguyên lý tâm lý hoặc thiết kế cụ thể, không dừng ở “vì nó hay”.</li>
<li><b>Cái giá là gì?</b> Quyết định nào cũng có người chơi bị bỏ lại, chi phí sản xuất, hoặc rủi ro. Không tìm ra cái giá nghĩa là chưa hiểu quyết định.</li>
</ol>
<p>Bài thể loại “Action RPG và soulslike” đã giới thiệu vòng lặp chung của dòng game này. Ở đây ta đi sâu vào <b>vì sao</b> từng lựa chọn của game gốc hoạt động, và nó phải trả giá gì.</p>

<h3>Quyết định 1: thế giới liền một khối, tự gập lại bằng đường tắt</h3>
<ul>
<li><b>Quyết định:</b> ở nửa đầu game, các khu nằm chồng lên nhau trong một bản đồ liền, không có màn hình chọn màn và không có bản đồ trên màn hình. Nhiều cửa và thang máy chỉ mở được từ một phía: người chơi đi một vòng dài, rồi mở lối trở về chỗ quen. Ví dụ nổi tiếng là thang máy ở Giáo Xứ Bất Tử (Undead Parish) đưa thẳng xuống Đền Lửa (Firelink Shrine), nơi người chơi rời đi từ nhiều giờ trước.</li>
<li><b>Vì sao hiệu quả:</b> khoảnh khắc “à, chỗ này nối về chỗ kia” là phần thưởng không cần vật phẩm nào. Vì không có bản đồ, người chơi tự dựng bản đồ trong đầu; thứ tự mình tìm ra thì nhớ lâu hơn thứ được đưa sẵn (bài <i>Trí nhớ và học</i>). Đường tắt còn là công cụ <b>giảm phạt</b>: mở xong thì đường từ điểm nghỉ đến chỗ khó ngắn lại, nên lần chết sau đỡ tốn thời gian hơn (bài <i>Level design căn bản</i>, <i>Ngôn ngữ không gian</i>).</li>
<li><b>Cái giá:</b> cực kỳ tốn công. Mọi khu phải khớp nhau về độ cao, góc nhìn, đường ánh sáng; cắt hay dời một khu giữa chừng sản xuất kéo theo cả chuỗi. Nhiều người chơi cảm thấy nửa sau game (sau khi được dịch chuyển giữa các đống lửa) ít đường nối và kém chặt chẽ hơn nửa đầu: dấu hiệu cách làm này khó duy trì cho cả một game dài. Người chơi định hướng kém thì lạc và bỏ cuộc.</li>
</ul>

<h3>Quyết định 2: đống lửa là chỗ an toàn duy nhất, và an toàn có giá</h3>
<ul>
<li><b>Quyết định:</b> đống lửa (bonfire) là nơi duy nhất hồi đầy máu, nạp lại bình Estus (bình hồi máu, số lần dùng có hạn), và là chỗ hồi sinh. Nhưng nghỉ ở đống lửa thì <b>mọi kẻ địch thường đều sống lại</b>. Đống lửa đặt thưa; dịch chuyển nhanh giữa chúng chỉ mở vào khoảng giữa game.</li>
<li><b>Vì sao hiệu quả:</b> rời đống lửa là bắt đầu một “chuyến đi” với nguồn lực cạn dần, nên tạo nhịp <b>căng rồi thả</b> rõ rệt; tìm thấy đống lửa mới là một trong những cảm giác nhẹ nhõm mạnh nhất game (bài <i>Cảm xúc, nhịp căng và flow</i>). Đồng thời mỗi lần đứng cạnh lửa là một quyết định thật: nghỉ (an toàn nhưng địch sống lại) hay đi tiếp (đang mang nhiều linh hồn, có thể mất hết). Người ta sợ mất hơn ham được (thuyết triển vọng, Kahneman &amp; Tversky 1979), nên càng mang nhiều linh hồn người chơi càng thận trọng: căng thẳng tự sinh ra từ túi đồ, không cần nhạc dồn.</li>
<li><b>Cái giá:</b> đặt đống lửa xa trùm thì người chơi phải chạy lại cùng một đoạn đường hàng chục lần; đó là thời gian chết, không dạy thêm gì, và là lý do bỏ game hay gặp nhất. Mỗi khoảng cách giữa hai đống lửa phải được cân riêng, không có công thức chung.</li>
</ul>

<h3>Quyết định 3: chiến đấu buộc cam kết</h3>
<ul>
<li><b>Quyết định:</b> đánh, lăn, đỡ, chạy đều tốn thể lực (stamina); thanh thể lực hồi nhanh khi nghỉ tay. Đã bấm đánh thì hoạt ảnh phải chạy gần hết mới làm được việc khác, không huỷ giữa chừng bằng cú lăn như nhiều game hành động. Kẻ địch thường có động tác báo trước (telegraph) đủ dài để đọc.</li>
<li><b>Vì sao hiệu quả:</b> mỗi lần bấm là một lời cam kết, nên khi chết người chơi thường chỉ ra được lỗi của chính mình: “mình tham đánh thêm một nhát”. Khi nguyên nhân thất bại nằm ở mình và sửa được, người ta học tiếp thay vì bỏ cuộc (bài <i>Thiên kiến và cảm nhận công bằng</i>). Trận đánh thành một cuộc đối thoại: đọc đòn, né, phản công, giữ thể lực. Xem thêm bài <i>Giải phẫu một đòn đánh: frame data</i> và <i>Viết cơ chế Thể lực</i>.</li>
<li><b>Cái giá:</b> cảm giác nặng và chậm, không hợp người thích tốc độ; người mới thấy “khó điều khiển” trong một giờ đầu. Vì luật rất nghiêm, một lỗi nhỏ như máy quay kẹt vào tường hay vùng trúng đòn (hitbox) rộng hơn hình sẽ phá ngay cảm giác công bằng: luật càng chặt, lỗi càng lộ.</li>
</ul>

<h3>Quyết định 4: kể chuyện bằng môi trường và mô tả vật phẩm</h3>
<ul>
<li><b>Quyết định:</b> gần như không có cắt cảnh giải thích. Cốt truyện nằm trong dòng mô tả vật phẩm, trong kiến trúc, vị trí của xác chết và kẻ địch, trong vài câu thoại khó hiểu của nhân vật phụ. Nhiều nhân vật phụ có số phận riêng, tiếp diễn dù người chơi có để ý hay không.</li>
<li><b>Vì sao hiệu quả:</b> biết một chút và nhận ra mình đang thiếu phần còn lại là lúc tò mò mạnh nhất (khoảng trống thông tin, Loewenstein 1994). Người chơi tự ghép mảnh nên thấy cách hiểu là “của mình”; cộng đồng bàn luận, dựng giả thuyết nhiều năm sau khi game ra (bài <i>Narrative design</i>, ý “tảng băng chìm” trong bài <i>Phần mở đầu và dựng thế giới</i>).</li>
<li><b>Cái giá:</b> phần lớn người chơi không nắm được cốt truyện nếu không tra cứu; người thích truyện rõ ràng sẽ hụt hẫng. Nhiệm vụ của nhân vật phụ dễ bị lỡ hoặc hỏng mà không có thông báo nào. Cách kể này chỉ chạy khi người làm thực sự có một câu chuyện đầy đủ phía sau; mơ hồ vì chưa nghĩ xong thì người chơi đọc ra ngay.</li>
</ul>

<h3>Quyết định 5: chơi cùng nhau mà không gặp nhau</h3>
<ul>
<li><b>Quyết định:</b> người chơi có thể để lại <b>lời nhắn</b> trên mặt đất, ghép từ các mẫu câu có sẵn; thấy <b>vết máu</b> nơi người khác vừa chết và chạm vào để xem lại vài giây cuối của họ; thỉnh thoảng thấy <b>bóng mờ</b> người chơi khác đi ngang. Ngoài ra có thể triệu hồi người giúp, hoặc bị người khác xâm nhập thế giới của mình.</li>
<li><b>Vì sao hiệu quả:</b> người chơi thấy mình không đơn độc trong cái khó; vết máu là lời cảnh báo không cần chữ. Lời nhắn là gợi ý do chính cộng đồng viết, nên game không phải nhồi hướng dẫn. Mẫu câu cố định chặn được lăng mạ và spam, lại vượt rào ngôn ngữ vì mỗi người đọc thấy mẫu câu bằng ngôn ngữ của mình. Lời nhắn đánh lừa (“phía trước có kho báu” ngay mép vực) thành trò đùa chung của cả cộng đồng. Miyazaki từng kể trong phỏng vấn rằng ý tưởng này đến từ trải nghiệm được người lạ giúp trên đường tuyết rồi chia tay mà không kịp cảm ơn. Xem bài <i>Thiết kế multiplayer, meta và cộng đồng</i>.</li>
<li><b>Cái giá:</b> cần máy chủ và vận hành lâu dài; lời nhắn sai cố ý có thể làm người mới bực. Việc bị xâm nhập khiến một nhóm người chơi khó chịu, nên phải có cách giảm (chơi ngoại tuyến, chỉ bị xâm nhập ở một số trạng thái).</li>
</ul>

<h3>Quyết định 6: cái khó là chủ đề, không phải một nút chỉnh</h3>
<ul>
<li><b>Quyết định:</b> không có mức độ khó để chọn. Thế giới đang lụi tàn; nhân vật là kẻ bất tử có thể dần mất trí (“hollow”); chết rồi sống lại ở đống lửa là đúng luật của thế giới chứ không phải màn hình “thua cuộc” bên ngoài câu chuyện.</li>
<li><b>Vì sao hiệu quả:</b> lối chơi và câu chuyện nói cùng một điều: kiên trì trong một thế giới không chiều mình (bài <i>MDA</i>: cơ chế dẫn tới cảm xúc muốn có). Vượt qua thứ rất khó cho cảm giác chiến thắng sau gian nan mà Lazzaro (2004) gọi là <i>fiero</i>. Ai cũng trải qua cùng một mức khó nên cộng đồng có chung một câu chuyện để kể.</li>
<li><b>Cái giá:</b> loại bớt một phần lớn người chơi tiềm năng; tranh luận về khả năng tiếp cận (accessibility) kéo dài nhiều năm. Game giảm bớt cái giá bằng những <b>van giảm áp không gọi tên</b>: triệu hồi người giúp, cày thêm cấp, chọn vũ khí và phép dễ dùng, đi khu khác trước. Độ khó vẫn linh hoạt, chỉ là không nằm trong menu.</li>
</ul>

<h3>Bảng tóm tắt: quyết định → nguyên lý → bài liên quan</h3>
<table><tr><th>Quyết định</th><th>Nguyên lý chính</th><th>Bài trong app</th></tr>
<tr><td>Thế giới gập lại bằng đường tắt</td><td>Khám phá tự thân, bản đồ trong đầu, giảm phạt</td><td>Trí nhớ và học · Level design căn bản</td></tr>
<tr><td>Đống lửa có giá</td><td>Căng rồi thả; sợ mất hơn ham được</td><td>Cảm xúc, nhịp căng và flow</td></tr>
<tr><td>Chiến đấu buộc cam kết</td><td>Thất bại quy về mình, sửa được → học</td><td>Thiên kiến và cảm nhận công bằng · Frame data</td></tr>
<tr><td>Kể bằng môi trường</td><td>Khoảng trống thông tin tạo tò mò</td><td>Narrative design · Phần mở đầu</td></tr>
<tr><td>Lời nhắn, vết máu, bóng mờ</td><td>Không đơn độc; gợi ý do cộng đồng viết</td><td>Thiết kế multiplayer, meta và cộng đồng</td></tr>
<tr><td>Cái khó là chủ đề</td><td>Lối chơi khớp câu chuyện; chiến thắng sau gian nan</td><td>MDA · Động lực</td></tr></table>

<div class="deep">
<h3>Tâm lý phía sau: vì sao chết 50 lần mà vẫn muốn chơi tiếp</h3>
<p><b>Thất bại có thông tin.</b> Theo nghiên cứu về bất lực tập nhiễm (Seligman &amp; Maier, 1967), khi kết quả không phụ thuộc vào hành động của mình, con người (và con vật) dần thôi cố gắng. Dark Souls làm ngược lại: luật cố định, kẻ địch đặt sẵn, đòn có báo trước. Lần chết nào cũng mang một mẩu thông tin: “con này có đòn chụp thứ ba”, “sau cửa có kẻ phục”. Khó mà vẫn có cảm giác kiểm soát nên người chơi kiên trì.</p>
<p><b>Mất có điều kiện.</b> Linh hồn rơi xuống đất chứ không biến mất ngay; có đúng một cơ hội nhặt lại. Cảm giác sợ mất (Kahneman &amp; Tversky, 1979) biến chuyến chạy về vết máu thành đoạn căng nhất của cả vòng chơi, và khi nhặt được thì nhẹ nhõm hẳn. Nếu mất vĩnh viễn ngay khi chết thì chỉ còn bực bội; nếu không mất gì thì chết chẳng còn nghĩa.</p>
<p><b>Chiến thắng sau gian nan.</b> Lazzaro (2004) xếp <i>fiero</i>, cảm giác giơ tay ăn mừng sau khi vượt qua một thử thách khó, vào nhóm “niềm vui vất vả” (hard fun). Cảm giác này chỉ có khi người chơi tin rằng chính mình đã giỏi lên, nên game tuyệt đối không được “thả” trùm một cách lộ liễu.</p>
<p><b>Nhịp nghỉ hiếm nên quý.</b> Người ta nhớ một trải nghiệm theo đỉnh cảm xúc và đoạn kết của nó (đỉnh và kết, Redelmeier &amp; Kahneman 1996). Một khu dài, căng, kết thúc bằng đống lửa hay một đường tắt mở về nhà, được nhớ như một chiến thắng chứ không như một chuỗi lần chết.</p>
<div class="case"><b>Ví dụ thật: thang máy về Đền Lửa</b><p>Đoạn từ Đền Lửa lên Thị Trấn Bất Tử rồi Giáo Xứ Bất Tử mất hàng chục phút với người chơi lần đầu, xen kẽ nhiều lần chết. Khi bước vào thang máy ở Giáo Xứ và thấy mình hạ xuống đúng Đền Lửa, người chơi nhận được cùng lúc ba thứ: một phần thưởng khám phá (hiểu ra cấu trúc thế giới), một cú giảm phạt (đường về trung tâm ngắn hẳn), và một khoảnh khắc kết đẹp cho cả chặng. Một quyết định level design làm được việc của ba hệ thống.</p></div>
<h3>Hiểu sai hay gặp</h3>
<ul>
<li><b>“Dark Souls hay vì nó khó.”</b> Khó mà không công bằng chỉ gây bực. Cái hay nằm ở chỗ khó <i>đọc được</i> và <i>học được</i>.</li>
<li><b>“Kể chuyện mơ hồ là sâu sắc.”</b> Mơ hồ có chủ đích cần một câu chuyện đầy đủ phía sau. Thiếu nó, người chơi chỉ thấy rời rạc.</li>
<li><b>“Bỏ bản đồ là tối giản.”</b> Chỉ ổn khi mỗi khu có bản sắc riêng và có mốc nhìn thấy từ xa; nếu không, bỏ bản đồ chỉ là đẩy việc sang người chơi.</li>
<li><b>“Chạy lại xa làm game căng hơn.”</b> Căng thẳng phải đến từ quyết định, không phải từ thời gian chết.</li>
<li><b>“Cứ thêm thể lực vào là ra soulslike.”</b> Thể lực chỉ có nghĩa khi kẻ địch có báo đòn rõ và có lúc hở để phạt; thiếu hai thứ đó, thể lực chỉ làm game chậm đi.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game như thế này</h3>
<ol>
<li><b>Chơi hai lượt với hai vai.</b> Lượt 1 chơi như người chơi bình thường, cứ 10 phút ghi một dòng cảm xúc (bực, hồi hộp, nhẹ nhõm, chán). Lượt 2 chơi như designer: dừng lại ở mỗi chỗ cảm xúc mạnh và hỏi “cái gì trên màn hình hoặc trong luật đã gây ra cảm giác này?”.</li>
<li><b>Gom thành 4–6 quyết định.</b> Một quyết định thật phải có phương án thay thế viết ra được. “Có đống lửa” chưa phải quyết định; “nghỉ ở đống lửa làm địch sống lại, thay vì giữ chúng chết” mới là quyết định.</li>
<li><b>Điền 3 ô cho từng quyết định:</b> quyết định · vì sao hiệu quả (gọi tên nguyên lý) · cái giá.</li>
<li><b>Tìm cái giá ở người không thích game.</b> Đọc các đánh giá tiêu cực: chúng thường chỉ thẳng vào cái giá của những quyết định mạnh nhất.</li>
<li><b>Đối chiếu nguồn của nhà làm.</b> Phỏng vấn, bài nói, sách tư liệu. Ghi riêng hai cột: “nhà làm nói” (kèm nguồn, năm) và “mình suy ra”. Không trộn hai cột.</li>
<li><b>Viết bài học chuyển giao:</b> nguyên lý + điều kiện để nó chạy được. “Đường tắt mở từ một phía” chạy được khi thế giới liền mạch và có điểm nghỉ; trong game chia màn rời thì phải đổi hình thức.</li>
</ol>
<p><b>Mẫu ghi chép một quyết định:</b></p>
<pre>Game / phiên bản / số giờ đã chơi:
Quyết định (1 câu, có phương án thay thế):
  Đã chọn: ...            Có thể đã chọn: ...
Cảm giác nó tạo ra (mình ghi được lúc nào, ở đâu):
Vì sao hiệu quả (nguyên lý + bài liên quan):
Cái giá (người chơi nào bị bỏ lại, chi phí làm, rủi ro):
Nhà làm nói gì (nguồn, năm) | Mình suy ra gì:
Bài học mang về (nguyên lý + điều kiện áp dụng):</pre>
<h3>Lỗi hay gặp khi mổ xẻ</h3>
<ul>
<li>Liệt kê tính năng (“có đống lửa, có lời nhắn”) thay vì quyết định và lý do.</li>
<li>Chỉ khen, không tìm ra cái giá nào.</li>
<li>Viết điều mình đoán như thể nhà làm đã nói vậy.</li>
<li>Chép nguyên cơ chế sang game khác thể loại mà không kiểm điều kiện để nó chạy.</li>
</ul>
</div>

<h3>Bài học mang về game của bạn</h3>
<p>Game giả định: <b>“Tháp Chuông Rỉ”</b>, nhập vai hành động u tối. Khu “Xưởng Đúc” có một lò than (điểm nghỉ) ở cổng và một trùm ở cuối. Bản thử đầu: từ lò than đến cửa trùm phải qua 3 nhóm địch, chạy mất 95 giây nếu né hết. Trong buổi thử với 5 người, mỗi người chết ở trùm trung bình 6 lần.</p>
<table><tr><th>Phương án</th><th>Thời gian chạy lại mỗi lần</th><th>× 6 lần chết</th><th>Tổng thời gian chết</th></tr>
<tr><td>Không có đường tắt</td><td>95 giây</td><td>6 × 95</td><td>570 giây = 9,5 phút</td></tr>
<tr><td>Có cửa cuốn mở từ phía trong, nối lò than với hành lang trước trùm</td><td>20 giây</td><td>6 × 20</td><td>120 giây = 2 phút</td></tr></table>
<p>Đường tắt cắt 450 giây (7,5 phút) thời gian chạy lại cho mỗi người chơi trung bình, mà không giảm độ khó của trùm. Bài đặt ngưỡng cho game này: <b>sau khi mở đường tắt, chạy lại không quá 30 giây</b>; 20 giây là đạt.</p>
<ul>
<li><b>Áp dụng quyết định 1–2:</b> cửa cuốn chỉ mở được từ phía hành lang trùm, nên người chơi phải vượt khu một lần trọn vẹn rồi mới được “thưởng” đường ngắn.</li>
<li><b>Áp dụng quyết định 5 cho game chơi một mình:</b> thay lời nhắn của người chơi bằng “dấu phấn của những người thợ trước”, do designer viết, đặt ở chỗ người thử hay chết nhất (lấy từ dữ liệu buổi thử).</li>
<li><b>Áp dụng quyết định 6:</b> không thêm mức độ khó, nhưng thiết kế 3 van giảm áp: một người lính có thể nhờ giúp trước trùm, một vũ khí tầm xa dễ dùng, một khu phụ để luyện thêm cấp.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Mỗi quyết định có phương án thay thế, lý do gọi tên được nguyên lý, và ít nhất một cái giá</li>
<li>Tách rõ “nhà làm nói (kèm nguồn)” và “mình suy ra”</li>
<li>Có ít nhất một con số đo được (thời gian chạy lại, số lần chết, khoảng cách điểm nghỉ)</li>
<li>Bài học mang về có điều kiện áp dụng, không chép nguyên cơ chế</li>
</ul>`,
    takeaways: [
      "Mổ xẻ là tìm quyết định, lý do và cái giá, không phải liệt kê tính năng",
      "Đường tắt vừa là phần thưởng khám phá vừa là công cụ giảm phạt",
      "Khó mà công bằng là khó đọc được, học được và quy được về lỗi của chính mình",
      "Cái khó của Dark Souls là chủ đề của câu chuyện, kèm nhiều van giảm áp không gọi tên"
    ],
    exercise: "Chọn một game hành động hoặc phiêu lưu bạn đã chơi trên 5 giờ. Tìm 3–4 quyết định, viết mỗi quyết định theo khuôn quyết định → vì sao hiệu quả → cái giá, tách điều nhà làm nói với điều bạn suy ra, rồi viết một bài học mang về game của bạn kèm điều kiện áp dụng.",
    quiz: [
      { q: "Trong cách mổ xẻ của bài, điều gì khiến “có đống lửa” chưa được tính là một quyết định?", o: ["Vì đống lửa chỉ là đồ trang trí", "Vì chưa nêu phương án thay thế", "Vì game nào cũng có điểm lưu", "Vì đống lửa không liên quan đến luật"], a: 1, e: "Một quyết định thật phải viết được phương án khác, ví dụ “nghỉ làm địch sống lại” thay vì “giữ địch chết”." },
      { q: "Chạy lại từ điểm nghỉ đến trùm mất 80 giây; mở đường tắt còn 25 giây. Người chơi chết 6 lần ở trùm. Đường tắt tiết kiệm bao nhiêu?", o: ["330 giây", "480 giây", "150 giây", "55 giây"], a: 0, e: "(80 − 25) × 6 = 55 × 6 = 330 giây, tức 5,5 phút thời gian chết, mà độ khó của trùm không đổi." },
      { q: "Vì sao chiến đấu buộc cam kết giúp người chơi thấy cái khó là công bằng?", o: ["Vì trùm trong game có ít máu hơn hẳn", "Vì game cho chọn nhiều mức độ khó khác nhau", "Vì người chơi thấy lỗi nằm ở mình", "Vì hoạt ảnh trông đẹp và mượt hơn hẳn"], a: 2, e: "Khi đòn đã bấm thì phải chạy hết, người chơi thường chỉ ra được lỗi của chính mình (tham đánh), và lỗi sửa được thì học tiếp thay vì bỏ cuộc." },
      { q: "Đâu là cái giá thật của việc kể chuyện bằng mô tả vật phẩm và môi trường?", o: ["Game phải có rất nhiều đoạn cắt cảnh dài", "Nhân vật phụ không có số phận riêng của mình", "Thế giới trông kém phong phú và nghèo nàn hơn", "Nhiều người chơi không nắm được cốt truyện"], a: 3, e: "Người chơi không tra cứu thường không ghép được câu chuyện; người thích truyện rõ ràng sẽ hụt hẫng." }
    ]
  },

  // ───────────────────────── t2 · Portal ─────────────────────────
  {
    id: "t2", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Portal (2007): một cơ chế, dạy không cần chữ, kể chuyện khi im lặng",
    summary: "Portal chỉ có một khẩu súng tạo cổng, chơi trong vài giờ, mà vẫn là một trong những game giải đố được học nhiều nhất. Bài này mổ xẻ cách game dạy qua từng phòng thử nghiệm, đào sâu một cơ chế, dựng câu chuyện của GLaDOS quanh một nhân vật chính không nói, sửa nhờ playtest, và giữ độ dài ngắn.",
    goals: [
      "Phân tích cách Portal dạy cơ chế qua chuỗi phòng: giới thiệu, luyện, kết hợp, bẻ cong",
      "Giải thích vì sao đào sâu một cơ chế cho chiều sâu hơn thêm nhiều cơ chế",
      "Chỉ ra cách game kể chuyện qua giọng nói và môi trường mà không lấy quyền điều khiển",
      "Lập bảng chuỗi phòng cho một game giải đố của bạn, có thời gian giải mục tiêu và ngưỡng sửa"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Portal</b> (Valve, 2007, phát hành trong gói The Orange Box) là game giải đố góc nhìn thứ nhất: người chơi là Chell, đi qua khoảng 20 phòng thử nghiệm (đánh số 00 đến 19) của trung tâm Aperture Science.</p>
<p>Công cụ duy nhất là súng tạo cổng: bắn hai cổng lên tường, đi vào cổng này ra cổng kia, giữ nguyên đà rơi. Suốt hành trình, trí tuệ nhân tạo GLaDOS nói chuyện với người chơi qua loa.</p>

<h3>Nguồn gốc ngắn</h3>
<p>Portal bắt nguồn từ <i>Narbacher Drop</i>, đồ án của một nhóm sinh viên trường DigiPen. Valve tuyển cả nhóm và giao làm Portal với một đội nhỏ. Bản thân điều kiện này đã là một quyết định: đội nhỏ, phạm vi nhỏ, một ý tưởng làm cho thật kỹ.</p>

<h3>Quyết định 1: dạy bằng phòng thử nghiệm, mỗi phòng một ý</h3>
<ul>
<li><b>Quyết định:</b> game chia thành chuỗi phòng ngắn. Lúc đầu người chơi chưa có súng: cổng được đặt sẵn để họ hiểu “đi vào đây, ra chỗ kia”. Sau đó được súng bắn một loại cổng, mãi giữa game mới có súng bắn đủ hai cổng. Mỗi phòng thêm đúng một ý mới (khối hộp, nút bấm, quả cầu năng lượng, súng tự động, cú “văng” nhờ giữ đà rơi), rồi các phòng sau ghép những ý đã học.</li>
<li><b>Vì sao hiệu quả:</b> trí nhớ làm việc chỉ giữ được vài thứ cùng lúc (tải nhận thức, Sweller 1988). Một ý mỗi phòng nghĩa là người chơi luôn biết “cái mới ở đây là gì”. Học bằng làm, không bằng đọc: người chơi tự nghĩ ra lời giải thì nhớ lâu hơn được chỉ (hiệu ứng tự tạo, Slamecka &amp; Graf 1978). Xem bài <i>Trí nhớ và học</i>, <i>UX trong game: onboarding</i>, <i>Độ khó, đường cong học và nhịp độ</i>.</li>
<li><b>Cái giá:</b> chuỗi phòng nối tiếp dễ thành nhàm và thế giới trông nhân tạo. Portal biến cái giá này thành lợi thế: bối cảnh <i>chính là</i> một phòng thí nghiệm, nên cấu trúc “từng bài kiểm tra” hợp lý trong câu chuyện. Game khác dùng cấu trúc này mà không có lý do trong thế giới thì người chơi sẽ thấy rõ khung xương.</li>
</ul>

<h3>Quyết định 2: một cơ chế, đào sâu thay vì thêm</h3>
<ul>
<li><b>Quyết định:</b> người chơi chỉ có một công cụ. Mọi thứ khác trong phòng (khối hộp, nút, cầu năng lượng, súng tự động, mặt tường bắn được hay không) đều tồn tại để <b>tương tác với cổng</b>, không phải để thêm hệ thống riêng.</li>
<li><b>Vì sao hiệu quả:</b> chiều sâu đến từ số cách các thứ tác động lên nhau, không từ số nút bấm (bài <i>Hệ thống liên kết và tình huống nảy sinh</i>). Một luật duy nhất được hiểu thật kỹ, rồi bị dùng theo cách bất ngờ, cho khoảnh khắc “à hiểu rồi” mạnh hơn nhiều so với học thêm luật mới. Người chơi cảm thấy mình giỏi lên rõ rệt: nhu cầu thấy mình có năng lực (bài <i>Động lực: vì sao người ta chơi</i>).</li>
<li><b>Cái giá:</b> độ đa dạng có giới hạn: một cơ chế chỉ đủ ý mới cho một khoảng thời gian nhất định. Game phải dừng trước khi cạn ý (xem quyết định 6). Nếu cơ chế lõi không đủ sâu, cách làm này đổ vỡ cả game; vì vậy phải thử cơ chế bằng prototype trước khi đặt cược.</li>
</ul>

<h3>Quyết định 3: câu chuyện qua giọng nói, nhân vật chính im lặng</h3>
<ul>
<li><b>Quyết định:</b> Chell không nói một lời. Câu chuyện đến từ giọng GLaDOS (lồng tiếng bởi Ellen McLain, kịch bản chính của Erik Wolpaw cùng Chet Faliszek) vang lên trong khi người chơi vẫn điều khiển. Ban đầu giọng nói lạnh lùng như máy hướng dẫn; dần dần lời nói có vết nứt, có những lời hứa đáng ngờ về phần thưởng ở cuối, và có những góc khuất sau tường với chữ vẽ nguệch ngoạc của một người từng ở đây, cho thấy sự thật khác hẳn.</li>
<li><b>Vì sao hiệu quả:</b> không có cắt cảnh nào lấy quyền điều khiển, nên người chơi không bị kéo ra khỏi trải nghiệm (bài <i>Narrative design: kể chuyện bằng gameplay</i>). Mâu thuẫn giữa <b>điều nghe thấy</b> (giọng nói tự tin, thân thiện) và <b>điều nhìn thấy</b> (góc khuất, chữ cảnh báo) tạo khoảng trống thông tin: người chơi tự đặt câu hỏi “có gì không ổn?”. Sự hài hước giữ cho câu chuyện đáng nghe ngay cả với người chỉ muốn giải đố.</li>
<li><b>Cái giá:</b> phụ thuộc rất nặng vào chất lượng viết và lồng tiếng; hài hước khó dịch sang ngôn ngữ khác. Người chơi giải nhanh có thể đi trước lời thoại, nên thoại phải được canh theo tốc độ chơi, việc này tốn công thử đi thử lại.</li>
</ul>

<h3>Quyết định 4: gắn cảm xúc vào một khối hộp, rồi bắt bỏ nó đi</h3>
<ul>
<li><b>Quyết định:</b> ở một phòng gần cuối, người chơi được giao một khối hộp có in hình trái tim (Companion Cube), phải mang theo suốt phòng, và GLaDOS nói về nó như một người bạn. Cuối phòng, người chơi buộc phải thả nó vào lò thiêu để đi tiếp.</li>
<li><b>Vì sao hiệu quả:</b> thứ mình đã giữ và chăm lo thì mình quý hơn giá trị thật (hiệu ứng sở hữu, Kahneman, Knetsch &amp; Thaler 1990; hiệu ứng IKEA). Một khối hộp vô tri thành nhân vật chỉ nhờ thời gian ở cạnh và lời thoại. Đồng thời, đây là một <b>bài học cơ chế trá hình</b>: thao tác thả vật vào lò thiêu chính là thao tác người chơi cần trong trận cuối. Một cảnh vừa kể chuyện vừa dạy.</li>
<li><b>Cái giá:</b> nếu người chơi không gắn bó, cảnh này trơ trọi, vì vậy nó phải đủ ngắn và đủ hài để không thành ép cảm xúc. Một cảnh dựa vào cảm xúc như vậy chỉ biết được có chạy hay không khi xem người thật chơi (xem quyết định 5).</li>
</ul>

<h3>Quyết định 5: để playtest quyết định thiết kế</h3>
<ul>
<li><b>Quyết định:</b> Valve có truyền thống cho người ngoài chơi thử liên tục và sửa theo điều quan sát được; bài viết của Ken Birdwell (1999) về quy trình làm Half-Life mô tả văn hoá này. Portal có chế độ <b>bình luận của nhà phát triển</b> ngay trong game, trong đó các thành viên kể nhiều thay đổi đến từ việc xem người thử bị kẹt, hiểu nhầm hay bỏ qua thứ gì.</li>
<li><b>Vì sao hiệu quả:</b> người làm game biết lời giải nên không thể tự thấy chỗ khó hiểu (lời nguyền của người biết). Quan sát hành vi đáng tin hơn hỏi ý kiến: người ta thường không tự giải thích đúng vì sao mình làm gì (Nisbett &amp; Wilson 1977). Xem bài <i>Playtest có phương pháp và đọc dữ liệu</i>, <i>Prototype giấy và buổi playtest đầu tiên</i>.</li>
<li><b>Cái giá:</b> tốn thời gian và người; cần nhiều vòng. Mài quá kỹ theo người thử có thể làm mất những đoạn khó có chủ đích. Playtest cho biết <i>chỗ nào</i> có vấn đề, designer vẫn phải quyết định <i>sửa thế nào</i>.</li>
</ul>

<h3>Quyết định 6: ngắn có chủ đích, và phá vỡ khuôn đúng lúc</h3>
<ul>
<li><b>Quyết định:</b> game chỉ kéo dài vài giờ. Sau khi người chơi đã quen nhịp “vào phòng, giải, đi thang máy”, ở phòng cuối khuôn bị phá: người chơi thoát khỏi lối đi được sắp đặt và lạc vào phía sau hậu trường của trung tâm, nơi mọi thứ thô và lộn xộn. Game kết bằng trận đối đầu với GLaDOS và một bài hát kết (“Still Alive”, Jonathan Coulton).</li>
<li><b>Vì sao hiệu quả:</b> game kết thúc khi cơ chế vẫn còn tươi, nên ấn tượng cuối là tốt (đỉnh và kết, Redelmeier &amp; Kahneman 1996). Một khuôn lặp đủ lâu tạo ra kỳ vọng; phá kỳ vọng đó gây bất ngờ mạnh vì não phản ứng mạnh với điều trái dự đoán (lỗi dự đoán, Schultz và cộng sự 1997; bài <i>Phần thưởng, kỳ vọng và thói quen</i>).</li>
<li><b>Cái giá:</b> giá trị “bao nhiêu tiền cho bao nhiêu giờ chơi” bị đặt câu hỏi nếu bán riêng với giá cao. Valve giảm rủi ro bằng cách đưa Portal vào một gói nhiều game. Với đội indie, ngắn là hợp lý về sản xuất, nhưng cần định giá và truyền thông cho phù hợp.</li>
</ul>

<h3>Bảng tóm tắt: quyết định → nguyên lý → bài liên quan</h3>
<table><tr><th>Quyết định</th><th>Nguyên lý chính</th><th>Bài trong app</th></tr>
<tr><td>Mỗi phòng một ý</td><td>Tải nhận thức; tự nghĩ ra thì nhớ lâu</td><td>Trí nhớ và học · UX: onboarding</td></tr>
<tr><td>Một cơ chế, đào sâu</td><td>Chiều sâu từ tương tác; cảm giác có năng lực</td><td>Hệ thống liên kết · Động lực</td></tr>
<tr><td>GLaDOS kể khi người chơi vẫn chơi</td><td>Không ngắt quyền điều khiển; nghe khác thấy</td><td>Narrative design</td></tr>
<tr><td>Companion Cube</td><td>Hiệu ứng sở hữu; cảnh kể chuyện kiêm dạy cơ chế</td><td>Phần thưởng, kỳ vọng · Narrative design</td></tr>
<tr><td>Playtest quyết định</td><td>Lời nguyền của người biết; xem hành vi, không hỏi ý kiến</td><td>Playtest có phương pháp</td></tr>
<tr><td>Ngắn, phá khuôn cuối</td><td>Đỉnh và kết; lỗi dự đoán</td><td>Cảm xúc, nhịp căng · Phần thưởng, kỳ vọng</td></tr></table>

<div class="deep">
<h3>Tâm lý phía sau: vì sao giải được một câu đố lại sướng đến thế</h3>
<p><b>Khoảnh khắc “à hiểu rồi”.</b> Câu đố hay là câu đố mà lúc đầu người chơi nhìn theo một cách sai, rồi đột ngột nhìn ra cách đúng. Cảm giác bừng sáng đó mạnh nhất khi người chơi <i>đã có đủ mảnh</i> từ các phòng trước, chỉ chưa ghép đúng. Vì vậy chuỗi dạy kỹ ở đầu game không làm câu đố dễ đi, mà làm cho cú “à” về sau trở nên công bằng.</p>
<p><b>Tự nghĩ ra thì nhớ.</b> Slamecka &amp; Graf (1978) cho thấy thông tin người học tự tạo ra được nhớ tốt hơn thông tin được đọc. Portal không bao giờ nói “hãy đặt cổng dưới sàn để văng xa”; người chơi tự khám phá và luật đó ở lại trong đầu đến tận phòng cuối.</p>
<p><b>Ít ý mới mỗi lúc.</b> Tải nhận thức (Sweller 1988) giải thích vì sao phòng giới thiệu phải gần như trống: chỉ có ý mới và thứ đã quen. Nhồi hai ý mới vào một phòng thì người chơi không biết mình kẹt vì ý nào.</p>
<p><b>Kẻ phản diện ở bên cạnh.</b> GLaDOS có mặt suốt hành trình, không phải chỉ ở trận cuối. Người chơi có thời gian để nghi ngờ, rồi bực, rồi muốn “trả đũa”, nên trận cuối mang sức nặng cảm xúc dù cơ chế rất đơn giản.</p>
<div class="case"><b>Ví dụ thật: phòng cuối và cú thoát ra hậu trường</b><p>Sau hàng loạt phòng có cùng nhịp, phòng cuối dường như là thêm một bài kiểm tra; rồi đường ray đưa người chơi về phía ngọn lửa. Người chơi phải tự dùng súng cổng để thoát, và từ đây không còn phòng thử nghiệm sạch sẽ nào nữa: chỉ còn đường ống, lối bảo trì và những dấu vết của người từng trốn ở đây. Khuôn mẫu được xây công phu suốt game chính là thứ làm cú phá khuôn có sức nặng.</p></div>
<h3>Hiểu sai hay gặp</h3>
<ul>
<li><b>“Portal hay vì súng cổng độc đáo.”</b> Ý tưởng chỉ là điểm bắt đầu; cái làm nên game là chuỗi phòng dạy và nhịp đưa ý mới.</li>
<li><b>“Ngắn là vì thiếu kinh phí.”</b> Ngắn là lựa chọn: dừng trước khi cơ chế hết ý mới.</li>
<li><b>“Nhân vật im lặng thì không có cảm xúc.”</b> Người chơi lấp chỗ trống bằng cảm xúc của chính mình; cảm xúc nằm ở mối quan hệ với GLaDOS.</li>
<li><b>“Cứ thêm hài là có Portal.”</b> Hài trong Portal đi kèm một sự thật đáng sợ; hài không có lớp dưới thì chỉ là đùa vui.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game giải đố</h3>
<ol>
<li><b>Lập “bảng phòng”.</b> Với mỗi phòng hoặc câu đố: ý mới là gì (nếu có), những ý cũ nào được dùng lại, đây là phòng loại gì (giới thiệu, luyện, kết hợp, bẻ cong), mình mất bao lâu và kẹt ở đâu.</li>
<li><b>Đếm ý mới theo thời gian.</b> Bao nhiêu phút thì có một ý mới? Chỗ nào game ngừng thêm ý và chỉ ghép? Đường này cho thấy nhịp học của game.</li>
<li><b>Tìm khoảnh khắc “à”.</b> Đánh dấu những phòng mình phải dừng lại suy nghĩ rồi bừng ra. Hỏi: phòng nào trước đó đã đưa đủ mảnh cho lời giải này?</li>
<li><b>Nghe câu chuyện song song.</b> Ghi lại lúc nào lời thoại hay môi trường đổi giọng, và nó khớp với tiến trình giải đố ở đâu.</li>
<li><b>Đối chiếu nguồn của nhà làm.</b> Với Portal, bật chế độ bình luận của nhà phát triển và ghi chỗ nào nhà làm nói đã sửa sau playtest.</li>
<li><b>Viết bài học chuyển giao</b> kèm điều kiện: “mỗi phòng một ý” chạy được khi có một cơ chế lõi đủ sâu và người chơi được thử an toàn trước khi bị thử thách.</li>
</ol>
<p><b>Mẫu bảng phòng:</b></p>
<pre>Phòng | Ý mới       | Ý cũ dùng lại | Loại      | Mình mất | Kẹt ở đâu / "à" ở đâu
01    | cổng đặt sẵn| -             | giới thiệu| 1 phút   | -
02    | ...         | ...           | ...       | ...      | ...</pre>
<h3>Lỗi hay gặp khi mổ xẻ game giải đố</h3>
<ul>
<li>Chỉ ghi lời giải, không ghi vì sao mình đã nghĩ sai lúc đầu.</li>
<li>Bỏ qua phòng dễ, trong khi phòng dễ mới là nơi game dạy.</li>
<li>Không đo thời gian, nên không thấy nhịp học.</li>
</ul>
</div>

<h3>Bài học mang về game của bạn</h3>
<p>Game giả định: <b>“Gương Đôi”</b>, giải đố góc nhìn ngang. Cơ chế lõi: đặt một tấm gương xuống đất, nhân vật đổi chỗ với bóng phản chiếu của mình qua gương. Các yếu tố phụ đều tác động lên gương: ánh sáng (không có sáng thì không có bóng), cửa nặng (bóng đứng thay mình đè nút), lính gác (nhìn thấy bóng thì đuổi theo bóng).</p>
<table><tr><th>Phòng</th><th>Ý mới</th><th>Loại</th><th>Thời gian giải mục tiêu (trung vị)</th></tr>
<tr><td>1</td><td>Gương đặt sẵn, đổi chỗ qua vực</td><td>Giới thiệu</td><td>1 phút</td></tr>
<tr><td>2</td><td>Tự đặt gương</td><td>Giới thiệu</td><td>1 phút</td></tr>
<tr><td>3</td><td>(không)</td><td>Luyện</td><td>2 phút</td></tr>
<tr><td>4</td><td>Ánh sáng: không sáng thì không có bóng</td><td>Giới thiệu</td><td>2 phút</td></tr>
<tr><td>5</td><td>(không)</td><td>Kết hợp: đặt gương + đèn</td><td>3 phút</td></tr>
<tr><td>6</td><td>Cửa nặng</td><td>Giới thiệu</td><td>2 phút</td></tr>
<tr><td>7</td><td>(không)</td><td>Bẻ cong: để bóng đè nút, mình đi cửa khác</td><td>4 phút</td></tr>
<tr><td>8</td><td>Lính gác đuổi theo bóng</td><td>Giới thiệu</td><td>3 phút</td></tr>
<tr><td>9</td><td>(không)</td><td>Kết hợp cả ba</td><td>5 phút</td></tr>
<tr><td>10</td><td>(không)</td><td>Bẻ cong: dùng bóng làm mồi nhử lính</td><td>6 phút</td></tr></table>
<p>Tổng thời gian mục tiêu: 1 + 1 + 2 + 2 + 3 + 2 + 4 + 3 + 5 + 6 = <b>29 phút</b> cho chương đầu; 4 ý mới (tự đặt gương, ánh sáng, cửa nặng, lính gác), không phòng nào có quá 1 ý mới.</p>
<p><b>Đọc dữ liệu thử:</b> 6 người chơi phòng 7, thời gian trung vị là 11 phút, gấp 11 ÷ 4 = 2,75 lần mục tiêu. Bài đặt ngưỡng: vượt 2 lần mục tiêu là phải xem lại. Quan sát cho thấy 4/6 người không nghĩ tới việc bóng có thể ở lại đè nút → phòng 6 chưa dạy đủ. Sửa: ở phòng 6 đặt một nút ngay cạnh chỗ bóng xuất hiện, để người chơi “vô tình” thấy bóng đè nút một lần trước khi phải dùng điều đó có chủ đích.</p>
<h3>Checklist</h3>
<ul>
<li>Mỗi phòng tối đa 1 ý mới; phòng giới thiệu gần như không thể thất bại</li>
<li>Mỗi ý mới được luyện ít nhất một lần trước khi bị ghép hoặc bẻ cong</li>
<li>Mọi phòng “bẻ cong” đều có phòng trước đã đưa đủ mảnh</li>
<li>Có thời gian giải mục tiêu và ngưỡng sửa (ví dụ 2 lần mục tiêu)</li>
<li>Câu chuyện có lý do cho cấu trúc từng phòng, và có một lúc phá khuôn</li>
</ul>`,
    takeaways: [
      "Mỗi phòng một ý mới; thử an toàn trước, ghép và bẻ cong sau",
      "Chiều sâu đến từ tương tác với một cơ chế lõi, không từ số cơ chế",
      "Kể chuyện khi người chơi vẫn điều khiển; để lời nói và hình ảnh mâu thuẫn tạo nghi ngờ",
      "Playtest chỉ ra chỗ hỏng; ngắn có chủ đích và phá khuôn đúng lúc làm ấn tượng cuối mạnh"
    ],
    exercise: "Chọn một game giải đố bạn đã chơi. Lập bảng 10 phòng hoặc câu đố đầu (ý mới, ý cũ, loại phòng, thời gian, chỗ kẹt), tìm 3 quyết định thiết kế theo khuôn quyết định → vì sao hiệu quả → cái giá, rồi viết một bài học mang về game của bạn kèm điều kiện áp dụng.",
    quiz: [
      { q: "Vì sao chuỗi phòng của Portal chỉ thêm khoảng một ý mới mỗi phòng?", o: ["Vì đội làm không đủ thời gian", "Vì để người chơi biết mình kẹt ở ý nào", "Vì máy thời đó không chạy nổi phòng lớn", "Vì cốt truyện yêu cầu như vậy"], a: 1, e: "Trí nhớ làm việc có hạn; một ý mới mỗi phòng giúp người chơi tập trung và biết chính xác điều mình đang học." },
      { q: "Phòng có mục tiêu giải 5 phút; 6 người thử có trung vị 12 phút. Ngưỡng xem lại là 2 lần mục tiêu. Kết luận nào đúng?", o: ["Vượt ngưỡng, cần xem lại", "Chưa tới ngưỡng, giữ nguyên", "Đúng bằng ngưỡng, có thể bỏ qua", "Không đủ dữ liệu để so sánh"], a: 0, e: "12 ÷ 5 = 2,4 lần, vượt ngưỡng 2 lần (10 phút). Bước tiếp theo là xem người thử kẹt ở đâu, thường là phòng trước chưa dạy đủ." },
      { q: "Ngoài việc tạo cảm xúc, cảnh bỏ Companion Cube vào lò thiêu còn làm gì?", o: ["Mở khoá một vũ khí mới cho người chơi", "Cho người chơi lưu game giữa chừng", "Dạy thao tác dùng ở trận cuối", "Giảm độ khó của phòng ngay sau đó"], a: 2, e: "Thả vật vào lò thiêu chính là thao tác cần trong trận cuối với GLaDOS: một cảnh vừa kể chuyện vừa dạy cơ chế." },
      { q: "Cấu trúc “từng phòng thử nghiệm” phải trả giá gì, và Portal xử lý thế nào?", o: ["Tốn bộ nhớ; game nén bớt hình ảnh và âm thanh", "Khó kể chuyện; game bỏ hẳn cốt truyện của mình", "Dễ lạc đường; game thêm một bản đồ thật chi tiết", "Dễ nhàm; game đặt bối cảnh là phòng thí nghiệm"], a: 3, e: "Chuỗi phòng dễ trông nhân tạo; Portal biến nó thành hợp lý vì thế giới chính là một trung tâm thử nghiệm, rồi phá khuôn ở cuối." }
    ]
  },

  // ───────────────────────── t3 · Alien: Isolation ─────────────────────────
  {
    id: "t3", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Alien: Isolation (2014): kẻ săn không thể giết và nỗi sợ được điều khiển",
    summary: "Một con quái vật duy nhất, không thể giết, săn người chơi suốt cả game. Bài này mổ xẻ trí tuệ nhân tạo hai lớp của con alien, nhịp căng được điều khiển, máy dò chuyển động như công cụ gây căng thẳng, trạm lưu thủ công và rủi ro, cùng âm thanh vừa là thông tin vừa là mối nguy.",
    goals: [
      "Giải thích AI hai lớp: lớp “đạo diễn” biết người chơi ở đâu và lớp “sinh vật” phải tự tìm",
      "Phân tích vì sao kẻ săn không thể giết, máy dò và trạm lưu đều tạo căng thẳng, và cái giá của từng thứ",
      "Nối các quyết định với tâm lý sợ hãi: bất định, sợ mất, căng rồi thả",
      "Thiết kế một thanh đo căng thẳng có số liệu cho kẻ săn trong game kinh dị của bạn"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Alien: Isolation</b> (Creative Assembly, phát hành bởi SEGA, 2014) là game kinh dị sinh tồn góc nhìn thứ nhất, lấy bối cảnh 15 năm sau bộ phim <i>Alien</i> (1979): người chơi là Amanda Ripley, mắc kẹt trên trạm vũ trụ Sevastopol.</p>
<p>Phần lớn thời gian, người chơi bị một con alien duy nhất săn đuổi; nó không thể bị giết, nên cách sống sót là trốn, đánh lạc hướng và đi thật khẽ.</p>

<h3>Về nguồn</h3>
<p>Phần mô tả cách AI hoạt động dưới đây dựa chủ yếu vào phân tích của Tommy Thompson (kênh AI and Games), bài “The Perfect Organism: The AI of Alien: Isolation”, tổng hợp từ các chia sẻ của đội làm game. Chi tiết số liệu bên trong game không được công bố đầy đủ; mọi con số trong bài là của game giả định ở cuối bài.</p>

<h3>Quyết định 1: AI hai lớp, một lớp biết, một lớp phải tìm</h3>
<ul>
<li><b>Quyết định:</b> trí tuệ nhân tạo (AI) của con alien chia làm hai tầng. Tầng trên, gọi là <b>“đạo diễn”</b>, luôn biết người chơi đang ở đâu và thỉnh thoảng gửi con alien tới một khu vực gần đó. Tầng dưới là chính <b>sinh vật</b>: nó không biết vị trí chính xác, phải tìm bằng giác quan, tức nhìn thấy và nghe thấy.</li>
<li><b>Vì sao hiệu quả:</b> nếu chỉ có tầng dưới, con alien có thể đi lạc rất xa và người chơi thoải mái hàng chục phút; nếu nó biết hết thì người chơi bị bắt mà không làm gì sai, cảm giác “nó gian lận”. Hai tầng cho cả hai: mối nguy <b>luôn ở gần</b>, nhưng bị phát hiện là do mình <b>bị thấy hoặc bị nghe</b>. Giống ý tưởng “đạo diễn AI” của Left 4 Dead (Booth, 2009), nhưng thay vì điều chỉnh số zombie thì điều chỉnh vị trí của một kẻ săn. Xem bài <i>AI hành vi: state machine và behavior tree</i>, <i>Dàn dựng trận và nhịp cường độ</i>.</li>
<li><b>Cái giá:</b> người chơi không thấy tầng đạo diễn, chỉ thấy con alien “lại ở gần mình”. Nếu đạo diễn đẩy nó tới quá thường, một bộ phận người chơi vẫn thấy bị đeo bám vô lý. Cân hai tầng mất nhiều vòng thử, và rất khó giải thích lỗi cho đội vì nguyên nhân nằm ở sự phối hợp chứ không ở một tầng.</li>
</ul>

<h3>Quyết định 2: nhịp căng có van xả</h3>
<ul>
<li><b>Quyết định:</b> theo phân tích của Thompson, game theo dõi mức căng thẳng của người chơi qua các dấu hiệu như con alien ở gần bao lâu, có nhìn thấy người chơi không. Khi mức này quá cao, đạo diễn cho con alien rút đi một lúc (thường vào đường ống thông gió), cho người chơi thời gian thở, rồi mới gửi nó quay lại.</li>
<li><b>Vì sao hiệu quả:</b> không ai sợ liên tục được; căng thẳng kéo dài làm người ta tê đi hoặc bỏ cuộc. Có đoạn thả thì đoạn căng sau mới có sức nặng (bài <i>Cảm xúc, nhịp căng và flow</i>). Tiếng con alien bò trong trần nhà khi rút đi cũng giữ cho đoạn thả vẫn còn chút lo âu.</li>
<li><b>Cái giá:</b> người chơi kỳ cựu có thể đoán được nhịp và tận dụng khoảng nghỉ. Ngưỡng nào là “quá căng” khác nhau theo từng người; một con số cho tất cả sẽ quá nhẹ với người này, quá nặng với người kia.</li>
</ul>

<h3>Quyết định 3: kẻ săn không thể giết, và nó “học”</h3>
<ul>
<li><b>Quyết định:</b> không vũ khí nào giết được con alien. Súng phun lửa chỉ đuổi nó đi một lúc và tốn nhiên liệu hiếm. Theo Thompson, cây hành vi (behavior tree, sơ đồ quyết định AI dùng để chọn việc làm) của nó có nhiều nhánh bị khoá lúc đầu và được mở dần: ví dụ về sau nó biết kiểm tra cả tủ và gầm bàn, những chỗ người chơi quen trốn.</li>
<li><b>Vì sao hiệu quả:</b> bỏ hẳn lựa chọn “đánh” biến mọi lần gặp thành bài toán né, trốn, dụ. Người chơi không bao giờ thật sự an toàn, nhưng vẫn có cách sống sót, nên bất lực ở đây là bất lực <i>có kiểm soát</i>. Nhánh hành vi mở dần khiến mẹo cũ hết hiệu quả, buộc người chơi đổi cách, và tạo ảo giác con alien thông minh, đang học mình.</li>
<li><b>Cái giá:</b> căng thẳng không lối thoát trong một game dài dễ thành mệt mỏi; nhiều bài đánh giá cho rằng game dài hơn mức nó cần. Game phải chèn các đoạn không có alien (người máy, con người thù địch) để đổi nhịp, nhưng những đoạn đó lại bị một số người thấy kém hấp dẫn. Hành vi “học” khó kiểm thử vì phụ thuộc lịch sử chơi của từng người.</li>
</ul>

<h3>Quyết định 4: máy dò chuyển động, thông tin có giá</h3>
<ul>
<li><b>Quyết định:</b> người chơi có một máy dò chuyển động cầm tay: hiện chấm cho biết có vật đang di chuyển ở hướng nào, xa bao nhiêu, nhưng không cho biết ở trên hay dưới. Khi giơ máy lên, cảnh phía sau bị mờ đi; máy còn phát tiếng bíp mà con alien ở gần có thể nghe thấy.</li>
<li><b>Vì sao hiệu quả:</b> thông tin <b>có mà không đủ</b> là chất liệu của nỗi sợ: chấm đang tiến lại gần nhưng không thấy gì trước mặt, nghĩa là nó ở trên trần hoặc dưới sàn. Người chơi tự điền phần thiếu bằng kịch bản xấu nhất. Mỗi lần dùng máy là một đánh đổi: biết thêm về con alien nhưng mất tầm nhìn và có thể lộ vị trí. Xem bài <i>HUD và phản hồi trong trận</i>, <i>Tri giác và chú ý</i>.</li>
<li><b>Cái giá:</b> người chơi có thể nhìn màn hình máy dò nhiều hơn nhìn thế giới mà đội art đã dày công dựng; game kinh dị dễ biến thành trò đọc rađa. Thiết kế phải giữ các điểm yếu của máy (mờ cảnh, có tiếng) để người chơi không dùng liên tục.</li>
</ul>

<h3>Quyết định 5: lưu thủ công ở trạm, và chính việc lưu cũng nguy hiểm</h3>
<ul>
<li><b>Quyết định:</b> phần lớn tiến trình chỉ được lưu khi người chơi tới một trạm lưu trên tường và dùng nó. Việc lưu mất vài giây đứng yên, trong lúc đó con alien vẫn có thể xuất hiện. Các trạm cách nhau khá xa.</li>
<li><b>Vì sao hiệu quả:</b> mỗi phút kể từ lần lưu cuối là “vốn” có thể mất, và người ta sợ mất hơn ham được (Kahneman &amp; Tversky 1979), nên càng lâu chưa lưu càng căng. Nhìn thấy trạm lưu là một cú nhẹ nhõm, nhưng vài giây chờ lưu lại kéo căng thẳng lên lần cuối. Chết có hậu quả thật thì sợ mới thật; nếu game tự lưu mỗi chục giây thì con alien chỉ còn là chướng ngại phiền phức.</li>
<li><b>Cái giá:</b> mất 15–20 phút tiến trình vì một lần bị bắt là lý do bỏ game rất phổ biến. Người có ít thời gian chơi hoặc dễ bị kích động bởi căng thẳng sẽ bị loại ra. Đây là đánh đổi có chủ đích giữa sức nặng của nỗi sợ và sự dễ tiếp cận.</li>
</ul>

<h3>Quyết định 6: âm thanh hai chiều</h3>
<ul>
<li><b>Quyết định:</b> âm thanh vừa là <b>thông tin</b> cho người chơi (tiếng con alien bò trong ống, tiếng bước chân nặng, tiếng rít khi nó rơi xuống), vừa là <b>mối nguy</b> do người chơi tạo ra (chạy gây tiếng, va đồ, máy dò bíp). Người chơi còn có thể chế đồ gây tiếng ồn để dụ con alien đi chỗ khác.</li>
<li><b>Vì sao hiệu quả:</b> người chơi phải nghe thật chăm, nên mọi tiếng động nhỏ đều được chú ý và đều có thể đáng sợ. Việc mình gây tiếng là lựa chọn: chạy nhanh để kịp tới cửa, hay đi chậm cho an toàn. Âm thanh dụ địch cho người chơi một cách chủ động thay đổi tình thế mà không cần đánh nhau. Xem bài <i>Tri giác và chú ý</i>.</li>
<li><b>Cái giá:</b> trải nghiệm phụ thuộc thiết bị nghe; với loa kém hoặc người khiếm thính, phần lớn thông tin bị mất nếu không có tín hiệu thay thế bằng hình. Âm thanh phải được trộn cực kỳ cẩn thận để tiếng quan trọng không bị nhạc nền lấn.</li>
</ul>

<h3>Bảng tóm tắt: quyết định → nguyên lý → bài liên quan</h3>
<table><tr><th>Quyết định</th><th>Nguyên lý chính</th><th>Bài trong app</th></tr>
<tr><td>AI hai lớp</td><td>Mối nguy luôn gần nhưng bị phát hiện là công bằng</td><td>AI hành vi · Dàn dựng trận</td></tr>
<tr><td>Van xả căng thẳng</td><td>Căng rồi thả; không ai sợ liên tục được</td><td>Cảm xúc, nhịp căng và flow</td></tr>
<tr><td>Không thể giết, nhánh hành vi mở dần</td><td>Bất lực có kiểm soát; chống lặp chiến thuật</td><td>Bộ kẻ địch · Thiên kiến và công bằng</td></tr>
<tr><td>Máy dò chuyển động</td><td>Thông tin thiếu → tưởng tượng xấu nhất; đánh đổi thông tin lấy an toàn</td><td>HUD và phản hồi · Tri giác và chú ý</td></tr>
<tr><td>Trạm lưu thủ công</td><td>Sợ mất; hậu quả thật làm nỗi sợ thật</td><td>Phần thưởng, kỳ vọng · Độ khó</td></tr>
<tr><td>Âm thanh hai chiều</td><td>Chú ý cao độ; tiếng động là lựa chọn</td><td>Tri giác và chú ý</td></tr></table>

<div class="deep">
<h3>Tâm lý phía sau: nỗi sợ đến từ chờ đợi, không từ giật mình</h3>
<p><b>Chờ đợi đáng sợ hơn cú hù.</b> Giật mình (jump scare) chỉ kéo dài vài giây. Nỗi sợ kéo dài đến từ <i>bất định</i>: biết có mối nguy, không biết nó ở đâu và khi nào tới. Mọi quyết định ở trên đều nhắm vào bất định: đạo diễn giữ nó gần, máy dò cho thông tin thiếu, âm thanh vọng từ ống thông gió không rõ hướng.</p>
<p><b>Tưởng tượng làm việc thay designer.</b> Khi thông tin thiếu, người ta điền vào bằng kịch bản tệ nhất. Vì vậy con alien càng ít xuất hiện rõ, nó càng đáng sợ; mỗi lần lộ diện quá lâu lại làm nỗi sợ giảm đi một chút.</p>
<p><b>Nhẹ nhõm làm lần sợ sau mạnh hơn.</b> Theo thuyết chuyển dời kích thích (Zillmann 1971), hưng phấn còn sót lại từ một cảm xúc dễ “chảy” sang cảm xúc kế tiếp. Ngay sau một lần thoát chết, cơ thể vẫn còn căng; một tiếng động nhỏ lúc này đáng sợ hơn bình thường. Van xả không xoá căng thẳng mà nạp lại cho lần sau.</p>
<p><b>Hậu quả thật làm nỗi sợ thật.</b> Sợ mất hơn ham được (Kahneman &amp; Tversky 1979): khi một lần bị bắt có thể lấy đi 15 phút tiến trình, trái tim người chơi đập thật. Nhưng nếu mất quá nhiều và quá thường, sợ biến thành chán và bỏ cuộc (bất lực tập nhiễm, Seligman &amp; Maier 1967).</p>
<div class="case"><b>Ví dụ thật: núp trong tủ</b><p>Người chơi có thể trốn trong tủ đồ. Khi con alien tới gần và đánh hơi, người chơi phải nghiêng người ra sau, nín thở; nín quá lâu thì nhân vật bị ngạt và mất máu. Một hành động “an toàn” vẫn đòi người chơi chủ động và có giới hạn thời gian. Và vì con alien dần học được việc kiểm tra tủ, nơi trốn quen nhất cũng không còn chắc chắn: không có vị trí nào an toàn vĩnh viễn.</p></div>
<h3>Hiểu sai hay gặp</h3>
<ul>
<li><b>“Con alien thông minh vì nó biết mình ở đâu.”</b> Ngược lại: sinh vật không biết, chỉ có tầng đạo diễn biết vùng chung. Chính việc nó phải tìm mới làm người chơi trốn được.</li>
<li><b>“Kinh dị là nhiều cú hù.”</b> Cú hù dùng nhiều thì người chơi quen; nỗi sợ bền nằm ở chờ đợi và bất định.</li>
<li><b>“Không thể giết = không có công cụ.”</b> Người chơi có rất nhiều công cụ (lửa, đồ gây tiếng, tủ, ống thông gió); chỉ không có công cụ để <i>chấm dứt</i> mối nguy.</li>
<li><b>“Cứ cho quái đuổi suốt là căng.”</b> Không có nhịp thả thì người chơi tê liệt rồi chán.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game kinh dị</h3>
<ol>
<li><b>Vẽ đường căng thẳng.</b> Chơi một đoạn 30 phút, cứ 30 giây ghi mức sợ của mình từ 0 đến 5, kèm sự kiện xảy ra (nghe tiếng, thấy bóng, bị đuổi, tới điểm lưu). Nối lại thành đồ thị: nhìn ra đỉnh, đáy và độ dài đoạn thả.</li>
<li><b>Làm thí nghiệm với AI.</b> Mỗi lần thay đổi một thứ: đứng yên trong chỗ trốn 2 phút; chạy ồn qua một hành lang; dùng cùng một mẹo 5 lần liền. Ghi lại phản ứng của kẻ địch. Đây là cách duy nhất để đoán luật bên trong mà không cần mã nguồn.</li>
<li><b>Liệt kê công cụ của người chơi</b> và giá của từng cái (tốn tài nguyên, gây tiếng, mất tầm nhìn). Game kinh dị tốt thì công cụ nào cũng có giá.</li>
<li><b>Đo hậu quả của thất bại:</b> chết thì mất bao nhiêu phút? Bao xa thì tới điểm lưu?</li>
<li><b>Đối chiếu nguồn:</b> bài nói, phân tích kỹ thuật, phỏng vấn. Ghi rõ đâu là điều mình đo được, đâu là điều nguồn nói, đâu là mình đoán.</li>
<li><b>Viết bài học chuyển giao</b> kèm điều kiện: “kẻ săn không thể giết” cần bản đồ có nhiều đường thoát và chỗ trốn; trong hành lang thẳng một lối thì nó chỉ thành cái chết chắc chắn.</li>
</ol>
<p><b>Mẫu ghi chép thí nghiệm AI:</b></p>
<pre>Thí nghiệm | Mình làm gì               | Kẻ địch phản ứng       | Lặp lại mấy lần | Kết luận tạm
1          | Đứng yên trong tủ 2 phút  | ...                    | 3               | ...
2          | Chạy qua hành lang dài    | ...                    | 3               | ...
Nguồn đối chiếu (tên, năm):          Điều mình đo | Điều nguồn nói | Điều mình đoán</pre>
<h3>Lỗi hay gặp khi mổ xẻ game kinh dị</h3>
<ul>
<li>Chỉ kể lại những lúc sợ nhất, không ghi đoạn thả, nên không thấy nhịp.</li>
<li>Kết luận về AI sau một lần thử; hành vi có ngẫu nhiên nên phải lặp lại.</li>
<li>Coi phân tích của người ngoài là lời của nhà làm.</li>
</ul>
</div>

<h3>Bài học mang về game của bạn</h3>
<p>Game giả định: <b>“Giếng Than”</b>, kinh dị góc nhìn thứ nhất trong một mỏ than bỏ hoang. Kẻ săn là “Kẻ Đào”, không thể giết, đào xuyên vách. Dùng AI hai lớp và một <b>thanh căng thẳng</b> từ 0 đến 100 (số do bài đặt ra để minh hoạ):</p>
<table><tr><th>Tình huống</th><th>Mức tăng / giảm</th></tr>
<tr><td>Kẻ Đào trong vòng 10 m và nhìn thấy người chơi</td><td>+4 mỗi giây</td></tr>
<tr><td>Trong vòng 10 m, không nhìn thấy</td><td>+2 mỗi giây</td></tr>
<tr><td>Cách 10–20 m</td><td>+1 mỗi giây</td></tr>
<tr><td>Xa hơn 20 m</td><td>−2 mỗi giây</td></tr>
<tr><td>Chạm 100</td><td>Đạo diễn rút Kẻ Đào vào vách ít nhất 60 giây, thanh về 0</td></tr></table>
<p><b>Một chuỗi mẫu:</b> người chơi đi 30 giây khi Kẻ Đào cách 15 m → +30. Nấp sau xe goòng 20 giây khi nó ở trong 10 m mà không thấy → +40, tổng 70. Thò đầu ra, bị thấy 8 giây → +32, tổng 102 → chạm ngưỡng, Kẻ Đào rút đi. Tổng thời gian từ 0 đến lúc rút: 30 + 20 + 8 = <b>58 giây</b>.</p>
<p><b>Kiểm tra với playtest:</b> nếu nhiều người chơi bị bắt trước khi thanh chạm 100 thì ngưỡng quá cao hoặc +4/giây quá chậm so với tốc độ tấn công; nếu người chơi kể rằng “nó đi mất đúng lúc mình sắp bị bắt” quá lộ, giảm mức hạ và thêm tiếng đào trong vách trong 60 giây rút để đoạn thả vẫn còn lo.</p>
<ul>
<li><b>Áp dụng quyết định 4:</b> thay máy dò bằng một chiếc đèn lồng có ngọn lửa nghiêng về phía có gió lùa (nơi Kẻ Đào vừa đào thông); thông tin chỉ có hướng, không có khoảng cách, và đưa đèn lên thì chói mắt.</li>
<li><b>Áp dụng quyết định 5:</b> lưu ở các trạm điện thoại cũ của mỏ, quay số mất 4 giây; khoảng cách giữa hai trạm nhắm 8–12 phút chơi, không phải 20 phút, vì game ngắn hơn và nhắm người chơi mới.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Kẻ săn bị phát hiện người chơi chỉ qua giác quan, có tầng đạo diễn giữ nó ở gần</li>
<li>Có van xả với ngưỡng và thời gian rút cụ thể, và đoạn thả vẫn còn chút lo</li>
<li>Mọi công cụ của người chơi đều có giá</li>
<li>Khoảng cách điểm lưu đã cân với độ dài game và người chơi mục tiêu</li>
<li>Thông tin âm thanh quan trọng có tín hiệu thay thế bằng hình</li>
</ul>`,
    takeaways: [
      "AI hai lớp: đạo diễn giữ mối nguy ở gần, sinh vật phải tìm bằng giác quan nên bị phát hiện là công bằng",
      "Nỗi sợ bền đến từ bất định và chờ đợi; van xả nạp lại căng thẳng cho lần sau",
      "Công cụ nào cũng có giá: máy dò lộ tiếng, lưu game phải đứng yên, lửa tốn nhiên liệu",
      "Hậu quả thật làm nỗi sợ thật, nhưng mất quá nhiều sẽ làm người chơi bỏ game"
    ],
    exercise: "Chọn một game kinh dị bạn đã chơi. Vẽ đường căng thẳng cho một đoạn 30 phút (mỗi 30 giây một điểm), làm ít nhất 2 thí nghiệm với kẻ địch, tìm 3 quyết định theo khuôn quyết định → vì sao hiệu quả → cái giá, rồi viết một bài học mang về game của bạn kèm điều kiện áp dụng.",
    quiz: [
      { q: "Trong AI hai lớp của Alien: Isolation, lớp nào biết chính xác người chơi ở đâu?", o: ["Chỉ lớp sinh vật", "Cả hai lớp đều biết", "Chỉ lớp đạo diễn", "Không lớp nào biết"], a: 2, e: "Đạo diễn biết vị trí và gửi con alien tới vùng gần đó; sinh vật phải tự tìm bằng nhìn và nghe, nên bị phát hiện là do người chơi để lộ mình." },
      { q: "Thanh căng thẳng tăng +3/giây khi kẻ săn ở gần, +1/giây khi ở xa vừa. Người chơi ở xa vừa 25 giây rồi ở gần. Bao lâu nữa thì chạm ngưỡng 100?", o: ["25 giây", "33 giây", "75 giây", "19 giây"], a: 0, e: "25 × 1 = 25; còn thiếu 75; 75 ÷ 3 = 25 giây nữa." },
      { q: "Vì sao trạm lưu bắt người chơi đứng yên vài giây lại làm game căng hơn?", o: ["Vì người chơi được nghỉ tay một lúc", "Vì cả lúc an toàn cũng có rủi ro", "Vì game cần thời gian để tải màn", "Vì trạm lưu phát nhạc to hơn"], a: 1, e: "Nhìn thấy trạm là nhẹ nhõm, nhưng vài giây chờ lưu kéo căng thẳng lên lần cuối: không khoảnh khắc nào an toàn tuyệt đối." },
      { q: "Đâu là cái giá thật của máy dò chuyển động?", o: ["Làm con alien chạy nhanh hơn bình thường", "Làm game mất hẳn toàn bộ âm thanh", "Làm người chơi mất hết vũ khí đang có", "Người chơi nhìn rađa nhiều hơn thế giới"], a: 3, e: "Nếu máy dò quá mạnh, kinh dị biến thành trò đọc rađa; vì vậy máy phải có điểm yếu như làm mờ cảnh và phát tiếng." }
    ]
  }
  );

  // ───────────── Thực hành ─────────────
  G.practice = G.practice || {};
  G.practice.t1 = {
    ex: { title: "Ghi chép mẫu: một quyết định của Dark Souls", html: `
<p><b>Game:</b> Dark Souls (2011), bản gốc, đã chơi khoảng 40 giờ.</p>
<p><b>Quyết định:</b> đã chọn “nghỉ ở đống lửa làm mọi kẻ địch thường sống lại”; có thể đã chọn “địch đã giết thì chết hẳn”.</p>
<p><b>Cảm giác:</b> đứng cạnh lửa với nhiều linh hồn trong túi, phân vân nghỉ hay đi tiếp (ghi ở Thị Trấn Bất Tử, giờ thứ 2).</p>
<p><b>Vì sao hiệu quả:</b> mỗi lần nghỉ là một đánh đổi an toàn – tiến độ; sợ mất hơn ham được làm túi linh hồn đầy thành nguồn căng thẳng (bài Cảm xúc, nhịp căng và flow).</p>
<p><b>Cái giá:</b> đường chạy lại trùm bị lấp đầy địch, dễ thành thời gian chết; phải bù bằng đường tắt.</p>
<p><b>Nhà làm nói | Mình suy ra:</b> chưa tìm được nguồn trực tiếp | mình suy ra từ trải nghiệm và từ đánh giá tiêu cực về đường chạy lại.</p>
<p><b>Bài học mang về:</b> điểm nghỉ làm địch sống lại chỉ chạy khi có đường tắt giữ thời gian chạy lại dưới khoảng 30 giây.</p>` },
    steps: [
      "Chọn một game hành động hoặc phiêu lưu bạn đã chơi trên 5 giờ; viết 2 dòng mô tả",
      "Chơi lại 30–60 phút như designer, dừng ở mỗi chỗ cảm xúc mạnh và hỏi cái gì gây ra nó",
      "Viết 3–4 quyết định, mỗi cái có phương án thay thế, lý do gọi tên được nguyên lý, và cái giá",
      "Tìm ít nhất một nguồn của nhà làm; tách “nhà làm nói” và “mình suy ra”",
      "Viết một bài học mang về game của bạn, kèm điều kiện áp dụng và một con số đo được"
    ],
    fields: [
      ["Game bạn chọn và 2 dòng mô tả", "", 2],
      ["3–4 quyết định: quyết định (và phương án thay thế) → vì sao hiệu quả → cái giá", "", 8],
      ["Nhà làm nói gì (nguồn, năm) | Bạn suy ra gì", "", 3],
      ["Bài học mang về game của bạn (nguyên lý + điều kiện + con số)", "", 3]
    ],
    check: [
      "Mỗi quyết định có phương án thay thế viết ra được",
      "Mỗi lý do gọi tên một nguyên lý, không chỉ “vì nó hay”",
      "Mỗi quyết định có ít nhất một cái giá",
      "Tách rõ điều nhà làm nói và điều mình suy ra",
      "Bài học mang về có điều kiện áp dụng"
    ]
  };
  G.practice.t2 = {
    ex: { title: "Bảng phòng mẫu: 5 phòng đầu của “Gương Đôi”", html: `
<table><tr><th>Phòng</th><th>Ý mới</th><th>Ý cũ dùng lại</th><th>Loại</th><th>Mục tiêu</th><th>Thử thật (trung vị)</th></tr>
<tr><td>1</td><td>Gương đặt sẵn</td><td>-</td><td>Giới thiệu</td><td>1 phút</td><td>1 phút</td></tr>
<tr><td>2</td><td>Tự đặt gương</td><td>Đổi chỗ</td><td>Giới thiệu</td><td>1 phút</td><td>2 phút</td></tr>
<tr><td>3</td><td>(không)</td><td>Đặt gương</td><td>Luyện</td><td>2 phút</td><td>2 phút</td></tr>
<tr><td>4</td><td>Ánh sáng</td><td>Đặt gương</td><td>Giới thiệu</td><td>2 phút</td><td>3 phút</td></tr>
<tr><td>5</td><td>(không)</td><td>Gương + ánh sáng</td><td>Kết hợp</td><td>3 phút</td><td>7 phút</td></tr></table>
<p><b>Đọc bảng:</b> phòng 5 mất 7 ÷ 3 ≈ 2,3 lần mục tiêu, vượt ngưỡng 2 lần → phòng 4 có thể chưa cho người chơi thấy rõ “không sáng thì không có bóng”.</p>
<p><b>Quyết định rút ra:</b> mỗi phòng tối đa 1 ý mới → vì người chơi biết mình kẹt ở ý nào → cái giá: chương đầu chậm với người chơi giỏi.</p>` },
    steps: [
      "Chọn một game giải đố bạn đã chơi; viết 2 dòng mô tả và cơ chế lõi",
      "Lập bảng 8–10 phòng đầu: ý mới, ý cũ dùng lại, loại phòng, thời gian, chỗ kẹt",
      "Tìm 3 quyết định theo khuôn quyết định → vì sao hiệu quả → cái giá",
      "Tìm một khoảnh khắc “à hiểu rồi” và chỉ ra phòng nào trước đó đã đưa đủ mảnh",
      "Viết một bài học mang về game của bạn kèm điều kiện áp dụng"
    ],
    fields: [
      ["Game bạn chọn, cơ chế lõi trong 1 câu", "", 2],
      ["Bảng phòng (phòng · ý mới · ý cũ · loại · thời gian · chỗ kẹt)", "", 7],
      ["3 quyết định: quyết định → vì sao hiệu quả → cái giá", "", 6],
      ["Bài học mang về game của bạn (nguyên lý + điều kiện)", "", 3]
    ],
    check: [
      "Bảng phòng ghi rõ ý mới của từng phòng, kể cả phòng không có ý mới",
      "Có ít nhất một phòng “bẻ cong” và chỉ ra phòng nào đã dạy trước",
      "Mỗi quyết định có cái giá",
      "Bài học mang về có điều kiện áp dụng"
    ]
  };
  G.practice.t3 = {
    ex: { title: "Ghi chép mẫu: đường căng thẳng và một thí nghiệm AI", html: `
<p><b>Đoạn chơi:</b> 10 phút đầu khu y tế của “Giếng Than” (game giả định), ghi mỗi 30 giây.</p>
<table><tr><th>Thời điểm</th><th>Mức sợ (0–5)</th><th>Sự kiện</th></tr>
<tr><td>0:00–2:00</td><td>1</td><td>Đi khám phá, chỉ có tiếng nước nhỏ giọt</td></tr>
<tr><td>2:30</td><td>3</td><td>Nghe tiếng đào trong vách</td></tr>
<tr><td>3:00–4:30</td><td>4</td><td>Nấp sau xe goòng, Kẻ Đào đi ngang</td></tr>
<tr><td>5:00</td><td>5</td><td>Bị thấy, chạy</td></tr>
<tr><td>5:30–7:00</td><td>2</td><td>Kẻ Đào rút đi, vẫn nghe tiếng đào xa</td></tr>
<tr><td>7:30</td><td>1</td><td>Tới trạm điện thoại, lưu</td></tr></table>
<p><b>Thí nghiệm:</b> đứng yên sau xe goòng 2 phút, lặp 3 lần → 2/3 lần Kẻ Đào đi qua mà không dừng → kết luận tạm: đứng yên sau vật che an toàn khi nó không nhìn thẳng.</p>
<p><b>Quyết định rút ra:</b> rút kẻ săn đi sau đỉnh căng → vì có thả thì lần căng sau mới mạnh → cái giá: người chơi kỳ cựu đoán được nhịp.</p>` },
    steps: [
      "Chọn một game kinh dị bạn đã chơi; viết 2 dòng mô tả",
      "Chơi một đoạn 30 phút, ghi mức sợ 0–5 mỗi 30 giây kèm sự kiện",
      "Làm ít nhất 2 thí nghiệm với kẻ địch, mỗi thí nghiệm lặp 3 lần",
      "Tìm 3 quyết định theo khuôn quyết định → vì sao hiệu quả → cái giá",
      "Viết một bài học mang về game của bạn, có số liệu (ngưỡng, thời gian, khoảng cách lưu)"
    ],
    fields: [
      ["Game bạn chọn và 2 dòng mô tả", "", 2],
      ["Đường căng thẳng (thời điểm · mức sợ · sự kiện) và thí nghiệm AI", "", 7],
      ["3 quyết định: quyết định → vì sao hiệu quả → cái giá", "", 6],
      ["Bài học mang về game của bạn (có số liệu)", "", 3]
    ],
    check: [
      "Đường căng thẳng có cả đỉnh và đoạn thả",
      "Mỗi thí nghiệm lặp ít nhất 3 lần, có kết luận tạm",
      "Tách điều đo được, điều nguồn nói và điều mình đoán",
      "Bài học mang về có số liệu cụ thể"
    ]
  };

  // ───────────── Gợi ý ô bài làm ─────────────
  G.fieldHelp = G.fieldHelp || {};
  Object.assign(G.fieldHelp, {
    t1: [
      ["Game gì, thể loại gì, người chơi làm gì phần lớn thời gian?", "Hollow Knight: đi cảnh khám phá 2D. Người chơi đi qua một vương quốc côn trùng đổ nát, đánh nhau bằng cây kim, chết thì để lại cái bóng giữ tiền."],
      ["Với mỗi quyết định: game đã chọn gì, có thể đã chọn gì? Vì sao nó hiệu quả (gọi tên nguyên lý)? Ai bị bỏ lại hoặc tốn gì?", "Đã chọn: phải mua bản đồ từ một nhân vật trong mỗi khu; có thể đã chọn: bản đồ tự hiện.\nVì sao: lạc lúc đầu làm việc tìm ra bản đồ thành phần thưởng; khám phá tự thân.\nCái giá: người định hướng kém dễ bực và bỏ game ở khu đầu."],
      ["Bạn tìm được nguồn nào của nhà làm (phỏng vấn, bài nói, sách)? Điều gì là bạn tự suy ra?", "Nguồn: chưa tìm được bài nói trực tiếp.\nMình suy ra: bản đồ mua được nhằm giữ cảm giác lạc lối ở lần đầu vào khu."],
      ["Nguyên lý nào bạn mang về? Nó chạy được trong điều kiện nào? Đo bằng con số nào?", "Cho người chơi tự “mở” bản đồ của khu, chỉ khi mỗi khu có mốc nhìn thấy rõ. Đo: 4/5 người thử tìm ra người bán bản đồ trong 10 phút đầu."]
    ],
    t2: [
      ["Game gì, cơ chế lõi là gì, viết trong một câu?", "Baba Is You: giải đố bằng cách đẩy các khối chữ để viết lại luật của màn chơi."],
      ["Mỗi phòng có ý mới nào? Dùng lại ý cũ nào? Bạn mất bao lâu, kẹt ở đâu?", "1 · đẩy chữ đổi luật · - · giới thiệu · 1 phút · -\n2 · (không) · đẩy chữ · luyện · 2 phút · -\n3 · luật “thắng” mới · đẩy chữ · giới thiệu · 3 phút · không nghĩ ra có thể đổi chính mình"],
      ["Với mỗi quyết định: game chọn gì, vì sao hiệu quả, cái giá là gì?", "Luật hiển thị như vật đẩy được → người chơi thấy luật và chạm vào được, tự nghĩ ra lời giải → cái giá: nhiều màn rất khó, người chơi phổ thông bỏ giữa chừng."],
      ["Nguyên lý nào bạn mang về, dùng được khi nào?", "Cho luật hiện ra như vật trong màn chơi; dùng được khi số luật ít và mỗi luật đọc được ngay trên màn hình."]
    ],
    t3: [
      ["Game gì, người chơi sống sót bằng cách nào?", "Amnesia: The Dark Descent: kinh dị góc nhìn thứ nhất; không có vũ khí, sống sót bằng trốn và tránh nhìn thẳng quái."],
      ["Ghi mức sợ mỗi 30 giây kèm sự kiện; bạn đã thử gì với kẻ địch, lặp mấy lần, thấy gì?", "0:00 · 1 · đi hành lang\n1:30 · 4 · nghe tiếng bước chân\n3:00 · 2 · quái đi mất\nThí nghiệm: núp trong tủ khi quái vào phòng, lặp 3 lần → ghi số lần quái bỏ đi (ví dụ 2/3) và kết luận tạm."],
      ["Với mỗi quyết định: game chọn gì, vì sao hiệu quả, cái giá là gì?", "Không có vũ khí → mọi lần gặp quái đều thành trốn và chạy, bất định cao → cái giá: người chơi học được rằng quái rời đi sau một lúc, nỗi sợ giảm dần ở nửa sau."],
      ["Bạn mang về điều gì, với con số cụ thể nào?", "Kẻ săn rút đi sau khi mức căng chạm ngưỡng, nghỉ ít nhất 60 giây; khoảng cách điểm lưu 8–12 phút cho game nhắm người chơi mới."]
    ]
  });

  // ───────────── Đọc thêm ─────────────
  G.references = G.references || {};
  G.references.t1 = {
    play: ["Dark Souls (từ Đền Lửa lên Giáo Xứ Bất Tử rồi thang máy về; luật rơi linh hồn)", "Demon's Souls (người đi trước: lời nhắn, vết máu, điểm nghỉ dạng khác)", "Hollow Knight (thế giới nối liền 2D, bản đồ phải mua)", "Sekiro: Shadows Die Twice (cam kết trong chiến đấu theo kiểu đỡ đòn)"],
    read: ["Dark Souls: Design Works – FromSoftware (sách tư liệu thiết kế)", "Why We Play Games: Four Keys to More Emotion Without Story – Nicole Lazzaro, 2004 (fiero, niềm vui vất vả)", "Prospect Theory – Kahneman &amp; Tversky, 1979 (sợ mất hơn ham được)"]
  };
  G.references.t2 = {
    play: ["Portal (bật chế độ bình luận của nhà phát triển ở lượt chơi thứ hai)", "Portal 2 (so sánh: cơ chế phụ mới, câu chuyện dài hơn)", "The Talos Principle (giải đố góc nhìn thứ nhất, kể chuyện qua văn bản)", "Baba Is You (một ý tưởng lõi, đào rất sâu)"],
    read: ["The Cabal: Valve's Design Process for Creating Half-Life – Ken Birdwell, 1999 (văn hoá playtest của Valve)", "Cognitive load during problem solving – John Sweller, 1988 (tải nhận thức)", "The generation effect – Slamecka &amp; Graf, 1978 (tự nghĩ ra thì nhớ lâu)"]
  };
  G.references.t3 = {
    play: ["Alien: Isolation (để ý lúc con alien rút vào ống thông gió và quay lại)", "Amnesia: The Dark Descent (không có vũ khí, trốn và chạy)", "Left 4 Dead (đạo diễn AI điều chỉnh nhịp căng)", "Resident Evil 2 bản làm lại 2019 (kẻ săn đeo bám Mr. X)"],
    read: ["The Perfect Organism: The AI of Alien: Isolation – Tommy Thompson, AI and Games (phân tích AI hai lớp)", "The AI Systems of Left 4 Dead – Michael Booth, Valve, 2009 (đạo diễn AI)", "Excitation transfer – Dolf Zillmann, 1971 (nhẹ nhõm làm lần sợ sau mạnh hơn)"]
  };

  // ───────────── Nguồn ─────────────
  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      dsDesignWorks: { t: "Dark Souls: Design Works (sách tư liệu thiết kế)", by: "FromSoftware" },
      slamecka78: { t: "The generation effect: Delineation of a phenomenon (Journal of Experimental Psychology: Human Learning and Memory)", by: "Norman Slamecka, Peter Graf", y: 1978 },
      portalCommentary: { t: "Portal – chế độ bình luận của nhà phát triển (có sẵn trong game)", by: "Valve" },
      thompsonAlien: { t: "The Perfect Organism: The AI of Alien: Isolation (AI and Games)", by: "Tommy Thompson" },
      zillmann71: { t: "Excitation transfer in communication-mediated aggressive behavior (Journal of Experimental Social Psychology)", by: "Dolf Zillmann", y: 1971 }
    });
    I.t1 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.dsDesignWorks, S.seligman, S.prospect, S.lazzaro, S.peakEnd, S.loewenstein94].filter(Boolean), note: "Các con số trong ví dụ “Tháp Chuông Rỉ” do bài đặt ra để minh hoạ. Câu chuyện về nguồn gốc ý tưởng lời nhắn được kể lại theo các phỏng vấn của Miyazaki, không trích nguyên văn." };
    I.t2 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.portalCommentary, S.cabal, S.sweller, S.slamecka78, S.endowment, S.ikea, S.nisbett77, S.schultz, S.peakEnd].filter(Boolean), note: "Các con số trong ví dụ “Gương Đôi” do bài đặt ra để minh hoạ." };
    I.t3 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.thompsonAlien, S.l4d, S.prospect, S.seligman, S.zillmann71].filter(Boolean), note: "Cách AI hoạt động được mô tả theo phân tích của bên thứ ba (AI and Games), không phải tài liệu kỹ thuật chính thức. Các con số trong ví dụ “Giếng Than” do bài đặt ra để minh hoạ." };
  }
})();
