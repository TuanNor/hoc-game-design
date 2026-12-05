// Các chuyên ngành của Game Designer, chia nhóm và từng ngách con.
window.GD = window.GD || {};

GD.clusters = [
  { id: "systems", name: "Hệ thống & Con số", desc: "Làm việc với luật, công thức, bảng tính và dữ liệu." },
  { id: "space", name: "Không gian & Trải nghiệm", desc: "Làm việc với màn chơi, kẻ địch, giao diện và cảm nhận người chơi." },
  { id: "story", name: "Câu chuyện & Nội dung", desc: "Làm việc với thế giới, nhân vật, nhiệm vụ và lượng nội dung lớn." },
  { id: "tech", name: "Kỹ thuật", desc: "Cầu nối giữa thiết kế và code: scripting, công cụ, prototype." },
  { id: "lead", name: "Dẫn dắt", desc: "Giữ tầm nhìn, điều phối đội và chịu trách nhiệm chất lượng toàn game." }
];

GD.tracks = [
  {
    id: "systems", cluster: "systems", code: "SY", name: "Systems Designer",
    tagline: "Kiến trúc sư của luật chơi",
    desc: "Thiết kế các hệ thống liên kết như tiến trình, chế tạo, kỹ năng, AI hành vi; đảm bảo chúng vận hành cùng nhau và co giãn được khi game lớn lên.",
    daily: ["Viết spec hệ thống và sơ đồ luồng dữ liệu", "Xây công thức và bảng tính mô phỏng", "Phối hợp với lập trình viên về cấu trúc dữ liệu", "Phân tích dữ liệu chơi thử để chỉnh tham số"],
    skills: ["Tư duy hệ thống, sơ đồ nguồn – hố", "Bảng tính nâng cao (hàm, mô phỏng)", "Xác suất – thống kê cơ bản", "Viết tài liệu chặt chẽ, có trường hợp biên"],
    tools: ["Excel / Google Sheets", "Machinations (mô phỏng hệ thống)", "Python cơ bản", "Engine: Unity, Unreal"],
    niches: [
      { name: "Progression Designer", desc: "Đường cong kinh nghiệm, cấp độ, mở khoá, cây kỹ năng." },
      { name: "Crafting & Itemization", desc: "Công thức chế tạo, thuộc tính vật phẩm, affix, độ hiếm." },
      { name: "AI Behavior Systems", desc: "Luật hành vi của NPC: cảm nhận, ra quyết định, phản ứng." },
      { name: "Simulation Designer", desc: "Hệ mô phỏng: thời tiết, sinh thái, xã hội, giao thông." },
      { name: "Meta Systems", desc: "Hệ thống ngoài trận: sưu tầm, căn cứ, mùa giải." }
    ],
    levels: [
      { name: "Junior", items: ["Nhập và kiểm tra dữ liệu theo spec", "Chỉnh tham số theo phản hồi", "Viết spec cho tính năng nhỏ"] },
      { name: "Mid", items: ["Sở hữu một hệ thống trọn vẹn", "Xây mô hình bảng tính dự báo", "Thiết kế giao tiếp giữa các hệ thống"] },
      { name: "Senior", items: ["Kiến trúc toàn bộ lớp hệ thống của game", "Đặt chuẩn dữ liệu và quy trình cân bằng", "Hướng dẫn designer khác"] }
    ],
    portfolio: ["Tài liệu hệ thống kèm sơ đồ và bảng tính", "Mô phỏng tiến trình 50 cấp có lập luận", "Phân tích ngược hệ thống của một game nổi tiếng"],
    lessons: ["l07", "l10", "l13", "l14", "l17", "l19"],
    reads: ["Advanced Game Design: A Systems Approach – Michael Sellers", "Game Mechanics: Advanced Game Design – Adams & Dormans", "Designing Games – Tynan Sylvester"]
  },
  {
    id: "combat", cluster: "systems", code: "CB", name: "Combat Designer",
    tagline: "Người tạo ra cú đánh có trọng lượng",
    desc: "Thiết kế mọi thứ liên quan tới chiến đấu: bộ chiêu của nhân vật, vũ khí, kẻ địch, boss, cảm giác va chạm và cân bằng sức mạnh.",
    daily: ["Chỉnh khung hình đòn đánh, hitbox, thời gian hồi", "Thiết kế bộ chiêu và combo", "Phối hợp animator và VFX để đòn có lực", "Chơi thử, ghi hình và phân tích từng khung"],
    skills: ["Game feel: anticipation, hit-stop, recovery", "Đọc frame data", "Thiết kế đối trọng: tấn công – phòng thủ – né", "Cân bằng TTK, DPS"],
    tools: ["Engine (Unreal Blueprint, Unity)", "Bảng tính số liệu chiến đấu", "Công cụ quay chậm, phân tích khung hình"],
    niches: [
      { name: "Melee / Action Combat", desc: "Chém, combo, né, đỡ đòn trong game hành động." },
      { name: "Gunplay / Shooter", desc: "Độ giật, độ rải đạn, TTK, cảm giác vũ khí." },
      { name: "Turn-based & Tactical", desc: "Chiến đấu theo lượt, lưới ô, hành động có tính toán." },
      { name: "Boss Designer", desc: "Các giai đoạn boss, báo đòn, đấu trường." },
      { name: "Fighting Game", desc: "Frame advantage, bộ chiêu, cân bằng đối kháng 1v1." }
    ],
    levels: [
      { name: "Junior", items: ["Nhập dữ liệu vũ khí, quái", "Chỉnh tham số đòn theo hướng dẫn", "Dựng biến thể kẻ địch từ mẫu có sẵn"] },
      { name: "Mid", items: ["Thiết kế bộ chiêu hoàn chỉnh cho nhân vật", "Thiết kế boss và kẻ địch mới", "Cân bằng cả hệ vũ khí"] },
      { name: "Senior", items: ["Định hình bản sắc chiến đấu của game", "Thiết kế khung chiến đấu dùng cho toàn đội", "Hướng dẫn animator và designer về feel"] }
    ],
    portfolio: ["Video prototype chiến đấu kèm giải thích từng khung", "Spec bộ chiêu một nhân vật", "Thiết kế boss 3 giai đoạn"],
    lessons: ["l08", "l10", "l14", "l15", "l17", "l21"],
    reads: ["Game Feel – Steve Swink", "Bài nói GDC về thiết kế chiến đấu (GDC Vault)"]
  },
  {
    id: "economy", cluster: "systems", code: "EC", name: "Economy Designer",
    tagline: "Người giữ giá trị của mọi phần thưởng",
    desc: "Thiết kế và vận hành dòng tài nguyên: tiền tệ, giá cả, phần thưởng, cửa hàng, giao dịch; giữ cho phần thưởng luôn có ý nghĩa.",
    daily: ["Mô hình hoá nguồn – hố theo kiểu người chơi", "Định giá vật phẩm và phần thưởng", "Theo dõi dữ liệu lạm phát và giao dịch", "Đề xuất điều chỉnh sau mỗi bản cập nhật"],
    skills: ["Mô hình kinh tế, dự báo", "Thống kê và phân tích dữ liệu", "Tâm lý định giá", "SQL cơ bản"],
    tools: ["Excel nâng cao", "SQL, công cụ BI (bảng điều khiển dữ liệu)", "Machinations"],
    niches: [
      { name: "Currency & Pricing", desc: "Thiết kế các loại tiền tệ và bảng giá." },
      { name: "Loot & Reward Design", desc: "Bảng rơi đồ, độ hiếm, nhịp phần thưởng." },
      { name: "Player Market / MMO Economy", desc: "Kinh tế có giao dịch giữa người chơi, chống bot." },
      { name: "Gacha / Probability Design", desc: "Tỉ lệ, pity, công bố tỉ lệ theo quy định." }
    ],
    levels: [
      { name: "Junior", items: ["Cập nhật bảng giá, bảng thưởng", "Kiểm tra dữ liệu tiêu dùng", "Báo cáo chỉ số hằng tuần"] },
      { name: "Mid", items: ["Thiết kế kinh tế cho một chế độ / mùa", "Xây mô hình dự báo", "Đề xuất sink mới"] },
      { name: "Senior", items: ["Sở hữu kinh tế toàn game", "Kết nối kinh tế với kiếm tiền và live ops", "Đặt quy trình giám sát dữ liệu"] }
    ],
    portfolio: ["Mô hình kinh tế 90 ngày có biểu đồ", "Phân tích lạm phát của một game có chợ", "Thiết kế bảng rơi đồ có pity"],
    lessons: ["l10", "l13", "l14", "l17", "l20"],
    reads: ["Game Mechanics: Advanced Game Design – Adams & Dormans", "Bài viết về kinh tế game trên Game Developer"]
  },
  {
    id: "monetization", cluster: "systems", code: "MO", name: "Monetization & LiveOps Designer",
    tagline: "Giữ game sống lâu và bền",
    desc: "Thiết kế cách game kiếm tiền và vận hành sau phát hành: sự kiện, battle pass, cửa hàng, nhịp nội dung, giữ chân người chơi.",
    daily: ["Lên lịch sự kiện và mùa giải", "Thiết kế gói, ưu đãi, battle pass", "Đọc chỉ số doanh thu và giữ chân", "Chạy A/B test"],
    skills: ["Hiểu chỉ số: ARPDAU, LTV, retention, conversion", "Thiết kế sự kiện", "Tâm lý người chơi và đạo đức", "Phân tích dữ liệu"],
    tools: ["Bảng điều khiển dữ liệu", "Công cụ A/B test", "Bảng tính lịch live ops"],
    niches: [
      { name: "Monetization Designer", desc: "Cửa hàng, gói, định giá, chuyển đổi người chơi trả phí." },
      { name: "Event Designer", desc: "Sự kiện giới hạn thời gian, luật chơi đặc biệt." },
      { name: "Battle Pass / Season Designer", desc: "Cấu trúc mùa, cấp thưởng, nhịp nhiệm vụ." },
      { name: "Retention / CRM Design", desc: "Đăng nhập, nhiệm vụ ngày, thông báo, đưa người chơi quay lại." }
    ],
    levels: [
      { name: "Junior", items: ["Cấu hình sự kiện theo mẫu", "Kiểm tra phần thưởng", "Theo dõi chỉ số sự kiện"] },
      { name: "Mid", items: ["Thiết kế sự kiện mới", "Thiết kế battle pass", "Chạy và đọc A/B test"] },
      { name: "Senior", items: ["Chiến lược vận hành cả năm", "Cân bằng giữa doanh thu và trải nghiệm", "Đặt nguyên tắc đạo đức kiếm tiền"] }
    ],
    portfolio: ["Kế hoạch mùa giải 8 tuần", "Phân tích cửa hàng của một game F2P", "Đề xuất sự kiện kèm chỉ số đo"],
    lessons: ["l13", "l17", "l20", "l21"],
    reads: ["Free-to-Play: Making Money From Games You Give Away – Will Luton", "Báo cáo ngành của các công ty phân tích dữ liệu game"]
  },
  {
    id: "level", cluster: "space", code: "LV", name: "Level Designer",
    tagline: "Người kể chuyện bằng không gian",
    desc: "Thiết kế và dựng màn chơi: bố cục, luồng di chuyển, nhịp độ, vị trí kẻ địch và phần thưởng, dẫn đường người chơi.",
    daily: ["Vẽ sơ đồ và dựng blockout", "Đặt kẻ địch, vật phẩm, điểm lưu", "Chơi thử và chỉnh luồng", "Phối hợp environment artist"],
    skills: ["Bố cục không gian, tỷ lệ", "Dẫn đường bằng ánh sáng, mốc, màu", "Nhịp độ và kịch bản sự kiện", "Scripting cơ bản trong engine"],
    tools: ["Unreal Engine, Unity", "Công cụ chỉnh màn của engine", "Phần mềm vẽ sơ đồ"],
    niches: [
      { name: "Combat Arena / Encounter Space", desc: "Không gian giao tranh: chỗ nấp, đường vòng, độ cao." },
      { name: "Open World Designer", desc: "Bố trí điểm quan tâm, mật độ nội dung, đường đi tự do." },
      { name: "Multiplayer Map Designer", desc: "Bản đồ PvP cân bằng, làn, điểm nghẽn, tầm nhìn." },
      { name: "Puzzle & Platformer Level", desc: "Màn chơi giải đố, nhảy, dạy cơ chế qua không gian." },
      { name: "World Builder / Layout", desc: "Cấu trúc thế giới lớn, liên kết khu vực, đường tắt." }
    ],
    levels: [
      { name: "Junior", items: ["Dựng blockout theo sơ đồ có sẵn", "Đặt vật phẩm và kẻ địch", "Sửa lỗi kẹt, rơi khỏi bản đồ"] },
      { name: "Mid", items: ["Sở hữu một màn trọn vẹn", "Viết script sự kiện trong màn", "Thiết kế nhịp cho cả chương"] },
      { name: "Senior", items: ["Định chuẩn kích thước, ngôn ngữ không gian", "Thiết kế cấu trúc thế giới", "Hướng dẫn level designer khác"] }
    ],
    portfolio: ["2–3 màn chơi chơi được (mod hoặc engine)", "Ảnh sơ đồ → blockout → bản hoàn thiện", "Bản đồ nhiệt và nhận xét sau playtest"],
    lessons: ["l08", "l11", "l12", "l15", "l16", "l17"],
    reads: ["Level Up! – Scott Rogers", "An Architectural Approach to Level Design – Christopher Totten"]
  },
  {
    id: "encounter", cluster: "space", code: "EN", name: "Encounter & AI Designer",
    tagline: "Người dàn dựng trận đấu",
    desc: "Thiết kế kẻ địch, hành vi AI và cách chúng được kết hợp thành từng trận giao tranh có nhịp độ và nhiều cách giải.",
    daily: ["Thiết kế vai trò kẻ địch (đỡ đòn, đánh xa, quấy rối)", "Dàn dựng đợt quái và điểm xuất hiện", "Chỉnh hành vi AI bằng behavior tree", "Chơi thử nhiều cách tiếp cận"],
    skills: ["Thiết kế vai trò và đối trọng", "Behavior tree, state machine", "Đọc nhịp căng thẳng", "Phối hợp level designer"],
    tools: ["Behavior tree trong Unreal / Unity", "Công cụ debug AI", "Bảng tính chỉ số quái"],
    niches: [
      { name: "Enemy Designer", desc: "Bộ kẻ địch có vai trò rõ, báo đòn dễ đọc." },
      { name: "Encounter Pacing", desc: "Kết hợp kẻ địch, đợt và không gian thành trận có nhịp." },
      { name: "AI Behavior Designer", desc: "Hành vi đồng đội, kẻ địch, NPC đời thường." },
      { name: "Stealth Designer", desc: "Tầm nhìn, nghe, cảnh giác, đường lẩn trốn." }
    ],
    levels: [
      { name: "Junior", items: ["Đặt quái theo bản thiết kế", "Chỉnh tham số AI", "Báo lỗi hành vi"] },
      { name: "Mid", items: ["Thiết kế bộ kẻ địch cho một khu vực", "Dàn dựng trận lớn", "Viết behavior tree"] },
      { name: "Senior", items: ["Định chuẩn ngôn ngữ kẻ địch toàn game", "Thiết kế hệ AI hệ thống", "Phối hợp nhiều đội"] }
    ],
    portfolio: ["Video 3 trận giao tranh kèm sơ đồ dàn dựng", "Tài liệu bộ kẻ địch và vai trò", "Behavior tree có chú thích"],
    lessons: ["l08", "l11", "l14", "l15", "l17"],
    reads: ["Game AI Pro (tuyển tập, đọc miễn phí trên mạng)", "Bài nói GDC về encounter design"]
  },
  {
    id: "ux", cluster: "space", code: "UX", name: "UX / UI Designer (Game)",
    tagline: "Người làm game dễ hiểu",
    desc: "Thiết kế giao diện, luồng menu, HUD, hướng dẫn và trải nghiệm tổng thể sao cho người chơi hiểu nhanh, thao tác ít, ít bị rối.",
    daily: ["Vẽ wireframe và luồng màn hình", "Làm prototype giao diện", "Chạy kiểm thử khả dụng", "Phối hợp UI artist và lập trình UI"],
    skills: ["Kiến trúc thông tin", "Wireframe, prototype tương tác", "Nghiên cứu người dùng", "Accessibility"],
    tools: ["Figma", "Engine UI (UMG, UI Toolkit)", "Công cụ ghi hình playtest"],
    niches: [
      { name: "HUD & In-game UI", desc: "Thông tin trong trận: máu, đạn, bản đồ nhỏ, chỉ báo." },
      { name: "Menu & Flow Design", desc: "Kho đồ, cửa hàng, cài đặt, luồng nhiều màn hình." },
      { name: "Onboarding / FTUE", desc: "Trải nghiệm lần đầu, hướng dẫn, dạy cơ chế." },
      { name: "UX Researcher", desc: "Thiết kế nghiên cứu, playtest, phân tích hành vi." },
      { name: "Accessibility Specialist", desc: "Tuỳ chọn tiếp cận cho người khuyết tật." }
    ],
    levels: [
      { name: "Junior", items: ["Vẽ wireframe theo yêu cầu", "Cập nhật màn hình có sẵn", "Ghi lại vấn đề khả dụng"] },
      { name: "Mid", items: ["Sở hữu luồng UI một tính năng", "Chạy kiểm thử khả dụng", "Thiết kế FTUE"] },
      { name: "Senior", items: ["Xây hệ thống thiết kế UI", "Đặt chuẩn UX toàn game", "Dẫn dắt nghiên cứu người chơi"] }
    ],
    portfolio: ["Case study thiết kế lại UI một game có trước/sau", "Prototype Figma luồng kho đồ", "Báo cáo kiểm thử khả dụng"],
    lessons: ["l12", "l15", "l17", "l20"],
    reads: ["The Gamer's Brain – Celia Hodent", "Game Accessibility Guidelines (trang hướng dẫn trực tuyến)"]
  },
  {
    id: "narrative", cluster: "story", code: "NA", name: "Narrative Designer",
    tagline: "Người dệt câu chuyện vào gameplay",
    desc: "Quyết định câu chuyện được kể như thế nào trong game: cấu trúc, thoại, lựa chọn, môi trường; đảm bảo câu chuyện và luật chơi nói cùng một điều.",
    daily: ["Viết cấu trúc cốt truyện và nhiệm vụ", "Viết thoại và văn bản trong game", "Thiết kế phân nhánh, biến trạng thái", "Phối hợp level, cinematic, âm thanh"],
    skills: ["Cấu trúc truyện, nhân vật", "Viết thoại ngắn gọn", "Thiết kế phân nhánh", "Hiểu gameplay để tránh lệch pha"],
    tools: ["Twine, Ink, Yarn Spinner", "Articy:draft", "Công cụ thoại của engine"],
    niches: [
      { name: "Game Writer", desc: "Viết thoại, văn bản, mô tả vật phẩm." },
      { name: "Branching / Interactive Narrative", desc: "Câu chuyện phân nhánh, lựa chọn có hệ quả." },
      { name: "Environmental Storytelling", desc: "Kể chuyện qua bố trí không gian, đồ vật." },
      { name: "Worldbuilding & Lore", desc: "Lịch sử, văn hoá, phe phái, quy luật thế giới." },
      { name: "Cinematic / Cutscene Design", desc: "Dàn dựng cắt cảnh, nhịp kể bằng hình ảnh." }
    ],
    levels: [
      { name: "Junior", items: ["Viết thoại phụ, mô tả vật phẩm", "Nhập thoại vào công cụ", "Kiểm tra lỗi logic truyện"] },
      { name: "Mid", items: ["Sở hữu một tuyến truyện / chương", "Thiết kế phân nhánh", "Phối hợp dàn dựng cảnh"] },
      { name: "Senior", items: ["Định hướng giọng văn và thế giới", "Kiến trúc tường thuật toàn game", "Hướng dẫn writer"] }
    ],
    portfolio: ["Game tương tác ngắn làm bằng Twine / Ink", "Mẫu thoại nhiều tình huống", "Tài liệu thế giới có bản đồ và phe phái"],
    lessons: ["l06", "l09", "l16", "l17", "l19"],
    reads: ["The Game Writing Handbook – Rafael Chandler", "Hamlet on the Holodeck – Janet Murray"]
  },
  {
    id: "quest", cluster: "story", code: "QU", name: "Quest / Mission Designer",
    tagline: "Người tạo ra lý do để đi",
    desc: "Thiết kế nhiệm vụ: mục tiêu, các bước, phần thưởng, nhánh; ghép câu chuyện, màn chơi và hệ thống thành trải nghiệm có mở đầu và kết thúc.",
    daily: ["Viết bản thiết kế nhiệm vụ", "Script logic nhiệm vụ trong engine", "Đặt mục tiêu, điểm đánh dấu", "Kiểm tra các trường hợp người chơi phá luồng"],
    skills: ["Cấu trúc nhiệm vụ và nhịp", "Scripting, logic trạng thái", "Kết hợp nhiều hệ thống", "Viết mục tiêu rõ ràng"],
    tools: ["Công cụ nhiệm vụ của engine", "Visual scripting", "Sơ đồ luồng"],
    niches: [
      { name: "Main Quest Designer", desc: "Tuyến chính, nhịp kịch tính lớn." },
      { name: "Side Quest Designer", desc: "Nhiệm vụ phụ có câu chuyện riêng, bất ngờ nhỏ." },
      { name: "Open-world Mission", desc: "Nhiệm vụ nhiều cách giải trong thế giới mở." },
      { name: "Procedural / Radiant Quest", desc: "Nhiệm vụ sinh tự động từ mẫu và hệ thống." }
    ],
    levels: [
      { name: "Junior", items: ["Script nhiệm vụ đơn giản", "Sửa lỗi luồng nhiệm vụ", "Đặt điểm đánh dấu"] },
      { name: "Mid", items: ["Thiết kế chuỗi nhiệm vụ", "Nhiệm vụ nhiều nhánh", "Phối hợp narrative và level"] },
      { name: "Senior", items: ["Cấu trúc nhiệm vụ toàn game", "Công cụ và mẫu nhiệm vụ cho đội", "Duyệt chất lượng"] }
    ],
    portfolio: ["Một nhiệm vụ hoàn chỉnh trong mod / engine", "Tài liệu nhiệm vụ có sơ đồ nhánh", "Phân tích nhiệm vụ phụ hay của một game"],
    lessons: ["l09", "l11", "l13", "l16", "l17"],
    reads: ["Bài nói GDC về quest design", "Level Up! – Scott Rogers (chương nhiệm vụ)"]
  },
  {
    id: "content", cluster: "story", code: "CT", name: "Content Designer",
    tagline: "Người lấp đầy thế giới",
    desc: "Sản xuất lượng nội dung lớn theo khuôn hệ thống: vật phẩm, lá bài, kỹ năng, quái, màn chơi theo mẫu; giữ chất lượng và tính đa dạng.",
    daily: ["Tạo dữ liệu vật phẩm, kỹ năng, lá bài", "Viết mô tả và tên gọi", "Kiểm tra cân bằng trong khuôn hệ thống", "Làm nội dung cho bản cập nhật"],
    skills: ["Làm việc với dữ liệu có cấu trúc", "Sáng tạo trong giới hạn", "Viết ngắn", "Tỉ mỉ, nhất quán"],
    tools: ["Bảng tính, cơ sở dữ liệu nội dung", "Công cụ nội bộ của engine", "Công cụ quản lý phiên bản"],
    niches: [
      { name: "Card Designer", desc: "Thiết kế lá bài cho game thẻ bài, bộ mở rộng." },
      { name: "Item & Ability Content", desc: "Vũ khí, trang bị, kỹ năng theo khuôn." },
      { name: "Live Content", desc: "Nội dung cho từng bản cập nhật và sự kiện." },
      { name: "Puzzle Content", desc: "Sản xuất hàng trăm màn đố có đường cong độ khó." }
    ],
    levels: [
      { name: "Junior", items: ["Nhập nội dung theo mẫu", "Viết mô tả", "Kiểm tra lỗi dữ liệu"] },
      { name: "Mid", items: ["Thiết kế bộ nội dung trọn vẹn", "Tạo mẫu mới", "Cân bằng trong bộ"] },
      { name: "Senior", items: ["Định khung nội dung dài hạn", "Quy trình sản xuất nội dung", "Duyệt chất lượng"] }
    ],
    portfolio: ["Bộ 30 lá bài có chủ đề và lập luận", "Bảng dữ liệu 50 vật phẩm có phân tầng", "Bộ màn đố có đường cong độ khó"],
    lessons: ["l09", "l10", "l13", "l14", "l16"],
    reads: ["Challenges for Game Designers – Brathwaite & Schreiber", "Bài viết thiết kế của các game thẻ bài lớn"]
  },
  {
    id: "technical", cluster: "tech", code: "TD", name: "Technical Designer",
    tagline: "Designer biết code",
    desc: "Đứng giữa thiết kế và lập trình: làm prototype, viết script gameplay, xây công cụ cho designer khác, biến ý tưởng thành thứ chơi được nhanh nhất.",
    daily: ["Làm prototype tính năng", "Viết script gameplay (Blueprint, C#, Lua)", "Xây công cụ chỉnh dữ liệu cho đội", "Tối ưu và sửa lỗi logic"],
    skills: ["Lập trình (C#, C++, Blueprint, Lua, Python)", "Hiểu kiến trúc engine", "Tư duy thiết kế", "Xây công cụ thân thiện"],
    tools: ["Unreal Blueprint / C++", "Unity C#", "Git", "Python cho công cụ"],
    niches: [
      { name: "Gameplay Scripter", desc: "Viết logic gameplay, sự kiện, hành vi." },
      { name: "Tools Designer", desc: "Công cụ editor giúp designer làm việc nhanh hơn." },
      { name: "Prototyper", desc: "Chứng minh ý tưởng trong vài ngày." },
      { name: "Technical Combat / Animation", desc: "Hệ thống chiến đấu, kết nối animation và logic." }
    ],
    levels: [
      { name: "Junior", items: ["Script tính năng theo spec", "Sửa lỗi Blueprint", "Hỗ trợ designer khác"] },
      { name: "Mid", items: ["Prototype tính năng mới", "Xây công cụ nhỏ", "Thiết kế cấu trúc dữ liệu"] },
      { name: "Senior", items: ["Kiến trúc framework gameplay", "Bộ công cụ cho cả đội", "Chuẩn hoá quy trình"] }
    ],
    portfolio: ["3 prototype có mã nguồn công khai", "Một công cụ editor kèm video", "Game jam đã hoàn thành"],
    lessons: ["l05", "l09", "l15", "l17", "l18"],
    reads: ["Game Programming Patterns – Robert Nystrom", "Tài liệu chính thức của Unreal / Unity"]
  },
  {
    id: "lead", cluster: "lead", code: "LD", name: "Lead / Creative Director",
    tagline: "Người giữ la bàn",
    desc: "Điều phối đội thiết kế, giữ tầm nhìn và chất lượng toàn game, ra quyết định khi có xung đột, phát triển con người.",
    daily: ["Duyệt thiết kế, chơi build", "Đặt ưu tiên và cắt phạm vi", "Họp với các lead khác", "Hướng dẫn và đánh giá designer"],
    skills: ["Tầm nhìn và design pillar", "Lãnh đạo, giao tiếp", "Ra quyết định khi thiếu thông tin", "Hiểu tất cả chuyên ngành ở mức đủ sâu"],
    tools: ["Tài liệu tầm nhìn", "Lộ trình sản phẩm", "Quy trình review"],
    niches: [
      { name: "Lead Designer", desc: "Quản lý đội thiết kế, nhất quán giữa các hệ thống." },
      { name: "Game Director", desc: "Định hướng trải nghiệm tổng thể và chất lượng." },
      { name: "Creative Director", desc: "Tầm nhìn sáng tạo xuyên suốt game, art, âm thanh, truyện." },
      { name: "Principal Designer", desc: "Chuyên gia kỹ thuật cao nhất, không nhất thiết quản lý người." }
    ],
    levels: [
      { name: "Lead", items: ["Điều phối 3–10 designer", "Duyệt và hợp nhất thiết kế", "Báo cáo với director"] },
      { name: "Director", items: ["Sở hữu tầm nhìn sản phẩm", "Quyết định phạm vi lớn", "Đại diện game với bên ngoài"] },
      { name: "Principal", items: ["Giải quyết vấn đề thiết kế khó nhất", "Đặt chuẩn nghề cho studio", "Cố vấn nhiều dự án"] }
    ],
    portfolio: ["Các game đã phát hành với vai trò dẫn dắt", "Tài liệu tầm nhìn và pillar", "Bằng chứng phát triển con người"],
    lessons: ["l18", "l19", "l20", "l21", "l22"],
    reads: ["The Art of Game Design – Jesse Schell", "Creativity, Inc. – Ed Catmull"]
  }
];

GD.glossary = [
  ["Core loop", "Chuỗi hành động người chơi lặp lại nhiều nhất trong game."],
  ["Meta loop", "Vòng tiến trình dài hạn bên ngoài từng trận/màn."],
  ["MDA", "Mechanics – Dynamics – Aesthetics: khung nối luật chơi với cảm xúc."],
  ["Flow", "Trạng thái đắm chìm khi thử thách vừa khớp kỹ năng."],
  ["FTUE", "First Time User Experience: trải nghiệm lần đầu của người chơi."],
  ["GDD", "Game Design Document: tài liệu thiết kế tổng."],
  ["Spec", "Tài liệu mô tả chi tiết một tính năng để triển khai."],
  ["Blockout", "Màn chơi dựng bằng khối đơn giản để thử luồng chơi."],
  ["Landmark", "Điểm mốc dễ nhận thấy giúp người chơi định hướng."],
  ["Source / Sink", "Nguồn tạo ra và hố tiêu tài nguyên trong kinh tế game."],
  ["Cost curve", "Đường quy đổi giữa chi phí và giá trị sức mạnh."],
  ["DPS", "Damage Per Second: sát thương mỗi giây."],
  ["TTK", "Time To Kill: thời gian cần để hạ gục mục tiêu."],
  ["Hit-stop", "Dừng hình vài khung khi đòn trúng để tạo cảm giác lực."],
  ["Coyote time", "Khoảng thời gian ngắn vẫn cho nhảy sau khi rời mép."],
  ["Input buffer", "Ghi nhận nút bấm sớm và thực hiện khi có thể."],
  ["Pity", "Cơ chế đảm bảo phần thưởng sau một số lần không trúng."],
  ["Telemetry", "Dữ liệu sự kiện game gửi về để phân tích."],
  ["Retention D1/D7/D30", "% người chơi quay lại sau 1, 7, 30 ngày."],
  ["Vertical slice", "Một đoạn ngắn của game ở chất lượng cuối cùng."],
  ["Design pillar", "Nguyên tắc cốt lõi định hướng mọi quyết định thiết kế."],
  ["Meta (chiến thuật)", "Tập chiến thuật được cộng đồng coi là mạnh nhất ở một thời điểm."],
  ["Ludonarrative dissonance", "Lệch pha giữa luật chơi và câu chuyện."],
  ["Battle pass", "Hệ thống phần thưởng theo cấp trong một mùa, thường có nhánh trả phí."],
  ["Dark pattern", "Thiết kế lừa hoặc ép người chơi hành động trái lợi ích của họ."],
  ["Behavior tree", "Cấu trúc cây mô tả hành vi AI."],
  ["Juice", "Các hiệu ứng phản hồi làm hành động trở nên 'đã' hơn."],
  ["Readability", "Khả năng người chơi hiểu thông tin trong một nháy mắt."]
];

// Trắc nghiệm chọn hướng: mỗi lựa chọn cộng điểm cho các chuyên ngành liên quan.
GD.fitQuiz = [
  { q: "Khi chơi game, bạn hay để ý nhất điều gì?", o: [
    ["Con số và công thức: vì sao món đồ này mạnh hơn", ["systems", "economy", "combat"]],
    ["Bản đồ, đường đi, chỗ nấp, cách màn chơi dẫn mình", ["level", "encounter", "quest"]],
    ["Câu chuyện, nhân vật, thế giới", ["narrative", "quest", "content"]],
    ["Menu, giao diện, chỗ nào khó hiểu", ["ux"]],
    ["Game được làm ra bên trong như thế nào", ["technical", "systems"]] ] },
  { q: "Công cụ nào bạn thấy thoải mái nhất?", o: [
    ["Bảng tính Excel / Google Sheets", ["systems", "economy", "monetization"]],
    ["Engine để dựng cảnh, đặt vật thể", ["level", "encounter", "quest"]],
    ["Trình soạn thảo văn bản", ["narrative", "content"]],
    ["Figma hoặc công cụ vẽ giao diện", ["ux"]],
    ["Viết code", ["technical"]] ] },
  { q: "Một ngày làm việc lý tưởng của bạn là…", o: [
    ["Chỉnh số tới khi trận đấu thật cân", ["combat", "systems", "economy"]],
    ["Dựng một màn chơi rồi xem người khác chơi", ["level", "encounter"]],
    ["Viết thoại và thiết kế nhiệm vụ", ["narrative", "quest"]],
    ["Quan sát người chơi thử và sửa chỗ họ bị rối", ["ux"]],
    ["Làm một bản chơi thử trong hai ngày", ["technical", "combat"]] ] },
  { q: "Bạn thích loại game nào nhất?", o: [
    ["Hành động, đánh đấm, bắn súng", ["combat", "encounter"]],
    ["Nhập vai, thế giới mở", ["quest", "narrative", "level"]],
    ["Chiến thuật, quản lý, xây dựng", ["systems", "economy"]],
    ["Game online / mobile chơi lâu dài", ["monetization", "economy", "ux"]],
    ["Thẻ bài, giải đố", ["content", "systems"]] ] },
  { q: "Điểm mạnh lớn nhất của bạn?", o: [
    ["Phân tích dữ liệu", ["economy", "monetization"]],
    ["Hình dung không gian", ["level", "encounter"]],
    ["Viết và kể chuyện", ["narrative", "quest"]],
    ["Hiểu cảm nhận của người dùng", ["ux"]],
    ["Giải quyết vấn đề kỹ thuật", ["technical"]],
    ["Điều phối và thuyết phục người khác", ["lead"]] ] },
  { q: "Bạn muốn dồn sức vào việc gì?", o: [
    ["Tạo thật nhiều nội dung đa dạng", ["content", "quest"]],
    ["Xây một hệ thống vận hành lâu dài", ["systems", "economy", "monetization"]],
    ["Chăm chút cảm giác từng khoảnh khắc", ["combat", "ux", "level"]],
    ["Giữ tầm nhìn chung cho cả game", ["lead"]] ] }
];

GD.glossary.push(
  ["Playtest", "Buổi cho người khác chơi thử để quan sát và thu thập phản hồi."],
  ["Prototype", "Bản thử nhỏ, làm nhanh, để trả lời một câu hỏi thiết kế."],
  ["Greybox", "Tên gọi khác của blockout: màn chơi dựng bằng khối xám."],
  ["Hitbox", "Vùng gây sát thương của một đòn đánh."],
  ["Hurtbox", "Vùng nhận sát thương của nhân vật."],
  ["Frame data", "Số khung hình của các pha startup, active, recovery trong một đòn."],
  ["Startup", "Các khung hình chuẩn bị trước khi đòn có thể trúng."],
  ["Recovery", "Các khung hình thu thế sau đòn, nhân vật không làm gì được."],
  ["Telegraph", "Tín hiệu báo trước một đòn hoặc sự kiện để người chơi kịp phản ứng."],
  ["Synergy", "Cộng hưởng: hai lựa chọn kết hợp mạnh hơn tổng từng cái."],
  ["Build", "Bộ lựa chọn kỹ năng, trang bị người chơi xây dựng cho nhân vật."],
  ["Roguelike", "Thể loại chết là chơi lại từ đầu, mỗi lượt chơi được sinh khác nhau."],
  ["Run", "Một lượt chơi trong roguelike, từ đầu tới khi thắng hoặc thua."],
  ["Gacha", "Cơ chế quay hoặc mở ngẫu nhiên để nhận vật phẩm, thường trả phí."],
  ["Loot table", "Bảng tỉ lệ rơi đồ."],
  ["Live ops", "Vận hành game sau phát hành: sự kiện, mùa giải, cập nhật."],
  ["DAU", "Daily Active Users: số người chơi hoạt động mỗi ngày."],
  ["ARPDAU", "Doanh thu trung bình trên mỗi người chơi hoạt động mỗi ngày."],
  ["LTV", "Lifetime Value: tổng doanh thu trung bình một người chơi mang lại."],
  ["Conversion", "Tỉ lệ người chơi từng trả tiền."],
  ["A/B test", "Chia người chơi thành nhóm, đổi một biến để so sánh kết quả."],
  ["Funnel", "Phễu: tỉ lệ người chơi đi qua từng bước liên tiếp."],
  ["Heatmap", "Bản đồ nhiệt cho thấy nơi người chơi chết, kẹt hoặc dừng lại."],
  ["Onboarding", "Quá trình dẫn người chơi mới làm quen với game."],
  ["HUD", "Heads-Up Display: thông tin hiển thị trên màn hình trong lúc chơi."],
  ["Diegetic", "Giao diện tồn tại trong thế giới game, nhân vật cũng thấy."],
  ["Wireframe", "Bản phác thảo bố cục giao diện, chưa có hình ảnh hoàn thiện."],
  ["Choke point", "Điểm nghẽn: lối hẹp nơi giao tranh tập trung."],
  ["Flank", "Đánh vòng: tấn công từ hướng bên hoặc phía sau."],
  ["Bark", "Câu thoại ngắn hệ thống phát ra theo sự kiện."],
  ["Bottleneck", "Nút thắt: điểm các nhánh truyện hội tụ lại."],
  ["Emergent gameplay", "Tình huống nảy sinh từ hệ thống mà designer không viết sẵn."],
  ["Exploit", "Cách lợi dụng lỗ hổng luật để thắng dễ dàng."],
  ["Data-driven", "Thiết kế tách luật khỏi dữ liệu, thêm nội dung bằng bảng."],
  ["GPD", "Game Pitch Document: tài liệu ngắn để thuyết phục duyệt ý tưởng."],
  ["Design test", "Bài thử thiết kế studio giao cho ứng viên khi tuyển dụng."],
  ["SDT", "Self-Determination Theory: ba nhu cầu gốc Năng lực, Tự chủ, Gắn kết."],
  ["Cognitive load", "Tải nhận thức: lượng xử lý trí nhớ làm việc phải gánh cùng lúc."],
  ["Overjustification", "Phần thưởng bên ngoài làm giảm niềm vui tự thân của một việc."],
  ["Loss aversion", "Né mất mát: mất một thứ cảm thấy nặng hơn được thứ cùng giá trị."],
  ["Peak-end rule", "Quy tắc đỉnh – kết: trải nghiệm được nhớ theo khoảnh khắc mạnh nhất và đoạn kết."],
  ["Variable ratio", "Lịch thưởng tỉ lệ biến đổi: thưởng sau số lần không đoán trước."],
  ["Inattentional blindness", "Mù do không chú ý: không thấy thứ nằm ngay trước mắt khi đang tập trung việc khác."]
);
