// Khoá "Mổ xẻ game", phần mobile A: Royal Match (t7), Monument Valley (t8).
// Mỗi bài: quyết định thiết kế → vì sao hiệu quả → cái giá; điều riêng của mobile; tâm lý bên dưới; cách tự mổ xẻ; bài học mang về game của bạn.
// Chỉ phân tích, không chép nội dung game. Mọi game ví dụ dùng để áp dụng là game giả định.
window.GD = window.GD || {};
GD.teardowns = GD.teardowns || [];
(function () {
  const G = window.GD;
  const add = (l) => { if (!G.teardowns.find((x) => x.id === l.id)) G.teardowns.push(l); };

  add({
    id: "t7", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Royal Match: xếp 3 viên được mài tới từng nước đi",
    summary: "Royal Match là game xếp 3 viên (match-3) dọc màn hình, chơi một ngón tay, mỗi màn vài phút. Bài này mổ xẻ 6 quyết định làm nên nó: màn chơi dựng tay với vật cản, giới hạn nước đi và cảm giác suýt thắng, vật phẩm tăng sức, sóng độ khó, lâu đài của vua Robert và cảm giác nhanh, mượt; kèm lớp vận hành (mạng, đội, sự kiện) và cái giá của từng thứ.",
    goals: [
      "Giải thích vì sao một màn xếp 3 là câu đố được dựng tay, với vật cản là “ngôn ngữ” của màn",
      "Phân tích giới hạn nước đi, cảm giác suýt thắng và việc bán thêm nước đi, kể cả ranh giới đạo đức",
      "Tính được số lần thử, số mạng tiêu hao và thời gian chơi của một chuỗi màn theo sóng độ khó",
      "Chỉ ra điều gì ở Royal Match là riêng của mobile: chơi dọc một tay, phiên ngắn, miễn phí, vận hành dài hạn"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Royal Match</b> (Dream Games, studio ở Istanbul, Thổ Nhĩ Kỳ; phát hành rộng năm 2021 sau thời gian thử ở một số nước) là game xếp 3 viên: đổi chỗ hai viên cạnh nhau để tạo hàng từ 3 viên cùng màu trở lên, các viên đó vỡ ra, viên mới rơi xuống.</p>
<p>Mỗi màn có mục tiêu (phá hết hộp, thu đủ một loại viên…) và số nước đi giới hạn. Thắng màn được sao; sao dùng để sửa và trang trí từng khu trong lâu đài của vua Robert, nhân vật chính hài hước của game.</p>
<p class="muted small">Xếp 3 viên (match-3): thể loại giải đố trên lưới ô, ghép các viên cùng loại thành hàng để xoá. Game nổi tiếng nhất của thể loại trên mobile là Candy Crush Saga (King, 2012).</p>

<h3>Sáu quyết định thiết kế chính</h3>
<table><tr><th>#</th><th>Quyết định</th><th>Vì sao hiệu quả</th><th>Cái giá</th></tr>
<tr><td>1</td><td>Mỗi màn là một câu đố dựng tay; vật cản quyết định màn chơi về cái gì</td><td>Hàng nghìn màn mà màn nào cũng có “bài toán” riêng</td><td>Cần đội làm màn lớn, công cụ và kiểm thử liên tục</td></tr>
<tr><td>2</td><td>Giới hạn nước đi, thua sát nút thì được mời mua thêm nước</td><td>Mỗi nước có giá trị; thua sát nút muốn thử lại</td><td>Dễ trượt sang ép người chơi trả tiền</td></tr>
<tr><td>3</td><td>Vật phẩm tăng sức: ghép ra trong màn, mang vào trước màn, công cụ dùng trong màn</td><td>Khoảnh khắc nổ lớn; người chơi có cách tự gỡ khó</td><td>Cân bằng hai nền kinh tế: chơi miễn phí và trả tiền</td></tr>
<tr><td>4</td><td>Độ khó đi theo sóng, màn khó được báo trước</td><td>Căng rồi thở, không đều đều; người chơi chuẩn bị tâm lý</td><td>Màn “tường” làm một phần người chơi bỏ game</td></tr>
<tr><td>5</td><td>Vỏ bọc: lâu đài cần sửa và vua Robert hài hước</td><td>Mỗi màn thắng góp vào một việc dài hơi; quảng cáo có nhân vật dễ nhớ</td><td>Tốn công làm nội dung trang trí; phần lớn người chơi lướt qua truyện</td></tr>
<tr><td>6</td><td>Nhanh và mượt tới từng chuyển động</td><td>Từ mở app tới nước đi đầu tiên chỉ vài giây; phiên ngắn vẫn đã</td><td>Chi phí đánh bóng cao, khó thấy trong bảng tính</td></tr></table>

<h3>Quyết định 1: màn chơi là câu đố dựng tay, vật cản là ngôn ngữ</h3>
<p><b>Quyết định.</b> Bảng của mỗi màn có hình dạng riêng (ô trống, lối hẹp, khu bị chặn) và các vật cản (blocker) như hộp gỗ phải đập nhiều lần, ô cỏ phải phá viên ở trên mới xoá được, vật bị khoá cần đập cạnh bên. Mục tiêu hiện ở đầu màn hình bằng biểu tượng và con số, không cần chữ.</p>
<p><b>Vì sao hiệu quả.</b> Luật ghép 3 thì ai cũng hiểu trong vài giây; độ sâu đến từ việc mỗi màn hỏi một câu khác: “mở đường xuống góc dưới”, “phá hộp ở rìa nơi viên rơi khó tới”. Vật cản mới được giới thiệu dần, ban đầu một mình, sau đó ghép với vật cản cũ, giống cách game giải đố dạy một cơ chế. Nhờ vậy game có thể có hàng nghìn màn mà không cần đổi luật gốc.</p>
<p><b>Cái giá.</b> Màn được dựng tay và chỉnh bằng số liệu, nên cần một đội làm màn, công cụ dựng màn và hệ thống mô phỏng (cho máy chơi thử hàng nghìn lần để đo tỉ lệ thắng). Vì viên rơi xuống ngẫu nhiên, cùng một màn có thể dễ hoặc khó tuỳ lượt; người làm màn phải thiết kế theo xác suất chứ không theo một lời giải.</p>

<h3>Quyết định 2: giới hạn nước đi, suýt thắng và thêm nước</h3>
<p><b>Quyết định.</b> Mỗi màn có số nước cố định. Hết nước mà chưa xong mục tiêu, game cho thấy còn thiếu bao nhiêu và mời mua thêm vài nước bằng xu (tiền trong game, mua được bằng tiền thật). Từ chối thì thua và mất một mạng (xem phần vận hành bên dưới).</p>
<p><b>Vì sao hiệu quả.</b> Giới hạn nước biến mỗi lần đổi viên thành một quyết định có giá; không có giới hạn, người chơi chỉ cần đổi bừa tới khi xong. Thua khi chỉ còn thiếu 1–2 mục tiêu cho cảm giác “suýt nữa”, thôi thúc thử lại. Lời mời thêm nước đến đúng lúc người chơi sắp mất tiến độ đã có trong màn, nên nó có sức nặng hơn nhiều so với một món bán trước màn.</p>
<p><b>Cái giá.</b> Đây là chỗ dễ đi quá xa nhất của thể loại. Nếu màn được chỉnh để cố ý thua sát nút thật thường xuyên, người chơi sẽ cảm thấy bị dắt mũi và mất lòng tin. Lời mời phải trung thực (hiện đúng phần còn thiếu) và có giới hạn; đội làm game phải tự đặt ranh giới vì số liệu ngắn hạn luôn “khen” việc ép mạnh hơn.</p>

<h3>Quyết định 3: vật phẩm tăng sức ba tầng</h3>
<p><b>Quyết định.</b> Tầng một: ghép đặc biệt tạo vật phẩm ngay trong màn (theo cách gọi trong game tại thời điểm soạn bài: ghép 4 thẳng ra tên lửa, ghép khối vuông 2×2 ra chong chóng bay tới mục tiêu, ghép chữ L hoặc T ra TNT, ghép 5 thẳng ra cầu sáng xoá mọi viên cùng màu); đổi chỗ hai vật phẩm với nhau tạo đòn kết hợp mạnh hơn. Tầng hai: vật phẩm chọn mang vào trước màn. Tầng ba: công cụ dùng giữa màn (búa đập một ô, xáo lại bảng…). Thắng nhiều màn liên tiếp được tặng vật phẩm mang vào ở màn sau.</p>
<p><b>Vì sao hiệu quả.</b> Tầng một là phần thưởng cho kỹ năng nhìn bảng: người chơi để dành và tìm cơ hội ghép 5 thay vì xoá vội. Đòn kết hợp tạo khoảnh khắc nổ lớn, hình và tiếng đều “đã”. Tầng hai và ba cho người đang kẹt một cách tự gỡ, có thể kiếm bằng cách chơi hoặc mua. Phần thưởng chuỗi thắng khiến người chơi ngại thua, nên mỗi màn có thêm cược.</p>
<p><b>Cái giá.</b> Có hai nền kinh tế chạy song song: người chơi miễn phí nhận vật phẩm từ sự kiện, người trả tiền mua. Tặng quá nhiều thì không ai mua và màn trở nên dễ; tặng quá ít thì người miễn phí kẹt và bỏ. Chuỗi thắng cũng có mặt trái: mất chuỗi ở màn khó làm cú thua đau gấp đôi.</p>

<h3>Quyết định 4: sóng độ khó và màn khó báo trước</h3>
<p><b>Quyết định.</b> Độ khó không tăng đều mà lên xuống theo nhịp: vài màn dễ, một màn vừa, một màn khó, lại vài màn dễ. Như nhiều game cùng loại, màn khó và rất khó được đánh dấu rõ trước khi vào.</p>
<p><b>Vì sao hiệu quả.</b> Màn dễ sau màn khó là lúc thở và thấy mình giỏi; màn khó cho cảm giác chinh phục. Báo trước giúp người chơi chuẩn bị (mang vật phẩm vào, chơi cẩn thận hơn) và khi thua họ ít cảm thấy bất công vì đã được cảnh báo.</p>
<p><b>Cái giá.</b> Màn rất khó là “tường”: một phần người chơi dừng hẳn ở đó. Màn khó cũng là nơi phần lớn lời mời thêm nước xuất hiện, nên luôn có cám dỗ làm màn khó hơn để bán nhiều hơn. Đội làm game phải theo dõi cả tỉ lệ thắng lẫn tỉ lệ bỏ game ở từng màn.</p>

<h3>Quyết định 5: lâu đài của vua Robert</h3>
<p><b>Quyết định.</b> Ngoài chuỗi màn còn có lớp “trang trí” (meta): mỗi màn thắng cho một sao; sao dùng để hoàn thành từng việc sửa lâu đài, làm xong một khu thì sang khu mới. Vua Robert là nhân vật hoạt hình hài hước, xuất hiện trong các đoạn ngắn và trong quảng cáo của game.</p>
<p><b>Vì sao hiệu quả.</b> Một màn thắng là niềm vui vài phút; một khu lâu đài sắp xong là một việc dài hơi đang dở, kéo người chơi quay lại. Kiểu ghép xếp 3 với trang trí nhà và câu chuyện được các game như Gardenscapes của Playrix làm phổ biến trước đó; Royal Match giữ phần trang trí gọn để người chơi nhanh chóng quay về màn chơi. Trên mobile, nhân vật dễ nhớ còn là công cụ quảng cáo: quảng cáo của game nổi tiếng với cảnh vua Robert gặp nguy hiểm, kéo người xem cài game.</p>
<p><b>Cái giá.</b> Nội dung trang trí tốn công vẽ và không làm sâu thêm lối chơi; nhiều người chơi bấm lướt qua. Quảng cáo kiểu “cứu nhân vật” của nhiều game xếp 3 từng bị chê vì không giống lối chơi chính; nếu người cài game thấy khác quảng cáo, họ gỡ ngay và để lại đánh giá xấu.</p>

<h3>Quyết định 6: nhanh và mượt</h3>
<p><b>Quyết định.</b> Từ lúc mở app tới lúc đổi viên đầu tiên chỉ mất vài giây và một hai lần chạm. Viên rơi, nổ, chuỗi phản ứng diễn ra nhanh; người chơi có thể đổi nước tiếp trước khi mọi hiệu ứng kết thúc. Hết màn, phần thưởng được trao gọn, ít màn hình chen giữa. Toàn bộ chơi dọc màn hình bằng một ngón cái.</p>
<p><b>Vì sao hiệu quả.</b> Phiên chơi mobile thường ngắn và hay bị ngắt (chờ xe, xếp hàng). Mỗi giây chờ hoạt cảnh lặp lại hàng nghìn lần trong đời người chơi. Cảm giác “game chạy theo kịp tay mình” (game feel) làm một thể loại quen thuộc có cảm giác mới. Đây cũng là lý do nhiều người chơi lâu năm của game xếp 3 khác chuyển sang: cùng lối chơi nhưng ít chờ hơn.</p>
<p><b>Cái giá.</b> Đánh bóng tốc độ không có trong danh sách tính năng; nó cần lập trình, hoạt hình, âm thanh và kiểm thử trên rất nhiều máy, kể cả máy yếu. Khó chứng minh giá trị bằng bảng tính trước khi làm.</p>

<h3>Lớp vận hành quanh lõi: mạng, đội, sự kiện</h3>
<ul>
<li><b>Mạng (lives).</b> Thua một màn mất một mạng; mạng hồi dần theo thời gian (ở nhiều game cùng loại là 5 mạng, mỗi mạng hồi khoảng 30 phút). Mạng giới hạn số lần thử liên tục, tạo nhịp “chơi vài màn rồi nghỉ”, và là một chỗ bán hàng (mạng vô hạn trong một thời gian).</li>
<li><b>Đội (team).</b> Người chơi vào đội, xin và tặng mạng cho nhau, cùng tham gia sự kiện đội. Đây là lớp gắn kết xã hội nhẹ: không cần nói chuyện, chỉ cần giúp nhau.</li>
<li><b>Sự kiện.</b> Các cuộc đua và giải đấu ngắn ngày (thắng liên tục, thu nhiều sao trong thời gian giới hạn…) thay phiên nhau, mỗi tuần có mục tiêu mới. Tên và luật của sự kiện thay đổi thường xuyên; hãy kiểm tra trong game ở thời điểm bạn đọc.</li>
</ul>

<h3>Điều riêng của mobile trong Royal Match</h3>
<table><tr><th>Đặc điểm mobile</th><th>Royal Match xử lý thế nào</th><th>So sánh với thể loại khác</th></tr>
<tr><td>Chạm</td><td>Một thao tác duy nhất: vuốt hai viên cạnh nhau; viên đủ to cho ngón cái</td><td>Game bắn súng mobile phải dựng cả bộ nút ảo; xếp 3 hợp chạm từ gốc</td></tr>
<tr><td>Màn hình dọc</td><td>Chơi một tay, tay kia cầm đồ hay bám tay vịn</td><td>Subway Surfers cũng dọc một tay; game chiến thuật thường xoay ngang</td></tr>
<tr><td>Phiên ngắn</td><td>Một màn vài phút, dừng giữa chừng không mất gì</td><td>Game MOBA mobile như Liên Quân cần một trận liền mười mấy phút</td></tr>
<tr><td>Miễn phí, bán trong game</td><td>Bán xu, vật phẩm, mạng; điểm bán chính là lúc hết nước</td><td>Game thẻ bài như Marvel Snap bán tiến độ sưu tầm và trang trí</td></tr>
<tr><td>Vận hành dài hạn</td><td>Thêm màn mới đều, sự kiện thay phiên, đội</td><td>Game trả tiền một lần (xem bài Monument Valley) gần như không cần</td></tr>
<tr><td>Cửa hàng và cài đặt</td><td>Quảng cáo nhân vật dễ nhớ; vài màn đầu rất dễ để giữ người mới</td><td>Game trả tiền dựa vào đánh giá và được cửa hàng giới thiệu</td></tr></table>

<div class="deep">
<h3>Tâm lý bên dưới: vì sao “thêm một màn nữa”</h3>
<p><b>Suýt thắng.</b> Clark và cộng sự (2009) cho thấy kết quả “suýt trúng” trong cờ bạc làm tăng mong muốn chơi tiếp và kích hoạt vùng não liên quan tới phần thưởng, dù thực chất là thua. Thua khi còn thiếu một hộp tạo cảm giác tương tự. Đây là công cụ mạnh và cũng là lý do cần tiết chế: cố ý tạo suýt thắng giả là thao túng.</p>
<p><b>Sợ mất hơn ham được.</b> Thuyết triển vọng (Kahneman &amp; Tversky, 1979): cái mất có cảm giác nặng hơn cái được cùng cỡ. Lời mời thêm nước đến khi người chơi sắp mất cả màn đang chơi dở, nên giá vài trăm xu có vẻ nhỏ. Mất chuỗi thắng cũng hoạt động theo cách này. Cộng thêm chi phí chìm (Arkes &amp; Blumer, 1985): đã bỏ năm phút vào màn thì càng khó buông.</p>
<p><b>Đích càng gần càng tăng tốc.</b> Giả thuyết độ dốc mục tiêu (Kivetz và cộng sự, 2006): người ta cố hơn khi gần tới đích. Thanh việc sửa lâu đài sắp đầy, chỉ cần thêm hai sao, khiến người chơi chơi thêm hai màn. Hiệu ứng tiến độ được tặng (Nunes &amp; Drèze, 2006): một thanh tiến độ bắt đầu ở mức có sẵn khiến người ta dễ hoàn thành hơn.</p>
<p><b>Việc dở dang.</b> Hiệu ứng Zeigarnik: khu lâu đài sửa dở nằm trong đầu lâu hơn khu đã xong.</p>
<p><b>Dòng chảy và sóng.</b> Theo Csikszentmihalyi (1990) và luận văn “Flow in Games” của Jenova Chen, thử thách cần vừa sức; sóng độ khó giữ người chơi trong vùng đó bằng cách xen căng và thở thay vì tăng đều.</p>
<p><b>Gắn kết.</b> Theo thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006), nhu cầu gắn kết được đáp ứng nhẹ nhàng qua việc tặng mạng cho đồng đội: giúp người khác mà không phải trò chuyện.</p>
<div class="case"><b>Case study: Royal Match và Candy Crush Saga</b><p>Candy Crush Saga (King, 2012) đặt nền cho gần như mọi thứ: bản đồ màn chơi nối dài, mạng hồi theo thời gian, kẹo đặc biệt từ ghép 4 và 5, mua thêm nước khi thua. Thời đầu, game dựa nhiều vào Facebook: xin bạn bè mạng và vé qua cổng. Royal Match giữ bộ khung đó nhưng đổi ba thứ: lớp trang trí lâu đài thay bản đồ màn, đội trong game thay bạn bè Facebook, và tốc độ hoạt cảnh nhanh hơn rõ rệt. Bài học: một thể loại đã đông vẫn có chỗ cho game mới nếu nó làm tốt hơn hẳn ở những chi tiết người chơi chạm vào hàng nghìn lần mỗi tuần.</p></div>
</div>

<h3>Bài học mang về game của bạn: “Vườn Đèn Lồng” (game giả định)</h3>
<p>Game xếp 3 viên dọc màn hình: người chơi thắp đèn lồng cho một khu vườn cổ. Mỗi màn thắng một ngọn đèn; đủ đèn thì một góc vườn sáng lên. Dưới đây là kế hoạch sóng độ khó cho chuỗi màn 41–50. “Số lần thử kỳ vọng” = 1 ÷ tỉ lệ thắng mỗi lần thử.</p>
<table><tr><th>Màn</th><th>Vai trò</th><th>Số nước</th><th>Tỉ lệ thắng mỗi lần thử (mục tiêu)</th><th>Số lần thử kỳ vọng</th></tr>
<tr><td>41</td><td>Dễ</td><td>30</td><td>80%</td><td>1,25</td></tr>
<tr><td>42</td><td>Dễ</td><td>28</td><td>75%</td><td>1,33</td></tr>
<tr><td>43</td><td>Vừa, giới thiệu vật cản “dây leo”</td><td>26</td><td>55%</td><td>1,82</td></tr>
<tr><td>44</td><td>Dễ</td><td>30</td><td>80%</td><td>1,25</td></tr>
<tr><td>45</td><td>Vừa</td><td>25</td><td>50%</td><td>2,00</td></tr>
<tr><td>46</td><td>Khó (báo trước)</td><td>24</td><td>35%</td><td>2,86</td></tr>
<tr><td>47</td><td>Thở</td><td>30</td><td>85%</td><td>1,18</td></tr>
<tr><td>48</td><td>Vừa, dây leo ghép với hộp</td><td>25</td><td>50%</td><td>2,00</td></tr>
<tr><td>49</td><td>Khó (báo trước)</td><td>22</td><td>30%</td><td>3,33</td></tr>
<tr><td>50</td><td>Rất khó (báo trước)</td><td>22</td><td>20%</td><td>5,00</td></tr></table>
<ul>
<li><b>Tổng số lần thử kỳ vọng:</b> 1,25 + 1,33 + 1,82 + 1,25 + 2 + 2,86 + 1,18 + 2 + 3,33 + 5 ≈ 22 lần cho 10 màn. Mỗi lần thử khoảng 2,5 phút → khoảng 55 phút chơi.</li>
<li><b>Mạng tiêu hao:</b> mỗi lần thua mất một mạng; 22 lần thử − 10 lần thắng = 12 lần thua ≈ 12 mạng. Với 5 mạng và mỗi mạng hồi 30 phút (đầy lại sau 5 × 30 = 150 phút), người chơi không trả tiền sẽ đi qua chuỗi này trong vài lần mở app, đúng nhịp phiên ngắn.</li>
<li><b>Màn 50:</b> xác suất thua liền 5 lần (hết mạng ngay lần ngồi đầu) = 0,8<sup>5</sup> ≈ 0,33, tức khoảng một phần ba người chơi. Đây là chỗ cần theo dõi tỉ lệ bỏ game.</li>
<li><b>Thêm nước có ranh giới:</b> chỉ mời mua thêm 5 nước khi còn thiếu không quá 25% mục tiêu; giá lần đầu 900 xu, lần thứ hai trong cùng lượt 1.800 xu, tối đa hai lần. Hiện đúng phần còn thiếu, không đổi viên rơi sau khi mua. Mỗi ngày tặng một lần thêm nước miễn phí qua sự kiện để người không trả tiền cũng có lưới đỡ.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game như thế này</h3>
<ol>
<li><b>Chơi 30 màn đầu như người mới</b>, bấm giờ từ lúc chạm biểu tượng app tới nước đi đầu tiên, và đếm số lần chạm.</li>
<li><b>Ghi một chuỗi 10 màn liền</b>: số nước, mục tiêu, vật cản mới, thắng hay thua, còn thiếu bao nhiêu khi thua, có bị mời mua gì không. Từ đó vẽ sóng độ khó.</li>
<li><b>Tìm mọi điểm bán hàng</b>: ở đâu, lúc nào, sau cảm xúc gì (vừa thua sát nút, vừa mất chuỗi, vừa hết mạng). Đánh dấu chỗ nào bạn thấy được tôn trọng, chỗ nào thấy bị ép.</li>
<li><b>Đo tốc độ</b>: quay video một màn, đếm thời gian từ lúc đổi viên tới lúc có thể đổi tiếp. So với một game xếp 3 khác.</li>
<li><b>Viết từng quyết định theo mẫu</b> (quyết định → thay vì → vì sao hiệu quả → cái giá) và đánh dấu điều chỉ đoán, nhất là mọi nhận định về việc game “cố ý” làm khó: bạn không thấy được mã chỉnh màn.</li>
</ol>
<pre>MÀN | SỐ NƯỚC | MỤC TIÊU | VẬT CẢN MỚI | KẾT QUẢ | CÒN THIẾU | LỜI MỜI MUA
41  | 30      | 40 hộp   | không       | thắng   | -         | không
…
ĐIỂM BÁN HÀNG: (màn hình nào, sau cảm xúc gì)
QUYẾT ĐỊNH: …   THAY VÌ: …   VÌ SAO HIỆU QUẢ: …   CÁI GIÁ: …
ĐỘ CHẮC: thấy tận mắt / đã thử lại / chỉ đoán</pre>
<p><b>Mẹo:</b> chơi bằng một tài khoản mới và một tài khoản đã chơi lâu nếu có thể; game miễn phí có thể đưa nội dung hoặc lời mời khác nhau cho từng nhóm người chơi, nên điều bạn thấy chưa chắc là điều mọi người thấy.</p>
</div>

<h3>Hiểu sai và lỗi hay gặp</h3>
<ul>
<li><b>“Xếp 3 là thể loại dễ làm.”</b> Luật gốc dễ; cái khó là hàng nghìn màn được chỉnh bằng số liệu, nền kinh tế vật phẩm và vận hành hằng tuần.</li>
<li><b>“Màn khó là để bán thêm nước.”</b> Màn khó còn tạo nhịp và cảm giác chinh phục. Khi màn khó chỉ còn là chỗ bán hàng, người chơi nhận ra và bỏ.</li>
<li><b>“Lớp trang trí là thứ phụ.”</b> Nó cho màn chơi một ý nghĩa dài hơi và là nội dung cho quảng cáo, nhưng phải gọn để không cản đường quay lại màn chơi.</li>
<li><b>“Nhanh hơn chỉ là chuyện kỹ thuật.”</b> Tốc độ là quyết định thiết kế: nó định nghĩa cảm giác của cả game với người chơi phiên ngắn.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đã ghi một chuỗi 10 màn và vẽ được sóng độ khó</li><li>Đã liệt kê mọi điểm bán hàng và cảm xúc ngay trước nó</li><li>Đã đo thời gian từ mở app tới nước đi đầu và thời gian chờ giữa các nước</li><li>Bài học mang về có số lần thử, số mạng và ranh giới bán hàng cụ thể</li></ul>`,
    takeaways: [
      "Luật gốc đơn giản, độ sâu nằm ở màn dựng tay và vật cản được giới thiệu dần",
      "Giới hạn nước đi làm mỗi nước có giá; lời mời thêm nước mạnh vì đến lúc sắp mất, nên phải có ranh giới trung thực",
      "Sóng độ khó xen căng và thở; màn khó báo trước giảm cảm giác bất công",
      "Trên mobile, tốc độ và chơi dọc một tay là quyết định thiết kế, không chỉ là kỹ thuật"
    ],
    exercise: "Chơi 10 màn liên tiếp của một game xếp 3 trên điện thoại. Ghi số nước, mục tiêu, kết quả, phần còn thiếu khi thua và mọi lời mời mua. Vẽ sóng độ khó, rồi đề xuất một quy tắc bán thêm nước có ranh giới cho game của bạn, kèm con số.",
    quiz: [
      { q: "Màn có tỉ lệ thắng mỗi lần thử 20%, người chơi có 5 mạng. Khoảng bao nhiêu người hết mạng ngay lần ngồi đầu?", o: ["Khoảng 20% số người", "Khoảng 59% số người", "Khoảng 33% số người", "Khoảng 80% số người"], a: 2, e: "Thua liền 5 lần: 0,8^5 ≈ 0,33, tức khoảng một phần ba người chơi." },
      { q: "Vì sao lời mời thêm nước lúc hết nước mạnh hơn món bán trước màn?", o: ["Vì lúc đó giá xu luôn rẻ hơn nhiều", "Vì người chơi sợ mất phần đã làm", "Vì trước màn không được bán gì", "Vì thêm nước làm màn dễ hơn hẳn"], a: 1, e: "Theo thuyết triển vọng, cái mất nặng hơn cái được; người chơi sắp mất cả màn đang dở nên giá có vẻ nhỏ." },
      { q: "Vì sao chen màn dễ ngay sau màn khó trong sóng độ khó?", o: ["Để giảm bớt số màn đội phải làm ra", "Để bán thêm được nhiều vật phẩm hơn", "Để game chạy nhanh hơn trên máy yếu", "Để người chơi thở và thấy mình giỏi"], a: 3, e: "Sóng độ khó xen căng và thở, giữ người chơi trong vùng vừa sức thay vì tăng đều tới mức nản." },
      { q: "Vai trò chính của lâu đài cần sửa trong Royal Match là gì?", o: ["Cho mỗi màn thắng một ý nghĩa lâu", "Thay hẳn cho bản đồ các màn chơi cũ", "Bán thêm các vật phẩm tăng sức mạnh", "Dạy người chơi cách ghép viên"], a: 0, e: "Một khu sửa dở là việc dài hơi đang dở (Zeigarnik, độ dốc mục tiêu), kéo người chơi quay lại màn chơi." }
    ]
  });

  add({
    id: "t8", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Monument Valley: câu đố làm từ ảo giác thị giác",
    summary: "Monument Valley là game giải đố trả tiền một lần, nơi một lối đi “không thể” trở thành đi được chỉ vì nó trông như nối liền. Bài này mổ xẻ 6 quyết định: kiến trúc bất khả, chạm trực tiếp vào thế giới, dạy không cần chữ, chương ngắn, hình và tiếng làm phản hồi, và cách bán game từ trả một lần tới bản mở rộng, phần tiếp và dịch vụ thuê bao.",
    goals: [
      "Giải thích luật cốt lõi “cái nhìn thấy là sự thật” và vì sao nó tạo khoảnh khắc à-ha",
      "Phân tích cách game dạy cơ chế qua cử chỉ chạm và hình dạng đồ vật, gần như không chữ",
      "Tính được nhịp chương và độ dài game cho một game giải đố giả định",
      "So sánh mô hình trả tiền một lần với miễn phí trên mobile, kể cả cái giá của mỗi bên"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Monument Valley</b> (ustwo games, London, 2014) là game giải đố trên điện thoại và máy tính bảng: người chơi dẫn công chúa Ida đi qua những công trình kiến trúc không thể có ngoài đời, lấy cảm hứng từ tranh của M. C. Escher. Người chơi chạm để Ida đi tới, xoay tay quay, kéo bệ trượt để đổi hình dạng công trình.</p>
<p>Bản gốc có 10 chương, cả game chơi trong khoảng một tới hai giờ. Nhạc chủ yếu do Stafford Bawler viết (cùng Obfusc và Grigori); Ken Wong là nhà thiết kế chính (sau này anh lập studio Mountains và làm Florence).</p>
<p class="muted small">Kiến trúc bất khả (impossible geometry): hình vẽ trông hợp lý từ một góc nhìn nhưng không thể tồn tại trong không gian ba chiều, như tam giác Penrose.</p>

<h3>Sáu quyết định thiết kế chính</h3>
<table><tr><th>#</th><th>Quyết định</th><th>Vì sao hiệu quả</th><th>Cái giá</th></tr>
<tr><td>1</td><td>Hai lối đi trông nối liền thì đi được</td><td>Luật lạ mà ai nhìn cũng hiểu; mỗi lời giải là một cú à-ha</td><td>Khó nghĩ ra câu đố mới; dễ cạn ý</td></tr>
<tr><td>2</td><td>Chạm trực tiếp vào thế giới: tay quay, bệ trượt, chạm để đi</td><td>Không có nút ảo; tay người chơi làm đổi thế giới</td><td>Mỗi đồ vật phải tự cho thấy cách dùng</td></tr>
<tr><td>3</td><td>Dạy không cần chữ</td><td>Người chơi tự phát hiện, thấy mình thông minh; dễ phát hành nhiều nước</td><td>Một số người kẹt mà không có gợi ý</td></tr>
<tr><td>4</td><td>Chương ngắn, không có chết, cả game ngắn</td><td>Hợp phiên mobile; không ai bị chặn vì phản xạ</td><td>Bị chê ngắn so với giá; ít lý do chơi lại</td></tr>
<tr><td>5</td><td>Hình và tiếng là phản hồi</td><td>Mỗi lần chạm có tiếng như một nốt nhạc; mỗi màn như một bức tranh</td><td>Tốn công hình và tiếng cho từng màn</td></tr>
<tr><td>6</td><td>Trả tiền một lần, rồi bản mở rộng, phần tiếp và dịch vụ thuê bao</td><td>Không có màn hình bán hàng trong lúc chơi; trải nghiệm trọn vẹn</td><td>Khó sống dài trên cửa hàng đầy game miễn phí; dễ bị sao chép</td></tr></table>

<h3>Quyết định 1: cái nhìn thấy là sự thật</h3>
<p><b>Quyết định.</b> Game dùng góc nhìn không có xa gần (hình chiếu song song, các đường song song không chụm lại). Khi xoay một phần công trình sao cho hai lối đi trên màn hình chạm nhau, Ida đi qua được, dù trong không gian ba chiều chúng cách nhau rất xa.</p>
<p><b>Vì sao hiệu quả.</b> Luật này ngược với đời thật nhưng thống nhất tuyệt đối: chỉ cần nhìn màn hình là biết đi được hay không. Lời giải luôn nằm trong tầm mắt, nên khi tìm ra, người chơi có cảm giác à-ha (bỗng thấy ra) chứ không phải đoán mò. Đây là ví dụ hiếm khi một ảo giác thị giác trở thành cơ chế chứ không chỉ là trang trí.</p>
<p><b>Cái giá.</b> Không gian câu đố hẹp: số cách tạo ảo giác có hạn, dễ lặp lại. Game phải thêm cơ chế phụ (bệ trượt, đồ vật đổi trọng lực, bạn đồng hành Totem ở nửa sau game) để giữ mới mẻ, và dừng trước khi cạn ý.</p>

<h3>Quyết định 2: chạm trực tiếp vào thế giới</h3>
<p><b>Quyết định.</b> Không có cần điều khiển ảo, không có nút nhảy. Người chơi chạm vào một ô để Ida tự đi tới đó, dùng ngón tay xoay tay quay, kéo bệ trượt. Đồ vật điều khiển được có hình dạng riêng (núm tròn, tay cầm) để dễ nhận ra.</p>
<p><b>Vì sao hiệu quả.</b> Trên màn hình cảm ứng, chạm thẳng vào thứ mình muốn thay đổi là cách tự nhiên nhất; không có lớp nút che màn hình hay đòi hỏi phản xạ. Xoay tay quay bằng ngón tay cho cảm giác cầm nắm, như vặn một món đồ chơi cơ khí. Game chơi được bằng một tay, dọc màn hình, trên cả điện thoại lẫn máy tính bảng.</p>
<p><b>Cái giá.</b> Mỗi đồ vật phải tự cho thấy cách dùng (tay quay xoay, bệ trượt kéo theo một trục); một đồ vật khó hiểu là cả màn kẹt. Chạm để đi cũng nghĩa là người chơi không điều khiển từng bước, nên game không có thử thách phản xạ; ai thích hành động sẽ thấy thiếu.</p>

<h3>Quyết định 3: dạy không cần chữ</h3>
<p><b>Quyết định.</b> Gần như không có chữ hướng dẫn. Mỗi chương đưa vào một ý mới theo trình tự: lần đầu ở tình huống an toàn, gần như không thể sai; sau đó luyện; rồi xoắn ý (dùng theo cách bất ngờ); cuối cùng ghép với ý cũ.</p>
<p><b>Vì sao hiệu quả.</b> Người chơi tự phát hiện luật thì nhớ lâu và thấy mình thông minh, thay vì cảm giác làm theo lời dặn. Không có chữ cũng nghĩa là game không cần dịch nhiều, dễ phát hành ở nhiều nước cùng lúc trên cửa hàng ứng dụng.</p>
<p><b>Cái giá.</b> Không có lời chỉ dẫn thì người kẹt không biết hỏi ai; game phải dựa vào màn chơi thật rõ. Mọi chỗ mơ hồ phải được phát hiện bằng chơi thử với người chưa từng thấy game.</p>

<h3>Quyết định 4: chương ngắn, không có chết</h3>
<p><b>Quyết định.</b> Mỗi chương chơi trong khoảng dưới mười lăm phút. Ida không chết; những người quạ đi tuần chỉ chặn đường. Không có điểm số, không có đồng hồ.</p>
<p><b>Vì sao hiệu quả.</b> Một chương vừa một lần chờ xe buýt, đúng nhịp phiên mobile. Không có thất bại nghĩa là không ai bị chặn vì tay chậm; thử thách chỉ nằm ở việc nghĩ ra. Không điểm số giữ không khí trầm lặng, như đi dạo trong một bức tranh.</p>
<p><b>Cái giá.</b> Khi ra mắt, game bị nhiều người chê ngắn so với giá. Không có lý do chơi lại (không điểm, không sưu tầm nhiều), nên game không giữ người chơi lâu như game miễn phí có vận hành dài hạn.</p>

<h3>Quyết định 5: hình và tiếng là phản hồi</h3>
<p><b>Quyết định.</b> Mỗi chương có bảng màu riêng. Mỗi lần xoay tay quay hay chạm đồ vật có tiếng như một nốt nhạc, hoà vào nhạc nền. Khi giải xong một đoạn, công trình chuyển động và mở ra với âm thanh như một phần thưởng nhỏ.</p>
<p><b>Vì sao hiệu quả.</b> Phản hồi bằng tiếng xác nhận thao tác mà không cần biểu tượng hay chữ. Người chơi “nghe” được mình đang đúng hướng. Mỗi màn đẹp như một tấm bưu thiếp, nên ảnh chụp màn hình tự lan truyền; với game trả tiền, việc được chia sẻ và được cửa hàng giới thiệu là kênh quảng cáo chính.</p>
<p><b>Cái giá.</b> Hình và tiếng phải được làm riêng cho từng màn, khó tái sử dụng. Phong cách tối giản cũng dễ bị bắt chước: sau thành công của game, nhiều game nhìn tương tự xuất hiện trên cửa hàng.</p>

<h3>Quyết định 6: bán game theo cách trả tiền một lần</h3>
<p><b>Quyết định.</b> Bản gốc bán trả tiền một lần, không quảng cáo, không bán đồ trong lúc chơi. Cuối 2014, ustwo ra bản mở rộng trả tiền Forgotten Shores với 8 chương mới. Monument Valley 2 ra năm 2017. Monument Valley 3 ra cuối năm 2024 và lúc ra mắt có mặt trên Netflix Games (dành cho người có thuê bao Netflix); hai phần đầu cũng được đưa lên dịch vụ này. Cách phân phối có thể đã đổi, hãy kiểm tra lại ở thời điểm bạn đọc.</p>
<p><b>Vì sao hiệu quả.</b> Không có màn hình bán hàng nào chen vào trải nghiệm, nên cảm xúc của game được giữ trọn. Người chơi trả một lần và biết mình nhận gì. Dịch vụ thuê bao cho game một cách tới người chơi mà không cần họ quyết định mua từng game.</p>
<p><b>Cái giá.</b> Khi Forgotten Shores ra với giá riêng, game nhận nhiều đánh giá một sao từ người chơi cho rằng chương mới phải được miễn phí; ustwo từng lên tiếng công khai rằng việc này khiến đội buồn. Trên cửa hàng ứng dụng, nơi người chơi quen với game miễn phí, mỗi lần trả tiền là một rào cản. Doanh thu trả một lần dồn vào lúc ra mắt rồi giảm dần, nên studio phải làm phần mới hoặc tìm kênh mới (thuê bao, máy tính) để sống tiếp.</p>

<h3>Điều riêng của mobile trong Monument Valley</h3>
<table><tr><th>Đặc điểm mobile</th><th>Monument Valley xử lý thế nào</th><th>So sánh với game khác</th></tr>
<tr><td>Chạm</td><td>Chạm thẳng vào đồ vật; xoay, kéo bằng ngón tay</td><td>The Room (Fireproof Games) cũng dùng chạm để mở các hộp cơ khí; game hành động phải dựng nút ảo</td></tr>
<tr><td>Màn hình dọc</td><td>Chơi dọc, một tay; công trình cao hợp khung dọc</td><td>Game xếp 3 như Royal Match cũng dọc; game đua xe thường xoay ngang</td></tr>
<tr><td>Phiên ngắn</td><td>Một chương dưới mười lăm phút, không có thua</td><td>Game nhập vai thế giới mở trên mobile cần phiên dài hơn nhiều</td></tr>
<tr><td>Mô hình kinh doanh</td><td>Trả một lần, bản mở rộng trả tiền, sau đó có cả thuê bao</td><td>Threes! cũng bắt đầu trả tiền, sau thêm bản miễn phí có quảng cáo</td></tr>
<tr><td>Vận hành</td><td>Gần như không; nội dung mới ra theo từng phần</td><td>Game miễn phí như Royal Match ra màn và sự kiện mới hằng tuần</td></tr>
<tr><td>Cửa hàng và cài đặt</td><td>Dựa vào đánh giá, giải thưởng, được cửa hàng giới thiệu, ảnh đẹp lan truyền</td><td>Game miễn phí mua quảng cáo cài đặt trên quy mô lớn</td></tr></table>

<div class="deep">
<h3>Tâm lý bên dưới: vì sao một lối đi giả làm ta vui thật</h3>
<p><b>Khoảnh khắc à-ha.</b> Ohlsson (1992) giải thích sự bừng hiểu (insight) là khi người ta phá được cách hiểu sai ban đầu về bài toán. Ở Monument Valley, cách hiểu sai chính là trực giác không gian thật (“hai lối đi xa nhau thì không nối được”). Khi người chơi bỏ trực giác đó và tin vào hình trên màn hình, lời giải hiện ra. Cảm giác vui đến từ chính lúc đổi cách nhìn.</p>
<p><b>Đồ vật tự nói cách dùng.</b> Don Norman (The Design of Everyday Things) mô tả khả năng gợi dùng (affordance) và dấu hiệu (signifier): hình dạng cho biết món đồ dùng thế nào. Tay quay có núm tròn nổi bật, bệ trượt có rãnh: người chơi biết làm gì mà không cần chữ.</p>
<p><b>Năng lực mà không có thất bại.</b> Theo thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006), cảm giác năng lực là một nhu cầu cốt lõi. Monument Valley đáp ứng nó bằng việc tự hiểu ra, không bằng việc vượt qua thất bại. Dòng chảy (Csikszentmihalyi, 1990) được giữ nhờ chương ngắn và độ khó tăng nhẹ.</p>
<p><b>Đỉnh và kết.</b> Theo nghiên cứu của Redelmeier &amp; Kahneman (1996), người ta nhớ một trải nghiệm chủ yếu qua lúc mạnh nhất và lúc kết thúc. Mỗi chương kết bằng một cảnh công trình chuyển động lớn; game ngắn nhưng nhiều đỉnh, nên đọng lại tốt trong trí nhớ.</p>
<p><b>Giá bằng không.</b> Shampanier, Mazar &amp; Ariely (2007) cho thấy giá “miễn phí” hấp dẫn khác hẳn một giá rất thấp. Trên cửa hàng ứng dụng, khoảng cách giữa 0 và một giá nhỏ lớn hơn ta tưởng; đó là rào cản mà mọi game trả tiền một lần trên mobile phải vượt.</p>
<div class="case"><b>Case study: Monument Valley và Threes!</b><p>Threes! (Sirvo, 2014) là game giải đố số trên điện thoại: vuốt để gộp các ô số. Giống Monument Valley, nó dạy luật bằng vài bước chơi gần như không chữ và bán trả tiền một lần. Chỉ ít tuần sau, nhiều bản sao miễn phí, nổi nhất là 2048, lan khắp nơi và thu hút phần lớn sự chú ý. Bài học cho game trả tiền trên mobile: một luật đơn giản và hay thì rất dễ chép; thứ khó chép là phần hình, tiếng, cảm giác và nhịp màn chơi. Monument Valley được bảo vệ phần nào nhờ mỗi màn được dựng tay với hình và tiếng riêng, thứ một bản sao vội vàng khó làm lại.</p></div>
</div>

<h3>Bài học mang về game của bạn: “Tháp Gương Ngủ” (game giả định)</h3>
<p>Game giải đố kinh dị nhẹ, trả tiền một lần, chơi dọc: một đứa trẻ mộng du đi qua toà tháp nơi gương cho thấy lối đi mà mắt thường không thấy. Luật cốt lõi: lối đi phản chiếu trong gương thì đi được. Mỗi chương đưa vào một ý mới và dạy theo 4 câu đố.</p>
<table><tr><th>Chương</th><th>Ý mới</th><th>Câu đố 1: giới thiệu an toàn</th><th>Câu đố 2–3: luyện</th><th>Câu đố 4: xoắn ý</th></tr>
<tr><td>1</td><td>Chạm để đi</td><td>Một lối thẳng, không thể sai</td><td>Lối có rẽ</td><td>Lối phải đi vòng</td></tr>
<tr><td>2</td><td>Gương phản chiếu lối đi</td><td>Một gương, một lối</td><td>Chọn đúng gương trong hai</td><td>Lối chỉ có trong gương</td></tr>
<tr><td>3</td><td>Xoay gương bằng tay quay</td><td>Xoay tới khi lối hiện ra</td><td>Hai gương cùng xoay</td><td>Xoay gương làm mất lối cũ</td></tr>
<tr><td>4–8</td><td>Bệ trượt, ánh nến, bóng đuổi theo (không giết, chỉ chặn), bạn đồng hành, ghép tất cả</td><td colspan="3">Cùng khuôn: giới thiệu → luyện → xoắn ý, rồi ghép với ý cũ</td></tr></table>
<ul>
<li><b>Độ dài:</b> 8 chương × 4 câu đố = 32 câu đố. Trung bình 2,5 phút mỗi câu → 32 × 2,5 = 80 phút, tức mỗi chương khoảng 10 phút, vừa một phiên mobile.</li>
<li><b>Thử nghiệm dạy không chữ:</b> cho 5 người chưa từng thấy game chơi chương 2. Mục tiêu: ít nhất 4 trên 5 người tự giải câu đố 1 trong dưới 1 phút. Nếu không đạt, sửa hình dạng gương (thêm viền sáng) trước khi nghĩ tới thêm chữ.</li>
<li><b>Bán hàng:</b> trả một lần cho 8 chương; nếu làm bản mở rộng, công bố từ đầu là nội dung mới trả tiền và nói rõ số chương, để tránh cảm giác “đáng lẽ phải được miễn phí”.</li>
</ul>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game như thế này</h3>
<ol>
<li><b>Chơi một chương liền, không xem hướng dẫn</b>; ghi lại mọi lúc bạn kẹt quá 1 phút và lúc bạn “bỗng thấy ra”.</li>
<li><b>Lập bản đồ dạy</b>: với từng câu đố, ghi ý mới là gì, câu đố này giới thiệu, luyện, xoắn ý hay ghép. Tìm xem có câu nào đưa hai ý mới cùng lúc không.</li>
<li><b>Liệt kê cử chỉ chạm</b>: chạm, kéo, xoay, giữ; đồ vật nào nhận cử chỉ nào, và hình dạng của nó gợi ý điều đó thế nào.</li>
<li><b>Thử tắt tiếng</b> và chơi lại một đoạn: game khó hiểu hơn bao nhiêu? Điều đó cho biết âm thanh đang gánh bao nhiêu phần phản hồi.</li>
<li><b>Ghi mô hình kinh doanh và lịch sử phát hành</b> từ trang cửa hàng và thông báo của nhà làm game; tách điều chắc chắn với điều bạn đoán về doanh thu.</li>
</ol>
<pre>CHƯƠNG: …   CÂU ĐỐ: …   VAI TRÒ: giới thiệu / luyện / xoắn ý / ghép
Ý MỚI: …
CÁCH DẠY: (hình dạng đồ vật, vị trí, âm thanh; có chữ không?)
TÔI KẸT: bao lâu, vì sao   KHOẢNH KHẮC À-HA: …
QUYẾT ĐỊNH: …   THAY VÌ: …   VÌ SAO HIỆU QUẢ: …   CÁI GIÁ: …
ĐỘ CHẮC: thấy tận mắt / đã thử lại / chỉ đoán</pre>
</div>

<h3>Hiểu sai và lỗi hay gặp</h3>
<ul>
<li><b>“Không chữ nghĩa là không dạy.”</b> Game dạy rất kỹ, chỉ là dạy bằng thứ tự câu đố và hình dạng đồ vật.</li>
<li><b>“Game đẹp là nhờ hoạ sĩ.”</b> Hình đẹp ở đây làm việc của giao diện: màu, hình dạng và tiếng đều là phản hồi cho người chơi.</li>
<li><b>“Ngắn là khuyết điểm.”</b> Ngắn là lựa chọn: không có câu đố độn. Khuyết điểm là khi giá và kỳ vọng của người chơi không khớp với độ dài.</li>
<li><b>“Trả tiền một lần thì không cần nghĩ về kinh doanh.”</b> Ngược lại: không có vận hành dài hạn nên mỗi quyết định về giá, bản mở rộng và kênh phát hành nặng hơn.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đã lập bản đồ dạy cho ít nhất một chương</li><li>Đã liệt kê cử chỉ chạm và cách đồ vật gợi ý cử chỉ đó</li><li>Đã thử tắt tiếng và ghi khác biệt</li><li>Bài học mang về có số chương, số câu đố, độ dài và một thử nghiệm dạy không chữ</li></ul>`,
    takeaways: [
      "Một luật lạ nhưng thống nhất (cái nhìn thấy là sự thật) tạo khoảnh khắc à-ha, vì lời giải luôn nằm trong tầm mắt",
      "Trên màn hình cảm ứng, chạm thẳng vào thế giới tốt hơn dựng nút ảo; đồ vật phải tự gợi cách dùng",
      "Dạy không chữ theo khuôn giới thiệu → luyện → xoắn ý → ghép",
      "Trả tiền một lần giữ trải nghiệm trọn vẹn nhưng phải vượt rào cản giá trên cửa hàng đầy game miễn phí"
    ],
    exercise: "Chọn một game giải đố trên điện thoại. Lập bản đồ dạy cho một chương: mỗi câu đố là giới thiệu, luyện, xoắn ý hay ghép, và được dạy bằng gì. Sau đó thiết kế một chương 4 câu đố cho game của bạn, dạy một ý mới mà không dùng chữ.",
    quiz: [
      { q: "Trong Monument Valley, vì sao hai lối đi cách xa nhau vẫn đi qua được?", o: ["Vì Ida có khả năng bay ngắn", "Vì game lấy hình thấy được làm luật", "Vì lối đi được nối bằng một cây cầu ẩn", "Vì người chơi đã mua vật phẩm"], a: 1, e: "Góc nhìn không xa gần: trên màn hình hai lối chạm nhau thì đi được. Luật “cái nhìn thấy là sự thật”." },
      { q: "Game giả định có 8 chương, mỗi chương 4 câu đố, mỗi câu trung bình 2,5 phút. Cả game dài khoảng bao lâu?", o: ["Khoảng 32 phút", "Khoảng 100 phút", "Khoảng 60 phút", "Khoảng 80 phút"], a: 3, e: "8 × 4 = 32 câu đố; 32 × 2,5 = 80 phút, khoảng 10 phút mỗi chương." },
      { q: "Bản mở rộng trả tiền nhận nhiều đánh giá một sao. Bài học nào hợp lý nhất?", o: ["Không bao giờ bán bản mở rộng", "Giảm giá bản gốc xuống bằng không", "Nói rõ giá trị trước khi ra mắt", "Thêm quảng cáo vào bản gốc"], a: 2, e: "Rào cản là kỳ vọng: công bố từ đầu đây là nội dung mới trả tiền, nói rõ số chương, để tránh cảm giác bị lấy tiền vô lý." },
      { q: "Tay quay có núm tròn nổi bật giúp người chơi điều gì?", o: ["Tự đoán cách dùng mà không cần chữ", "Biết màn này có tính điểm hay không", "Mở được cửa hàng trong game", "Chơi bằng hai tay dễ dàng hơn"], a: 0, e: "Đó là khả năng gợi dùng (affordance) theo Norman: hình dạng cho biết món đồ được dùng thế nào." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.t7 = {
    ex: { title: "Ghi chuỗi 10 màn của một game xếp 3 (mẫu, số liệu minh hoạ)", html: `
<table><tr><th>Màn</th><th>Số nước</th><th>Mục tiêu</th><th>Kết quả</th><th>Còn thiếu</th><th>Lời mời</th></tr>
<tr><td>1</td><td>30</td><td>40 hộp</td><td>Thắng (còn 6 nước)</td><td>-</td><td>Không</td></tr>
<tr><td>2</td><td>25</td><td>Phá cỏ</td><td>Thua, rồi thắng</td><td>3 ô cỏ</td><td>Thêm 5 nước</td></tr>
<tr><td>3 (khó)</td><td>22</td><td>Hộp + cỏ</td><td>Thua 3 lần, thắng lần 4</td><td>1–4 mục tiêu</td><td>Thêm nước, vật phẩm</td></tr></table>
<p><b>Sóng độ khó:</b> dễ – vừa – khó – dễ… Màn khó được báo trước bằng nhãn riêng.</p>
<p><b>Điểm bán hàng:</b> lúc hết nước, lúc hết mạng. <b>Cảm giác:</b> màn 2 thấy công bằng (thiếu thật ít); màn 3 lần thứ ba thấy bị ép.</p>
<p><b>Quyết định:</b> lời mời thêm nước hiện ngay khi thua sát nút. <b>Thay vì:</b> chỉ bán trước màn. <b>Vì sao hiệu quả:</b> sợ mất phần đã làm. <b>Cái giá:</b> mất lòng tin nếu lặp quá dày. <b>Độ chắc:</b> thấy tận mắt; việc màn có cố ý chỉnh sát nút hay không: chỉ đoán.</p>` },
    steps: [
      "Chọn một game xếp 3 hoặc giải đố miễn phí trên điện thoại; bấm giờ từ mở app tới nước đi đầu",
      "Chơi và ghi một chuỗi 10 màn liền: số nước, mục tiêu, vật cản mới, kết quả, phần còn thiếu, lời mời mua",
      "Vẽ sóng độ khó và liệt kê mọi điểm bán hàng kèm cảm xúc ngay trước nó",
      "Chọn 2 quyết định thiết kế, viết theo mẫu quyết định → thay vì → vì sao hiệu quả → cái giá",
      "Viết bài học cho game của bạn: số lần thử kỳ vọng, số mạng tiêu hao, và một quy tắc bán hàng có ranh giới"
    ],
    fields: [["Game đã chọn, thời gian từ mở app tới nước đi đầu, và bảng 10 màn", "", 6], ["Sóng độ khó và các điểm bán hàng (kèm cảm xúc)", "", 4], ["2 quyết định (quyết định → thay vì → vì sao hiệu quả → cái giá)", "", 5], ["Bài học cho game của bạn (số lần thử, mạng, ranh giới bán hàng)", "", 4]],
    check: ["Bảng 10 màn ghi cả phần còn thiếu khi thua", "Mỗi điểm bán hàng có cảm xúc ngay trước nó", "Tách rõ điều thấy được với điều đoán (nhất là về việc “cố ý làm khó”)", "Số lần thử kỳ vọng tính đúng bằng 1 ÷ tỉ lệ thắng", "Quy tắc bán hàng có giới hạn cụ thể"]
  };
  G.practice.t8 = {
    ex: { title: "Bản đồ dạy của một chương giải đố (mẫu)", html: `
<p><b>Game:</b> một game giải đố trên điện thoại, chương 3, chơi không xem hướng dẫn.</p>
<table><tr><th>Câu đố</th><th>Vai trò</th><th>Ý mới</th><th>Dạy bằng gì</th><th>Tôi kẹt</th></tr>
<tr><td>1</td><td>Giới thiệu</td><td>Tay quay xoay cầu</td><td>Núm tròn sáng, chỉ có một thứ chạm được</td><td>Không</td></tr>
<tr><td>2</td><td>Luyện</td><td>Xoay đúng góc</td><td>Tiếng “cạch” khi khớp</td><td>20 giây</td></tr>
<tr><td>3</td><td>Xoắn ý</td><td>Xoay cầu làm mất lối cũ</td><td>Không có gợi ý</td><td>3 phút</td></tr>
<tr><td>4</td><td>Ghép</td><td>Tay quay + bệ trượt</td><td>Hai đồ vật cùng màu</td><td>1 phút</td></tr></table>
<p><b>À-ha:</b> câu 3, khi nhận ra phải đi một nửa đường trước rồi mới xoay. <b>Tắt tiếng:</b> câu 2 khó hơn rõ, vì mất tiếng “cạch” báo khớp.</p>
<p><b>Áp dụng:</b> game của tôi dạy mỗi ý trong 4 câu đố; câu xoắn ý luôn có một tín hiệu nhỏ (ánh sáng) để không ai kẹt quá 5 phút.</p>` },
    steps: [
      "Chọn một game giải đố trên điện thoại; chơi một chương liền không xem hướng dẫn",
      "Lập bản đồ dạy: từng câu đố là giới thiệu, luyện, xoắn ý hay ghép, và được dạy bằng gì",
      "Liệt kê cử chỉ chạm, đồ vật nhận cử chỉ đó và hình dạng gợi ý ra sao",
      "Tắt tiếng chơi lại một đoạn, ghi khác biệt; ghi mô hình kinh doanh của game",
      "Thiết kế một chương 4 câu đố cho game của bạn và tính độ dài cả game"
    ],
    fields: [["Game đã chọn và bản đồ dạy một chương (vai trò, ý mới, dạy bằng gì, thời gian kẹt)", "", 6], ["Cử chỉ chạm và cách đồ vật gợi ý cách dùng", "", 3], ["Thử tắt tiếng và mô hình kinh doanh", "", 3], ["Chương 4 câu đố cho game của bạn và độ dài cả game", "", 5]],
    check: ["Mỗi câu đố có vai trò rõ: giới thiệu, luyện, xoắn ý hoặc ghép", "Có ghi thời gian kẹt và khoảnh khắc à-ha thật", "Đã thử tắt tiếng thật và ghi kết quả", "Chương thiết kế mới dạy một ý mà không dùng chữ", "Độ dài cả game được tính từ số chương, số câu đố và thời gian mỗi câu"]
  };

  G.fieldHelp = G.fieldHelp || {};
  Object.assign(G.fieldHelp, {
    t7: [
      ["Bạn chọn game nào? Mất bao lâu từ chạm biểu tượng tới nước đi đầu? 10 màn ra sao?", "Một game xếp 3 miễn phí. Mở app tới nước đầu: 6 giây, 2 lần chạm.\nMàn 1: 30 nước, 40 hộp, thắng.\nMàn 2: 25 nước, phá cỏ, thua thiếu 3 ô, mời thêm 5 nước…"],
      ["Độ khó lên xuống thế nào? Game mời bạn mua gì, lúc nào, ngay sau cảm xúc gì?", "Dễ – dễ – vừa – dễ – khó – thở – vừa – khó – rất khó.\nMời thêm nước: ngay khi thua sát nút (tiếc).\nMời mua mạng: lúc hết mạng ở màn rất khó (bực)."],
      ["Đội làm game đã chọn gì, thay vì gì? Vì sao hiệu quả? Đổi lại mất gì?", "Báo trước màn khó → thay vì để người chơi tự gặp → chuẩn bị tâm lý, mang vật phẩm vào, thua ít thấy bất công → báo trước cũng làm một số người né hoặc sợ màn đó."],
      ["Bạn mang gì về game của mình, có số lần thử, số mạng và giới hạn bán hàng?", "Chuỗi 10 màn ≈ 20 lần thử, ≈ 10 mạng tiêu hao. Chỉ mời thêm nước khi thiếu ≤ 25% mục tiêu, tối đa 2 lần mỗi lượt, mỗi ngày tặng 1 lần miễn phí."]
    ],
    t8: [
      ["Mỗi câu đố trong chương làm vai trò gì, dạy ý gì, bằng cách nào? Bạn kẹt bao lâu?", "Câu 1 giới thiệu: tay quay, dạy bằng núm sáng, không kẹt.\nCâu 2 luyện: xoay đúng góc, tiếng báo khớp, 20 giây.\nCâu 3 xoắn ý: 3 phút.\nCâu 4 ghép: 1 phút."],
      ["Game nhận những cử chỉ nào? Đồ vật nào nhận cử chỉ đó, và hình dạng gợi ý ra sao?", "Chạm để đi (ô sáng nhẹ khi chạm); xoay (núm tròn); kéo (bệ có rãnh). Không có giữ hay vuốt nhiều ngón."],
      ["Tắt tiếng thì game khó hiểu hơn ở đâu? Game kiếm tiền bằng cách nào?", "Tắt tiếng: khó biết lúc nào tay quay khớp. Kinh doanh: trả một lần, có bản mở rộng trả tiền, không quảng cáo."],
      ["Chương của bạn dạy ý gì qua 4 câu đố? Cả game dài bao lâu?", "Ý mới: gương xoay. Câu 1 một gương, câu 2–3 hai gương, câu 4 xoay làm mất lối cũ. 8 chương × 4 câu × 2,5 phút = 80 phút."]
    ]
  });

  G.references = G.references || {};
  G.references.t7 = {
    play: ["Royal Match (chuỗi màn, vật cản, lời mời thêm nước, lâu đài, đội)", "Candy Crush Saga (bộ khung gốc của thể loại trên mobile: bản đồ màn, mạng, kẹo đặc biệt)", "Gardenscapes (xếp 3 kèm trang trí và câu chuyện, so sánh độ dài lớp trang trí)"],
    read: ["Free-to-Play: Making Money From Games You Give Away – Will Luton (kinh doanh game miễn phí)", "Tìm: match-3 level design GDC (các bài nói về thiết kế màn xếp 3)", "Tìm: Dream Games Royal Match interview (phỏng vấn đội làm game về tốc độ và cách làm màn)"]
  };
  G.references.t8 = {
    play: ["Monument Valley (chương 1–3 để mổ cách dạy, Forgotten Shores để xem bản mở rộng)", "Threes! (luật dạy bằng vài bước chơi, so sánh mô hình bán)", "The Room (giải đố chạm trên mobile, trả tiền một lần)"],
    read: ["The Design of Everyday Things – Don Norman (khả năng gợi dùng và dấu hiệu)", "Tìm: Monument Valley GDC ustwo (bài nói của đội làm game về thiết kế)", "Tìm: ustwo Monument Valley one star reviews Forgotten Shores (phản ứng với bản mở rộng trả tiền)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      tmaRoyalMatch: { t: "Royal Match (game)", by: "Dream Games", y: 2021 },
      tmaCandyCrush: { t: "Candy Crush Saga (game)", by: "King", y: 2012 },
      tmaMonument: { t: "Monument Valley (game)", by: "ustwo games", y: 2014 },
      tmaThrees: { t: "Threes! (game)", by: "Sirvo", y: 2014 },
      tmaPenrose: { t: "Impossible objects: a special type of visual illusion (British Journal of Psychology)", by: "L. S. Penrose, R. Penrose", y: 1958 }
    });
    I.t7 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.tmaRoyalMatch, S.tmaCandyCrush, S.nearMiss, S.prospect, S.arkes85, S.kivetz06, S.nunes, S.zeigarnik, S.flow, S.chenFlow, S.sdtGames, S.luton].filter(Boolean),
      note: "Cơ chế Royal Match (vật phẩm từ ghép 4, 2×2, L/T, 5; vật phẩm trước màn và công cụ trong màn; lời mời thêm nước; đánh dấu màn khó; đội và sự kiện) mô tả theo game tại thời điểm soạn bài, tên gọi và luật có thể đổi qua các bản cập nhật. Số mạng và thời gian hồi (5 mạng, khoảng 30 phút) là mức phổ biến của thể loại, không khẳng định cho riêng Royal Match. Bài không nêu doanh thu hay lượt tải. “Vườn Đèn Lồng” và mọi con số của nó là minh hoạ, đã tính lại: tổng số lần thử ≈ 22,02; 12 lần thua; 0,8^5 ≈ 0,328."
    };
    I.t8 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.tmaMonument, S.tmaThrees, S.tmaPenrose, S.ohlsson92, S.norman, S.sdtGames, S.flow, S.peakEnd, S.paShampanier].filter(Boolean),
      note: "Mốc phát hành (bản gốc 2014, Forgotten Shores cuối 2014, phần 2 năm 2017, phần 3 cuối 2024 trên Netflix Games) và việc có mặt trên dịch vụ thuê bao ghi theo thông tin công bố tại thời điểm soạn bài; cách phân phối có thể đã đổi. Độ dài chương và cả game là ước lượng từ trải nghiệm chơi phổ biến. Bài không nêu doanh thu. “Tháp Gương Ngủ” và các con số của nó là minh hoạ, đã tính lại: 8 × 4 = 32 câu đố; 32 × 2,5 = 80 phút."
    };
  }
})();
