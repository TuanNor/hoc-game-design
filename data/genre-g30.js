// Bài thể loại g30: 4X và đại chiến lược.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g30")) return;

  G.genres.push({
    id: "g30", lane: "genre", tier: 3, time: "50 phút",
    title: "4X và đại chiến lược",
    summary: "Dựng cả một đế chế qua hàng trăm lượt hay hàng trăm năm. Bài này đi sâu hơn bài “Chiến thuật và quản lý”: bốn chữ X, cây công nghệ, quả cầu tuyết và cuối trận nhàm chán, đối thủ máy, đại chiến lược với bản đồ tô màu và lịch sử tự sinh, cùng các điều kiện thắng.",
    goals: [
      "Phân biệt các ngách 4X và đại chiến lược và thứ người chơi theo đuổi ở mỗi ngách",
      "Thiết kế cây công nghệ có lựa chọn thật, không chỉ một đường thẳng",
      "Nhận ra hiệu ứng quả cầu tuyết và cuối trận nhàm, và có ít nhất ba cách chữa",
      "Đặt điều kiện thắng và đối thủ máy cho một game dài nhiều giờ"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p><b>4X</b> là viết tắt của bốn việc người chơi làm: <b>eXplore</b> (khám phá bản đồ), <b>eXpand</b> (mở rộng, lập thành mới), <b>eXploit</b> (khai thác tài nguyên) và <b>eXterminate</b> (tiêu diệt đối thủ). Tên này do Alan Emrich đặt năm 1993 khi viết về Master of Orion. <b>Đại chiến lược</b> (grand strategy) thường chơi một quốc gia có thật trên bản đồ lịch sử, không có điểm xuất phát giống nhau và nhiều khi không có điều kiện thắng rõ ràng. Phần nền về kinh tế, khắc chế, sương mù đã có ở bài “Chiến thuật và quản lý”.</p>
<table><tr><th>Ngách</th><th>Khác ở đâu</th><th>Game tiêu biểu</th></tr>
<tr><td>4X lịch sử theo lượt</td><td>Từ một thành tới cả nền văn minh, nhiều đường thắng</td><td>Civilization, Humankind, Old World</td></tr>
<tr><td>4X vũ trụ</td><td>Bản đồ là các hệ sao, chủng tộc khác hẳn nhau, tự thiết kế tàu</td><td>Master of Orion, Endless Space 2</td></tr>
<tr><td>4X giả tưởng</td><td>Anh hùng, phép thuật, trận đánh chiến thuật trên bàn cờ riêng</td><td>Age of Wonders 4, Endless Legend</td></tr>
<tr><td>4X thời gian thực</td><td>Không theo lượt, đế chế lớn nhưng nhịp liên tục</td><td>Sins of a Solar Empire</td></tr>
<tr><td>4X gọn (ván ngắn)</td><td>Bản đồ nhỏ, ván 20–60 phút, ít hệ thống</td><td>The Battle of Polytopia</td></tr>
<tr><td>Đại chiến lược quốc gia</td><td>Nước có thật, dòng thời gian lịch sử, ngoại giao và kinh tế dày</td><td>Europa Universalis IV, Victoria 3</td></tr>
<tr><td>Đại chiến lược nhân vật</td><td>Chơi một dòng họ; nhân vật chết thì chơi tiếp người thừa kế</td><td>Crusader Kings III</td></tr>
<tr><td>Đại chiến lược chiến tranh</td><td>Một cuộc chiến lớn, mặt trận, hậu cần, sản xuất</td><td>Hearts of Iron IV</td></tr>
<tr><td>Lai 4X và đại chiến lược</td><td>Bắt đầu như 4X, giữa ván chuyển thành quản lý đế chế và ngoại giao</td><td>Stellaris</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<p>Mỗi lượt: <b>xem tình hình → chọn việc (xây, nghiên cứu, di chuyển, ngoại giao) → kết thúc lượt → mọi đồng hồ chạy thêm một nấc</b>. Cái hay nằm ở chỗ nhiều đồng hồ chạy song song: thành sắp xây xong, công nghệ sắp nghiên cứu xong, đội quân sắp tới nơi. Lúc nào cũng có một việc “chỉ còn một lượt nữa”. Ván dài nhiều giờ chia thành ba giai đoạn: <b>đầu</b> (khám phá, giành đất), <b>giữa</b> (va chạm, chọn hướng), <b>cuối</b> (chạy về đích).</p>

<h3>Năm luật làm nên thể loại</h3>
<p><b>1. Cây công nghệ phải có lựa chọn thật.</b> Cây là danh sách công nghệ có điều kiện trước sau. Nếu ai cũng đi một đường, đó chỉ là thanh tiến độ. Cây hay khi mỗi nhánh mở một cách chơi (quân sự, thương mại, văn hoá) và không đủ thời gian mở hết. Civilization VI thêm cách “thúc” công nghệ: làm một việc liên quan trên bản đồ (ví dụ lập thành ven biển) thì công nghệ đó rẻ đi nhiều, nối cây với việc đang làm.</p>
<p><b>2. Quả cầu tuyết là bản chất, phải có cách hãm.</b> Thêm thành thì thêm tài nguyên, thêm tài nguyên thì thêm thành: lợi thế tự nhân lên. Người dẫn đầu ở lượt 80 thường thắng ở lượt 200. Cách hãm hay gặp: chi phí tăng theo số thành, công nghệ rẻ hơn khi nước khác đã có, liên minh của máy chống kẻ mạnh nhất, biến cố cuối game.</p>
<p><b>3. Cuối trận không được thành việc nhà.</b> Đế chế lớn thì mỗi lượt phải quyết hàng chục việc nhỏ. Người chơi biết mình thắng từ lâu nhưng vẫn phải bấm thêm 100 lượt. Cách chữa: cho quản lý tự động (thống đốc, gộp vùng), giảm số việc nhỏ, đặt mục tiêu mới giữa ván, và cho kết thúc sớm khi kết quả đã rõ.</p>
<p><b>4. Nhiều đường thắng, lộ ra từ sớm.</b> Chinh phục, khoa học, văn hoá, ngoại giao… Mỗi đường cần thấy được tiến độ của mình và của đối thủ, để có thể chặn. Đường thắng bí mật làm người chơi thua mà không biết vì sao.</p>
<p><b>5. Đối thủ máy phải đáng tin, không cần giỏi nhất.</b> Máy chơi 4X giỏi như người là rất khó, nên game thường cho máy thêm tài nguyên ở mức khó cao. Quan trọng hơn: máy có tính cách (hiếu chiến, thích buôn bán) và phản ứng giải thích được. Civilization VI cho mỗi lãnh đạo một “mong muốn” công khai, làm họ ghét mình vì lý do người chơi hiểu được.</p>

<h3>Đại chiến lược: tô màu bản đồ và lịch sử tự sinh</h3>
<ul>
<li><b>Tô màu bản đồ</b> (map painting): nhìn màu nước mình lan ra trên bản đồ là phần thưởng chính. Bản đồ phải đẹp và dễ đọc ở mọi mức phóng to.</li>
<li><b>Không có đích bắt buộc:</b> Europa Universalis IV chạy từ năm 1444 tới 1821; người chơi tự đặt mục tiêu (thống nhất một vùng, cứu một nước nhỏ). Game phải gợi mục tiêu (nhiệm vụ quốc gia) mà không ép.</li>
<li><b>Lịch sử tự sinh:</b> Crusader Kings III cho mỗi nhân vật tính cách, tham vọng, quan hệ. Hôn nhân, phản bội, chia đất cho con tạo ra câu chuyện không ai viết trước. Luật chia đất cho nhiều con làm vương quốc vỡ ra, một hãm quả cầu tuyết rất hợp chủ đề.</li>
<li><b>Hệ thống chồng lên nhau:</b> kinh tế, dân, tôn giáo, ngoại giao. Người mới ngợp; cần hướng dẫn theo lớp và gợi ý “việc nên làm tiếp”.</li>
</ul>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Cây công nghệ một đường: mọi ván nghiên cứu giống nhau.</li>
<li>Người dẫn đầu ở 1/3 ván chắc chắn thắng, 2/3 còn lại chỉ là thủ tục.</li>
<li>Lượt 200 mất 10 phút vì 40 thành, mỗi thành một hàng chờ xây.</li>
<li>Đối thủ máy tuyên chiến không lý do, làm hoà rồi tuyên chiến lại.</li>
<li>Điều kiện thắng của máy không hiện ra, người chơi thua bất ngờ.</li>
</ul>

<div class="deep">
<h3>Vì sao “thêm một lượt nữa”: góc nhìn tâm lý</h3>
<p><b>Nhiều việc dở dang so le.</b> Hiệu ứng Zeigarnik (1927): việc chưa xong được nhớ rõ hơn. 4X đặt các đồng hồ hoàn thành ở những lượt khác nhau, nên lúc nào cũng có một việc sắp xong. Xong việc này thì việc khác đã gần đích.</p>
<p><b>Thương thứ mình dựng.</b> Hiệu ứng IKEA (Norton, Mochon và Ariely, 2012): người ta quý hơn những thứ tự tay làm ra. Đế chế xây qua 10 giờ là của riêng người chơi, nên họ chơi tiếp cả khi đã thắng chắc, và đau khi mất một thành.</p>
<p><b>Tự chọn và thấy mình giỏi.</b> Thuyết tự quyết (Ryan, Rigby và Przybylski, 2006): cảm giác tự chọn và cảm giác giỏi là hai nhu cầu cốt lõi. 4X cho rất nhiều quyền tự chọn; điều kiện là mỗi quyết định phải có hậu quả nhìn thấy được.</p>
<p><b>Chìm vào câu chuyện.</b> Green và Brock (2000) gọi trạng thái bị cuốn vào một câu chuyện là “được chở đi” (transportation). Lịch sử tự sinh của đại chiến lược làm điều này với câu chuyện do chính người chơi tạo ra, nên người ta viết lại ván chơi thành truyện dài trên mạng.</p>
<div class="case"><b>Mổ xẻ: Civilization (Sid Meier, từ 1991)</b><p>Bắt đầu với một nhóm người lập thành trên bản đồ bị che. Mỗi lượt có nhiều đồng hồ chạy so le: thành xây công trình, nghiên cứu công nghệ, dân số tăng, quân di chuyển. Vì chúng không xong cùng lúc nên luôn có lý do bấm thêm một lượt. Cây công nghệ dài từ đồ đá tới tàu vũ trụ, cho cảm giác cả lịch sử loài người đi qua tay mình. Nhiều đường thắng (chinh phục, khoa học, văn hoá, và tuỳ phiên bản là tôn giáo, ngoại giao) để người chơi không giỏi đánh vẫn thắng được. Ở mức khó cao, máy được cộng thêm tài nguyên thay vì chơi thông minh hơn. Điểm yếu lâu năm của dòng game là cuối ván: đế chế lớn, nhiều việc nhỏ, thắng đã rõ mà vẫn còn hàng chục lượt. <b>Bài học nghề:</b> đồng hồ so le tạo ra “thêm một lượt”, nhiều đường thắng mở rộng người chơi, còn cuối ván phải được thiết kế riêng chứ không để nó tự chạy.</p></div>
<h3>Đánh đổi</h3>
<ul>
<li><b>Sâu và dễ vào:</b> mỗi hệ thống mới thêm chiều sâu và thêm người bỏ cuộc ở giờ đầu.</li>
<li><b>Thưởng người giỏi và giữ ván căng:</b> hãm quả cầu tuyết quá mạnh thì người giỏi thấy bị phạt vì chơi giỏi.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: làm khung của một 4X</h3>
<ol>
<li><b>Chốt chủ đề và cảm giác</b> trong một câu, và độ dài ván mục tiêu (số lượt, số giờ).</li>
<li><b>Vẽ ba giai đoạn</b> của ván: lượt nào hết đất trống, lượt nào va chạm, lượt nào bắt đầu chạy về đích.</li>
<li><b>Lập bảng cây công nghệ:</b> tầng, giá, nhánh, mỗi nhánh mở cách chơi gì.</li>
<li><b>Tính quả cầu tuyết:</b> người nhiều thành gấp đôi thì nhanh gấp mấy lần; cách hãm kéo khoảng cách lại bao nhiêu.</li>
<li><b>Đếm số quyết định mỗi lượt</b> ở lượt 1, 50, 150 và đặt trần.</li>
<li><b>Thử ván tự động</b> giữa các máy để xem đường thắng nào áp đảo, rồi thử với người thật và ghi lượt họ bỏ ván.</li>
</ol>
<h3>Ví dụ làm mẫu: “Nghìn Đảo Triều Cường” (game giả định)</h3>
<p>4X theo lượt trên một quần đảo; ván mục tiêu 180 lượt. Mỗi đảo đã chiếm cho 6 điểm nghiên cứu mỗi lượt. Công nghệ tầng t giá 40 × 2<sup>t−1</sup>: tầng 1 là 40, tầng 4 là 320, tầng 6 là 1.280.</p>
<table><tr><th>Người chơi</th><th>Số đảo</th><th>Nghiên cứu/lượt</th><th>Công nghệ tầng 4 (320)</th></tr>
<tr><td>A</td><td>6</td><td>36</td><td>9 lượt (320 ÷ 36 ≈ 8,9)</td></tr>
<tr><td>B, không hãm</td><td>3</td><td>18</td><td>18 lượt (320 ÷ 18 ≈ 17,8)</td></tr>
<tr><td>B, có hãm</td><td>3</td><td>18</td><td>13 lượt (224 ÷ 18 ≈ 12,4)</td></tr></table>
<p><b>Hãm:</b> công nghệ rẻ đi 10% cho mỗi nước đã biết nó, tối đa 30%; 3 nước đã biết thì 320 × 0,7 = 224. Khoảng cách giảm từ gấp 2 lần xuống khoảng 1,4 lần: người giỏi vẫn dẫn, người sau vẫn còn hy vọng. <b>Cuối ván:</b> lượt 1 có khoảng 2 quyết định, lượt 150 với 14 đảo có khoảng 20. Gộp mỗi 4 đảo gần nhau thành một vùng có chung hàng chờ xây, 14 đảo còn 4 vùng. <b>Đường thắng:</b> chinh phục (giữ 60% số thủ phủ), thương mại (tổng 5.000 vàng từ tuyến buôn) và hải đồ (vẽ hết bản đồ, xây Ngọn Hải Đăng Lớn); thanh tiến độ của mọi nước hiện công khai. <b>Biến cố cuối game:</b> lượt 120 có “mùa bão lớn” nhấn chìm bến cảng ven biển, buộc cả kẻ dẫn đầu phải xoay xở.</p>
<h3>Câu hỏi hay gặp trong buổi duyệt thiết kế</h3>
<ul>
<li>Ở lượt nào người chơi biết mình thắng, và còn bao nhiêu lượt sau đó?</li>
<li>Lượt cuối mất bao lâu để bấm xong?</li>
<li>Có nhánh công nghệ nào mà không ai chọn không?</li>
<li>Khi máy tuyên chiến, người chơi có hiểu vì sao không?</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có độ dài ván mục tiêu và ba giai đoạn rõ ràng</li><li>Mỗi nhánh công nghệ mở một cách chơi, không mở hết được trong một ván</li><li>Có ít nhất ba cách hãm quả cầu tuyết và đã tính khoảng cách</li><li>Số quyết định mỗi lượt có trần, có quản lý tự động</li><li>Mọi đường thắng có tiến độ công khai</li><li>Máy có tính cách và lý do giải thích được</li><li>Ghi lượt người chơi bỏ ván trong mỗi buổi thử</li></ul>
</div>`,
    takeaways: [
      "4X là khám phá, mở rộng, khai thác, tiêu diệt; đại chiến lược thêm bản đồ lịch sử và câu chuyện tự sinh",
      "Đồng hồ chạy so le tạo ra “thêm một lượt”; cây công nghệ phải có lựa chọn thật",
      "Quả cầu tuyết là bản chất của thể loại: phải tính và hãm, và thiết kế riêng cho cuối ván",
      "Nhiều đường thắng công khai; máy cần tính cách đáng tin hơn là chơi giỏi nhất"
    ],
    exercise: "Thiết kế khung một 4X: chủ đề, độ dài ván và ba giai đoạn, cây công nghệ 3 nhánh với giá theo tầng, bảng tính quả cầu tuyết có và không có hãm, cách chữa cuối ván và 3 đường thắng.",
    quiz: [
      { q: "Bốn chữ X trong 4X là gì?", o: ["Khám phá, mở rộng, khai thác, tiêu diệt", "Khám phá, xây dựng, buôn bán, ngoại giao", "Mở rộng, nghiên cứu, chiến tranh, hoà bình", "Khai thác, sản xuất, phòng thủ, tấn công"], a: 0, e: "eXplore, eXpand, eXploit, eXterminate, tên do Alan Emrich đặt năm 1993." },
      { q: "Công nghệ giá 500, rẻ đi 10% cho mỗi nước đã biết, tối đa 30%. 4 nước đã biết thì giá bao nhiêu?", o: ["300", "450", "350", "200"], a: 2, e: "4 nước là 40% nhưng tối đa 30%: 500 × 0,7 = 350." },
      { q: "Vì sao 4X tạo cảm giác “thêm một lượt nữa”?", o: ["Vì mỗi lượt rất ngắn và dễ bấm", "Vì máy luôn tấn công ở lượt sau", "Vì game không có nút lưu giữa ván", "Vì các đồng hồ xong ở lượt so le"], a: 3, e: "Xây, nghiên cứu, dân số, quân xong ở các lượt khác nhau nên luôn có việc sắp xong (Zeigarnik)." },
      { q: "Cách nào KHÔNG chữa được cuối ván nhàm chán?", o: ["Cho quản lý tự động như thống đốc", "Thêm hàng chờ cho từng công trình", "Đặt biến cố lớn ở cuối ván", "Cho kết thúc sớm khi đã rõ kết quả"], a: 1, e: "Thêm hàng chờ làm tăng số việc nhỏ mỗi lượt, đúng thứ gây nhàm." },
      { q: "Civilization VI làm máy dễ hiểu hơn bằng cách nào?", o: ["Cho máy chơi giỏi như người thật", "Cho mỗi lãnh đạo mong muốn công khai", "Cấm máy được tuyên chiến một cách bất ngờ", "Cho máy luôn yếu hơn người chơi"], a: 1, e: "Mỗi lãnh đạo có “mong muốn” công khai nên người chơi hiểu vì sao bị ghét hay bị tuyên chiến." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g30 = {
    ex: { title: "Khung “Nghìn Đảo Triều Cường” trên một trang", html: `
<p><b>Chủ đề:</b> quần đảo, triều lên xuống đổi bản đồ. <b>Ván:</b> 180 lượt; đầu (1–50) chiếm đảo, giữa (50–120) va chạm trên biển, cuối (120–180) chạy về đích.</p>
<p><b>Cây công nghệ:</b> 3 nhánh (Hải quân, Buôn bán, Hải đồ), 6 tầng, giá 40 × 2<sup>t−1</sup>. Mỗi đảo 6 nghiên cứu mỗi lượt.</p>
<p><b>Quả cầu tuyết:</b> A 6 đảo mở tầng 4 trong 9 lượt; B 3 đảo mất 18 lượt; có hãm (−10% mỗi nước đã biết, tối đa 30%) còn 13 lượt.</p>
<ul><li>Cuối ván: gộp 4 đảo gần nhau thành một vùng chung hàng chờ; 14 đảo còn 4 vùng</li>
<li>Đường thắng: chinh phục 60% thủ phủ · thương mại 5.000 vàng · hải đồ và Ngọn Hải Đăng Lớn; tiến độ công khai</li>
<li>Biến cố: lượt 120 mùa bão lớn nhấn chìm bến cảng ven biển</li></ul>` },
    steps: [
      "Viết chủ đề, độ dài ván và mốc của ba giai đoạn",
      "Lập cây công nghệ 3 nhánh, giá theo tầng, mỗi nhánh mở cách chơi gì",
      "Tính quả cầu tuyết giữa người nhiều đất và ít đất, có và không có hãm",
      "Đếm số quyết định mỗi lượt cuối ván và cách giảm",
      "Viết 3 đường thắng và cách hiện tiến độ"
    ],
    fields: [
      ["Chủ đề, độ dài ván, ba giai đoạn", "Ví dụ: quần đảo; 180 lượt; đầu 1–50, giữa 50–120, cuối 120–180", 3],
      ["Cây công nghệ (nhánh · tầng · giá)", "Ví dụ: Hải quân, Buôn bán, Hải đồ; 6 tầng; giá 40 × 2^(t−1)", 4],
      ["Bảng quả cầu tuyết và cách hãm", "Ví dụ: 6 đảo 9 lượt, 3 đảo 18 lượt, có hãm 13 lượt", 4],
      ["Cuối ván và đường thắng", "Cách giảm việc nhỏ, biến cố cuối game, 3 đường thắng công khai", 4]
    ],
    check: [
      "Có độ dài ván và ba giai đoạn",
      "Mỗi nhánh công nghệ mở một cách chơi",
      "Có bảng tính quả cầu tuyết và cách hãm",
      "Có cách giảm số quyết định cuối ván",
      "Ít nhất 3 đường thắng có tiến độ công khai"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g30 = {
    ctx: "Bản nháp một 4X: cây công nghệ là một đường thẳng 40 công nghệ. Ván dài 300 lượt. Người có nhiều thành gấp đôi thì nghiên cứu nhanh gấp đôi và không có cách hãm nào. Lượt 250 người chơi thường có 35 thành, mỗi thành một hàng chờ xây riêng. Chỉ có một đường thắng là chiếm hết thủ đô. Máy ở mức khó nhất được cộng 200% tài nguyên và tuyên chiến ngẫu nhiên.",
    qs: [
      { q: "Cây công nghệ một đường thẳng có vấn đề gì?", o: ["Quá khó cho người mới bắt đầu chơi", "Không lựa chọn, ván nào cũng như nhau", "Nghiên cứu quá nhanh so với độ dài ván", "Máy không biết đi theo cây công nghệ"], a: 1, e: "Cây chỉ là thanh tiến độ khi ai cũng đi một đường; cần nhánh mở các cách chơi khác nhau." },
      { q: "Không có cách hãm, người dẫn đầu ở lượt 100 thì sao?", o: ["Phải chơi lại từ đầu để công bằng", "Bị máy liên minh đánh ngay lập tức", "Thường thua vì máy được cộng tài nguyên", "Gần như chắc thắng, phần sau là thủ tục"], a: 3, e: "Lợi thế tự nhân lên; 200 lượt còn lại thành thủ tục nếu không có cách hãm." },
      { q: "35 thành, mỗi thành một hàng chờ ở lượt 250 dẫn tới đâu?", o: ["Lượt rất lâu, cuối ván thành việc nhà", "Người chơi có nhiều lựa chọn thú vị hơn", "Máy chạy chậm hơn nên dễ thắng hơn", "Không ảnh hưởng gì tới trải nghiệm"], a: 0, e: "Hàng chục quyết định nhỏ mỗi lượt khi thắng đã rõ; cần gộp vùng, thống đốc, giảm việc nhỏ." },
      { q: "Nên thêm gì cho “chỉ có một đường thắng là chiếm hết thủ đô”?", o: ["Tăng số thủ đô phải chiếm cho khó hơn", "Bỏ hẳn điều kiện thắng cho tự do hơn", "Thêm đường thắng, tiến độ công khai", "Cho máy chiếm thủ đô nhanh hơn người"], a: 2, e: "Nhiều đường thắng mở rộng lối chơi; tiến độ công khai để người chơi chặn được." },
      { q: "Máy cộng 200% tài nguyên nghĩa là nó có bao nhiêu lần tài nguyên của người chơi cùng điều kiện?", o: ["Gấp 2 lần", "Gấp 3 lần", "Gấp 1,2 lần", "Gấp 4 lần"], a: 1, e: "Cộng 200% là 100% + 200% = 300%, gấp 3 lần. Mức này dễ làm người chơi thấy máy gian." },
      { q: "Máy tuyên chiến ngẫu nhiên nên đổi thế nào?", o: ["Cấm máy tuyên chiến trong cả ván", "Cho máy tuyên chiến nhiều hơn nữa", "Giữ nguyên vì chiến tranh là tự nhiên", "Cho máy tính cách và lý do rõ ràng"], a: 3, e: "Máy đáng tin cần tính cách và lý do người chơi hiểu được, như mong muốn công khai của mỗi lãnh đạo." }
    ]
  };

  G.references = G.references || {};
  G.references.g30 = {
    play: ["Civilization VI (đồng hồ so le, thúc công nghệ, mong muốn của lãnh đạo)", "Crusader Kings III (dòng họ, lịch sử tự sinh, chia đất cho con)", "Europa Universalis IV (tô màu bản đồ, tự đặt mục tiêu)", "Stellaris (từ 4X sang quản lý đế chế, biến cố cuối game)", "Old World (giới hạn số lệnh mỗi lượt)", "The Battle of Polytopia (4X gọn, ván ngắn)"],
    read: ["Sid Meier's Memoir!: A Life in Computer Games – Sid Meier", "Designing Games – Tynan Sylvester (quyết định, chiều sâu, câu chuyện tự sinh)", "Characteristics of Games – Elias, Garfield, Gutschera (quả cầu tuyết, phản hồi, người dẫn đầu)", "Game AI Pro – Steve Rabin (biên tập), các chương về AI chiến lược"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      emrich93: { t: "MicroProse' Strategic Space Opera is Rated XXXX (Computer Gaming World)", by: "Alan Emrich", y: 1993 },
      meierMemoir: { t: "Sid Meier's Memoir!: A Life in Computer Games (sách)", by: "Sid Meier, Jennifer Lee Noonan", y: 2020 }
    });
    I.g30 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.emrich93, S.meierMemoir, S.zeigarnik, S.ikea, S.sdtGames, S.greenBrock, S.sylvester, S.coc, S.gameAIPro].filter(Boolean),
      note: "Giá công nghệ, số đảo, mức hãm và số lượt trong ví dụ là số minh hoạ (đã tính lại). Chi tiết luật của từng phiên bản Civilization có thể khác nhau."
    };
  }
})();
