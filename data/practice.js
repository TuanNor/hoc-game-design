// Phần thực hành đi kèm từng bài lý thuyết.
// ex: ví dụ mẫu (lý thuyết được áp dụng thế nào) · steps: các bước làm
// fields: ô bài làm [nhãn, gợi ý, số dòng] · check: tiêu chí tự đánh giá · lab: công cụ tương tác
window.GD = window.GD || {};

GD.practice = {
  l01: {
    ex: { title: "Mổ xẻ tính năng “Nhảy” của một game đi cảnh", html: `
<p>Người chơi chỉ thấy “bấm nút thì nhân vật nhảy”. Một designer phải trả lời được:</p>
<ul><li><b>Lập trình hỏi:</b> nhảy cao bao nhiêu ô? Giữ nút lâu có nhảy cao hơn không? Có nhảy được khi đang rơi không? Có nhảy hai lần không?</li>
<li><b>Art/âm thanh hỏi:</b> có mấy tư thế (chuẩn bị, bay lên, rơi, tiếp đất)? Tiếp đất có bụi, có tiếng không?</li>
<li><b>Producer hỏi:</b> nhảy tường có cần cho bản đầu không, hay để sau?</li></ul>
<p>Mỗi câu hỏi ứng với một quyết định thiết kế. Viết được danh sách này là bạn đã bắt đầu nghĩ như designer.</p>` },
    steps: ["Chọn một game và một tính năng nhỏ (nhảy, mở rương, nhặt đồ…)", "Chơi lại tính năng đó ít nhất 5 lần, thử cả cách “phá” nó", "Viết câu hỏi theo từng bộ phận sẽ phải làm tính năng", "Tự trả lời bằng những gì bạn quan sát được trong game"],
    fields: [["Game và tính năng", "VD: Hollow Knight – cú nhảy", 1], ["Câu hỏi của lập trình viên", "Mỗi dòng một câu hỏi", 4], ["Câu hỏi của art / âm thanh", "", 3], ["Câu hỏi của producer", "", 2], ["Câu trả lời từ quan sát của bạn", "", 4]],
    check: ["Có ít nhất 5 câu hỏi cụ thể, trả lời được bằng con số hoặc có/không", "Có ít nhất 1 câu hỏi về trường hợp biên (đang rơi, va trần, bị đánh…)", "Phân biệt được thứ người chơi thấy với luật bên trong"]
  },
  l02: {
    ex: { title: "Core loop của một game nông trại", html: `
<div class="loop"><span>Gieo hạt</span><span>Chờ lớn</span><span>Thu hoạch</span><span>Bán</span><span>Mua hạt / nâng cấp</span></div>
<ul><li><b>Vòng giây:</b> bấm gieo, tưới, thu từng ô đất (phải có phản hồi vui tai, vui mắt).</li>
<li><b>Vòng phút:</b> một mùa vụ: gieo → thu → bán.</li>
<li><b>Vòng meta:</b> mở rộng đất, mở khoá cây mới, trang trí nhà.</li></ul>
<p>Kiểm tra: nếu bỏ vòng meta, việc gieo – thu có còn vui trong 10 phút không? Nếu không, vòng phút cần thêm lựa chọn (cây nào lời hơn, xếp ô thế nào).</p>` },
    steps: ["Chọn 3 game thuộc 3 thể loại khác nhau", "Viết core loop của mỗi game thành 3–5 bước", "Gắn nhãn vòng giây / phút / meta cho từng bước", "Trả lời: vòng phút có vui khi đứng một mình không?"],
    fields: [["Game 1: core loop và phân loại vòng", "Bước 1 → Bước 2 → …", 3], ["Game 2: core loop và phân loại vòng", "", 3], ["Game 3: core loop và phân loại vòng", "", 3], ["So sánh: điểm giống và khác giữa 3 vòng lặp", "", 3]],
    check: ["Mỗi vòng lặp khép kín (bước cuối dẫn về bước đầu)", "Có đủ 3 nhịp: giây, phút, meta", "Chỉ ra được lý do vòng phút vui (hoặc chưa vui)"]
  },
  l03: {
    ex: { title: "Từ cảm xúc “căng thẳng” đi ngược về luật", html: `
<table><tr><th>Lớp</th><th>Game sinh tồn kinh dị</th></tr>
<tr><td>Aesthetics</td><td>Căng thẳng, sợ hãi</td></tr>
<tr><td>Dynamics</td><td>Người chơi rón rén, tránh giao tranh, tính toán từng viên đạn</td></tr>
<tr><td>Mechanics</td><td>Đạn rất hiếm · quái nghe được tiếng chạy · chỉ lưu game ở phòng an toàn</td></tr></table>
<p>Lưu ý: nếu quái quá dễ né, hành vi đổi thành “chạy qua hết”, và cảm xúc đổi thành nhàm chán. Dynamics phải kiểm chứng bằng chơi thử.</p>` },
    steps: ["Chọn một cảm xúc đích (cô đơn, tham lam, hợp tác, tự hào…)", "Viết 3 bộ cơ chế khác nhau có thể tạo ra cảm xúc đó", "Với mỗi bộ, dự đoán hành vi (dynamics) người chơi", "Tìm một cách người chơi có thể “lách” làm hỏng cảm xúc"],
    fields: [["Cảm xúc đích", "", 1], ["Phương án 1: cơ chế → hành vi dự đoán", "", 3], ["Phương án 2: cơ chế → hành vi dự đoán", "", 3], ["Phương án 3: cơ chế → hành vi dự đoán", "", 3], ["Rủi ro: người chơi có thể lách thế nào?", "", 2]],
    check: ["Cơ chế viết thành luật cụ thể, không phải tính từ", "Mỗi phương án có hành vi dự đoán rõ ràng", "Có nhận diện ít nhất một rủi ro làm lệch cảm xúc"]
  },
  l04: {
    ex: { title: "Cây kỹ năng nuôi nhu cầu nào?", html: `
<ul><li><b>Năng lực:</b> mỗi điểm kỹ năng làm nhân vật mạnh lên thấy rõ.</li>
<li><b>Tự chủ:</b> nhiều nhánh, mỗi nhánh một lối chơi khác.</li>
<li><b>Kết nối:</b> yếu, trừ khi các nhánh bổ trợ cho đồng đội.</li>
<li><b>Kiểu người chơi:</b> Achiever (mở hết cây), Explorer (thử kết hợp lạ).</li></ul>
<p>Đề xuất: thêm kỹ năng hỗ trợ đồng đội để nuôi nhu cầu Kết nối.</p>` },
    steps: ["Chọn một game bạn thích", "Liệt kê 3 tính năng chính", "Ghi mỗi tính năng nuôi nhu cầu SDT nào và hợp kiểu người chơi nào", "Tìm nhu cầu bị bỏ trống và đề xuất một tính năng"],
    fields: [["Game", "", 1], ["Tính năng 1 → nhu cầu SDT / kiểu người chơi", "", 2], ["Tính năng 2 → nhu cầu SDT / kiểu người chơi", "", 2], ["Tính năng 3 → nhu cầu SDT / kiểu người chơi", "", 2], ["Nhu cầu bị bỏ trống và đề xuất", "", 3]],
    check: ["Giải thích được vì sao tính năng nuôi nhu cầu đó", "Không gán một tính năng cho mọi nhu cầu", "Đề xuất cụ thể, không chỉ “thêm nội dung”"]
  },
  l05: {
    ex: { title: "Prototype giấy “Đột kích kho báu”", html: `
<p><b>Câu hỏi:</b> chọn giữa “lấy thêm kho báu” và “rút lui an toàn” có căng không?</p>
<p><b>Luật v1:</b> 20 lá bài (kho báu 1–5, bẫy). Mỗi lượt lật 1 lá. Gặp bẫy thứ hai cùng loại → mất hết kho báu đang cầm. Có thể rút lui bất cứ lúc nào để giữ điểm.</p>
<p><b>Quan sát:</b> người chơi rút lui quá sớm vì bẫy quá nhiều. <b>Sửa v2:</b> giảm bẫy từ 8 xuống 5 lá, thêm lá “đuốc” cho xem trước lá kế tiếp.</p>` },
    steps: ["Viết một câu hỏi duy nhất prototype phải trả lời", "Làm bản giấy tối thiểu (20 lá bài + 1 xúc xắc)", "Tự chơi 1 lượt, viết lại luật cho rõ", "Cho 2 người chơi, không giải thích thêm, ghi quan sát", "Sửa một luật và cho chơi lại"],
    fields: [["Câu hỏi prototype", "", 1], ["Luật phiên bản 1", "", 5], ["5 quan sát khi người khác chơi", "", 5], ["Luật thay đổi ở phiên bản 2 và lý do", "", 3]],
    check: ["Câu hỏi đủ hẹp để trả lời bằng một buổi chơi", "Quan sát là hành vi, không phải ý kiến", "Thay đổi luật xuất phát từ quan sát"]
  },
  l06: {
    ex: { title: "Phân tích: hồi máu tự động trong game bắn súng", html: `
<p><b>Luận điểm:</b> hồi máu tự động biến việc nấp thành một nhịp nghỉ có chủ đích, giúp trận đấu có sóng căng – nghỉ.</p>
<p><b>Bằng chứng:</b> (1) người chơi lùi về sau tường khi màn hình đỏ; (2) màn chơi luôn có vật cản sau mỗi đợt quái; (3) quái được thiết kế để ép người chơi rời chỗ nấp.</p>
<p><b>Đề xuất:</b> nếu đổi sang hộp máu rải rác, người chơi sẽ chủ động tiến lên tìm máu, nhịp nhanh hơn nhưng dễ “kẹt” khi hết máu.</p>` },
    steps: ["Chơi lại một đoạn ngắn của game có chủ đích", "Chọn đúng một hệ thống để phân tích", "Viết một luận điểm duy nhất", "Đưa 3 bằng chứng từ gameplay", "Đề xuất một thay đổi và dự đoán hệ quả"],
    fields: [["Game và hệ thống", "", 1], ["Luận điểm (một câu)", "", 2], ["3 bằng chứng", "", 4], ["Đề xuất thay đổi và hệ quả dự đoán", "", 3]],
    check: ["Không kể lại cốt truyện hay liệt kê tính năng", "Bằng chứng quan sát được trong game", "Có dự đoán hệ quả của thay đổi"]
  },
  l07: {
    ex: { title: "Sơ đồ phản hồi trong một game MOBA", html: `
<ul><li><b>Vòng dương (+):</b> hạ mạng → vàng → trang bị → hạ mạng dễ hơn.</li>
<li><b>Vòng âm (−):</b> người đang chuỗi hạ mạng có tiền thưởng lớn trên đầu; đội thua nhận thêm vàng khi lật kèo.</li>
<li><b>Vòng âm (−):</b> trụ phòng thủ gần nhà mạnh hơn, đội thua dễ thủ.</li></ul>
<p>Vấn đề còn lại: đội thắng vẫn bỏ xa nếu kiểm soát mục tiêu lớn. Đề xuất: mục tiêu lớn cho phần thưởng cả hai đội chia theo đóng góp.</p>` },
    steps: ["Chọn một game cạnh tranh (MOBA, chiến thuật, đua xe…)", "Liệt kê các tài nguyên chính", "Vẽ mũi tên: cơ chế nào làm tài nguyên tăng/giảm", "Đánh dấu vòng (+) và (−)", "Đề xuất một cách giảm “thua sớm là thua luôn”"],
    fields: [["Game và tài nguyên chính", "", 2], ["Vòng phản hồi dương", "A → B → C → A", 3], ["Vòng phản hồi âm", "", 3], ["Đề xuất cân bằng", "", 3]],
    check: ["Mỗi vòng là một chuỗi khép kín", "Có ít nhất 1 vòng (+) và 1 vòng (−)", "Đề xuất chỉ ra đúng vòng nó tác động"]
  },
  l08: {
    ex: { title: "4 phòng dạy kỹ năng “lướt qua bẫy”", html: `
<ol><li><b>Giới thiệu:</b> bẫy chậm, chạm vào chỉ bị đẩy lùi, không mất máu.</li>
<li><b>Luyện:</b> 3 bẫy nhanh dần, mất ít máu, có điểm hồi ngay sau.</li>
<li><b>Kết hợp:</b> phải lướt rồi nhảy ngay qua hố.</li>
<li><b>Thử thách:</b> hành lang bẫy liên hoàn, checkpoint ở đầu hành lang.</li></ol>` },
    steps: ["Chọn một cơ chế mới cần dạy", "Thiết kế 4 phòng theo 4 bước", "Ghi rõ rủi ro và điều người chơi học ở mỗi phòng", "Đặt checkpoint sao cho cái chết công bằng"],
    fields: [["Cơ chế cần dạy", "", 1], ["Phòng 1 · Giới thiệu", "", 2], ["Phòng 2 · Luyện", "", 2], ["Phòng 3 · Kết hợp", "", 2], ["Phòng 4 · Thử thách", "", 2]],
    check: ["Phòng 1 không thể thua", "Độ khó tăng dần và có khoảng nghỉ", "Phòng 4 kiểm tra đúng kỹ năng đã dạy"]
  },
  l09: {
    ex: { title: "Spec rút gọn: Rương báu có khoá", html: `
<ul><li><b>Mục đích:</b> thưởng cho việc khám phá đường phụ.</li>
<li><b>Trải nghiệm:</b> thấy rương phát sáng → tới gần hiện “Mở (cần chìa)” → mở → đồ bay ra.</li>
<li><b>Luật:</b> cần 1 chìa đồng; chìa bị tiêu hao; rương đã mở không đóng lại.</li>
<li><b>Trường hợp biên:</b> túi đầy → đồ rơi xuống đất 5 phút; mất kết nối khi mở → máy chủ quyết định.</li>
<li><b>Dữ liệu:</b> bảng rơi đồ theo khu vực, thời gian mở 0.8 giây.</li>
<li><b>Ngoài phạm vi:</b> rương bẫy, mở khoá bằng mini-game.</li></ul>` },
    steps: ["Chọn một tính năng nhỏ", "Điền đủ các mục của khung spec", "Viết ít nhất 3 trường hợp biên", "Đưa cho một người khác đọc và đếm số câu họ phải hỏi lại"],
    fields: [["Mục đích", "", 2], ["Trải nghiệm người chơi (từng bước)", "", 4], ["Luật chi tiết", "", 4], ["Trường hợp biên", "", 3], ["Dữ liệu chỉnh được", "", 2], ["Ngoài phạm vi", "", 2]],
    check: ["Người đọc làm được mà không cần hỏi quá 3 câu", "Có ít nhất 3 trường hợp biên", "Có phần “ngoài phạm vi”"]
  },
  l10: {
    lab: "cost",
    ex: { title: "Phát hiện vũ khí lệch bằng cost curve", html: `
<p>Quy ước: 1 sát thương = 1 điểm, 1 máu = 0,5 điểm, mỗi điểm giá phải mua được 1 điểm giá trị. Rìu lửa giá 3 nhưng cho 4 điểm → mạnh hơn mức cho phép 1 điểm.</p>
<p>Ba cách sửa: tăng giá lên 4, giảm sát thương xuống 3, hoặc thêm điểm yếu (đánh chậm). Hãy thử trong công cụ bên dưới.</p>` },
    steps: ["Đặt trọng số cho từng thuộc tính trong công cụ", "Nhập 5 vật phẩm với giá và chỉ số", "Tìm vật phẩm lệch khỏi đường cong", "Sửa cho mọi vật phẩm về gần 0, ghi lý do"],
    fields: [["Trọng số bạn chọn và lý do", "", 2], ["Vật phẩm bị lệch và mức lệch", "", 2], ["Cách sửa và vì sao chọn cách đó", "", 3]],
    check: ["Trọng số có lý do (không chọn ngẫu nhiên)", "Mọi vật phẩm lệch không quá ±1 điểm", "Vẫn có vật phẩm đáng chọn ở từng tình huống"]
  },
  l11: {
    ex: { title: "Màn “Nhà máy bỏ hoang” (10 phút)", html: `
<ol><li><b>Cổng:</b> thấy ống khói nhà máy từ xa (landmark) – tò mò.</li>
<li><b>Sân kho:</b> chiến đấu nhẹ, nhiều chỗ nấp – làm quen.</li>
<li><b>Hành lang hẹp:</b> tối, đèn đỏ dẫn đường – căng thẳng.</li>
<li><b>Xưởng lớn:</b> trận chính, không gian mở nhiều tầng – cao trào.</li>
<li><b>Mái nhà:</b> phần thưởng, nhìn lại toàn cảnh – giải toả.</li></ol>` },
    steps: ["Đặt mục tiêu màn: dạy gì, kiểm tra gì, kể gì", "Vẽ sơ đồ 5 khu vực", "Ghi cách dẫn đường ở mỗi khu", "Gắn cảm xúc mong muốn và kiểm tra nhịp căng – nghỉ", "Nếu có engine: dựng blockout và tự chơi"],
    fields: [["Mục tiêu màn", "", 2], ["5 khu vực: mục đích · dẫn đường · cảm xúc", "", 6], ["Nhịp độ tổng thể", "", 2], ["Nhận xét sau khi tự chơi blockout (nếu có)", "", 3]],
    check: ["Có landmark nhìn thấy từ sớm", "Nhịp có cả đoạn căng và đoạn nghỉ", "Dẫn đường không cần mũi tên"]
  },
  l12: {
    ex: { title: "Rút gọn chữ trong 10 phút đầu", html: `
<p>Game gốc hiện 4 bảng chữ trước khi cho di chuyển. Cách sửa:</p>
<ul><li>Cho đi ngay; hiện biểu tượng phím khi người chơi đứng yên 3 giây.</li>
<li>Dạy tấn công bằng một bù nhìn đứng giữa đường.</li>
<li>Gộp giải thích kho đồ vào lúc nhặt món đồ đầu tiên.</li></ul>` },
    steps: ["Ghi hình hoặc ghi chép 10 phút đầu của một game", "Liệt kê mỗi lần game dạy điều gì và bằng cách nào", "Đánh dấu chỗ dùng chữ nhiều", "Đề xuất 3 cách dạy bằng hành động"],
    fields: [["Game", "", 1], ["Danh sách những điều được dạy (thời điểm · cách dạy)", "", 6], ["3 chỗ có thể dạy ít chữ hơn và cách làm", "", 4]],
    check: ["Có mốc thời gian cho mỗi lần dạy", "Đề xuất dùng hành động, không chỉ “rút gọn chữ”", "Có xét tới tiếp cận (màu, cỡ chữ)"]
  },
  l13: {
    lab: "econ",
    ex: { title: "Kinh tế nông trại 30 ngày", html: `
<p>Nguồn: bán nông sản 120 xu/giờ. Hố: hạt giống 40 xu/giờ, nâng cấp chuồng giá tăng 25% mỗi lần.</p>
<p>Người chơi 5 giờ/ngày mua hết nâng cấp ở ngày 12, sau đó tiền chồng chất → lạm phát. Sửa: thêm hố “trang trí” giá cao, không giới hạn.</p>` },
    steps: ["Chạy công cụ mô phỏng với số liệu mặc định", "Ghi lại ngày mà người chơi nhiều bắt đầu dư tiền", "Đổi tham số nguồn/hố để đẩy ngày đó ra xa", "Đề xuất một hố mới có ý nghĩa với người chơi"],
    fields: [["Bảng nguồn và hố của bạn", "", 4], ["Ngày bắt đầu lạm phát (với từng kiểu người chơi)", "", 2], ["Hố mới đề xuất và lý do người chơi muốn tiêu vào đó", "", 3]],
    check: ["Có xét ít nhất 3 kiểu người chơi", "Chỉ ra được thời điểm lạm phát", "Hố mới có giá trị cảm xúc, không chỉ là phí phạt"]
  },
  l14: {
    lab: "prob",
    ex: { title: "Bảng rơi đồ của boss", html: `
<table><tr><th>Độ hiếm</th><th>Tỉ lệ</th><th>Số lần trung bình</th></tr>
<tr><td>Thường</td><td>70%</td><td>~1,4</td></tr><tr><td>Hiếm</td><td>25%</td><td>4</td></tr>
<tr><td>Sử thi</td><td>4,5%</td><td>~22</td></tr><tr><td>Huyền thoại</td><td>0,5%</td><td>200</td></tr></table>
<p>200 lần là quá dài và người xui có thể đánh 600 lần vẫn chưa có. Thêm <b>pity ở lần 100</b>: trung bình giảm còn ~79 lần và không ai phải đánh quá 100.</p>` },
    steps: ["Thiết kế bảng rơi với 4 độ hiếm", "Dùng công cụ tính số lần trung bình cho món hiếm nhất", "Xem xác suất người xui (10% người kém may nhất) phải đánh bao nhiêu lần", "Thêm pity và tính lại"],
    fields: [["Bảng rơi đồ của bạn", "", 4], ["Kết quả trước khi có pity", "", 2], ["Mức pity chọn và kết quả sau", "", 2], ["Lý do chọn con số đó", "", 2]],
    check: ["Tổng tỉ lệ bằng 100%", "Có xét tới người chơi kém may", "Pity không làm món hiếm mất giá trị"]
  },
  l15: {
    ex: { title: "Thêm từng lớp “feel” cho nhân vật", html: `
<table><tr><th>Lớp</th><th>Giá trị gợi ý (60 khung/giây)</th></tr>
<tr><td>Gia tốc khi chạy</td><td>Đạt tốc độ tối đa trong ~0,1 giây</td></tr>
<tr><td>Coyote time</td><td>~6 khung (0,1 giây)</td></tr>
<tr><td>Input buffer nhảy</td><td>~6–8 khung</td></tr>
<tr><td>Hit-stop</td><td>3–6 khung, đòn nặng lâu hơn</td></tr>
<tr><td>Rung màn hình</td><td>Biên độ nhỏ, &lt; 0,2 giây</td></tr></table>
<p>Hãy thêm từng lớp một và ghi cảm nhận, để biết lớp nào đóng góp nhiều nhất.</p>` },
    steps: ["Làm nhân vật chạy – nhảy cơ bản trong engine bất kỳ", "Thêm gia tốc, chơi thử, ghi cảm nhận", "Thêm coyote time, ghi cảm nhận", "Thêm input buffer, ghi cảm nhận", "Thêm rung màn hình / hiệu ứng tiếp đất, ghi cảm nhận"],
    fields: [["Engine và cách làm", "", 1], ["Sau khi thêm gia tốc", "", 2], ["Sau khi thêm coyote time", "", 2], ["Sau khi thêm input buffer", "", 2], ["Sau khi thêm hiệu ứng", "", 2], ["Lớp nào tạo khác biệt lớn nhất?", "", 2]],
    check: ["Có ghi chú sau từng lớp, không gộp", "Có con số cụ thể cho từng tham số", "Tự so sánh bản đầu và bản cuối"]
  },
  l16: {
    ex: { title: "Căn phòng kể chuyện không lời", html: `
<p><b>Câu chuyện ngầm:</b> một gia đình phải bỏ nhà đi gấp trong đêm.</p>
<ul><li>Bàn ăn bày 3 bộ bát, thức ăn còn nguyên.</li><li>Một ghế đổ ngửa ra sau.</li><li>Vali mở dở, quần áo trẻ em rơi ra.</li>
<li>Lịch treo tường khoanh đỏ một ngày.</li><li>Cửa sổ vỡ, mảnh kính rơi <i>vào trong</i> nhà.</li><li>Con gấu bông nằm sát cửa ra.</li></ul>
<p>Người chơi tự suy ra: có thứ gì đó từ ngoài xông vào, họ chạy vội, đứa trẻ đánh rơi gấu bông.</p>` },
    steps: ["Viết câu chuyện ngầm trong 1–2 câu (người chơi sẽ không đọc)", "Chọn 6 đồ vật và vị trí của chúng", "Kiểm tra: mỗi đồ vật trả lời câu hỏi “chuyện gì / ai / vì sao”", "Cho một người khác đọc danh sách và đoán câu chuyện"],
    fields: [["Câu chuyện ngầm", "", 2], ["6 đồ vật và vị trí", "", 6], ["Người khác đoán được gì?", "", 3]],
    check: ["Không dùng chữ hay thoại", "Có chi tiết cho thấy hướng/thứ tự sự việc", "Người đọc đoán gần đúng câu chuyện"]
  },
  l17: {
    ex: { title: "Kế hoạch playtest 20 phút đầu", html: `
<ul><li><b>Câu hỏi nghiên cứu:</b> người chơi có hiểu cách hồi máu không? Có tìm thấy đường tới làng không? Có muốn chơi tiếp không?</li>
<li><b>Sự kiện telemetry:</b> lần chết (vị trí, nguyên nhân), thời gian tới làng, số lần mở bản đồ, lần dùng bình máu đầu tiên, thời điểm thoát game.</li>
<li><b>Phỏng vấn:</b> “Lúc nào bạn thấy bối rối nhất?”, “Kể lại game này cho bạn bè trong một câu”…</li></ul>` },
    steps: ["Viết 3 câu hỏi nghiên cứu", "Chọn 5 sự kiện cần ghi dữ liệu để trả lời các câu hỏi đó", "Viết 5 câu phỏng vấn mở", "Định nghĩa “thành công” bằng con số cho mỗi câu hỏi"],
    fields: [["3 câu hỏi nghiên cứu", "", 3], ["5 sự kiện telemetry", "", 5], ["5 câu hỏi phỏng vấn", "", 5], ["Tiêu chí thành công", "", 3]],
    check: ["Mỗi sự kiện gắn với một câu hỏi nghiên cứu", "Câu phỏng vấn là câu mở, không dẫn dắt", "Có tiêu chí đo được"]
  },
  l18: {
    ex: { title: "Cắt phạm vi một game 3 tháng, 3 người", html: `
<table><tr><th>Tính năng</th><th>Giá trị</th><th>Chi phí</th><th>Quyết định</th></tr>
<tr><td>Chiến đấu cơ bản</td><td>5</td><td>3</td><td>Giữ</td></tr><tr><td>Chế tạo</td><td>3</td><td>4</td><td>Cắt</td></tr>
<tr><td>Co-op online</td><td>4</td><td>5</td><td>Để sau</td></tr><tr><td>3 boss</td><td>5</td><td>3</td><td>Giữ</td></tr></table>
<p>Nguyên tắc: giữ thứ có giá trị cao, chi phí thấp, phục vụ trực tiếp design pillar.</p>` },
    steps: ["Liệt kê 15 tính năng của một ý tưởng game", "Chấm giá trị và chi phí 1–5", "Chọn bản tối thiểu cho 3 tháng / 3 người", "Viết danh sách tính năng bị cắt và lý do"],
    fields: [["15 tính năng (tên · giá trị · chi phí)", "", 8], ["Bản tối thiểu (MVP)", "", 3], ["Danh sách cắt và lý do", "", 3]],
    check: ["Bản tối thiểu vẫn có core loop hoàn chỉnh", "Lý do cắt dựa trên giá trị/chi phí", "Ước lượng thực tế với 3 người"]
  },
  l19: {
    ex: { title: "Pillar cho game “Thợ săn bão”", html: `
<ol><li><b>Bão là đối thủ chính.</b> Phù hợp: thời tiết đổi đường đi. Vi phạm: boss người khổng lồ.</li>
<li><b>Mỗi chuyến đi 20 phút.</b> Phù hợp: hành trình ngắn có điểm về. Vi phạm: hầm ngục 2 giờ.</li>
<li><b>Chuẩn bị quan trọng hơn phản xạ.</b> Phù hợp: chọn đồ trước chuyến. Vi phạm: combo chiến đấu phức tạp.</li></ol>` },
    steps: ["Viết 3 pillar cho một game bạn muốn làm", "Với mỗi pillar viết “nghĩa là” và “không có nghĩa là”", "Ghi một tính năng phù hợp và một tính năng hấp dẫn nhưng vi phạm", "Kiểm tra: pillar có loại bỏ được lựa chọn nào không?"],
    fields: [["Pillar 1 · nghĩa là / không phải · phù hợp / vi phạm", "", 4], ["Pillar 2", "", 4], ["Pillar 3", "", 4]],
    check: ["Mỗi pillar loại bỏ được ít nhất một ý tưởng", "Ngắn, dễ nhớ", "Ví dụ vi phạm thực sự hấp dẫn (bài kiểm tra khó)"]
  },
  l20: {
    ex: { title: "Mùa giải 8 tuần “Lễ hội đèn lồng”", html: `
<ul><li><b>Battle pass 50 cấp:</b> nhánh miễn phí mỗi 5 cấp có quà; nhánh trả phí có trang phục, hiệu ứng.</li>
<li><b>Sự kiện tuần 2, 5, 7:</b> thả đèn (hợp tác), đua thuyền (cạnh tranh), giải đố đèn (một mình).</li>
<li><b>Kiểm tra đạo đức:</b> không bán sức mạnh, giá hiển thị bằng tiền thật, không đếm ngược giả.</li></ul>` },
    steps: ["Chọn chủ đề mùa", "Thiết kế cấu trúc battle pass (miễn phí / trả phí)", "Lên 3 sự kiện tuần có luật khác nhau", "Đối chiếu với danh sách dark pattern"],
    fields: [["Chủ đề mùa", "", 1], ["Cấu trúc battle pass", "", 4], ["3 sự kiện tuần", "", 4], ["Kiểm tra dark pattern", "", 3]],
    check: ["Người chơi miễn phí vẫn có trải nghiệm trọn vẹn", "Sự kiện đa dạng kiểu chơi", "Không có mục nào vi phạm danh sách dark pattern"]
  },
  l21: {
    ex: { title: "Xếp hạng cho game 3v3", html: `
<ul><li><b>Kỹ năng ẩn:</b> điểm kiểu Elo dùng để ghép trận.</li>
<li><b>Hạng hiển thị:</b> Đồng → Bạc → Vàng → Kim cương, mỗi bậc 100 điểm, thắng +20, thua −15.</li>
<li><b>Bỏ trận:</b> người bỏ −30 và khoá 10 phút; đồng đội còn lại chỉ −5.</li>
<li><b>Cuối mùa:</b> khung ảnh theo hạng cao nhất đạt được.</li></ul>` },
    steps: ["Tách kỹ năng ẩn và hạng hiển thị", "Thiết kế bậc hạng và cách cộng/trừ điểm", "Xử lý người bỏ trận", "Thiết kế phần thưởng cuối mùa"],
    fields: [["Kỹ năng ẩn và ghép trận", "", 3], ["Bậc hạng và điểm", "", 3], ["Xử lý bỏ trận", "", 2], ["Phần thưởng cuối mùa", "", 2]],
    check: ["Người thắng đều đặn thấy mình tiến bộ", "Đồng đội của người bỏ trận không bị phạt nặng", "Phần thưởng không ảnh hưởng sức mạnh"]
  },
  l22: {
    ex: { title: "Khung case study một trang", html: `
<ol><li><b>Vấn đề:</b> người chơi bỏ game ở màn 3 (40%).</li>
<li><b>Quá trình:</b> xem bản đồ nhiệt, quan sát 5 người chơi.</li>
<li><b>Quyết định:</b> đổi vị trí cửa, thêm ánh sáng dẫn đường.</li>
<li><b>Kết quả:</b> tỉ lệ qua màn tăng từ 60% lên 85%.</li>
<li><b>Bài học:</b> “khó” thường là “không hiểu”.</li></ol>` },
    steps: ["Chọn một dự án bạn đã làm (kể cả bài tập ở web này)", "Viết theo khung 5 phần", "Thêm 1–2 hình (sơ đồ, ảnh trước/sau)", "Rút gọn còn tối đa một trang"],
    fields: [["Vấn đề", "", 2], ["Quá trình", "", 3], ["Quyết định", "", 3], ["Kết quả", "", 2], ["Bài học", "", 2]],
    check: ["Có số liệu hoặc bằng chứng cho kết quả", "Thể hiện quá trình suy nghĩ, không chỉ thành phẩm", "Đọc hết trong 2 phút"]
  }
};
