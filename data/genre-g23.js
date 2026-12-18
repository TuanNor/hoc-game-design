// Bài thể loại g23: Phiêu lưu và kể chuyện.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g23")) return;

  G.genres.push({
    id: "g23", lane: "genre", tier: 3, time: "50 phút",
    title: "Phiêu lưu và kể chuyện",
    summary: "Game mà câu chuyện là thứ người chơi đến để trải qua: nhấp chuột phiêu lưu, tiểu thuyết hình ảnh, game dạo bước, kịch tương tác có lựa chọn, game suy luận. Bài này mổ xẻ cách chia nhánh truyện mà không bùng nổ khối lượng viết, cách làm lựa chọn có hậu quả, và cách gắn câu đố vào truyện.",
    goals: [
      "Phân biệt các ngách phiêu lưu và kể chuyện theo việc người chơi thực sự làm",
      "Chọn cấu trúc nhánh (nhánh và nút thắt, gộp nhánh) và tính được khối lượng viết",
      "Thiết kế lựa chọn có hậu quả người chơi nhận ra được",
      "Gắn câu đố và suy luận vào truyện thay vì chen ngang truyện"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Ở gia đình này, phần thưởng chính là <b>biết thêm câu chuyện</b>. Nhưng thứ người chơi làm để biết thêm thì mỗi ngách một khác:</p>
<table><tr><th>Ngách</th><th>Người chơi làm gì (vòng lặp, luật)</th><th>Game tham chiếu</th></tr>
<tr><td>Nhấp chuột phiêu lưu (point-and-click)</td><td>Nhặt đồ, ghép đồ, nói chuyện để mở cảnh mới; câu đố là cửa của truyện</td><td>The Secret of Monkey Island, Grim Fandango</td></tr>
<tr><td>Tiểu thuyết hình ảnh (visual novel)</td><td>Đọc là chính, chọn ở vài điểm rẽ; nhiều kết thúc</td><td>Steins;Gate, Doki Doki Literature Club</td></tr>
<tr><td>Phiêu lưu xử án</td><td>Thu thập chứng cứ rồi chỉ ra mâu thuẫn trong lời khai</td><td>Phoenix Wright: Ace Attorney, Danganronpa</td></tr>
<tr><td>Game dạo bước, kể bằng môi trường</td><td>Đi, nhìn, đọc đồ vật; truyện ghép từ những gì để lại trong không gian</td><td>Gone Home, What Remains of Edith Finch, Firewatch</td></tr>
<tr><td>Kịch tương tác có lựa chọn</td><td>Chọn trong hội thoại, có giới hạn thời gian; nhân vật nhớ và đổi thái độ</td><td>The Walking Dead (Telltale), Until Dawn, Detroit: Become Human</td></tr>
<tr><td>Suy luận bằng hiểu biết</td><td>Không mở khoá bằng đồ mà bằng hiểu; người chơi tự ghép giả thuyết</td><td>Return of the Obra Dinn, Her Story, The Case of the Golden Idol, Outer Wilds</td></tr>
<tr><td>Truyện chữ tương tác</td><td>Gõ lệnh hoặc chọn câu; chữ là toàn bộ thế giới</td><td>Zork, 80 Days</td></tr></table>
<p>Nhập vai nặng hội thoại (Disco Elysium) nằm giữa gia đình này và nhập vai; xem thêm bài RPG.</p>

<h3>Vòng lặp cốt lõi</h3>
<ol>
<li><b>Tò mò:</b> truyện mở một câu hỏi (ai, vì sao, chuyện gì đã xảy ra).</li>
<li><b>Hành động:</b> khám phá, hỏi, chọn, ghép đồ hoặc ghép giả thuyết.</li>
<li><b>Hé lộ:</b> một mảnh truyện mới trả lời một phần câu hỏi và mở câu hỏi kế.</li>
<li><b>Hậu quả:</b> thế giới, nhân vật hoặc kết thúc thay đổi theo những gì người chơi đã làm.</li>
</ol>
<p>Không có hậu quả thì là phim; không có hé lộ thì là câu đố khô. Hai thứ phải luân phiên.</p>

<h3>Cấu trúc nhánh: đừng để truyện nổ tung</h3>
<p>Mỗi điểm rẽ có 2 hướng mà không bao giờ gộp lại thì sau 5 điểm rẽ có 2<sup>5</sup> = 32 kết thúc, và người viết phải viết 1 + 2 + 4 + 8 + 16 = 31 cảnh trong khi mỗi người chơi chỉ đọc 5. Đó là <b>cây nhánh đầy đủ</b> (Sam Kabo Ashwell gọi là “time cave”). Các cấu trúc dùng được trong sản xuất:</p>
<ul>
<li><b>Nhánh và nút thắt</b> (branch and bottleneck): truyện tách ra rồi gộp về một cảnh chung bắt buộc. Lựa chọn được ghi lại bằng biến (state) để về sau gọi lại.</li>
<li><b>Gộp nhánh</b> (foldback): mọi nhánh quay về một trục chính, khác nhau ở cách đi chứ không ở điểm đến.</li>
<li><b>Mô-đun trôi nổi</b>: các cảnh nhỏ gặp theo thứ tự tuỳ ý, chỉ khoá bằng điều kiện.</li>
<li><b>Thế giới mở có cửa</b>: nhiều nhiệm vụ song song, kết thúc tổng hợp từ các biến.</li>
</ul>
<p>Luật nghề: tách <b>khung truyện</b> (người viết cố định) khỏi <b>sắc thái</b> (người chơi chọn). Người chơi ít khi cần đổi được điểm đến; họ cần thấy lựa chọn của mình <b>được nhớ</b>.</p>

<h3>Lựa chọn có hậu quả</h3>
<ul>
<li><b>Ba loại lựa chọn:</b> chọn sắc thái (nói thế nào), chọn hành động (làm gì), chọn giá trị (hi sinh ai, giữ lời hay không). Lựa chọn giá trị là thứ người chơi nhớ lâu nhất.</li>
<li><b>Hai bên đều có giá:</b> nếu một lựa chọn rõ ràng tốt hơn thì đó là câu đố, không phải lựa chọn.</li>
<li><b>Báo rằng đã ghi nhận:</b> The Walking Dead của Telltale hiện dòng “nhân vật sẽ nhớ điều đó”. Một dòng chữ rẻ mà làm người chơi tin lựa chọn có trọng lượng.</li>
<li><b>Hậu quả trễ:</b> gọi lại lựa chọn sau 1–3 chương. Hậu quả tức thì dễ đoán; hậu quả trễ làm người chơi giật mình.</li>
<li><b>Có giới hạn thời gian</b> khi cần cảm giác gấp; không có khi muốn người chơi cân nhắc giá trị.</li>
</ul>

<h3>Gắn câu đố vào truyện</h3>
<p>Câu đố trong game phiêu lưu nên là <b>một cảnh của truyện</b>, không phải một bài kiểm tra chen ngang (xem bài Giải đố về luật công bằng và sơ đồ phụ thuộc câu đố). Ba phép thử:</p>
<ul>
<li><b>Nhân vật có lý do</b> làm việc này không, hay chỉ người chơi cần?</li>
<li><b>Lời giải có hợp logic thế giới</b> không? “Logic mặt trăng” (moon logic: lời giải chỉ người viết nghĩ ra được) làm hỏng nhiều game nhấp chuột thời xưa.</li>
<li><b>Giải xong có biết thêm truyện</b> không? Phần thưởng của câu đố tốt là một mảnh truyện.</li>
</ul>

<div class="deep">
<h3>Vì sao người chơi mê được kể chuyện</h3>
<p><b>Bị cuốn vào truyện.</b> Green và Brock (2000) gọi trạng thái người đọc “đi vào” câu chuyện là sự cuốn hút (transportation): chú ý, cảm xúc và hình dung đều tập trung vào thế giới truyện. Người bị cuốn càng sâu càng dễ đồng cảm với nhân vật.</p>
<p><b>Khoảng trống thông tin.</b> Loewenstein (1994) cho rằng tò mò nảy sinh khi ta thấy một khoảng trống giữa điều mình biết và điều muốn biết. Mỗi hé lộ tốt lấp một khoảng trống và mở một khoảng mới, nhỏ hơn và gần hơn.</p>
<p><b>Cảm giác “mình đã làm”.</b> Janet Murray (1997) gọi niềm vui thấy hành động của mình tạo ra kết quả có nghĩa là quyền tác động (agency). Lựa chọn được ghi nhận, dù không đổi kết thúc, vẫn cho cảm giác ấy.</p>
<p><b>Việc dở dang.</b> Hiệu ứng Zeigarnik: câu hỏi chưa được trả lời bám trong đầu. Kết chương bằng một câu hỏi mở là cách giữ người chơi quay lại.</p>
<div class="case"><b>Mổ xẻ: Return of the Obra Dinn (Lucas Pope, 2018)</b><p>Người chơi là một nhân viên bảo hiểm lên con tàu ma, dùng một chiếc đồng hồ để xem lại khoảnh khắc chết của từng người. Nhiệm vụ: điền vào sổ tên, cách chết và kẻ gây ra cái chết cho 60 người trên tàu. Game không bao giờ nói thẳng ai là ai; người chơi tự suy từ giọng nói, quần áo, chỗ ngủ, ai đứng cạnh ai. Mấu chốt thiết kế: sổ chỉ xác nhận khi người chơi điền đúng <b>3 số phận cùng lúc</b>, nên đoán mò gần như vô ích, nhưng người suy đúng thì được khẳng định đều đặn. <b>Bài học nghề:</b> game suy luận cần một cách xác nhận đủ chặt để chặn đoán bừa, nhưng đủ thường để người chơi biết mình đang đi đúng.</p></div>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình</h3>
<ol>
<li><b>Viết câu hỏi lớn</b> của truyện và câu trả lời (người viết biết trước kết).</li>
<li><b>Vẽ sơ đồ nhánh</b> trên giấy hoặc công cụ như Twine, ink: cảnh, điểm rẽ, nút thắt, biến được ghi.</li>
<li><b>Đếm chữ:</b> tổng chữ phải viết và chữ một lần chơi đọc được, tính tỉ lệ dùng lại.</li>
<li><b>Lập bảng biến:</b> mỗi lựa chọn ghi biến gì, gọi lại ở cảnh nào.</li>
<li><b>Dựng bản chữ thô</b> chơi được trước khi có hình.</li>
<li><b>Thử và hỏi:</b> người chơi kể lại truyện thế nào, nhớ lựa chọn nào, thấy lựa chọn nào vô nghĩa.</li>
</ol>
<h3>Ví dụ làm mẫu: “Bến Đò Không Tên” (game giả định)</h3>
<p>Kịch tương tác có suy luận: người chơi là người lái đò cuối cùng của một làng sắp bị ngập, mỗi chương chở một hành khách và đoán bí mật của họ. 5 chương, mỗi chương một điểm rẽ 2 hướng.</p>
<table><tr><th>Cấu trúc</th><th>Chữ phải viết</th><th>Chữ một lần chơi</th><th>Tỉ lệ dùng</th></tr>
<tr><td>Cây nhánh đầy đủ, mỗi cảnh 3.000 chữ</td><td>31 × 3.000 = 93.000</td><td>5 × 3.000 = 15.000</td><td>≈ 16%</td></tr>
<tr><td>Nhánh và nút thắt: trục 3.000 + 2 nhánh × 800 mỗi chương</td><td>5 × 4.600 = 23.000</td><td>5 × 3.800 = 19.000</td><td>≈ 83%</td></tr></table>
<p>Bản nút thắt rẻ hơn 4 lần mà mỗi lần chơi lại dài hơn. Hậu quả nằm ở 3 biến: <b>tin cậy</b> (0–5, cộng khi giữ bí mật cho khách), <b>đã đoán đúng</b> (số khách đoán đúng bí mật) và <b>ai còn trên đò</b> ở chương cuối. Ba kết thúc tính từ biến chứ không từ một lựa chọn cuối: tin cậy từ 4 trở lên, tin cậy 2–3, tin cậy dưới 2.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Cây nhánh đầy đủ: khối lượng viết nổ tung, nhóm cắt bớt, cuối cùng nhánh nào cũng mỏng.</li>
<li>Lựa chọn giả: hai đáp án dẫn tới cùng một câu, không có biến nào ghi lại.</li>
<li>Một lựa chọn rõ ràng đúng, biến lựa chọn thành bài kiểm tra.</li>
<li>Câu đố logic mặt trăng, hoặc câu đố giải xong không cho thêm truyện.</li>
<li>Kết thúc chỉ do lựa chọn cuối cùng quyết định: mọi thứ trước đó thấy vô nghĩa.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Có câu hỏi lớn và người viết biết câu trả lời</li><li>Sơ đồ nhánh có nút thắt; tỉ lệ dùng chữ trên 60%</li><li>Mỗi lựa chọn ghi một biến và được gọi lại ít nhất một lần</li><li>Mỗi lựa chọn giá trị có giá ở cả hai bên</li><li>Mỗi câu đố có lý do trong truyện và thưởng bằng truyện</li><li>Kết thúc tính từ nhiều biến</li></ul>
</div>`,
    takeaways: [
      "Mỗi ngách khác nhau ở việc người chơi làm để biết thêm truyện",
      "Cây nhánh đầy đủ nổ tung khối lượng viết; dùng nhánh và nút thắt, gộp nhánh, biến ghi nhớ",
      "Người chơi cần thấy lựa chọn được nhớ hơn là đổi được điểm đến",
      "Câu đố tốt là một cảnh của truyện: có lý do, hợp logic thế giới, thưởng bằng truyện"
    ],
    exercise: "Viết sơ đồ nhánh cho một truyện 4 chương của bạn theo kiểu nhánh và nút thắt: mỗi chương một điểm rẽ, ghi biến được lưu, tính tổng chữ phải viết và chữ một lần chơi đọc được, rồi chỉ ra một chỗ hậu quả trễ.",
    quiz: [
      { q: "Cây nhánh đầy đủ, mỗi điểm rẽ 2 hướng, 4 điểm rẽ. Có bao nhiêu kết thúc?", o: ["8 kết thúc", "4 kết thúc", "32 kết thúc", "16 kết thúc"], a: 3, e: "2 mũ 4 = 16 kết thúc, trong khi mỗi người chơi chỉ đi một đường." },
      { q: "“Nhánh và nút thắt” là gì?", o: ["Truyện tách ra rồi gộp về cảnh chung", "Truyện không có lựa chọn nào cả", "Mỗi lựa chọn mở ra một kết thúc riêng biệt", "Chỉ có một nút thắt ở đầu game"], a: 0, e: "Nhánh tách ra rồi gộp lại ở cảnh bắt buộc; lựa chọn được ghi bằng biến để gọi lại sau." },
      { q: "Dòng chữ “nhân vật sẽ nhớ điều đó” trong The Walking Dead của Telltale có tác dụng gì?", o: ["Báo người chơi rằng game sắp được lưu lại", "Cho người chơi tin lựa chọn có giá", "Báo người chơi đã chọn sai đáp án", "Mở khoá kết thúc bí mật của game"], a: 1, e: "Một tín hiệu rẻ nhưng làm người chơi cảm thấy lựa chọn được ghi nhận và có trọng lượng." },
      { q: "Trong Return of the Obra Dinn, vì sao sổ chỉ xác nhận theo nhóm 3 số phận đúng?", o: ["Để game dài hơn và có thêm nhiều màn", "Để người chơi phải chơi lại từ đầu", "Để chặn đoán mò mà vẫn xác nhận đều", "Để giấu hẳn kết thúc khỏi người chơi"], a: 2, e: "Đoán bừa 3 cái cùng đúng rất khó, nhưng người suy đúng vẫn được khẳng định đều đặn." },
      { q: "Câu đố nào hợp với game phiêu lưu nhất?", o: ["Câu đố có lý do trong truyện, thưởng truyện", "Câu đố khó nhất có thể để kéo dài game", "Câu đố ngẫu nhiên không liên quan truyện", "Câu đố cần đoán đúng ý riêng trong đầu người viết"], a: 0, e: "Câu đố là một cảnh của truyện: nhân vật có lý do, lời giải hợp logic thế giới, giải xong biết thêm truyện." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g23 = {
    ex: { title: "Khung nhánh của “Bến Đò Không Tên” trên một trang", html: `
<p><b>Câu hỏi lớn:</b> vì sao làng bị bỏ lại và ai đã quyết định điều đó? <b>Ngách:</b> kịch tương tác có suy luận.</p>
<p><b>Cấu trúc:</b> 5 chương, nhánh và nút thắt. Mỗi chương trục 3.000 chữ, 2 nhánh × 800 chữ. Tổng 23.000 chữ, một lần chơi 19.000 (≈ 83%).</p>
<ul><li>Biến <b>tin cậy</b> 0–5: cộng 1 khi giữ bí mật cho khách</li><li>Biến <b>đã đoán đúng</b>: số khách đoán đúng bí mật</li><li>Biến <b>ai còn trên đò</b> ở chương 5</li></ul>
<p><b>Hậu quả trễ:</b> chương 1 giữ bí mật cho bà hàng nước → chương 4 bà là người duy nhất chịu khai về đêm vỡ đê. <b>Kết thúc:</b> tin cậy ≥ 4, 2–3, dưới 2.</p>` },
    steps: [
      "Chọn ngách và viết câu hỏi lớn của truyện cùng câu trả lời",
      "Vẽ sơ đồ nhánh với điểm rẽ và nút thắt",
      "Đếm chữ phải viết, chữ một lần chơi và tỉ lệ dùng",
      "Lập bảng biến: lựa chọn nào ghi gì, gọi lại ở đâu",
      "Kiểm từng câu đố bằng ba phép thử"
    ],
    fields: [
      ["Ngách và câu hỏi lớn (kèm câu trả lời)", "Ví dụ: kịch tương tác có suy luận; vì sao làng bị bỏ lại", 2],
      ["Sơ đồ nhánh: chương, điểm rẽ, nút thắt", "Ví dụ: 5 chương, mỗi chương rẽ 2 hướng rồi gộp về cảnh bến đò", 5],
      ["Đếm chữ và tỉ lệ dùng", "Ví dụ: tổng 23.000 chữ, một lần chơi 19.000, ≈ 83%", 3],
      ["Bảng biến và hậu quả trễ", "Biến · ghi khi nào · gọi lại ở chương nào", 5]
    ],
    check: [
      "Có ít nhất một nút thắt gộp nhánh",
      "Tỉ lệ dùng chữ trên 60%",
      "Mỗi lựa chọn ghi một biến và được gọi lại",
      "Có ít nhất một hậu quả trễ 1–3 chương",
      "Kết thúc tính từ nhiều biến, không chỉ lựa chọn cuối"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g23 = {
    ctx: "Bản nháp một game nhấp chuột phiêu lưu có lựa chọn: 4 chương, mỗi chương một điểm rẽ 2 hướng không bao giờ gộp lại, mỗi cảnh 2.500 chữ. Kết thúc chỉ do lựa chọn ở cảnh cuối quyết định. Ở chương 2, người chơi phải ghép một con cá khô với một cái ô để mở khoá tủ, nhân vật không có lý do mở tủ đó. Lựa chọn ở chương 3 là cứu bạn hay bỏ mặc, và cứu bạn không mất gì cả.",
    qs: [
      { q: "Cây nhánh 4 chương không gộp cần viết bao nhiêu cảnh?", o: ["4 cảnh", "8 cảnh", "16 cảnh", "15 cảnh"], a: 3, e: "1 + 2 + 4 + 8 = 15 cảnh, trong khi mỗi lần chơi chỉ đọc 4." },
      { q: "Tỉ lệ chữ một lần chơi đọc được là bao nhiêu?", o: ["Khoảng 27%", "Khoảng 50%", "Khoảng 13%", "Khoảng 75%"], a: 0, e: "4 × 2.500 = 10.000 trên 15 × 2.500 = 37.500 chữ ≈ 27%." },
      { q: "Cách sửa cấu trúc hợp lý nhất là gì?", o: ["Bỏ hết lựa chọn cho đỡ tốn chữ", "Thêm điểm rẽ cho truyện phong phú", "Gộp nhánh về nút thắt, ghi biến", "Viết ngắn từng cảnh còn 500 chữ"], a: 2, e: "Nhánh và nút thắt giữ cảm giác lựa chọn mà khối lượng viết không nổ; biến cho phép gọi lại lựa chọn về sau." },
      { q: "Câu đố cá khô với cái ô trượt phép thử nào?", o: ["Không trượt, câu đố lạ là hay", "Trượt lý do và logic thế giới", "Chỉ trượt phép thử về độ khó", "Chỉ trượt phép thử về đồ hoạ"], a: 1, e: "Nhân vật không có lý do mở tủ và lời giải không hợp logic thế giới: đúng kiểu logic mặt trăng." },
      { q: "Lựa chọn “cứu bạn, không mất gì” có vấn đề gì?", o: ["Một bên rõ ràng đúng nên không phải lựa chọn", "Lựa chọn quá khó nên người chơi bỏ game", "Không có vấn đề gì, người chơi rất thích cứu bạn", "Lựa chọn quá sớm trong truyện, nên dời đi"], a: 0, e: "Lựa chọn giá trị cần giá ở cả hai bên; cứu bạn nên tốn một thứ người chơi quý." },
      { q: "Kết thúc chỉ do lựa chọn cuối quyết định thì nên sửa thế nào?", o: ["Thêm một lựa chọn cuối nữa cho chắc", "Cho kết thúc ngẫu nhiên để bất ngờ", "Bỏ hẳn kết thúc, để truyện mở", "Tính kết thúc từ biến cả game"], a: 3, e: "Kết thúc tổng hợp từ nhiều biến làm mọi lựa chọn trước đó có nghĩa." }
    ]
  };

  G.references = G.references || {};
  G.references.g23 = {
    play: ["Return of the Obra Dinn (suy luận, xác nhận theo nhóm 3)", "The Walking Dead mùa 1 của Telltale (lựa chọn giá trị, nhân vật nhớ)", "What Remains of Edith Finch (kể bằng môi trường, mỗi phòng một cách chơi)", "Her Story (suy luận bằng tìm kiếm đoạn phim)", "Thimbleweed Park (nhấp chuột phiêu lưu hiện đại, có chế độ gợi ý)", "80 Days của inkle (truyện chữ phân nhánh lớn)"],
    read: ["Standard Patterns in Choice-Based Games – Sam Kabo Ashwell (các cấu trúc nhánh)", "Hamlet on the Holodeck – Janet Murray (quyền tác động)", "Puzzle Dependency Charts – Ron Gilbert (sơ đồ phụ thuộc câu đố)", "Tài liệu ink của inkle (viết truyện phân nhánh có biến)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    I.g23 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.ashwell, S.ink, S.murray, S.greenBrock, S.loewenstein94, S.zeigarnik, S.gilbertCharts].filter(Boolean),
      note: "Số chữ, số cảnh và biến trong ví dụ là số minh hoạ (đã tính lại). Tên “time cave”, “branch and bottleneck”, mô-đun trôi nổi theo cách gọi của Sam Kabo Ashwell."
    };
  }
})();
