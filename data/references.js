// Game nên chơi và nguồn đọc/xem thêm cho từng bài lộ trình chính.
// Với video và bài nói, ghi kèm từ khoá tìm kiếm để bạn tự tìm bản gốc.
window.GD = window.GD || {};

GD.references = {
  l01: { play: ["Bất kỳ game bạn thích: chơi lại với sổ ghi chú"], read: ["The Art of Game Design – Jesse Schell (chương đầu về vai trò designer)", "Game Design Workshop – Tracy Fullerton"] },
  l02: { play: ["Stardew Valley (vòng nông trại)", "Hades (vòng một lượt + meta)", "Tetris (vòng giây thuần tuý)"], read: ["Rules of Play – Katie Salen & Eric Zimmerman", "Tìm: “core loop game design”"] },
  l03: { play: ["Journey (cảm xúc Gắn kết, Khám phá)", "Papers, Please (cơ chế tạo cảm xúc đạo đức)"], read: ["Bài báo “MDA: A Formal Approach to Game Design and Game Research” – Hunicke, LeBlanc, Zubek (2004)"] },
  l04: { play: ["Celeste (độ khó và tuỳ chọn hỗ trợ)", "Animal Crossing: New Horizons (Kết nối, Tự chủ)"], read: ["Bài báo “Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs” – Richard Bartle (1996)", "Flow – Mihaly Csikszentmihalyi", "A Theory of Fun for Game Design – Raph Koster"] },
  l05: { play: ["Một board game đơn giản như Love Letter hoặc Codenames"], read: ["Game Design Workshop – Tracy Fullerton (các chương về prototype và playtest)"] },
  l06: { play: ["Chọn một game bạn đã phá đảo và chơi lại 30 phút đầu"], read: ["Kênh YouTube Game Maker's Toolkit – Mark Brown (tìm: “GMTK” + tên game)"] },
  l07: { play: ["Mario Kart (vật phẩm cho người đứng cuối)", "League of Legends hoặc Dota 2 (tiền thưởng hạ mạng)"], read: ["Game Mechanics: Advanced Game Design – Ernest Adams & Joris Dormans", "Công cụ Machinations (tìm: “Machinations game design”)"] },
  l08: { play: ["Super Mario Bros. 1-1 (dạy không cần chữ)", "Portal (dạy cơ chế theo từng phòng)"], read: ["Tìm: “GMTK Super Mario 3D World level design” hoặc “kishōtenketsu level design”"] },
  l09: { play: [], read: ["Tìm: “game design document template”, so sánh 3 mẫu", "Bài làm Viết GDD hoàn chỉnh trong mục Kỹ năng nghề"] },
  l10: { play: ["Slay the Spire (chi phí và giá trị lá bài)", "Hearthstone"], read: ["Game Balance – Ian Schreiber & Brenda Romero", "Tìm: “cost curve game balance”"] },
  l11: { play: ["Dark Souls (bố cục vòng lặp, đường tắt)", "Half-Life 2 (dẫn đường bằng ánh sáng)", "The Legend of Zelda: Breath of the Wild (điểm mốc)"], read: ["Level Up! – Scott Rogers", "An Architectural Approach to Level Design – Christopher Totten"] },
  l12: { play: ["Hollow Knight (thông tin trên HUD tối giản)", "The Last of Us Part II (bộ tuỳ chọn tiếp cận)"], read: ["The Gamer's Brain – Celia Hodent", "Trang Game Accessibility Guidelines (gameaccessibilityguidelines.com)"] },
  l13: { play: ["EVE Online hoặc Albion Online (kinh tế người chơi)", "Stardew Valley (nguồn và hố đơn giản)"], read: ["Game Mechanics: Advanced Game Design – Adams & Dormans (chương kinh tế)", "Tìm: “game economy sources sinks”"] },
  l14: { play: ["XCOM 2 (tỉ lệ trúng và cảm nhận)", "Genshin Impact (pity được công bố)"], read: ["Characteristics of Games – Elias, Garfield, Gutschera (phần ngẫu nhiên)", "Tìm: “input randomness output randomness”"] },
  l15: { play: ["Celeste (coyote time, input buffer)", "Vlambeer: Nuclear Throne (độ “đã”)"], read: ["Game Feel – Steve Swink", "Bài nói “Juice it or lose it” – Martin Jonasson & Petri Purho (GDC Europe 2012, xem miễn phí trên GDC Vault)", "Bài nói “The Art of Screenshake” – Jan Willem Nijman (2013)", "Bài nói “Math for Game Programmers: Building a Better Jump” – Kyle Pittman (GDC 2016, xem miễn phí trên GDC Vault)"] },
  l16: { play: ["What Remains of Edith Finch (kể chuyện bằng môi trường)", "Inside (không thoại)", "Disco Elysium (phân nhánh)"], read: ["Bài viết “Ludonarrative Dissonance in Bioshock” – Clint Hocking (2007)", "Ngôn ngữ Ink – inklestudios.com"] },
  l17: { play: [], read: ["The Gamer's Brain – Celia Hodent (nghiên cứu người dùng)", "Games User Research – Drachen, Mirza-Babaei, Nacke (biên tập)"] },
  l18: { play: [], read: ["Blood, Sweat, and Pixels – Jason Schreier (câu chuyện sản xuất game thật)", "Creativity, Inc. – Ed Catmull"] },
  l19: { play: ["God of War (2018) hoặc một game có tầm nhìn rõ: tự đoán pillar của nó"], read: ["Tìm: “design pillars game development”"] },
  l20: { play: ["Fortnite (battle pass, mùa giải)", "Một game F2P bạn đang chơi: ghi lại mọi thông báo mua hàng trong 1 tuần"], read: ["Free-to-Play – Will Luton", "Tìm: “dark patterns in games”"] },
  l21: { play: ["Rocket League (xếp hạng, ghép trận)", "Overwatch 2 (hệ thống ping)"], read: ["Tìm: “Elo rating system”, “Glicko-2”", "Tìm: “Apex Legends ping system”"] },
  l22: { play: [], read: ["The Art of Game Design – Jesse Schell (chương về đội ngũ)", "Mục Chuẩn bị đi làm trên trang này"] }
};
