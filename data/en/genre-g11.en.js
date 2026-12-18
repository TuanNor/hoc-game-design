// English content: genre lesson g11 "Metroidvania", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};
GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g11: {
    time: "50 min",
    title: "Metroidvania",
    summary: "One seamless world, mostly blocked at first; each new ability opens paths in places you have already been. This lesson takes apart the niches, the “lock before key” rule, how to draw a map so backtracking isn't boring, the map screen, sequence breaking, and the soulslike and 3D hybrids.",
    goals: [
      "Tell metroidvania niches apart by what opens the way: abilities, stats or knowledge",
      "Build a table of abilities and gates, and check that each ability opens enough paths",
      "Draw a map with a hub, loops and shortcuts so backtracking stays short",
      "Decide whether to allow or block sequence breaking, and design the map screen to match"
    ],
    body: `
<h3>What is a metroidvania, and what niches are there?</h3>
<p>The name combines <b>Metroid</b> and <b>Castlevania</b>. What they share: one seamless world, mostly blocked at first; each <b>new ability</b> (double jump, wall cling, turning into a ball to roll through gaps) opens paths in many places already visited. Progress lies in <b>what the character can do</b>, not just in stats.</p>
<table><tr><th>Niche</th><th>Which rule or loop differs</th><th>Reference games</th></tr>
<tr><td>Classic exploration</td><td>Abilities are the keys, few stats, many secrets hidden in walls</td><td>Super Metroid, Metroid Dread</td></tr>
<tr><td>RPG-heavy</td><td>Adds levels, gear and many weapons; grinding to get stronger is also a way through</td><td>Castlevania: Symphony of the Night, Bloodstained: Ritual of the Night</td></tr>
<tr><td>Soulslike hybrid</td><td>Rest points, dropping currency on death, hard fights (see the “Action RPG and soulslike” lesson)</td><td>Hollow Knight, Blasphemous</td></tr>
<tr><td>Movement-focused</td><td>Abilities are mostly about moving, with staged escape sequences</td><td>Ori and the Will of the Wisps</td></tr>
<tr><td>Knowledge-gated</td><td>No new abilities; paths open when the player understands something about the world</td><td>Outer Wilds, Tunic</td></tr>
<tr><td>3D</td><td>A three-dimensional map, harder to read, relies heavily on visible landmarks</td><td>Metroid Prime, Star Wars Jedi: Fallen Order</td></tr>
<tr><td>Roguelite hybrid</td><td>The map changes each run; permanent abilities open new branches (see the “Roguelike” lesson)</td><td>Dead Cells</td></tr></table>

<h3>The core loop</h3>
<p>Explore until blocked → remember where you were blocked → find a new ability (often after a boss) → recall the old blocked spots → go back and open them → find new areas and secrets → get blocked again. The real reward is not the item but the moment players think: <b>“oh, now I can reach that ledge from before”</b>.</p>

<h3>Rule 1: lock before key</h3>
<ul>
<li><b>Show the gate before the ability.</b> Players meet high ledges, low gaps and cracked walls early and remember them. The ability that comes later answers a question that was already hanging.</li>
<li><b>Gates must be readable.</b> Each gate type has its own look, used consistently: a cracked wall needs an explosion, a low gap needs rolling, a mossy ledge can be climbed. Players see at a glance what they lack.</li>
<li><b>One ability opens many paths.</b> An ability that opens exactly one door is a key in disguise. A good ability opens roughly 4–6 paths spread across the map and is useful in combat too.</li>
<li><b>Soft gates:</b> not fully blocked but dangerous (a poison zone, strong enemies). Skilled players can go in early, others come back later.</li>
</ul>

<h3>Rule 2: a map that makes backtracking not boring</h3>
<ul>
<li><b>Each area has its own identity:</b> its own colours, music, enemies and architecture, so players remember “that ledge in the green mushroom area”.</li>
<li><b>A hub and loops:</b> areas connect back to a hub, and each area has at least one shortcut opened from inside.</li>
<li><b>New abilities also make travel faster:</b> dashing, flying and wall clinging make the trip back shorter than the first trip.</li>
<li><b>Teleport stations and save rooms</b> placed so that going from the nearest station to an old gate takes under about 1–2 minutes.</li>
</ul>

<h3>Rule 3: the map screen is part of the gameplay</h3>
<ul>
<li>Draw visited rooms automatically; colour rooms that still hold something differently.</li>
<li>Mark gates by the ability they need, so when players get a new ability they immediately know where to return.</li>
<li>Let players place their own pins.</li>
<li>Show a completion percentage for players who like to collect everything.</li>
</ul>
<p>Hollow Knight chose differently: you buy each area's map and it only updates when you rest on a bench. You get lost more, but exploring is tenser. That is a deliberate choice, trading convenience for the feeling of being lost.</p>

<h3>Rule 4: sequence breaking, block it or allow it?</h3>
<p><b>Sequence breaking</b> is when skilled players reach a place that should need an ability they don't have yet, using techniques such as early wall jumps. Three ways to handle it:</p>
<ul>
<li><b>Hard-block</b> only where the story truly needs it (a boss door, a story scene).</li>
<li><b>Allow</b> it everywhere else, and check that going out of order never leaves players permanently stuck (a softlock).</li>
<li><b>Reward</b> breakers: an early item, a unique line of dialogue. The speedrunning community keeps games alive for years.</li>
</ul>

<h3>Rule 5: guide without hand-holding</h3>
<p>The main path is wider and brighter, with large landmarks visible from afar. Getting lost for a few minutes is part of the genre; being stuck for more than about 10–15 minutes with no clue is a flaw. A hint is needed: a side character mentioning a place, the map highlighting gates that match the new ability.</p>

<div class="deep">
<h3>Why players enjoy being blocked: the psychology</h3>
<p><b>The information gap.</b> Loewenstein (1994) argued that curiosity arises when we notice a gap between what we know and what we want to know. An unreachable ledge is exactly such a gap: “what's up there?”.</p>
<p><b>Unfinished business.</b> The Zeigarnik effect (1927): unfinished tasks are remembered better. Each gate is an unfinished task hanging in the mind; a new ability solves dozens of them at once.</p>
<p><b>A map in the head.</b> Kevin Lynch (1960) found that people remember a city through paths, edges, districts, nodes and landmarks. A good metroidvania provides all five, so players gradually know the world like their own neighbourhood.</p>
<p><b>The old world changes meaning.</b> A new ability turns a place you were bored of into a place full of new paths; the feeling of growing stronger appears right in the space itself.</p>
<p><b>Pushing harder near the goal.</b> The goal-gradient effect (Kivetz, Urminsky and Zheng, 2006): the closer people are to finishing, the harder they try. A 94% on the map pulls players to hunt down the rest.</p>
<div class="case"><b>Teardown: Super Metroid (1994)</b><p>Samus lands on the planet Zebes; the first few rooms already show low gaps and odd walls you can't get through yet. The Morph Ball arrives very early and immediately opens a few nearby paths, teaching the rule “new ability, go back to old places”. The game teaches techniques with pictures, not words: small creatures wall-jump for players to copy, and another creature takes a run-up to show how to build speed. Map rooms reveal a whole area, and save rooms are spread evenly. Many spots can be sequence-broken with technique, and the speedrunning community still plays the game today. <b>Craft lesson:</b> gates shown first, abilities that open many paths, teaching through pictures, and room for skilled players to take shortcuts.</p></div>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process</h3>
<ol>
<li><b>List the abilities</b> and how each is used for travel and for combat.</li>
<li><b>Draw a dependency chart</b> (as Ron Gilbert does for adventure games): which ability is needed before which, which gate needs what.</li>
<li><b>Build a gate table:</b> area, gate type, ability needed, what lies behind it.</li>
<li><b>Draw a grid map</b> on paper: hub, areas, shortcuts, teleport stations, save rooms.</li>
<li><b>Block it out in grey and playtest;</b> record where players get lost longest and how long backtracking takes.</li>
</ol>
<h3>Worked example: “The Nine-Level Well” (hypothetical game)</h3>
<p>A 2D metroidvania: a lamplighter descends an ancient well with nine levels. 9 areas, 140 rooms, 8 abilities, 44 gates.</p>
<table><tr><th>Ability</th><th>For travel</th><th>For combat</th><th>Gates opened</th></tr>
<tr><td>Bright lantern</td><td>Reveals fake walls</td><td>Dazzles shadow enemies</td><td>6</td></tr>
<tr><td>Grappling hook</td><td>Swings across chasms</td><td>Pulls enemies close</td><td>7</td></tr>
<tr><td>Moss boots</td><td>Climb mossy walls</td><td>Kick off walls to dodge</td><td>6</td></tr>
<tr><td>Diving</td><td>Cross flooded levels</td><td>Avoid fire attacks</td><td>5</td></tr>
<tr><td>The other 4 abilities</td><td colspan="2">Dash, double jump, rock breaking, turning into smoke</td><td>20</td></tr></table>
<p>Check: 6 + 7 + 6 + 5 + 20 = 44 gates, an average of 5.5 gates per ability, and no ability below 4. Travel speed is 6 tiles per second and each room is about 40 tiles wide; from the farthest teleport station to an old gate is 12 rooms, about 12 × 40 ÷ 6 = 80 seconds, under the 2-minute mark. The only hard block is the ninth-level door (it needs all 3 boss keys); reaching level three early with the grappling hook is rewarded with a rare lamp.</p>
<h3>Common mistakes</h3>
<ul>
<li>Gates look like ordinary walls, so players don't know what they lack.</li>
<li>An ability opens one door and is never used again.</li>
<li>Long backtracking, no teleport stations, and enemies in old areas still eat up time.</li>
<li>Out-of-order routes are never tested, letting permanent softlocks slip through.</li>
<li>The map doesn't mark gates, so players have to write them down on paper.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Each ability opens at least 4 paths and has a combat use</li><li>Each gate type has its own look, used consistently</li><li>Gates appear before the ability does</li><li>Backtracking from the nearest station takes under about 2 minutes</li><li>The map marks gates and rooms with items left</li><li>Sequence-break routes have been tested, with no permanent softlocks</li></ul>
</div>`,
    takeaways: [
      "Metroidvanias open the way through abilities; niches differ in what opens the way: abilities, stats or knowledge",
      "Lock before key; gates are readable and each ability opens many paths",
      "A map with a hub, shortcuts and teleport stations keeps backtracking short; the map screen marks gates",
      "Only hard-block where the story needs it; allow sequence breaking elsewhere but test for softlocks"
    ],
    exercise: "Design the skeleton of a small metroidvania: 5–8 abilities (each for travel and combat), a gate table with the number of gates each ability opens, an area diagram with a hub, shortcuts and teleport stations, and a decision on sequence breaking.",
    quiz: [
      { q: "What does the “lock before key” rule mean in a metroidvania?", o: ["Hand out new abilities first, then build doors", "Show the gate before giving the ability", "Lock the whole map until the very last boss", "Hide the key in the hardest place to find"], e: "Players meet and remember gates early, so when they get a new ability they recall where to go back to." },
      { q: "A game has 8 abilities and 44 gates. On average, how many gates does each ability open?", o: ["4.4 gates per ability", "8 gates per ability", "36 gates per ability", "5.5 gates per ability"], e: "44 ÷ 8 = 5.5. Also check each ability individually; don't let any open only 1–2 gates." },
      { q: "Which way of handling sequence breaking is most sensible?", o: ["Hard-block where the story needs it, allow the rest", "Hard-block every path to keep the intended order fully", "Allow everything without testing anything at all", "Punish players whenever they go out of order"], e: "Hard-block the few places that truly need it; allow it elsewhere, check there are no softlocks, and perhaps reward breakers." },
      { q: "Which map feature helps backtracking most?", o: ["A 3D map that can be rotated around", "Gates marked by the ability needed", "Showing playtime in a screen corner", "Colouring each area in bright shades"], e: "With a new ability, players open the map and instantly see which gates they can now pass." },
      { q: "How does the “knowledge-gated” niche differ from a classic metroidvania?", o: ["It has many more bosses and harder ones too", "The map is regenerated every single playthrough", "Paths open through understanding, not abilities", "It only uses a first-person view in 3D space"], e: "In Outer Wilds or Tunic the character barely grows stronger; players open the way by understanding the rules of the world." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g11 = {
  ex: { title: "The skeleton of “The Nine-Level Well” on one page", html: `
<p><b>World:</b> 9 areas (9 levels of the well), 140 rooms, with the lamp workshop on level one as the hub. 8 abilities, 44 gates.</p>
<ul><li>Bright lantern: reveals fake walls · dazzles shadow enemies · 6 gates</li>
<li>Grappling hook: swings across chasms · pulls enemies close · 7 gates</li>
<li>Moss boots: climb mossy walls · kick off walls to dodge · 6 gates</li>
<li>Diving: cross flooded levels · avoid fire attacks · 5 gates</li>
<li>Dash, double jump, rock breaking, turning into smoke: 20 gates</li></ul>
<p><b>Backtracking:</b> one teleport station per level; the farthest trip is 12 rooms × 40 tiles ÷ 6 tiles/s = 80 seconds. <b>Map:</b> drawn automatically, gates show an icon for the ability they need, rooms with items left show a yellow dot. <b>Sequence breaking:</b> only the ninth-level door is hard-blocked; reaching level three early with the grappling hook is rewarded with a rare lamp.</p>` },
  steps: [
    "List 5–8 abilities, noting each one's use for travel and for combat",
    "Build a gate table: area, gate look, ability needed, what lies behind it",
    "Count how many gates each ability opens, and fix any ability that opens fewer than 4",
    "Draw an area diagram: hub, shortcuts, teleport stations; compute the longest backtrack",
    "Decide where to hard-block, where to allow sequence breaks, and what the map screen marks"
  ],
  fields: [
    ["Ability list (for travel · for combat)", "For example: grappling hook · swing across chasms · pull enemies close", 5],
    ["Gate table and gates opened per ability", "For example: cracked wall = rock breaking, 5 gates; mossy ledge = moss boots, 6 gates", 5],
    ["Area diagram and backtracking time", "Hub, shortcuts, teleport stations; how many seconds is the longest backtrack", 4],
    ["Sequence breaking and the map screen", "Where to hard-block, where to allow, what the map marks", 3]
  ],
  check: [
    "Each ability opens at least 4 gates and is usable in combat",
    "Each gate type has its own look, readable at a glance",
    "The longest backtrack is under about 2 minutes",
    "Hard blocks only where the story needs them",
    "The map marks gates"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g11 = {
  ctx: "A draft metroidvania: 6 abilities and 18 gates. The double jump opens exactly 1 gate, while the grappling hook opens 8. Every gate is the same grey stone door. Players get the grappling hook before they have ever seen a gate that needs it. There are no teleport stations; backtracking from the last area to the first takes 6 minutes. The map only shows rooms already visited. Skilful wall jumping can reach area 3 before getting the grappling hook, but the exit from area 3 needs the grappling hook.",
  qs: [
    { q: "On average how many gates does each ability open, and where is the problem?", o: ["6 gates, evenly spread across abilities", "3 gates, but very uneven across abilities", "18 gates, too many for such a small game", "1 gate, so many more abilities are needed"], e: "18 ÷ 6 = 3, but the double jump opens just 1 gate while the grappling hook opens 8. The double jump is basically a key in disguise; give it more paths." },
    { q: "What happens when every gate is the same grey stone door?", o: ["The map looks tidier and easier to read", "Players save time while they are exploring", "Players don't know what they're missing", "The game runs lighter with fewer images"], e: "Each gate type needs its own look (high ledge, low gap, cracked wall) so players can tell at a glance which ability it needs." },
    { q: "What is lost when players get the grappling hook before seeing any gate that needs it?", o: ["The moment of recalling an old spot", "Some of the difficulty of the fights", "Part of the area's story content", "Some of the backtracking time"], e: "Lock before key: seeing the gate first lets the new ability answer a question already hanging, creating the “oh, now I can get through” feeling." },
    { q: "How should the 6-minute backtrack be fixed?", o: ["Add lots of enemies along the way for fun", "Drop backtracking, each area closes itself", "Make running speed three times faster", "Add teleport stations and shortcuts"], e: "Teleport stations, shortcuts opened from inside and fast movement abilities bring backtracking under about 1–2 minutes." },
    { q: "Reaching area 3 early by wall jumping when its exit needs the grappling hook. What kind of bug is this?", o: ["A balance bug in enemy damage", "A softlock from going out of order", "A map bug missing one room", "A bug in teleporting between areas"], e: "Players can get in but not out. Test every sequence-break route: add an exit that doesn't need the hook, or place the hook inside area 3." },
    { q: "What should the map screen add first?", o: ["The name of every small room on the map", "A map that rotates in three dimensions", "An illustration for each of the areas", "Gate icons showing the ability needed"], e: "Marking gates by ability type tells players immediately where to return when they get a new ability." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g11 = {
  play: ["Super Metroid (lock before key, teaching through pictures, sequence breaking)", "Metroid Dread (clearly marked gates on the map)", "Castlevania: Symphony of the Night (the RPG-heavy branch)", "Hollow Knight (soulslike hybrid, buying maps, updating them at benches)", "Ori and the Will of the Wisps (movement-focused)", "Metroid Prime (3D metroidvania)", "Outer Wilds (knowledge-gated)"],
  read: ["The Image of the City – Kevin Lynch (how people remember space)", "Puzzle Dependency Charts – Ron Gilbert (dependency charts)", "An Architectural Approach to Level Design – Christopher W. Totten (landmarks and layout)", "Game Maker's Toolkit channel – Mark Brown (a video series analysing metroidvania maps)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g11 = Object.assign(GD_EN.sourceInfo.g11 || {}, { note: "The numbers of abilities, gates, rooms and backtracking times in the example are illustrative (recalculated). The marks of 4–6 paths per ability, backtracking under 1–2 minutes and being stuck for more than 10–15 minutes are common rules of thumb, not fixed standards." });
