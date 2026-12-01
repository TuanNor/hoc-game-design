// English content: specialisation clusters, tracks and the "find your direction" quiz.
window.GD_EN = window.GD_EN || {};

GD_EN.clusters = {
  systems: { name: "Systems & Numbers", desc: "Working with rules, formulas, spreadsheets and data." },
  space: { name: "Space & Experience", desc: "Working with levels, enemies, interfaces and how players feel." },
  story: { name: "Story & Content", desc: "Working with worlds, characters, quests and large volumes of content." },
  tech: { name: "Technical", desc: "The bridge between design and code: scripting, tools, prototypes." },
  lead: { name: "Leadership", desc: "Keeping the vision, coordinating the team and owning the quality of the whole game." }
};

GD_EN.tracks = {
  systems: {
    tagline: "The architect of the rules",
    desc: "Designs connected systems such as progression, crafting, skills and AI behaviour; makes sure they work together and scale as the game grows.",
    daily: ["Write system specs and data-flow diagrams", "Build formulas and simulation spreadsheets", "Work with programmers on data structures", "Analyse playtest data to tune parameters"],
    skills: ["Systems thinking, source–sink diagrams", "Advanced spreadsheets (functions, simulation)", "Basic probability and statistics", "Rigorous documents that cover edge cases"],
    tools: ["Excel / Google Sheets", "Machinations (system simulation)", "Basic Python", "Engines: Unity, Unreal"],
    niches: [
      { desc: "Experience curves, levels, unlocks, skill trees." },
      { desc: "Crafting recipes, item attributes, affixes, rarity." },
      { desc: "NPC behaviour rules: perception, decision-making, reactions." },
      { desc: "Simulation systems: weather, ecology, society, traffic." },
      { desc: "Systems outside matches: collecting, bases, seasons." }
    ],
    levels: [
      { items: ["Enter and check data according to the spec", "Tune parameters based on feedback", "Write specs for small features"] },
      { items: ["Own a complete system", "Build predictive spreadsheet models", "Design how systems talk to each other"] },
      { items: ["Architect the game's whole systems layer", "Set data standards and the balancing process", "Mentor other designers"] }
    ],
    portfolio: ["A system document with diagrams and spreadsheets", "A 50-level progression simulation with reasoning", "A reverse-engineering of a well-known game's system"],
    reads: ["Advanced Game Design: A Systems Approach – Michael Sellers", "Game Mechanics: Advanced Game Design – Adams & Dormans", "Designing Games – Tynan Sylvester"]
  },
  combat: {
    tagline: "The one who gives every hit its weight",
    desc: "Designs everything related to combat: character move sets, weapons, enemies, bosses, the feel of impacts and the balance of power.",
    daily: ["Tune attack frames, hitboxes and cooldowns", "Design move sets and combos", "Work with animators and VFX so hits have impact", "Playtest, record and analyse frame by frame"],
    skills: ["Game feel: anticipation, hit-stop, recovery", "Reading frame data", "Designing counterplay: attack – defend – dodge", "Balancing TTK and DPS"],
    tools: ["Engines (Unreal Blueprint, Unity)", "Combat data spreadsheets", "Slow-motion and frame analysis tools"],
    niches: [
      { desc: "Slashing, combos, dodging and parrying in action games." },
      { desc: "Recoil, spread, TTK, how weapons feel." },
      { desc: "Turn-based combat, grids, calculated actions." },
      { desc: "Boss phases, telegraphs, arenas." },
      { desc: "Frame advantage, move sets, 1v1 balance." }
    ],
    levels: [
      { items: ["Enter weapon and enemy data", "Tune attack parameters as directed", "Build enemy variants from existing templates"] },
      { items: ["Design a complete move set for a character", "Design new bosses and enemies", "Balance an entire weapon system"] },
      { items: ["Define the game's combat identity", "Design the combat framework the whole team uses", "Guide animators and designers on feel"] }
    ],
    portfolio: ["A combat prototype video with frame-by-frame commentary", "A spec for one character's move set", "A 3-phase boss design"],
    reads: ["Game Feel – Steve Swink", "GDC talks on combat design (GDC Vault)"]
  },
  economy: {
    tagline: "The keeper of every reward's value",
    desc: "Designs and runs the flow of resources: currencies, prices, rewards, shops, trading; keeps rewards meaningful.",
    daily: ["Model sources and sinks per player type", "Price items and rewards", "Monitor inflation and trading data", "Propose adjustments after each update"],
    skills: ["Economic modelling and forecasting", "Statistics and data analysis", "Pricing psychology", "Basic SQL"],
    tools: ["Advanced Excel", "SQL, BI tools (data dashboards)", "Machinations"],
    niches: [
      { desc: "Designing currencies and price lists." },
      { desc: "Loot tables, rarity, reward pacing." },
      { desc: "Economies with player trading, fighting bots." },
      { desc: "Odds, pity, publishing odds as regulations require." }
    ],
    levels: [
      { items: ["Update price and reward tables", "Check spending data", "Report weekly metrics"] },
      { items: ["Design the economy of a mode or season", "Build forecasting models", "Propose new sinks"] },
      { items: ["Own the whole game's economy", "Connect the economy with monetisation and live ops", "Set up data monitoring processes"] }
    ],
    portfolio: ["A 90-day economy model with charts", "An inflation analysis of a game with a market", "A loot table design with pity"],
    reads: ["Game Mechanics: Advanced Game Design – Adams & Dormans", "Articles on game economies on Game Developer"]
  },
  monetization: {
    tagline: "Keeping the game alive and healthy for years",
    desc: "Designs how the game makes money and runs after launch: events, battle passes, shops, content cadence, player retention.",
    daily: ["Schedule events and seasons", "Design bundles, offers, battle passes", "Read revenue and retention metrics", "Run A/B tests"],
    skills: ["Understanding metrics: ARPDAU, LTV, retention, conversion", "Event design", "Player psychology and ethics", "Data analysis"],
    tools: ["Data dashboards", "A/B testing tools", "Live ops calendar spreadsheets"],
    niches: [
      { desc: "Shops, bundles, pricing, converting players to payers." },
      { desc: "Time-limited events with special rules." },
      { desc: "Season structure, reward tiers, quest cadence." },
      { desc: "Logins, daily quests, notifications, bringing players back." }
    ],
    levels: [
      { items: ["Configure events from templates", "Check rewards", "Track event metrics"] },
      { items: ["Design new events", "Design battle passes", "Run and read A/B tests"] },
      { items: ["A year-long operations strategy", "Balancing revenue against experience", "Setting ethical monetisation principles"] }
    ],
    portfolio: ["An 8-week season plan", "An analysis of a F2P game's shop", "An event proposal with success metrics"],
    reads: ["Free-to-Play: Making Money From Games You Give Away – Will Luton", "Industry reports from game analytics companies"]
  },
  level: {
    tagline: "The storyteller of space",
    desc: "Designs and builds levels: layout, movement flow, pacing, placement of enemies and rewards, guiding the player.",
    daily: ["Draw maps and build blockouts", "Place enemies, items, save points", "Playtest and adjust the flow", "Work with environment artists"],
    skills: ["Spatial layout and scale", "Guiding with light, landmarks and colour", "Pacing and scripted events", "Basic scripting in an engine"],
    tools: ["Unreal Engine, Unity", "The engine's level editing tools", "Diagramming software"],
    niches: [
      { desc: "Combat spaces: cover, flanking routes, verticality." },
      { desc: "Placing points of interest, content density, free movement." },
      { desc: "Balanced PvP maps, lanes, choke points, sight lines." },
      { desc: "Puzzle and jumping levels, teaching mechanics through space." },
      { desc: "Large world structure, linking areas, shortcuts." }
    ],
    levels: [
      { items: ["Build blockouts from an existing map", "Place items and enemies", "Fix stuck spots and falls out of the map"] },
      { items: ["Own a complete level", "Script events within the level", "Design pacing for a whole chapter"] },
      { items: ["Set size standards and spatial language", "Design the world structure", "Mentor other level designers"] }
    ],
    portfolio: ["2–3 playable levels (mod or engine)", "Images from map → blockout → finished version", "Heatmaps and notes after a playtest"],
    reads: ["Level Up! – Scott Rogers", "An Architectural Approach to Level Design – Christopher Totten"]
  },
  encounter: {
    tagline: "The director of every fight",
    desc: "Designs enemies, AI behaviour and how they combine into fights with pacing and many ways to solve them.",
    daily: ["Design enemy roles (tank, ranged, harasser)", "Stage enemy waves and spawn points", "Tune AI behaviour with behavior trees", "Playtest many approaches"],
    skills: ["Designing roles and counterplay", "Behavior trees, state machines", "Reading tension pacing", "Working with level designers"],
    tools: ["Behavior trees in Unreal / Unity", "AI debugging tools", "Enemy stat spreadsheets"],
    niches: [
      { desc: "An enemy roster with clear roles and readable telegraphs." },
      { desc: "Combining enemies, waves and space into well-paced fights." },
      { desc: "Behaviour of companions, enemies and everyday NPCs." },
      { desc: "Sight, hearing, alertness, escape routes." }
    ],
    levels: [
      { items: ["Place enemies according to the design", "Tune AI parameters", "Report behaviour bugs"] },
      { items: ["Design the enemy roster for an area", "Stage large fights", "Write behavior trees"] },
      { items: ["Set the enemy language for the whole game", "Design systemic AI", "Coordinate several teams"] }
    ],
    portfolio: ["Video of 3 encounters with staging diagrams", "An enemy roster and roles document", "An annotated behavior tree"],
    reads: ["Game AI Pro (anthology, free to read online)", "GDC talks on encounter design"]
  },
  ux: {
    tagline: "The one who makes games easy to understand",
    desc: "Designs interfaces, menu flows, HUDs, tutorials and the overall experience so players understand quickly, act with few steps and don't get confused.",
    daily: ["Draw wireframes and screen flows", "Build interface prototypes", "Run usability tests", "Work with UI artists and UI programmers"],
    skills: ["Information architecture", "Wireframes, interactive prototypes", "User research", "Accessibility"],
    tools: ["Figma", "Engine UI (UMG, UI Toolkit)", "Playtest recording tools"],
    niches: [
      { desc: "In-match information: health, ammo, minimap, indicators." },
      { desc: "Inventory, shops, settings, multi-screen flows." },
      { desc: "First-time experience, tutorials, teaching mechanics." },
      { desc: "Research design, playtests, behaviour analysis." },
      { desc: "Accessibility options for players with disabilities." }
    ],
    levels: [
      { items: ["Draw wireframes on request", "Update existing screens", "Log usability problems"] },
      { items: ["Own the UI flow of a feature", "Run usability tests", "Design the FTUE"] },
      { items: ["Build a UI design system", "Set UX standards for the whole game", "Lead player research"] }
    ],
    portfolio: ["A case study redesigning a game's UI, with before/after", "A Figma prototype of an inventory flow", "A usability test report"],
    reads: ["The Gamer's Brain – Celia Hodent", "Game Accessibility Guidelines (online guide)"]
  },
  narrative: {
    tagline: "The one who weaves the story into gameplay",
    desc: "Decides how the story is told in the game: structure, dialogue, choices, environments; makes sure the story and the rules say the same thing.",
    daily: ["Write the story and quest structure", "Write dialogue and in-game text", "Design branching and state variables", "Work with level, cinematics and audio"],
    skills: ["Story structure, characters", "Writing concise dialogue", "Designing branches", "Understanding gameplay to avoid dissonance"],
    tools: ["Twine, Ink, Yarn Spinner", "Articy:draft", "The engine's dialogue tools"],
    niches: [
      { desc: "Writing dialogue, text, item descriptions." },
      { desc: "Branching stories, choices with consequences." },
      { desc: "Telling stories through spatial layout and objects." },
      { desc: "History, cultures, factions, the rules of the world." },
      { desc: "Staging cutscenes, visual storytelling rhythm." }
    ],
    levels: [
      { items: ["Write side dialogue and item descriptions", "Enter dialogue into the tools", "Check story logic errors"] },
      { items: ["Own a storyline or chapter", "Design branching", "Coordinate scene staging"] },
      { items: ["Set the voice and the world", "Architect the narrative of the whole game", "Mentor writers"] }
    ],
    portfolio: ["A short interactive game made with Twine / Ink", "Dialogue samples for many situations", "A world document with maps and factions"],
    reads: ["The Game Writing Handbook – Rafael Chandler", "Hamlet on the Holodeck – Janet Murray"]
  },
  quest: {
    tagline: "The one who gives players a reason to go",
    desc: "Designs quests: objectives, steps, rewards, branches; combines story, levels and systems into experiences with a beginning and an end.",
    daily: ["Write quest designs", "Script quest logic in the engine", "Set objectives and markers", "Test cases where players break the flow"],
    skills: ["Quest structure and pacing", "Scripting, state logic", "Combining several systems", "Writing clear objectives"],
    tools: ["The engine's quest tools", "Visual scripting", "Flow diagrams"],
    niches: [
      { desc: "The main storyline, big dramatic beats." },
      { desc: "Side quests with their own stories and small surprises." },
      { desc: "Quests with many solutions in an open world." },
      { desc: "Quests generated automatically from templates and systems." }
    ],
    levels: [
      { items: ["Script simple quests", "Fix quest flow bugs", "Place markers"] },
      { items: ["Design quest chains", "Branching quests", "Coordinate narrative and level design"] },
      { items: ["The quest structure of the whole game", "Quest tools and templates for the team", "Quality review"] }
    ],
    portfolio: ["One complete quest in a mod / engine", "A quest document with a branch diagram", "An analysis of a great side quest from a game"],
    reads: ["GDC talks on quest design", "Level Up! – Scott Rogers (the quest chapters)"]
  },
  content: {
    tagline: "The one who fills the world",
    desc: "Produces large volumes of content within system templates: items, cards, skills, enemies, template-based levels; keeps quality and variety high.",
    daily: ["Create item, skill and card data", "Write names and descriptions", "Check balance within the system's templates", "Make content for updates"],
    skills: ["Working with structured data", "Creativity within constraints", "Writing short", "Meticulous and consistent"],
    tools: ["Spreadsheets, content databases", "The engine's internal tools", "Version control tools"],
    niches: [
      { desc: "Designing cards for card games and expansions." },
      { desc: "Weapons, gear and skills built from templates." },
      { desc: "Content for each update and event." },
      { desc: "Producing hundreds of puzzles along a difficulty curve." }
    ],
    levels: [
      { items: ["Enter content from templates", "Write descriptions", "Check for data errors"] },
      { items: ["Design a complete content set", "Create new templates", "Balance within a set"] },
      { items: ["Frame long-term content plans", "The content production process", "Quality review"] }
    ],
    portfolio: ["A themed set of 30 cards with reasoning", "A tiered data table of 50 items", "A puzzle set with a difficulty curve"],
    reads: ["Challenges for Game Designers – Brathwaite & Schreiber", "Design articles from the major card games"]
  },
  technical: {
    tagline: "The designer who codes",
    desc: "Sits between design and programming: builds prototypes, writes gameplay scripts, builds tools for other designers, turns ideas into something playable as fast as possible.",
    daily: ["Prototype features", "Write gameplay scripts (Blueprint, C#, Lua)", "Build data editing tools for the team", "Optimise and fix logic bugs"],
    skills: ["Programming (C#, C++, Blueprint, Lua, Python)", "Understanding engine architecture", "Design thinking", "Building friendly tools"],
    tools: ["Unreal Blueprint / C++", "Unity C#", "Git", "Python for tools"],
    niches: [
      { desc: "Writing gameplay logic, events, behaviour." },
      { desc: "Editor tools that help designers work faster." },
      { desc: "Proving ideas in a few days." },
      { desc: "Combat systems, connecting animation and logic." }
    ],
    levels: [
      { items: ["Script features from a spec", "Fix Blueprint bugs", "Support other designers"] },
      { items: ["Prototype new features", "Build small tools", "Design data structures"] },
      { items: ["Architect the gameplay framework", "A toolset for the whole team", "Standardise processes"] }
    ],
    portfolio: ["3 prototypes with public source code", "An editor tool with a video", "A finished game jam game"],
    reads: ["Game Programming Patterns – Robert Nystrom", "The official Unreal / Unity documentation"]
  },
  lead: {
    tagline: "The keeper of the compass",
    desc: "Coordinates the design team, keeps the vision and quality of the whole game, makes the call when there is conflict, develops people.",
    daily: ["Review designs, play builds", "Set priorities and cut scope", "Meet with the other leads", "Mentor and evaluate designers"],
    skills: ["Vision and design pillars", "Leadership, communication", "Deciding with incomplete information", "Understanding every specialisation deeply enough"],
    tools: ["Vision documents", "Product roadmaps", "Review processes"],
    niches: [
      { desc: "Managing the design team, consistency across systems." },
      { desc: "Steering the overall experience and quality." },
      { desc: "The creative vision across game, art, audio and story." },
      { desc: "The most senior technical expert, not necessarily managing people." }
    ],
    levels: [
      { items: ["Coordinate 3–10 designers", "Review and merge designs", "Report to the director"] },
      { items: ["Own the product vision", "Make large scope decisions", "Represent the game externally"] },
      { items: ["Solve the hardest design problems", "Set craft standards for the studio", "Advise several projects"] }
    ],
    portfolio: ["Shipped games in a leading role", "Vision and pillar documents", "Evidence of developing people"],
    reads: ["The Art of Game Design – Jesse Schell", "Creativity, Inc. – Ed Catmull"]
  }
};

GD_EN.fitQuiz = [
  { q: "When you play games, what do you notice most?", o: [
    ["Numbers and formulas: why this item is stronger"],
    ["Maps, paths, cover, how the level guides you"],
    ["The story, characters, the world"],
    ["Menus, the interface, what's confusing"],
    ["How the game is built under the hood"] ] },
  { q: "Which tool do you feel most comfortable with?", o: [
    ["Excel / Google Sheets spreadsheets"],
    ["An engine for building scenes and placing objects"],
    ["A text editor"],
    ["Figma or an interface design tool"],
    ["Writing code"] ] },
  { q: "Your ideal working day is…", o: [
    ["Tuning numbers until a fight is truly balanced"],
    ["Building a level and watching others play it"],
    ["Writing dialogue and designing quests"],
    ["Watching playtesters and fixing where they get confused"],
    ["Making a playable prototype in two days"] ] },
  { q: "Which kind of game do you like most?", o: [
    ["Action, fighting, shooting"],
    ["Role-playing, open worlds"],
    ["Strategy, management, building"],
    ["Long-running online / mobile games"],
    ["Card games, puzzles"] ] },
  { q: "What is your biggest strength?", o: [
    ["Analysing data"],
    ["Visualising space"],
    ["Writing and storytelling"],
    ["Understanding how users feel"],
    ["Solving technical problems"],
    ["Coordinating and persuading others"] ] },
  { q: "What do you want to put your energy into?", o: [
    ["Creating lots of varied content"],
    ["Building a system that runs for years"],
    ["Polishing the feel of every moment"],
    ["Keeping a shared vision for the whole game"] ] }
];
