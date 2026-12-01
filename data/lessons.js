// Nội dung lộ trình chính: 4 tầng, từ cơ bản đến chuyên sâu.
window.GD = window.GD || {};

GD.tiers = [
  { id: 1, name: "Nền tảng", level: "Cơ bản", desc: "Game là gì, người chơi muốn gì, và cách nhìn một game bằng con mắt người làm." },
  { id: 2, name: "Xây dựng", level: "Trung cấp", desc: "Biến ý tưởng thành cơ chế, tài liệu, màn chơi và con số có thể kiểm chứng." },
  { id: 3, name: "Hệ thống", level: "Nâng cao", desc: "Thiết kế các hệ thống liên kết, kinh tế, xác suất, cảm giác điều khiển và dữ liệu." },
  { id: 4, name: "Dẫn dắt", level: "Chuyên sâu", desc: "Tầm nhìn sáng tạo, live ops, multiplayer và vai trò dẫn dắt một đội thiết kế." }
];

GD.lessons = [
  // ───────────── TẦNG 1 ─────────────
  {
    id: "l01", tier: 1, time: "20 phút",
    title: "Game Designer thực sự làm gì?",
    summary: "Phân biệt ý tưởng với thiết kế, và hiểu vị trí của designer trong một đội làm game.",
    goals: ["Hiểu công việc hằng ngày của game designer", "Biết designer làm việc với ai", "Bỏ quan niệm sai 'designer = người nghĩ ý tưởng'"],
    body: `
<h3>Ý tưởng rẻ, thiết kế đắt</h3>
<p>Ai cũng có ý tưởng game. Việc của designer là biến ý tưởng thành <b>luật chơi cụ thể</b>, có thể làm được, có thể đo được và khiến người chơi muốn quay lại. Phần lớn thời gian của designer không phải để nghĩ ra cái mới mà để <b>làm rõ, cắt bớt, thử và sửa</b>.</p>
<h3>Một ngày làm việc điển hình</h3>
<ul>
<li>Viết hoặc cập nhật tài liệu tính năng (spec) để lập trình viên và hoạ sĩ làm theo.</li>
<li>Chỉnh số trong bảng tính: máu quái, sát thương, giá vật phẩm, thời gian hồi chiêu.</li>
<li>Dựng màn chơi thô (blockout) hoặc ghép dữ liệu vào engine.</li>
<li>Chơi thử bản build mới, ghi lại vấn đề, đề xuất cách sửa.</li>
<li>Họp với lập trình, art, QA, producer để thống nhất phạm vi.</li>
</ul>
<h3>Designer đứng giữa mọi bộ phận</h3>
<p>Lập trình viên hỏi “chính xác thì nó hoạt động thế nào?”. Hoạ sĩ hỏi “người chơi cần nhìn thấy gì?”. Producer hỏi “mất bao lâu, cắt được gì?”. Designer phải trả lời được cả ba. Vì vậy <b>giao tiếp rõ ràng</b> quan trọng không kém óc sáng tạo.</p>
<div class="callout">Câu hỏi gốc của nghề: <i>Người chơi đang làm gì, cảm thấy gì, và vì sao họ muốn làm tiếp?</i></div>`,
    takeaways: ["Designer chịu trách nhiệm về trải nghiệm người chơi, không chỉ về ý tưởng", "Phần lớn công việc là làm rõ, đo, thử và sửa", "Giao tiếp và tài liệu là công cụ chính"],
    exercise: "Chọn một game bạn chơi gần đây. Viết 5 câu hỏi mà lập trình viên sẽ hỏi nếu phải làm lại một tính năng của game đó (ví dụ: nhảy, mở rương, nâng cấp).",
    quiz: [
      { q: "Việc nào chiếm nhiều thời gian nhất của một game designer?", o: ["Nghĩ ra ý tưởng game mới", "Làm rõ, thử nghiệm và sửa thiết kế", "Vẽ concept art", "Viết code engine"], a: 1, e: "Ý tưởng chỉ là điểm bắt đầu; giá trị nằm ở việc làm rõ và lặp lại." },
      { q: "Vì sao giao tiếp quan trọng với designer?", o: ["Vì designer phải bán game", "Vì designer là cầu nối giữa các bộ phận", "Vì designer phải viết marketing", "Không quan trọng lắm"], a: 1, e: "Thiết kế chỉ thành hiện thực khi người khác hiểu đúng và làm được." }
    ]
  },
  {
    id: "l02", tier: 1, time: "25 phút",
    title: "Game là gì: luật, mục tiêu và vòng lặp cốt lõi",
    summary: "Các thành phần tối thiểu của một game và khái niệm core loop.",
    goals: ["Nắm 4 thành phần của game", "Vẽ được core loop của một game", "Phân biệt vòng lặp ngắn, vừa, dài"],
    body: `
<h3>Bốn thành phần tối thiểu</h3>
<ol>
<li><b>Mục tiêu</b>: người chơi cố đạt điều gì (thắng, sống sót, ghi điểm).</li>
<li><b>Luật</b>: giới hạn cách đạt mục tiêu. Luật tạo ra thử thách.</li>
<li><b>Phản hồi</b>: game cho người chơi biết họ đang tiến gần hay xa mục tiêu.</li>
<li><b>Tham gia tự nguyện</b>: người chơi chấp nhận luật vì muốn chơi.</li>
</ol>
<h3>Vòng lặp cốt lõi (core loop)</h3>
<p>Core loop là chuỗi hành động người chơi lặp lại nhiều nhất. Nếu vòng này không vui, không có nội dung nào cứu được game.</p>
<div class="loop"><span>Khám phá</span><span>Chiến đấu</span><span>Nhận thưởng</span><span>Nâng cấp</span></div>
<h3>Ba nhịp vòng lặp</h3>
<ul>
<li><b>Vòng giây (micro)</b>: ngắm – bắn – trúng. Quyết định cảm giác tay.</li>
<li><b>Vòng phút (core)</b>: dọn một phòng, thắng một trận, hoàn thành một nhiệm vụ.</li>
<li><b>Vòng giờ/ngày (meta)</b>: mở khoá nhân vật, xây căn cứ, lên hạng mùa giải.</li>
</ul>
<p>Vòng lớn cho người chơi <i>lý do</i> để tiếp tục vòng nhỏ. Vòng nhỏ phải tự vui khi đứng một mình.</p>`,
    takeaways: ["Mục tiêu + luật + phản hồi + tự nguyện = game", "Core loop phải vui khi tách riêng", "Vòng meta cho lý do, vòng micro cho cảm giác"],
    exercise: "Vẽ core loop (3–5 bước) của 3 game thuộc 3 thể loại khác nhau. Đánh dấu bước nào là vòng giây, vòng phút, vòng meta.",
    quiz: [
      { q: "Thành phần nào tạo ra thử thách trong game?", o: ["Mục tiêu", "Luật", "Đồ hoạ", "Âm thanh"], a: 1, e: "Luật giới hạn cách đạt mục tiêu, từ đó sinh ra thử thách." },
      { q: "Mở khoá nhân vật mới sau nhiều trận thuộc vòng nào?", o: ["Vòng giây", "Vòng phút", "Vòng meta", "Không thuộc vòng nào"], a: 2, e: "Đây là tiến trình dài hạn, cho lý do để chơi tiếp." }
    ]
  },
  {
    id: "l03", tier: 1, time: "25 phút",
    title: "MDA: Cơ chế – Động lực – Cảm xúc",
    summary: "Khung tư duy phổ biến nhất để nối luật chơi với cảm xúc người chơi.",
    goals: ["Hiểu ba lớp Mechanics, Dynamics, Aesthetics", "Biết vì sao designer và người chơi nhìn game từ hai đầu ngược nhau", "Dùng 8 loại cảm xúc để mô tả mục tiêu thiết kế"],
    body: `
<h3>Ba lớp của MDA</h3>
<ul>
<li><b>Mechanics (cơ chế)</b>: luật và dữ liệu. Ví dụ: súng có 6 viên, nạp đạn mất 2 giây.</li>
<li><b>Dynamics (động lực)</b>: hành vi nảy sinh khi người chơi tương tác với luật. Ví dụ: người chơi nấp sau tường để nạp đạn.</li>
<li><b>Aesthetics (cảm xúc)</b>: cảm giác người chơi nhận được. Ví dụ: căng thẳng, hồi hộp.</li>
</ul>
<h3>Hai chiều nhìn</h3>
<p>Designer chỉ chỉnh trực tiếp được <b>cơ chế</b>. Người chơi chỉ cảm nhận được <b>cảm xúc</b>. Vì thế designer nên bắt đầu từ cảm xúc mong muốn rồi đi ngược lại: cần hành vi gì, luật nào tạo ra hành vi đó.</p>
<h3>8 loại cảm xúc (theo bài báo gốc)</h3>
<p>Cảm giác (Sensation), Tưởng tượng (Fantasy), Câu chuyện (Narrative), Thử thách (Challenge), Gắn kết (Fellowship), Khám phá (Discovery), Thể hiện (Expression), Thư giãn (Submission).</p>
<div class="callout">Ví dụ đi ngược: muốn <b>căng thẳng</b> → cần người chơi <b>thiếu tài nguyên và phải chọn</b> → luật: đạn hiếm, quái tái sinh, không lưu tự do.</div>`,
    takeaways: ["Designer chỉnh cơ chế, người chơi cảm nhận cảm xúc", "Thiết kế từ cảm xúc đích rồi đi ngược", "Dynamics là thứ khó đoán nhất, phải chơi thử mới thấy"],
    exercise: "Chọn một cảm xúc (ví dụ: cô đơn, tham lam, hợp tác). Viết 3 cơ chế khác nhau có thể tạo ra cảm xúc đó và dự đoán hành vi người chơi.",
    quiz: [
      { q: "“Người chơi bắt đầu đi theo nhóm để tránh bị phục kích” thuộc lớp nào?", o: ["Mechanics", "Dynamics", "Aesthetics", "Không thuộc MDA"], a: 1, e: "Đó là hành vi nảy sinh từ luật, tức Dynamics." },
      { q: "Designer chỉnh trực tiếp được lớp nào?", o: ["Aesthetics", "Dynamics", "Mechanics", "Cả ba"], a: 2, e: "Chỉ luật và dữ liệu nằm trong tay designer; hai lớp kia là kết quả." }
    ]
  },
  {
    id: "l04", tier: 1, time: "30 phút",
    title: "Người chơi: động lực và trạng thái flow",
    summary: "Vì sao người ta chơi game: Bartle, thuyết tự quyết (SDT) và flow.",
    goals: ["Biết 4 kiểu người chơi Bartle và giới hạn của nó", "Hiểu 3 nhu cầu tâm lý của SDT", "Giải thích flow bằng độ khó và kỹ năng"],
    body: `
<h3>Bốn kiểu người chơi (Bartle)</h3>
<ul>
<li><b>Achiever</b>: thích thành tích, cấp độ, sưu tầm.</li>
<li><b>Explorer</b>: thích khám phá thế giới và bí mật của hệ thống.</li>
<li><b>Socializer</b>: thích tương tác với người khác.</li>
<li><b>Killer</b>: thích cạnh tranh, áp đảo người khác.</li>
</ul>
<p>Mô hình này ra đời cho game nhập vai trực tuyến dạng chữ, nên dùng như gợi ý chứ không phải chân lý. Một người có thể mang nhiều động lực cùng lúc.</p>
<h3>Thuyết tự quyết (SDT): ba nhu cầu</h3>
<ul>
<li><b>Năng lực (Competence)</b>: cảm thấy mình giỏi lên.</li>
<li><b>Tự chủ (Autonomy)</b>: cảm thấy mình được chọn.</li>
<li><b>Kết nối (Relatedness)</b>: cảm thấy gắn với người khác hoặc nhân vật.</li>
</ul>
<h3>Flow</h3>
<p>Flow là trạng thái đắm chìm khi thử thách vừa khớp với kỹ năng. Quá khó → lo âu. Quá dễ → chán. Game tốt tăng độ khó theo kỹ năng của người chơi, thường theo dạng sóng: căng – nghỉ – căng hơn.</p>
<div class="callout">Hãy hỏi với mỗi tính năng: nó nuôi nhu cầu nào trong ba nhu cầu SDT?</div>`,
    takeaways: ["Người chơi có nhiều động lực đan xen", "Năng lực – Tự chủ – Kết nối là ba nhu cầu gốc", "Flow = thử thách khớp kỹ năng, tăng dần theo sóng"],
    exercise: "Lấy một game bạn thích. Liệt kê 3 tính năng, ghi mỗi tính năng phục vụ nhu cầu SDT nào và kiểu người chơi nào.",
    quiz: [
      { q: "Người chơi bỏ game vì “quá dễ, chán” là đang ở ngoài flow theo hướng nào?", o: ["Thử thách quá cao", "Thử thách quá thấp", "Thiếu kết nối", "Thiếu câu chuyện"], a: 1, e: "Kỹ năng vượt xa thử thách dẫn tới chán." },
      { q: "Cho người chơi chọn nhiều cách giải một màn nuôi nhu cầu nào?", o: ["Năng lực", "Tự chủ", "Kết nối", "Không nhu cầu nào"], a: 1, e: "Có lựa chọn thật = cảm giác tự chủ." }
    ]
  },
  {
    id: "l05", tier: 1, time: "35 phút",
    title: "Prototype giấy và buổi playtest đầu tiên",
    summary: "Thử ý tưởng trong 1 giờ bằng giấy, bút, xúc xắc trước khi viết một dòng code.",
    goals: ["Làm được prototype giấy", "Tổ chức playtest không dẫn dắt", "Ghi chép và rút ra vấn đề"],
    body: `
<h3>Vì sao làm bằng giấy?</h3>
<p>Prototype giấy rẻ, nhanh, dễ sửa ngay trên bàn. Nó trả lời câu hỏi quan trọng nhất: <b>luật này có tạo ra lựa chọn thú vị không?</b> Ngay cả game hành động cũng có thể thử phần chiến thuật, kinh tế hoặc tiến trình bằng giấy.</p>
<h3>Quy trình 5 bước</h3>
<ol>
<li>Viết <b>một câu hỏi</b> prototype phải trả lời (ví dụ: “chọn giữa tấn công và phòng thủ có căng không?”).</li>
<li>Làm bản tối thiểu: thẻ bài, token, bảng giấy, xúc xắc.</li>
<li>Tự chơi một lượt, sửa luật rõ ràng.</li>
<li>Cho người khác chơi. <b>Không giải thích thêm</b> ngoài luật đã viết.</li>
<li>Ghi lại: chỗ họ dừng lại, hỏi, cười, chán, gian lận.</li>
</ol>
<h3>Quy tắc khi quan sát playtest</h3>
<ul>
<li>Xem hành động, đừng tin hết lời nói. Người chơi giỏi chỉ ra vấn đề, nhưng cách sửa là việc của bạn.</li>
<li>Không bào chữa cho thiết kế của mình.</li>
<li>Hỏi câu mở: “Lúc đó bạn đang nghĩ gì?” thay vì “Phần này vui đúng không?”.</li>
</ul>`,
    takeaways: ["Mỗi prototype trả lời một câu hỏi", "Quan sát hành vi hơn là nghe đánh giá", "Đừng giải thích, đừng bào chữa"],
    exercise: "Làm một game giấy 2 người chơi trong 60 phút dùng 20 lá bài và 1 xúc xắc. Cho 2 người chơi thử, ghi 5 quan sát và sửa luật một lần.",
    quiz: [
      { q: "Khi người chơi hỏi “giờ làm gì?”, bạn nên làm gì trong playtest?", o: ["Giải thích ngay", "Ghi lại, để họ tự tìm cách", "Dừng buổi thử", "Đổi luật ngay"], a: 1, e: "Chỗ người chơi bị kẹt là dữ liệu quý; giải thích sẽ che mất vấn đề." },
      { q: "Một prototype tốt nên bắt đầu bằng gì?", o: ["Đồ hoạ đẹp", "Một câu hỏi cụ thể cần trả lời", "Cốt truyện đầy đủ", "Bảng giá bán"], a: 1, e: "Câu hỏi giúp bạn biết làm tối thiểu thứ gì và khi nào dừng." }
    ]
  },
  {
    id: "l06", tier: 1, time: "30 phút",
    title: "Phân tích game như một designer",
    summary: "Chơi có chủ đích: tách lớp, ghi chú và viết bài phân tích (deconstruction).",
    goals: ["Chơi game với sổ ghi chú", "Tách game thành các hệ thống", "Viết một bài phân tích ngắn có luận điểm"],
    body: `
<h3>Chơi khác với phân tích</h3>
<p>Khi chơi, bạn cảm nhận. Khi phân tích, bạn hỏi <b>vì sao mình cảm thấy vậy</b> và <b>luật nào gây ra điều đó</b>. Hãy chơi lần đầu tự nhiên, sau đó chơi lại một đoạn và ghi chú.</p>
<h3>Khung phân tích nhanh</h3>
<ol>
<li><b>Fantasy</b>: game cho tôi “được làm ai”?</li>
<li><b>Core loop</b>: tôi lặp lại hành động gì?</li>
<li><b>Hệ thống</b>: chiến đấu, kinh tế, tiến trình, xã hội… cái nào nối với cái nào?</li>
<li><b>Độ khó & nhịp</b>: lúc nào căng, lúc nào nghỉ?</li>
<li><b>Onboarding</b>: game dạy tôi như thế nào?</li>
<li><b>Giữ chân</b>: vì sao tôi muốn quay lại ngày mai?</li>
</ol>
<h3>Viết có luận điểm</h3>
<p>Một bài phân tích tốt không kể lại game mà đưa ra <b>một nhận định</b> và chứng minh nó. Ví dụ: “Hệ thống hồi máu chậm khiến người chơi chủ động lùi lại, tạo nhịp chiến đấu có khoảng nghỉ.” Sau đó đề xuất: nếu đổi luật X thì điều gì xảy ra?</p>`,
    takeaways: ["Chơi lần hai để phân tích", "Tách game thành hệ thống và nối chúng lại", "Bài phân tích cần luận điểm và đề xuất"],
    exercise: "Viết một bài phân tích 500 chữ về một hệ thống duy nhất của một game (ví dụ: hệ thống hồi máu, hệ thống khoá cửa). Kết thúc bằng một đề xuất thay đổi và dự đoán hệ quả.",
    quiz: [
      { q: "Phần quan trọng nhất của bài phân tích game là gì?", o: ["Kể lại cốt truyện", "Liệt kê tính năng", "Một luận điểm có chứng minh", "Chấm điểm game"], a: 2, e: "Phân tích là giải thích nguyên nhân, không phải tóm tắt." },
      { q: "Câu “game cho tôi được làm ai?” hỏi về điều gì?", o: ["Core loop", "Fantasy", "Kinh tế", "Onboarding"], a: 1, e: "Fantasy là vai trò, trải nghiệm mà game hứa hẹn." }
    ]
  },

  // ───────────── TẦNG 2 ─────────────
  {
    id: "l07", tier: 2, time: "35 phút",
    title: "Cơ chế, hệ thống và vòng phản hồi",
    summary: "Cách các cơ chế kết nối thành hệ thống, và hai loại vòng phản hồi.",
    goals: ["Phân biệt cơ chế và hệ thống", "Nhận diện vòng phản hồi dương và âm", "Biết khi nào dùng loại nào"],
    body: `
<h3>Từ cơ chế đến hệ thống</h3>
<p><b>Cơ chế</b> là một luật đơn lẻ (nhảy, mua, bắn). <b>Hệ thống</b> là nhiều cơ chế cùng tác động lên tài nguyên chung và ảnh hưởng lẫn nhau. Hệ thống tốt tạo ra <b>tình huống nảy sinh</b> mà designer không phải viết sẵn.</p>
<h3>Vòng phản hồi dương (positive feedback)</h3>
<p>Người đang thắng càng dễ thắng hơn. Ví dụ: hạ quái → lên cấp → hạ quái nhanh hơn. Tác dụng: kết thúc trận nhanh, cảm giác mạnh lên. Rủi ro: người dẫn trước bỏ xa, người thua bỏ cuộc.</p>
<h3>Vòng phản hồi âm (negative feedback)</h3>
<p>Kéo trạng thái về cân bằng. Ví dụ: người đứng cuối trong game đua xe nhận vật phẩm mạnh hơn. Tác dụng: giữ trận căng đến cuối. Rủi ro: người giỏi thấy bị phạt.</p>
<h3>Phối hợp hai vòng</h3>
<ul>
<li>Đầu trận: phản hồi dương nhẹ để có tiến triển.</li>
<li>Giữa trận: phản hồi âm để giữ cơ hội lật kèo.</li>
<li>Cuối trận: phản hồi dương để chốt kết quả rõ ràng.</li>
</ul>
<div class="callout">Hãy vẽ sơ đồ hệ thống: hộp = tài nguyên, mũi tên = cơ chế làm tăng/giảm. Dấu (+) và (−) cho thấy vòng nào đang tự khuếch đại.</div>`,
    takeaways: ["Hệ thống = nhiều cơ chế chung tài nguyên", "Phản hồi dương khuếch đại, phản hồi âm cân bằng", "Kết hợp có chủ đích theo giai đoạn trận"],
    exercise: "Vẽ sơ đồ tài nguyên của một game chiến thuật hoặc MOBA. Đánh dấu ít nhất một vòng phản hồi dương và một vòng âm, rồi đề xuất cách giảm hiệu ứng “thua sớm là thua luôn”.",
    quiz: [
      { q: "“Đội dẫn điểm có tiền thưởng hạ mạng giảm đi” là ví dụ của?", o: ["Phản hồi dương", "Phản hồi âm", "Core loop", "Gacha"], a: 1, e: "Cơ chế này kéo trận đấu về thế cân bằng." },
      { q: "Rủi ro chính của phản hồi dương quá mạnh là gì?", o: ["Trận đấu kéo dài vô tận", "Người dẫn trước bỏ xa, người thua bỏ cuộc", "Người chơi không lên cấp", "Không có rủi ro"], a: 1, e: "Hiệu ứng “quả cầu tuyết” làm trận đấu được định đoạt quá sớm." }
    ]
  },
  {
    id: "l08", tier: 2, time: "30 phút",
    title: "Độ khó, đường cong học và nhịp độ",
    summary: "Dạy người chơi bằng thiết kế và điều phối nhịp căng – nghỉ.",
    goals: ["Áp dụng quy trình giới thiệu – thử – kết hợp – thử thách", "Thiết kế đường cong độ khó dạng sóng", "Biết các cách điều chỉnh độ khó"],
    body: `
<h3>Bốn bước dạy một kỹ năng</h3>
<ol>
<li><b>Giới thiệu</b> trong môi trường an toàn (không thể chết).</li>
<li><b>Luyện</b> với rủi ro thấp.</li>
<li><b>Kết hợp</b> với kỹ năng cũ.</li>
<li><b>Thử thách</b>: bài kiểm tra cuối, thường là boss hoặc màn khó.</li>
</ol>
<h3>Đường cong dạng sóng</h3>
<p>Độ khó tăng dần nhưng không đều. Sau mỗi đỉnh khó nên có một đoạn nghỉ để người chơi tận hưởng sức mạnh mới. Đỉnh sau cao hơn đỉnh trước một chút.</p>
<h3>Các núm điều chỉnh độ khó</h3>
<ul>
<li><b>Số</b>: máu, sát thương, số lượng quái.</li>
<li><b>Thời gian</b>: cửa sổ phản ứng, đồng hồ đếm ngược.</li>
<li><b>Thông tin</b>: báo trước đòn đánh rõ hay mờ.</li>
<li><b>Không gian</b>: nhiều chỗ nấp hay trống trải.</li>
<li><b>Tự chọn</b>: chế độ dễ, công cụ hỗ trợ, độ khó động (dynamic difficulty).</li>
</ul>
<p>Cái chết công bằng là khi người chơi hiểu <b>vì sao mình chết</b> và <b>biết lần sau làm gì</b>.</p>`,
    takeaways: ["Dạy theo 4 bước: giới thiệu – luyện – kết hợp – thử thách", "Độ khó theo sóng, có khoảng nghỉ", "Cái chết công bằng cho người chơi bài học rõ ràng"],
    exercise: "Thiết kế 4 phòng liên tiếp để dạy một cơ chế mới (ví dụ: lướt qua bẫy). Mô tả mỗi phòng thuộc bước nào và người chơi học được gì.",
    quiz: [
      { q: "Bước nào nên đặt cơ chế mới trong môi trường không thể chết?", o: ["Giới thiệu", "Kết hợp", "Thử thách", "Boss"], a: 0, e: "Giới thiệu an toàn cho phép người chơi thử mà không sợ bị phạt." },
      { q: "Vì sao cần khoảng nghỉ sau đỉnh độ khó?", o: ["Để tiết kiệm nội dung", "Để người chơi tận hưởng sức mạnh mới và hồi lại", "Để game dài hơn", "Không cần thiết"], a: 1, e: "Nhịp căng – nghỉ giữ người chơi trong flow lâu hơn." }
    ]
  },
  {
    id: "l09", tier: 2, time: "35 phút",
    title: "Viết tài liệu thiết kế: one-pager, GDD và spec",
    summary: "Tài liệu là sản phẩm chính của designer. Viết ngắn, rõ, có thể kiểm tra.",
    goals: ["Biết các loại tài liệu và lúc dùng", "Viết spec tính năng đủ để lập trình", "Tránh tài liệu dài mà không ai đọc"],
    body: `
<h3>Các loại tài liệu</h3>
<ul>
<li><b>One-pager / pitch</b>: một trang bán ý tưởng: fantasy, core loop, điểm khác biệt, đối tượng.</li>
<li><b>GDD tổng</b>: bản đồ toàn game, liên kết tới các tài liệu con. Nên là wiki sống, không phải file 200 trang.</li>
<li><b>Spec tính năng</b>: mô tả chi tiết một hệ thống để làm được.</li>
<li><b>Bảng dữ liệu</b>: số liệu tách khỏi văn bản để chỉnh nhanh.</li>
</ul>
<h3>Khung một spec tính năng</h3>
<ol>
<li><b>Mục đích</b>: tính năng này phục vụ cảm xúc / mục tiêu nào?</li>
<li><b>Trải nghiệm người chơi</b>: mô tả từng bước từ góc nhìn người chơi.</li>
<li><b>Luật chi tiết</b>: điều kiện, trạng thái, công thức, trường hợp biên.</li>
<li><b>Giao diện & phản hồi</b>: người chơi thấy/nghe gì.</li>
<li><b>Dữ liệu</b>: các tham số chỉnh được và giá trị khởi đầu.</li>
<li><b>Ngoài phạm vi</b>: thứ <i>không</i> làm ở phiên bản này.</li>
<li><b>Câu hỏi mở</b> và tiêu chí hoàn thành.</li>
</ol>
<div class="callout">Thử nghiệm: đưa spec cho một lập trình viên. Nếu họ phải hỏi bạn quá 3 câu cơ bản, spec chưa đủ rõ.</div>`,
    takeaways: ["Tài liệu ngắn, có cấu trúc và cập nhật liên tục", "Spec phải có trường hợp biên và phần ngoài phạm vi", "Số liệu để trong bảng riêng"],
    exercise: "Viết spec 1–2 trang cho tính năng “rương báu có khoá” trong một game phiêu lưu: cách mở, phần thưởng, phản hồi, trường hợp biên (túi đầy, mất kết nối…).",
    quiz: [
      { q: "Phần “Ngoài phạm vi” trong spec dùng để làm gì?", o: ["Ghi ý tưởng tương lai cho vui", "Chốt rõ thứ không làm để tránh phình phạm vi", "Ghi lỗi", "Không cần thiết"], a: 1, e: "Giúp cả đội thống nhất giới hạn của phiên bản hiện tại." },
      { q: "GDD hiện đại nên có dạng nào?", o: ["Một file Word 200 trang", "Wiki sống liên kết các tài liệu con", "Chỉ có trong đầu designer", "Một video"], a: 1, e: "Tài liệu dài một khối nhanh lỗi thời và ít người đọc." }
    ]
  },
  {
    id: "l10", tier: 2, time: "40 phút",
    title: "Cân bằng cơ bản bằng bảng tính",
    summary: "Đường cong giá trị, so sánh vật phẩm và các phép cân bằng đơn giản.",
    goals: ["Dùng bảng tính để so sánh các lựa chọn", "Hiểu cost curve và sức mạnh trên chi phí", "Phân biệt cân bằng đối xứng và bất đối xứng"],
    body: `
<h3>Cân bằng là gì?</h3>
<p>Cân bằng không có nghĩa mọi thứ bằng nhau. Nó có nghĩa <b>mọi lựa chọn đều có lúc đáng chọn</b>. Nếu một vũ khí luôn tốt nhất, các vũ khí còn lại chỉ là nội dung thừa.</p>
<h3>Đường cong chi phí (cost curve)</h3>
<p>Gán cho mỗi thuộc tính một giá trị (ví dụ: 1 sát thương = 1 điểm, 1 máu = 0.5 điểm, hiệu ứng làm choáng = 3 điểm). Tổng giá trị nên tương ứng với chi phí. Vật phẩm nằm cao hơn đường cong là quá mạnh.</p>
<table>
<tr><th>Vật phẩm</th><th>Giá</th><th>Sát thương</th><th>Máu</th><th>Giá trị</th><th>Chênh</th></tr>
<tr><td>Kiếm gỗ</td><td>2</td><td>2</td><td>0</td><td>2</td><td>0</td></tr>
<tr><td>Khiên sắt</td><td>3</td><td>0</td><td>6</td><td>3</td><td>0</td></tr>
<tr><td>Rìu lửa</td><td>3</td><td>4</td><td>0</td><td>4</td><td class="warn">+1</td></tr>
</table>
<h3>Đối xứng và bất đối xứng</h3>
<ul>
<li><b>Đối xứng</b>: hai bên có cùng công cụ (cờ vua). Dễ cân bằng, ít đa dạng.</li>
<li><b>Bất đối xứng</b>: phe khác nhau (game chiến thuật nhiều chủng tộc). Cân bằng bằng <b>kéo – búa – bao</b> và chơi thử nhiều.</li>
</ul>
<h3>Đo cụ thể</h3>
<p>Dùng chỉ số dễ so sánh: <b>DPS</b> (sát thương mỗi giây), <b>TTK</b> (thời gian hạ gục), <b>hiệu quả trên chi phí</b>. Một con số đơn giản giúp bàn luận khách quan hơn “cảm thấy hơi mạnh”.</p>`,
    takeaways: ["Cân bằng = mọi lựa chọn đều có lúc đáng chọn", "Cost curve giúp phát hiện vật phẩm lệch", "Dùng DPS, TTK để nói chuyện bằng số"],
    exercise: "Tạo bảng tính 8 vũ khí với sát thương, tốc độ, tầm đánh, giá. Tính DPS và giá trị trên chi phí. Chỉnh lại để không có vũ khí nào vượt trội ở mọi tình huống.",
    quiz: [
      { q: "Một vật phẩm nằm phía trên cost curve có nghĩa là?", o: ["Quá yếu so với giá", "Quá mạnh so với giá", "Cân bằng hoàn hảo", "Không có ý nghĩa"], a: 1, e: "Nó cho nhiều giá trị hơn mức chi phí cho phép." },
      { q: "TTK là viết tắt của?", o: ["Total Team Kills", "Time To Kill", "Tank Toughness Key", "Turn Timer Knob"], a: 1, e: "Thời gian cần để hạ gục mục tiêu, chỉ số quan trọng trong game bắn súng và hành động." }
    ]
  },
  {
    id: "l11", tier: 2, time: "40 phút",
    title: "Level design căn bản",
    summary: "Dẫn đường, nhịp độ không gian và quy trình blockout.",
    goals: ["Hiểu quy trình từ giấy đến blockout", "Dùng ánh sáng, hình khối để dẫn đường", "Thiết kế nhịp độ trong một màn"],
    body: `
<h3>Quy trình làm màn chơi</h3>
<ol>
<li><b>Mục tiêu màn</b>: dạy gì, kiểm tra gì, kể gì.</li>
<li><b>Sơ đồ giấy</b>: các khu vực, đường đi chính, đường phụ.</li>
<li><b>Blockout</b>: dựng khối xám trong engine, đúng tỷ lệ nhân vật.</li>
<li><b>Chơi thử</b> và chỉnh luồng di chuyển.</li>
<li><b>Bàn giao art</b> khi luồng chơi đã ổn.</li>
</ol>
<h3>Dẫn đường không cần mũi tên</h3>
<ul>
<li><b>Ánh sáng</b>: mắt người bị thu hút về nơi sáng.</li>
<li><b>Điểm mốc (landmark)</b>: tháp, cây lớn nhìn thấy từ xa.</li>
<li><b>Đường dẫn</b>: hàng rào, dây điện, vết máu, đường mòn.</li>
<li><b>Màu sắc nhất quán</b>: màu cho vật có thể leo/phá.</li>
<li><b>Cổng & khung</b>: cửa, vòm đóng khung mục tiêu.</li>
</ul>
<h3>Nhịp độ trong một màn</h3>
<p>Xen kẽ: khám phá → chiến đấu → câu đố → phần thưởng → nghỉ. Không gian hẹp tạo căng thẳng, không gian mở cho cảm giác giải phóng. Đặt <b>tầm nhìn trước</b> (cho người chơi thấy mục tiêu từ xa) để tạo động lực tiến tới.</p>`,
    takeaways: ["Blockout xám trước, art sau", "Dẫn đường bằng ánh sáng, mốc, màu và đường nét", "Không gian hẹp – mở tạo nhịp cảm xúc"],
    exercise: "Vẽ sơ đồ một màn 10 phút gồm 5 khu vực. Với mỗi khu, ghi mục đích, cách dẫn đường và cảm xúc mong muốn. Nếu dùng engine, hãy dựng blockout.",
    quiz: [
      { q: "Vì sao nên blockout trước khi làm art?", o: ["Để tiết kiệm điện", "Để chỉnh luồng chơi khi thay đổi còn rẻ", "Vì art không quan trọng", "Bắt buộc của engine"], a: 1, e: "Sửa khối xám rẻ hơn nhiều so với sửa môi trường đã hoàn thiện." },
      { q: "Một ngọn tháp nhìn thấy từ mọi nơi trong bản đồ là?", o: ["Bẫy", "Landmark", "Checkpoint", "Choke point"], a: 1, e: "Landmark giúp người chơi định hướng." }
    ]
  },
  {
    id: "l12", tier: 2, time: "35 phút",
    title: "UX trong game: onboarding và tính dễ đọc",
    summary: "Người chơi phải hiểu được chuyện gì đang xảy ra trước khi thấy vui.",
    goals: ["Thiết kế trải nghiệm lần đầu (FTUE)", "Nâng tính dễ đọc của thông tin", "Nắm nguyên tắc tiếp cận (accessibility) cơ bản"],
    body: `
<h3>Trải nghiệm lần đầu (FTUE)</h3>
<ul>
<li>Cho người chơi <b>làm</b> trước, giải thích sau.</li>
<li>Dạy một thứ mỗi lần, đúng lúc cần.</li>
<li>Rút ngắn thời gian tới “khoảnh khắc vui đầu tiên”.</li>
<li>Không chặn bằng tường chữ; dùng ngữ cảnh, biểu tượng, ví dụ.</li>
</ul>
<h3>Tính dễ đọc (readability)</h3>
<p>Người chơi phải phân biệt được trong một nháy mắt: đâu là kẻ thù, đâu là vật nguy hiểm, đâu là vật có thể tương tác. Dùng <b>hình khối</b> (silhouette), <b>màu</b>, <b>chuyển động</b> và <b>âm thanh</b> nhất quán.</p>
<h3>Thứ bậc thông tin trên HUD</h3>
<p>Thông tin quan trọng nhất (máu, đạn) phải nằm gần tầm mắt và dễ nhận. Thông tin phụ thu nhỏ hoặc chỉ hiện khi cần.</p>
<h3>Tiếp cận cho nhiều người hơn</h3>
<ul>
<li>Không truyền thông tin chỉ bằng màu (người mù màu).</li>
<li>Phụ đề có kích thước chỉnh được.</li>
<li>Cho phép đổi phím, giảm rung màn hình, giảm nháy sáng.</li>
</ul>`,
    takeaways: ["Làm trước, giải thích sau", "Dễ đọc = phân biệt được trong một nháy mắt", "Thông tin không chỉ dựa vào màu"],
    exercise: "Ghi lại 10 phút đầu của một game. Liệt kê mỗi lần game dạy điều gì và bằng cách nào. Đề xuất 3 chỗ có thể dạy ít chữ hơn.",
    quiz: [
      { q: "Nguyên tắc tốt cho onboarding là?", o: ["Hiện toàn bộ hướng dẫn ở đầu game", "Cho làm trước, giải thích đúng lúc", "Không dạy gì cả", "Bắt đọc sách hướng dẫn"], a: 1, e: "Học qua hành động nhớ lâu hơn đọc chữ." },
      { q: "Vì sao không nên chỉ dùng màu đỏ/xanh để báo phe?", o: ["Vì xấu", "Vì người mù màu không phân biệt được", "Vì tốn bộ nhớ", "Vì engine không hỗ trợ"], a: 1, e: "Cần thêm hình dạng, biểu tượng hoặc ký hiệu." }
    ]
  },

  // ───────────── TẦNG 3 ─────────────
  {
    id: "l13", tier: 3, time: "45 phút",
    title: "Kinh tế game: nguồn, hố và tiền tệ",
    summary: "Mô hình hoá dòng tài nguyên để tránh lạm phát và giữ phần thưởng có giá trị.",
    goals: ["Vẽ sơ đồ nguồn (source) và hố (sink)", "Nhận diện lạm phát trong game", "Thiết kế hệ thống nhiều tiền tệ hợp lý"],
    body: `
<h3>Nguồn và hố</h3>
<p><b>Nguồn (source)</b> tạo tài nguyên: rơi đồ, nhiệm vụ, phần thưởng đăng nhập. <b>Hố (sink)</b> tiêu tài nguyên: mua đồ, sửa đồ, phí nâng cấp, thuế giao dịch. Nếu nguồn lớn hơn hố lâu dài → <b>lạm phát</b>: tiền mất giá, phần thưởng không còn ý nghĩa.</p>
<h3>Mô hình dòng chảy</h3>
<ul>
<li>Ước tính lượng vào mỗi giờ chơi cho từng nguồn.</li>
<li>Ước tính lượng ra mỗi giờ cho từng hố.</li>
<li>Xem số dư theo thời gian của người chơi mới, trung bình và chơi nhiều.</li>
</ul>
<h3>Nhiều loại tiền tệ</h3>
<p>Tách tiền tệ để kiểm soát từng vòng: tiền thường (vòng chính), tiền hiếm (tiến trình dài), tiền sự kiện (giới hạn thời gian), tiền cao cấp (mua bằng tiền thật). Mỗi loại cần <b>lý do tồn tại</b> rõ ràng; quá nhiều loại làm người chơi rối.</p>
<h3>Kinh tế có giao dịch giữa người chơi</h3>
<p>Khi người chơi được buôn bán với nhau, giá cả do họ quyết định. Cần thêm hố (thuế, phí đăng bán), giới hạn rơi đồ và theo dõi dữ liệu liên tục để chống bot và lạm phát.</p>`,
    takeaways: ["Nguồn > hố lâu dài = lạm phát", "Mô hình theo giờ chơi và theo kiểu người chơi", "Mỗi loại tiền tệ phải có lý do tồn tại"],
    exercise: "Lập bảng tính kinh tế 30 ngày cho một game nông trại: 4 nguồn, 4 hố, 3 kiểu người chơi. Tìm ngày mà tiền bắt đầu mất giá và thêm một hố để sửa.",
    quiz: [
      { q: "Phí sửa trang bị thuộc loại nào?", o: ["Nguồn", "Hố", "Tiền tệ", "Phản hồi dương"], a: 1, e: "Nó lấy tài nguyên ra khỏi nền kinh tế." },
      { q: "Dấu hiệu lạm phát trong game là gì?", o: ["Người chơi luôn thiếu tiền", "Người chơi có quá nhiều tiền mà không có gì đáng mua", "Giá vật phẩm giảm dần", "Có nhiều loại tiền"], a: 1, e: "Khi nguồn vượt hố, tiền mất ý nghĩa." }
    ]
  },
  {
    id: "l14", tier: 3, time: "40 phút",
    title: "Xác suất, ngẫu nhiên và cảm nhận công bằng",
    summary: "Dùng ngẫu nhiên để tạo bất ngờ mà không khiến người chơi thấy bị lừa.",
    goals: ["Phân biệt ngẫu nhiên đầu vào và đầu ra", "Tính kỳ vọng và xác suất cơ bản", "Dùng pity, bag random để kiểm soát chuỗi xui"],
    body: `
<h3>Ngẫu nhiên đầu vào và đầu ra</h3>
<p class="muted small">Hai thuật ngữ này được nhà thiết kế Geoff Engelstein phổ biến, và nay được dùng rộng rãi trong giới thiết kế game.</p>
<ul>
<li><b>Đầu vào (input randomness)</b>: ngẫu nhiên <i>trước</i> khi người chơi quyết định (bài rút được, bản đồ sinh ngẫu nhiên). Người chơi phải thích nghi → tạo kỹ năng.</li>
<li><b>Đầu ra (output randomness)</b>: ngẫu nhiên <i>sau</i> quyết định (đánh trượt 30%). Tạo hồi hộp nhưng dễ gây cảm giác bất công.</li>
</ul>
<h3>Toán cần biết</h3>
<ul>
<li><b>Kỳ vọng</b>: giá trị trung bình = Σ(xác suất × giá trị).</li>
<li><b>Xác suất ít nhất một lần</b> sau n lần thử: 1 − (1 − p)<sup>n</sup>. Với p = 1%, cần khoảng 69 lần để có 50% cơ hội.</li>
</ul>
<h3>Người chơi cảm nhận xác suất sai</h3>
<p>Tỉ lệ trúng 90% vẫn trượt 1 lần trong 10, và người chơi nhớ rất rõ lần trượt đó. Nhiều game hiển thị một con số nhưng âm thầm điều chỉnh để <b>cảm giác</b> khớp với kỳ vọng.</p>
<h3>Công cụ kiểm soát</h3>
<ul>
<li><b>Pity</b>: đảm bảo phần thưởng sau N lần không trúng.</li>
<li><b>Tăng dần (pseudo-random)</b>: tỉ lệ tăng sau mỗi lần trượt, reset khi trúng.</li>
<li><b>Túi xáo (bag random)</b>: bỏ tất cả kết quả vào túi, rút đến hết mới xáo lại, như bộ bài.</li>
</ul>`,
    takeaways: ["Ngẫu nhiên đầu vào tạo thích nghi, đầu ra tạo hồi hộp", "1 − (1 − p)^n là công thức phải thuộc", "Pity và bag random chống chuỗi xui"],
    exercise: "Thiết kế bảng rơi đồ cho một boss với 4 cấp độ hiếm. Tính số lần trung bình để có món hiếm nhất, rồi thêm cơ chế pity và tính lại.",
    quiz: [
      { q: "Rút bài đầu lượt rồi quyết định đánh lá nào là ngẫu nhiên gì?", o: ["Đầu vào", "Đầu ra", "Không phải ngẫu nhiên", "Pity"], a: 0, e: "Ngẫu nhiên xảy ra trước quyết định của người chơi." },
      { q: "Với tỉ lệ rơi 10%, xác suất có ít nhất một lần trong 10 lần thử xấp xỉ?", o: ["100%", "65%", "10%", "50%"], a: 1, e: "1 − 0.9^10 ≈ 0.65." }
    ]
  },
  {
    id: "l15", tier: 3, time: "40 phút",
    title: "Game feel: cảm giác tay và độ 'đã'",
    summary: "Hit-stop, rung màn hình, buffer input: vì sao cùng một luật mà game này sướng hơn game kia.",
    goals: ["Hiểu ba thành phần của game feel", "Nắm các kỹ thuật “juice” phổ biến", "Biết điều chỉnh độ phản hồi của điều khiển"],
    body: `
<h3>Ba thành phần</h3>
<ol>
<li><b>Điều khiển thời gian thực</b>: input được phản hồi ngay lập tức.</li>
<li><b>Mô phỏng không gian</b>: vật lý, gia tốc, quán tính.</li>
<li><b>Đánh bóng (polish)</b>: hiệu ứng tăng cảm giác mà không đổi luật.</li>
</ol>
<h3>Kỹ thuật hay dùng</h3>
<ul>
<li><b>Hit-stop</b>: dừng hình vài khung khi trúng đòn, khiến cú đánh có trọng lượng.</li>
<li><b>Rung màn hình</b> nhẹ, ngắn, theo hướng va chạm.</li>
<li><b>Anticipation – Action – Recovery</b>: chuẩn bị, ra đòn, thu đòn. Chuẩn bị dài = đòn nặng.</li>
<li><b>Hạt, âm thanh, rung tay cầm</b> đồng bộ với khoảnh khắc va chạm.</li>
</ul>
<h3>Khoan dung với người chơi</h3>
<ul>
<li><b>Coyote time</b>: vẫn cho nhảy vài khung sau khi rời mép.</li>
<li><b>Input buffer</b>: ghi nhận nút bấm sớm và thực hiện khi có thể.</li>
<li><b>Hitbox rộng hơn hình</b> khi người chơi tấn công, hẹp hơn khi người chơi bị đánh.</li>
</ul>
<div class="callout">Cùng một con số sát thương, thêm 3 khung hit-stop + âm thanh trầm có thể khiến vũ khí “cảm thấy” mạnh gấp đôi.</div>`,
    takeaways: ["Feel = điều khiển + mô phỏng + đánh bóng", "Hit-stop và anticipation tạo trọng lượng", "Khoan dung ngầm giúp người chơi thấy mình giỏi"],
    exercise: "Trong một engine bất kỳ, làm nhân vật chạy nhảy cơ bản. Thêm lần lượt: gia tốc, coyote time, input buffer, rung màn hình. Ghi cảm nhận sau mỗi bước.",
    quiz: [
      { q: "Coyote time giải quyết vấn đề gì?", o: ["Nhảy quá cao", "Người chơi bấm nhảy hơi trễ sau khi rời mép", "Quái quá mạnh", "Đồ hoạ giật"], a: 1, e: "Nó tha thứ cho thời điểm bấm hơi trễ, khiến điều khiển cảm thấy công bằng." },
      { q: "Hit-stop là gì?", o: ["Tạm dừng game", "Dừng hình vài khung khi đòn trúng", "Khoá nút tấn công", "Màn hình thua"], a: 1, e: "Một kỹ thuật làm va chạm có cảm giác nặng." }
    ]
  },
  {
    id: "l16", tier: 3, time: "40 phút",
    title: "Narrative design: kể chuyện bằng gameplay",
    summary: "Câu chuyện trong game không chỉ là thoại: môi trường, lựa chọn và luật chơi đều kể chuyện.",
    goals: ["Phân biệt narrative designer và writer", "Hiểu sự lệch pha giữa luật và câu chuyện", "Dùng nhiều kênh kể chuyện"],
    body: `
<h3>Narrative designer khác writer</h3>
<p><b>Writer</b> viết lời thoại, văn bản. <b>Narrative designer</b> quyết định câu chuyện <b>được truyền tải thế nào</b> qua hệ thống: khi nào có cắt cảnh, nhiệm vụ cấu trúc ra sao, lựa chọn ảnh hưởng gì.</p>
<h3>Lệch pha ludonarrative</h3>
<p>Khi luật chơi nói một điều mà câu chuyện nói điều khác. Ví dụ: nhân vật được kể là hiền lành nhưng gameplay thưởng cho việc giết hàng trăm người. Thiết kế tốt khiến <b>hành động của người chơi chính là câu chuyện</b>.</p>
<h3>Các kênh kể chuyện</h3>
<ul>
<li><b>Môi trường</b>: căn phòng bừa bộn, vết cháy, bức thư trên bàn.</li>
<li><b>Thoại hệ thống</b>: nhân vật bình luận theo hành động của người chơi.</li>
<li><b>Lựa chọn</b>: phân nhánh, danh tiếng, hệ quả trì hoãn.</li>
<li><b>Cơ chế</b>: luật chơi tự mang ý nghĩa (ví dụ: tài nguyên cạn dần thể hiện sự tuyệt vọng).</li>
</ul>
<h3>Phân nhánh hợp lý</h3>
<p>Phân nhánh tốn nội dung theo cấp số nhân. Dùng mô hình <b>thắt nút</b> (các nhánh hội tụ lại), <b>biến trạng thái</b> (ghi nhớ lựa chọn, đổi chi tiết nhỏ) để tạo cảm giác hệ quả mà không phải làm gấp đôi nội dung.</p>`,
    takeaways: ["Narrative design = cách câu chuyện chảy qua hệ thống", "Tránh luật chơi mâu thuẫn với câu chuyện", "Phân nhánh thắt nút + biến trạng thái tiết kiệm nội dung"],
    exercise: "Viết một căn phòng kể chuyện không có thoại: liệt kê 6 đồ vật và vị trí của chúng sao cho người chơi tự suy ra chuyện gì đã xảy ra.",
    quiz: [
      { q: "Ai quyết định khi nào xuất hiện cắt cảnh và cấu trúc nhiệm vụ?", o: ["Writer", "Narrative designer", "Lập trình viên âm thanh", "QA"], a: 1, e: "Narrative designer lo cách câu chuyện được truyền qua hệ thống." },
      { q: "Mô hình phân nhánh “thắt nút” giúp gì?", o: ["Tăng gấp đôi nội dung", "Các nhánh hội tụ lại, kiểm soát khối lượng nội dung", "Bỏ lựa chọn", "Chỉ có một kết thúc"], a: 1, e: "Nó cho cảm giác lựa chọn mà không bùng nổ chi phí." }
    ]
  },
  {
    id: "l17", tier: 3, time: "40 phút",
    title: "Playtest có phương pháp và đọc dữ liệu",
    summary: "Từ quan sát cảm tính đến số liệu: phễu, tỉ lệ giữ chân, A/B test.",
    goals: ["Thiết kế buổi playtest có mục tiêu đo", "Hiểu các chỉ số cơ bản", "Kết hợp dữ liệu định lượng với định tính"],
    body: `
<h3>Hai loại dữ liệu</h3>
<ul>
<li><b>Định tính</b>: quan sát, phỏng vấn, ghi âm suy nghĩ to (think-aloud). Cho biết <i>vì sao</i>.</li>
<li><b>Định lượng</b>: số liệu từ game (telemetry). Cho biết <i>bao nhiêu, ở đâu</i>.</li>
</ul>
<h3>Chỉ số cơ bản</h3>
<ul>
<li><b>Phễu (funnel)</b>: bao nhiêu % người chơi qua mỗi bước hướng dẫn / màn chơi.</li>
<li><b>Giữ chân D1, D7, D30</b>: % người chơi quay lại sau 1, 7, 30 ngày.</li>
<li><b>Thời lượng phiên</b> và số phiên mỗi ngày.</li>
<li><b>Bản đồ nhiệt (heatmap)</b>: nơi người chơi chết, kẹt, bỏ game.</li>
</ul>
<h3>A/B test</h3>
<p>Chia người chơi thành hai nhóm, đổi một biến duy nhất, so sánh chỉ số. Cần đủ mẫu và chạy đủ lâu. Đừng thay đổi nhiều thứ cùng lúc.</p>
<div class="callout">Số liệu cho biết người chơi bỏ ở màn 3. Chỉ quan sát mới cho biết họ bỏ vì <b>không thấy cánh cửa</b>, không phải vì màn khó.</div>`,
    takeaways: ["Định lượng cho biết ở đâu, định tính cho biết vì sao", "Phễu và D1/D7/D30 là chỉ số nền", "A/B test chỉ đổi một biến"],
    exercise: "Lập kế hoạch playtest cho 20 phút đầu của một game: 3 câu hỏi nghiên cứu, 5 sự kiện cần ghi telemetry, 5 câu hỏi phỏng vấn sau buổi chơi.",
    quiz: [
      { q: "D7 retention là?", o: ["Số người chơi trong 7 ngày đầu", "% người chơi quay lại vào ngày thứ 7", "Doanh thu tuần đầu", "Thời gian chơi 7 giờ"], a: 1, e: "Chỉ số giữ chân sau một tuần." },
      { q: "Nguyên tắc quan trọng nhất của A/B test là?", o: ["Đổi càng nhiều càng tốt", "Chỉ đổi một biến mỗi lần", "Không cần nhóm đối chứng", "Chạy 1 giờ là đủ"], a: 1, e: "Đổi một biến để biết chính xác nguyên nhân." }
    ]
  },
  {
    id: "l18", tier: 3, time: "35 phút",
    title: "Phạm vi, sản xuất và làm việc nhóm",
    summary: "Thiết kế phải sống được trong thời gian, ngân sách và năng lực của đội.",
    goals: ["Ước lượng và cắt phạm vi", "Hiểu các mốc sản xuất", "Nhận và cho góp ý hiệu quả"],
    body: `
<h3>Các mốc sản xuất phổ biến</h3>
<ul>
<li><b>Concept</b>: ý tưởng, pitch, nghiên cứu.</li>
<li><b>Prototype</b>: chứng minh vòng chơi cốt lõi vui.</li>
<li><b>Vertical slice</b>: một lát cắt hoàn chỉnh chất lượng cuối cùng.</li>
<li><b>Production</b>: sản xuất nội dung hàng loạt.</li>
<li><b>Alpha / Beta</b>: đủ tính năng / đủ nội dung, tập trung sửa lỗi và cân bằng.</li>
<li><b>Launch & Live</b>: phát hành và vận hành.</li>
</ul>
<h3>Cắt phạm vi</h3>
<p>Xếp tính năng theo <b>giá trị cho trải nghiệm</b> và <b>chi phí</b>. Giữ những thứ phục vụ trực tiếp design pillar. Một tính năng hoàn thiện tốt hơn ba tính năng làm dở.</p>
<h3>Góp ý và nhận góp ý</h3>
<ul>
<li>Nói về <b>trải nghiệm</b>, không nói về con người.</li>
<li>Tách “vấn đề” khỏi “giải pháp”: người góp ý thường đúng về vấn đề, chưa chắc đúng về cách sửa.</li>
<li>Khi bị phản biện, hỏi thêm để hiểu thay vì bảo vệ.</li>
</ul>`,
    takeaways: ["Vertical slice chứng minh chất lượng cuối", "Cắt theo giá trị / chi phí và design pillar", "Góp ý về trải nghiệm, không về con người"],
    exercise: "Lấy một ý tưởng game của bạn. Liệt kê 15 tính năng, chấm giá trị (1–5) và chi phí (1–5). Chọn bản tối thiểu có thể ra mắt trong 3 tháng với 3 người.",
    quiz: [
      { q: "Vertical slice nhằm mục đích gì?", o: ["Làm toàn bộ game ở chất lượng thấp", "Một đoạn ngắn ở chất lượng cuối để chứng minh tầm nhìn", "Kiểm tra máy chủ", "Bản demo marketing không chơi được"], a: 1, e: "Nó cho thấy game cuối cùng sẽ trông và cảm thấy thế nào." },
      { q: "Khi người chơi thử đề xuất một cách sửa, bạn nên?", o: ["Làm theo ngay", "Bỏ qua", "Ghi nhận vấn đề họ gặp, tự cân nhắc giải pháp", "Tranh luận"], a: 2, e: "Vấn đề họ thấy là thật; giải pháp là trách nhiệm của designer." }
    ]
  },

  // ───────────── TẦNG 4 ─────────────
  {
    id: "l19", tier: 4, time: "35 phút",
    title: "Design pillar và tầm nhìn sáng tạo",
    summary: "Ba đến năm nguyên tắc giúp cả đội ra quyết định giống nhau khi không có bạn trong phòng.",
    goals: ["Viết design pillar có tác dụng thật", "Dùng pillar để duyệt và cắt tính năng", "Giữ tầm nhìn nhất quán qua nhiều năm"],
    body: `
<h3>Pillar tốt và pillar vô dụng</h3>
<p>“Game phải vui” không phải pillar vì không loại trừ điều gì. Pillar tốt <b>buộc phải chọn</b>. Ví dụ: “Mỗi trận đấu chỉ 5 phút” loại bỏ ngay các cơ chế cần nhiều thời gian chuẩn bị.</p>
<h3>Cách viết</h3>
<ul>
<li>3–5 pillar, mỗi cái một câu ngắn có thể nhớ.</li>
<li>Kèm giải thích: <i>nghĩa là gì</i> và <i>không có nghĩa là gì</i>.</li>
<li>Kèm ví dụ một tính năng phù hợp và một tính năng vi phạm.</li>
</ul>
<h3>Dùng pillar trong công việc</h3>
<p>Mỗi đề xuất tính năng phải trả lời: nó củng cố pillar nào? Nếu không củng cố pillar nào, đó là ứng viên đầu tiên để cắt. Pillar cũng giúp art, âm thanh, marketing đi cùng hướng.</p>
<h3>Tầm nhìn sáng tạo</h3>
<p>Người giữ tầm nhìn (creative director, lead designer) không phải người quyết định mọi thứ, mà là người <b>làm cho tầm nhìn đủ rõ</b> để người khác tự quyết định đúng.</p>`,
    takeaways: ["Pillar phải loại trừ được lựa chọn", "Ghi rõ “nghĩa là” và “không có nghĩa là”", "Tầm nhìn rõ giúp đội tự ra quyết định"],
    exercise: "Viết 3 design pillar cho một game bạn muốn làm. Với mỗi pillar, viết một tính năng phù hợp và một tính năng hấp dẫn nhưng vi phạm pillar.",
    quiz: [
      { q: "Vì sao “game phải đẹp” là pillar yếu?", o: ["Vì đẹp không quan trọng", "Vì không giúp loại trừ lựa chọn nào", "Vì quá dài", "Vì không có số"], a: 1, e: "Pillar cần định hướng quyết định, câu chung chung không làm được điều đó." },
      { q: "Một tính năng không củng cố pillar nào nên được xử lý thế nào?", o: ["Làm ngay", "Ưu tiên cắt hoặc xem lại", "Thêm pillar mới cho nó", "Giao cho QA"], a: 1, e: "Nó là ứng viên đầu tiên để cắt khi thiếu nguồn lực." }
    ]
  },
  {
    id: "l20", tier: 4, time: "45 phút",
    title: "Live ops, giữ chân và kiếm tiền có trách nhiệm",
    summary: "Vận hành game sau phát hành: sự kiện, mùa giải, battle pass và đạo đức thiết kế.",
    goals: ["Thiết kế lịch sự kiện và mùa giải", "Hiểu các mô hình kiếm tiền", "Nhận diện và tránh dark pattern"],
    body: `
<h3>Nhịp vận hành</h3>
<ul>
<li><b>Hằng ngày</b>: nhiệm vụ ngày, phần thưởng đăng nhập.</li>
<li><b>Hằng tuần</b>: sự kiện ngắn, thử thách tuần.</li>
<li><b>Mùa giải (6–12 tuần)</b>: battle pass, bản đồ mới, cân bằng meta.</li>
<li><b>Bản lớn</b>: hệ thống mới, cốt truyện mới.</li>
</ul>
<h3>Mô hình kiếm tiền</h3>
<ul>
<li><b>Mua một lần</b> (premium) và DLC mở rộng.</li>
<li><b>Mỹ phẩm</b>: trang phục, hiệu ứng, không đổi sức mạnh.</li>
<li><b>Battle pass</b>: trả phí để mở thêm phần thưởng khi chơi.</li>
<li><b>Tiện lợi</b>: tăng tốc, thêm ô chứa đồ.</li>
<li><b>Gacha / hộp ngẫu nhiên</b>: rủi ro cao về đạo đức và pháp lý; App Store và Google Play bắt công bố tỉ lệ, một số nước (ví dụ Bỉ) coi loot box trả phí là cờ bạc.</li>
</ul>
<h3>Dark pattern cần tránh</h3>
<ul>
<li>Tạo cảm giác sợ bỏ lỡ quá mức, đếm ngược giả.</li>
<li>Che giá thật qua nhiều lớp tiền tệ.</li>
<li>Bán sức mạnh ép người không trả phí phải thua.</li>
<li>Nhắm vào trẻ em hoặc người dễ bị tổn thương.</li>
</ul>
<div class="callout">Câu hỏi kiểm tra: người chơi có còn vui vẻ trả tiền nếu họ hiểu rõ toàn bộ cơ chế?</div>`,
    takeaways: ["Live ops có nhịp ngày – tuần – mùa – bản lớn", "Mỹ phẩm và battle pass ít rủi ro hơn bán sức mạnh", "Minh bạch là ranh giới với dark pattern"],
    exercise: "Thiết kế một mùa giải 8 tuần: chủ đề, 50 cấp battle pass (miễn phí và trả phí), 3 sự kiện tuần. Kiểm tra lại với danh sách dark pattern.",
    quiz: [
      { q: "Mô hình nào ít ảnh hưởng tới cân bằng gameplay nhất?", o: ["Bán vũ khí mạnh", "Bán trang phục mỹ phẩm", "Bán hồi sinh trong trận xếp hạng", "Bán chỉ số"], a: 1, e: "Mỹ phẩm không thay đổi sức mạnh." },
      { q: "Đồng hồ đếm ngược giả để thúc mua là?", o: ["Live ops tốt", "Dark pattern", "Battle pass", "Phản hồi âm"], a: 1, e: "Nó tạo áp lực sai sự thật lên người chơi." }
    ]
  },
  {
    id: "l21", tier: 4, time: "45 phút",
    title: "Thiết kế multiplayer, meta và cộng đồng",
    summary: "Khi người chơi là nội dung của nhau: ghép trận, meta, độc hại và cân bằng cạnh tranh.",
    goals: ["Hiểu meta game và vòng đời meta", "Thiết kế ghép trận và xếp hạng cơ bản", "Giảm hành vi độc hại bằng thiết kế"],
    body: `
<h3>Meta là gì?</h3>
<p>Meta là tập chiến thuật được cộng đồng coi là hiệu quả nhất ở một thời điểm. Meta luôn thay đổi: người chơi tìm ra chiến thuật mạnh → người khác tìm cách khắc chế → meta mới. Designer can thiệp bằng bản cân bằng định kỳ, <b>tránh để một lựa chọn thống trị quá lâu</b>.</p>
<h3>Ghép trận và xếp hạng</h3>
<ul>
<li>Ước lượng kỹ năng ẩn (hệ thống kiểu Elo/Glicko) tách khỏi hạng hiển thị.</li>
<li>Cân giữa <b>chất lượng trận</b> và <b>thời gian chờ</b>.</li>
<li>Hạng hiển thị nên tạo cảm giác tiến bộ; kỹ năng ẩn đảm bảo trận công bằng.</li>
</ul>
<h3>Thiết kế chống độc hại</h3>
<ul>
<li>Giới hạn kênh giao tiếp tự do, thêm hệ thống ping/biểu cảm có sẵn.</li>
<li>Thưởng hành vi tốt (khen đồng đội), không chỉ phạt hành vi xấu.</li>
<li>Giảm tình huống “một người làm hỏng cả đội” bằng luật chơi.</li>
</ul>
<h3>Cạnh tranh và hợp tác</h3>
<p>PvP cần cân bằng chặt và khả năng đọc cao cho người xem. PvE hợp tác cần vai trò bổ trợ rõ (tank, hồi máu, gây sát thương) và lý do để giúp nhau.</p>`,
    takeaways: ["Meta là vòng đời liên tục; can thiệp theo nhịp", "Kỹ năng ẩn ≠ hạng hiển thị", "Thiết kế giao tiếp an toàn bằng ping và khen thưởng"],
    exercise: "Thiết kế hệ thống xếp hạng cho một game 3v3: các bậc hạng, cách tăng/giảm điểm, xử lý người bỏ trận, phần thưởng cuối mùa.",
    quiz: [
      { q: "Vì sao tách kỹ năng ẩn khỏi hạng hiển thị?", o: ["Để giấu dữ liệu", "Ghép trận công bằng mà hạng vẫn tạo cảm giác tiến bộ", "Để giảm tải máy chủ", "Không có lý do"], a: 1, e: "Hai mục tiêu khác nhau cần hai hệ thống khác nhau." },
      { q: "Hệ thống ping thay cho chat tự do giúp gì?", o: ["Giảm giao tiếp", "Giao tiếp nhanh, giảm cơ hội nói lời độc hại", "Tăng doanh thu", "Không giúp gì"], a: 1, e: "Ping truyền thông tin chiến thuật mà hạn chế công kích cá nhân." }
    ]
  },
  {
    id: "l22", tier: 4, time: "35 phút",
    title: "Dẫn dắt đội thiết kế và xây dựng sự nghiệp",
    summary: "Từ designer thành lead: review thiết kế, mentoring, portfolio và lộ trình nghề.",
    goals: ["Tổ chức buổi review thiết kế hiệu quả", "Xây dựng portfolio đúng chuyên ngành", "Hiểu thang nghề từ junior tới director"],
    body: `
<h3>Thang nghề phổ biến</h3>
<ul>
<li><b>Junior Designer</b>: làm theo spec, nhập dữ liệu, dựng nội dung.</li>
<li><b>Game Designer</b>: tự sở hữu một tính năng từ spec đến khi ra mắt.</li>
<li><b>Senior Designer</b>: sở hữu cả hệ thống lớn, hướng dẫn người khác.</li>
<li><b>Lead Designer</b>: điều phối đội thiết kế, giữ tính nhất quán toàn game.</li>
<li><b>Principal / Game Director / Creative Director</b>: định hướng tầm nhìn và chất lượng toàn dự án.</li>
</ul>
<h3>Review thiết kế hiệu quả</h3>
<ol>
<li>Người trình bày nêu mục tiêu và câu hỏi cần góp ý.</li>
<li>Người nghe chơi thử hoặc đọc trước.</li>
<li>Góp ý theo mục tiêu đã nêu, tách vấn đề khỏi giải pháp.</li>
<li>Chốt hành động, người phụ trách, hạn chót.</li>
</ol>
<h3>Portfolio</h3>
<ul>
<li>3–5 dự án <b>sâu</b> tốt hơn 15 dự án nông.</li>
<li>Mỗi dự án: vấn đề → quá trình → quyết định → kết quả → bài học.</li>
<li>Chọn mẫu theo chuyên ngành ứng tuyển: level designer cần màn chơi chơi được, systems designer cần bảng tính và tài liệu.</li>
<li>Game jam, mod và game nhỏ đã phát hành đều có giá trị.</li>
</ul>`,
    takeaways: ["Mỗi bậc nghề tăng phạm vi sở hữu", "Review có mục tiêu, có hành động", "Portfolio sâu, đúng chuyên ngành, thể hiện quá trình"],
    exercise: "Viết case study cho một dự án của bạn theo khung: vấn đề → quá trình → quyết định → kết quả → bài học. Tối đa 1 trang kèm hình.",
    quiz: [
      { q: "Điều làm nên khác biệt giữa Designer và Senior Designer thường là?", o: ["Viết nhiều tài liệu hơn", "Phạm vi sở hữu lớn hơn và hướng dẫn người khác", "Chơi game giỏi hơn", "Làm thêm giờ"], a: 1, e: "Thăng tiến đi kèm phạm vi trách nhiệm và tầm ảnh hưởng." },
      { q: "Portfolio của systems designer nên có gì?", o: ["Chỉ ảnh chụp màn hình", "Bảng tính, tài liệu hệ thống và lập luận cân bằng", "Video giới thiệu bản thân", "Danh sách game đã chơi"], a: 1, e: "Thể hiện cách bạn tư duy và đo lường hệ thống." }
    ]
  }
];
