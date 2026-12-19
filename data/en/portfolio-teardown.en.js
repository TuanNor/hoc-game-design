// English for the shared teardown portfolio item (appended after each track's own items).
(function () {
  const ITEM = "A complete written game teardown (1,500–2,500 words) using the method from “Analysing games like a designer”, seen through your specialisation";
  const vi = (window.GD && window.GD.tracks) || [];
  vi.forEach((t) => { const e = GD_EN.tracks && GD_EN.tracks[t.id]; if (e && e.portfolio && e.portfolio.length === t.portfolio.length - 1) e.portfolio.push(ITEM); });
})();
