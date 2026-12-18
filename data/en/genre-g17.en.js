// English content: genre lesson g17 "Survival and crafting", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g17: {
    time: "50 min",
    title: "Survival and crafting",
    summary: "Hunger, cold and darkness push players outside; what they bring back becomes tools, a base and a path to more dangerous places. This lesson takes apart the survival niches, needs meters, tiered crafting trees, day-night pressure, death penalties and how to avoid a boring grind.",
    goals: [
      "Tell survival sandbox, survival horror, base building, colony survival and multiplayer survival apart",
      "Set drain rates for needs meters so each meter forces a different decision",
      "Split the crafting tree into resource tiers tied to increasingly dangerous regions",
      "Compute the grind time of each upgrade step and choose a sensible death penalty"
    ],
    body: `
<h3>Niche map</h3>
<p>Survival crafting games drop players somewhere with nothing: they must find food, stay warm, make tools and build shelter. The niches differ in <b>where the pressure comes from</b> and <b>what players build for</b>:</p>
<table><tr><th>Niche</th><th>What is different</th><th>Reference games</th></tr>
<tr><td>Survival sandbox</td><td>Randomly generated world, no main path, players set their own goals</td><td>Minecraft, Don't Starve</td></tr>
<tr><td>Story-driven exploration survival</td><td>Hand-built world, progress by finding recipes and new places</td><td>Subnautica, The Long Dark</td></tr>
<tr><td>Survival horror</td><td>Scarcity creates fear rather than building; very little crafting (see the Horror lesson)</td><td>Resident Evil, The Forest</td></tr>
<tr><td>Base building and defence</td><td>The base is the main reward; regular attacks test it</td><td>Valheim, 7 Days to Die</td></tr>
<tr><td>Colony survival</td><td>Indirect control of many people, each with their own needs and mood</td><td>RimWorld, Oxygen Not Included, Frostpunk</td></tr>
<tr><td>Day-by-day story survival</td><td>Few characters, each day you choose who scavenges and who stays home; heavy on moral choices</td><td>This War of Mine</td></tr>
<tr><td>Competitive multiplayer survival</td><td>The biggest danger is other players; bases can be raided</td><td>Rust, DayZ</td></tr>
<tr><td>Co-op multiplayer survival</td><td>The group splits the work: hunter, builder, cook</td><td>Don't Starve Together, Grounded</td></tr></table>

<h3>The core loop</h3>
<ol>
<li><b>Pressure rises:</b> hunger drains, night is coming, winter approaches.</li>
<li><b>Go out and gather:</b> wood, stone, food; the further you go, the better the loot and the greater the danger.</li>
<li><b>Come back to craft and build:</b> turn raw materials into tools, shelter, better food.</li>
<li><b>Unlock a new tier:</b> new tools reach new regions and new resources, and the loop repeats at a higher level.</li>
</ol>
<p>The short loop is one trip (a few minutes): go out, get back before dark. The long loop is the chain of tiers (dozens of hours): from a stone axe to a forge. The core feeling is <b>“from nothing to mastery”</b>.</p>

<h3>Five rules that make survival work</h3>
<p><b>1. A needs meter is a clock, not a chore.</b> Each meter (hunger, thirst, cold, sanity) must force a different decision. Hunger pushes you out; cold pulls you back to the fire; sanity makes you avoid the dark. If two meters are solved by the same action (eating fills both), drop one. Early on, a game should have only 2–3 meters. An empty meter should drain health slowly rather than kill instantly, so players still have time to react.</p>
<p><b>2. The crafting tree goes in tiers, each tier tied to a region.</b> A new tier needs resources from a more dangerous region, and the previous tier's tools help you survive there. Valheim is a clear example: copper and tin from the Black Forest make bronze, and bronze helps you survive the Swamp, where the iron is. Each new recipe should unlock <b>something new you can do</b> (swim further, mine hard rock, stay warm through the night), not just raise a number.</p>
<p><b>3. Day and night set the rhythm.</b> Day is for travelling far and gathering; night is for going home, crafting and defending. A common ratio is a day twice as long as the night. In Don't Starve, standing in total darkness gets you attacked by something unseen, so fire is the first thing to secure. 7 Days to Die raises the pressure on a bigger beat: every 7th night a horde floods in.</p>
<p><b>4. The death penalty must match the time invested.</b> Three common levels: permanent death that loses the whole world (Don't Starve by default, the hardest mode of many games), dropping your pack where you died and having to go back for it (Minecraft, Valheim), or losing only a small part. The longer the game, the more it should keep <b>the base and unlocked recipes</b>, punishing only what you carry.</p>
<p><b>5. Control grind risk.</b> Every upgrade step has a computable time: <b>resources needed ÷ gathering rate</b>. If a major upgrade needs more than a few in-game days of nothing but chopping trees, players feel they are working, not playing. Fixes: better tools gather faster, high-tier resources replace many low-tier ones, and by mid-game machines gather automatically.</p>

<h3>How does survival horror differ from survival crafting?</h3>
<p>Both are about scarcity, but for very different ends. In survival horror (the Horror lesson), short ammo and medicine make every fight a frightening decision; crafting is just mixing a few things. In survival crafting, scarcity is the <b>starting point</b> players climb up from. Blend the two (The Forest) and you must choose: the sturdier the base, the weaker the fear.</p>

<h3>Teardown: Don't Starve (Klei, 2013)</h3>
<p>Three meters: health, hunger, sanity. Each pushes players in a different direction: hunger forces foraging, sanity drops in darkness or near monsters, and when it gets low shadow creatures start to appear and attack. Night demands fire, and fire costs grass and wood, so the day always has work. Winter turns staying warm into a new challenge that needs preparing the season before. Death loses the world, unless players have already made a revival item. <b>Craft lesson:</b> three meagre meters, each pulling a different way, plus the rhythm of day, night and seasons, are enough to create hundreds of small decisions without a giant crafting tree.</p>

<div class="deep">
<h3>Why players love chopping trees for dozens of hours: the psychology</h3>
<p><b>Climbing the hierarchy of needs.</b> Maslow (1943) ranked human needs in levels: survival, safety, and only then belonging and self-fulfilment. The model is still debated, but survival games follow exactly that path: get fed, get a roof, then decorate the base and show it to friends.</p>
<p><b>Made by hand, valued more.</b> The IKEA effect (Norton, Mochon, Ariely, 2012): people value things they made themselves more. A house built plank by plank is worth more than one given to you.</p>
<p><b>Fear of losing what you have.</b> The endowment effect (Kahneman, Knetsch, Thaler, 1990) and prospect theory show that losing hurts more than gaining. That is why base attacks, or another player being able to raid your home, create huge tension, but can easily drive players away if they lose too much.</p>
<p><b>The closer the goal, the harder you push.</b> According to the goal-gradient hypothesis (Kivetz et al., 2006), people speed up as they near completion. “Just 3 more iron bars for the forge” makes players take one more trip even with night falling.</p>
<h3>Trade-offs</h3>
<ul>
<li><b>Realistic or fun:</b> adding thirst, sleep and toilet meters makes the game more lifelike but turns it into chores.</li>
<li><b>Safety or tension:</b> the sturdier the base, the more comfortable players feel but the more survival pressure fades; many games keep the pressure with attacks or harsh seasons.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: designing the survival loop and crafting tree</h3>
<ol>
<li><b>Lock the feeling</b> in one sentence (for example “cold, lonely, every night is a crossing”).</li>
<li><b>Choose 2–3 needs meters</b> and write which decision each one forces.</li>
<li><b>Draw the tiered crafting tree</b>: for each tier note the region, new resources, new dangers, the new thing players can do.</li>
<li><b>Build a rates table</b>: how much each meter drains per minute, how much of each resource is gathered per minute, how long each upgrade step takes.</li>
<li><b>Choose the death penalty</b> and write down exactly what is lost and what is kept.</li>
<li><b>Test the first 3 in-game days</b> with newcomers: what kills them, do they build shelter before the first night.</li>
</ol>
<h3>Worked example: the hypothetical game “Misty Pass”</h3>
<p>The player is stranded on a mountain pass in winter. One in-game day-night cycle lasts 12 real minutes: 8 minutes of day, 4 of night. Two needs meters:</p>
<table><tr><th>Meter</th><th>Drain</th><th>Refill</th><th>Forces the decision</th></tr>
<tr><td>Hunger (100)</td><td>10 per minute</td><td>Rice ball +25, hot soup +40</td><td>Travel far for food or stay close to home</td></tr>
<tr><td>Warmth (100)</td><td>Day 5, night 15 per minute when outdoors</td><td>Near fire +30 per minute, hot soup +20</td><td>Get back before night or risk staying out</td></tr></table>
<p>When a meter reaches 0 you lose 1 health per second; health is 100, so you have 100 seconds to recover. One night outdoors costs 4 × 15 = 60 warmth: someone at 70 warmth survives but ends at 10, a very close call.</p>
<table><tr><th>Tier</th><th>Region</th><th>Resources</th><th>New thing you can do</th></tr>
<tr><td>1. Wood and stone</td><td>Valley</td><td>Wood, stone, grass</td><td>Campfire, tent, stone axe</td></tr>
<tr><td>2. Iron</td><td>Pine forest (wolves)</td><td>Iron ore, hide</td><td>Hide coat halves warmth drain, short night trips possible</td></tr>
<tr><td>3. Black steel</td><td>Abandoned mine (monsters at night)</td><td>Black ore</td><td>Stove keeps the whole house warm, can mine ice rock</td></tr></table>
<p><b>Grind check:</b> the stove needs 20 black steel bars, each made from 3 ore, so 60 ore. Mining 4 ore per minute takes 15 minutes, nearly 2 in-game days (8-minute days): acceptable for a major upgrade. The first draft needed 40 bars, i.e. 30 minutes of mining, nearly 4 days of nothing but mining: too long, so it was cut.</p>
<p><b>On death:</b> drop the materials pack where you died, and it stays there until collected; keep worn gear, the house and recipes. Hard mode: death loses the world.</p>
<h3>Common mistakes</h3>
<ul>
<li>Too many needs meters from the start; players only refill meters.</li>
<li>A wide but shallow crafting tree: 200 recipes, most differing only in numbers.</li>
<li>Upgrade steps needing hundreds of the same resource, with no faster gathering tool.</li>
<li>No reason to leave the base once it is complete: the mid-game goes dead.</li>
<li>Death destroys the whole base after 20 hours of play with no warning.</li>
<li>The first night arrives before newcomers understand what to do.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Each needs meter forces a different decision</li><li>No more than 3 meters at the start</li><li>Each crafting tier is tied to a region and unlocks a new thing to do</li><li>A table of gathering rates and time per upgrade step</li><li>A major upgrade takes no more than a few in-game days</li><li>It is written down what death costs and what it keeps</li><li>Each tier gives a new reason to leave the base</li></ul>
</div>`,
    takeaways: [
      "The loop: pressure rises, go out and gather, come back to craft, unlock a new tier; the core feeling is from nothing to mastery",
      "Each needs meter must force a different decision; a few meters pulling different ways beat many similar ones",
      "The crafting tree goes in tiers, each tied to a more dangerous region and unlocking a new thing to do",
      "Compute grind time as resources divided by gathering rate; punish what is carried, keep the base and recipes"
    ],
    exercise: "Design the survival loop for your game: a feeling sentence, 2–3 needs meters (drain, refill, the decision each forces), a 3-tier crafting tree tied to regions, the time calculation for one major upgrade, and the death rule.",
    quiz: [
      { q: "What is the core difference between colony survival and survival sandbox?", o: ["There are no needs meters of any kind", "Indirect control of many characters", "There is never any dangerous night", "The player has only one single character"], e: "In RimWorld or Oxygen Not Included, players give orders to many characters, each with their own needs and mood." },
      { q: "The stove needs 20 bars, each from 3 ore, mining 4 ore per minute. How long to mine enough?", o: ["5 minutes", "60 minutes", "15 minutes", "20 minutes"], e: "20 × 3 = 60 ore; 60 ÷ 4 = 15 minutes." },
      { q: "When should a needs meter be dropped?", o: ["When it is solved the same way as another", "When it makes players leave home to travel far", "When it drains only at night, not during the day", "When it forces players to stand near the fire"], e: "Each meter must force a different decision. Two meters solved by the same action only add chores." },
      { q: "For a long survival game, which death penalty makes most sense?", o: ["Delete the whole world with no warning", "No penalty so players never get discouraged", "Lose every recipe unlocked in the game", "Drop what's carried, keep base and recipes"], e: "Punishing what is carried creates tension; losing the base or recipes after dozens of hours drives players away. Permanent death should be a mode players opt into." },
      { q: "In survival horror, what does scarcity mainly serve?", o: ["Making the base grow bigger and prettier", "Making every fight a frightening decision", "Making the crafting tree longer with more tiers", "Making players want to show their home to friends"], e: "In survival horror, short ammo and medicine create fear; in survival crafting, scarcity is the starting point to climb from." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g17 = {
  ex: { title: "The survival loop of “Misty Pass” on one page", html: `
<p><b>Feeling:</b> cold, lonely, every night is a crossing. Day 8 minutes, night 4 minutes.</p>
<ul><li>Hunger 100: drains 10 per minute; rice ball +25, hot soup +40 · forces a choice between travelling far and staying close</li>
<li>Warmth 100: outdoors drains 5 per minute by day, 15 by night; near fire +30 per minute · forces a choice between getting back in time and risking staying out</li></ul>
<p><b>Crafting tree:</b> Wood and stone (valley: fire, tent) → Iron (pine forest with wolves: hide coat halves warmth drain) → Black steel (abandoned mine: stove warms the whole house).</p>
<p><b>Grind:</b> stove 20 bars × 3 ore = 60 ore, mining 4 per minute → 15 minutes, nearly 2 in-game days.</p>
<p><b>On death:</b> drop the materials pack, keep worn gear, the house and recipes. Hard mode: lose the world.</p>` },
  steps: [
    "Write the game's feeling in one sentence and the length of day and night",
    "Choose 2–3 needs meters, note drain rate, how to refill and the decision each forces",
    "Draw a 3-tier crafting tree: region, resources, danger, new thing you can do",
    "Compute the time for one major upgrade and fix it if too long",
    "Write the death rule: what is lost, what is kept, whether there is a hard mode"
  ],
  fields: [
    ["Feeling and day-night rhythm", "For example: cold, lonely; day 8 minutes, night 4 minutes", 2],
    ["Needs meters (drain · refill · decision forced)", "For example: Warmth: drains 15/min at night · near fire +30/min · get back in time or risk staying out", 4],
    ["3-tier crafting tree and the grind calculation", "For example: Wood and stone → Iron → Black steel; stove 60 ore ÷ 4 per minute = 15 minutes", 5],
    ["Death rule", "What is lost, what is kept, how to recover it; what hard mode looks like", 3]
  ],
  check: [
    "Each needs meter forces a different decision",
    "No more than 3 meters at the start",
    "Each tier is tied to a region and unlocks a new thing to do",
    "There is a time calculation for one major upgrade",
    "Death keeps the base and recipes, except in hard mode"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g17 = {
  ctx: "A draft survival game: from the first minute there are 6 meters, hunger, thirst, cold, sleep, sanity and toilet; eating one soup refills both hunger and thirst. The crafting tree has 150 recipes, most of them the same item with higher stats. One major upgrade needs 300 wood, chopping by hand gives 5 wood per minute and there is no better axe. Dying loses the whole base. The first night arrives after 3 minutes of play.",
  qs: [
    { q: "What is the biggest problem with 6 needs meters from the start?", o: ["Players just refill meters, a chore", "The game becomes far too easy for new players", "The game world will look too empty and dreary", "Players will never want to leave their base"], e: "The start of the game should have 2–3 meters, each forcing a different decision. Add more later only if really needed." },
    { q: "What does a soup that refills both hunger and thirst reveal?", o: ["The soup is too strong, so cut its refill", "Two meters solved alike, so merge or drop one", "The game needs many more kinds of soup", "The game needs another meter to keep players busy"], e: "If one action solves both meters, they create no extra decisions; merge them or drop one." },
    { q: "300 wood at 5 wood per minute. How long, and what's the problem?", o: ["30 minutes, just right for a major upgrade", "6 minutes, too fast so effort feels absent", "15 minutes, acceptable for a small step", "60 minutes of chopping: work, not fun"], e: "300 ÷ 5 = 60 minutes. Add faster gathering tools, cut the amount, or mix several resources from several regions." },
    { q: "How should 150 recipes that mostly differ in stats be fixed?", o: ["Add recipes to reach 300 new items", "Keep them, since many items is deep", "Fewer items, each tier adds new acts", "Remove crafting from the game entirely"], e: "Each new recipe should unlock a new thing to do (enter a cold region, mine hard rock), tied to a new region." },
    { q: "How should “dying loses the whole base” change?", o: ["Drop what's carried, keep the base", "Lose the base and recipes too, for more tension", "No penalty, respawn right where you died", "Lose half the base, chosen randomly each time"], e: "Punishing what is carried creates tension without erasing dozens of hours; players who want it hard choose a permadeath mode." },
    { q: "What is wrong with the first night arriving after 3 minutes?", o: ["The night is too long compared with the day", "Newcomers don't yet know how to survive the night", "Players have far too much free time on their hands", "Night monsters become far too weak and too easy"], e: "The first day should be long enough for newcomers to learn fire and shelter; for example an 8-minute day and a 4-minute night." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g17 = {
  play: ["Don't Starve (three meters pulling three ways, night and seasons)", "Minecraft (survival mode, crafting tree by material)", "Valheim (resource tiers tied to regions, items dropped at a tombstone)", "Subnautica (story-driven exploration survival)", "RimWorld (colony survival, each person's needs and mood)", "7 Days to Die (regular hordes testing the base)", "This War of Mine (story survival, moral choices)"],
  read: ["Designing Games – Tynan Sylvester (the RimWorld designer on systems and emotion)", "Advanced Game Design: A Systems Approach – Michael Sellers (loops and resource systems)", "A Theory of Fun for Game Design – Raph Koster (learning and mastery)", "Game Maker's Toolkit channel – Mark Brown (many videos on loops and progression)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g17 = Object.assign(GD_EN.sourceInfo.g17 || {}, { note: "Meter drain rates, day and night lengths, resource amounts and grind times in the lesson are illustrative numbers (recalculated), not taken from any specific game." });
