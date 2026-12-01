// Nguồn tham khảo và mức độ tin cậy của từng bài.
// checked: đã đối chiếu bằng tìm kiếm web trong lần rà soát ghi ở GD.sourcesMeta.
window.GD = window.GD || {};

GD.sourcesMeta = {
  checkedOn: "2026-12-01",
  method: "Đối chiếu tên tài liệu, tác giả, năm, nội dung chính và các con số bằng tìm kiếm web; tính lại mọi phép tính trong ví dụ. Chưa có chuyên gia trong ngành duyệt nội dung.",
  corrections: [
    ["Thiết kế tiến trình (bài chuyên sâu Systems)", "Ví dụ ghi tổng 64.000 XP / 20 giờ cho công thức 100 × cấp^1,5; tính lại thì là ≈ 189.000 XP / ≈ 60 giờ. Đã đổi ví dụ sang 35 × cấp^1,5 (≈ 66.000 XP / ≈ 21 giờ) và ghi chú cách tính."],
    ["Nghiên cứu người chơi (bài chuyên sâu UX)", "“5 người là đủ” được viết quá đơn giản. Đã ghi rõ đây là mô hình của Nielsen (2000), các giả định của nó và giới hạn với vấn đề hiếm gặp."],
    ["Cửa hàng và ưu đãi (bài chuyên sâu Monetization), Live ops", "Thay câu chung chung về luật loot box bằng các mốc đã kiểm chứng: Apple 2017, Google Play 2019, Trung Quốc, Bỉ 2018."],
    ["Xác suất và ngẫu nhiên", "Ghi nguồn gốc thuật ngữ ngẫu nhiên đầu vào / đầu ra (Geoff Engelstein)."],
    ["Công cụ thực hành", "Cập nhật điều khoản: Unity Personal (dưới 200.000 USD doanh thu và vốn), Unreal (5% phần doanh thu vượt 1 triệu USD), GameMaker (miễn phí phi thương mại), Obsidian (miễn phí cả cho công việc từ 2/2025), Machinations (gói miễn phí phải để sơ đồ công khai)."],
    ["Game feel (tham khảo)", "Ghi đúng tên và nơi trình bày: “Juice it or lose it” (GDC Europe 2012), “Math for Game Programmers: Building a Better Jump” (GDC 2016)."]
  ]
};

// Nhãn mức độ tin cậy
GD.trustTags = {
  "goc": { name: "Có tài liệu gốc", desc: "Khái niệm có tác giả, bài báo hoặc sách gốc rõ ràng; bài học là bản tóm tắt.", cls: "ok" },
  "nganh": { name: "Thực hành phổ biến trong ngành", desc: "Cách làm hay gặp ở các studio, không có một chuẩn duy nhất; mỗi nơi có thể làm khác.", cls: "" },
  "minh-hoa": { name: "Có số liệu minh hoạ", desc: "Các con số trong ví dụ do bài đặt ra để minh hoạ (đã tính lại cho đúng), không phải số chuẩn của ngành.", cls: "" },
  "thay-doi": { name: "Thông tin dễ thay đổi", desc: "Giá, điều khoản, luật, thị trường có thể đổi theo thời gian; kiểm tra lại trang chính thức.", cls: "warn" }
};

// Danh mục nguồn dùng chung. checked = đã đối chiếu trong lần rà soát.
const S = {
  mda: { t: "MDA: A Formal Approach to Game Design and Game Research", by: "Hunicke, LeBlanc, Zubek", y: 2004, url: "https://users.cs.northwestern.edu/~hunicke/MDA.pdf", checked: true },
  bartle: { t: "Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs", by: "Richard Bartle", y: 1996, url: "https://mud.co.uk/richard/hcds.htm", checked: true },
  sdtGames: { t: "The Motivational Pull of Video Games: A Self-Determination Theory Approach (Motivation and Emotion 30)", by: "Ryan, Rigby, Przybylski", y: 2006, url: "https://link.springer.com/article/10.1007/s11031-006-9051-8", checked: true },
  flow: { t: "Flow: The Psychology of Optimal Experience (sách)", by: "Mihaly Csikszentmihalyi", y: 1990 },
  schell: { t: "The Art of Game Design: A Book of Lenses (sách)", by: "Jesse Schell", y: 2008 },
  fullerton: { t: "Game Design Workshop (sách)", by: "Tracy Fullerton" },
  rules: { t: "Rules of Play: Game Design Fundamentals (sách)", by: "Katie Salen, Eric Zimmerman", y: 2003 },
  koster: { t: "A Theory of Fun for Game Design (sách)", by: "Raph Koster", y: 2004 },
  adams: { t: "Game Mechanics: Advanced Game Design (sách)", by: "Ernest Adams, Joris Dormans", y: 2012 },
  machinations: { t: "Machinations – công cụ mô phỏng hệ thống và bảng giá", by: "Machinations.io", url: "https://machinations.io/pricing", checked: true },
  balance: { t: "Game Balance (sách, CRC Press)", by: "Ian Schreiber, Brenda Romero", y: 2021, url: "https://www.taylorfrancis.com/books/9781315156422", checked: true },
  coc: { t: "Characteristics of Games (sách, MIT Press)", by: "Elias, Garfield, Gutschera", y: 2012, url: "https://www.penguinrandomhouse.com/books/655769/characteristics-of-games-by-george-skaff-elias-richard-garfield-and-k-robert-gutschera-foreword-by-eric-zimmerman-and-peter-whitley", checked: true },
  engelstein: { t: "White, Brown, and Pink: The Flavors of Tabletop Game Randomness (GDC, Board Game Design Day)", by: "Geoff Engelstein", url: "https://gdcvault.com/play/1024920", checked: true },
  swink: { t: "Game Feel: A Game Designer's Guide to Virtual Sensation (sách)", by: "Steve Swink", y: 2008, url: "https://en.wikipedia.org/wiki/Game_feel", checked: true },
  juice: { t: "Juice It or Lose It (GDC Europe 2012)", by: "Martin Jonasson, Petri Purho", y: 2012, url: "https://gdcvault.com/play/1016487", checked: true },
  screenshake: { t: "The Art of Screenshake (INDIGO 2013) – bài tóm tắt trên Game Developer", by: "Jan Willem Nijman", y: 2013, url: "https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games", checked: true },
  jump: { t: "Math for Game Programmers: Building a Better Jump (GDC 2016)", by: "Kyle Pittman", y: 2016, url: "https://gdcvault.com/play/1023148", checked: true },
  hocking: { t: "Ludonarrative Dissonance in Bioshock (blog Click Nothing, 7/10/2007) – tổng hợp trên Wikipedia", by: "Clint Hocking", y: 2007, url: "https://en.wikipedia.org/wiki/Ludonarrative_dissonance", checked: true },
  ashwell: { t: "Standard Patterns in Choice-Based Games (nhánh – nút thắt)", by: "Sam Kabo Ashwell", url: "https://ifwiki.org/Standard_Patterns_in_Choice-Based_Games", checked: true },
  ink: { t: "Ink – ngôn ngữ viết truyện phân nhánh", by: "inkle", url: "https://www.inklestudios.com/ink/" },
  gur: { t: "Games User Research (sách, Oxford University Press)", by: "Drachen, Mirza-Babaei, Nacke (biên tập)", y: 2018, checked: true },
  hodent: { t: "The Gamer's Brain (sách)", by: "Celia Hodent", y: 2017 },
  nielsen: { t: "Why You Only Need to Test with 5 Users", by: "Jakob Nielsen", y: 2000, url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/", checked: true },
  sauro: { t: "Why you only need to test with five users (explained) – phân tích giới hạn của mô hình", by: "Jeff Sauro, MeasuringU", url: "https://measuringu.com/five-users/", checked: true },
  gag: { t: "Game Accessibility Guidelines", by: "nhóm tác giả", url: "https://gameaccessibilityguidelines.com" },
  hud: { t: "Beyond the HUD: User Interfaces for Increased Player Immersion in FPS Games (luận văn, Chalmers)", by: "Erik Fagerholt, Magnus Lorentzon", y: 2009, url: "https://publications.lib.chalmers.se/records/fulltext/111921.pdf", checked: true },
  rogers: { t: "Level Up! The Guide to Great Video Game Design (sách)", by: "Scott Rogers" },
  totten: { t: "An Architectural Approach to Level Design (sách)", by: "Christopher W. Totten", y: 2014, url: "https://www.routledge.com/An-Architectural-Approach-to-Level-Design/Totten/p/book/9780815361367", checked: true },
  luton: { t: "Free-to-Play: Making Money From Games You Give Away (sách)", by: "Will Luton", y: 2013, url: "https://www.oreilly.com/library/view/free-to-play-making-money/9780133411263/", checked: true },
  appleOdds: { t: "Apple Now Requires Disclosure of Loot Box Odds", by: "Fenwick", y: 2017, url: "https://www.fenwick.com/insights/publications/apple-now-requires-disclosure-of-loot-box-odds", checked: true },
  lootIntl: { t: "International approaches to loot boxes (tư vấn cho UK Gambling Commission)", by: "ABSG", url: "https://www.gamblingcommission.gov.uk/guidance/lootboxes-advice-to-the-gambling-commission-from-absg/international-approaches-lootboxes-advice-to-the-gambling-commission-from", checked: true },
  elo: { t: "Elo rating system (tổng quan)", by: "Wikipedia", url: "https://en.wikipedia.org/wiki/Elo_rating_system" },
  schreier: { t: "Blood, Sweat, and Pixels (sách)", by: "Jason Schreier", y: 2017 },
  catmull: { t: "Creativity, Inc. (sách)", by: "Ed Catmull", y: 2014 },
  lolArmor: { t: "Armor – công thức giảm sát thương", by: "League of Legends Wiki", url: "https://wiki.leagueoflegends.com/en-us/Armor", checked: true },
  gameAIPro: { t: "Game AI Pro (toàn bộ chương đọc miễn phí)", by: "Steve Rabin (biên tập)", url: "https://www.gameaipro.com/", checked: true },
  gpp: { t: "Game Programming Patterns (bản web miễn phí)", by: "Robert Nystrom", url: "https://gameprogrammingpatterns.com/", checked: true },
  sellers: { t: "Advanced Game Design: A Systems Approach (sách)", by: "Michael Sellers", y: 2018 },
  sylvester: { t: "Designing Games (sách)", by: "Tynan Sylvester", y: 2013 },
  murray: { t: "Hamlet on the Holodeck (sách)", by: "Janet Murray", y: 1997 },
  chandler: { t: "The Game Writing Handbook (sách)", by: "Rafael Chandler", y: 2007, checked: true },
  unity: { t: "Unity – thay đổi bảng giá và ngưỡng gói Personal", by: "Unity", url: "https://unity.com/products/pricing-updates", checked: true },
  gamemaker: { t: "GameMaker – giấy phép và giá", by: "GameMaker", url: "https://gamemaker.io/en/get", checked: true },
  obsidian: { t: "Obsidian is now free for work", by: "Obsidian", y: 2025, url: "https://obsidian.md/blog/free-for-work/", checked: true },
  git: { t: "Pro Git (sách miễn phí, tài liệu chính thức của Git)", by: "Scott Chacon, Ben Straub", url: "https://git-scm.com/book" },
  gitlfs: { t: "Git Large File Storage", by: "GitHub", url: "https://git-lfs.com" },
  gmtk: { t: "Kênh YouTube Game Maker's Toolkit", by: "Mark Brown", url: "https://www.youtube.com/@GMTK" }
};
GD.sourceCatalog = S;

// Nguồn và nhãn cho từng bài (bài không có trong danh sách dùng nhãn mặc định theo nhóm)
GD.sourceInfo = {
  l01: { tags: ["nganh"], src: [S.schell, S.fullerton] },
  l02: { tags: ["goc", "nganh"], src: [S.rules, S.adams, S.schell] },
  l03: { tags: ["goc"], src: [S.mda], note: "Danh sách 8 loại cảm xúc khớp với bài báo gốc. Bài báo cũng tự nói danh sách này chưa đầy đủ, và MDA bị phê bình vì tập trung nhiều vào cơ chế." },
  l04: { tags: ["goc"], src: [S.bartle, S.sdtGames, S.flow, S.koster], note: "Mô hình Bartle được xây cho game nhập vai trực tuyến dạng chữ (MUD), nên dùng như gợi ý, đúng như bài đã ghi." },
  l05: { tags: ["nganh"], src: [S.fullerton, S.schell] },
  l06: { tags: ["nganh"], src: [S.gmtk, S.schell] },
  l07: { tags: ["goc"], src: [S.adams, S.machinations] },
  l08: { tags: ["nganh"], src: [S.rogers, S.gmtk] },
  l09: { tags: ["nganh"], src: [S.rogers, S.schell] },
  l10: { tags: ["goc", "minh-hoa"], src: [S.balance], note: "Bảng cost curve và các trọng số là số minh hoạ; các phép cộng đã được tính lại." },
  l11: { tags: ["nganh"], src: [S.rogers, S.totten] },
  l12: { tags: ["nganh"], src: [S.hodent, S.gag, S.hud] },
  l13: { tags: ["goc", "minh-hoa"], src: [S.adams, S.machinations, S.balance] },
  l14: { tags: ["goc"], src: [S.engelstein, S.coc], note: "Đã tính lại: 1 − 0,99^69 ≈ 50%; 1 − 0,9^10 ≈ 65%; tỉ lệ 0,5% trung bình 200 lần; có bảo hiểm ở lần 100 thì trung bình ≈ 79 lần; sau 600 lần vẫn ≈ 5% người chưa có." },
  l15: { tags: ["goc", "minh-hoa"], src: [S.swink, S.juice, S.screenshake, S.jump], note: "Ba thành phần của game feel theo định nghĩa của Swink: điều khiển thời gian thực, không gian mô phỏng, đánh bóng. Các thông số khung hình là gợi ý minh hoạ." },
  l16: { tags: ["goc"], src: [S.hocking, S.ashwell, S.ink, S.murray] },
  l17: { tags: ["goc", "nganh"], src: [S.gur, S.hodent, S.nielsen] },
  l18: { tags: ["nganh"], src: [S.schreier, S.catmull, S.schell] },
  l19: { tags: ["nganh"], src: [S.schell] },
  l20: { tags: ["nganh", "thay-doi"], src: [S.luton, S.appleOdds, S.lootIntl] },
  l21: { tags: ["goc", "nganh"], src: [S.elo] },
  l22: { tags: ["nganh", "thay-doi"], src: [S.schell] },

  sy1: { tags: ["nganh", "minh-hoa"], src: [S.gpp, S.sellers] },
  sy2: { tags: ["nganh", "minh-hoa"], src: [S.balance], note: "Đã sửa ví dụ: công thức 100 × cấp^1,5 cho tổng ≈ 189.000 XP (≈ 60 giờ), không phải 64.000 như bản trước. Ví dụ mới dùng 35 × cấp^1,5 (≈ 66.000 XP, ≈ 21 giờ)." },
  sy3: { tags: ["nganh"], src: [S.sellers, S.sylvester, S.machinations] },
  cb1: { tags: ["nganh", "minh-hoa"], src: [S.swink] },
  cb3: { tags: ["goc", "minh-hoa"], src: [S.lolArmor, S.balance], note: "Công thức giáp / (giáp + 100) khớp với cách League of Legends tính; các phép tính TTK trong ví dụ đã được tính lại." },
  ec1: { tags: ["nganh", "minh-hoa"], src: [S.adams, S.machinations] },
  ec2: { tags: ["nganh", "minh-hoa"], src: [S.balance] },
  mo1: { tags: ["nganh", "minh-hoa"], src: [S.luton], note: "Phép tính doanh thu và ARPDAU trong ví dụ đã được tính lại." },
  mo3: { tags: ["nganh", "thay-doi"], src: [S.appleOdds, S.lootIntl, S.luton] },
  lv1: { tags: ["nganh", "minh-hoa"], src: [S.rogers, S.totten] },
  lv2: { tags: ["nganh"], src: [S.totten, S.rogers] },
  en2: { tags: ["nganh"], src: [S.gameAIPro] },
  en3: { tags: ["nganh"], src: [S.gameAIPro] },
  ux2: { tags: ["goc"], src: [S.hud, S.hodent] },
  ux3: { tags: ["goc", "nganh"], src: [S.nielsen, S.sauro, S.gag, S.gur], note: "Đã sửa: bản trước viết “5 người thường đủ”; giờ ghi rõ giả định và giới hạn của mô hình Nielsen." },
  na2: { tags: ["nganh"], src: [S.chandler] },
  na3: { tags: ["goc"], src: [S.ashwell, S.ink] },
  td1: { tags: ["nganh"], src: [S.gpp] },
  sk1: { tags: ["nganh"], src: [S.git, S.gitlfs] },
  w7: { tags: ["nganh", "minh-hoa", "thay-doi"], src: [S.appleOdds, S.lootIntl, S.coc] }
};

// Nhãn mặc định khi bài không có thông tin riêng
GD.defaultTrust = { track: ["nganh", "minh-hoa"], workshop: ["nganh", "minh-hoa"], genre: ["nganh"], soft: ["nganh"], career: ["nganh", "thay-doi"], core: ["nganh"] };
