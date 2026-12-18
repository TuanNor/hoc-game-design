// English content: genre lesson g18 "Open world and sandbox", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g18: {
    time: "50 min",
    title: "Open world and sandbox",
    summary: "Whether an open world works depends not on its size but on whether players want to keep going. This lesson takes apart open-world and sandbox niches, checklist worlds and systemic worlds, guiding landmarks, content density, activity variety, fast travel, and the interaction rules that create surprises.",
    goals: [
      "Tell checklist open worlds, systemic open worlds and creative sandboxes apart",
      "Place guiding landmarks in 3 sizes so players can travel without looking at the map",
      "Compute content density from travel speed and split the mix of activity types",
      "Choose fast travel rules and write an interaction table for the world's elements"
    ],
    body: `
<h3>Niche map</h3>
<p>An open world is a game that lets players choose where to go, what to do and in what order. A sandbox goes further: the game provides tools and rules, and players make up their own goals. The two words are often mixed up, but each niche pulls players along with something different:</p>
<table><tr><th>Niche</th><th>What is different</th><th>Reference games</th></tr>
<tr><td>Checklist open world</td><td>Climb towers to reveal the map, the map fills with task icons; clear but easily turns into chores</td><td>Assassin's Creed, Far Cry</td></tr>
<tr><td>Systemic open world</td><td>Physics and elements interact, so one problem has many solutions nobody scripted</td><td>Breath of the Wild, Tears of the Kingdom</td></tr>
<tr><td>Narrative open world</td><td>The world is a backdrop for dense hand-written quests</td><td>The Witcher 3, Red Dead Redemption 2</td></tr>
<tr><td>Unguided exploration open world</td><td>Few or no waypoint markers, players read the terrain themselves</td><td>Elden Ring</td></tr>
<tr><td>Knowledge-based open world</td><td>Progress comes from understanding, not from gear or levels</td><td>Outer Wilds</td></tr>
<tr><td>Chaos sandbox</td><td>A city full of systems (cars, police, pedestrians) for players to stir up</td><td>Grand Theft Auto V</td></tr>
<tr><td>Creative sandbox</td><td>The building tools are the content; players make the world</td><td>Minecraft (creative mode), Garry's Mod, Teardown</td></tr>
<tr><td>Emergent story simulation</td><td>Many stacked systems generate stories nobody wrote</td><td>Dwarf Fortress, Kenshi</td></tr></table>
<p>Survival sandboxes are covered in the Survival and crafting lesson; immersive sims in the Stealth lesson.</p>

<h3>The core loop</h3>
<ol>
<li><b>Spot something intriguing:</b> a tower, a plume of smoke, a dark cave in the distance.</li>
<li><b>Set your own goal:</b> “I'm going there”.</li>
<li><b>Travel, and run into things on the way:</b> a fight, a puzzle, a stranger.</li>
<li><b>Get a reward:</b> items, knowledge, and most importantly <b>a new intriguing thing</b> seen from where you just arrived.</li>
</ol>
<p>If step 4 shows nothing new to wonder about, the loop breaks and players open the map to hunt for icons.</p>

<h3>Five rules that make an open world work</h3>
<p><b>1. Guiding landmarks in 3 sizes.</b> Walt Disney called the castle at the end of the park's main street a “weenie”: something big, visible from afar, that draws people towards it. An open world needs a <b>large</b> landmark (visible from everywhere, like the Erdtree in Elden Ring), <b>medium</b> landmarks for each region, and <b>small</b> ones a few hundred metres apart. Urban planner Kevin Lynch (1960) found that people remember cities through paths, edges, districts, nodes and landmarks; players remember game worlds the same way.</p>
<p><b>2. Measure density in time, not square metres.</b> The question is: how long until you meet something worth stopping for? Distance between two points = speed × time. Walking at 6 m/s, if you want a point every 40 seconds, points should be about 240 m apart. With horses or vehicles, spacing must grow accordingly, or the world feels cramped.</p>
<p><b>3. Activities must vary.</b> 50 identical enemy camps are a checklist, not exploration. Split activities by type (combat, puzzle, exploration, story, gathering) and keep any one type under about 40%. Each type should have variants: both are enemy camps, but one is at night and one is on a cliff.</p>
<p><b>4. Interaction rules replace hand-written content.</b> A systemic world writes <b>rules</b>, not <b>situations</b>: fire burns grass, wind spreads fire, metal conducts electricity, water puts out fire. With n elements there are n × (n − 1) ÷ 2 pairs; 4 elements make 6 pairs, and each pair should have a reaction. Players combine rules and create moments nobody designed in advance (emergent play).</p>
<p><b>5. Fast travel is a trade-off.</b> Instant fast travel cuts dead time, but if it is too easy players skip the whole world. Common approaches: unlock a destination only after reaching it yourself, no use during combat, and make travelling fun in itself (gliding, climbing, riding) so players don't want to skip it.</p>

<h3>Teardown: The Legend of Zelda: Breath of the Wild (2017)</h3>
<p>The game opens on the Great Plateau, a region ringed by sheer cliffs: wide enough to feel free, closed enough to teach the rules. Once you have the paraglider, the whole world opens. Climbing a tower does not scatter task icons on the map; it only gives the terrain map; from the top, players look through a scope themselves and mark where they want to go. Almost every surface can be climbed, limited by a stamina bar, so every mountain peak is an invitation. Simple chemistry rules (fire, wind, electricity, metal) let players clear a monster camp by burning grass, rolling boulders or drawing lightning. Small shrines scattered everywhere are both puzzles and fast travel points. <b>Craft lesson:</b> when players set goals with their own eyes, the world becomes a place to explore; when the map sets goals for them, the world becomes a checklist.</p>

<div class="deep">
<h3>Why players want to keep going: the psychology</h3>
<p><b>The information gap.</b> Loewenstein (1994) argued that curiosity arises when we notice a gap between what we know and what we want to know. A plume of smoke in the distance is a small gap, just big enough to want to fill.</p>
<p><b>Mystery and legibility.</b> Rachel and Stephen Kaplan (1989) found that people prefer scenes that are both <b>legible</b> (you know where you are) and <b>mysterious</b> (a path disappearing behind a hill promises something new). Without legibility you get lost; without mystery you get bored.</p>
<p><b>Looking down from up high.</b> Appleton's prospect–refuge theory (1975) explains why tower tops and cliff edges feel good: safe, and you can see everything.</p>
<p><b>External rewards can kill curiosity.</b> According to the review by Deci, Koestner and Ryan (1999), external rewards can reduce intrinsic motivation. Turning every corner of exploration into a “47/120 complete” counter easily turns curiosity into duty.</p>
<p><b>Autonomy.</b> Self-determination theory (Ryan, Rigby, Przybylski, 2006): the feeling of choosing for yourself is one of the biggest sources of fun in games, and open worlds sell exactly that feeling.</p>
<h3>Trade-offs</h3>
<ul>
<li><b>Wide or dense:</b> the wider the world, the thinner the content, unless many systems generate situations on their own.</li>
<li><b>Guidance or freedom:</b> clear waypoints help busy players, but take away the joy of discovering things yourself.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: designing one open-world region</h3>
<ol>
<li><b>Lock the region's feeling</b> and the big question that draws players in (for example “what toppled the lighthouse?”).</li>
<li><b>Place landmarks</b>: one large, a few medium, then scatter small ones; check that from each landmark at least one other is visible.</li>
<li><b>Compute density</b> from travel speed and the time you want between two points.</li>
<li><b>Split the activity mix</b> and list variants.</li>
<li><b>Write the interaction table</b> between elements.</li>
<li><b>Choose the fast travel rules.</b></li>
<li><b>Test:</b> let players travel for 20 minutes without the map; record where they head, where they stop, when they open the map.</li>
</ol>
<h3>Worked example: the “Fallen Lighthouse Coast” region in the hypothetical game “Salt Wind”</h3>
<p>A coastal region 2 km × 2 km. Walking 6 m/s, coastal boat 12 m/s. Target: a point worth stopping at roughly every 40 seconds of walking, i.e. about 240 m apart. 2,000 ÷ 240 ≈ 8.3 points per side, so the region needs about 8.3 × 8.3 ≈ 69, rounded to 70 points.</p>
<table><tr><th>Point size</th><th>Count</th><th>Examples</th></tr>
<tr><td>Large (hand-written, 20–40 minutes)</td><td>6</td><td>The fallen lighthouse, an abandoned fishing village</td></tr>
<tr><td>Medium (5–10 minutes)</td><td>24</td><td>Tide puzzle, pirate camp, storyteller</td></tr>
<tr><td>Small (under 2 minutes)</td><td>40</td><td>Viewpoint, chest, a situation generated by the rules</td></tr></table>
<p>Total 6 + 24 + 40 = 70. Activity mix: combat 30%, puzzles 25%, exploration 25%, story 20%; no type above 40%. Landmarks: the fallen lighthouse, 120 m tall, visible from everywhere; 4 medium landmarks (windmill, shipwreck, bell tower, banyan tree on an island), one per corner of the region.</p>
<p><b>Interaction rules:</b> 4 elements, fire, wind, water, electricity, so 4 × 3 ÷ 2 = 6 pairs: wind spreads fire, water puts out fire, water conducts electricity, fire creates a rising hot updraft, wind turns windmills that generate electricity, lightning striking a metal pole sets the grass around it alight.</p>
<p><b>Fast travel:</b> 8 boat docks, unlocked only once reached in person, unusable while being chased. Neighbouring docks are 700 m apart on average: about 117 seconds on foot, about 58 seconds by boat, short enough that players still choose to travel normally.</p>
<h3>Common mistakes</h3>
<ul>
<li>A map full of identical icons; players hop from icon to icon without looking at the world.</li>
<li>A world that is wide but empty: run for 3 minutes and meet nothing.</li>
<li>No large landmark, so players lose their bearings and open the map constantly.</li>
<li>Systems exist but don't talk to each other: fire doesn't burn grass, water doesn't put out fire.</li>
<li>Fast travel unlocked from the start, so players never cross most of the world.</li>
<li>Exploration rewards are all loose change, not worth the trip.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>A large landmark visible from everywhere and medium landmarks for each region</li><li>From each landmark at least one other is visible</li><li>Density computed as travel time between two points</li><li>No activity type above about 40%</li><li>An interaction table between elements</li><li>Fast travel has clear unlock conditions</li><li>Players have been tested travelling without the map</li></ul>
</div>`,
    takeaways: [
      "The loop: spot something intriguing, set your own goal, travel and run into things, the reward is a new intriguing thing",
      "Guiding landmarks in 3 sizes let players travel by eye instead of by map",
      "Measure density as time between two points and spread the activity types evenly",
      "A systemic world writes rules, not situations; fast travel needs conditions"
    ],
    exercise: "Design an open-world region for your game: the big question that draws players in, landmarks in 3 sizes, a density calculation from travel speed, point counts by size and the activity mix, an interaction table for 4 elements, and the fast travel rules.",
    quiz: [
      { q: "What is the core difference between a systemic open world and a checklist open world?", o: ["Systemic worlds are always much larger", "Rules combine into unscripted fixes", "Systemic worlds have no quests whatsoever", "Checklist worlds have no map to look at"], e: "A systemic world writes rules (fire burns grass, wind spreads fire) that players combine into solutions; a checklist world hands out task icons." },
      { q: "Walking at 6 m/s, you want a point worth stopping at every 40 seconds. About how far apart should points be?", o: ["40 m", "120 m", "480 m", "240 m"], e: "6 × 40 = 240 m." },
      { q: "A world has 5 interacting elements. How many pairs need checking?", o: ["10 pairs", "5 pairs", "20 pairs", "25 pairs"], e: "5 × 4 ÷ 2 = 10 pairs; each pair should have a reaction or a clear reason why not." },
      { q: "What is a “weenie” in open-world design?", o: ["A task icon that shows up on the world map", "A small reward placed inside every chest", "A big landmark seen from afar, drawing you in", "A fast travel point unlocked from the very start"], e: "Walt Disney used the word for the castle at the end of main street: a large landmark visible from afar that draws people towards it." },
      { q: "Why can turning every corner of exploration into “47/120 complete” backfire?", o: ["Because players can't read numbers on the screen", "Because it makes the game heavier and slower to load", "Because players will then find nothing else to do", "External rewards can turn curiosity into duty"], e: "According to Deci, Koestner and Ryan (1999), external rewards can reduce intrinsic motivation; exploration becomes a chore." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g18 = {
  ex: { title: "The “Fallen Lighthouse Coast” region of “Salt Wind” on one page", html: `
<p><b>Big question:</b> what toppled the lighthouse? <b>Feeling:</b> salty wind, wide open, a mystery behind every rocky outcrop.</p>
<p><b>Landmarks:</b> large: the fallen lighthouse, 120 m tall · medium: windmill, shipwreck, bell tower, banyan tree on an island · small: about 240 m apart.</p>
<p><b>Density:</b> region 2 km × 2 km, walking 6 m/s, a point every 40 seconds → 240 m → about 70 points: 6 large, 24 medium, 40 small. Combat 30%, puzzles 25%, exploration 25%, story 20%.</p>
<p><b>Interactions:</b> fire, wind, water, electricity → 6 pairs, a reaction for each.</p>
<p><b>Fast travel:</b> 8 boat docks, unlocked on arrival, unusable while being chased.</p>` },
  steps: [
    "Write the big question that draws players into the region and the region's feeling",
    "Place one large landmark, a few medium ones and the spacing of small ones",
    "Compute density from travel speed, split point counts by size and the activity mix",
    "Write an interaction table for 4 elements (6 pairs)",
    "Choose the fast travel rules"
  ],
  fields: [
    ["Big question and 3-size landmarks", "For example: what toppled the lighthouse? · large: 120 m lighthouse · medium: shipwreck, windmill · small: 240 m apart", 4],
    ["Density calculation, point counts by size and activity mix", "For example: 6 m/s × 40 s = 240 m; 70 points: 6 large, 24 medium, 40 small; combat 30%, puzzles 25%…", 5],
    ["Interaction table for 4 elements", "For example: wind + fire: fire spreads with the wind; water + electricity: conducts…", 4],
    ["Fast travel rules", "When it unlocks, when it is blocked, the distance between two points", 2]
  ],
  check: [
    "A large landmark visible from everywhere",
    "Density computed from speed and time",
    "No activity type above about 40%",
    "A reaction for every pair of elements",
    "Fast travel has unlock conditions"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g18 = {
  ctx: "A draft open-world region 3 km × 3 km, walking speed 6 m/s. The region has 15 points worth visiting, 12 of them identical enemy camps. There are no tall structures, and the map shows every icon from the start. Fire in the game can't burn grass and water can't put out fire. Fast travel to every location is unlocked from the first minute.",
  qs: [
    { q: "What problem does having no tall structures cause?", o: ["No landmarks, so the map is opened constantly", "The region looks far too crowded and cramped", "Players will move through the region too fast", "The game will have to load much more data"], e: "Without a large landmark visible from afar, players can't orient themselves and just follow map icons." },
    { q: "15 points in a 3 km × 3 km region. Spread evenly, about how much area does each point cover?", o: ["0.2 km² per point", "0.6 km² per point", "6 km² per point", "1.5 km² per point"], e: "3 × 3 = 9 km²; 9 ÷ 15 = 0.6 km², meaning points about 775 m apart, over 2 minutes on foot." },
    { q: "To get a point every 40 seconds of walking (240 m apart), about how many points does a 3 km region need?", o: ["About 50 points", "About 100 points", "About 156 points", "About 225 points"], e: "3,000 ÷ 240 = 12.5 points per side; 12.5 × 12.5 ≈ 156. That many suggests shrinking the region or using rules that generate situations." },
    { q: "12 of 15 points are identical enemy camps. How should this be fixed?", o: ["Add camps to reach 30 points in all", "Keep it, since combat is the most fun", "Remove every camp from this region", "Mix many types, each at most 40%"], e: "12 ÷ 15 = 80% of one type, a checklist. Mix in puzzles, exploration and story, and make variants of each camp." },
    { q: "What does fire not burning grass and water not putting out fire reveal?", o: ["The systems don't interact with each other", "The region has too many different elements", "Fire in the game is too strong next to water", "Players will be bored by too many rules"], e: "A systemic world needs rules between elements; write a table of pairs to make sure each pair has a reaction." },
    { q: "How should fast travel unlocked everywhere from the start change?", o: ["Remove fast travel from the game", "Unlock only once you get there", "Allow fast travel during combat", "Make fast travel very expensive"], e: "Unlocking on arrival makes players cross the world at least once before taking shortcuts." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g18 = {
  play: ["The Legend of Zelda: Breath of the Wild (towers that don't scatter icons, chemistry rules, climb anywhere)", "Elden Ring (the Erdtree as a large landmark, unguided exploration)", "Outer Wilds (knowledge-based open world)", "Assassin's Creed or Far Cry (checklist world, for comparison)", "The Witcher 3: Wild Hunt (narrative open world)", "Minecraft (creative mode) and Teardown (creative sandbox)", "Dwarf Fortress (emergent story simulation)"],
  read: ["An Architectural Approach to Level Design – Christopher W. Totten (landmarks, weenies, guiding through space)", "The Image of the City – Kevin Lynch (the 5 things that help people remember a city)", "Change and Constant: Breaking Conventions with The Legend of Zelda: Breath of the Wild – GDC 2017 talk", "Advanced Game Design: A Systems Approach – Michael Sellers (systems and emergent play)"]
};

GD_EN.sourceCatalog = GD_EN.sourceCatalog || {};
Object.assign(GD_EN.sourceCatalog, {
  kaplan89: { t: "The Experience of Nature: A Psychological Perspective (book, Cambridge University Press)" }
});

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g18 = Object.assign(GD_EN.sourceInfo.g18 || {}, { note: "Region size, travel speeds, point density, activity mix and fast travel distances in the lesson are illustrative numbers (recalculated), not taken from any specific game." });
