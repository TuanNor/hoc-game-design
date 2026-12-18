// English content: genre lesson g27 "Turn-based tactics, tower defense and auto battlers", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g27: {
    time: "50 min",
    title: "Turn-based tactics, tower defense and auto battlers",
    summary: "Three families of small-scale strategy: commanding each soldier on a grid, building towers to stop enemies walking a path, and arranging a team then watching the fight play itself. This lesson complements Strategy and management (g3): hit chance, cover, overwatch, tower roles, wave design, shops, synergies and interest.",
    goals: [
      "Tell small-scale strategy niches apart by what the player controls",
      "Set hit chance, cover and overwatch so players feel it is fair",
      "Design tower roles and a wave, and calculate the damage needed to stop leaks",
      "Design the shop, synergies and interest of an auto battler"
    ],
    body: `
<h3>Niche map</h3>
<p>The Strategy and management lesson (g3) covers economy, armies and large maps. This lesson goes into three smaller families, where each decision targets <b>one soldier, one tile, one tower</b>.</p>
<table><tr><th>Niche</th><th>Core difference</th><th>Reference games</th></tr>
<tr><td>Tactics RPG</td><td>Grid, units with classes that level up, long story; in some games a unit that dies is gone for good</td><td>Fire Emblem, Final Fantasy Tactics</td></tr>
<tr><td>XCOM-like tactics</td><td>Visible hit chance, cover, 2 actions per soldier; a base to manage between missions</td><td>XCOM 2, Phoenix Point</td></tr>
<tr><td>Perfect-information tactics</td><td>No luck; enemies announce attacks in advance, players solve it like a puzzle</td><td>Into the Breach</td></tr>
<tr><td>Path tower defense</td><td>Enemies walk a fixed path, players place towers along it</td><td>Kingdom Rush, Bloons TD 6</td></tr>
<tr><td>Lane defense</td><td>Several parallel lanes, each lane a small battle</td><td>Plants vs. Zombies</td></tr>
<tr><td>Action tower defense</td><td>Players run and fight themselves, placing traps mid-battle</td><td>Orcs Must Die!</td></tr>
<tr><td>Auto battler</td><td>Buy units, arrange the team, the fight plays itself; 8 players compete for one unit pool</td><td>Teamfight Tactics, Dota Auto Chess</td></tr>
<tr><td>Asynchronous auto battler</td><td>Fight against other people's saved teams, no waiting for anyone</td><td>Super Auto Pets</td></tr></table>

<h3>Turn-based tactics: hit chance, cover, overwatch</h3>
<ul>
<li><b>Visible hit chance.</b> Example: base aim 75%, an enemy in half cover subtracts 20, full cover subtracts 40. Attacking from the flank (where the enemy has nothing between you) removes the cover penalty. Two soldiers shooting the same enemy in half cover: each shot 55%, chance of at least one hit = 1 − 0.45 × 0.45 ≈ 80%.</li>
<li><b>Action economy.</b> Each soldier has 2 actions: move then shoot, or dash far using both. Shooting usually ends that soldier's turn. A small number, but it forces players to choose an order.</li>
<li><b>Overwatch</b>: give up the turn to shoot the first enemy that moves in sight, usually with lower accuracy. It turns the enemy's turn into a threat of your own.</li>
<li><b>Announced enemy attacks.</b> Into the Breach shows every attack enemies are about to make and lets players push enemies off target. With luck removed, depth comes from reading the board.</li>
</ul>
<p>Losing to a missed 95% shot still hurts, so many games tilt odds slightly in the player's favour on lower difficulties, or add a small consolation on a miss (graze damage).</p>

<h3>Tower defense: paths, tower roles, waves</h3>
<ul>
<li><b>The path</b> decides everything: loops and corners are where enemies spend longest in range. In games that let players arrange towers into a maze, the path itself is what the player designs.</li>
<li><b>Tower roles:</b> single-target (kills tanky enemies), splash (kills swarms), slow, anti-air, detecting invisible enemies, buffing nearby towers. Each role needs an enemy that “counters” it, so no tower is enough on its own.</li>
<li><b>A wave</b> is a question; tower placement is the answer. Teaching waves (one new enemy type, few of them), test waves (mixing two types), rest waves (easy, letting players rebuild), then a boss wave.</li>
<li><b>Economy:</b> money from each enemy, a bonus for calling a wave early. Players always choose: spend now for safety or save for a pricier tower.</li>
</ul>

<h3>Auto battlers: shop, synergies, interest, positioning</h3>
<ul>
<li><b>Random shop:</b> each round shows a few units, and players pay to roll a new set (rerolling the shop). Three identical units combine into a stronger one.</li>
<li><b>Synergies:</b> units of the same race or class unlock bonuses at thresholds of 2/4/6. Players commit to a direction but must switch when others compete for the same units.</li>
<li><b>Interest:</b> every 10 gold saved earns 1 extra gold per round, up to 5. This is the greedy-or-safe problem: hold 50 gold for maximum interest, or spend so you don't lose health.</li>
<li><b>Positioning:</b> tanky units in front, ranged units in the back corner; place them to dodge assassins that leap into the back line. Positioning is the only skill while the fight plays itself.</li>
</ul>

<div class="case"><b>Teardown: Teamfight Tactics (2019)</b><p>Eight players share a lobby, paired against each other every round, and whoever runs out of health is eliminated. Everyone buys units from <b>one shared pool</b>: if two people collect the same unit, both struggle to get three copies, so players must watch other boards and change direction. Interest on saved gold, plus win-streak or loss-streak bonuses, makes “losing on purpose to bank gold” a calculated strategy. The shared draft round (the carousel) lets the players with the least health pick first, a way of pulling losing players back into contention. Unit sets and synergies are replaced every season. <b>Craft lesson:</b> a shared pool and a draft that favours losers turn a self-playing game into a game of reading opponents.</p></div>

<div class="deep">
<h3>Why players love small-scale strategy</h3>
<p><b>Perceived probability differs from maths.</b> In his GDC 2010 talk, Sid Meier described how players treat favourable odds as almost a sure win and feel cheated when they lose, so a game must account for perception, not just numbers. Tversky and Kahneman (1971) described the “law of small numbers”: people believe short runs must match long-run odds, so missing two 80% shots in a row feels like the game is cheating.</p>
<p><b>Blaming the right thing.</b> According to attribution theory (Weiner, 1985), players keep trying when they believe failure was their own and fixable. A perfect-information game like Into the Breach makes a loss your own misreading of the board, not bad luck.</p>
<p><b>Feeling skilled.</b> A plan that works exactly as intended (pushing two enemies into each other, a tower maze that leaks nothing) is a very clear feeling of competence, a core need in self-determination theory (Ryan, Rigby and Przybylski, 2006).</p>
<p><b>Almost there.</b> “One more copy and it combines” keeps players rerolling the shop once more, much like the near-miss effect (Clark and colleagues, 2009). Good design uses this feeling to create suspense, not to extract real money.</p>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process for making a tower defense level</h3>
<ol>
<li><b>Draw the path</b> and measure how long enemies stay in range of each tower spot.</li>
<li><b>Build a tower table</b>: role, damage per second (DPS), range, price; and an enemy table: health, speed, which tower it counters.</li>
<li><b>Write the wave list</b> following the rhythm of teach, test, rest, boss.</li>
<li><b>Calculate the damage needed</b> for each wave, compared with the money players have by then.</li>
<li><b>Playtest</b> and record: which wave leaks most, which tower nobody buys.</li>
</ol>
<h3>Worked example: the hypothetical game “Village Dike on the Full Moon Night”</h3>
<p>Path tower defense: villagers defend the dike against a horde of water ghosts. The Crossbow Tower hits one target, 25 damage per second, costs 100 gold. Wave 5: 10 ghosts with 200 health, 1 second apart, walking 1.5 m per second through a 12 m stretch of path inside tower range.</p>
<table><tr><th>Step</th><th>Result</th></tr>
<tr><td>Time each ghost spends in range: 12 ÷ 1.5</td><td>8 seconds</td></tr>
<tr><td>From the first one entering to the last one leaving: 9 + 8</td><td>17 seconds</td></tr>
<tr><td>Total health of the wave: 10 × 200</td><td>2,000</td></tr>
<tr><td>Damage needed (ignoring overkill): 2,000 ÷ 17</td><td>≈ 118 per second</td></tr>
<tr><td>Crossbow Towers: 118 ÷ 25 = 4.7, rounded up</td><td>5 towers, 500 gold</td></tr></table>
<p>If players only have about 400 gold by wave 5, this wave will leak. Fixes: make wave 4 a rest wave, or let the Bell Tower deal splash damage to clear swarms more cheaply. Wave 6 teaches flying ghosts, which only anti-air towers can hit.</p>
<h3>Common mistakes</h3>
<ul>
<li>A displayed 95% hit chance that misses again and again, with no softening mechanic.</li>
<li>One tower or one team composition beats every wave: nothing counters it.</li>
<li>Waves that only add health, asking no new question.</li>
<li>An auto battler that doesn't show why you lost: no damage report after the fight.</li>
<li>Interest set too high: saving always wins, nobody spends early.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Hit chance is visible, with a way to handle miss streaks</li><li>Each tower or unit has at least one counter</li><li>Each wave asks a new question or is a rest wave</li><li>Damage needed has been compared with money available</li><li>The auto battler has a post-fight report and an interest cap</li></ul>
</div>`,
    takeaways: [
      "Turn-based tactics: visible hit chance, cover, overwatch, and accounting for how players perceive probability",
      "Tower defense: the path, tower roles with counters, each wave a new question",
      "Auto battlers: a random shop, synergies at thresholds, capped interest, positioning as skill",
      "Always calculate: hit probability, damage needed per wave, money available"
    ],
    exercise: "Choose one of the three niches and design one level or round: for turn-based tactics, a hit chance and cover table; for tower defense, the path, 4 towers, 6 waves and the damage-needed calculation; for an auto battler, the shop, 3 synergies and the interest rule.",
    quiz: [
      { q: "What is the core way Into the Breach differs from XCOM-like tactics?", o: ["No grid, units move around freely", "No luck, enemies announce attacks first", "No bosses, every mission is the same", "No turns, everything flows in one continuous stream"], e: "Into the Breach removes hit chance and shows the attacks enemies are about to make; depth comes from reading the board like a puzzle." },
      { q: "Two soldiers shoot, each with a 60% hit chance. What is the chance at least one hits?", o: ["About 84%", "About 36%", "Exactly 100%", "About 120%"], e: "Both miss: 0.4 × 0.4 = 0.16; at least one hits = 1 − 0.16 = 0.84." },
      { q: "Interest rule: 1 gold per 10 held, up to 5. Holding 37 gold gives how much interest?", o: ["4 gold of interest", "5 gold of interest", "37 gold of interest", "3 gold of interest"], e: "37 ÷ 10 = 3.7, rounded down to 3 gold; the cap of 5 isn't reached." },
      { q: "In tower defense, why does each tower role need an enemy that counters it?", o: ["So the level has a wider range of colours in it", "So players sell off their old towers", "So no single tower is enough alone", "So each wave ends more quickly"], e: "If one tower handles every wave, players build only that tower and lose all choice." },
      { q: "A wave has 3,000 total health and passes through the firing zone in 20 seconds. Towers deal 30 damage per second. How many towers?", o: ["4 towers is just enough", "6 towers is just enough", "5 towers is just enough", "10 towers is just enough"], e: "3,000 ÷ 20 = 150 damage per second; 150 ÷ 30 = 5 towers (ignoring overkill)." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g27 = {
  ex: { title: "The “Temple Wharf” level of “Village Dike on the Full Moon Night” on one page", html: `
<p><b>Path:</b> from the river mouth, looping around the temple yard (a 12 m corner inside tower range), up onto the dike. <b>Money:</b> 300 gold at the start, 10 gold per ghost.</p>
<ul><li>Crossbow Tower · single target · 25 damage/second · 100 gold · weak against swarms</li><li>Bell Tower · splash · 12 damage/second to each ghost in the area · 150 gold · weak against tanky ghosts</li><li>Net Tower · slows by 40% · 120 gold</li><li>Sky Lantern Tower · anti-air · 140 gold</li></ul>
<p><b>Waves:</b> 1–2 teach regular ghosts · 3 tests swarms · 4 rest · 5 ten ghosts with 200 health (needs ≈ 118 damage/second, 5 Crossbow Towers) · 6 teaches flying ghosts.</p>` },
  steps: [
    "Choose a niche and write what the player controls each turn or round",
    "Build a table of the player's tools (soldiers, towers or units) with roles and what counters them",
    "Write the core rules with numbers: hit chance and cover, or waves, or shop and interest",
    "Do at least one check calculation: hit probability, damage needed, or interest",
    "Note one problem that could happen and how to fix it"
  ],
  fields: [
    ["Niche and what the player controls", "For example: path tower defense; placing towers along a looping path", 2],
    ["Tool table (role · numbers · countered by)", "For example: Crossbow Tower · 25/second, 100 gold · weak against swarms", 5],
    ["Core rules with numbers and the list of waves or rounds", "For example: waves 1–2 teach, 3 test, 4 rest, 5 big test, 6 teach a new enemy", 5],
    ["Check calculation and one problem to fix", "For example: 2,000 health ÷ 17 seconds ≈ 118/second, needs 5 towers; only 400 gold available", 3]
  ],
  check: [
    "Each tool has at least one counter",
    "At least one calculation has been redone correctly",
    "There is a teach, test, rest rhythm or equivalent",
    "Players know why they lost",
    "No overlap with the economy and army content of lesson g3"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g27 = {
  ctx: "A draft 8-player auto battler: each round gives 5 gold, interest is 1 gold per 5 gold saved with no cap. Rerolling the shop costs 2 gold. A Dragon synergy at threshold 2 makes the whole team twice as strong. Each player has their own unit pool. After a fight, only win or loss is shown. The team also wants to add a turn-based tactics mode with hidden hit chance.",
  qs: [
    { q: "Holding 60 gold under the current interest rule gives how much per round?", o: ["6 gold per round", "12 gold per round", "5 gold per round", "60 gold per round"], e: "60 ÷ 5 = 12 gold, more than twice the base income. With no cap, saving always wins." },
    { q: "How should the interest rule be fixed?", o: ["Remove interest from the game entirely", "Raise interest so players save more", "Keep it, just lower the reroll price", "1 per 10 gold, with a cap of 5"], e: "Interest per 10 gold with a cap of 5 keeps the greedy-or-safe problem without making saving always win." },
    { q: "What does a Dragon synergy doubling power at threshold 2 cause?", o: ["Everyone collects Dragons, choice is lost", "Players will play longer in each fight", "The shop will show fewer Dragons than before", "Team compositions become far more varied"], e: "A cheap but overpowered synergy becomes the only choice; split it into thresholds 2/4/6 with rising bonuses." },
    { q: "What is lost with private unit pools instead of a shared pool?", o: ["The waiting time between rounds", "The ability to combine units into stars", "The reason to read opponents' boards", "The synergies of each unit race"], e: "A shared pool makes two people competing for the same unit change direction; private pools erase that interaction." },
    { q: "If only win or loss is shown after a fight, what should be added?", o: ["A damage report for each unit", "A long replay video of the fight", "Lots more lighting effects", "A server-wide leaderboard"], e: "Players need to know why they lost to fix their team; a damage report helps them blame the right thing." },
    { q: "What is the problem with a tactics mode with hidden hit chance?", o: ["Players will win every fight too easily", "Players can't make plans", "The machine must compute too many odds", "Soldiers will move too slowly on the grid"], e: "Without seeing the odds, players can't compare options, and losses feel like bad luck. Show the odds and soften miss streaks." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g27 = {
  play: ["XCOM 2 (hit chance, cover, overwatch)", "Into the Breach (perfect-information tactics, announced enemy attacks)", "Fire Emblem: Three Houses (tactics RPG)", "Kingdom Rush (path tower defense, clear tower roles)", "Plants vs. Zombies (lane defense)", "Teamfight Tactics (auto battler, shared pool, interest)"],
  read: ["The Psychology of Game Design (Everything You Know Is Wrong) – Sid Meier (GDC 2010 talk)", "Belief in the Law of Small Numbers – Amos Tversky, Daniel Kahneman (why miss streaks feel like cheating)", "Game Balance – Ian Schreiber, Brenda Romero (damage and economy calculations)", "The Strategy and management lesson (g3) in this course"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g27 = Object.assign(GD_EN.sourceInfo.g27 || {}, { note: "Aim, cover penalties, tower counts, enemy health and the interest rule in this lesson are illustrative numbers (recalculated), not taken from any specific game. Teamfight Tactics rules change by season." });
