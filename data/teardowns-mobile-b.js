// Khoá "Mổ xẻ game", phần mobile B: Archero (t9), Liên Quân Mobile (t10).
// Mỗi bài: quyết định thiết kế → vì sao hiệu quả → cái giá; điều riêng của mobile; tâm lý bên dưới; cách tự mổ xẻ; bài học mang về game của bạn.
// Chỉ phân tích, không chép nội dung game. Mọi game ví dụ dùng để áp dụng là game giả định. Chi tiết game thật có thể đổi theo phiên bản.
window.GD = window.GD || {};
GD.teardowns = GD.teardowns || [];
(function () {
  const G = window.GD;
  const add = (l) => { if (!G.teardowns.find((x) => x.id === l.id)) G.teardowns.push(l); };

  add({
    id: "t9", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Archero: hành động một ngón tay và vỏ casual bọc lõi roguelite",
    summary: "Archero gói một game hành động roguelite vào đúng một ngón cái trên màn hình dọc: đi thì né, dừng thì bắn. Bài này mổ xẻ 6 quyết định thiết kế (điều khiển, phòng ngắn, chọn 1 trong 3 kỹ năng, năng lượng, trang bị giữa các lượt, quảng cáo), cái giá của từng quyết định, vì sao nó mở đường cho nhiều game bắt chước, và cách mang bài học về game của bạn.",
    goals: [
      "Giải thích vì sao luật “đi thì né, dừng thì bắn” biến một ngón tay thành một quyết định chiến thuật",
      "Phân tích mô hình “vỏ casual, lõi roguelite” (hybrid-casual): phần nào kéo người mới, phần nào giữ người chơi lâu",
      "Tính được nhịp chơi do hệ thống năng lượng tạo ra và đánh giá cái giá của nó",
      "Áp dụng ít nhất 2 quyết định vào một game hành động mobile giả định của bạn, có số liệu"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Archero</b> (Habby, phát hành toàn cầu năm 2019) là game hành động roguelite trên điện thoại, chơi trên màn hình dọc. Người chơi điều khiển một cung thủ đi qua từng phòng nhỏ đầy quái; dọn sạch phòng thì cửa mở sang phòng kế tiếp. Chết là mất lượt đó, nhưng vàng và trang bị nhặt được vẫn mang về để làm nhân vật mạnh lên.</p>
<p>Luật điều khiển chỉ có một: kéo ngón cái để di chuyển, nhấc tay (đứng yên) thì nhân vật tự bắn vào quái gần nhất.</p>
<p class="muted small">Hybrid-casual: cách gọi trong ngành cho những game mobile có phần chơi đơn giản như game siêu nhẹ (hyper-casual: mở ra là hiểu, chơi được ngay) nhưng có thêm hệ thống nâng cấp sâu như game mid-core, để giữ người chơi lâu và kiếm tiền từ cả quảng cáo lẫn mua hàng. Chi tiết của Archero ở bài này đúng theo các phiên bản đã phát hành tính tới lúc viết; game có thể đã đổi.</p>

<h3>Điều riêng của mobile ở game này</h3>
<ul>
<li><b>Chạm và màn hình dọc:</b> cầm điện thoại một tay, chỉ ngón cái hoạt động; không có nút, không có tay cầm.</li>
<li><b>Phiên chơi ngắn:</b> chơi lúc chờ xe, lúc nghỉ trưa; mỗi phòng chỉ vài chục giây.</li>
<li><b>Miễn phí (free-to-play):</b> tải về không mất tiền; tiền đến từ quảng cáo có thưởng và mua trong game.</li>
<li><b>Cửa hàng và cài đặt:</b> người chơi quyết định có giữ game hay không trong vài phút đầu; ảnh và video trên trang cửa hàng phải cho thấy cách chơi ngay lập tức.</li>
<li><b>Vận hành dài (live ops):</b> chương mới, sự kiện, nhân vật mới được thêm liên tục sau khi phát hành.</li>
</ul>

<h3>Sáu quyết định thiết kế chính</h3>
<table><tr><th>#</th><th>Quyết định</th><th>Vì sao hiệu quả</th><th>Cái giá</th></tr>
<tr><td>1</td><td>Đi thì né, dừng thì bắn, chỉ bằng một ngón cái</td><td>Ai cũng hiểu trong vài giây; mỗi lần dừng là một đánh đổi</td><td>Trần kỹ năng thấp hơn game hai tay; ít kiểu chơi khác nhau</td></tr>
<tr><td>2</td><td>Lượt chơi chia thành phòng ngắn, gom thành chương</td><td>Hợp phiên chơi ngắn; mỗi phòng là một mục tiêu nhỏ</td><td>Lặp lại nhanh chán nếu quái và phòng ít đa dạng</td></tr>
<tr><td>3</td><td>Lên cấp trong lượt: chọn 1 trong 3 kỹ năng</td><td>Mỗi lượt một bản dựng; quyết định không cần tay nhanh</td><td>Khó cân bằng; có kỹ năng gần như bắt buộc phải lấy</td></tr>
<tr><td>4</td><td>Năng lượng giới hạn số lượt chơi</td><td>Chia nhịp ngày chơi; tạo chỗ cho quảng cáo và mua hàng</td><td>Chặn người đang hào hứng; dễ bị coi là “đòi tiền”</td></tr>
<tr><td>5</td><td>Trang bị và tài năng nâng cấp giữa các lượt</td><td>Thua vẫn tiến lên; có mục tiêu dài ngày</td><td>Sức mạnh dần lấn kỹ năng; người chơi lâu có thể “cày” thay vì chơi giỏi</td></tr>
<tr><td>6</td><td>Quảng cáo có thưởng đặt vào lúc người chơi muốn thêm cơ hội</td><td>Người chơi tự chọn xem; quảng cáo thành món quà chứ không phải sự ngắt quãng</td><td>Phải cân giữa doanh thu và cảm giác bị ép; dễ lạm dụng</td></tr></table>

<h3>Quyết định 1: đi thì né, dừng thì bắn</h3>
<p><b>Quyết định.</b> Ngón cái kéo ở bất kỳ đâu trên nửa dưới màn hình là một cần điều khiển ảo (virtual joystick). Khi đang di chuyển, nhân vật không bắn. Khi nhấc tay, nhân vật đứng yên và tự bắn vào mục tiêu gần nhất. Không có nút tấn công, không có nút né.</p>
<p><b>Vì sao hiệu quả.</b> Một tay cầm máy thì chỉ có một ngón cái rảnh; game hành động thường cần ít nhất hai việc cùng lúc (di chuyển và tấn công). Archero tách hai việc đó theo thời gian thay vì theo ngón tay: mỗi khoảnh khắc người chơi chỉ trả lời một câu hỏi “né hay bắn?”. Câu hỏi đơn giản, nhưng trả lời đúng thời điểm là kỹ năng thật: dừng khi đạn quái vừa bay qua, chạy khi quái lấy đà. Tự nhắm vào quái gần nhất bỏ đi việc ngắm, vốn rất khó trên màn hình cảm ứng.</p>
<p><b>Cái giá.</b> Trần kỹ năng (mức giỏi tối đa người chơi có thể đạt) thấp hơn một game hai tay. Tự nhắm cũng có lúc sai ý người chơi (muốn bắn con nguy hiểm nhưng nhân vật bắn con gần). Ít cách chơi khác nhau giữa người mới và người giỏi, nên game phải dựa vào bản dựng và trang bị để tạo chiều sâu.</p>

<h3>Quyết định 2: phòng ngắn, gom thành chương</h3>
<p><b>Quyết định.</b> Mỗi lượt là một chương gồm nhiều phòng; mỗi phòng nhỏ vừa một màn hình, dọn trong khoảng vài chục giây. Xen giữa là phòng trùm và những phòng không có quái mà có quà.</p>
<p><b>Vì sao hiệu quả.</b> Trên điện thoại, người chơi có thể bị ngắt bất cứ lúc nào (tin nhắn, cuộc gọi, tới trạm xe). Phòng ngắn nghĩa là mỗi vài chục giây lại có một điểm “xong việc”, một cảm giác hoàn thành nhỏ. Thanh tiến độ của chương cho thấy mình đã đi được bao xa, nên người chơi muốn “thêm một phòng nữa”.</p>
<p><b>Cái giá.</b> Phòng nhỏ giới hạn kiểu quái và kiểu bố trí; nếu nội dung không đủ đa dạng, người chơi thấy lặp lại sau vài chương. Một chương trọn vẹn vẫn dài hơn một phiên chờ xe, nên game phải xử lý việc thoát giữa chừng.</p>

<h3>Quyết định 3: chọn 1 trong 3 kỹ năng mỗi lần lên cấp</h3>
<p><b>Quyết định.</b> Giết quái cho kinh nghiệm; mỗi lần lên cấp trong lượt, trận đấu dừng lại và người chơi chọn 1 trong 3 kỹ năng ngẫu nhiên (ví dụ thêm một mũi tên bắn thẳng, mũi tên nảy giữa các quái, bắn thêm về phía sau). Ngoài ra, ở một số phòng đặc biệt, game đưa ra những lời đề nghị đổi chác (lấy kỹ năng bằng cách hy sinh một phần máu tối đa). Hết lượt, mọi kỹ năng mất.</p>
<p><b>Vì sao hiệu quả.</b> Phần khó nhất trên điện thoại là thao tác nhanh và chính xác; phần dễ nhất là chạm chọn một thứ khi game đã dừng. Archero đặt chiều sâu vào chỗ dễ thao tác: quyết định chiến thuật diễn ra khi game dừng, không đòi tay nhanh. Kỹ năng cộng dồn tạo ra những bản dựng rất mạnh, cho cảm giác “mình phá đảo” ngay trong một lượt.</p>
<p><b>Cái giá.</b> Có những kỹ năng mạnh tới mức người chơi luôn lấy nếu gặp, làm các lựa chọn khác thành vô nghĩa. Ngẫu nhiên có thể cho một lượt toàn kỹ năng yếu. So với Hades (bài t4), nơi mỗi vị thần có chủ đề rõ để lập kế hoạch, ở đây người chơi ít đoán trước được món sắp nhận hơn.</p>

<h3>Quyết định 4: năng lượng giới hạn số lượt</h3>
<p><b>Quyết định.</b> Mỗi lần vào một chương tốn năng lượng; năng lượng hồi dần theo thời gian thực, có trần tối đa. Có thể nhận thêm năng lượng bằng cách xem quảng cáo hoặc mua bằng tiền trong game (số cụ thể đổi theo phiên bản).</p>
<p><b>Vì sao hiệu quả.</b> Với nhà làm game, năng lượng chia một ngày chơi thành nhiều phiên ngắn, kéo người chơi quay lại nhiều lần (mỗi lần quay lại là một cơ hội gặp sự kiện, ưu đãi). Nó cũng làm chậm tốc độ “ăn” nội dung, nên đội có thời gian ra chương mới. Đây là cùng ý tưởng với hệ thống mạng (lives) của các game ghép ba như Candy Crush Saga: thua hết mạng thì chờ.</p>
<p><b>Cái giá.</b> Năng lượng chặn đúng người đang hào hứng nhất, vào lúc họ muốn chơi tiếp nhất. Nếu hồi quá chậm, người chơi thấy game ép mua; nếu quá nhanh, nó mất tác dụng. Với game hành động, chờ còn khó chịu hơn game ghép ba, vì người chơi vừa “nóng tay”.</p>

<h3>Quyết định 5: trang bị và tài năng giữa các lượt</h3>
<p><b>Quyết định.</b> Ngoài lượt chơi là một lớp nâng cấp dài hạn kiểu game nhập vai: vũ khí, áo giáp, nhẫn, thú cưng, mỗi món có độ hiếm và cấp; tài năng (talent) mở bằng vàng cho chỉ số cộng thêm vĩnh viễn; ghép trang bị trùng để lên độ hiếm cao hơn.</p>
<p><b>Vì sao hiệu quả.</b> Đây là phần “lõi mid-core” trong cái vỏ casual. Lượt chơi cho niềm vui trong vài phút; lớp nâng cấp cho mục tiêu trong vài tuần. Thua vẫn mang về vàng và đồ, nên người chơi luôn thấy mình tiến lên. Chương đang kẹt sẽ qua được sau vài ngày nâng cấp, tạo nhịp “kẹt rồi vượt”.</p>
<p><b>Cái giá.</b> Càng về sau, chỉ số trang bị quyết định nhiều hơn kỹ năng né; người chơi giỏi có thể thấy mình bị chặn bởi con số chứ không phải bởi tay. Lớp nâng cấp cũng là nơi bán sức mạnh, nên dễ bị chê là “trả tiền để thắng”.</p>

<h3>Quyết định 6: quảng cáo có thưởng đặt đúng lúc</h3>
<p><b>Quyết định.</b> Quảng cáo chủ yếu là loại có thưởng (rewarded ad: người chơi tự bấm xem để nhận quà): xem để hồi sinh khi chết giữa chương, để có thêm lựa chọn, để nhân đôi phần thưởng cuối lượt, hoặc để thêm năng lượng. Song song là mua hàng: gói tiền tệ, gói trang bị, thẻ theo tháng hoặc theo mùa.</p>
<p><b>Vì sao hiệu quả.</b> Quảng cáo xuất hiện đúng lúc người chơi muốn thêm một cơ hội, và họ là người chọn bấm. Nhờ vậy quảng cáo được cảm nhận như một món quà có điều kiện, không phải sự ngắt quãng. Người không bao giờ trả tiền vẫn đem lại doanh thu; người trả tiền nhiều có chỗ để chi.</p>
<p><b>Cái giá.</b> Nếu phần thưởng từ quảng cáo quá lớn, người chơi thấy bắt buộc phải xem; nếu game cố tình làm khó để đẩy người chơi tới quảng cáo hồi sinh, họ thấy bị thao túng. Quảng cáo xen ngang (interstitial: hiện ra giữa chừng không hỏi) phá nhịp nhanh hơn nhiều so với quảng cáo có thưởng.</p>

<h3>Vì sao Archero mở đường cho nhiều game bắt chước</h3>
<p>Sau Archero, trên các cửa hàng ứng dụng xuất hiện nhiều game có cùng bộ khung: một ngón tay, tự tấn công, chọn kỹ năng khi lên cấp, trang bị giữa các lượt. Một ví dụ dễ thấy là <b>Survivor.io</b> (cũng của Habby, ra mắt năm 2022): giữ màn hình dọc, một ngón cái, chọn kỹ năng, lớp trang bị; nhưng thay phòng nhỏ bằng một bãi rộng với hàng trăm quái tràn tới, gần với <b>Vampire Survivors</b> hơn. Theo các bài phân tích trong ngành, lý do bộ khung này được chép nhiều có lẽ là vì nó giải đúng bài toán mobile: dễ hiểu trong vài giây (tốt cho quảng cáo cài đặt), đủ sâu để giữ người chơi nhiều tuần, và có sẵn chỗ cho cả quảng cáo lẫn mua hàng. Đây là nhận định thận trọng, không phải số liệu.</p>
<table><tr><th>Điểm so</th><th>Archero</th><th>Vampire Survivors</th></tr>
<tr><td>Tấn công</td><td>Tự bắn khi đứng yên</td><td>Luôn tự tấn công, kể cả khi chạy</td></tr>
<tr><td>Quyết định trong tay</td><td>Né hay bắn, từng khoảnh khắc</td><td>Đi đâu, gom quái thế nào</td></tr>
<tr><td>Không gian</td><td>Phòng nhỏ, có cửa</td><td>Bãi rộng, quái tràn liên tục</td></tr>
<tr><td>Nền tảng gốc và mô hình tiền</td><td>Mobile, miễn phí, quảng cáo và mua hàng</td><td>Ra trên PC trước, bán một lần, có bản mobile sau</td></tr></table>
<p>Điểm đáng học: Vampire Survivors bỏ hẳn quyết định “dừng để bắn”, nên tay người chơi chỉ còn lo di chuyển và vị trí; Archero giữ lại quyết định đó và biến nó thành nhịp. Cùng là “một ngón tay” nhưng là hai cảm giác khác nhau.</p>

<div class="deep">
<h3>Tâm lý bên dưới: vì sao một ngón tay lại đủ</h3>
<p><b>Vùng ngón cái.</b> Steven Hoober (2013) quan sát hơn 1.300 lần người ta dùng điện thoại ngoài đời và thấy khoảng một nửa (49%) cầm máy bằng một tay, chạm bằng ngón cái. Vùng ngón cái chạm thoải mái chỉ là một phần màn hình. Archero đặt toàn bộ điều khiển vào vùng đó, không bắt ngón tay với lên góc trên.</p>
<p><b>Năng lực ngay lập tức.</b> Theo thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006), cảm giác mình giỏi là một nhu cầu cốt lõi. Luật một ngón tay cho người mới cảm giác giỏi ngay trong phòng đầu tiên; kỹ năng chọn được mỗi lần lên cấp cho cảm giác mạnh lên nhanh trong cùng một lượt.</p>
<p><b>Càng gần đích càng cố.</b> Kivetz, Urminsky &amp; Zheng (2006) cho thấy người ta tăng nỗ lực khi thấy mình gần mục tiêu. Thanh tiến độ chương và phòng trùm phía trước làm người chơi “thêm một phòng nữa”, đặc biệt khi chỉ còn vài phòng.</p>
<p><b>Việc dở dang.</b> Hiệu ứng Zeigarnik (1927): việc chưa xong ở lại trong đầu lâu hơn. Một chương đang kẹt, một món trang bị còn thiếu vài mảnh để ghép là việc dở dang kéo người chơi quay lại khi năng lượng hồi đầy.</p>
<p><b>Phần thưởng không đều.</b> Ferster &amp; Skinner (1957) mô tả lịch thưởng biến thiên (variable schedule): thưởng đến không đều thì hành vi lặp lại bền hơn. Rương cuối chương và kỹ năng ngẫu nhiên dùng nguyên lý này. Người thiết kế cần biết nó mạnh tới đâu để không biến nó thành vòng lặp ép buộc.</p>
<div class="case"><b>Case study: cùng một ngón tay, hai cảm giác</b><p>Subway Surfers (vuốt để đổi làn, nhảy, trượt) và Archero đều dùng một ngón cái trên màn hình dọc. Subway Surfers hỏi “đi làn nào?” vài lần mỗi giây và không bao giờ dừng; Archero hỏi “né hay bắn?” và cho phép dừng để nghĩ khi lên cấp. Muốn học theo, hãy viết ra câu hỏi duy nhất mà ngón tay người chơi trả lời trong game của bạn. Nếu không viết được trong một dòng, điều khiển có lẽ đang quá phức tạp cho một tay.</p></div>
</div>

<h3>Bài học mang về game của bạn: “Đèn Lồng Hầm Mộ” (game giả định)</h3>
<p>Game hành động roguelite kinh dị trên mobile, màn hình dọc: một người canh mộ cầm đèn lồng đi xuống hầm. Luật một ngón tay được đổi theo chủ đề: <b>đi thì đèn tối, đứng yên thì đèn sáng và tự đốt quái gần nhất</b>. Muốn tấn công phải dừng lại, mà dừng lại thì quái trong bóng tối tiến gần hơn.</p>
<table><tr><th>Mục</th><th>Cách tính</th><th>Kết quả</th></tr>
<tr><td>Độ dài một phòng</td><td>Mục tiêu</td><td>40 giây</td></tr>
<tr><td>Số phòng mỗi chương</td><td>Một lượt khoảng 10 phút</td><td>600 ÷ 40 = 15 phòng</td></tr>
<tr><td>Số lần lên cấp mỗi lượt</td><td>Cứ 2 phòng lên 1 cấp (bỏ phòng cuối là phòng trùm)</td><td>14 ÷ 2 = 7 lần chọn kỹ năng</td></tr>
<tr><td>Năng lượng</td><td>Trần 20, mỗi lượt tốn 5, hồi 1 điểm mỗi 12 phút</td><td>Đầy bình = 4 lượt; từ 0 tới đủ 1 lượt: 5 × 12 = 60 phút</td></tr>
<tr><td>Thời gian hồi đầy từ 0</td><td>20 × 12</td><td>240 phút = 4 giờ</td></tr>
<tr><td>Quảng cáo hồi sinh</td><td>Tối đa 1 lần mỗi lượt</td><td>Tối đa 4 quảng cáo hồi sinh cho một bình đầy</td></tr></table>
<p>Với nhịp này, người chơi có thể chơi 4 lượt buổi sáng, quay lại sau 4 giờ cho thêm 4 lượt. Nếu buổi thử nghiệm cho thấy người chơi bỏ game ngay sau khi hết năng lượng lần đầu, hãy cho ngày đầu tiên không tốn năng lượng (người mới cần “nóng tay” trước khi gặp giới hạn). Đừng bán hồi sinh bằng tiền thật ở phòng trùm chương 1: người chơi chưa đủ gắn bó để thấy đó là món quà.</p>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game mobile như thế này</h3>
<ol>
<li><b>Ghi 10 phút đầu bằng quay màn hình điện thoại.</b> Đánh dấu giây đầu tiên bạn được điều khiển, giây đầu tiên thấy vui (time-to-fun), lần đầu thấy quảng cáo, lần đầu thấy cửa hàng.</li>
<li><b>Chơi bằng một tay, đứng hoặc đi lại.</b> Game mobile phải được mổ trong hoàn cảnh thật, không chỉ ngồi trước bàn.</li>
<li><b>Vẽ hai vòng lặp:</b> vòng trong lượt (phòng → lên cấp → kỹ năng) và vòng ngoài (năng lượng → lượt → vàng, đồ → nâng cấp → chương khó hơn). Ghi chỗ nào tiền và quảng cáo chạm vào vòng.</li>
<li><b>Liệt kê mọi điểm đặt quảng cáo và mua hàng</b>, kèm thời điểm: lúc thắng, lúc thua, lúc chờ. Đánh dấu cái nào người chơi tự chọn, cái nào bị ép.</li>
<li><b>Đo nhịp năng lượng:</b> chi phí mỗi lượt, tốc độ hồi, trần. Tính số lượt mỗi ngày nếu không trả tiền.</li>
<li><b>So với một game cùng khung khác thể loại</b> (ví dụ một game sinh tồn hàng loạt quái, hoặc một game ghép ba có hệ thống mạng) để tách điều riêng của game này với điều chung của mô hình.</li>
</ol>
<pre>GAME: …           PHIÊN BẢN / MÁY: …        NGÀY CHƠI THỨ: …
MỐC 10 PHÚT ĐẦU: điều khiển lúc … / vui lúc … / quảng cáo lúc … / cửa hàng lúc …
CÂU HỎI CỦA NGÓN TAY: (một dòng)
QUYẾT ĐỊNH: đội làm game đã chọn …
THAY VÌ: họ có thể đã chọn …
VÌ SAO HIỆU QUẢ: (nhu cầu tâm lý, hoàn cảnh chơi trên điện thoại)
CÁI GIÁ: (ai không thích, rủi ro gì)
TIỀN CHẠM VÀO ĐÂU: …
ĐỘ CHẮC: thấy tận mắt / đã thử lại / có nguồn nhà làm game / chỉ đoán</pre>
<p><b>Mẹo:</b> game mobile cập nhật rất thường xuyên. Ghi số phiên bản và ngày chơi vào mọi ghi chép; một nhận định về năng lượng hay quảng cáo có thể sai sau một bản cập nhật.</p>
</div>

<h3>Hiểu sai hay gặp</h3>
<ul>
<li><b>“Game một ngón tay là game cho trẻ con.”</b> Quyết định “né hay bắn” đúng thời điểm là kỹ năng thật; điều khiển đơn giản không có nghĩa là quyết định đơn giản.</li>
<li><b>“Cứ thêm chọn 1 trong 3 kỹ năng là thành roguelite hay.”</b> Kỹ năng phải tạo bản dựng khác nhau rõ rệt; nếu chỉ là “+10% sát thương” thì lựa chọn trống rỗng.</li>
<li><b>“Năng lượng chỉ để kiếm tiền.”</b> Nó còn chia nhịp chơi và làm chậm tốc độ tiêu nội dung; nhưng đặt sai chỗ (ngày đầu, ngay sau trận thua đau) thì nó đuổi người chơi đi.</li>
<li><b>“Quảng cáo có thưởng thì người chơi không ghét.”</b> Họ không ghét khi tự chọn và phần thưởng vừa phải; họ ghét khi game cố tình làm khó để đẩy họ tới quảng cáo.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đã ghi các mốc 10 phút đầu (điều khiển, vui, quảng cáo, cửa hàng)</li><li>Đã viết câu hỏi của ngón tay trong một dòng</li><li>Đã vẽ vòng trong lượt và vòng ngoài, đánh dấu chỗ tiền chạm vào</li><li>Đã tính số lượt mỗi ngày nếu không trả tiền</li><li>Bài học mang về có số liệu cụ thể cho game của bạn</li></ul>`,
    takeaways: [
      "Trên điện thoại một tay, hãy tách hành động theo thời gian (né rồi bắn) thay vì bắt nhiều ngón làm nhiều việc",
      "Đặt chiều sâu vào lúc game dừng (chọn kỹ năng), không đòi tay nhanh trên màn hình cảm ứng",
      "Vỏ casual kéo người mới; lõi nâng cấp giữ người chơi nhiều tuần; cả hai phải được thiết kế cùng nhau",
      "Năng lượng và quảng cáo có thưởng là công cụ chia nhịp, nhưng đặt sai lúc sẽ đuổi người chơi đi"
    ],
    exercise: "Cài một game hành động mobile chơi một tay (Archero hoặc một game cùng khung). Ghi các mốc 10 phút đầu, viết câu hỏi của ngón tay trong một dòng, liệt kê mọi điểm đặt quảng cáo và mua hàng. Sau đó thiết kế lại một điểm bạn thấy gây khó chịu nhất, kèm lý do và con số.",
    quiz: [
      { q: "Vì sao luật “đi thì né, dừng thì bắn” hợp với điện thoại cầm một tay?", o: ["Vì nó giúp game chạy mượt hơn trên máy cấu hình yếu", "Vì nó cho phép bắn nhanh gấp đôi khi đang chạy", "Vì nó tách hai việc theo thời gian, một ngón đủ", "Vì nó bỏ hẳn những con quái tấn công từ xa"], a: 2, e: "Một tay chỉ còn một ngón cái rảnh. Tách di chuyển và tấn công theo thời gian thì mỗi khoảnh khắc chỉ cần trả lời một câu hỏi: né hay bắn." },
      { q: "Năng lượng: trần 20, mỗi lượt tốn 5, hồi 1 điểm mỗi 12 phút. Người chơi vừa hết sạch năng lượng. Bao lâu nữa họ chơi được lượt tiếp theo?", o: ["60 phút", "12 phút", "240 phút", "100 phút"], a: 0, e: "Cần 5 điểm, mỗi điểm 12 phút: 5 × 12 = 60 phút. 240 phút là thời gian hồi đầy cả bình 20 điểm." },
      { q: "Khác biệt cốt lõi trong tay người chơi giữa Archero và Vampire Survivors là gì?", o: ["Vampire Survivors bắt người chơi tự ngắm từng phát", "Archero luôn tự bắn, kể cả khi đang chạy", "Vampire Survivors không có lựa chọn kỹ năng nào", "Vampire Survivors bỏ quyết định dừng để bắn"], a: 3, e: "Vampire Survivors luôn tự tấn công, tay chỉ lo di chuyển và vị trí. Archero giữ quyết định dừng để bắn và biến nó thành nhịp né – bắn." },
      { q: "Đặt quảng cáo có thưởng ở đâu thì ít gây cảm giác bị ép nhất?", o: ["Hiện tự động sau mỗi phòng vừa dọn xong", "Khi người chơi muốn thêm cơ hội và tự bấm", "Bắt xem trước khi được vào chương đầu tiên", "Giữa trận trùm, tạm dừng để chiếu quảng cáo"], a: 1, e: "Quảng cáo được cảm nhận như món quà khi người chơi tự chọn xem, vào lúc họ muốn thêm cơ hội (ví dụ hồi sinh). Hiện tự động hay chen giữa trận là ngắt quãng." }
    ]
  });

  add({
    id: "t10", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Liên Quân Mobile: thu nhỏ MOBA cho điện thoại",
    summary: "Liên Quân Mobile (Arena of Valor) thuộc dòng MOBA di động của Honor of Kings: lấy thể loại 5 đấu 5 vốn cần chuột, bàn phím và 30–40 phút, rồi thu nhỏ cho hai ngón cái và một chuyến nghỉ trưa. Bài này mổ xẻ 6 quyết định thu nhỏ đó, cái giá của từng quyết định, vì sao game lớn ở Việt Nam, và người làm game hành động nhập vai học được gì từ cách đánh nhau bằng cảm ứng.",
    goals: [
      "Chỉ ra những gì đã bị cắt, rút ngắn hoặc tự động hoá khi đưa MOBA từ PC lên điện thoại, và vì sao",
      "Phân tích điều khiển cảm ứng: cần điều khiển ảo, chạm để tự nhắm, kéo để ngắm, nút huỷ",
      "Đánh giá các hệ thống ngoài trận (xếp hạng, uy tín, tướng và trang phục) theo cái được và cái giá",
      "Áp dụng được bài học điều khiển cảm ứng vào một game hành động nhập vai giả định, có thông số"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Liên Quân Mobile</b> là tên ở Việt Nam của <b>Arena of Valor</b>, game MOBA trên điện thoại do TiMi Studio Group (Tencent) phát triển, bản quốc tế dựa trên <b>Honor of Kings</b> (ra mắt ở Trung Quốc năm 2015). Ở Việt Nam, game do Garena phát hành từ khoảng cuối năm 2016.</p>
<p>Hai đội 5 người, mỗi người một tướng, đi trên bản đồ ba đường, phá trụ và cuối cùng phá nhà chính của đối phương. Đây là bộ khung của các MOBA trên PC như League of Legends và Dota 2.</p>
<p class="muted small">MOBA (multiplayer online battle arena): đấu trường trực tuyến nhiều người, thường 5 đấu 5, mỗi người điều khiển một tướng có bộ kỹ năng riêng và mua trang bị trong trận. Chi tiết của Liên Quân ở bài này đúng theo các phiên bản tính tới lúc viết; game cập nhật thường xuyên nên có thể đã đổi.</p>

<h3>Điều riêng của mobile ở game này</h3>
<ul>
<li><b>Chạm và màn hình ngang:</b> hai ngón cái, ngón trái di chuyển, ngón phải dùng kỹ năng; không có chuột để chỉ chính xác.</li>
<li><b>Phiên chơi ngắn nhưng phải cam kết:</b> một trận không tạm dừng được, nên phải đủ ngắn để chơi trong giờ nghỉ.</li>
<li><b>Máy và mạng đa dạng:</b> máy cấu hình thấp, mạng di động chập chờn; dung lượng cài đặt ảnh hưởng tới việc có tải game hay không.</li>
<li><b>Miễn phí và vận hành dài:</b> tướng mới, trang phục mới, mùa xếp hạng, sự kiện theo dịp lễ.</li>
<li><b>Chơi cùng bạn bè thật:</b> rủ nhau qua mạng xã hội, chơi cùng nhóm bạn ngoài đời.</li>
</ul>

<h3>Sáu quyết định thiết kế chính</h3>
<table><tr><th>#</th><th>Quyết định</th><th>Vì sao hiệu quả</th><th>Cái giá</th></tr>
<tr><td>1</td><td>Rút ngắn trận: bản đồ gọn hơn, nhịp tiền và kinh nghiệm nhanh hơn</td><td>Một trận vừa giờ nghỉ; giao tranh tới sớm</td><td>Ít thời gian lật kèo và chiến thuật dài hơi</td></tr>
<tr><td>2</td><td>Cần điều khiển ảo, chạm để tự nhắm, kéo để ngắm, có nút huỷ</td><td>Người mới chơi được ngay; người giỏi vẫn ngắm chính xác</td><td>Tự nhắm đôi khi chọn sai mục tiêu; khó bằng độ chính xác của chuột</td></tr>
<tr><td>3</td><td>Trang bị gợi ý sẵn, nút mua nhanh hiện ra khi đủ tiền</td><td>Không phải học thuộc cây trang bị; mắt không rời trận</td><td>Người chơi ít học vì sao chọn món đó; bộ trang bị dễ giống nhau</td></tr>
<tr><td>4</td><td>Xếp hạng theo bậc và sao, chia theo mùa</td><td>Mỗi trận thắng thấy tiến lên ngay; mùa mới cho mục tiêu mới</td><td>Áp lực chuỗi thua; người chơi đổ lỗi cho đồng đội</td></tr>
<tr><td>5</td><td>Kiếm tiền chủ yếu từ tướng và trang phục</td><td>Người không trả tiền vẫn chơi được trận công bằng</td><td>Phải ra nội dung đẹp liên tục; tranh luận khi trang phục ảnh hưởng chỉ số</td></tr>
<tr><td>6</td><td>Hệ thống điểm uy tín cho hành vi</td><td>Bảo vệ trận đấu của 9 người còn lại khỏi người bỏ trận</td><td>Báo cáo sai, phạt nhầm; khó đo được thái độ</td></tr></table>

<h3>Quyết định 1: rút ngắn trận đấu</h3>
<p><b>Quyết định.</b> So với MOBA trên PC, nơi một trận thường kéo dài khoảng 30–40 phút, trận Liên Quân thường ngắn hơn rõ rệt (phổ biến khoảng 15–20 phút, tuỳ trình độ và phiên bản). Bản đồ gọn hơn, tướng lên cấp và đủ đồ nhanh hơn, trụ yếu dần theo thời gian để trận không kéo dài mãi.</p>
<p><b>Vì sao hiệu quả.</b> Một trận MOBA không thể tạm dừng vì có 9 người khác. Trên điện thoại, người chơi cần chắc chắn mình đánh xong trước khi hết giờ nghỉ hay tới trạm. Rút ngắn trận còn đẩy giao tranh (đánh nhau theo nhóm) tới sớm hơn: phần “nuôi tướng” buồn tẻ bị cắt, phần hấp dẫn nhất đến nhanh.</p>
<p><b>Cái giá.</b> Ít thời gian cho chiến thuật dài hơi và lật kèo khi bị dẫn. Đội dẫn trước có lợi thế lớn hơn, nên trận thua có thể thấy “định sẵn” từ sớm. Nhịp nhanh cũng ít chỗ cho tướng mạnh về cuối trận.</p>

<h3>Quyết định 2: điều khiển bằng hai ngón cái</h3>
<p><b>Quyết định.</b> Ngón trái kéo cần điều khiển ảo để di chuyển. Ngón phải có một nút đánh thường lớn và vài nút kỹ năng xếp hình cung quanh nó, vừa tầm ngón cái. Chạm nhanh nút kỹ năng thì game tự nhắm theo quy tắc ưu tiên (có thể chỉnh trong cài đặt, ví dụ ưu tiên mục tiêu ít máu nhất hay gần nhất); kéo nút ra thì hiện hướng hoặc vùng tác dụng để ngắm tay, thả ra thì dùng kỹ năng. Kéo ngón tới vùng huỷ thì bỏ kỹ năng.</p>
<p><b>Vì sao hiệu quả.</b> Trên PC, chuột chỉ chính xác tới từng điểm ảnh; ngón tay thì che mất chỗ đang chạm và không chính xác bằng. Hai cách dùng cùng một nút giải bài toán đó: người mới chạm là ra chiêu, không cần ngắm; người giỏi kéo để ngắm đúng ý. Nút huỷ cho phép đổi ý, thứ mà trên PC người chơi làm bằng cách không bấm. Cách bố trí theo hình cung đặt mọi nút trong tầm ngón cái mà không phải nhấc tay khỏi màn hình.</p>
<p><b>Cái giá.</b> Tự nhắm đôi khi chọn sai (đánh lính thay vì tướng, đánh tướng đỡ đòn thay vì tướng yếu máu), làm người chơi bực vì “máy chọn hộ”. Độ chính xác vẫn thấp hơn chuột, nên các kỹ năng phải có vùng trúng rộng hơn, đạn bay chậm hơn để bù.</p>

<h3>Quyết định 3: trang bị gợi ý sẵn</h3>
<p><b>Quyết định.</b> Mỗi tướng có bộ trang bị gợi ý (có thể tự soạn bộ riêng trước trận). Trong trận, khi đủ tiền cho món tiếp theo, một nút mua nhanh hiện lên ở cạnh màn hình; chạm là mua, không cần mở cửa hàng.</p>
<p><b>Vì sao hiệu quả.</b> Trên PC, mở cửa hàng và tìm món là thao tác chuột nhanh; trên điện thoại, mở một màn hình đầy biểu tượng giữa trận là mất tầm nhìn và có thể chết. Gợi ý sẵn cũng gỡ bức tường kiến thức lớn nhất của MOBA với người mới: không ai phải học thuộc hàng trăm món trước khi chơi được.</p>
<p><b>Cái giá.</b> Nhiều người chơi chỉ bấm theo gợi ý mà không hiểu vì sao, nên không biết đổi đồ khi đối phương khác. Kiến thức trang bị trở thành lợi thế của người chịu tìm hiểu, nhưng ít được game dạy trực tiếp.</p>

<h3>Quyết định 4: xếp hạng theo bậc và sao</h3>
<p><b>Quyết định.</b> Chế độ xếp hạng chia thành các bậc từ thấp lên cao, mỗi bậc chia nhỏ; thắng được sao, thua mất sao, đủ sao thì lên. Mỗi mùa xếp hạng kéo dài vài tháng, cuối mùa có phần thưởng theo bậc cao nhất đạt được, mùa mới hạ bậc một phần. (Tên bậc và luật cụ thể như bảo vệ sao có thể đổi theo mùa.)</p>
<p><b>Vì sao hiệu quả.</b> Điểm xếp hạng ẩn (kiểu Elo) chính xác nhưng khó cảm nhận; sao là đơn vị nhỏ, thấy được sau mỗi trận. Mỗi trận thắng là một bước tiến rõ ràng. Mùa mới và việc hạ bậc một phần cho người chơi lý do leo lại, còn phần thưởng cuối mùa cho một mục tiêu có hạn chót.</p>
<p><b>Cái giá.</b> Chuỗi thua làm mất sao liên tục, rất dễ gây cay cú. Trong một trò chơi đồng đội, người thua thường đổ lỗi cho người khác, nên hệ thống xếp hạng làm tăng căng thẳng trong đội và cần đi cùng hệ thống hành vi (quyết định 6).</p>

<h3>Quyết định 5: kiếm tiền từ tướng và trang phục</h3>
<p><b>Quyết định.</b> Tướng mở được bằng tiền vàng kiếm trong game hoặc bằng tiền tệ mua bằng tiền thật; trang phục (skin) chủ yếu mua bằng tiền thật hoặc qua sự kiện, vòng quay. Một vài tướng được cho dùng miễn phí theo tuần.</p>
<p><b>Vì sao hiệu quả.</b> Một game đối kháng chỉ sống khi người chơi tin trận đấu công bằng. Bán vẻ ngoài thay vì bán sức mạnh cho phép người không trả tiền vẫn thắng được người trả tiền, nên cộng đồng đông, và cộng đồng đông chính là thứ khiến trang phục có giá trị (có người nhìn thấy mình mặc). Trang phục còn gắn với dịp lễ, với tuyển thủ, với đội tuyển, nên có cớ ra mới liên tục.</p>
<p><b>Cái giá.</b> Đội phải làm trang phục đẹp liên tục, rất tốn công vẽ và làm hiệu ứng. Ở một số phiên bản, trang phục từng đi kèm chỉ số cộng thêm nhỏ; người chơi tranh luận đó có phải bán sức mạnh hay không. Vòng quay may rủi để lấy trang phục cũng dính tới những tranh luận về hộp quà may rủi.</p>

<h3>Quyết định 6: điểm uy tín</h3>
<p><b>Quyết định.</b> Mỗi tài khoản có điểm uy tín (tên gọi có thể đổi theo phiên bản). Bỏ trận, treo máy, phá đồng đội hay bị báo cáo và xác nhận vi phạm thì bị trừ điểm; điểm thấp thì bị hạn chế, ví dụ không được vào trận xếp hạng; chơi đàng hoàng thì điểm hồi dần.</p>
<p><b>Vì sao hiệu quả.</b> Trong game 5 đấu 5, một người bỏ trận phá hỏng 15 phút của 9 người khác. Phạt bằng hạn chế quyền chơi đánh trúng thứ người vi phạm quan tâm (được vào xếp hạng), và việc hồi điểm khi chơi tốt cho họ đường quay lại thay vì cấm hẳn.</p>
<p><b>Cái giá.</b> Mạng di động rớt thật có thể bị tính như bỏ trận; báo cáo hàng loạt có thể dùng để chơi xấu nhau; lời lẽ độc hại khó đo hơn hành vi bỏ trận. Hệ thống phải có cách xem xét lại, nếu không người chơi mất lòng tin.</p>

<h3>Vì sao game lớn ở Việt Nam</h3>
<p>Không có số liệu chính thức nào ở đây, chỉ là những lý do thường được nhắc tới, nên đọc như giả thuyết:</p>
<ul>
<li><b>Điện thoại là máy chơi game đầu tiên</b> của rất nhiều người; MOBA trên PC đòi máy tính và thường là quán net.</li>
<li><b>Chạy được trên máy cấu hình vừa phải</b> và tốn ít dung lượng hơn nhiều game 3D lớn khác.</li>
<li><b>Có nhà phát hành địa phương</b>: lồng tiếng và chữ tiếng Việt, sự kiện theo dịp lễ Việt Nam, giải đấu chuyên nghiệp trong nước (Đấu Trường Danh Vọng) được xem đông.</li>
<li><b>Chơi cùng bạn bè thật:</b> rủ nhau qua mạng xã hội, đánh cùng lớp, cùng phòng.</li>
</ul>
<table><tr><th>Điểm so</th><th>Liên Quân Mobile</th><th>Mobile Legends: Bang Bang</th><th>League of Legends / Dota 2 (PC)</th></tr>
<tr><td>Nền tảng</td><td>Điện thoại, màn hình ngang</td><td>Điện thoại, màn hình ngang</td><td>Máy tính, chuột và bàn phím</td></tr>
<tr><td>Độ dài trận thường gặp</td><td>Ngắn (khoảng 15–20 phút)</td><td>Ngắn, tương tự</td><td>Dài hơn (khoảng 30–40 phút)</td></tr>
<tr><td>Điều khiển</td><td>Cần ảo, chạm tự nhắm, kéo để ngắm</td><td>Cần ảo, chạm tự nhắm, kéo để ngắm</td><td>Chuột chỉ điểm, phím tắt kỹ năng</td></tr>
<tr><td>Trang bị</td><td>Gợi ý sẵn, nút mua nhanh</td><td>Gợi ý sẵn, nút mua nhanh</td><td>Cửa hàng đầy đủ, người chơi tự chọn</td></tr>
<tr><td>Thị trường thường được nhắc</td><td>Việt Nam, Thái Lan, Đài Loan</td><td>Indonesia, Philippines, Malaysia</td><td>Toàn cầu, mạnh ở thị trường PC</td></tr></table>
<p>Mobile Legends (Moonton, 2016) và Liên Quân có bộ khung rất giống nhau; khác biệt lớn nằm ở thị trường nào ai vào trước và nhà phát hành nào làm cộng đồng tốt hơn. Đây là bài học về phát hành mobile: cùng một thiết kế, thành công có thể phụ thuộc rất nhiều vào thị trường và vận hành. Riot sau đó cũng làm League of Legends: Wild Rift (2020) cho điện thoại, đi theo nhiều quyết định thu nhỏ tương tự.</p>

<div class="deep">
<h3>Tâm lý bên dưới: vì sao 15 phút trên điện thoại vẫn đủ căng</h3>
<p><b>Ngón tay không phải con chuột.</b> Định luật Fitts (Fitts, 1954): thời gian chạm tới một mục tiêu tăng khi mục tiêu nhỏ và xa. Ngón cái trên kính là “con trỏ” to và không chính xác, nên nút phải lớn và gần vùng ngón cái chạm thoải mái (Hoober, 2013). Tự nhắm và vùng trúng rộng là cách game bù cho giới hạn của cơ thể, không phải “chiều chuộng” người chơi.</p>
<p><b>Năng lực, tự chủ, gắn kết.</b> Theo thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006): chạm là ra chiêu cho cảm giác năng lực ngay; được chọn tướng, chọn cách nhắm, tự soạn bộ đồ cho tự chủ; chơi cùng bạn bè thật cho gắn kết. MOBA di động đáp ứng cả ba trong một phiên ngắn.</p>
<p><b>Đổ lỗi cho ai.</b> Theo thuyết quy nguyên nhân (Weiner, 1985), người ta còn cố khi tin thất bại do nguyên nhân mình kiểm soát được. Trong trò chơi đồng đội, nguyên nhân dễ được đẩy ra ngoài (“tại đồng đội”), nên người thua bực bội thay vì thử lại. Tự nhắm sai cũng là một nguyên nhân bên ngoài; đó là lý do cho phép chỉnh ưu tiên mục tiêu và kéo để ngắm tay quan trọng.</p>
<p><b>Động lực chơi trực tuyến.</b> Nick Yee (2006) chia động lực chơi game trực tuyến thành ba nhóm lớn: thành tích, giao lưu và nhập vai. Xếp hạng phục vụ nhóm thành tích, chơi cùng bạn bè phục vụ nhóm giao lưu, trang phục và tướng có câu chuyện phục vụ phần nào nhóm nhập vai.</p>
<div class="case"><b>Case study: bỏ bớt mà vẫn là MOBA</b><p>Nhiều thứ trên PC bị bỏ hoặc giảm trên MOBA di động: số trang bị cần nhớ, thao tác mở cửa hàng, độ dài trận, độ chính xác của từng cú nhấp. Thứ được giữ nguyên là bộ khung cốt lõi: 5 đấu 5, ba đường, tướng có vai trò, phá trụ, giao tranh tổng. Bài học: khi đưa một thể loại sang nền tảng mới, hãy liệt kê đâu là “xương sống” không được đụng, đâu là “thói quen của nền tảng cũ” có thể bỏ.</p></div>
</div>

<h3>Người làm game hành động nhập vai học được gì từ combat cảm ứng</h3>
<p>Nếu bạn làm game hành động nhập vai (Action RPG) và muốn có bản điện thoại, MOBA di động là nơi đã thử nghiệm điều khiển cảm ứng với hàng triệu người chơi. Những điều đáng mang về:</p>
<ol>
<li><b>Một nút, hai cách dùng.</b> Chạm để tự nhắm cho người mới và lúc gấp; kéo để ngắm cho người giỏi và kỹ năng cần chính xác. Đừng bắt người chơi chọn một trong hai ở cài đặt.</li>
<li><b>Luôn có đường huỷ.</b> Ngón tay đã kéo ra thì phải có chỗ để rút lại. Trong game hành động nhập vai, một kỹ năng dồn lực mà không huỷ được trên cảm ứng sẽ làm người chơi chết oan.</li>
<li><b>Ưu tiên mục tiêu phải đọc được.</b> Đánh dấu rõ con quái đang bị nhắm (vòng sáng, mũi tên); cho phép chạm vào quái để khoá mục tiêu. Người chơi chỉ tha thứ cho tự nhắm khi họ thấy nó đang nhắm ai.</li>
<li><b>Vùng trúng rộng hơn, báo đòn to hơn.</b> Màn hình nhỏ và ngón tay che mất một phần, nên đòn của quái cần báo trước rõ hơn bản PC; vùng trúng đòn của người chơi rộng hơn một chút để bù cho độ chính xác thấp.</li>
<li><b>Né là một nút, không phải một cú vuốt.</b> Vuốt dễ nhầm với kéo cần điều khiển; một nút né lớn nằm trong cung kỹ năng, có ghi nhận bấm sớm (input buffering) vài khung, an toàn hơn.</li>
<li><b>Phản hồi bù cho cảm giác tay.</b> Kính phẳng không có độ nảy của nút bấm. Rung nhẹ của máy (nếu người chơi bật), khựng hình ngắn khi trúng đòn, âm thanh rõ giúp người chơi biết đòn đã ra.</li>
</ol>

<h3>Bài học mang về game của bạn: “Kiếm Gió Bắc” (game giả định)</h3>
<p>Game hành động nhập vai đánh trùm, có bản PC và muốn làm bản điện thoại, màn hình ngang. Mục tiêu: một trận trùm trên điện thoại dài bằng khoảng một nửa bản PC, điều khiển bằng hai ngón cái.</p>
<table><tr><th>Mục</th><th>Bản PC</th><th>Bản điện thoại</th><th>Cách tính</th></tr>
<tr><td>Độ dài trận trùm mục tiêu</td><td>6 phút</td><td>3 phút</td><td>Chia đôi để vừa một phiên ngắn</td></tr>
<tr><td>Máu trùm (sát thương người chơi trung bình 50/giây)</td><td>18.000</td><td>9.000</td><td>50 × 360 = 18.000; 50 × 180 = 9.000</td></tr>
<tr><td>Số giai đoạn của trùm</td><td>3</td><td>2</td><td>Giữ mỗi giai đoạn khoảng 90 giây</td></tr>
<tr><td>Thời gian báo đòn mạnh</td><td>0,5 giây</td><td>0,7 giây</td><td>+0,2 giây bù cho màn hình nhỏ và ngón tay che</td></tr>
<tr><td>Tự nhắm khi chạm</td><td>Không có</td><td>Hình nón 60° trước mặt, tầm 8 m</td><td>Không có quái trong nón thì đánh theo hướng đang đứng</td></tr>
<tr><td>Ghi nhận bấm né sớm</td><td>6 khung</td><td>9 khung (≈ 150 ms ở 60 khung/giây)</td><td>9 × 16,7 ≈ 150 ms</td></tr>
<tr><td>Kích thước nút</td><td>Không áp dụng</td><td>Không nhỏ hơn 44 × 44 điểm</td><td>Theo hướng dẫn giao diện của Apple; nút đánh thường to gấp khoảng 2 lần</td></tr></table>
<p>Kiểm chứng bằng thử nghiệm: cho 5 người chơi bản điện thoại, đếm số lần “chết vì không ra chiêu” (bấm mà không có gì xảy ra, hoặc ra sai hướng). Nếu con số này lớn hơn số lần chết vì trúng đòn báo trước, vấn đề nằm ở điều khiển chứ không ở độ khó.</p>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game được thu nhỏ từ PC lên điện thoại</h3>
<ol>
<li><b>Lập bảng “PC → điện thoại”.</b> Mỗi dòng là một thứ trong bản gốc của thể loại (độ dài trận, cửa hàng, ngắm bắn, phím tắt, bản đồ). Cột bên cạnh ghi: giữ nguyên, rút ngắn, tự động hoá hay bỏ.</li>
<li><b>Thử điều khiển bằng phép thử.</b> Chạm nhanh một kỹ năng khi có hai mục tiêu ở hai khoảng cách khác nhau; đổi cài đặt ưu tiên mục tiêu rồi thử lại. Ghi game chọn ai.</li>
<li><b>Bấm giờ 5 trận</b> và ghi thời điểm giao tranh tổng đầu tiên, thời điểm trụ đầu tiên vỡ, thời điểm kết thúc. So với con số bạn biết của bản PC cùng thể loại.</li>
<li><b>Đi một vòng ngoài trận.</b> Liệt kê mọi màn hình trước và sau trận: xếp hạng, nhiệm vụ, sự kiện, cửa hàng trang phục, uy tín. Ghi màn hình nào phục vụ người chơi, màn hình nào phục vụ doanh thu.</li>
<li><b>Tìm điểm đổi luật vì máy và mạng.</b> Khi mất kết nối thì sao? Khi máy yếu thì có chế độ đồ hoạ thấp không? Đây là phần riêng của mobile mà mổ xẻ trên PC hay bỏ sót.</li>
</ol>
<pre>THỂ LOẠI GỐC: …         GAME DI ĐỘNG: …       PHIÊN BẢN / MÁY: …
THỨ TRONG BẢN GỐC | GIỮ / RÚT NGẮN / TỰ ĐỘNG / BỎ | VÌ SAO | CÁI GIÁ
độ dài trận       | …                             | …      | …
ngắm bắn          | …                             | …      | …
PHÉP THỬ ĐIỀU KHIỂN: … → KẾT QUẢ: …
NHỊP 5 TRẬN: giao tranh đầu … / trụ đầu … / kết thúc …
ĐỘ CHẮC: thấy tận mắt / đã thử lại / có nguồn nhà làm game / chỉ đoán</pre>
<p><b>Mẹo:</b> quay màn hình kèm hiện điểm chạm (nhiều điện thoại có tuỳ chọn hiện vị trí chạm trong phần cài đặt cho nhà phát triển). Xem lại video, bạn sẽ thấy ngón tay mình đi đâu, che mất gì, và bao nhiêu lần chạm trượt.</p>
</div>

<h3>Hiểu sai hay gặp</h3>
<ul>
<li><b>“MOBA di động là bản MOBA PC dễ hơn.”</b> Nó là bản được thiết kế lại cho cơ thể và hoàn cảnh khác; nhiều thứ bị bỏ, nhưng giao tranh và phối hợp vẫn đòi kỹ năng cao.</li>
<li><b>“Tự nhắm làm mất kỹ năng.”</b> Tự nhắm bù cho giới hạn của ngón tay; người giỏi vẫn kéo để ngắm khi cần chính xác.</li>
<li><b>“Cứ bán trang phục là đủ sống.”</b> Trang phục chỉ có giá trị khi cộng đồng đông và tin trận đấu công bằng; mất lòng tin thì mất cả hai.</li>
<li><b>“Thiết kế tốt là thành công.”</b> Mobile Legends và Liên Quân có bộ khung giống nhau nhưng mạnh ở những thị trường khác nhau: phát hành và vận hành quan trọng không kém.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đã lập bảng “PC → điện thoại” với ít nhất 6 dòng</li><li>Đã làm phép thử tự nhắm với hai cài đặt ưu tiên khác nhau</li><li>Đã bấm giờ ít nhất 5 trận và ghi các mốc</li><li>Đã liệt kê màn hình ngoài trận và chỗ tiền chạm vào</li><li>Bài học mang về có thông số cụ thể cho game của bạn</li></ul>`,
    takeaways: [
      "Thu nhỏ một thể loại cho điện thoại là giữ xương sống, rồi rút ngắn, tự động hoá hoặc bỏ những thói quen của nền tảng cũ",
      "Một nút hai cách dùng (chạm tự nhắm, kéo để ngắm) cộng với đường huỷ phục vụ cả người mới lẫn người giỏi",
      "Trận không tạm dừng được thì phải đủ ngắn, và cần hệ thống uy tín để bảo vệ thời gian của cả đội",
      "Combat cảm ứng cần nút to, báo đòn rõ hơn, tự nhắm đọc được và phản hồi bù cho kính phẳng"
    ],
    exercise: "Chơi 5 trận Liên Quân Mobile hoặc một MOBA di động khác. Lập bảng “PC → điện thoại” ít nhất 6 dòng, bấm giờ các mốc của từng trận, làm phép thử tự nhắm. Sau đó viết 3 quy tắc điều khiển cảm ứng cho một game hành động nhập vai của bạn, mỗi quy tắc có một thông số.",
    quiz: [
      { q: "Vì sao nút kỹ năng vừa cho chạm để tự nhắm, vừa cho kéo để ngắm?", o: ["Vì kéo để ngắm làm kỹ năng gây thêm nhiều sát thương", "Vì người mới chạm nhanh, người giỏi kéo để ngắm", "Vì chạm nhanh làm giảm thời gian hồi chiêu", "Vì máy yếu không đủ sức hiện vùng ngắm"], a: 1, e: "Ngón tay không chính xác như chuột. Một nút hai cách dùng phục vụ cả người mới (chạm là ra chiêu) và người giỏi (kéo để ngắm đúng ý)." },
      { q: "Bộ đồ đầy đủ giá 15.000 vàng. Bản PC đủ đồ ở phút 30. Muốn bản điện thoại đủ đồ ở phút 12, mỗi phút người chơi cần kiếm trung bình bao nhiêu vàng?", o: ["500 vàng mỗi phút", "1.500 vàng mỗi phút", "900 vàng mỗi phút", "1.250 vàng mỗi phút"], a: 3, e: "15.000 ÷ 12 = 1.250 vàng/phút, gấp 2,5 lần bản PC (15.000 ÷ 30 = 500)." },
      { q: "Hệ thống điểm uy tín chủ yếu bảo vệ điều gì?", o: ["Trận đấu của những người chơi còn lại", "Doanh thu bán trang phục của nhà phát hành", "Thứ hạng của người chơi đang dẫn đầu mùa", "Tốc độ ghép trận ở giờ cao điểm buổi tối"], a: 0, e: "Một người bỏ trận phá hỏng trận của 9 người khác. Uy tín hạn chế quyền vào xếp hạng của người vi phạm và cho họ đường quay lại khi chơi tốt." },
      { q: "Khi đưa một game hành động nhập vai lên điện thoại, nên đổi gì ở đòn mạnh của trùm?", o: ["Bỏ hẳn đòn mạnh vì người chơi khó né", "Giữ y nguyên thời gian báo đòn như bản PC", "Báo trước lâu hơn một chút, thấy rõ hơn", "Cho người chơi bất tử khi trùm ra đòn"], a: 2, e: "Màn hình nhỏ và ngón tay che một phần, nên báo đòn cần rõ và dài hơn một chút (ví dụ 0,5 → 0,7 giây) để giữ cảm giác công bằng." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.t9 = {
    ex: { title: "Phiếu 10 phút đầu mẫu của một game hành động một ngón tay", html: `
<p><b>Game:</b> một game hành động roguelite màn hình dọc, chơi ngày đầu tiên, điện thoại tầm trung.</p>
<ul><li>Được điều khiển lúc 0:20; thấy vui lúc 1:10 (lần chọn kỹ năng đầu tiên); quảng cáo đầu tiên lúc 6:30 (đề nghị hồi sinh khi chết ở phòng trùm); cửa hàng xuất hiện lúc 8:00.</li>
<li><b>Câu hỏi của ngón tay:</b> né hay bắn?</li>
<li><b>Năng lượng:</b> mỗi lượt tốn 5, trần 20, hồi 1 điểm mỗi 12 phút → không trả tiền chơi được khoảng 4 lượt mỗi lần quay lại.</li></ul>
<p><b>Quyết định:</b> hồi sinh bằng quảng cáo có thưởng ở phòng trùm. <b>Thay vì:</b> quảng cáo xen ngang sau mỗi lần chết. <b>Vì sao hiệu quả:</b> người chơi tự chọn, đúng lúc muốn thêm cơ hội. <b>Cái giá:</b> nếu trùm khó bất thường, người chơi nghi game cố ép xem quảng cáo. <b>Độ chắc:</b> thấy tận mắt, 3 lượt.</p>` },
    steps: [
      "Cài một game hành động mobile chơi một tay, quay màn hình 10 phút đầu",
      "Ghi các mốc: được điều khiển, thấy vui, quảng cáo đầu tiên, cửa hàng đầu tiên",
      "Viết câu hỏi của ngón tay trong một dòng và vẽ vòng trong lượt, vòng ngoài",
      "Liệt kê mọi điểm đặt quảng cáo và mua hàng; đánh dấu cái tự chọn, cái bị ép; tính số lượt mỗi ngày nếu không trả tiền",
      "Thiết kế lại một điểm gây khó chịu nhất cho game của bạn, có con số"
    ],
    fields: [["Game đã chọn và các mốc 10 phút đầu", "", 4], ["Câu hỏi của ngón tay, vòng trong lượt và vòng ngoài", "", 5], ["Điểm đặt quảng cáo, mua hàng và nhịp năng lượng", "", 5], ["Thiết kế lại cho game của bạn (có số liệu)", "", 4]],
    check: ["Các mốc có giờ phút cụ thể, ghi rõ phiên bản và ngày chơi", "Câu hỏi của ngón tay viết được trong một dòng", "Mỗi điểm quảng cáo ghi rõ người chơi tự chọn hay bị ép", "Số lượt mỗi ngày được tính lại từ chi phí, tốc độ hồi và trần", "Phần thiết kế lại có lý do gắn với hoàn cảnh chơi trên điện thoại"]
  };
  G.practice.t10 = {
    ex: { title: "Bảng “PC → điện thoại” mẫu cho một game hành động", html: `
<table><tr><th>Thứ trong bản gốc</th><th>Quyết định</th><th>Vì sao</th><th>Cái giá</th></tr>
<tr><td>Trận trùm 6 phút</td><td>Rút ngắn còn 3 phút</td><td>Vừa một phiên ngắn</td><td>Bớt một giai đoạn của trùm</td></tr>
<tr><td>Ngắm bằng chuột</td><td>Tự động hoá: chạm tự nhắm trong nón 60°, kéo để ngắm tay</td><td>Ngón tay không chính xác</td><td>Đôi khi nhắm sai mục tiêu</td></tr>
<tr><td>Né bằng phím Shift</td><td>Giữ, thành nút lớn trong cung kỹ năng</td><td>Vuốt dễ nhầm với di chuyển</td><td>Tốn thêm một chỗ trên màn hình</td></tr>
<tr><td>Kho đồ mở giữa trận</td><td>Bỏ, chỉ đổi đồ trước trận</td><td>Mở màn hình giữa trận là chết</td><td>Bớt chiến thuật ứng biến</td></tr></table>
<p><b>Phép thử tự nhắm:</b> hai quái, một gần một ít máu; ưu tiên “gần nhất” đánh con gần, ưu tiên “ít máu” đánh con ít máu (5/5 lần). <b>Thông số mang về:</b> báo đòn 0,7 giây, ghi nhận né 9 khung, nút tối thiểu 44 × 44 điểm.</p>` },
    steps: [
      "Chơi 5 trận một MOBA di động (hoặc một game được thu nhỏ từ PC)",
      "Lập bảng “PC → điện thoại” ít nhất 6 dòng: giữ, rút ngắn, tự động hoá hay bỏ",
      "Làm phép thử tự nhắm với hai cài đặt ưu tiên khác nhau; bấm giờ các mốc của 5 trận",
      "Liệt kê màn hình ngoài trận và ghi màn hình nào phục vụ người chơi, màn hình nào phục vụ doanh thu",
      "Viết 3 quy tắc điều khiển cảm ứng cho một game hành động nhập vai của bạn, mỗi quy tắc một thông số"
    ],
    fields: [["Bảng “PC → điện thoại” (ít nhất 6 dòng)", "", 6], ["Phép thử tự nhắm và nhịp 5 trận", "", 4], ["Màn hình ngoài trận và chỗ tiền chạm vào", "", 4], ["3 quy tắc điều khiển cảm ứng cho game của bạn (có thông số)", "", 4]],
    check: ["Mỗi dòng của bảng có quyết định, lý do và cái giá", "Phép thử tự nhắm làm với ít nhất hai cài đặt và ghi kết quả", "Nhịp trận có số liệu thật từ 5 trận, không ước chừng", "Mỗi quy tắc điều khiển có một con số cụ thể (giây, khung, độ, kích thước)"]
  };

  G.fieldHelp = G.fieldHelp || {};
  Object.assign(G.fieldHelp, {
    t9: [
      ["Bạn chơi game gì, bản nào? Phút giây nào bạn được điều khiển, thấy vui, gặp quảng cáo, gặp cửa hàng?", "Một game sinh tồn quái tràn, màn hình dọc, ngày đầu.\nĐiều khiển: 0:15. Vui: 0:50 (kỹ năng đầu).\nQuảng cáo: 4:00 (nhân đôi thưởng). Cửa hàng: 5:30."],
      ["Ngón tay trả lời câu hỏi gì? Một lượt có những bước nào? Ngoài lượt, người chơi nâng cấp gì?", "Câu hỏi: đi đâu để không bị vây?\nTrong lượt: chạy → nhặt kinh nghiệm → chọn kỹ năng → trùm.\nNgoài lượt: vàng → nâng trang bị → màn khó hơn."],
      ["Quảng cáo và mua hàng xuất hiện ở đâu, lúc nào? Cái nào tự chọn, cái nào bị ép? Mỗi ngày chơi được mấy lượt nếu không trả tiền?", "Hồi sinh bằng quảng cáo (tự chọn); nhân đôi thưởng (tự chọn); gói ưu đãi bật ra sau trận thua (bị ép).\nNăng lượng: trần 30, mỗi lượt 5, hồi 1 điểm mỗi 10 phút → 6 lượt mỗi bình đầy."],
      ["Bạn đổi điểm nào cho game của mình? Vì sao? Con số mới là gì?", "Bỏ gói ưu đãi bật ra sau trận thua; chuyển sang sau trận thắng đầu tiên trong ngày. Ngày đầu không tốn năng lượng cho 5 lượt đầu."]
    ],
    t10: [
      ["Với mỗi thứ trong bản PC của thể loại, game di động giữ, rút ngắn, tự động hoá hay bỏ? Vì sao? Mất gì?", "Độ dài trận: rút ngắn còn khoảng 15 phút → vừa giờ nghỉ → ít lật kèo.\nCửa hàng: tự động hoá bằng nút mua nhanh → không rời mắt khỏi trận → ít hiểu vì sao chọn đồ."],
      ["Game tự nhắm ai khi bạn chạm nhanh? Đổi cài đặt thì sao? 5 trận của bạn có các mốc nào?", "Ưu tiên gần nhất: đánh con lính gần thay vì tướng (3/5 lần). Ưu tiên ít máu: luôn đánh tướng ít máu.\nGiao tranh đầu: phút 3–4. Trụ đầu vỡ: phút 6–8. Kết thúc: phút 14–19."],
      ["Có những màn hình nào trước và sau trận? Màn hình nào để người chơi vui, màn hình nào để bán hàng?", "Phục vụ người chơi: xếp hạng, lịch sử trận, luyện tập.\nPhục vụ doanh thu: cửa hàng trang phục, vòng quay, gói nạp đầu.\nCả hai: nhiệm vụ hằng ngày, sự kiện."],
      ["Bạn mang 3 quy tắc nào về game hành động của mình? Mỗi quy tắc có con số nào?", "1. Chạm tự nhắm trong nón 60°, tầm 8 m.\n2. Báo đòn mạnh của trùm 0,7 giây (bản PC 0,5).\n3. Nút né không nhỏ hơn 44 × 44 điểm, ghi nhận bấm sớm 9 khung."]
    ]
  });

  G.references = G.references || {};
  G.references.t9 = {
    play: ["Archero (một ngón tay, chọn kỹ năng, năng lượng, trang bị giữa các lượt)", "Survivor.io (cùng nhà làm game, đổi phòng nhỏ thành bãi quái tràn)", "Vampire Survivors (luôn tự tấn công, so sánh quyết định trong tay)", "Candy Crush Saga (hệ thống mạng, so sánh với năng lượng)"],
    read: ["How Do Users Really Hold Mobile Devices? – Steven Hoober (cách cầm điện thoại, vùng ngón cái)", "Tìm: hybrid-casual game design (khái niệm vỏ casual lõi mid-core)", "Tìm: rewarded ads placement mobile games (cách đặt quảng cáo có thưởng)"]
  };
  G.references.t10 = {
    play: ["Liên Quân Mobile / Arena of Valor (điều khiển cảm ứng, uy tín, xếp hạng)", "Mobile Legends: Bang Bang (cùng khung, so sánh điều khiển và thị trường)", "League of Legends: Wild Rift (Riot thu nhỏ MOBA PC của chính mình)", "League of Legends hoặc Dota 2 trên PC (bản gốc của thể loại để lập bảng so sánh)"],
    read: ["Human Interface Guidelines – Apple (kích thước vùng chạm tối thiểu)", "How Do Users Really Hold Mobile Devices? – Steven Hoober", "Tìm: Wild Rift dev diary controls (nhật ký phát triển về điều khiển cảm ứng)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      tmbArchero: { t: "Archero (game)", by: "Habby", y: 2019 },
      tmbSurvivor: { t: "Survivor.io (game)", by: "Habby", y: 2022 },
      tmbVampire: { t: "Vampire Survivors (game)", by: "poncle", y: 2022 },
      tmbAov: { t: "Arena of Valor / Lien Quan Mobile (game)", by: "TiMi Studio Group, Tencent Games", y: 2016 },
      tmbMlbb: { t: "Mobile Legends: Bang Bang (game)", by: "Moonton", y: 2016 }
    });
    I.t9 = { tags: ["goc", "nganh", "minh-hoa", "thay-doi"], src: [S.tmbArchero, S.tmbSurvivor, S.tmbVampire, S.mbHoober, S.sdtGames, S.kivetz06, S.zeigarnik, S.ferster].filter(Boolean) };
    I.t10 = { tags: ["goc", "nganh", "minh-hoa", "thay-doi"], src: [S.tmbAov, S.tmbMlbb, S.mbFitts, S.mbHoober, S.mbHig, S.sdtGames, S.weiner85, S.yee06, S.elo].filter(Boolean) };
  }
})();
