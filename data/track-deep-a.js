// Đào sâu bài chuyên ngành: Systems, Combat, Economy.
(function (D) {

  // ───── SYSTEMS ─────
  D("sy1", `
<h3>Đào sâu: senior viết spec khác junior ở đâu</h3>
<p>Junior viết spec để <b>mô tả</b> tính năng. Senior viết spec để <b>trả lời trước</b> mọi câu hỏi mà lập trình viên, QA và người chỉnh số sau này sẽ hỏi. Quy trình thường gặp ở studio:</p>
<ol>
<li><b>Liệt kê sự kiện trước, trạng thái sau.</b> Sự kiện (event) là thứ xảy ra trong một khoảnh khắc: bị đánh, hết giờ, rời khu vực. Điều kiện là thứ đúng trong một khoảng: đang đứng trong nước. Lẫn hai thứ này là nguồn lỗi số một.</li>
<li><b>Lập bảng trạng thái × sự kiện.</b> 5 trạng thái × 6 sự kiện = 30 ô. Senior điền đủ 30 ô; ô nào không có gì xảy ra thì ghi rõ “bỏ qua”, để không ai phải đoán.</li>
<li><b>Chia hằng số và tham số.</b> Thứ designer sẽ chỉnh, hoặc có nhiều biến thể, mới đưa ra bảng. Thứ không bao giờ đổi thì để trong code.</li>
<li><b>Chốt quy ước dữ liệu:</b> ID, đơn vị, giá trị mặc định, khoảng hợp lệ (nhỏ nhất – lớn nhất), ai là người sở hữu bảng.</li>
<li><b>Viết thứ tự xử lý</b> khi hai sự kiện rơi vào cùng một khung hình (ví dụ chết và được hồi máu cùng lúc).</li>
<li><b>Đọc ngược:</b> nhờ lập trình viên kể lại spec bằng lời của họ trước khi viết code. Chỗ họ kể sai là chỗ spec viết mơ hồ.</li>
</ol>
<p><b>Đánh đổi:</b> đưa mọi thứ ra bảng nghe có vẻ linh hoạt, nhưng một bảng 80 cột thì không ai dám chỉnh. Quy tắc thực dụng: một con số được đưa ra bảng khi nó đã phải chỉnh ít nhất hai lần, hoặc có từ ba biến thể trở lên.</p>

<h3>Ví dụ làm mẫu: hệ thống hiệu ứng theo thời gian</h3>
<p>Hiệu ứng như bỏng, độc, chảy máu gây sát thương theo từng nhịp (tick). Luật chung viết một lần: “cứ mỗi <code>tick_s</code> giây gây <code>tick_dmg</code> sát thương, trong <code>duration_s</code> giây; nhịp đầu tiên xảy ra sau một khoảng nhịp, không phải ngay lúc trúng”. Số nhịp = thời lượng ÷ khoảng nhịp.</p>
<table><tr><th>ID</th><th>Sát thương/nhịp</th><th>Nhịp (giây)</th><th>Thời lượng (giây)</th><th>Cộng dồn</th><th>Tối đa</th><th>Tổng 1 lần trúng</th><th>Sát thương/giây tối đa</th></tr>
<tr><td>fx_burn</td><td>5</td><td>0,5</td><td>4</td><td>làm mới thời lượng</td><td>1</td><td>8 nhịp × 5 = 40</td><td>10</td></tr>
<tr><td>fx_poison</td><td>3</td><td>1,0</td><td>10</td><td>thêm tầng, mỗi tầng tự đếm giờ</td><td>5</td><td>10 nhịp × 3 = 30</td><td>5 × 3 = 15</td></tr>
<tr><td>fx_bleed</td><td>8</td><td>1,0</td><td>3</td><td>độc lập</td><td>3</td><td>3 nhịp × 8 = 24</td><td>3 × 8 = 24</td></tr></table>
<p>Cột “Cộng dồn” chính là chỗ junior hay bỏ trống. Với bỏng “làm mới thời lượng”: trúng lúc giây 0 và giây 3 thì lửa cháy tới giây 7, đồng hồ nhịp không đặt lại, nên có các nhịp ở 0,5; 1,0; … 7,0 = 14 nhịp = 70 sát thương, chứ không phải 2 × 40 = 80. Hai cách hiểu chênh nhau 10 sát thương mỗi lần, đủ để cân bằng lệch hẳn.</p>
<p>Trường hợp biên phải ghi: kẻ địch chết giữa chừng thì hiệu ứng có lan sang ai không; thuốc hồi máu có xoá hiệu ứng không; kẻ địch miễn nhiễm lửa khi đang cháy thì sao; lưu game khi đang trúng độc thì nạp lại còn bao nhiêu giây.</p>

<div class="case"><b>Tham khảo: “Game Programming Patterns” (Robert Nystrom)</b><p>Chương “State” mở đầu bằng một nhân vật dùng nhiều biến đúng/sai (đang nhảy, đang cúi…) và cho thấy các biến này tạo ra lỗi như nhảy được trên không. Cách sửa là máy trạng thái: mỗi lúc chỉ có một trạng thái, mỗi trạng thái tự quyết định phản ứng với từng phím. Chương còn giới thiệu máy trạng thái phân cấp (trạng thái con dùng chung phản ứng của trạng thái cha) và máy trạng thái có ngăn xếp (nhớ trạng thái trước để quay lại). Chương “Type Object” trong cùng sách là nền của tư duy data-driven: loại quái được mô tả bằng dữ liệu, thêm loại mới không cần thêm code.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Súp biến đúng/sai:</b> 4 biến đúng/sai tạo 2<sup>4</sup> = 16 tổ hợp, phần lớn vô nghĩa nhưng vẫn có thể xảy ra.</li>
<li><b>Bảng không có khoảng hợp lệ:</b> ai đó nhập nhịp = 0 và game chia cho 0.</li>
<li><b>Đơn vị lẫn lộn:</b> giây và khung hình, phần trăm (20) và hệ số (0,2) trong cùng một bảng.</li>
<li><b>Đổi ID sau khi đã có file lưu:</b> save cũ trỏ tới ID không còn tồn tại. ID nên coi như không bao giờ đổi.</li>
<li><b>Spec không cập nhật</b> sau khi chỉnh trong lúc làm, nên tài liệu nói một đằng, game chạy một nẻo.</li>
</ul>
<h3>Checklist khi duyệt spec của người khác</h3>
<ul><li>Bảng trạng thái × sự kiện điền đủ, không ô trống.</li><li>Mỗi cột có đơn vị, mặc định, khoảng hợp lệ.</li><li>Có luật cộng dồn và thứ tự xử lý.</li><li>Có ít nhất 4 trường hợp biên, gồm lưu/nạp game.</li><li>Lập trình viên kể lại được spec mà không hỏi thêm.</li></ul>`,
    { q: "Bỏng gây 5 sát thương mỗi 0,5 giây trong 4 giây, cộng dồn kiểu làm mới thời lượng (đồng hồ nhịp không đặt lại). Kẻ địch trúng lúc giây 0 và giây 2,5. Tổng sát thương?", o: ["80 sát thương", "40 sát thương", "65 sát thương", "130 sát thương"], a: 2, e: "Lửa cháy tới giây 2,5 + 4 = 6,5. Các nhịp ở 0,5; 1,0; … 6,5 là 13 nhịp × 5 = 65. Con số 80 là cách hiểu cộng dồn độc lập, một lỗi spec phổ biến." });

  D("sy2", `
<h3>Đào sâu: senior thiết kế tiến trình thế nào</h3>
<p>Junior chọn một công thức đẹp rồi xem nó cho ra bao nhiêu giờ. Senior làm ngược lại: bắt đầu từ <b>ngân sách thời gian</b> (time budget) của cả game, chia theo dải cấp, rồi mới tính ra XP. Các bước:</p>
<ol>
<li><b>Chốt tổng thời lượng</b> với producer và người làm nội dung: game có bao nhiêu giờ nội dung thật.</li>
<li><b>Chia dải cấp</b> theo nhịp mong muốn: đầu game lên cấp nhanh để dạy hệ thống, giữa game chậm lại, cuối game mỗi cấp là một cột mốc.</li>
<li><b>Ước lượng XP/giờ từng dải</b>, tách theo nguồn: nhiệm vụ (có hạn), đánh quái (vô hạn), khám phá. Nếu nhiệm vụ phụ chiếm phần lớn XP, người bỏ qua nhiệm vụ phụ sẽ thiếu cấp khi tới boss.</li>
<li><b>Tính ngược ra XP mỗi cấp</b>, rồi mới tìm công thức gần đúng với bảng đó.</li>
<li><b>Vẽ đường sức mạnh</b> của người chơi bên cạnh đường sức mạnh của kẻ địch. Đây là thứ người chơi thật sự cảm nhận.</li>
<li><b>Thêm cơ chế đuổi kịp</b> (catch-up) cho người chơi ít giờ và kế hoạch cho sau cấp tối đa.</li>
</ol>

<h3>Ví dụ làm mẫu: tính ngược từ thời gian</h3>
<table><tr><th>Dải cấp</th><th>Số lần lên cấp</th><th>Giờ mục tiêu</th><th>XP/giờ</th><th>Tổng XP dải</th><th>XP trung bình/cấp</th><th>Phút/cấp</th></tr>
<tr><td>1 → 10</td><td>9</td><td>1</td><td>1.200</td><td>1.200</td><td>≈ 133</td><td>≈ 6,7</td></tr>
<tr><td>10 → 20</td><td>10</td><td>4</td><td>2.400</td><td>9.600</td><td>960</td><td>24</td></tr>
<tr><td>20 → 30</td><td>10</td><td>10</td><td>4.000</td><td>40.000</td><td>4.000</td><td>60</td></tr></table>
<p>Tổng 15 giờ tới cấp 30. Thời gian mỗi cấp tăng từ khoảng 7 phút lên 60 phút: đó là đường cong người chơi cảm nhận, còn công thức XP chỉ là cách viết gọn bảng này.</p>
<p><b>Kiểm tra đường sức mạnh.</b> Giả sử sát thương người chơi tăng 8% mỗi cấp, máu kẻ địch tăng 10% mỗi cấp. Sau 10 cấp, thời gian hạ một kẻ địch (TTK) nhân với 1,10<sup>10</sup> ÷ 1,08<sup>10</sup> ≈ 2,594 ÷ 2,159 ≈ 1,20. Tức là trận đánh dài thêm khoảng 20% dù người chơi “lên cấp”. Nếu không cố ý tạo cảm giác khó dần, trang bị phải bù khoảng 20% đó, hoặc phải giảm tốc độ tăng máu kẻ địch.</p>

<div class="case"><b>Case study: XP nghỉ ngơi trong World of Warcraft</b><p>Khi người chơi offline, nhân vật tích luỹ (nhanh hơn nếu thoát ở quán trọ hoặc thành phố) trạng thái “nghỉ ngơi”; trong trạng thái này XP từ đánh quái được nhân đôi cho tới khi dùng hết phần tích luỹ. Theo những gì được kể lại công khai, ý tưởng ban đầu là giảm XP khi chơi quá lâu, và người chơi thử thấy bị phạt; đổi cách trình bày thành “thưởng cho người nghỉ” thì cùng một con số lại được đón nhận. Bài học kép: cơ chế đuổi kịp giúp người chơi ít giờ không tụt lại, và cách đóng khung (framing) một con số quan trọng không kém con số.</p></div>
<p>Một ví dụ ngược là Oblivion: kẻ địch tăng cấp theo người chơi, nên người dồn điểm vào kỹ năng không chiến đấu có thể thấy mình yếu dần so với thế giới. Tăng cấp kẻ địch theo người chơi giải quyết chuyện “đi lạc vào vùng quá khó”, nhưng xoá luôn cảm giác mạnh lên.</p>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Nhìn XP, không nhìn giờ:</b> bảng XP đẹp nhưng có một cấp mất 3 giờ vì nguồn XP của dải đó cạn.</li>
<li><b>Dùng hàm mũ cho game 15–20 giờ:</b> cấp cuối thành bức tường không ai muốn trèo.</li>
<li><b>Quên người chơi bỏ nội dung phụ:</b> phải tính cả kịch bản “chỉ đi cốt truyện chính”.</li>
<li><b>Cày vùng thấp cấp:</b> không giảm XP theo chênh lệch cấp thì người chơi cày quái dễ thay vì đi tiếp.</li>
<li><b>Chỉ cân đường XP, bỏ quên đường sức mạnh</b> của kẻ địch đi kèm.</li>
</ul>
<h3>Checklist khi duyệt bảng tiến trình</h3>
<ul><li>Có tổng giờ và phút/cấp cho từng dải.</li><li>XP/giờ tách theo nguồn, có kịch bản bỏ nhiệm vụ phụ.</li><li>Có đường sức mạnh người chơi và kẻ địch trên cùng một biểu đồ.</li><li>Có cơ chế đuổi kịp và kế hoạch sau cấp tối đa.</li></ul>`,
    { q: "Dải cấp 20 → 30 có 10 lần lên cấp, mục tiêu 8 giờ chơi, người chơi kiếm khoảng 3.000 XP/giờ. XP trung bình cần cho mỗi cấp là bao nhiêu?", o: ["2.400 XP", "24.000 XP", "300 XP", "3.750 XP"], a: 0, e: "Tổng XP dải = 8 giờ × 3.000 = 24.000; chia cho 10 lần lên cấp = 2.400 XP mỗi cấp. 24.000 là tổng cả dải, chưa chia." });

  D("sy3", `
<h3>Đào sâu: senior xây hệ thống liên kết thế nào</h3>
<p>Junior thường viết luật theo <b>cặp đối tượng</b>: “mũi tên lửa bắn vào thùng gỗ thì thùng cháy”. Senior viết luật theo <b>thuộc tính</b> (property, còn gọi là nhãn): “lửa chạm vật có nhãn <i>dễ cháy</i> thì vật cháy”. Thùng gỗ, cỏ, cây cầu treo đều chỉ cần gắn nhãn. Quy trình:</p>
<ol>
<li><b>Chọn ít yếu tố, nhiều thuộc tính.</b> Ba đến năm yếu tố tác động (lửa, nước, điện, gió) và vài thuộc tính vật liệu (dễ cháy, dẫn điện, nổi).</li>
<li><b>Viết luật trên thuộc tính,</b> không viết trên từng vật.</li>
<li><b>Kiểm vòng phản hồi:</b> luật nào tự khuếch đại (lửa lan) phải có thứ hãm lại (hết nhiên liệu, mưa).</li>
<li><b>Làm cho luật đọc được:</b> lửa có hình, tiếng, cỏ cháy đổi màu. Tình huống nảy sinh mà người chơi không hiểu nguyên nhân sẽ trông như lỗi.</li>
<li><b>Đặt giới hạn kỹ thuật</b> cùng lập trình viên: tối đa bao nhiêu ô cháy cùng lúc, trạng thái nào phải lưu khi save.</li>
<li><b>Dành thời gian “phá game” có chủ đích</b>: mỗi tuần thử tìm cách lạm dụng luật.</li>
</ol>

<h3>Ví dụ làm mẫu 1: đếm số luật</h3>
<p>Game có 20 loại vật và 4 yếu tố. Viết theo cặp cần tới 20 × 4 = 80 luật, và mỗi vật mới thêm 4 luật. Viết theo thuộc tính: 4 yếu tố × 3 thuộc tính = 12 luật, cộng 20 dòng gắn nhãn. Vật thứ 21 chỉ cần gắn nhãn, không thêm luật nào, và tự động tương tác đúng với mọi thứ đã có.</p>
<h3>Ví dụ làm mẫu 2: lửa lan có bùng không</h3>
<p>Mượn ý tưởng “hệ số lây” trong dịch tễ: một ô cháy trung bình châm được bao nhiêu ô khác? Nếu lớn hơn 1, lửa bùng; nhỏ hơn 1, lửa tự tắt. Giả sử cỏ cháy 3 giây, mỗi giây có xác suất <i>p</i> lan sang mỗi ô kề (4 ô). Xác suất một ô kề bị châm trong 3 giây là 1 − (1 − p)<sup>3</sup>. (Tính đơn giản, bỏ qua việc ô kề có thể đã cháy, nên đây là mức trên.)</p>
<table><tr><th>Tình huống</th><th>p mỗi giây</th><th>Cháy (giây)</th><th>Số ô châm trung bình</th><th>Kết quả</th></tr>
<tr><td>Trời khô</td><td>0,4</td><td>3</td><td>4 × (1 − 0,6<sup>3</sup>) = 4 × 0,784 ≈ 3,14</td><td>Bùng mạnh</td></tr>
<tr><td>Trời mưa, chỉ giảm p</td><td>0,1</td><td>3</td><td>4 × (1 − 0,9<sup>3</sup>) = 4 × 0,271 ≈ 1,08</td><td>Vẫn lan chậm</td></tr>
<tr><td>Trời mưa, giảm cả thời gian cháy</td><td>0,1</td><td>1</td><td>4 × 0,1 = 0,4</td><td>Tự tắt</td></tr></table>
<p>Nếu ý đồ thiết kế là “mưa dập lửa”, chỉ giảm xác suất lan là chưa đủ: phải giảm cả thời gian cháy, hoặc kéo p xuống dưới khoảng 0,09. Đây là kiểu lập luận senior mang vào buổi duyệt: không “thấy lửa hơi mạnh”, mà chỉ ra con số nào vượt ngưỡng 1.</p>

<div class="case"><b>Case study: The Legend of Zelda: Breath of the Wild</b><p>Trong bài nói tại GDC 2017 “Change and Constant: Breaking Conventions with The Legend of Zelda: Breath of the Wild”, đội phát triển mô tả một “chemistry engine” bên cạnh hệ vật lý: các yếu tố như lửa, nước, điện, gió tác động lên vật liệu theo luật chung. Trong game, cỏ cháy tạo luồng khí nóng để bay lên bằng dù lượn, vũ khí kim loại hút sét trong cơn giông, lửa đốt cháy dây hoặc cỏ để mở đường. Vì luật áp cho mọi vật cùng thuộc tính, người chơi tự nghĩ ra lời giải mà designer không viết sẵn cho từng câu đố.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Ngoại lệ phá kỳ vọng:</b> “riêng cỏ ở màn 3 không cháy” dạy người chơi rằng luật không đáng tin.</li>
<li><b>Vòng khuếch đại không có phanh:</b> lửa thiêu cả bản đồ, hoặc tiền đẻ ra tiền không giới hạn.</li>
<li><b>Hệ thống không đọc được:</b> luật đúng nhưng không có tín hiệu, người chơi không học được.</li>
<li><b>Quên lưu trạng thái hệ thống</b> (ô nào đang cháy, nước đọng ở đâu) khi save.</li>
<li><b>Chỉ test lối chơi mong đợi;</b> không ai thử phá game trước người chơi.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Luật viết trên thuộc tính, không trên từng vật.</li><li>Mọi vòng khuếch đại có thứ hãm và đã tính hệ số lan.</li><li>Mỗi luật có tín hiệu hình và tiếng.</li><li>Có giới hạn kỹ thuật và danh sách trạng thái cần lưu.</li></ul>`,
    { q: "Cỏ cháy 2 giây; mỗi giây có xác suất 0,5 lan sang mỗi ô kề, có 4 ô kề. Tính đơn giản như bài, một ô cháy trung bình châm được bao nhiêu ô?", o: ["Khoảng 2 ô", "Khoảng 4 ô", "Khoảng 1,5 ô", "Khoảng 3 ô"], a: 3, e: "Xác suất một ô kề bị châm = 1 − 0,5² = 0,75; nhân 4 ô = 3. Lớn hơn 1 nhiều nên lửa sẽ bùng." });

  // ───── COMBAT ─────
  D("cb1", `
<h3>Đào sâu: frame data trong tay senior</h3>
<p>Với senior, bảng frame data là <b>hợp đồng</b> giữa ba người: designer đặt số khung, animator làm tư thế khớp đúng khung active, lập trình viên bật tắt hitbox đúng khung đó. Những việc senior làm thêm so với junior:</p>
<ol>
<li><b>Tính lợi thế khung</b> (frame advantage): sau khi đòn trúng hoặc bị đỡ, ai được hành động trước và trước bao nhiêu khung.</li>
<li><b>Tính “sát thương trên mỗi khung cam kết”</b>: sát thương ÷ tổng số khung của đòn, để so phần thưởng với rủi ro.</li>
<li><b>Đặt cửa sổ né</b> (khung bất tử, i-frame) và tính độ rộng thời điểm hợp lệ.</li>
<li><b>Chốt dừng hình</b> (hitstop: cả hai nhân vật đứng khựng vài khung khi trúng) và <b>bộ đệm phím</b> (input buffer: bấm sớm vài khung vẫn được ghi nhận). Cửa sổ huỷ đòn tính sau khi hết dừng hình.</li>
<li><b>Kiểm ở tốc độ khung thật</b>: số viết theo chuẩn 60 khung/giây; nếu game chạy 30 khung/giây, mỗi khung dài 33 ms và cửa sổ 3 khung chỉ còn 1–2 khung thật.</li>
</ol>

<h3>Ví dụ làm mẫu: đọc bảng như người duyệt</h3>
<table><tr><th>Đòn</th><th>S/A/R</th><th>Tổng khung</th><th>Giây</th><th>ST</th><th>ST/khung</th><th>Choáng khi bị đỡ</th><th>Lợi thế khi bị đỡ</th></tr>
<tr><td>Chém nhanh</td><td>6/3/12</td><td>21</td><td>0,35</td><td>10</td><td>≈ 0,48</td><td>14</td><td>14 − (2 + 12) = 0</td></tr>
<tr><td>Chém nặng</td><td>18/5/28</td><td>51</td><td>0,85</td><td>35</td><td>≈ 0,69</td><td>20</td><td>20 − (4 + 28) = −12</td></tr></table>
<p>Công thức khi đòn bị đỡ ngay khung active đầu tiên: <b>lợi thế = số khung choáng của bên đỡ − (số khung active còn lại + recovery)</b>. Số khung active còn lại là active − 1. Chém nặng bị đỡ thì người tấn công chậm 12 khung, nên bất kỳ đòn nào có startup từ 12 khung trở xuống (chém nhanh là 6) đều phạt được. Đó là cái giá của 0,69 sát thương mỗi khung so với 0,48.</p>
<p><b>Cửa sổ né.</b> Cú lăn dài 24 khung, bất tử từ khung 4 tới khung 15 (12 khung). Đòn của kẻ địch có 4 khung active. Để né trọn, cả 4 khung active phải nằm trong 12 khung bất tử, nên có 12 − 4 + 1 = 9 thời điểm bấm hợp lệ, tức 9 ÷ 60 = 0,15 giây. Tăng bất tử lên 14 khung thì cửa sổ thành 11 khung ≈ 0,18 giây. Một thay đổi 2 khung làm game dễ hơn khoảng 22%, đủ để người chơi cảm thấy khác.</p>

<div class="case"><b>Case study: Dark Souls và chuyện cam kết</b><p>Dark Souls gần như không cho huỷ đòn đánh để lăn: đã vung là phải chịu hết recovery. Vì vậy mỗi lần bấm tấn công là một quyết định có rủi ro, và frame data chính là nhân vật. Cú lăn còn đổi theo trọng lượng trang bị: ở bản đầu, mang dưới 25% sức chịu là lăn nhanh, dưới 50% là lăn vừa, nặng hơn là lăn chậm và xa ít. Một con số hệ thống (trọng lượng) nối thẳng vào frame data (độ dài và khung bất tử của cú lăn), tạo ra đánh đổi giữa giáp dày và né tốt. Ở thể loại đối kháng như Street Fighter, cộng đồng còn công khai bảng frame data để người chơi tính lợi thế khung y như cách làm ở trên.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Chỉ cân sát thương, không cân thời gian:</b> đòn nặng mạnh hơn mỗi khung nhưng lại an toàn khi bị đỡ.</li>
<li><b>Hitbox bật lệch với hình:</b> animation vung ở khung 10 nhưng hitbox bật ở khung 6, người chơi thấy bị đánh trúng “từ trước”.</li>
<li><b>Quên dừng hình khi tính cửa sổ huỷ đòn</b>, combo chạy được trong test nhưng hỏng khi chỉnh dừng hình.</li>
<li><b>Bộ đệm phím quá dài</b> (trên khoảng 10 khung) khiến nhân vật làm việc người chơi đã đổi ý không muốn làm.</li>
<li><b>Thiết kế ở 60 khung/giây nhưng phát hành ở 30</b> mà không kiểm lại.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Mỗi đòn có tổng khung, ST/khung, lợi thế khi trúng và khi bị đỡ.</li><li>Đòn mạnh hơn mỗi khung thì không an toàn hơn khi bị đỡ.</li><li>Cửa sổ né tính bằng khung và bằng mili giây.</li><li>Animator và lập trình viên đã ký vào cùng một bảng.</li></ul>`,
    { q: "Đòn có startup/active/recovery = 10/4/20, người đỡ bị choáng 16 khung, đòn bị đỡ ngay khung active đầu tiên. Lợi thế khung của người tấn công?", o: ["−4 khung", "−7 khung", "+2 khung", "−10 khung"], a: 1, e: "Lợi thế = 16 − ((4 − 1) + 20) = 16 − 23 = −7. Người tấn công chậm 7 khung, mọi đòn có startup từ 7 khung trở xuống đều phạt được." });

  D("cb2", `
<h3>Đào sâu: senior thiết kế kẻ địch và boss thế nào</h3>
<p>Junior thiết kế từng kẻ địch riêng lẻ. Senior thiết kế <b>cả dàn kẻ địch</b> (roster) như một bộ câu hỏi, và thiết kế boss từ một <b>ngân sách thời gian</b>. Quy trình:</p>
<ol>
<li><b>Bảng dàn kẻ địch × kỹ năng:</b> hàng là kẻ địch, cột là kỹ năng game dạy (né, đỡ, đánh vòng, giữ khoảng cách). Cột không có ai hỏi là kỹ năng không bao giờ được luyện; hai hàng giống hệt nhau là một kẻ địch thừa.</li>
<li><b>Thiết kế cặp đôi:</b> hai kẻ địch cùng lúc tạo câu hỏi mới. Lính khiên đứng trước, cung thủ đứng sau: đánh vòng sau lính khiên thì bị cung thủ bắn.</li>
<li><b>Quản lý độ hung hăng bằng “vé tấn công”</b> (attack token): mỗi lúc chỉ N kẻ địch được phép đánh. Ví dụ 6 kẻ địch vây quanh nhưng chỉ 2 vé; đánh xong phải trả vé và chờ 1,5 giây. Người chơi thấy bị vây nhưng vẫn đọc được từng đòn.</li>
<li><b>Bảng báo đòn:</b> mỗi đòn có thời gian báo, câu trả lời đúng, sát thương tính theo % máu người chơi.</li>
<li><b>Ngân sách trận boss:</b> chọn thời lượng mục tiêu, tính tỉ lệ thời gian người chơi được đánh (uptime), rồi mới ra máu boss.</li>
<li><b>Xem video playtest và phân loại từng lần chết:</b> chết vì không đọc được đòn (lỗi thiết kế) hay đọc được mà xử lý sai (đúng ý đồ).</li>
</ol>

<h3>Ví dụ làm mẫu: tính máu boss từ thời gian</h3>
<p>Mục tiêu: một lượt đánh tốt kéo dài khoảng 3 phút. Mỗi chu kỳ 10 giây, boss để lộ 2 khe hở, mỗi khe 1,5 giây, nên uptime = 3 ÷ 10 = 30%. Khi được đánh, người chơi gây 60 sát thương/giây, nên sát thương hiệu dụng = 60 × 0,3 = 18/giây. Máu boss = 18 × 180 = 3.240.</p>
<table><tr><th>Giai đoạn</th><th>Phần máu</th><th>Máu</th><th>Uptime</th><th>ST hiệu dụng/giây</th><th>Thời gian</th></tr>
<tr><td>1 (100% → 60%)</td><td>40%</td><td>1.296</td><td>30%</td><td>18</td><td>72 giây</td></tr>
<tr><td>2 (60% → 25%)</td><td>35%</td><td>1.134</td><td>30%</td><td>18</td><td>63 giây</td></tr>
<tr><td>3 (25% → 0)</td><td>25%</td><td>810</td><td>20%</td><td>12</td><td>67,5 giây</td></tr></table>
<p>Tổng ≈ 202,5 giây, dài hơn mục tiêu khoảng 22 giây vì giai đoạn 3 có khe hở ngắn hơn. Đây là quyết định có ý thức: giai đoạn cuối căng hơn và dài hơn một chút. Nếu muốn đúng 3 phút, giảm máu, không giảm uptime.</p>
<table><tr><th>Đòn</th><th>Báo đòn</th><th>Câu trả lời</th><th>ST (% máu người chơi)</th></tr>
<tr><td>Chém ngang</td><td>0,8 giây</td><td>Lăn né</td><td>25%</td></tr>
<tr><td>Đập khiên</td><td>0,6 giây</td><td>Đỡ</td><td>15%</td></tr>
<tr><td>Lao tới</td><td>1,0 giây</td><td>Né sang bên, đánh lưng</td><td>35%</td></tr></table>
<p>Quy tắc của bảng: đòn gây từ 30% máu trở lên phải báo ít nhất 0,8 giây ở lần gặp đầu. Lao tới (35%) báo 1,0 giây nên đạt.</p>

<div class="case"><b>Case study: Sekiro: Shadows Die Twice</b><p>Sekiro có những đòn “nguy hiểm” được báo bằng một chữ kanji đỏ hiện trên đầu kẻ địch kèm âm thanh riêng. Cùng một tín hiệu nhưng câu trả lời khác theo loại đòn: quét chân thì nhảy, đâm thẳng thì dùng phản đòn Mikiri hoặc né, chộp thì chạy ra xa. Tín hiệu chung nói “chú ý”, còn tư thế của kẻ địch nói “trả lời bằng gì”. Hệ thanh thế (posture) thưởng cho việc đỡ đúng lúc thay vì chỉ gây sát thương, nên boss kiểm tra đúng kỹ năng mà game đã dạy suốt từ đầu.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Boss khó hơn bằng cách tăng máu</b> thay vì thêm câu hỏi: trận dài hơn nhưng không hay hơn.</li>
<li><b>Báo đòn bị che:</b> hiệu ứng phép, camera sát lưng hoặc kẻ địch ngoài màn hình làm mất tín hiệu.</li>
<li><b>Lạm dụng đòn đánh chậm cố ý</b> (delayed attack) tới mức người chơi không còn tin vào nhịp.</li>
<li><b>Boss gọi thêm quân mà không có vé tấn công,</b> người chơi bị đánh từ phía không nhìn thấy.</li>
<li><b>Tính máu boss theo sát thương tối đa</b> thay vì sát thương hiệu dụng có uptime.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Bảng dàn kẻ địch × kỹ năng không có cột trống, không hàng trùng.</li><li>Mọi đòn nặng có thời gian báo đạt ngưỡng.</li><li>Máu boss tính từ thời lượng mục tiêu và uptime.</li><li>Có giới hạn số kẻ địch tấn công cùng lúc.</li></ul>`,
    { q: "Boss có 4.000 máu. Khi được đánh, người chơi gây 50 sát thương/giây, nhưng chỉ đánh được 25% thời gian trận. Trận kéo dài khoảng bao lâu?", o: ["80 giây", "160 giây", "320 giây", "1.280 giây"], a: 2, e: "Sát thương hiệu dụng = 50 × 0,25 = 12,5/giây; 4.000 ÷ 12,5 = 320 giây. 80 giây là quên uptime; 1.280 là chia cho 0,25 hai lần." });

  D("cb3", `
<h3>Đào sâu: senior cân bằng bằng mô hình</h3>
<p>Junior chỉnh từng con số theo cảm giác. Senior dựng một <b>bảng mô phỏng</b> nhỏ và hỏi: thay đổi này làm TTK, máu hiệu dụng và lựa chọn tốt nhất thay đổi thế nào. Những việc senior luôn làm:</p>
<ol>
<li><b>Viết rõ thứ tự tính</b> (order of operations). Ví dụ: sát thương gốc → cộng phẳng → nhân phần trăm → xuyên giáp → giảm theo giáp → chí mạng. Đổi thứ tự là đổi kết quả.</li>
<li><b>Nghĩ bằng máu hiệu dụng</b> (effective HP, EHP): lượng sát thương gốc cần để hạ mục tiêu. Với công thức giáp Giáp/(Giáp + K): <b>EHP = Máu × (Giáp + K) ÷ K</b>.</li>
<li><b>Lập ngân sách chỉ số</b> (stat budget): mỗi món đồ có số điểm theo cấp, mỗi chỉ số có giá quy đổi. Món nào vượt ngân sách phải có lý do.</li>
<li><b>Tìm lựa chọn áp đảo:</b> nếu một vũ khí tốt hơn hoặc bằng ở mọi ô trong bảng vũ khí × kẻ địch, các vũ khí còn lại là vô dụng.</li>
<li><b>Đặt giới hạn</b> (cap) và quy tắc làm tròn: chí mạng tối đa bao nhiêu, làm tròn lên hay xuống.</li>
</ol>

<h3>Ví dụ làm mẫu 1: máu hay giáp?</h3>
<p>Nhân vật có 1.000 máu, 100 giáp, K = 100. Giáp giảm 100 ÷ 200 = 50%, nên EHP = 1.000 × 200 ÷ 100 = 2.000.</p>
<table><tr><th>Lựa chọn</th><th>Kết quả</th><th>EHP</th><th>Tăng</th></tr>
<tr><td>+100 máu</td><td>1.100 máu, 100 giáp</td><td>1.100 × 2 = 2.200</td><td>+200</td></tr>
<tr><td>+50 giáp</td><td>1.000 máu, 150 giáp</td><td>1.000 × 250 ÷ 100 = 2.500</td><td>+500</td></tr></table>
<p>Từ công thức: mỗi điểm giáp thêm Máu ÷ K = 10 EHP; mỗi điểm máu thêm (Giáp + K) ÷ K = 2 EHP. Nếu ngân sách chỉ số định giá 1 giáp = 5 máu, thì 5 máu cho 10 EHP, đúng bằng 1 giáp. Hai lựa chọn hoà nhau khi Máu = 5 × (Giáp + K), ở đây là 1.000 = 5 × 200. Nhân vật nhiều máu hơn mốc đó nên mua giáp; ít hơn thì nên mua máu. Một quy luật như vậy giúp cả hai chỉ số đều có lúc đáng mua.</p>
<h3>Ví dụ làm mẫu 2: sửa cây búa bằng số</h3>
<p>Ở phần thực hành của bài, búa chậm hơn kiếm khi đánh quái 500 máu, 100 giáp (kiếm TTK ≈ 8,33 giây, búa ≈ 10,58 giây), và đề xuất thêm “xuyên giáp 30%”. Kiểm lại: giáp còn 70, giảm 70 ÷ 170 ≈ 41,2%; DPS búa sau giáp = 94,5 × 100 ÷ 170 ≈ 55,6; TTK = 500 ÷ 55,6 ≈ 9,0 giây. Vẫn chậm hơn kiếm. Với xuyên 50%: giáp còn 50, giảm 33,3%, DPS = 94,5 × 2 ÷ 3 = 63, TTK ≈ 7,94 giây, lúc này búa thắng kiếm trước quái giáp dày. Trước quái không giáp kiếm vẫn thắng (500 ÷ 120 ≈ 4,17 giây so với 500 ÷ 94,5 ≈ 5,29 giây). Mỗi vũ khí có sân của mình, và đề xuất ban đầu được sửa bằng số chứ không bằng cảm giác.</p>

<div class="case"><b>Case study: công thức giáp của League of Legends</b><p>League of Legends dùng đúng dạng công thức trong bài với K = 100: sát thương nhận vào nhân với 100 ÷ (100 + giáp). Hệ quả là máu hiệu dụng tăng tuyến tính theo giáp, mỗi 100 giáp tương đương thêm một lần máu gốc, trong khi phần trăm giảm nhìn trên bảng lại có vẻ giảm dần. Cộng đồng người chơi vì vậy quen tính “effective health” khi chọn đồ, và chính game có các chỉ số xuyên giáp theo phần trăm và theo điểm, áp theo thứ tự cố định. Đây là ví dụ tốt về việc một công thức đơn giản, công khai, giúp cả designer lẫn người chơi lập luận được.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Hiệu ứng tăng nhân chồng nhau:</b> 5 hiệu ứng +20% nếu nhân với nhau cho 1,2<sup>5</sup> ≈ 2,49 lần, nếu cộng chỉ là 2 lần. Phải ghi rõ cộng hay nhân.</li>
<li><b>Cân bằng ở một mức trang bị:</b> cân ở cấp 10 nhưng vỡ ở cấp 40 khi chỉ số nhân lên.</li>
<li><b>Bỏ qua độ chính xác và uptime:</b> DPS trên giấy không tính lúc phải né hay đánh trượt.</li>
<li><b>Không có giới hạn:</b> chí mạng vượt 100% hoặc giảm sát thương chạm 100%.</li>
<li><b>Chỉnh nhiều chỉ số cùng lúc</b> nên không biết thay đổi nào có tác dụng.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Có thứ tự tính được viết ra và thống nhất với lập trình viên.</li><li>So sánh bằng EHP và DPS hiệu dụng, không bằng số gốc.</li><li>Bảng vũ khí × kẻ địch không có lựa chọn áp đảo.</li><li>Có giới hạn và quy tắc làm tròn.</li></ul>`,
    { q: "Nhân vật có 800 máu, 60 giáp, công thức giảm = Giáp/(Giáp + 100). Máu hiệu dụng (EHP) là bao nhiêu?", o: ["1.280 máu", "1.333,3 máu", "860 máu", "1.600 máu"], a: 0, e: "EHP = 800 × (60 + 100) ÷ 100 = 1.280. Giáp 60 giảm 60/160 = 37,5%, nên 800 ÷ 0,625 = 1.280. Con số 1.333,3 là nhầm mức giảm thành 40%." });

  // ───── ECONOMY ─────
  D("ec1", `
<h3>Đào sâu: mô hình kinh tế của senior</h3>
<p>Junior dựng một cột “người chơi trung bình” và một tổng cuối. Senior dựng mô hình có <b>trục thời gian</b>, <b>phân khúc</b> và <b>các loại thành phần</b> khác nhau. Năm loại thành phần cơ bản:</p>
<ul>
<li><b>Nguồn</b> (source): tạo ra tài nguyên từ không có gì, ví dụ quái rơi vàng.</li>
<li><b>Hố</b> (sink): xoá tài nguyên khỏi game, ví dụ phí sửa đồ.</li>
<li><b>Bộ chuyển đổi</b> (converter): biến thứ này thành thứ khác, ví dụ 5 quặng thành 1 thỏi.</li>
<li><b>Kho</b> (pool): nơi tài nguyên tích lại, ví dụ túi đồ, có thể có giới hạn.</li>
<li><b>Trao đổi</b> (trade): chuyển giữa người chơi, không tạo cũng không xoá.</li>
</ul>
<p>Quy trình senior: (1) liệt kê mọi nguồn và hố, ghi rõ loại “theo giờ”, “theo ngày” hay “một lần”; (2) mô hình theo ngày cho từng phân khúc; (3) mô hình cả đồ vật quan trọng, không chỉ tiền; (4) phần ngẫu nhiên thì chạy nhiều lần và xem 10% người xui nhất; (5) sau mỗi đợt test, thay số giả định bằng số đo được.</p>

<h3>Ví dụ làm mẫu: ba phân khúc, một món mục tiêu</h3>
<p>Giả định: đánh quái cho 800 vàng/giờ; nhiệm vụ ngày cho cố định 300 vàng/ngày; hố bắt buộc (sửa đồ 150 + thuốc 200) = 350 vàng/giờ chơi. Món mục tiêu: kiếm 15.000 vàng.</p>
<table><tr><th>Phân khúc</th><th>Giờ/ngày</th><th>Nguồn/ngày</th><th>Hố/ngày</th><th>Dư/ngày</th><th>Hố/nguồn</th><th>Ngày mua được kiếm</th></tr>
<tr><td>Ít</td><td>0,5</td><td>400 + 300 = 700</td><td>175</td><td>525</td><td>0,25</td><td>29 (525 × 29 = 15.225)</td></tr>
<tr><td>Trung bình</td><td>1,5</td><td>1.200 + 300 = 1.500</td><td>525</td><td>975</td><td>0,35</td><td>16 (975 × 16 = 15.600)</td></tr>
<tr><td>Nhiều</td><td>4</td><td>3.200 + 300 = 3.500</td><td>1.400</td><td>2.100</td><td>0,40</td><td>8 (2.100 × 8 = 16.800)</td></tr></table>
<p>Ba điều senior đọc ra từ bảng: thứ nhất, cả ba phân khúc đều có tỉ lệ hố/nguồn dưới 0,7, nên vàng sẽ tích tụ, cần thêm hố tự nguyện hấp dẫn. Thứ hai, nhiệm vụ ngày là 300 ÷ 700 ≈ 43% thu nhập của người chơi ít, nhưng chỉ 300 ÷ 3.500 ≈ 9% của người chơi nhiều: <b>nguồn cố định theo ngày thu hẹp khoảng cách</b> giữa các phân khúc, nguồn theo giờ thì nới rộng nó. Muốn người chơi ít giờ không bị bỏ lại thì tăng phần theo ngày, không tăng phần theo giờ. Thứ ba, người chơi nhiều mua kiếm ở ngày 8, người chơi ít ở ngày 29, gấp khoảng 3,6 lần. Có chấp nhận khoảng cách đó không là quyết định thiết kế, phải ghi vào tài liệu.</p>

<div class="case"><b>Tham khảo: “Game Mechanics: Advanced Game Design” (Ernest Adams và Joris Dormans)</b><p>Cuốn sách giới thiệu Machinations, một cách vẽ kinh tế game bằng sơ đồ gồm kho, nguồn, hố, bộ chuyển đổi, cổng và dòng chảy tài nguyên, có thể chạy mô phỏng. Sách mô tả các mẫu hay gặp như “động cơ” (engine: tài nguyên đẻ ra thêm tài nguyên) và “ma sát” (friction: thứ hút bớt tài nguyên khi người chơi mạnh lên), giúp designer nhận ra vòng khuếch đại trước khi nó làm vỡ kinh tế. Có thể vẽ mô hình bằng sơ đồ trước, rồi mới đưa số vào bảng tính.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Coi hố tự nguyện là bắt buộc:</b> mô hình giả định ai cũng mua trang phục, thực tế chỉ một phần nhỏ mua, và vàng tích tụ nhanh hơn dự báo.</li>
<li><b>Không có giới hạn kho:</b> người chơi tích hàng nghìn thuốc, rồi một hố tiêu thuốc mới không có tác dụng trong nhiều tuần.</li>
<li><b>Chỉ mô hình tiền,</b> quên đồ vật: đồ hiếm tích tụ cũng làm sập giá chợ.</li>
<li><b>Dùng số trung bình cho phần ngẫu nhiên,</b> nên không thấy 10% người chơi xui bị kẹt.</li>
<li><b>Mô hình không được cập nhật</b> sau khi có số đo thật, nên trở thành tài liệu chết.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Mỗi nguồn, hố ghi rõ theo giờ, theo ngày hay một lần.</li><li>Có ít nhất 3 phân khúc và trục thời gian theo ngày.</li><li>Có tỉ lệ hố/nguồn và ngày đạt món mục tiêu cho từng phân khúc.</li><li>Hố tự nguyện tách riêng, có giả định tỉ lệ người tham gia.</li></ul>`,
    { q: "Người chơi 2 giờ/ngày: đánh quái 800 vàng/giờ, nhiệm vụ ngày 300 vàng, hố bắt buộc 350 vàng/giờ. Tỉ lệ hố/nguồn mỗi ngày gần nhất với số nào?", o: ["0,44", "0,23", "0,175", "0,37"], a: 3, e: "Nguồn = 2 × 800 + 300 = 1.900; hố = 2 × 350 = 700; 700 ÷ 1.900 ≈ 0,37. Con số 0,44 là quên nhiệm vụ ngày (700 ÷ 1.600)." });

  D("ec2", `
<h3>Đào sâu: senior định giá và chọn tỉ lệ rơi</h3>
<p>Junior đặt tỉ lệ rơi theo cảm giác (“5% nghe hợp lý”). Senior hỏi ba câu: <b>trung bình</b> người chơi cần bao nhiêu lần, <b>người xui nhất 10%</b> cần bao nhiêu lần, và mỗi lần mất bao nhiêu phút. Quy trình:</p>
<ol>
<li><b>Lập thang giá</b> theo giờ chơi ở từng giai đoạn, vì thu nhập cũng tăng dần.</li>
<li><b>Tính xác suất</b>: với tỉ lệ <i>p</i> mỗi lần, trung bình cần 1/p lần; xác suất chưa có sau n lần là (1 − p)<sup>n</sup>.</li>
<li><b>Đặt đảm bảo</b> (pity) sao cho người xui nhất không vượt quá thời gian chấp nhận được.</li>
<li><b>Tính giá trị kỳ vọng</b> của mọi rương và phần thưởng ngẫu nhiên, rồi đưa vào mô hình kinh tế.</li>
<li><b>Xử lý đồ trùng:</b> đồ rơi trùng phải đổi được thành thứ có ích, nếu không cảm giác may mắn biến thành thất vọng.</li>
</ol>

<h3>Ví dụ làm mẫu 1: tỉ lệ rơi 5%</h3>
<table><tr><th>Câu hỏi</th><th>Phép tính</th><th>Kết quả</th></tr>
<tr><td>Trung bình cần bao nhiêu lần?</td><td>1 ÷ 0,05</td><td>20 lần</td></tr>
<tr><td>Sau 20 lần, bao nhiêu người vẫn chưa có?</td><td>0,95<sup>20</sup></td><td>≈ 0,358, tức khoảng 36%</td></tr>
<tr><td>Người xui nhất 10% cần bao nhiêu lần?</td><td>0,95<sup>n</sup> = 0,1 → n = ln 0,1 ÷ ln 0,95</td><td>≈ 45 lần</td></tr>
<tr><td>Thêm đảm bảo ở lần thứ 30: trung bình?</td><td>(1 − 0,95<sup>30</sup>) ÷ 0,05 = (1 − 0,215) ÷ 0,05</td><td>≈ 15,7 lần</td></tr></table>
<p>Nếu mỗi lần đánh mất 2 phút: trung bình 40 phút, nhưng người xui nhất 10% mất khoảng 90 phút. Thêm đảm bảo ở lần 30 thì không ai phải chờ quá 60 phút, và trung bình còn khoảng 31 phút. Đây là con số đem vào buổi duyệt, không phải “5% nghe ổn”.</p>
<h3>Ví dụ làm mẫu 2: thang giá và rương</h3>
<table><tr><th>Bậc kiếm</th><th>Giá</th><th>Thu nhập giai đoạn đó (vàng/giờ)</th><th>Giờ chơi</th></tr>
<tr><td>Sắt</td><td>1.000</td><td>1.000</td><td>1</td></tr>
<tr><td>Thép</td><td>3.000</td><td>2.000</td><td>1,5</td></tr>
<tr><td>Bạc ròng</td><td>9.000</td><td>4.000</td><td>2,25</td></tr></table>
<p>Giá nhân 3 mỗi bậc, thu nhập nhân 2, nên mỗi bậc tốn thêm 50% thời gian: đủ để thấy món sau giá trị hơn, không đến mức thành tường. Rương ngày: 70% ra 100 vàng, 25% ra 500 vàng, 5% ra món hiếm định giá 3.000 vàng. Giá trị kỳ vọng = 70 + 125 + 150 = 345 vàng mỗi rương, con số này đi vào mô hình nguồn.</p>

<div class="case"><b>Case study: đảm bảo và công khai tỉ lệ trong Genshin Impact</b><p>Ở banner nhân vật sự kiện, tỉ lệ công bố cho vật phẩm 5 sao là 0,6% mỗi lượt, kèm đảm bảo có 5 sao trong tối đa 90 lượt. Với 0,6%, người xui có thể phải đi rất xa nếu không có đảm bảo; đảm bảo đặt một trần cụ thể cho trải nghiệm tệ nhất. Từ năm 2017, quy định ở Trung Quốc đại lục yêu cầu game công bố tỉ lệ của phần thưởng ngẫu nhiên, và nhiều cửa hàng ứng dụng cũng có yêu cầu tương tự. Với designer, bài học là: tỉ lệ, trần đảm bảo và cách hiển thị là một thiết kế, phải viết ra và chịu được khi công khai.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Nhìn trung bình, quên đuôi xui:</b> trung bình 20 lần nghe ổn, nhưng 10% người chơi cần hơn 45 lần.</li>
<li><b>Tin rằng người chơi hiểu xác suất:</b> nhiều người nghĩ “trượt nhiều thì sắp trúng”; nếu game không có đảm bảo thì niềm tin đó dẫn tới thất vọng.</li>
<li><b>Ngẫu nhiên hoá thứ thiết yếu:</b> món bắt buộc để đi tiếp cốt truyện không nên phụ thuộc may rủi.</li>
<li><b>Thưởng nở dần qua các bản cập nhật,</b> mỗi lần thêm “cho vui”, rồi giá trị mọi phần thưởng cũ bị pha loãng.</li>
<li><b>Neo giá bằng món giả</b> chỉ để làm món khác trông rẻ: người chơi nhận ra và mất niềm tin.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Mỗi tỉ lệ rơi có số lần trung bình và số lần cho 10% xui nhất.</li><li>Có đảm bảo cho món người chơi chủ động săn.</li><li>Mọi rương có giá trị kỳ vọng đưa vào mô hình kinh tế.</li><li>Đồ trùng đổi được thành thứ có ích.</li></ul>`,
    { q: "Một món có tỉ lệ rơi 10% mỗi lần, không có đảm bảo. Sau 10 lần, khoảng bao nhiêu người chơi vẫn chưa có món đó?", o: ["Gần 0%, vì đã thử đủ 10 lần", "Khoảng 35%, tức 0,9 mũ 10", "Đúng 10%, như mỗi lần thử", "Khoảng 65%, gần hai phần ba"], a: 1, e: "Xác suất trượt cả 10 lần = 0,9¹⁰ ≈ 0,35. Cách nghĩ “10 × 10% = 100%” là sai vì các lần thử độc lập; vì vậy mới cần đảm bảo." });

  D("ec3", `
<h3>Đào sâu: vận hành kinh tế như senior</h3>
<p>Kinh tế đang sống không chỉnh được bằng cảm giác vì người chơi phản ứng nhanh hơn bản vá. Senior chuẩn bị <b>từ trước khi phát hành</b>:</p>
<ol>
<li><b>Gắn nhãn mọi giao dịch:</b> mỗi lần vàng sinh ra hoặc mất đi đều ghi nguồn (nhiệm vụ, quái, bán cho NPC…) hoặc hố (sửa đồ, thuế chợ…). Không có nhãn thì khi tổng tiền tăng vọt, không ai biết vì sao.</li>
<li><b>Bảng điều khiển</b> (dashboard): tổng cung tiền, nguồn và hố theo nhãn, chỉ số giá một giỏ hàng, tài sản trung vị, phần tiền top 1% giữ.</li>
<li><b>Cảnh báo tự động:</b> so mỗi chỉ số với trung bình 7 ngày trước đó, ví dụ cảnh báo khi tiền tăng ròng gấp 3 lần mức thường.</li>
<li><b>Quy trình sự cố</b> viết sẵn: ai được quyền tắt tính năng, ai liên lạc với người chơi, khi nào quay lui (rollback).</li>
<li><b>Quy trình thay đổi:</b> thử trên máy chủ thử nghiệm, ghi chú bản vá giải thích lý do, đổi từng thứ một và đo 1–2 tuần.</li>
</ol>

<h3>Ví dụ làm mẫu 1: đọc một sự cố nhân bản vàng</h3>
<table><tr><th>Dòng (triệu vàng/ngày)</th><th>Ngày thường</th><th>Ngày sự cố</th><th>Chênh</th></tr>
<tr><td>Nguồn: nhiệm vụ</td><td>3,0</td><td>3,0</td><td>0</td></tr>
<tr><td>Nguồn: quái rơi</td><td>2,5</td><td>2,6</td><td>+0,1</td></tr>
<tr><td>Nguồn: bán cho NPC</td><td>2,0</td><td>9,5</td><td>+7,5</td></tr>
<tr><td><b>Tổng nguồn</b></td><td>7,5</td><td>15,1</td><td>+7,6</td></tr>
<tr><td><b>Tổng hố</b> (sửa đồ, thuế chợ, chế tạo)</td><td>6,0</td><td>6,2</td><td>+0,2</td></tr>
<tr><td><b>Tăng ròng</b></td><td>1,5</td><td>8,9</td><td>+7,4</td></tr></table>
<p>Tăng ròng gấp khoảng 6 lần mức thường, cảnh báo bật. Nhờ có nhãn, nhóm thấy ngay gần như toàn bộ chênh lệch đến từ “bán cho NPC”. Lọc tiếp theo món được bán thấy một món bị lỗi nhân bản. Thứ tự xử lý: giờ đầu tắt việc bán món đó (không tắt cả cửa hàng); trong ngày truy vết tài khoản hưởng lợi; sau đó thu hồi phần vàng bất hợp lệ, không đụng tới người chơi bình thường đã mua bán với họ; cuối cùng thông báo công khai những gì đã xảy ra.</p>
<h3>Ví dụ làm mẫu 2: chỉ số giá một giỏ hàng</h3>
<table><tr><th>Món</th><th>Số lượng</th><th>Giá tuần 1</th><th>Giá tuần 3</th><th>Thành tiền tuần 1 → tuần 3</th></tr>
<tr><td>Quặng</td><td>10</td><td>20</td><td>26</td><td>200 → 260</td></tr>
<tr><td>Thuốc</td><td>4</td><td>50</td><td>55</td><td>200 → 220</td></tr>
<tr><td>Kiếm thép</td><td>1</td><td>600</td><td>720</td><td>600 → 720</td></tr>
<tr><td><b>Giỏ</b></td><td></td><td></td><td></td><td>1.000 → 1.200</td></tr></table>
<p>Chỉ số giá = 1.200 ÷ 1.000 × 100 = 120, tức lạm phát 20% trong hai tuần. Giỏ được cân theo số lượng người chơi thật sự mua, nên một món đắt ít ai mua không làm lệch chỉ số.</p>

<div class="case"><b>Case study: EVE Online và Diablo III</b><p>CCP, hãng làm EVE Online, thuê một nhà kinh tế học (Eyjólfur Guðmundsson) từ năm 2007 và trong nhiều năm công bố báo cáo kinh tế định kỳ với cung tiền, nguồn và hố, chỉ số giá. Một game có thị trường do người chơi điều khiển được vận hành gần giống một nền kinh tế thật. Ngược lại, Diablo III ra mắt với nhà đấu giá, kể cả bằng tiền thật; Blizzard đóng nhà đấu giá vào năm 2014, vì việc mua đồ tốt nhất trên chợ làm suy yếu chính vòng lặp cốt lõi là đi đánh quái để tìm đồ. Bài học: chỉ số kinh tế khoẻ chưa đủ, kinh tế còn phải phục vụ vòng lặp chơi.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Chỉ nhìn tổng tiền,</b> không có nhãn nguồn và hố, nên không tìm được nguyên nhân.</li>
<li><b>Phản ứng quá mạnh:</b> cắt nguồn 50% trong một bản vá, người chơi bình thường chịu thiệt nhiều hơn kẻ khai thác.</li>
<li><b>Thu hồi diện rộng:</b> xoá tiền của cả những người chỉ vô tình mua hàng từ tài khoản khai thác.</li>
<li><b>Đổi nhiều thứ cùng lúc</b> nên không biết thay đổi nào có tác dụng.</li>
<li><b>Im lặng:</b> người chơi tự đoán nguyên nhân và tin đồn lan nhanh hơn thông báo.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Mọi giao dịch có nhãn nguồn hoặc hố.</li><li>Có chỉ số giá giỏ hàng, tài sản trung vị, phần của top 1%.</li><li>Cảnh báo so với trung bình 7 ngày.</li><li>Quy trình sự cố có người chịu trách nhiệm và bước thông báo.</li></ul>`,
    { q: "Giỏ hàng: 5 quặng giá 20, 2 thuốc giá 50, 1 kiếm giá 300 (tổng 500, chỉ số 100). Sau đó quặng lên 24, thuốc giữ 50, kiếm lên 360. Chỉ số giá mới?", o: ["120 (tăng 20%)", "113,3 (tăng 13,3%)", "116 (tăng 16%)", "110 (tăng 10%)"], a: 2, e: "Giỏ mới = 5 × 24 + 2 × 50 + 360 = 120 + 100 + 360 = 580; 580 ÷ 500 × 100 = 116. Con số 113,3 là trung bình cộng phần trăm tăng của ba món, không cân theo giỏ." });

})(GD.trackDeep);
