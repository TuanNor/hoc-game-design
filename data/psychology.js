// Chương Tâm lý người chơi: 6 bài nền tảng thay cho bài l04 cũ.
// Mỗi bài: cơ chế tâm lý (kèm mức chắc chắn của bằng chứng) → áp dụng → case study → hiểu lầm → mặt tối.
window.GD = window.GD || {};
GD.psychology = [
  {
    id: "ps1", tier: 1, time: "45 phút", psych: true,
    title: "Tri giác và chú ý: người chơi thực sự thấy gì",
    summary: "Người chơi không nhìn thấy mọi thứ trên màn hình. Họ chỉ thấy thứ được chú ý tới, và chú ý là tài nguyên rất hẹp.",
    goals: ["Hiểu vì sao người chơi bỏ lỡ thứ nằm ngay trước mắt", "Dùng nguyên tắc tri giác để làm thứ quan trọng nổi bật", "Biết giới hạn thời gian phản hồi mà não coi là “tức thì”"],
    body: `
<h3>Hiện tượng: “Cửa ở ngay đó mà sao không ai thấy?”</h3>
<p>Trong rất nhiều buổi playtest, designer ngồi sau lưng người chơi và muốn hét lên: cánh cửa ở ngay giữa màn hình! Người chơi không kém. Não họ đang làm đúng việc của nó: <b>lọc bỏ gần như mọi thứ</b> để tập trung vào một vài thứ đang quan trọng với mục tiêu hiện tại.</p>

<h3>Cơ chế tâm lý</h3>
<ul>
<li><b>Chú ý có chọn lọc.</b> Thí nghiệm nổi tiếng của Simons &amp; Chabris (1999): người xem được dặn đếm số lần chuyền bóng; khoảng một nửa không thấy một người mặc đồ khỉ đột đi ngang qua giữa cảnh. Hiện tượng này gọi là <i>mù do không chú ý</i> (inattentional blindness), được lặp lại nhiều lần, bằng chứng chắc.</li>
<li><b>Mù thay đổi</b> (change blindness): nếu thay đổi xảy ra đúng lúc mắt chớp, màn hình chuyển cảnh hoặc có hiệu ứng lớn ở chỗ khác, người ta thường không nhận ra. Thanh máu tụt trong lúc nổ lớn thường bị bỏ lỡ.</li>
<li><b>Thứ tự ưu tiên tự nhiên của mắt.</b> Chuyển động, độ tương phản sáng tối, màu bão hoà, khuôn mặt và chữ hút mắt trước. Đây là lý do một con quái đứng yên trong góc tối gần như vô hình.</li>
<li><b>Nguyên tắc Gestalt.</b> Não gom các thứ gần nhau, giống nhau, cùng chuyển động thành một nhóm. Hai nút đặt sát nhau sẽ được hiểu là “liên quan”, dù bạn không định thế.</li>
<li><b>Giới hạn thời gian.</b> Theo các nghiên cứu về thời gian phản hồi giao diện (Miller 1968, được Nielsen phổ biến), phản hồi dưới khoảng 0,1 giây được cảm nhận là tức thì; chậm hơn thì người dùng bắt đầu thấy “có độ trễ”. Thời gian phản ứng với tín hiệu nhìn của người trưởng thành thường khoảng 0,2–0,3 giây.</li>
</ul>

<h3>Áp dụng vào thiết kế</h3>
<ol>
<li><b>Một thứ quan trọng tại một thời điểm.</b> Nếu ba thứ cùng nhấp nháy, không thứ nào nổi bật.</li>
<li><b>Ngôn ngữ thị giác nhất quán.</b> Một màu, một hình dạng cho “leo được”, “phá được”, “nguy hiểm”, rồi giữ nguyên suốt game. Người chơi học một lần, dùng mãi.</li>
<li><b>Báo đòn phải dài hơn thời gian phản ứng.</b> Đòn báo trước 0,15 giây là không công bằng với hầu hết người chơi; 0,5–1 giây cho đòn mạnh là điểm khởi đầu hợp lý, rồi chỉnh bằng playtest.</li>
<li><b>Đừng giấu thông tin quan trọng trong lúc màn hình đang ồn.</b> Cảnh báo máu thấp nên đi kèm âm thanh và rung, không chỉ hình.</li>
<li><b>Phản hồi bấm nút dưới 0,1 giây.</b> Hiệu ứng, âm thanh khi bấm phải xuất hiện gần như ngay lập tức, kể cả khi hành động thật cần lâu hơn.</li>
</ol>

<div class="case"><b>Case study: Team Fortress 2</b><p>Valve thiết kế 9 lớp nhân vật để nhận ra được <b>chỉ bằng bóng đen</b> (silhouette) từ xa: Heavy to bè, Scout mảnh khảnh, Pyro có bình gas sau lưng. Màu hai đội (đỏ, xanh) được giữ khác biệt rõ, và vũ khí cầm tay được làm to để đoán lớp nhân vật. Nhóm phát triển đã viết lại cách làm này trong bài báo “Stylization with a Purpose” (Mitchell, Francke, Eng, 2007). Kết quả: trong một trận hỗn loạn, người chơi vẫn biết ngay ai là mối nguy lớn nhất.</p></div>

<div class="case"><b>Case study: Mirror's Edge</b><p>Thế giới gần như toàn màu trắng; vật người chơi có thể dùng để chạy, leo (ống, bờ tường, cửa) được tô đỏ. Màu đỏ ở đây là ngôn ngữ thị giác nhất quán: nó thay cho mũi tên, và vì nổi bật trên nền trắng nên mắt bắt được ngay cả khi đang chạy nhanh.</p></div>

<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Để to hơn là người chơi sẽ thấy.”</b> Kích thước không đủ nếu thứ đó nằm ngoài vùng người chơi đang chú ý. Đặt nó trên đường đi của mắt (gần mục tiêu hiện tại) quan trọng hơn làm nó to.</li>
<li><b>“Người chơi kém mới bỏ lỡ.”</b> Mù do không chú ý xảy ra với cả người giỏi, nhất là khi họ đang tập trung cao. Người chơi giỏi đôi khi còn bỏ lỡ nhiều hơn vì họ tập trung hẹp hơn.</li>
<li><b>“Thêm chỉ báo là xong.”</b> Mỗi chỉ báo mới cạnh tranh sự chú ý với chỉ báo cũ. Thêm thứ này là làm mờ thứ khác.</li>
</ul>

<h3>Đánh đổi</h3>
<p>Ngôn ngữ thị giác quá rõ (sơn vàng ở mọi chỗ leo được) làm game dễ đọc nhưng có thể làm hỏng cảm giác khám phá và tính chân thực của thế giới. Không có đáp án đúng chung; hãy chọn theo trải nghiệm bạn muốn và kiểm chứng bằng playtest.</p>`,
    takeaways: ["Người chơi chỉ thấy thứ họ đang chú ý tới", "Một thứ quan trọng tại một thời điểm, ngôn ngữ thị giác nhất quán", "Báo đòn dài hơn thời gian phản ứng; phản hồi bấm nút dưới 0,1 giây"],
    exercise: "Chụp một khung hình hỗn loạn của một game hành động. Liệt kê theo thứ tự những gì mắt bạn nhìn thấy trong 1 giây đầu, rồi đối chiếu với thứ người chơi cần thấy nhất lúc đó.",
    quiz: [
      { q: "Người chơi không thấy cánh cửa nằm giữa màn hình trong lúc đánh nhau. Giải thích hợp lý nhất?", o: ["Người chơi kém", "Chú ý có chọn lọc: não lọc bỏ thứ không liên quan tới mục tiêu hiện tại", "Màn hình quá nhỏ", "Cửa chưa đủ đẹp"], a: 1, e: "Đây là mù do không chú ý, xảy ra với mọi người." },
      { q: "Phản hồi khi bấm nút nên xuất hiện trong khoảng nào để được cảm nhận là tức thì?", o: ["Dưới khoảng 0,1 giây", "Khoảng 1 giây", "Khoảng 2 giây", "Không quan trọng"], a: 0, e: "Trên khoảng 0,1 giây người dùng bắt đầu cảm thấy có độ trễ." },
      { q: "Vì sao Team Fortress 2 làm nhân vật nhận ra được bằng bóng đen?", o: ["Để tiết kiệm đồ hoạ", "Để người chơi đọc được mối nguy ngay cả trong trận hỗn loạn, từ xa", "Vì engine giới hạn", "Để làm game tối hơn"], a: 1, e: "Hình dạng được não nhận ra nhanh hơn chi tiết." }
    ],
    practice: {
      ex: { title: "Đọc một khung hình hỗn loạn", html: `<p><b>Cảnh:</b> trận đánh boss, 4 người chơi, nhiều hiệu ứng nổ.</p><p><b>Mắt thấy trong 1 giây đầu:</b> (1) vụ nổ lớn giữa màn hình, (2) số sát thương bay lên, (3) con boss.</p><p><b>Thứ cần thấy nhất:</b> vòng đỏ dưới chân báo đòn sắp tới, đang bị che bởi hiệu ứng nổ.</p><p><b>Sửa:</b> giảm độ sáng hiệu ứng của người chơi khác, vòng báo đòn có viền trắng và âm thanh riêng, rung nhẹ khi người chơi đứng trong vòng.</p>` },
      steps: ["Chọn một khung hình hỗn loạn của một game", "Ghi theo thứ tự những gì mắt bạn thấy trong 1 giây đầu", "Xác định thứ người chơi cần thấy nhất lúc đó", "Đề xuất 2–3 thay đổi để thứ đó nổi bật hơn, dùng nguyên tắc trong bài"],
      fields: [["Game và khung hình", "", 2], ["Mắt thấy gì trong 1 giây đầu (theo thứ tự)", "", 3], ["Thứ người chơi cần thấy nhất", "", 2], ["Đề xuất thay đổi", "", 4]],
      check: ["Có thứ tự rõ những gì mắt thấy", "Đề xuất dựa trên nguyên tắc tri giác cụ thể (tương phản, chuyển động, vị trí…)", "Đề xuất không thêm quá nhiều chỉ báo mới"]
    }
  },
  {
    id: "ps2", tier: 1, time: "45 phút", psych: true,
    title: "Trí nhớ và học: dạy mà không làm quá tải",
    summary: "Trí nhớ làm việc rất nhỏ. Game dạy giỏi là game chia nhỏ, cho làm ngay, và nhắc lại đúng lúc.",
    goals: ["Hiểu giới hạn của trí nhớ làm việc và tải nhận thức", "Phân biệt nhớ “biết gì” và nhớ “làm thế nào”", "Thiết kế phần dạy chơi không làm người chơi ngợp"],
    body: `
<h3>Hiện tượng: đọc xong hướng dẫn rồi quên ngay</h3>
<p>Game hiện một bảng gồm 6 phím và giải thích. Người chơi đọc hết, bấm “Đã hiểu”, và 30 giây sau không nhớ phím né là gì. Không phải họ lười đọc. Họ vừa đổ quá nhiều thứ vào một cái thùng rất nhỏ.</p>

<h3>Cơ chế tâm lý</h3>
<ul>
<li><b>Trí nhớ làm việc rất hẹp.</b> Con số “7 ± 2” (Miller, 1956) hay được nhắc, nhưng nghiên cứu sau đó (Cowan, 2001) cho rằng giới hạn thật gần với <b>khoảng 4 cụm thông tin</b> khi không được lặp lại. Mọi thứ người chơi phải giữ trong đầu cùng lúc (mục tiêu, phím, kẻ địch, máu) đều chiếm chỗ trong đó.</li>
<li><b>Tải nhận thức</b> (Sweller, 1988). Có ba loại: tải <i>nội tại</i> (độ khó vốn có của việc đang học), tải <i>thừa</i> (do cách trình bày kém: chữ dài, giao diện rối), và tải <i>hữu ích</i> (công sức xây hiểu biết mới). Designer không giảm được tải nội tại của một cơ chế khó, nhưng giảm được tải thừa.</li>
<li><b>Hai loại nhớ.</b> Nhớ “biết gì” (tên kẻ địch, cốt truyện) và nhớ “làm thế nào” (bấm combo, nhảy đúng lúc). Kỹ năng điều khiển học bằng làm, lặp lại, không học bằng đọc.</li>
<li><b>Đường cong quên và lặp lại giãn cách.</b> Từ thí nghiệm của Ebbinghaus (1885) tới nay, kết quả rất ổn định: thứ không được dùng lại sẽ phai nhanh; ôn lại với khoảng cách giãn dần giúp nhớ lâu hơn ôn dồn một lần.</li>
<li><b>Ba giai đoạn học kỹ năng</b> (Fitts &amp; Posner, 1967): <i>nhận thức</i> (phải nghĩ từng bước, hay sai), <i>liên kết</i> (bớt sai, nhanh hơn), <i>tự động</i> (làm mà không cần nghĩ, giải phóng chú ý cho việc khác). Chỉ khi một kỹ năng tự động, người chơi mới có chỗ trong đầu để học kỹ năng tiếp theo.</li>
</ul>

<h3>Áp dụng vào thiết kế</h3>
<ol>
<li><b>Một thứ mới mỗi lần.</b> Đợi kỹ năng cũ gần tự động rồi mới dạy cái mới.</li>
<li><b>Dạy bằng làm, đúng lúc cần.</b> Hiện phím ngay khi người chơi cần nó, không phải ở màn hình đầu.</li>
<li><b>Giảm tải thừa.</b> Chữ ngắn, biểu tượng nhất quán, một bảng không quá 2–3 ý.</li>
<li><b>Nhắc lại giãn cách.</b> Một cơ chế học ở màn 2 nên xuất hiện lại ở màn 3, màn 5, màn 9, mỗi lần kết hợp thêm chút mới. Đây chính là bước “luyện – kết hợp – thử thách” ở bài độ khó.</li>
<li><b>Cho chỗ tra cứu.</b> Người chơi quay lại game sau một tuần sẽ quên. Một trang “điều khiển” hoặc nhắc nhở theo ngữ cảnh giúp họ không phải học lại từ đầu.</li>
</ol>

<div class="case"><b>Case study: Portal</b><p>Mỗi phòng thử nghiệm đầu game dạy đúng <b>một ý</b>: phòng này chỉ có cổng xanh, phòng sau mới cho bắn cổng thứ hai, phòng sau nữa mới thêm vật lý “bay qua cổng giữ nguyên đà”. Không có bảng chữ dài nào; luật được phát hiện qua làm. Khi tới các phòng khó cuối game, những kỹ năng ban đầu đã thành tự động nên người chơi còn chỗ để nghĩ về câu đố.</p></div>

<div class="case"><b>Case study: game đối kháng và chế độ luyện tập</b><p>Các game đối kháng hiện đại thường có chế độ luyện tập cho dừng, chậm, lặp lại đúng một đòn. Đây là cách hỗ trợ giai đoạn nhận thức và liên kết: người chơi tách một kỹ năng ra, lặp tới khi tự động, rồi mới mang vào trận thật nơi trí nhớ làm việc bận với đối thủ.</p></div>

<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Người chơi bỏ qua hướng dẫn vì lười đọc.”</b> Thường là vì hướng dẫn tới sai lúc: họ chưa cần nó, nên não không giữ lại.</li>
<li><b>“Dạy hết từ đầu cho chắc.”</b> Dạy dồn làm quá tải trí nhớ làm việc; nhiều thứ bị quên trước khi kịp dùng.</li>
<li><b>“7 ± 2 là số ô tối đa trên HUD.”</b> Con số đó nói về trí nhớ ngắn hạn, không phải quy tắc giao diện; và giới hạn thật khi chơi game còn nhỏ hơn vì người chơi đang bận điều khiển.</li>
</ul>

<h3>Đánh đổi</h3>
<p>Dạy từng chút một giúp dễ học nhưng có thể làm người chơi giàu kinh nghiệm thấy chậm. Cách phổ biến: cho bỏ qua phần dạy, hoặc dạy kín đáo đến mức người giỏi không nhận ra mình đang được dạy.</p>`,
    takeaways: ["Trí nhớ làm việc chỉ giữ khoảng 4 cụm thông tin; đừng đổ thêm", "Giảm tải thừa: dạy một thứ mỗi lần, bằng làm, đúng lúc cần", "Nhắc lại giãn cách để kỹ năng thành tự động"],
    exercise: "Chọn 10 phút đầu của một game. Đếm có bao nhiêu thứ mới được dạy trong mỗi phút và chỉ ra phút nào người chơi dễ bị quá tải nhất.",
    quiz: [
      { q: "Theo nghiên cứu gần đây, trí nhớ làm việc giữ được khoảng bao nhiêu cụm thông tin?", o: ["Khoảng 4", "Khoảng 20", "Không giới hạn", "Đúng 1"], a: 0, e: "Cowan (2001) đề xuất khoảng 4 cụm, nhỏ hơn con số 7 ± 2 hay được nhắc." },
      { q: "Một bảng chữ dài, rối để giải thích một cơ chế đơn giản tạo ra loại tải nào?", o: ["Tải nội tại", "Tải thừa", "Tải hữu ích", "Không tạo tải"], a: 1, e: "Tải thừa đến từ cách trình bày, và designer giảm được nó." },
      { q: "Vì sao nên đợi kỹ năng cũ “tự động” rồi mới dạy kỹ năng mới?", o: ["Để game dài hơn", "Kỹ năng tự động không chiếm chú ý, để lại chỗ trong đầu cho thứ mới", "Vì engine yêu cầu", "Không có lý do"], a: 1, e: "Đây là giai đoạn tự động trong mô hình Fitts & Posner." }
    ],
    practice: {
      ex: { title: "Đếm tải nhận thức trong 3 phút đầu", html: `<table><tr><th>Phút</th><th>Thứ mới phải nhớ</th><th>Nhận xét</th></tr><tr><td>0–1</td><td>Di chuyển, nhìn</td><td>Ổn</td></tr><tr><td>1–2</td><td>Nhảy, tấn công, né, đổi vũ khí, bản đồ</td><td>Quá tải: 5 thứ mới</td></tr><tr><td>2–3</td><td>Không có gì mới</td><td>Chỗ nghỉ, nhưng đến muộn</td></tr></table><p><b>Sửa:</b> dời “đổi vũ khí” và “bản đồ” sang phút 3–5, khi người chơi đã quen tấn công và né.</p>` },
      steps: ["Chơi 10 phút đầu của một game, ghi lại từng thứ mới được dạy kèm thời điểm", "Gom theo từng phút, đếm số thứ mới", "Đánh dấu phút có từ 3 thứ mới trở lên", "Đề xuất cách dời, gộp hoặc dạy bằng làm cho các phút quá tải"],
      fields: [["Game", "", 1], ["Bảng theo phút: thứ mới phải nhớ", "", 6], ["Phút quá tải và lý do", "", 2], ["Đề xuất sửa", "", 4]],
      check: ["Có đếm theo từng phút", "Chỉ ra được phút quá tải", "Đề xuất dời hoặc dạy bằng làm, không chỉ “rút gọn chữ”"]
    }
  },
  {
    id: "ps3", tier: 1, time: "50 phút", psych: true,
    title: "Động lực: vì sao người ta chơi",
    summary: "Người chơi không chơi vì phần thưởng. Họ chơi vì game thoả mãn những nhu cầu rất người. Phần thưởng đặt sai còn có thể giết chết niềm vui.",
    goals: ["Dùng thuyết Tự quyết (SDT) để giải thích vì sao một tính năng hấp dẫn", "Phân biệt động lực nội tại và ngoại tại, và hiệu ứng phần thưởng làm hỏng niềm vui", "Chọn 1–2 động lực chính cho một game thay vì chạm vào tất cả"],
    body: `
<h3>Hiện tượng: thêm phần thưởng mà người chơi lại chán hơn</h3>
<p>Một game xây dựng thêm “nhiệm vụ ngày: đặt 20 khối gỗ, nhận 50 vàng”. Người chơi vốn đang thích xây, giờ bắt đầu xây để lấy vàng, xong nhiệm vụ thì tắt game. Thứ từng là niềm vui trở thành việc vặt. Đây không phải chuyện hiếm; nó có tên và có nghiên cứu.</p>

<h3>Cơ chế tâm lý</h3>
<ul>
<li><b>Thuyết Tự quyết (Self-Determination Theory, Deci &amp; Ryan).</b> Con người có ba nhu cầu tâm lý gốc: <b>Năng lực</b> (thấy mình giỏi lên), <b>Tự chủ</b> (thấy mình được chọn), <b>Gắn kết</b> (thấy mình thuộc về, được quan tâm). Ryan, Rigby &amp; Przybylski (2006) cho thấy mức độ game thoả mãn ba nhu cầu này liên quan tới mức người chơi thích và muốn chơi tiếp. Đây là một trong những khung có bằng chứng tốt nhất trong tâm lý game.</li>
<li><b>Nội tại và ngoại tại.</b> Động lực nội tại: làm vì bản thân việc đó vui. Ngoại tại: làm vì thứ bên ngoài (tiền, điểm, huy hiệu).</li>
<li><b>Phần thưởng làm hỏng niềm vui</b> (overjustification). Trong thí nghiệm của Lepper, Greene &amp; Nisbett (1973), trẻ thích vẽ được hứa thưởng nếu vẽ; sau đó, khi không còn thưởng, nhóm này vẽ ít hơn nhóm không được hứa gì. Tổng hợp nhiều nghiên cứu (Deci, Koestner &amp; Ryan, 1999) cho thấy phần thưởng vật chất <b>được hứa trước, gắn với việc làm</b> thường làm giảm động lực nội tại, còn lời khen, phản hồi về năng lực thì có thể tăng nó. Kết quả này có tranh luận về mức độ, nhưng hướng chung khá vững.</li>
<li><b>Người chơi khác nhau ở động lực.</b> Mô hình Bartle (1996) chia 4 kiểu người chơi, nhưng được xây từ game nhập vai dạng chữ và không phải nghiên cứu đo lường. Mô hình của Quantic Foundry (Nick Yee) dựa trên khảo sát rất nhiều người chơi, gồm 12 động lực trong 6 nhóm: <i>Hành động</i> (phá huỷ, kích thích), <i>Xã hội</i> (cạnh tranh, cộng đồng), <i>Làm chủ</i> (thử thách, chiến lược), <i>Thành tích</i> (hoàn thành, sức mạnh), <i>Đắm chìm</i> (hoá thân, cốt truyện), <i>Sáng tạo</i> (thiết kế, khám phá). Một người thường mạnh ở vài động lực, không phải một “kiểu” duy nhất.</li>
</ul>

<h3>Áp dụng vào thiết kế</h3>
<ol>
<li><b>Hỏi mỗi tính năng: nuôi nhu cầu nào?</b> Không nuôi Năng lực, Tự chủ hay Gắn kết thì nó là ứng viên cắt.</li>
<li><b>Chọn 1–2 động lực chính, 1–2 phụ.</b> Một game chạm vào tất cả 12 động lực thường không chạm sâu vào cái nào.</li>
<li><b>Thưởng thông tin, không thưởng hối lộ.</b> Phần thưởng nói “bạn đã giỏi lên” (mở khoá thử thách mới, phản hồi về kỹ năng) hỗ trợ Năng lực. Phần thưởng nói “làm việc này để được trả công” đẩy người chơi sang động lực ngoại tại.</li>
<li><b>Đừng gắn thưởng ngoại tại vào thứ đã vui sẵn.</b> Nếu người chơi đã thích xây, đừng biến việc xây thành nhiệm vụ có lương.</li>
<li><b>Tự chủ là lựa chọn có ý nghĩa, không phải nhiều lựa chọn.</b> Ba đường đi dẫn tới cùng một kết quả không tạo cảm giác tự chủ.</li>
</ol>

<div class="case"><b>Case study: Minecraft</b><p>Chế độ sáng tạo gần như không có phần thưởng ngoại tại: không điểm, không nhiệm vụ. Người chơi vẫn xây hàng trăm giờ vì việc xây tự nó thoả mãn Tự chủ (xây gì cũng được), Năng lực (công trình ngày càng phức tạp) và Gắn kết (chia sẻ, xây chung). Theo mô hình Quantic Foundry, đây là game kéo mạnh nhóm Sáng tạo.</p></div>

<div class="case"><b>Case study: hệ thống thành tựu</b><p>Thành tựu kiểu “hạ 1.000 kẻ địch bằng dao” có thể làm người chơi giỏi đổi cách chơi (Năng lực, Thử thách). Nhưng thành tựu kiểu “đăng nhập 30 ngày” hoặc “nhặt 500 bông hoa” thường biến game thành danh sách việc phải làm. Cùng một công cụ, tác dụng tâm lý ngược nhau tuỳ cách gắn với hành động.</p></div>

<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Càng nhiều phần thưởng càng giữ chân.”</b> Phần thưởng ngoại tại giữ chân ngắn hạn nhưng có thể làm hỏng niềm vui gốc, nên khi thưởng dừng, người chơi cũng dừng.</li>
<li><b>“Người chơi này là Killer, người kia là Explorer.”</b> Mỗi người có nhiều động lực với mức độ khác nhau. Gán nhãn một kiểu dễ dẫn tới thiết kế cho người chơi tưởng tượng.</li>
<li><b>“Tự chủ nghĩa là thế giới mở.”</b> Một game tuyến tính vẫn cho tự chủ qua lựa chọn build, cách giải, cách chơi.</li>
</ul>

<h3>Mặt tối</h3>
<p>Hiểu động lực giúp làm game tốt hơn, nhưng cũng có thể dùng để ép người chơi: nhiệm vụ ngày tạo cảm giác bổn phận, mất chuỗi đăng nhập khiến người ta chơi vì sợ mất chứ không vì vui. Một câu hỏi kiểm tra: nếu bỏ hết phần thưởng, người chơi còn muốn làm việc này không?</p>`,
    takeaways: ["Ba nhu cầu gốc: Năng lực, Tự chủ, Gắn kết", "Phần thưởng hứa trước, gắn với việc đã vui sẵn có thể làm hỏng niềm vui", "Chọn 1–2 động lực chính; mỗi người chơi có nhiều động lực, không chỉ một “kiểu”"],
    exercise: "Chọn một game bạn thích. Liệt kê 4 tính năng và ghi mỗi tính năng nuôi nhu cầu SDT nào, động lực Quantic Foundry nào, và phần thưởng của nó là thông tin hay hối lộ.",
    quiz: [
      { q: "Ba nhu cầu gốc trong thuyết Tự quyết (SDT) là?", o: ["Năng lực, Tự chủ, Gắn kết", "Tiền, Điểm, Huy hiệu", "Khám phá, Phá huỷ, Cạnh tranh", "Nhìn, Nghe, Chạm"], a: 0, e: "Khung SDT của Deci & Ryan, được nghiên cứu nhiều trong game." },
      { q: "Người chơi vốn thích xây, sau khi có nhiệm vụ “xây 20 khối, nhận 50 vàng” thì xây ít đi khi không còn nhiệm vụ. Hiện tượng gì?", o: ["Flow", "Phần thưởng làm hỏng niềm vui (overjustification)", "Hiệu ứng IKEA", "Né mất mát"], a: 1, e: "Phần thưởng ngoại tại đẩy việc vốn vui sang thành việc được trả công." },
      { q: "Vì sao không nên dùng Bartle như quy luật?", o: ["Vì nó quá mới", "Vì nó được xây từ game nhập vai dạng chữ, không phải nghiên cứu đo lường, và mỗi người có nhiều động lực", "Vì nó chỉ dùng cho game mobile", "Vì nó đã bị cấm"], a: 1, e: "Dùng như gợi ý; mô hình dựa trên khảo sát lớn như Quantic Foundry chi tiết hơn." }
    ],
    practice: {
      ex: { title: "Phân tích động lực của một game nông trại", html: `<table><tr><th>Tính năng</th><th>Nhu cầu SDT</th><th>Động lực</th><th>Phần thưởng</th></tr><tr><td>Tự sắp xếp nông trại</td><td>Tự chủ</td><td>Sáng tạo (thiết kế)</td><td>Không cần thưởng</td></tr><tr><td>Mở khoá cây mới khi lên cấp</td><td>Năng lực</td><td>Thành tích</td><td>Thông tin (bạn giỏi lên)</td></tr><tr><td>Tặng quà hàng xóm</td><td>Gắn kết</td><td>Cộng đồng</td><td>Thông tin</td></tr><tr><td>Nhiệm vụ ngày “thu 30 cà rốt”</td><td>Không rõ</td><td>Hoàn thành</td><td>Hối lộ (vàng)</td></tr></table><p><b>Nhận xét:</b> nhiệm vụ ngày có nguy cơ biến việc thu hoạch thành việc vặt. Đề xuất: đổi thành “đơn hàng” do một nhân vật đặt, kèm câu chuyện nhỏ (Gắn kết) thay vì chỉ trả vàng.</p>` },
      steps: ["Chọn một game bạn thích", "Liệt kê 4 tính năng chính", "Ghi mỗi tính năng nuôi nhu cầu SDT nào và động lực nào", "Phân loại phần thưởng: thông tin hay hối lộ", "Chọn tính năng có nguy cơ làm hỏng niềm vui và đề xuất sửa"],
      fields: [["Game", "", 1], ["4 tính năng: nhu cầu SDT · động lực · loại phần thưởng", "", 6], ["Tính năng có nguy cơ và đề xuất sửa", "", 4]],
      check: ["Mỗi tính năng gắn với nhu cầu cụ thể, có giải thích", "Phân biệt được phần thưởng thông tin và hối lộ", "Đề xuất sửa giữ được niềm vui gốc"]
    }
  }
];
