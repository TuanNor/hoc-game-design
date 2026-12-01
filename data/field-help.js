// Gợi ý cho từng ô bài làm: [câu hỏi gợi ý, câu trả lời mẫu ngắn]. Thứ tự khớp với fields của bài.
window.GD = window.GD || {};
GD.fieldHelp = GD.fieldHelp || {};

Object.assign(GD.fieldHelp, {
  l13: [
    ["Tiền vào từ đâu, mỗi giờ bao nhiêu? Tiền ra ở đâu, mỗi giờ bao nhiêu?", "Nguồn: bán nông sản 120 xu/giờ, nhiệm vụ ngày 50 xu/ngày.\nHố: hạt giống 40 xu/giờ, nâng cấp chuồng 200 xu (tăng 25% mỗi lần)."],
    ["Mở công cụ mô phỏng: ngày nào cột “Hết thứ để mua” chuyển màu cho mỗi kiểu người chơi?", "Chơi ít: chưa lạm phát trong 30 ngày.\nTrung bình: ngày 21.\nChơi nhiều: ngày 12."],
    ["Người chơi muốn tiêu tiền vào thứ gì dù không bắt buộc? Nó có giới hạn không?", "Đồ trang trí nhà giá cao, không giới hạn số lượng. Người chơi nhiều thích khoe nhà, nên tự nguyện tiêu tiền dư."]
  ],
  l14: [
    ["Liệt kê 4 độ hiếm và tỉ lệ; tổng có bằng 100% không?", "Thường 70% · Hiếm 25% · Sử thi 4,5% · Huyền thoại 0,5% (tổng 100%)."],
    ["Nhập tỉ lệ món hiếm nhất vào công cụ, pity = 0. Trung bình bao nhiêu lần? 10% người xui nhất cần bao nhiêu lần?", "Huyền thoại 0,5%: trung bình 200 lần; 10% người xui nhất vẫn chưa có sau ~460 lần."],
    ["Đặt pity ở lần nào? Trung bình còn bao nhiêu lần?", "Pity ở lần 100: trung bình ~79 lần, không ai phải đánh quá 100 lần."],
    ["Vì sao con số đó không quá ngắn (mất giá trị) cũng không quá dài (nản)?", "100 lần ≈ 2 tuần chơi đều đặn: đủ hiếm để món vẫn quý, nhưng người xui vẫn có điểm kết thúc rõ ràng."]
  ],
  l15: [
    ["Bạn dùng engine nào, dựng nhân vật bằng gì?", "Godot 4, CharacterBody2D, nhân vật là một hình vuông."],
    ["Sau khi thêm gia tốc, nhân vật cảm giác thế nào so với lúc đầu? Ghi cả con số.", "Đạt tốc độ tối đa trong 0,1 giây: bớt “giật cục”, giống đang chạy hơn là trượt."],
    ["Có còn lúc bấm nhảy mà không nhảy không?", "Coyote 6 khung: hết cảm giác “bấm rồi mà không nhảy” khi rời mép."],
    ["Bấm nhảy sớm trước khi chạm đất có còn bị nuốt mất không?", "Buffer 8 khung: nhảy liên tục mượt, không phải canh đúng khung chạm đất."],
    ["Hiệu ứng nào bạn thêm, cảm giác lực thay đổi ra sao?", "Rung màn hình 0,15 giây khi tiếp đất từ cao + bụi: cú rơi có trọng lượng."],
    ["So bản đầu và bản cuối: lớp nào đổi cảm giác nhiều nhất?", "Coyote time: ít thấy nhất nhưng làm game bớt “bất công” rõ rệt."]
  ],
  l16: [
    ["Chuyện gì đã xảy ra trong căn phòng? (người chơi sẽ không đọc câu này)", "Một gia đình phải bỏ nhà đi gấp trong đêm vì có thứ gì đó xông vào."],
    ["Mỗi đồ vật trả lời: chuyện gì, ai, vì sao? Đặt ở đâu?", "Bàn ăn 3 bộ bát, thức ăn còn nguyên (giữa phòng)\nGhế đổ ngửa ra sau\nVali mở dở, quần áo trẻ em rơi ra\nLịch khoanh đỏ một ngày\nCửa sổ vỡ, kính rơi vào trong\nGấu bông nằm sát cửa ra"],
    ["Đưa danh sách cho một người, ghi lại họ đoán gì. Gần đúng không?", "Họ đoán: “có kẻ đột nhập, cả nhà chạy vội, đứa bé làm rơi gấu”. Gần đúng; không ai để ý cái lịch."]
  ],
  l17: [
    ["Bạn muốn biết điều gì về người chơi? Mỗi câu trả lời được bằng quan sát hoặc số liệu.", "1. Người chơi có hiểu cách hồi máu không?\n2. Có tìm thấy đường tới làng không?\n3. Có muốn chơi tiếp sau 20 phút không?"],
    ["Ghi sự kiện nào thì trả lời được 3 câu hỏi trên?", "Chết (vị trí, nguyên nhân) · thời gian tới làng · số lần mở bản đồ · lần dùng bình máu đầu tiên · thời điểm thoát game"],
    ["Câu mở, không dẫn dắt (không hỏi “có vui không?”).", "Lúc nào bạn thấy bối rối nhất?\nKể lại game cho bạn bè trong một câu.\nBạn sẽ làm gì nếu chơi tiếp?"],
    ["Con số nào thì coi là thành công cho từng câu hỏi?", "≥ 80% người dùng bình máu trước khi chết lần 2 · ≥ 70% tới làng trong 10 phút · ≥ 60% nói muốn chơi tiếp."]
  ],
  l18: [
    ["Liệt kê tính năng, chấm giá trị (với trải nghiệm) và chi phí (công sức) từ 1–5.", "Chiến đấu cơ bản · 5 · 3\nChế tạo · 3 · 4\nCo-op online · 4 · 5\n3 boss · 5 · 3\n…"],
    ["Những tính năng nào đủ để có core loop hoàn chỉnh trong 3 tháng?", "Chiến đấu cơ bản, 3 boss, 5 màn, nâng cấp vũ khí đơn giản, menu chính."],
    ["Cắt gì, vì sao (giá trị thấp, chi phí cao, không phục vụ pillar)?", "Chế tạo: giá trị 3, chi phí 4.\nCo-op online: chi phí 5, để bản cập nhật sau."]
  ],
  l19: [
    ["Một câu ngắn; nó nghĩa là gì, không có nghĩa là gì; một tính năng hợp và một tính năng hấp dẫn nhưng vi phạm.", "Bão là đối thủ chính.\nNghĩa là: thời tiết đổi đường đi. Không có nghĩa là: không có kẻ địch nào.\nHợp: bão chặn cầu. Vi phạm: boss người khổng lồ."],
    ["Pillar thứ hai, cùng 4 ý như trên.", "Mỗi chuyến đi 20 phút.\nHợp: hành trình ngắn có điểm về. Vi phạm: hầm ngục 2 giờ."],
    ["Pillar thứ ba. Nó có loại bỏ được ý tưởng nào không?", "Chuẩn bị quan trọng hơn phản xạ.\nHợp: chọn đồ trước chuyến. Vi phạm: combo chiến đấu phức tạp."]
  ],
  l20: [
    ["Mùa này kể về gì, kéo dài bao lâu?", "“Lễ hội đèn lồng”, 8 tuần."],
    ["Bao nhiêu cấp? Nhánh miễn phí nhận gì, nhánh trả phí nhận gì?", "50 cấp. Miễn phí: quà mỗi 5 cấp. Trả phí: trang phục, hiệu ứng (không bán sức mạnh)."],
    ["3 sự kiện có luật chơi khác nhau, vào tuần nào?", "Tuần 2: thả đèn (hợp tác) · Tuần 5: đua thuyền (cạnh tranh) · Tuần 7: giải đố đèn (một mình)."],
    ["Đối chiếu danh sách dark pattern trong bài: có mục nào vi phạm không?", "Không bán sức mạnh ✓ · giá hiển thị bằng tiền thật ✓ · không đếm ngược giả ✓ · không nhắm trẻ em ✓."]
  ],
  l21: [
    ["Điểm ẩn dùng để ghép trận tính thế nào?", "Điểm kiểu Elo, chỉ dùng để ghép trận, người chơi không thấy."],
    ["Có những hạng nào, thắng/thua cộng trừ bao nhiêu?", "Đồng → Bạc → Vàng → Kim cương, mỗi bậc 100 điểm. Thắng +20, thua −15."],
    ["Người bỏ trận bị phạt gì? Đồng đội còn lại thì sao?", "Người bỏ −30 và khoá 10 phút; đồng đội còn lại chỉ −5."],
    ["Cuối mùa thưởng gì mà không ảnh hưởng sức mạnh?", "Khung ảnh đại diện theo hạng cao nhất đạt được trong mùa."]
  ],
  l22: [
    ["Vấn đề cụ thể là gì, có số liệu không?", "40% người chơi bỏ game ở màn 3."],
    ["Bạn đã làm gì để tìm nguyên nhân?", "Xem bản đồ nhiệt, quan sát 5 người chơi thử."],
    ["Bạn quyết định thay đổi gì, vì sao?", "Đổi vị trí cửa và thêm ánh sáng dẫn đường, vì người chơi không thấy cửa."],
    ["Thay đổi đó đem lại con số nào?", "Tỉ lệ qua màn 3 tăng từ 60% lên 85%."],
    ["Lần sau bạn sẽ làm khác gì?", "“Khó” thường là “không hiểu”: kiểm tra khả năng nhìn thấy trước khi giảm độ khó."]
  ],

  // ── Bài chuyên sâu ──
  sy1: [
    ["Cửa hàng có những trạng thái nào? Mỗi mũi tên: điều kiện gì, chuyện gì xảy ra?", "Đầy hàng → Đã mua một phần: khi có món được mua\nĐã mua một phần → Hết hàng: khi món cuối được mua\nHết hàng → Đang hồi: ngay lập tức, bắt đầu đếm giờ\nĐang hồi → Đầy hàng: sau restock_seconds"],
    ["Mỗi dòng một món, ID không dấu, đơn vị trong tên cột.", "potion_small · Bình máu nhỏ · 10 · 600 giây · 50\narrow_bundle · Bó tên · 20 · 300 giây · 30\n…"],
    ["Chuyện gì xảy ra khi offline, khi hai người mua món cuối cùng lúc…?", "Offline: thời gian tính theo giờ máy chủ.\nHai người mua món cuối cùng lúc: máy chủ quyết định, người sau nhận thông báo hết hàng."]
  ],
  sy2: [
    ["Chọn công thức nào, vì sao?", "XP cần = 35 × cấp^1,5: chậm dần vừa phải, không thành “tường” ở cấp cao."],
    ["Người chơi kiếm bao nhiêu XP/giờ ở đầu, giữa, cuối game? Tổng bao nhiêu giờ?", "Đầu 1.500 · giữa 2.500 · cuối 4.000 XP/giờ. Tổng ≈ 66.000 XP ≈ 21 giờ."],
    ["Mỗi vài cấp có gì mới? Có khoảng trống nào quá 3 cấp không?", "Cấp 2: kỹ năng 2 · Cấp 5: khu rừng · Cấp 8: chế tạo · Cấp 10: thú cưỡi · … · Cấp 30: hầm ngục cuối"]
  ],
  sy3: [
    ["Hàng là vật liệu, cột là yếu tố; mỗi ô là một luật.", "Cỏ × Lửa: cháy lan · Gỗ × Nước: không đổi · Kim loại × Điện: dẫn điện · Nước × Băng: đóng băng thành đường đi · …"],
    ["Tình huống nào người chơi tự nghĩ ra từ các luật, không được viết sẵn?", "Đốt cỏ để lửa lan theo gió về trại địch.\nĐổ nước rồi bắn tên điện làm tê cả nhóm.\nĐóng băng mặt hồ để đi qua."],
    ["Cách nào “phá game” làm nó nhàm chán? Sửa luật gốc nào?", "Đốt cỏ quanh mình liên tục để quái không tới gần → cỏ cháy rồi cần 10 phút mới mọc lại."]
  ],
  cb1: [
    ["Nhân vật kiểu gì, bạn muốn người chơi đánh thế nào?", "Kiếm sĩ cận chiến, lối chơi thăm dò rồi phạt đối thủ khi họ hở."],
    ["Mỗi đòn: startup/active/recovery (khung), sát thương, vai trò.", "Chém nhanh 6/3/12 · 10 · thăm dò\nChém nặng 18/5/28 · 35 · phạt\nĐâm xa 12/4/20 · 18 · giữ khoảng cách\nXoay kiếm 14/10/30 · 25 · thoát vây"],
    ["Đòn nào nối được vào đòn nào, trong khung nào?", "Chém nhanh → Chém nặng: huỷ recovery ở khung 8–12 của chém nhanh."]
  ],
  cb2: [
    ["Chương này đã dạy người chơi những kỹ năng nào?", "Né lăn, đỡ đòn, đánh vào lưng."],
    ["Mỗi kẻ địch “hỏi” người chơi câu gì? Không trùng nhau.", "Lính khiên: biết đánh vòng sau không?\nCung thủ: biết áp sát hoặc nấp không?\nKẻ tự nổ: biết giữ khoảng cách không?"],
    ["Boss có 3 giai đoạn ở mốc máu nào, mỗi đòn nguy hiểm báo trước thế nào?", "GĐ1: chém ngang (giơ tay 0,8 giây), đập khiên\nGĐ2 (60%): thêm lao tới, lộ lưng 1,5 giây\nGĐ3 (25%): chém hai lần + lao tới, cầu sập dần"]
  ],
  cb3: [
    ["Chọn K trong công thức giáp/(giáp + K). K lớn hay nhỏ thì sao?", "K = 100: 100 giáp giảm 50%. K lớn làm giáp ít tác dụng hơn."],
    ["Mỗi ô: TTK của vũ khí với loại giáp đó (sau sát thương kỳ vọng).", "Kiếm vs giáp nhẹ 5,2 giây · vs giáp nặng 8,3 giây\nBúa vs giáp nhẹ 7,9 giây · vs giáp nặng 10,6 giây\n…"],
    ["Bạn đổi gì để mỗi vũ khí tốt nhất ở ít nhất một tình huống? Giải thích bằng số.", "Búa thêm xuyên giáp 30%: vs giáp nặng còn 7,4 giây, giờ tốt nhất với giáp nặng."]
  ],
  ec1: [
    ["Chia người chơi thành ít nhất 3 nhóm theo giờ chơi và hành vi.", "Ít: 0,5 giờ/ngày · Trung bình: 2 giờ/ngày · Nhiều: 5 giờ/ngày, cày nhiệm vụ."],
    ["Mỗi nguồn/hố: lượng mỗi giờ hoặc mỗi lần.", "Nguồn: rơi vàng 300/giờ, nhiệm vụ ngày 500/ngày…\nHố: sửa đồ 80/giờ, nâng cấp 1.000/lần…"],
    ["Đổi từng tham số ±20%, ngày lạm phát thay đổi thế nào? Giả định nào nhạy nhất?", "Rơi vàng +20%: lạm phát từ ngày 24 sớm lên ngày 17 → nhạy nhất, cần theo dõi đầu tiên."]
  ],
  ec2: [
    ["Người chơi trung bình kiếm bao nhiêu mỗi giờ? Giả định dựa trên gì?", "1.000 vàng/giờ, từ nhiệm vụ + rơi đồ ở khu giữa game."],
    ["Mỗi món: giá · bằng bao nhiêu giờ chơi · vì sao đáng.", "Thuốc hồi máu · 50 · 3 phút · dùng thường xuyên\nKiếm thép · 3.000 · 3 giờ · nâng cấp rõ rệt\nÁo choàng hiếm · 12.000 · 12 giờ · mục tiêu cả tuần"],
    ["Phần cố định là gì, phần biến đổi là gì, có đảm bảo không?", "Cố định 200 vàng/ngày + 10% cơ hội đá quý, chắc chắn có sau 7 ngày."]
  ],
  ec3: [
    ["6 chỉ số nào cho biết kinh tế khoẻ hay không? Ngưỡng cảnh báo là bao nhiêu?", "Hố/nguồn < 0,6 trong 7 ngày · tài sản trung vị tăng > 30%/tuần · giá quặng giảm > 40% trong 3 ngày · top 1% giữ > 30% tổng tiền · …"],
    ["Vượt mỗi ngưỡng thì làm gì?", "Hố/nguồn thấp → mở sự kiện trang trí giới hạn.\nGiá quặng tụt → kiểm tra bot ở khu mỏ."],
    ["Viết thông báo như gửi thật: thay đổi gì, vì sao, khi nào.", "Từ thứ Hai, phí sửa đồ tăng 10% để giữ giá trị vàng. Đồng thời mở cửa hàng trang trí mới. Cảm ơn mọi người đã báo giá chợ bất thường."]
  ],
  mo1: [
    ["Tính doanh thu tháng và ARPDAU, ghi rõ đơn vị.", "50.000 × 3% = 1.500 người trả; × 200.000đ = 300 triệu/tháng.\nARPDAU = 300tr / (50.000 × 30) ≈ 200đ."],
    ["Chỉ số nào yếu nhất, trỏ tới phần thiết kế nào?", "D30 chỉ 8%: vòng meta và lý do quay lại sau tuần đầu còn yếu."],
    ["Mỗi đề xuất kèm chỉ số bạn sẽ theo dõi.", "1. Sự kiện tuần có phần thưởng sưu tầm → theo dõi D30.\n2. Mục tiêu dài hạn (căn cứ) → theo dõi số ngày hoạt động trung bình."]
  ],
  mo2: [
    ["Game gì, người chơi là ai, chơi bao lâu mỗi ngày?", "Game nông trại mobile, người chơi 25–40 tuổi, 2–3 phiên ngắn mỗi ngày."],
    ["Mỗi tuần: sự kiện · nặng/nhẹ · nội dung tái sử dụng.", "Tuần 1: thu thập đèn lồng · nhẹ · bản đồ cũ\nTuần 2: boss giới hạn · nặng · boss cũ + luật mới\nTuần 3: nghỉ (quà đăng nhập) · rất nhẹ\n…"],
    ["Mỗi sự kiện đo bằng chỉ số nào?", "Tỉ lệ tham gia sự kiện ≥ 40% DAU; D7 của người mới trong tuần sự kiện."]
  ],
  mo3: [
    ["Giá thật · lượng tiền ảo cho 5 gói. Giá vật phẩm có chia hết không?", "$1 · 100 · $5 · 550 · $10 · 1.200 · $20 · 2.500 · $50 · 6.500"],
    ["Gói khởi đầu: giá, nội dung, mua mấy lần? 3 mục nổi bật là gì?", "Gói khởi đầu $1: 300 kim cương + trang phục, mua 1 lần.\nNổi bật: trang phục mùa, hiệu ứng chém, khung ảnh."],
    ["Có giá thật hiển thị không? Có ép dư lẻ không? Quy định nào cần hỏi pháp lý?", "Giá thật hiện cạnh kim cương ✓ · giá vật phẩm là bội số 100 ✓ · cần hỏi: công bố tỉ lệ rương ở thị trường phát hành."]
  ],
  lv1: [
    ["Các thông số: cao nhân vật, nhảy cao/xa, tốc độ, cửa, hành lang, vật nấp.", "Cao 1,8 m · nhảy cao 1,2 m · nhảy xa 4 m · chạy 6 m/giây · cửa 1,5 × 2,5 m · hành lang ≥ 3 m · nấp thấp 1 m / cao 2 m"],
    ["Đường chính, đường phụ, bí mật nằm ở đâu, dùng màu quy ước gì?", "Đường chính (xanh lá) chéo qua sân 70 m · đường phụ trên mái (vàng) · bí mật sau tháp nước, khe 3,5 m."],
    ["Với tốc độ chạy, đi hết mỗi đường mất bao lâu?", "Đường chính 70 m ≈ 12 giây · đường mái ≈ 20 giây."]
  ],
  lv2: [
    ["Người chơi đi vòng thế nào từ điểm bắt đầu?", "Cổng → hầm (hẹp, tối) → tháp chuông → xuống thang → về cổng."],
    ["Đoạn nén (hẹp, tối) và đoạn giãn (mở ra) nằm ở đâu? Người chơi thấy gì?", "Ra khỏi hầm, lên tháp chuông: thấy toàn cảnh thung lũng và lâu đài mục tiêu."],
    ["Cửa khoá thấy lúc nào, chìa ở đâu, đường tắt rút ngắn bao nhiêu?", "Cửa sắt thấy ngay ở cổng; chìa ở tháp; mở từ phía trong thành đường tắt về cổng."]
  ],
  lv3: [
    ["Bản đồ 3 làn: mỗi làn hợp kiểu vũ khí nào?", "Làn trái hẹp, nhiều góc (cận chiến) · giữa mở, đường nhìn dài (bắn tỉa) · phải nhiều độ cao."],
    ["Điểm nghẽn ở đâu, đường vòng nào đi qua được?", "Cầu giữa là điểm nghẽn; đường vòng dưới gầm cầu và qua toà nhà bên phải."],
    ["Từ hồi sinh tới từng khu, mỗi đội mất bao lâu? Chênh ≤ 2 giây không?", "Trái A 9 / B 10 · Giữa 12 / 12 · Phải A 10 / B 9 giây."]
  ],
  en1: [
    ["Mỗi kẻ địch: vai trò · điểm ngân sách · hành vi.", "Lính · 1 · lao vào đông · Tầm xa · 2 · đứng xa bắn · Tank · 3 · chặn đường · Hỗ trợ · 3 · hồi máu đồng đội · Quấy rối · 2 · đánh lén · Tinh nhuệ · 6"],
    ["4 tổ hợp cùng ngân sách 10; mỗi tổ hợp ép người chơi làm gì?", "Tank + 2 tầm xa + 3 lính → đánh vòng\nHỗ trợ + 7 lính → tìm và ưu tiên\n…"],
    ["Tổ hợp nào ép cùng một hành vi? Đổi thế nào?", "Tổ hợp 1 và 4 đều ép đánh vòng → đổi tổ hợp 4 thành 2 quấy rối + 2 tank để ép giữ khoảng cách."]
  ],
  en2: [
    ["Lính canh nhìn xa bao nhiêu, góc bao nhiêu độ, nghe trong bán kính nào?", "Nhìn 15 m, góc 90°, nghe tiếng chạy trong 8 m, tiếng đi bộ 3 m."],
    ["Viết cây theo thứ tự ưu tiên: sống sót trước, rồi phát hiện, rồi điều tra, cuối cùng đi tuần.", "Selector\n├ Sequence: [Máu < 25%] → [Chạy về đồng đội]\n├ Sequence: [Thấy người chơi] → [Báo động] → [Xin lượt] → [Tấn công]\n├ Sequence: [Nghe động] → [Tới chỗ] → [Tìm 5 giây]\n└ [Đi tuần]"],
    ["2 luật công bằng + tự chạy cây với 3 tình huống.", "Luật: tối đa 2 lính tấn công cùng lúc; luôn hét trước khi tấn công.\nTình huống: người chơi ném đá → lính tới chỗ tiếng động → tìm 5 giây → về đi tuần."]
  ],
  en3: [
    ["Mỗi 30 giây: cường độ (ngân sách đang hoạt động) là bao nhiêu?", "0:00–0:30: 4 · 0:30–1:30: 8 · 1:30–2:30: 14 (cao trào) · 2:30–3:00: 2 (giải toả)"],
    ["Mỗi đợt: gồm ai, xuất hiện ở đâu (có báo hiệu), khi nào bắt đầu?", "Đợt 2: tank + tầm xa từ tháp, khi đợt 1 còn ≤ 2, có tiếng chuông báo."],
    ["Đạo diễn AI đọc chỉ số gì và làm gì?", "Máu người chơi < 30% → hoãn đợt kế 10 giây và thả 1 bình máu."]
  ],
  ux1: [
    ["Liệt kê từng màn hình người chơi đi qua, đếm số lần bấm.", "Màn chính → Menu → Thợ rèn → Chọn vũ khí → Nâng cấp → Xác nhận = 6 lần bấm."],
    ["Mỗi màn hình có những gì, ưu tiên gì (mô tả bằng chữ cũng được)?", "Chi tiết vũ khí: hình lớn trái, chỉ số phải, nút “Nâng cấp” dưới cùng, nguyên liệu cần hiện ngay dưới nút."],
    ["Thiếu nguyên liệu, kho đầy, đang tải thì hiện gì? Luồng mới mấy lần bấm?", "Thiếu nguyên liệu: nút mờ + hiện món thiếu và nơi kiếm. Luồng mới: Kho đồ → Vũ khí → Nâng cấp = 3 lần bấm."]
  ],
  ux2: [
    ["Mỗi thông tin: tần suất cần · loại UI · vị trí.", "Máu · liên tục · non-diegetic + meta khi thấp · dưới trái\nĐạn · liên tục · diegetic trên súng\nMục tiêu · thỉnh thoảng · spatial"],
    ["Mỗi sự kiện quan trọng báo qua ít nhất 2 kênh nào?", "Bị trúng đòn: nháy đỏ + chỉ hướng + tiếng va + rung tay cầm."]
  ],
  ux3: [
    ["Mỗi nhiệm vụ: bao nhiêu người hoàn thành, thời gian trung bình, vấn đề gặp.", "Trang bị mũ 5/5 · 12 giây\nBán 3 món 3/5 · 48 giây · không thấy chọn nhiều\nĐổi phím nhảy 2/5 · 70 giây · cài đặt nằm sâu 4 cấp"],
    ["Mỗi vấn đề vi phạm nguyên tắc nào?", "Không thấy chọn nhiều → “nhận ra thay vì nhớ”.\nBán món hiếm không hỏi lại → “ngăn lỗi”."],
    ["Tuỳ chọn cho hình, tiếng, điều khiển.", "Phụ đề chỉnh cỡ, có nền · đổi phím, giữ ↔ bấm · chế độ mù màu · giảm rung màn hình."]
  ],
  na1: [
    ["Ai, muốn gì, chuyện gì ngăn cản, kết thúc ra sao?", "Một cô bé học việc mất thầy vào tay quân xâm lược. Cô vượt ba vùng đất để cứu thầy. Cuối cùng cô phải chọn giữa cứu thầy và cứu làng."],
    ["Mỗi nhịp: thay đổi gì trong truyện · gameplay đi kèm · cảm xúc · có cắt cảnh không.", "1: Làng bị tấn công · dạy di chuyển · hoảng loạn · có\n2: Gặp người thầy · dạy chiến đấu · hy vọng · không\n3: Thầy bị bắt · boss đầu · tức giận · có\n…"]
  ],
  na2: [
    ["2–3 đặc điểm lời nói của mỗi nhân vật.", "Thợ rèn: câu ngắn cộc, hay càu nhàu, quý người chơi.\nCô học việc: hay hỏi ngược, dùng từ trẻ trung."],
    ["ID · người nói · thoại; mỗi dòng dưới 2 dòng hiển thị.", "smith_greet_01 · Thợ rèn · Lại gãy à? Đưa đây.\napp_reply_01 · Học việc · Lần này không phải lỗi tôi đâu nhé?\n…"],
    ["3 sự kiện × 4 biến thể, có ID.", "guard_spot_01–04: Ai đó! / Có kẻ lạ! / Đứng lại! / Báo động!"]
  ],
  na3: [
    ["3 lựa chọn lớn tách ra ở đâu, hội tụ lại ở nút thắt nào?", "Lựa chọn 1 (cứu dân / đuổi địch) → nút thắt 1: đến thành phố\nLựa chọn 2, 3 → nút thắt 2: trận cuối"],
    ["Biến nào ghi nhớ lựa chọn, dùng lại ở đâu?", "cuu_dan_lang: bà lão tặng bản đồ ở nút thắt 1\ndanh_tieng: giá cửa hàng ở thành phố"],
    ["Lựa chọn nào được nhắc lại muộn, ở đâu?", "Cứu dân làng ở chương 1 → dân làng xuất hiện giúp ở trận cuối."],
    ["Dán link nếu bạn làm bằng Twine/Ink.", "https://… (hoặc để trống nếu viết bằng văn bản)"]
  ],
  qu1: [
    ["Nhiệm vụ nhàm chán ban đầu là gì?", "Thu thập 10 thảo dược."],
    ["Vì sao người chơi quan tâm (gắn với ai)? Mục tiêu đo được là gì?", "Mồi: con gái bà lang sốt cao. Mục tiêu: hái 5 nhánh lá bạc ở bờ suối."],
    ["Bất ngờ gì xảy ra, người chơi chọn giữa những gì?", "Thợ săn đã rào bờ suối, họ cũng cần lá. Chọn: lấy hết, chia sẻ, hay tìm nguồn khác trong hang."],
    ["Thưởng gì (vật chất và cảm xúc), thế giới thay đổi thế nào?", "Thuốc hồi máu + bà lang giảm giá. Thợ săn thành đồng minh hoặc kẻ thù ở chương sau."]
  ],
  qu2: [
    ["Mỗi bước: trạng thái · điều kiện chuyển · hành động khi chuyển.", "Đã nhận → Tìm chìa: khi nói chuyện với lính gác · bật điểm đánh dấu kho\nTìm chìa → Mở cửa: khi nhặt chìa · đổi điểm đánh dấu\n…"],
    ["Người chơi có thể làm sai thứ tự thế nào? Xử lý ra sao?", "Có chìa trước khi nhận → bỏ qua bước tìm chìa.\nGiết người đưa tin → thư rơi ra từ xác.\nTải lại giữa chừng → NPC ở điểm kiểm tra gần nhất."],
    ["Ghi lại sự kiện nào để QA tìm lỗi kẹt?", "Mỗi lần đổi trạng thái nhiệm vụ (bước cũ → mới, thời điểm, vị trí người chơi)."]
  ],
  qu3: [
    ["Người chơi phải đạt điều gì (không phải đi đường nào), ở đâu?", "Lấy tài liệu trong phòng làm việc tầng 2 của dinh thự có 8 lính gác."],
    ["4 cách theo 4 trục: chiến đấu, lén lút, xã hội, hệ thống.", "Chiến đấu: đánh cổng chính\nLén: mái nhà phía đông lúc đổi ca 22:00\nXã hội: cải trang người giao rượu\nHệ thống: thả chuột vào bếp để quản gia rời phòng"],
    ["Thế giới phản ứng khác nhau thế nào với mỗi cách?", "Chiến đấu → lính tăng cường 1 ngày · Lén → người giao nhiệm vụ khen “không ai bị thương” · …"]
  ],
  ct1: [
    ["3 trục biến thể; mỗi trục đổi cách chơi thế nào?", "Hình dạng (đơn / vùng / đường): đổi cách nhắm.\nHiệu ứng (sát thương / khống chế / hồi): đổi vai trò.\nThời gian (tức thì / kéo dài): đổi nhịp."],
    ["Tên ghép theo cấu trúc nào để đọc là đoán được?", "[Hiệu ứng] + [Hình dạng]: “Băng Trận” = khống chế + vùng."],
    ["12 nội dung tạo từ khuôn.", "Băng Trận · Lửa Đơn · Gió Đường · Hồi Vùng · …"],
    ["Ô nào còn trống, ô nào quá đông?", "Ô “hồi phục – đường thẳng” trống; ô “sát thương – đơn mục tiêu” có 4 kỹ năng, trùng lặp."]
  ],
  ct2: [
    ["Chủ đề gì? 3 lối chơi (archetype) nào?", "“Biển sâu”: Hy sinh, Thuỷ triều, Bầy đàn."],
    ["Bao nhiêu lá ở mỗi mức chi phí? Bao nhiêu lá thường/hiếm?", "Chi phí 1: 8 · 2: 9 · 3: 7 · 4: 4 · 5+: 2. Thường 18 · hiếm 9 · huyền thoại 3."],
    ["Mỗi lá: tên · chi phí · hiệu ứng · archetype.", "Cá mồi · 1 · khi bị hy sinh, rút 1 lá · Hy sinh\nSóng lớn · 3 · mạnh thêm 1 mỗi lượt · Thuỷ triều\n…"],
    ["Lá nào nối 2 archetype, lá nào là mục tiêu xây bộ? Có lá nào quá mạnh?", "Lá keo: Cá mập đầu đàn (Bầy đàn + Hy sinh). Lá khoá: Vua thuỷ triều. Kiểm tra: không lá nào luôn được chọn."]
  ],
  ct3: [
    ["Các bước từ ý tưởng tới game, ai phụ trách bước nào?", "Đề xuất (designer) → Thiết kế (designer) → Nhập liệu (content) → Kiểm tra tự động (công cụ) → Chơi thử (QA) → Duyệt (lead) → Bàn giao art/dịch"],
    ["Quy tắc nào máy kiểm tra được?", "ID duy nhất · sát thương trong khoảng theo độ hiếm · giá bán < giá mua · icon tồn tại · có bản dịch · mô tả ≤ 120 ký tự"],
    ["Giọng văn, cách đặt tên, giới hạn chỉ số, kèm ví dụ chuẩn.", "Giọng: ngắn, hơi hài. Tên: [chất liệu] + [loại]. Ví dụ chuẩn: “Kiếm Đồng – Rẻ, bền, không ấn tượng.”"]
  ],
  td1: [
    ["Mỗi script viết dạng: Khi … nếu … thì …", "Khi người chơi vào vùng cửa, nếu có chìa đỏ, thì mở cửa và phát tiếng cót két.\nKhi đứng trên công tắc đủ 2 giây, thì hạ cầu."],
    ["Biến nào designer cần chỉnh trong editor (không có số ma thuật)?", "requiredKey = key_red · upTime = 1.0 · downTime = 2.0 · holdTime = 2.0"],
    ["Dán code/Blueprint hoặc mô tả; gặp lỗi gì, sửa thế nào?", "Lỗi: cửa mở 2 lần khi 2 nhân vật vào cùng lúc → thêm biến isOpen kiểm tra trước."]
  ],
  td2: [
    ["Prototype phải trả lời đúng một câu hỏi gì?", "Kéo – thả để ném bom theo quỹ đạo có tạo cảm giác “đã” không?"],
    ["Giữ gì để trả lời câu hỏi, cắt gì?", "Giữ: quỹ đạo, nổ, vật bị phá. Cắt: menu, âm nhạc, tiến trình, AI."],
    ["Chia 48 giờ thành các mốc.", "0–4: điều khiển · 4–20: ném + nổ chạy được · 20–36: chỉnh feel · 36–48: cho người chơi thử"],
    ["3 người chơi thế nào? Kết luận: tiếp tục, đổi, hay bỏ?", "Cả 3 chơi > 10 phút, khó ngắm xa → thêm đường dự đoán. Kết luận: tiếp tục."]
  ],
  td3: [
    ["Việc gì bạn làm đi làm lại, mỗi lần mất bao lâu?", "Chép bảng quái từ Google Sheets vào Unity: 15 phút mỗi lần, 3 lần/tuần."],
    ["Đầu vào, đầu ra, giao diện của công cụ.", "Đầu vào: link bảng (ID, máu, sát thương, prefab). Đầu ra: một ScriptableObject cho mỗi quái. Giao diện: nút “Đồng bộ” + log."],
    ["Khi dữ liệu sai thì công cụ làm gì (không làm mất dữ liệu)?", "ID trùng → báo đỏ, không ghi đè. Prefab không tồn tại → bỏ qua dòng đó."],
    ["(Thời gian cũ − mới) × số lần dùng.", "15 phút × 3 lần/tuần × 40 tuần = 30 giờ."]
  ],
  ld1: [
    ["Câu mô tả · cảm xúc · pillar · khán giả · game KHÔNG phải là gì.", "Quán trà trên lưng rùa đi qua các thế giới · thư giãn, tò mò · 3 pillar · 15–35 tuổi thích game nhẹ · không phải game chiến đấu, không có thua."],
    ["Bao lâu duyệt một lần, ai tham gia, ghi lại gì?", "2 tuần/lần, cả đội chơi build 30 phút. Ghi 3 điều tốt, 3 điều cần sửa, người phụ trách."],
    ["Bối cảnh · lựa chọn · quyết định · lý do · cách đảo ngược.", "Co-op online tốn 40% thời gian → chọn co-op cùng máy (giữ pillar, giảm 70% chi phí) → thêm online sau nếu doanh thu đạt."]
  ],
  ld2: [
    ["Mỗi người: mức kinh nghiệm và cách giao việc.", "Junior: giao việc cụ thể kèm ví dụ\nMid: giao vấn đề, họ đề xuất giải pháp\nSenior: giao mục tiêu, họ định nghĩa vấn đề"],
    ["Mỗi người muốn học gì, đang vướng gì?", "Junior: cách viết trường hợp biên · Mid: thuyết trình với lead · Senior: hướng dẫn người khác"],
    ["Góp ý cụ thể (dẫn ví dụ), hướng tới lần sau.", "“Spec chế tạo tuần trước có trường hợp biên rất kỹ. Phần mục đích còn mơ hồ. Lần sau thử viết mục đích trước rồi mới viết luật.”"]
  ],
  ld3: [
    ["Mỗi phương án: làm gì, tốn gì, rủi ro gì.", "Đầy đủ: PvP xếp hạng, trễ 6 tuần.\nRút gọn: PvP 1v1 không xếp hạng, đúng hạn, cắt 2 màn phụ.\nSau phát hành: PvP ở bản cập nhật tháng 2."],
    ["Bạn chọn phương án nào, vì sao (gắn với tầm nhìn)?", "Sau phát hành: giữ chất lượng bản đầu, PvP thành sự kiện mở màn mùa 1."],
    ["Mốc nào đổi?", "Beta giữ nguyên · phát hành đúng hạn · tháng 2: PvP thử nghiệm · tháng 3: PvP xếp hạng."],
    ["5 dòng, không thuật ngữ thiết kế.", "Game ra mắt đúng hạn. Tháng thứ hai có chế độ đấu với người khác, kèm sự kiện ra mắt. Người chơi sớm nhận trang phục đặc biệt."]
  ]
});
