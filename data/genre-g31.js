// Bài thể loại g31: Bắn màn và sinh tồn đông quái (shmup, bullet hell, bullet heaven).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g31")) return;

  G.genres.push({
    id: "g31", lane: "genre", tier: 3, time: "50 phút",
    title: "Bắn màn và sinh tồn đông quái: shmup, bullet hell, bullet heaven",
    summary: "Màn hình đầy đạn: hoặc của kẻ địch, người chơi phải lách qua; hoặc của chính mình, người chơi tắm trong sức mạnh. Bài này mổ xẻ game bắn màn dọc và ngang, cách thiết kế mưa đạn (vùng trúng đòn nhỏ hơn hình, sượt đạn, mẫu đạn đọc được), game bắn hai cần, và game sinh tồn đông quái kiểu Vampire Survivors.",
    goals: [
      "Phân biệt các ngách bắn màn, mưa đạn, bắn hai cần và sinh tồn đông quái",
      "Thiết kế mẫu đạn đọc được với vùng trúng đòn nhỏ và phần thưởng sượt đạn",
      "Dựng đường cong mật độ quái và sức mạnh người chơi cho một lượt sinh tồn",
      "Thiết kế bảng chọn nâng cấp khi lên cấp có kết hợp và tiến hoá vũ khí"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p><b>Shmup</b> (shoot 'em up, game bắn màn) là game bay và bắn, màn hình tự cuộn. Từ gốc đó mọc ra nhiều ngách, có ngách đảo ngược hẳn vai trò: không còn né đạn mà là bắn ra đạn.</p>
<table><tr><th>Ngách</th><th>Khác ở đâu</th><th>Game tiêu biểu</th></tr>
<tr><td>Bắn màn dọc</td><td>Màn hình cuộn từ trên xuống, màn hình dọc, nhiều chỗ để né sang hai bên</td><td>Raiden, 1942</td></tr>
<tr><td>Bắn màn ngang</td><td>Cuộn ngang, địa hình là chướng ngại, hay có hệ nâng cấp vũ khí</td><td>Gradius, R-Type</td></tr>
<tr><td>Mưa đạn (bullet hell, danmaku)</td><td>Hàng trăm viên đạn xếp thành hoa văn; vùng trúng đòn rất nhỏ; né là chính</td><td>Touhou Project, DoDonPachi</td></tr>
<tr><td>Bắn màn có luật riêng</td><td>Một luật đổi cách né, ví dụ đổi màu để hấp thụ đạn cùng màu</td><td>Ikaruga</td></tr>
<tr><td>Bắn hai cần (twin-stick)</td><td>Cần trái đi, cần phải ngắm; đấu trường mở bốn phía</td><td>Robotron: 2084, Geometry Wars, Nex Machina</td></tr>
<tr><td>Bắn hai cần nhập vai, roguelike</td><td>Thêm lăn né, đồ nhặt, phòng sinh ngẫu nhiên</td><td>Enter the Gungeon, The Binding of Isaac</td></tr>
<tr><td>Chạy và bắn (run and gun)</td><td>Đi bộ, nhảy và bắn trên màn đi ngang</td><td>Contra, Cuphead</td></tr>
<tr><td>Bắn theo đường ray</td><td>Máy quay tự đi, người chơi chỉ ngắm và né</td><td>Star Fox, The House of the Dead</td></tr>
<tr><td>Sinh tồn đông quái (survivor-like, bullet heaven)</td><td>Chỉ di chuyển, vũ khí tự bắn; chọn nâng cấp khi lên cấp; quái tăng tới hàng trăm</td><td>Vampire Survivors, Brotato, 20 Minutes Till Dawn</td></tr></table>
<p>Tên “bullet heaven” (thiên đường đạn) là cách gọi đùa để chỉ sự đảo ngược: bullet hell là mình né đạn của địch, bullet heaven là màn hình đầy đạn của mình.</p>

<h3>Vòng lặp cốt lõi</h3>
<p><b>Bắn màn và mưa đạn:</b> học mẫu đạn → né và bắn → chết hoặc qua màn → thử lại để qua không mất mạng, rồi để lấy điểm cao. Người chơi lâu năm nhắm tới qua cả game bằng một lượt bỏ xu (1CC, one credit clear). <b>Sinh tồn đông quái:</b> đi quanh, nhặt điểm kinh nghiệm → lên cấp, chọn 1 trong 3–4 nâng cấp → quái đông hơn → mạnh hơn hoặc chết → dùng vàng mua nâng cấp vĩnh viễn → lượt mới.</p>

<h3>Luật thiết kế mưa đạn</h3>
<p><b>1. Vùng trúng đòn nhỏ hơn hình.</b> Tàu vẽ 32 × 32 điểm ảnh nhưng chỉ có một ô khoảng 4 × 4 ở giữa là trúng đòn được, tức khoảng 16 ÷ 1.024 ≈ 1,6% diện tích hình. Touhou cho giữ một nút để đi chậm lại và hiện chấm vùng trúng đòn. Nhờ vậy màn hình nhìn như không thể sống nổi mà thật ra có đường đi.</p>
<p><b>2. Mẫu đạn phải đọc được.</b> Đạn địch sáng, có viền tối, khác hẳn màu đạn của mình và nền. Đạn của mình mờ hơn để không che đạn địch. Có ba kiểu mẫu chính: <b>nhắm</b> (bắn về chỗ người chơi đang đứng, né bằng cách nhích nhẹ), <b>cố định</b> (hoa văn giống nhau mỗi lần, học thuộc được) và <b>ngẫu nhiên</b> (phản xạ, dùng ít). Đạn chậm thì dày được, đạn nhanh thì phải thưa.</p>
<p><b>3. Sượt đạn có thưởng.</b> Đạn bay sát qua người mà không trúng thì được cộng điểm hoặc nạp thanh đặc biệt (graze). Luật này đổi tâm lý người chơi: từ tránh xa đạn sang lượn sát đạn.</p>
<p><b>4. Bom là van an toàn.</b> Bom xoá đạn trên màn hình và cho vài giây bất tử, số lượng có hạn. Người chơi giỏi giữ bom để lấy điểm, người mới dùng để sống.</p>
<p><b>5. Công bằng tuyệt đối.</b> Đạn không được sinh ra ngay trên người chơi, luôn có ít nhất một lối thoát, đạn không đổi hướng mà không báo. Một số game chỉnh độ khó ngầm theo cách chơi (rank), như Battle Garegga; nếu dùng thì phải để người chơi giỏi hiểu và điều khiển được.</p>

<h3>Luật thiết kế sinh tồn đông quái</h3>
<ul>
<li><b>Một nút, nhiều quyết định:</b> người chơi chỉ di chuyển; mọi quyết định dồn vào việc đi đâu và chọn nâng cấp nào.</li>
<li><b>Chọn nâng cấp khi lên cấp</b> (build drafting): 3–4 lựa chọn ngẫu nhiên, cho đổi lại vài lần. Lên cấp dày lúc đầu (khoảng 20–30 giây) và thưa dần (60–90 giây).</li>
<li><b>Kết hợp và tiến hoá:</b> vũ khí đầy cấp cộng một món phụ nhất định thì tiến hoá thành phiên bản mạnh hơn hẳn. Đây là lớp chiều sâu chính.</li>
<li><b>Mật độ quái tăng theo thời gian</b>, không theo cấp người chơi: đồng hồ là kẻ địch. Đặt các đợt quái đặc biệt và trùm ở mốc phút.</li>
<li><b>Đường cong sức mạnh:</b> đầu lượt thấy yếu, giữa lượt có một đoạn bị ép, cuối lượt quét sạch màn hình. Đó là cảm giác “mình thành thần” mà ngách này bán.</li>
<li><b>Hiệu năng là thiết kế:</b> hàng trăm quái và đạn cần gộp quái, giới hạn hiệu ứng, đơn giản hoá va chạm.</li>
</ul>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Đạn địch cùng màu với nền hoặc với đạn của mình.</li>
<li>Vùng trúng đòn bằng cả hình tàu: chết mà không hiểu vì sao.</li>
<li>Sinh tồn đông quái mà một lựa chọn luôn đúng: chọn nâng cấp thành thủ tục.</li>
<li>Hiệu ứng quá dày làm mất dấu nhân vật và đạn nguy hiểm.</li>
<li>Không có lúc bị ép: lượt chơi phẳng từ đầu đến cuối.</li>
</ul>

<div class="deep">
<h3>Vì sao người chơi mê màn hình đầy đạn: góc nhìn tâm lý</h3>
<p><b>Chú ý hẹp và nhập tâm.</b> Theo thuyết tải tri giác (Lavie, 1995), khi việc trước mắt đòi hỏi nhiều sự chú ý, não ít còn chỗ cho những thứ gây xao nhãng. Mưa đạn chiếm gần hết sự chú ý, nên người chơi rơi vào trạng thái nhập tâm (flow, Csikszentmihalyi, 1990), quên thời gian.</p>
<p><b>Suýt trúng mà vẫn sống.</b> Clark và cộng sự (2009) thấy “suýt thắng” trong cờ bạc kích hoạt các vùng não liên quan tới phần thưởng và làm người ta muốn chơi tiếp. Sượt đạn biến cảm giác suýt chết thành phần thưởng có chủ đích; người làm game nên dùng nó cho kỹ năng thật, không cho may rủi.</p>
<p><b>Thấy mình giỏi.</b> Thuyết tự quyết (Ryan, Rigby và Przybylski, 2006) coi cảm giác giỏi là nhu cầu cốt lõi. Mưa đạn cho cảm giác giỏi kiểu khó (lần đầu qua màn); sinh tồn đông quái cho cảm giác giỏi kiểu dễ (quét sạch màn hình).</p>
<p><b>Thưởng không đoán trước.</b> Lịch thưởng không cố định (Ferster và Skinner, 1957) giữ hành vi bền nhất. Mỗi lần lên cấp là một lần mở hộp: không biết 3 lựa chọn sẽ là gì, và có thể là mảnh còn thiếu cho một lần tiến hoá.</p>
<div class="case"><b>Mổ xẻ: Vampire Survivors (poncle, 2022)</b><p>Người chơi chỉ di chuyển; vũ khí tự tấn công theo nhịp riêng. Quái chết rơi viên kinh nghiệm, đủ thì lên cấp và chọn 1 trong vài món: vũ khí mới, nâng cấp vũ khí cũ hoặc món phụ tăng chỉ số. Vũ khí đầy cấp cộng đúng món phụ, rồi mở rương từ quái tinh anh sau phút thứ 10, thì tiến hoá thành bản mạnh hơn hẳn. Một màn dài 30 phút; tới phút 30 Thần Chết xuất hiện kết thúc lượt chơi. Quái đông dần tới mức phủ kín màn hình, và đúng lúc đó vũ khí đã tiến hoá quét sạch tất cả. Vàng nhặt được mua nâng cấp vĩnh viễn cho lượt sau. Game bán rất rẻ, hình đơn giản, nhưng vòng chọn nâng cấp và cảm giác thành thần làm nó mở ra cả một ngách mới. <b>Bài học nghề:</b> bớt thao tác để dồn quyết định vào việc chọn; dùng đồng hồ làm kẻ địch; đặt cảm giác mạnh nhất ở cuối lượt.</p></div>
<h3>Đánh đổi</h3>
<ul>
<li><b>Khó và rộng cửa:</b> mưa đạn thuần chỉ hợp người mê; chế độ dễ, nhiều mạng, luyện từng đoạn giúp người mới vào được.</li>
<li><b>Hỗn loạn và đọc được:</b> càng nhiều hiệu ứng càng “đã” nhưng càng khó thấy mối nguy; cần thứ tự ưu tiên hiển thị.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: làm một trùm mưa đạn hoặc một lượt sinh tồn</h3>
<ol>
<li><b>Chốt cảm giác</b> trong một câu: “lượn qua khe hẹp” hay “thành thần lúc phút 12”.</li>
<li><b>Chốt thước đo:</b> kích thước tàu, vùng trúng đòn, vùng sượt đạn, tốc độ đi nhanh và đi chậm.</li>
<li><b>Vẽ mẫu đạn trên giấy</b> hoặc công cụ, ghi kiểu (nhắm, cố định, ngẫu nhiên), tốc độ, lối thoát.</li>
<li><b>Với sinh tồn: lập bảng theo phút</b> gồm số quái mỗi phút, máu quái, sức sát thương cần để theo kịp và sức sát thương người chơi dự kiến.</li>
<li><b>Kiểm tra đọc được</b> bằng ảnh chụp màn hình thu nhỏ và chuyển sang đen trắng: vẫn thấy tàu và đạn nguy hiểm không?</li>
<li><b>Thử với người thật:</b> ghi chỗ chết, người chơi có nói được vì sao chết không, và phút nào họ thấy chán.</li>
</ol>
<h3>Ví dụ làm mẫu: “Hội Làng Ma Trơi” (game giả định)</h3>
<p>Sinh tồn đông quái 15 phút: người chơi cầm đèn lồng giữ làng khỏi ma trơi. Quái xuất hiện 20 con mỗi phút lúc đầu, mỗi phút tăng 15%; máu quái 10 lúc đầu, cộng 2 mỗi phút. Sức sát thương cần để theo kịp = số quái mỗi phút × máu ÷ 60.</p>
<table><tr><th>Phút</th><th>Quái/phút</th><th>Máu quái</th><th>Cần (sát thương/giây)</th><th>Người chơi có</th><th>Tỉ lệ</th></tr>
<tr><td>0</td><td>20</td><td>10</td><td>≈ 3,3</td><td>8</td><td>≈ 2,4</td></tr>
<tr><td>5</td><td>≈ 40</td><td>20</td><td>≈ 13,3</td><td>20</td><td>1,5</td></tr>
<tr><td>10</td><td>≈ 81</td><td>30</td><td>40,5</td><td>120</td><td>≈ 3,0</td></tr></table>
<p>Phút 5 là <b>đoạn bị ép</b> (tỉ lệ 1,5: vừa đủ sống, phải đi khéo). Sau đó vũ khí tiến hoá đầu tiên (đèn lồng cầm tay đầy cấp + bùa đồng) kéo tỉ lệ lên khoảng 3: quét sạch màn hình. Phút 15 trùm Ma Trơi Mẹ xuất hiện. Số quái phút 10 là 20 × 1,15<sup>10</sup> ≈ 81, phút 15 là ≈ 163. <b>Lên cấp:</b> chọn 1 trong 3, được đổi lại 2 lần mỗi lượt. <b>Đọc được:</b> ma trơi màu xanh lạnh, đạn của mình màu vàng ấm và mờ 40%, nhân vật luôn có viền trắng.</p>
<h3>Câu hỏi hay gặp trong buổi duyệt thiết kế</h3>
<ul>
<li>Vùng trúng đòn bao nhiêu điểm ảnh, và người chơi có thấy nó không?</li>
<li>Mẫu đạn này có lối thoát ở mọi thời điểm không?</li>
<li>Phút nào là đoạn bị ép, phút nào là lúc thành thần?</li>
<li>Có lựa chọn nâng cấp nào luôn đúng hoặc không ai chọn không?</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Vùng trúng đòn nhỏ hơn hình, có cách hiện ra</li><li>Đạn địch khác màu đạn mình và nền, đọc được khi chuyển đen trắng</li><li>Mỗi mẫu đạn ghi kiểu, tốc độ và lối thoát</li><li>Có thưởng sượt đạn hoặc lý do để lượn sát</li><li>Bảng theo phút có số quái, máu, sức cần và tỉ lệ</li><li>Có một đoạn bị ép và một đoạn thành thần</li><li>Mỗi lựa chọn nâng cấp đều có lúc đáng chọn</li></ul>
</div>`,
    takeaways: [
      "Shmup có nhiều ngách; bullet heaven đảo vai: màn hình đầy đạn của chính mình",
      "Mưa đạn công bằng nhờ vùng trúng đòn nhỏ, mẫu đạn đọc được, luôn có lối thoát; sượt đạn thưởng cho lượn sát",
      "Sinh tồn đông quái dồn mọi quyết định vào di chuyển và chọn nâng cấp; đồng hồ là kẻ địch",
      "Dựng đường cong bằng bảng theo phút: có đoạn bị ép trước lúc thành thần"
    ],
    exercise: "Thiết kế một lượt sinh tồn đông quái 15 phút hoặc một trùm mưa đạn: cảm giác, thước đo vùng trúng đòn, bảng theo phút (quái, máu, sức cần, tỉ lệ) hoặc 3 mẫu đạn (kiểu, tốc độ, lối thoát), và quy tắc màu để đọc được.",
    quiz: [
      { q: "Tàu 40 × 40 điểm ảnh, vùng trúng đòn 4 × 4. Vùng trúng đòn chiếm bao nhiêu phần trăm diện tích hình?", o: ["10%", "1%", "4%", "0,1%"], a: 1, e: "16 ÷ 1.600 = 0,01 = 1%." },
      { q: "Sượt đạn (graze) đổi tâm lý người chơi thế nào?", o: ["Từ lượn sát đạn sang tránh thật xa", "Từ bắn liên tục sang chỉ né đạn", "Từ tránh xa đạn sang lượn sát đạn", "Từ dùng bom sang giữ bom đến cuối"], a: 2, e: "Thưởng khi đạn bay sát qua làm người chơi chủ động lượn gần đạn." },
      { q: "Trong game sinh tồn đông quái, kẻ địch chính thật ra là gì?", o: ["Đồng hồ, quái tăng theo thời gian", "Trùm cuối, xuất hiện ở đầu màn", "Những người chơi khác trong cùng phòng", "Địa hình, chặn đường di chuyển"], a: 0, e: "Mật độ quái tăng theo thời gian, không theo cấp người chơi." },
      { q: "Phút 8 có 60 quái/phút, mỗi con 26 máu. Cần bao nhiêu sát thương mỗi giây để theo kịp?", o: ["13", "60", "1.560", "26"], a: 3, e: "60 × 26 ÷ 60 = 26 sát thương mỗi giây." },
      { q: "Vì sao đạn của người chơi nên mờ hơn đạn địch?", o: ["Để game chạy nhanh hơn trên máy yếu", "Để không che mất đạn nguy hiểm", "Để người chơi bắn ít đi một chút", "Để trùm trông to và đáng sợ hơn"], a: 1, e: "Thứ tự ưu tiên hiển thị: đạn địch và nhân vật phải nổi nhất." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g31 = {
    ex: { title: "“Hội Làng Ma Trơi” trên một trang", html: `
<p><b>Cảm giác:</b> bị vây giữa làng tối, rồi thành người cầm đèn quét sạch ma trơi ở phút 12. <b>Thước đo:</b> nhân vật 32 × 32, vùng trúng đòn 8 × 8, vùng hút điểm kinh nghiệm bán kính 48.</p>
<table><tr><th>Phút</th><th>Quái/phút</th><th>Máu</th><th>Cần</th><th>Có</th><th>Tỉ lệ</th></tr>
<tr><td>0</td><td>20</td><td>10</td><td>≈ 3,3</td><td>8</td><td>≈ 2,4</td></tr>
<tr><td>5</td><td>≈ 40</td><td>20</td><td>≈ 13,3</td><td>20</td><td>1,5</td></tr>
<tr><td>10</td><td>≈ 81</td><td>30</td><td>40,5</td><td>120</td><td>≈ 3,0</td></tr></table>
<ul><li>Tiến hoá: đèn lồng cầm tay đầy cấp + bùa đồng → đèn kéo quân (vòng lửa xoay quanh)</li>
<li>Lên cấp: chọn 1 trong 3, đổi lại 2 lần mỗi lượt</li>
<li>Màu: ma trơi xanh lạnh, đạn mình vàng ấm mờ 40%, nhân vật viền trắng</li></ul>` },
    steps: [
      "Viết cảm giác và chọn ngách (mưa đạn hay sinh tồn đông quái)",
      "Chốt thước đo: kích thước hình, vùng trúng đòn, các bán kính",
      "Lập bảng theo phút hoặc 3 mẫu đạn có kiểu, tốc độ, lối thoát",
      "Thiết kế lên cấp và tiến hoá, hoặc bom và sượt đạn",
      "Viết quy tắc màu và thứ tự ưu tiên hiển thị"
    ],
    fields: [
      ["Cảm giác và ngách", "Ví dụ: sinh tồn 15 phút; bị vây rồi thành thần ở phút 12", 2],
      ["Thước đo (hình · vùng trúng đòn · bán kính)", "Ví dụ: 32 × 32 · 8 × 8 · hút điểm 48", 3],
      ["Bảng theo phút hoặc 3 mẫu đạn", "Ví dụ: phút 5 · 40 quái · 20 máu · cần 13,3 · có 20 · tỉ lệ 1,5", 5],
      ["Lên cấp, tiến hoá và quy tắc màu", "Số lựa chọn, đổi lại, một công thức tiến hoá, màu đạn địch và đạn mình", 4]
    ],
    check: [
      "Vùng trúng đòn nhỏ hơn hình",
      "Có bảng theo phút hoặc mẫu đạn ghi đủ kiểu, tốc độ, lối thoát",
      "Có đoạn bị ép và đoạn thành thần",
      "Có ít nhất một công thức kết hợp hoặc tiến hoá",
      "Đạn địch khác màu đạn mình và nền"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g31 = {
    ctx: "Bản nháp một game mưa đạn kèm chế độ sinh tồn: tàu vẽ 24 × 24 điểm ảnh và toàn bộ hình là vùng trúng đòn. Đạn địch màu đỏ, đạn của người chơi cũng màu đỏ và sáng như nhau. Trùm có một mẫu đạn bắn ngẫu nhiên kín cả màn hình không có khe. Ở chế độ sinh tồn, số quái mỗi phút tăng theo cấp người chơi, và có một nâng cấp “+50% sát thương” mà ai cũng chọn trước tiên.",
    qs: [
      { q: "Vùng trúng đòn bằng cả hình 24 × 24 gây ra gì?", o: ["Người chơi chết khi thấy mình chưa bị trúng", "Người chơi né quá dễ, game mất hết thử thách", "Máy phải tính quá nhiều va chạm cùng lúc", "Tàu trông nhỏ hơn so với kích thước thật"], a: 0, e: "Đạn chạm mép cánh cũng chết; vùng trúng đòn nên nhỏ, nằm giữa, và hiện ra được." },
      { q: "Nếu thu vùng trúng đòn còn 4 × 4, nó chiếm khoảng bao nhiêu phần trăm hình?", o: ["Khoảng 17%", "Khoảng 4%", "Khoảng 2,8%", "Khoảng 0,3%"], a: 2, e: "16 ÷ 576 ≈ 0,028 ≈ 2,8%." },
      { q: "Đạn hai bên cùng màu đỏ, sáng như nhau nên sửa thế nào?", o: ["Làm đạn của mình sáng hơn đạn địch", "Cho đạn địch nhỏ lại cho khó thấy", "Giữ nguyên để màn hình đẹp đồng bộ", "Đổi màu đạn mình và làm mờ đi"], a: 3, e: "Đạn địch phải nổi nhất; đạn mình khác màu và mờ hơn để không che." },
      { q: "Mẫu đạn ngẫu nhiên kín màn hình, không có khe, sai ở đâu?", o: ["Không lối thoát, chết không do kỹ năng", "Đạn quá ít nên trùm không đủ đáng sợ", "Mẫu ngẫu nhiên luôn dễ hơn mẫu cố định", "Không sai, trùm cuối được phép như vậy"], a: 0, e: "Luật công bằng tuyệt đối: luôn có ít nhất một lối thoát." },
      { q: "Số quái tăng theo cấp người chơi có hại gì?", o: ["Quái không bao giờ đủ đông cả lượt", "Người chơi bị phạt vì lên cấp nhanh", "Đồng hồ trở thành kẻ địch chính", "Không có hại, như vậy mới công bằng"], a: 1, e: "Quái nên tăng theo thời gian; tăng theo cấp làm người chơi giỏi bị phạt và mất cảm giác thành thần." },
      { q: "Nâng cấp “+50% sát thương” ai cũng chọn trước nên xử lý thế nào?", o: ["Tăng lên +100% cho rõ ràng hơn", "Cho mọi nâng cấp đều là +50%", "Giảm hoặc biến nó thành đánh đổi", "Giữ nguyên vì người chơi thích nó"], a: 2, e: "Một lựa chọn luôn đúng làm việc chọn thành thủ tục; giảm sức mạnh hoặc gắn cái giá." }
    ]
  };

  G.references = G.references || {};
  G.references.g31 = {
    play: ["Vampire Survivors (chỉ di chuyển, tiến hoá vũ khí, Thần Chết phút 30)", "Touhou Project (vùng trúng đòn hiện khi đi chậm, sượt đạn)", "DoDonPachi (mưa đạn kiểu Cave, chuỗi điểm)", "Ikaruga (đổi màu hấp thụ đạn)", "Enter the Gungeon (bắn hai cần, lăn né, đạn chậm dễ đọc)", "Brotato (sinh tồn đông quái theo đợt, có cửa hàng)"],
    read: ["Game Feel – Steve Swink (cảm giác điều khiển và phản hồi)", "Juice It or Lose It – Martin Jonasson, Petri Purho (hiệu ứng làm game “đã”)", "The Art of Screenshake – Jan Willem Nijman (kinh nghiệm làm game bắn)", "Kênh Game Maker's Toolkit – Mark Brown"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      lavie95: { t: "Perceptual load as a necessary condition for selective attention (Journal of Experimental Psychology: Human Perception and Performance)", by: "Nilli Lavie", y: 1995 }
    });
    I.g31 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.lavie95, S.flow, S.nearMiss, S.sdtGames, S.ferster, S.swink, S.juice, S.screenshake].filter(Boolean),
      note: "Kích thước hình, vùng trúng đòn, số quái, máu và sức sát thương trong ví dụ là số minh hoạ (đã tính lại), không phải số của một game cụ thể."
    };
  }
})();
