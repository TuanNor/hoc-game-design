// Lộ trình chính: hai bài mới về game mobile.
// mb1 (giai đoạn 2): thiết kế cho điện thoại — ngón tay, màn nhỏ, phiên chơi ngắn, qua nhiều thể loại mobile.
// m4 (giai đoạn 4, bắt buộc cho mọi chuyên ngành): mổ xẻ bắt buộc một game mobile — Clash Royale.
// Gồm bài học, thực hành, bài dẫn dắt, gợi ý từng ô, đọc thêm và nguồn. Nạp sau deep-a.js và các file nguồn.
window.GD = window.GD || {};
(function () {
  const G = window.GD;
  const add = (l) => { if (!G.lessons.some((x) => x.id === l.id)) G.lessons.push(l); };

  // ───────────────────────── mb1 ─────────────────────────
  add({
    id: "mb1", tier: 2, time: "50 phút",
    title: "Thiết kế cho điện thoại: ngón tay, màn nhỏ, phiên chơi ngắn",
    summary: "Điện thoại không phải một chiếc PC thu nhỏ. Ngón tay che mất thứ nó chạm vào, không có nút bấm thật, người chơi cầm máy một tay trên xe buýt và có thể bị gọi đi bất cứ lúc nào. Bài này đi qua chạm và vuốt, vùng ngón cái, độ dễ đọc trên màn nhỏ, phiên chơi bị cắt ngang, và xem cùng một vấn đề được giải khác nhau thế nào ở match-3, giải đố, hyper-casual, hybrid-casual, idle, mid-core và game mobile nặng tay.",
    goals: [
      "Chọn đúng kiểu chạm (chạm, vuốt, kéo, giữ) cho từng hành động và đặt nút đủ lớn, đúng vùng ngón cái",
      "Thiết kế cho phiên chơi ngắn và bị cắt ngang: lưu mọi lúc, quay lại đúng chỗ, độ dài màn hợp lý",
      "So sánh cách các thể loại mobile khác nhau giải cùng một bài toán điều khiển và thời gian",
      "Chuyển một ý tưởng Action RPG từ tay cầm hoặc bàn phím sang điện thoại mà không mất phần cốt lõi"
    ],
    body: `
<h3>Điện thoại là một nền tảng khác, không phải màn hình nhỏ hơn</h3>
<p>Lấy game PC, thu nhỏ giao diện và thay phím bằng nút ảo thường cho ra một game khó chơi. Điện thoại khác ở năm điểm, mỗi điểm đổi một quyết định thiết kế:</p>
<ul>
<li><b>Ngón tay vừa là công cụ vừa là vật cản:</b> nó che chỗ nó chạm.</li>
<li><b>Không có phản hồi vật lý.</b> Màn kính phẳng; người chơi không biết đã bấm trúng chưa nếu game không báo bằng hình, tiếng hoặc rung.</li>
<li><b>Cầm máy nhiều kiểu:</b> một tay trên xe buýt, hai tay khi ngồi.</li>
<li><b>Phiên chơi ngắn, hay bị cắt ngang</b> bởi cuộc gọi, tin nhắn, tới bến xe.</li>
<li><b>Người chơi rất rộng, đa số chơi miễn phí</b> và quyết định ở lại hay xoá game trong vài phút đầu.</li>
</ul>

<h3>Ngón tay không phải con trỏ chuột</h3>
<p>Chuột chính xác tới từng điểm ảnh; ngón tay thì to và che tầm nhìn. Đó là vấn đề <b>ngón tay béo</b> (fat finger): mục tiêu càng nhỏ, càng dễ bấm nhầm. Hai nền tảng lớn đưa ra kích thước tối thiểu cho vùng chạm: hướng dẫn của Apple (Human Interface Guidelines) khuyên khoảng <b>44 × 44 điểm</b>, hướng dẫn Material của Google khuyên khoảng <b>48 × 48 dp</b>. Đây là con số cho ứng dụng thường và có thể được cập nhật; trong game người chơi bấm không nhìn, nên coi chúng là mức sàn, nút chính phải to hơn nhiều.</p>
<table><tr><th>Kiểu chạm</th><th>Hợp với</th><th>Ví dụ thật</th><th>Cẩn thận</th></tr>
<tr><td>Chạm (tap)</td><td>Chọn, xác nhận, một hành động đơn</td><td>Flappy Bird: chạm là vỗ cánh, toàn bộ game là một kiểu chạm</td><td>Chạm nhầm khi nút sát nhau</td></tr>
<tr><td>Vuốt (swipe)</td><td>Hướng đi, đổi chỗ, hành động nhanh</td><td>Candy Crush Saga: vuốt để đổi chỗ hai viên kẹo cạnh nhau; Threes!: vuốt để dồn cả bảng</td><td>Vuốt lệch hướng chéo; trùng với cử chỉ của hệ điều hành ở mép màn</td></tr>
<tr><td>Kéo (drag)</td><td>Điều khiển liên tục, ngắm, đặt vật</td><td>Helix Jump: kéo ngang để xoay cột; Fruit Ninja: kéo ngón tay để chém</td><td>Ngón tay che vật đang kéo; cần hiện chỗ thả ra bên cạnh ngón</td></tr>
<tr><td>Giữ (hold)</td><td>Gồng, bắn liên tục, xem thông tin</td><td>Nhiều game giữ để gồng đòn hoặc giữ để xem mô tả vật phẩm</td><td>Người chơi không biết phải giữ bao lâu nếu không có thanh tiến độ</td></tr>
<tr><td>Cần ảo (virtual stick)</td><td>Di chuyển tự do trong game hành động</td><td>Brawl Stars, Liên Quân Mobile: cần di chuyển bên trái, nút kỹ năng bên phải</td><td>Không có cảm giác tâm cần; ngón tay trôi ra khỏi vùng cần</td></tr></table>
<p>Ba quy tắc: <b>một hành động, một cử chỉ rõ ràng</b>; <b>phản hồi ngay</b> bằng hình, tiếng, rung nhẹ (xem bài “Game feel: cảm giác tay và độ 'đã'”); <b>hiện thông tin ra ngoài chỗ ngón tay che</b>, như vòng tầm đánh lớn hơn ngón tay.</p>

<h3>Vùng ngón cái và chơi dọc một tay</h3>
<p>Khi cầm máy một tay, chỉ ngón cái làm việc. Ngón cái quét thành một vùng hình quạt: phần dưới, gần tay cầm, rất dễ với; góc trên phía đối diện rất khó với. Người viết về thiết kế di động Steven Hoober (2013) quan sát người dùng ngoài đời và thấy cầm một tay là cách rất phổ biến; từ đó nhiều designer vẽ “bản đồ vùng ngón cái” trước khi đặt nút.</p>
<table><tr><th>Vùng</th><th>Đặt gì</th><th>Không đặt gì</th></tr>
<tr><td>Dưới giữa (dễ nhất)</td><td>Hành động chơi chính, nút chơi tiếp</td><td>Nút mua hàng hoặc xoá dễ bấm nhầm</td></tr>
<tr><td>Hai bên giữa màn</td><td>Hành động phụ</td><td>Chữ quan trọng (bị ngón tay che)</td></tr>
<tr><td>Trên cùng (khó với)</td><td>Thông tin để đọc: điểm, tiền, máu</td><td>Bất cứ nút nào bấm thường xuyên</td></tr></table>
<p><b>Dọc hay ngang?</b> Game casual như Royal Match, Helix Jump, Subway Surfers chơi dọc, một tay, khi tay kia bám tay vịn xe buýt. Game đấu trường nhiều người (MOBA) hay bắn súng chơi ngang, hai ngón cái. Chọn hướng màn là chọn <b>lúc nào, ở đâu</b> người ta chơi được game của bạn.</p>

<h3>Màn nhỏ: phải đọc được trong một cái liếc</h3>
<p>Trên màn khoảng 6 inch, chữ nhỏ và chi tiết mảnh biến mất. Những điều bài “UX trong game: onboarding và tính dễ đọc” dạy càng quan trọng:</p>
<ul>
<li><b>Hình dáng trước màu sắc:</b> kẻ địch, vật phẩm nhận ra được bằng bóng đen (silhouette).</li>
<li><b>Ít chữ trên màn chơi:</b> dùng biểu tượng, con số lớn.</li>
<li><b>Vùng an toàn.</b> Tai thỏ, camera đục lỗ và thanh cử chỉ ở đáy màn che mất mép; đừng đặt nút hay chỉ số quan trọng ở đó.</li>
</ul>

<h3>Phiên chơi ngắn và bị cắt ngang</h3>
<p>Thiết kế phải trả lời ba câu: <b>một phiên chơi tối thiểu dài bao lâu, bị cắt ngang thì mất gì, quay lại thì bắt đầu từ đâu.</b></p>
<ul>
<li><b>Lưu mọi lúc, tự động.</b> Chuyển sang ứng dụng khác thì game tự tạm dừng và lưu; mở lại về đúng chỗ.</li>
<li><b>Đơn vị chơi ngắn.</b> Một màn match-3, một lượt chạy của Archero, một trận Brawl Stars đều tính bằng phút. Màn dài thì chia thành các đoạn có điểm lưu.</li>
<li><b>Hẹn giờ và năng lượng.</b> Candy Crush Saga lâu nay dùng hệ thống mạng: thua một màn mất một mạng, mạng hồi dần theo thời gian. Clash of Clans bắt chờ xây nhà. Chúng chia việc chơi thành nhiều phiên ngắn, và cũng là chỗ game bán thứ để khỏi chờ.</li>
<li><b>Chơi khi vắng mặt.</b> Game idle như AdVenture Capitalist hay Egg, Inc. vẫn tính tiền khi bạn tắt máy; mở lại là có thứ để tiêu ngay. Phiên chơi lúc này chỉ vài chục giây mà vẫn có tiến bộ.</li>
</ul>

<h3>Cùng một bài toán, mỗi thể loại một lời giải</h3>
<table><tr><th>Thể loại</th><th>Điều khiển</th><th>Một phiên</th><th>Lời giải đáng học</th></tr>
<tr><td>Match-3 (Candy Crush Saga, Royal Match)</td><td>Vuốt đổi chỗ; dọc, một tay</td><td>Một màn vài phút</td><td>Theo lượt: dừng giữa màn không mất gì</td></tr>
<tr><td>Giải đố (Monument Valley, Threes!)</td><td>Chạm để đi, kéo để xoay; vuốt bốn hướng</td><td>Một màn hoặc một ván ngắn</td><td>Luật hiện ra qua cử chỉ, gần như không cần chữ</td></tr>
<tr><td>Hyper-casual (Helix Jump, Flappy Bird)</td><td>Một cử chỉ duy nhất</td><td>Vài chục giây</td><td>Hiểu trong 3 giây, thua là chơi lại ngay</td></tr>
<tr><td>Hybrid-casual (Archero)</td><td>Một ngón: kéo để chạy, đứng yên thì nhân vật tự bắn</td><td>Một lượt vài phút</td><td>Bỏ nút tấn công; quyết định nằm ở di chuyển</td></tr>
<tr><td>Idle (AdVenture Capitalist, Egg, Inc.)</td><td>Chạm để mua, nâng cấp</td><td>Vài chục giây đến vài phút</td><td>Tiến bộ cả khi tắt máy</td></tr>
<tr><td>Mid-core (Brawl Stars, Clash of Clans)</td><td>Hai cần ảo; chạm để tự ngắm hoặc kéo để ngắm tay</td><td>Một trận khoảng 2–3 phút; một lần ghé làng</td><td>Lớp vỏ dễ vào, chiều sâu nằm ở đội hình và chiến thuật</td></tr>
<tr><td>Core mobile (Liên Quân Mobile, Mobile Legends, PUBG Mobile, Call of Duty: Mobile)</td><td>Cần trái, cụm nút phải; kéo nút kỹ năng để ngắm; khoá mục tiêu</td><td>Một trận 10–20 phút hoặc hơn</td><td>Giữ chiều sâu, thêm trợ ngắm và cho tự chỉnh vị trí nút</td></tr></table>
<div class="case"><b>Archero: bỏ nút tấn công</b><p>Archero (Habby) là ví dụ của dòng hybrid-casual: vỏ đơn giản như hyper-casual, tiến trình dài như game nhập vai. Một ngón cái kéo để chạy né đạn; thả tay thì nhân vật đứng lại và tự bắn mục tiêu gần nhất. Hạn chế của điện thoại (khó vừa chạy vừa ngắm) thành câu hỏi chiến thuật: <i>lúc nào an toàn để đứng lại?</i> Mỗi lần lên cấp trong lượt, người chơi chọn một kỹ năng, nên mỗi lượt một khác.</p></div>

<h3>Miễn phí là mặc định</h3>
<p>Phần lớn game điện thoại thành công là miễn phí, kiếm tiền bằng quảng cáo, mua trong game hoặc gói theo mùa. Vì xoá game không mất gì, vài phút đầu phải tới chỗ vui thật nhanh; hẹn giờ và năng lượng thường gắn với cửa hàng. Bài “Live ops, giữ chân và kiếm tiền có trách nhiệm” bàn kỹ phần này; ở đây chỉ nhớ: đừng để kiếm tiền phá điều khiển và nhịp chơi.</p>

<div class="deep">
<h3>Chiều sâu: vì sao chạm và phiên ngắn đổi cả cách nghĩ</h3>
<p><b>Định luật Fitts.</b> Paul Fitts (1954) cho thấy thời gian đưa tay tới một mục tiêu tăng khi mục tiêu xa hơn và nhỏ hơn. Trên điện thoại, “xa” là xa ngón cái: nút nhỏ ở góc trên vừa chậm vừa dễ trượt, nên hành động chính luôn to và nằm dưới.</p>
<p><b>Chi phí quay lại.</b> Mỗi lần bị cắt ngang, người chơi phải nhớ lại mình đang làm gì. Quay lại đúng chỗ và hiện lại mục tiêu hiện tại giảm chi phí đó; game theo lượt và game idle có chi phí gần bằng không.</p>
<p><b>Tự chủ trong điều khiển.</b> Trợ ngắm, tự bắn và tự khoá mục tiêu giúp người mới, nhưng nếu quá mạnh, người chơi giỏi thấy kỹ năng của mình không còn ý nghĩa. Lời giải hay gặp là cho người chơi chọn mức trợ giúp. Call of Duty: Mobile có chế độ đơn giản (tâm ngắm đặt lên địch là súng tự bắn) và chế độ nâng cao (tự bấm bắn); người chơi tự chọn, hợp nhu cầu tự chủ trong thuyết Tự quyết.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Game mobile là game đơn giản.”</b> Vỏ đơn giản không có nghĩa là lõi đơn giản.</li>
<li><b>“Cứ thêm nút ảo cho đủ phím.”</b> Mười hai nút ảo không thay được mười hai phím, vì người chơi không sờ thấy nút. Phải giảm và gộp hành động.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Tự động hoá nhiều hay ít:</b> nhiều thì dễ vào, ít thì giữ được kỹ năng tay. Lối ra: tự động phần ít quan trọng (nhặt đồ, nhắm mục tiêu gần) và giữ tay người chơi ở phần cốt lõi.</li>
<li><b>Phiên ngắn hay trải nghiệm sâu:</b> chia nhỏ quá thì mất cảm giác hành trình; dài quá thì người chơi bị cắt ngang giữa chừng.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: chuyển một ý tưởng sang điện thoại</h3>
<ol>
<li><b>Liệt kê mọi hành động</b> của bản gốc và đánh dấu hành động nào thuộc phần cốt lõi, hành động nào phụ.</li>
<li><b>Gộp, tự động hoá hoặc dời đi</b> các hành động phụ: vào menu, tự kích hoạt, hoặc gộp vào cử chỉ khác.</li>
<li><b>Chọn hướng màn và cách cầm</b>, rồi vẽ bản đồ vùng ngón cái và đặt nút lên đó.</li>
<li><b>Đặt kích thước nút:</b> không dưới mức sàn của nền tảng; nút chính to hơn hẳn.</li>
<li><b>Chia đơn vị chơi</b> theo độ dài phiên mong muốn; đặt điểm lưu và kiểm việc quay lại sau khi bị cắt ngang.</li>
<li><b>Thử trên máy thật nhỏ nhất bạn hỗ trợ</b>, một tay và hai tay; ghi chỗ bấm nhầm, chỗ ngón tay che.</li>
</ol>
<h3>Ví dụ làm mẫu: “Đền Lửa Ngầm” lên điện thoại</h3>
<p>Game giả định: “Đền Lửa Ngầm”, Action RPG nhìn từ trên xuống, bản PC chơi bằng bàn phím và chuột. Một hầm ngục dài khoảng 25 phút, chỉ lưu ở cuối. Bản gốc có 12 hành động.</p>
<table><tr><th>Hành động PC</th><th>Trên điện thoại</th><th>Lý do</th></tr>
<tr><td>Di chuyển (WASD)</td><td>Cần ảo nổi ở nửa trái</td><td>Đặt ngón ở đâu, tâm cần ở đó; không trôi khỏi cần</td></tr>
<tr><td>Đánh thường (chuột trái)</td><td>Nút lớn nhất góc dưới phải, giữ để đánh liên tục</td><td>Hành động nhiều nhất, đặt chỗ dễ với nhất</td></tr>
<tr><td>Né (phím cách)</td><td>Nút cạnh nút đánh</td><td>Cốt lõi của combat, phải bấm được không cần nhìn</td></tr>
<tr><td>3 kỹ năng (Q, E, R)</td><td>3 nút xếp vòng cung quanh nút đánh; chạm là tự nhắm mục tiêu gần, kéo là ngắm tay</td><td>Dễ cho người mới, giữ kỹ năng cho người giỏi</td></tr>
<tr><td>Bình máu (phím 1)</td><td>Một nút nhỏ hơn ở phía trên cụm nút</td><td>Dùng ít, nhưng cần trong trận</td></tr>
<tr><td>Nhặt đồ, mở rương, khoá mục tiêu</td><td>Tự động: đi qua là nhặt; tự khoá kẻ địch gần nhất, chạm vào địch khác để đổi</td><td>Bớt ba nút mà không mất quyết định quan trọng</td></tr>
<tr><td>Túi đồ, bản đồ, kỹ năng bị động</td><td>Vào màn tạm dừng</td><td>Không cần trong lúc đánh</td></tr></table>
<p><b>Kết quả:</b> từ 12 hành động còn 6 nút trên màn (cần, đánh, né, 3 kỹ năng) cộng 1 nút bình máu. <b>Kích thước (minh hoạ):</b> nút đánh 80 điểm, né 64 điểm, kỹ năng 56 điểm, bình máu 48 điểm; nút nhỏ nhất vẫn trên mức sàn 44 điểm.</p>
<p><b>Độ dài phiên.</b> Giả sử (số minh hoạ) cứ mỗi đoạn 5 phút có 10% khả năng người chơi bị cắt ngang. Hầm 25 phút là 5 đoạn: khả năng chơi hết không bị cắt = 0,9<sup>5</sup> ≈ 0,59, tức khoảng 41% người chơi bị cắt giữa chừng và, vì chỉ lưu ở cuối, mất toàn bộ tiến độ. Chia hầm thành 5 phòng, mỗi phòng khoảng 5 phút và tự lưu khi qua phòng: mỗi phòng có 90% chơi xong không bị cắt, và người bị cắt chỉ mất tối đa một phòng. Thêm tự lưu khi chuyển sang ứng dụng khác thì gần như không mất gì.</p>
<p><b>Cảm giác né.</b> Màn cảm ứng có độ trễ và không có phím thật. Bản PC cho cửa sổ né 0,2 giây; bản điện thoại nới thành 0,3 giây và nhớ lệnh bấm sớm trong 0,15 giây (bộ đệm lệnh). Đây là số khởi điểm để playtest.</p>
<h3>Lỗi hay gặp</h3>
<ul><li>Bê nguyên bố cục nút của bản tay cầm lên màn hình</li><li>Nút nhỏ, sát nhau, đặt ở góc trên khó với</li><li>Chữ và chỉ số quan trọng nằm dưới chỗ ngón tay che hoặc trong vùng tai thỏ</li><li>Không lưu khi người chơi chuyển ứng dụng; mở lại phải chơi lại từ đầu màn</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Mỗi hành động có một cử chỉ rõ ràng và phản hồi ngay bằng hình, tiếng hoặc rung</li><li>Nút chính nằm trong vùng ngón cái dễ với và to hơn mức sàn của nền tảng</li><li>Thông tin quan trọng không bị ngón tay hay vùng tai thỏ che</li><li>Có đơn vị chơi ngắn, tự lưu và quay lại đúng chỗ</li><li>Đã thử trên điện thoại nhỏ, cầm một tay, ở nơi có tiếng ồn</li><li>Hệ thống kiếm tiền không phá điều khiển và nhịp chơi</li></ul>
</div>
<p>Bài mổ xẻ bắt buộc về Clash Royale ở giai đoạn 4 tháo rời một game mobile qua đủ năm tầng.</p>`,
    takeaways: [
      "Điện thoại khác PC ở ngón tay che màn, không có phím thật, cách cầm máy và phiên chơi bị cắt ngang",
      "Hành động chính phải to, nằm trong vùng ngón cái và có phản hồi ngay; mức sàn của nền tảng chỉ là mức sàn",
      "Thiết kế cho việc bị cắt ngang: đơn vị chơi ngắn, tự lưu, quay lại đúng chỗ",
      "Mỗi thể loại giải bài toán điều khiển khác nhau: bớt nút, tự động hoá, hoặc cho người chơi chọn mức trợ giúp"
    ],
    exercise: "Chọn một game PC hoặc console bạn thích (hoặc ý tưởng của bạn). Liệt kê mọi hành động, quyết định giữ, gộp, tự động hoá hay dời vào menu cho từng cái, vẽ bố cục nút theo vùng ngón cái kèm kích thước, và chia một phiên chơi dài thành các đơn vị có điểm lưu. Tính khả năng người chơi bị cắt ngang trước và sau khi chia.",
    quiz: [
      { q: "Vì sao trong game điện thoại nên hiện vòng tầm đánh hoặc ô xem trước ra ngoài chỗ ngón tay?", o: ["Vì ngón tay che mất chỗ nó đang chạm vào", "Vì màn cảm ứng không nhận được chạm ở giữa", "Vì hệ điều hành cấm vẽ hình dưới ngón tay", "Vì người chơi chỉ nhìn được mép màn hình"], a: 0, e: "Đây là vấn đề ngón tay che: thứ người chơi cần thấy phải nằm ngoài vùng ngón tay phủ lên." },
      { q: "Mỗi đoạn 5 phút có 10% khả năng bị cắt ngang. Một màn 15 phút chơi xong không bị cắt khoảng bao nhiêu?", o: ["Khoảng 90%", "Khoảng 30%", "Khoảng 27%", "Khoảng 73%"], a: 3, e: "15 phút là 3 đoạn: 0,9 × 0,9 × 0,9 ≈ 0,73. Nghĩa là khoảng 27% người chơi bị cắt giữa chừng." },
      { q: "Archero giải bài toán “khó vừa chạy vừa ngắm trên điện thoại” bằng cách nào?", o: ["Thêm hai cần ảo, một để chạy và một để ngắm", "Đứng yên thì nhân vật tự bắn địch gần nhất", "Cho người chơi xoay máy để ngắm theo hướng", "Bắt người chơi chạm thẳng vào từng kẻ địch"], a: 1, e: "Một ngón kéo để chạy, thả ra thì tự bắn; quyết định chuyển sang câu hỏi lúc nào an toàn để đứng lại." },
      { q: "Mức 44 điểm (Apple) hay 48 dp (Google) cho vùng chạm nên được dùng thế nào trong game?", o: ["Đúng bằng kích thước mọi nút trong game", "Chỉ áp dụng cho nút mua hàng trong cửa hàng", "Làm mức sàn; nút chính nên to hơn nhiều", "Chỉ áp dụng khi game chơi theo chiều ngang"], a: 2, e: "Đó là mức tối thiểu cho ứng dụng thường; trong game người chơi bấm không nhìn nên nút chính cần to hơn." },
      { q: "Một game bắn súng có cả chế độ tự bắn và chế độ tự bấm. Điều đó giải quyết đánh đổi nào?", o: ["Giữa giá bán và chi phí làm game", "Giữa đồ hoạ đẹp và pin điện thoại", "Giữa chơi dọc và chơi ngang màn hình", "Giữa dễ vào và giữ được kỹ năng tay"], a: 3, e: "Người mới được trợ giúp, người giỏi giữ được kỹ năng; người chơi tự chọn mức độ, hợp nhu cầu tự chủ." }
    ]
  });

  // ───────────────────────── m4 ─────────────────────────
  add({
    id: "m4", tier: 4, core: true, time: "60 phút",
    title: "Mổ xẻ bắt buộc 3: game mobile — Clash Royale",
    summary: "Clash Royale (Supercell, 2016) gói một trò chơi chiến thuật thời gian thực vào trận 3 phút, chơi dọc bằng một ngón cái. Bài này dùng năm tầng của bài l06 để tháo nó ra: khoảnh khắc thả thẻ, trận 3 phút và elixir, tháp và hai đường, bộ bài 8 thẻ, cúp và đấu trường, rương, cấp thẻ và gói theo mùa cùng những lần thay đổi, vì sao nó hợp điện thoại, và cái giá của mô hình tiến bộ bằng cấp thẻ.",
    goals: [
      "Mổ xẻ một game mobile qua đủ năm tầng: khoảnh khắc, vòng lặp, hệ thống, meta, kinh doanh",
      "Tính được lượng elixir trong một trận và dự đoán hệ quả khi đổi tốc độ hồi",
      "Giải thích ý “vỏ casual, lõi mid-core” bằng các quyết định thiết kế cụ thể",
      "Đánh giá mô hình tiến bộ bằng cấp thẻ theo cả hiệu quả lẫn cái giá với người chơi"
    ],
    body: `
<h3>Vì sao phải mổ xẻ một game mobile?</h3>
<p>Bài này dùng đủ năm tầng của phương pháp ở bài l06 (<i>Phân tích game như một designer</i>): <b>khoảnh khắc, vòng lặp, hệ thống, meta, kinh doanh</b>, trên một game sinh ra cho điện thoại. Quy trình vẫn là <b>quan sát → giả thuyết → chơi lại để kiểm</b>.</p>
<p>Clash Royale (Supercell, ra toàn cầu đầu năm 2016) đáng mổ xẻ vì nó làm một việc tưởng không thể: đưa chiến thuật thời gian thực, vốn cần chuột và trận dài, vào trận khoảng 3 phút chơi dọc bằng một ngón cái. Nó là ví dụ rõ của <b>vỏ casual, lõi mid-core</b>: nhìn thì dễ, chơi lâu mới thấy sâu. Lưu ý: Supercell đã đổi nhiều hệ thống của game qua các năm; mọi chi tiết về rương, cấp thẻ và gói theo mùa trong bài là <b>tại thời điểm soạn bài</b> và có thể đã khác.</p>

<h3>Bức tranh lớn</h3>
<div class="loop"><span>Mở game</span><span>Đánh một trận khoảng 3 phút</span><span>Nhận cúp và phần thưởng</span><span>Nâng cấp thẻ, chỉnh bộ bài</span><span>Lên đấu trường mới, mở thẻ mới</span><span>Trận tiếp theo</span></div>
<p>Vòng lớn nối với ba vòng nhỏ: <b>vòng kỹ năng</b> (đọc đối thủ, thả thẻ đúng lúc), <b>vòng bộ bài</b> (thử, thua, chỉnh lại) và <b>vòng sưu tầm</b> (thẻ mới, cấp thẻ cao hơn). Mỗi vòng một loại tiến bộ.</p>

<h3>Tầng khoảnh khắc: thả một thẻ bằng một ngón tay</h3>
<p>Dưới màn hình có 4 thẻ trên tay và ô báo thẻ kế tiếp. Kéo một thẻ lên sân, thả ra, quân hoặc phép xuất hiện. Mỗi thẻ tốn <b>elixir</b> (tài nguyên hồi theo thời gian, tối đa 10). Quân tự đi, tự đánh; người chơi không điều khiển quân sau khi thả. Toàn bộ kỹ năng nằm trong ba câu hỏi: <b>thả thẻ gì, thả ở đâu, thả lúc nào.</b></p>
<table><tr><th>Thẻ (ví dụ)</th><th>Elixir</th><th>Vai trò</th><th>Câu hỏi người chơi tự hỏi</th></tr>
<tr><td>Hiệp sĩ (Knight)</td><td>3</td><td>Quân cận chiến khoẻ, rẻ</td><td>Đỡ ở đâu để kéo địch vào tầm tháp?</td></tr>
<tr><td>Người khổng lồ (Giant)</td><td>5</td><td>Quân trâu chỉ đánh công trình</td><td>Còn đủ elixir cho quân yểm trợ không?</td></tr>
<tr><td>Đội quân xương (Skeleton Army)</td><td>3</td><td>Nhiều quân nhỏ</td><td>Đối thủ còn phép lan để dọn không?</td></tr>
<tr><td>Quả cầu lửa (Fireball)</td><td>4</td><td>Phép đánh lan</td><td>Chờ địch dồn cụm hay dùng ngay?</td></tr></table>
<p><b>Điều khiển hợp ngón cái.</b> Thả bằng kéo, hoặc chạm thẻ rồi chạm sân; khi kéo, game hiện bóng mờ và vòng tầm ở chỗ sẽ thả nên ngón tay không che thông tin. Không cần ảo, không nút giữ lâu. Trong trận chỉ gửi được biểu cảm có sẵn, không chat: hợp màn nhỏ và giảm lời lẽ khó chịu giữa người lạ.</p>
<p><b>Giả thuyết:</b> vì quân tự hành động, độ khó tay chuyển thành độ khó đọc và tính thời điểm, nên điện thoại không còn là bất lợi. <b>Cách kiểm:</b> ghi 5 trận thua, đếm trận thua vì bấm nhầm và trận thua vì sai thẻ hoặc sai lúc.</p>

<h3>Tầng vòng lặp: trận 3 phút, elixir và tháp</h3>
<p>Mỗi bên có hai tháp công chúa và một tháp vua ở giữa. Một con sông với hai cây cầu tạo ra <b>hai đường</b>. Phá một tháp được một vương miện; phá tháp vua là thắng ngay với ba vương miện. Tháp vua chỉ bắn khi bị đánh trúng hoặc khi một tháp công chúa bị phá. Phá tháp công chúa thì được thả quân sâu hơn vào sân đối thủ.</p>
<p><b>Nhịp trận theo thông số lâu nay:</b> mỗi bên bắt đầu với 5 elixir. Hai phút đầu, elixir hồi 1 điểm mỗi 2,8 giây. Phút cuối là “elixir nhân đôi”: 1 điểm mỗi 1,4 giây. Nếu hết giờ mà hoà số vương miện, trận vào hiệp phụ: ai phá tháp trước thắng.</p>
<table><tr><th>Giai đoạn</th><th>Thời gian</th><th>Elixir nhận được</th></tr>
<tr><td>Ban đầu</td><td>—</td><td>5</td></tr>
<tr><td>Bình thường</td><td>120 giây ÷ 2,8</td><td>≈ 42,9</td></tr>
<tr><td>Nhân đôi</td><td>60 giây ÷ 1,4</td><td>≈ 42,9</td></tr>
<tr><td>Tổng giờ chính</td><td>3 phút</td><td>≈ 90,7</td></tr></table>
<p>Với bộ bài trung bình khoảng 3,5 elixir mỗi thẻ, mỗi người thả khoảng 90,7 ÷ 3,5 ≈ 26 thẻ trong giờ chính, tức chừng một thẻ mỗi 7 giây. Phút nhân đôi dồn nửa số elixir vào một phần ba thời gian: trận <b>tự leo thang</b> về cuối.</p>
<p><b>Trao đổi elixir.</b> Dùng 2 elixir chặn một đòn tốn 4 là lời 2. Đây là ngôn ngữ chung của mọi quyết định: không ai đọc bảng, nhưng ai cũng cảm thấy mình lời hay lỗ. Elixir còn bị <b>tràn</b>: đứng ở 10 mà không thả thẻ thì mỗi 2,8 giây mất một điểm, nên người chơi không thể ngồi chờ.</p>

<h3>Tầng hệ thống: bộ bài 8 thẻ</h3>
<p>Mỗi người mang 8 thẻ, 4 thẻ trên tay; thẻ vừa thả xuống cuối hàng. Bộ chỉ 8 thẻ nên mỗi thẻ quay lại nhiều lần và đối thủ có thể <b>đếm bài</b>: “nó vừa dùng quả cầu lửa, vài lượt nữa mới có lại”.</p>
<ul>
<li><b>Vai trò:</b> thẻ thắng trận (đánh thẳng vào tháp), phòng thủ, phép, yểm trợ. Bộ thiếu vai trò thua có hệ thống trước một kiểu bộ khác.</li>
<li><b>Elixir trung bình của bộ</b> hiện khi xây bộ: bộ rẻ quay vòng nhanh, bộ đắt mạnh nhưng chậm.</li>
<li><b>Khắc chế:</b> quân nhỏ đông bị phép lan khắc; không thẻ nào thắng mọi thứ.</li>
</ul>
<table><tr><th>Vỏ casual (dễ vào)</th><th>Lõi mid-core (sâu)</th></tr>
<tr><td>Kéo thẻ thả xuống, quân tự đánh</td><td>Thời điểm, vị trí từng ô, kéo địch đi lệch</td></tr>
<tr><td>Trận 3 phút, chơi dọc một tay</td><td>Đếm bài, đếm elixir của đối thủ</td></tr>
<tr><td>Hình ảnh hoạt hình, quân dễ nhận ra</td><td>Rất nhiều cặp khắc chế, đổi theo đợt cân bằng</td></tr>
<tr><td>Thua chỉ mất 3 phút</td><td>Leo hạng cần hàng trăm trận</td></tr></table>

<h3>Tầng meta: cúp, đấu trường và bang hội</h3>
<p>Thắng được cúp, thua mất cúp. Đủ cúp thì lên <b>đấu trường</b> mới, mở thêm thẻ. Ghép trận chủ yếu theo số cúp. Thẻ có <b>cấp</b>, cấp cao thì chỉ số cao hơn: khác lớn với game chiến thuật trên PC, sức mạnh trong trận không chỉ đến từ kỹ năng.</p>
<p><b>Bang hội</b> (clan) thêm vòng xã hội: xin và tặng thẻ cho nhau, đánh giao hữu, sau này có chiến tranh bang hội. Tặng thẻ tạo lý do vào game mỗi ngày vì người khác. Các chế độ xếp hạng theo mùa cũng được thêm và đổi qua các năm.</p>

<h3>Tầng kinh doanh: rương, cấp thẻ và gói theo mùa</h3>
<p><b>Rương hẹn giờ (hệ thống ban đầu).</b> Thắng trận được một rương nếu còn ô trống trong 4 ô. Mỗi lúc chỉ mở một rương; rương bạc khoảng 3 giờ, rương vàng khoảng 8 giờ, rương hiếm lâu hơn. Đá quý (mua bằng tiền thật hoặc kiếm chậm) để mở ngay. Bên trong là thẻ ngẫu nhiên và vàng; nâng cấp thẻ cần đủ thẻ trùng và vàng.</p>
<p><b>Tính nhanh (minh hoạ):</b> chơi 20 phút, thắng 4 trận là đầy ô; thắng thêm không có rương. Nếu chỉ toàn rương bạc 3 giờ và người chơi vào đúng lúc, tối đa 24 ÷ 3 = 8 rương mỗi ngày. Nếu cứ 3 rương bạc có 1 rương vàng, một vòng 4 rương mất 3 × 3 + 8 = 17 giờ, tức khoảng 4 × 24 ÷ 17 ≈ 5,6 rương mỗi ngày. <b>Thời gian chờ, không phải số trận, quyết định tốc độ tiến bộ</b>, và chia việc chơi thành nhiều lần ghé ngắn.</p>
<p><b>Những thay đổi.</b> Supercell đã đổi phần thưởng nhiều lần: thêm gói theo mùa (Pass Royale, khoảng năm 2019), nâng cấp thẻ tối đa, thêm loại thẻ tướng (Champion), và về sau đổi lớn cách rương và phần thưởng hoạt động. Bài không mô tả chi tiết hệ thống hiện tại vì nó còn được điều chỉnh; khi mổ xẻ, hãy xem trong game và ghi ngày xem.</p>

<h3>Vì sao nó hợp điện thoại</h3>
<ul>
<li><b>Trận vừa một lần chờ:</b> khoảng 3 phút, có hạn giờ rõ.</li>
<li><b>Chơi dọc, một ngón:</b> chỉ kéo thả.</li>
<li><b>Không phạt việc dừng:</b> mỗi trận độc lập; rương hẹn giờ thưởng việc quay lại.</li>
<li><b>Dễ đọc trên màn nhỏ:</b> quân to, dáng khác hẳn nhau.</li>
</ul>

<h3>Cái giá phải trả và lời phê phán</h3>
<ul>
<li><b>Trả tiền để tiến nhanh.</b> Cấp thẻ tăng chỉ số, người trả tiền nâng cấp nhanh hơn; ghép theo cúp nên có thể gặp đối thủ cùng cúp nhưng thẻ cao hơn. Cộng đồng gọi đây là “trả tiền để thắng”. Lời bào chữa: kỹ năng vẫn quyết định nhiều trận và số cúp tự cân lại theo thời gian. Cả hai phía đều có phần đúng.</li>
<li><b>Ngẫu nhiên trong rương</b> làm tiến độ của người không trả tiền thất thường.</li>
<li><b>Đợt cân bằng:</b> thẻ đã nâng cấp có thể bị giảm sức mạnh.</li>
<li><b>Mệt khi leo hạng:</b> mất cúp dễ dẫn tới chơi tiếp “để gỡ”.</li>
</ul>

<div class="deep">
<h3>Chiều sâu: tâm lý đằng sau trận 3 phút</h3>
<p><b>Thua rẻ thì dám thử.</b> Trận chỉ 3 phút nên người chơi dám thử bộ bài lạ: thua nhanh, học nhanh.</p>
<p><b>Sợ mất nhiều hơn thích được.</b> Theo Kahneman và Tversky, mất một lượng cảm thấy nặng hơn được cùng lượng đó. Mất cúp khiến người chơi muốn “gỡ lại ngay”; động lực mạnh nhưng cần cẩn trọng (xem bài “Đạo đức khi dùng tâm lý: thuyết phục hay thao túng”).</p>
<p><b>Hẹn giờ thành thói quen.</b> Rương hẹn giờ là một dạng “hẹn gặp”: game hẹn bạn quay lại sau 3 giờ. Nó tạo thói quen ghé ngắn nhiều lần, và cũng là thứ game bán để khỏi chờ. Theo thuyết Tự quyết, trận đấu nuôi năng lực, tự xây bộ bài nuôi tự chủ, bang hội nuôi gắn kết.</p>
<h3>Hiểu lầm hay gặp</h3>
<ul>
<li><b>“Game mobile ngắn thì nông.”</b> Độ sâu nằm ở quyết định (đếm bài, đếm elixir, khắc chế), không ở độ dài.</li>
<li><b>“Cấp thẻ chỉ là cách bán hàng.”</b> Nó còn là đường tiến bộ dài hạn; vấn đề là nó trộn sức mạnh mua được vào trận đối kháng.</li>
</ul>
<h3>Đánh đổi</h3>
<ul>
<li><b>Tiến bộ bằng cấp hay chỉ bằng kỹ năng:</b> có cấp thì luôn có mục tiêu và có thứ để bán; không có cấp thì công bằng hơn nhưng phải kiếm tiền cách khác.</li>
<li><b>Hẹn giờ ngắn hay dài:</b> ngắn thì tiến nhanh, ít lý do trả tiền; dài thì dễ thấy bị ép.</li>
</ul>
</div>

<h3>Mỗi chuyên ngành đọc cùng game khác nhau</h3>
<table><tr><th>Chuyên ngành</th><th>Nhìn vào đâu</th><th>Câu hỏi đặt ra</th></tr>
<tr><td>Combat / gameplay</td><td>Chỉ số, tầm đánh, khắc chế, giá elixir</td><td>Thẻ nào lời elixir trước thẻ nào?</td></tr>
<tr><td>Kinh tế / hệ thống</td><td>Rương, vàng, thẻ trùng, đá quý</td><td>Người không trả tiền nâng một thẻ mất bao lâu? Nghẽn ở vàng hay thẻ?</td></tr>
<tr><td>Level</td><td>Sông, hai cầu, tháp, ô được thả quân</td><td>Nếu có ba đường thì trận đổi ra sao?</td></tr>
<tr><td>UX</td><td>Kéo thả, bóng mờ, ô thẻ kế tiếp, thanh elixir</td><td>Người mới hiểu elixir sau mấy trận?</td></tr>
<tr><td>Narrative</td><td>Thế giới chung với Clash of Clans, tính cách quân qua hoạt hình</td><td>Game kể gì khi gần như không có cốt truyện?</td></tr></table>
<p>Đổi tốc độ hồi elixir (combat) đổi luôn số lần chạm mỗi phút (UX) và giá trị thẻ đắt (kinh tế).</p>

<h3>So sánh ngắn: Marvel Snap</h3>
<p>Marvel Snap (Second Dinner, 2022) cũng là game thẻ bài mobile trận ngắn: theo lượt, thường 6 lượt, hai bên ra bài cùng lúc trên ba địa điểm, bộ bài 12 thẻ. Khác lớn nhất ở tầng kinh doanh: nâng cấp thẻ chủ yếu đổi <b>hình ảnh</b> và tăng cấp bộ sưu tập để mở thẻ mới, không tăng chỉ số. Cùng thẻ thì mạnh như nhau, nên lời chê chuyển từ “trả tiền để thắng” sang “trả tiền để có thẻ sớm hơn”. Theo lượt nên chịu được chậm tay, còn Clash Royale thời gian thực nên căng hơn.</p>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Quy trình: mổ xẻ một game mobile qua năm tầng</h3>
<ol>
<li><b>Chơi tự nhiên 10 trận hoặc 3 ngày</b>, ghi lúc muốn chơi tiếp, lúc muốn xoá game, và bạn đang ở đâu.</li>
<li><b>Khoảnh khắc:</b> một thao tác chính, số chạm, chỗ ngón tay che.</li>
<li><b>Vòng lặp:</b> độ dài một trận, nhịp căng dần.</li>
<li><b>Hệ thống:</b> bảng tài nguyên (nguồn, đích, độ hiếm), vai trò các bộ phận.</li>
<li><b>Meta và kinh doanh:</b> tiến bộ, hẹn giờ, cửa hàng; tốc độ của người không trả tiền; ghi ngày xem.</li>
<li><b>Đặt 3–5 giả thuyết, chơi lại để kiểm, viết một phản thực tế</b> (“nếu đổi X thì sao”) có tính lại số.</li>
</ol>
<h3>Ví dụ làm mẫu: nếu elixir hồi nhanh hơn?</h3>
<p>Phản thực tế (minh hoạ): đổi tốc độ hồi từ 2,8 xuống 2,0 giây mỗi điểm; phút nhân đôi thành 1,0 giây.</p>
<table><tr><th>Chỉ số</th><th>Hiện tại (2,8 giây)</th><th>Phản thực tế (2,0 giây)</th></tr>
<tr><td>Elixir hai phút đầu</td><td>120 ÷ 2,8 ≈ 42,9</td><td>120 ÷ 2,0 = 60</td></tr>
<tr><td>Elixir phút cuối</td><td>60 ÷ 1,4 ≈ 42,9</td><td>60 ÷ 1,0 = 60</td></tr>
<tr><td>Tổng giờ chính (cộng 5 ban đầu)</td><td>≈ 90,7</td><td>125</td></tr>
<tr><td>Số thẻ thả được (3,5 elixir / thẻ)</td><td>≈ 26</td><td>≈ 35,7</td></tr>
<tr><td>Từ 0 đầy 10 elixir</td><td>28 giây</td><td>20 giây</td></tr>
<tr><td>Gom đủ 8 elixir cho một thẻ rất đắt</td><td>22,4 giây</td><td>16 giây</td></tr></table>
<p><b>Đọc kết quả:</b> số thẻ thả tăng khoảng 37%. Dự đoán: sân đông, phòng thủ gần như luôn đủ elixir nên khó trừng phạt sai lầm, trận dễ hoà; thẻ đắt mạnh lên tương đối; số lần chạm mỗi phút tăng, nặng tay hơn trên điện thoại. <b>Cách nhẹ hơn</b> là kéo dài phút nhân đôi: mỗi 30 giây chuyển sang nhân đôi thêm 30 ÷ 1,4 − 30 ÷ 2,8 ≈ 10,7 elixir (tổng ≈ 101,4), chỉ đổi phần cuối trận.</p>
<h3>Lỗi hay gặp</h3>
<ul><li>Chỉ mổ xẻ tầng kinh doanh mà bỏ qua vì sao trận đấu hay</li><li>Mô tả rương, cấp thẻ như không đổi, không ghi ngày xem</li><li>Chê “trả tiền để thắng” mà không chỉ ra cơ chế cụ thể</li><li>Quên hỏi vì sao game hợp điện thoại</li><li>Phản thực tế không tính lại số</li></ul>
<h3>Checklist người làm nghề</h3>
<ul><li>Đủ năm tầng: khoảnh khắc, vòng lặp, hệ thống, meta, kinh doanh</li><li>Có ít nhất một phép tính về tài nguyên hoặc thời gian</li><li>Có phần “vì sao hợp điện thoại”</li><li>Thông tin dễ đổi được ghi “tại thời điểm xem”</li><li>Có cái giá và lời phê phán, kèm lời bào chữa</li><li>Có một phản thực tế tính lại số và so với một game khác</li></ul>
</div>
<p>Đọc thêm trong web: bài “Thiết kế cho điện thoại: ngón tay, màn nhỏ, phiên chơi ngắn” và bài “Live ops, giữ chân và kiếm tiền có trách nhiệm”.</p>`,
    takeaways: [
      "Clash Royale chuyển độ khó tay thành độ khó quyết định: thả gì, ở đâu, lúc nào",
      "Trận 3 phút với phút cuối elixir nhân đôi tự leo thang; elixir là ngôn ngữ chung của mọi quyết định",
      "Vỏ casual, lõi mid-core: thao tác dễ, chiều sâu nằm ở bộ bài 8 thẻ, đếm bài và khắc chế",
      "Cấp thẻ và hẹn giờ cho mục tiêu dài và doanh thu, đổi lại lời chê trả tiền để tiến; hệ thống này đổi nhiều lần nên phải ghi ngày xem"
    ],
    exercise: "Chọn một game mobile mid-core hoặc core bạn đã chơi ít nhất một tuần. Mổ xẻ qua năm tầng, tính tốc độ một tài nguyên chính (elixir, năng lượng, đạn, vàng) trong một trận hoặc một ngày, viết phần “vì sao hợp điện thoại”, nêu hai cái giá, và viết một phản thực tế có tính lại số.",
    quiz: [
      { q: "Elixir hồi 1 điểm mỗi 2,8 giây. Từ 0, bao lâu thì đầy 10 điểm?", o: ["10 giây", "56 giây", "28 giây", "14 giây"], a: 2, e: "10 × 2,8 = 28 giây. 14 giây là tốc độ của phút elixir nhân đôi (10 × 1,4)." },
      { q: "Vì sao Clash Royale chơi được bằng một ngón cái mà vẫn có chiều sâu?", o: ["Quân tự đánh; kỹ năng là thả gì, đâu, lúc nào", "Game tự chọn thẻ cho người chơi trong mọi trận", "Trận đấu theo lượt nên không cần phản xạ nhanh", "Mỗi thẻ chỉ có một cách dùng duy nhất trong trận"], a: 0, e: "Không phải điều khiển quân nên ít thao tác; chiều sâu chuyển sang quyết định, thời điểm và vị trí." },
      { q: "Theo hệ thống rương ban đầu, điều gì giới hạn tốc độ tiến bộ nhiều nhất?", o: ["Số trận thắng trong một phiên chơi", "Số thẻ có trong bộ bài của người chơi", "Số cúp của đối thủ trong mỗi trận", "Thời gian chờ mở rương và 4 ô chứa"], a: 3, e: "Đầy 4 ô thì thắng thêm cũng không có rương; thời gian mở mới là chỗ nghẽn và chia việc chơi thành nhiều lần ghé." },
      { q: "Lời chê “trả tiền để thắng” ở Clash Royale chủ yếu nhắm vào cơ chế nào?", o: ["Biểu cảm phải mua mới dùng được trong trận", "Cấp thẻ tăng chỉ số trong trận đối kháng", "Trận đấu chỉ kéo dài khoảng ba phút", "Bộ bài chỉ được mang tối đa tám thẻ"], a: 1, e: "Cấp thẻ là sức mạnh có thể tăng nhanh bằng tiền, và nó tác động trực tiếp lên kết quả trận." },
      { q: "So với Clash Royale, Marvel Snap khác ở tầng kinh doanh chủ yếu thế nào?", o: ["Không bán bất cứ thứ gì trong game", "Chỉ bán quân lính theo từng trận đấu", "Nâng cấp chỉ đổi hình, không tăng chỉ số", "Bắt người chơi trả tiền trước khi tải game"], a: 2, e: "Ở Marvel Snap, cùng một thẻ thì mạnh như nhau; tiền chủ yếu mua hình ảnh và tốc độ mở thẻ." }
    ]
  });

  // ───────────────────────── Thực hành ─────────────────────────
  G.practice = G.practice || {};
  G.practice.mb1 = {
    ex: { title: "Mẫu: chuyển “Đền Lửa Ngầm” lên điện thoại", html: `
<table><tr><th>Hành động PC</th><th>Quyết định</th><th>Trên điện thoại</th></tr>
<tr><td>Di chuyển</td><td>Giữ</td><td>Cần ảo nổi, nửa trái</td></tr>
<tr><td>Đánh, né, 3 kỹ năng</td><td>Giữ</td><td>Cụm nút góc dưới phải: 80 / 64 / 56 điểm</td></tr>
<tr><td>Bình máu</td><td>Giữ, thu nhỏ</td><td>48 điểm, phía trên cụm nút</td></tr>
<tr><td>Nhặt đồ, mở rương, khoá mục tiêu</td><td>Tự động hoá</td><td>Đi qua là nhặt; tự khoá địch gần</td></tr>
<tr><td>Túi đồ, bản đồ, bị động</td><td>Dời vào menu</td><td>Màn tạm dừng</td></tr></table>
<p><b>Phiên chơi:</b> hầm 25 phút, 10% bị cắt mỗi 5 phút → 0,9<sup>5</sup> ≈ 59% chơi xong. Chia 5 phòng, tự lưu mỗi phòng và khi chuyển ứng dụng → người bị cắt mất tối đa một phòng.</p>` },
    steps: [
      "Chọn một game PC hoặc console, hoặc ý tưởng của bạn, và liệt kê mọi hành động",
      "Với từng hành động, quyết định giữ, gộp, tự động hoá hay dời vào menu, kèm lý do",
      "Chọn hướng màn và cách cầm; vẽ bố cục nút theo vùng ngón cái, ghi kích thước từng nút",
      "Chia một phiên dài thành các đơn vị có điểm lưu; tính khả năng bị cắt ngang trước và sau",
      "So sánh lời giải của bạn với một game mobile thật ở thể loại gần nhất"
    ],
    fields: [["Bảng hành động: giữ · gộp · tự động hoá · dời vào menu", "", 6], ["Hướng màn, cách cầm và bố cục nút kèm kích thước", "", 5], ["Đơn vị chơi, điểm lưu và phép tính bị cắt ngang", "", 4], ["So sánh với một game mobile thật cùng thể loại", "", 4]],
    check: ["Mỗi hành động có quyết định và lý do", "Nút chính nằm trong vùng ngón cái và không nhỏ hơn mức sàn của nền tảng", "Có tính khả năng bị cắt ngang trước và sau khi chia", "Có tự lưu khi chuyển ứng dụng và quay lại đúng chỗ", "So sánh với một game mobile thật, nêu một điểm học được"]
  };
  G.practice.m4 = {
    ex: { title: "Mẫu: mổ xẻ năm tầng game giả định “Trận Đồi Gió”", html: `
<p>“Trận Đồi Gió”: game thẻ bài thời gian thực, trận 4 phút, bộ 10 thẻ, năng lượng hồi 1 điểm mỗi 3 giây, tối đa 8.</p>
<table><tr><th>Tầng</th><th>Ghi chép</th></tr>
<tr><td>Khoảnh khắc</td><td>Kéo thẻ thả xuống; 2 lần chạm mỗi thẻ</td></tr>
<tr><td>Vòng lặp</td><td>240 ÷ 3 = 80 năng lượng + 4 ban đầu = 84; thẻ trung bình 4 → 21 thẻ / trận</td></tr>
<tr><td>Hệ thống</td><td>10 thẻ, 4 vai trò; khắc chế theo vòng</td></tr>
<tr><td>Meta</td><td>Cúp và 8 đấu trường</td></tr>
<tr><td>Kinh doanh</td><td>Hộp quà hẹn giờ 4 giờ, 3 ô → tối đa 6 hộp / ngày</td></tr></table>
<p><b>Phản thực tế:</b> hồi 2 giây → 120 + 4 = 124 năng lượng, 31 thẻ, tăng ≈ 48%; dự đoán khó trừng phạt sai lầm hơn.</p>` },
    steps: [
      "Chọn một game mobile mid-core hoặc core đã chơi ít nhất một tuần; ghi ngày bạn xem",
      "Ghi tầng khoảnh khắc và vòng lặp: thao tác chính, số chạm, độ dài trận, nhịp căng dần",
      "Ghi tầng hệ thống và meta: tài nguyên, vai trò, cách tiến bộ dài hạn",
      "Ghi tầng kinh doanh: hẹn giờ, cửa hàng, tốc độ tiến bộ của người không trả tiền",
      "Viết phần vì sao hợp điện thoại, hai cái giá, một phản thực tế có tính lại số và so với một game khác"
    ],
    fields: [["Khoảnh khắc và vòng lặp (thao tác, số chạm, độ dài, nhịp)", "", 5], ["Hệ thống và meta (tài nguyên, vai trò, tiến bộ dài hạn)", "", 5], ["Kinh doanh và vì sao hợp điện thoại (ghi ngày xem)", "", 5], ["Cái giá, phản thực tế có tính số, so với game khác", "", 6]],
    check: ["Đủ năm tầng, mỗi tầng có ít nhất một quan sát cụ thể", "Có ít nhất một phép tính về tài nguyên hoặc thời gian", "Thông tin dễ đổi được ghi ngày xem", "Có hai cái giá kèm lời bào chữa của nhà làm game", "Phản thực tế có tính lại số và có dự đoán hệ quả"]
  };

  // ───────────────────────── Bài dẫn dắt ─────────────────────────
  G.guided = G.guided || {};
  G.guided.mb1 = {
    ctx: "Ví dụ: game giả định “Đền Lửa Ngầm”, Action RPG nhìn từ trên xuống. Bản PC có 12 hành động và hầm ngục 25 phút chỉ lưu ở cuối. Bản điện thoại chơi ngang hai ngón cái: cần ảo nổi bên trái, nút đánh 80 điểm, né 64 điểm, 3 kỹ năng 56 điểm, bình máu 48 điểm. Giả sử mỗi 5 phút có 10% khả năng người chơi bị cắt ngang.",
    qs: [
      { q: "Vì sao dùng cần ảo nổi thay cho cần cố định?", o: ["Đỡ tốn bộ nhớ hơn", "Đặt ngón ở đâu thì tâm cần ở đó, tránh trôi khỏi cần", "Cho đẹp hơn", "Để bỏ được nút né"], a: 1, e: "Người chơi không sờ thấy cần; cần nổi đi theo ngón tay nên ít trượt." },
      { q: "Khả năng chơi hết hầm 25 phút mà không bị cắt là bao nhiêu?", o: ["Khoảng 90%", "Khoảng 50%", "Khoảng 59%", "Khoảng 10%"], a: 2, e: "5 đoạn 5 phút: 0,9^5 ≈ 0,59." },
      { q: "Hành động nào nên tự động hoá trước?", o: ["Né đòn", "Đánh thường", "Dùng kỹ năng", "Nhặt đồ và mở rương"], a: 3, e: "Nhặt đồ ít khi là quyết định quan trọng; né, đánh và kỹ năng là phần cốt lõi của combat." },
      { q: "Nút bình máu 48 điểm có ổn không?", o: ["Ổn: vẫn trên mức sàn 44 điểm và ít dùng", "Không: mọi nút phải 80 điểm", "Không: phải nhỏ hơn 40 điểm", "Ổn chỉ khi chơi dọc"], a: 0, e: "Hành động ít dùng có thể nhỏ hơn, miễn là không dưới mức sàn của nền tảng." },
      { q: "Vì sao nới cửa sổ né từ 0,2 lên 0,3 giây và thêm bộ đệm lệnh?", o: ["Để game dễ thắng hơn hẳn", "Màn cảm ứng có độ trễ và không có phím thật", "Vì điện thoại chạy chậm hơn PC", "Để người chơi né liên tục không cần nhìn"], a: 1, e: "Bù cho độ trễ và việc thiếu phản hồi vật lý; vẫn phải playtest để chỉnh." },
      { q: "Chia hầm thành 5 phòng có tự lưu thì người bị cắt ngang mất tối đa bao nhiêu?", o: ["Toàn bộ hầm", "Không mất gì cả", "Một nửa hầm", "Một phòng, khoảng 5 phút"], a: 3, e: "Tự lưu mỗi phòng nên chỉ mất phòng đang dở; thêm lưu khi chuyển ứng dụng thì gần như không mất gì." }
    ]
  };
  G.guided.m4 = {
    ctx: "Ví dụ: game giả định “Trận Đồi Gió”, game thẻ bài thời gian thực trên điện thoại. Trận 4 phút, bắt đầu với 4 năng lượng, hồi 1 điểm mỗi 3 giây, tối đa 8. Bộ bài 10 thẻ, chi phí trung bình 4. Thắng trận nhận hộp quà nếu còn ô trống; có 3 ô, mỗi hộp mở mất 4 giờ, mỗi lúc chỉ mở một hộp. Thẻ có cấp, cấp cao tăng chỉ số.",
    qs: [
      { q: "Tổng năng lượng mỗi người có trong một trận là bao nhiêu?", o: ["80", "84", "48", "120"], a: 1, e: "240 ÷ 3 = 80, cộng 4 ban đầu = 84." },
      { q: "Mỗi người thả được khoảng bao nhiêu thẻ một trận?", o: ["10 thẻ", "84 thẻ", "21 thẻ", "40 thẻ"], a: 2, e: "84 ÷ 4 = 21 thẻ." },
      { q: "Tối đa bao nhiêu hộp quà mỗi ngày nếu vào đúng lúc?", o: ["6 hộp", "3 hộp", "24 hộp", "12 hộp"], a: 0, e: "24 ÷ 4 = 6. Số trận thắng không đổi con số này." },
      { q: "Đứng ở 8 năng lượng 9 giây mà không thả thẻ thì mất bao nhiêu?", o: ["Không mất gì", "1 điểm", "9 điểm", "3 điểm"], a: 3, e: "Đầy thì không hồi thêm: 9 ÷ 3 = 3 điểm bị tràn." },
      { q: "Lời chê nào dễ gặp nhất với cấp thẻ tăng chỉ số?", o: ["Trả tiền để tiến nhanh và thắng dễ hơn", "Trận quá dài cho điện thoại", "Bộ bài có quá nhiều thẻ", "Không có biểu cảm trong trận"], a: 0, e: "Sức mạnh mua được tác động trực tiếp lên trận đối kháng." },
      { q: "Đổi tốc độ hồi xuống 2 giây. Ai nên được hỏi thêm?", o: ["Chỉ người làm âm thanh", "Không cần ai, chỉ là một con số", "Combat, UX và kinh tế cùng xem", "Chỉ đội marketing"], a: 2, e: "Số thẻ thả tăng đổi cảm giác trận, số lần chạm mỗi phút và giá trị thẻ đắt." }
    ]
  };

  // ───────────────────────── Gợi ý từng ô ─────────────────────────
  G.fieldHelp = G.fieldHelp || {};
  G.fieldHelp.mb1 = [
    ["Hành động nào là cốt lõi, phải giữ trong tay người chơi? Hành động nào có thể tự động hoặc vào menu?", "Giữ: di chuyển, đánh, né, 3 kỹ năng.\nTự động: nhặt đồ, mở rương, khoá mục tiêu.\nMenu: túi đồ, bản đồ."],
    ["Chơi dọc hay ngang, một tay hay hai? Nút chính nằm đâu, to bao nhiêu?", "Ngang, hai ngón cái.\nCần nổi nửa trái; đánh 80, né 64, kỹ năng 56, bình máu 48 điểm, góc dưới phải."],
    ["Một đơn vị chơi dài bao lâu? Bị cắt ngang thì mất gì? Khả năng chơi xong trước và sau khi chia?", "Trước: hầm 25 phút, 0,9^5 ≈ 59% chơi xong, còn lại mất hết.\nSau: 5 phòng 5 phút, tự lưu; mất tối đa một phòng."],
    ["Game mobile thật nào gần nhất? Nó giải bài toán điều khiển thế nào, bạn học được gì?", "Archero: đứng yên thì tự bắn.\nHọc được: bỏ một nút mà biến hạn chế thành câu hỏi chiến thuật."]
  ];
  G.fieldHelp.m4 = [
    ["Thao tác chính là gì, cần mấy lần chạm? Một trận dài bao lâu và căng dần thế nào?", "Kéo thẻ thả xuống, 1–2 chạm.\nTrận 3 phút; phút cuối elixir nhân đôi nên căng dần."],
    ["Tài nguyên nào chảy trong game? Các bộ phận có vai trò gì? Tiến bộ dài hạn đến từ đâu?", "Elixir trong trận; vàng và thẻ ngoài trận.\nVai trò: thắng trận, phòng thủ, phép.\nTiến bộ: cúp, đấu trường, cấp thẻ."],
    ["Game bán gì, hẹn giờ thế nào? Vì sao nó hợp điện thoại? Bạn xem vào ngày nào?", "Rương hẹn giờ, 4 ô, đá quý để mở nhanh (hệ thống ban đầu).\nHợp điện thoại: trận 3 phút, dọc một ngón.\nNgày xem: ghi rõ."],
    ["Hai cái giá là gì và nhà làm game bào chữa ra sao? Đổi một con số thì kết quả mới là gì?", "Cái giá: cấp thẻ làm lệch trận; rương ngẫu nhiên.\nPhản thực tế: hồi 2,0 giây → 125 elixir, ≈ 36 thẻ, tăng ≈ 37%.\nSo với Marvel Snap: nâng cấp chỉ đổi hình ảnh."]
  ];

  // ───────────────────────── Đọc thêm ─────────────────────────
  G.references = G.references || {};
  G.references.mb1 = {
    play: ["Archero (chú ý: một ngón cái, đứng yên thì tự bắn)", "Monument Valley hoặc Threes! (luật hiện ra qua cử chỉ, gần như không có chữ)", "Royal Match hoặc Candy Crush Saga (chơi dọc một tay, dừng giữa màn không mất gì)", "Liên Quân Mobile hoặc Call of Duty: Mobile (xem phần cài đặt điều khiển và các mức trợ ngắm)"],
    read: ["Apple – Human Interface Guidelines (phần bố cục và kích thước vùng chạm)", "Google – Material Design (phần khả năng tiếp cận và kích thước vùng chạm)", "Steven Hoober – How Do Users Really Hold Mobile Devices? (UXmatters, 2013)", "Steve Swink – Game Feel (sách)"]
  };
  G.references.m4 = {
    play: ["Clash Royale (chơi 10 trận, ghi lý do thua; ghi ngày xem cửa hàng và phần thưởng)", "Marvel Snap (so trận theo lượt và cách nâng cấp thẻ)", "Brawl Stars (một game mid-core khác của Supercell, trận ngắn dùng cần ảo)"],
    read: ["Trang chính thức Clash Royale của Supercell (tin cập nhật và thay đổi cân bằng)", "Free-to-Play: Making Money From Games You Give Away – Will Luton", "Kahneman, Tversky – Prospect Theory (1979), về ác cảm mất mát"]
  };

  // ───────────────────────── Nguồn ─────────────────────────
  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      mbHig: { t: "Human Interface Guidelines", by: "Apple", url: "https://developer.apple.com/design/human-interface-guidelines" },
      mbMaterial: { t: "Material Design (hướng dẫn khả năng tiếp cận)", by: "Google", url: "https://m3.material.io" },
      mbHoober: { t: "How Do Users Really Hold Mobile Devices? (UXmatters)", by: "Steven Hoober", y: 2013 },
      mbFitts: { t: "The information capacity of the human motor system in controlling the amplitude of movement (Journal of Experimental Psychology)", by: "Paul M. Fitts", y: 1954 },
      mbClashRoyale: { t: "Clash Royale (game và trang chính thức)", by: "Supercell", y: 2016 },
      mbMarvelSnap: { t: "Marvel Snap (game)", by: "Second Dinner", y: 2022 },
      mbProspect: { t: "Prospect Theory: An Analysis of Decision under Risk (Econometrica)", by: "Daniel Kahneman, Amos Tversky", y: 1979 }
    });
    I.mb1 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.mbHig, S.mbMaterial, S.mbHoober, S.mbFitts, S.swink, S.luton].filter(Boolean),
      note: "Kích thước vùng chạm 44 × 44 điểm (Apple) và 48 × 48 dp (Google) theo hướng dẫn của hai nền tảng tại thời điểm soạn bài, có thể được cập nhật. Cơ chế các game (Archero, Call of Duty: Mobile, Candy Crush Saga…) mô tả ở mức tổng quát; chi tiết có thể đổi qua các bản cập nhật. “Đền Lửa Ngầm” và mọi con số của nó là minh hoạ, đã tính lại: 0,9^5 ≈ 0,59; 0,9^3 ≈ 0,73."
    };
    I.m4 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.mbClashRoyale, S.mbMarvelSnap, S.mbProspect, S.sdtGames, S.luton].filter(Boolean),
      note: "Thông số trận (5 elixir ban đầu, 1 điểm mỗi 2,8 giây, nhân đôi ở phút cuối, tối đa 10, bộ 8 thẻ) theo thông số lâu nay của game; các chế độ đặc biệt có luật khác. Hệ thống rương hẹn giờ (4 ô, rương bạc khoảng 3 giờ, rương vàng khoảng 8 giờ) là hệ thống ban đầu; Supercell đã thay đổi rương, cấp thẻ và phần thưởng nhiều lần, nên phần kinh doanh mô tả tại thời điểm soạn bài và cần kiểm lại trong game. Năm ra mắt Pass Royale ghi là khoảng 2019. Các phép tính elixir, rương và phản thực tế là minh hoạ, đã tính lại: ≈ 90,7 và 125 elixir; ≈ 26 và ≈ 35,7 thẻ; ≈ 5,6 rương mỗi ngày."
    };
  }
})();
