// Gợi ý ô bài làm (phần 2): xưởng viết cơ chế, thể loại, kỹ năng nghề, đi làm.
window.GD = window.GD || {};
GD.fieldHelp = GD.fieldHelp || {};

(function () {
  // Câu hỏi gợi ý dùng chung cho 8 phần của đặc tả cơ chế
  const SPEC_HINTS = [
    "Người chơi làm gì (động từ), chuyện gì thay đổi (có số), để làm gì?",
    "Bạn muốn người chơi cảm thấy gì, hoặc phải đưa ra quyết định gì?",
    "Mỗi dòng một luật, đánh số, dạng “Khi/Nếu … → …”. Có số cụ thể.",
    "Cơ chế có những trạng thái nào? Chuyển từ trạng thái này sang trạng thái kia khi nào?",
    "Mỗi dòng: tên_tham_số · giá trị · đơn vị · ghi chú. Ít nhất 4–6 dòng.",
    "Người chơi thấy, nghe, cảm nhận (rung) gì ở mỗi khoảnh khắc quan trọng?",
    "Tình huống lạ nào có thể làm luật bị lỗi? Mỗi trường hợp xử lý thế nào?",
    "Cơ chế này ảnh hưởng hoặc bị ảnh hưởng bởi cơ chế nào khác?"
  ];
  const spec = (samples) => SPEC_HINTS.map((h, i) => [h, samples[i]]);

  Object.assign(GD.fieldHelp, {
    w1: [
      ["Viết 5 câu: Khi người chơi [động từ], [kết quả có số], để [mục đích].", "Nhảy: Khi người chơi giữ nút nhảy, nhân vật nhảy cao hơn tối đa 50%, để kiểm soát độ cao chính xác.\nNạp đạn: Khi người chơi bấm R, nạp đầy băng sau 1,8 giây và không bắn được lúc đó, để mỗi lần nạp là một rủi ro.\nCâu cá: …"],
      ["5 câu còn lại, cùng công thức.", "Tàng hình: Khi đứng yên trong bụi cỏ, kẻ địch không phát hiện được trừ khi ở gần hơn 2 m, để có chỗ an toàn tạm thời.\nBỏ phiếu: Khi hơn nửa người chơi chọn cùng một người, người đó bị loại cuối vòng, để người chơi phải thuyết phục nhau."],
      ["Câu nào khó nhất, thiếu phần nào (động từ, số, mục đích)?", "Thuần hoá thú: khó đặt con số cho “thân thiết”. Tôi đổi thành “cho ăn 5 lần trong 2 ngày”."]
    ],
    w2: spec([
      "Khi người chơi bấm Nhảy lúc đứng trên đất, nhân vật bật lên; giữ nút càng lâu nhảy càng cao (tối đa 3 ô), để kiểm soát đường bay chính xác.",
      "Cú nhảy dứt khoát, chính xác; người chơi thấy mình chết là do mình, không do điều khiển.",
      "1. Đang trên đất hoặc trong coyote time và bấm Nhảy → bật lên với jump_velocity.\n2. Thả nút khi đang lên → vận tốc lên × jump_cut.\n3. Đang rơi → trọng lực × fall_gravity_mult.\n4. Bấm Nhảy trên không và chạm đất trong buffer_time → tự nhảy khi chạm đất.",
      "Trên đất → Đang lên (khi bấm Nhảy) → Đang rơi (khi vận tốc lên = 0) → Trên đất (khi chạm đất)",
      "jump_height_max · 3 · ô\ntime_to_apex · 0,35 · giây\njump_cut · 0,5 · hệ số\nfall_gravity_mult · 1,6 · hệ số\ncoyote_time · 0,1 · giây\nbuffer_time · 0,12 · giây",
      "Bật lên: tiếng “hụp” ngắn, hình co lại 2 khung. Tiếp đất: bụi, tiếng bịch, hình bẹt 3 khung; rơi cao thì rung tay cầm 0,1 giây.",
      "Đụng trần khi đang lên → vận tốc lên = 0, rơi ngay.\nBị đánh trên không → mất điều khiển 0,2 giây.\nĐứng trên bệ di chuyển → cộng vận tốc bệ khi bật.",
      "Thể lực: nhảy không tốn thể lực. Lướt: được lướt 1 lần trên không sau khi nhảy."
    ]),
    w3: spec([
      "Khi người chơi bấm Đỡ đúng lúc đòn địch chạm (trong 8 khung), không mất máu và địch choáng 40 khung, để người chơi chọn giữa đỡ rủi ro và né an toàn.",
      "Khoảnh khắc đỡ hoàn hảo phải “sướng”; đỡ trượt phải thấy rõ cái giá.",
      "1. Bấm Đỡ → trạng thái Đỡ 30 khung.\n2. Đòn chạm khung 1–8 → Đỡ hoàn hảo: không mất máu, địch choáng 40 khung, hồi 15 thể lực.\n3. Đòn chạm khung 9–30 → Chặn thường: giảm 70% sát thương, mất 20 thể lực.\n4. Không có đòn → về thường, hồi chiêu 20 khung.",
      "Thường → Đỡ (khung 1–30) → Hồi chiêu (20 khung) → Thường",
      "parry_window · 8 · khung\nblock_window · 22 · khung\nstagger_time · 40 · khung\nparry_cooldown · 20 · khung\nblock_reduction · 70 · %",
      "Đỡ hoàn hảo: tia lửa trắng, tiếng kim loại cao, dừng hình 6 khung, rung mạnh 0,1 giây. Chặn thường: tia vàng nhỏ, tiếng trầm.",
      "Đòn viền đỏ → không đỡ được.\nHai đòn cùng khung → đỡ được đòn đầu, đòn sau tính chặn thường.\nĐạn tầm xa → chỉ chặn thường.",
      "Thể lực: chặn thường tiêu thể lực; hết thể lực thì không đỡ được."
    ]),
    w4: spec([
      "Khi người chơi né, chạy nhanh hoặc đánh, thể lực giảm theo bảng; hết thể lực thì bị chậm, để mỗi hành động là một lựa chọn có giá.",
      "Nhịp “tấn công – nghỉ”; người chơi phải tính trước, không spam.",
      "1. Mỗi hành động tiêu thể lực theo bảng.\n2. Không tiêu trong 0,8 giây → hồi 35/giây.\n3. Thể lực về 0 → Kiệt sức.\n4. Kiệt sức → tốc độ −40%, không né/đánh nặng tới khi hồi lên 30.",
      "Bình thường → Kiệt sức (khi = 0) → Bình thường (khi hồi lên 30)",
      "stamina_max · 100 · điểm\nregen_rate · 35 · điểm/giây\nregen_delay · 0,8 · giây\ndodge_cost · 25 · điểm\nsprint_cost · 12 · điểm/giây\nexhaust_recover · 30 · điểm",
      "Thanh thể lực nhấp nháy đỏ dưới 25. Kiệt sức: nhân vật thở dốc (âm thanh + hoạt ảnh), viền màn hình mờ.",
      "Thể lực không đủ cho đòn nặng → không ra đòn, thanh nhấp nháy.\nĐang chạy thì hết → chuyển sang đi bộ.\nBị đánh trong lúc kiệt sức → nhận sát thương bình thường.",
      "Đỡ đòn: chặn thường tiêu 20. Nhảy: không tiêu thể lực."
    ]),
    w5: spec([
      "Khi người chơi chọn công thức đã mở ở bàn chế tạo và đủ nguyên liệu, nguyên liệu mất đi và tạo ra vật phẩm sau time_sec giây, để biến đồ nhặt được thành công cụ.",
      "Cảm giác “tự làm ra đồ”; tò mò thử ghép để tìm công thức mới.",
      "1. Chọn công thức đã mở, đủ nguyên liệu → nút Chế tạo sáng.\n2. Bấm Chế tạo → trừ nguyên liệu, đếm time_sec.\n3. Xong → vật phẩm vào túi.\n4. Ghép 2 nguyên liệu chưa có công thức khớp → mở công thức mới (khám phá).",
      "Chưa mở → Đã mở (nhặt bản vẽ hoặc tự ghép đúng) · Đang chế tạo → Xong",
      "Bảng công thức: recipe_id · inputs · output · station · time_sec · unlock\ncraft_queue_max · 5 · lần\nchest_range · 5 · m",
      "Đang chế: thanh tiến trình + tiếng búa. Xong: vật phẩm bay vào túi, chữ “+1 Đuốc”. Thiếu nguyên liệu: tên nguyên liệu thiếu hiện màu đỏ.",
      "Túi đầy khi chế xong → vật phẩm rơi trước mặt + thông báo.\nNguyên liệu trong rương ≤ 5 m → được dùng.\nHuỷ giữa chừng → trả lại toàn bộ nguyên liệu.",
      "Kho đồ: dùng chung giới hạn ô. Nhiệm vụ: một số bản vẽ là phần thưởng nhiệm vụ."
    ]),
    w6: spec([
      "Khi máu người chơi về 0, họ vào trạng thái Gục trong 30 giây; đồng đội giữ nút Tương tác 4 giây ở gần để cứu, để tạo khoảnh khắc hợp tác căng thẳng.",
      "Đồng đội phải mạo hiểm vì nhau; người bị gục vẫn còn việc để làm.",
      "1. Máu về 0 → Gục: tốc độ 1,5 m/giây, chỉ dùng súng lục, đồng hồ 30 giây.\n2. Đồng đội ≤ 1,5 m giữ Tương tác 4 giây → đứng dậy với 30% máu.\n3. Người cứu bị trúng đòn → tiến trình dừng nhưng giữ lại 2 giây.\n4. Gục lần 2 trong 60 giây → đồng hồ chỉ 15 giây.\n5. Cả đội gục → thua sau 3 giây.",
      "Bình thường → Gục → (được cứu) Bình thường / (hết giờ) Chết",
      "bleedout_time · 30 · giây\nrevive_time · 4 · giây\nrevive_range · 1,5 · m\nrevive_health · 30 · %\nrepeat_window · 60 · giây",
      "Người gục: màn hình đen trắng, nhịp tim. Người cứu: vòng tiến trình trên đầu người gục. Cả đội: biểu tượng trên bản đồ nhấp nháy.",
      "Hai người cùng cứu → máy chủ tính người bắt đầu trước.\nNgười gục rời trận → coi như chết, đồ rơi tại chỗ.\nĐộ trễ: máy chủ quyết định lúc hoàn thành.",
      "Hồi máu: bình máu không dùng được khi Gục. Kẻ địch AI: ưu tiên nhắm người đang cứu."
    ]),
    w7: spec([
      "Khi người chơi mở Rương Sao, nhận một vật phẩm theo bảng tỉ lệ; sau 89 lần không ra Huyền thoại, lần thứ 90 chắc chắn ra, để người xui vẫn có điểm kết thúc.",
      "Hồi hộp khi mở, nhưng không cảm thấy bị lừa.",
      "1. Mỗi lần mở → chọn độ hiếm theo bảng tỉ lệ.\n2. Không ra Huyền thoại → legend_counter + 1.\n3. legend_counter = 89 → lần mở tiếp chắc chắn Huyền thoại.\n4. Ra Huyền thoại → legend_counter = 0.",
      "Bộ đếm 0 → … → 89 → (lần mở chắc chắn) → 0",
      "rate_common · 79,4 · %\nrate_rare · 18 · %\nrate_epic · 2 · %\nrate_legend · 0,6 · %\npity_threshold · 90 · lần",
      "Mở rương: ánh sáng theo màu độ hiếm. Nút “Tỉ lệ” trên màn mở rương. Dòng “Còn tối đa N lần tới Huyền thoại”.",
      "Mất mạng khi đang mở → máy chủ quyết định, kết quả lưu trong lịch sử.\nĐổi loại rương → bộ đếm giữ riêng cho từng loại.\nTổng tỉ lệ khác 100% → không cho xuất bản bảng.",
      "Cửa hàng: rương mua bằng kim cương; giá hiển thị kèm tiền thật. Pháp lý: cần xác nhận quy định công bố tỉ lệ."
    ]),
    w8: [
      ["Ý tưởng lớn, chưa rõ ràng, bạn muốn làm.", "Người chơi có thể điều khiển thời gian."],
      ["Trả lời 5 câu: động từ, phạm vi, giới hạn, mục đích, ngoại lệ.", "Động từ: giữ nút để tua lại · Phạm vi: chỉ nhân vật · Giới hạn: tối đa 5 giây, 3 lần/màn · Mục đích: sửa cú nhảy hụt · Ngoại lệ: kẻ địch không tua lại"],
      ["Những gì KHÔNG làm ở phiên bản này.", "Tua cả thế giới, làm chậm thời gian, tua lại kẻ địch."],
      ...spec([
        "Khi người chơi giữ nút Tua, nhân vật quay ngược theo đúng đường đã đi trong tối đa 5 giây gần nhất, để sửa cú nhảy hụt mà không chơi lại cả đoạn.",
        "Giảm bực bội khi chết vì sai nhỏ; khuyến khích thử những cú nhảy liều.",
        "1. Giữ Tua → nhân vật đi ngược theo vị trí đã ghi, tối đa 5 giây.\n2. Thả nút → tiếp tục chơi từ vị trí đó.\n3. Mỗi màn tối đa 3 lần tua.\n4. Đang tua không nhận sát thương.",
        "Bình thường → Đang tua (giữ nút) → Bình thường (thả nút hoặc hết 5 giây)",
        "rewind_max · 5 · giây\nrewind_uses · 3 · lần/màn\nrecord_rate · 30 · lần/giây",
        "Màn hình chuyển xanh lam, nhạc chạy ngược, vệt bóng nhân vật. Biểu tượng 3 đồng hồ góc màn hình.",
        "Tua qua checkpoint → dừng ở checkpoint.\nTua khi vừa vào màn (< 5 giây) → chỉ tua tới điểm bắt đầu.\nHết lượt tua → nút mờ.",
        "Checkpoint: đặt lại số lượt tua về 3."
      ]),
      ["Người đọc hỏi lại câu gì? Bạn sửa đặc tả thế nào?", "“Đang tua thì bị đánh có sao không?” → thêm luật 4: không nhận sát thương khi đang tua."]
    ],

    // ── Thể loại ──
    g1: [
      ["Một lượt chơi gồm những bước nào? Giữa các lượt người chơi mở khoá gì?", "Một lượt: vào phòng → đánh → chọn 1 trong 3 phần thưởng → boss → chết/thắng.\nMeta: mở khoá nhân vật mới, vật phẩm mới vào kho rơi."],
      ["12 phần thưởng, mỗi món đổi cách chơi.", "Đạn nảy · Đạn xuyên · Lửa · Gió · Khiên gai · Hồi máu khi hạ địch · Tăng tốc · Bom khi lướt · Đạn tách đôi · Choáng · Hút vật phẩm · Chí mạng"],
      ["Cặp nào kết hợp mạnh hơn tổng hai món?", "Đạn nảy + Đạn xuyên: dọn hành lang\nLửa + Gió: lửa lan theo gió\nBom khi lướt + Tăng tốc: lướt nhiều, nổ nhiều"],
      ["Một lượt có bao nhiêu phòng, nhánh, boss?", "3 tầng × 6 phòng, mỗi tầng 2 nhánh (chiến đấu / cửa hàng), boss cuối tầng. Một lượt ~30 phút."],
      ["Meta mạnh tới mức nào thì vẫn cần kỹ năng?", "Chỉ mở khoá lựa chọn mới, không tăng chỉ số vĩnh viễn quá +10% máu."]
    ],
    g2: [
      ["Mỗi chỉ số cho người chơi làm được gì khác?", "Sức mạnh: dùng vũ khí nặng, phá tường gỗ\nKhéo léo: lướt xa hơn, mở khoá bằng tay\nTrí tuệ: thêm ô phép, đọc bia cổ"],
      ["3 lớp nhân vật, mỗi lớp một lối chơi.", "Chiến binh (đỡ đòn) · Thợ săn (đánh xa) · Pháp sư (khống chế vùng)"],
      ["Mỗi lớp 6 kỹ năng, mỗi kỹ năng có đánh đổi.", "Chiến binh: Gầm (kéo quái về mình, giảm giáp 20%) · Chém xoáy (sát thương vùng, tốn nhiều thể lực) · …"],
      ["Làm sao để cày nhiều không làm game quá dễ?", "Quái thấp hơn 5 cấp cho 10% kinh nghiệm; khu vực có cấp đề xuất."]
    ],
    g3: [
      ["3 tài nguyên, thu thế nào, dùng vào việc gì?", "Gỗ (công nhân chặt, xây nhà) · Vàng (mỏ, lính và nghiên cứu) · Lương thực (nông trại, duy trì quân)"],
      ["6 đơn vị, ai thắng ai?", "Giáo > Kỵ > Cung > Giáo · Máy bắn đá > công trình · Pháp sư > nhóm đông · Trinh sát: nhanh, lộ bản đồ"],
      ["2 phe khác nhau về cách chơi, không chỉ chỉ số.", "Phe Rừng: xây ở đâu cũng được, quân yếu nhưng đông.\nPhe Núi: chỉ xây gần mỏ, quân ít nhưng bền."],
      ["Mỗi 5 phút trận đấu diễn ra thế nào?", "0–5: xây dựng · 5–10: trinh sát, va chạm nhỏ · 10–15: tranh mỏ giữa · 15–20: trận quyết định"]
    ],
    g4: [
      ["Người chơi chạm/giữ/kéo để làm gì? Một tay chơi được không?", "Chạm để nhảy, giữ lâu nhảy xa. Chơi một tay."],
      ["Người chơi hiểu cần làm gì mà không đọc chữ bằng cách nào?", "Nhân vật tự chạy, mái nhà đầu rất gần, bàn tay nhấp nháy ở giữa màn hình."],
      ["Độ khó tăng thế nào qua 10 màn?", "Màn 1–3: khoảng cách tăng dần · màn 4: mái nghiêng · màn 7: chim bay · màn 10: kết hợp tất cả"],
      ["Lý do quay lại mỗi ngày là gì (không phạt khi lỡ ngày)?", "Sưu tầm mũ; quà ngày là món quà, lỡ ngày không mất chuỗi."],
      ["Kiếm tiền thế nào mà không ép?", "Xem quảng cáo để hồi sinh 1 lần mỗi màn (tự chọn) + gói bỏ quảng cáo."]
    ],
    g5: [
      ["Mục tiêu thắng là gì, cần những thành phần nào?", "Đạt 10 điểm trước. 60 lá bài, 4 bảng nhỏ, 20 đồng xu."],
      ["Luật trên một trang: chuẩn bị, lượt chơi, kết thúc.", "Chuẩn bị: mỗi người 5 lá. Lượt: rút – hành động – dọn. Kết thúc: có người đủ 10 điểm, chơi nốt vòng."],
      ["Một lượt gồm những bước nào?", "1. Rút 1 lá · 2. Chọn 1: xây / đổi 2 lá / tấn công người bên trái · 3. Giữ tối đa 6 lá"],
      ["Mỗi lần chơi: bao lâu, chuyện gì xảy ra, chỗ nào chậm?", "Lần 1: 35 phút, người dẫn đầu bỏ xa. Lần 2: 22 phút, cân hơn."],
      ["Đổi luật nào sau mỗi lần, vì sao?", "Điểm ẩn tới cuối game, để người dẫn đầu không bị lộ quá sớm."]
    ],
    g6: [
      ["Di chuyển mặc định là gì, có tuỳ chọn thoải mái nào?", "Dịch chuyển tức thời mặc định; tuỳ chọn đi mượt + thu hẹp tầm nhìn; xoay theo nấc 30°."],
      ["Tay người chơi cầm, vặn, kéo cái gì? Có phản hồi rung không?", "Vặn bánh răng bằng cổ tay · kéo dây cót · gõ chuông; rung nhẹ khi chạm."],
      ["Khoảnh khắc nào dùng kích thước để gây ấn tượng?", "Cuối trải nghiệm, người chơi thu nhỏ và đứng bên trong chiếc đồng hồ đang chạy."],
      ["Giao diện đặt ở đâu trong thế giới?", "Nhiệm vụ ghi trên tờ giấy ghim ở bàn làm việc; giờ hiện trên đồng hồ đeo tay."],
      ["Chỗ nào có thể gây say, tránh thế nào?", "Lúc thu nhỏ: làm mờ dần thay vì camera bay; không bao giờ xoay camera thay người chơi."]
    ],

    // ── Kỹ năng nghề ──
    sk1: [
      ["Dán link repo GitHub của bạn.", "https://github.com/ten-ban/portfolio-game-design"],
      ["README giới thiệu bạn là ai, repo có gì, xem từ đâu.", "# Portfolio Game Design\nTôi đang học systems design. Repo gồm: đặc tả cơ chế, mô hình kinh tế, phân tích game.\nBắt đầu từ docs/dac-ta-nhay.md"],
      ["Tiêu đề, thay đổi gì, vì sao, đã kiểm tra thế nào.", "Tiêu đề: Sửa đặc tả nhảy (bản 0.2)\nThêm 3 trường hợp biên và bảng tham số có đơn vị, theo góp ý của bạn A."],
      ["Bước nào khó, bạn đã làm gì?", "Không biết tạo branch trong GitHub Desktop → menu Branch > New branch."]
    ],
    sk2: [
      ["Ngữ cảnh – yêu cầu – hạn, đủ để người nhận làm ngay.", "Cửa màn 3 (phòng kho) đang mở trước khi có chìa đỏ. Đúng thiết kế phải cần chìa (spec 4.2). Anh sửa giúp em trước build thứ Sáu được không?"],
      ["Người chơi cần thấy gì, cảm xúc gì, kèm tham chiếu.", "Boss cần đọc được đòn từ xa: tay phải giơ cao 0,8 giây trước cú chém. Hiện tay bị áo choàng che. Em gửi kèm ảnh và 2 tham chiếu, chỉnh trước thứ Ba được không?"],
      ["Phạm vi, rủi ro, thời gian, phụ thuộc.", "Hệ thống chế tạo cần thêm 3 ngày vì phần kho đồ. Nếu giữ hạn, em đề xuất cắt chế tạo hàng loạt sang bản sau."],
      ["Tình huống – Hành vi – Tác động, nói về công việc.", "Trong buổi chơi thử hôm qua, boss đánh liên tục không nghỉ, 4/5 người bỏ cuộc ở giai đoạn 2."],
      ["Từ chối bằng cách đưa lựa chọn.", "Làm được, nhưng sẽ phải lùi tính năng đỡ đòn sang tuần sau. Anh muốn ưu tiên cái nào?"],
      ["Quyết định · ai làm · hạn.", "Giảm sát thương boss GĐ2 15% · Minh · thứ Tư\nThêm khoảng nghỉ 2 giây sau combo · Lan · thứ Năm"]
    ],
    sk3: [
      ["Tên + một câu: thể loại, người chơi làm gì, mục tiêu, điểm khác.", "Quán trà trên lưng rùa: game quản lý thư giãn, mở quán trà trên lưng rùa khổng lồ, khách quyết định rùa đi đâu."],
      ["Thể loại · nền tảng · đối tượng · thời lượng · mô hình kinh doanh.", "Quản lý / cozy · PC, Switch · 15–35 tuổi · 10–15 giờ · mua một lần"],
      ["Người chơi được làm ai, cảm thấy gì?", "Chủ quán trà hiền lành, thấy ấm áp và tò mò về những thế giới mới."],
      ["3–5 bước lặp lại.", "Đón khách → pha trà → nghe chuyện, nhận hạt giống → trồng nguyên liệu → rùa tới thế giới mới"],
      ["2–3 điều chưa game nào làm, hoặc làm theo cách này.", "1. Quán di chuyển, mỗi thế giới một bộ khách và nguyên liệu.\n2. Câu chuyện của khách quyết định lộ trình."],
      ["“X gặp Y” và điểm khác.", "Spiritfarer gặp Stardew Valley, nhưng không có nông trại cố định."],
      ["Mô tả hoặc link 3–6 ảnh tham chiếu.", "Màu nước ấm, nét vẽ tay, ánh sáng chiều; tham chiếu tranh minh hoạ sách thiếu nhi."],
      ["Bao nhiêu người, bao lâu, mốc chính?", "4 người, 14 tháng. Prototype tháng 2, vertical slice tháng 5, phát hành tháng 14."],
      ["Rủi ro lớn nhất và cách giảm.", "Nội dung mỗi thế giới tốn kém → dùng chung bộ khung, chỉ đổi bảng màu và khách."]
    ],
    sk4: [
      ["Mỗi slide: tiêu đề là một câu kết luận · nội dung · hình.", "1. “Mở quán trà trên lưng rùa khổng lồ” · logline · ảnh đẹp nhất\n2. “Người chơi cozy thiếu game có hành trình” · thị trường · biểu đồ\n…"],
      ["30 giây đầu: mở bằng điều hấp dẫn nhất.", "(Chiếu GIF rùa đi qua thế giới nấm) “Đây là quán trà duy nhất biết đi…”"],
      ["Bấm giờ 3 lần luyện nói.", "8:40 · 7:10 · 6:30"],
      ["Câu hỏi khó người nghe có thể hỏi, và câu trả lời ngắn.", "“Nội dung có đủ 10 giờ không?” → 6 thế giới × 1,5 giờ + khách quay lại, đã thử với prototype 2 thế giới."],
      ["Dán link file nếu có.", "https://docs.google.com/presentation/…"]
    ],
    sk5: [
      ["Logline, 3–5 pillar, đối tượng, nền tảng.", "Logline: … · Pillar: Thư giãn, Tò mò, Kết nối · 15–35 tuổi · PC, Switch"],
      ["Kể một phiên chơi điển hình từ góc nhìn người chơi.", "Người chơi mở game lúc sáng sớm, hai vị khách từ thế giới Nấm tới, thích trà đắng…"],
      ["Sơ đồ vòng lặp chính và vòng dài hạn.", "Core: đón khách → pha trà → nhận hạt → trồng\nMeta: mở thế giới mới, nâng cấp quán"],
      ["Bảng nút cho từng nền tảng.", "Pha trà · chuột trái · A\nMở bản đồ · M · Y"],
      ["Mỗi hệ thống tóm tắt 3 dòng.", "Pha trà: ghép 3 nguyên liệu theo khẩu vị khách.\nVườn: trồng hạt giống khách tặng.\nHành trình: chọn hướng đi trên bản đồ."],
      ["Chọn 1 hệ thống, viết đủ tới trường hợp biên (dùng khung đặc tả).", "Hệ thống pha trà: câu cơ chế, 6 luật, bảng 8 tham số, 5 trường hợp biên…"],
      ["Bối cảnh, nhân vật, cấu trúc chương, danh sách nội dung.", "6 thế giới, mỗi thế giới 5 vị khách và 4 nguyên liệu."],
      ["Hướng giao diện, âm thanh, hình ảnh.", "Giao diện tối giản, chữ viết tay; nhạc acoustic đổi theo thế giới."],
      ["Mốc, phần ngoài phạm vi, lịch sử thay đổi.", "Ngoài phạm vi: chơi nhiều người. Lịch sử: 01/12 tạo bản 0.1."]
    ],
    sk6: [
      ["Bài làm cũ nào bạn dùng?", "Đặc tả cơ chế đỡ đòn (bài Xưởng 3)."],
      ["Yêu cầu tìm trường hợp biên (vai trò + bối cảnh + nhiệm vụ + ràng buộc + định dạng) và kết quả.", "“Bạn là game designer kỹ tính. Đây là đặc tả đỡ đòn… Liệt kê tối đa 10 trường hợp biên tôi chưa xử lý, mỗi dòng: tình huống · vì sao lỗi · gợi ý.” → 10 trường hợp."],
      ["Yêu cầu đề xuất 10 biến thể cơ chế và kết quả.", "“Đề xuất 10 biến thể của cơ chế đỡ đòn cho game một người chơi, dạng bảng: biến thể · lợi ích · rủi ro.”"],
      ["Giữ gì, bỏ gì, vì sao; đã kiểm chứng gì?", "Giữ 4 trường hợp biên (đỡ khi lướt, hai đòn cùng khung…). Bỏ 6 vì không áp dụng game một người chơi."]
    ],

    // ── Đi làm ──
    cr1: [
      ["Mỗi dự án: tên · vai trò của bạn · tóm tắt một câu.", "Nhà máy bỏ hoang · level designer (một mình) · màn bắn súng 10 phút dạy dùng độ cao"],
      ["Dự án gì, vai trò, thời gian, công cụ.", "Màn chơi Unreal Engine 5, làm một mình trong 3 tuần."],
      ["Thử thách thiết kế cụ thể là gì?", "Người chơi kẹt ở xưởng lớn trung bình 90 giây vì không thấy đường lên tầng."],
      ["Đã thử những phương án nào, kèm hình?", "Thử 1: thêm mũi tên (người chơi phàn nàn). Thử 2: đổi vị trí đèn và thêm đường leo."],
      ["Chọn gì, vì sao, đo được gì?", "Chọn đèn + đường leo. Sau 2 vòng với 8 người, thời gian kẹt còn 20 giây."],
      ["Làm lại thì khác gì?", "Kiểm tra đường nhìn ngay từ blockout, trước khi đặt kẻ địch."],
      ["Dán bản nháp CV: mỗi dòng động từ + kết quả.", "Thiết kế 3 màn chơi, giảm thời gian kẹt từ 90 xuống 20 giây sau 2 vòng chơi thử.\nViết 8 đặc tả cơ chế có bảng tham số…"],
      ["Người lướt 2 phút nhớ gì? Có nhớ dự án đầu tiên không?", "Họ nhớ “màn nhà máy, đổi đèn giảm kẹt”, không nhớ dự án thứ ba."]
    ],
    cr2: [
      ["Bối cảnh – nhiệm vụ – hành động – kết quả (có số).", "S: game jam 48 giờ, nhóm 4. T: làm boss cuối, còn 6 giờ. A: cắt 3 GĐ xuống 2, dùng lại đòn cũ. R: xong trước 1 giờ, 9/10 người thắng trong 3 lần."],
      ["Câu chuyện thứ hai: một lần bị phản đối.", "S: lead chê spec chế tạo dài. T: rút gọn. A: tách số liệu ra bảng, thêm tóm tắt đầu. R: spec từ 9 trang còn 3."],
      ["Câu chuyện thứ ba: một lần sửa lỗi thiết kế bằng dữ liệu.", "S: 40% người bỏ ở màn 3. … R: tỉ lệ qua màn tăng lên 85%."],
      ["Trả lời 5 câu hỏi chuyên môn thường gặp, có lý do và hệ quả.", "“Đổi gì trong game X?” → Thêm báo đòn cho boss 2, vì người chơi chết mà không hiểu; dự đoán tỉ lệ bỏ cuộc giảm."],
      ["Nghe lại bản ghi: chỗ nào lặng lâu, nói lan man?", "Lặng 12 giây khi nói về hệ thống. Lần sau đi theo khung: fantasy → loop → hệ thống → đề xuất."],
      ["3 câu bạn hỏi lại nhà tuyển dụng.", "Designer ở đây sở hữu phạm vi nào? Quy trình duyệt thiết kế ra sao? Người mới được hướng dẫn thế nào?"]
    ],
    cr3: [
      ["Mỗi tin: bắt buộc / ưu tiên / công việc thật.", "Tin 1: bắt buộc Excel, viết tài liệu · ưu tiên SQL · thật ra là cân bằng chỉ số và sự kiện live ops"],
      ["Từ nào lặp lại nhiều trong các tin?", "live ops, cân bằng, bảng tính, tài liệu thiết kế, phân tích dữ liệu, mobile, sự kiện, Unity, cộng tác, chơi thử"],
      ["Bạn thiếu gì nhất so với yêu cầu?", "Chưa có kinh nghiệm live ops và dữ liệu."],
      ["Mỗi tuần làm ra một sản phẩm cụ thể.", "Tuần 1: mô hình kinh tế 60 ngày · Tuần 2: kế hoạch mùa 8 tuần · Tuần 3: phân tích cửa hàng một game F2P · Tuần 4: cập nhật portfolio và CV"]
    ],
    cr4: [
      ["Đề nào, phải nộp những gì?", "Đề 4: tính năng tăng D7. Nộp: chẩn đoán, mô tả tính năng, thưởng, chỉ số, rủi ro."],
      ["Đề mơ hồ chỗ nào, bạn giả định gì?", "Mobile, người chơi 25–40 tuổi, phiên 5–8 phút."],
      ["Chia thời gian: hiểu đề / thiết kế / trình bày.", "120 phút: 15 hiểu đề · 75 thiết kế · 30 trình bày và soát."],
      ["Chấm mỗi tiêu chí 0–2, kèm lý do.", "Chẩn đoán dựa số liệu: 2 · nhắm ngày 2–7: 2 · không dark pattern: 2 · kế hoạch A/B: 1 (thiếu cỡ mẫu)"],
      ["Lần sau làm khác gì?", "Viết trang tóm tắt trước; tính cỡ mẫu A/B; bớt 1 trang mô tả."]
    ]
  });
})();
