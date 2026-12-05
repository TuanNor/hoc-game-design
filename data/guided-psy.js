// Bài tập dẫn dắt cho chương Tâm lý người chơi.
window.GD = window.GD || {};
GD.guided = GD.guided || {};

Object.assign(GD.guided, {
  ps1: {
    ctx: "Ví dụ: trận đánh boss trong một game hành động 4 người. Màn hình đầy hiệu ứng nổ. Boss sắp tung đòn quét, báo trước bằng một vòng đỏ mờ dưới đất trong 0,2 giây. Nhiều người chơi chết mà không hiểu vì sao.",
    qs: [
      { q: "Vì sao nhiều người không thấy vòng đỏ dù nó nằm giữa màn hình?", o: ["Người chơi kém", "Chú ý của họ đang bị hút vào vụ nổ và con boss; vòng mờ không đủ nổi bật để lọt qua bộ lọc chú ý", "Màn hình quá nhỏ", "Họ cố tình bỏ qua"], a: 1, e: "Mù do không chú ý: não lọc bỏ thứ không nổi bật, kể cả khi nó nằm ngay trước mắt." },
      { q: "Báo đòn 0,2 giây có vấn đề gì?", o: ["Không vấn đề", "Ngắn bằng hoặc dưới thời gian phản ứng với tín hiệu nhìn của hầu hết người chơi (khoảng 0,2–0,3 giây)", "Quá dài", "Chỉ có vấn đề trên điện thoại"], a: 1, e: "Người chơi chưa kịp phản ứng thì đòn đã tới: cảm giác bất công." },
      { q: "Cách nào làm vòng báo đòn nổi bật nhất mà không thêm nhiều thứ mới?", o: ["Làm vòng to gấp đôi nhưng vẫn mờ", "Tăng tương phản (viền trắng sáng), thêm âm thanh riêng, giảm độ sáng hiệu ứng của người chơi khác", "Thêm chữ “NGUY HIỂM” to ở góc màn hình", "Thêm 3 mũi tên nhấp nháy"], a: 1, e: "Tương phản và kênh âm thanh hút chú ý; giảm nhiễu xung quanh làm thứ quan trọng nổi lên." },
      { q: "Nếu mọi thứ trên màn hình đều nhấp nháy để “dễ thấy”, chuyện gì xảy ra?", o: ["Người chơi thấy mọi thứ", "Không thứ nào nổi bật nữa, vì chúng cạnh tranh sự chú ý với nhau", "Game đẹp hơn", "Người chơi phản ứng nhanh hơn"], a: 1, e: "Một thứ quan trọng tại một thời điểm." },
      { q: "Nên dùng thông tin nào để kiểm chứng cách sửa?", o: ["Hỏi người chơi “bạn có thấy vòng đỏ không?”", "Playtest: đếm tỉ lệ người né được đòn quét trước và sau khi sửa", "Hỏi ý kiến hoạ sĩ", "Không cần kiểm chứng"], a: 1, e: "Hành vi đo được đáng tin hơn câu trả lời của người chơi." }
    ]
  },
  ps2: {
    ctx: "Ví dụ: phút thứ 2 của một game hành động hiện một bảng hướng dẫn gồm 6 phím: nhảy, tấn công, né, đỡ, đổi vũ khí, mở bản đồ. Người chơi bấm “Đã hiểu” và 30 giây sau không nhớ phím né.",
    qs: [
      { q: "Vì sao người chơi quên phím né?", o: ["Họ lười đọc", "6 thứ mới cùng lúc vượt quá sức chứa của trí nhớ làm việc (khoảng 4 cụm)", "Phím né khó bấm", "Họ đã nhớ nhưng không muốn dùng"], a: 1, e: "Trí nhớ làm việc rất hẹp; đổ quá nhiều thứ thì phần lớn bị rơi ra." },
      { q: "Bảng 6 phím đọc một lần, không thực hành, tạo loại tải nào là chủ yếu?", o: ["Tải thừa (do cách trình bày)", "Tải nội tại", "Tải hữu ích", "Không tạo tải"], a: 0, e: "Cùng nội dung đó, dạy từng phím đúng lúc cần sẽ ít tải hơn nhiều." },
      { q: "Cách dạy phím né tốt nhất?", o: ["In đậm chữ “Né” trong bảng", "Lần đầu có kẻ địch tung đòn chậm, dừng hình và hiện đúng phím né", "Video hướng dẫn 2 phút", "Bài kiểm tra trắc nghiệm"], a: 1, e: "Dạy bằng làm, đúng lúc cần: kỹ năng “làm thế nào” học bằng hành động." },
      { q: "Khi nào nên dạy “đổi vũ khí”?", o: ["Cùng lúc với né", "Sau khi tấn công và né đã gần thành phản xạ", "Ở màn hình đầu tiên", "Không bao giờ"], a: 1, e: "Kỹ năng tự động giải phóng chú ý cho kỹ năng mới (Fitts & Posner)." },
      { q: "Người chơi quay lại game sau 2 tuần. Điều gì giúp họ nhất?", o: ["Bắt chơi lại hướng dẫn từ đầu", "Nhắc phím theo ngữ cảnh khi cần, và một trang điều khiển tra cứu được", "Không cần gì", "Tăng độ khó"], a: 1, e: "Thứ không dùng sẽ phai; nhắc lại đúng lúc giúp nhớ lại nhanh." }
    ]
  },
  ps3: {
    ctx: "Ví dụ: một game xây thành phố. Người chơi rất thích tự sắp xếp đường phố. Đội phát triển muốn tăng giữ chân nên thêm nhiệm vụ ngày “xây 10 con đường, nhận 100 vàng”.",
    qs: [
      { q: "Việc tự sắp xếp đường phố chủ yếu nuôi nhu cầu nào?", o: ["Tự chủ", "Gắn kết", "Không nhu cầu nào", "Sợ mất"], a: 0, e: "Người chơi được tự quyết thành phố của mình trông thế nào." },
      { q: "Rủi ro lớn nhất của nhiệm vụ “xây 10 con đường, nhận 100 vàng”?", o: ["Người chơi giàu quá", "Biến việc vốn vui thành việc được trả công, làm giảm động lực nội tại", "Game chạy chậm", "Không có rủi ro"], a: 1, e: "Đây là hiệu ứng phần thưởng làm hỏng niềm vui (overjustification)." },
      { q: "Phần thưởng nào ít làm hỏng niềm vui hơn?", o: ["100 vàng mỗi lần xây 10 đường", "Khi thành phố đạt một quy mô, mở ra công trình mới thú vị để xây (phản hồi về năng lực)", "Phạt khi không xây", "Đếm ngược nhiệm vụ"], a: 1, e: "Phần thưởng mang thông tin “bạn đã giỏi lên” hỗ trợ năng lực thay vì hối lộ." },
      { q: "Muốn thêm nhu cầu Gắn kết cho game, tính năng nào hợp nhất?", o: ["Bảng xếp hạng vàng", "Cho thăm và để lại lời nhắn ở thành phố của bạn bè", "Thêm 20 loại đường", "Tăng tốc độ xây"], a: 1, e: "Gắn kết đến từ chia sẻ và được người khác ghi nhận." },
      { q: "Câu hỏi nào kiểm tra một tính năng có đang dựa vào động lực ngoại tại quá nhiều?", o: ["Nó có đẹp không?", "Nếu bỏ phần thưởng, người chơi còn muốn làm việc này không?", "Nó có rẻ không?", "Đối thủ có làm không?"], a: 1, e: "Nếu câu trả lời là không, tính năng đang sống nhờ hối lộ." }
    ]
  },
  ps4: {
    ctx: "Ví dụ: một game nhập vai nhặt đồ. Mỗi con quái có 1% cơ hội rơi vũ khí huyền thoại. Ngoài ra, cứ xong 10 nhiệm vụ thì nhận một rương chắc chắn có đồ hiếm.",
    qs: [
      { q: "“1% cơ hội rơi vũ khí huyền thoại mỗi con quái” là lịch thưởng gì?", o: ["Tỉ lệ cố định", "Tỉ lệ biến đổi", "Khoảng cố định", "Không phải lịch thưởng"], a: 1, e: "Không đoán trước lần nào rơi: tỉ lệ biến đổi, tạo hành vi lặp lại bền." },
      { q: "“Xong 10 nhiệm vụ nhận rương chắc chắn” là gì, và nó đóng vai trò gì?", o: ["Tỉ lệ cố định: cho mục tiêu rõ ràng, đoán trước được", "Tỉ lệ biến đổi: tạo bất ngờ", "Khoảng biến đổi", "Một dark pattern"], a: 0, e: "Kết hợp cố định (mục tiêu rõ) và biến đổi (bất ngờ) là cách phổ biến và cân bằng." },
      { q: "Khoảnh khắc nào thường tạo hồi hộp mạnh nhất?", o: ["Lúc đọc chỉ số món đồ", "Lúc cột sáng màu cam xuất hiện, trước khi biết là món gì", "Lúc bán món đồ", "Lúc mở menu"], a: 1, e: "Não phản ứng mạnh với tín hiệu báo trước phần thưởng." },
      { q: "Với tỉ lệ 1%, người xui có thể đánh hàng trăm con mà không có. Cách sửa phổ biến?", o: ["Giảm tỉ lệ xuống 0,5%", "Thêm bảo hiểm: chắc chắn rơi sau N lần không rơi", "Bán vũ khí bằng tiền thật", "Ẩn tỉ lệ"], a: 1, e: "Bảo hiểm cho người xui một điểm kết thúc rõ." },
      { q: "Thay đổi nào biến hệ thống này thành dark pattern?", o: ["Thêm âm thanh khi món hiếm rơi", "Cho mua thêm “lượt quay” bằng tiền thật, kèm đếm ngược giả “ưu đãi còn 5 phút”", "Thêm bảo hiểm", "Công bố tỉ lệ rơi"], a: 1, e: "Thưởng biến đổi gắn với tiền thật và áp lực giả tiến rất gần cờ bạc." }
    ]
  },
  ps5: {
    ctx: "Ví dụ: một màn chơi kinh dị dài 25 phút. Quái xuất hiện đều đặn mỗi 2 phút, nhạc căng suốt màn, và màn kết thúc khi người chơi đi qua một cánh cửa bình thường.",
    qs: [
      { q: "Vấn đề lớn nhất của nhịp “quái đều đặn mỗi 2 phút, nhạc căng suốt màn”?", o: ["Quá ít quái", "Không có khoảng nghỉ nên không có đỉnh; người chơi dần tê liệt cảm xúc", "Nhạc quá hay", "Màn quá ngắn"], a: 1, e: "Căng liên tục làm cảm xúc giảm; nhịp cần răng cưa căng – nghỉ – căng hơn." },
      { q: "Theo quy tắc đỉnh – kết, chỗ nào đáng đầu tư nhất?", o: ["Đều mọi phút", "Một khoảnh khắc đỉnh mạnh và đoạn kết đáng nhớ", "Phút đầu tiên", "Menu tạm dừng"], a: 1, e: "Người chơi nhớ đỉnh và kết, ít nhớ phần giữa." },
      { q: "Đoạn kết “đi qua một cánh cửa bình thường” nên sửa thế nào?", o: ["Giữ nguyên", "Kết bằng một khoảnh khắc có ý nghĩa: thoát ra thấy ánh sáng, hoặc một bất ngờ mở ra chương sau", "Thêm 5 phút đi bộ", "Kết bằng màn hình thua"], a: 1, e: "Đoạn kết quyết định phần lớn ký ức về màn chơi." },
      { q: "Cách nào giữ flow cho cả người mới lẫn người giỏi?", o: ["Một độ khó cho tất cả", "Điều chỉnh nhịp theo độ căng của người chơi (như đạo diễn AI của Left 4 Dead) hoặc cho chọn độ khó", "Làm thật dễ", "Làm thật khó"], a: 1, e: "Flow cần thử thách vừa khớp kỹ năng của từng người." },
      { q: "Cảm giác “fiero” (theo Lazzaro) đến từ đâu?", o: ["Khám phá thế giới", "Vượt qua một thử thách khó", "Trò chuyện với bạn", "Nghe nhạc"], a: 1, e: "Fiero là cảm giác chiến thắng sau nỗ lực, thuộc nhóm “vui khó”." }
    ]
  },
  ps6: {
    ctx: "Ví dụ: một game chiến thuật theo lượt hiển thị tỉ lệ trúng. Người chơi có lính đặt tên được. Khi chết, lính mất vĩnh viễn. Màn hình thua chỉ ghi “Thất bại”.",
    qs: [
      { q: "Người chơi trượt 3 lần liền với tỉ lệ 75% và cho rằng game gian lận. Điều này phản ánh?", o: ["Game thật sự gian lận", "Người chơi không cảm nhận xác suất như máy; chuỗi xui hiếm vẫn xảy ra và bị coi là bất công", "Người chơi kém toán", "Tỉ lệ hiển thị sai"], a: 1, e: "Khoảng 1,6% xảy ra, đủ để gặp sau vài chục trận. Cảm nhận khác toán." },
      { q: "Cách sửa nào theo bài học của Sid Meier?", o: ["Giữ nguyên toán, giải thích cho người chơi", "Âm thầm giảm chuỗi xui (tăng tỉ lệ sau mỗi lần trượt) ở độ khó thấp", "Bỏ hiển thị tỉ lệ", "Tăng độ khó"], a: 1, e: "Thiết kế cho cảm nhận công bằng của người chơi." },
      { q: "Lính đặt tên được và mất vĩnh viễn khi chết chạm vào thiên kiến nào?", o: ["Hiệu ứng sở hữu và né mất mát", "Ngụy biện con bạc", "Hiệu ứng khung", "Không thiên kiến nào"], a: 0, e: "Đã là “của mình” thì quý hơn, và mất nó rất đau: tăng gắn bó và căng thẳng." },
      { q: "Màn hình thua chỉ ghi “Thất bại” dễ dẫn tới điều gì?", o: ["Người chơi học được nhiều hơn", "Người chơi đổ lỗi cho game (thiên kiến tự đề cao) vì không thấy nguyên nhân", "Người chơi chơi lại ngay", "Không ảnh hưởng"], a: 1, e: "Cho thua có thông tin: hiện rõ đòn nào, từ đâu, để người chơi học thay vì giận." },
      { q: "Cách dùng né mất mát nào là bóc lột?", o: ["Lính mất khi chết nhưng có thể đọc lại nhật ký chiến công", "Ngay khi lính chết, bật bảng bán “hồi sinh” bằng tiền thật trong 10 giây", "Cho chọn chế độ không mất lính", "Báo trước khi vào trận nguy hiểm"], a: 1, e: "Khai thác cảm giác mất mát lúc đau nhất để bán hàng là dark pattern." }
    ]
  }
});
