// English content: source audit, trust labels, source catalogue and per-lesson notes.
window.GD_EN = window.GD_EN || {};

GD_EN.sourcesMeta = {
  method: "Checked document titles, authors, years, main content and figures with web searches; recalculated every calculation in the examples. The content has not yet been reviewed by an industry expert.",
  corrections: [
    ["Progression design (Systems in-depth lesson)", "The example gave a total of 64,000 XP / 20 hours for the formula 100 × level^1.5; recalculated, it is ≈ 189,000 XP / ≈ 60 hours. The example now uses 35 × level^1.5 (≈ 66,000 XP / ≈ 21 hours), with a note on how it's calculated."],
    ["Player research (UX in-depth lesson)", "“5 people is enough” was oversimplified. It now states clearly that this is Nielsen's model (2000), its assumptions and its limits for rare problems."],
    ["Shops and offers (Monetization in-depth lesson), Live ops", "Replaced a vague sentence about loot box law with verified milestones: Apple 2017, Google Play 2019, China, Belgium 2018."],
    ["Probability and randomness", "Credited the origin of the terms input / output randomness (Geoff Engelstein)."],
    ["Practice tools", "Updated terms: Unity Personal (under $200,000 revenue and funding), Unreal (5% of revenue above $1 million), GameMaker (free for non-commercial use), Obsidian (free for work too since 2/2025), Machinations (the free plan requires public diagrams)."],
    ["Game feel (references)", "Corrected the titles and venues: “Juice it or lose it” (GDC Europe 2012), “Math for Game Programmers: Building a Better Jump” (GDC 2016)."]
  ]
};

GD_EN.trustTags = {
  "goc": { name: "Has an original source", desc: "The concept has a clear author, paper or original book; the lesson is a summary." },
  "nganh": { name: "Common industry practice", desc: "A common approach in studios with no single standard; each place may do it differently." },
  "minh-hoa": { name: "Has illustrative numbers", desc: "The numbers in the examples were set by the lesson for illustration (and recalculated to be correct); they aren't industry standards." },
  "thay-doi": { name: "Information that changes", desc: "Prices, terms, laws and markets can change over time; check the official pages again." }
};

GD_EN.sourceCatalog = {
  flow: { t: "Flow: The Psychology of Optimal Experience (book)" },
  schell: { t: "The Art of Game Design: A Book of Lenses (book)" },
  fullerton: { t: "Game Design Workshop (book)" },
  rules: { t: "Rules of Play: Game Design Fundamentals (book)" },
  koster: { t: "A Theory of Fun for Game Design (book)" },
  adams: { t: "Game Mechanics: Advanced Game Design (book)" },
  machinations: { t: "Machinations – system simulation tool and pricing" },
  balance: { t: "Game Balance (book, CRC Press)" },
  coc: { t: "Characteristics of Games (book, MIT Press)" },
  swink: { t: "Game Feel: A Game Designer's Guide to Virtual Sensation (book)" },
  screenshake: { t: "The Art of Screenshake (INDIGO 2013) – summary on Game Developer" },
  hocking: { t: "Ludonarrative Dissonance in Bioshock (Click Nothing blog, 7/10/2007) – overview on Wikipedia" },
  ashwell: { t: "Standard Patterns in Choice-Based Games (branch and bottleneck)" },
  ink: { t: "Ink – a language for writing branching stories" },
  gur: { t: "Games User Research (book, Oxford University Press)", by: "Drachen, Mirza-Babaei, Nacke (eds.)" },
  hodent: { t: "The Gamer's Brain (book)" },
  sauro: { t: "Why you only need to test with five users (explained) – an analysis of the model's limits" },
  gag: { by: "a group of authors" },
  hud: { t: "Beyond the HUD: User Interfaces for Increased Player Immersion in FPS Games (thesis, Chalmers)" },
  rogers: { t: "Level Up! The Guide to Great Video Game Design (book)" },
  totten: { t: "An Architectural Approach to Level Design (book)" },
  luton: { t: "Free-to-Play: Making Money From Games You Give Away (book)" },
  lootIntl: { t: "International approaches to loot boxes (advice to the UK Gambling Commission)" },
  elo: { t: "Elo rating system (overview)" },
  schreier: { t: "Blood, Sweat, and Pixels (book)" },
  catmull: { t: "Creativity, Inc. (book)" },
  lolArmor: { t: "Armor – damage reduction formula" },
  gameAIPro: { t: "Game AI Pro (every chapter free to read)", by: "Steve Rabin (ed.)" },
  gpp: { t: "Game Programming Patterns (free web edition)" },
  sellers: { t: "Advanced Game Design: A Systems Approach (book)" },
  sylvester: { t: "Designing Games (book)" },
  murray: { t: "Hamlet on the Holodeck (book)" },
  chandler: { t: "The Game Writing Handbook (book)" },
  unity: { t: "Unity – pricing changes and Personal plan thresholds" },
  gamemaker: { t: "GameMaker – licences and pricing" },
  git: { t: "Pro Git (free book, the official Git documentation)" },
  gmtk: { t: "Game Maker's Toolkit YouTube channel" }
};

GD_EN.sourceInfo = {
  l03: { note: "The list of 8 aesthetics matches the original paper. The paper itself says the list isn't complete, and MDA has been criticised for focusing heavily on mechanics." },
  l04: { note: "Bartle's model was built for text-based online role-playing games (MUDs), so use it as a hint, as the lesson says." },
  l10: { note: "The cost curve table and its weights are illustrative numbers; the sums have been recalculated." },
  l14: { note: "Recalculated: 1 − 0.99^69 ≈ 50%; 1 − 0.9^10 ≈ 65%; a 0.5% rate averages 200 tries; with pity at try 100 the average is ≈ 79 tries; after 600 tries ≈ 5% of people still don't have it." },
  l15: { note: "The three components of game feel follow Swink's definition: real-time control, simulated space, polish. The frame values are illustrative suggestions." },
  sy2: { note: "Example corrected: the formula 100 × level^1.5 gives a total of ≈ 189,000 XP (≈ 60 hours), not 64,000 as in the earlier version. The new example uses 35 × level^1.5 (≈ 66,000 XP, ≈ 21 hours)." },
  cb3: { note: "The armour / (armour + 100) formula matches how League of Legends calculates it; the TTK calculations in the example have been recalculated." },
  mo1: { note: "The revenue and ARPDAU calculations in the example have been recalculated." },
  ux3: { note: "Corrected: the earlier version said “5 people is usually enough”; it now states the assumptions and limits of Nielsen's model." }
};
