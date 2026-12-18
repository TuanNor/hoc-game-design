// Bài thể loại g28: Idle và incremental.
// Gồm bài học, thực hành, bài tập dẫn dắt, đọc thêm và nguồn. Nạp sau data/genres.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  G.genres = G.genres || [];
  if (G.genres.find((l) => l.id === "g28")) return;

  G.genres.push({
    id: "g28", lane: "genre", tier: 3, time: "50 phút",
    title: "Idle và incremental",
    summary: "Con số cứ lớn dần, kể cả khi người chơi tắt máy. Bài này mổ xẻ đường tăng theo cấp số nhân, vòng chơi lại từ đầu để mạnh hơn (prestige), tiền lãi khi vắng mặt, cách viết số khổng lồ, nhịp mở khoá và cân bằng giữa chơi chủ động và để máy tự chạy.",
    goals: [
      "Phân biệt các ngách idle và incremental và vòng lặp riêng của từng ngách",
      "Đặt giá theo cấp số nhân và tính được thời gian hoàn vốn của một lần mua",
      "Thiết kế vòng chơi lại (prestige) có đơn vị thưởng tăng chậm dần",
      "Cân giữa chơi chủ động, để máy tự chạy và tiền lãi khi vắng mặt"
    ],
    body: `
<h3>Bản đồ ngách</h3>
<p><b>Incremental</b> (game tăng dần) là game mà phần thưởng chính là con số tăng lên và những thứ mới mở ra khi con số đủ lớn. <b>Idle</b> (game để máy tự chạy) là nhánh mà con số vẫn tăng khi người chơi không bấm gì. Game mobile siêu nhẹ một chạm đã có ở bài “Game mobile casual”; bài này chỉ nói về nhánh tăng dần.</p>
<table><tr><th>Ngách</th><th>Khác ở đâu</th><th>Game tiêu biểu</th></tr>
<tr><td>Clicker (bấm tăng dần)</td><td>Mở đầu bằng bấm tay, sau đó mua máy để thay tay; có phần thưởng bất chợt cho người đang nhìn</td><td>Cookie Clicker, Clicker Heroes</td></tr>
<tr><td>Idle quản lý</td><td>Nhiều “cơ sở” song song, thuê quản lý để tự chạy, chơi lại để nhân hệ số</td><td>AdVenture Capitalist</td></tr>
<tr><td>Incremental kể chuyện / hé lộ dần</td><td>Giao diện bắt đầu gần như trống, mỗi mốc mở ra luật mới và một phần câu chuyện</td><td>A Dark Room, Universal Paperclips</td></tr>
<tr><td>Incremental nhiều tầng</td><td>Nhiều lớp chơi lại chồng lên nhau, mỗi lớp đổi cả luật chơi</td><td>Antimatter Dimensions, NGU Idle</td></tr>
<tr><td>Idle RPG / tự đánh</td><td>Đội hình tự đánh quái, người chơi lo xếp đội và nâng cấp; thường kèm gacha trên mobile</td><td>AFK Arena, Melvor Idle</td></tr>
<tr><td>Idle ghép với thể loại khác</td><td>Vòng tự chạy gắn vào game có thao tác thật: xây trại, nông trại, tháp canh</td><td>Kittens Game, Idle Slayer</td></tr></table>

<h3>Vòng lặp cốt lõi</h3>
<ol>
<li><b>Kiếm:</b> bấm tay hoặc để máy tự sinh tiền.</li>
<li><b>Mua:</b> mua thêm máy sinh tiền (generator) hoặc nâng cấp nhân hệ số.</li>
<li><b>Chạm tường:</b> giá tăng nhanh hơn thu nhập, mỗi lần mua phải chờ lâu dần.</li>
<li><b>Chơi lại để mạnh hơn</b> (prestige): xoá phần lớn tiến trình, đổi lấy một đơn vị thưởng giữ vĩnh viễn, lượt sau chạy nhanh hơn hẳn.</li>
</ol>
<p>Vòng ngắn (vài giây tới vài phút) là “mua cái tiếp theo”. Vòng dài (vài giờ tới vài ngày) là “chơi lại để đi xa hơn lần trước”. Cảm giác cốt lõi: <b>“lần này mình đi nhanh gấp đôi lần trước”</b>.</p>

<h3>Năm luật làm nên thể loại</h3>
<p><b>1. Giá tăng theo cấp số nhân, thu nhập tăng theo cấp số cộng.</b> Mỗi máy cùng loại sinh tiền như nhau, nhưng máy thứ n đắt hơn máy trước một tỉ lệ cố định. Cookie Clicker dùng hệ số 1,15 cho mỗi toà nhà đã sở hữu. Công thức: giá máy thứ n (đếm từ 0) = giá gốc × hệ số<sup>n</sup>. Với giá gốc 10 và hệ số 1,15: máy thứ 10 giá 10 × 1,15<sup>9</sup> ≈ 35,2; tổng 10 máy đầu ≈ 203. Hệ số càng lớn, tường càng tới sớm. Khoảng 1,07–1,15 là vùng hay gặp.</p>
<p><b>2. Đo bằng thời gian hoàn vốn.</b> Thời gian hoàn vốn = giá ÷ phần thu nhập mua thêm được. Người chơi (và cả người làm) quyết định bằng con số này, không bằng giá. Khi mọi lựa chọn đều hoàn vốn quá lâu (ví dụ trên 10 phút với người đang ngồi nhìn), người chơi đã chạm tường.</p>
<p><b>3. Mốc nhân hệ số phá tường.</b> Sở hữu 25, 50, 100 máy cùng loại thì sản lượng loại đó ×2 hoặc ×3. Mốc biến đường cong trơn thành bậc thang, cho người chơi một đích gần để nhắm.</p>
<p><b>4. Đơn vị chơi lại tăng chậm dần.</b> Thưởng chơi lại thường tính theo căn của tổng tiền cả lượt, nên muốn gấp đôi thưởng phải kiếm gấp 4 (căn bậc hai) hoặc gấp 8 (căn bậc ba) lượt trước. Điều này giữ cho mỗi lượt chơi lại có ý nghĩa mà không làm game vỡ.</p>
<p><b>5. Mỗi lần mở khoá là một luật mới, không chỉ một con số mới.</b> Game hay đổi cách chơi theo tầng: lúc đầu bấm, rồi mua máy, rồi chọn nâng cấp, rồi chơi lại, rồi tầng chơi lại thứ hai.</p>

<h3>Viết số khổng lồ</h3>
<p>Số trong idle vượt rất xa số thường gặp, nên cách viết là một phần thiết kế. Ba kiểu phổ biến:</p>
<ul>
<li><b>Chữ viết tắt:</b> K (nghìn), M (triệu), B (tỉ), T (nghìn tỉ), sau đó aa, ab, ac… Dễ đọc lúc đầu, rối khi lên rất cao.</li>
<li><b>Ký hiệu khoa học:</b> 1,23e15 nghĩa là 1,23 × 10<sup>15</sup>. Gọn, so sánh nhanh, nhưng người mới thấy khô.</li>
<li><b>Cho người chơi chọn:</b> hầu hết game lâu năm có tuỳ chọn đổi kiểu viết.</li>
</ul>
<p>Luật nghề: giữ <b>3 chữ số có nghĩa</b>, cùng một kiểu viết trên mọi màn hình, và khi số quá lớn thì chuyển sang so sánh bằng tốc độ (“+12% mỗi giây”) thay vì số tuyệt đối.</p>

<h3>Chủ động, để máy chạy và vắng mặt</h3>
<ul>
<li><b>Chủ động:</b> bấm tay, bắt phần thưởng bất chợt (bánh vàng trong Cookie Clicker), dùng kỹ năng có hồi chiêu. Thưởng cho người đang nhìn nhưng không bắt buộc.</li>
<li><b>Để máy chạy:</b> sản lượng chính. Chủ động chỉ nên nhanh hơn khoảng 1,5–3 lần, nếu không người chơi thấy bị ép ngồi bấm.</li>
<li><b>Vắng mặt</b> (offline progress): khi quay lại, game tính tiền cho thời gian vắng, thường bằng một phần tốc độ thường và có trần giờ. Trần giờ tạo lý do quay lại mỗi ngày mà không phạt người bận.</li>
</ul>

<h3>Lỗi hay gặp</h3>
<ul>
<li>Tường đầu tiên đến sau 2 phút: người chơi chưa kịp mê đã thấy chậm.</li>
<li>Thưởng chơi lại quá ít: chơi lại thấy như bị phạt; quá nhiều: lượt sau chạy hết nội dung trong 5 phút.</li>
<li>Chỉ có số to hơn, không có luật mới: sau một giờ mọi thứ giống nhau.</li>
<li>Chủ động mạnh gấp 10 lần để máy chạy: game “idle” mà phải ngồi bấm.</li>
</ul>

<div class="deep">
<h3>Vì sao người chơi mê nhìn con số tăng: góc nhìn tâm lý</h3>
<p><b>Đích càng gần càng chạy nhanh.</b> Hiệu ứng tiến gần đích (goal-gradient): người ta cố hơn khi đích đã gần. Kivetz và cộng sự (2006) thấy khách dùng thẻ tích điểm cà phê mua dày hơn khi sắp đủ thẻ. Thanh tiến độ tới mốc 25 máy hay tới lần mua tiếp theo luôn có một đích gần như vậy.</p>
<p><b>Bắt đầu với chút tiến độ sẵn.</b> Nunes và Drèze (2006) thấy thẻ tích điểm tặng sẵn 2 ô được hoàn thành nhiều hơn thẻ không tặng, dù số ô phải tự làm như nhau. Lượt chơi lại bắt đầu với hệ số đã có là một dạng tiến độ tặng sẵn.</p>
<p><b>Việc dở dang.</b> Hiệu ứng Zeigarnik (1927): việc chưa xong được nhớ rõ hơn. Một lần mua còn thiếu vài phút, một mốc sắp tới, khiến người chơi nghĩ tới game cả khi đã tắt máy, và tiền lãi khi vắng mặt biến việc quay lại thành món quà.</p>
<p><b>Thưởng theo lịch.</b> Nghiên cứu về lịch thưởng (Ferster và Skinner, 1957) cho thấy thưởng không đoán trước được giữ hành vi bền nhất. Phần thưởng bất chợt cho người đang nhìn dùng đúng cơ chế đó, nên cần giữ ở mức nhẹ.</p>
<p><b>Tiếc công đã bỏ.</b> Hiệu ứng chi phí chìm (Arkes và Blumer, 1985): đã bỏ công nhiều thì khó dừng. Đây là lý do idle giữ chân tốt, và cũng là lý do người làm phải tự hỏi: người chơi ở lại vì vui hay vì tiếc. Đừng dùng nó để giữ người chơi bằng cảm giác có lỗi.</p>
<div class="case"><b>Mổ xẻ: Cookie Clicker (Orteil, 2013)</b><p>Bắt đầu bằng một cái bánh để bấm. Vài chục bánh đầu mua được con trỏ tự bấm, rồi bà cụ nướng bánh, rồi nông trại, nhà máy… mỗi toà nhà sau đắt hơn và sinh nhiều hơn hẳn toà trước, còn giá từng loại tăng 15% mỗi lần mua. Bánh vàng hiện ngẫu nhiên vài phút một lần, bấm vào được thưởng lớn: phần chơi chủ động cho người đang nhìn. Khi tổng bánh đủ lớn, người chơi “thăng thiên” (ascend): mất bánh và toà nhà, nhận cấp uy tín tính theo căn bậc ba của tổng bánh đã nướng, mỗi cấp tăng sản lượng vĩnh viễn và mở nâng cấp mới. Văn bản tin tức chạy ngang màn hình đổi giọng theo tiến trình, kể dần một câu chuyện lạ. <b>Bài học nghề:</b> cấp số nhân cho tường, mốc cho đích gần, chơi lại cho đích xa, và chữ nhỏ trên màn hình cho cá tính.</p></div>
<h3>Đánh đổi</h3>
<ul>
<li><b>Giữ chân và tôn trọng thời gian:</b> trần giờ vắng mặt ngắn kéo người chơi quay lại nhiều hơn nhưng dễ thành việc nhà. Trần 8–12 giờ cho phép “ngủ dậy nhận tiền”.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: dựng đường cong của một idle</h3>
<ol>
<li><b>Chốt cảm giác và chủ đề</b> trong một câu, và kế hoạch tầng luật: tầng 1 làm gì, tầng 2 mở ra gì.</li>
<li><b>Lập bảng tính trước khi làm hình:</b> mỗi máy có giá gốc, hệ số giá, sản lượng; cột thời gian hoàn vốn.</li>
<li><b>Mô phỏng một người chơi tham lam</b> (luôn mua thứ hoàn vốn nhanh nhất) theo từng giây trong bảng tính hoặc đoạn mã nhỏ, ghi thời điểm mỗi lần mở khoá.</li>
<li><b>Vẽ nhịp mở khoá:</b> 5 phút đầu cứ khoảng 30 giây có một thứ mới; giờ đầu khoảng 2–5 phút; sau đó mốc lớn 15–30 phút.</li>
<li><b>Đặt lần chơi lại đầu tiên</b> vào lúc tường bắt đầu nặng (thường 1–3 giờ chơi), và kiểm tra lượt 2 tới cùng điểm nhanh gấp mấy lần.</li>
<li><b>Thử với người thật:</b> ghi chỗ họ ngừng chơi lâu nhất, chỗ họ hỏi “giờ làm gì”, và lúc họ tự bấm chơi lại.</li>
</ol>
<h3>Ví dụ làm mẫu: “Lò Gốm Bến Sông” (game giả định)</h3>
<p>Người chơi dựng một làng gốm. Tiền là <b>bát</b>; máy đầu tiên là <b>bàn xoay</b>: giá gốc 10 bát, hệ số giá 1,15, mỗi bàn sinh 1 bát mỗi giây.</p>
<table><tr><th>Mua bàn thứ</th><th>Giá (bát)</th><th>Thu nhập thêm</th><th>Hoàn vốn</th></tr>
<tr><td>1</td><td>10</td><td>+1/giây</td><td>10 giây</td></tr>
<tr><td>10</td><td>≈ 35,2</td><td>+1/giây</td><td>≈ 35 giây</td></tr>
<tr><td>25</td><td>≈ 286</td><td>+1/giây</td><td>≈ 4,8 phút</td></tr></table>
<p>Bàn thứ 25 giá 10 × 1,15<sup>24</sup> ≈ 286. Mốc 25 bàn nhân đôi sản lượng bàn xoay, nên đúng lúc hoàn vốn chạm gần 5 phút, mốc kéo nó xuống một nửa. Máy thứ hai (<b>lò nung</b>, giá gốc 300, sinh 8 bát mỗi giây) mở ra ở cùng khoảng đó để luôn có một lựa chọn hoàn vốn dưới 1 phút.</p>
<p><b>Chơi lại:</b> đốt làng để nhận <b>men quý</b> = phần nguyên của √(tổng bát cả lượt ÷ 1.000.000); mỗi men quý +2% sản lượng mãi mãi. Lượt đầu kiếm 100 triệu bát → √100 = 10 men → +20%. Muốn 20 men phải kiếm 400 triệu, gấp 4 lần. <b>Vắng mặt:</b> tính 50% tốc độ, trần 8 giờ. Đang sinh 1.000 bát mỗi giây, vắng 8 giờ (28.800 giây) nhận 28.800 × 1.000 × 0,5 = 14,4 triệu bát. <b>Chủ động:</b> cá chép vàng bơi qua khoảng 3 phút một lần, bấm được 60 giây sản lượng.</p>
<h3>Câu hỏi hay gặp trong buổi duyệt thiết kế</h3>
<ul>
<li>Phút thứ mấy người chơi chạm tường đầu tiên, và thứ gì phá nó?</li>
<li>Lượt chơi lại thứ hai tới cùng điểm nhanh gấp mấy lần lượt đầu?</li>
<li>Người chỉ mở game 2 lần mỗi ngày có tụt quá xa người ngồi cả ngày không?</li>
<li>Sau tầng chơi lại đầu tiên, luật mới nào xuất hiện?</li>
</ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Bảng tính có giá gốc, hệ số giá, sản lượng và cột hoàn vốn cho mọi máy</li><li>Luôn có ít nhất một lựa chọn hoàn vốn dưới khoảng 1 phút trong giờ đầu</li><li>Mốc nhân hệ số đặt đúng chỗ hoàn vốn bắt đầu dài</li><li>Thưởng chơi lại tăng chậm dần (căn bậc hai hoặc ba)</li><li>Chủ động nhanh hơn để máy chạy không quá khoảng 3 lần</li><li>Vắng mặt có tỉ lệ và trần giờ rõ ràng, hiện bảng tổng kết khi quay lại</li><li>Một kiểu viết số thống nhất, 3 chữ số có nghĩa, có tuỳ chọn đổi</li></ul>
</div>`,
    takeaways: [
      "Giá tăng theo cấp số nhân, thu nhập theo cấp số cộng: đó là cái tường, và thời gian hoàn vốn là thước đo",
      "Mốc nhân hệ số cho đích gần, chơi lại (prestige) cho đích xa; thưởng chơi lại phải tăng chậm dần",
      "Mỗi tầng mở ra một luật mới, không chỉ một con số lớn hơn",
      "Chủ động chỉ nhanh hơn vừa phải; vắng mặt có tỉ lệ và trần giờ để tôn trọng thời gian người chơi"
    ],
    exercise: "Thiết kế giờ chơi đầu của một idle: chủ đề, 3 máy (giá gốc, hệ số giá, sản lượng), bảng hoàn vốn ở lần mua thứ 1, 10, 25, mốc nhân hệ số, công thức thưởng chơi lại và luật vắng mặt.",
    quiz: [
      { q: "Máy giá gốc 20, hệ số giá 1,1. Giá máy thứ 3 (đếm từ 0 là n = 2) là bao nhiêu?", o: ["22 tiền", "24,2 tiền", "26,6 tiền", "60 tiền"], a: 1, e: "20 × 1,1² = 20 × 1,21 = 24,2." },
      { q: "Vì sao người làm idle đo bằng thời gian hoàn vốn chứ không bằng giá?", o: ["Vì giá luôn nhỏ hơn thu nhập của người chơi", "Vì nó cho biết mua gì đáng và tường ở đâu", "Vì người chơi không bao giờ nhìn thấy giá", "Vì thời gian hoàn vốn không đổi suốt cả game"], a: 1, e: "Hoàn vốn = giá ÷ thu nhập thêm. Khi mọi lựa chọn hoàn vốn quá lâu, người chơi đã chạm tường." },
      { q: "Thưởng chơi lại tính theo căn bậc hai của tổng tiền. Muốn gấp đôi thưởng cần kiếm gấp mấy lần?", o: ["Gấp 2 lần", "Gấp 8 lần", "Gấp 4 lần", "Gấp 16 lần"], a: 2, e: "√(4x) = 2√x, nên phải kiếm gấp 4 lần tổng tiền lượt trước." },
      { q: "Chơi chủ động nhanh gấp 10 lần để máy chạy gây ra vấn đề gì?", o: ["Người chơi thấy bị ép ngồi bấm liên tục", "Người chơi mua máy mới nhanh hơn dự kiến", "Tiền lãi khi vắng mặt trở nên quá lớn", "Lần chơi lại đầu tiên đến muộn hơn hẳn"], a: 0, e: "Game idle mà phải ngồi bấm mới tiến được thì mất ý nghĩa; chủ động nên nhanh hơn khoảng 1,5–3 lần." },
      { q: "Theo hiệu ứng tiến gần đích (goal-gradient), vì sao mốc 25 máy giữ chân người chơi?", o: ["Vì mốc làm giá các máy giảm xuống", "Vì người chơi được thưởng tiền mặt", "Vì mốc xoá bớt các máy cũ đi", "Vì đích gần làm người ta cố hơn"], a: 3, e: "Người ta cố hơn khi đích đã gần; mốc tạo một đích gần nhìn thấy được." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.g28 = {
    ex: { title: "Giờ chơi đầu của “Lò Gốm Bến Sông” trên một trang", html: `
<p><b>Chủ đề:</b> dựng làng gốm ven sông. <b>Tầng luật:</b> bấm nặn bát → mua bàn xoay → mở lò nung, lò men → đốt làng để nhận men quý.</p>
<ul><li>Bàn xoay: giá gốc 10, hệ số 1,15, +1 bát mỗi giây; mốc 25/50/100 bàn: ×2</li>
<li>Lò nung: giá gốc 300, hệ số 1,15, +8 bát mỗi giây</li>
<li>Lò men: giá gốc 6.000, hệ số 1,15, +60 bát mỗi giây</li></ul>
<p><b>Hoàn vốn bàn xoay:</b> lần 1: 10 giây · lần 10: ≈ 35 giây · lần 25: ≈ 4,8 phút (mốc ×2 kéo xuống còn ≈ 2,4 phút).</p>
<p><b>Chơi lại:</b> men quý = phần nguyên √(tổng bát ÷ 1.000.000), mỗi men +2%. <b>Vắng mặt:</b> 50% tốc độ, trần 8 giờ. <b>Chủ động:</b> cá chép vàng 3 phút một lần, thưởng 60 giây sản lượng.</p>` },
    steps: [
      "Viết chủ đề và các tầng luật sẽ mở ra trong giờ đầu",
      "Đặt 3 máy với giá gốc, hệ số giá và sản lượng",
      "Tính hoàn vốn ở lần mua thứ 1, 10, 25 và đặt mốc nhân hệ số",
      "Viết công thức thưởng chơi lại và tính thử một lượt",
      "Viết luật vắng mặt và phần thưởng cho người chơi chủ động"
    ],
    fields: [
      ["Chủ đề và các tầng luật", "Ví dụ: làng gốm; bấm → bàn xoay → lò nung → đốt làng lấy men quý", 3],
      ["3 máy (giá gốc · hệ số giá · sản lượng) và mốc", "Ví dụ: bàn xoay · 10 · 1,15 · 1/giây; mốc 25 bàn ×2", 4],
      ["Bảng hoàn vốn lần mua 1, 10, 25", "Ví dụ: 10 giây · 35 giây · 4,8 phút", 3],
      ["Chơi lại, vắng mặt, chủ động", "Công thức thưởng chơi lại, tỉ lệ và trần giờ vắng mặt, thưởng cho người đang nhìn", 4]
    ],
    check: [
      "Mỗi máy có giá gốc, hệ số giá và sản lượng",
      "Có cột hoàn vốn và mốc đặt đúng chỗ hoàn vốn bắt đầu dài",
      "Thưởng chơi lại tăng chậm dần",
      "Vắng mặt có tỉ lệ và trần giờ",
      "Chủ động nhanh hơn không quá khoảng 3 lần"
    ]
  };

  G.guided = G.guided || {};
  G.guided.g28 = {
    ctx: "Bản nháp một idle: máy đầu tiên giá gốc 10, hệ số giá 1,5, mỗi máy sinh 1 tiền mỗi giây. Ngoài máy này chưa có gì khác trong 20 phút đầu. Bấm tay mỗi lần được 5 tiền, người chơi bấm được khoảng 6 lần mỗi giây. Chơi lại cho thưởng bằng tổng tiền cả lượt chia 1.000, mỗi điểm +1% sản lượng. Khi vắng mặt game không tính tiền gì.",
    qs: [
      { q: "Máy thứ 6 (n = 5) với hệ số 1,5 giá khoảng bao nhiêu?", o: ["Khoảng 15 tiền", "Khoảng 50 tiền", "Khoảng 76 tiền", "Khoảng 114 tiền"], a: 2, e: "10 × 1,5⁵ = 10 × 7,59 ≈ 76. Hoàn vốn đã khoảng 76 giây chỉ sau 6 máy: tường đến quá sớm." },
      { q: "Nên sửa hệ số giá 1,5 thế nào?", o: ["Hạ về khoảng 1,07–1,15", "Tăng lên khoảng 2 cho khó", "Giữ nguyên, thêm quảng cáo", "Bỏ hệ số, giá cố định mãi"], a: 0, e: "1,07–1,15 là vùng hay gặp; giá cố định thì không bao giờ có tường, hệ số quá lớn thì tường đến sau vài phút." },
      { q: "Bấm tay 6 lần × 5 tiền mỗi giây so với một máy 1 tiền mỗi giây thì sao?", o: ["Cân đối, vì bấm tay tốn sức hơn", "Bấm tay quá mạnh, ép ngồi bấm", "Bấm tay quá yếu, không ai bấm", "Không liên quan tới cân bằng"], a: 1, e: "30 tiền mỗi giây bằng 30 máy. Người chơi sẽ thấy phải bấm mới tiến; nên để máy chạy là sản lượng chính." },
      { q: "20 phút đầu chỉ có một loại máy là vấn đề gì?", o: ["Người chơi mua máy quá nhanh", "Game hết nội dung quá sớm", "Bảng tính trở nên quá phức tạp", "Không có điều mới để mong chờ"], a: 3, e: "5 phút đầu nên có thứ mới khoảng 30 giây một lần. Một loại máy suốt 20 phút là không có đích gần nào." },
      { q: "Thưởng chơi lại = tổng tiền ÷ 1.000 (tăng tuyến tính) có hại gì?", o: ["Lượt sau mạnh vọt, game vỡ nhanh", "Thưởng quá ít, không ai chơi lại", "Người chơi không hiểu công thức", "Không có hại gì, rất cân bằng"], a: 0, e: "Thưởng tuyến tính lớn theo đúng tốc độ tiền tăng theo cấp số nhân; nên dùng căn để thưởng tăng chậm dần." },
      { q: "Không tính tiền khi vắng mặt nên đổi thế nào?", o: ["Tính 100% không giới hạn giờ vắng", "Tính một phần tốc độ, có trần giờ", "Phạt mất tiền nếu vắng quá lâu", "Giữ nguyên để người chơi ở lại lâu"], a: 1, e: "Một phần tốc độ (ví dụ 50%) và trần 8–12 giờ tạo lý do quay lại mà không phạt người bận." }
    ]
  };

  G.references = G.references || {};
  G.references.g28 = {
    play: ["Cookie Clicker (giá tăng 15% mỗi lần mua, bánh vàng, thăng thiên)", "Universal Paperclips (mỗi tầng đổi hẳn luật chơi)", "A Dark Room (giao diện hé lộ dần cùng câu chuyện)", "AdVenture Capitalist (thuê quản lý để tự chạy, chơi lại nhân hệ số)", "Antimatter Dimensions (nhiều tầng chơi lại chồng nhau)", "Melvor Idle (idle RPG, để so sánh)"],
    read: ["The Math of Idle Games (loạt bài 3 phần trên Game Developer) – Anthony Pecorella", "Idle Games: The Mechanics and Monetization of Self-Playing Games (GDC 2015) – Anthony Pecorella", "Game Mechanics: Advanced Game Design – Ernest Adams, Joris Dormans (vòng phản hồi, kinh tế trong game)", "Kênh Game Maker's Toolkit – Mark Brown"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      pecorella15: { t: "Idle Games: The Mechanics and Monetization of Self-Playing Games (GDC 2015)", by: "Anthony Pecorella", y: 2015 },
      pecorellaMath: { t: "The Math of Idle Games (loạt bài, Game Developer)", by: "Anthony Pecorella", y: 2016 },
      arkes85: { t: "The psychology of sunk cost (Organizational Behavior and Human Decision Processes)", by: "Hal Arkes, Catherine Blumer", y: 1985 }
    });
    I.g28 = {
      tags: ["goc", "nganh", "minh-hoa"],
      src: [S.pecorella15, S.pecorellaMath, S.kivetz06, S.nunes, S.zeigarnik, S.ferster, S.arkes85, S.adams].filter(Boolean),
      note: "Giá, hệ số, sản lượng, thưởng chơi lại và thời gian trong bài là số minh hoạ (đã tính lại). Hệ số 1,15 và thưởng theo căn bậc ba là của Cookie Clicker; các khoảng nhịp mở khoá là kinh nghiệm thường gặp, không phải chuẩn."
    };
  }
})();
