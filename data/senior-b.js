// Giai đoạn 6 "Lên senior" (phần B): làm việc với art và hoạt ảnh (s04), âm thanh và nhạc (s05), lập trình và giới hạn kỹ thuật (s06).
// Gồm bài học, thực hành, gợi ý từng ô, đọc thêm và nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.lessons = G.lessons || [];

  const s04 = {
    id: "s04", tier: 5, time: "50 phút",
    title: "Làm việc với art và hoạt ảnh: để hình phục vụ lối chơi",
    summary: "Designer không vẽ, nhưng quyết định hình phải làm được việc gì. Bài này dạy đường đi của một tài sản hình, cách viết yêu cầu cho art, cách khớp nhịp hoạt ảnh với lối chơi, ngân sách tài sản và cách góp ý để đội art muốn làm việc với bạn.",
    goals: [
      "Nắm 5 bước đường đi của một tài sản hình và chi phí sửa ở từng bước",
      "Viết một yêu cầu art đặt chức năng trước vẻ ngoài, có số đo và ràng buộc lối chơi",
      "Tính nhịp khởi động – ra đòn – thu hồi theo khung hình và kiểm tra người chơi có kịp phản ứng",
      "Góp ý cho art theo mục tiêu, đúng lúc và tách rõ việc phải sửa với gợi ý"
    ],
    body: `
<h3>Đường đi của một tài sản hình</h3>
<p>Một con quái, một thanh kiếm hay một căn phòng đi qua nhiều bàn tay trước khi xuất hiện trong game. Chuỗi bước đó gọi là <b>quy trình sản xuất art</b> (art pipeline). Designer không cần làm bước nào, nhưng phải biết mỗi bước cần gì từ mình và sửa ở bước nào thì đắt.</p>
<table><tr><th>Bước</th><th>Ai làm</th><th>Designer phải đưa gì</th><th>Sửa ở bước này tốn</th></tr>
<tr><td>1. Ý tưởng (concept)</td><td>Hoạ sĩ ý tưởng</td><td>Chức năng, cảm giác, bóng dáng cần có, tỉ lệ</td><td>Rẻ nhất: vẽ lại vài bản phác</td></tr>
<tr><td>2. Dựng hình hoặc vẽ sprite</td><td>Hoạ sĩ 3D / 2D</td><td>Kích thước thật trong game, số chi tiết cần đọc được</td><td>Vừa: dựng lại khối, vẽ lại</td></tr>
<tr><td>3. Gắn xương (rig)</td><td>Người dựng xương</td><td>Bộ phận nào cần cử động, có tháo rời, có biến hình không</td><td>Đắt: hoạt ảnh làm trên xương cũ phải sửa theo</td></tr>
<tr><td>4. Hoạt ảnh (animation)</td><td>Hoạ sĩ hoạt ảnh</td><td>Danh sách động tác, số khung từng pha, chuyển động gốc hay tại chỗ</td><td>Rất đắt nếu đổi bóng dáng hoặc tỉ lệ</td></tr>
<tr><td>5. Đưa vào game (integration)</td><td>Lập trình, kỹ thuật art, designer</td><td>Vùng trúng đòn, điểm gắn hiệu ứng, âm thanh, sự kiện theo khung</td><td>Đắt nhất: đổi ở đây kéo theo mọi bước trước</td></tr></table>
<p>Quy tắc: <b>chốt thứ gì ở bước sớm nhất có thể</b>. Bóng dáng và tỉ lệ phải chốt ở bước 1, nhịp đòn phải chốt trước khi làm hoạt ảnh hoàn thiện. Đổi ý sau đó vẫn được, nhưng phải biết mình đang tiêu bao nhiêu ngày công của người khác.</p>

<h3>Yêu cầu art tốt phải có gì</h3>
<p>Yêu cầu art (art brief) là trang designer gửi để đội art bắt đầu làm. Yêu cầu tồi chỉ tả vẻ ngoài (“một con sói lửa trông thật ngầu”). Yêu cầu tốt bắt đầu từ <b>việc thứ này phải làm trong lối chơi</b>:</p>
<ul>
<li><b>Chức năng trước, vẻ ngoài sau.</b> Quái này dạy người chơi điều gì? Nó nguy hiểm theo kiểu nào (lao nhanh, bắn xa, đi theo bầy)? Người chơi phải nhận ra điều đó chỉ bằng mắt.</li>
<li><b>Bóng dáng và độ dễ đọc.</b> Tô đen toàn bộ, chỉ còn đường viền: người chơi vẫn phân biệt được nó với các quái khác không? Bộ phận nguy hiểm (hàm, móng, nòng súng) có nổi rõ không?</li>
<li><b>Tỉ lệ so với nhân vật.</b> Ghi bằng số: cao bao nhiêu mét, bằng mấy lần nhân vật chính, tầm đánh bao xa. Tỉ lệ quyết định cả vùng trúng đòn và camera.</li>
<li><b>Ràng buộc lối chơi.</b> Cửa phải đi lọt, tầm đánh phải khớp với bề ngang hành lang, quái phải nhìn thấy được từ khoảng cách người chơi cần né.</li>
<li><b>Điều kiện xấu nhất.</b> Vẫn đọc được khi trời tối, khi màn hình đầy hiệu ứng, khi chơi trên màn nhỏ.</li>
<li><b>Phần cố định và phần tự do.</b> Ghi rõ điều gì không được đổi (bóng dáng, tỉ lệ, chỗ phát sáng báo đòn) và điều gì art được tự quyết (chất liệu, hoa văn, màu phụ). Art làm tốt nhất khi có khung rõ và khoảng trống thật.</li>
<li><b>Hình tham khảo có chú thích.</b> Mỗi hình kèm một câu “lấy điều gì từ hình này”, không gửi một xấp hình rồi để người ta tự đoán.</li>
</ul>

<h3>Nhịp hoạt ảnh và lối chơi</h3>
<p>Mỗi đòn đánh, của người chơi hay của quái, chia làm 3 pha. Game 60 khung hình mỗi giây thì mỗi khung dài khoảng 16,7 mili giây (ms).</p>
<table><tr><th>Pha</th><th>Việc của nó</th><th>Dài thì</th><th>Ngắn thì</th></tr>
<tr><td>Khởi động (startup, anticipation)</td><td>Báo trước đòn sắp tới</td><td>Dễ né, đòn có vẻ nặng</td><td>Khó đọc, dễ thấy “bị chơi xấu”</td></tr>
<tr><td>Ra đòn (active)</td><td>Khoảng vùng trúng đòn đang bật</td><td>Khó né, quét rộng</td><td>Phải canh chính xác</td></tr>
<tr><td>Thu hồi (recovery)</td><td>Khoảng hở để bị phạt</td><td>Nhiều cơ hội phản đòn</td><td>Đòn an toàn, khó trừng phạt</td></tr></table>
<p>Ba quyết định designer phải nói rõ với hoạ sĩ hoạt ảnh:</p>
<ul>
<li><b>Khung nào là khung ra đòn.</b> Vùng trúng đòn trong code phải bật đúng khung hình ảnh chạm mục tiêu. Lệch 3–4 khung là người chơi thấy “chưa chạm đã trúng”.</li>
<li><b>Chuyển động gốc hay tại chỗ.</b> Chuyển động gốc (root motion) là hoạt ảnh tự dịch chuyển nhân vật: chân bám đất đẹp, nhưng muốn đổi tầm lao từ 4 m thành 5 m thì phải sửa hoạt ảnh. Tại chỗ (in-place) là hoạt ảnh đứng yên, code đẩy nhân vật đi: chỉnh số dễ, nhưng dễ bị trượt chân. Đòn cần chỉnh nhiều trong giai đoạn cân bằng thì nên tại chỗ hoặc kết hợp.</li>
<li><b>Khung nào được huỷ.</b> Người chơi có được né giữa chừng không, từ khung nào? Đây là quyết định về cảm giác cam kết (commitment) của cả hệ chiến đấu, không phải chi tiết hoạt ảnh.</li>
</ul>

<h3>Ngân sách tài sản và cái giá của việc sửa muộn</h3>
<p>Mỗi con quái không chỉ là một hình. Nó là một bộ: hình, xương, 10–15 đoạn hoạt ảnh, hiệu ứng, âm thanh. Vì vậy số loại quái, số đòn mỗi loại, số đoạn hoạt ảnh của nhân vật chính đều là <b>ngân sách</b>, giống tiền. Designer giỏi biết cách tiết kiệm mà người chơi không thấy:</p>
<ul>
<li><b>Dùng chung xương:</b> các quái cùng dáng người dùng chung bộ xương thì dùng chung được hoạt ảnh đi, chạy, trúng đòn.</li>
<li><b>Biến thể:</b> đổi màu, thêm giáp, đổi một đòn để tạo quái mới, miễn là bóng dáng và màu báo khác nhau đủ để người chơi phân biệt.</li>
<li><b>Cắt đòn trước khi làm:</b> mỗi đòn phải có lý do lối chơi riêng; hai đòn cùng chức năng thì bỏ một.</li>
</ul>

<h3>Góp ý cho art</h3>
<ul>
<li><b>Nói vấn đề theo mục tiêu, không ra lệnh cách sửa.</b> “Đứng cách 15 m tôi không nhận ra đây là quái lao” tốt hơn “làm cái đuôi to ra”. Hoạ sĩ thường có cách sửa hay hơn bạn.</li>
<li><b>Góp ý đúng lúc.</b> Góp ý bóng dáng ở bản phác, góp ý nhịp ở bản hoạt ảnh thô (blocking), đừng để tới bản hoàn thiện mới nói.</li>
<li><b>Tách “phải sửa” và “gợi ý”.</b> Phải sửa là thứ ảnh hưởng lối chơi; gợi ý là sở thích cá nhân, art được quyền bỏ qua.</li>
<li><b>Gom góp ý một lần.</b> Gom ý của designer, lead và người làm âm thanh rồi gửi một bản, không để art nhận năm luồng góp ý trái ngược nhau.</li>
<li><b>Khen cụ thể.</b> “Đường cong lưng khi khởi động đọc rất rõ” giúp art biết giữ gì khi sửa phần khác.</li>
</ul>

<div class="deep">
<h3>Vì sao bóng dáng và pha khởi động quan trọng: góc nhìn nhận thức</h3>
<p><b>Nhận ra vật bằng đường viền.</b> Mắt và não nhận ra một vật quen rất nhanh nhờ hình khối tổng thể trước khi kịp nhìn chi tiết. Trong trận đánh, người chơi chỉ liếc qua kẻ địch trong tích tắc, nên đường viền gánh phần lớn việc truyền tin. Chi tiết hoa văn đẹp đến đâu cũng vô ích nếu đường viền của quái lao giống hệt quái bắn xa.</p>
<p><b>Thứ nổi bật được nhìn thấy trước.</b> Một điểm khác hẳn xung quanh về màu, độ sáng hay chuyển động thì “bật” ra gần như ngay, không cần chủ động tìm. Đó là lý do nhiều game dùng một màu riêng hoặc một chớp sáng cho khoảnh khắc báo đòn: không phải để đẹp, mà để mắt bắt được dù đang bận việc khác.</p>
<p><b>Thời gian phản xạ có giới hạn.</b> Phản xạ đơn giản với tín hiệu nhìn thấy của người trưởng thành thường vào khoảng 200–250 ms, và chậm hơn khi phải chọn giữa nhiều cách phản ứng hoặc khi mệt, căng thẳng. Một đòn khởi động ngắn hơn mức này cộng với thời gian bắt đầu né của nhân vật thì người chơi chỉ né được bằng cách đoán hoặc học thuộc.</p>
<p><b>Báo trước là nguyên lý hoạt hình có từ lâu.</b> Trong 12 nguyên lý hoạt hình mà Frank Thomas và Ollie Johnston mô tả trong <i>The Illusion of Life</i> (1981), “anticipation” (động tác chuẩn bị) là cách cho khán giả biết điều sắp xảy ra. Game dùng đúng nguyên lý đó, nhưng thêm một tầng: động tác chuẩn bị là <b>thông tin để người chơi ra quyết định</b>, nên độ dài của nó là con số thiết kế, không chỉ là lựa chọn thẩm mỹ.</p>
<div class="case"><b>Case study: Team Fortress 2</b><p>Valve mô tả trong bài báo “Stylization with a Purpose” (Mitchell, Francke, Eng, 2007) cách họ làm 9 lớp nhân vật nhận ra được chỉ bằng bóng dáng: mỗi lớp có dáng người và tỉ lệ khác hẳn, vũ khí cầm ở vị trí dễ thấy, và chi tiết dồn về phía ngực và vũ khí, nơi mắt nhìn tới nhiều nhất. Lối vẽ cách điệu ở đây không phải sở thích thẩm mỹ thuần tuý mà là lời giải cho bài toán lối chơi: trong trận đấu đông người, nhận đúng lớp đối thủ từ xa quyết định cách phản ứng.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Art đẹp là đủ.”</b> Đẹp nhưng không đọc được thì người chơi thua mà không hiểu vì sao. Độ dễ đọc là việc của designer phải yêu cầu, không phải thứ art tự lo.</li>
<li><b>“Khởi động dài làm game chậm.”</b> Khởi động dài làm đòn có trọng lượng và cho người chơi quyết định. Cảm giác nhanh đến từ thu hồi ngắn và chuỗi đòn trôi chảy của người chơi, không phải từ đòn quái không kịp nhìn.</li>
<li><b>“Chuyện số khung là việc của hoạ sĩ hoạt ảnh.”</b> Số khung là cân bằng độ khó. Designer phải ghi số khung mong muốn và chịu trách nhiệm về nó.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Chân thật và dễ đọc:</b> chuyển động giống thật thường có khởi động nhỏ, khó đọc. Đòn trong game thường phóng đại khởi động hơn đời thật.</li>
<li><b>Chuyển động gốc và dễ chỉnh:</b> root motion đẹp hơn, in-place chỉnh nhanh hơn. Chọn theo việc đòn đó còn phải cân bằng nhiều hay không.</li>
<li><b>Số loại quái và độ sâu mỗi loại:</b> cùng ngân sách, 4 loại quái có 4 đòn rõ ràng thường đáng giá hơn 8 loại quái 2 đòn na ná nhau.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: từ yêu cầu art tới nghiệm thu trong game</h3>
<ol>
<li><b>Viết yêu cầu một trang:</b> chức năng trong lối chơi, bóng dáng, tỉ lệ bằng số, ràng buộc, phần cố định và phần tự do, hình tham khảo có chú thích.</li>
<li><b>Làm bản thô xám trước</b> (khối hộp hoặc nhân vật tạm) để thử tầm đánh, tốc độ, nhịp đòn trong game. Chỉ khi bản thô vui mới đặt hàng art thật.</li>
<li><b>Duyệt bóng dáng ở bản phác:</b> tô đen, xếp cạnh các quái khác, nhìn ở kích thước thật trên màn hình.</li>
<li><b>Ghi bảng khung đòn</b> (khởi động, ra đòn, thu hồi, khung được huỷ) trước khi làm hoạt ảnh hoàn thiện; duyệt ở bản hoạt ảnh thô.</li>
<li><b>Nghiệm thu trong game, không trong phần mềm vẽ:</b> kiểm vùng trúng đòn khớp khung, kiểm đọc được trong cảnh tối và cảnh đầy hiệu ứng.</li>
<li><b>Ghi lại quyết định:</b> số khung chốt, lý do, ai đồng ý. Lần sau có ai muốn đổi thì biết cái giá.</li>
</ol>
<h3>Ví dụ làm mẫu: con quái “Sói Than” trong game “Rừng Tro”</h3>
<p>Game giả định: ARPG góc nhìn thứ ba “Rừng Tro”, 60 khung hình mỗi giây. Sói Than là quái lao cắn, dạy người chơi né đúng lúc.</p>
<table><tr><th>Mục</th><th>Yêu cầu</th></tr>
<tr><td>Chức năng</td><td>Quái lao thẳng; dạy “né khi thấy nó hạ thấp người”</td></tr>
<tr><td>Bóng dáng</td><td>Thân dài, thấp; lưng cong lên khi khởi động; khác hẳn quái bắn xa (đứng thẳng)</td></tr>
<tr><td>Tỉ lệ</td><td>Cao 1,1 m (bằng 0,6 lần nhân vật 1,8 m), tầm lao 4 m</td></tr>
<tr><td>Báo đòn</td><td>Khe than trên lưng sáng cam từ khung đầu tiên của khởi động</td></tr>
<tr><td>Cố định / tự do</td><td>Cố định: dáng thấp, chỗ phát sáng. Tự do: lông, vết cháy, màu phụ</td></tr></table>
<p><b>Bảng khung đòn lao cắn:</b></p>
<table><tr><th>Pha</th><th>Khung</th><th>Thời gian</th></tr>
<tr><td>Khởi động</td><td>24</td><td>24 × 16,7 ≈ 400 ms</td></tr>
<tr><td>Ra đòn</td><td>6</td><td>≈ 100 ms</td></tr>
<tr><td>Thu hồi</td><td>30</td><td>500 ms</td></tr>
<tr><td>Tổng</td><td>60</td><td>1 giây</td></tr></table>
<p><b>Kiểm người chơi có kịp né:</b> phản xạ khoảng 250 ms + né của nhân vật cần 3 khung để bắt đầu bất tử (≈ 50 ms) = 300 ms. Khởi động 400 ms → còn dư 100 ms. Nhưng nếu 6 khung đầu của khởi động trông gần như đứng yên, cửa sổ thật chỉ còn 400 − 100 = 300 ms, vừa khít, hết khoảng dư. Vì vậy yêu cầu ghi rõ: khe than phải sáng <b>từ khung đầu tiên</b>.</p>
<p><b>Kiểm cơ hội phản đòn:</b> đòn nhẹ của người chơi chạm ở khung 8 (≈ 133 ms) và dài 20 khung (≈ 333 ms). Trong 500 ms thu hồi, người chơi đánh trúng ở mốc 133 ms và mốc 333 + 133 = 466 ms → <b>2 đòn nhẹ</b>, đúng ý “phạt được nhưng không giết ngay”.</p>
<p><b>Chi phí một con quái (người-ngày, con số minh hoạ):</b></p>
<table><tr><th>Bước</th><th>Người-ngày</th></tr>
<tr><td>Ý tưởng</td><td>2</td></tr>
<tr><td>Dựng hình</td><td>6</td></tr>
<tr><td>Gắn xương</td><td>3</td></tr>
<tr><td>Hoạt ảnh: 12 đoạn × 1,5 ngày</td><td>18</td></tr>
<tr><td>Đưa vào game (vùng trúng đòn, hiệu ứng, âm thanh)</td><td>3</td></tr>
<tr><td><b>Tổng</b></td><td><b>32</b></td></tr></table>
<p>12 đoạn hoạt ảnh gồm: đứng, đi, chạy, 3 đòn, 2 kiểu trúng đòn, choáng, chết, xuất hiện, quay người (1+1+1+3+2+1+1+1+1 = 12).</p>
<p><b>Cái giá của việc đổi bóng dáng muộn:</b> ở bước ý tưởng, vẽ lại mất khoảng 1 ngày. Sau khi hoạt ảnh xong: dựng lại 6 + xương 3 + sửa khoảng 60% hoạt ảnh (0,6 × 18 = 10,8) + đưa vào game lại 3 = 22,8 ≈ <b>23 người-ngày, đắt gấp khoảng 23 lần</b>.</p>
<p><b>Tiết kiệm bằng dùng chung:</b> thêm 2 biến thể sói dùng chung xương và 3 đoạn di chuyển: mỗi con tiết kiệm 3 ngày xương + 3 × 1,5 = 4,5 ngày hoạt ảnh = 7,5 ngày, hai con tiết kiệm 15 người-ngày.</p>
<h3>Mổ xẻ: đòn đánh của người chơi trong Dark Souls</h3>
<ul>
<li><b>Chuyện gì xảy ra:</b> khi đã bấm đánh, người chơi phải đi hết phần lớn động tác mới được né; vung vũ khí nặng là cam kết thật sự.</li>
<li><b>Vì sao hiệu quả:</b> sự cam kết biến mỗi cú bấm thành một quyết định có rủi ro, và hoạt ảnh nặng nề khớp với cảm giác vũ khí có sức nặng. Hoạt ảnh ở đây chính là luật chơi.</li>
<li><b>Cái giá:</b> người mới thấy game “chậm, cứng tay”; game phải bù bằng đòn của quái có khởi động rõ để người chơi học được nhịp.</li>
<li><b>Bài học:</b> khi bàn về khung được huỷ, bạn đang thiết kế tính cách của cả hệ chiến đấu, không chỉ một đoạn hoạt ảnh.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Gửi yêu cầu art chỉ có tính từ (“ngầu, đáng sợ”) và một xấp hình tham khảo không chú thích.</li>
<li>Làm art hoàn thiện trước khi thử lối chơi bằng bản thô.</li>
<li>Không ghi tỉ lệ bằng số, tới lúc đưa vào game quái không lọt cửa.</li>
<li>Duyệt hoạt ảnh trong phần mềm dựng, không xem trong game với camera và hiệu ứng thật.</li>
<li>Góp ý bằng cách tự vẽ đè lên hình của art mà không nói vấn đề là gì.</li>
</ul>
<h3>Bảng kiểm trước khi gửi yêu cầu art</h3>
<ul>
<li>Câu đầu tiên nói chức năng trong lối chơi</li>
<li>Có tỉ lệ bằng số và tầm đánh</li>
<li>Đã thử bằng bản thô xám trong game</li>
<li>Có bảng khung đòn và khung ra đòn</li>
<li>Ghi rõ phần cố định và phần tự do</li>
<li>Có kế hoạch kiểm đọc được trong điều kiện xấu nhất</li>
</ul>
</div>`,
    takeaways: [
      "Chốt bóng dáng và tỉ lệ ở bước ý tưởng; đổi sau khi đã làm hoạt ảnh có thể đắt hơn hàng chục lần",
      "Yêu cầu art bắt đầu từ chức năng trong lối chơi, có số đo, ràng buộc và phần tự do cho art",
      "Số khung khởi động là con số cân bằng: phải đủ cho phản xạ khoảng 250 ms cộng thời gian né",
      "Góp ý theo vấn đề, đúng lúc, gom một lần và tách rõ phải sửa với gợi ý"
    ],
    exercise: "Chọn một kẻ địch trong game bạn đang thiết kế (hoặc tự nghĩ một con). Viết yêu cầu art một trang, bảng khung cho đòn chính và kiểm người chơi có kịp né, có phạt được không.",
    quiz: [
      { q: "Ở bước nào đổi bóng dáng của một con quái là rẻ nhất?", o: ["Khi đưa vào game", "Khi làm hoạt ảnh", "Ở bước ý tưởng", "Khi gắn xương"], a: 2, e: "Ở bước ý tưởng chỉ cần vẽ lại vài bản phác. Càng về sau, mọi bước đã làm trên hình cũ đều phải làm lại." },
      { q: "Câu mở đầu nào của một yêu cầu art là tốt nhất?", o: ["Quái lao thẳng, dạy người chơi né khi nó hạ thấp", "Một con sói lửa thật ngầu và đáng sợ nhất trong cả game này", "Giống con sói trong bộ phim hôm trước", "Màu đỏ đen, có nhiều gai trên lưng"], a: 0, e: "Yêu cầu tốt bắt đầu từ chức năng trong lối chơi; vẻ ngoài đi sau và phục vụ chức năng." },
      { q: "Game 60 khung/giây. Quái khởi động 21 khung; phản xạ 250 ms; né cần 3 khung mới bất tử. Người chơi còn dư bao nhiêu?", o: ["Dư 100 ms", "Dư 150 ms", "Thiếu 50 ms", "Dư 50 ms"], a: 3, e: "21 × 16,7 ≈ 350 ms. Cần 250 + 3 × 16,7 ≈ 300 ms. Dư khoảng 50 ms, khá sát; nếu vài khung đầu khó đọc là hết dư." },
      { q: "Vì sao đòn còn phải chỉnh nhiều nên dùng hoạt ảnh tại chỗ (in-place)?", o: ["Vì tại chỗ luôn đẹp hơn chuyển động gốc trong mọi trường hợp", "Vì đổi tầm lao chỉ cần sửa số, không sửa hoạt ảnh", "Vì không cần gắn xương cho nhân vật", "Vì tại chỗ không bao giờ bị trượt chân"], a: 1, e: "Với chuyển động gốc, quãng đường nằm trong hoạt ảnh; muốn đổi phải nhờ hoạ sĩ sửa. Tại chỗ thì code đẩy nhân vật, chỉnh số nhanh, đổi lại dễ trượt chân." },
      { q: "Góp ý nào cho art là tốt nhất?", o: ["Làm cái đuôi to gấp đôi và đổi sang màu xanh", "Tôi không thích, làm lại theo hướng khác", "Cách 15 m tôi không nhận ra đây là quái lao", "Bản hoàn thiện đẹp nhưng nên đổi lại bóng dáng"], a: 2, e: "Nói vấn đề theo mục tiêu lối chơi, để hoạ sĩ tìm cách sửa; và góp ý bóng dáng ở bản phác chứ không đợi bản hoàn thiện." }
    ]
  };

  const s05 = {
    id: "s05", tier: 5, time: "50 phút",
    title: "Làm việc với âm thanh và nhạc: tiếng động cũng là thông tin",
    summary: "Âm thanh không phải lớp trang trí thêm vào cuối. Nó báo nguy hiểm, xác nhận hành động và dẫn cảm xúc. Bài này dạy cách viết danh sách âm thanh, thiết kế nhạc đổi theo tình huống, sắp thứ tự ưu tiên khi trộn và đưa người làm âm thanh vào từ sớm.",
    goals: [
      "Phân biệt 3 việc của âm thanh trong lối chơi: báo trước, xác nhận, dẫn cảm xúc",
      "Viết danh sách âm thanh có sự kiện, điều kiện phát, mức ưu tiên và số biến thể",
      "Thiết kế nhạc nhiều lớp đổi theo trạng thái trận đấu",
      "Tính ngân sách số tiếng phát cùng lúc, dung lượng và thời gian làm"
    ],
    body: `
<h3>Âm thanh là thông tin lối chơi</h3>
<p>Mắt chỉ nhìn được một hướng, tai nghe được mọi phía. Khi người chơi đang tập trung vào một kẻ địch trước mặt, âm thanh là kênh duy nhất báo cho họ biết chuyện đang xảy ra sau lưng. Vì vậy designer phải coi âm thanh là một phần của luật chơi, với 3 việc chính:</p>
<table><tr><th>Việc</th><th>Ví dụ</th><th>Nếu thiếu</th></tr>
<tr><td>Báo trước (telegraph)</td><td>Tiếng gầm trước cú đập, tiếng lên nòng trước phát bắn</td><td>Người chơi bị đánh từ ngoài tầm nhìn, thấy bất công</td></tr>
<tr><td>Xác nhận (feedback)</td><td>Tiếng trúng đòn, tiếng đỡ thành công, tiếng hết thể lực</td><td>Hành động thấy “nhẹ hều”, không chắc mình đã làm đúng</td></tr>
<tr><td>Dẫn cảm xúc và không khí</td><td>Nhạc dồn khi bị săn, tiếng môi trường im bặt trước nguy hiểm</td><td>Game phẳng, căng thẳng không lên được</td></tr></table>
<p>Một nguyên tắc rút ra: <b>mỗi thông tin quan trọng nên có ít nhất hai kênh</b>, thường là hình và tiếng. Tiếng giúp người chơi không phải nhìn mọi chỗ cùng lúc; hình giúp người chơi khiếm thính hoặc đang tắt tiếng vẫn chơi được.</p>

<h3>Danh sách âm thanh trông như thế nào</h3>
<p>Danh sách âm thanh (sound list hoặc audio spec) là bảng designer và người làm âm thanh cùng giữ. Mỗi dòng là một <b>sự kiện</b>, không phải một file: “quái gầm báo đòn” là một sự kiện, có thể gồm 4 file biến thể.</p>
<table><tr><th>Cột</th><th>Ghi gì</th></tr>
<tr><td>Sự kiện</td><td>Tên ngắn, thống nhất cách đặt: quai_soi_bao_don</td></tr>
<tr><td>Điều kiện phát</td><td>Khi nào phát, chính xác tới khung hình hoặc trạng thái: “khung đầu của khởi động đòn lao”</td></tr>
<tr><td>Chức năng</td><td>Báo trước, xác nhận hay không khí</td></tr>
<tr><td>Mức ưu tiên</td><td>Khi quá nhiều tiếng cùng lúc, tiếng nào được giữ</td></tr>
<tr><td>Số biến thể</td><td>Bao nhiêu file để không bị lặp nhàm (tiếng bước chân, tiếng chém thường cần 4–8)</td></tr>
<tr><td>Vị trí</td><td>Phát trong không gian 3D (nghe được hướng) hay phát thẳng vào tai (giao diện)</td></tr>
<tr><td>Ghi chú cảm giác</td><td>“Nặng, khô, có đuôi vang ngắn”, kèm game tham khảo nếu có</td></tr></table>

<h3>Nhạc đổi theo tình huống</h3>
<p>Nhạc trong game không biết trước người chơi sẽ làm gì, nên thường được làm để <b>thay đổi theo tình huống</b> (adaptive hoặc interactive music). Hai cách phổ biến, thường dùng kết hợp:</p>
<ul>
<li><b>Chồng lớp (vertical layering):</b> một bản nhạc chia thành nhiều lớp nhạc cụ chạy song song. Càng căng thì bật càng nhiều lớp: chỉ có nền đệm khi khám phá, thêm bộ gõ khi có địch, thêm kèn khi đánh trùm.</li>
<li><b>Chuyển đoạn (horizontal re-sequencing):</b> nhạc chia thành nhiều đoạn, game chọn đoạn tiếp theo theo trạng thái. Chuyển ở điểm hợp nhạc (hết ô nhịp, hết câu) để không bị cụt.</li>
</ul>
<p>Designer phải đưa cho người soạn nhạc <b>danh sách trạng thái và điều kiện chuyển</b>, giống một sơ đồ trạng thái: trạng thái nào, vào khi nào, ra khi nào, chuyển nhanh hay chậm. Thêm một luật quan trọng: đừng chuyển qua lại liên tục. Nếu địch vừa thấy rồi vừa mất dấu người chơi trong 2 giây, nhạc nhảy lên nhảy xuống sẽ rất khó chịu; cần một khoảng chờ trước khi hạ cường độ.</p>

<h3>Thứ tự ưu tiên khi trộn âm</h3>
<p>Khi mọi thứ cùng kêu, không gì nghe rõ. Trộn âm (mixing) trong game là quyết định <b>cái gì được nghe trước</b>, và đó là quyết định thiết kế. Một thứ tự hay dùng cho game hành động:</p>
<ol>
<li>Báo trước nguy hiểm và lời thoại quan trọng</li>
<li>Xác nhận hành động của người chơi</li>
<li>Tiếng kẻ địch và vũ khí khác</li>
<li>Nhạc</li>
<li>Âm thanh môi trường</li>
</ol>
<p>Hai công cụ thường dùng: <b>giới hạn số tiếng</b> (máy chỉ phát cùng lúc được một số kênh nhất định, tiếng ưu tiên thấp bị cắt trước) và <b>tự hạ tiếng</b> (ducking): khi tiếng báo đòn phát, nhạc và môi trường tự nhỏ đi vài dB để tiếng báo nổi lên.</p>

<h3>Phần mềm trung gian cho âm thanh</h3>
<p>Phần lớn đội làm game dùng một phần mềm trung gian (audio middleware) như <b>FMOD</b> hoặc <b>Wwise</b> nằm giữa engine và file âm thanh. Designer không cần dùng thạo, nhưng nên hiểu ý chính: code game chỉ gửi đi một <b>sự kiện</b> (“quái gầm”) và vài <b>tham số</b> (khoảng cách, mức nguy hiểm 0–100). Người làm âm thanh tự quyết trong phần mềm đó sự kiện phát file nào, biến thể ra sao, nhạc đổi lớp thế nào theo tham số. Nhờ vậy họ chỉnh được âm thanh mà không phải chờ lập trình. Việc của designer là thống nhất <b>tên sự kiện và tham số</b> ngay từ đầu.</p>

<h3>Khi nào đưa âm thanh vào: càng sớm càng tốt</h3>
<ul>
<li><b>Bản thử đầu tiên đã cần tiếng tạm.</b> Một cú chém không tiếng cho cảm giác sai hoàn toàn; bạn sẽ chỉnh nhầm số vì thiếu tiếng.</li>
<li><b>Mời người làm âm thanh vào buổi chốt cơ chế.</b> Họ thường thấy ngay chỗ nào có thể báo bằng tiếng thay vì thêm giao diện.</li>
<li><b>Dành thời gian cho việc gắn âm thanh vào game</b>, không chỉ thời gian làm file. Gắn, chỉnh âm lượng, thử trong cảnh thật thường tốn ngang làm file.</li>
<li><b>Đừng chốt độ dài đoạn cắt cảnh hay hoạt ảnh rồi mới gọi âm thanh.</b> Nhạc và tiếng động cần biết nhịp sớm để ăn khớp.</li>
</ul>

<div class="deep">
<h3>Vì sao âm thanh giữ được người chơi: góc nhìn nhận thức</h3>
<p><b>Tai không ngủ.</b> Nghe không cần quay đầu, nên âm thanh là kênh báo động tự nhiên của con người. Phản xạ với tiếng động thường nhanh hơn phản xạ với hình một chút, nên tiếng báo trước giúp người chơi có thêm thời gian quý giá đúng lúc họ cần nhất.</p>
<p><b>Chọn một tiếng giữa nhiều tiếng.</b> Hiện tượng “bữa tiệc cocktail” được Colin Cherry mô tả năm 1953: giữa nhiều luồng âm thanh, ta vẫn tập trung nghe được một luồng, và vẫn giật mình khi nghe tên mình. Trong game, điều đó có nghĩa là tiếng báo nguy hiểm phải có “chỗ riêng” về âm sắc hoặc cao độ, và phải được người chơi học thuộc như một cái tên. Tiếng báo lẫn với tiếng chém thường thì não sẽ lọc bỏ nó.</p>
<p><b>Học bằng liên tưởng.</b> Khi một tiếng luôn đi trước một nguy hiểm, người chơi dần phản ứng với tiếng trước cả khi thấy nguy hiểm. Muốn tận dụng điều đó thì tiếng phải <b>nhất quán</b>: cùng nguy hiểm, cùng tiếng, mọi lúc. Đổi tiếng báo giữa chừng là xoá bài học đã dạy.</p>
<p><b>Im lặng tạo căng thẳng.</b> Trong game kinh dị, tiếng môi trường đột ngột tắt thường đáng sợ hơn một tiếng hét, vì người chơi hiểu “có gì đó đã thay đổi” và tự lấp chỗ trống bằng trí tưởng tượng.</p>
<div class="case"><b>Case study: The Last of Us và Left 4 Dead</b><p>Trong The Last of Us, loại địch mù gọi là Clicker phát ra tiếng lách cách liên tục. Tiếng này vừa tạo không khí, vừa là thông tin: người chơi biết Clicker ở đâu dù không nhìn thấy, và hiểu luật “nó định vị bằng âm thanh” mà không cần bảng hướng dẫn nào. Trong Left 4 Dead, mỗi loại địch đặc biệt có tiếng riêng dễ nhận ra, như tiếng khóc của Witch, báo cho cả nhóm biết thứ gì đang tới và nên phản ứng thế nào. Cả hai game cho thấy cùng một điều: tiếng động tốt là một dòng luật chơi được dạy qua tai.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Âm thanh làm cuối, khi game đã xong.”</b> Lúc đó đã quá muộn để dùng âm thanh làm thông tin; thứ lẽ ra báo bằng tiếng đã bị thay bằng giao diện rối mắt.</li>
<li><b>“Nhạc càng hoành tráng càng tốt.”</b> Nhạc to và dày liên tục che mất tiếng báo đòn và làm người chơi mệt. Độ tương phản giữa lặng và dày mới tạo cao trào.</li>
<li><b>“Một file cho một hành động là đủ.”</b> Tiếng lặp y hệt mỗi bước chân hay mỗi cú chém nhanh chóng gây nhàm và lộ cảm giác “giả”.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Chân thật và rõ ràng:</b> tiếng thật ngoài đời thường lẫn vào nhau. Game thường phóng đại tiếng quan trọng và hạ tiếng phụ, dù như vậy kém “thật”.</li>
<li><b>Số biến thể và dung lượng:</b> nhiều biến thể nghe tự nhiên hơn nhưng tốn bộ nhớ và thời gian làm.</li>
<li><b>Nhạc phản ứng nhanh và nhạc liền mạch:</b> chuyển ngay khi trạng thái đổi thì đúng thông tin nhưng dễ cụt; chờ hết câu nhạc thì mượt nhưng chậm.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: làm phần âm thanh cho một tính năng</h3>
<ol>
<li><b>Liệt kê thông tin người chơi cần biết</b> trong tính năng đó; đánh dấu thông tin nào cần báo bằng tiếng.</li>
<li><b>Viết danh sách sự kiện âm thanh:</b> sự kiện, điều kiện phát, chức năng, ưu tiên, số biến thể, vị trí, ghi chú cảm giác.</li>
<li><b>Thống nhất tên sự kiện và tham số</b> với lập trình và người làm âm thanh.</li>
<li><b>Gắn tiếng tạm vào bản thử</b> ngay từ đầu, rồi thay dần bằng tiếng thật.</li>
<li><b>Viết sơ đồ trạng thái nhạc:</b> trạng thái, điều kiện vào ra, thời gian chờ trước khi hạ.</li>
<li><b>Thử khi tắt hình và khi tắt tiếng:</b> nhắm mắt nghe 30 giây xem có đoán được chuyện gì đang xảy ra không; tắt tiếng xem có thông tin nào chỉ có ở tiếng không.</li>
</ol>
<h3>Ví dụ làm mẫu: phần âm thanh của game kinh dị giải đố “Giếng Sâu”</h3>
<p>Game giả định: người chơi lần xuống một giếng mỏ bỏ hoang, bị “Kẻ Nghe” săn, một sinh vật mù tìm mồi bằng tiếng động. Mỗi lần người chơi chạy hoặc làm rơi đồ, tiếng ồn tăng; Kẻ Nghe tiến về phía tiếng.</p>
<p><b>Trích danh sách sự kiện:</b></p>
<table><tr><th>Sự kiện</th><th>Điều kiện phát</th><th>Chức năng</th><th>Ưu tiên</th><th>Biến thể</th></tr>
<tr><td>ke_nghe_ngoanh</td><td>Kẻ Nghe nghe thấy tiếng, quay về phía đó, 600 ms trước khi lao</td><td>Báo trước</td><td>1</td><td>3</td></tr>
<tr><td>buoc_chan_da</td><td>Mỗi bước trên nền đá; to gấp đôi khi chạy</td><td>Xác nhận và báo tiếng ồn của chính mình</td><td>2</td><td>6</td></tr>
<tr><td>giot_nuoc</td><td>Ngẫu nhiên 4–9 giây một lần; tắt hẳn khi Kẻ Nghe ở gần dưới 10 m</td><td>Không khí và báo nguy hiểm bằng im lặng</td><td>5</td><td>4</td></tr></table>
<p><b>Sơ đồ trạng thái nhạc (chồng lớp):</b></p>
<table><tr><th>Trạng thái</th><th>Vào khi</th><th>Lớp bật</th></tr>
<tr><td>Khám phá</td><td>Kẻ Nghe xa hơn 30 m</td><td>Nền đệm trầm</td></tr>
<tr><td>Nghi ngờ</td><td>Kẻ Nghe trong 30 m và đang dò</td><td>+ dây kéo cao, rất nhỏ</td></tr>
<tr><td>Bị săn</td><td>Kẻ Nghe lao về phía người chơi</td><td>+ bộ gõ, nhịp nhanh</td></tr>
<tr><td>Sau nguy hiểm</td><td>Mất dấu 8 giây liên tục</td><td>Tắt bộ gõ theo câu nhạc, quay về Khám phá sau 20 giây</td></tr></table>
<p><b>Ngân sách 32 tiếng phát cùng lúc:</b> nhạc 4 lớp + môi trường 6 + người chơi 6 + kẻ địch 10 + giao diện 2 + lời thoại 2 + dự phòng 2 = <b>32</b>. Khi vượt, tiếng môi trường (ưu tiên 5) bị cắt trước.</p>
<p><b>Tự hạ tiếng:</b> khi ke_nghe_ngoanh phát, nhạc và môi trường hạ 6 dB trong 1 giây để tiếng báo nổi lên.</p>
<p><b>Số file và thời gian làm (con số minh hoạ):</b> 8 loại sinh vật × 5 sự kiện × 4 biến thể = <b>160 file</b>. Mỗi file khoảng 20 phút làm và chỉnh: 160 × 20 = 3.200 phút ≈ 53,3 giờ ≈ <b>6,7 ngày công</b> 8 giờ, chưa tính thời gian gắn vào game.</p>
<p><b>Dung lượng:</b> mỗi file trung bình 1,5 giây, một kênh, 48.000 mẫu/giây, 2 byte mỗi mẫu → 48.000 × 2 × 1,5 = 144.000 byte. 160 file × 144.000 = 23.040.000 byte ≈ <b>23 MB</b> khi chưa nén; nếu nén khoảng 10 lần thì còn ≈ 2,3 MB.</p>
<p><b>Kiểm phản xạ:</b> tiếng ngoảnh đầu phát 600 ms trước cú lao. Người chơi cần nghe ra (khoảng 200 ms) và bắt đầu nấp (khoảng 300 ms) = 500 ms, còn dư 100 ms. Nếu rút xuống 400 ms để khó hơn thì người chơi chỉ thoát được khi đoán trước, nên giữ 600 ms ở độ khó thường.</p>
<h3>Mổ xẻ: tiếng báo của địch đặc biệt trong Left 4 Dead</h3>
<ul>
<li><b>Chuyện gì xảy ra:</b> mỗi loại địch đặc biệt có tiếng riêng, nghe được trước khi thấy.</li>
<li><b>Vì sao hiệu quả:</b> cả nhóm 4 người nhận cùng một thông tin cùng lúc mà không cần nhìn về một hướng, nên họ có thể phản ứng như một đội.</li>
<li><b>Cái giá:</b> người làm âm thanh phải giữ các tiếng đó tách hẳn nhau về âm sắc, và tiếng báo phải luôn được ưu tiên trong lúc hỗn loạn.</li>
<li><b>Bài học:</b> trong game nhiều người, tiếng báo là thông tin chung của cả đội; thiết kế nó như một ngôn ngữ.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Danh sách âm thanh liệt kê file, không liệt kê sự kiện và điều kiện phát.</li>
<li>Tiếng báo nguy hiểm có cùng âm sắc với tiếng chém thường nên bị lấp mất.</li>
<li>Nhạc đổi trạng thái liên tục vì không có thời gian chờ.</li>
<li>Thông tin quan trọng chỉ có ở tiếng, người chơi tắt tiếng hoặc khiếm thính không chơi được.</li>
<li>Gọi người làm âm thanh khi game đã khoá nội dung.</li>
</ul>
<h3>Bảng kiểm phần âm thanh của một tính năng</h3>
<ul>
<li>Mỗi nguy hiểm có tiếng báo riêng, nhất quán, có ưu tiên cao</li>
<li>Mỗi hành động chính có tiếng xác nhận</li>
<li>Thông tin quan trọng có cả kênh hình</li>
<li>Danh sách sự kiện có điều kiện phát, ưu tiên, số biến thể</li>
<li>Sơ đồ trạng thái nhạc có thời gian chờ</li>
<li>Đã tính số tiếng phát cùng lúc và dung lượng</li>
</ul>
</div>`,
    takeaways: [
      "Âm thanh có 3 việc: báo trước, xác nhận và dẫn cảm xúc; thông tin quan trọng nên có cả hình và tiếng",
      "Danh sách âm thanh liệt kê sự kiện với điều kiện phát, ưu tiên và số biến thể, không chỉ liệt kê file",
      "Nhạc đổi theo tình huống cần sơ đồ trạng thái rõ và thời gian chờ để không nhảy liên tục",
      "Đưa âm thanh tạm vào bản thử đầu tiên và mời người làm âm thanh từ lúc chốt cơ chế"
    ],
    exercise: "Chọn một trận đánh hoặc một đoạn chơi của bạn. Viết danh sách 8–10 sự kiện âm thanh có đủ cột, sơ đồ trạng thái nhạc 3–4 trạng thái, và tính ngân sách số tiếng phát cùng lúc.",
    quiz: [
      { q: "Vì sao tiếng báo đòn đặc biệt quan trọng trong game hành động?", o: ["Vì tiếng luôn rẻ hơn làm hình", "Vì nó báo cả nguy hiểm ngoài tầm nhìn", "Vì người chơi thích nghe nhạc to", "Vì engine bắt buộc mọi hành động phải có tiếng"], a: 1, e: "Mắt chỉ nhìn một hướng, tai nghe mọi phía. Tiếng báo cho người chơi biết nguy hiểm ở sau lưng hoặc ngoài màn hình." },
      { q: "Mỗi dòng trong danh sách âm thanh nên là gì?", o: ["Một file âm thanh đã làm xong", "Một bản nhạc nền cho cả màn", "Một ghi chú cảm giác chung chung cho cả màn", "Một sự kiện kèm điều kiện phát"], a: 3, e: "Một sự kiện có thể gồm nhiều file biến thể; điều kiện phát, ưu tiên và số biến thể mới là thông tin để làm và gắn đúng." },
      { q: "Địch vừa thấy rồi lại mất dấu người chơi liên tục. Nhạc nên làm gì?", o: ["Chờ một lúc rồi mới hạ cường độ", "Đổi trạng thái ngay mỗi lần mất dấu", "Tắt hẳn nhạc cho đến hết màn chơi", "Phát to hơn để người chơi chú ý"], a: 0, e: "Không có thời gian chờ thì nhạc nhảy lên xuống liên tục, rất khó chịu. Cần chờ vài giây và chuyển ở điểm hợp nhạc." },
      { q: "Ngân sách 32 tiếng: nhạc 4, môi trường 6, người chơi 6, giao diện 2, thoại 2, dự phòng 2. Kẻ địch còn bao nhiêu?", o: ["8 tiếng", "12 tiếng", "10 tiếng", "14 tiếng"], a: 2, e: "4 + 6 + 6 + 2 + 2 + 2 = 22; 32 − 22 = 10 tiếng cho kẻ địch." },
      { q: "Phần mềm trung gian như FMOD hay Wwise giúp đội làm game điều gì?", o: ["Tự soạn nhạc thay cho người soạn nhạc", "Cho người làm âm thanh tự chỉnh, code chỉ gửi sự kiện", "Giảm dung lượng game xuống còn một nửa", "Thay thế hoàn toàn việc trộn âm và chỉnh âm lượng trong game"], a: 1, e: "Code gửi sự kiện và tham số; người làm âm thanh quyết định trong phần mềm đó phát gì, biến thể thế nào, nhạc đổi ra sao, không phải chờ lập trình." }
    ]
  };

  const s06 = {
    id: "s06", tier: 5, time: "50 phút",
    title: "Làm việc với lập trình: giới hạn kỹ thuật và cái giá của từng ý tưởng",
    summary: "Mỗi ý tưởng thiết kế đều tiêu một phần thời gian của mỗi khung hình, bộ nhớ và đường truyền mạng. Bài này dạy ngân sách khung hình, những lựa chọn thiết kế nào tốn kém, mạng ảnh hưởng tới cảm giác công bằng ra sao, cách viết đặc tả mà lập trình ước lượng được và nợ kỹ thuật.",
    goals: [
      "Tính ngân sách khung hình ở 60 và 30 khung/giây và chia nó cho các hệ thống",
      "Nhận ra các lựa chọn thiết kế tốn CPU, GPU, bộ nhớ và cách giảm chi phí mà người chơi không thấy",
      "Giải thích độ trễ mạng, máy chủ quyết định, đoán trước ở máy người chơi, tua lại, và chúng đổi thiết kế thế nào",
      "Viết đặc tả có số, trường hợp biên và tiêu chí nghiệm thu để lập trình ước lượng được"
    ],
    body: `
<h3>Ngân sách khung hình</h3>
<p>Game chạy 60 khung hình mỗi giây thì mỗi khung chỉ có 1000 ÷ 60 ≈ <b>16,7 ms</b>. Chạy 30 khung thì có ≈ <b>33,3 ms</b>. Trong khoảng đó, máy phải đọc nút bấm, chạy trí tuệ nhân tạo của địch (AI), tính vật lý, cập nhật hoạt ảnh, phát âm thanh và vẽ hình. Vượt ngân sách dù chỉ một chút thì khung bị trễ, người chơi thấy giật.</p>
<p>Máy có ba nguồn lực chính, mỗi nguồn hết theo một kiểu:</p>
<table><tr><th>Nguồn lực</th><th>Lo việc gì</th><th>Thiết kế nào làm tốn</th></tr>
<tr><td>CPU (bộ xử lý chính)</td><td>Luật chơi, AI, vật lý, hoạt ảnh, chuẩn bị lệnh vẽ</td><td>Nhiều kẻ địch cùng lúc, AI tính toán dày, nhiều vật thể vật lý, xác ngã tự do (ragdoll)</td></tr>
<tr><td>GPU (bộ xử lý hình)</td><td>Vẽ điểm ảnh, ánh sáng, bóng, hiệu ứng</td><td>Nhiều đèn đổ bóng, hiệu ứng trong suốt chồng lên nhau, độ phân giải cao</td></tr>
<tr><td>Bộ nhớ</td><td>Giữ hình, âm thanh, bản đồ đang dùng</td><td>Nhiều loại quái khác nhau trong một cảnh, kết cấu bề mặt lớn, bản đồ liền không màn tải</td></tr></table>
<p>Một con số hay gặp nữa là <b>số lệnh vẽ</b> (draw call): mỗi nhóm vật thể có chất liệu riêng thường cần một lệnh vẽ, và CPU phải chuẩn bị từng lệnh. Một căn phòng có 300 món đồ trang trí khác chất liệu có thể tốn hơn một quái trùm rất đẹp.</p>

<h3>Thiết kế nào tốn kém, và cách giảm chi phí</h3>
<ul>
<li><b>Số kẻ địch:</b> mỗi con có AI, hoạt ảnh, va chạm. Cách giảm: địch xa cập nhật AI thưa hơn, hoạt ảnh đơn giản hơn; giới hạn số con được tấn công cùng lúc (các con khác đi vòng chờ), vừa nhẹ máy vừa dễ chơi hơn.</li>
<li><b>Vật lý:</b> mọi thứ đổ vỡ được thì đẹp, nhưng mỗi mảnh vỡ là một vật thể phải tính. Cách giảm: mảnh vỡ biến mất sau vài giây, chỉ vật quan trọng với lối chơi mới tính vật lý thật.</li>
<li><b>Tầm nhìn xa và bản đồ liền:</b> thế giới mở không màn tải phải nạp dần dữ liệu từ ổ đĩa (streaming) trước khi người chơi tới nơi. Tốc độ di chuyển tối đa của người chơi quyết định phải nạp trước bao xa.</li>
<li><b>Hiệu ứng:</b> nhiều lớp hiệu ứng trong suốt chồng lên nhau ở cùng một chỗ trên màn hình là thứ ngốn GPU nhất trong các trận đánh đông.</li>
</ul>
<p>Điểm chung: <b>người chơi không thấy chi phí, chỉ thấy kết quả.</b> Hỏi lập trình “cái này tốn bao nhiêu và có cách nào rẻ hơn mà cảm giác vẫn vậy?” trước khi chốt.</p>

<h3>Game chơi qua mạng: độ trễ thay đổi thiết kế</h3>
<p>Tín hiệu đi từ máy người chơi tới máy chủ rồi quay về mất một khoảng thời gian gọi là <b>thời gian khứ hồi</b> (round-trip time, ping), thường vài chục tới vài trăm ms. Không cách nào bỏ được độ trễ đó, chỉ có cách giấu nó. Bốn ý cần nắm:</p>
<table><tr><th>Ý</th><th>Nghĩa bằng lời thường</th><th>Ảnh hưởng tới thiết kế</th></tr>
<tr><td>Máy chủ quyết định (server authority)</td><td>Kết quả cuối cùng (trúng hay trượt, ai chết) do máy chủ tính, không tin máy người chơi</td><td>Chống gian lận, nhưng mọi thứ phải chờ máy chủ xác nhận</td></tr>
<tr><td>Đoán trước ở máy người chơi (client prediction)</td><td>Máy người chơi làm ngay hành động của chính họ, rồi sửa nếu máy chủ nói khác</td><td>Điều khiển nhân vật mình thấy tức thì; thỉnh thoảng bị “giật về” khi đoán sai</td></tr>
<tr><td>Nội suy (interpolation)</td><td>Người chơi khác và địch được vẽ chậm lại một chút để chuyển động mượt</td><td>Bạn luôn thấy người khác ở vị trí hơi cũ</td></tr>
<tr><td>Bù trễ và tua lại (lag compensation, rollback)</td><td>Máy chủ tua lại thời gian để xem lúc bạn bắn thì mục tiêu ở đâu; game đối kháng tua lại và tính lại vài khung khi nhận nút bấm trễ</td><td>Người bắn thấy công bằng; người bị bắn đôi khi thấy “đã nấp rồi mà vẫn chết”</td></tr></table>
<p>Hệ quả cho designer:</p>
<ul>
<li><b>Ai được ưu tiên khi hai bên thấy khác nhau?</b> Ưu tiên người bắn (favor the shooter) hay người né là quyết định thiết kế về cảm giác công bằng, không chỉ kỹ thuật. Thường phải giới hạn khoảng tua lại tối đa.</li>
<li><b>Đòn cần phản xạ cực nhanh khó công bằng qua mạng.</b> Cửa sổ đỡ đòn 2–3 khung chơi một mình thì vui, qua mạng 150 ms thì như xổ số. Game nhiều người thường cần khởi động dài hơn và cửa sổ rộng hơn.</li>
<li><b>Thứ gì cần đồng bộ thì tốn đường truyền.</b> Xác ngã tự do, mảnh vỡ, đạn bay chậm: cái nào ảnh hưởng luật chơi phải đồng bộ, cái nào chỉ để đẹp thì để mỗi máy tự tính.</li>
</ul>

<h3>Viết đặc tả mà lập trình ước lượng được</h3>
<p>Lập trình không ước lượng được câu “nhân vật đỡ đòn mượt mà”. Họ ước lượng được khi đặc tả có:</p>
<ol>
<li><b>Mục tiêu một câu:</b> tính năng này cho người chơi cảm giác gì, giải quyết vấn đề gì.</li>
<li><b>Luật bằng số:</b> cửa sổ bao nhiêu khung, sát thương bao nhiêu, thời gian hồi bao lâu.</li>
<li><b>Trường hợp biên:</b> hai đòn tới cùng lúc thì sao, đang rơi thì có đỡ được không, mạng trễ thì ai quyết.</li>
<li><b>Núm chỉnh:</b> những con số designer muốn tự chỉnh mà không cần nhờ lập trình.</li>
<li><b>Phụ thuộc:</b> cần hoạt ảnh nào, âm thanh nào, hệ thống nào làm trước.</li>
<li><b>Tiêu chí nghiệm thu:</b> thử thế nào thì coi là xong.</li>
<li><b>Ngoài phạm vi:</b> điều cố ý không làm ở bản này.</li>
</ol>

<h3>Nợ kỹ thuật</h3>
<p><b>Nợ kỹ thuật</b> (technical debt) là các lối tắt để kịp hạn: viết cứng một con số vào code, chép một đoạn code cho quái mới thay vì làm cho dùng chung. Giống nợ tiền, nó có lãi: mỗi lần sửa sau đó chậm hơn và dễ sinh lỗi hơn. Designer tạo nợ nhiều hơn mình nghĩ, ví dụ “làm tạm cho buổi trình diễn thôi” rồi giữ luôn. Cách làm việc tốt: chấp nhận nợ có ý thức, ghi lại, và cùng lập trình dành một phần thời gian mỗi đợt để trả.</p>

<div class="deep">
<h3>Vì sao giới hạn kỹ thuật ảnh hưởng tới cảm giác: góc nhìn nhận thức</h3>
<p><b>Ngưỡng “tức thì”.</b> Jakob Nielsen (1993) tóm tắt rằng phản hồi trong khoảng 0,1 giây cho người dùng cảm giác hệ thống phản ứng tức thì. Trong game hành động, người chơi còn nhạy hơn thế với nhân vật của chính mình: độ trễ giữa nút bấm và chuyển động cộng dồn từ nhiều chỗ (đọc nút, xử lý, vẽ, màn hình), và khi tổng đó tăng thì điều khiển thấy “nặng, lười”.</p>
<p><b>Đều quan trọng hơn nhanh.</b> Người chơi quen với một nhịp ổn định. Game chạy đều 30 khung thường dễ chịu hơn game nhảy liên tục giữa 40 và 60, vì não dự đoán chuyển động theo nhịp và mỗi lần nhịp vỡ là một lần “vấp”.</p>
<p><b>Người chơi đổ lỗi cho game.</b> Khi chết vì độ trễ mạng, người chơi không nghĩ “ping cao”, họ nghĩ “game xử ép”. Cảm giác bất công làm người ta bỏ game nhanh hơn cả việc thua. Vì vậy quyết định ai được ưu tiên khi hai màn hình thấy khác nhau là một quyết định về tâm lý.</p>
<div class="case"><b>Case study: Overwatch và chuyện “ưu tiên người bắn”</b><p>Trong bài nói “Overwatch Gameplay Architecture and Netcode” (GDC 2017), Timothy Ford trình bày cách game dùng đoán trước ở máy người chơi để điều khiển tức thì và máy chủ quyết định để công bằng. Trong video cập nhật dành cho người chơi năm 2016 về mã mạng, Blizzard (Timothy Ford và Philip Orwig) giải thích Overwatch chọn ưu tiên người bắn: nếu trên màn hình của bạn tâm ngắm nằm trên mục tiêu thì phát bắn được tính, dù trên máy đối phương họ đã kịp nấp. Hệ quả là người bị bắn đôi khi thấy mình “chết sau bức tường”, nên khoảng tua lại phải có giới hạn. Đây là một ví dụ rõ: giới hạn kỹ thuật buộc designer chọn ai được cảm thấy công bằng hơn.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Máy bây giờ mạnh, không cần lo.”</b> Máy mạnh hơn thì người chơi cũng đòi nhiều hơn: độ phân giải cao hơn, nhiều địch hơn, thế giới lớn hơn. Ngân sách luôn chật.</li>
<li><b>“Mạng là việc của lập trình.”</b> Cửa sổ né, cửa sổ đỡ, ai thắng khi hai đòn chạm cùng lúc đều đổi khi có độ trễ. Đó là luật chơi.</li>
<li><b>“Ước lượng sai là do lập trình chậm.”</b> Phần lớn ước lượng sai đến từ đặc tả thiếu trường hợp biên và đổi yêu cầu giữa chừng.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Số lượng và chất lượng:</b> 60 địch đơn giản hay 15 địch thông minh. Cả hai đều có thể đúng, tuỳ cảm giác bạn muốn.</li>
<li><b>Tốc độ khung và độ đẹp:</b> game hành động thường ưu tiên 60 khung; game kể chuyện chậm có thể chọn 30 khung để đẹp hơn.</li>
<li><b>Công bằng cho người bắn và cho người né:</b> không thể làm cả hai cùng thấy đúng hoàn toàn; chỉ có thể chọn và giới hạn thiệt hại.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: đưa một ý tưởng qua bài kiểm kỹ thuật</h3>
<ol>
<li><b>Hỏi sớm, trước khi hứa với ai:</b> mang bản phác ý tưởng tới lập trình, hỏi “phần nào tốn nhất, phần nào rủi ro nhất?”.</li>
<li><b>Ghi ra con số tối đa:</b> nhiều nhất bao nhiêu địch, bao nhiêu hiệu ứng, tốc độ di chuyển nhanh nhất, trong tình huống tệ nhất.</li>
<li><b>Chia ngân sách khung hình</b> cùng lập trình cho từng hệ thống, giữ một phần dự phòng.</li>
<li><b>Nếu có mạng:</b> chốt cái gì máy chủ quyết, cái gì máy người chơi đoán trước, ưu tiên ai khi lệch, tua lại tối đa bao lâu.</li>
<li><b>Viết đặc tả đủ 7 phần</b> và cùng lập trình chia việc nhỏ để ước lượng.</li>
<li><b>Thử trong tình huống tệ nhất</b> trên máy yếu nhất cần hỗ trợ, với độ trễ mạng giả lập.</li>
</ol>
<h3>Ví dụ làm mẫu: game hợp tác “Hội Săn Đầm Lầy”</h3>
<p>Game giả định: ARPG 4 người chơi cùng săn quái lớn qua mạng, mục tiêu 60 khung/giây.</p>
<p><b>Chia ngân sách CPU 16,7 ms (con số minh hoạ):</b></p>
<table><tr><th>Hệ thống</th><th>ms</th></tr>
<tr><td>Luật chơi và nhân vật</td><td>3,0</td></tr>
<tr><td>AI kẻ địch</td><td>2,5</td></tr>
<tr><td>Vật lý</td><td>2,0</td></tr>
<tr><td>Hoạt ảnh</td><td>2,5</td></tr>
<tr><td>Âm thanh</td><td>1,0</td></tr>
<tr><td>Chuẩn bị lệnh vẽ</td><td>3,0</td></tr>
<tr><td>Dự phòng</td><td>2,7</td></tr>
<tr><td><b>Tổng</b></td><td><b>16,7</b></td></tr></table>
<p><b>Bài toán AI:</b> mỗi con địch tốn 0,05 ms mỗi lần cập nhật. Designer muốn 60 con. Cập nhật mọi con mỗi khung: 60 × 0,05 = <b>3,0 ms</b>, vượt ngân sách 2,5 ms. Cách sửa: 20 con gần cập nhật mỗi khung (20 × 0,05 = 1,0 ms), 40 con xa cập nhật mỗi 4 khung, chia đều cho các khung (40 × 0,05 ÷ 4 = 0,5 ms) → <b>1,5 ms</b>, còn dư 1 ms. Con xa phản ứng chậm hơn khoảng 4 × 16,7 ≈ 67 ms, người chơi gần như không thấy.</p>
<p><b>Bài toán nạp bản đồ:</b> mỗi ô bản đồ rộng 100 m, nạp mất 4 giây. Thú cưỡi chạy 20 m/giây → trong 4 giây đi 80 m, nhỏ hơn 100 m nên kịp nạp. Nếu thêm kỹ năng tăng tốc lên 30 m/giây → 120 m, vượt 100 m, người chơi sẽ thấy cảnh hiện ra muộn. Ý tưởng tăng tốc phải đi kèm giảm thời gian nạp hoặc nạp trước xa hơn.</p>
<p><b>Bài toán bộ nhớ:</b> một kết cấu bề mặt 2048 × 2048 điểm ảnh, 4 byte mỗi điểm = 16.777.216 byte = <b>16 MiB</b> khi chưa nén. Nén 1 byte mỗi điểm còn 4 MiB, cộng các bản thu nhỏ (mipmap, thêm khoảng một phần ba) ≈ 5,3 MiB. Mỗi loại quái có 3 kết cấu như vậy ≈ 16 MiB, nên một cảnh có 12 loại quái khác nhau tốn khoảng 192 MiB chỉ cho kết cấu của quái. Đây là lý do giới hạn số loại quái trong một khu vực.</p>
<p><b>Bài toán mạng:</b> thời gian khứ hồi 120 ms → một chiều khoảng 60 ms. Máy chủ cập nhật 30 lần/giây (mỗi lần 33,3 ms), người chơi vẽ người khác chậm 2 lần cập nhật để mượt = 66,7 ms. Vậy con trùm mà bạn thấy chậm hơn thực tế khoảng 60 + 66,7 = <b>126,7 ms</b>. Đòn trùm khởi động 400 ms → cửa sổ thật còn 400 − 126,7 = 273,3 ms, trừ thời gian bắt đầu né 50 ms còn 223,3 ms, <b>thấp hơn</b> phản xạ khoảng 250 ms. Hai cách sửa: kéo khởi động lên 500 ms khi chơi mạng (còn 323,3 ms), hoặc để máy người chơi tự quyết việc né đòn của quái (ưu tiên người né, hợp với game hợp tác vì không có đối thủ người bị thiệt).</p>
<p><b>Trích đặc tả “Né đòn khi chơi mạng”:</b> mục tiêu: người chơi né trên màn hình mình thì không bị trúng · luật: máy người chơi báo né thành công, máy chủ chấp nhận nếu lệch không quá 150 ms · trường hợp biên: nếu lệch hơn 150 ms thì tính trúng và hiện chữ báo · núm chỉnh: ngưỡng 150 ms · nghiệm thu: giả lập 200 ms khứ hồi, 10 lần né đúng lúc trên màn hình thì cả 10 lần không trúng.</p>
<h3>Mổ xẻ: tua lại trong game đối kháng</h3>
<ul>
<li><b>Chuyện gì xảy ra:</b> với cách tua lại (rollback, phổ biến nhờ GGPO của Tony Cannon), máy bạn chạy ngay theo nút của bạn và đoán nút đối thủ; khi nút thật tới trễ, game tua lại vài khung và tính lại.</li>
<li><b>Vì sao hiệu quả:</b> điều khiển của chính mình luôn tức thì, nên cảm giác như chơi cạnh nhau; chỉ đối thủ đôi khi “nhảy” một chút.</li>
<li><b>Cái giá:</b> game phải tính lại nhiều khung trong một khung, nên logic phải rất nhẹ và tách khỏi phần vẽ; thiết kế đòn cũng phải chịu được việc vài khung đầu bị tua.</li>
<li><b>Bài học:</b> một quyết định kỹ thuật lớn có thể là điều kiện để cả thể loại chơi được qua mạng; designer cần biết nó tồn tại để đặt ra yêu cầu đúng.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul>
<li>Hứa với cả đội “trận này 100 địch” trước khi hỏi lập trình.</li>
<li>Thêm kỹ năng tăng tốc mà không nghĩ tới việc nạp bản đồ.</li>
<li>Thiết kế cửa sổ đỡ 2 khung cho game chơi mạng.</li>
<li>Đặc tả chỉ có cảm giác, không có số, không có trường hợp biên.</li>
<li>Gọi mọi lối tắt là “tạm thời” rồi không ai ghi lại để trả.</li>
</ul>
<h3>Bảng kiểm kỹ thuật cho một tính năng</h3>
<ul>
<li>Đã hỏi lập trình chi phí và rủi ro trước khi chốt</li>
<li>Có con số tối đa trong tình huống tệ nhất</li>
<li>Có ngân sách khung hình và phần dự phòng</li>
<li>Nếu chơi mạng: rõ ai quyết, ai được ưu tiên, tua lại tối đa bao lâu</li>
<li>Đặc tả có đủ 7 phần</li>
<li>Nợ kỹ thuật được ghi lại kèm kế hoạch trả</li>
</ul>
</div>`,
    takeaways: [
      "Mỗi khung chỉ có khoảng 16,7 ms ở 60 khung/giây (33,3 ms ở 30); mọi ý tưởng đều tiêu một phần trong đó",
      "Nhiều địch, nhiều vật lý, nhiều hiệu ứng, di chuyển nhanh trong thế giới liền đều có giá; hỏi cách rẻ hơn mà cảm giác vẫn vậy",
      "Độ trễ mạng không bỏ được, chỉ giấu được; chọn ai được ưu tiên khi hai màn hình lệch nhau là quyết định thiết kế",
      "Đặc tả có số, trường hợp biên, núm chỉnh và tiêu chí nghiệm thu thì lập trình mới ước lượng đúng"
    ],
    exercise: "Chọn một tính năng trong game của bạn. Ghi con số tối đa trong tình huống tệ nhất, ước lượng nó tiêu bao nhiêu ms nếu được cho số mỗi đơn vị, và viết đặc tả đủ 7 phần. Nếu game chơi mạng, ghi rõ ai quyết định và ai được ưu tiên.",
    quiz: [
      { q: "Ở 30 khung hình mỗi giây, mỗi khung có khoảng bao nhiêu thời gian?", o: ["16,7 ms", "60 ms", "8,3 ms", "33,3 ms"], a: 3, e: "1000 ÷ 30 ≈ 33,3 ms. Ở 60 khung là 16,7 ms; ở 120 khung là 8,3 ms." },
      { q: "Mỗi con địch tốn 0,05 ms AI. 20 con gần cập nhật mỗi khung, 40 con xa cập nhật mỗi 4 khung. Trung bình mỗi khung tốn bao nhiêu?", o: ["3,0 ms", "1,5 ms", "1,0 ms", "2,5 ms"], a: 1, e: "20 × 0,05 = 1,0 ms; 40 × 0,05 ÷ 4 = 0,5 ms; tổng 1,5 ms." },
      { q: "“Ưu tiên người bắn” trong game bắn súng qua mạng có cái giá gì?", o: ["Người bắn thấy mình bắn trượt nhiều hơn hẳn trước", "Máy chủ không cần quyết định gì nữa", "Người bị bắn đôi khi thấy chết sau chỗ nấp", "Game không thể chạy được 60 khung"], a: 2, e: "Máy chủ tua lại để xét theo màn hình người bắn, nên người bị bắn có thể đã nấp trên màn hình của họ. Vì vậy phải giới hạn khoảng tua lại." },
      { q: "Ô bản đồ 100 m, nạp mất 4 giây. Tốc độ nào khiến cảnh hiện ra muộn?", o: ["30 m/giây", "20 m/giây", "15 m/giây", "25 m/giây"], a: 0, e: "30 × 4 = 120 m, vượt 100 m. 25 × 4 = 100 m là vừa khít, các tốc độ thấp hơn đều kịp." },
      { q: "Đặc tả nào lập trình dễ ước lượng nhất?", o: ["Đỡ đòn phải thật mượt và đã tay", "Đỡ đòn giống game nổi tiếng kia", "Đỡ đòn nhanh, đẹp, có hiệu ứng ngầu", "Cửa sổ 8 khung, có trường hợp biên"], a: 3, e: "Số cụ thể và trường hợp biên cho lập trình biết chính xác phải làm gì; tính từ và so sánh mơ hồ thì không ước lượng được." }
    ]
  };

  [s04, s05, s06].forEach((l) => { if (!G.lessons.find((x) => x.id === l.id)) G.lessons.push(l); });

  G.practice = G.practice || {};
  G.practice.s04 = {
    ex: { title: "Yêu cầu art cho “Sói Than” trên một trang", html: `
<p><b>Chức năng:</b> quái lao thẳng, dạy người chơi né khi thấy nó hạ thấp người.</p>
<p><b>Bóng dáng và tỉ lệ:</b> thân dài, thấp, cao 1,1 m (0,6 lần nhân vật), tầm lao 4 m; lưng cong lên khi khởi động.</p>
<p><b>Báo đòn:</b> khe than trên lưng sáng cam từ khung đầu tiên của khởi động.</p>
<ul><li>Khởi động 24 khung (≈ 400 ms) · ra đòn 6 khung (≈ 100 ms) · thu hồi 30 khung (500 ms)</li>
<li>Phản xạ 250 ms + né 50 ms = 300 ms, dư 100 ms</li>
<li>Thu hồi 500 ms: người chơi phạt được 2 đòn nhẹ</li>
<li>Chi phí ≈ 32 người-ngày; đổi bóng dáng sau khi xong hoạt ảnh ≈ 23 người-ngày</li></ul>` },
    steps: [
      "Viết chức năng của kẻ địch trong lối chơi bằng một câu",
      "Ghi bóng dáng, tỉ lệ bằng số, tầm đánh, phần cố định và phần tự do",
      "Lập bảng khung đòn cho đòn chính và kiểm người chơi có kịp né, phạt được mấy đòn",
      "Ước lượng chi phí theo từng bước và tính cái giá nếu đổi bóng dáng muộn",
      "Viết 3 góp ý mẫu theo mục tiêu cho bản phác"
    ],
    fields: [["Chức năng và bóng dáng", "", 3], ["Tỉ lệ, tầm đánh, phần cố định / tự do", "", 3], ["Bảng khung đòn và phép kiểm phản xạ", "", 5], ["Chi phí và 3 góp ý mẫu", "", 4]],
    check: ["Câu đầu nói chức năng, không nói vẻ ngoài", "Tỉ lệ và tầm đánh có số", "Khởi động đủ cho phản xạ khoảng 250 ms cộng thời gian né", "Có bảng chi phí và cái giá của việc sửa muộn", "Góp ý nêu vấn đề, không ra lệnh cách sửa"]
  };
  G.practice.s05 = {
    ex: { title: "Phần âm thanh của “Giếng Sâu” tóm tắt", html: `
<p><b>Thông tin cần báo bằng tiếng:</b> Kẻ Nghe đã nghe thấy mình · mình đang gây ồn bao nhiêu · Kẻ Nghe đang ở gần.</p>
<ul><li>ke_nghe_ngoanh · 600 ms trước cú lao · báo trước · ưu tiên 1 · 3 biến thể</li>
<li>buoc_chan_da · mỗi bước, to gấp đôi khi chạy · xác nhận · ưu tiên 2 · 6 biến thể</li>
<li>giot_nuoc · 4–9 giây một lần, tắt khi Kẻ Nghe dưới 10 m · không khí · ưu tiên 5 · 4 biến thể</li></ul>
<p><b>Nhạc:</b> Khám phá → Nghi ngờ (dưới 30 m) → Bị săn (lao tới) → Sau nguy hiểm (mất dấu 8 giây, về Khám phá sau 20 giây).</p>
<p><b>Ngân sách:</b> 32 tiếng = nhạc 4 + môi trường 6 + người chơi 6 + kẻ địch 10 + giao diện 2 + thoại 2 + dự phòng 2. 160 file ≈ 6,7 ngày công, ≈ 23 MB chưa nén.</p>` },
    steps: [
      "Liệt kê thông tin người chơi cần biết và đánh dấu cái nào cần tiếng",
      "Viết 8–10 sự kiện âm thanh có đủ cột",
      "Vẽ sơ đồ trạng thái nhạc 3–4 trạng thái, có thời gian chờ",
      "Chia ngân sách số tiếng phát cùng lúc và tính số file, thời gian làm",
      "Thử nhắm mắt nghe và tắt tiếng chơi, ghi lại thông tin bị mất"
    ],
    fields: [["Thông tin cần báo bằng tiếng", "", 3], ["Danh sách sự kiện (sự kiện · điều kiện · chức năng · ưu tiên · biến thể)", "", 6], ["Sơ đồ trạng thái nhạc", "", 4], ["Ngân sách tiếng, số file, thời gian làm", "", 3]],
    check: ["Mỗi nguy hiểm có tiếng báo riêng và ưu tiên cao", "Danh sách liệt kê sự kiện, có điều kiện phát", "Nhạc có thời gian chờ trước khi hạ", "Ngân sách tiếng cộng đúng tổng", "Thông tin quan trọng có cả kênh hình"]
  };
  G.practice.s06 = {
    ex: { title: "Bài kiểm kỹ thuật cho “Hội Săn Đầm Lầy”", html: `
<p><b>Ngân sách CPU 16,7 ms:</b> luật chơi 3,0 · AI 2,5 · vật lý 2,0 · hoạt ảnh 2,5 · âm thanh 1,0 · lệnh vẽ 3,0 · dự phòng 2,7.</p>
<ul><li>AI 60 địch: 20 gần mỗi khung (1,0 ms) + 40 xa mỗi 4 khung (0,5 ms) = 1,5 ms</li>
<li>Nạp bản đồ: 20 m/giây × 4 giây = 80 m &lt; 100 m, kịp; 30 m/giây thì 120 m, không kịp</li>
<li>Mạng: trễ hình 60 + 66,7 = 126,7 ms; khởi động 400 ms còn 223,3 ms sau khi trừ né 50 ms, chưa đủ</li>
<li>Sửa: khởi động 500 ms khi chơi mạng, hoặc máy người chơi tự quyết việc né (chấp nhận lệch tới 150 ms)</li></ul>` },
    steps: [
      "Ghi con số tối đa trong tình huống tệ nhất của tính năng",
      "Chia ngân sách khung hình và tính chi phí, tìm cách giảm nếu vượt",
      "Nếu chơi mạng: ghi ai quyết, ai được ưu tiên, tính cửa sổ phản ứng còn lại",
      "Viết đặc tả đủ 7 phần",
      "Ghi các lối tắt đã chấp nhận và kế hoạch trả nợ"
    ],
    fields: [["Con số tối đa và chi phí ước lượng", "", 4], ["Cách giảm chi phí mà cảm giác vẫn vậy", "", 3], ["Mạng: ai quyết, ai được ưu tiên, cửa sổ còn lại", "", 4], ["Đặc tả 7 phần (tóm tắt)", "", 6]],
    check: ["Có con số tối đa và phép tính ms", "Tổng ngân sách không vượt 16,7 ms (hoặc 33,3 ms)", "Đã tính độ trễ hiển thị và cửa sổ phản ứng nếu chơi mạng", "Đặc tả có trường hợp biên và tiêu chí nghiệm thu", "Có ghi nợ kỹ thuật"]
  };

  G.fieldHelp = G.fieldHelp || {};
  Object.assign(G.fieldHelp, {
    s04: [
      ["Kẻ địch này dạy người chơi điều gì? Nếu tô đen toàn bộ, nó khác các kẻ địch khác ở đâu?", "Quái chắn khiên, dạy đánh vòng sau lưng. Bóng dáng: tấm khiên to hơn nửa người, đứng thẳng, khác hẳn quái lao thấp."],
      ["Cao bao nhiêu so với nhân vật? Tầm đánh bao xa? Art không được đổi gì, được tự do gì?", "Cao 2,2 m (gần 1,2 lần nhân vật), đập khiên tầm 2 m. Cố định: khiên che phía trước, lưng hở. Tự do: hoa văn khiên, giáp, màu phụ."],
      ["Khởi động, ra đòn, thu hồi bao nhiêu khung? Phản xạ 250 ms cộng thời gian né có lọt không? Phạt được mấy đòn?", "Đập khiên: khởi động 30 khung (500 ms), ra đòn 6 (100 ms), thu hồi 36 (600 ms). Cần 250 + 50 = 300 ms, dư 200 ms. Thu hồi 600 ms đủ 2 đòn nhẹ (chạm ở 133 ms và 466 ms)."],
      ["Mỗi bước tốn bao nhiêu người-ngày? Đổi bóng dáng sau khi xong hoạt ảnh tốn bao nhiêu? Góp ý nào nói vấn đề chứ không ra lệnh?", "Ý tưởng 2, dựng 6, xương 3, hoạt ảnh 10 × 1,5 = 15, đưa vào game 3 → 29. Đổi muộn ≈ 6 + 3 + 9 + 3 = 21. Góp ý: “Cách 10 m tôi không thấy lưng hở”; “Khởi động chưa thấy tay nâng khiên ở khung đầu”."]
    ],
    s05: [
      ["Người chơi cần biết những gì mà không phải lúc nào cũng nhìn thấy?", "Trùm sắp đập đất · mình vừa đỡ thành công · thể lực sắp hết · có quái nhỏ sau lưng."],
      ["Mỗi sự kiện phát khi nào chính xác? Ưu tiên mấy? Cần bao nhiêu biến thể?", "trum_dap_bao · khung đầu của khởi động · báo trước · ưu tiên 1 · 2 biến thể\ndo_thanh_cong · khung đỡ trúng · xác nhận · ưu tiên 2 · 4 biến thể\ntho_doc · thể lực dưới 20% · xác nhận · ưu tiên 3 · 3 biến thể"],
      ["Có những trạng thái nhạc nào? Vào, ra khi nào? Chờ bao lâu trước khi hạ?", "Thường (nền đệm) → Giao chiến (thêm bộ gõ khi có địch trong 15 m) → Trùm giai đoạn 2 (thêm kèn khi máu trùm dưới 50%). Hết địch 6 giây mới hạ, chuyển ở cuối câu nhạc."],
      ["Chia số tiếng phát cùng lúc thế nào? Bao nhiêu file, mất bao lâu làm?", "24 tiếng: nhạc 3, môi trường 4, người chơi 5, địch 8, giao diện 2, dự phòng 2 = 24. 5 loại quái × 4 sự kiện × 3 biến thể = 60 file × 20 phút = 1.200 phút = 20 giờ = 2,5 ngày công."]
    ],
    s06: [
      ["Trong tình huống tệ nhất có bao nhiêu thứ cùng lúc? Mỗi thứ tốn bao nhiêu?", "Đánh trùm: 1 trùm + 12 quái nhỏ + 4 người chơi. AI 0,05 ms/con → 13 × 0,05 = 0,65 ms. Hiệu ứng: tối đa 30 hệ hạt cùng lúc."],
      ["Có cách nào rẻ hơn mà người chơi không thấy khác?", "Quái nhỏ ngoài 25 m cập nhật AI mỗi 3 khung; mảnh vỡ tự biến mất sau 4 giây; chỉ 3 quái được tấn công cùng lúc."],
      ["Máy chủ quyết điều gì? Máy người chơi đoán trước điều gì? Lệch thì ưu tiên ai? Cửa sổ phản ứng còn bao nhiêu?", "Máy chủ quyết sát thương và máu trùm. Máy người chơi đoán trước di chuyển và tự quyết việc né (chấp nhận lệch 150 ms). Khứ hồi 100 ms: trễ hình 50 + 66,7 = 116,7 ms; khởi động 500 ms còn 383,3 ms."],
      ["Mục tiêu, luật bằng số, trường hợp biên, núm chỉnh, phụ thuộc, nghiệm thu, ngoài phạm vi?", "Mục tiêu: đỡ đúng lúc thấy đã tay · luật: cửa sổ 8 khung, choáng trùm 1,5 giây · biên: hai đòn cùng khung thì đỡ đòn đầu · núm: cửa sổ, thời gian choáng · phụ thuộc: hoạt ảnh đỡ, tiếng đỡ · nghiệm thu: 10 lần đỡ đúng khung đều thành công · ngoài phạm vi: đỡ đạn bay."]
    ]
  });

  G.references = G.references || {};
  G.references.s04 = {
    play: ["Team Fortress 2 (9 lớp nhân vật đọc được bằng bóng dáng)", "Dark Souls (hoạt ảnh đòn của người chơi là sự cam kết)", "Hollow Knight (khởi động của trùm rõ, đọc được trong 2D)"],
    read: ["The Illusion of Life – Frank Thomas, Ollie Johnston (nguyên lý báo trước)", "The Animator's Survival Kit – Richard Williams (nhịp và khoảng cách khung)", "Stylization with a Purpose: The Illustrative World of Team Fortress 2 – Mitchell, Francke, Eng (NPAR 2007)"]
  };
  G.references.s05 = {
    play: ["The Last of Us (tiếng lách cách của Clicker là luật chơi)", "Left 4 Dead (mỗi địch đặc biệt có tiếng báo riêng)", "Inside (âm thanh và im lặng dẫn cảm xúc gần như không cần nhạc)"],
    read: ["Game Sound – Karen Collins (MIT Press, 2008)", "Writing Interactive Music for Video Games – Michael Sweet (2014)", "Tài liệu chính thức của FMOD và Wwise (sự kiện, tham số, nhạc đổi theo tình huống)"]
  };
  G.references.s06 = {
    play: ["Overwatch (ưu tiên người bắn khi chơi mạng)", "Một game đối kháng có chế độ chơi mạng dùng tua lại (để cảm nhận độ trễ được giấu thế nào)", "Một game thế giới mở có thú cưỡi nhanh (để ý cảnh xa hiện ra khi phi nhanh)"],
    read: ["Game Engine Architecture – Jason Gregory (vòng lặp game, ngân sách khung)", "Game Programming Patterns – Robert Nystrom (bản web miễn phí)", "Latency Compensating Methods in Client/Server In-game Protocol Design and Optimization – Yahn Bernier (GDC 2001)", "Overwatch Gameplay Architecture and Netcode – Timothy Ford (GDC 2017)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      illusionLife: { t: "The Illusion of Life: Disney Animation", by: "Frank Thomas, Ollie Johnston", y: 1981 },
      animSurvival: { t: "The Animator's Survival Kit", by: "Richard Williams", y: 2001 },
      collinsSound: { t: "Game Sound: An Introduction to the History, Theory, and Practice of Video Game Music and Sound Design (MIT Press)", by: "Karen Collins", y: 2008 },
      sweetMusic: { t: "Writing Interactive Music for Video Games: A Composer's Guide", by: "Michael Sweet", y: 2014 },
      cherry53: { t: "Some experiments on the recognition of speech, with one and with two ears (Journal of the Acoustical Society of America)", by: "E. Colin Cherry", y: 1953 },
      fmod: { t: "FMOD (audio middleware)", by: "Firelight Technologies", url: "https://www.fmod.com" },
      wwise: { t: "Wwise (audio middleware)", by: "Audiokinetic", url: "https://www.audiokinetic.com" },
      gregory: { t: "Game Engine Architecture (3rd edition)", by: "Jason Gregory", y: 2018 },
      bernier01: { t: "Latency Compensating Methods in Client/Server In-game Protocol Design and Optimization (GDC)", by: "Yahn W. Bernier, Valve", y: 2001 },
      ford17: { t: "Overwatch Gameplay Architecture and Netcode (GDC)", by: "Timothy Ford, Blizzard Entertainment", y: 2017 },
      ggpo12: { t: "Fight the Lag! The Trick Behind GGPO's Low-Latency Netcode (Game Developer Magazine)", by: "Tony Cannon", y: 2012 }
    });
    I.s04 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.illusionLife, S.animSurvival, S.tf2].filter(Boolean) };
    I.s05 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.collinsSound, S.sweetMusic, S.cherry53, S.fmod, S.wwise].filter(Boolean) };
    I.s06 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.gregory, S.gpp, S.nielsenTime, S.bernier01, S.ford17, S.ggpo12].filter(Boolean) };
  }
})();
