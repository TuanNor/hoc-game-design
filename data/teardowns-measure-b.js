// Khoá "Mổ xẻ game", phần thực hành B: So sánh hai game cùng cơ chế, Threes! và 2048 (t12).
// Bài phương pháp: khung so sánh 7 hàng, một bản so sánh hoàn chỉnh, cách biến so sánh thành quyết định cho game của mình.
// Luật và mốc thời gian của game thật đã tra cứu; “Bến Đèn” và số liệu của nó là minh hoạ.
window.GD = window.GD || {};
GD.teardowns = GD.teardowns || [];
(function () {
  const G = window.GD;
  const add = (l) => { if (!G.teardowns.find((x) => x.id === l.id)) G.teardowns.push(l); };

  add({
    id: "t12", lane: "teardown", tier: 3, time: "60 phút",
    title: "So sánh hai game cùng cơ chế: Threes! và 2048",
    summary: "Đặt hai game có chung lõi cạnh nhau thì từng quyết định thiết kế hiện ra rất rõ. Bài này đưa một khung so sánh 7 hàng dùng được cho mọi cặp game, làm trọn một bản so sánh Threes! và 2048 (cách trượt, luật gộp, ô kế tiếp, điểm, kết thúc, giá bán), rồi biến nó thành một quyết định cho game của bạn.",
    goals: [
      "Giải thích vì sao so sánh hai game chung cơ chế làm lộ ra quyết định thiết kế, và nó không chứng minh được điều gì",
      "Chọn được một cặp game hợp lý và khoá phạm vi so sánh trước khi chơi",
      "Điền khung 7 hàng: sự thật ở A, sự thật ở B, hệ quả, bằng chứng, độ chắc",
      "Biến một điểm khác nhau thành quyết định cho game của mình, có số đo và điều kiện đổi ý"
    ],
    body: `
<h3>Vì sao đặt hai game cạnh nhau</h3>
<p>Khi mổ một game, bạn dễ coi mọi thứ trong đó là hiển nhiên: “ô trượt một bước, thì nó là vậy”. Đặt cạnh một game có cùng lõi mà ô trượt tới tận tường, bạn thấy ngay đó là một <b>lựa chọn</b>, và hỏi được: chọn thế thì được gì, mất gì?</p>
<p>Phần giống nhau đóng vai cái nền. Threes! và 2048 đều có bảng 4 × 4, vuốt bốn hướng, gộp ô để ra số lớn hơn, hết nước đi thì thua. Nền gần như đứng yên, nên khác biệt trong cách chơi có ít nguyên nhân để nghi hơn.</p>
<div class="deep"><b>Giới hạn phải nhớ.</b> “Gần như đứng yên” không phải là đứng yên. Hai game này khác nhau cùng lúc ở luật, hình, giá, nền tảng và thời điểm ra mắt. Vì vậy bạn <b>không thể</b> nói “2048 lan nhanh vì ô trượt hết cỡ”: có ít nhất bốn nguyên nhân khác đi kèm. So sánh cho bạn giả thuyết tốt. Tự chơi hai game rồi so cũng không phải thử nghiệm A/B; muốn biết thử nghiệm thật cần gì, đọc bài “Thử nghiệm A/B và kết luận cho đúng”. Nhật ký của riêng bạn là mẫu gồm một người.</div>

<h3>Chọn cặp và khoá phạm vi</h3>
<ol>
<li><b>Chung lõi:</b> tả được vòng lặp của cả hai bằng một câu. Không viết nổi một câu chung thì cặp này quá xa nhau.</li>
<li><b>Khác ít nhất ba điểm trong luật,</b> không chỉ khác hình vẽ.</li>
<li><b>Cùng điều kiện chơi:</b> cùng máy, cùng số ván, đổi thứ tự (A, B, B, A) để tay quen game này không làm lệch game kia. Ghi phiên bản và ngày chơi.</li>
<li><b>Một câu hỏi duy nhất:</b> “Hai game bắt tôi nghĩ khác nhau thế nào trong một nước đi?” tốt hơn “Game nào hay hơn?”.</li>
<li><b>Có điểm dừng:</b> ví dụ 4 ván mỗi game, tối đa 60 phút chơi và 60 phút viết.</li>
</ol>

<h3>Khung so sánh 7 hàng</h3>
<p>Bạn vẫn ghi nhật ký từng game theo mẫu ở bài “Phân tích game như một designer”. Khung này là bước sau: ghép hai nhật ký lại. Mỗi hàng trả lời đủ năm cột.</p>
<table><tr><th>Hàng</th><th>Câu hỏi để điền hai cột sự thật (A và B)</th></tr>
<tr><td>1. Vòng lặp cốt lõi</td><td>Người chơi lặp lại chuỗi hành động nào, mỗi vòng mấy giây?</td></tr>
<tr><td>2. Luật</td><td>Cái gì được phép, cái gì bị cấm, máy thêm gì sau mỗi lượt?</td></tr>
<tr><td>3. Vai và cảm giác (fantasy/feel)</td><td>Hình, tiếng, chữ khiến mình thấy mình đang làm gì?</td></tr>
<tr><td>4. Tiến trình và ngõ cụt</td><td>Đi lên bằng gì, kẹt vì đâu, kết thúc ra sao?</td></tr>
<tr><td>5. Độ khó</td><td>Khó lên từ đâu: luật, may rủi hay tốc độ? Lỗi nào giết mình?</td></tr>
<tr><td>6. Điều khiển và phút đầu</td><td>Mấy giây thì chơi được, mấy phút thì hiểu luật?</td></tr>
<tr><td>7. Mô hình kinh doanh</td><td>Trả tiền lúc nào, bằng gì, chơi ở đâu?</td></tr></table>
<p>Ba cột còn lại: <b>Hệ quả</b> (khác nhau đó làm người chơi hành động khác đi thế nào), <b>Bằng chứng</b> (nhật ký, luật, nguồn đọc được), <b>Độ chắc</b>. Chấm độ chắc theo ba mức: <b>cao</b> là ai thử lại cũng thấy; <b>vừa</b> là suy luận hợp lý từ luật; <b>thấp</b> là phỏng đoán hoặc lời của một bên có lợi ích.</p>

<h3>Bản mẫu: nhật ký năm nước đi</h3>
<p>Trước khi điền khung, thử vài thế bàn nhỏ. Dưới đây là một hàng ngang bốn ô, luôn vuốt sang trái, dấu _ là ô trống, chưa tính ô mới do máy thêm.</p>
<table><tr><th>Game</th><th>Trước</th><th>Sau</th><th>Số lần gộp</th><th>Vì sao</th></tr>
<tr><td>Threes!</td><td>_ 3 3 _</td><td>3 3 _ _</td><td>0</td><td>Mỗi ô chỉ đi một bước; chưa ô nào bị chặn nên chưa gộp</td></tr>
<tr><td>2048</td><td>_ 2 2 _</td><td>4 _ _ _</td><td>1</td><td>Ô chạy tới tường, ô sau đâm vào ô trước</td></tr>
<tr><td>Threes!</td><td>3 3 3 3</td><td>6 3 3 _</td><td>1</td><td>Cặp sát tường gộp, hai ô sau chỉ dịch một bước</td></tr>
<tr><td>2048</td><td>2 2 2 2</td><td>4 4 _ _</td><td>2</td><td>Hai cặp gộp cùng lúc; ô vừa gộp không gộp tiếp trong lượt đó</td></tr>
<tr><td>Threes!</td><td>1 1 2 3</td><td>1 3 3 _</td><td>1</td><td>1 với 1 không gộp nên thành vật chặn; 2 gộp vào số 1 thứ hai</td></tr></table>
<p><b>Đọc ra:</b> với bốn ô bằng nhau, một lần vuốt ở 2048 giải phóng 2 ô trống, ở Threes! chỉ 1. Cùng một động tác tay, lượng chỗ trống lấy lại khác nhau gấp đôi. Chỗ trống chính là “máu” của người chơi trong loại game này.</p>

<h3>So sánh hoàn chỉnh: Threes! và 2048</h3>
<p>A là Threes! (Sirvo, iOS, 6/2/2014). B là bản 2048 trên web của Gabriele Cirulli (9/3/2014), vì mã nguồn mở cho phép kiểm luật tận nơi. Các bản 2048 khác có thể khác.</p>
<table><tr><th>Điểm so</th><th>Threes! (A)</th><th>2048 (B)</th><th>Hệ quả</th><th>Bằng chứng</th><th>Độ chắc</th></tr>
<tr><td>Di chuyển (hàng 1, 2)</td><td>Mỗi lần vuốt, ô nào đi được thì đi đúng một bước</td><td>Ô trượt xa hết mức có thể</td><td>A: chỉnh được từng ô, vị trí lẻ có ý nghĩa. B: bàn dồn về một phía, thấy kết quả lớn ngay</td><td>Thử các hàng ở trên</td><td>Cao</td></tr>
<tr><td>Luật gộp (2)</td><td>1 + 2 = 3; từ 3 trở lên thì hai ô bằng nhau</td><td>Mọi cặp bằng nhau</td><td>A: hai số 1 cạnh nhau là vật cản, phải giữ cân bằng 1 và 2. B: một luật dùng cho mọi ô</td><td>Luật trong game</td><td>Cao</td></tr>
<tr><td>Ô kế tiếp (2, 5)</td><td>Báo trước loại ô: 1, 2 hoặc từ 3 trở lên; ô trắng lớn có dấu “+”</td><td>Không báo; 90% ra 2, 10% ra 4</td><td>A: chuẩn bị chỗ đón. B: chừa chỗ phòng xa</td><td>Ô báo trên màn hình; mã nguồn</td><td>Cao</td></tr>
<tr><td>Chỗ ô mới (2, 5)</td><td>Vào từ mép đối diện hướng vuốt, ở một hàng hoặc cột vừa dịch</td><td>Ô trống bất kỳ, ngẫu nhiên</td><td>A: vuốt cũng là chọn vùng ô mới rơi. B: ô nhỏ có thể chui vào giữa đống ô lớn</td><td>Chơi thử; mã nguồn</td><td>Cao</td></tr>
<tr><td>Điểm (4)</td><td>Tính từ các ô còn trên bàn khi hết ván; ô 1, 2 được 0; mỗi bậc gấp ba: 3, 9, 27, 81, 243…</td><td>Mỗi lần gộp cộng ngay giá trị ô mới</td><td>A: thưởng cho bàn cuối ván. B: thưởng tức thì cho từng lần gộp</td><td>Bảng điểm người chơi tính ra; mã nguồn</td><td>Cao</td></tr>
<tr><td>Kết thúc (4)</td><td>Hết nước đi. Gộp được hai ô 6.144 thì ván cũng kết thúc</td><td>Hết nước đi. Ra ô 2048 thì báo thắng, được chơi tiếp</td><td>A: hầu như ai cũng kết thúc bằng thua, đuổi kỷ lục. B: có vạch đích rõ, đặt ngay trong tên game</td><td>Luật trong game</td><td>Cao</td></tr>
<tr><td>Học nhanh và độ sâu (5, 6)</td><td>Hai luật gộp, có phần dạy riêng</td><td>Một luật gộp, giới thiệu bằng một câu</td><td>B dễ vào hơn; A bắt cân nhiều thứ hơn mỗi nước</td><td>Đếm luật; nhật ký của bạn</td><td>Vừa</td></tr>
<tr><td>Giọng điệu (3)</td><td>Ô có mặt, có tiếng nói, mỗi số một tính cách</td><td>Ô phẳng, đổi màu theo số, không nhân vật</td><td>A: gặp nhân vật mới cũng là phần thưởng. B: con số là phần thưởng, nhìn lướt là đọc được</td><td>Chơi hai game</td><td>Sự thật: cao. Hệ quả: vừa</td></tr>
<tr><td>Giá và cách phát hành (7)</td><td>1,99 USD lúc ra mắt; bản miễn phí đổi quảng cáo lấy lượt chơi từ 6/2015</td><td>Miễn phí, mở trình duyệt là chơi, mã nguồn mở (giấy phép MIT)</td><td>B: gửi một đường dẫn là người khác chơi được ngay. A: có tiền từ từng người mua</td><td>Báo chí thời đó; kho mã nguồn</td><td>Sự thật: cao. Tác động tới độ lan: thấp</td></tr></table>

<h3>Đi sâu ba điểm khác nhau</h3>
<p><b>Thông tin về ô kế tiếp là một cái núm vặn.</b> Threes! còn cho giữ ngón tay để xem trước kết quả cú vuốt. Trong thư từ phát triển mà đội Threes! công bố, tháng 12/2013 bạn bè chơi thử phát hiện cách dồn ô vào một góc quá mạnh. Đội thử hai thay đổi nhỏ: không cho thêm ô nếu không ô nào dịch được, và giấu con số của ô trắng sắp tới. Sau đó họ trả lại một ít thông tin bằng dấu “+”. Đây là loại bằng chứng quý: thấy được quyết định, lý do và lần chỉnh lại.</p>
<p><b>Điểm nói cho người chơi biết điều gì đáng làm.</b> Ở Threes!, hai ô 48 đáng 243 + 243 = 486 điểm; gộp thành 96 thì được 729, gấp 1,5 lần. Ở 2048, gộp hai ô 64 cộng ngay 128. Cả hai đều khuyến khích gộp, nhưng một bên trả lương cuối ván, một bên trả từng lần.</p>
<p><b>Độ sâu phải nói cho cẩn thận.</b> Ở 2048, mỗi lượt máy thêm trung bình 0,9 × 2 + 0,1 × 4 = 2,2 vào tổng các ô, và gộp không làm tổng đổi. Muốn có ô 2048 cần khoảng 2048 ÷ 2,2 ≈ 931 lượt. Như vậy game có đích nhưng không hề ngắn. Đội Threes! viết rằng 2048 hỏng về thiết kế vì hai người họ thắng ngay lần đầu; đó là lời của một bên trong cuộc, nên ghi độ chắc thấp cho tới khi bạn tự thử.</p>

<h3>Chuyện sao chép: chỉ ghi điều có tài liệu</h3>
<ul>
<li>Đội Threes! kể làm game trong 14 tháng và công bố khoảng 45.000 chữ thư từ. Theo họ, 1024 ra ngày 27/2/2014, 21 ngày sau Threes!; 2048 đến khoảng mười ngày sau đó.</li>
<li>Kho mã nguồn 2048 ghi rõ: đây là bản làm theo 1024, dựa trên một bản 2048 của Saming, và gián tiếp lấy cảm hứng từ Threes!. Cirulli nói khi làm game thì chưa biết tới Threes!, và không thu tiền người chơi (trang có nút ủng hộ).</li>
<li>Đội Threes! viết rằng họ buồn vì game bị gọi là bản nhái của 2048. Họ không phản đối việc học theo nhau, nhưng mong người gốc có thời gian hưởng thành quả trước.</li>
</ul>
<p>Hai lời kể này không loại trừ nhau. Khi viết so sánh, bạn ghi ai nói gì, ở đâu, và không đoán động cơ. Câu hỏi có ích cho designer là: lõi của mình đơn giản tới mức nào, và phần nào của game khó làm lại trong một cuối tuần?</p>

<h3>Từ khác biệt tới quyết định: ví dụ “Bến Đèn”</h3>
<p>Game giả định: <b>Bến Đèn</b>, giải đố kinh dị trên lưới 5 × 5. Bạn đẩy bè đèn trên kênh nước; hai bè cùng màu nhập lại thì sáng hơn, còn vùng tối để thứ dưới nước bò gần. Câu hỏi: bè trôi <b>một ô</b> hay <b>tới khi bị chặn</b>?</p>
<p>So sánh ở trên cho giả thuyết: trôi một ô thì chậm mà người chơi nhận ra lỗi của mình; trôi hết cỡ thì nhanh mà khó biết sai ở đâu. Làm hai bản giấy, tự chơi mỗi bản 5 ván, đổi thứ tự (số liệu minh hoạ):</p>
<table><tr><th>Số đo</th><th>Bản 1: một ô</th><th>Bản 2: hết cỡ</th></tr>
<tr><td>Số lần đẩy 5 ván</td><td>62, 48, 75, 55, 60 (tổng 300)</td><td>88, 140, 70, 112, 90 (tổng 500)</td></tr>
<tr><td>Tổng thời gian</td><td>1.500 giây</td><td>1.000 giây</td></tr>
<tr><td>Trung bình mỗi ván</td><td>5 phút</td><td>3 phút 20 giây</td></tr>
<tr><td>Giây mỗi lần đẩy</td><td>1.500 ÷ 300 = 5</td><td>1.000 ÷ 500 = 2</td></tr>
<tr><td>Ván thua chỉ ra được cú đẩy sai</td><td>4/5</td><td>2/5</td></tr></table>
<p><b>Quyết định:</b> chọn trôi một ô, vì game kinh dị này cần người chơi ngẫm và tự trách mình, và ván mục tiêu dài 4–6 phút. <b>Cái giá:</b> mất cảm giác dồn cả bàn đã tay. <b>Bù lại:</b> tiếng nước và ánh đèn đổi rõ ở từng bước. <b>Điều kiện đổi ý:</b> mời 5 người chơi thử; nếu dưới 3 người chỉ ra được cú đẩy sai, hoặc ván trung bình quá 7 phút, mở lại câu hỏi. Đây vẫn là mẫu một người, nên quyết định chỉ đủ để làm bản thử tiếp theo.</p>

<h3>Các cặp khác để tự làm</h3>
<table><tr><th>Thể loại</th><th>Cặp</th><th>Câu hỏi nên soi</th></tr>
<tr><td>Xếp 3 (match-3)</td><td>Candy Crush Saga và Royal Match</td><td>Khi còn thiếu một nước, game làm gì trong 10 giây tiếp theo?</td></tr>
<tr><td>Tự bắn (auto-shooter)</td><td>Vampire Survivors và Archero</td><td>Vừa đi vừa bắn hay đứng yên mới bắn: ngón cái phải quyết định gì?</td></tr>
<tr><td>MOBA</td><td>Liên Quân Mobile và Wild Rift</td><td>Ba phút đầu mỗi game bắt người mới học mấy thứ?</td></tr>
<tr><td>Nhàn rỗi (idle)</td><td>Cookie Clicker và AdVenture Capitalist</td><td>Khi nào người chơi thôi bấm tay, và lý do quay lại là gì?</td></tr></table>

<h3>Lỗi hay gặp</h3>
<ul>
<li><b>Liệt kê mà không có hệ quả.</b> “A có mặt cười, B thì không” mới là nửa câu. Thêm: “nên người chơi A…”. Không điền nổi thì xoá hàng đó.</li>
<li><b>Chọn người thắng bằng lượt tải.</b> 2048 được tường thuật có hơn 4 triệu lượt khách trong chưa đầy một tuần; Threes! được Apple chọn là game iPhone hay nhất năm 2014. Hai con số đo hai thứ khác nhau, và không số nào chấm điểm luật chơi.</li>
<li><b>Thiên lệch kẻ sống sót (survivorship bias):</b> chỉ nhìn game còn được nhắc tên. Nhiều game gộp số cũng miễn phí, cũng đơn giản mà không ai nhớ. Hãy tìm thêm một game cùng lõi đã chìm và hỏi nó có đặc điểm “bí quyết” kia không.</li>
<li><b>Dồn công cho một khác biệt.</b> Đổi “vì” thành “có thể góp phần”, rồi viết ra hai nguyên nhân khác.</li>
</ul>

<h3>Phiếu so sánh một trang</h3>
<pre>CẶP GAME / PHIÊN BẢN / NGÀY CHƠI / MÁY:
LÕI CHUNG (một câu):
CÂU HỎI DUY NHẤT:
SỐ VÁN MỖI GAME, THỨ TỰ CHƠI:

HÀNG            | A | B | HỆ QUẢ | BẰNG CHỨNG | ĐỘ CHẮC
1 Vòng lặp      |   |   |        |            |
2 Luật          |   |   |        |            |
3 Vai, cảm giác |   |   |        |            |
4 Tiến trình    |   |   |        |            |
5 Độ khó        |   |   |        |            |
6 Phút đầu      |   |   |        |            |
7 Kinh doanh    |   |   |        |            |

BA KHÁC BIỆT ĐÁNG GIÁ NHẤT:
ĐIỀU KHÔNG KẾT LUẬN ĐƯỢC, VÌ:
QUYẾT ĐỊNH CHO GAME CỦA TÔI:
CÁI GIÁ:
SỐ ĐO VÀ ĐIỀU KIỆN ĐỔI Ý:</pre>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<p><b>Học mà không chép phần thể hiện.</b> Mang về <i>câu hỏi và quan hệ nhân quả</i> (“báo trước ô kế tiếp thì người chơi lập kế hoạch”), không mang về hình, tên, chữ, âm thanh, bố cục màn hình hay cả bộ luật cùng con số. Ba bước thực tế:</p>
<ol><li>Viết bài học thành một câu không nhắc tên game nào.</li>
<li>Gập nhật ký lại, thiết kế từ câu đó và từ chủ đề của mình.</li>
<li>Mở lại đặt cạnh nhau: nếu người lạ tưởng là cùng một game, bạn phải đổi tiếp. Ghi tên game đã học trong phần cảm ơn hoặc tài liệu.</li></ol>
<p>Ranh giới pháp lý khác nhau theo từng nước; khi định phát hành, hãy hỏi người có chuyên môn.</p></div>

<h3>Bảng kiểm</h3>
<ul><li>Tả được lõi chung bằng một câu</li><li>Bảy hàng đều có hệ quả, bằng chứng và độ chắc</li><li>Có ít nhất ba thế bàn hoặc tình huống thử lại được, kèm số</li><li>Có một dòng ghi điều không kết luận được</li><li>Quyết định cho game của mình có cái giá và điều kiện đổi ý</li></ul>`,
    takeaways: [
      "Phần chung làm nền, phần khác lộ ra quyết định; nhưng nhiều thứ khác nhau cùng lúc nên so sánh chỉ cho giả thuyết",
      "Một khác biệt chỉ có giá trị khi đi kèm hệ quả, bằng chứng và độ chắc",
      "Threes! và 2048 chung bảng và cú vuốt, nhưng khác về độ chính xác, thông tin, chỗ rơi ô mới và lúc trả thưởng",
      "Mang về câu hỏi và quan hệ nhân quả, đừng mang về hình, chữ, tên hay nguyên bộ luật"
    ],
    exercise: "Tối nay, chọn một cặp game miễn phí cùng lõi (hoặc chính Threes! bản miễn phí và 2048). Chơi mỗi game 4 ván theo thứ tự A, B, B, A rồi lặp lại một lần nữa. Ghi ít nhất 5 tình huống có số, điền khung 7 hàng, rồi viết một quyết định cho game của bạn kèm cái giá và điều kiện đổi ý.",
    quiz: [
      { q: "Vì sao không thể kết luận “2048 lan nhanh nhờ ô trượt hết cỡ”?", o: ["Vì luật trượt của hai game thật ra giống nhau", "Vì giá, nền tảng và thời điểm cũng khác nhau", "Vì chỉ nhà phát triển mới được phép giải thích", "Vì game giải đố không thể lan nhanh nhờ luật chơi"], a: 1, e: "Nhiều thứ khác nhau cùng lúc: luật, giá, trình duyệt hay cửa hàng, thời điểm, hình ảnh. So sánh chỉ cho giả thuyết, không tách được công của một khác biệt." },
      { q: "Ở Threes!, ô 48 đáng 243 điểm và mỗi bậc gấp ba. Gộp hai ô 48 thành một ô 96 thì tổng điểm bàn tăng thêm bao nhiêu?", o: ["96 điểm", "486 điểm", "729 điểm", "243 điểm"], a: 3, e: "Trước khi gộp: 243 + 243 = 486. Sau khi gộp: 243 × 3 = 729. Tăng thêm 729 − 486 = 243 điểm." },
      { q: "Một hàng có bốn ô bằng nhau và gộp được, vuốt dọc theo hàng đó một lần. Chưa tính ô mới, hàng có thêm bao nhiêu ô trống?", o: ["Threes! thêm 1, 2048 thêm 2", "Threes! thêm 2, 2048 thêm 1", "Cả hai game đều thêm 2 ô", "Threes! thêm 0, 2048 thêm 3"], a: 0, e: "Giả sử bốn ô đều là 3 trong Threes!: chỉ cặp sát tường gộp, còn 6 3 3 _. Trong 2048, hai cặp cùng gộp: 2 2 2 2 thành 4 4 _ _." },
      { q: "Dòng nào trong bảng so sánh là dòng dùng được?", o: ["Threes! dễ thương hơn 2048 rất nhiều, ai cũng thích", "2048 có nhiều người chơi hơn nên luật của nó tốt hơn", "Threes! báo loại ô sắp tới, nên người chơi dọn chỗ đón", "Threes! có hai luật gộp, còn 2048 thì chỉ có một luật gộp"], a: 2, e: "Dòng này có sự thật và hệ quả lên hành vi, lại thử lại được. Dòng cuối đúng nhưng thiếu hệ quả; hai dòng còn lại là cảm tính hoặc lấy độ phổ biến làm bằng chứng." },
      { q: "Bạn học được từ Threes! rằng báo trước giúp người chơi lập kế hoạch. Cách mang về nào ổn nhất?", o: ["Giữ nguyên luật và số, chỉ thay toàn bộ hình vẽ", "Tự hỏi game mình nên báo trước điều gì, rồi thử", "Dùng lại ô có mặt cười nhưng đổi sang màu khác", "Chép bố cục màn hình rồi ghi tên game gốc ở cuối"], a: 1, e: "Mang về câu hỏi và quan hệ nhân quả, rồi thiết kế câu trả lời theo chủ đề của mình và chơi thử. Ba cách kia vẫn lấy phần thể hiện hoặc cả bộ luật của game khác." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.t12 = {
    ex: { title: "Phiếu so sánh mẫu, đã điền một phần", html: `
<p><b>Cặp:</b> Threes! và 2048 bản web. <b>Lõi chung:</b> vuốt bảng 4 × 4 để gộp ô thành số lớn hơn trước khi hết chỗ. <b>Câu hỏi:</b> mỗi nước đi, tôi phải nghĩ về điều gì? <b>Cách chơi:</b> 4 ván mỗi game, thứ tự A, B, B, A, làm hai lần (số đo cá nhân là minh hoạ).</p>
<table><tr><th>Hàng</th><th>A</th><th>B</th><th>Hệ quả</th><th>Bằng chứng</th><th>Độ chắc</th></tr>
<tr><td>Vòng lặp</td><td>Khoảng 4 giây mỗi nước</td><td>Khoảng 1,5 giây mỗi nước</td><td>A nghĩ từng nước, B chơi theo nhịp</td><td>Bấm giờ 50 nước: 200 giây và 75 giây</td><td>Vừa, một người chơi</td></tr>
<tr><td>Luật</td><td>1 chỉ gộp với 2</td><td>Mọi cặp bằng nhau gộp</td><td>A: hai số 1 kẹt thành vật cản</td><td>1 1 2 3 vuốt trái còn 1 3 3 _</td><td>Cao</td></tr>
<tr><td>Kinh doanh</td><td>Bán trả một lần lúc ra mắt</td><td>Miễn phí trên web</td><td>B dễ gửi cho bạn bè hơn</td><td>Giá 1,99 USD theo báo năm 2014</td><td>Sự thật cao, tác động thấp</td></tr></table>
<p><b>Không kết luận được:</b> vì sao 2048 lan nhanh, vì giá, nền tảng và luật khác nhau cùng lúc. <b>Quyết định cho game của tôi:</b> báo trước loại kẻ địch của đợt sau, không báo vị trí. <b>Cái giá:</b> bớt bất ngờ. <b>Đổi ý nếu:</b> dưới 3/5 người chơi thử nhìn vào ô báo.</p>` },
    steps: [
      "Chọn một cặp game chung lõi, viết lõi chung bằng một câu và một câu hỏi duy nhất",
      "Chơi mỗi game 4 ván, đổi thứ tự, ghi phiên bản, ngày chơi và thời gian từng ván",
      "Dựng ít nhất 5 tình huống nhỏ, ghi trước, sau, số đo và nguyên nhân",
      "Điền khung 7 hàng, mỗi hàng đủ hệ quả, bằng chứng và độ chắc",
      "Gạch chân 3 khác biệt đáng giá, viết một điều không kết luận được",
      "Viết một quyết định cho game của bạn, kèm cái giá và điều kiện đổi ý"
    ],
    fields: [["Cặp game, lõi chung, câu hỏi và cách chơi", "", 4], ["Nhật ký ít nhất 5 tình huống (trước, sau, số, nguyên nhân)", "", 6], ["Khung 7 hàng (A, B, hệ quả, bằng chứng, độ chắc)", "", 8], ["Điều không kết luận được và quyết định cho game của bạn", "", 5]],
    check: ["Lõi chung gói trong một câu, câu hỏi chỉ có một", "Mỗi tình huống có con số và nguyên nhân", "Không hàng nào thiếu hệ quả hoặc độ chắc", "Không dùng lượt tải để chọn game thắng", "Quyết định có cái giá và một con số khiến bạn đổi ý"]
  };

  G.fieldHelp = G.fieldHelp || {};
  Object.assign(G.fieldHelp, {
    t12: [
      ["Hai game nào, bản nào? Tả lõi chung bằng một câu được không? Bạn muốn trả lời câu hỏi gì, chơi mấy ván, theo thứ tự nào?", "Vampire Survivors và Archero, bản điện thoại, cùng một máy.\nLõi chung: di chuyển để sống sót, vũ khí tự bắn, lên cấp chọn kỹ năng.\nCâu hỏi: khi nào tôi dám đứng yên?\n4 lượt mỗi game, thứ tự A, B, B, A, làm hai lần."],
      ["Lúc đó tình huống thế nào? Bạn làm gì, kết quả ra sao, con số là bao nhiêu? Luật nào gây ra?", "Archero, phòng 6: 3 quái bắn cùng lúc, tôi đứng yên 2 giây, trúng 1 viên.\nVì sao: chỉ bắn khi dừng, nên muốn gây sát thương phải chịu rủi ro.\nVampire Survivors, phút 4: chạy liên tục 30 giây, vẫn hạ quái vì vũ khí tự đánh khi đi."],
      ["Ở từng hàng, A làm gì, B làm gì? Vì vậy người chơi hành động khác nhau thế nào? Bạn thấy ở đâu, chắc tới mức nào?", "Hàng 2, luật: A dừng mới bắn | B bắn cả khi đi | A phải chọn thời điểm, B phải chọn đường đi | nhật ký tình huống 1 và 2 | cao.\nHàng 5, độ khó: A khó vì đạn | B khó vì số quái | A nhìn viên đạn, B nhìn khoảng trống | 4 lượt mỗi game | vừa."],
      ["Có điều gì bạn muốn kết luận mà không đủ căn cứ? Bạn sẽ đổi gì trong game của mình, mất gì, và con số nào khiến bạn đổi ý?", "Không biết game nào giữ người chơi lâu hơn: tôi chỉ có nhật ký của mình.\nQuyết định: đòn mạnh của nhân vật chỉ nạp khi đứng yên 1 giây.\nCái giá: người mới dễ trúng đòn.\nĐổi ý nếu trên 3/5 người chơi thử không dùng đòn mạnh lần nào."]
    ]
  });

  G.references = G.references || {};
  G.references.t12 = {
    play: ["Threes! (bản trả tiền hoặc bản miễn phí Threes! Freeplay)", "2048 bản web của Gabriele Cirulli (play2048.co)", "Drop7 (giải đố số mà Asher Vollmer kể là nguồn cảm hứng)", "Vampire Survivors và Archero (cặp thứ hai để tập khung 7 hàng)"],
    read: ["Threes: thư từ phát triển – Asher Vollmer, Greg Wohlwend (asherv.com/threes/threemails; tìm đoạn tháng 12/2013 về cách dồn góc)", "Kho mã nguồn 2048 – Gabriele Cirulli (GitHub; đọc phần giới thiệu và file game_manager.js)", "2048 and the battle of the Threes clones – The Daily Dot (tường thuật năm 2014)"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      tmcThreemails: { t: "Threes: development emails and letter", by: "Asher Vollmer, Greg Wohlwend", y: 2014, url: "https://asherv.com/threes/threemails/" },
      tmc2048: { t: "2048 (game, source code)", by: "Gabriele Cirulli", y: 2014, url: "https://github.com/gabrielecirulli/2048" },
      tmcDailyDot: { t: "2048 and the battle of the Threes clones", by: "The Daily Dot", y: 2014, url: "https://dailydot.com/threes-2048-app-strategy-history" },
      tmcScoring: { t: "Threes Scoring", by: "Bitsplitting.org", y: 2014, url: "https://bitsplitting.org/2014/02/11/threes-scoring/" },
      tmcFreeThrees: { t: "Apple's iPhone game of the year Threes updates with free version", by: "Digital Trends", y: 2015, url: "https://www.digitaltrends.com/gaming/threes-free-version-on-ios-android/" },
      tmcWikiThrees: { t: "Threes", by: "Wikipedia", url: "https://en.wikipedia.org/wiki/Threes" },
      tmcWiki2048: { t: "2048 (video game)", by: "Wikipedia", url: "https://en.wikipedia.org/wiki/2048_(video_game)" }
    });
    I.t12 = {
      tags: ["goc", "nganh", "minh-hoa", "thay-doi"],
      src: [S.tmaThrees, S.tmc2048, S.tmcThreemails, S.tmcDailyDot, S.tmcScoring, S.tmcFreeThrees, S.tmcWikiThrees, S.tmcWiki2048].filter(Boolean),
      note: "Luật 2048 lấy theo bản web mã nguồn mở của Gabriele Cirulli; luật Threes! theo bài hướng dẫn, bảng điểm và mô tả công khai. Các bản cập nhật có thể khác. Nhận định của đội Threes! về 2048 được ghi là lời của họ. “Bến Đèn”, số đo cá nhân và mọi con số của chúng là minh hoạ, đã tính lại: 1.500 ÷ 300 = 5; 1.000 ÷ 500 = 2; 2048 ÷ 2,2 ≈ 931."
    };
  }
})();
