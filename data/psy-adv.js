// Tâm lý người chơi nâng cao, đưa vào lộ trình chính:
// ps7, ps8 (giai đoạn 4, bắt buộc cho mọi chuyên ngành) và ps9, ps10 (giai đoạn 6 "Lên senior").
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau mọi file dữ liệu tiếng Việt khác.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  const add = (l) => { if (!G.lessons.some((x) => x.id === l.id)) G.lessons.push(l); };

  // ───────────────────────── ps7 ─────────────────────────
  add({
    id: "ps7", tier: 4, core: true, time: "50 phút",
    title: "Người chơi không giống nhau: động cơ, kiểu người chơi và phân khúc",
    summary: "Bài Động lực đã giới thiệu thuyết Tự quyết và các mô hình kiểu người chơi. Bài này đi tiếp: dùng mô hình Bartle đúng chỗ và biết giới hạn của nó, đọc mô hình động lực của Quantic Foundry, tách người chơi theo kỹ năng và theo động lực, rồi thiết kế cho nhiều nhóm mà không trộn thành một món nhạt.",
    goals: [
      "Giải thích mô hình Bartle, nguồn gốc và giới hạn của nó",
      "Đọc một hồ sơ động lực như tập hợp nhiều mức độ, không phải một nhãn",
      "Tách riêng trục kỹ năng và trục động lực khi phân tích người chơi",
      "Chọn cách phục vụ nhiều nhóm người chơi mà không làm nhạt trải nghiệm cốt lõi"
    ],
    body: `
<h3>Hiện tượng: điểm trung bình nói “ổn”, nhưng không ai thấy ổn</h3>
<p>Một đội cho 200 người chơi thử một game hành động nhập vai, rồi hỏi “độ khó thế nào?” trên thang 1–5 (3 là vừa). Trung bình ra 3,3: gần như vừa. Đội định giữ nguyên. Nhưng khi tách ra, một nhóm chấm 2 (quá dễ, chán) và một nhóm chấm 4,4 (quá khó, bỏ cuộc). Không nhóm nào thấy vừa. Con số trung bình mô tả một người chơi không tồn tại.</p>
<p>Đây là lý do mọi designer cần biết <b>phân khúc người chơi</b> (player segmentation): chia người chơi thành các nhóm có nhu cầu khác nhau để thấy rõ từng nhóm đang trải nghiệm gì.</p>

<h3>Mô hình Bartle: hữu ích, nhưng là bản đồ cũ</h3>
<p>Richard Bartle (1996) viết bài “Hearts, Clubs, Diamonds, Spades” từ kinh nghiệm vận hành MUD, tức game nhập vai nhiều người chơi dạng chữ. Ông đặt hai trục: người chơi thích <b>tác động lên</b> (acting) hay <b>tương tác với</b> (interacting), và hướng vào <b>thế giới</b> hay vào <b>người chơi khác</b>. Bốn ô tạo ra bốn kiểu:</p>
<table><tr><th></th><th>Hướng vào thế giới</th><th>Hướng vào người chơi</th></tr>
<tr><td><b>Tác động lên</b></td><td>Achiever (người thích thành tích): điểm, cấp, đồ hiếm</td><td>Killer (người thích áp đảo): thắng, gây ảnh hưởng lên người khác</td></tr>
<tr><td><b>Tương tác với</b></td><td>Explorer (người thích khám phá): bí mật, cách thế giới vận hành</td><td>Socialiser (người thích giao lưu): trò chuyện, quan hệ</td></tr></table>
<p>Bartle còn mô tả các kiểu này ảnh hưởng tới nhau trong cùng một thế giới: ví dụ quá nhiều Killer làm người thích giao lưu bỏ đi. Đây là ý rất đáng giữ: một game nhiều người chơi là một <b>hệ sinh thái</b>, đổi một nhóm thì các nhóm khác đổi theo. Trong sách Designing Virtual Worlds (2003), ông thêm một trục nữa (hành động có chủ ý hay theo bản năng) thành tám kiểu.</p>
<p><b>Giới hạn cần nhớ:</b></p>
<ul>
<li>Mô hình được rút ra từ thảo luận của người chơi MUD, không phải từ khảo sát đo lường. Chính Bartle nhiều lần nhắc rằng nó được làm cho MUD.</li>
<li>Bốn kiểu ngầm giả định mỗi người thuộc chủ yếu một kiểu. Khảo sát của Nick Yee (2006) trên người chơi game nhập vai trực tuyến cho thấy các động cơ không loại trừ nhau: một người có thể vừa thích thành tích vừa thích giao lưu.</li>
<li>Không có trục kỹ năng, không có trục câu chuyện hay sáng tạo, vốn rất quan trọng với game một người chơi.</li>
</ul>

<h3>Mô hình động lực của Quantic Foundry</h3>
<p>Quantic Foundry (Nick Yee và cộng sự) xây mô hình từ khảo sát trực tuyến rất nhiều người chơi. Mô hình gồm <b>12 động lực trong 6 nhóm</b>:</p>
<table><tr><th>Nhóm</th><th>Động lực</th><th>Người chơi muốn</th></tr>
<tr><td>Hành động</td><td>Phá huỷ · Kích thích</td><td>Nổ, súng, nhịp nhanh, bất ngờ</td></tr>
<tr><td>Xã hội</td><td>Cạnh tranh · Cộng đồng</td><td>Thắng người khác · chơi cùng, trò chuyện</td></tr>
<tr><td>Làm chủ</td><td>Thử thách · Chiến lược</td><td>Đòn khó, luyện tập · suy tính, lập kế hoạch</td></tr>
<tr><td>Thành tích</td><td>Hoàn thành · Sức mạnh</td><td>Thu đủ bộ · nhân vật mạnh lên</td></tr>
<tr><td>Đắm chìm</td><td>Hoá thân · Cốt truyện</td><td>Làm một người khác · câu chuyện hay</td></tr>
<tr><td>Sáng tạo</td><td>Thiết kế · Khám phá</td><td>Tự tạo, trang trí · tìm ra điều mới</td></tr></table>
<p>Điểm quan trọng nhất: kết quả của mỗi người là <b>một hồ sơ gồm 12 mức độ</b>, không phải một nhãn. Hai người cùng “thích thử thách” có thể khác nhau hoàn toàn ở mức thích cốt truyện. Khi dùng, hãy so <b>hồ sơ mà game nhắm tới</b> với hồ sơ của người chơi thật, thay vì hỏi “người này là kiểu gì”.</p>
<p>Giới hạn: đây là dữ liệu tự khai qua khảo sát, từ những người tự tìm tới để làm khảo sát. Điều người ta nói mình thích không luôn trùng với điều họ làm (bài Đọc người chơi sẽ đi sâu chuyện này).</p>

<h3>Nhắc lại thuyết Tự quyết</h3>
<p>Thuyết Tự quyết (SDT) nói ba nhu cầu Năng lực, Tự chủ, Gắn kết là của <b>mọi người</b>. Động lực khác nhau ở chỗ <b>mỗi người nuôi các nhu cầu đó bằng thứ gì</b>. Người thích Thử thách nuôi Năng lực bằng trận trùm khó; người thích Cốt truyện có thể nuôi Năng lực bằng việc hiểu ra một bí mật của thế giới. Vì vậy câu hỏi đúng không phải “game có thoả mãn Năng lực không” mà “thoả mãn Năng lực <b>cho nhóm nào, bằng cách nào</b>”.</p>

<h3>Kỹ năng và động lực là hai trục khác nhau</h3>
<p>Lỗi phổ biến nhất khi phân khúc là trộn hai thứ: người chơi <b>giỏi tới đâu</b> và người chơi <b>muốn gì</b>. Một người mới chơi có thể rất thích thử thách; một người rất giỏi có thể chỉ muốn đi xem cốt truyện.</p>
<table><tr><th></th><th>Thích thử thách</th><th>Thích câu chuyện, không khí</th></tr>
<tr><td><b>Tay vững, quen thể loại</b></td><td>Muốn trùm khó hơn, chế độ thử thách thêm</td><td>Đi nhanh qua trận để tới đoạn truyện</td></tr>
<tr><td><b>Mới chơi</b></td><td>Chết nhiều nhưng vẫn muốn thử lại, cần phản hồi rõ vì sao thua</td><td>Dễ bỏ ở trùm đầu, cần cách vượt qua mà không mất mặt</td></tr></table>
<p>Hai trục cần hai loại công cụ khác nhau:</p>
<ul>
<li><b>Trục kỹ năng</b> được xử lý bằng độ khó: mức chọn độ khó, van trợ giúp người chơi tự bật, độ khó tự điều chỉnh, hướng dẫn tốt hơn.</li>
<li><b>Trục động lực</b> được xử lý bằng nội dung và chế độ: nhánh phụ, nội dung tuỳ chọn, chế độ chơi riêng, phần thưởng khác loại.</li>
</ul>
<p>Còn một trục thứ ba hay bị quên: <b>hoàn cảnh chơi</b> (thời gian mỗi phiên, thiết bị, chơi một mình hay cùng bạn). Người chỉ có 20 phút mỗi tối cần chỗ lưu và mục tiêu ngắn, dù họ thuộc nhóm động lực nào.</p>

<h3>Thiết kế cho nhiều nhóm mà không trộn thành món nhạt</h3>
<p>Có năm cách, dùng từ nhẹ tới nặng:</p>
<ol>
<li><b>Chọn nhóm chính.</b> Trải nghiệm cốt lõi phục vụ một hoặc hai nhóm. Các nhóm khác được phục vụ ở lớp phụ, không được kéo lớp lõi về phía mình.</li>
<li><b>Nội dung song song.</b> Thêm thứ cho nhóm phụ ở chỗ nhóm chính có thể bỏ qua: ghi chép cốt truyện rải trong màn, trùm tuỳ chọn siêu khó.</li>
<li><b>Van do người chơi tự chọn.</b> Elden Ring cho gọi tro linh hồn và người chơi khác tới giúp; Mario Kart 8 Deluxe có bánh lái thông minh và tự tăng tốc. Lõi không đổi, người cần thì tự bật.</li>
<li><b>Một thứ, nhiều tầng đọc.</b> Một lá bài, một vũ khí có thể vừa trông mạnh và vui ngay (cho người mới), vừa có cách dùng sâu (cho người giỏi).</li>
<li><b>Tách chế độ.</b> Khi hai nhóm thật sự cản nhau, tách ra. Năm 2022 Fortnite thêm chế độ Zero Build (không xây dựng) cho người chỉ muốn bắn, thay vì giảm vai trò xây dựng trong chế độ chính.</li>
</ol>
<p>Thứ không nên làm là <b>lấy trung bình</b>: chỉnh độ khó về giữa để không ai phàn nàn quá nhiều. Kết quả thường là nhóm giỏi chán, nhóm mới vẫn bỏ, và game mất bản sắc.</p>

<div class="case"><b>Case study: Timmy, Johnny và Spike của Magic: The Gathering</b><p>Mark Rosewater, trưởng thiết kế của Magic, mô tả ba hồ sơ người chơi mà đội dùng khi làm bài: Timmy thích khoảnh khắc lớn và lá bài to, Johnny thích tự tìm ra tổ hợp khéo léo, Spike thích thắng và tối ưu. Điểm đáng học không nằm ở ba cái tên mà ở cách dùng: đội cố ý làm những lá bài cho từng nhóm trong cùng một bộ, và chấp nhận rằng không phải lá nào cũng dành cho mọi người. Đây là cách “nội dung song song” và “nhiều tầng đọc” ở quy mô hàng trăm lá bài.</p></div>

<div class="deep">
<h3>Vì sao người chơi trung bình không tồn tại: góc nhìn chiều sâu</h3>
<p><b>Câu chuyện buồng lái.</b> Todd Rose (2016) kể lại nghiên cứu của Không quân Mỹ đầu những năm 1950: đo 4.063 phi công ở 10 kích thước cơ thể, không ai nằm trong khoảng giữa ở cả 10 kích thước. Buồng lái làm theo “phi công trung bình” không vừa với ai. Cách sửa là ghế và bàn đạp chỉnh được. Đó chính là ý của “van do người chơi tự chọn”.</p>
<p><b>Các mô hình kiểu người chơi chồng lên nhau.</b> Hamari và Tuunanen (2014) tổng hợp nhiều mô hình kiểu người chơi và thấy chúng lặp lại một số chiều chung, như thành tích, xã hội, đắm chìm và khám phá, dù đặt tên khác nhau. Nghĩa là các mô hình không mâu thuẫn; chúng là những cách cắt khác nhau của cùng một vùng. Chọn mô hình theo câu hỏi bạn cần trả lời, không theo độ nổi tiếng.</p>
<p><b>Nhãn dễ nhớ nhưng dễ lừa.</b> Một nhãn như “người này là Killer” cho cảm giác đã hiểu, nhưng bỏ đi phần lớn thông tin. Khi đội nói về “người chơi Explorer của mình”, họ thường đang nói về một người tưởng tượng. Hãy giữ dữ liệu ở dạng hồ sơ và hành vi, chỉ đặt tên nhóm sau khi đã thấy dữ liệu.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Phục vụ càng nhiều nhóm càng bán được nhiều.”</b> Mỗi nhóm thêm vào tốn công và có thể làm nhạt lõi. Game được nhớ thường phục vụ rất sâu một hoặc hai nhóm.</li>
<li><b>“Độ khó dễ hơn là đủ cho người mới.”</b> Người mới thích thử thách không muốn dễ hơn; họ muốn hiểu vì sao thua và thấy mình tiến bộ.</li>
<li><b>“Khảo sát động lực là đủ để biết người chơi.”</b> Khảo sát cho biết người ta nghĩ gì về mình; phải đối chiếu với hành vi trong game.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Van tuỳ chọn hay độ khó tự điều chỉnh:</b> van tuỳ chọn minh bạch nhưng có người ngại bật vì sĩ diện; tự điều chỉnh kín đáo nhưng nếu bị phát hiện, người chơi giỏi có thể thấy chiến thắng của mình bị coi nhẹ.</li>
<li><b>Tách chế độ hay giữ chung:</b> tách giúp mỗi nhóm vui hơn nhưng chia nhỏ cộng đồng, nhất là game nhiều người chơi cần đủ người để ghép trận.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: phân khúc người chơi từ một đợt chơi thử</h3>
<ol>
<li><b>Viết câu hỏi thiết kế trước:</b> ví dụ “độ khó của trùm 2 có hợp với người chơi mục tiêu không?”.</li>
<li><b>Chọn hai trục</b> liên quan tới câu hỏi, thường là một trục kỹ năng (đo bằng hành vi, như số lần thử trùm đầu) và một trục động lực (hỏi trong khảo sát, như lý do chính khiến bạn chơi tiếp).</li>
<li><b>Chia nhóm, đếm người</b> mỗi nhóm. Nhóm dưới khoảng 10 người thì chỉ xem như gợi ý.</li>
<li><b>Xem chỉ số theo từng nhóm,</b> không chỉ trung bình chung: điểm độ khó, tỉ lệ bỏ, thời gian chơi.</li>
<li><b>Quyết định nhóm chính,</b> rồi chọn cách phục vụ nhóm phụ theo năm cách ở trên, từ nhẹ tới nặng.</li>
<li><b>Ghi vào GDD:</b> nhóm chính, nhóm phụ, cách phục vụ mỗi nhóm, chỉ số để kiểm lại ở đợt sau.</li>
</ol>
<h3>Ví dụ làm mẫu: “Chuông Đồng Cuối Làng”</h3>
<p>Game giả định: hành động nhập vai kinh dị góc nhìn từ trên xuống, nhóm chính là người thích thử thách. 200 người chơi thử, hỏi điểm độ khó của trùm 2 (1 = quá dễ, 3 = vừa, 5 = quá khó).</p>
<table><tr><th>Nhóm</th><th>Số người</th><th>Điểm độ khó TB</th><th>Bỏ ở trùm 2</th></tr>
<tr><td>A. Tay vững, thích thử thách</td><td>60</td><td>2,0</td><td>3 (5%)</td></tr>
<tr><td>B. Tay vững, thích khám phá</td><td>30</td><td>3,0</td><td>3 (10%)</td></tr>
<tr><td>C. Mới chơi, thích thử thách</td><td>40</td><td>3,6</td><td>6 (15%)</td></tr>
<tr><td>D. Mới chơi, thích không khí và truyện</td><td>70</td><td>4,4</td><td>28 (40%)</td></tr>
<tr><td><b>Tổng</b></td><td><b>200</b></td><td><b>3,31</b></td><td><b>40 (20%)</b></td></tr></table>
<p><b>Cách tính trung bình chung:</b> (60 × 2,0 + 30 × 3,0 + 40 × 3,6 + 70 × 4,4) / 200 = (120 + 90 + 144 + 308) / 200 = 662 / 200 = 3,31.</p>
<h3>Mổ xẻ: con số 3,31 che gì?</h3>
<ul>
<li><b>Đọc trung bình:</b> 3,31 gần “vừa”, tỉ lệ bỏ 20%. Đội dễ kết luận “ổn, giữ nguyên”.</li>
<li><b>Đọc theo nhóm:</b> nhóm chính (A) thấy quá dễ; nhóm D bỏ 28 / 70 = 40% và chiếm 28 / 40 = 70% tổng số người bỏ. Hai nhóm không vui theo hai hướng ngược nhau.</li>
<li><b>Quyết định:</b> tăng độ khó lõi một chút cho nhóm A; thêm “đèn hồn” tuỳ chọn, tốn một vật phẩm hiếm, gọi một bóng ma đánh giúp cho nhóm D; nhóm C được thêm màn hình thua chỉ rõ đòn đã trúng. Không hạ độ khó về giữa.</li>
<li><b>Kiểm lại đợt sau:</b> điểm nhóm A trong khoảng 2,8–3,2; tỉ lệ bỏ nhóm D dưới 20%.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Chỉ đọc trung bình chung của mọi người chơi thử</li><li>Gán mỗi người chơi một nhãn Bartle rồi thiết kế theo nhãn</li><li>Trộn trục kỹ năng với trục động lực</li><li>Hạ độ khó về giữa để không ai phàn nàn</li><li>Kết luận từ nhóm chỉ có vài người</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Game có nhóm người chơi chính được viết rõ trong GDD</li><li>Dữ liệu chơi thử được xem theo từng nhóm</li><li>Kỹ năng đo bằng hành vi, động lực hỏi bằng khảo sát, không trộn</li><li>Mỗi nhóm phụ có cách phục vụ không kéo lõi lệch đi</li><li>Biết giới hạn của mô hình đang dùng</li><li>Có chỉ số để kiểm lại ở đợt sau</li></ul>
</div>`,
    takeaways: [
      "Bartle hữu ích để nghĩ về hệ sinh thái người chơi, nhưng không phải nghiên cứu đo lường và các động cơ không loại trừ nhau",
      "Hồ sơ động lực là nhiều mức độ cùng lúc, không phải một nhãn",
      "Kỹ năng và động lực là hai trục khác nhau, cần hai loại công cụ khác nhau",
      "Phục vụ nhóm phụ bằng lớp phụ, van tuỳ chọn hoặc chế độ riêng; đừng lấy trung bình"
    ],
    exercise: "Chọn một game bạn biết rõ. Vẽ bảng 2 × 2 kỹ năng × động lực, ghi mỗi ô game phục vụ bằng gì (hoặc bỏ trống), rồi đề xuất một cách phục vụ ô yếu nhất mà không làm nhạt lõi.",
    quiz: [
      { q: "Hai trục trong mô hình Bartle (1996) là gì?", o: ["Tác động/tương tác; thế giới/người chơi", "Dễ/khó; phiên chơi ngắn/phiên chơi dài", "Một mình/nhiều người; trên PC/console", "Cốt truyện/lối chơi; game mới/game quen"], a: 0, e: "Bartle đặt trục acting / interacting và trục world / players, tạo bốn kiểu Achiever, Explorer, Socialiser, Killer." },
      { q: "Khảo sát của Nick Yee (2006) chỉ ra điểm nào về mô hình Bartle?", o: ["Kiểu Killer chiếm đa số người chơi", "Các động cơ không loại trừ nhau", "Bốn kiểu đúng cho mọi thể loại game", "Người chơi chỉ có đúng một động cơ"], a: 1, e: "Yee thấy một người có thể vừa thích thành tích vừa thích giao lưu; các động cơ không triệt tiêu nhau như mô hình bốn kiểu ngầm giả định." },
      { q: "Nhóm 60 người chấm 2,0 và nhóm 40 người chấm 4,5. Trung bình chung là bao nhiêu?", o: ["3,25", "3,50", "3,00", "2,75"], a: 2, e: "(60 × 2,0 + 40 × 4,5) / 100 = (120 + 180) / 100 = 3,00. Con số “vừa” này che hai nhóm không vui theo hai hướng." },
      { q: "Người mới chơi nhưng thích thử thách cần gì nhất?", o: ["Hạ độ khó của toàn bộ game xuống", "Bỏ hẳn các trận trùm khó nhất", "Thêm nhiều đoạn cắt cảnh cốt truyện", "Phản hồi rõ vì sao thua để tiến bộ"], a: 3, e: "Họ không muốn dễ hơn; họ muốn hiểu lỗi và thấy mình giỏi lên. Đó là công cụ cho trục kỹ năng mà không đụng tới động lực." },
      { q: "Chế độ Zero Build của Fortnite minh hoạ cách phục vụ nhiều nhóm nào?", o: ["Lấy trung bình độ khó cho cả hai nhóm", "Tách chế độ khi hai nhóm cản nhau", "Thêm van trợ giúp người chơi tự bật", "Thêm nội dung song song có thể bỏ qua"], a: 1, e: "Người chỉ muốn bắn và người thích xây dựng cản nhau trong cùng trận, nên Fortnite tách ra một chế độ riêng thay vì làm nhạt chế độ chính." }
    ]
  });

  // ───────────────────────── ps8 ─────────────────────────
  add({
    id: "ps8", tier: 4, core: true, time: "50 phút",
    title: "Đọc người chơi: cảm xúc, hành vi và lời nói",
    summary: "Bài Playtest có phương pháp dạy cách tổ chức buổi chơi thử và đọc số liệu. Bài này dạy kỹ năng ngồi cạnh người chơi: phân biệt điều họ nói với điều họ làm, dùng phương pháp nói to suy nghĩ, ghi mã quan sát, đọc tín hiệu cơ thể có chừng mực, tách bực bội với vật lộn có ích, phỏng vấn không dẫn dắt, và biến quan sát thành thay đổi thiết kế.",
    goals: [
      "Xếp các nguồn tín hiệu theo độ tin cậy: hành vi, biểu hiện, lời nói",
      "Chạy một buổi nói to suy nghĩ và ghi mã quan sát có mốc thời gian",
      "Phân biệt bực bội với vật lộn có ích, biết lúc nào nên can thiệp",
      "Đặt câu hỏi phỏng vấn không dẫn dắt và biến quan sát thành thay đổi có thể kiểm lại"
    ],
    body: `
<h3>Hiện tượng: “Vui lắm anh ạ”, rồi không bao giờ mở lại</h3>
<p>Người chơi thử thường lịch sự. Họ nói “vui”, “hay”, “chỉ hơi khó chút”, rồi không quay lại. Người khác nói “trùm này khó quá”, nhưng khi xem lại băng ghi hình thì vấn đề thật là họ không biết trùm có điểm yếu ở lưng. Nếu chỉ nghe lời nói, designer sẽ sửa sai chỗ.</p>
<p>Bài <b>Playtest có phương pháp và đọc dữ liệu</b> đã dạy cách tổ chức buổi chơi thử, phễu, tỉ lệ giữ chân và thử A/B. Bài này đi vào phần khó học hơn: <b>đọc con người</b> trong chính buổi đó.</p>

<h3>Ba nguồn tín hiệu và độ tin cậy</h3>
<table><tr><th>Nguồn</th><th>Ví dụ</th><th>Tốt để biết</th><th>Bẫy</th></tr>
<tr><td><b>Hành vi</b> (làm gì)</td><td>Đi vòng 3 lần quanh một phòng, chết 5 lần cùng một đòn, mở bản đồ liên tục</td><td>Chỗ lạc, chỗ hiểu sai, chỗ khó thật</td><td>Thấy “cái gì” nhưng chưa biết “vì sao”</td></tr>
<tr><td><b>Biểu hiện</b> (mặt, cơ thể, giọng)</td><td>Thở dài, cười, ngả người tới trước, đặt tay cầm xuống</td><td>Cảm xúc lúc đó, nhất là bực và thích</td><td>Dễ đoán sai nếu đọc một tín hiệu riêng lẻ</td></tr>
<tr><td><b>Lời nói</b> (nói gì)</td><td>“Tôi tưởng cửa kia mở được”, “game hay”</td><td>Họ đang hiểu luật thế nào, họ mong gì</td><td>Lịch sự, nhớ sai, tự giải thích sau</td></tr></table>
<p>Quy tắc thực hành: <b>tin hành vi trước, dùng lời để hiểu vì sao</b>. Trong lời nói, tin theo thứ tự: lời tả điều vừa xảy ra (“tôi không thấy cái đòn đó”) đáng tin hơn ý kiến (“trùm khó quá”), và ý kiến đáng tin hơn đề xuất cách sửa (“nên cho thêm máu”). Người chơi thường rất giỏi chỉ ra chỗ có vấn đề, nhưng cách sửa họ đề xuất thì hiếm khi là cách tốt nhất.</p>

<h3>Vì sao lời nói lệch khỏi hành vi</h3>
<ul>
<li><b>Người ta không thấy hết lý do của chính mình.</b> Nisbett và Wilson (1977) cho thấy người tham gia thí nghiệm thường đưa ra lý do nghe hợp lý cho lựa chọn của mình, trong khi yếu tố thật sự ảnh hưởng lại là thứ họ không nhắc tới.</li>
<li><b>Nhớ lại là dựng lại.</b> Sau 30 phút chơi, người chơi nhớ đỉnh và đoạn cuối rõ hơn phần giữa (đã học ở bài Cảm xúc, nhịp căng và flow).</li>
<li><b>Có người làm game ngồi cạnh.</b> Người chơi không muốn làm bạn buồn, nên nói nhẹ đi. Nói rõ ngay đầu buổi: “tôi không làm phần này, bạn chê thoải mái”, dù bạn có làm.</li>
</ul>

<h3>Nói to suy nghĩ (think-aloud)</h3>
<p>Người chơi vừa chơi vừa nói ra điều đang nghĩ. Ericsson và Simon (1984) phân biệt: <b>nói ra điều đang có trong đầu</b> (“mình đang tìm chìa khoá”) ít làm thay đổi cách nghĩ; còn <b>yêu cầu giải thích</b> (“vì sao bạn chọn đường này?”) buộc người ta suy luận thêm và có thể đổi cách chơi. Vì vậy:</p>
<ul>
<li>Lời nhắc trung tính khi họ im lặng lâu: “Bạn đang nghĩ gì?”, “Cứ nói tiếp nhé”. Không hỏi “vì sao” trong lúc chơi.</li>
<li>Game hành động nhanh: nói to làm người chơi chậm và chết nhiều hơn. Dùng <b>nhớ lại có gợi ý</b> (cued recall): ghi hình, sau buổi chơi cùng xem lại đoạn quan trọng và hỏi “lúc này bạn đang nghĩ gì?”.</li>
<li>Cho tập nói to 2 phút với một việc khác trước khi vào game; nhiều người chưa quen.</li>
</ul>

<h3>Ghi mã quan sát (observation coding)</h3>
<p>Ghi chú tự do (“có vẻ khó chịu”) khó so giữa các buổi. Ghi mã nghĩa là <b>định nghĩa trước</b> một bộ ký hiệu ngắn, mỗi ký hiệu có điều kiện rõ, rồi ghi kèm mốc thời gian.</p>
<table><tr><th>Mã</th><th>Nghĩa</th><th>Ghi khi</th></tr>
<tr><td>L</td><td>Lạc</td><td>Đi vòng hoặc quay lại chỗ cũ quá 30 giây không có mục tiêu mới</td></tr>
<tr><td>H</td><td>Hiểu sai luật</td><td>Lời nói hoặc hành động cho thấy hiểu khác ý thiết kế</td></tr>
<tr><td>C</td><td>Chết</td><td>Ghi kèm nguyên nhân: đòn gì, ở đâu</td></tr>
<tr><td>B</td><td>Bực</td><td>Thở dài, chửi, bấm dồn, đặt tay cầm xuống</td></tr>
<tr><td>T</td><td>Thích</td><td>Cười, reo, “à ra thế”, ngả người tới trước</td></tr>
<tr><td>X</td><td>Muốn bỏ</td><td>Hỏi “còn lâu không?”, nhìn điện thoại, xin dừng</td></tr></table>
<p>Hai người quan sát cùng một buổi rồi so mã là cách đơn giản để biết bộ mã có rõ không. Chỗ hai người ghi khác nhau thường là chỗ định nghĩa mã còn mơ hồ.</p>

<h3>Tín hiệu mặt và cơ thể: đọc có chừng mực</h3>
<p>Barrett và cộng sự (2019) tổng hợp nhiều nghiên cứu và kết luận rằng không thể suy ra cảm xúc một cách chắc chắn chỉ từ một cử động mặt: người ta cau mày khi tập trung, cười khi lúng túng. Vì vậy:</p>
<ul>
<li><b>Đọc theo chuỗi và bối cảnh,</b> không theo một khoảnh khắc: chết → thở dài → bấm thử lại ngay khác hẳn chết → thở dài → mở menu tìm cài đặt.</li>
<li><b>Biết mức bình thường của từng người</b> trong 5 phút đầu: có người im lặng suốt, có người nói liên tục.</li>
<li><b>Im lặng có hai loại:</b> im vì tập trung (mắt bám màn hình, tay đều) và im vì lạc (nhìn quanh màn hình, di chuyển không mục tiêu).</li>
</ul>

<h3>Bực bội hay vật lộn có ích?</h3>
<p>Không phải khó chịu nào cũng xấu. Bjork (1994) gọi là <b>khó khăn đáng có</b> (desirable difficulties): những khó khăn làm việc học chậm lúc đầu nhưng nhớ lâu hơn. Kapur (2008) mô tả <b>thất bại có ích</b> (productive failure): vật lộn với bài toán trước khi được chỉ cách có thể giúp hiểu sâu hơn. Trong game, đó là cảm giác “gần được rồi”.</p>
<table><tr><th>Vật lộn có ích</th><th>Bực bội không có ích</th></tr>
<tr><td>Biết vì sao vừa thua</td><td>Không biết mình chết vì gì</td></tr>
<tr><td>Mỗi lần thử một cách khác</td><td>Lặp lại đúng một cách, hoặc thử bừa</td></tr>
<tr><td>Thấy mình tiến bộ (trùm còn ít máu hơn)</td><td>Không thấy tiến bộ</td></tr>
<tr><td>Bấm thử lại ngay</td><td>Ngập ngừng lâu, nhìn ra ngoài</td></tr>
<tr><td>Tự trách mình (“mình né sớm quá”)</td><td>Trách game (“game lỗi”, “không công bằng”)</td></tr></table>
<p>Đặt <b>ngưỡng can thiệp</b> trước buổi chơi, ví dụ: kẹt quá 5 phút mà không có giả thuyết mới thì mới gợi ý. Giúp quá sớm sẽ xoá mất dữ liệu quý nhất của buổi chơi thử.</p>

<h3>Phỏng vấn không dẫn dắt</h3>
<p>Loftus và Palmer (1974) cho người xem video tai nạn xe, rồi hỏi tốc độ bằng các động từ khác nhau; câu hỏi dùng từ “đâm sầm” cho ra ước lượng tốc độ cao hơn câu dùng từ “chạm”. Một chữ trong câu hỏi đủ đổi câu trả lời.</p>
<table><tr><th>Câu dẫn dắt</th><th>Câu trung tính</th></tr>
<tr><td>Bạn có thấy trùm hơi khó không?</td><td>Kể lại trận trùm từ lúc bước vào phòng.</td></tr>
<tr><td>Bạn có thích hệ thống chế tạo không?</td><td>Lần cuối bạn mở bảng chế tạo là khi nào, để làm gì?</td></tr>
<tr><td>Nếu có chế độ dễ, bạn có chơi tiếp không?</td><td>Lúc nào bạn nghĩ tới chuyện dừng chơi?</td></tr></table>
<p>Rob Fitzpatrick (sách The Mom Test, 2013) khuyên hỏi về <b>chuyện đã xảy ra, cụ thể</b>, thay vì ý kiến chung hay dự đoán tương lai, vì người ta rất kém trong việc đoán mình sẽ làm gì. Thứ tự tốt: hỏi mở → hỏi chi tiết về một khoảnh khắc → cuối cùng mới hỏi chấm điểm. Và học cách <b>im lặng</b> 3–5 giây sau mỗi câu trả lời; phần hay nhất thường đến sau khoảng lặng.</p>

<h3>Từ quan sát tới thay đổi thiết kế</h3>
<ol>
<li><b>Quan sát:</b> điều thấy được, có mốc thời gian.</li>
<li><b>Mẫu lặp:</b> cùng một chuyện ở nhiều người (ví dụ 4/6 người).</li>
<li><b>Giả thuyết nguyên nhân:</b> vì sao, ghi ít nhất hai khả năng.</li>
<li><b>Thay đổi:</b> nhỏ nhất có thể để kiểm giả thuyết.</li>
<li><b>Kiểm lại:</b> đợt sau, đo cùng mã.</li>
</ol>

<div class="case"><b>Case study: phòng thử nghiệm Halo 3</b><p>Bài báo của Clive Thompson trên Wired (2007) mô tả cách Bungie và phòng nghiên cứu người dùng của Microsoft thử Halo 3: người chơi được ghi hình, dữ liệu chỗ chết được vẽ lên bản đồ màn chơi, và đội dùng đó để tìm nơi người chơi chết dồn hoặc đi lạc. Điểm đáng học là sự kết hợp: bản đồ cho biết chỗ nào có vấn đề, băng ghi hình người chơi cho biết vì sao.</p></div>

<div class="deep">
<h3>Vì sao quan sát tốt khó hơn ta tưởng: góc nhìn chiều sâu</h3>
<p><b>Người quan sát cũng có thiên kiến.</b> Designer thường thấy điều mình mong thấy: người làm hệ thống chế tạo để ý mọi lần người chơi mở bảng chế tạo và quên những lần họ bỏ qua. Bộ mã định nghĩa trước và người quan sát thứ hai là cách chống lại thiên kiến xác nhận này.</p>
<p><b>Có người nhìn, người ta chơi khác.</b> Người chơi biết mình đang bị quan sát thường cố gắng hơn, ít bỏ cuộc hơn và đọc chữ kỹ hơn so với ở nhà. Vì vậy tỉ lệ bỏ trong phòng thử thường thấp hơn thực tế; hãy coi nó là mức sàn, không phải con số thật.</p>
<p><b>Năm người không phải lúc nào cũng đủ.</b> Lời khuyên “thử với 5 người” của Nielsen áp dụng cho việc tìm lỗi dễ đụng phải. Sauro chỉ ra rằng lỗi chỉ xảy ra với ít người cần nhiều người hơn mới thấy. Với câu hỏi về phân khúc (bài trước), cần đủ người trong từng nhóm.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Người chơi nói muốn gì thì làm cái đó.”</b> Lời đề xuất là manh mối về vấn đề, không phải bản thiết kế.</li>
<li><b>“Thấy người chơi khó chịu là phải sửa.”</b> Vật lộn có ích là một phần niềm vui, nhất là với game thử thách và giải đố.</li>
<li><b>“Đọc biểu cảm là biết cảm xúc.”</b> Một biểu hiện riêng lẻ có nhiều nghĩa; phải đọc theo chuỗi.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Nói to trong lúc chơi hay nhớ lại sau:</b> nói ngay thì ít sai do nhớ nhưng làm chậm người chơi; nhớ lại sau thì tự nhiên hơn nhưng dễ tự giải thích.</li>
<li><b>Can thiệp sớm hay muộn:</b> sớm thì xem được nhiều nội dung hơn; muộn thì biết người chơi thật sự kẹt tới đâu. Chọn theo câu hỏi của buổi chơi thử.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: một buổi quan sát 45 phút</h3>
<ol>
<li><b>Trước buổi:</b> viết 1–2 câu hỏi thiết kế, bộ mã quan sát, ngưỡng can thiệp, 4–5 câu phỏng vấn trung tính.</li>
<li><b>5 phút đầu:</b> giải thích bạn đang thử game chứ không thử người chơi; tập nói to với một việc khác.</li>
<li><b>25 phút chơi:</b> im lặng, ghi mã kèm phút giây; chỉ nhắc trung tính.</li>
<li><b>10 phút phỏng vấn:</b> hỏi mở, rồi hỏi về 2–3 khoảnh khắc đã ghi mã, cuối cùng mới chấm điểm.</li>
<li><b>5 phút sau buổi:</b> ghi ngay 3 điều đáng chú ý nhất trước khi quên.</li>
<li><b>Sau cả đợt:</b> gom mã theo vị trí trong màn, tìm mẫu lặp, chấm mức nghiêm trọng, viết giả thuyết và thay đổi.</li>
</ol>
<h3>Ví dụ làm mẫu: màn “Gác Chuông” của một game giải đố kinh dị</h3>
<p>Game giả định. 6 người chơi thử, ghi mã ở đoạn đầu màn, nơi người chơi phải kéo dây chuông để mở cửa hầm.</p>
<table><tr><th>Người</th><th>L</th><th>H</th><th>C</th><th>B</th><th>T</th><th>Lời nói đáng chú ý</th></tr>
<tr><td>1</td><td>2</td><td>1</td><td>0</td><td>1</td><td>1</td><td>“Tưởng dây chuông là đồ trang trí”</td></tr>
<tr><td>2</td><td>0</td><td>0</td><td>1</td><td>0</td><td>2</td><td>—</td></tr>
<tr><td>3</td><td>3</td><td>1</td><td>0</td><td>2</td><td>0</td><td>“Màn này khó quá”</td></tr>
<tr><td>4</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>“À, kéo được à”</td></tr>
<tr><td>5</td><td>0</td><td>0</td><td>2</td><td>1</td><td>1</td><td>—</td></tr>
<tr><td>6</td><td>2</td><td>1</td><td>0</td><td>1</td><td>0</td><td>“Không biết phải làm gì”</td></tr>
<tr><td><b>Tổng</b></td><td><b>8</b></td><td><b>4</b></td><td><b>3</b></td><td><b>6</b></td><td><b>5</b></td><td></td></tr></table>
<h3>Mổ xẻ: “khó quá” hay “không thấy”?</h3>
<ul>
<li><b>Mẫu lặp:</b> 4/6 người có mã H, cả 4 người đó cũng có mã L; tổng 8 lần lạc, tức trung bình 2 lần mỗi người trong 4 người này. Chết chỉ 3 lần, không tập trung ở người nào lạc.</li>
<li><b>Đọc lời nói:</b> người 3 nói “khó quá”, nhưng mã cho thấy họ không chết lần nào; họ lạc. Vấn đề là <b>không đọc được</b> dây chuông, không phải độ khó.</li>
<li><b>Mức nghiêm trọng:</b> tần suất 4/6 × tác động cao (chặn tiến trình) → sửa trước.</li>
<li><b>Giả thuyết:</b> (a) dây chuông trông giống đồ trang trí; (b) không có gì báo nó tương tác được. <b>Thay đổi nhỏ nhất:</b> dây chuông khẽ đung đưa và kêu nhẹ khi người chơi lại gần.</li>
<li><b>Kiểm lại:</b> đợt sau, mục tiêu tối đa 1/6 người có mã H ở đoạn này.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Sửa theo đề xuất của người chơi thay vì theo nguyên nhân</li><li>Hỏi “vì sao” liên tục trong lúc chơi</li><li>Giúp ngay khi người chơi vừa kẹt</li><li>Ghi chú tự do, không có mã và mốc thời gian</li><li>Đọc một biểu cảm rồi kết luận cảm xúc</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Có câu hỏi thiết kế và bộ mã trước buổi</li><li>Có ngưỡng can thiệp ghi sẵn</li><li>Câu phỏng vấn hỏi chuyện cụ thể đã xảy ra</li><li>Mỗi kết luận dựa trên mẫu lặp, không dựa trên một người</li><li>Mỗi thay đổi có cách kiểm lại ở đợt sau</li></ul>
</div>`,
    takeaways: [
      "Tin hành vi trước, dùng lời nói để hiểu vì sao; đề xuất sửa của người chơi chỉ là manh mối",
      "Nói to suy nghĩ: nhắc trung tính, không hỏi vì sao trong lúc chơi; game nhanh thì nhớ lại có gợi ý",
      "Ghi mã định nghĩa trước, kèm mốc thời gian; đọc biểu hiện theo chuỗi và bối cảnh",
      "Phân biệt vật lộn có ích với bực bội; hỏi về chuyện cụ thể đã xảy ra, không hỏi dẫn dắt"
    ],
    exercise: "Nhờ một người chơi thử 20 phút một game bất kỳ. Dùng bộ mã L, H, C, B, T, X ghi kèm phút giây, rồi phỏng vấn 5 phút bằng câu trung tính. Viết một mẫu lặp hoặc một quan sát đáng chú ý, hai giả thuyết nguyên nhân và một thay đổi nhỏ nhất để kiểm.",
    quiz: [
      { q: "Loại thông tin nào từ người chơi thử thường đáng tin nhất?", o: ["Đề xuất cách sửa của chính người chơi", "Ý kiến chung của họ về cả trò chơi", "Hành vi thấy được trong lúc chơi", "Điểm chấm cho game ở cuối buổi"], a: 2, e: "Hành vi cho biết chuyện gì xảy ra thật. Lời nói dùng để hiểu vì sao; đề xuất sửa là kém tin cậy nhất." },
      { q: "Theo Ericsson và Simon, kiểu lời nhắc nào ít làm thay đổi cách nghĩ nhất?", o: ["“Bạn đang nghĩ gì?”", "“Vì sao bạn chọn đường này?”", "“Bạn có thấy cửa kia không?”", "“Đáng lẽ bạn nên đi lối trái”"], a: 0, e: "Hỏi điều đang có trong đầu ít làm thay đổi cách nghĩ. Hỏi vì sao buộc suy luận thêm; hai câu còn lại là gợi ý trực tiếp." },
      { q: "Dấu hiệu nào cho thấy vật lộn có ích, chưa nên can thiệp?", o: ["Người chơi nói game bị lỗi rồi", "Lặp lại đúng một cách nhiều lần", "Mỗi lần thử một cách làm khác", "Nhìn điện thoại, hỏi còn lâu không"], a: 2, e: "Thử cách khác nghĩa là đang có giả thuyết mới và đang học. Ba dấu hiệu còn lại là bực bội hoặc muốn bỏ." },
      { q: "6 người chơi thử: 4 người có mã H, cả 4 cũng có mã L, tổng 8 lần L. Trung bình mỗi người trong nhóm đó lạc mấy lần?", o: ["1,5 lần", "1,3 lần", "4,0 lần", "2,0 lần"], a: 3, e: "8 lần chia cho 4 người = 2 lần mỗi người. Chia cho 6 người (≈ 1,3) là chia sai nhóm." },
      { q: "Câu phỏng vấn nào ít dẫn dắt nhất?", o: ["Bạn có thấy trùm hơi khó không?", "Kể lại trận trùm từ lúc vào phòng", "Bạn có thích hệ thống chế tạo không?", "Có chế độ dễ thì bạn chơi tiếp chứ?"], a: 1, e: "Câu kể lại một chuyện cụ thể không gợi sẵn câu trả lời. Ba câu kia đặt sẵn ý (khó, thích, sẽ chơi tiếp)." }
    ]
  });

  // ───────────────────────── ps9 ─────────────────────────
  add({
    id: "ps9", tier: 5, time: "50 phút",
    title: "Tâm lý tiền bạc và chi tiêu trong game",
    summary: "Bài Định giá và lần trả tiền đầu tiên đã nhắc mỏ neo, phương án mồi và kế toán trong đầu. Bài này đi sâu vào cách người chơi cảm nhận tiền trong game: nỗi đau khi trả tiền, tiền ảo che giá thật, giá bằng 0, né mất mát và chi phí chìm, vì sao lần mua đầu đổi hành vi, cách nhìn các nhóm người chi tiêu một cách tôn trọng, và cách bảo vệ người chơi dễ tổn thương.",
    goals: [
      "Giải thích kế toán trong đầu và nỗi đau khi trả tiền bằng ví dụ trong game",
      "Tính giá thật của một món hàng khi giá được ghi bằng tiền ảo",
      "Giải thích vì sao lần mua đầu thay đổi hành vi và thiết kế nó trung thực",
      "Mô tả các nhóm người chi tiêu theo lý do chi, và đề xuất biện pháp bảo vệ người dễ tổn thương"
    ],
    body: `
<h3>Hiện tượng: 25.000 đồng đầu tiên khó hơn 500.000 đồng sau đó</h3>
<p>Một người chơi ba tháng không trả đồng nào. Một hôm họ mua gói khởi đầu giá rẻ. Tháng sau, họ chi gấp mười lần. Cũng người đó, khi tiêu 300 ngọc thì không ngần ngại, nhưng nếu nút ghi “mua 75.000 đồng” thì dừng lại suy nghĩ. Tiền trong game không được cảm nhận giống tiền trong ví, và designer cần hiểu vì sao, trước hết để <b>không lạm dụng</b>.</p>
<p>Bài này nối tiếp bài <b>Định giá và lần trả tiền đầu tiên</b> (giai đoạn 6) và các bài trong chuyên ngành kiếm tiền như <b>Chỉ số kinh doanh của game</b> và <b>Cửa hàng và ưu đãi có trách nhiệm</b>.</p>

<h3>Kế toán trong đầu</h3>
<p>Thaler (1985) mô tả <b>kế toán trong đầu</b> (mental accounting): người ta chia tiền vào những “tài khoản” tưởng tượng, mỗi tài khoản có luật riêng. Tiền lương tiêu khác tiền thưởng; tiền “dành cho giải trí” tiêu khác tiền “dành cho ăn uống”. Trong game có ba hệ quả:</p>
<ul>
<li><b>Tiền ảo là một tài khoản riêng.</b> Khi đã đổi sang ngọc, người chơi coi đó là “tiền game”, không còn so với bữa ăn hay cuốn sách.</li>
<li><b>Tiền được tặng cảm giác nhẹ hơn.</b> Ngọc nhận miễn phí từ sự kiện được tiêu dễ dàng; khi hết, thói quen tiêu đã có sẵn.</li>
<li><b>Ngân sách theo tháng.</b> Nhiều người tự đặt mức chi cho game mỗi tháng. Đây là cơ chế tự bảo vệ lành mạnh; thiết kế đẩy người chơi vượt qua nó là đi ngược lợi ích của họ.</li>
</ul>

<h3>Nỗi đau khi trả tiền</h3>
<p>Prelec và Loewenstein (1998) gọi cảm giác khó chịu lúc bỏ tiền ra là <b>nỗi đau khi trả tiền</b> (pain of paying). Cảm giác này giúp người ta cân nhắc. Nó yếu đi khi:</p>
<ul>
<li><b>Trả tiền tách xa lúc dùng.</b> Mua ngọc hôm nay, tiêu vào tuần sau: lúc tiêu không còn thấy tiền ra khỏi ví.</li>
<li><b>Phương thức trả trừu tượng.</b> Raghubir và Srivastava (2008) thấy người ta sẵn sàng chi nhiều hơn khi trả bằng thẻ hoặc phiếu quà tặng so với tiền mặt. Thẻ đã lưu và mua một chạm còn trừu tượng hơn.</li>
<li><b>Giá được nói bằng đơn vị khác.</b> Knutson và cộng sự (2007) quan sát bằng chụp não rằng giá quá cao so với giá trị cảm nhận đi kèm hoạt động ở vùng não liên quan tới cảm giác khó chịu, trước khi người ta quyết định không mua. Đổi giá sang đơn vị lạ làm khó so sánh, và cảm giác “đắt” khó xuất hiện.</li>
</ul>

<h3>Tiền ảo che giá thật như thế nào</h3>
<p>Ba kỹ thuật phổ biến, đều làm người chơi khó biết mình đang trả bao nhiêu:</p>
<ol>
<li><b>Tỉ giá lẻ:</b> 1 USD ≈ 50 ngọc, nhưng gói to “được thêm”, nên không có một tỉ giá cố định để nhẩm.</li>
<li><b>Gói không khớp giá món hàng:</b> món hàng 180 ngọc, gói 100 hoặc 275 ngọc. Mua gói 275 còn dư 95, chưa đủ món nào; số dư kéo lần nạp sau.</li>
<li><b>Nhiều lớp tiền:</b> tiền thật → ngọc → vé quay → mảnh nhân vật. Mỗi lớp thêm một phép đổi, người chơi gần như không thể tính ngược ra tiền thật.</li>
</ol>
<p>Các nguyên tắc về tiền ảo trong game mà mạng lưới các cơ quan bảo vệ người tiêu dùng châu Âu (CPC) công bố năm 2024 yêu cầu, trong số các điểm khác, hiện giá bằng tiền thật bên cạnh tiền ảo và không ép người chơi mua dư tiền ảo. Đây là xu hướng chung, chi tiết xem ở bài Đạo đức khi dùng tâm lý.</p>

<h3>Giá bằng 0, mỏ neo và phương án mồi</h3>
<ul>
<li><b>Giá bằng 0 là đặc biệt.</b> Shampanier, Mazar và Ariely (2007) thấy khi một món có giá 0, người ta chọn nó nhiều hơn hẳn so với dự đoán chỉ dựa trên chênh lệch giá. Với game miễn phí, rào cản lớn nhất không phải giá gói đầu tiên mà là bước <b>từ 0 lên bất kỳ số nào</b>.</li>
<li><b>Mỏ neo</b> (Tversky và Kahneman, 1974): giá gói đầu tiên người chơi thấy, hoặc “giá gốc” bị gạch ngang, trở thành mốc so sánh. Giá gốc chưa từng được bán ở mức đó là mỏ neo giả.</li>
<li><b>Phương án mồi</b> (Huber, Payne và Puto, 1982): thêm một lựa chọn kém rõ rệt làm lựa chọn bên cạnh trông hời hơn. Ví dụ làm mẫu ở cuối bài có số cụ thể.</li>
</ul>

<h3>Né mất mát và chi phí chìm</h3>
<ul>
<li><b>Né mất mát</b> (Kahneman và Tversky, 1979): “ưu đãi biến mất sau 2 giờ” khiến người chơi sợ mất hơn là muốn có.</li>
<li><b>Chi phí chìm</b> (Arkes và Blumer, 1985): người ta tiếp tục bỏ tiền vào thứ đã bỏ nhiều tiền, dù tính lại thì không đáng. Hệ thống “bảo hiểm” trong vòng quay (đảm bảo ra món hiếm sau một số lần quay) là công cụ tốt để giới hạn xui xẻo, nhưng khi người chơi đã quay 70 trong 90 lần, cảm giác “đã gần rồi” kéo họ nạp tiếp.</li>
</ul>

<h3>Vì sao lần mua đầu thay đổi hành vi</h3>
<ol>
<li><b>Rào cản kỹ thuật biến mất.</b> Thẻ đã được liên kết, mật khẩu đã nhập; lần sau chỉ còn một chạm.</li>
<li><b>Hình ảnh bản thân thay đổi.</b> Freedman và Fraser (1966) mô tả kỹ thuật “bước chân vào cửa”: ai đã đồng ý một yêu cầu nhỏ thì dễ đồng ý yêu cầu lớn hơn. Cialdini giải thích bằng nhu cầu nhất quán: “mình là người chi cho game này”.</li>
<li><b>Hiệu ứng sở hữu.</b> Món đã mua được đánh giá cao hơn (Kahneman, Knetsch và Thaler, 1990), làm người chơi gắn bó hơn với game.</li>
<li><b>Từ 0 lên một số dương</b> đã qua, nên lần sau chỉ còn là so sánh giữa các số dương.</li>
</ol>
<p>Hệ quả cho thiết kế: lần mua đầu phải <b>thật sự đáng</b>, rõ ràng và không đi kèm bẫy. Một gói khởi đầu hời và trung thực xây niềm tin; một gói khởi đầu dùng để mở khoá vòng xoáy ưu đãi giới hạn thời gian là lạm dụng chính các cơ chế trên.</p>

<h3>Các nhóm người chi tiêu, nhìn một cách tôn trọng</h3>
<p>Ngành hay gọi người chi nhiều là “cá voi” (whale), một từ mượn từ sòng bạc. Cách gọi này có hai vấn đề: nó biến người thành con số doanh thu, và nó che mất sự thật rằng <b>một số người chi nhiều đang gặp khó khăn</b>, không phải người giàu chi cho vui. Cách nhìn hữu ích hơn là theo <b>lý do chi</b>:</p>
<table><tr><th>Lý do chi</th><th>Người chơi mua</th><th>Thiết kế tôn trọng</th></tr>
<tr><td>Ủng hộ đội làm game</td><td>Gói ủng hộ, bản đặc biệt</td><td>Nói rõ tiền đi đâu, cảm ơn thật lòng</td></tr>
<tr><td>Tiết kiệm thời gian</td><td>Tăng tốc, bỏ qua</td><td>Không cố ý làm phần chơi dài thêm để bán tăng tốc</td></tr>
<tr><td>Thể hiện bản thân</td><td>Trang phục, trang trí</td><td>Giá rõ, không ngẫu nhiên</td></tr>
<tr><td>Sưu tầm</td><td>Đủ bộ nhân vật, thẻ</td><td>Công bố tỉ lệ, có bảo hiểm, có cách lấy món cụ thể</td></tr>
<tr><td>Cạnh tranh</td><td>Sức mạnh, lợi thế</td><td>Rủi ro cao nhất về công bằng; cân nhắc kỹ hoặc không bán</td></tr></table>

<h3>Người chơi dễ tổn thương</h3>
<ul>
<li><b>Trẻ em và thiếu niên:</b> khó hiểu giá trị tiền, dễ bị áp lực bạn bè. Nhiều nơi đã có luật riêng.</li>
<li><b>Người có vấn đề với cờ bạc:</b> Zendle và Cairns (2018), khảo sát hơn 7.000 người chơi, thấy chi tiêu cho hộp quà ngẫu nhiên có liên hệ với mức độ cờ bạc có vấn đề. Đây là tương quan, chưa chứng minh nguyên nhân, nhưng đủ để thận trọng.</li>
<li><b>Người đang căng thẳng, cô đơn, mất ngủ:</b> chi tiêu lúc khuya, ngay sau khi thua, thường là quyết định cảm xúc.</li>
</ul>
<p>Biện pháp cụ thể: hiện giá bằng tiền thật; lịch sử chi tiêu dễ xem; giới hạn chi tiêu người chơi tự đặt; không bán vật phẩm ngẫu nhiên cho người chưa đủ tuổi; công bố tỉ lệ; không đẩy ưu đãi ngay sau trận thua.</p>

<div class="deep">
<h3>Vì sao tiền trong game được cảm nhận khác: góc nhìn chiều sâu</h3>
<p><b>Chia nhỏ làm giá trông nhẹ.</b> Gourville (1998) cho thấy nói giá theo ngày (“chỉ vài nghìn mỗi ngày”) làm cùng một số tiền trông nhỏ hơn nói theo năm. Gói tháng, thẻ tháng trong game dùng đúng cơ chế này; nó không xấu nếu người chơi vẫn thấy tổng số tiền và dễ huỷ.</p>
<p><b>Cảm xúc lúc mua khác cảm xúc lúc nhìn lại.</b> Quyết định mua trong game thường diễn ra ở đỉnh cảm xúc: vừa thua sát nút, vừa thấy món hiếm của bạn. Nhìn lại cuối tháng là lúc tỉnh táo. Khoảng cách giữa hai lúc này chính là nơi hối tiếc và yêu cầu hoàn tiền sinh ra.</p>
<p><b>Doanh thu tập trung tạo áp lực thiết kế.</b> Ở nhiều game miễn phí, một phần nhỏ người trả tiền tạo ra phần lớn doanh thu. Điều này đẩy đội làm game về phía tối ưu cho nhóm chi nhiều nhất, và đó là chỗ đạo đức dễ trượt nhất.</p>
<div class="case"><b>Case study: Apple và việc công bố tỉ lệ (2017)</b><p>Cuối năm 2017, Apple cập nhật hướng dẫn duyệt ứng dụng, yêu cầu ứng dụng bán vật phẩm ngẫu nhiên phải công bố tỉ lệ ra từng loại trước khi mua. Trung Quốc đã yêu cầu điều tương tự từ đầu năm đó. Khi tỉ lệ hiện rõ, cảm giác “sắp trúng rồi” bị cân lại bằng con số, và người chơi có thông tin để tự quyết định.</p></div>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Người chơi tự nguyện mua, nên không có vấn đề.”</b> Tự nguyện cần đủ thông tin và đủ tỉnh táo; tiền ảo nhiều lớp và đếm ngược làm giảm cả hai.</li>
<li><b>“Người chi nhiều là người giàu.”</b> Có, nhưng không phải tất cả; không thể biết ai là ai chỉ từ số tiền.</li>
<li><b>“Gói khởi đầu là để kiếm tiền.”</b> Doanh thu từ gói đó nhỏ; giá trị của nó là niềm tin, hoặc là cái bẫy nếu thiết kế sai.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Tiền ảo hay giá thật:</b> tiền ảo giúp gom giao dịch nhỏ và tặng thưởng trong game, nhưng che giá. Giữ tiền ảo nếu cần, nhưng luôn hiện giá thật bên cạnh.</li>
<li><b>Giới hạn chi tiêu:</b> giảm doanh thu ngắn hạn từ một nhóm nhỏ, đổi lại niềm tin, ít hoàn tiền và ít rủi ro pháp lý.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: soát “giá thật” của một cửa hàng</h3>
<ol>
<li><b>Liệt kê mọi gói tiền ảo</b> và giá tiền thật, tính giá mỗi đơn vị tiền ảo.</li>
<li><b>Liệt kê món hàng phổ biến</b>, quy ra tiền thật theo gói người chơi hay mua nhất.</li>
<li><b>Tính số dư</b> khi mua một món bằng gói nhỏ nhất đủ tiền.</li>
<li><b>Soát mỏ neo và mồi:</b> giá gốc có từng được bán không, có gói nào chỉ để làm gói khác trông rẻ không.</li>
<li><b>Soát thời điểm hiện ưu đãi:</b> có xuất hiện ngay sau trận thua, lúc khuya không.</li>
<li><b>Viết đề xuất</b> kèm chỉ số bảo vệ: tỉ lệ hoàn tiền, phàn nàn, giữ chân 30 ngày.</li>
</ol>
<h3>Ví dụ làm mẫu: cửa hàng của “Đèn Hồn”</h3>
<p>Game giả định, giá bằng USD theo cửa hàng ứng dụng. Một bộ trang phục giá 180 ngọc.</p>
<table><tr><th>Gói</th><th>Giá</th><th>Ngọc</th><th>USD mỗi ngọc</th><th>Mua 1 bộ còn dư</th></tr>
<tr><td>Nhỏ</td><td>1,99</td><td>100</td><td>0,0199</td><td>không đủ</td></tr>
<tr><td>Vừa</td><td>4,99</td><td>275</td><td>0,0181</td><td>95</td></tr>
<tr><td>Lớn</td><td>9,99</td><td>600</td><td>0,0167</td><td>420</td></tr>
<tr><td>Rất lớn</td><td>19,99</td><td>1.300</td><td>0,0154</td><td>1.120</td></tr></table>
<p><b>Giá thật của bộ trang phục:</b> mua theo gói Vừa, 180 × 0,0181 ≈ 3,27 USD; nhưng người chơi thật sự phải trả 4,99 USD và giữ lại 95 ngọc chưa dùng được, vì 95 &lt; 180. Hai gói Nhỏ (200 ngọc, 3,98 USD) dư 20 ngọc.</p>
<h3>Mổ xẻ: phương án mồi và cách sửa</h3>
<ul>
<li><b>Mồi giả định:</b> đội muốn thêm gói “Vừa+” giá 8,99 USD cho 450 ngọc, tức 0,0200 USD mỗi ngọc, đắt hơn cả gói Nhỏ. Không ai nên mua nó; nó chỉ đứng cạnh gói Lớn 9,99 USD (600 ngọc) để gói Lớn trông hời. Đây là mồi thuần tuý, đề xuất bỏ.</li>
<li><b>Số dư cố ý:</b> không gói nào khớp 180 ngọc. Đề xuất: đổi giá bộ trang phục thành 275 ngọc (khớp gói Vừa) hoặc bán thẳng bằng tiền thật 3,99 USD.</li>
<li><b>Hiện giá thật:</b> bên cạnh “180 ngọc” ghi “≈ 3,3 USD”.</li>
<li><b>Chỉ số bảo vệ:</b> doanh thu có thể giảm trong ngắn hạn; theo dõi tỉ lệ hoàn tiền, phàn nàn về giá và tỉ lệ người mua lần hai.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Chỉ hiện giá bằng tiền ảo</li><li>Cố ý làm gói không khớp giá món hàng</li><li>Giá gốc gạch ngang chưa từng được bán</li><li>Đẩy ưu đãi ngay sau trận thua</li><li>Gọi người chơi bằng biệt danh doanh thu thay vì hiểu lý do họ chi</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mọi món có giá tiền thật hiển thị hoặc dễ tính</li><li>Gói tiền ảo khớp với giá món hàng phổ biến</li><li>Không có gói mồi vô lý, không có mỏ neo giả</li><li>Có giới hạn chi tiêu và lịch sử chi tiêu</li><li>Không bán vật phẩm ngẫu nhiên cho người chưa đủ tuổi, có công bố tỉ lệ</li><li>Chỉ số bảo vệ được theo dõi cùng doanh thu</li></ul>
</div>`,
    takeaways: [
      "Kế toán trong đầu và tiền ảo tách tiền game khỏi tiền thật; nỗi đau khi trả tiền yếu đi khi trả xa lúc dùng",
      "Tỉ giá lẻ, gói không khớp giá và nhiều lớp tiền đều che giá thật; luôn hiện giá bằng tiền thật",
      "Lần mua đầu đổi hành vi vì rào cản, hình ảnh bản thân và hiệu ứng sở hữu; hãy làm nó trung thực",
      "Nhìn người chi tiêu theo lý do chi, và có biện pháp riêng cho người dễ tổn thương"
    ],
    exercise: "Chọn một game miễn phí bạn có trên điện thoại. Lập bảng các gói tiền ảo, tính giá mỗi đơn vị, quy ba món phổ biến ra tiền thật và số dư. Chỉ ra một chỗ che giá hoặc một gói mồi, rồi đề xuất cách sửa kèm một chỉ số bảo vệ.",
    quiz: [
      { q: "Vì sao tiêu 300 ngọc thường dễ hơn bấm nút ghi giá tiền thật?", o: ["Vì ngọc luôn rẻ hơn tiền thật nhiều", "Vì tiền ảo là một tài khoản riêng", "Vì người chơi không biết cách đọc giá", "Vì cửa hàng luôn bắt buộc làm như vậy"], a: 1, e: "Kế toán trong đầu và việc trả tiền tách xa lúc dùng làm nỗi đau khi trả tiền yếu đi." },
      { q: "Gói 4,99 USD cho 275 ngọc, món hàng 180 ngọc. Mua một món còn dư bao nhiêu ngọc?", o: ["85 ngọc", "105 ngọc", "75 ngọc", "95 ngọc"], a: 3, e: "275 − 180 = 95 ngọc, chưa đủ một món nữa; số dư này kéo lần nạp sau." },
      { q: "Gói “Vừa+” 8,99 USD cho 450 ngọc đặt cạnh gói 9,99 USD cho 600 ngọc đóng vai trò gì?", o: ["Phương án mồi làm gói lớn trông hời", "Mỏ neo giá gốc cho toàn bộ cửa hàng", "Gói khởi đầu dành cho người chơi mới", "Bảo hiểm giới hạn xui khi quay thưởng"], a: 0, e: "450 ngọc giá 8,99 là 0,02 USD mỗi ngọc, kém mọi gói khác; nó chỉ có tác dụng làm gói 600 ngọc trông rất hời." },
      { q: "Lý do nào KHÔNG giải thích việc lần mua đầu thay đổi hành vi?", o: ["Rào cản kỹ thuật đã được gỡ bỏ", "Hình ảnh bản thân: mình là người chi", "Giá món hàng tự giảm sau lần mua", "Đã vượt qua bước từ 0 lên số dương"], a: 2, e: "Giá không tự giảm. Ba lý do còn lại là cơ chế tâm lý và kỹ thuật thật sự." },
      { q: "Nghiên cứu của Zendle và Cairns (2018) nên được hiểu thế nào?", o: ["Hộp quà chắc chắn gây ra nghiện cờ bạc", "Hộp quà hoàn toàn vô hại với mọi người", "Chỉ có trẻ em bị ảnh hưởng mà thôi", "Có tương quan, chưa rõ nhân quả"], a: 3, e: "Khảo sát thấy liên hệ giữa chi cho hộp quà và cờ bạc có vấn đề, nhưng không chứng minh cái nào gây ra cái nào; vẫn đủ để thận trọng." }
    ]
  });

  // ───────────────────────── ps10 ─────────────────────────
  add({
    id: "ps10", tier: 5, time: "50 phút",
    title: "Đạo đức khi dùng tâm lý: thuyết phục hay thao túng",
    summary: "Mọi công cụ tâm lý trong chương này đều dùng được theo hai hướng. Bài này cho bạn cách phân biệt: dark pattern trong game và cách phân loại, các vụ việc công khai như thoả thuận giữa FTC và Epic Games, một bài kiểm tra thuyết phục hay thao túng, xu hướng luật pháp, cách thiết kế có đạo đức mà vẫn kiếm được tiền, và cách lên tiếng trong đội.",
    goals: [
      "Phân biệt thuyết phục với thao túng bằng tiêu chí rõ ràng",
      "Nhận diện các nhóm dark pattern trong game và nêu được vụ việc thật",
      "Chấm một tính năng bằng bài kiểm tra sáu câu hỏi",
      "Lên tiếng trong đội bằng rủi ro, số liệu và phương án thay thế"
    ],
    body: `
<h3>Hiện tượng: cùng một công cụ, hai kết quả</h3>
<p>Né mất mát có thể làm cái chết của một người lính trong game chiến thuật trở nên đáng nhớ, và cũng có thể làm người chơi nạp tiền vì sợ mất chuỗi đăng nhập. Phần thưởng biến đổi có thể làm việc mở rương thú vị, và cũng có thể biến game thành máy đánh bạc. Công cụ không tốt hay xấu; <b>cách dùng</b> mới quyết định.</p>

<h3>Thuyết phục, thao túng và dark pattern</h3>
<ul>
<li><b>Thuyết phục</b> (persuasion): thay đổi hành vi bằng lý do hoặc trải nghiệm mà người chơi thấy được và, nếu hiểu hết, vẫn đồng ý.</li>
<li><b>Thao túng</b> (manipulation): Susser, Roessler và Nissenbaum (2019) mô tả là ảnh hưởng <b>ẩn</b>, khai thác điểm yếu trong cách ra quyết định, để người ta làm điều họ sẽ không chọn nếu tỉnh táo và đủ thông tin.</li>
<li><b>Dark pattern</b>: thuật ngữ Harry Brignull đặt năm 2010 cho thiết kế giao diện cố ý lừa hoặc ép người dùng. Fogg (2003) đã viết về công nghệ thuyết phục từ trước đó và nhắc tới mặt đạo đức của nó.</li>
</ul>

<h3>Dark pattern trong game: một cách phân loại</h3>
<p>Zagal, Björk và Lewis (2013) chia dark pattern trong game thành ba nhóm theo thứ người chơi bị lấy đi:</p>
<table><tr><th>Nhóm</th><th>Ví dụ</th><th>Người chơi mất</th></tr>
<tr><td><b>Thời gian</b></td><td>Cày lặp vô nghĩa để kéo dài; chơi theo giờ hẹn (cây chết nếu không vào đúng giờ)</td><td>Thời gian, nhịp sống</td></tr>
<tr><td><b>Tiền</b></td><td>Trả tiền để bỏ qua sự khó chịu do chính game tạo ra; bán nội dung đã có sẵn trong game; ganh đua có trả tiền</td><td>Tiền, thường không đủ thông tin</td></tr>
<tr><td><b>Quan hệ xã hội</b></td><td>Mời bạn bè theo kiểu kim tự tháp để nhận thưởng; dùng tên bạn bè để giục</td><td>Uy tín và quan hệ với người khác</td></tr></table>
<p>Từ các nghiên cứu dark pattern trên web nói chung, như khảo sát hơn 11.000 trang mua sắm của Mathur và cộng sự (2019), ta có thêm các mẫu cũng gặp trong game: <b>đếm ngược giả</b>, <b>khan hiếm giả</b> (“chỉ còn 3 suất”), <b>nút từ chối gây xấu hổ</b> (“Không, tôi không muốn mạnh hơn”), <b>khó huỷ</b> gói tháng, <b>giá ẩn</b> sau nhiều lớp tiền ảo, và <b>bố trí nút dễ bấm nhầm</b>.</p>

<h3>Vụ việc công khai</h3>
<div class="case"><b>Case study: FTC và Epic Games (2022)</b><p>Theo thông cáo của Uỷ ban Thương mại Liên bang Mỹ (FTC) tháng 12/2022, Epic Games đồng ý trả tổng cộng 520 triệu USD: 275 triệu USD tiền phạt vì vi phạm luật bảo vệ quyền riêng tư trẻ em trực tuyến (COPPA), và 245 triệu USD để hoàn tiền cho người chơi Fortnite. Phần hoàn tiền liên quan tới các cáo buộc dark pattern: cách bố trí nút khiến người chơi mua nhầm chỉ bằng một lần bấm, trẻ em mua được mà không cần cha mẹ đồng ý, và khoá tài khoản của người đã khiếu nại giao dịch với ngân hàng. Bài học cho designer: “bố trí nút” và “luồng mua” là quyết định thiết kế, và chúng có thể bị xét như hành vi lừa người tiêu dùng.</p></div>
<div class="case"><b>Case study: FTC và nhà phát hành Genshin Impact (2025)</b><p>Tháng 1/2025, FTC công bố thoả thuận với công ty phát hành Genshin Impact: phạt 20 triệu USD và cấm bán vật phẩm ngẫu nhiên cho người dưới 16 tuổi nếu không có cha mẹ đồng ý. FTC cáo buộc công ty đã gây hiểu lầm về tỉ lệ ra vật phẩm và chi phí thật khi đổi qua nhiều lớp tiền ảo. Đây chính là những cơ chế đã phân tích ở bài Tâm lý tiền bạc.</p></div>
<div class="case"><b>Case study: Middle-earth: Shadow of War gỡ cửa hàng (2018)</b><p>Bản phát hành năm 2017 có cửa hàng bán hộp quà bằng tiền thật, bị người chơi chỉ trích vì gắn với phần cuối game nặng về cày. Năm 2018 Monolith gỡ hẳn cửa hàng tiền thật và chỉnh lại phần cuối game. Một thay đổi tốn kém, nhưng cho thấy studio có thể lùi lại khi thấy sai.</p></div>

<h3>Bài kiểm tra: thuyết phục hay thao túng?</h3>
<p>Chấm mỗi câu 0 (không), 1 (một phần), 2 (có). Tổng dưới 8 trên 12 là tín hiệu cần sửa; bất kỳ câu nào bằng 0 cũng cần được thảo luận.</p>
<ol>
<li><b>Minh bạch:</b> bạn có dám giải thích cơ chế này công khai cho người chơi không? Thaler và Sunstein (2008) gọi đây là nguyên tắc công khai.</li>
<li><b>Lợi ích:</b> nếu hiểu hết, người chơi có còn muốn điều này không?</li>
<li><b>Tự do từ chối:</b> từ chối có dễ không, và cái giá của việc từ chối có công bằng không?</li>
<li><b>Không nhắm điểm yếu:</b> cơ chế có tránh nhắm vào trẻ em, người dễ tổn thương, lúc vừa thua, lúc khuya không?</li>
<li><b>Đủ thời gian nghĩ:</b> người chơi có đủ thời gian và thông tin để cân nhắc không?</li>
<li><b>Đảo ngược được:</b> người chơi có thể huỷ, hoàn lại hoặc sửa sai không?</li>
</ol>

<h3>Xu hướng luật pháp (thay đổi nhanh)</h3>
<ul>
<li><b>Công bố tỉ lệ vật phẩm ngẫu nhiên:</b> Trung Quốc yêu cầu từ năm 2017; Apple và Google đưa vào luật cửa hàng ứng dụng.</li>
<li><b>Hộp quà và cờ bạc:</b> năm 2018 cơ quan quản lý cờ bạc của Bỉ coi một số hộp quà trả tiền là cờ bạc. Hà Lan cũng có quyết định tương tự, nhưng năm 2022 toà án hành chính cao nhất của Hà Lan ra phán quyết có lợi cho EA trong một vụ liên quan tới FIFA. Anh năm 2022 chọn không xếp hộp quà vào luật cờ bạc mà yêu cầu ngành tự quản lý.</li>
<li><b>Dark pattern nói chung:</b> Đạo luật Dịch vụ Số của Liên minh châu Âu (2022) cấm các nền tảng trực tuyến thiết kế giao diện lừa hoặc thao túng người dùng.</li>
<li><b>Tiền ảo:</b> năm 2024 mạng lưới CPC của châu Âu công bố các nguyên tắc về tiền ảo trong game, trong đó có hiện giá bằng tiền thật.</li>
<li><b>Thực thi ở Mỹ:</b> FTC dùng luật bảo vệ người tiêu dùng và luật quyền riêng tư trẻ em để xử lý, như hai vụ ở trên.</li>
</ul>
<p>Luật mỗi nước khác nhau và đổi liên tục. Trước khi ra mắt, hỏi bộ phận pháp lý hoặc nhà phát hành về bản mới nhất ở từng thị trường; đừng dựa vào danh sách này.</p>

<h3>Có đạo đức mà vẫn kiếm được tiền</h3>
<ul>
<li><b>Bán thứ người chơi muốn,</b> không bán việc gỡ khó chịu do chính bạn tạo ra.</li>
<li><b>Giá rõ ràng:</b> giá tiền thật, tỉ lệ công khai, có bảo hiểm và cách lấy món cụ thể.</li>
<li><b>Tôn trọng thời gian:</b> phần thưởng hằng ngày tích luỹ được, không mất khi lỡ một ngày.</li>
<li><b>Giới hạn và quyền kiểm soát:</b> giới hạn chi tiêu, khoá mua cho trẻ em, hoàn tiền dễ.</li>
<li><b>Mẫu đã chứng minh:</b> Path of Exile và Deep Rock Galactic bán chủ yếu đồ trang trí và tiện ích, không bán sức mạnh, và vẫn duy trì được nhiều năm.</li>
</ul>

<h3>Lên tiếng trong đội</h3>
<p>Nói “cái này vô đạo đức” thường làm cuộc họp đóng lại. Nói bằng ngôn ngữ chung của đội thì hiệu quả hơn:</p>
<ol>
<li><b>Hỏi mục tiêu thật:</b> tính năng này cần tăng chỉ số nào? Thường mục tiêu chính đáng, chỉ có cách làm là có vấn đề.</li>
<li><b>Nêu rủi ro cụ thể:</b> nền tảng từ chối, hoàn tiền, khiếu nại ngân hàng, đánh giá xấu, điều tra pháp lý.</li>
<li><b>Đưa phương án thay thế</b> đạt cùng mục tiêu.</li>
<li><b>Đề xuất thử A/B có chỉ số bảo vệ:</b> không chỉ đo doanh thu mà cả hoàn tiền, phàn nàn, giữ chân 30 ngày.</li>
<li><b>Ghi vào nhật ký quyết định</b> ai quyết, vì sao, khi nào xem lại.</li>
<li><b>Biết khi nào leo thang:</b> nếu có dấu hiệu vi phạm pháp luật hoặc nhắm vào trẻ em, báo lên cấp cao hơn hoặc bộ phận pháp lý.</li>
</ol>

<div class="deep">
<h3>Vì sao thao túng hiệu quả ngắn hạn nhưng đắt về lâu dài: góc nhìn chiều sâu</h3>
<p><b>Đo ngắn, mất dài.</b> Thử A/B thường đo trong vài ngày, nên thấy ngay doanh thu tăng. Niềm tin mất đi, người chơi rời game sau một tháng, đánh giá xấu trên cửa hàng và rủi ro pháp lý đến chậm hơn và khó đo hơn. Một đội chỉ nhìn số tuần này sẽ luôn chọn thao túng.</p>
<p><b>Ảnh hưởng ẩn là chỗ khác biệt.</b> Theo Susser và cộng sự, thứ làm thao túng khác thuyết phục không phải mức độ mạnh yếu mà là việc người bị ảnh hưởng <b>không thấy</b> nó. Vì vậy câu hỏi minh bạch là câu quan trọng nhất trong bài kiểm tra.</p>
<p><b>Đạo đức là một phần tay nghề.</b> Designer giỏi không chỉ biết cơ chế nào tăng chỉ số mà còn biết cái giá của nó với người chơi. Ở cấp senior, bạn thường là người duy nhất trong phòng hiểu đủ tâm lý để thấy rủi ro đó.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Người chơi tự chọn mà.”</b> Lựa chọn chỉ thật sự tự do khi có đủ thông tin và thời gian; dark pattern lấy bớt cả hai.</li>
<li><b>“Ai cũng làm vậy.”</b> Phổ biến không có nghĩa là an toàn: cả hai vụ FTC ở trên đều là cơ chế khá phổ biến trong ngành.</li>
<li><b>“Công bố tỉ lệ là đủ.”</b> Minh bạch là điều kiện cần; cơ chế vẫn có thể nhắm vào người dễ tổn thương.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Doanh thu ngắn hạn hay niềm tin dài hạn:</b> không phải lúc nào cũng có phương án thắng cả hai; khi phải chọn, hãy chọn có số liệu và ghi lại.</li>
<li><b>Lên tiếng hay im lặng:</b> lên tiếng có thể gây căng thẳng; im lặng thì bạn cùng chịu trách nhiệm cho kết quả.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: soát đạo đức một tính năng kiếm tiền</h3>
<ol>
<li><b>Mô tả tính năng</b> trong một đoạn: người chơi thấy gì, bấm gì, trả gì.</li>
<li><b>Đối chiếu ba nhóm</b> dark pattern trong game và các mẫu chung (đếm ngược, khan hiếm, nút gây xấu hổ, khó huỷ, giá ẩn, nút dễ bấm nhầm).</li>
<li><b>Chấm bài kiểm tra sáu câu</b>, ghi lý do mỗi điểm.</li>
<li><b>Viết phương án sửa</b> cho mỗi câu dưới 2 điểm.</li>
<li><b>Đề xuất thử A/B có chỉ số bảo vệ</b> và thời gian đo đủ dài.</li>
<li><b>Ghi quyết định</b> vào nhật ký quyết định của dự án.</li>
</ol>
<h3>Ví dụ làm mẫu: đồng hồ đếm ngược ở gói người mới</h3>
<p>Game giả định. Đội muốn thêm đồng hồ “ưu đãi hết hạn sau 2 giờ”, thực tế ưu đãi xuất hiện lại cho mọi người chơi mới. Thử A/B, mỗi nhóm 10.000 người chơi mới, gói giá 5 USD.</p>
<table><tr><th>Chỉ số</th><th>A: không đếm ngược</th><th>B: đếm ngược giả</th></tr>
<tr><td>Tỉ lệ mua</td><td>2,0% (200 người)</td><td>2,4% (240 người)</td></tr>
<tr><td>Doanh thu gói</td><td>1.000 USD</td><td>1.200 USD</td></tr>
<tr><td>Hoàn tiền</td><td>3 người (15 USD)</td><td>10 người (50 USD)</td></tr>
<tr><td>Doanh thu ròng từ gói</td><td>985 USD</td><td>1.150 USD</td></tr>
<tr><td>Còn chơi sau 30 ngày</td><td>12% (1.200 người)</td><td>10,5% (1.050 người)</td></tr></table>
<h3>Mổ xẻ: B thắng tuần này, thua tháng sau</h3>
<ul>
<li><b>Nhìn ngắn hạn:</b> B hơn A 1.150 − 985 = 165 USD.</li>
<li><b>Nhìn 30 ngày:</b> B mất 1.200 − 1.050 = 150 người chơi. Giả định mỗi người còn ở lại chi thêm trung bình 1,5 USD trong các tháng sau: A được 1.200 × 1,5 = 1.800 USD, B được 1.050 × 1,5 = 1.575 USD, chênh 225 USD.</li>
<li><b>Tổng:</b> A = 985 + 1.800 = 2.785 USD; B = 1.150 + 1.575 = 2.725 USD. A hơn 60 USD, chưa tính rủi ro pháp lý của một đồng hồ đếm ngược nói sai sự thật.</li>
<li><b>Bài kiểm tra sáu câu:</b> Minh bạch 0 (không dám nói “ưu đãi sẽ quay lại”), Lợi ích 1, Từ chối 2, Điểm yếu 1, Thời gian nghĩ 0, Đảo ngược 1 → 5/12.</li>
<li><b>Đề xuất:</b> giữ gói người mới, bỏ đếm ngược giả; nếu cần thời hạn thì dùng thời hạn thật và nói rõ.</li>
</ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Chỉ đo doanh thu trong vài ngày</li><li>Tranh luận đạo đức bằng cảm xúc, không bằng rủi ro và số liệu</li><li>Coi “ai cũng làm” là bằng chứng an toàn</li><li>Không ghi lại quyết định và lý do</li><li>Dựa vào danh sách luật cũ thay vì hỏi pháp lý</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi tính năng kiếm tiền đã qua bài kiểm tra sáu câu</li><li>Không có đếm ngược giả, khan hiếm giả, nút gây xấu hổ</li><li>Luồng mua có xác nhận rõ, khó bấm nhầm, có khoá cho trẻ em</li><li>Thử A/B có chỉ số bảo vệ và đo đủ lâu</li><li>Đã hỏi pháp lý về từng thị trường trước khi ra mắt</li><li>Biết cách và lúc leo thang khi thấy sai</li></ul>
</div>`,
    takeaways: [
      "Thao túng là ảnh hưởng ẩn khai thác điểm yếu; thuyết phục là điều người chơi thấy được và vẫn đồng ý",
      "Dark pattern trong game lấy đi thời gian, tiền hoặc quan hệ xã hội; luồng mua và bố trí nút là quyết định thiết kế có thể bị xử lý",
      "Bài kiểm tra sáu câu: minh bạch, lợi ích, tự do từ chối, không nhắm điểm yếu, đủ thời gian nghĩ, đảo ngược được",
      "Lên tiếng bằng mục tiêu, rủi ro, phương án thay thế và chỉ số bảo vệ; luật thay đổi nhanh, luôn hỏi pháp lý"
    ],
    exercise: "Chọn một tính năng kiếm tiền hoặc giữ chân trong một game bạn chơi. Đối chiếu với các nhóm dark pattern, chấm bài kiểm tra sáu câu, rồi viết một tin nhắn ngắn gửi đội đề xuất sửa: mục tiêu, rủi ro, phương án thay thế, chỉ số bảo vệ.",
    quiz: [
      { q: "Theo Susser và cộng sự, điều gì làm thao túng khác thuyết phục?", o: ["Mức độ mạnh của sự ảnh hưởng", "Số tiền người chơi phải trả", "Ảnh hưởng ẩn, khai thác điểm yếu", "Việc có dùng phần thưởng hay không"], a: 2, e: "Thao túng là ảnh hưởng người bị tác động không thấy, khai thác điểm yếu khi ra quyết định. Mạnh hay yếu không phải tiêu chí chính." },
      { q: "“Cây trồng chết nếu không vào game đúng giờ” thuộc nhóm dark pattern nào?", o: ["Nhóm thời gian", "Nhóm tiền bạc", "Nhóm quan hệ xã hội", "Nhóm giá ẩn"], a: 0, e: "Chơi theo giờ hẹn thuộc nhóm thời gian trong phân loại của Zagal, Björk và Lewis (2013)." },
      { q: "Trong thoả thuận với FTC năm 2022, Epic Games trả tổng cộng bao nhiêu?", o: ["275 triệu USD", "245 triệu USD", "20 triệu USD", "520 triệu USD"], a: 3, e: "275 triệu USD tiền phạt về quyền riêng tư trẻ em cộng 245 triệu USD hoàn tiền liên quan tới dark pattern = 520 triệu USD." },
      { q: "A: ròng 985 USD, 1.200 người ở lại. B: ròng 1.150 USD, 1.050 người. Mỗi người ở lại chi thêm 1,5 USD. Bên nào hơn, hơn bao nhiêu?", o: ["B hơn 165 USD", "A hơn 60 USD", "A hơn 225 USD", "B hơn 60 USD"], a: 1, e: "A: 985 + 1.200 × 1,5 = 2.785. B: 1.150 + 1.050 × 1,5 = 2.725. A hơn 60 USD." },
      { q: "Cách lên tiếng nào thường hiệu quả nhất trong đội?", o: ["Nói thẳng rằng tính năng này vô đạo đức", "Im lặng rồi làm theo mọi yêu cầu được giao", "Nêu rủi ro, phương án, chỉ số bảo vệ", "Từ chối làm cho tới khi bị đổi việc"], a: 2, e: "Nói bằng mục tiêu, rủi ro và số liệu giữ cuộc thảo luận mở và cho đội một phương án thay thế để chọn." }
    ]
  });

  // ───────────────────────── Thực hành ─────────────────────────
  G.practice = G.practice || {};
  G.practice.ps7 = {
    ex: { title: "Phân khúc người chơi thử của “Chuông Đồng Cuối Làng”", html: `
<table><tr><th>Nhóm</th><th>Người</th><th>Điểm độ khó</th><th>Cách phục vụ</th></tr>
<tr><td>A. Tay vững, thích thử thách (nhóm chính)</td><td>60</td><td>2,0</td><td>Tăng độ khó lõi một chút, thêm trùm tuỳ chọn</td></tr>
<tr><td>B. Tay vững, thích khám phá</td><td>30</td><td>3,0</td><td>Giữ nguyên, thêm phòng bí mật</td></tr>
<tr><td>C. Mới chơi, thích thử thách</td><td>40</td><td>3,6</td><td>Màn hình thua chỉ rõ đòn đã trúng</td></tr>
<tr><td>D. Mới chơi, thích không khí và truyện</td><td>70</td><td>4,4</td><td>“Đèn hồn” tuỳ chọn gọi bóng ma đánh giúp</td></tr></table>
<p>Trung bình chung 662 / 200 = 3,31 che hai nhóm không vui theo hai hướng ngược nhau.</p>` },
    steps: [
      "Chọn một game (của bạn hoặc game bạn biết rõ) và viết nhóm người chơi chính",
      "Chọn một trục kỹ năng đo bằng hành vi và một trục động lực",
      "Lập bảng 2 × 2, ghi mỗi ô game đang phục vụ bằng gì",
      "Chọn ô yếu nhất và một cách phục vụ trong năm cách, từ nhẹ tới nặng",
      "Ghi chỉ số để kiểm lại ở đợt chơi thử sau"
    ],
    fields: [["Game và nhóm người chơi chính", "", 2], ["Bảng 2 × 2 kỹ năng × động lực, mỗi ô game phục vụ bằng gì", "", 6], ["Ô yếu nhất và cách phục vụ đã chọn (vì sao không làm nhạt lõi)", "", 4], ["Chỉ số kiểm lại", "", 2]],
    check: ["Trục kỹ năng đo bằng hành vi, không hỏi bằng ý kiến", "Không gán người chơi một nhãn duy nhất", "Cách phục vụ không kéo trải nghiệm lõi lệch khỏi nhóm chính", "Có chỉ số cụ thể để kiểm lại"]
  };
  G.practice.ps8 = {
    ex: { title: "Ghi mã đoạn “Gác Chuông”", html: `
<table><tr><th>Phút</th><th>Mã</th><th>Ghi chú</th></tr>
<tr><td>02:10</td><td>L</td><td>Đi vòng quanh gác chuông lần 1</td></tr>
<tr><td>03:05</td><td>L, B</td><td>Quay lại cửa hầm, thở dài</td></tr>
<tr><td>03:40</td><td>H</td><td>“Tưởng dây chuông là đồ trang trí”</td></tr>
<tr><td>04:20</td><td>T</td><td>“À, kéo được à”, cười</td></tr></table>
<p><b>Mẫu lặp:</b> 4/6 người có mã H và L. <b>Giả thuyết:</b> dây chuông không đọc được là vật tương tác. <b>Thay đổi:</b> dây khẽ đung đưa và kêu nhẹ khi lại gần. <b>Kiểm lại:</b> tối đa 1/6 người có mã H.</p>` },
    steps: [
      "Viết 1–2 câu hỏi thiết kế và bộ mã quan sát có điều kiện rõ",
      "Viết ngưỡng can thiệp và 4–5 câu phỏng vấn trung tính",
      "Quan sát ít nhất một người chơi, ghi mã kèm phút giây",
      "Phỏng vấn: hỏi mở, hỏi về khoảnh khắc đã ghi mã, chấm điểm sau cùng",
      "Viết mẫu lặp hoặc quan sát đáng chú ý, hai giả thuyết, một thay đổi nhỏ nhất và cách kiểm lại"
    ],
    fields: [["Câu hỏi thiết kế, bộ mã và ngưỡng can thiệp", "", 4], ["Nhật ký mã (phút · mã · ghi chú)", "", 6], ["Câu phỏng vấn đã dùng và câu trả lời đáng chú ý", "", 4], ["Mẫu lặp · giả thuyết · thay đổi · cách kiểm lại", "", 4]],
    check: ["Mỗi mã có điều kiện ghi rõ ràng", "Câu phỏng vấn hỏi chuyện cụ thể, không dẫn dắt", "Kết luận dựa vào hành vi, lời nói dùng để giải thích", "Có ít nhất hai giả thuyết nguyên nhân", "Thay đổi nhỏ nhất và có cách kiểm lại"]
  };
  G.practice.ps9 = {
    ex: { title: "Soát giá thật cửa hàng “Đèn Hồn”", html: `
<table><tr><th>Gói</th><th>Giá (USD)</th><th>Ngọc</th><th>USD mỗi ngọc</th></tr>
<tr><td>Nhỏ</td><td>1,99</td><td>100</td><td>0,0199</td></tr>
<tr><td>Vừa</td><td>4,99</td><td>275</td><td>0,0181</td></tr>
<tr><td>Lớn</td><td>9,99</td><td>600</td><td>0,0167</td></tr>
<tr><td>Rất lớn</td><td>19,99</td><td>1.300</td><td>0,0154</td></tr></table>
<p>Bộ trang phục 180 ngọc ≈ 3,27 USD, nhưng phải trả 4,99 USD và dư 95 ngọc. Gói mồi “Vừa+” 8,99 USD / 450 ngọc (0,02 USD mỗi ngọc) → bỏ. Đề xuất: giá bộ 275 ngọc hoặc 3,99 USD tiền thật; hiện “≈ 3,3 USD” cạnh giá ngọc.</p>` },
    steps: [
      "Chọn một game miễn phí và liệt kê mọi gói tiền ảo kèm giá tiền thật",
      "Tính giá mỗi đơn vị tiền ảo cho từng gói",
      "Quy ba món phổ biến ra tiền thật và tính số dư",
      "Tìm mỏ neo giả, gói mồi, ưu đãi đặt sau trận thua",
      "Đề xuất sửa kèm một chỉ số bảo vệ"
    ],
    fields: [["Bảng gói tiền ảo (giá · số lượng · giá mỗi đơn vị)", "", 5], ["Ba món phổ biến: giá ảo · giá thật · số dư", "", 4], ["Chỗ che giá, mỏ neo hoặc mồi tìm thấy", "", 3], ["Đề xuất sửa và chỉ số bảo vệ", "", 3]],
    check: ["Phép tính giá mỗi đơn vị và số dư đúng", "Phân biệt được mỏ neo, mồi và số dư cố ý", "Đề xuất có hiện giá bằng tiền thật", "Có ít nhất một chỉ số bảo vệ ngoài doanh thu"]
  };
  G.practice.ps10 = {
    ex: { title: "Soát đạo đức đồng hồ đếm ngược ở gói người mới", html: `
<table><tr><th>Câu hỏi</th><th>Điểm</th><th>Lý do</th></tr>
<tr><td>Minh bạch</td><td>0</td><td>Không dám nói ưu đãi sẽ quay lại</td></tr>
<tr><td>Lợi ích</td><td>1</td><td>Gói hời, nhưng đồng hồ không thêm giá trị</td></tr>
<tr><td>Tự do từ chối</td><td>2</td><td>Đóng được, không bị phạt</td></tr>
<tr><td>Không nhắm điểm yếu</td><td>1</td><td>Hiện ngay phiên đầu, chưa biết tuổi</td></tr>
<tr><td>Đủ thời gian nghĩ</td><td>0</td><td>Đếm ngược tạo áp lực giả</td></tr>
<tr><td>Đảo ngược được</td><td>1</td><td>Hoàn tiền theo luật cửa hàng, khó tìm</td></tr></table>
<p>Tổng 5/12. A/B: B hơn 165 USD tuần đầu nhưng kém 60 USD sau 30 ngày. Đề xuất bỏ đếm ngược giả.</p>` },
    steps: [
      "Mô tả tính năng trong một đoạn: người chơi thấy gì, bấm gì, trả gì",
      "Đối chiếu với ba nhóm dark pattern trong game và các mẫu chung",
      "Chấm bài kiểm tra sáu câu, ghi lý do mỗi điểm",
      "Viết phương án sửa cho mỗi câu dưới 2 điểm",
      "Viết tin nhắn gửi đội: mục tiêu, rủi ro, phương án thay thế, chỉ số bảo vệ"
    ],
    fields: [["Mô tả tính năng", "", 3], ["Dark pattern đối chiếu được", "", 3], ["Bài kiểm tra sáu câu (điểm · lý do)", "", 6], ["Tin nhắn gửi đội", "", 5]],
    check: ["Gọi đúng nhóm dark pattern", "Mỗi điểm có lý do cụ thể", "Mỗi câu dưới 2 điểm có phương án sửa", "Tin nhắn nói bằng mục tiêu, rủi ro và số liệu, không chỉ bằng cảm xúc", "Có chỉ số bảo vệ ngoài doanh thu"]
  };

  // ───────────────────────── Bài tập dẫn dắt ─────────────────────────
  G.guided = G.guided || {};
  G.guided.ps7 = {
    ctx: "Một game hành động nhập vai kinh dị nhỏ cho 200 người chơi thử. Điểm độ khó trung bình là 3,3 trên thang 1 đến 5, với 3 là vừa. Tách ra thì nhóm tay vững thích thử thách (60 người) chấm 2,0, còn nhóm mới chơi thích không khí và truyện (70 người) chấm 4,4 và 40% nhóm này bỏ ở trùm 2. Đội đang định giữ nguyên độ khó.",
    qs: [
      { q: "Vì sao không nên giữ nguyên chỉ vì trung bình là 3,3?", o: ["Vì 3,3 là mức quá khó với gần như mọi người", "Vì trung bình che hai nhóm trái ngược", "Vì 200 người là quá ít để rút ra kết luận gì", "Vì điểm độ khó tự chấm không bao giờ có ích"], a: 1, e: "Một nhóm thấy quá dễ, một nhóm thấy quá khó; con số ở giữa mô tả một người chơi không tồn tại." },
      { q: "Trục nào nên đo bằng hành vi thay vì hỏi ý kiến?", o: ["Trục động lực của người chơi", "Trục hoàn cảnh chơi mỗi ngày", "Trục kỹ năng", "Không có trục nào đo được"], a: 2, e: "Kỹ năng đo được bằng hành vi như số lần thử trùm đầu; động lực thì cần hỏi." },
      { q: "Cách nào phục vụ nhóm mới chơi thích truyện mà không làm nhạt lõi cho nhóm chính?", o: ["Hạ độ khó cả game về mức giữa", "Bỏ hẳn trùm 2 ra khỏi game", "Van trợ giúp người chơi tự bật", "Thưởng thêm vàng khi thắng trùm"], a: 2, e: "Van tuỳ chọn giữ nguyên lõi cho nhóm chính và cho nhóm cần trợ giúp một cách vượt qua." },
      { q: "Nhóm mới chơi nhưng thích thử thách cần gì nhất?", o: ["Màn hình thua chỉ rõ đòn đã trúng", "Chế độ dễ được bật sẵn ngay từ đầu", "Thêm nhiều đoạn cắt cảnh cốt truyện", "Bỏ hẳn hình phạt khi nhân vật chết"], a: 0, e: "Họ muốn hiểu lỗi và tiến bộ, không muốn dễ hơn." },
      { q: "Một đồng nghiệp đề xuất gắn nhãn Bartle cho từng người chơi thử. Phản hồi hợp lý nhất?", o: ["Đồng ý, vì Bartle là mô hình chuẩn của ngành", "Giữ hồ sơ và hành vi, nhãn chỉ là gợi ý", "Dùng nhãn cho người mới, bỏ cho người cũ", "Bỏ hẳn mọi kiểu phân khúc người chơi"], a: 1, e: "Bartle làm cho MUD và các động cơ không loại trừ nhau; một nhãn bỏ mất nhiều thông tin." },
      { q: "Chỉ số nào tốt nhất để kiểm lại ở đợt chơi thử sau?", o: ["Trung bình chung của cả 200 người chơi", "Số người khen đồ hoạ đẹp ở cuối buổi", "Tổng số giờ chơi của cả đợt chơi thử", "Điểm nhóm chính và tỉ lệ bỏ nhóm mới"], a: 3, e: "Chỉ số theo từng nhóm, ví dụ điểm nhóm chính trong khoảng 2,8–3,2 và tỉ lệ bỏ nhóm mới dưới 20%, cho biết thay đổi có trúng đúng nhóm không." }
    ]
  };
  G.guided.ps8 = {
    ctx: "Bạn quan sát 6 người chơi thử đoạn đầu màn Gác Chuông của một game giải đố kinh dị, nơi phải kéo dây chuông để mở cửa hầm. 4 người đi vòng quanh lâu, một người nói màn này khó quá nhưng không chết lần nào, một người nói tưởng dây chuông là đồ trang trí.",
    qs: [
      { q: "Người nói “khó quá” mà không chết lần nào. Vấn đề thật nhiều khả năng là gì?", o: ["Kẻ địch trong màn quá mạnh", "Họ không đọc được vật cần dùng", "Điều khiển của game quá nhạy", "Họ không thích thể loại game này"], a: 1, e: "Hành vi (lạc, không chết) cho thấy vấn đề là đọc hiểu, không phải độ khó." },
      { q: "Khi người chơi im lặng lâu, nên nhắc thế nào?", o: ["“Bạn đang nghĩ gì?”", "“Sao bạn chưa kéo dây?”", "“Thử nhìn lên trên xem”", "Im lặng suốt cả buổi"], a: 0, e: "Lời nhắc trung tính không đổi cách nghĩ và không gợi ý đáp án." },
      { q: "Một người đã đi vòng 2 phút nhưng vẫn đang thử chỗ mới. Ngưỡng can thiệp là 5 phút không có giả thuyết mới. Nên làm gì?", o: ["Gợi ý ngay để tiết kiệm thời gian", "Dừng buổi chơi thử lại ở đây", "Chưa giúp, tiếp tục ghi mã", "Hỏi họ vì sao chưa thấy dây"], a: 2, e: "Họ chưa tới ngưỡng và vẫn đang thử cách mới; giúp sớm làm mất dữ liệu." },
      { q: "Câu phỏng vấn nào tốt nhất sau buổi chơi?", o: ["Bạn có thấy dây chuông khó thấy không?", "Bạn có thích màn chơi này hay không?", "Có gợi ý thì bạn có chơi tiếp không?", "Kể lại lúc bạn vừa vào gác chuông"], a: 3, e: "Kể lại chuyện cụ thể không gợi sẵn câu trả lời." },
      { q: "Một người cau mày suốt đoạn này. Kết luận nào thận trọng nhất?", o: ["Họ đang rất bực, phải sửa màn ngay", "Chưa kết luận, đọc theo chuỗi", "Họ đã chán game và sắp bỏ cuộc", "Họ đang vui vì đang rất tập trung"], a: 1, e: "Một biểu hiện riêng lẻ có nhiều nghĩa; cau mày có thể là tập trung. Đọc theo chuỗi và so với mức bình thường của người đó." },
      { q: "Thay đổi nhỏ nhất nào kiểm được giả thuyết “dây chuông trông như đồ trang trí”?", o: ["Bảng chữ hướng dẫn to giữa màn", "Bỏ hẳn cửa hầm ra khỏi màn chơi", "Dây khẽ đung đưa khi lại gần", "Dựng lại toàn bộ màn chơi từ đầu"], a: 2, e: "Một tín hiệu nhỏ trong thế giới game (đung đưa, kêu nhẹ) kiểm đúng giả thuyết mà không đổi cả màn." }
    ]
  };
  G.guided.ps9 = {
    ctx: "Cửa hàng của một game miễn phí: gói 1,99 USD được 100 ngọc, 4,99 USD được 275 ngọc, 9,99 USD được 600 ngọc. Một bộ trang phục giá 180 ngọc. Đội muốn thêm gói 8,99 USD được 450 ngọc và một ưu đãi hiện ngay sau khi người chơi thua trùm.",
    qs: [
      { q: "Mua bộ trang phục bằng gói 4,99 USD thì còn dư bao nhiêu ngọc?", o: ["95 ngọc", "75 ngọc", "105 ngọc", "180 ngọc"], a: 0, e: "275 − 180 = 95, chưa đủ một bộ nữa." },
      { q: "Gói 8,99 USD được 450 ngọc giá bao nhiêu mỗi ngọc, và nó đóng vai trò gì?", o: ["0,015 USD, là gói hời nhất cửa hàng", "0,018 USD, là một gói bình thường", "0,02 USD, là phương án mồi", "0,01 USD, là gói cho người mới"], a: 2, e: "8,99 / 450 ≈ 0,02 USD mỗi ngọc, đắt nhất; nó chỉ làm gói 600 ngọc trông hời." },
      { q: "Ưu đãi hiện ngay sau trận thua trùm khai thác điều gì?", o: ["Hiệu ứng sở hữu món đồ đã có", "Quyết định lúc cảm xúc đang cao", "Sức hút đặc biệt của giá bằng 0", "Cách chia nhỏ giá tiền theo ngày"], a: 1, e: "Ngay sau thua, người chơi dễ quyết định theo cảm xúc; đây là nhắm vào điểm yếu." },
      { q: "Cách sửa nào giảm che giá rõ nhất?", o: ["Thêm một lớp tiền ảo trung gian nữa", "Đổi tên ngọc thành kim cương cho sang", "Tăng số ngọc tặng miễn phí mỗi ngày", "Hiện “≈ 3,3 USD” cạnh giá 180 ngọc"], a: 3, e: "Hiện giá tiền thật cho người chơi thông tin để tự cân nhắc." },
      { q: "Vì sao lần mua đầu thường làm người chơi chi nhiều hơn sau đó?", o: ["Đã gỡ rào cản, thấy mình là người chi", "Vì giá các món hàng tự giảm sau lần đầu", "Vì game bắt buộc phải mua thêm lần hai", "Vì số ngọc đã mua sẽ hết hạn rất nhanh"], a: 0, e: "Rào cản kỹ thuật, nhu cầu nhất quán và hiệu ứng sở hữu cùng tác động." },
      { q: "Chỉ số bảo vệ nào nên theo dõi cùng doanh thu khi đổi cửa hàng?", o: ["Số lượt người mở xem cửa hàng", "Tỉ lệ hoàn tiền, phàn nàn về giá", "Số ngọc được phát ra mỗi ngày", "Số lượng gói đang bày trong cửa hàng"], a: 1, e: "Hoàn tiền và phàn nàn cho biết người chơi có thấy bị lừa không." }
    ]
  };
  G.guided.ps10 = {
    ctx: "Đội muốn thêm đồng hồ ưu đãi hết hạn sau 2 giờ cho gói người mới 5 USD, dù thực tế ưu đãi xuất hiện cho mọi người chơi mới. Thử A/B trên mỗi nhóm 10.000 người: không đếm ngược có 200 người mua và 1.200 người còn chơi sau 30 ngày; có đếm ngược có 240 người mua, hoàn tiền nhiều hơn, và 1.050 người còn chơi sau 30 ngày.",
    qs: [
      { q: "Đồng hồ này thuộc loại dark pattern nào?", o: ["Đếm ngược giả", "Nút từ chối gây xấu hổ", "Kim tự tháp mời bạn bè", "Gói tháng khó huỷ"], a: 0, e: "Thời hạn không có thật để tạo áp lực mua." },
      { q: "Trong bài kiểm tra sáu câu, câu nào bị điểm thấp rõ nhất?", o: ["Tự do từ chối ưu đãi", "Đảo ngược được giao dịch", "Minh bạch, thời gian nghĩ", "Lợi ích thật của gói hàng"], a: 2, e: "Đội không dám nói ưu đãi sẽ quay lại, và đếm ngược giả lấy bớt thời gian cân nhắc." },
      { q: "Doanh thu gói của nhóm có đếm ngược hơn nhóm kia bao nhiêu trước khi trừ hoàn tiền?", o: ["100 USD", "250 USD", "150 USD", "200 USD"], a: 3, e: "(240 − 200) × 5 = 200 USD." },
      { q: "Vì sao chỉ đo vài ngày dễ dẫn tới chọn sai?", o: ["Vì doanh thu không thể đo trong vài ngày", "Vì mất niềm tin đến chậm hơn doanh thu", "Vì người chơi không mua gì trong tuần đầu", "Vì mọi thử nghiệm A/B đều cho kết quả sai"], a: 1, e: "Doanh thu thấy ngay; giữ chân, hoàn tiền và rủi ro pháp lý đến sau." },
      { q: "Cách mở lời nào tốt nhất trong cuộc họp?", o: ["“Cái này vô đạo đức, tôi sẽ không làm”", "“Tuỳ mọi người, tôi thế nào cũng được”", "“Cứ làm đi, hỏi pháp lý rồi tính sau”", "“Mục tiêu là gì? Rủi ro và phương án”"], a: 3, e: "Bắt đầu từ mục tiêu chung, rồi đưa rủi ro, phương án thay thế và chỉ số bảo vệ." },
      { q: "Phương án thay thế nào giữ mục tiêu mà không thao túng?", o: ["Dùng thời hạn thật và nói rõ", "Rút đếm ngược còn 30 phút", "Thêm tiếng báo động khi gần hết", "Ẩn nút đóng ưu đãi đi một lúc"], a: 0, e: "Thời hạn thật, nói rõ, vẫn cho người chơi lý do quyết định mà không lừa." }
    ]
  };

  // ───────────────────────── Đọc thêm ─────────────────────────
  G.references = G.references || {};
  G.references.ps7 = {
    play: ["Elden Ring (gọi tro linh hồn và người chơi khác như van trợ giúp tuỳ chọn)", "Mario Kart 8 Deluxe (bánh lái thông minh, tự tăng tốc)", "Fortnite (so chế độ có xây dựng với Zero Build)", "Magic: The Gathering Arena (tìm lá bài cho từng hồ sơ Timmy, Johnny, Spike trong cùng một bộ)"],
    read: ["Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs – Richard Bartle (1996)", "Gamer Motivation Model và blog của Quantic Foundry – Nick Yee", "Timmy, Johnny, and Spike – Mark Rosewater (Making Magic)", "The End of Average – Todd Rose (người trung bình không tồn tại)"]
  };
  G.references.ps8 = {
    play: ["Chơi một game giải đố bằng chế độ bình luận của nhà phát triển (Half-Life 2 hoặc Portal) và ghi các chỗ đội kể đã sửa sau chơi thử", "Xem một video người khác chơi lần đầu một game kinh dị, tắt tiếng rồi ghi mã L, H, C, B, T, X"],
    read: ["Games User Research – Drachen, Mirza-Babaei, Nacke (biên tập)", "The Gamer's Brain – Celia Hodent", "The Mom Test – Rob Fitzpatrick (hỏi không dẫn dắt)", "Rocket Surgery Made Easy – Steve Krug (chạy buổi thử ngắn, gọn)"]
  };
  G.references.ps9 = {
    play: ["Một game miễn phí trên điện thoại: lập bảng gói tiền ảo và tính giá mỗi đơn vị", "Path of Exile (cửa hàng chủ yếu đồ trang trí và tiện ích)"],
    read: ["Mental Accounting and Consumer Choice – Richard Thaler (1985)", "The Red and the Black – Drazen Prelec, George Loewenstein (1998)", "Predictably Irrational – Dan Ariely (giá bằng 0, mỏ neo, phương án mồi)", "Free-to-Play: Making Money From Games You Give Away – Will Luton"]
  };
  G.references.ps10 = {
    play: ["Deep Rock Galactic (kiếm tiền bằng đồ trang trí, không bán sức mạnh)", "Mở cửa hàng của một game bạn chơi và đối chiếu với danh sách dark pattern trong bài"],
    read: ["Dark Patterns in the Design of Games – Zagal, Björk, Lewis (2013)", "Thông cáo của FTC về Epic Games (12/2022)", "Online Manipulation: Hidden Influences in a Digital World – Susser, Roessler, Nissenbaum (2019)", "Persuasive Technology – B. J. Fogg (2003)"]
  };

  // ───────────────────────── Nguồn ─────────────────────────
  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      paBartle03: { t: "Designing Virtual Worlds (sách)", by: "Richard Bartle", y: 2003 },
      paHamari: { t: "Player Types: A Meta-synthesis (Transactions of the Digital Games Research Association)", by: "Juho Hamari, Janne Tuunanen", y: 2014 },
      paRose: { t: "The End of Average (sách)", by: "Todd Rose", y: 2016 },
      paEricsson: { t: "Protocol Analysis: Verbal Reports as Data (sách)", by: "K. Anders Ericsson, Herbert A. Simon", y: 1984 },
      paNisbett: { t: "Telling more than we can know: Verbal reports on mental processes (Psychological Review)", by: "Richard Nisbett, Timothy Wilson", y: 1977 },
      paLoftus: { t: "Reconstruction of automobile destruction: An example of the interaction between language and memory (Journal of Verbal Learning and Verbal Behavior)", by: "Elizabeth Loftus, John Palmer", y: 1974 },
      paMomTest: { t: "The Mom Test (sách)", by: "Rob Fitzpatrick", y: 2013 },
      paBarrett: { t: "Emotional Expressions Reconsidered: Challenges to Inferring Emotion From Human Facial Movements (Psychological Science in the Public Interest)", by: "Lisa Feldman Barrett và cộng sự", y: 2019 },
      paKapur: { t: "Productive Failure (Cognition and Instruction)", by: "Manu Kapur", y: 2008 },
      paBjork: { t: "Memory and metamemory considerations in the training of human beings (trong sách Metacognition: Knowing about Knowing)", by: "Robert A. Bjork", y: 1994 },
      paKrug: { t: "Rocket Surgery Made Easy (sách)", by: "Steve Krug", y: 2010 },
      paWiredHalo: { t: "Halo 3: How Microsoft Labs Invented a New Science of Play (Wired)", by: "Clive Thompson", y: 2007 },
      paShampanier: { t: "Zero as a Special Price: The True Value of Free Products (Marketing Science)", by: "Kristina Shampanier, Nina Mazar, Dan Ariely", y: 2007 },
      paRaghubir: { t: "Monopoly money: The effect of payment coupling and form on spending behavior (Journal of Experimental Psychology: Applied)", by: "Priya Raghubir, Joydeep Srivastava", y: 2008 },
      paKnutson: { t: "Neural predictors of purchases (Neuron)", by: "Brian Knutson và cộng sự", y: 2007 },
      paGourville: { t: "Pennies-a-Day: The Effect of Temporal Reframing on Transaction Evaluation (Journal of Consumer Research)", by: "John Gourville", y: 1998 },
      paFreedman: { t: "Compliance without pressure: The foot-in-the-door technique (Journal of Personality and Social Psychology)", by: "Jonathan Freedman, Scott Fraser", y: 1966 },
      paZendle: { t: "Video game loot boxes are linked to problem gambling: Results of a large-scale survey (PLOS ONE)", by: "David Zendle, Paul Cairns", y: 2018 },
      paZagal: { t: "Dark Patterns in the Design of Games (Foundations of Digital Games)", by: "José Zagal, Staffan Björk, Chris Lewis", y: 2013 },
      paMathur: { t: "Dark Patterns at Scale: Findings from a Crawl of 11K Shopping Websites (CSCW)", by: "Arunesh Mathur và cộng sự", y: 2019 },
      paFtcEpic: { t: "Fortnite Video Game Maker Epic Games to Pay More Than Half a Billion Dollars over FTC Allegations of Privacy Violations and Unwanted Charges (thông cáo báo chí)", by: "Federal Trade Commission", y: 2022 },
      paFtcHoyo: { t: "Genshin Impact Game Developer Will Be Banned from Selling Lootboxes to Teens Under 16 without Parental Consent, Pay a $20 Million Fine (thông cáo báo chí)", by: "Federal Trade Commission", y: 2025 },
      paFogg: { t: "Persuasive Technology: Using Computers to Change What We Think and Do (sách)", by: "B. J. Fogg", y: 2003 },
      paSusser: { t: "Online Manipulation: Hidden Influences in a Digital World (Georgetown Law Technology Review)", by: "Daniel Susser, Beate Roessler, Helen Nissenbaum", y: 2019 },
      paNudge: { t: "Nudge (sách)", by: "Richard Thaler, Cass Sunstein", y: 2008 },
      paDSA: { t: "Đạo luật Dịch vụ Số (Digital Services Act, Quy định (EU) 2022/2065)", by: "Liên minh châu Âu", y: 2022 },
      paCPC: { t: "Key principles on in-game virtual currencies", by: "Mạng lưới Hợp tác Bảo vệ Người tiêu dùng (CPC) và Uỷ ban châu Âu", y: 2024 }
    });
    I.ps7 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.bartle, S.paBartle03, S.yee06, S.quantic, S.sdtGames, S.paHamari, S.rosewaterTJS, S.paRose].filter(Boolean), note: "Danh sách 12 động lực lấy theo mô tả công khai của Quantic Foundry; mô hình dựa trên khảo sát tự khai. Chi tiết về Elden Ring, Mario Kart 8 Deluxe và chế độ Zero Build của Fortnite (2022) là thông tin công khai về game. Số liệu của “Chuông Đồng Cuối Làng” là số minh hoạ, đã tính lại." };
    I.ps8 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.paNisbett, S.paEricsson, S.paBarrett, S.paBjork, S.paKapur, S.paLoftus, S.paMomTest, S.paWiredHalo, S.gur, S.nielsen, S.sauro, S.paKrug].filter(Boolean), note: "Nghiên cứu về biểu cảm khuôn mặt còn tranh luận; bài theo hướng thận trọng của Barrett và cộng sự (2019). Ngưỡng 30 giây, 5 phút và bộ mã là quy ước thực hành, không phải chuẩn khoa học. Số liệu màn “Gác Chuông” là số minh hoạ." };
    I.ps9 = { tags: ["goc", "minh-hoa", "thay-doi"], src: [S.thaler, S.prelec, S.paRaghubir, S.paKnutson, S.paShampanier, S.tversky74, S.huber82, S.prospect, S.arkes85, S.paFreedman, S.endowment, S.paGourville, S.paZendle, S.appleOdds, S.paCPC, S.luton].filter(Boolean), note: "Nhiều nghiên cứu về chi tiêu làm ngoài game; áp dụng vào tiền ảo là suy rộng hợp lý. Kết quả của Zendle và Cairns là tương quan. Quy định về tiền ảo và vật phẩm ngẫu nhiên thay đổi theo thời gian và theo nước. Giá cửa hàng “Đèn Hồn” là số minh hoạ, đã tính lại." };
    I.ps10 = { tags: ["goc", "nganh", "minh-hoa", "thay-doi"], src: [S.paZagal, S.paMathur, S.paSusser, S.paFogg, S.paNudge, S.paFtcEpic, S.paFtcHoyo, S.paDSA, S.paCPC, S.lootIntl].filter(Boolean), note: "Số tiền và cáo buộc trong hai vụ FTC lấy theo thông cáo của FTC; cáo buộc không đồng nghĩa với kết luận của toà. Luật về hộp quà và dark pattern thay đổi nhanh và khác nhau giữa các nước; hãy kiểm tra bản mới nhất. Thang chấm sáu câu là công cụ thực hành do bài đề xuất. Số liệu thử A/B là số minh hoạ, đã tính lại." };
  }
})();
