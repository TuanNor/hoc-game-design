// App và công cụ nên dùng kèm khi thực hành. "for" gồm mã bài, hoặc "lane:<nhóm>", "track:<ngành>".
// Giá có thể thay đổi; kiểm tra trang chính thức trước khi mua.
window.GD = window.GD || {};

GD.toolCats = [
  { id: "docs", name: "Tài liệu & ghi chú", desc: "Viết đặc tả, GDD, ghi chú phân tích game." },
  { id: "sheet", name: "Bảng tính & mô phỏng", desc: "Cân bằng chỉ số, kinh tế, xác suất, tiến trình." },
  { id: "diagram", name: "Sơ đồ & bảng trắng", desc: "Vẽ core loop, sơ đồ hệ thống, luồng màn hình, sơ đồ màn chơi." },
  { id: "ui", name: "Thiết kế giao diện", desc: "Wireframe, prototype giao diện bấm được." },
  { id: "story", name: "Kể chuyện phân nhánh", desc: "Viết thoại, nhánh truyện, biến trạng thái." },
  { id: "engine", name: "Engine & prototype", desc: "Làm thứ chơi được: blockout, cơ chế, game jam." },
  { id: "tabletop", name: "Board game & prototype giấy", desc: "Thẻ bài, luật chơi, chơi thử trên bàn hoặc online." },
  { id: "pm", name: "Quản lý công việc & phiên bản", desc: "Lên việc, theo dõi tiến độ, lưu phiên bản." },
  { id: "test", name: "Playtest & dữ liệu", desc: "Ghi hình buổi chơi thử, khảo sát, số liệu người chơi." },
  { id: "present", name: "Thuyết trình & portfolio", desc: "Slide pitch, trang portfolio, đăng game." },
  { id: "ai", name: "Trợ lý AI", desc: "Động não, soát đặc tả, góp ý bài làm (xem bài “Dùng công cụ AI”)." }
];

GD.tools = [
  // Tài liệu
  { id: "notion", name: "Notion", cat: "docs", price: "Có bản miễn phí", platform: "Web, Windows, Mac, điện thoại", url: "https://www.notion.so", use: "Làm GDD dạng wiki có liên kết giữa các trang, bảng dữ liệu nhỏ, kho ghi chú phân tích game.", for: ["l06", "l09", "sk5", "sk3", "lane:workshop"] },
  { id: "gdocs", name: "Google Docs", cat: "docs", price: "Miễn phí", platform: "Web", url: "https://docs.google.com", use: "Viết spec, GPD; nhờ người khác góp ý bằng bình luận ngay trên tài liệu.", for: ["l09", "sk3", "sk5", "cr1", "lane:workshop"] },
  { id: "obsidian", name: "Obsidian", cat: "docs", price: "Miễn phí (kể cả dùng cho công việc, từ 2/2025)", platform: "Windows, Mac, Linux, điện thoại", url: "https://obsidian.md", use: "Ghi chú Markdown trên máy, liên kết các ý; mở trực tiếp file .md tải từ web này.", for: ["l06", "l09", "sk5"] },

  // Bảng tính
  { id: "gsheets", name: "Google Sheets", cat: "sheet", price: "Miễn phí", platform: "Web", url: "https://sheets.google.com", use: "Cost curve, DPS/TTK, mô hình kinh tế, bảng rơi đồ; chia sẻ cho người khác xem cùng.", for: ["l10", "l13", "l14", "sy2", "cb3", "ec1", "ec2", "mo1", "ct1", "w5", "w7", "track:systems", "track:economy"] },
  { id: "excel", name: "Microsoft Excel", cat: "sheet", price: "Trả phí (có bản web miễn phí)", platform: "Windows, Mac, Web", url: "https://www.microsoft.com/microsoft-365/excel", use: "Bảng tính lớn, công thức phức tạp; nhiều studio dùng làm bảng dữ liệu game.", for: ["l10", "l13", "sy2", "cb3", "ec1", "track:systems", "track:economy"] },
  { id: "machinations", name: "Machinations", cat: "sheet", price: "Có bản miễn phí (sơ đồ để công khai)", platform: "Web", url: "https://machinations.io", use: "Vẽ sơ đồ nguồn – hố – vòng phản hồi rồi chạy mô phỏng xem tài nguyên thay đổi theo thời gian.", for: ["l07", "l13", "sy3", "ec1", "track:systems", "track:economy"] },

  // Sơ đồ
  { id: "miro", name: "Miro", cat: "diagram", price: "Có bản miễn phí", platform: "Web, Windows, Mac", url: "https://miro.com", use: "Bảng trắng: core loop, sơ đồ hệ thống, sơ đồ nhiệm vụ, động não cùng nhóm.", for: ["l02", "l07", "l16", "qu2", "na3", "sy1", "en2", "g1"] },
  { id: "figjam", name: "FigJam", cat: "diagram", price: "Có bản miễn phí", platform: "Web, Windows, Mac", url: "https://www.figma.com/figjam/", use: "Bảng trắng của Figma; tiện khi đã dùng Figma cho giao diện.", for: ["l02", "l07", "ux1", "l12"] },
  { id: "drawio", name: "draw.io (diagrams.net)", cat: "diagram", price: "Miễn phí", platform: "Web, Windows, Mac, Linux", url: "https://app.diagrams.net", use: "Máy trạng thái, behavior tree, sơ đồ luồng; lưu file trên máy hoặc Google Drive.", for: ["sy1", "en2", "qu2", "w2", "w3", "w4", "w6", "l11"] },

  // Giao diện
  { id: "figma", name: "Figma", cat: "ui", price: "Có bản miễn phí", platform: "Web, Windows, Mac", url: "https://www.figma.com", use: "Wireframe, HUD, prototype menu bấm được để thử với người chơi.", for: ["l12", "ux1", "ux2", "ux3", "track:ux", "sk4"] },
  { id: "penpot", name: "Penpot", cat: "ui", price: "Miễn phí, mã nguồn mở", platform: "Web", url: "https://penpot.app", use: "Thay thế Figma miễn phí: wireframe và prototype giao diện.", for: ["l12", "ux1", "ux2", "track:ux"] },

  // Kể chuyện
  { id: "twine", name: "Twine", cat: "story", price: "Miễn phí", platform: "Web, Windows, Mac, Linux", url: "https://twinery.org", use: "Câu chuyện tương tác kéo thả, xuất ra trang web chơi được ngay; hợp cho portfolio.", for: ["l16", "na1", "na3", "qu1", "qu3", "g2", "track:narrative", "track:quest"] },
  { id: "inky", name: "Ink / Inky", cat: "story", price: "Miễn phí", platform: "Windows, Mac, Linux", url: "https://www.inklestudios.com/ink/", use: "Viết truyện phân nhánh như văn bản, có biến trạng thái; tích hợp được vào Unity.", for: ["l16", "na2", "na3", "track:narrative"] },
  { id: "yarn", name: "Yarn Spinner", cat: "story", price: "Miễn phí, mã nguồn mở", platform: "Unity, Godot", url: "https://www.yarnspinner.dev", use: "Hệ thoại cho game, viết dạng kịch bản; dùng thẳng trong engine.", for: ["na2", "qu2", "track:narrative", "track:quest"] },
  { id: "articy", name: "articy:draft", cat: "story", price: "Có bản miễn phí", platform: "Windows", url: "https://www.articy.com", use: "Công cụ chuyên nghiệp cho thoại, nhiệm vụ, nhân vật, thế giới; nhiều studio dùng.", for: ["na3", "qu2", "track:narrative", "track:quest"] },

  // Engine
  { id: "unity", name: "Unity", cat: "engine", price: "Miễn phí (Personal: doanh thu và vốn dưới 200.000 USD/năm)", platform: "Windows, Mac, Linux", url: "https://unity.com", use: "Prototype cơ chế, blockout bằng ProBuilder, viết C#; phổ biến cho mobile và indie.", for: ["l15", "l11", "td1", "td2", "td3", "lv1", "en2", "w2", "track:technical", "track:level", "track:combat"] },
  { id: "unreal", name: "Unreal Engine", cat: "engine", price: "Miễn phí (trả 5% doanh thu gộp phần vượt 1 triệu USD mỗi game)", platform: "Windows, Mac, Linux", url: "https://www.unrealengine.com", use: "Blockout màn chơi, Blueprint không cần viết code, behavior tree có sẵn; phổ biến ở studio lớn.", for: ["l11", "lv1", "lv2", "lv3", "en2", "en3", "td1", "track:level", "track:encounter", "track:technical"] },
  { id: "godot", name: "Godot", cat: "engine", price: "Miễn phí, mã nguồn mở", platform: "Windows, Mac, Linux", url: "https://godotengine.org", use: "Engine nhẹ, học nhanh; rất hợp game 2D và game jam.", for: ["l05", "l15", "td2", "w2", "g1", "g4", "track:technical"] },
  { id: "gamemaker", name: "GameMaker", cat: "engine", price: "Miễn phí cho dự án phi thương mại (bán game cần bản trả phí)", platform: "Windows, Mac", url: "https://gamemaker.io", use: "Làm game 2D nhanh; nhiều game indie nổi tiếng làm bằng công cụ này.", for: ["l15", "td2", "g1", "g4"] },
  { id: "pico8", name: "PICO-8", cat: "engine", price: "Trả phí", platform: "Windows, Mac, Linux", url: "https://www.lexaloffle.com/pico-8.php", use: "Máy chơi game ảo giới hạn chặt; luyện cắt phạm vi và làm trọn một game nhỏ.", for: ["td2", "l18", "g4"] },
  { id: "tiled", name: "Tiled", cat: "engine", price: "Miễn phí", platform: "Windows, Mac, Linux", url: "https://www.mapeditor.org", use: "Vẽ bản đồ 2D dạng lưới ô; dựng nhanh sơ đồ màn chơi giải đố, đi cảnh.", for: ["l11", "lv1", "lv2", "ct3", "track:level"] },

  // Board game
  { id: "tts", name: "Tabletop Simulator", cat: "tabletop", price: "Trả phí", platform: "Windows, Mac", url: "https://www.tabletopsimulator.com", use: "Chơi thử board game online với bạn bè, nạp thẻ bài tự làm.", for: ["l05", "g5", "ct2"] },
  { id: "nandeck", name: "nanDECK", cat: "tabletop", price: "Miễn phí", platform: "Windows", url: "https://www.nandeck.com", use: "Tạo hàng loạt lá bài từ bảng tính để in ra chơi thử.", for: ["l05", "g5", "ct1", "ct2", "track:content"] },

  // Quản lý
  { id: "trello", name: "Trello", cat: "pm", price: "Có bản miễn phí", platform: "Web, điện thoại", url: "https://trello.com", use: "Bảng việc đơn giản cho dự án cá nhân, game jam, kế hoạch 30 ngày tìm việc.", for: ["l18", "cr3", "td2"] },
  { id: "hacknplan", name: "HacknPlan", cat: "pm", price: "Có bản miễn phí", platform: "Web", url: "https://hacknplan.com", use: "Quản lý dự án làm riêng cho game, có chỗ viết tài liệu thiết kế gắn với việc.", for: ["l18", "l19", "ld1"] },
  { id: "jira", name: "Jira", cat: "pm", price: "Có bản miễn phí (nhóm nhỏ)", platform: "Web", url: "https://www.atlassian.com/software/jira", use: "Công cụ quản lý việc mà nhiều studio dùng; nên làm quen trước khi đi làm.", for: ["l18", "ld1", "ld3", "sk2"] },
  { id: "ghdesktop", name: "GitHub Desktop", cat: "pm", price: "Miễn phí", platform: "Windows, Mac", url: "https://desktop.github.com", use: "Dùng Git bằng nút bấm: commit, nhánh, pull request; lưu portfolio lên GitHub.", for: ["sk1", "td3", "cr1"] },
  { id: "gitlfs", name: "Git LFS", cat: "pm", price: "Miễn phí", platform: "Windows, Mac, Linux", url: "https://git-lfs.com", use: "Quản lý file lớn (hình, âm thanh, model) trong kho Git của dự án game.", for: ["sk1"] },

  // Playtest
  { id: "obs", name: "OBS Studio", cat: "test", price: "Miễn phí, mã nguồn mở", platform: "Windows, Mac, Linux", url: "https://obsproject.com", use: "Ghi hình màn hình và khuôn mặt người chơi thử; xem lại chỗ họ kẹt.", for: ["l05", "l12", "l17", "ux3", "cr4"] },
  { id: "gforms", name: "Google Forms", cat: "test", price: "Miễn phí", platform: "Web", url: "https://forms.google.com", use: "Bảng câu hỏi sau buổi chơi thử; tự gom kết quả vào Google Sheets.", for: ["l17", "ux3", "mo1"] },
  { id: "gameanalytics", name: "GameAnalytics", cat: "test", price: "Có bản miễn phí", platform: "SDK cho Unity, Unreal, Godot…", url: "https://gameanalytics.com", use: "Ghi sự kiện trong game, xem phễu và tỉ lệ quay lại D1/D7/D30.", for: ["l17", "l20", "mo1", "ec3", "track:monetization"] },

  // Thuyết trình & portfolio
  { id: "gslides", name: "Google Slides", cat: "present", price: "Miễn phí", platform: "Web", url: "https://slides.google.com", use: "Slide pitch, báo cáo playtest; làm chung và góp ý trực tiếp.", for: ["sk4", "sk3", "l17"] },
  { id: "powerpoint", name: "Microsoft PowerPoint", cat: "present", price: "Trả phí (có bản web miễn phí)", platform: "Windows, Mac, Web", url: "https://www.microsoft.com/microsoft-365/powerpoint", use: "Slide thuyết trình; nhiều công ty yêu cầu file .pptx.", for: ["sk4"] },
  { id: "canva", name: "Canva", cat: "present", price: "Có bản miễn phí", platform: "Web, Windows, Mac, điện thoại", url: "https://www.canva.com", use: "Trang portfolio, CV, ảnh bìa dự án, slide đẹp nhanh.", for: ["cr1", "sk4", "sk3"] },
  { id: "itch", name: "itch.io", cat: "present", price: "Miễn phí", platform: "Web", url: "https://itch.io", use: "Đăng game nhỏ, prototype, tham gia game jam; link chơi được cho portfolio.", for: ["cr1", "td2", "l22", "g4"] },

  // AI
  { id: "claude", name: "Claude", cat: "ai", price: "Có bản miễn phí", platform: "Web, Windows, Mac, điện thoại", url: "https://claude.ai", use: "Dán lời nhờ nhận xét (nút trong mỗi bài) để được góp ý; động não biến thể cơ chế; soát trường hợp biên.", for: ["sk6", "lane:workshop"] }
];
