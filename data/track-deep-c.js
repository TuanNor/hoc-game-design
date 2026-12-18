// Đào sâu bài chuyên ngành: UX, Narrative, Quest.
(function (D) {

  // ───── UX1: Luồng màn hình và wireframe ─────
  D("ux1", `
<h3>Đào sâu: người làm lâu năm nhìn luồng màn hình khác thế nào</h3>
<p>Junior thường bắt đầu từ một màn hình đẹp. Senior bắt đầu từ một bảng: <b>người chơi làm việc gì, bao nhiêu lần mỗi giờ, mỗi lần tốn mấy thao tác</b>. Nhân tần suất với số thao tác ra “chi phí thao tác mỗi giờ”, rồi sửa việc có chi phí lớn nhất trước. Cách này biến cảm giác “menu hơi rườm” thành con số mà cả đội cùng nhìn thấy và xếp ưu tiên được.</p>
<ol>
<li><b>Kiểm kê tác vụ.</b> Liệt kê mọi việc người chơi làm trong menu, kể cả việc nhỏ như đọc mô tả món đồ hay so sánh chỉ số. Tần suất lấy từ dữ liệu chơi thử, hoặc ước lượng từ game cùng thể loại.</li>
<li><b>Chọn mô hình điều hướng</b> (navigation model). Dạng trục và nan hoa (hub and spoke: một màn chính, mọi màn con quay về đó), dạng thẻ (tabs: chuyển ngang giữa các màn cùng cấp), hay vòng tròn chọn nhanh (radial menu). Mỗi dạng hợp với một kiểu điều khiển.</li>
<li><b>Vẽ luồng cho từng kiểu điều khiển.</b> Chuột bấm thẳng vào nút ở xa được; tay cầm phải dời “vùng chọn” (focus) từng bước; màn cảm ứng cần nút đủ to cho ngón tay. Một luồng 3 lần bấm chuột có thể thành 9 lần nhấn phím hướng trên tay cầm.</li>
<li><b>Lập ma trận trạng thái.</b> Mỗi màn nhân với mỗi trạng thái: rỗng, đầy, đang tải, lỗi, bị khoá, có món mới. Ô nào chưa có wireframe là việc còn thiếu.</li>
<li><b>Viết quy tắc nút Quay lại.</b> Từ màn nào quay về đâu, khi mở màn thì vùng chọn đặt ở nút nào, quay lại có nhớ vị trí cũ không. Lập trình viên cần câu trả lời cho từng màn, nếu không họ sẽ tự đoán.</li>
<li><b>Bàn giao.</b> Wireframe kèm ghi chú hành vi (bấm vào đâu, chuyển đi đâu, phát âm thanh gì), danh sách chuỗi chữ với độ dài tối đa, và tiêu chí kiểm thử cho QA.</li>
</ol>
<h3>Ví dụ làm mẫu: làm lại kho đồ của một game nhập vai hành động</h3>
<table><tr><th>Tác vụ</th><th>Lần/giờ</th><th>Thao tác (trước)</th><th>Chi phí/giờ</th><th>Thao tác (sau)</th><th>Chi phí/giờ</th></tr>
<tr><td>Trang bị món mới</td><td>6</td><td>5</td><td>30</td><td>3</td><td>18</td></tr>
<tr><td>Bán 8 món rác một lượt</td><td>3</td><td>26</td><td>78</td><td>11</td><td>33</td></tr>
<tr><td>Uống bình máu qua menu</td><td>10</td><td>3</td><td>30</td><td>1</td><td>10</td></tr>
<tr><td>So sánh chỉ số</td><td>6</td><td>2</td><td>12</td><td>0</td><td>0</td></tr>
<tr><td><b>Tổng</b></td><td></td><td></td><td><b>150</b></td><td></td><td><b>61</b></td></tr></table>
<p>Cách tính dòng bán đồ: trước đây mở kho và mở thẻ bán tốn 2 thao tác, rồi mỗi món tốn 3 (chọn, bấm bán, xác nhận), nên 2 + 8 × 3 = 26. Sau khi cho chọn nhiều: 2 + 8 lần chọn + 1 xác nhận chung = 11. Bình máu chuyển ra ô dùng nhanh (1 phím). Bảng so sánh hiện tự động khi vùng chọn dừng trên món đồ. Tổng chi phí giảm từ 150 xuống 61, tức bớt 89 thao tác mỗi giờ, khoảng 59%.</p>
<p>Thứ tự ưu tiên theo số thao tác tiết kiệm: bán đồ (45), bình máu (20), rồi trang bị và so sánh (mỗi việc 12). Senior cũng ghi luôn <b>cái giá phải trả</b>: chọn nhiều làm tăng nguy cơ bán nhầm món quý, nên thêm nút khoá món yêu thích và bộ lọc “chỉ chọn đồ thường”. Không có thay đổi nào chỉ toàn lợi.</p>
<h3>Senior duyệt wireframe của junior bằng câu hỏi</h3>
<ul>
<li>Luồng này trên tay cầm mất mấy lần nhấn, không chỉ mấy lần bấm chuột?</li>
<li>Màn này lúc rỗng hiện gì? Lúc đầy hiện gì? Mất mạng giữa chừng thì sao?</li>
<li>Đang mở hộp thoại xác nhận mà bấm Quay lại thì chuyện gì xảy ra?</li>
<li>Chuỗi chữ dài nhất trên nút này là bao nhiêu ký tự, sau khi dịch thì sao?</li>
<li>Hiệu ứng chuyển màn dài bao lâu, có chặn thao tác không? 0,4 giây nhân 30 lần mở menu mỗi giờ là 12 giây chờ.</li>
</ul>
<div class="case"><b>Case study: kho đồ của Diablo III trên console</b><p>Khi đưa Diablo III lên máy console (2013), đội làm game không mang nguyên kho đồ dạng lưới của bản PC sang. Bản console dùng vòng tròn chọn ô trang bị và danh sách đồ theo từng loại, so sánh chỉ số ngay khi chọn, vì di chuyển vùng chọn qua một lưới lớn bằng cần analog rất chậm. Bài học: cùng một game, cùng một tác vụ, nhưng khác kiểu điều khiển thì phải vẽ lại luồng, không chỉ phóng to nút.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Thiết kế cho chuột rồi “chuyển” sang tay cầm.</b> Luồng đúng trên một thiết bị có thể rất tệ trên thiết bị khác; nên vẽ song song từ đầu.</li>
<li><b>Hộp xác nhận cho mọi thứ.</b> Hỏi lại quá nhiều khiến người chơi bấm Đồng ý theo phản xạ, đến lúc cần thật thì hộp thoại đã mất tác dụng. Chỉ hỏi lại việc khó khôi phục.</li>
<li><b>Chồng hộp thoại lên nhau.</b> Ba lớp cửa sổ chồng nhau làm người chơi mất phương hướng và làm nút Quay lại khó đoán.</li>
<li><b>Tối ưu việc hiếm.</b> Dành công sức làm đẹp luồng đổi phím (làm một lần) trong khi việc bán đồ (làm hàng chục lần) vẫn rườm.</li>
<li><b>Quên trạng thái chuyển tiếp</b>: đang tải, đang lưu, đang chờ máy chủ. Đây là nơi người chơi bấm liên tục và gây lỗi.</li>
</ul>
<h3>Checklist trước khi gửi duyệt</h3>
<ul><li>Có bảng tác vụ với tần suất và chi phí thao tác trước/sau.</li><li>Có luồng riêng cho từng kiểu điều khiển game hỗ trợ.</li><li>Ma trận trạng thái không còn ô trống.</li><li>Quy tắc Quay lại và vùng chọn mặc định cho từng màn.</li><li>Ghi rõ cái giá của mỗi thay đổi và cách giảm rủi ro.</li></ul>`,
  { q: "Bảng tác vụ: trang bị 6 lần/giờ giảm từ 5 xuống 3 thao tác; uống bình máu 10 lần/giờ giảm từ 3 xuống 1; bán đồ 3 lượt/giờ giảm từ 26 xuống 11. Sửa việc nào trước và tiết kiệm bao nhiêu?",
    o: ["Trang bị nhanh, bớt 12 thao tác mỗi giờ", "Bình máu dùng nhanh, bớt 30 thao tác mỗi giờ", "Bán đồ chọn nhiều, bớt 45 thao tác mỗi giờ", "Bình máu dùng nhanh, bớt 20 thao tác mỗi giờ thôi"],
    a: 2, e: "Lấy tần suất nhân số thao tác bớt được: trang bị 6 × 2 = 12, bình máu 10 × 2 = 20, bán đồ 3 × 15 = 45. Bán đồ tiết kiệm nhiều nhất nên sửa trước." });

  // ───── UX2: HUD và phản hồi trong trận ─────
  D("ux2", `
<h3>Đào sâu: HUD là một ngân sách, không phải một bức tranh</h3>
<p>Senior coi màn hình như một khoản tiền có hạn. Mỗi thứ hiện thường trực trên HUD (lớp thông tin phủ lên màn chơi) lấy đi một phần sự chú ý và một phần diện tích mà lẽ ra dành cho trận đấu. Vì vậy họ không hỏi “nên hiện gì”, mà hỏi “thông tin này xứng đáng được bao nhiêu chỗ, vào lúc nào”.</p>
<ol>
<li><b>Chia ba nhóm hiển thị.</b> Luôn hiện (máu, kỹ năng chính), hiện theo ngữ cảnh (nhiệm vụ khi đi khám phá, máu kẻ địch khi đang đánh), hiện khi được gọi (bản đồ lớn, bảng chỉ số).</li>
<li><b>Đặt vùng an toàn</b> (safe area). TV có thể cắt mép hình, nên HUD nằm trong vùng chừa lề, thường khoảng 90% mỗi chiều. Ở màn 1920×1080, vùng đó là 1728×972 điểm ảnh.</li>
<li><b>Tính khoảng cách nhìn.</b> Người chơi console ngồi cách TV vài mét (gọi là giao diện “10 feet”), nên chữ và biểu tượng phải to hơn bản PC ngồi sát màn. Thử trên TV thật, không chỉ trên màn hình làm việc.</li>
<li><b>Viết luật ưu tiên khi nhiều sự kiện xảy ra cùng lúc.</b> Sự kiện nào được chen ngang, sự kiện nào xếp hàng, sự kiện nào gộp lại.</li>
<li><b>Đặt yêu cầu về độ trễ.</b> Phản hồi trong khoảng 0,1 giây được cảm nhận là tức thì (một ngưỡng quen thuộc trong nghiên cứu giao diện, Jakob Nielsen hay nhắc). Ở 60 hình/giây, một hình kéo dài khoảng 16,7 mili giây, nên 0,1 giây là khoảng 6 hình.</li>
<li><b>Kiểm chứng bằng người chơi.</b> Cho xem ảnh chụp màn chơi trong 5 giây rồi hỏi họ nhớ gì (kiểm tra 5 giây). Hoặc hỏi sau trận: “Lúc nào bạn biết mình sắp chết?”</li>
</ol>
<h3>Ví dụ làm mẫu: ngân sách diện tích HUD ở 1920×1080</h3>
<table><tr><th>Phần tử</th><th>Kích thước (điểm ảnh)</th><th>Diện tích</th><th>Khi khám phá</th><th>Khi chiến đấu</th></tr>
<tr><td>Máu + năng lượng</td><td>420 × 60</td><td>25.200</td><td>Có</td><td>Có</td></tr>
<tr><td>Thanh kỹ năng 4 ô (96 điểm, cách 12)</td><td>420 × 96</td><td>40.320</td><td>Có</td><td>Có</td></tr>
<tr><td>Bản đồ nhỏ</td><td>240 × 240</td><td>57.600</td><td>Có</td><td>Có</td></tr>
<tr><td>Theo dõi nhiệm vụ</td><td>360 × 120</td><td>43.200</td><td>Có</td><td>Ẩn</td></tr></table>
<p>Cả màn có 1920 × 1080 = 2.073.600 điểm ảnh. Khi khám phá, HUD chiếm 166.320, khoảng 8,0%. Khi chiến đấu, ẩn bảng nhiệm vụ còn 123.120, khoảng 5,9%. Thanh kỹ năng rộng 4 × 96 + 3 × 12 = 420, khớp bề ngang thanh máu nên hai khối thẳng hàng. Con số này giúp cả đội tranh luận có căn cứ: ai muốn thêm phần tử mới phải chỉ ra lấy chỗ của cái gì.</p>
<table><tr><th>Mức</th><th>Sự kiện</th><th>Cách báo</th></tr>
<tr><td>1</td><td>Máu dưới 25%</td><td>Chen ngang mọi thứ: viền màn đỏ, nhịp tim, rung tay cầm</td></tr>
<tr><td>2</td><td>Kỹ năng hồi xong</td><td>Ô sáng lên + tiếng “ting” ngắn</td></tr>
<tr><td>3</td><td>Nhặt nguyên liệu</td><td>Gộp trong 2 giây: “+3 Sắt” thay vì 3 dòng riêng</td></tr>
<tr><td>4</td><td>Mở thành tựu</td><td>Đợi hết trận mới hiện</td></tr></table>
<div class="case"><b>Case study: Dead Space (2008)</b><p>Dead Space gần như bỏ hẳn HUD truyền thống. Máu của nhân vật hiện thành dải đèn dọc trên cột sống bộ giáp, năng lượng làm chậm hiện ở lưng, số đạn chiếu ra từ khẩu súng, còn kho đồ là một màn hình ba chiều hiện ra trước mặt nhân vật và game không tạm dừng khi mở. Lựa chọn này phục vụ cảm giác sợ hãi: không có lúc nào an toàn tuyệt đối. Cái giá: camera phải đặt sau lưng để luôn thấy cột sống, và người chơi cần thời gian để học đọc thông tin trên người nhân vật. Một hướng khác là Ghost of Tsushima, dùng hướng gió trong thế giới để dẫn đường thay cho mũi tên trên màn hình.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Mọi thứ đều quan trọng.</b> Khi năm sự kiện cùng nháy đỏ, người chơi không biết nhìn đâu. Chỉ một mức được phép chen ngang.</li>
<li><b>Chỉ dùng màu.</b> Máu thấp chỉ báo bằng đỏ thì người mù màu đỏ – lục dễ bỏ lỡ; cần thêm nhịp nháy, âm thanh hoặc hình dạng.</li>
<li><b>Thử trên một màn hình.</b> HUD đẹp trên màn 27 inch có thể quá nhỏ trên TV ở xa, hoặc bị cắt mép trên TV cũ.</li>
<li><b>Thông báo xếp chồng.</b> Mỗi món nhặt được một dòng, mười món là mười dòng che nửa màn. Gộp lại.</li>
<li><b>Không có luật ẩn hiện.</b> HUD giống nhau lúc ngắm cảnh và lúc đánh boss, phí chỗ ở cả hai lúc.</li>
</ul>
<h3>Checklist trước khi gửi duyệt</h3>
<ul><li>Mỗi phần tử có kích thước, vị trí và nhóm hiển thị.</li><li>Tổng diện tích HUD theo từng ngữ cảnh.</li><li>Mọi phần tử nằm trong vùng an toàn.</li><li>Bảng ưu tiên sự kiện và quy tắc gộp.</li><li>Sự kiện mức 1 báo qua ít nhất 2 kênh, không chỉ bằng màu.</li></ul>`,
  { q: "Màn 1920×1080, HUD phải nằm trong vùng an toàn 90% mỗi chiều. Kích thước vùng an toàn và tỉ lệ diện tích so với cả màn là bao nhiêu?",
    o: ["1728×972, khoảng 81% diện tích", "1728×972, tức là khoảng 90% diện tích", "1824×1026, khoảng 90% diện tích", "1536×864, khoảng 64% diện tích"],
    a: 0, e: "1920 × 0,9 = 1728 và 1080 × 0,9 = 972. Diện tích bằng 0,9 × 0,9 = 0,81, tức khoảng 81%, không phải 90%, vì phần lề bị bớt ở cả hai chiều." });

  // ───── UX3: Nghiên cứu người chơi và accessibility ─────
  D("ux3", `
<h3>Đào sâu: nghiên cứu bắt đầu từ câu hỏi, không từ phương pháp</h3>
<p>Junior hay nói “mình đi playtest đi”. Senior hỏi trước: <b>mình đang muốn biết điều gì, và biết rồi thì sẽ quyết định gì khác</b>. Câu hỏi khác nhau cần phương pháp khác nhau.</p>
<table><tr><th>Câu hỏi</th><th>Phương pháp hợp</th><th>Cỡ mẫu thường dùng</th></tr>
<tr><td>Người chơi có làm được việc X không, kẹt ở đâu?</td><td>Kiểm thử khả dụng (usability test), nói to suy nghĩ</td><td>5 người mỗi vòng</td></tr>
<tr><td>Đoạn này có vui, có quá khó không?</td><td>Playtest có bảng hỏi sau buổi</td><td>10–20 người</td></tr>
<tr><td>Bao nhiêu % bỏ cuộc ở màn 3?</td><td>Dữ liệu đo trong game (telemetry)</td><td>Hàng trăm trở lên</td></tr>
<tr><td>Giao diện có vi phạm nguyên tắc cơ bản không?</td><td>Đánh giá theo nguyên tắc (heuristic review)</td><td>2–3 người đánh giá</td></tr></table>
<p>Trong buổi thử, senior giữ ba quy tắc: không giải thích, không dẫn dắt (“bạn thấy nút này dễ không?” là câu dẫn dắt; “bạn sẽ làm gì tiếp?” thì không), và ghi <b>hành vi</b> trước <b>ý kiến</b>. Người chơi nói “menu ổn” nhưng mất 70 giây để đổi phím thì tin con số 70 giây.</p>
<h3>Ví dụ làm mẫu: chấm mức nghiêm trọng sau một vòng 5 người</h3>
<p>Điểm = số người gặp × mức ảnh hưởng (1: hơi khó chịu, 2: làm chậm rõ rệt, 3: chặn hẳn, không làm tiếp được).</p>
<table><tr><th>Vấn đề</th><th>Số người gặp</th><th>Ảnh hưởng</th><th>Điểm</th></tr>
<tr><td>Cài đặt đổi phím nằm sâu 4 cấp</td><td>3/5</td><td>3</td><td>9</td></tr>
<tr><td>Không thấy nút chọn nhiều khi bán</td><td>4/5</td><td>2</td><td>8</td></tr>
<tr><td>Phụ đề quá nhỏ khi chơi trên TV</td><td>2/5</td><td>2</td><td>4</td></tr>
<tr><td>Biểu tượng “độc” và “cháy” chỉ khác màu</td><td>1/5</td><td>3</td><td>3</td></tr></table>
<p>Xếp theo điểm thì biểu tượng độc/cháy đứng cuối. Nhưng người gặp vấn đề là người duy nhất trong nhóm bị mù màu đỏ – lục, và với họ vấn đề chặn hẳn. Tình trạng này gặp ở khoảng 1 trên 12 nam giới, nên trong 1.000 người chơi nam có thể có khoảng 80 người bị chặn. Senior dùng điểm để xếp việc, nhưng <b>vấn đề chặn hẳn một nhóm người chơi thì sửa ngay</b> dù điểm thấp, và cách sửa (thêm hình dạng riêng cho mỗi biểu tượng) rẻ hơn nhiều so với để tới cuối dự án.</p>
<p>Kế hoạch tiếp theo: 3 vòng × 5 người thay vì 1 vòng 15 người. Cùng 15 người, nhưng sau mỗi vòng sửa xong những lỗi lớn, vòng sau mới thấy được lỗi bị lỗi lớn che khuất.</p>
<h3>Accessibility là việc của cả quy trình</h3>
<p>Accessibility (khả năng tiếp cận: để người khuyết tật hoặc có giới hạn tạm thời vẫn chơi được) chia thành 4 nhóm: vận động, thị giác, thính giác, nhận thức. Bộ <b>Game Accessibility Guidelines</b> (do một nhóm nhà phát triển và chuyên gia soạn, công khai miễn phí) chia khuyến nghị thành mức cơ bản, trung bình và nâng cao; Microsoft cũng có bộ <b>Xbox Accessibility Guidelines</b>. Senior đưa các mục cơ bản vào yêu cầu từ tiền sản xuất, vì nhiều mục phải có từ gốc: phụ đề ghi tên người nói cần dữ liệu tên người nói trong bảng thoại; đổi phím hoàn toàn cần hệ thống điều khiển hỗ trợ từ đầu.</p>
<div class="case"><b>Case study: The Last of Us Part II và Celeste</b><p>The Last of Us Part II (2020) ra mắt với hơn 60 tuỳ chọn tiếp cận, trong đó có chế độ tương phản cao làm nổi nhân vật và vật tương tác trên nền xám, đọc chữ trên màn hình thành tiếng, tín hiệu âm thanh hỗ trợ dẫn đường và tuỳ chọn bỏ qua câu đố. Celeste (2018) có “Assist Mode” cho phép giảm tốc độ game, thể lực leo vô hạn, thêm lượt lướt trên không hoặc bất tử; game nói rõ đây không phải cách chơi theo ý đồ gốc nhưng tôn trọng lựa chọn của người chơi. Hai game rất khác nhau nhưng cùng một ý: thử thách cốt lõi vẫn còn cho người muốn, và có lối vào cho người cần.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Chỉ thử với người trong ngành hoặc bạn bè.</b> Họ quá quen với quy ước game, che mất lỗi của người mới.</li>
<li><b>Viết báo cáo bằng ý kiến.</b> “Người chơi không thích kho đồ” không giúp ai sửa. Viết: “3/5 người không tìm thấy nút bán, trung bình 48 giây”.</li>
<li><b>Coi chế độ dễ là đủ accessibility.</b> Độ khó chỉ là một phần; người khiếm thính cần phụ đề và tín hiệu hình, không cần địch yếu hơn.</li>
<li><b>Để accessibility tới cuối.</b> Lúc đó mỗi mục đều thành sửa hệ thống tốn kém, nên dễ bị cắt.</li>
<li><b>Chỉ xếp theo điểm.</b> Vấn đề chặn hẳn một nhóm nhỏ dễ bị đẩy xuống cuối danh sách.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Có câu hỏi nghiên cứu và quyết định sẽ thay đổi theo kết quả.</li><li>Kịch bản buổi thử không có câu dẫn dắt.</li><li>Báo cáo ghi hành vi, số liệu, mức nghiêm trọng.</li><li>Mục accessibility cơ bản có trong yêu cầu từ đầu.</li><li>Vấn đề chặn hẳn được sửa bất kể điểm.</li></ul>`,
  { q: "Sau vòng thử 5 người, vấn đề “biểu tượng độc và cháy chỉ khác màu” chỉ 1/5 người gặp (người bị mù màu) nhưng chặn hẳn họ. Senior xử lý thế nào?",
    o: ["Để cuối danh sách vì điểm thấp nhất trong bảng", "Chờ vòng thử sau xem có thêm người gặp hay không", "Đổi sang hai màu khác dễ phân biệt hơn là đủ", "Sửa ngay, thêm hình dạng riêng mỗi biểu tượng"],
    a: 3, e: "Vấn đề chặn hẳn một nhóm người chơi (khoảng 1/12 nam giới) phải sửa dù điểm thấp. Đổi màu vẫn dựa vào màu; thêm hình dạng riêng mới giải quyết tận gốc và rất rẻ." });

  // ───── NA1: Cấu trúc câu chuyện cho game ─────
  D("na1", `
<h3>Đào sâu: câu chuyện cũng có ngân sách</h3>
<p>Junior viết câu chuyện rồi mới hỏi làm được không. Senior viết câu chuyện <b>trong</b> ngân sách: bao nhiêu phút người chơi chỉ ngồi xem, bao nhiêu địa điểm riêng, bao nhiêu dòng thoại thu âm, bao nhiêu nhân vật có mô hình riêng. Mỗi nhịp trong bảng nhịp được gắn một <b>hình thức kể</b> và một <b>giá</b>.</p>
<ol>
<li><b>Viết “xương sống”</b> (spine): 5–8 nhịp mà thiếu một nhịp thì câu chuyện gãy. Các nhịp còn lại là “thịt”, cắt được nếu thiếu thời gian.</li>
<li><b>Chọn hình thức kể cho từng nhịp.</b> Cắt cảnh dựng tay (cinematic: camera, diễn xuất được làm riêng, đắt nhất), cảnh thoại dựng trong engine (rẻ hơn), vừa đi vừa nói (walk-and-talk: người chơi vẫn điều khiển), kể qua môi trường (đồ vật, xác, ghi chú trong màn), và câu thoại ngắn khi chơi.</li>
<li><b>Đặt trần thời gian xem.</b> Ví dụ phần không điều khiển được không vượt 10% thời lượng. Con số tuỳ thể loại; game nặng cốt truyện có thể cao hơn.</li>
<li><b>Vẽ hai đường cong chồng nhau:</b> căng thẳng của truyện và cường độ gameplay. Chỗ cả hai cùng đỉnh là cao trào; chỗ cả hai cùng thấp quá lâu là nơi người chơi bỏ game.</li>
<li><b>Duyệt cùng các bộ phận.</b> Level designer cần biết nhịp nào xảy ra ở địa điểm nào; âm thanh cần biết số dòng thu âm; producer cần tổng chi phí.</li>
</ol>
<h3>Ví dụ làm mẫu: game phiêu lưu 8 giờ</h3>
<p>8 giờ = 480 phút. Trần thời gian xem 10% = 48 phút. Giả sử một phút cắt cảnh dựng tay tốn 10 ngày công, một phút cảnh trong engine tốn 2 ngày công, một phút vừa đi vừa nói tốn 1 ngày công.</p>
<table><tr><th>Hình thức</th><th>Số cảnh × phút</th><th>Tổng phút</th><th>Tính vào thời gian xem?</th><th>Ngày công</th></tr>
<tr><td>Cắt cảnh dựng tay</td><td>6 × 3</td><td>18</td><td>Có</td><td>180</td></tr>
<tr><td>Cảnh thoại trong engine</td><td>10 × 2</td><td>20</td><td>Có</td><td>40</td></tr>
<tr><td>Vừa đi vừa nói</td><td>12 × 1,5</td><td>18</td><td>Không</td><td>18</td></tr>
<tr><td><b>Tổng</b></td><td></td><td>56</td><td><b>38 phút xem</b></td><td><b>238</b></td></tr></table>
<p>Thời gian xem 38 phút, khoảng 7,9% của 480, nằm trong trần 48 phút. Nhưng producer chỉ cấp 200 ngày công, đang vượt 38. Senior không cắt nhịp, mà <b>đổi hình thức</b>: chuyển 2 cắt cảnh dựng tay (6 phút) không thuộc xương sống sang cảnh trong engine. Tiết kiệm 60 ngày, tốn thêm 12 ngày: 238 − 60 + 12 = 190 ngày công, dưới ngân sách. Các nhịp xương sống vẫn giữ cắt cảnh dựng tay.</p>
<h3>Senior duyệt bảng nhịp của junior</h3>
<ul>
<li>Nếu cắt nhịp này, người chơi mất thông tin gì? Không mất gì thì nhịp đó là “thịt”.</li>
<li>Ở điểm giữa (midpoint), gameplay đổi gì? Truyện đổi hướng mà cách chơi y nguyên thì người chơi không cảm thấy bước ngoặt.</li>
<li>Bao lâu từ lúc bật game tới lần đầu người chơi được tự điều khiển?</li>
<li>Thông tin bắt buộc có nằm trong nội dung phụ có thể bỏ qua không?</li>
</ul>
<div class="case"><b>Case study: Hades (Supergiant Games, 2020)</b><p>Trong game roguelike (mỗi lượt chơi bắt đầu lại từ đầu), chết là chuyện thường. Hades biến chính việc chết thành nhịp kể chuyện: mỗi lần nhân vật chết và quay về nhà, các nhân vật trong nhà có câu thoại mới, phản ứng với điều vừa xảy ra trong lượt chơi, và câu chuyện chính tiến thêm một chút. Cấu trúc truyện được thiết kế khớp với vòng lặp chơi thay vì chen vào giữa nó. Một ví dụ cũ hơn là Half-Life (1998): gần như không cắt quyền điều khiển của người chơi, câu chuyện diễn ra quanh họ ngay trong màn.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Viết xong cả cuốn truyện rồi mới ghép gameplay vào.</b> Kết quả là cắt cảnh dài nối các đoạn chơi không liên quan.</li>
<li><b>Dồn bối cảnh vào đầu game.</b> Mười phút giải thích lịch sử thế giới trước khi người chơi quan tâm tới ai.</li>
<li><b>Hồi 3 kéo dài.</b> Người chơi đã nắm hết kỹ năng; thêm màn chỉ thêm mệt. Hồi cuối nên ngắn và dồn dập.</li>
<li><b>Không chuẩn bị cho việc cắt.</b> Không phân biệt xương sống và thịt, nên khi trễ hạn phải cắt bừa và truyện có lỗ hổng.</li>
<li><b>Đếm phút mà không đếm giá.</b> Hai phút cắt cảnh dựng tay và hai phút thoại trong engine có giá rất khác nhau.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Xương sống 5–8 nhịp được đánh dấu.</li><li>Mỗi nhịp có hình thức kể, số phút và giá.</li><li>Tổng thời gian xem dưới trần đã thống nhất.</li><li>Có đường cong căng thẳng và cường độ gameplay chồng nhau.</li><li>Có phương án đổi hình thức trước khi phải cắt nhịp.</li></ul>`,
  { q: "Game 10 giờ, trần thời gian xem là 8% thời lượng. Đã lên kế hoạch 5 cắt cảnh × 4 phút và 12 cảnh thoại trong engine × 2 phút. So với trần thì sao?",
    o: ["Vượt trần khoảng 4 phút", "Còn dư khoảng 4 phút", "Còn dư khoảng 8 phút nữa", "Vượt trần khoảng 12 phút"],
    a: 1, e: "10 giờ = 600 phút, 8% là 48 phút. Đã dùng 5 × 4 + 12 × 2 = 20 + 24 = 44 phút, còn dư 4 phút." });

  // ───── NA2: Viết thoại và văn bản trong game (kèm bản địa hoá) ─────
  D("na2", `
<h3>Đào sâu: kịch bản game là một bảng dữ liệu</h3>
<p>Trong studio, thoại không nằm trong file Word dài mà trong <b>bảng chuỗi chữ</b> (string table): mỗi dòng có ID, người nói, nội dung, ngữ cảnh, cảm xúc cho diễn viên lồng tiếng, độ dài tối đa, có thu âm không. Senior viết hay, nhưng còn viết sao cho bảng này dùng được bởi diễn viên, người dịch, lập trình viên và QA.</p>
<ul>
<li><b>Giới hạn độ dài.</b> Nhiều chuẩn phụ đề dùng khoảng 37–42 ký tự mỗi dòng, tối đa 2 dòng. Tốc độ đọc thường lấy khoảng 15–17 ký tự mỗi giây, nên một phụ đề 84 ký tự cần hiện khoảng 84 / 17 ≈ 4,9 giây.</li>
<li><b>Bark có luật lặp.</b> Ngoài số biến thể, đặt thời gian chờ: cùng một bark không phát lại trong 30 giây, cùng một nhân vật không nói liên tiếp hai lần trong 5 giây.</li>
<li><b>Đếm dòng thu âm.</b> 3 kiểu địch × 6 sự kiện × 4 biến thể = 72 dòng. Nếu một buổi thu được khoảng 60 dòng bark mỗi giờ thì cần khoảng 1,2 giờ cho mỗi ngôn ngữ có lồng tiếng.</li>
</ul>
<h3>Bản địa hoá: những điều chỉ ai đã làm mới biết</h3>
<p>Bản địa hoá (localization) là đưa game sang ngôn ngữ và văn hoá khác, không chỉ dịch chữ. Phần lớn rủi ro nằm ở khâu thiết kế, không ở người dịch.</p>
<ol>
<li><b>Chữ phình ra.</b> Bản tiếng Đức hay tiếng Pháp thường dài hơn tiếng Anh khoảng 20–35%; tiếng Việt cũng hay dài hơn tiếng Anh. Tiếng Trung, Nhật ngắn hơn về số ký tự nhưng cần cỡ chữ lớn hơn để đọc rõ. Ô chữ phải co giãn hoặc chừa chỗ.</li>
<li><b>ID và biến thay thế.</b> Câu có số hay tên dùng biến trong một câu trọn vẹn: “Bạn nhận được {so_luong} vàng”, để người dịch tự đặt vị trí biến. Cần xử lý số nhiều (tiếng Anh “1 coin / 2 coins”, tiếng Nga có nhiều dạng) và giống ngữ pháp (nhiều ngôn ngữ đổi chữ theo giới tính người chơi).</li>
<li><b>Font đủ dấu.</b> Font phải có đủ ký tự của mọi ngôn ngữ. Tiếng Việt có chữ mang hai dấu chồng như ẫ, ặ, ở; nhiều font chỉ có dấu đơn, hiện ra ô vuông hoặc dấu đè lên dòng trên. Cần chừa khoảng cách dòng cho dấu chồng.</li>
<li><b>Giả lập bản dịch</b> (pseudo-localization). Trước khi có bản dịch thật, tự động đổi mọi chuỗi thành phiên bản dài hơn 30–40% có thêm dấu lạ, để phát hiện sớm chữ tràn, chữ bị cắt, và chuỗi bị viết cứng trong code (không đổi khi giả lập).</li>
<li><b>Khoá chuỗi</b> (string freeze). Đến một mốc, không sửa chữ nữa để người dịch làm. Sửa sau mốc này tốn tiền và dễ lệch giữa các ngôn ngữ.</li>
<li><b>Ngữ cảnh cho người dịch.</b> Kèm ảnh chụp màn hình, ai nói với ai, giọng gì, giới hạn ký tự. Từ “Fire” là “bắn” hay “lửa” hay “sa thải” tuỳ ngữ cảnh.</li>
<li><b>Duyệt văn hoá.</b> Biểu tượng, cử chỉ, màu sắc, con số, chi tiết lịch sử, tôn giáo có thể mang nghĩa khác hoặc vi phạm luật ở thị trường khác. Cần người am hiểu thị trường đó xem trước.</li>
<li><b>Kiểm thử bản dịch</b> (LQA). Người kiểm thử đọc chữ ngay trong game, vì bản dịch đúng trên bảng tính vẫn có thể tràn ô hay sai ngữ cảnh khi chơi.</li>
</ol>
<h3>Ví dụ làm mẫu: một nút và một bảng chuỗi</h3>
<p>Nút “Upgrade” trong bản tiếng Anh dài nhất 14 ký tự (chuỗi dài nhất có thể hiện trên nút). Chừa 30% cho ngôn ngữ dài hơn: 14 × 1,3 = 18,2, làm tròn lên thành 19 ký tự. Ô chữ được thiết kế chứa 19 ký tự ở cỡ chữ chuẩn và tự thu nhỏ tối đa 10% nếu vẫn tràn.</p>
<table><tr><th>ID</th><th>Nội dung</th><th>Ngữ cảnh</th><th>Tối đa</th></tr>
<tr><td>ui_upgrade_btn</td><td>Nâng cấp</td><td>Nút trong chi tiết vũ khí</td><td>19</td></tr>
<tr><td>ui_gold_received</td><td>Bạn nhận được {so_luong} vàng.</td><td>Thông báo; {so_luong} là số, có dạng số ít/nhiều</td><td>40</td></tr>
<tr><td>smith_greet_02</td><td>Lại là ngươi. Lần này gãy cái gì?</td><td>Thợ rèn, cộc nhưng quý người chơi; lồng tiếng</td><td>42</td></tr></table>
<div class="case"><b>Case study: người kể chuyện của Bastion và một bản dịch nổi tiếng vì sai</b><p>Bastion (Supergiant Games, 2011) có một người kể chuyện bình luận theo hành động của người chơi ngay khi đang chơi: chọn vũ khí nào, rơi khỏi mép đất, đập phá đồ vật, giọng kể đều có câu tương ứng. Đó là hệ thống bark được viết như một nhân vật có giọng riêng, với rất nhiều dòng ngắn gắn với sự kiện. Ở chiều ngược lại, câu “All your base are belong to us” trong bản tiếng Anh của Zero Wing (bản Mega Drive) trở thành ví dụ kinh điển về dịch thiếu ngữ cảnh và thiếu kiểm thử.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Viết chữ cứng trong code hoặc trong ảnh.</b> Chữ vẽ thẳng vào hình phải vẽ lại cho từng ngôn ngữ.</li>
<li><b>Ghép câu từ mảnh</b> vì tiện, rồi cả đội dịch phải xin sửa code.</li>
<li><b>Sửa thoại sau khi khoá chuỗi</b> mà không báo, khiến các ngôn ngữ lệch nhau.</li>
<li><b>Chọn font vì đẹp ở tiếng Anh</b> rồi mới phát hiện thiếu dấu tiếng Việt hoặc thiếu chữ Hán.</li>
<li><b>Viết đùa chơi chữ không ghi chú.</b> Người dịch không biết đó là chơi chữ, dịch sát nghĩa và mất hết.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Mỗi chuỗi có ID, ngữ cảnh, độ dài tối đa.</li><li>Không ghép mảnh; biến nằm trong câu trọn vẹn, có xử lý số nhiều.</li><li>Đã chạy giả lập bản dịch và sửa chỗ tràn.</li><li>Font đủ dấu cho mọi ngôn ngữ, kể cả dấu chồng.</li><li>Có mốc khoá chuỗi, có người duyệt văn hoá và LQA.</li></ul>`,
  { q: "Chuỗi dài nhất trên một nút ở bản tiếng Anh là 14 ký tự. Đội chừa 30% cho ngôn ngữ dài hơn. Ô chữ nên chứa được tối thiểu bao nhiêu ký tự?",
    o: ["18 ký tự, bỏ phần lẻ đi", "17 ký tự là vừa đủ", "19 ký tự, làm tròn lên", "28 ký tự, gấp đôi cho chắc ăn"],
    a: 2, e: "14 × 1,3 = 18,2. Phải làm tròn lên thành 19, vì 18 ký tự không chứa được chuỗi dài 18,2 theo ước tính; gấp đôi thì phí chỗ không cần thiết." });

  // ───── NA3: Thiết kế phân nhánh và trạng thái ─────
  D("na3", `
<h3>Đào sâu: phân nhánh là bài toán khối lượng</h3>
<p>Mỗi lựa chọn tạo nhánh mới nhân đôi lượng nội dung phía sau nó. Senior luôn tính ba con số trước khi viết: <b>tổng số dòng phải viết</b>, <b>số dòng một người chơi thấy trong một lượt</b>, và <b>số tổ hợp trạng thái phải kiểm thử</b>. Tỉ lệ giữa con số thứ hai và thứ nhất cho biết bao nhiêu công sức người chơi thật sự được hưởng.</p>
<h3>Ví dụ làm mẫu: 3 lựa chọn, mỗi cảnh 40 dòng</h3>
<table><tr><th>Cấu trúc</th><th>Số cảnh phải viết</th><th>Tổng dòng</th><th>Một lượt thấy</th><th>Tỉ lệ thấy</th></tr>
<tr><td>Phân nhánh đầy đủ (mỗi lựa chọn tách hẳn)</td><td>1 + 2 + 4 + 8 = 15</td><td>600</td><td>4 cảnh = 160</td><td>khoảng 27%</td></tr>
<tr><td>Nhánh – nút thắt (4 cảnh chung 40 dòng, mỗi lựa chọn có 2 đoạn nhánh 20 dòng)</td><td>4 chung + 6 đoạn nhánh</td><td>160 + 120 = 280</td><td>160 + 3 × 20 = 220</td><td>khoảng 79%</td></tr></table>
<p>Cây đầy đủ cho 8 kết khác nhau nhưng người chơi chỉ thấy khoảng một phần tư công sức. Nhánh – nút thắt viết chưa tới một nửa số dòng (280 so với 600) mà người chơi thấy gần 4/5. Senior thường lai hai cách: phần lớn dùng nút thắt, cộng <b>biến trạng thái</b> để rải những dòng phản ứng nhỏ ở các cảnh chung (ví dụ cảnh cuối thêm 8 dòng khác nhau tuỳ một biến).</p>
<h3>Ba mức phản ứng</h3>
<ul>
<li><b>Bề mặt</b>: một câu chào khác, một chi tiết trên tường. Rẻ, nên dùng nhiều.</li>
<li><b>Cục bộ</b>: một cảnh hay một nhiệm vụ đổi kết quả. Vừa phải.</li>
<li><b>Toàn cục</b>: đổi phe, đổi kết thúc, mất một đồng đội. Đắt, nên ít và phải báo trước cho người chơi thấy lựa chọn đó nặng.</li>
</ul>
<h3>Sổ đăng ký biến trạng thái</h3>
<p>Khi game có hàng trăm biến, lỗi lớn nhất là đặt biến ở một chỗ rồi quên đọc, hoặc đọc một biến mà không ai đặt. Senior giữ một bảng:</p>
<table><tr><th>Biến</th><th>Kiểu</th><th>Mặc định</th><th>Đặt ở</th><th>Đọc ở</th></tr>
<tr><td>cuu_dan_lang</td><td>Đúng/sai</td><td>sai</td><td>Chương 1, làng cháy</td><td>Ch.1 nút thắt; Ch.4 bà lão; cảnh kết</td></tr>
<tr><td>danh_tieng_phe_rung</td><td>Số (−50 đến 50)</td><td>0</td><td>6 nhiệm vụ phụ</td><td>Giá hàng; lính gác; Ch.3</td></tr>
<tr><td>thai_do_thay</td><td>Liệt kê: tin / nghi / ghét</td><td>tin</td><td>3 đoạn thoại Ch.2</td><td>Ch.5 thầy có đến cứu không</td></tr></table>
<p>Biến nào chỉ có cột “Đặt ở” mà trống cột “Đọc ở” là lựa chọn không có hệ quả: hoặc thêm chỗ đọc, hoặc bỏ lựa chọn. Kiểm thử cũng dựa vào bảng này: 3 biến đúng/sai có 2 × 2 × 2 = 8 tổ hợp, nhưng chỉ cần kiểm những chỗ đọc biến, không cần chơi lại cả game 8 lần.</p>
<h3>Một hướng khác: mẩu truyện theo điều kiện</h3>
<p>Thay vì vẽ cây, nhiều game viết các mẩu truyện độc lập (storylet), mỗi mẩu có điều kiện xuất hiện dựa trên chỉ số của người chơi, và khi chơi xong thì đổi chỉ số. Fallen London của Failbetter Games là ví dụ nổi tiếng với hệ thống “qualities”. Cách này mở rộng tốt khi nội dung nhiều, nhưng khó bảo đảm một mạch truyện chính chặt chẽ.</p>
<div class="case"><b>Case study: 80 Days (inkle, 2014) và ngôn ngữ ink</b><p>80 Days là game du hành vòng quanh thế giới bằng chữ, mỗi chặng là một đoạn văn có lựa chọn. Câu chữ phản ứng liên tục với trạng thái: tiền, đồ mang theo, sức khoẻ và quan hệ giữa người hầu và ông chủ. inkle viết game bằng ink, ngôn ngữ do chính họ làm rồi công khai miễn phí. Ink tự đếm số lần mỗi đoạn đã được đọc, nên người viết dùng ngay “đã ghé đây chưa” làm điều kiện mà không phải tự tạo biến cho mọi thứ.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Lựa chọn giả mà không bù.</b> Hai lựa chọn dẫn tới cùng một câu ngay sau đó; người chơi nhận ra và mất niềm tin vào mọi lựa chọn khác. Ít nhất phải có một phản ứng bề mặt.</li>
<li><b>Hệ quả toàn cục không báo trước.</b> Người chơi mất đồng đội vì một câu trả lời họ tưởng là bình thường, cảm thấy bị lừa chứ không thấy hối hận.</li>
<li><b>Biến mồ côi</b>: đặt mà không đọc, hoặc đọc mà không ai đặt.</li>
<li><b>Viết cây trước khi tính khối lượng.</b> Tới khi tính thì đã quá muộn để đổi cấu trúc.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đã tính tổng dòng, dòng một lượt thấy, tỉ lệ thấy.</li><li>Mỗi lựa chọn có ít nhất một phản ứng.</li><li>Hệ quả toàn cục được báo trước.</li><li>Sổ biến không có biến mồ côi.</li><li>Kế hoạch kiểm thử dựa trên các chỗ đọc biến.</li></ul>`,
  { q: "Câu chuyện có 4 lựa chọn đôi, phân nhánh đầy đủ (mỗi lựa chọn tách hẳn), mỗi cảnh 30 dòng. Tổng số dòng phải viết và số dòng một lượt chơi thấy là?",
    o: ["930 dòng, một lượt thấy 150", "480 dòng, một lượt thấy 150", "930 dòng, một lượt thấy 120", "1.050 dòng, một lượt thấy 150"],
    a: 0, e: "Số cảnh: 1 + 2 + 4 + 8 + 16 = 31, nhân 30 = 930 dòng. Một lượt đi qua 5 cảnh (gốc + 4 lựa chọn) = 150 dòng, chỉ khoảng 16%." });

  // ───── QU1: Giải phẫu một nhiệm vụ ─────
  D("qu1", `
<h3>Đào sâu: nhiệm vụ là một sản phẩm nhỏ có ngân sách</h3>
<p>Junior viết nhiệm vụ như một truyện ngắn. Senior viết một <b>trang tóm tắt nhiệm vụ</b> (quest one-pager) mà producer, level designer, người viết và âm thanh đều đọc được trong hai phút. Trang đó trả lời: nhiệm vụ này làm gì cho cả game, người chơi làm gì bằng tay, tốn bao nhiêu, thưởng bao nhiêu.</p>
<ol>
<li><b>Vai trò trong cấu trúc lớn.</b> Dạy một cơ chế, giới thiệu một phe, hé lộ bí mật của thế giới, hay là quãng nghỉ sau chuỗi trận căng. Nhiệm vụ không có vai trò thì dễ bị cắt.</li>
<li><b>Tỉ lệ hành động.</b> Bao nhiêu phần trăm nói chuyện, khám phá, chiến đấu, giải đố. So với các nhiệm vụ trước đó để tránh ba nhiệm vụ liền nhau toàn đánh nhau.</li>
<li><b>Danh sách tài nguyên</b>: NPC mới hay dùng lại, địa điểm mới hay dùng lại, số dòng thoại, có cắt cảnh không, vật phẩm mới.</li>
<li><b>Phần thưởng theo kinh tế game.</b> Nếu kinh tế dự tính người chơi kiếm một lượng vàng nhất định mỗi phút chơi, phần thưởng nhiệm vụ nên quanh mức đó; thấp hơn nhiều thì người chơi thấy phí công, cao hơn nhiều thì phá cân bằng.</li>
<li><b>Ký ức mục tiêu.</b> Một câu: một tuần sau người chơi sẽ kể lại điều gì về nhiệm vụ này.</li>
</ol>
<h3>Ví dụ làm mẫu: trang tóm tắt “Thảo dược cho bà lang”</h3>
<table><tr><th>Mục</th><th>Nội dung</th></tr>
<tr><td>Vai trò</td><td>Giới thiệu nhóm thợ săn (phe sẽ quan trọng ở chương 3); dạy cơ chế leo vách</td></tr>
<tr><td>Thời lượng</td><td>25 phút: nói chuyện 5 (20%), khám phá 12 (48%), chiến đấu 8 (32%)</td></tr>
<tr><td>Tài nguyên</td><td>3 NPC (1 mới: trưởng nhóm thợ săn), 46 dòng thoại, 1 địa điểm mới (hang suối), 0 cắt cảnh dựng tay</td></tr>
<tr><td>Phần thưởng</td><td>Kinh tế dự tính 120 vàng mỗi 10 phút → 25 phút ≈ 300 vàng. Chia: 180 vàng + găng leo (giá trị 120)</td></tr>
<tr><td>Phần thưởng cảm xúc</td><td>Con gái bà lang khỏi bệnh, sau này xuất hiện ở chợ và giảm giá thuốc</td></tr>
<tr><td>Ký ức mục tiêu</td><td>“Mình đã chọn chia thuốc cho thợ săn, và họ quay lại cứu mình”</td></tr></table>
<p>Kiểm tra nhanh: 5 + 12 + 8 = 25 phút; 300 = 120 × 25 / 10; 180 + 120 = 300. Găng leo vừa là phần thưởng vật chất vừa gắn với cơ chế vừa học, nên người chơi dùng nó ngay thay vì bán đi.</p>
<h3>Senior duyệt nhiệm vụ của junior</h3>
<ul>
<li>Người chơi làm gì bằng tay trong 25 phút này? Nếu câu trả lời là “đi và nói chuyện” thì nhiệm vụ chưa có gameplay.</li>
<li>Biến cố có được gài trước không? Biến cố không có dấu hiệu báo trước khiến người chơi thấy bị lừa, không thấy bất ngờ.</li>
<li>Phần thưởng có hợp với cách chơi người chơi đã chọn không?</li>
<li>Dòng mục tiêu trên HUD có đủ rõ để làm theo khi đã quên đoạn thoại không?</li>
<li>Có dùng lại được địa điểm, NPC sẵn có không?</li>
</ul>
<div class="case"><b>Case study: nhiệm vụ trung thành trong Mass Effect 2 (BioWare, 2010)</b><p>Mỗi đồng đội trong Mass Effect 2 có một nhiệm vụ trung thành gắn với chuyện riêng của họ: người cha, người em, quá khứ phải đối mặt. Mồi là quan hệ với nhân vật mà người chơi đã quen; phần thưởng vừa là kỹ năng mới vừa là lòng trung thành của đồng đội; và kết của nó có hệ quả trì hoãn: ở nhiệm vụ cuối game, đồng đội chưa trung thành dễ chết hơn. Một cấu trúc làm cho nhiệm vụ phụ có trọng lượng ngang nhiệm vụ chính.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Bức tường thoại khi giao nhiệm vụ.</b> Người chơi nhận việc sau 3 phút nghe giải thích. Mồi nên ngắn; thông tin chi tiết đưa dần trong lúc chơi.</li>
<li><b>Biến cố rẻ tiền.</b> “Hoá ra người giao việc là kẻ xấu” lặp lại nhiều lần khiến người chơi nghi ngờ mọi NPC.</li>
<li><b>Phần thưởng không liên quan</b> tới nhân vật người chơi đang xây dựng.</li>
<li><b>Mọi nhiệm vụ cùng động từ.</b> Mười nhiệm vụ liền đều “đi tới – đánh – quay về”.</li>
<li><b>Không ghi vai trò.</b> Đến lúc cắt bớt nội dung, không ai biết nhiệm vụ nào quan trọng.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Có vai trò trong cấu trúc lớn và ký ức mục tiêu.</li><li>Tỉ lệ hành động khác các nhiệm vụ liền kề.</li><li>Danh sách tài nguyên và số dòng thoại.</li><li>Phần thưởng khớp với kinh tế và cách chơi.</li><li>Biến cố có dấu hiệu gài trước.</li></ul>`,
  { q: "Kinh tế game dự tính người chơi kiếm 90 vàng mỗi 10 phút. Nhiệm vụ dài 30 phút đã thưởng một món đồ trị giá 150 vàng. Nên thưởng thêm khoảng bao nhiêu vàng?",
    o: ["Thêm 270 vàng, đúng bằng mức 30 phút", "Thêm 150 vàng cho bằng giá món đồ", "Không thêm, vì món đồ đã đủ giá trị", "Thêm khoảng 120 vàng là vừa mức"],
    a: 3, e: "30 phút tương ứng 90 × 3 = 270 vàng. Món đồ đã chiếm 150, nên thêm 270 − 150 = 120 vàng là vừa mức kinh tế." });

  // ───── QU2: Logic nhiệm vụ và trường hợp phá luồng ─────
  D("qu2", `
<h3>Đào sâu: viết nhiệm vụ như người làm hệ thống</h3>
<p>Lỗi nhiệm vụ là loại lỗi khiến người chơi bỏ game nhiều nhất, vì nó chặn đường tiến lên. Senior viết logic nhiệm vụ để <b>lập trình viên không phải đoán</b> và <b>QA có thể kiểm từng ô</b>. Họ giữ mấy nguyên tắc:</p>
<ul>
<li><b>Tách “sự thật về thế giới” khỏi “trạng thái nhiệm vụ”.</b> “Người chơi đang giữ chìa khoá” là sự thật của thế giới, có thể đúng trước khi nhận nhiệm vụ. Nhiệm vụ chỉ đọc sự thật đó, không tự giả định.</li>
<li><b>Mỗi bước chạy lại không gây hại</b> (idempotent): đi vào vùng kích hoạt hai lần không thưởng hai lần, nói chuyện lại với NPC không đẩy nhiệm vụ lùi.</li>
<li><b>Lưu tối thiểu.</b> File lưu chỉ cần mã trạng thái và vài biến; vị trí NPC, kẻ địch được dựng lại từ trạng thái khi tải. Lưu quá nhiều thì dễ lưu luôn cả lỗi.</li>
<li><b>Đồ thị phụ thuộc</b> giữa các nhiệm vụ: nhiệm vụ nào khoá, mở hoặc huỷ nhiệm vụ nào. Hai nhiệm vụ cùng cần một NPC là nơi hay sinh lỗi.</li>
<li><b>Công cụ gỡ lỗi</b>: lệnh nhảy tới bất kỳ bước nào, lệnh in trạng thái. Không có thì QA phải chơi lại 40 phút để kiểm một bước.</li>
</ul>
<h3>Ví dụ làm mẫu: bảng trạng thái “Lá thư của người đưa tin”</h3>
<table><tr><th>Trạng thái</th><th>Điều kiện chuyển</th><th>Hành động khi chuyển</th><th>Nếu tải lại ở đây</th></tr>
<tr><td>S0 Chưa nhận</td><td>Nói với trưởng làng</td><td>Bật điểm đánh dấu tới trạm gác</td><td>—</td></tr>
<tr><td>S1 Tìm người đưa tin</td><td>Vào vùng trạm gác</td><td>Bật NPC đưa tin; nếu đã có lá thư → nhảy S3</td><td>NPC đứng ở trạm gác</td></tr>
<tr><td>S2 Hộ tống về làng</td><td>NPC tới cổng làng</td><td>Tắt điểm kiểm tra hộ tống</td><td>NPC xuất hiện ở điểm kiểm tra gần nhất</td></tr>
<tr><td>S3 Mang thư cho trưởng làng</td><td>Đưa thư</td><td>Thưởng; mở nhiệm vụ tiếp theo</td><td>Thư nằm trong túi</td></tr>
<tr><td>S4 Hoàn thành</td><td>—</td><td>—</td><td>—</td></tr></table>
<p>Nếu người đưa tin chết ở S2, lá thư rơi ra từ xác và nhiệm vụ nhảy thẳng S3, kèm một câu thoại khác của trưởng làng. Không có trạng thái “thất bại” vì nhiệm vụ này nằm trên mạch chính.</p>
<p><b>Ma trận kiểm thử</b>: 4 trạng thái đang chạy (S0–S3) × 5 kiểu phá luồng (lưu và tải lại, chết, rời vùng, giết NPC, có sẵn vật phẩm) = 20 ô. Mỗi ô ghi kết quả mong đợi để QA kiểm.</p>
<p><b>Đọc dữ liệu sau phát hành</b> (phễu: số người còn lại sau mỗi bước):</p>
<table><tr><th>Bước</th><th>Số người</th><th>Mất so với bước trước</th></tr>
<tr><td>Nhận nhiệm vụ</td><td>10.000</td><td>—</td></tr>
<tr><td>Tới trạm gác</td><td>9.200</td><td>8%</td></tr>
<tr><td>Bắt đầu hộ tống</td><td>8.900</td><td>khoảng 3%</td></tr>
<tr><td>Về tới làng</td><td>5.300</td><td>khoảng 40%</td></tr>
<tr><td>Hoàn thành</td><td>5.100</td><td>khoảng 4%</td></tr></table>
<p>Đoạn hộ tống mất 3.600 trên 8.900 người, khoảng 40%. Đây không còn là “người chơi bận” mà là dấu hiệu có chỗ kẹt hoặc quá khó. Việc tiếp theo: lọc báo cáo lỗi và đoạn ghi trạng thái ở bước này, rồi xem lại tốc độ đi của NPC và độ khó trận phục kích.</p>
<div class="case"><b>Case study: Morrowind và Skyrim xử lý NPC quan trọng</b><p>Morrowind (Bethesda, 2002) cho phép giết cả NPC quan trọng của mạch chính; khi đó game hiện thông báo rằng sợi chỉ của lời tiên tri đã đứt, người chơi có thể tải lại bản lưu hoặc tiếp tục trong một thế giới đã hỏng. Skyrim (2011) chọn cách khác: nhiều NPC quan trọng được đánh dấu “thiết yếu”, khi hết máu thì quỵ xuống rồi đứng dậy thay vì chết. Hai cách là hai đánh đổi: tự do tuyệt đối và trung thực với người chơi, hay bảo vệ mạch truyện nhưng làm thế giới kém thật. Điều cả hai đều làm: không để người chơi kẹt mà không biết vì sao.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Nhiệm vụ tự giả định thế giới.</b> “Lúc này chắc chắn người chơi chưa vào hang” — cho tới khi có người vào hang từ trước.</li>
<li><b>Thưởng trong vùng kích hoạt chạy lại được</b>, sinh lỗi nhân đôi phần thưởng.</li>
<li><b>Hai nhiệm vụ cùng điều khiển một NPC</b> mà không có luật ưu tiên.</li>
<li><b>Không có lệnh gỡ lỗi</b>, nên QA bỏ qua kiểm những bước nằm sâu.</li>
<li><b>Chỉ nhìn tỉ lệ hoàn thành cuối</b>, không nhìn phễu từng bước, nên không biết kẹt ở đâu.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Bảng trạng thái có cột “nếu tải lại ở đây”.</li><li>Nhiệm vụ đọc sự thật thế giới khi nhận.</li><li>Mọi bước chạy lại không gây hại.</li><li>Ma trận kiểm thử trạng thái × kiểu phá luồng.</li><li>Có lệnh nhảy bước và điểm ghi dữ liệu phễu.</li></ul>`,
  { q: "Phễu nhiệm vụ: nhận 10.000 → tới trạm gác 9.200 → bắt đầu hộ tống 8.900 → về tới làng 5.300 → hoàn thành 5.100. Bước nào mất nhiều người nhất?",
    o: ["Nhận → tới trạm gác, mất khoảng 8%", "Hộ tống → về làng, mất khoảng 40%", "Về làng → hoàn thành, mất khoảng 4% số người", "Hộ tống → về làng, mất khoảng 36%"],
    a: 1, e: "8.900 − 5.300 = 3.600; 3.600 / 8.900 ≈ 40%. Tính so với số người còn lại ở bước trước (8.900), không phải so với 10.000 ban đầu (sẽ ra 36%)." });

  // ───── QU3: Nhiệm vụ thế giới mở và nhiều cách giải ─────
  D("qu3", `
<h3>Đào sâu: nhiều cách giải chỉ có giá trị khi người chơi thấy được chúng</h3>
<p>Junior đặt bốn lối vào dinh thự rồi coi như xong. Senior biết một cách giải mà người chơi không phát hiện ra thì cũng như không có, còn một cách giải quá mạnh sẽ nuốt hết các cách khác. Vì vậy họ làm việc với ba công cụ: <b>ma trận cách giải</b>, <b>manh mối dẫn đường</b>, và <b>dữ liệu chơi thử</b>.</p>
<ol>
<li><b>Bắt đầu từ hệ thống game có sẵn.</b> Game có lửa, có cải trang, có lén lút, có hối lộ không? Cách giải phải dùng những gì người chơi đã biết, không đẻ ra cơ chế dùng một lần.</li>
<li><b>Lập ma trận</b>: mỗi cách giải cần kỹ năng gì, rủi ro gì, mất bao lâu, để lại hậu quả gì.</li>
<li><b>Mỗi cách có nhiều manh mối.</b> Trong giới nhập vai bàn giấy, Justin Alexander gọi là “quy tắc ba manh mối”: mỗi kết luận quan trọng nên có ít nhất ba manh mối dẫn tới, vì người chơi sẽ bỏ lỡ một vài cái. Trong game: một câu lính gác nói với nhau, một lá thư, một chi tiết nhìn thấy được trong màn.</li>
<li><b>Có đường lui</b>: nếu mọi cách tinh tế đều thất bại, vẫn còn đánh thẳng được, để người chơi không bao giờ kẹt.</li>
<li><b>Ngân sách phản ứng.</b> Mỗi cách giải cần phản ứng riêng từ người giao việc, lính gác, tin đồn. 4 cách × 3 phản ứng = 12 mẩu nội dung. Nếu không đủ ngân sách, giảm số cách giải chứ đừng cắt phản ứng, vì cách giải không có phản ứng làm lựa chọn mất nghĩa.</li>
<li><b>Ngồi cùng level designer từ đầu.</b> Mái nhà, đường ống, giờ đổi ca là bố cục màn; người viết nhiệm vụ không tự quyết được.</li>
</ol>
<h3>Ví dụ làm mẫu: “Tài liệu trong dinh thự”</h3>
<table><tr><th>Cách giải</th><th>Cần gì</th><th>Thời gian</th><th>Manh mối</th><th>Hậu quả</th></tr>
<tr><td>Đánh cổng chính</td><td>Trang bị đủ mạnh</td><td>8 phút</td><td>Hiển nhiên</td><td>Lính tăng cường trong thành 1 ngày</td></tr>
<tr><td>Lén qua mái phía đông</td><td>Leo vách</td><td>12 phút</td><td>Thang nhìn thấy từ chợ; lính than đổi ca lúc 22 giờ</td><td>Không ai biết</td></tr>
<tr><td>Cải trang người giao rượu</td><td>Mua trang phục</td><td>10 phút</td><td>Chủ quán phàn nàn đơn rượu</td><td>Chủ quán bị tra hỏi</td></tr>
<tr><td>Thả chuột vào bếp</td><td>Lồng chuột từ nhà kho</td><td>9 phút</td><td>Quản gia sợ chuột (lá thư)</td><td>Quản gia bị đuổi việc</td></tr></table>
<p>Vòng chơi thử 20 người: 11 người đánh (55%), 6 người lén (30%), 2 người cải trang (10%), 1 người thả chuột (5%). Phỏng vấn sau: trong 17 người không dùng cải trang hay thả chuột, 14 người nói không biết có cách đó. Vấn đề không nằm ở việc hai cách này kém hấp dẫn mà ở chỗ <b>người chơi không thấy</b>. Hai cách này mới có một manh mối mỗi cách; senior thêm hai manh mối nữa cho mỗi cách (một câu bark của lính, một chi tiết nhìn thấy được ở cửa bếp) rồi thử lại vòng mới, thay vì làm yếu cách đánh hay bỏ hai cách ít người dùng.</p>
<div class="case"><b>Case study: Hitman (IO Interactive, 2016) và Dishonored</b><p>Mỗi màn của Hitman là một khu vực lớn với rất nhiều cách hạ mục tiêu. Để người chơi mới không bị ngợp, game có các “cơ hội” (Opportunities, sau gọi là Mission Stories): nghe lỏm một cuộc nói chuyện là có thể bật hướng dẫn từng bước tới một cách giải đã dàn dựng sẵn. Người chơi lâu năm có thể tắt hướng dẫn và tự tìm. Đó là cách giải quyết trực tiếp vấn đề “không thấy cách giải” mà vẫn giữ cho người giỏi cảm giác tự khám phá. Dishonored (Arkane, 2012) có màn “Lady Boyle's Last Party”, nơi người chơi phải tìm xem ai trong ba chị em mặc trang phục giống nhau là mục tiêu, và có cả cách giải quyết không giết người.</p></div>
<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Một cách giải áp đảo.</b> Nếu đánh thẳng vừa nhanh nhất vừa an toàn nhất, các cách khác chỉ là trang trí.</li>
<li><b>Cách giải phụ thuộc một manh mối duy nhất.</b> Bỏ lỡ một lá thư là mất cả cách giải.</li>
<li><b>Thưởng như nhau, phản ứng như nhau.</b> Người chơi thấy lựa chọn của mình không được ghi nhận.</li>
<li><b>Cơ chế dùng một lần</b> cho một cách giải, khiến người chơi không đoán được và đội phải làm thêm việc.</li>
<li><b>Chỉ đếm cách giải trong tài liệu</b>, không đếm trong dữ liệu chơi thử.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Mỗi cách giải dùng hệ thống người chơi đã biết.</li><li>Mỗi cách có ít nhất 2–3 manh mối ở dạng khác nhau.</li><li>Có đường lui để không bao giờ kẹt.</li><li>Ngân sách phản ứng đủ cho mọi cách giải.</li><li>Dữ liệu chơi thử: không cách nào áp đảo quá mức, và hỏi lý do khi một cách ít người dùng.</li></ul>`,
  { q: "Chơi thử 20 người: 11 đánh, 6 lén, 2 cải trang, 1 thả chuột. Trong 17 người không dùng hai cách cuối, 14 người nói không biết có cách đó. Nên làm gì trước?",
    o: ["Làm yếu cách đánh để ép người chơi đổi cách", "Bỏ hai cách ít dùng vì gần như không ai chọn", "Thêm manh mối cho hai cách đó rồi thử lại", "Tăng phần thưởng cho hai cách ít người dùng"],
    a: 2, e: "Phần lớn người chơi không biết hai cách đó tồn tại, nên vấn đề là manh mối, không phải sức hấp dẫn. Thêm manh mối rồi thử lại mới biết hai cách đó có thật sự kém không." });

})(GD.trackDeep);
