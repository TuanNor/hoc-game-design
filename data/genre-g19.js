// Bài thể loại g19: Mô phỏng quản lý (tycoon, xây thành phố, colony sim, factory).
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g19")) return;

  G.genres.push({
    id: "g19", lane: "genre", tier: 3, time: "50 phút",
    title: "Mô phỏng quản lý: tycoon, xây thành phố, colony sim, factory",
    summary: "Đối thủ của người chơi không phải một phe khác mà là chính cái hệ thống đang chạy. Bài này mổ xẻ chuỗi sản xuất, nút thắt cổ chai, bảng phản hồi, câu chuyện tự sinh ra từ mô phỏng và bài toán khi cơ ngơi phình to.",
    goals: [
      "Phân biệt các ngách tycoon, xây thành phố, colony sim, factory và logistics theo vòng lặp",
      "Tính tỉ lệ máy trong một chuỗi sản xuất và tìm ra nút thắt cổ chai",
      "Thiết kế phản hồi ba tầng để người chơi trả lời được “hỏng ở đâu, vì sao”",
      "Lên kế hoạch các nấc phóng to để giữa và cuối game vẫn có vấn đề mới để giải"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p>Game mô phỏng quản lý (management sim) cho người chơi dựng và vận hành một cỗ máy: công viên, thành phố, thuộc địa, nhà máy. Khác với game chiến thuật ở bài “Chiến thuật và quản lý (strategy)”, ở đây thường <b>không có đối thủ ngang hàng</b>: thứ người chơi đấu lại là sự thiếu hụt, độ trễ và chính những gì họ đã xây sai.</p>
<table><tr><th>Ngách</th><th>Điều khác về bản chất</th><th>Game tham khảo</th></tr>
<tr><td>Tycoon kinh doanh</td><td>Phục vụ khách mô phỏng có nhu cầu (đói, chán, mệt); tiền là thước đo chính</td><td>RollerCoaster Tycoon, Two Point Hospital</td></tr>
<tr><td>Xây thành phố</td><td>Điều khiển gián tiếp: người chơi khoanh vùng, dân tự quyết định đến ở hay bỏ đi</td><td>SimCity, Cities: Skylines</td></tr>
<tr><td>Xây thành phố sinh tồn</td><td>Thiếu hụt có thể giết dân; mỗi quyết định là chọn ai chịu thiệt</td><td>Frostpunk, Banished</td></tr>
<tr><td>Colony sim</td><td>Từng người có tên, tính cách, nhu cầu; câu chuyện tự sinh ra từ va chạm giữa họ</td><td>RimWorld, Dwarf Fortress</td></tr>
<tr><td>Factory / tự động hoá</td><td>Làm tay trước, rồi xây máy làm thay; trò chơi là tỉ lệ và lưu lượng</td><td>Factorio, Satisfactory, Shapez</td></tr>
<tr><td>Logistics / giao thông</td><td>Thiết kế mạng lưới nối điểm cung với điểm cầu</td><td>OpenTTD, Mini Metro</td></tr>
<tr><td>Căn cứ theo luật vật lý</td><td>Khí, nhiệt, nước chảy theo luật riêng; nút thắt là môi trường</td><td>Oxygen Not Included</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<ol>
<li><b>Quan sát:</b> nhìn cỗ máy chạy, thấy chỗ ứ, chỗ thiếu.</li>
<li><b>Chẩn đoán:</b> tìm nguyên nhân, không chỉ triệu chứng (khách bỏ về vì xếp hàng lâu, xếp hàng lâu vì thiếu một trò chơi).</li>
<li><b>Sửa hoặc mở rộng:</b> xây thêm, xếp lại, đổi luật.</li>
<li><b>Chờ hệ thống chạy:</b> vài giây tới vài phút trong game.</li>
<li><b>Thu hoạch:</b> tiền, dân, nghiên cứu, mở khoá thứ mới, rồi phóng to và quay lại bước 1.</li>
</ol>
<p>Niềm vui chính là khoảnh khắc <b>“à, ra là tại cái này”</b> rồi nhìn cả hệ thống chạy mượt hơn nhờ một quyết định của mình.</p>

<h3>Luật 1: chuỗi sản xuất có tỉ lệ</h3>
<p>Mỗi chuỗi là các bước nối nhau, mỗi bước có tốc độ riêng. Ví dụ minh hoạ: máy đào cho 1 quặng mỗi 2 giây (0,5/giây); lò nung biến 1 quặng thành 1 thanh sắt mất 4 giây (0,25/giây); máy dập cần 2 thanh cho 1 bánh răng mỗi giây (cần 2 thanh/giây).</p>
<table><tr><th>Bước</th><th>Tốc độ một máy</th><th>Cần cho 1 máy dập</th><th>Số máy</th></tr>
<tr><td>Máy đào</td><td>0,5 quặng/giây</td><td>2 quặng/giây</td><td>4</td></tr>
<tr><td>Lò nung</td><td>0,25 thanh/giây</td><td>2 thanh/giây</td><td>8</td></tr>
<tr><td>Máy dập</td><td>1 bánh răng/giây</td><td>–</td><td>1</td></tr></table>
<p>Tỉ lệ 4 : 8 : 1 là một <b>câu đố có đáp án</b>. Người chơi tự tính ra nó thì thấy mình thông minh. Vì vậy con số nên tròn, dễ chia, và được hiện rõ trong bảng thông tin của máy.</p>

<h3>Luật 2: nút thắt cổ chai phải nhìn thấy được</h3>
<p>Cả chuỗi chỉ chạy nhanh bằng <b>bước chậm nhất</b> (bottleneck, nút thắt cổ chai). Ý này có từ quản trị sản xuất: Goldratt (The Goal, 1984) gọi là thuyết ràng buộc. Nâng cấp bước khác là phí công. Muốn người chơi tìm được nút thắt, game phải cho thấy: hàng chất đống <b>trước</b> nút thắt, máy đứng chơi <b>sau</b> nút thắt, kèm biểu tượng “thiếu đầu vào” hoặc “đầy đầu ra” trên từng máy.</p>

<h3>Luật 3: bảng phản hồi ba tầng</h3>
<ul>
<li><b>Tầng tại chỗ:</b> biểu tượng trên đầu người hay máy (mặt cau có, tia sét đỏ báo mất điện).</li>
<li><b>Tầng bản đồ:</b> lớp phủ (overlay) tô màu cả thành phố theo ô nhiễm, giao thông, độ phủ dịch vụ.</li>
<li><b>Tầng thời gian:</b> biểu đồ thu chi, dân số, lưu lượng theo phút hay theo năm.</li>
</ul>
<p>Mỗi vấn đề phải trả lời được hai câu: <b>hỏng ở đâu</b> và <b>vì sao</b>. Một con số tổng “hạnh phúc 62%” không nói gì; “62%: thiếu trường học ở khu Đông” mới là phản hồi.</p>

<h3>Luật 4: điều khiển gián tiếp và độ trễ</h3>
<p>Người chơi city builder không ra lệnh cho từng người dân; họ đặt điều kiện rồi chờ. Độ trễ giữa hành động và kết quả phải <b>đủ ngắn để học</b>: nếu xây trường xong 10 phút sau mới thấy tác dụng, người chơi không nối được nguyên nhân với kết quả. Cách chữa: hiện trước vùng ảnh hưởng khi đặt công trình, hoặc cho tua nhanh thời gian.</p>

<h3>Luật 5: phóng to phải đổi bài toán</h3>
<p>Khi cơ ngơi lớn gấp mười, vấn đề cũ phải nhường chỗ cho vấn đề mới, nếu không game “đã giải xong” và người chơi bỏ đi. Factory đi từ làm tay → băng chuyền → tàu hoả → robot; city builder đi từ nhà ở → giao thông → ô nhiễm → ngân sách. Mỗi nấc nên mở một công cụ mới <b>và</b> một ràng buộc mới.</p>

<h3>Colony sim: câu chuyện tự sinh ra</h3>
<p>Colony sim cho mỗi người một bộ nhu cầu (ăn, ngủ, vui), vài nét tính cách và quan hệ với người khác. Một “người dẫn truyện” (storyteller) điều phối sự kiện: đột kích, dịch bệnh, người lạ xin vào. RimWorld cho chọn người dẫn truyện có nhịp khác nhau, từ đều đặn tới hoàn toàn ngẫu nhiên. Câu chuyện không được viết sẵn: nó là chuỗi nguyên nhân mà người chơi tự kể lại (“anh thợ mộc nghiện rượu đốt kho vì vừa mất vợ”). Muốn thế, mỗi sự kiện phải để lại <b>dấu vết đọc được</b>: nhật ký, tâm trạng có ghi lý do.</p>

<div class="case"><b>Mổ xẻ: Factorio (Wube Software, bản 1.0 năm 2020)</b><p>Người chơi rơi xuống một hành tinh, đào quặng bằng tay, rồi xây máy đào, băng chuyền, cánh tay gắp để máy làm thay. Nghiên cứu cần các gói khoa học mà chính nhà máy phải sản xuất, nên mỗi gói mới vừa là cửa mở công nghệ vừa là bài kiểm tra nhà máy. Khói ô nhiễm lan ra kéo sinh vật bản địa tới tấn công: cái giá của việc phóng to hiện ra ngay trên bản đồ. Mục tiêu cuối là phóng tên lửa. <b>Bài học nghề:</b> thanh tiến độ được làm từ chính vòng lặp chơi, và mỗi nấc lớn hơn tự sinh ra áp lực mới.</p></div>

<div class="deep">
<h3>Vì sao người ta mê ngồi sửa một cỗ máy: góc nhìn tâm lý</h3>
<p><b>Cảm giác làm chủ.</b> Thuyết tự quyết (Ryan, Rigby, Przybylski, 2006) coi năng lực (competence) là một nhu cầu gốc. Mô phỏng quản lý cho thấy năng lực rất rõ: con số lưu lượng tăng, hàng đợi biến mất.</p>
<p><b>Yêu thứ mình tự xây.</b> Hiệu ứng IKEA (Norton, Mochon, Ariely, 2012): người ta đánh giá cao hơn thứ chính tay mình làm. Một thành phố xấu xí do mình quy hoạch vẫn đáng yêu hơn thành phố đẹp có sẵn.</p>
<p><b>Thấy câu chuyện trong chuyển động.</b> Heider và Simmel (1944) cho người xem một đoạn phim chỉ có hình tam giác và hình tròn di chuyển; gần như ai cũng kể lại thành chuyện có ý đồ và cảm xúc. Colony sim dựa vào đúng thiên hướng này: game chỉ cần đưa ra nguyên nhân đọc được, người chơi tự dựng thành chuyện.</p>
<p><b>Việc dở dang.</b> Hiệu ứng Zeigarnik: việc chưa xong bám lấy đầu óc. Cỗ máy luôn có một chỗ ứ tiếp theo, nên luôn có lý do “làm thêm một chút”. Càng gần mốc (tên lửa, dân số 100.000) người ta càng tăng tốc (hiệu ứng gần đích, Kivetz và cộng sự, 2006).</p>
<p><b>Nhập tâm.</b> Flow cần mục tiêu rõ và phản hồi tức thì (Csikszentmihalyi, 1990): đúng thứ bảng phản hồi ba tầng mang lại.</p>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình</h3>
<ol>
<li><b>Mô hình hoá trên bảng tính</b> (hoặc Machinations): mỗi bước có tốc độ, đầu vào, đầu ra. Tính tỉ lệ trước khi dựng gì trong engine.</li>
<li><b>Chọn nút thắt chủ ý</b> cho từng giai đoạn: người chơi nên vấp vào đâu ở phút 10, phút 60, giờ thứ 5.</li>
<li><b>Thiết kế phản hồi</b> cho từng nút thắt theo ba tầng.</li>
<li><b>Vẽ các nấc phóng to:</b> mỗi nấc ghi công cụ mới, ràng buộc mới, quy mô (số máy, số dân).</li>
<li><b>Thử và đo:</b> thời gian tới lúc người chơi tìm ra nút thắt đầu tiên, chỗ họ ngồi nhìn mà không làm gì, chỗ họ mở trang hướng dẫn trên mạng.</li>
</ol>
<h3>Ví dụ làm mẫu: game giả định “Lò Gốm Bến Sông”</h3>
<p>Người chơi dựng một làng gốm ven sông. Chuỗi: hố đất sét → bàn xoay (nặn phôi) → lò nung → quầy men → bến hàng. Số minh hoạ:</p>
<table><tr><th>Bước</th><th>Tốc độ một đơn vị</th><th>Bản nháp có</th><th>Lưu lượng bước</th></tr>
<tr><td>Hố đất sét</td><td>6 khối/phút</td><td>1</td><td>6/phút</td></tr>
<tr><td>Bàn xoay</td><td>2 phôi/phút</td><td>2</td><td>4/phút</td></tr>
<tr><td>Lò nung</td><td>mẻ 12 phôi, 10 phút = 1,2/phút</td><td>2</td><td>2,4/phút</td></tr>
<tr><td>Quầy men</td><td>4 bình/phút</td><td>1</td><td>4/phút</td></tr></table>
<p>Cả làng chỉ ra 2,4 bình/phút, bằng bước chậm nhất: <b>lò nung</b>. Phôi chờ nung chất lên 1,6 cái mỗi phút; game hiện số phôi chờ trên mái lò và cho thợ men ngồi quạt. Muốn đạt 6 bình/phút cần 1 hố, 3 bàn xoay, 5 lò, 2 quầy men (quầy dư 2/phút). Nấc phóng to thứ hai: ba làng cùng bán qua một bến, nút thắt chuyển sang ghe chở hàng và lịch nước lên xuống. Nấc ba: mùa lũ ngập hố đất, buộc người chơi trữ đất từ trước.</p>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Nút thắt vô hình: người chơi thấy tiền giảm mà không biết vì sao.</li>
<li>Tỉ lệ số lẻ khó chịu (7 : 13): người chơi phải tra mạng mới chơi được.</li>
<li>Giữa game hết vấn đề mới: chỉ còn xây thêm cái giống hệt.</li>
<li>Độ trễ quá dài giữa hành động và kết quả.</li>
<li>Colony sim tung sự kiện thảm hoạ liên tục không có khoảng nghỉ, người chơi thấy bị trêu chứ không thấy chuyện.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Bảng tính chuỗi sản xuất với tỉ lệ tròn</li><li>Mỗi giai đoạn có một nút thắt chủ ý</li><li>Mỗi vấn đề trả lời được “ở đâu, vì sao” trong 2 cú nhấp</li><li>Độ trễ hành động – kết quả đủ ngắn hoặc có xem trước</li><li>Ít nhất 3 nấc phóng to, mỗi nấc một ràng buộc mới</li><li>Sự kiện để lại dấu vết đọc được</li></ul>
</div>`,
    takeaways: [
      "Đối thủ là chính hệ thống: thiếu hụt, độ trễ và những gì người chơi xây sai",
      "Cả chuỗi chạy bằng bước chậm nhất; nút thắt phải nhìn thấy được",
      "Phản hồi ba tầng (tại chỗ, bản đồ, thời gian) trả lời “ở đâu, vì sao”",
      "Mỗi nấc phóng to mở công cụ mới và ràng buộc mới; colony sim cần nguyên nhân đọc được để sinh chuyện"
    ],
    exercise: "Thiết kế chuỗi sản xuất 4 bước cho một game quản lý của bạn: tốc độ từng bước, số máy ở bản nháp, lưu lượng và nút thắt, cách game cho thấy nút thắt, và 3 nấc phóng to.",
    quiz: [
      { q: "Điểm khác cốt lõi giữa mô phỏng quản lý và game chiến thuật (bài g3) là gì?", o: ["Mô phỏng quản lý luôn có đồ hoạ 3D hơn", "Đối thủ chính thường là chính hệ thống", "Mô phỏng quản lý không bao giờ có tiền", "Mô phỏng quản lý luôn chơi theo lượt"], a: 1, e: "Game chiến thuật đấu với phe khác; mô phỏng quản lý chủ yếu đấu với thiếu hụt, độ trễ và lỗi tự xây." },
      { q: "Máy đào 0,5 quặng/giây, lò nung 0,25 thanh/giây. Một máy đào nuôi đủ mấy lò?", o: ["1 lò nung", "4 lò nung", "2 lò nung", "8 lò nung"], a: 2, e: "0,5 ÷ 0,25 = 2. Một máy đào cấp đủ cho đúng 2 lò." },
      { q: "Chuỗi có 4 bước với lưu lượng 6, 4, 2,4 và 4 mỗi phút. Cả chuỗi ra bao nhiêu?", o: ["2,4 mỗi phút", "4 mỗi phút", "6 mỗi phút", "16,4 mỗi phút"], a: 0, e: "Cả chuỗi chỉ nhanh bằng bước chậm nhất: 2,4 mỗi phút." },
      { q: "Vì sao câu chuyện trong colony sim cần “dấu vết đọc được”?", o: ["Để game chạy nhanh hơn trên máy yếu", "Để thay hoàn toàn cho đoạn phim cắt cảnh", "Để người chơi bớt phải quản lý từng người", "Để người chơi tự ghép nên câu chuyện"], a: 3, e: "Câu chuyện không viết sẵn; người chơi dựng nó từ nguyên nhân thấy được như nhật ký, tâm trạng có lý do." },
      { q: "Giữa game người chơi chỉ còn xây thêm thứ giống hệt. Nên sửa gì?", o: ["Tăng giá mọi công trình lên gấp đôi", "Thêm nấc có công cụ, ràng buộc mới", "Thêm nhiều thông báo nhắc người chơi", "Giảm tốc độ mọi máy móc trong game"], a: 1, e: "Phóng to phải đổi bài toán: mỗi nấc mở một công cụ mới và một ràng buộc mới." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g19 = {
    ex: { title: "Chuỗi sản xuất “Lò Gốm Bến Sông” trên một trang", html: `
<p><b>Chuỗi:</b> hố đất sét (6/phút) → bàn xoay (2/phút) → lò nung (1,2/phút) → quầy men (4/phút).</p>
<p><b>Bản nháp:</b> 1 hố, 2 bàn, 2 lò, 1 quầy → 2,4 bình/phút; nút thắt là lò nung. <b>Đích:</b> 6 bình/phút cần 1 hố, 3 bàn, 5 lò, 2 quầy.</p>
<p><b>Cách cho thấy nút thắt:</b> số phôi chờ hiện trên mái lò; thợ men ngồi quạt khi hết bình; lớp phủ bản đồ tô đỏ lò quá tải.</p>
<ul><li>Nấc 1: một làng, nút thắt là lò</li><li>Nấc 2: ba làng chung một bến, nút thắt là ghe chở và lịch nước</li><li>Nấc 3: mùa lũ ngập hố đất, phải trữ đất trước</li></ul>` },
    steps: [
      "Viết chuỗi sản xuất 3–5 bước, mỗi bước có tốc độ một đơn vị",
      "Ghi số đơn vị ở bản nháp, tính lưu lượng từng bước và tìm nút thắt",
      "Tính số đơn vị cần cho một mức đích, dùng số tròn",
      "Mô tả cách game cho thấy nút thắt ở cả ba tầng phản hồi",
      "Vẽ 3 nấc phóng to, mỗi nấc một công cụ mới và một ràng buộc mới"
    ],
    fields: [
      ["Chuỗi sản xuất và tốc độ từng bước", "Ví dụ: hố đất 6/phút → bàn xoay 2/phút → lò 1,2/phút → quầy men 4/phút", 3],
      ["Bản nháp, lưu lượng và nút thắt; số đơn vị cho mức đích", "Ví dụ: 2 lò → 2,4/phút, nút thắt lò; đích 6/phút cần 5 lò", 4],
      ["Phản hồi ba tầng cho nút thắt", "Tại chỗ · bản đồ · biểu đồ thời gian", 3],
      ["3 nấc phóng to", "Mỗi nấc: quy mô, công cụ mới, ràng buộc mới", 4]
    ],
    check: [
      "Tỉ lệ dùng số tròn, người chơi tự tính được",
      "Lưu lượng cả chuỗi bằng bước chậm nhất",
      "Nút thắt hiện ra ở ít nhất hai tầng phản hồi",
      "Mỗi nấc phóng to đổi bài toán chứ không chỉ tăng số"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g19 = {
    ctx: "Bản nháp một game nhà máy: máy khoan cho 1 quặng mỗi 3 giây, lò luyện cần 7 giây cho một thanh, máy ráp cần 3 thanh mỗi 2 giây. Không có biểu tượng nào trên máy, chỉ có một con số tổng là tiền. Xây một trạm điện xong phải chờ 8 phút trong game mới thấy máy chạy nhanh lên. Sau giờ chơi thứ hai, người chơi chỉ còn việc xây thêm các dãy máy y hệt. Người thử nói: không biết vì sao tiền cứ giảm.",
    qs: [
      { q: "Một lò luyện mất 7 giây mỗi thanh. Máy ráp cần 1,5 thanh mỗi giây. Cần bao nhiêu lò?", o: ["Khoảng 7 lò luyện", "Khoảng 11 lò luyện", "Khoảng 3 lò luyện", "Khoảng 15 lò luyện"], a: 1, e: "Một lò ra 1/7 ≈ 0,143 thanh/giây; 1,5 ÷ 0,143 = 10,5, làm tròn lên 11. Con số lẻ như vậy khiến người chơi khó tự tính." },
      { q: "Vấn đề của các con số 3 giây, 7 giây, 3 thanh mỗi 2 giây là gì?", o: ["Tỉ lệ lẻ, người chơi phải tra mạng", "Máy chạy quá nhanh nên game quá dễ", "Quá ít bước nên chuỗi không có chiều sâu", "Tốc độ quá đều nên không có nút thắt"], a: 0, e: "Câu đố tỉ lệ chỉ vui khi giải được trong đầu. Nên chọn số tròn cho tỉ lệ kiểu 1 : 2 hoặc 4 : 8 : 1." },
      { q: "“Không biết vì sao tiền cứ giảm” cho thấy thiếu gì?", o: ["Thiếu thêm loại tài nguyên thứ hai", "Thiếu nhạc nền báo lúc nguy hiểm", "Thiếu phản hồi “ở đâu, vì sao”", "Thiếu màn hướng dẫn chữ thật dài"], a: 2, e: "Chỉ có con số tổng thì không chẩn đoán được. Cần biểu tượng trên máy, lớp phủ bản đồ và biểu đồ thu chi theo thời gian." },
      { q: "Cách sửa phản hồi nào nên làm đầu tiên?", o: ["Thêm bảng thống kê ở trang cài đặt", "Biểu tượng thiếu hàng trên từng máy", "Âm báo mỗi khi tiền giảm đi một đồng", "Đoạn phim giải thích chuỗi sản xuất"], a: 1, e: "Tầng tại chỗ rẻ và rõ nhất: máy nào đứng vì thiếu đầu vào hiện ngay. Sau đó mới tới lớp phủ và biểu đồ." },
      { q: "Độ trễ 8 phút sau khi xây trạm điện gây hại thế nào?", o: ["Làm game chạy chậm trên máy yếu", "Làm trạm điện trở nên quá mạnh", "Làm người chơi xây quá ít trạm điện", "Khó nối nguyên nhân với kết quả"], a: 3, e: "Kết quả đến quá muộn thì người chơi không học được. Rút ngắn độ trễ, hoặc xem trước vùng điện phủ ngay khi đặt." },
      { q: "Sau giờ thứ hai chỉ còn xây dãy máy y hệt. Hướng sửa nào đúng nghề?", o: ["Cho máy đắt hơn để kéo dài thời gian", "Thêm bảng xếp hạng để người chơi đua", "Thêm nấc mới: tàu hoả kèm ô nhiễm", "Giảm tốc độ máy để phải xây nhiều hơn"], a: 2, e: "Phóng to phải đổi bài toán: một công cụ mới (vận chuyển xa) đi kèm một ràng buộc mới (ô nhiễm, an ninh)." }
    ]
  };

  G.references = G.references || {};
  G.references.g19 = {
    play: ["Factorio (chuỗi sản xuất, gói khoa học, ô nhiễm kéo kẻ địch)", "RimWorld (người dẫn truyện, câu chuyện tự sinh)", "Cities: Skylines (lớp phủ bản đồ, điều khiển gián tiếp)", "Frostpunk (xây thành phố sinh tồn, luật lệ có cái giá)", "Two Point Hospital (tycoon, khách có nhu cầu)", "Mini Metro (logistics tối giản)"],
    read: ["Designing Games – Tynan Sylvester (tác giả RimWorld, về câu chuyện tự sinh và hệ thống)", "Game Mechanics: Advanced Game Design – Ernest Adams, Joris Dormans (kinh tế nội tại, sơ đồ Machinations)", "The Goal – Eliyahu M. Goldratt (thuyết ràng buộc, nút thắt cổ chai)", "Advanced Game Design: A Systems Approach – Michael Sellers"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      goldratt84: { t: "The Goal: A Process of Ongoing Improvement (sách)", by: "Eliyahu M. Goldratt, Jeff Cox", y: 1984 },
      heider44: { t: "An experimental study of apparent behavior (American Journal of Psychology)", by: "Fritz Heider, Marianne Simmel", y: 1944 }
    });
    I.g19 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.goldratt84, S.heider44, S.sdtGames, S.ikea, S.zeigarnik, S.kivetz06, S.flow, S.sylvester, S.adams, S.machinations, S.sellers].filter(Boolean),
      note: "Tốc độ máy, tỉ lệ và các con số của “Lò Gốm Bến Sông” là số minh hoạ (đã tính lại), không lấy từ game cụ thể nào."
    };
  }
})();
