// Nguồn cho chương Tâm lý người chơi. Chỉ ghi link khi chắc chắn; nghiên cứu khoa học ghi tác giả, năm, tạp chí để tự tra.
window.GD = window.GD || {};
(function () {
  const S = GD.sourceCatalog;
  if (!S) return;
  Object.assign(S, {
    simons: { t: "Gorillas in our midst: sustained inattentional blindness for dynamic events (tạp chí Perception)", by: "Daniel Simons, Christopher Chabris", y: 1999 },
    nielsenTime: { t: "Response Times: The 3 Important Limits", by: "Jakob Nielsen", y: 1993, url: "https://www.nngroup.com/articles/response-times-3-important-limits/" },
    tf2: { t: "Stylization with a Purpose: The Illustrative World of Team Fortress 2 (NPAR)", by: "Jason Mitchell, Moby Francke, Dhabih Eng", y: 2007 },
    miller56: { t: "The magical number seven, plus or minus two (Psychological Review)", by: "George A. Miller", y: 1956 },
    cowan: { t: "The magical number 4 in short-term memory (Behavioral and Brain Sciences)", by: "Nelson Cowan", y: 2001 },
    sweller: { t: "Cognitive load during problem solving: effects on learning (Cognitive Science)", by: "John Sweller", y: 1988 },
    fitts: { t: "Human Performance (sách)", by: "Paul Fitts, Michael Posner", y: 1967 },
    ebbinghaus: { t: "Về trí nhớ (Über das Gedächtnis)", by: "Hermann Ebbinghaus", y: 1885 },
    lepper: { t: "Undermining children's intrinsic interest with extrinsic reward (Journal of Personality and Social Psychology)", by: "Mark Lepper, David Greene, Richard Nisbett", y: 1973 },
    deci99: { t: "A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation (Psychological Bulletin)", by: "Edward Deci, Richard Koestner, Richard Ryan", y: 1999 },
    quantic: { t: "Gamer Motivation Model – Quantic Foundry", by: "Nick Yee, Quantic Foundry", url: "https://quanticfoundry.com/" },
    ferster: { t: "Schedules of Reinforcement (sách)", by: "Charles Ferster, B. F. Skinner", y: 1957 },
    schultz: { t: "A neural substrate of prediction and reward (Science)", by: "Wolfram Schultz, Peter Dayan, P. Read Montague", y: 1997 },
    chenFlow: { t: "Flow in Games (luận văn thạc sĩ, USC)", by: "Jenova Chen", y: 2006 },
    lazzaro: { t: "Why We Play Games: Four Keys to More Emotion Without Story", by: "Nicole Lazzaro", y: 2004 },
    peakEnd: { t: "Patients' memories of painful medical treatments (Pain)", by: "Donald Redelmeier, Daniel Kahneman", y: 1996 },
    l4d: { t: "The AI Systems of Left 4 Dead (bài nói)", by: "Michael Booth, Valve", y: 2009 },
    prospect: { t: "Prospect Theory: An Analysis of Decision under Risk (Econometrica)", by: "Daniel Kahneman, Amos Tversky", y: 1979 },
    endowment: { t: "Experimental Tests of the Endowment Effect and the Coase Theorem (Journal of Political Economy)", by: "Daniel Kahneman, Jack Knetsch, Richard Thaler", y: 1990 },
    ikea: { t: "The IKEA effect: When labor leads to love (Journal of Consumer Psychology)", by: "Michael Norton, Daniel Mochon, Dan Ariely", y: 2012 },
    nearMiss: { t: "Gambling near-misses enhance motivation to gamble and recruit win-related brain circuitry (Neuron)", by: "Luke Clark và cộng sự", y: 2009 },
    meier: { t: "The Psychology of Game Design (Everything You Know Is Wrong), GDC", by: "Sid Meier", y: 2010 }
  });
  Object.assign(GD.sourceInfo, {
    ps1: { tags: ["goc"], src: [S.simons, S.nielsenTime, S.tf2, S.hodent], note: "Mù do không chú ý được lặp lại nhiều lần. Ngưỡng 0,1 giây là quy ước thực hành từ nghiên cứu giao diện, không phải định luật." },
    ps2: { tags: ["goc"], src: [S.cowan, S.miller56, S.sweller, S.fitts, S.ebbinghaus, S.hodent], note: "Con số 7 ± 2 đã được các nghiên cứu sau điều chỉnh xuống khoảng 4 cụm. Thuyết tải nhận thức đến từ nghiên cứu giáo dục, áp dụng cho game là suy rộng." },
    ps3: { tags: ["goc"], src: [S.sdtGames, S.lepper, S.deci99, S.quantic, S.bartle], note: "Mức độ phần thưởng làm hỏng niềm vui còn được tranh luận; hướng chung (thưởng vật chất hứa trước làm giảm động lực nội tại) được nhiều tổng hợp ủng hộ." },
    ps4: { tags: ["goc", "thay-doi"], src: [S.ferster, S.schultz, S.appleOdds, S.lootIntl], note: "Nghiên cứu lỗi dự đoán phần thưởng làm trên khỉ; áp dụng vào người chơi là suy rộng hợp lý nhưng đơn giản hoá. Luật về loot box thay đổi theo thời gian." },
    ps5: { tags: ["goc"], src: [S.flow, S.chenFlow, S.lazzaro, S.peakEnd, S.l4d, S.mda], note: "Quy luật Yerkes–Dodson được nhắc như hình ảnh gợi ý, bằng chứng gốc hẹp. Mô tả đạo diễn AI của Left 4 Dead theo bài nói của Valve." },
    ps6: { tags: ["goc", "nganh"], src: [S.prospect, S.endowment, S.ikea, S.nearMiss, S.meier], note: "Hệ số “mất mát nặng gấp khoảng hai lần” là ước lượng, còn tranh luận. Chuyện “rested XP” của World of Warcraft là giai thoại phổ biến trong ngành, chưa tìm được tài liệu gốc của Blizzard." }
  });
})();
