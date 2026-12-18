// English content: genre lesson g31 "Shmups and horde survival", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g31: {
    time: "50 min",
    title: "Shmups and horde survival: shmup, bullet hell, bullet heaven",
    summary: "A screen full of bullets: either the enemy's, which players must weave through, or their own, which players bathe in as raw power. This lesson takes apart vertical and horizontal shmups, bullet hell design (hitboxes smaller than the sprite, grazing, readable patterns), twin-stick shooters, and Vampire Survivors-style horde survival games.",
    goals: [
      "Tell the shmup, bullet hell, twin-stick and horde survival niches apart",
      "Design readable bullet patterns with a small hitbox and a graze reward",
      "Build the enemy density and player power curves for a survival run",
      "Design a level-up upgrade draft with combinations and weapon evolutions"
    ],
    body: `
<h3>Niche map</h3>
<p>A <b>shmup</b> (shoot 'em up) is a game about flying and shooting while the screen scrolls by itself. Many niches grew from that root, and one of them flips the roles entirely: instead of dodging bullets, you fire them.</p>
<table><tr><th>Niche</th><th>What is different</th><th>Well-known games</th></tr>
<tr><td>Vertical shmup</td><td>The screen scrolls top to bottom, a tall screen, plenty of room to dodge sideways</td><td>Raiden, 1942</td></tr>
<tr><td>Horizontal shmup</td><td>Side scrolling, terrain as an obstacle, often a weapon power-up system</td><td>Gradius, R-Type</td></tr>
<tr><td>Bullet hell (danmaku)</td><td>Hundreds of bullets arranged in patterns; a tiny hitbox; dodging comes first</td><td>Touhou Project, DoDonPachi</td></tr>
<tr><td>Shmup with a special rule</td><td>One rule changes how you dodge, for example switching colour to absorb same-coloured bullets</td><td>Ikaruga</td></tr>
<tr><td>Twin-stick shooter</td><td>Left stick moves, right stick aims; an open arena on all sides</td><td>Robotron: 2084, Geometry Wars, Nex Machina</td></tr>
<tr><td>RPG / roguelike twin-stick</td><td>Adds dodge rolls, loot, randomly generated rooms</td><td>Enter the Gungeon, The Binding of Isaac</td></tr>
<tr><td>Run and gun</td><td>Walking, jumping and shooting through side-scrolling levels</td><td>Contra, Cuphead</td></tr>
<tr><td>Rail shooter</td><td>The camera moves on its own; players only aim and dodge</td><td>Star Fox, The House of the Dead</td></tr>
<tr><td>Horde survival (survivor-like, bullet heaven)</td><td>Move only, weapons fire automatically; pick upgrades on level-up; enemies grow into the hundreds</td><td>Vampire Survivors, Brotato, 20 Minutes Till Dawn</td></tr></table>
<p>The name “bullet heaven” is a joke pointing at the reversal: in bullet hell you dodge the enemy's bullets; in bullet heaven the screen is full of your own.</p>

<h3>The core loop</h3>
<p><b>Shmups and bullet hell:</b> learn the patterns → dodge and shoot → die or clear the stage → retry to clear without losing a life, then for a high score. Long-time players aim to clear the whole game on a single credit (1CC, one credit clear). <b>Horde survival:</b> move around collecting experience → level up, pick 1 of 3–4 upgrades → more enemies → grow stronger or die → spend gold on permanent upgrades → new run.</p>

<h3>Bullet hell design rules</h3>
<p><b>1. The hitbox is smaller than the sprite.</b> A ship drawn at 32 × 32 pixels may have only a roughly 4 × 4 square in the middle that can be hit, about 16 ÷ 1,024 ≈ 1.6% of the sprite. Touhou lets you hold a button to move slowly and show the hitbox dot. This is why a screen can look unsurvivable while actually having a path through.</p>
<p><b>2. Patterns must be readable.</b> Enemy bullets are bright with a dark outline, clearly different from your own shots and the background. Your own shots are fainter so they don't hide enemy bullets. There are three main pattern types: <b>aimed</b> (fired at where the player is standing, dodged by nudging slightly), <b>fixed</b> (the same pattern every time, can be memorised) and <b>random</b> (reaction, used sparingly). Slow bullets can be dense; fast bullets must be sparse.</p>
<p><b>3. Grazing is rewarded.</b> A bullet that passes very close without hitting gives points or charges a special meter (graze). This rule changes the player's mindset: from staying far from bullets to skimming past them.</p>
<p><b>4. Bombs are a safety valve.</b> A bomb clears bullets from the screen and gives a few seconds of invincibility, in limited supply. Skilled players save bombs for score; newcomers use them to survive.</p>
<p><b>5. Absolute fairness.</b> Bullets must never spawn right on top of the player, there is always at least one way out, and bullets don't change direction without warning. Some games secretly adjust difficulty to how you play (rank), like Battle Garegga; if you use it, skilled players must be able to understand and control it.</p>

<h3>Horde survival design rules</h3>
<ul>
<li><b>One input, many decisions:</b> players only move; every decision goes into where to go and which upgrade to pick.</li>
<li><b>Picking upgrades on level-up</b> (build drafting): 3–4 random options, with a few rerolls. Level-ups come often at first (about every 20–30 seconds) and more rarely later (60–90 seconds).</li>
<li><b>Combinations and evolutions:</b> a max-level weapon plus a specific passive item evolves into a much stronger version. This is the main layer of depth.</li>
<li><b>Enemy density rises with time</b>, not with the player's level: the clock is the enemy. Place special waves and bosses at minute marks.</li>
<li><b>The power curve:</b> weak at the start, a squeeze in the middle, clearing the whole screen at the end. That “I've become a god” feeling is what this niche sells.</li>
<li><b>Performance is design:</b> hundreds of enemies and bullets need enemy pooling, effect limits and simplified collision.</li>
</ul>

<h3>Common mistakes</h3>
<ul>
<li>Enemy bullets the same colour as the background or your own shots.</li>
<li>A hitbox as big as the whole ship: players die without understanding why.</li>
<li>A horde survival game where one option is always right: picking upgrades becomes a formality.</li>
<li>Effects so dense that players lose track of their character and dangerous bullets.</li>
<li>No squeeze: the run is flat from start to finish.</li>
</ul>

<div class="deep">
<h3>Why players love a screen full of bullets: the psychology</h3>
<p><b>Narrow attention and absorption.</b> According to perceptual load theory (Lavie, 1995), when the task at hand demands a lot of attention, the brain has little capacity left for distractions. Bullet hell takes up nearly all of a player's attention, so they slip into flow (Csikszentmihalyi, 1990) and lose track of time.</p>
<p><b>Nearly hit, still alive.</b> Clark and colleagues (2009) found that “near-misses” in gambling activate brain areas linked to reward and make people want to keep playing. Grazing turns the feeling of nearly dying into a deliberate reward; designers should use it for real skill, not for luck.</p>
<p><b>Feeling capable.</b> Self-determination theory (Ryan, Rigby and Przybylski, 2006) treats feeling competent as a core need. Bullet hell gives the hard kind of competence (clearing a stage for the first time); horde survival gives the easy kind (clearing the whole screen).</p>
<p><b>Unpredictable rewards.</b> Variable reward schedules (Ferster and Skinner, 1957) keep a behaviour going most persistently. Every level-up is like opening a box: you don't know what the 3 options will be, and one may be the missing piece for an evolution.</p>
<div class="case"><b>Teardown: Vampire Survivors (poncle, 2022)</b><p>Players only move; weapons attack automatically on their own rhythm. Defeated enemies drop experience gems; collect enough to level up and pick 1 of a few items: a new weapon, an upgrade to an existing one, or a passive item that boosts stats. A max-level weapon plus the right passive item, followed by opening a chest from an elite enemy after minute 10, evolves into a much stronger version. A stage lasts 30 minutes; at minute 30 Death appears and ends the run. Enemies keep growing until they cover the screen, and right at that point evolved weapons sweep them all away. Gold collected buys permanent upgrades for the next run. The game sold very cheaply with simple graphics, but its upgrade-picking loop and god-like feeling opened up an entire new niche. <b>Craft lesson:</b> cut inputs to focus decisions on choosing; use the clock as the enemy; put the strongest feeling at the end of the run.</p></div>
<h3>Trade-offs</h3>
<ul>
<li><b>Difficulty and accessibility:</b> pure bullet hell only suits devotees; easy modes, extra lives and section practice help newcomers get in.</li>
<li><b>Chaos and readability:</b> the more effects, the more satisfying, but the harder it is to see danger; you need a display priority order.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: building a bullet hell boss or a survival run</h3>
<ol>
<li><b>Lock the feeling</b> in one sentence: “threading through narrow gaps” or “becoming a god at minute 12”.</li>
<li><b>Lock the measurements:</b> ship size, hitbox, graze zone, fast and slow movement speed.</li>
<li><b>Draw bullet patterns on paper</b> or in a tool, noting type (aimed, fixed, random), speed and the way out.</li>
<li><b>For survival: build a per-minute table</b> with enemies per minute, enemy health, the damage needed to keep up and the player's expected damage.</li>
<li><b>Check readability</b> with a shrunk screenshot converted to black and white: can you still see the ship and the dangerous bullets?</li>
<li><b>Test with real people:</b> record where they die, whether they can say why, and at which minute they get bored.</li>
</ol>
<h3>Worked example: “Will-o'-Wisp Village Festival” (hypothetical game)</h3>
<p>A 15-minute horde survival game: the player carries a lantern to protect a village from will-o'-wisps. Enemies spawn at 20 per minute at first, rising 15% each minute; enemy health starts at 10 and gains 2 per minute. Damage needed to keep up = enemies per minute × health ÷ 60.</p>
<table><tr><th>Minute</th><th>Enemies/min</th><th>Enemy health</th><th>Needed (damage/second)</th><th>Player has</th><th>Ratio</th></tr>
<tr><td>0</td><td>20</td><td>10</td><td>≈ 3.3</td><td>8</td><td>≈ 2.4</td></tr>
<tr><td>5</td><td>≈ 40</td><td>20</td><td>≈ 13.3</td><td>20</td><td>1.5</td></tr>
<tr><td>10</td><td>≈ 81</td><td>30</td><td>40.5</td><td>120</td><td>≈ 3.0</td></tr></table>
<p>Minute 5 is <b>the squeeze</b> (ratio 1.5: just enough to survive, you have to move cleverly). After that the first evolved weapon (max-level hand lantern + bronze charm) lifts the ratio to about 3: the screen gets swept clean. At minute 15 the boss, the Mother Wisp, appears. Enemies at minute 10 are 20 × 1.15<sup>10</sup> ≈ 81, at minute 15 ≈ 163. <b>Level-up:</b> pick 1 of 3, with 2 rerolls per run. <b>Readability:</b> wisps are cold blue, your own shots warm yellow at 40% opacity, and the character always has a white outline.</p>
<h3>Questions that come up in design reviews</h3>
<ul>
<li>How many pixels is the hitbox, and can players see it?</li>
<li>Does this bullet pattern have a way out at every moment?</li>
<li>Which minute is the squeeze, and which is the god moment?</li>
<li>Is there an upgrade that is always right, or one nobody picks?</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>The hitbox is smaller than the sprite and can be shown</li><li>Enemy bullets differ in colour from your shots and the background, readable in black and white</li><li>Each bullet pattern lists type, speed and way out</li><li>There is a graze reward or a reason to skim past bullets</li><li>The per-minute table has enemies, health, damage needed and ratio</li><li>There is a squeeze and a god moment</li><li>Every upgrade option has moments when it is worth picking</li></ul>
</div>`,
    takeaways: [
      "Shmups have many niches; bullet heaven flips the roles: a screen full of your own bullets",
      "Bullet hell stays fair through a small hitbox, readable patterns and a constant way out; grazing rewards skimming close",
      "Horde survival focuses every decision on movement and upgrade picks; the clock is the enemy",
      "Build the curve with a per-minute table: a squeeze before the god moment"
    ],
    exercise: "Design a 15-minute horde survival run or a bullet hell boss: the feeling, hitbox measurements, a per-minute table (enemies, health, damage needed, ratio) or 3 bullet patterns (type, speed, way out), and colour rules for readability.",
    quiz: [
      { q: "A ship is 40 × 40 pixels with a 4 × 4 hitbox. What percentage of the sprite is the hitbox?", o: ["10%", "1%", "4%", "0.1%"], e: "16 ÷ 1,600 = 0.01 = 1%." },
      { q: "How does grazing change the player's mindset?", o: ["From skimming bullets to staying far away", "From shooting nonstop to only dodging", "From staying far away to skimming bullets", "From using bombs to saving them to the end"], e: "Rewarding bullets that pass close makes players deliberately skim near them." },
      { q: "In a horde survival game, what is the real main enemy?", o: ["The clock, enemies grow with time", "The final boss, there from the start", "Other players in the same lobby", "The terrain, blocking your movement"], e: "Enemy density rises with time, not with the player's level." },
      { q: "At minute 8 there are 60 enemies per minute with 26 health each. How much damage per second keeps up?", o: ["13", "60", "1,560", "26"], e: "60 × 26 ÷ 60 = 26 damage per second." },
      { q: "Why should the player's shots be fainter than enemy bullets?", o: ["So the game runs faster on weak machines", "So they don't hide dangerous bullets", "So the player shoots a little less often", "So the boss looks bigger and scarier"], e: "Display priority: enemy bullets and the character must stand out most." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g31 = {
  ex: { title: "“Will-o'-Wisp Village Festival” on one page", html: `
<p><b>Feeling:</b> surrounded in a dark village, then becoming the lantern bearer who sweeps away every wisp at minute 12. <b>Measurements:</b> character 32 × 32, hitbox 8 × 8, experience pickup radius 48.</p>
<table><tr><th>Minute</th><th>Enemies/min</th><th>Health</th><th>Needed</th><th>Has</th><th>Ratio</th></tr>
<tr><td>0</td><td>20</td><td>10</td><td>≈ 3.3</td><td>8</td><td>≈ 2.4</td></tr>
<tr><td>5</td><td>≈ 40</td><td>20</td><td>≈ 13.3</td><td>20</td><td>1.5</td></tr>
<tr><td>10</td><td>≈ 81</td><td>30</td><td>40.5</td><td>120</td><td>≈ 3.0</td></tr></table>
<ul><li>Evolution: max-level hand lantern + bronze charm → spinning lantern (a ring of fire circling you)</li>
<li>Level-up: pick 1 of 3, 2 rerolls per run</li>
<li>Colour: wisps cold blue, your shots warm yellow at 40% opacity, character with a white outline</li></ul>` },
  steps: [
    "Write the feeling and choose the niche (bullet hell or horde survival)",
    "Lock the measurements: sprite size, hitbox, radii",
    "Build a per-minute table or 3 bullet patterns with type, speed and way out",
    "Design level-ups and evolutions, or bombs and grazing",
    "Write colour rules and the display priority order"
  ],
  fields: [
    ["Feeling and niche", "For example: 15-minute survival; surrounded, then a god at minute 12", 2],
    ["Measurements (sprite · hitbox · radii)", "For example: 32 × 32 · 8 × 8 · pickup 48", 3],
    ["Per-minute table or 3 bullet patterns", "For example: minute 5 · 40 enemies · 20 health · need 13.3 · have 20 · ratio 1.5", 5],
    ["Level-ups, evolutions and colour rules", "Number of options, rerolls, one evolution recipe, enemy and player bullet colours", 4]
  ],
  check: [
    "The hitbox is smaller than the sprite",
    "There is a per-minute table or bullet patterns with type, speed and way out",
    "There is a squeeze and a god moment",
    "There is at least one combination or evolution recipe",
    "Enemy bullets differ in colour from your shots and the background"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g31 = {
  ctx: "A draft bullet hell game with a survival mode: the ship is drawn at 24 × 24 pixels and the whole sprite is the hitbox. Enemy bullets are red, and the player's shots are also red and equally bright. The boss has a random pattern that fills the whole screen with no gaps. In survival mode, enemies per minute rise with the player's level, and there is a “+50% damage” upgrade that everyone picks first.",
  qs: [
    { q: "What does a hitbox covering the whole 24 × 24 sprite cause?", o: ["Players die when they feel they weren't hit", "Dodging is too easy, the game loses its edge", "The machine must compute too many collisions", "The ship looks smaller than its real size"], e: "A bullet touching a wing tip kills you; the hitbox should be small, centred, and possible to show." },
    { q: "If the hitbox shrinks to 4 × 4, roughly what percentage of the sprite is it?", o: ["About 17%", "About 4%", "About 2.8%", "About 0.3%"], e: "16 ÷ 576 ≈ 0.028 ≈ 2.8%." },
    { q: "How should both sides' bullets being equally bright red be fixed?", o: ["Make your own shots brighter than the enemy's", "Make enemy bullets smaller and harder to see", "Keep it so the screen looks consistent", "Recolour your shots and make them fainter"], e: "Enemy bullets must stand out most; your shots should be a different colour and fainter so they don't hide them." },
    { q: "What is wrong with a random, screen-filling pattern with no gaps?", o: ["No way out, deaths aren't down to skill", "Too few bullets, the boss isn't scary enough", "Random patterns are always easier than fixed", "Nothing, final bosses are allowed to do this"], e: "The absolute fairness rule: there is always at least one way out." },
    { q: "What harm comes from enemy counts rising with the player's level?", o: ["Enemies never get dense enough over the run", "Players are punished for levelling quickly", "The clock becomes the main enemy", "No harm, that is what makes it fair"], e: "Enemies should rise with time; tying them to level punishes good players and kills the god-like feeling." },
    { q: "How should the “+50% damage” upgrade everyone picks first be handled?", o: ["Raise it to +100% to make it clearer", "Make every upgrade a +50% boost", "Weaken it or add a trade-off", "Keep it because players like it"], e: "One always-right option makes picking a formality; weaken it or attach a cost." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g31 = {
  play: ["Vampire Survivors (move only, weapon evolutions, Death at minute 30)", "Touhou Project (hitbox shown when moving slowly, grazing)", "DoDonPachi (Cave-style bullet hell, score chains)", "Ikaruga (switch colours to absorb bullets)", "Enter the Gungeon (twin-stick, dodge roll, slow readable bullets)", "Brotato (wave-based horde survival with a shop)"],
  read: ["Game Feel – Steve Swink (control feel and feedback)", "Juice It or Lose It – Martin Jonasson, Petri Purho (effects that make a game satisfying)", "The Art of Screenshake – Jan Willem Nijman (lessons from making shooters)", "Game Maker's Toolkit channel – Mark Brown"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g31 = Object.assign(GD_EN.sourceInfo.g31 || {}, { note: "Sprite sizes, hitboxes, enemy counts, health and damage in the example are illustrative numbers (recalculated), not taken from any specific game." });
