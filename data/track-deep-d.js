// Đào sâu bài chuyên ngành: Content, Technical, Lead.
(function (D) {

D("ct1", `
<h3>Senior làm khuôn khác junior ở chỗ nào</h3>
<p>Junior thường bắt đầu bằng việc nghĩ ra thật nhiều món đồ rồi mới tìm điểm chung. Senior làm ngược lại: viết <b>đặc tả khuôn</b> (template spec) trước, chốt nó với cả đội, rồi mới cho người khác “đổ” nội dung vào. Một đặc tả khuôn đủ dùng gồm năm phần:</p>
<ol>
<li><b>Các trục và giá trị của từng trục</b>, mỗi giá trị kèm một câu “nó đổi cách chơi thế nào”.</li>
<li><b>Ngân sách sức mạnh</b> (power budget): mỗi độ hiếm có bao nhiêu điểm, mỗi đặc tính “tốn” bao nhiêu điểm. Nhờ vậy hai người làm hai món khác nhau vẫn ra sức mạnh tương đương.</li>
<li><b>Tổ hợp cấm</b>: những ô không được tồn tại vì phá game hoặc vô nghĩa (ví dụ “băng làm chậm” trên vũ khí bắn liên thanh sẽ khoá cứng mọi con trùm).</li>
<li><b>Quy tắc tên và mô tả</b>: cấu trúc tên, độ dài mô tả tối đa, từ khoá bắt buộc dùng thống nhất (“làm chậm” chứ không lúc “giảm tốc”, lúc “đóng băng”).</li>
<li><b>Ví dụ chuẩn</b>: 3–5 món làm mẫu, mỗi món đi đủ mọi bước, để người mới bắt chước.</li>
</ol>
<p>Đánh đổi lớn nhất là <b>độ chặt của khuôn</b>. Khuôn quá chặt thì nội dung đều nhau, nhanh làm nhưng nhạt; khuôn quá lỏng thì mỗi món là một bài toán cân bằng riêng. Cách hay dùng: 80% nội dung đi đúng khuôn, 20% (thường là đồ huyền thoại) được “phá khuôn” có kiểm soát, nhưng vẫn phải khai báo mình phá ở điểm nào.</p>

<h3>Ví dụ làm mẫu: ngân sách sức mạnh cho vũ khí</h3>
<p>Khuôn vũ khí của một game hành động nhập vai, mỗi độ hiếm có số điểm cố định; mỗi 1 điểm không dùng cho đặc tính được đổi thành +2% sát thương.</p>
<table>
<tr><th>Độ hiếm</th><th>Điểm</th><th>Đặc tính (giá)</th><th>Điểm còn lại</th><th>Sát thương cộng thêm</th></tr>
<tr><td>Thường</td><td>10</td><td>Không có</td><td>10</td><td>+20%</td></tr>
<tr><td>Hiếm</td><td>20</td><td>Lửa gây cháy (6)</td><td>14</td><td>+28%</td></tr>
<tr><td>Hiếm</td><td>20</td><td>Băng làm chậm (8)</td><td>12</td><td>+24%</td></tr>
<tr><td>Sử thi</td><td>30</td><td>Băng (8) + hút máu (10)</td><td>12</td><td>+24%</td></tr>
<tr><td>Huyền thoại</td><td>40</td><td>Đặc tính riêng (25) + lửa (6)</td><td>9</td><td>+18%</td></tr>
</table>
<p>Đọc bảng thấy ngay một điều: món càng hiếm thì sức mạnh dồn vào đặc tính nhiều hơn là vào con số. Đó là chủ ý: đồ hiếm khác về <b>cách chơi</b>, không chỉ to hơn. Băng đắt hơn lửa vì khống chế mạnh hơn sát thương theo thời gian, nên khi chơi thử thấy băng vẫn quá mạnh, ta chỉ chỉnh <b>một con số</b> (giá của băng) và mọi món có băng tự cân lại.</p>
<p>Kiểm tra độ phủ: 6 loại vũ khí × 4 nguyên tố = 24 ô. Bản cập nhật có 36 món: trước hết mỗi ô một món (24), còn 12 món dồn vào các ô hợp với archetype đang muốn đẩy. Nếu ô nào có từ 4 món trở lên, đó là dấu hiệu trùng lặp cần xem lại.</p>

<h3>Senior duyệt khuôn của junior như thế nào</h3>
<ul>
<li>Lấy hai giá trị bất kỳ trên cùng một trục và hỏi: “Người chơi có đổi cách đánh khi đổi từ cái này sang cái kia không?” Nếu không, gộp lại.</li>
<li>Tính thử ngân sách của 3 món ngẫu nhiên. Nếu junior phải “ăn gian” để món nào đó hay, giá trong bảng đang sai.</li>
<li>Đọc to 10 cái tên liên tiếp. Tên ghép tự động thường ra những cụm buồn cười hoặc trùng nghĩa.</li>
<li>Hỏi về tổ hợp cấm: junior thường chưa nghĩ tới.</li>
</ul>

<div class="case"><b>Case study: Diablo II và Borderlands</b><p>Diablo II tạo hàng nghìn món đồ “ma thuật” và “hiếm” bằng cách ghép tên gốc với <b>tiền tố</b> và <b>hậu tố</b>; mỗi tiền tố, hậu tố gắn với một nhóm chỉ số trong một khoảng, và có điều kiện về cấp độ món đồ để đồ mạnh chỉ xuất hiện ở giai đoạn sau. Người chơi đọc tên là đoán được món đó cộng gì: đúng tinh thần “tên đoán được chức năng”. Borderlands đi thêm một bước: trục <b>hãng sản xuất</b> đổi hẳn cách dùng súng. Ví dụ ở Borderlands 2, súng của hãng Tediore bị ném đi như lựu đạn khi nạp đạn. Một trục như vậy đáng giá hơn mười trục chỉ cộng phần trăm.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Cân bằng từng món thay vì cân bằng giá.</b> Chỉnh tay từng món khiến bảng giá mất ý nghĩa; lần cập nhật sau không ai biết “chuẩn” là gì.</li>
<li><b>Thêm trục mới để giải quyết sự nhàm chán.</b> Mỗi trục nhân số tổ hợp lên, cũng nhân khối lượng kiểm tra và độ rối với người chơi. Thường nên làm giá trị trên trục cũ khác nhau hơn.</li>
<li><b>Khuôn không ghi phiên bản.</b> Đổi giá của băng mà không ghi ngày đổi, ba tháng sau sẽ có hai nhóm món theo hai luật khác nhau.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Mỗi giá trị trên trục có một câu “đổi cách chơi”.</li>
<li>Có bảng ngân sách, có giá cho từng đặc tính, có ghi phiên bản.</li>
<li>Có danh sách tổ hợp cấm.</li>
<li>Ma trận phủ không có ô trống ngoài ý muốn, không ô nào quá đông.</li>
<li>Có 3–5 ví dụ chuẩn đi đủ quy trình.</li>
</ul>`,
{ q: "Theo bảng ngân sách trong bài: đồ hiếm có 20 điểm, băng làm chậm giá 8 điểm, mỗi điểm còn lại là +2% sát thương. Cây cung hiếm có băng được cộng tối đa bao nhiêu sát thương?", o: ["+16%, vì 8 điểm nhân 2%", "+40%, vì băng không tốn điểm", "+24%, vì còn 12 điểm", "+20%, vì còn 10 điểm nhân 2%"], a: 2, e: "20 − 8 = 12 điểm còn lại, 12 × 2% = +24%. Giá của đặc tính được trừ trước, phần còn lại mới đổi ra sát thương." });

D("ct2", `
<h3>Senior bắt đầu từ “khung bộ”, không từ lá bài</h3>
<p>Ở các studio làm game bài, bộ bài được lên <b>khung</b> (set skeleton) trước khi có lá nào: một bảng các “ô trống” ghi độ hiếm, chi phí, vai trò (đánh, phòng thủ, rút bài, khống chế) và archetype mà ô đó phục vụ. Designer chỉ được điền lá vào ô. Nhờ khung, cả bộ cân về chi phí và vai trò ngay từ đầu; khi một lá bị cắt, ta biết chính xác phải thay bằng lá có vai trò gì.</p>
<p>Câu hỏi senior đặt ra không phải “lá này có hay không” mà là “<b>người chơi gặp lá này bao nhiêu lần</b>”. Với game mở gói (gói 10 lá), dùng khái niệm <b>as-fan</b>: số lá trung bình thuộc một nhóm nào đó xuất hiện trong một gói. Với game rút thưởng sau trận (kiểu roguelike xây bộ bài), câu hỏi tương ứng là: trong một lượt chơi, người chơi được nhìn thấy bao nhiêu lá của archetype này?</p>

<h3>Ví dụ làm mẫu: tính as-fan cho bộ 120 lá</h3>
<p>Bộ có 60 lá thường, 40 lá không phổ biến, 20 lá hiếm. Một gói 10 lá gồm 7 thường, 2 không phổ biến, 1 hiếm.</p>
<table>
<tr><th>Độ hiếm</th><th>Lá “Bầy đàn” / tổng</th><th>Số ô trong gói</th><th>As-fan</th></tr>
<tr><td>Thường</td><td>12 / 60</td><td>7</td><td>7 × 12/60 = 1,4</td></tr>
<tr><td>Không phổ biến</td><td>8 / 40</td><td>2</td><td>2 × 8/40 = 0,4</td></tr>
<tr><td>Hiếm</td><td>4 / 20</td><td>1</td><td>1 × 4/20 = 0,2</td></tr>
<tr><td><b>Tổng</b></td><td>24 / 120</td><td>10</td><td><b>2,0 lá mỗi gói</b></td></tr>
</table>
<p>Nếu mục tiêu là người chơi mở 3 gói và xây được một bộ Bầy đàn tạm ổn (cần khoảng 8 lá), 3 gói chỉ cho khoảng 6 lá: thiếu. Hai cách sửa: tăng số lá Bầy đàn ở độ hiếm thường (cách rẻ nhất vì ô thường nhiều nhất), hoặc thêm lá keo để lá của archetype khác cũng dùng được trong Bầy đàn. Senior sẽ chọn dựa trên việc archetype này có phải “cửa chính” cho người mới hay không.</p>
<h3>Đường cong chi phí của từng archetype</h3>
<p>Không chỉ cả bộ cần đường cong chi phí: <b>mỗi archetype</b> cũng cần. Một archetype có 10 lá nhưng 7 lá ở chi phí 4 trở lên sẽ không bao giờ chơi được ở lượt đầu. Kẻ bảng archetype × chi phí và nhìn từng hàng.</p>

<div class="case"><b>Case study: Magic: The Gathering và “New World Order”; Slay the Spire và số liệu</b><p>Mark Rosewater, trưởng nhóm thiết kế Magic, đã viết về nguyên tắc “New World Order”: giảm độ phức tạp ở lá thường, vì đó là những lá người chơi gặp nhiều nhất và người mới gặp đầu tiên. Độ phức tạp được dồn lên lá hiếm, nơi ít người gặp cùng lúc hơn. Ở mảng roguelike xây bộ bài, đội Mega Crit có bài nói tại GDC về cách dùng số liệu để cân bằng Slay the Spire: theo dõi lá nào hay được chọn, lá nào hay bị bỏ qua, và liên hệ với tỉ lệ thắng. Bài học chung: cân bằng một bộ là việc nhìn <b>tần suất gặp</b> và <b>tỉ lệ được chọn</b>, không chỉ sức mạnh trên giấy.</p></div>

<h3>Senior duyệt bộ của junior như thế nào</h3>
<ul>
<li>Đếm số lá thường có hơn 2 dòng luật. Quá nhiều là dấu hiệu bộ khó vào với người mới.</li>
<li>Với mỗi archetype, tính as-fan (hoặc tần suất gặp trong một lượt) và so với mục tiêu.</li>
<li>Tìm lá “chọn luôn” (auto-pick): lá tốt trong mọi bộ, khiến archetype mất bản sắc.</li>
<li>Kiểm tra lá khoá: nếu bỏ lá khoá đi mà archetype vẫn chơi được, tốt; nếu không, archetype quá phụ thuộc may mắn.</li>
</ul>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Cân bằng lá hiếm bằng cách làm nó yếu.</b> Lá hiếm yếu gây thất vọng khi mở ra. Lá hiếm nên khác, không nhất thiết mạnh hơn, nhưng không được yếu đến mức vô dụng.</li>
<li><b>Thiết kế cho người chơi giỏi nhất đội.</b> Đội thiết kế chơi bộ bài hàng trăm lần; người chơi thật thì không.</li>
<li><b>Quên ảnh hưởng tới bộ cũ.</b> Một lá mới rất hợp với một lá từ bộ trước có thể tạo tổ hợp phá game.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Có khung bộ trước khi điền lá.</li>
<li>Mỗi archetype có as-fan (hoặc tần suất gặp) đạt mục tiêu.</li>
<li>Mỗi archetype có đường cong chi phí riêng hợp lý.</li>
<li>Lá thường đơn giản; độ phức tạp nằm ở lá hiếm.</li>
<li>Không có lá chọn luôn; đã thử tổ hợp với nội dung cũ.</li>
</ul>`,
{ q: "Gói 10 lá có 7 thường, 2 không phổ biến, 1 hiếm. Archetype có 12/60 lá thường, 8/40 không phổ biến, 4/20 hiếm. Trung bình mỗi gói có bao nhiêu lá của archetype này?", o: ["Khoảng 2,0 lá mỗi gói", "Khoảng 2,4 lá, vì 24/10", "Khoảng 1,4 lá, chỉ tính lá thường", "Khoảng 0,6 lá, vì 12/20"], a: 0, e: "7 × 12/60 = 1,4; 2 × 8/40 = 0,4; 1 × 4/20 = 0,2. Cộng lại 2,0 lá mỗi gói." });

D("ct3", `
<h3>Senior nhìn đường ống như một dây chuyền có điểm nghẽn</h3>
<p>Một đường ống nội dung chạy nhanh bằng <b>bước chậm nhất</b> của nó, gọi là <b>điểm nghẽn</b> (bottleneck). Junior thường tối ưu phần việc của chính mình (thiết kế nhanh hơn), trong khi nội dung đang xếp hàng chờ art hoặc chờ dịch. Senior làm ba việc trước khi sản xuất số lượng lớn:</p>
<ol>
<li><b>Đo tốc độ từng bước</b>, kể cả bước của bộ phận khác (art, âm thanh, dịch, QA).</li>
<li><b>Tìm điểm nghẽn</b> và thiết kế nội dung để giảm tải cho nó (ví dụ dùng lại hình, đổi màu).</li>
<li><b>Đặt trạng thái và tiêu chí xong</b> cho từng bước, để ai nhìn bảng cũng biết món nào đang ở đâu.</li>
</ol>
<p>Trạng thái thường dùng: Đề xuất → Đang thiết kế → Có dữ liệu → Qua kiểm tra tự động → Đã chơi thử → Đã duyệt → Đã bàn giao → Khoá. Mỗi trạng thái có tiêu chí rõ, ví dụ “Đã duyệt” nghĩa là lead đã chơi và ghi tên vào cột người duyệt, không phải “mình thấy ổn rồi”.</p>
<p>Senior cũng đặt <b>mốc khoá</b>: ngày khoá nội dung (sau đó chỉ sửa lỗi), ngày khoá chữ (sau đó không đổi câu chữ để bên dịch làm). Đổi chữ sau ngày khoá chữ nghĩa là trả tiền dịch lại và chạy lại kiểm thử cho mọi ngôn ngữ.</p>

<h3>Ví dụ làm mẫu: 100 vật phẩm cho bản cập nhật</h3>
<table>
<tr><th>Bước</th><th>Ai làm</th><th>Tốc độ</th><th>Số ngày cho 100 món</th></tr>
<tr><td>Thiết kế + nhập dữ liệu</td><td>2 designer</td><td>2 × 8 món/ngày = 16</td><td>100/16 ≈ 6,3</td></tr>
<tr><td>Icon</td><td>1 artist</td><td>6 icon/ngày</td><td>100/6 ≈ 16,7</td></tr>
<tr><td>Chơi thử + duyệt</td><td>1 lead</td><td>25 món/ngày</td><td>4</td></tr>
<tr><td>Dịch</td><td>Đối tác</td><td>40 món/ngày</td><td>2,5</td></tr>
</table>
<p>Điểm nghẽn là icon: khoảng 16,7 ngày dù thiết kế xong sau hơn 6 ngày. Giải pháp thiết kế: 100 món chia thành 40 dáng icon gốc và 60 biến thể đổi màu theo nguyên tố. Artist vẽ 40 icon gốc mất 40/6 ≈ 6,7 ngày; đổi màu nhanh hơn nhiều, 20 icon/ngày, nên 60 biến thể mất 3 ngày. Tổng khoảng 9,7 ngày thay vì 16,7. Đánh đổi: người chơi thấy nhiều món giống dáng nhau, nên chỉ dùng cách này cho đồ thường và hiếm; đồ huyền thoại vẫn có icon riêng.</p>
<p>Đừng quên <b>tỉ lệ làm lại</b>: nếu thường có 20% món bị trả về ở bước duyệt, kế hoạch phải tính 120 lượt món đi qua thiết kế, không phải 100.</p>
<h3>Kiểm tra tự động mà senior viết thêm</h3>
<pre>với mỗi vật_phẩm trong bảng:
  nếu id trùng                      → LỖI
  nếu sát_thương ngoài khoảng[độ_hiếm] → LỖI
  nếu icon_id không có trong thư_mục_art → CẢNH BÁO (art chưa xong)
  nếu mô_tả có từ khoá lạ (không trong từ_điển_từ_khoá) → CẢNH BÁO
  nếu trạng_thái = "Khoá" mà dữ_liệu đổi sau ngày_khoá → LỖI</pre>
<p>Quy tắc cuối thường bị quên: nó bắt những lần “sửa nhanh một chút” sau ngày khoá, vốn là nguồn lỗi lớn nhất cuối dự án.</p>

<div class="case"><b>Case study: nhiệm vụ “Radiant” của Bethesda</b><p>Trong Skyrim, hệ thống Radiant tạo nhiệm vụ theo khuôn: chọn một địa điểm, một mục tiêu, một người giao việc từ danh sách phù hợp với tình trạng thế giới lúc đó. Cách này cho số lượng nhiệm vụ gần như không giới hạn với chi phí sản xuất thấp. Nhưng nhiều người chơi thấy các nhiệm vụ này lặp lại và nhạt so với nhiệm vụ viết tay. Bài học cho sản xuất số lượng lớn: hệ thống giải được bài toán số lượng, còn chất lượng cảm nhận vẫn cần một phần nội dung làm tay xen vào.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Lên lịch theo tốc độ của designer.</b> Lịch phải theo điểm nghẽn, thường nằm ở bộ phận khác.</li>
<li><b>Dữ liệu nằm trong bảng tính không có lịch sử.</b> Không biết ai đổi gì, khi nào. Nên đưa dữ liệu vào hệ thống quản lý phiên bản hoặc ít nhất bật lịch sử thay đổi.</li>
<li><b>Duyệt dồn cuối.</b> 100 món duyệt cùng lúc thì người duyệt mệt và để lọt lỗi. Duyệt theo đợt nhỏ 10–20 món.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Đã đo tốc độ mọi bước và chỉ ra điểm nghẽn.</li>
<li>Mỗi trạng thái có tiêu chí xong và người chịu trách nhiệm.</li>
<li>Có ngày khoá nội dung và ngày khoá chữ.</li>
<li>Kế hoạch đã tính tỉ lệ làm lại.</li>
<li>Kiểm tra tự động bắt cả thay đổi sau ngày khoá.</li>
</ul>`,
{ q: "Designer làm 12 món/ngày, artist làm 6 icon/ngày, QA kiểm 20 món/ngày, các bước chạy song song. Làm 120 món mất tối thiểu khoảng bao nhiêu ngày?", o: ["10 ngày, theo tốc độ designer", "6 ngày, theo tốc độ của QA", "36 ngày, cộng cả ba bước lại", "20 ngày, theo tốc độ art"], a: 3, e: "Dây chuyền chạy nhanh bằng bước chậm nhất: 120 / 6 = 20 ngày ở bước icon. Các bước khác nhanh hơn nên phải chờ art." });

D("td1", `
<h3>Từ “chạy được” tới “không vỡ”</h3>
<p>Script của junior thường chạy đúng trong lần thử đầu tiên. Script của senior chạy đúng cả khi người chơi làm điều không ai ngờ: chết giữa vùng kích hoạt, lưu game rồi tải lại giữa lúc cửa đang mở, hai người chơi bước vào cùng lúc, hoặc kẻ địch đẩy hộp lên công tắc. Khác biệt nằm ở bốn thói quen:</p>
<ol>
<li><b>Dùng máy trạng thái</b> (state machine) thay cho nhiều biến đúng/sai. Một vật luôn ở đúng một trạng thái, có danh sách chuyển trạng thái rõ ràng.</li>
<li><b>Nghe sự kiện thay vì kiểm tra mỗi khung hình.</b> Kiểm tra trong <code>Update</code> (Unity) hoặc <code>Event Tick</code> (Unreal) chạy hàng chục lần mỗi giây; với hàng trăm vật thì tốn hiệu năng và khó dò lỗi.</li>
<li><b>Tách dữ liệu khỏi logic</b>: thời gian, sát thương, khoảng cách nằm trong tài sản dữ liệu (ScriptableObject, Data Asset) để chỉnh không cần sửa script.</li>
<li><b>Biết ranh giới với lập trình viên</b>: designer ghép hành vi màn chơi; hệ thống lõi (lưu game, mạng, vật lý) do lập trình viên viết và đưa ra cho designer dùng.</li>
</ol>

<h3>Ví dụ làm mẫu: công tắc mở cầu, bản junior và bản senior</h3>
<p>Bản junior dùng ba biến: <code>isOpen</code>, <code>isOpening</code>, <code>isLocked</code>. Ba biến đúng/sai cho 2 × 2 × 2 = 8 tổ hợp, nhưng chỉ 4 tổ hợp có nghĩa (Khoá, Đóng, Đang mở, Mở). 4 tổ hợp còn lại, như “đang mở mà bị khoá”, là chỗ lỗi trốn. Bản senior:</p>
<pre>trạng_thái: KHOÁ | ĐÓNG | ĐANG_MỞ | MỞ
thời_gian_giữ = 2.0   (chỉnh trong dữ liệu)

khi vật nặng vào công tắc:
  số_vật_trên += 1
  nếu trạng_thái = ĐÓNG: bắt đầu đếm giờ

khi vật nặng rời công tắc:
  số_vật_trên -= 1
  nếu số_vật_trên = 0: huỷ đếm giờ

khi đếm giờ đủ thời_gian_giữ:
  trạng_thái = ĐANG_MỞ; chạy hoạt cảnh cầu
khi hoạt cảnh xong:
  trạng_thái = MỞ; ghi vào dữ liệu lưu game

khi tải game:
  nếu dữ liệu lưu ghi MỞ: đặt cầu ở vị trí mở, bỏ qua hoạt cảnh</pre>
<p>Để ý ba chi tiết: đếm <b>số vật</b> chứ không dùng đúng/sai (hai vật vào, một vật rời thì vẫn còn vật đè); ghi trạng thái vào dữ liệu lưu; và khi tải game thì đặt thẳng trạng thái cuối, không chạy lại hoạt cảnh.</p>
<h3>Senior duyệt script của junior như thế nào</h3>
<table>
<tr><th>Câu hỏi</th><th>Lỗi hay tìm thấy</th></tr>
<tr><td>Người chơi chết hoặc biến mất khi đang trong vùng?</td><td>Sự kiện “rời vùng” không bao giờ đến, công tắc kẹt</td></tr>
<tr><td>Lưu rồi tải lại giữa chừng?</td><td>Cửa đóng lại, chìa đã mất: người chơi kẹt vĩnh viễn</td></tr>
<tr><td>Hai thứ kích hoạt cùng lúc?</td><td>Hoạt cảnh chạy hai lần, âm thanh chồng nhau</td></tr>
<tr><td>Ai khác ngoài người chơi vào được vùng?</td><td>Kẻ địch, đạn, vật lý vô tình kích hoạt</td></tr>
<tr><td>Có số nào viết thẳng trong code?</td><td>Số ma thuật designer không chỉnh được</td></tr>
</table>

<div class="case"><b>Case study: ScriptableObject trong Unity và Blueprint trong Unreal</b><p>Tại Unite Austin 2017, Ryan Hipple có bài nói về cách dùng ScriptableObject để tổ chức kiến trúc game: biến và sự kiện được lưu thành tài sản dữ liệu, designer có thể ghép và chỉnh trong editor mà không phải nhờ lập trình viên. Ở phía Unreal, cách làm phổ biến được Epic mô tả trong tài liệu là lập trình viên viết phần lõi bằng C++ rồi đưa ra các node cho Blueprint, còn designer dùng Blueprint để ghép gameplay. Hai engine khác nhau nhưng cùng một ý: designer làm việc với “khối lắp ghép” có sẵn, không viết lại hệ thống.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Blueprint “mì sợi”.</b> Một đồ thị hàng trăm node, dây chằng chịt. Tách thành hàm nhỏ có tên, như với code.</li>
<li><b>Logic nằm rải rác trong màn chơi.</b> Mỗi cửa một bản script hơi khác nhau; sửa một lỗi phải sửa ở 40 chỗ. Làm một prefab hoặc Blueprint dùng chung, chỉ khác dữ liệu.</li>
<li><b>Không có công cụ dò lỗi.</b> Không vẽ được trạng thái lên màn hình thì khi QA báo “cửa không mở”, không ai biết nó đang ở trạng thái nào.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Mỗi vật tương tác có máy trạng thái rõ ràng.</li>
<li>Không kiểm tra mỗi khung hình khi có thể nghe sự kiện.</li>
<li>Đã thử: chết trong vùng, lưu/tải giữa chừng, hai vật cùng lúc, kẻ địch kích hoạt.</li>
<li>Thông số nằm trong dữ liệu, không trong code.</li>
<li>Có cách hiện trạng thái để dò lỗi.</li>
</ul>`,
{ q: "Script cánh cửa của junior dùng ba biến đúng/sai: đang mở, đã mở, bị khoá. Senior góp ý sửa thế nào là hợp lý nhất?", o: ["Thêm biến thứ tư để bắt các lỗi còn lại", "Gộp lại thành một trạng thái bốn giá trị", "Kiểm tra lại cả ba biến ở mỗi khung hình", "Giữ nguyên, chỉ thêm chú thích cho dễ đọc"], a: 1, e: "Ba biến đúng/sai cho 8 tổ hợp, chỉ 4 có nghĩa. Một máy trạng thái (Khoá, Đóng, Đang mở, Mở) loại bỏ hẳn các tổ hợp vô nghĩa." });

D("td2", `
<h3>Senior đặt tiêu chí thành công trước khi làm</h3>
<p>Junior hỏi “prototype này có vui không?” sau khi làm xong. Senior viết sẵn <b>giả thuyết</b> và <b>tiêu chí thành công đo được</b> trước khi mở engine, rồi tự cam kết không dời tiêu chí. Lý do là tâm lý <b>chi phí chìm</b> (sunk cost): sau 48 giờ làm, ai cũng muốn tin cái mình làm là hay. Tiêu chí viết trước là cách tự bảo vệ khỏi điều đó.</p>
<p>Một bản brief prototype một trang gồm:</p>
<ul>
<li><b>Giả thuyết:</b> “Người chơi sẽ thấy … khi …”.</li>
<li><b>Loại prototype:</b> giấy (luật, kinh tế), hộp xám (greybox, không gian và di chuyển), cảm giác tay (feel), kỹ thuật (có làm được không).</li>
<li><b>Tiêu chí thành công và tiêu chí dừng.</b></li>
<li><b>Hộp thời gian</b> (timebox): hết giờ là dừng, dù đang dở.</li>
<li><b>Cách đo:</b> quan sát gì, hỏi gì, ghi gì.</li>
</ul>
<p>Đánh đổi quan trọng: prototype càng giống game thật thì kết quả càng đáng tin, nhưng càng tốn và càng khó vứt. Senior chọn <b>độ trung thực</b> (fidelity) thấp nhất đủ trả lời câu hỏi. Câu hỏi về cảm giác tay cần đúng tốc độ và phản hồi, nhưng không cần art; câu hỏi về kinh tế có khi chỉ cần bảng tính và xúc xắc.</p>

<h3>Ví dụ làm mẫu: hai tuần, ba prototype</h3>
<table>
<tr><th>Prototype</th><th>Giả thuyết</th><th>Tiêu chí thành công</th><th>Kết quả</th><th>Quyết định</th></tr>
<tr><td>A. Kéo – thả ném bom (2 ngày)</td><td>Ném theo quỹ đạo tạo cảm giác “đã”</td><td>≥ 4/6 người tự chơi lại khi được phép dừng</td><td>5/6 chơi lại</td><td>Tiếp tục</td></tr>
<tr><td>B. Bom dính tường (2 ngày)</td><td>Dính tường làm tăng lựa chọn chiến thuật</td><td>≥ 3/6 người dùng dính tường có chủ đích</td><td>1/6 người</td><td>Dừng</td></tr>
<tr><td>C. Ghép bom (3 ngày)</td><td>Ghép hai bom tạo hiệu ứng mới khiến người chơi thử nghiệm</td><td>Trung bình ≥ 3 tổ hợp được thử mỗi người</td><td>2,2 tổ hợp</td><td>Đổi: hiện gợi ý tổ hợp, thử lại 1 ngày</td></tr>
</table>
<p>Chi phí: 7 ngày làm của một người trong hai tuần. Nếu không làm B mà đưa thẳng vào sản xuất, tính năng dính tường cần khoảng 3 tuần của art, animation và lập trình. Hai ngày prototype đã tiết kiệm khoảng 3 tuần làm thứ người chơi không dùng.</p>
<p>Để ý cách đo ở A: không hỏi “có vui không”, vì người thử thường lịch sự trả lời “vui”. Đo <b>hành vi</b>: nói “bạn có thể dừng bất cứ lúc nào”, rồi xem họ có tự chơi tiếp không.</p>

<div class="case"><b>Case study: Experimental Gameplay Project và World of Goo</b><p>Năm 2005, một nhóm sinh viên Đại học Carnegie Mellon lập Experimental Gameplay Project với luật: mỗi người làm một game trong 7 ngày, một mình, xoay quanh một chủ đề. Họ làm rất nhiều prototype nhỏ, phần lớn bị bỏ. Một trong số đó là Tower of Goo, sau này phát triển thành World of Goo của 2D Boy. Ý chính: làm nhiều prototype rẻ, chấp nhận vứt phần lớn, thì xác suất tìm ra một ý thật sự hay cao hơn nhiều so với dồn sức đánh bóng một ý duy nhất.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Dời tiêu chí sau khi có kết quả.</b> “2/6 cũng là tín hiệu tốt” là chi phí chìm đang nói.</li>
<li><b>Prototype trả lời câu hỏi sai.</b> Làm đẹp và mượt nhưng không trả lời được câu hỏi rủi ro nhất. Câu hỏi rủi ro nhất nên được làm đầu tiên.</li>
<li><b>Chỉ cho người trong đội chơi thử.</b> Người trong đội đã biết luật và muốn ý tưởng thành công.</li>
<li><b>Prototype lặng lẽ thành sản phẩm.</b> Code tạm được đắp thêm tính năng tới khi không ai dám sửa. Ghi rõ trên thư mục: “prototype, không dùng cho sản xuất”.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Có giả thuyết và tiêu chí thành công, tiêu chí dừng viết trước.</li>
<li>Độ trung thực thấp nhất đủ trả lời câu hỏi.</li>
<li>Có hộp thời gian và tôn trọng nó.</li>
<li>Đo hành vi, không chỉ hỏi cảm nhận; có người ngoài đội thử.</li>
<li>Kết luận rõ một trong ba: tiếp tục, đổi, dừng.</li>
</ul>`,
{ q: "Tiêu chí viết trước: ít nhất 4/6 người tự chơi lại. Kết quả chỉ 2/6, nhưng cả đội vẫn rất thích ý tưởng. Senior nên làm gì?", o: ["Hạ tiêu chí xuống còn 2/6 vì cả đội thích", "Đưa vào sản xuất rồi chỉnh dần về sau", "Giữ tiêu chí: dừng, hoặc đổi rồi thử lại", "Thêm art đẹp hơn để người chơi thích hơn"], a: 2, e: "Tiêu chí viết trước để chống tâm lý chi phí chìm. Không đạt thì dừng, hoặc đổi thiết kế và thử lại trong hộp thời gian mới, không dời tiêu chí." });

D("td3", `
<h3>Senior tính giá trị công cụ đầy đủ hơn</h3>
<p>Công thức “thời gian tiết kiệm × số lần dùng” ở bài chính là điểm bắt đầu. Senior cộng thêm bốn thứ junior hay bỏ quên:</p>
<ol>
<li><b>Chi phí bảo trì:</b> engine cập nhật, định dạng dữ liệu đổi, người dùng xin thêm tính năng. Thường mất vài giờ mỗi tháng.</li>
<li><b>Lỗi được chặn:</b> mỗi lỗi dữ liệu lọt tới QA hay tới người chơi tốn nhiều giờ dò và sửa. Công cụ kiểm tra có giá trị chủ yếu ở đây.</li>
<li><b>Tốc độ lặp:</b> từ lúc đổi một con số tới lúc thấy kết quả trong game. Giảm từ 5 phút xuống 10 giây không chỉ tiết kiệm thời gian mà còn làm designer dám thử nhiều hơn.</li>
<li><b>Tỉ lệ được dùng thật:</b> công cụ khó dùng sẽ bị bỏ, giá trị bằng không.</li>
</ol>
<p>Senior cũng quyết <b>tự làm hay dùng có sẵn</b>: plugin trên kho tài sản, tính năng có sẵn trong engine, hoặc một bảng tính có công thức. Cách rẻ nhất trả lời được nhu cầu thường thắng.</p>

<h3>Ví dụ làm mẫu: tính hoà vốn cho công cụ kiểm tra màn chơi</h3>
<p>Công cụ quét màn chơi tìm rương không với tới, điểm xuất hiện quái nằm trong tường, thiếu điểm lưu.</p>
<table>
<tr><th>Hạng mục</th><th>Cách tính</th><th>Giờ</th></tr>
<tr><td>Làm công cụ</td><td>5 ngày × 8 giờ</td><td>40 giờ (một lần)</td></tr>
<tr><td>Bảo trì</td><td>2 giờ/tháng ≈ 0,5 giờ/tuần</td><td>−0,5 giờ/tuần</td></tr>
<tr><td>Thời gian kiểm tay được bỏ</td><td>4 designer × 5 lần/tuần × 12 phút = 240 phút</td><td>+4 giờ/tuần</td></tr>
<tr><td>Lỗi chặn được</td><td>3 lỗi/tuần × 1,5 giờ dò và sửa</td><td>+4,5 giờ/tuần</td></tr>
<tr><td><b>Lợi ròng</b></td><td>4 + 4,5 − 0,5</td><td><b>8 giờ/tuần</b></td></tr>
</table>
<p>Hoà vốn sau 40 / 8 = 5 tuần. Nếu chỉ tính thời gian kiểm tay (4 − 0,5 = 3,5 giờ/tuần), hoà vốn sau khoảng 11,4 tuần, tức vẫn đáng nhưng chậm hơn hẳn. Phần lớn giá trị đến từ lỗi được chặn. Với dự án còn 40 tuần, lợi ròng khoảng 40 × 8 − 40 = 280 giờ.</p>
<p>Câu hỏi ngược lại cũng quan trọng: nếu dự án chỉ còn 4 tuần, công cụ này chưa kịp hoà vốn. Khi đó nên làm bản nhỏ hơn (chỉ kiểm điểm lưu) hoặc kiểm tay theo danh sách.</p>
<h3>Thiết kế công cụ như thiết kế game</h3>
<ul>
<li><b>Mặc định an toàn:</b> không ghi đè dữ liệu khi có lỗi; có hoàn tác.</li>
<li><b>Thông báo lỗi chỉ cách sửa:</b> “Rương R12 ở màn 3 không có đường đi, gần nhất là bục cao 4 m” tốt hơn “Lỗi đường đi”.</li>
<li><b>Nhấp vào lỗi thì nhảy tới vật đó trong editor.</b></li>
<li><b>Quan sát người dùng lần đầu</b>, như playtest: không giải thích, chỉ ghi chỗ họ khựng lại.</li>
</ul>

<div class="case"><b>Case study: Creation Kit của Bethesda và Hammer của Valve</b><p>Bethesda phát hành Creation Kit, bộ công cụ cùng loại với bộ đội ngũ dùng để làm Skyrim, cho người chơi làm mod. Valve cũng cho cộng đồng dùng Hammer, trình dựng màn cho các game Source. Cộng đồng đã làm ra lượng nội dung khổng lồ bằng chính những công cụ này. Điều đó cho thấy một công cụ nội bộ đủ tốt không chỉ giúp đội làm nhanh: nó còn quyết định ai có thể làm nội dung, và làm được bao nhiêu.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Làm công cụ vì thích làm công cụ.</b> Không đo thời gian hiện tại thì không biết công cụ có đáng không.</li>
<li><b>Công cụ chỉ người viết ra dùng được.</b> Khi người đó nghỉ, công cụ chết. Viết hướng dẫn ngắn và cho ít nhất một người khác bảo trì được.</li>
<li><b>Bỏ qua tốc độ lặp.</b> Nhiều đội tối ưu từng thao tác nhỏ nhưng vẫn phải khởi động lại game mỗi lần đổi số.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Đã đo thời gian và số lỗi hiện tại.</li>
<li>Tính hoà vốn có bảo trì và lỗi được chặn.</li>
<li>Đã xem có cách rẻ hơn (plugin, bảng tính, tính năng có sẵn).</li>
<li>Không làm mất dữ liệu; lỗi chỉ cách sửa.</li>
<li>Đã quan sát ít nhất một người dùng lần đầu.</li>
</ul>`,
{ q: "Công cụ tốn 30 giờ để làm, bảo trì 1 giờ mỗi tuần, tiết kiệm 4 giờ mỗi tuần. Sau khoảng bao nhiêu tuần thì hoà vốn?", o: ["10 tuần, vì 30 / (4 − 1)", "7,5 tuần, vì chỉ lấy 30 / 4", "6 tuần, vì lấy 30 / (4 + 1)", "Không hoà vốn vì phải bảo trì"], a: 0, e: "Lợi ròng mỗi tuần là 4 − 1 = 3 giờ. 30 / 3 = 10 tuần. Bảo trì phải trừ vào lợi, không được bỏ qua hay cộng thêm." });

D("ld1", `
<h3>Tầm nhìn bị trôi từ đâu</h3>
<p>Ít game nào bỏ tầm nhìn bằng một quyết định lớn. Tầm nhìn thường trôi qua hàng trăm quyết định nhỏ, mỗi cái đều có lý: một tính năng “nghe hay”, một yêu cầu từ publisher, một game đối thủ vừa ra có hệ thống mới, hoặc một phần đã làm ba tháng nên “tiếc không dám bỏ”. Việc của người giữ tầm nhìn (creative director, lead designer) là biến tầm nhìn thành <b>bộ lọc quyết định</b> mà cả đội tự dùng được, không phải chỉ một người đứng gác.</p>
<p>Senior làm điều đó bằng ba công cụ:</p>
<ul>
<li><b>Tầm nhìn bằng hình và cảm giác</b>, không chỉ bằng chữ: bảng tham khảo, một đoạn video “trải nghiệm mục tiêu”, và sớm nhất có thể một lát cắt dọc (vertical slice) chơi được làm chuẩn.</li>
<li><b>Chấm tính năng theo pillar</b>: mọi đề xuất phải trả lời nó phục vụ pillar nào, bao nhiêu, tốn bao nhiêu.</li>
<li><b>Nhật ký quyết định</b>: ghi lại quyết định, lý do, và điều kiện để xem lại.</li>
</ul>

<h3>Ví dụ làm mẫu: chấm tính năng khi còn 6 tuần</h3>
<p>Ba pillar có trọng số: “Đánh nhau nặng tay” (×3), “Khám phá bí ẩn” (×2), “Gọn trong 10 giờ” (×1). Mỗi tính năng được chấm 0–3 cho từng pillar.</p>
<table>
<tr><th>Tính năng</th><th>Nặng tay</th><th>Bí ẩn</th><th>Gọn</th><th>Điểm</th><th>Tuần</th><th>Điểm/tuần</th></tr>
<tr><td>Nhật ký bí ẩn</td><td>0</td><td>3</td><td>2</td><td>0 + 6 + 2 = 8</td><td>2</td><td>4,0</td></tr>
<tr><td>Pha thứ ba cho trùm</td><td>3</td><td>0</td><td>1</td><td>9 + 0 + 1 = 10</td><td>4</td><td>2,5</td></tr>
<tr><td>Chế tạo đồ</td><td>1</td><td>1</td><td>0</td><td>3 + 2 + 0 = 5</td><td>5</td><td>1,0</td></tr>
<tr><td>Câu cá</td><td>0</td><td>1</td><td>0</td><td>0 + 2 + 0 = 2</td><td>3</td><td>≈ 0,67</td></tr>
</table>
<p>Với 6 tuần, chọn nhật ký bí ẩn và pha thứ ba (2 + 4 = 6 tuần, 18 điểm). Chế tạo đồ và câu cá vào danh sách “không làm”, ghi rõ lý do. Bảng này <b>không thay người quyết</b>: nó làm cuộc tranh luận chuyển từ “tôi thích” sang “tính năng này phục vụ pillar nào”. Nếu người đề xuất câu cá chứng minh được nó tăng cảm giác khám phá hơn điểm 1, ta chấm lại công khai.</p>
<h3>Mẫu một mục nhật ký quyết định</h3>
<pre>Mã: QĐ-014   Ngày: tuần 22   Người quyết: Lead design
Bối cảnh: còn 6 tuần trước alpha, 4 tính năng đề xuất, đủ cho 2
Lựa chọn: (1) nhật ký + trùm; (2) chế tạo + câu cá; (3) chỉ trùm
Quyết định: (1)
Lý do: điểm pillar cao nhất trong ngân sách; giữ được "gọn 10 giờ"
Xem lại khi: playtest cho thấy người chơi bỏ qua nhật ký (&lt; 30% mở)</pre>
<p>Dòng “xem lại khi” là thứ senior thêm vào: quyết định không phải vĩnh viễn, nhưng chỉ được mở lại khi có bằng chứng mới, không phải vì có người nhắc lại ý cũ.</p>

<div class="case"><b>Case study: “Braintrust” của Pixar</b><p>Trong cuốn Creativity, Inc., Ed Catmull mô tả Braintrust: một nhóm người giàu kinh nghiệm xem phim đang làm dở và góp ý thẳng thắn cho đạo diễn. Điểm mấu chốt là Braintrust <b>không có quyền ra lệnh</b>; đạo diễn nghe góp ý rồi tự quyết. Cách này giữ được tầm nhìn của một người, đồng thời không để người đó tự lừa mình. Với game, buổi duyệt build định kỳ có thể làm theo tinh thần ấy: góp ý về vấn đề, không áp giải pháp, và người giữ tầm nhìn chịu trách nhiệm quyết.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Tầm nhìn chỉ nằm trong đầu lead.</b> Đội phải hỏi lead mọi chuyện, lead thành điểm nghẽn. Tầm nhìn phải viết, vẽ, quay được.</li>
<li><b>Không dám cắt thứ mình thích.</b> Lead thường là người khó cắt tính năng của chính mình nhất. Áp bảng chấm cho cả ý tưởng của mình.</li>
<li><b>Đổi tầm nhìn mà không tuyên bố.</b> Tầm nhìn có thể đổi khi có lý do, nhưng phải nói rõ, cập nhật tài liệu, và báo cả đội những gì vì thế mà bỏ.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Tầm nhìn có dạng hình, video hoặc bản chơi được làm chuẩn.</li>
<li>Mọi tính năng mới được chấm theo pillar và chi phí.</li>
<li>Có danh sách “không làm” kèm lý do.</li>
<li>Nhật ký quyết định có dòng “xem lại khi”.</li>
<li>Buổi duyệt góp ý vấn đề; người giữ tầm nhìn quyết.</li>
</ul>`,
{ q: "Còn 4 tuần. Tính năng A: 8 điểm pillar, 2 tuần. B: 10 điểm, 4 tuần. C: 5 điểm, 2 tuần. Theo cách chấm trong bài, nên chọn gì?", o: ["Chỉ B, vì điểm từng món cao nhất", "A và B, vì cả hai đều điểm cao", "Chỉ A, để dư thời gian dự phòng", "A và C, tổng 13 điểm"], a: 3, e: "A + C vừa 4 tuần và được 13 điểm, hơn 10 điểm của B. A + B cần 6 tuần, vượt ngân sách. Nhìn điểm trên mỗi tuần, không chỉ điểm từng món." });

D("ld2", `
<h3>Từ người làm giỏi thành người giúp người khác làm giỏi</h3>
<p>Lỗi lớn nhất của lead mới là tiếp tục làm như một designer giỏi: tự sửa spec của người khác, nhận phần khó nhất về mình, và duyệt bằng câu “để anh làm cho nhanh”. Kết quả: đội không lớn lên, lead quá tải. Senior lead đo thành công bằng câu hỏi khác: <b>nếu mình nghỉ hai tuần, đội có chạy được không?</b></p>
<p>Ba công cụ senior dùng thường xuyên:</p>
<ul>
<li><b>Giao việc theo mức sẵn sàng</b>: mô hình lãnh đạo theo tình huống (situational leadership) của Hersey và Blanchard chia cách dẫn dắt thành bốn kiểu, từ chỉ dẫn từng bước tới giao hẳn, tuỳ người nhận có kỹ năng và tự tin tới đâu <b>với việc cụ thể đó</b>. Một senior designer giỏi combat vẫn có thể là “người mới” với hệ thống kinh tế.</li>
<li><b>Góp ý theo khung SBI</b> (Situation – Behavior – Impact: tình huống, hành vi, tác động), một mô hình do Center for Creative Leadership phổ biến: nói lúc nào, họ đã làm gì cụ thể, điều đó ảnh hưởng thế nào. Tránh nhận xét về tính cách.</li>
<li><b>Buổi duyệt thiết kế có luật</b>: người trình bày nói rõ đang cần góp ý về phần nào; người góp ý nói vấn đề trước, giải pháp sau; lead nói cuối để không “đóng khung” cả phòng.</li>
</ul>

<h3>Ví dụ làm mẫu: lead có bao nhiêu thời gian cho chính mình</h3>
<p>Lead quản lý 6 designer, tuần làm 40 giờ:</p>
<table>
<tr><th>Việc</th><th>Cách tính</th><th>Giờ/tuần</th></tr>
<tr><td>1-1</td><td>6 người × 30 phút</td><td>3</td></tr>
<tr><td>Duyệt thiết kế cả đội</td><td>2 buổi × 1,5 giờ</td><td>3</td></tr>
<tr><td>Đọc và góp ý spec</td><td>6 spec × 45 phút</td><td>4,5</td></tr>
<tr><td>Họp với lead các bộ phận khác</td><td>3 buổi × 1 giờ</td><td>3</td></tr>
<tr><td>Chơi build, ghi vấn đề</td><td>5 ngày × 30 phút</td><td>2,5</td></tr>
<tr><td><b>Tổng việc dẫn dắt</b></td><td></td><td><b>16 (40%)</b></td></tr>
</table>
<p>Còn 24 giờ cho việc thiết kế của chính lead. Nếu đội lên 9 người, phần 1-1 và đọc spec tăng thêm 1,5 + 2,25 = 3,75 giờ, việc dẫn dắt thành khoảng 19,75 giờ, gần một nửa tuần. Lúc đó lead không nên nhận phần thiết kế nằm trên đường găng (critical path) của dự án nữa, vì sẽ thành điểm nghẽn; hoặc cần thêm một người dẫn nhóm nhỏ.</p>
<h3>Góp ý: bản yếu và bản theo SBI</h3>
<table>
<tr><th>Bản yếu</th><th>Bản theo SBI</th></tr>
<tr><td>“Spec của em hơi cẩu thả.”</td><td>“Ở buổi kickoff thứ Ba (tình huống), spec hệ thống chế tạo chưa có bảng tham số và trường hợp túi đầy (hành vi). Lập trình viên phải đoán, và mất một ngày làm lại (tác động). Lần sau mình duyệt nhanh 15 phút trước kickoff nhé?”</td></tr>
</table>

<div class="case"><b>Case study: an toàn tâm lý (psychological safety)</b><p>Khái niệm này được Amy Edmondson, giáo sư ở Harvard Business School, nghiên cứu từ thập niên 1990: trong một nhóm an toàn tâm lý, mọi người tin rằng nói ra một lo ngại, một sai lầm hay một ý tưởng chưa chín sẽ không bị trừng phạt hay chê cười. Dự án Aristotle của Google về các nhóm làm việc hiệu quả cũng đặt yếu tố này lên hàng đầu. Với đội thiết kế, đây chính là điều kiện để playtest thất bại được báo cáo trung thực thay vì bị giấu.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Giao việc rồi lấy lại.</b> Thấy cấp dưới làm chậm, lead tự làm. Người kia học được rằng việc giao chỉ là tạm.</li>
<li><b>Chỉ góp ý khi có lỗi.</b> Không ghi nhận điều làm tốt thì người ta không biết nên giữ gì.</li>
<li><b>Né cuộc nói chuyện khó.</b> Để một người làm chưa đạt quá lâu không nói gì là bất công với chính họ và với đội.</li>
<li><b>Coi 1-1 là thứ có thể huỷ đầu tiên.</b> Huỷ nhiều lần là thông điệp: “em không quan trọng”.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Mỗi người có mức giao việc riêng cho từng loại việc.</li>
<li>Góp ý theo SBI, có cả ghi nhận điều làm tốt.</li>
<li>Buổi duyệt có luật: vấn đề trước, giải pháp sau, lead nói cuối.</li>
<li>Đã tính thời gian dẫn dắt; lead không giữ việc trên đường găng khi đội lớn.</li>
<li>Thất bại được kể công khai, bắt đầu từ lead.</li>
</ul>`,
{ q: "Câu góp ý nào đúng khung SBI (tình huống – hành vi – tác động) nhất?", o: ["“Em làm việc thiếu cẩn thận quá, cần sửa ngay đi.”", "“Họp qua, spec thiếu bảng, lập trình phải đoán.”", "“Spec này chưa tốt, em xem lại hết toàn bộ đi.”", "“Anh nghĩ em chưa hợp với mảng hệ thống lắm.”"], a: 1, e: "Câu này có tình huống (họp qua), hành vi cụ thể (thiếu bảng tham số) và tác động (lập trình phải đoán). Các câu còn lại nhận xét chung hoặc nhận xét con người." });

D("ld3", `
<h3>Hiểu người ngồi bên kia bàn</h3>
<p>Producer, publisher và marketing không phải “phe chống thiết kế”. Mỗi bên chịu một loại rủi ro khác: producer chịu rủi ro <b>lịch và nguồn lực</b>, publisher chịu rủi ro <b>tiền</b> (họ thường trả theo mốc, gọi là milestone payment, khi đội nộp đủ sản phẩm đã thoả thuận), marketing chịu rủi ro <b>người chơi không biết tới game</b>. Senior trình bày mọi đề xuất bằng ngôn ngữ của rủi ro mà người nghe đang gánh.</p>
<ul>
<li><b>Với producer:</b> chi phí theo tuần người, phụ thuộc giữa các bộ phận, việc gì bị đẩy lùi.</li>
<li><b>Với publisher:</b> ảnh hưởng tới mốc và tiêu chí nghiệm thu, rủi ro doanh thu, điểm khác biệt so với đối thủ.</li>
<li><b>Với marketing:</b> khoảnh khắc quay được, thời điểm có bản demo, những gì <b>không được hứa</b> vì chưa chắc làm kịp.</li>
</ul>
<p>Senior cũng biết các mốc marketing phụ thuộc vào thiết kế: trang cửa hàng cần ảnh và video từ sớm, bản demo cho các sự kiện như Steam Next Fest cần một đoạn chơi hoàn chỉnh, và lượt thêm vào danh sách mong muốn (wishlist) trước ngày phát hành ảnh hưởng lớn tới khả năng game được hiển thị. Vì vậy một phần thiết kế (đoạn mở đầu, một trận trùm) thường phải xong sớm hơn phần còn lại.</p>

<h3>Ví dụ làm mẫu: đánh giá yêu cầu thêm PvP</h3>
<p>Giả định: chi phí đội 30.000 USD mỗi tháng (tính 4 tuần là một tháng). Publisher muốn thêm PvP trước phát hành.</p>
<table>
<tr><th>Phương án</th><th>Lịch</th><th>Chi phí thêm</th><th>Rủi ro chính</th></tr>
<tr><td>1. PvP xếp hạng đầy đủ</td><td>Trễ 6 tuần</td><td>6/4 × 30.000 = 45.000 USD</td><td>Lỡ khung marketing đã đặt; cân bằng PvP cần nhiều người chơi thử</td></tr>
<tr><td>2. PvP 1v1 không xếp hạng</td><td>Đúng hạn</td><td>0 (cắt 2 màn phụ, 3 tuần)</td><td>Mất 2 màn phụ; chất lượng PvP ở mức “thêm vào cho có”</td></tr>
<tr><td>3. PvP ở bản cập nhật tháng thứ 2</td><td>Đúng hạn</td><td>8 tuần sau phát hành = 60.000 USD</td><td>Có thể ít người còn chơi; nhưng có sự kiện để marketing nói lại về game</td></tr>
</table>
<p>Khuyến nghị kèm lý do gắn tầm nhìn: chọn phương án 3 vì pillar của game là chơi đơn có cốt truyện; PvP làm vội có thể bị chấm điểm thấp và kéo cả game xuống. Nhưng senior không giấu phương án 1 và 2: người quyết có quyền thấy mọi lựa chọn với con số thật. Lưu ý thêm: phương án 3 tốn nhiều tiền nhất trên giấy, nhưng tiền đó chi sau khi đã có doanh thu và có dữ liệu người chơi.</p>
<h3>Viết cho người ngoài nghề</h3>
<pre>Tóm tắt 5 dòng cho marketing:
1. Game là gì trong một câu (không thuật ngữ).
2. Khoảnh khắc đáng quay nhất và nó nằm ở đâu trong game.
3. Thứ khác biệt so với 2 game cùng loại nổi tiếng.
4. Ngày có bản quay được / bản demo.
5. Những gì CHƯA được nói công khai vì chưa chắc.</pre>
<p>Dòng 5 là dòng junior hay quên và là dòng tránh được nhiều rắc rối nhất.</p>

<div class="case"><b>Case study: No Man’s Sky</b><p>Trước khi ra mắt năm 2016, No Man’s Sky được giới thiệu rất rộng rãi, và nhiều người chơi kỳ vọng những thứ không có trong bản phát hành đầu tiên, dẫn tới phản ứng gay gắt. Hello Games sau đó cập nhật miễn phí trong nhiều năm và lấy lại được thiện cảm của phần lớn cộng đồng. Bài học cho người làm thiết kế: những gì được nói với công chúng là một phần của sản phẩm. Thiết kế phải ngồi cùng marketing để thống nhất điều gì đã chắc chắn, điều gì chỉ là mong muốn.</p></div>

<h3>Lỗi hay gặp ở cấp cao hơn</h3>
<ul>
<li><b>Trình bày theo hướng “bảo vệ thiết kế”.</b> Người nghe thấy bị từ chối, không thấy lựa chọn.</li>
<li><b>Ước lượng chỉ của phần thiết kế.</b> Một tính năng còn tốn art, âm thanh, QA, dịch; thiếu phần đó thì con số sai.</li>
<li><b>Không ghi lại thoả thuận.</b> Sau cuộc họp, gửi một email tóm tắt: đã chọn gì, đổi gì, ai làm, tiêu chí nghiệm thu nào thay đổi.</li>
<li><b>Để marketing tự đoán.</b> Không có danh sách “chưa được hứa”, video quảng cáo có thể quay một tính năng sắp bị cắt.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Mỗi phương án có lịch, chi phí đã tính đủ bộ phận, và rủi ro.</li>
<li>Khuyến nghị có lý do gắn với tầm nhìn.</li>
<li>Biết các mốc marketing cần gì từ thiết kế, và khi nào.</li>
<li>Có danh sách những điều chưa được nói công khai.</li>
<li>Thoả thuận được gửi lại bằng văn bản sau mỗi cuộc họp.</li>
</ul>`,
{ q: "Đội tốn 30.000 USD mỗi tháng (tính 4 tuần là một tháng). Một yêu cầu mới làm trễ phát hành 6 tuần. Chi phí đội tăng thêm khoảng bao nhiêu?", o: ["30.000 USD, tính tròn một tháng", "180.000 USD, vì nhân 30.000 với 6", "45.000 USD, tức 1,5 tháng", "60.000 USD, làm tròn lên hai tháng"], a: 2, e: "6 tuần = 6/4 = 1,5 tháng; 1,5 × 30.000 = 45.000 USD. Đó mới là chi phí đội, chưa tính rủi ro lỡ khung marketing." });

})(GD.trackDeep);
