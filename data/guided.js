// Bài tập dẫn dắt cho người mới (giai đoạn 1–2): chuỗi câu hỏi dựa trên một ví dụ có sẵn.
// ctx: tình huống chung · qs: câu hỏi (o: lựa chọn, a: đáp án đúng, e: giải thích)
window.GD = window.GD || {};

GD.guided = {
  l01: {
    ctx: "Bạn được giao làm cú nhảy cho một game đi cảnh 2D (kiểu Mario). Trước khi làm, cả đội sẽ hỏi bạn rất nhiều câu. Hãy chọn đúng câu hỏi mà mỗi bộ phận cần.",
    qs: [
      { q: "Câu nào là câu hỏi lập trình viên cần bạn trả lời để làm được cú nhảy?", o: ["Cú nhảy có vui không?", "Giữ nút lâu hơn có nhảy cao hơn không, cao tối đa mấy ô?", "Nhân vật tên là gì?", "Game bán giá bao nhiêu?"], a: 1, e: "Lập trình viên cần luật chính xác, có số. “Vui không” là mục tiêu, không phải thứ lập trình được." },
      { q: "Câu nào là câu hỏi của hoạ sĩ / âm thanh?", o: ["Nhảy cao bao nhiêu ô?", "Nhảy tường có cần cho bản đầu không?", "Có mấy tư thế khi nhảy, tiếp đất có bụi và tiếng không?", "Rơi khỏi mép có nhảy được không?"], a: 2, e: "Art và âm thanh cần biết người chơi phải nhìn thấy và nghe thấy gì." },
      { q: "Câu nào là câu hỏi của producer (người lo thời gian, phạm vi)?", o: ["Nhảy tường có cần cho bản đầu tiên không, hay để sau?", "Tiếng tiếp đất trầm hay cao?", "Trọng lực khi rơi là bao nhiêu?", "Nhân vật mặc áo màu gì?"], a: 0, e: "Producer quan tâm làm gì trước, cắt gì, mất bao lâu." },
      { q: "Câu nào hỏi về một trường hợp biên (tình huống hiếm, dễ gây lỗi)?", o: ["Bấm nút nhảy thì nhân vật nhảy.", "Nhảy để qua hố.", "Đang nhảy mà đụng trần thì chuyện gì xảy ra?", "Nhảy để lấy đồng xu."], a: 2, e: "Trường hợp biên là lúc luật bình thường gặp tình huống lạ. Không ai hỏi thì sẽ thành lỗi." },
      { q: "Cách hỏi nào tốt hơn cho một designer?", o: ["Cú nhảy có mượt không?", "Từ lúc bấm tới lúc lên đỉnh mất bao nhiêu giây?", "Cú nhảy có đẹp không?", "Mọi người có thích cú nhảy không?"], a: 1, e: "Câu hỏi trả lời được bằng con số hoặc có/không thì lập trình viên làm được ngay." }
    ]
  },
  l02: {
    ctx: "Ví dụ: một game nông trại. Người chơi gieo hạt, chờ cây lớn, thu hoạch, bán lấy tiền, rồi mua hạt hoặc nâng cấp.",
    qs: [
      { q: "Thứ tự nào đúng là core loop của game này?", o: ["Bán → Gieo hạt → Thu hoạch → Chờ lớn", "Gieo hạt → Chờ lớn → Thu hoạch → Bán → Mua hạt / nâng cấp", "Mua nhà → Trang trí → Mời bạn", "Chờ lớn → Gieo hạt → Bán"], a: 1, e: "Core loop là chuỗi khép kín: bước cuối (mua hạt) dẫn về bước đầu (gieo hạt)." },
      { q: "“Bấm tưới từng ô đất, có tiếng nước và hiệu ứng” thuộc vòng nào?", o: ["Vòng giây", "Vòng phút", "Vòng meta", "Không thuộc vòng nào"], a: 0, e: "Hành động diễn ra trong vài giây, quyết định cảm giác tay của game." },
      { q: "“Mở rộng đất, mở khoá cây mới, trang trí nhà” thuộc vòng nào?", o: ["Vòng giây", "Vòng phút", "Vòng meta", "Core loop"], a: 2, e: "Đây là tiến trình dài hạn, cho người chơi lý do quay lại ngày mai." },
      { q: "“Một mùa vụ: gieo → thu → bán” thuộc vòng nào?", o: ["Vòng giây", "Vòng phút", "Vòng meta", "Vòng giờ"], a: 1, e: "Một chu kỳ vài phút là core loop ở nhịp phút." },
      { q: "Nếu bỏ vòng meta, việc gieo – thu chán sau 10 phút. Nên sửa ở đâu?", o: ["Thêm thưởng đăng nhập mỗi ngày", "Thêm lựa chọn vào vòng phút: cây nào lời hơn, xếp ô thế nào", "Thêm nhiều cây hơn nhưng luật giống nhau", "Tăng giá bán gấp đôi"], a: 1, e: "Vòng phút phải vui khi đứng một mình. Lựa chọn có đánh đổi làm nó thú vị; meta chỉ cho lý do." }
    ]
  },
  l03: {
    ctx: "Ví dụ: một game sinh tồn kinh dị muốn người chơi cảm thấy căng thẳng. Đạn rất hiếm, quái nghe được tiếng chạy, chỉ lưu game ở phòng an toàn.",
    qs: [
      { q: "“Đạn rất hiếm” thuộc lớp nào của MDA?", o: ["Mechanics (cơ chế)", "Dynamics (hành vi)", "Aesthetics (cảm xúc)", "Không thuộc lớp nào"], a: 0, e: "Đó là luật và dữ liệu do designer đặt ra." },
      { q: "“Người chơi rón rén, tránh giao tranh, tính từng viên đạn” thuộc lớp nào?", o: ["Mechanics", "Dynamics", "Aesthetics", "Narrative"], a: 1, e: "Đó là hành vi nảy sinh khi người chơi gặp các luật trên." },
      { q: "“Cảm giác sợ và căng thẳng” thuộc lớp nào?", o: ["Mechanics", "Dynamics", "Aesthetics", "Prototype"], a: 2, e: "Cảm xúc là thứ người chơi trải nghiệm, designer không chỉnh trực tiếp được." },
      { q: "Muốn tạo cảm xúc “hợp tác” cho 2 người chơi, cơ chế nào hợp nhất?", o: ["Bảng xếp hạng điểm cá nhân", "Cửa chỉ mở khi hai người cùng đứng lên hai công tắc ở xa nhau", "Mỗi người có kho đồ riêng không chia được", "Người nào hạ quái trước thì nhận hết đồ"], a: 1, e: "Luật buộc hai người phải phối hợp mới qua được, nên hành vi hợp tác tự nảy sinh." },
      { q: "Nếu quái trong game kinh dị quá dễ né, chuyện gì dễ xảy ra?", o: ["Người chơi sợ hơn", "Người chơi chạy qua hết, cảm xúc thành nhàm chán", "Không thay đổi gì", "Game khó hơn"], a: 1, e: "Đổi một luật nhỏ có thể đổi cả hành vi lẫn cảm xúc. Vì vậy dynamics phải kiểm chứng bằng chơi thử." }
    ]
  },
  l04: {
    ctx: "Ví dụ: một game nhập vai có cây kỹ năng nhiều nhánh. Mỗi điểm kỹ năng làm nhân vật mạnh lên thấy rõ; có nhánh chiến đấu, nhánh lén lút, nhánh hỗ trợ đồng đội.",
    qs: [
      { q: "Nhiều nhánh, mỗi nhánh một lối chơi khác: nuôi nhu cầu nào?", o: ["Năng lực", "Tự chủ", "Kết nối", "Không nhu cầu nào"], a: 1, e: "Có lựa chọn thật sự giữa các lối chơi = cảm giác được tự quyết." },
      { q: "Mỗi điểm kỹ năng làm nhân vật mạnh lên thấy rõ: nuôi nhu cầu nào?", o: ["Năng lực", "Tự chủ", "Kết nối", "Khám phá"], a: 0, e: "Thấy mình giỏi lên = nhu cầu năng lực." },
      { q: "Kỹ năng hồi máu cho đồng đội nuôi nhu cầu nào?", o: ["Năng lực", "Tự chủ", "Kết nối", "Thử thách"], a: 2, e: "Giúp người khác tạo gắn kết giữa người chơi." },
      { q: "Người chơi muốn mở khoá toàn bộ cây kỹ năng là kiểu người chơi nào (theo Bartle)?", o: ["Achiever", "Explorer", "Socializer", "Killer"], a: 0, e: "Achiever thích thành tích, cấp độ, sưu tầm trọn bộ. Nhớ rằng đây chỉ là gợi ý; một người có nhiều động lực." },
      { q: "Người chơi bỏ game vì “quá dễ, chán”. Theo flow, nên sửa thế nào?", o: ["Giảm độ khó thêm", "Tăng thử thách dần theo kỹ năng người chơi", "Thêm cốt truyện", "Thêm màu sắc"], a: 1, e: "Chán nghĩa là kỹ năng vượt xa thử thách. Thử thách phải tăng theo kỹ năng, dạng sóng." }
    ]
  },
  l05: {
    ctx: "Ví dụ: prototype giấy “Đột kích kho báu”. 20 lá bài (kho báu 1–5 và bẫy). Mỗi lượt lật 1 lá; gặp bẫy thứ hai cùng loại thì mất hết kho báu đang cầm; có thể rút lui bất cứ lúc nào để giữ điểm.",
    qs: [
      { q: "Câu hỏi nào là câu hỏi tốt cho prototype này?", o: ["Game có đẹp không?", "Chọn giữa “lấy thêm kho báu” và “rút lui an toàn” có căng không?", "Có bán được không?", "Có nên làm bản 3D không?"], a: 1, e: "Một câu hỏi hẹp, trả lời được sau một buổi chơi thử." },
      { q: "Trong lúc chơi thử, người chơi hỏi “giờ mình làm gì?”. Bạn nên?", o: ["Giải thích ngay", "Ghi lại chỗ họ bị kẹt và để họ tự tìm cách", "Dừng buổi chơi", "Đổi luật ngay tại bàn"], a: 1, e: "Chỗ người chơi kẹt là dữ liệu quý; giải thích sẽ che mất vấn đề của luật viết." },
      { q: "Ghi chép nào là quan sát hành vi (thứ có giá trị nhất)?", o: ["Người chơi nói game hay", "Cả 3 người rút lui ngay sau lá bẫy đầu tiên", "Người chơi thích màu thẻ bài", "Người chơi nói nên thêm rồng"], a: 1, e: "Hành vi cho biết luật đang tạo ra chuyện gì. Ý kiến thì nên nghe nhưng đừng tin hết." },
      { q: "Người chơi rút lui quá sớm vì bẫy quá nhiều. Cách sửa hợp lý?", o: ["Bỏ luật rút lui", "Giảm số lá bẫy từ 8 xuống 5, hoặc thêm lá “đuốc” cho xem trước lá kế tiếp", "Thêm 10 loại kho báu", "Bắt người chơi phải lật ít nhất 10 lá"], a: 1, e: "Thay đổi nhắm đúng nguyên nhân quan sát được: rủi ro quá cao so với phần thưởng." },
      { q: "Mỗi vòng chơi thử nên thay đổi bao nhiêu luật?", o: ["Càng nhiều càng tốt", "Một luật (hoặc rất ít), để biết thay đổi nào gây ra kết quả", "Không đổi gì", "Đổi toàn bộ game"], a: 1, e: "Đổi nhiều thứ cùng lúc thì không biết cái nào có tác dụng." }
    ]
  },
  l06: {
    ctx: "Ví dụ: phân tích hệ thống hồi máu tự động trong một game bắn súng: máu tự hồi nếu bạn không bị bắn trong vài giây.",
    qs: [
      { q: "Câu nào là một luận điểm phân tích tốt?", o: ["Game này rất hay", "Hồi máu tự động biến việc nấp thành một nhịp nghỉ có chủ đích, giúp trận đấu có sóng căng – nghỉ", "Game có đồ hoạ đẹp", "Tôi chơi game này 50 giờ"], a: 1, e: "Luận điểm nêu một nguyên nhân cụ thể cho một trải nghiệm, và chứng minh được." },
      { q: "Bằng chứng nào quan sát được trong game?", o: ["Nhà phát triển chắc muốn vậy", "Người chơi lùi về sau tường khi màn hình đỏ", "Game bán được nhiều", "Bạn bè tôi thích game"], a: 1, e: "Bằng chứng tốt là thứ ai chơi cũng thấy được." },
      { q: "Phần nào KHÔNG nên có trong bài phân tích một hệ thống?", o: ["Luận điểm", "Bằng chứng từ gameplay", "Kể lại toàn bộ cốt truyện chương 1", "Đề xuất thay đổi và hệ quả"], a: 2, e: "Kể lại không phải phân tích. Phân tích giải thích vì sao." },
      { q: "Nếu đổi sang hộp máu rải rác trên bản đồ, dự đoán nào hợp lý nhất?", o: ["Không có gì thay đổi", "Người chơi chủ động tiến lên tìm máu, nhịp nhanh hơn nhưng dễ “kẹt” khi hết máu", "Game thành game giải đố", "Người chơi nấp nhiều hơn"], a: 1, e: "Đề xuất luôn đi kèm dự đoán hành vi mới, cả mặt tốt và rủi ro." },
      { q: "Cách chơi đúng để phân tích?", o: ["Chỉ đọc bài đánh giá trên mạng", "Chơi tự nhiên lần đầu, rồi chơi lại một đoạn và ghi chép", "Xem video tua nhanh", "Chơi thật nhanh cho xong"], a: 1, e: "Lần đầu để cảm nhận, lần sau để hỏi vì sao mình cảm nhận như vậy." }
    ]
  },
  l07: {
    ctx: "Ví dụ: một game MOBA 5 đấu 5. Hạ đối thủ được vàng, vàng mua trang bị, trang bị giúp hạ đối thủ dễ hơn.",
    qs: [
      { q: "Chuỗi “hạ mạng → vàng → trang bị → hạ mạng dễ hơn” là vòng gì?", o: ["Vòng phản hồi dương (+)", "Vòng phản hồi âm (−)", "Vòng meta", "Không phải vòng"], a: 0, e: "Thắng làm dễ thắng hơn: tự khuếch đại." },
      { q: "Người đang chuỗi hạ mạng có tiền thưởng lớn trên đầu. Đây là?", o: ["Vòng dương", "Vòng âm", "Core loop", "Lỗi thiết kế"], a: 1, e: "Kẻ dẫn đầu thành mục tiêu béo bở, kéo trận về cân bằng." },
      { q: "Trụ phòng thủ gần nhà mạnh hơn trụ ngoài. Tác dụng?", o: ["Giúp đội đang thắng thắng nhanh hơn", "Giúp đội đang thua dễ phòng thủ hơn (vòng âm)", "Không tác dụng", "Làm trận đấu ngắn lại"], a: 1, e: "Càng bị dồn về nhà càng dễ thủ, tạo cơ hội lật kèo." },
      { q: "Rủi ro chính khi vòng dương quá mạnh?", o: ["Trận đấu không bao giờ kết thúc", "Đội dẫn trước bỏ xa, đội thua bỏ cuộc sớm", "Người chơi không lên cấp được", "Không có rủi ro"], a: 1, e: "Hiệu ứng quả cầu tuyết quyết định trận quá sớm." },
      { q: "Đề xuất nào giảm “thua sớm là thua luôn” mà vẫn thưởng cho đội chơi tốt?", o: ["Tăng vàng mỗi lần hạ mạng cho mọi người", "Đội thua nhận thêm vàng khi hạ mục tiêu lớn hoặc hạ người đang chuỗi", "Bỏ hết trang bị", "Cho đội thắng thêm máu"], a: 1, e: "Thêm vòng âm có điều kiện: đội thua phải làm được việc khó mới được bù." }
    ]
  },
  l08: {
    ctx: "Ví dụ: bạn cần dạy kỹ năng “lướt qua bẫy” qua 4 phòng liên tiếp: giới thiệu, luyện, kết hợp, thử thách.",
    qs: [
      { q: "Phòng 1 (giới thiệu) nên thiết kế thế nào?", o: ["Hành lang 10 bẫy nhanh", "Một bẫy chậm, chạm vào chỉ bị đẩy lùi, không mất máu", "Boss có bẫy", "Bẫy vô hình"], a: 1, e: "Giới thiệu trong không gian an toàn để người chơi thử mà không sợ bị phạt." },
      { q: "Phòng 2 (luyện) nên thế nào?", o: ["3 bẫy nhanh dần, mất ít máu, có điểm hồi máu ngay sau", "Không có bẫy", "Bẫy chết ngay lập tức", "Giống hệt phòng 1"], a: 0, e: "Luyện với rủi ro thấp, độ khó tăng nhẹ." },
      { q: "Phòng 3 (kết hợp) nên thế nào?", o: ["Thêm một cơ chế hoàn toàn mới chưa dạy", "Phải lướt qua bẫy rồi nhảy ngay qua hố (kỹ năng cũ)", "Bỏ bẫy, chỉ có hố", "Đứng yên chờ"], a: 1, e: "Kết hợp kỹ năng mới với kỹ năng đã biết." },
      { q: "Checkpoint của phòng 4 (thử thách) nên đặt ở đâu?", o: ["Đầu màn chơi", "Ngay đầu hành lang bẫy", "Không có checkpoint", "Giữa hành lang"], a: 1, e: "Chết thì chơi lại ngay phần khó, không phải đi lại đoạn dài vô ích." },
      { q: "Một cái chết “công bằng” là cái chết mà?", o: ["Không ai hiểu vì sao", "Người chơi hiểu vì sao chết và lần sau làm gì", "Xảy ra ngẫu nhiên", "Xảy ra ở màn đầu"], a: 1, e: "Người chơi học được bài học, nên muốn thử lại." }
    ]
  },
  l09: {
    ctx: "Ví dụ: viết đặc tả cho tính năng “Rương báu có khoá” trong một game phiêu lưu: thấy rương phát sáng, tới gần, dùng chìa để mở, đồ bay ra.",
    qs: [
      { q: "Mục “Mục đích” của đặc tả nên viết gì?", o: ["Rương màu vàng", "Thưởng cho người chơi khám phá đường phụ", "Rương nặng 20 kg", "Lập trình viên làm trong 2 ngày"], a: 1, e: "Mục đích nói tính năng phục vụ trải nghiệm hay mục tiêu nào." },
      { q: "Câu nào là trường hợp biên?", o: ["Người chơi mở rương và nhận đồ", "Túi đồ đầy khi mở rương", "Rương phát sáng", "Người chơi đi tới rương"], a: 1, e: "Luồng bình thường ai cũng nghĩ tới; trường hợp biên là chỗ dễ lỗi nhất." },
      { q: "Thứ gì nên ghi vào mục “Ngoài phạm vi”?", o: ["Cách mở rương", "Rương bẫy, mở khoá bằng mini-game (chưa làm ở bản này)", "Phần thưởng trong rương", "Thời gian mở"], a: 1, e: "Ghi rõ thứ không làm giúp cả đội không làm thừa." },
      { q: "Câu luật nào viết tốt?", o: ["Mở rương phải thật đã", "Cần 1 chìa đồng; chìa bị tiêu hao khi mở; rương đã mở không đóng lại", "Rương mở nhanh", "Mở rương tuỳ tình huống"], a: 1, e: "Luật tốt rõ ràng, kiểm chứng được, không dùng từ mơ hồ." },
      { q: "Con số “thời gian mở 0,8 giây” nên nằm ở đâu?", o: ["Rải rác trong đoạn văn", "Trong bảng dữ liệu / tham số chỉnh được", "Không cần ghi", "Chỉ nói miệng"], a: 1, e: "Tách số liệu ra bảng để chỉnh nhanh, không phải sửa văn bản." }
    ]
  },
  l10: {
    ctx: "Ví dụ: quy ước 1 sát thương = 1 điểm giá trị, 1 máu = 0,5 điểm. Mỗi điểm giá phải mua được đúng 1 điểm giá trị.",
    qs: [
      { q: "Kiếm gỗ: 2 sát thương, 0 máu. Giá trị là bao nhiêu?", o: ["1", "2", "3", "4"], a: 1, e: "2 × 1 + 0 × 0,5 = 2." },
      { q: "Khiên sắt: 0 sát thương, 6 máu. Giá trị là bao nhiêu?", o: ["6", "3", "2", "12"], a: 1, e: "6 × 0,5 = 3." },
      { q: "Rìu lửa giá 3, cho 4 sát thương. Nhận xét?", o: ["Cân bằng", "Mạnh hơn mức cho phép 1 điểm", "Yếu hơn 1 điểm", "Không tính được"], a: 1, e: "Giá trị 4 − giá 3 = +1: nằm trên đường cong chi phí, quá mạnh." },
      { q: "Cách nào KHÔNG sửa được rìu lửa?", o: ["Tăng giá lên 4", "Giảm sát thương xuống 3", "Thêm điểm yếu (đánh chậm)", "Tăng sát thương lên 5"], a: 3, e: "Tăng sát thương làm rìu còn lệch xa hơn (+2)." },
      { q: "Một món nằm dưới đường cong chi phí nghĩa là?", o: ["Quá mạnh", "Quá yếu so với giá", "Cân bằng", "Không ai mua được"], a: 1, e: "Cho ít giá trị hơn số tiền bỏ ra: người chơi sẽ bỏ qua nó." }
    ]
  },
  l11: {
    ctx: "Ví dụ: màn “Nhà máy bỏ hoang” 10 phút: cổng → sân kho → hành lang hẹp → xưởng lớn → mái nhà.",
    qs: [
      { q: "Ống khói nhà máy nhìn thấy từ xa ngay ở cổng là gì?", o: ["Điểm nghẽn", "Điểm mốc (landmark) giúp định hướng và gây tò mò", "Checkpoint", "Bẫy"], a: 1, e: "Cho người chơi thấy mục tiêu từ sớm tạo động lực tiến lên." },
      { q: "Hành lang hẹp, tối, có đèn đỏ dẫn đường tạo cảm xúc gì?", o: ["Thư giãn", "Căng thẳng", "Vui vẻ", "Chán"], a: 1, e: "Không gian hẹp và tối tạo căng thẳng, chuẩn bị cho cao trào." },
      { q: "Sau trận chính ở xưởng lớn, khu tiếp theo nên là?", o: ["Một trận còn lớn hơn ngay lập tức", "Mái nhà: phần thưởng, nhìn lại toàn cảnh, giải toả", "Một hành lang tối nữa", "Kết thúc đột ngột"], a: 1, e: "Sau cao trào cần khoảng nghỉ để người chơi tận hưởng." },
      { q: "Cách dẫn đường nào không cần mũi tên?", o: ["Chữ “đi lối này” trên màn hình", "Đèn đỏ dọc hành lang kéo mắt về phía trước", "Bản đồ bật lên liên tục", "Giọng nói nhắc mỗi 5 giây"], a: 1, e: "Ánh sáng, màu, điểm mốc dẫn đường tự nhiên." },
      { q: "Vì sao dựng blockout (khối xám) trước khi làm art?", o: ["Cho đẹp", "Để sửa luồng chơi khi thay đổi còn rẻ", "Engine bắt buộc", "Để tiết kiệm điện"], a: 1, e: "Đổi khối xám rẻ hơn rất nhiều so với đổi môi trường đã hoàn thiện." }
    ]
  },
  l12: {
    ctx: "Ví dụ: 10 phút đầu của một game hiện 4 bảng chữ hướng dẫn trước khi cho người chơi di chuyển.",
    qs: [
      { q: "Cách sửa phần mở đầu tốt nhất?", o: ["Thêm bảng chữ thứ 5", "Cho người chơi đi ngay; hiện biểu tượng phím khi họ đứng yên 3 giây", "Bắt đọc sách hướng dẫn", "Bỏ hết hướng dẫn"], a: 1, e: "Làm trước, giải thích sau, đúng lúc cần." },
      { q: "Cách dạy tấn công tốt nhất?", o: ["Bảng chữ giải thích các nút", "Một bù nhìn đứng giữa đường, phải đánh mới đi qua", "Video 2 phút", "Không dạy"], a: 1, e: "Học bằng hành động trong bối cảnh nhớ lâu hơn đọc." },
      { q: "Nên giải thích kho đồ vào lúc nào?", o: ["Ngay màn hình đầu tiên", "Lúc người chơi nhặt món đồ đầu tiên", "Cuối game", "Trong cài đặt"], a: 1, e: "Dạy một thứ, đúng lúc người chơi cần nó." },
      { q: "Phe ta màu xanh, phe địch màu đỏ. Nên thêm gì?", o: ["Không cần thêm", "Hình dạng hoặc biểu tượng khác nhau để người mù màu phân biệt được", "Đổi sang xanh lá và đỏ", "Thêm chữ dài"], a: 1, e: "Không truyền thông tin chỉ bằng màu." },
      { q: "Mục tiêu quan trọng của trải nghiệm lần đầu (FTUE)?", o: ["Dạy hết mọi tính năng", "Rút ngắn thời gian tới khoảnh khắc vui đầu tiên", "Cho xem cốt truyện dài", "Bắt tạo tài khoản"], a: 1, e: "Người chơi quyết định giữ game rất sớm." }
    ]
  }
};
