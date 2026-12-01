// English content: companion apps for practice.
window.GD_EN = window.GD_EN || {};

GD_EN.toolCats = {
  docs: { name: "Documents & notes", desc: "Writing specs, GDDs and game analysis notes." },
  sheet: { name: "Spreadsheets & simulation", desc: "Balancing stats, economies, probability, progression." },
  diagram: { name: "Diagrams & whiteboards", desc: "Drawing core loops, system diagrams, screen flows, level maps." },
  ui: { name: "Interface design", desc: "Wireframes and clickable interface prototypes." },
  story: { name: "Branching storytelling", desc: "Writing dialogue, story branches, state variables." },
  engine: { desc: "Making playable things: blockouts, mechanics, game jams." },
  tabletop: { name: "Board games & paper prototypes", desc: "Cards, rules, playtesting at the table or online." },
  pm: { name: "Task & version management", desc: "Planning work, tracking progress, saving versions." },
  test: { name: "Playtesting & data", desc: "Recording playtest sessions, surveys, player data." },
  present: { name: "Presentations & portfolio", desc: "Pitch slides, portfolio pages, publishing games." },
  ai: { name: "AI assistants", desc: "Brainstorming, reviewing specs, feedback on your work (see the “Using AI tools” lesson)." }
};

const FREE = "Free", FREE_TIER = "Has a free plan", PAID = "Paid", OSS = "Free, open source";
GD_EN.tools = {
  notion: { price: FREE_TIER, platform: "Web, Windows, Mac, mobile", use: "A wiki-style GDD with links between pages, small data tables, a store of game analysis notes." },
  gdocs: { price: FREE, use: "Writing specs and GPDs; get feedback through comments right on the document." },
  obsidian: { price: "Free (including for work, since 2/2025)", platform: "Windows, Mac, Linux, mobile", use: "Markdown notes on your machine, linking ideas; opens the .md files downloaded from this site directly." },
  gsheets: { price: FREE, use: "Cost curves, DPS/TTK, economy models, loot tables; share them so others can look along." },
  excel: { price: "Paid (free web version available)", use: "Large spreadsheets, complex formulas; many studios use it for game data tables." },
  machinations: { price: "Has a free plan (diagrams must be public)", use: "Draw source – sink – feedback loop diagrams and run simulations to see resources change over time." },
  miro: { price: FREE_TIER, use: "Whiteboard: core loops, system diagrams, quest maps, team brainstorming." },
  figjam: { price: FREE_TIER, use: "Figma's whiteboard; handy if you already use Figma for interfaces." },
  drawio: { price: FREE, use: "State machines, behavior trees, flow charts; save files locally or on Google Drive." },
  figma: { price: FREE_TIER, use: "Wireframes, HUDs, clickable menu prototypes to test with players." },
  penpot: { price: OSS, use: "A free Figma alternative: wireframes and interface prototypes." },
  twine: { price: FREE, use: "Drag-and-drop interactive stories that export to a playable web page; great for portfolios." },
  inky: { price: FREE, use: "Write branching stories like prose, with state variables; integrates with Unity." },
  yarn: { price: OSS, use: "A dialogue system for games, written as scripts; used directly in the engine." },
  articy: { price: FREE_TIER, use: "A professional tool for dialogue, quests, characters and worlds; used by many studios." },
  unity: { price: "Free (Personal: revenue and funding under $200,000/year)", use: "Prototype mechanics, block out with ProBuilder, write C#; popular for mobile and indie." },
  unreal: { price: "Free (5% royalty on gross revenue above $1 million per game)", use: "Level blockouts, Blueprint without writing code, built-in behavior trees; popular at large studios." },
  godot: { price: OSS, use: "A lightweight, quick-to-learn engine; great for 2D games and game jams." },
  gamemaker: { price: "Free for non-commercial projects (selling games needs a paid plan)", use: "Make 2D games quickly; many famous indie games were made with it." },
  pico8: { price: PAID, use: "A fantasy console with tight limits; practise cutting scope and finishing a small game." },
  tiled: { price: FREE, use: "Draw 2D tile maps; quickly lay out puzzle and platformer levels." },
  tts: { price: PAID, use: "Playtest board games online with friends, loading your own cards." },
  nandeck: { price: FREE, use: "Generate batches of cards from a spreadsheet to print for playtests." },
  trello: { price: FREE_TIER, platform: "Web, mobile", use: "Simple task boards for personal projects, game jams, a 30-day job-search plan." },
  hacknplan: { price: FREE_TIER, use: "Project management made for games, with space for design documents linked to tasks." },
  jira: { price: "Has a free plan (small teams)", use: "The task tracker many studios use; worth getting familiar with before starting a job." },
  ghdesktop: { price: FREE, use: "Use Git with buttons: commits, branches, pull requests; host your portfolio on GitHub." },
  gitlfs: { price: FREE, use: "Manage large files (images, audio, models) in a game project's Git repo." },
  obs: { price: OSS, use: "Record the screen and playtesters' faces; review where they got stuck." },
  gforms: { price: FREE, use: "Post-playtest questionnaires; results collect automatically in Google Sheets." },
  gameanalytics: { price: FREE_TIER, use: "Log in-game events, view funnels and D1/D7/D30 retention." },
  gslides: { price: FREE, use: "Pitch slides, playtest reports; collaborate and comment directly." },
  powerpoint: { price: "Paid (free web version available)", use: "Presentation slides; many companies ask for .pptx files." },
  canva: { price: FREE_TIER, platform: "Web, Windows, Mac, mobile", use: "Portfolio pages, CVs, project covers, good-looking slides fast." },
  itch: { price: FREE, use: "Publish small games and prototypes, join game jams; playable links for your portfolio." },
  claude: { price: FREE_TIER, platform: "Web, Windows, Mac, mobile", use: "Paste the review request (a button in every lesson) to get feedback; brainstorm mechanic variants; check edge cases." }
};
