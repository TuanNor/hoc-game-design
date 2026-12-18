// English content: genre lesson g30 "4X and grand strategy", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g30: {
    time: "50 min",
    title: "4X and grand strategy",
    summary: "Building a whole empire over hundreds of turns or hundreds of years. This lesson goes deeper than “Strategy and management”: the four Xs, tech trees, snowballing and late-game tedium, AI opponents, grand strategy with map painting and emergent history, and victory conditions.",
    goals: [
      "Tell the 4X and grand strategy niches apart and what players chase in each",
      "Design a tech tree with real choices, not just a straight line",
      "Recognise snowballing and late-game tedium, with at least three ways to treat them",
      "Set victory conditions and AI opponents for a game that lasts many hours"
    ],
    body: `
<h3>Niche map</h3>
<p><b>4X</b> stands for the four things players do: <b>eXplore</b> (discover the map), <b>eXpand</b> (grow, found new cities), <b>eXploit</b> (use resources) and <b>eXterminate</b> (wipe out rivals). The name was coined by Alan Emrich in 1993 when writing about Master of Orion. <b>Grand strategy</b> usually means playing a real country on a historical map, with no identical starting points and often no clear victory condition. The basics of economy, counters and fog of war are already in the “Strategy and management” lesson.</p>
<table><tr><th>Niche</th><th>What is different</th><th>Well-known games</th></tr>
<tr><td>Historical turn-based 4X</td><td>From one city to a whole civilisation, many paths to victory</td><td>Civilization, Humankind, Old World</td></tr>
<tr><td>Space 4X</td><td>The map is star systems, very different species, custom ship design</td><td>Master of Orion, Endless Space 2</td></tr>
<tr><td>Fantasy 4X</td><td>Heroes, magic, tactical battles on a separate board</td><td>Age of Wonders 4, Endless Legend</td></tr>
<tr><td>Real-time 4X</td><td>No turns; a large empire but a continuous pace</td><td>Sins of a Solar Empire</td></tr>
<tr><td>Compact 4X (short matches)</td><td>Small maps, 20–60 minute matches, few systems</td><td>The Battle of Polytopia</td></tr>
<tr><td>Nation grand strategy</td><td>Real countries, a historical timeline, dense diplomacy and economy</td><td>Europa Universalis IV, Victoria 3</td></tr>
<tr><td>Character grand strategy</td><td>You play a dynasty; when a character dies you continue as the heir</td><td>Crusader Kings III</td></tr>
<tr><td>War grand strategy</td><td>One great war, front lines, logistics, production</td><td>Hearts of Iron IV</td></tr>
<tr><td>4X and grand strategy hybrid</td><td>Starts like a 4X, then mid-game turns into empire management and diplomacy</td><td>Stellaris</td></tr></table>

<h3>The core loop</h3>
<p>Each turn: <b>review the situation → choose actions (build, research, move, negotiate) → end the turn → every timer ticks forward one step</b>. The magic is that many timers run in parallel: a city is about to finish a building, a tech is about to complete, an army is about to arrive. There is always something “just one more turn” away. A match of many hours splits into three phases: <b>early</b> (explore, grab land), <b>middle</b> (clashes, choosing a direction), <b>late</b> (racing to the finish).</p>

<h3>Five rules that make the genre</h3>
<p><b>1. The tech tree must offer real choices.</b> A tree is a list of technologies with prerequisites. If everyone follows the same path, it is just a progress bar. A tree works when each branch opens a way of playing (military, trade, culture) and there isn't time to unlock everything. Civilization VI adds a way to “boost” technologies: doing a related action on the map (for example founding a coastal city) makes that tech much cheaper, tying the tree to what you are already doing.</p>
<p><b>2. Snowballing is the nature of the genre and needs brakes.</b> More cities mean more resources, more resources mean more cities: the advantage multiplies itself. Whoever leads at turn 80 usually wins at turn 200. Common brakes: costs that rise with the number of cities, techs that are cheaper when other nations already know them, AI alliances against the strongest player, late-game events.</p>
<p><b>3. The late game must not become a chore.</b> A large empire means dozens of small decisions every turn. Players know they won long ago but still have to click through 100 more turns. Treatments: automated management (governors, grouped regions), fewer small tasks, new goals mid-match, and an early finish when the result is clear.</p>
<p><b>4. Several victory paths, visible early.</b> Conquest, science, culture, diplomacy… Each path needs visible progress for you and for your rivals, so it can be blocked. Hidden victory paths make players lose without knowing why.</p>
<p><b>5. AI opponents must be believable, not necessarily the best.</b> An AI that plays 4X as well as a human is very hard to build, so games often give the AI extra resources at high difficulty. More important: the AI has a personality (warlike, fond of trade) and reactions that can be explained. Civilization VI gives each leader a public “agenda”, so they dislike you for reasons the player understands.</p>

<h3>Grand strategy: map painting and emergent history</h3>
<ul>
<li><b>Map painting:</b> watching your country's colour spread across the map is the main reward. The map must be beautiful and readable at every zoom level.</li>
<li><b>No mandatory goal:</b> Europa Universalis IV runs from 1444 to 1821; players set their own goals (unite a region, save a small country). The game must suggest goals (national missions) without forcing them.</li>
<li><b>Emergent history:</b> Crusader Kings III gives every character traits, ambitions and relationships. Marriages, betrayals and dividing land among children create stories nobody wrote in advance. The rule that splits land among several children breaks kingdoms apart, a snowball brake that fits the theme very well.</li>
<li><b>Layered systems:</b> economy, population, religion, diplomacy. Newcomers get overwhelmed; they need layered tutorials and “what to do next” hints.</li>
</ul>

<h3>Common mistakes</h3>
<ul>
<li>A single-path tech tree: every match researches the same way.</li>
<li>Whoever leads at the one-third mark is sure to win; the other two-thirds are a formality.</li>
<li>Turn 200 takes 10 minutes because of 40 cities, each with its own build queue.</li>
<li>AI opponents declare war for no reason, make peace, then declare war again.</li>
<li>The AI's victory progress isn't shown, so players lose by surprise.</li>
</ul>

<div class="deep">
<h3>Why “one more turn”: the psychology</h3>
<p><b>Many staggered unfinished tasks.</b> The Zeigarnik effect (1927): unfinished tasks are remembered better. 4X games set completion timers on different turns, so something is always about to finish. When one finishes, another is already close.</p>
<p><b>Loving what you built.</b> The IKEA effect (Norton, Mochon and Ariely, 2012): people value things they made themselves more highly. An empire built over 10 hours belongs to the player, so they keep playing even after victory is certain, and it hurts to lose a city.</p>
<p><b>Choosing for yourself and feeling capable.</b> Self-determination theory (Ryan, Rigby and Przybylski, 2006): feeling free to choose and feeling competent are two core needs. 4X games give enormous freedom of choice; the condition is that every decision has visible consequences.</p>
<p><b>Getting lost in the story.</b> Green and Brock (2000) call the state of being absorbed in a story “transportation”. The emergent history of grand strategy does this with stories the players created themselves, which is why people write up their matches as long stories online.</p>
<div class="case"><b>Teardown: Civilization (Sid Meier, since 1991)</b><p>You start with a group of settlers founding a city on a hidden map. Each turn several timers run out of step: cities build, technologies are researched, population grows, armies move. Because they never finish together, there is always a reason to press one more turn. The tech tree stretches from the stone age to spaceships, giving the feeling that all of human history passes through your hands. Several victory paths (conquest, science, culture, and depending on the version religion and diplomacy) let players who aren't good at war still win. At high difficulty the AI gets extra resources instead of playing smarter. The series' long-standing weak spot is the late game: a large empire, many small tasks, a clear victory and still dozens of turns left. <b>Craft lesson:</b> staggered timers create “one more turn”, several victory paths widen the audience, and the late game must be designed on purpose rather than left to run itself.</p></div>
<h3>Trade-offs</h3>
<ul>
<li><b>Depth and accessibility:</b> each new system adds depth and adds people who quit in the first hour.</li>
<li><b>Rewarding skill and keeping matches tense:</b> snowball brakes that are too strong make skilled players feel punished for playing well.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: building the frame of a 4X</h3>
<ol>
<li><b>Lock the theme and feeling</b> in one sentence, and the target match length (turns, hours).</li>
<li><b>Draw the match's three phases:</b> which turn free land runs out, which turn clashes start, which turn the race to the finish begins.</li>
<li><b>Build a tech tree table:</b> tiers, costs, branches, and what way of playing each branch opens.</li>
<li><b>Calculate the snowball:</b> if one player has twice the cities, how many times faster are they; how much do the brakes close the gap.</li>
<li><b>Count decisions per turn</b> at turns 1, 50 and 150 and set a cap.</li>
<li><b>Run automated matches</b> between AIs to see which victory path dominates, then test with real people and record the turn where they quit.</li>
</ol>
<h3>Worked example: “Thousand Isles Tide” (hypothetical game)</h3>
<p>A turn-based 4X on an archipelago; target match length 180 turns. Each occupied island gives 6 research per turn. A tier t technology costs 40 × 2<sup>t−1</sup>: tier 1 is 40, tier 4 is 320, tier 6 is 1,280.</p>
<table><tr><th>Player</th><th>Islands</th><th>Research/turn</th><th>Tier 4 tech (320)</th></tr>
<tr><td>A</td><td>6</td><td>36</td><td>9 turns (320 ÷ 36 ≈ 8.9)</td></tr>
<tr><td>B, no brake</td><td>3</td><td>18</td><td>18 turns (320 ÷ 18 ≈ 17.8)</td></tr>
<tr><td>B, with brake</td><td>3</td><td>18</td><td>13 turns (224 ÷ 18 ≈ 12.4)</td></tr></table>
<p><b>Brake:</b> a tech is 10% cheaper for each nation that already knows it, up to 30%; with 3 nations knowing it, 320 × 0.7 = 224. The gap shrinks from 2 times to about 1.4 times: the skilled player still leads, the one behind still has hope. <b>Late game:</b> turn 1 has about 2 decisions; turn 150 with 14 islands has about 20. Grouping every 4 nearby islands into one region with a shared build queue turns 14 islands into 4 regions. <b>Victory paths:</b> conquest (hold 60% of capitals), trade (5,000 gold total from trade routes) and charting (map everything and build the Great Lighthouse); every nation's progress bar is public. <b>Late-game event:</b> at turn 120 a “great storm season” sinks coastal harbours, forcing even the leader to adapt.</p>
<h3>Questions that come up in design reviews</h3>
<ul>
<li>At which turn do players know they have won, and how many turns are left after that?</li>
<li>How long does the last turn take to click through?</li>
<li>Is there a tech branch that nobody picks?</li>
<li>When the AI declares war, do players understand why?</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>There is a target match length and three clear phases</li><li>Each tech branch opens a way of playing, and not all can be unlocked in one match</li><li>There are at least three snowball brakes and the gap has been calculated</li><li>Decisions per turn have a cap, with automated management</li><li>Every victory path has public progress</li><li>The AI has a personality and explainable reasons</li><li>The turn where players quit is recorded in every test session</li></ul>
</div>`,
    takeaways: [
      "4X is explore, expand, exploit, exterminate; grand strategy adds a historical map and emergent stories",
      "Staggered timers create “one more turn”; the tech tree must offer real choices",
      "Snowballing is the genre's nature: calculate it, brake it, and design the late game on purpose",
      "Several public victory paths; the AI needs a believable personality more than top skill"
    ],
    exercise: "Design the frame of a 4X: theme, match length and three phases, a 3-branch tech tree with tiered costs, a snowball table with and without brakes, a treatment for the late game and 3 victory paths.",
    quiz: [
      { q: "What are the four Xs in 4X?", o: ["Explore, expand, exploit, exterminate", "Explore, build, trade and negotiate", "Expand, research, wage war, make peace", "Exploit, produce, defend, attack"], e: "eXplore, eXpand, eXploit, eXterminate, a name coined by Alan Emrich in 1993." },
      { q: "A tech costs 500, 10% cheaper per nation that knows it, up to 30%. If 4 nations know it, what does it cost?", o: ["300", "450", "350", "200"], e: "4 nations is 40% but the cap is 30%: 500 × 0.7 = 350." },
      { q: "Why do 4X games create the “one more turn” feeling?", o: ["Each turn is very short and easy to click", "The AI always attacks on the next turn", "The game has no save button mid-match", "Timers finish on staggered turns"], e: "Building, research, population and armies finish on different turns, so something is always about to finish (Zeigarnik)." },
      { q: "Which option does NOT treat late-game tedium?", o: ["Automated management such as governors", "More build queues for each building", "A big event late in the match", "An early finish once the result is clear"], e: "More queues add more small tasks each turn, exactly what causes the tedium." },
      { q: "How does Civilization VI make the AI easier to understand?", o: ["Makes the AI play as well as a human", "Gives each leader a public agenda", "Bans the AI from surprise war", "Keeps the AI weaker than the player"], e: "Each leader has a public “agenda”, so players understand why they are disliked or attacked." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g30 = {
  ex: { title: "The frame of “Thousand Isles Tide” on one page", html: `
<p><b>Theme:</b> an archipelago where tides change the map. <b>Match:</b> 180 turns; early (1–50) seize islands, middle (50–120) clashes at sea, late (120–180) the race to the finish.</p>
<p><b>Tech tree:</b> 3 branches (Navy, Trade, Charting), 6 tiers, cost 40 × 2<sup>t−1</sup>. Each island gives 6 research per turn.</p>
<p><b>Snowball:</b> A with 6 islands unlocks tier 4 in 9 turns; B with 3 islands needs 18 turns; with the brake (−10% per nation that knows it, up to 30%) it drops to 13 turns.</p>
<ul><li>Late game: group 4 nearby islands into one region with a shared queue; 14 islands become 4 regions</li>
<li>Victory paths: conquest of 60% of capitals · trade of 5,000 gold · charting plus the Great Lighthouse; public progress</li>
<li>Event: at turn 120 a great storm season sinks coastal harbours</li></ul>` },
  steps: [
    "Write the theme, match length and the turns that mark the three phases",
    "Build a 3-branch tech tree with tiered costs and what each branch opens",
    "Calculate the snowball between a player with more land and one with less, with and without brakes",
    "Count late-game decisions per turn and how to reduce them",
    "Write 3 victory paths and how their progress is shown"
  ],
  fields: [
    ["Theme, match length, three phases", "For example: archipelago; 180 turns; early 1–50, middle 50–120, late 120–180", 3],
    ["Tech tree (branches · tiers · costs)", "For example: Navy, Trade, Charting; 6 tiers; cost 40 × 2^(t−1)", 4],
    ["Snowball table and brakes", "For example: 6 islands 9 turns, 3 islands 18 turns, with brake 13 turns", 4],
    ["Late game and victory paths", "How to cut small tasks, a late-game event, 3 public victory paths", 4]
  ],
  check: [
    "There is a match length and three phases",
    "Each tech branch opens a way of playing",
    "There is a snowball table and a brake",
    "There is a way to reduce late-game decisions",
    "At least 3 victory paths with public progress"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g30 = {
  ctx: "A draft 4X: the tech tree is a straight line of 40 technologies. A match lasts 300 turns. A player with twice the cities researches twice as fast, and there are no brakes. At turn 250 a player typically has 35 cities, each with its own build queue. The only victory path is capturing every capital. At the highest difficulty the AI gets +200% resources and declares war at random.",
  qs: [
    { q: "What is wrong with a straight-line tech tree?", o: ["It is too hard for new players starting out", "No choices, every match plays the same", "Research is too fast for the match length", "The AI can't follow the tech tree properly"], e: "A tree is just a progress bar when everyone follows the same path; it needs branches that open different ways of playing." },
    { q: "With no brakes, what happens to the leader at turn 100?", o: ["They must restart from scratch to be fair", "They are attacked by an AI alliance at once", "They usually lose because the AI gets bonuses", "Almost sure to win, the rest is a formality"], e: "The advantage multiplies itself; the remaining 200 turns become a formality without brakes." },
    { q: "What do 35 cities, each with a queue, at turn 250 lead to?", o: ["Very long turns, the late game a chore", "Players get more interesting choices", "The AI runs slower, so it is easier to win", "No effect at all on the experience"], e: "Dozens of small decisions each turn when the victory is already clear; group regions, add governors, cut small tasks." },
    { q: "What should be added to “the only victory path is capturing every capital”?", o: ["More capitals to capture for extra challenge", "Remove victory conditions for more freedom", "Other victory paths, with public progress", "Let the AI capture capitals faster than you"], e: "Several victory paths widen the ways to play; public progress lets players block them." },
    { q: "If the AI gets +200% resources, how many times the player's resources does it have under equal conditions?", o: ["2 times", "3 times", "1.2 times", "4 times"], e: "+200% means 100% + 200% = 300%, 3 times as much. This level easily makes players feel the AI cheats." },
    { q: "How should random AI war declarations change?", o: ["Ban the AI from declaring war all match", "Make the AI declare war even more often", "Keep it, since war is only natural", "Give the AI a personality and reasons"], e: "A believable AI needs a personality and reasons players understand, like each leader's public agenda." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g30 = {
  play: ["Civilization VI (staggered timers, tech boosts, leader agendas)", "Crusader Kings III (dynasties, emergent history, land split among children)", "Europa Universalis IV (map painting, self-set goals)", "Stellaris (from 4X to empire management, late-game crises)", "Old World (a limited number of orders per turn)", "The Battle of Polytopia (compact 4X, short matches)"],
  read: ["Sid Meier's Memoir!: A Life in Computer Games – Sid Meier", "Designing Games – Tynan Sylvester (decisions, depth, emergent stories)", "Characteristics of Games – Elias, Garfield, Gutschera (snowballing, feedback, the leader)", "Game AI Pro – Steve Rabin (editor), chapters on strategy AI"]
};

GD_EN.sourceCatalog = GD_EN.sourceCatalog || {};
Object.assign(GD_EN.sourceCatalog, {
  meierMemoir: { t: "Sid Meier's Memoir!: A Life in Computer Games (book)" }
});
GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g30 = Object.assign(GD_EN.sourceInfo.g30 || {}, { note: "Tech costs, island counts, brake strength and turn counts in the example are illustrative numbers (recalculated). Rule details differ between Civilization versions." });
