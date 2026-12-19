// Mổ xẻ game là kỹ năng chung: mọi ngành đều có thêm một sản phẩm portfolio là bài mổ xẻ viết hoàn chỉnh (giai đoạn 5).
(function () {
  const ITEM = "Một bài mổ xẻ game viết hoàn chỉnh (1.500–2.500 chữ) theo phương pháp bài “Phân tích game như một designer”, nhìn từ góc ngành của bạn";
  (window.GD.tracks || []).forEach((t) => { if (!t.portfolio.includes(ITEM)) t.portfolio.push(ITEM); });
})();
