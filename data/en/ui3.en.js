// English interface dictionary, part 3: stage 6 "Lên senior", the "Mổ xẻ game" and "Dự án tổng kết" lanes (2026-12).
window.GD_EN = window.GD_EN || {};
GD_EN.ui = GD_EN.ui || {};
Object.assign(GD_EN.ui, {
  "Lên senior": "Becoming senior",
  "Những gì phân biệt senior với junior: sản xuất và các mốc phát triển, ước lượng, làm việc với art, âm thanh và lập trình, thị trường, định giá, bản địa hoá và tư duy ra quyết định. Kết thúc bằng bài thi giai đoạn.": "What separates seniors from juniors: production and milestones, estimation, working with art, audio and programming, the market, pricing, localization and decision-making. Ends with a stage exam.",
  "Bài thi Giai đoạn 6 · Lên senior": "Stage 6 exam · Becoming senior",
  "Giai đoạn 6 · Lên senior": "Stage 6 · Becoming senior",
  "Giai đoạn 6: Lên senior": "Stage 6: Becoming senior",
  "Giai đoạn 6 · Ai cũng học": "Stage 6 · Everyone",
  "Mổ xẻ game": "Game teardowns",
  "◎ Mổ xẻ game": "◎ Game teardowns",
  "Mỗi bài một game nổi tiếng: quyết định thiết kế nào làm nên cái hay, vì sao, và bài học áp dụng cho game của bạn. Hai bài cuối dạy cách tự đo và tự so sánh.": "Each lesson takes one well-known game: which design decisions made it great, why, and what you can apply to your own game. The last two teach you to measure and compare games yourself.",
  "Dự án tổng kết": "Capstone projects",
  "⚑ Dự án tổng kết": "⚑ Capstone projects",
  "Làm ra game thật: một trận đánh Action RPG, một chuỗi màn giải đố, một đoạn kinh dị ngắn. Có các mốc, bảng chấm và yêu cầu playtest.": "Make real games: an Action RPG fight, a sequence of puzzle levels, a short horror section. With milestones, a scoring rubric and playtest requirements.",
  "Mở rộng (tuỳ chọn): xưởng viết cơ chế, thể loại, mổ xẻ game, dự án tổng kết, kỹ năng nghề, đi làm": "Extensions (optional): mechanics workshop, genres, game teardowns, capstone projects, professional skills, getting a job",
  "Sản xuất, làm việc với các bộ phận, thị trường, định giá, bản địa hoá": "Production, working across disciplines, market, pricing, localization",
  "31 họ thể loại và các ngách: hành động, bắn súng, kinh dị, giải đố, mô phỏng, chiến thuật, MOBA, MMO…": "31 genre families and their niches: action, shooters, horror, puzzle, simulation, strategy, MOBA, MMO…",
  "Phân tích sâu từng game nổi tiếng": "In-depth analysis of well-known games",
  "Làm ra game thật: ARPG, giải đố, kinh dị": "Make real games: ARPG, puzzle, horror",
  "Sau giai đoạn 6": "After stage 6",
  "Giai đoạn 6": "Stage 6", "Tầng 5": "Tier 5"
});
GD_EN.uiRe = GD_EN.uiRe || [];
GD_EN.uiRe.push(["(.+) \\(mở rộng\\)", (m, s) => `${window.tr ? window.tr(s) : s} (extension)`]);
Object.assign(GD_EN.ui, { "✎ Bài thi tốt nghiệp": "✎ Graduation exam", "Bài thi tốt nghiệp": "Graduation exam", "Lộ trình 6 giai đoạn": "The 6-stage path" });
GD_EN.uiRe.push(["^Lộ trình (.+ (?:Designer|Director)(?: \\(Game\\))?)$", "$1 path"]);
GD_EN.uiRe.unshift(["› Phần A · Nâng cao trọng tâm · Bài (\\d+)\/(\\d+)", "› Part A · Core advanced · Lesson $1/$2"], ["› Phần B · Chuyên sâu · Bài (\\d+)\/(\\d+)", "› Part B · Specialisation · Lesson $1/$2"]);
Object.assign(GD_EN.ui, { "Hướng:": "Track:", "bài bắt buộc đã xong": "required lessons done" });
