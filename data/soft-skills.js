// Kỹ năng nghề, học song song với lộ trình chính.
// after: nên học sau khi xong giai đoạn nào.
window.GD = window.GD || {};

GD.softSkills = [
  {
    id: "sk1", soft: true, after: 1, tier: 2, time: "60 phút",
    title: "Git và GitHub cho game designer",
    summary: "Quản lý phiên bản tài liệu, bảng dữ liệu và prototype; làm việc chung qua branch và pull request.",
    goals: ["Hiểu repo, commit, branch, pull request", "Dùng GitHub Desktop không cần dòng lệnh", "Biết xử lý file lớn và xung đột"],
    body: `
<h3>Vì sao designer cần Git?</h3>
<p>Studio lưu mọi thứ trong hệ thống quản lý phiên bản: code, bảng dữ liệu, màn chơi, tài liệu. Biết Git giúp bạn tự sửa dữ liệu trong game, xem lại phiên bản cũ khi chỉnh hỏng, và làm việc cùng lập trình viên mà không ghi đè lên nhau. Portfolio trên GitHub cũng là cách nhà tuyển dụng xem prototype của bạn.</p>
<h3>Khái niệm cốt lõi</h3>
<ul><li><b>Repository (repo)</b>: thư mục dự án có lịch sử thay đổi.</li>
<li><b>Commit</b>: một “ảnh chụp” thay đổi, kèm lời nhắn mô tả.</li>
<li><b>Branch</b>: nhánh làm việc riêng, không ảnh hưởng bản chính (<code>main</code>).</li>
<li><b>Pull request (PR)</b>: đề nghị gộp nhánh của bạn vào bản chính, để người khác xem và góp ý.</li>
<li><b>Merge</b>: gộp nhánh. <b>Conflict</b>: hai người sửa cùng một chỗ, cần chọn bản giữ lại.</li>
<li><b>Push / Pull</b>: đẩy thay đổi lên GitHub / kéo thay đổi của người khác về.</li></ul>
<h3>Quy trình hằng ngày</h3>
<ol><li>Pull để lấy bản mới nhất.</li><li>Tạo branch: <code>design/balance-weapons</code>.</li><li>Sửa, commit thường xuyên với lời nhắn rõ: “Giảm sát thương rìu lửa 4 → 3”.</li><li>Push và mở pull request, mô tả lý do thay đổi.</li><li>Người khác duyệt, merge vào <code>main</code>.</li></ol>
<h3>Lệnh tối thiểu (nếu dùng dòng lệnh)</h3>
<pre>git clone &lt;link-repo&gt;
git checkout -b design/balance-weapons
git add data/weapons.csv
git commit -m "Giảm sát thương rìu lửa 4 → 3"
git push -u origin design/balance-weapons</pre>
<p>Không quen dòng lệnh? Dùng <b>GitHub Desktop</b>: mọi bước trên đều là nút bấm.</p>
<h3>Lưu ý riêng cho game</h3>
<ul><li>File lớn (hình, âm thanh, model) dùng <b>Git LFS</b>, nếu không repo sẽ rất nặng.</li>
<li>Dùng file <code>.gitignore</code> mẫu cho Unity/Unreal để không đẩy thư mục tạm (Library, Intermediate).</li>
<li>File màn chơi, prefab dạng nhị phân rất khó gộp khi xung đột: báo trước với đội khi sửa (“khoá file”).</li>
<li>Viết tài liệu bằng Markdown (.md) trong repo: dễ xem lịch sử thay đổi từng dòng.</li>
<li>Nhiều studio lớn dùng Perforce thay Git; khái niệm tương tự (changelist ≈ commit).</li></ul>`,
    takeaways: ["Commit nhỏ, lời nhắn nói rõ thay đổi gì và vì sao", "Làm trên branch, gộp qua pull request", "File lớn dùng Git LFS, file nhị phân thì báo trước khi sửa"],
    exercise: "Tạo repo GitHub cho portfolio thiết kế: thêm README giới thiệu bạn, thư mục docs/ chứa một tài liệu .md (ví dụ bài làm tải từ web này), tạo một branch sửa tài liệu, mở pull request và tự merge.",
    quiz: [
      { q: "Pull request dùng để làm gì?", o: ["Tải game về", "Đề nghị gộp nhánh vào bản chính để người khác duyệt", "Xoá repo", "Tạo tài khoản"], a: 1, e: "PR là nơi trao đổi và duyệt thay đổi trước khi gộp." },
      { q: "Vì sao cần Git LFS trong dự án game?", o: ["Để chạy nhanh", "Quản lý file lớn như hình, âm thanh, model", "Để viết code", "Bắt buộc với Markdown"], a: 1, e: "Git thường lưu mọi phiên bản file lớn, khiến repo phình to." }
    ],
    practice: {
      ex: { title: "Một pull request tốt của designer", html: `<p><b>Tiêu đề:</b> Cân bằng vũ khí cận chiến (bản 0.4)</p><p><b>Mô tả:</b> Rìu lửa vượt cost curve +1 → giảm sát thương 4 → 3. Búa choáng yếu hơn đường cong −1,5 → tăng thời gian choáng 0,5 → 0,8 giây. Đã chơi thử 3 trận, TTK quái thường từ 6,2 → 7,0 giây.</p><p><b>File:</b> <code>data/weapons.csv</code>, <code>docs/combat-balance.md</code></p>` },
      steps: ["Tạo tài khoản GitHub và cài GitHub Desktop", "Tạo repo portfolio với README", "Thêm tài liệu vào docs/ và commit", "Tạo branch, sửa tài liệu, mở pull request", "Merge và kiểm tra lịch sử commit"],
      fields: [["Link repo của bạn", "https://github.com/…", 1], ["Nội dung README", "", 4], ["Mô tả pull request bạn đã viết", "", 4], ["Khó khăn gặp phải và cách giải quyết", "", 3]],
      check: ["Repo có README giới thiệu rõ ràng", "Lời nhắn commit nói rõ thay đổi gì", "Đã làm đủ vòng branch → PR → merge"]
    }
  },
  {
    id: "sk2", soft: true, after: 1, tier: 2, time: "45 phút",
    title: "Giao tiếp trong đội làm game",
    summary: "Viết tin nhắn rõ, họp hiệu quả, góp ý và nhận góp ý, nói “không” mà không làm mất lòng.",
    goals: ["Viết tin nhắn công việc đủ ngữ cảnh", "Góp ý theo mô hình Tình huống – Hành vi – Tác động", "Xử lý bất đồng về thiết kế"],
    body: `
<h3>Bạn nói chuyện với ai?</h3>
<ul><li><b>Lập trình viên</b> cần: luật chính xác, trường hợp biên, mức ưu tiên.</li>
<li><b>Hoạ sĩ / animator</b> cần: người chơi cần nhìn thấy gì, cảm xúc, tham chiếu hình ảnh.</li>
<li><b>Producer</b> cần: phạm vi, rủi ro, thời gian, phụ thuộc.</li>
<li><b>QA</b> cần: hành vi đúng là gì để biết đâu là lỗi.</li></ul>
<h3>Tin nhắn công việc: Ngữ cảnh – Yêu cầu – Hạn</h3>
<p>Tệ: “Anh xem lại cái cửa giúp em.”<br>Tốt: “Cửa ở màn 3 (phòng kho) đang mở trước khi người chơi có chìa đỏ. Đúng thiết kế là phải cần chìa (spec mục 4.2). Anh sửa giúp em trước build thứ Sáu được không?”</p>
<h3>Họp hiệu quả</h3>
<ul><li>Gửi mục tiêu và tài liệu trước buổi họp.</li><li>Mở đầu bằng câu hỏi cần quyết định.</li><li>Kết thúc bằng: quyết định gì, ai làm, hạn khi nào. Gửi biên bản ngắn.</li></ul>
<h3>Góp ý: Tình huống – Hành vi – Tác động</h3>
<p>“Trong buổi chơi thử hôm qua (tình huống), boss đánh liên tục không có khoảng nghỉ (hành vi), 4/5 người bỏ cuộc ở giai đoạn 2 (tác động).” Nói về công việc và dữ liệu, không nói về con người.</p>
<h3>Nhận góp ý và bất đồng</h3>
<ul><li>Hỏi thêm để hiểu vấn đề họ thấy, đừng bảo vệ ngay.</li><li>Tranh luận bằng pillar và dữ liệu chơi thử, không bằng sở thích cá nhân.</li><li>Khi không thống nhất: đề xuất thử nghiệm nhỏ, để kết quả quyết định.</li>
<li>Nói “không” bằng lựa chọn: “Làm được, nhưng sẽ phải lùi tính năng X. Anh muốn ưu tiên cái nào?”</li></ul>
<h3>Làm việc từ xa</h3>
<p>Viết nhiều hơn nói. Ghi quyết định vào tài liệu, không để chúng chỉ nằm trong tin nhắn chat. Dùng hình, video ngắn để minh hoạ thay cho đoạn chữ dài.</p>`,
    takeaways: ["Tin nhắn = ngữ cảnh + yêu cầu + hạn", "Góp ý theo Tình huống – Hành vi – Tác động", "Bất đồng giải quyết bằng pillar, dữ liệu, thử nghiệm"],
    exercise: "Viết lại 3 tin nhắn mơ hồ cho rõ ràng (gửi lập trình viên, hoạ sĩ, producer), viết một góp ý theo mô hình Tình huống – Hành vi – Tác động, và một câu trả lời “không” bằng lựa chọn.",
    quiz: [
      { q: "Tin nhắn công việc tốt cần gì?", o: ["Thật ngắn", "Ngữ cảnh, yêu cầu cụ thể và hạn", "Nhiều biểu tượng cảm xúc", "Gửi cho cả công ty"], a: 1, e: "Người nhận làm được ngay mà không phải hỏi lại." },
      { q: "Khi bất đồng thiết kế không ngã ngũ, nên?", o: ["Người to tiếng thắng", "Đề xuất thử nghiệm nhỏ để kết quả quyết định", "Bỏ tính năng", "Báo sếp ngay"], a: 1, e: "Dữ liệu chơi thử khách quan hơn ý kiến." }
    ],
    practice: {
      ex: { title: "Viết lại tin nhắn gửi hoạ sĩ", html: `<p><b>Trước:</b> “Con boss nhìn chưa đủ ngầu.”</p><p><b>Sau:</b> “Boss Người giữ cầu cần đọc được đòn từ xa: người chơi phải thấy rõ tay phải giơ cao 0,8 giây trước cú chém ngang (spec mục 2). Hiện tay bị áo choàng che khi nhìn từ góc camera mặc định. Mình gửi kèm ảnh chụp và 2 tham chiếu. Có thể chỉnh trước buổi duyệt thứ Ba không?”</p>` },
      steps: ["Viết lại 3 tin nhắn mơ hồ theo ngữ cảnh – yêu cầu – hạn", "Viết 1 góp ý theo Tình huống – Hành vi – Tác động", "Viết 1 lời từ chối bằng lựa chọn", "Viết biên bản họp mẫu 5 dòng"],
      fields: [["Tin nhắn gửi lập trình viên", "", 3], ["Tin nhắn gửi hoạ sĩ", "", 3], ["Tin nhắn gửi producer", "", 3], ["Góp ý theo mô hình", "", 3], ["Lời từ chối bằng lựa chọn", "", 2], ["Biên bản họp mẫu", "Quyết định · ai làm · hạn", 4]],
      check: ["Mỗi tin nhắn đủ để người nhận làm ngay", "Góp ý nói về hành vi và dữ liệu, không về con người", "Biên bản có quyết định, người phụ trách, hạn"]
    }
  },
  {
    id: "sk3", soft: true, after: 2, tier: 2, time: "50 phút",
    title: "Viết GPD: tài liệu pitch game",
    summary: "Game Pitch Document 1–3 trang để thuyết phục người khác rằng ý tưởng đáng làm.",
    goals: ["Nắm cấu trúc một GPD", "Viết câu mô tả (logline) và điểm khác biệt", "Trình bày rủi ro và phạm vi trung thực"],
    body: `
<h3>GPD khác GDD thế nào?</h3>
<p><b>GPD (Game Pitch Document)</b> dùng để <b>bán ý tưởng</b>: ngắn, hấp dẫn, trả lời “vì sao nên làm game này”. Người đọc: publisher, nhà đầu tư, lead, ban giám khảo game jam. <b>GDD</b> dùng để <b>làm game</b>: chi tiết, cho đội sản xuất. Viết GPD trước; khi được duyệt mới viết GDD.</p>
<h3>Cấu trúc GPD (1–3 trang)</h3>
<ol><li><b>Tên game + logline</b>: một câu mô tả. “Game quản lý quán trà trên lưng một con rùa khổng lồ đi qua các thế giới.”</li>
<li><b>Thông tin nhanh</b>: thể loại, nền tảng, đối tượng, thời lượng, mô hình kinh doanh.</li>
<li><b>Fantasy</b>: người chơi được làm ai, cảm thấy gì.</li>
<li><b>Core loop</b>: sơ đồ 3–5 bước.</li>
<li><b>Điểm khác biệt (hook/USP)</b>: 2–3 điều chưa game nào làm hoặc làm theo cách này.</li>
<li><b>Game tham chiếu</b>: “X gặp Y” và điểm khác.</li>
<li><b>Phong cách hình ảnh</b>: 3–6 ảnh tham chiếu hoặc concept.</li>
<li><b>Phạm vi</b>: đội, thời gian, mốc chính.</li>
<li><b>Rủi ro và cách giảm</b>.</li></ol>
<h3>Viết logline</h3>
<p>Công thức: <i>[Thể loại] trong đó người chơi [làm gì] để [mục tiêu], nhưng [điểm khác biệt]</i>. Đọc to lên: nếu người nghe hỏi “rồi sao nữa?” là tốt; nếu họ hỏi “nghĩa là gì?” là chưa rõ.</p>
<h3>Lỗi thường gặp</h3>
<ul><li>Kể cốt truyện quá dài, không nói người chơi <b>làm</b> gì.</li><li>Tính năng dài dằng dặc thay vì 2–3 điểm khác biệt.</li><li>Phạm vi không thực tế với đội nhỏ.</li><li>Giấu rủi ro: người đọc sẽ tự tìm ra và mất niềm tin.</li></ul>`,
    takeaways: ["GPD để bán ý tưởng, GDD để làm game", "Logline một câu, người nghe muốn biết thêm", "Trung thực về phạm vi và rủi ro"],
    exercise: "Viết một GPD 1–2 trang cho ý tưởng game của bạn theo 9 mục. Tải về và nhờ một người đọc trong 2 phút, rồi hỏi họ kể lại game trong một câu.",
    quiz: [
      { q: "Người đọc chính của GPD là ai?", o: ["Lập trình viên đang làm tính năng", "Publisher, nhà đầu tư, lead cần quyết định có làm không", "Người chơi", "QA"], a: 1, e: "GPD giúp người ra quyết định thấy giá trị của ý tưởng." },
      { q: "Lỗi phổ biến nhất của GPD là?", o: ["Quá ngắn", "Kể cốt truyện dài mà không nói người chơi làm gì", "Có ảnh", "Có rủi ro"], a: 1, e: "Người đọc cần hiểu trải nghiệm chơi." }
    ],
    practice: {
      ex: { title: "GPD rút gọn: “Quán trà trên lưng rùa”", html: `<p><b>Logline:</b> Game quản lý thư giãn trong đó bạn mở quán trà trên lưng một con rùa khổng lồ, phục vụ khách ở mỗi thế giới rùa đi qua, nhưng chính khách hàng quyết định rùa đi đâu tiếp.</p><p><b>Thông tin:</b> quản lý / cozy · PC, Switch · 15–35 tuổi thích game nhẹ nhàng · 10–15 giờ · mua một lần.</p><p><b>Core loop:</b> Đón khách → pha trà theo khẩu vị → nghe chuyện, nhận hạt giống → trồng nguyên liệu mới → rùa đến thế giới mới.</p><p><b>Điểm khác biệt:</b> (1) Quán di chuyển, mỗi thế giới một bộ khách và nguyên liệu. (2) Câu chuyện của khách quyết định lộ trình.</p><p><b>Phạm vi:</b> 4 người, 14 tháng. <b>Rủi ro:</b> nội dung thế giới tốn kém → mỗi thế giới dùng chung bộ khung, chỉ đổi bảng màu và khách.</p>` },
      steps: ["Viết logline theo công thức, đọc to cho người khác nghe", "Điền thông tin nhanh và fantasy", "Vẽ core loop và chọn 2–3 điểm khác biệt", "Viết phạm vi và rủi ro trung thực", "Tải về, nhờ người khác đọc trong 2 phút"],
      fields: [["Tên game và logline", "", 2], ["Thông tin nhanh (thể loại · nền tảng · đối tượng · thời lượng · mô hình kinh doanh)", "", 3], ["Fantasy", "", 2], ["Core loop", "", 2], ["Điểm khác biệt (2–3)", "", 3], ["Game tham chiếu", "", 2], ["Phong cách hình ảnh (mô tả hoặc link ảnh)", "", 2], ["Phạm vi: đội, thời gian, mốc", "", 3], ["Rủi ro và cách giảm", "", 3]],
      check: ["Người đọc kể lại game được trong một câu", "Có nói rõ người chơi làm gì", "Phạm vi phù hợp với đội", "Có ít nhất 2 rủi ro kèm cách giảm"]
    }
  },
  {
    id: "sk4", soft: true, after: 2, tier: 2, time: "50 phút",
    title: "Thuyết trình và làm slide PowerPoint",
    summary: "Dựng bài thuyết trình pitch hoặc báo cáo thiết kế: cấu trúc, slide, luyện tập và trả lời câu hỏi.",
    goals: ["Dựng cấu trúc bài thuyết trình", "Thiết kế slide một ý mỗi trang", "Luyện nói và xử lý câu hỏi"],
    body: `
<h3>Hai kiểu thuyết trình designer hay gặp</h3>
<ul><li><b>Pitch</b>: thuyết phục duyệt ý tưởng (từ GPD).</li>
<li><b>Báo cáo thiết kế</b>: trình bày một tính năng, kết quả playtest, đề xuất thay đổi cho đội.</li></ul>
<h3>Cấu trúc pitch 10 slide</h3>
<ol><li>Tên game + logline + một hình đẹp nhất</li><li>Vấn đề / cơ hội: vì sao bây giờ, cho ai</li><li>Fantasy và cảm xúc</li><li>Core loop (sơ đồ)</li><li>Gameplay: video hoặc GIF 15–30 giây</li><li>Điểm khác biệt</li><li>Phong cách hình ảnh</li><li>Thị trường và game tham chiếu</li><li>Đội, phạm vi, lộ trình</li><li>Lời đề nghị: bạn cần gì từ người nghe</li></ol>
<h3>Nguyên tắc thiết kế slide</h3>
<ul><li><b>Một ý mỗi slide.</b> Tiêu đề slide là một câu kết luận (“Người chơi bỏ ở màn 3 vì không thấy cửa”), không phải nhãn (“Kết quả playtest”).</li>
<li>Ít chữ: tối đa ~6 dòng, cỡ chữ ≥ 24. Slide là để nhìn, lời nói là để nghe.</li>
<li>Hình ảnh, GIF gameplay, sơ đồ thay cho đoạn văn.</li><li>Một bảng màu, một kiểu chữ, căn lề thẳng hàng.</li>
<li>Số liệu quan trọng phóng to, kèm so sánh (trước/sau).</li></ul>
<h3>Lúc nói</h3>
<ul><li>Mở bằng điều hấp dẫn nhất (một khoảnh khắc gameplay), không mở bằng “Xin chào, hôm nay em sẽ trình bày…”.</li>
<li>Luyện to ít nhất 3 lần, bấm giờ. Pitch thường 5–10 phút.</li><li>Nhìn người nghe, không đọc slide.</li>
<li>Chuẩn bị slide phụ cho câu hỏi khó (kinh tế, rủi ro, chi phí).</li></ul>
<h3>Trả lời câu hỏi</h3>
<p>Nghe hết câu hỏi → nhắc lại ngắn để chắc hiểu đúng → trả lời ngắn → nếu không biết, nói thật và hẹn gửi lại. Câu hỏi khó không phải tấn công; đó là dấu hiệu người nghe đang quan tâm.</p>`,
    takeaways: ["Một ý mỗi slide, tiêu đề là câu kết luận", "Hình và gameplay thay chữ", "Luyện to, bấm giờ, chuẩn bị slide phụ cho câu hỏi"],
    exercise: "Dựng dàn ý 10 slide cho pitch game từ GPD của bạn (tiêu đề kết luận + nội dung + hình cho mỗi slide), làm thành file PowerPoint/Google Slides, luyện nói 5 phút và tự ghi hình một lần.",
    quiz: [
      { q: "Tiêu đề slide tốt nhất là?", o: ["“Kết quả playtest”", "“Người chơi bỏ ở màn 3 vì không thấy cửa”", "“Slide 5”", "Không cần tiêu đề"], a: 1, e: "Tiêu đề kết luận cho người nghe biết ý chính ngay." },
      { q: "Khi không biết câu trả lời, nên?", o: ["Đoán đại", "Nói thật và hẹn gửi lại", "Đổi chủ đề", "Bỏ qua câu hỏi"], a: 1, e: "Trung thực giữ được niềm tin." }
    ],
    practice: {
      ex: { title: "Báo cáo playtest 4 slide", html: `<ol><li><b>“40% người chơi bỏ game ở màn 3”</b>: biểu đồ phễu lớn.</li><li><b>“Họ không thấy cánh cửa, không phải vì màn khó”</b>: bản đồ nhiệt + clip 10 giây.</li><li><b>“Đề xuất: đổi vị trí cửa và thêm ánh sáng”</b>: ảnh trước/sau.</li><li><b>“Cần 2 ngày level design, thử lại tuần sau”</b>: lời đề nghị.</li></ol>` },
      steps: ["Viết dàn ý 10 slide với tiêu đề kết luận", "Chọn hình / GIF cho mỗi slide", "Làm file trong PowerPoint hoặc Google Slides", "Luyện nói 3 lần, bấm giờ", "Viết 3 câu hỏi khó và câu trả lời"],
      fields: [["Dàn ý 10 slide (tiêu đề kết luận · nội dung · hình)", "", 12], ["Lời mở đầu (30 giây đầu)", "", 3], ["Thời gian 3 lần luyện", "", 1], ["3 câu hỏi khó và câu trả lời", "", 5], ["Link file slide (nếu có)", "", 1]],
      check: ["Mỗi slide chỉ một ý", "Tiêu đề là câu kết luận", "Tổng thời gian trong 5–10 phút", "Đã chuẩn bị câu hỏi khó"]
    }
  },
  {
    id: "sk5", soft: true, after: 2, tier: 3, time: "60 phút",
    title: "Viết GDD hoàn chỉnh",
    summary: "Cấu trúc một Game Design Document sống: phần tổng quan, các hệ thống, nội dung, và cách giữ nó cập nhật.",
    goals: ["Dựng cấu trúc GDD cho cả game", "Viết từng phần đúng người đọc", "Duy trì GDD như tài liệu sống"],
    body: `
<h3>GDD là gì và cho ai?</h3>
<p>Game Design Document mô tả <b>toàn bộ game sẽ được làm như thế nào</b>. Người đọc: cả đội (lập trình, art, âm thanh, QA, producer). Khác bài <i>Viết tài liệu thiết kế</i> (một tính năng), GDD là bản đồ của cả game, liên kết tới các spec chi tiết.</p>
<h3>Cấu trúc gợi ý</h3>
<ol><li><b>Tổng quan</b>: logline, pillar, đối tượng, nền tảng, game tham chiếu (lấy từ GPD).</li>
<li><b>Trải nghiệm người chơi</b>: một phiên chơi điển hình từ góc nhìn người chơi.</li>
<li><b>Core loop và meta loop</b>: sơ đồ.</li>
<li><b>Điều khiển</b>: bảng nút cho từng nền tảng.</li>
<li><b>Các hệ thống</b>: mỗi hệ thống một trang tóm tắt + link spec chi tiết (chiến đấu, tiến trình, kinh tế…).</li>
<li><b>Thế giới và câu chuyện</b>: bối cảnh, nhân vật, cấu trúc chương.</li>
<li><b>Nội dung</b>: danh sách màn chơi, kẻ địch, vật phẩm (link bảng dữ liệu).</li>
<li><b>Giao diện</b>: luồng màn hình, wireframe.</li>
<li><b>Âm thanh và hình ảnh</b>: hướng nghệ thuật, link art bible.</li>
<li><b>Kiếm tiền và vận hành</b> (nếu có).</li>
<li><b>Phạm vi và mốc</b>: những gì trong / ngoài bản phát hành đầu.</li>
<li><b>Lịch sử thay đổi</b>.</li></ol>
<h3>Viết cho người đọc</h3>
<ul><li>Đầu mỗi phần có 2–3 dòng tóm tắt cho người đọc lướt.</li>
<li>Dùng bảng, sơ đồ, ảnh thay đoạn văn dài.</li>
<li>Dùng từ chính xác: “phải” (bắt buộc), “nên” (ưu tiên), “có thể” (tuỳ chọn).</li>
<li>Số liệu để trong bảng dữ liệu, GDD chỉ link tới; tránh một con số nằm ở hai chỗ khác nhau.</li></ul>
<h3>Tài liệu sống</h3>
<p>Dùng wiki (Notion, Confluence, Google Docs có mục lục, hoặc Markdown trong Git). Mỗi phần có người phụ trách và ngày cập nhật. Ghi lịch sử thay đổi. GDD lỗi thời còn tệ hơn không có GDD, vì đội sẽ làm theo thông tin sai.</p>`,
    takeaways: ["GDD là bản đồ cả game, link tới spec chi tiết", "Tóm tắt đầu phần, bảng và sơ đồ thay chữ", "Mỗi phần có người phụ trách, ngày cập nhật và lịch sử"],
    exercise: "Viết GDD rút gọn (5–10 trang) cho game trong GPD của bạn theo 12 mục. Mỗi mục có tóm tắt 2–3 dòng; chọn 1 hệ thống và viết chi tiết đầy đủ.",
    quiz: [
      { q: "Khác biệt chính giữa GDD và GPD?", o: ["GDD ngắn hơn", "GDD để làm game, GPD để bán ý tưởng", "Giống nhau", "GPD cho lập trình viên"], a: 1, e: "Hai tài liệu phục vụ hai người đọc và mục đích khác nhau." },
      { q: "Vì sao không nên ghi cùng một con số ở nhiều chỗ trong GDD?", o: ["Tốn giấy", "Khi sửa một chỗ, chỗ kia sai lệch, đội không biết tin số nào", "Khó đọc", "Không sao"], a: 1, e: "Giữ một nguồn sự thật: bảng dữ liệu." }
    ],
    practice: {
      ex: { title: "Mục “Trải nghiệm người chơi” trong GDD", html: `<p><b>Tóm tắt:</b> Một phiên chơi 20–30 phút gồm 2–3 lượt khách và một lần đổi thế giới.</p><p>Người chơi mở game ở quán trà lúc sáng sớm. Hai vị khách đầu tiên đến từ thế giới Nấm, thích trà đắng. Người chơi pha trà, nghe chuyện, được tặng hạt nấm đèn. Sau khi trồng hạt ở vườn sau mai rùa, người chơi xem bản đồ: khách muốn đến Thung lũng Sương, người chơi chọn hướng. Phiên chơi kết thúc khi rùa tới nơi, mở thế giới mới.</p>` },
      steps: ["Dựng mục lục 12 phần", "Viết tóm tắt 2–3 dòng cho mỗi phần", "Chọn 1 hệ thống, viết chi tiết đầy đủ (dùng khung spec)", "Thêm lịch sử thay đổi và người phụ trách", "Tải về, nhờ một người khác đọc và hỏi lại bạn"],
      fields: [["Tổng quan (logline, pillar, đối tượng, nền tảng)", "", 4], ["Trải nghiệm người chơi: một phiên chơi điển hình", "", 5], ["Core loop và meta loop", "", 3], ["Điều khiển", "", 3], ["Các hệ thống (tóm tắt mỗi hệ thống)", "", 5], ["Hệ thống viết chi tiết", "", 8], ["Thế giới, câu chuyện, nội dung", "", 4], ["Giao diện, âm thanh, hình ảnh", "", 3], ["Phạm vi, mốc, lịch sử thay đổi", "", 3]],
      check: ["Mỗi phần có tóm tắt đầu", "Có ít nhất một hệ thống viết chi tiết tới trường hợp biên", "Số liệu không bị lặp ở nhiều chỗ", "Có lịch sử thay đổi"]
    }
  }
];

GD.softSkills.push({
  id: "sk6", soft: true, after: 2, tier: 2, time: "45 phút",
  title: "Dùng công cụ AI trong công việc thiết kế",
  summary: "AI giúp nghĩ nhanh hơn, viết nháp, soát lỗi, tính toán; nhưng quyết định thiết kế và trách nhiệm vẫn là của bạn.",
  goals: ["Biết việc nào AI hỗ trợ tốt, việc nào không", "Viết yêu cầu (prompt) đủ ngữ cảnh", "Kiểm chứng kết quả và dùng AI có trách nhiệm"],
  body: `
<h3>Việc AI hỗ trợ tốt</h3>
<ul><li><b>Động não</b>: liệt kê 20 biến thể của một cơ chế, rồi bạn chọn và phát triển.</li>
<li><b>Viết nháp và sửa câu</b>: thoại mẫu, mô tả vật phẩm, sắp xếp lại tài liệu cho rõ.</li>
<li><b>Soát đặc tả</b>: hỏi “đặc tả này còn thiếu trường hợp biên nào?”.</li>
<li><b>Tính toán và bảng tính</b>: viết công thức, mô phỏng xác suất, giải thích số liệu.</li>
<li><b>Prototype</b>: viết đoạn code nhỏ để thử ý tưởng nhanh.</li></ul>
<h3>Việc AI không thay được bạn</h3>
<ul><li>Cảm nhận khi <b>chơi thử</b>: AI không chơi game của bạn.</li><li>Quyết định theo tầm nhìn và pillar của đội.</li><li>Hiểu người chơi thật qua quan sát.</li></ul>
<h3>Viết yêu cầu đủ ngữ cảnh</h3>
<p>Khung: <b>Vai trò + Bối cảnh + Nhiệm vụ + Ràng buộc + Định dạng</b>. Ví dụ: “Bạn là systems designer. Game nhập vai mobile, phiên 5 phút. Hãy đề xuất 5 cách làm hệ thống chế tạo có ý nghĩa hơn. Không bán sức mạnh. Trả lời dạng bảng: ý tưởng · lợi ích · rủi ro.”</p>
<h3>Kiểm chứng</h3>
<p>AI có thể sai số liệu, bịa tên game hay tài liệu, hoặc đưa ý tưởng đã quá phổ biến. Tự kiểm tra phép tính, nguồn và tính độc đáo. Mọi thứ bạn nộp, bạn chịu trách nhiệm.</p>
<h3>Có trách nhiệm</h3>
<ul><li>Tuân thủ quy định của studio về công cụ AI; nhiều nơi cấm đưa tài liệu nội bộ, mã nguồn chưa công bố lên dịch vụ bên ngoài.</li>
<li>Tôn trọng bản quyền: không tạo nội dung bắt chước tác phẩm cụ thể của người khác.</li>
<li>Trong portfolio, ghi rõ phần nào có AI hỗ trợ.</li></ul>`,
  takeaways: ["AI giỏi động não, viết nháp, soát lỗi, tính toán", "Yêu cầu = vai trò + bối cảnh + nhiệm vụ + ràng buộc + định dạng", "Luôn kiểm chứng và tuân thủ quy định studio"],
  exercise: "Chọn một bài làm cũ của bạn. Dùng một công cụ AI để (1) tìm trường hợp biên còn thiếu, (2) đề xuất 10 biến thể cơ chế. Ghi lại yêu cầu bạn viết, kết quả, phần nào bạn giữ, phần nào bỏ và vì sao.",
  quiz: [
    { q: "Việc nào AI KHÔNG thay được designer?", o: ["Liệt kê biến thể ý tưởng", "Cảm nhận khi chơi thử và quyết định theo tầm nhìn đội", "Viết nháp thoại", "Viết công thức bảng tính"], a: 1, e: "Chơi thử và quyết định là trách nhiệm của bạn." },
    { q: "Trước khi đưa tài liệu công việc lên công cụ AI bên ngoài, cần?", o: ["Không cần gì", "Kiểm tra quy định bảo mật của studio", "Dịch sang tiếng Anh", "Xoá tên game"], a: 1, e: "Nhiều studio cấm đưa tài liệu nội bộ ra ngoài." }
  ],
  practice: {
    ex: { title: "Một yêu cầu tốt và cách dùng kết quả", html: `<p><b>Yêu cầu:</b> “Bạn là game designer kỹ tính. Dưới đây là đặc tả cơ chế đỡ đòn của tôi (dán vào). Hãy liệt kê tối đa 10 trường hợp biên tôi chưa xử lý, mỗi dòng: tình huống · vì sao gây lỗi · gợi ý xử lý.”</p><p><b>Kết quả:</b> 10 trường hợp. Giữ 4 (đỡ khi đang lướt, hai đòn cùng khung, đỡ đòn của đồng đội trong PvP, mất kết nối). Bỏ 6 vì không áp dụng cho game chơi đơn hoặc đã có trong đặc tả.</p>` },
    steps: ["Chọn một bài làm cũ", "Viết yêu cầu tìm trường hợp biên theo khung 5 phần", "Viết yêu cầu đề xuất 10 biến thể cơ chế", "Ghi kết quả, đánh dấu phần giữ và bỏ kèm lý do", "Cập nhật bài làm gốc"],
    fields: [["Bài làm đã chọn", "", 1], ["Yêu cầu 1 và kết quả", "", 6], ["Yêu cầu 2 và kết quả", "", 6], ["Giữ gì, bỏ gì, vì sao", "", 5]],
    check: ["Yêu cầu có đủ vai trò, bối cảnh, nhiệm vụ, ràng buộc, định dạng", "Có lọc kết quả, không dùng nguyên văn", "Đã kiểm chứng số liệu hoặc tên được nhắc tới"]
  }
});
