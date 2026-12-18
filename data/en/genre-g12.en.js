// English content: genre lesson g12 "Shooters: FPS and TPS", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};
GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g12: {
    time: "50 min",
    title: "Shooters: FPS and TPS",
    summary: "It's all aiming and shooting, yet an arena match, a tactical round and a loot run are three different games. This lesson takes apart the shooter niches, time to kill, recoil and spread, weapon roles, lanes and sightlines on maps, and aim assist on controllers.",
    goals: [
      "Tell shooter niches apart by time to kill, death rules and reward loops",
      "Compute time to kill from health, damage and fire rate",
      "Split weapon roles by range and match a map's sightlines to its weapons",
      "Understand the kinds of controller aim assist and where they cause imbalance"
    ],
    body: `
<h3>FPS, TPS and the niches</h3>
<p>An <b>FPS</b> (first-person shooter) puts the screen at the character's eyes. A <b>TPS</b> (third-person shooter) places the camera over the shoulder, showing the character and letting you see around corners, which changes what cover and blind corners mean. The niches differ in their core rules:</p>
<table><tr><th>Niche</th><th>Which rule differs</th><th>Reference games</th></tr>
<tr><td>Arena</td><td>Very fast movement, weapons and armour picked up on the map, long time to kill so tracking skill decides</td><td>Quake III Arena, Unreal Tournament</td></tr>
<tr><td>Boomer shooter</td><td>Single-player, crowds of enemies, constant movement, no cover, no regenerating health</td><td>DOOM (1993), DOOM (2016), Dusk</td></tr>
<tr><td>Tactical competitive</td><td>One life per round, very fast kills, buying weapons with round money, listening for footsteps</td><td>Counter-Strike 2, Valorant, Rainbow Six Siege</td></tr>
<tr><td>Hero shooter</td><td>Each character has a kit and a role, the team must coordinate</td><td>Overwatch 2, Team Fortress 2</td></tr>
<tr><td>Military realism</td><td>Very large maps, bullet drop, squad command and communication</td><td>Arma 3, Squad</td></tr>
<tr><td>Arcade military and large-scale war</td><td>Fast kills, instant respawns, lots of vehicles or killstreaks</td><td>Call of Duty, Battlefield</td></tr>
<tr><td>Battle royale</td><td>Huge player counts, a shrinking safe zone, looting from scratch, one life</td><td>PUBG: Battlegrounds, Fortnite, Apex Legends</td></tr>
<tr><td>Extraction</td><td>You must get out to keep your loot, dying loses what you carry</td><td>Escape from Tarkov, Hunt: Showdown</td></tr>
<tr><td>Looter shooter</td><td>Random guns with stats, enemies with health bars, long-term play</td><td>Borderlands, Destiny 2, The Division</td></tr>
<tr><td>Cover-based TPS</td><td>Press to snap to cover, pop out to shoot; a rhythm of cover, peek, reposition</td><td>Gears of War</td></tr></table>

<h3>The core loop</h3>
<p>Gather information (sound, sight, the minimap) → pick a position → aim, shoot, dodge → win and take the position or reward, lose and respawn or wait for the next round → adjust. The short loop lasts seconds; the middle loop is a round or a match; the long loop is levelling up, unlocking guns, climbing the ranks.</p>

<h3>Rule 1: time to kill decides the whole genre</h3>
<p><b>Time to kill</b> (TTK) is how long it takes, firing continuously and hitting every shot, to take down a full-health opponent. The first shot fires immediately, so:</p>
<p><b>TTK = (shots needed − 1) × (60 ÷ rounds per minute)</b></p>
<p>Example: 100 health, 25 damage per shot, a gun firing 600 rounds per minute (0.1 seconds per shot) → 4 shots needed → TTK = 3 × 0.1 = 0.3 seconds. Compare with a typical reaction time of about 0.2–0.25 seconds: below that, whoever sees first wins, so position and information matter more than hands. A long TTK (above about 1 second) lets the target fight back, so movement and tracking matter more. Choosing a TTK is choosing a niche.</p>

<h3>Rule 2: recoil is learnable, spread is a penalty</h3>
<ul>
<li><b>Recoil:</b> the crosshair is pushed along a pattern. A fixed pattern lets players learn to pull against it, turning it into a skill; Counter-Strike is known for this kind of pattern.</li>
<li><b>Spread:</b> bullets deviate randomly within a circle. Use it to punish shooting while running, jumping or spraying too long, not to make the first shot miss for no reason.</li>
<li><b>Aiming down sights</b> reduces spread but slows movement and narrows your view: a clear trade-off.</li>
</ul>

<h3>Rule 3: each weapon is strong at one range</h3>
<table><tr><th>Type</th><th>Strong range</th><th>Trade-off</th></tr>
<tr><td>Submachine gun (SMG)</td><td>0–15 m</td><td>Damage drops sharply at distance</td></tr>
<tr><td>Rifle</td><td>10–40 m</td><td>Heavy recoil when spraying up close</td></tr>
<tr><td>Shotgun</td><td>0–8 m</td><td>Almost useless at distance</td></tr>
<tr><td>Sniper rifle</td><td>Over 40 m</td><td>Slow, scoping in narrows your view</td></tr></table>
<p>Damage falloff over distance is the main tool for keeping roles. If one gun is the best at every range, everyone will carry it and the others die.</p>

<h3>Rule 4: a map is lanes, sightlines and timing</h3>
<ul>
<li><b>Three lanes:</b> left, middle and right, with cross connections. Each lane suits a weapon style: narrow, twisting lanes for close combat; long lanes for rifles and snipers.</li>
<li><b>Sightline:</b> the longest unobstructed straight line. A sightline longer than every weapon's strong range except the sniper's lets snipers dominate there.</li>
<li><b>Cover</b> placed densely enough that moving from one cover to the next exposes you for no more than a few seconds.</li>
<li><b>Time to the middle:</b> both teams arrive together if the map is symmetrical; any difference must be deliberate (defenders arrive first to set up).</li>
<li><b>Heatmaps</b> of where players die in tests are how you read a map for real; the Halo 3 team used this method to tune maps.</li>
</ul>

<h3>Rule 5: aim assist for controllers</h3>
<p>Aiming with an analogue stick is much harder than with a mouse, so games use <b>aim assist</b>:</p>
<ul>
<li><b>Slowdown:</b> the crosshair slows as it passes over an opponent, making it easier to stop in the right place.</li>
<li><b>Rotational:</b> the crosshair partly follows a moving opponent.</li>
<li><b>Bullet magnetism:</b> shots just off the body edge still count as hits.</li>
<li><b>Snap on aiming down sights:</b> the crosshair jumps to the nearest opponent.</li>
</ul>
<p>When mouse and controller players meet, too much assist lets controllers win up close, too little leaves them at a disadvantage. Many games split matchmaking by input device or reduce assist in ranked modes.</p>

<div class="deep">
<h3>Why shooters are gripping: the psychology</h3>
<p><b>Instant feedback.</b> Every hit has a hit marker, a sound, a splash: competence confirmed in under a second. Swink (2008) treats instant feedback as the core of game feel; Jonasson and Purho (2012) showed that just adding effects makes the very same rules feel far more satisfying.</p>
<p><b>Unpredictable rewards.</b> Ferster and Skinner (1957) found that variable-ratio rewards sustain behaviour the longest. Random gun drops in looter shooters use exactly this mechanism, so ethics need weighing when it is tied to real money.</p>
<p><b>Fear of loss.</b> According to prospect theory (Kahneman and Tversky, 1979), losses hurt more than gains please. Extraction games turn every escape into suspense because the loot you carry could be wiped out.</p>
<p><b>Comparing yourself with others.</b> Festinger (1954): people judge themselves by comparing with those around them. Leaderboards and kill/death ratios are strong motivators, and also a source of stress.</p>
<div class="case"><b>Teardown: DOOM (2016)</b><p>The game wants players to charge forward, not hide. Health doesn't regenerate; instead, enemies shot until they stagger start to glow, and a bare-handed finisher (Glory Kill) makes them drop health. The chainsaw instantly kills regular enemies and makes them drop lots of ammo. So when you are low on health or ammo, the best move is to dive into the crowd. Fights take place in locked arenas, with enemies arriving in waves. DOOM Eternal (2020) pushes the idea further: setting enemies on fire makes them drop armour. <b>Craft lesson:</b> whatever you want players to do, put the resources inside that very action.</p></div>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process</h3>
<ol>
<li><b>Choose the niche and target TTK</b> before anything else.</li>
<li><b>Build a weapon table:</b> damage, fire rate, falloff range, recoil, spread, aim time; compute TTK at each range.</li>
<li><b>Build a shooting range</b> with targets at 5, 15, 30 and 50 m to tune feel and check the numbers.</li>
<li><b>Block out the map in grey</b>, measure the longest sightline in each lane and the run time to the middle.</li>
<li><b>Test with real people</b>, record death heatmaps and each gun's pick rate.</li>
</ol>
<h3>Worked example: the “Pump Station” map of “Undercurrent” (hypothetical game)</h3>
<p>A 5-versus-5 tactical FPS, 100 health per player, headshots deal 3 times the damage.</p>
<table><tr><th>Gun</th><th>Body / shot</th><th>Rounds per minute</th><th>Body shots needed</th><th>Body TTK</th></tr>
<tr><td>Rifle</td><td>34</td><td>600 (0.1 s)</td><td>3</td><td>0.2 s</td></tr>
<tr><td>SMG, under 15 m</td><td>22</td><td>900 (about 0.067 s)</td><td>5</td><td>about 0.27 s</td></tr>
<tr><td>SMG, over 15 m</td><td>15</td><td>900</td><td>7</td><td>0.4 s</td></tr>
<tr><td>Sniper</td><td>120</td><td>40 (1.5 s)</td><td>1</td><td>Instant</td></tr></table>
<p>A rifle headshot: 34 × 3 = 102, a one-shot kill. Map: the middle lane is the pump yard, longest sightline 45 m (for rifles and snipers); the left lane is a narrow sewer pipe, sightlines at most 12 m (for SMGs); the right lane is a warehouse, 25 m. Run speed 5 m/s, each team 60 m from the middle, both arriving after 12 seconds.</p>
<h3>Common mistakes</h3>
<ul>
<li>One gun is strong at every range, so the others become decoration.</li>
<li>Large random spread on the very first shot, so skilled players miss like beginners.</li>
<li>Sightlines too long and open, letting a sniper hold the whole match.</li>
<li>One team reaches the middle earlier with no design reason.</li>
<li>Aim assist tuned once and forgotten, with no look at crossplay data.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>The target TTK is written down and fits the niche</li><li>Each gun has one strong range and damage falloff over distance</li><li>Recoil is learnable; spread only punishes running, jumping or long sprays</li><li>Each lane's sightline has been measured and matched to weapons</li><li>Both teams' time to the middle has been computed</li><li>Death data and gun pick rates come out of every test session</li></ul>
</div>`,
    takeaways: [
      "Shooter niches differ in time to kill, death rules and reward loops",
      "TTK = (shots − 1) × time between shots; choosing a TTK is choosing which skill matters",
      "Each weapon is strong at one range; maps split into lanes with sightlines matched to weapons",
      "Recoil is for learning, spread is for punishing; aim assist must be tuned with data, especially in crossplay"
    ],
    exercise: "Design a weapon set and one map for your shooter: choose the niche and target TTK, a table of 4 guns (damage, fire rate, strong range, TTK), three lanes with the longest sightline in each, and both teams' time to reach the middle.",
    quiz: [
      { q: "100 health, 25 damage per shot, a gun firing 600 rounds per minute, every shot hits. What is the TTK?", o: ["0.4 seconds", "0.3 seconds", "0.25 seconds", "0.1 seconds"], e: "4 shots are needed; 600 rounds per minute is 0.1 seconds per shot; the first shot fires immediately, so TTK = 3 × 0.1 = 0.3 seconds." },
      { q: "A long TTK (above about 1 second) makes which skill matter more?", o: ["Picking your spot before the enemy arrives", "Hearing footsteps from far across the map", "Dodging and keeping aim on a moving target", "Buying better guns with the team's money"], e: "A long TTK lets the target fight back, so dodging and keeping the crosshair on a moving target decide the fight, as in arena games." },
      { q: "What is the difference between pattern recoil and random spread?", o: ["Recoil can be learned, spread is a penalty", "Recoil only exists on large sniper rifles", "Spread can be learned, recoil is a penalty", "They are the same thing with different names"], e: "A fixed recoil pattern can be practised and pulled against; random spread should punish shooting while running, jumping or spraying long." },
      { q: "The middle lane has a 70 m sightline with no cover; SMGs and rifles are strong up to 40 m. What happens?", o: ["SMG users dominate the middle lane", "Nothing, the middle lane stays well balanced", "Both teams avoid the middle lane forever", "Snipers hold the middle most of the match"], e: "A sightline longer than every gun's strong range except the sniper's lets snipers dominate. Add cover or bend the path to cut the sightline." },
      { q: "What does “slowdown” aim assist do?", o: ["Fires automatically when over an opponent", "Slows the crosshair as it passes an opponent", "Makes bullets fly slowly so they are visible", "Reduces recoil when players shoot far away"], e: "Slowing the crosshair over an opponent helps analogue stick users stop in the right place, making up for sticks being less precise than a mouse." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g12 = {
  ex: { title: "The weapon set and “Pump Station” map of “Undercurrent”", html: `
<p><b>Niche:</b> 5-versus-5 tactical FPS, one life per round. <b>Target TTK:</b> about 0.2–0.4 seconds on body shots, one rifle headshot kills. 100 health, headshots ×3.</p>
<ul><li>Rifle: 34 · 600 rounds/min · 10–40 m · body TTK 0.2 s</li>
<li>SMG: 22 (15 beyond 15 m) · 900 rounds/min · 0–15 m · TTK about 0.27 s, 0.4 s at range</li>
<li>Shotgun: 8 pellets × 15 · 70 rounds/min · 0–8 m · one shot if 7 of 8 pellets hit</li>
<li>Sniper: 120 · 40 rounds/min · over 40 m · one shot</li></ul>
<p><b>Map:</b> left lane sewer pipe (sightlines at most 12 m), middle lane pump yard (45 m, crates for cover every 8 m), right lane warehouse (25 m). Running at 5 m/s, each team 60 m from the middle, both arriving after 12 seconds.</p>` },
  steps: [
    "Choose the niche and target TTK",
    "Build a table of 4 guns: damage, fire rate, strong range, damage falloff at distance",
    "Compute each gun's TTK inside and outside its strong range",
    "Draw three lanes, note the longest sightline in each and the gun that suits it",
    "Compute both teams' time to the middle and choose controller aim assist"
  ],
  fields: [
    ["Niche and target TTK", "For example: tactical 5v5, body TTK 0.2–0.4 s", 2],
    ["Gun table (damage · fire rate · strong range · TTK)", "For example: rifle · 34 · 600 rounds/min · 10–40 m · 0.2 s", 5],
    ["Three lanes and the longest sightline", "For example: sewer 12 m (SMG), pump yard 45 m (rifle), warehouse 25 m", 4],
    ["Time to the middle and aim assist", "For example: 60 m ÷ 5 m/s = 12 s per team; light slowdown, no snap in ranked", 3]
  ],
  check: [
    "TTK is computed with the formula, not guessed",
    "No gun is the best at every range",
    "Each lane's sightline matches at least one gun type",
    "The longest sightline is broken up by cover",
    "Both teams' time to the middle is computed, with a reason if they differ"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g12 = {
  ctx: "A draft 5-versus-5 competitive FPS: each player has 100 health. The rifle deals 20 per shot, fires 750 rounds per minute and has no damage falloff. The SMG deals 15, fires 900 rounds per minute and is strong up to 15 m. The rifle has very large random spread from the very first shot. The map has an 80 m middle lane with no cover. Team A is 40 m from the middle and team B is 60 m away, both running at 5 m/s. Controller players are matched against mouse players with no aim assist at all.",
  qs: [
    { q: "What is the rifle's TTK when every shot hits?", o: ["0.4 seconds", "0.32 seconds", "0.08 seconds", "0.5 seconds"], e: "100 ÷ 20 = 5 shots; 60 ÷ 750 = 0.08 seconds per shot; TTK = 4 × 0.08 = 0.32 seconds." },
    { q: "What is the SMG's TTK under 15 m?", o: ["About 0.40 seconds", "About 0.47 seconds", "About 0.07 seconds", "About 0.35 seconds"], e: "100 ÷ 15 = 6.67, rounded up to 7 shots; about 0.067 seconds per shot; TTK = 6 × 0.067 ≈ 0.40 seconds. Slower than the rifle even at its own range." },
    { q: "From those two numbers, what will happen to the weapon set?", o: ["Both guns will be used about equally", "The SMG dominates by firing faster", "The rifle dominates at every range", "Players drop guns and use only knives"], e: "The rifle kills faster even up close and has no falloff at range. Give the SMG a shorter TTK under 15 m and add falloff to the rifle." },
    { q: "What is the problem with large spread on the very first shot?", o: ["The rifle becomes far too strong overall", "The map looks a lot emptier than before", "Matches drag on for many more minutes", "Skilled players miss just like beginners"], e: "Random spread should punish shooting while running, jumping or spraying long; a standing first shot must be accurate so skill is rewarded." },
    { q: "How much earlier does team A reach the middle than team B?", o: ["4 seconds", "2 seconds", "20 seconds", "12 seconds"], e: "Team A: 40 ÷ 5 = 8 seconds; team B: 60 ÷ 5 = 12 seconds; a 4-second gap, enough for team A to set up. If it isn't deliberate, rebalance the distances." },
    { q: "How should crossplay with no aim assist be fixed?", o: ["Ban controllers in every single mode", "Give controller players more health", "Add slowdown, rotation, then measure", "Turn on strong snap for every player"], e: "Add moderate aim assist (slowdown, rotational), then look at win rates by input device; matchmaking can also be split by device." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g12 = {
  play: ["DOOM (2016) (pushing players forward through resources)", "Counter-Strike 2 (short TTK, learnable recoil patterns, round economy)", "Quake III Arena (arena, item timing)", "Overwatch 2 (hero shooter)", "Gears of War (cover-based TPS)", "Destiny 2 (looter shooter, gunfeel)", "Escape from Tarkov (extraction, dying loses gear)"],
  read: ["Game Feel – Steve Swink (feedback and the feeling of control)", "Juice It or Lose It – Martin Jonasson, Petri Purho, GDC Europe 2012", "Halo 3: How Microsoft Labs Invented a New Science of Play – Clive Thompson, Wired 2007 (heatmaps from playtests)", "Level Up! – Scott Rogers (maps and weapons)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g12 = Object.assign(GD_EN.sourceInfo.g12 || {}, { note: "The gun table, health, ranges and times in the example are illustrative numbers (recalculated), not taken from any specific game. The 0.2–0.25 second reaction time and each gun type's strong range are commonly used estimates." });
