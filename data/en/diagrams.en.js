// English content: diagram captions and the labels drawn inside each SVG.
window.GD_EN = window.GD_EN || {};

GD_EN.diagrams = {
  l02: { cap: "The core loop repeats in the middle; the meta loop wraps around it and gives reasons to come back." },
  l03: { cap: "Designers can only tune mechanics directly; players only feel the aesthetics." },
  ps5: { cap: "Flow: challenge rises with skill, in waves, staying in the zone between anxiety and boredom." },
  l07: { cap: "A positive loop (+) amplifies itself; a negative loop (−) pulls back towards balance." },
  l08: { cap: "Difficulty rises in waves: each peak is higher than the last, with rests in between." },
  l10: { cap: "Items above the cost curve are too strong; items below it are too weak." },
  l11: { cap: "Three layouts: linear (pacing control), loop (shortcuts), hub (players choose the order)." },
  l13: { cap: "Sources pour money in, sinks drain it out. Sources outweighing sinks over time make money lose value." },
  l14: { cap: "Chance of at least one hit at a 1% rate: about 69 tries for 50%, 230 tries for 90%." },
  l15: { cap: "The three phases of an action: the longer the wind-up, the heavier the attack feels." },
  l16: { cap: "Branch and bottleneck: choices split off and converge at mandatory events, keeping content volume under control." },
  l17: { cap: "Funnel: the share of players passing each step. The sharpest drop is where to observe first." },
  sy1: { cap: "A state machine for a crop: every arrow has a transition condition." },
  en2: { cap: "Behavior tree: the Selector tries branches left to right and stops at the first that succeeds." },
  cb1: { cap: "Frame data for two attacks (60 frames = 1 second): the heavy attack pays with long startup and recovery." },
  w2: { cap: "The jump: rises to the apex in time_to_apex, falls faster than it rises (fall_gravity_mult), releasing early gives a lower jump." }
};

// Labels inside the SVGs, matched line by line.
GD_EN.diagramText = {
  "Vòng meta: mở khoá, sưu tầm, xây căn cứ": "Meta loop: unlocks, collecting, base building",
  "Khám phá": "Explore", "Chiến đấu": "Fight", "Nhận thưởng": "Get rewards", "Nâng cấp": "Upgrade",
  "Sơ đồ vòng lặp cốt lõi": "Core loop diagram",
  "luật, dữ liệu": "rules, data", "hành vi nảy sinh": "emergent behaviour", "cảm xúc": "emotions",
  "Designer nhìn từ trái sang": "Designers look from left to right", "Người chơi cảm nhận từ phải sang": "Players feel from right to left",
  "Sơ đồ MDA": "MDA diagram",
  "Kỹ năng người chơi": "Player skill", "Thử thách": "Challenge", "Vùng flow": "Flow zone",
  "Lo âu": "Anxiety", "(quá khó)": "(too hard)", "Chán": "Boredom", "(quá dễ)": "(too easy)", "Biểu đồ kênh flow": "Flow channel chart",
  "Hạ mạng": "Kills", "Vàng": "Gold", "Trang bị": "Items", "Vòng dương (+): thắng càng dễ thắng": "Positive (+): winning gets easier",
  "Đội dẫn trước": "Leading team", "Tiền thưởng": "Bounty", "trên đầu": "on their heads", "Đội sau lật kèo": "Comeback",
  "Vòng âm (−): kéo trận về cân bằng": "Negative (−): pulls back to balance", "Sơ đồ vòng phản hồi": "Feedback loop diagram",
  "Thời gian chơi": "Playtime", "Độ khó": "Difficulty", "Giới thiệu": "Introduce", "Luyện": "Practise", "Kết hợp": "Combine",
  "Thử thách (boss)": "Test (boss)", "nghỉ": "rest", "Đường cong độ khó dạng sóng": "Wave-shaped difficulty curve",
  "Chi phí": "Cost", "Giá trị": "Value", "Rìu lửa: quá mạnh": "Fire axe: too strong", "Búa choáng: quá yếu": "Stun hammer: too weak",
  "Đường cong chi phí": "Cost curve", "Biểu đồ cost curve": "Cost curve chart",
  "Tuyến tính": "Linear", "Vòng lặp": "Loop", "đường tắt": "shortcut", "Trung tâm": "Hub", "Ba kiểu bố cục màn chơi": "Three level layouts",
  "Rơi đồ": "Loot drops", "Nhiệm vụ": "Quests", "Thưởng ngày": "Daily rewards", "Tiền của": "Players'", "người chơi": "money",
  "Sửa đồ": "Repairs", "Mua vật phẩm": "Buying items", "Thuế chợ": "Market tax", "NGUỒN": "SOURCES", "HỐ": "SINKS",
  "Sơ đồ nguồn và hố": "Sources and sinks diagram",
  "Số lần thử (0–300)": "Number of tries (0–300)", "Xác suất": "Probability", "Biểu đồ xác suất tích luỹ": "Cumulative probability chart",
  "Anticipation (chuẩn bị)": "Anticipation (wind-up)", "Recovery (thu thế)": "Recovery", "↑ hit-stop vài khung khi trúng": "↑ a few frames of hit-stop on impact",
  "người chơi đọc được đòn": "players can read the attack", "bị phạt nếu đánh trượt": "punished on a miss", "Ba pha của hành động": "The three phases of an action",
  "Nhánh": "Branch", "nút thắt": "bottleneck", "Nút thắt": "Bottleneck", "Sơ đồ nhánh và nút thắt": "Branch and bottleneck diagram",
  "Mở game": "Opened game", "Xong hướng dẫn": "Finished tutorial", "Màn 1": "Level 1", "Màn 2": "Level 2", "Màn 3": "Level 3", "Màn 4": "Level 4",
  "← tụt mạnh: quan sát ở đây": "← sharp drop: observe here", "Biểu đồ phễu": "Funnel chart",
  "Hạt": "Seed", "Nảy mầm": "Sprout", "Lớn": "Growing", "Chín": "Ripe", "Héo": "Withered", "được tưới": "watered",
  "30 phút": "30 minutes", "60 phút": "60 minutes", "bỏ 2 giờ": "left 2 hours", "Máy trạng thái": "State machine",
  "Sequence → Máu thấp": "Sequence → Low health", "Sequence → Thấy địch": "Sequence → Sees enemy", "Đi tuần": "Patrol",
  "Tìm chỗ nấp": "Find cover", "Hồi máu": "Heal", "Trong tầm?": "In range?", "Tấn công": "Attack", "ưu tiên thấp nhất": "lowest priority",
  "Chém nhanh": "Quick slash", "Chém nặng": "Heavy slash",
  "giữ nút: cao 3 ô": "held: 3 tiles high", "thả sớm: thấp hơn": "released early", "lên: 0,35 giây": "up: 0.35 s",
  "rơi nhanh hơn ×1,6": "falls faster ×1.6", "Đường bay của cú nhảy": "Jump trajectory"
};
