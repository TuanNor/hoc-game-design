// English content: genre lesson g7 "Action RPG and soulslike", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
GD_EN.genres.g7 = {
  time: "60 min",
  title: "Action RPG and soulslike",
  summary: "Every attack has a cost, death is how you learn, and the map folds back on itself through shortcuts. This lesson takes apart the loop, stamina-based combat, enemy and boss telegraphs, rest points, death penalties, and how to make a game hard yet fair.",
  goals: [
    "Map the explore → fight → die or rest → open a shortcut loop of an area",
    "Set frame and stamina numbers for attacks and check telegraph length",
    "Place rest points and shortcuts so the run back to the boss is short enough",
    "Choose a death penalty and ways to lower difficulty without a difficulty menu"
  ],
  body: `
<h3>How do Action RPGs and soulslikes differ?</h3>
<p>An <b>Action RPG</b> is a role-playing game where combat happens in real time: players dodge and swing themselves instead of picking turn-based commands. Under that shared name sit very different branches:</p>
<table><tr><th>Branch</th><th>What players chase</th><th>Examples</th></tr>
<tr><td>Loot ARPG</td><td>Random drops, rising stats, fighting dozens of enemies at once</td><td>Diablo, Path of Exile</td></tr>
<tr><td>Monster hunting</td><td>Learn one large monster, craft gear from its parts</td><td>Monster Hunter</td></tr>
<tr><td>Soulslike</td><td>Master each hard fight, explore a world that connects back to itself</td><td>Dark Souls, Elden Ring, Sekiro, Lies of P</td></tr>
<tr><td>2D soulslike (metroidvania)</td><td>As above, plus new abilities that open old places you couldn't reach</td><td>Hollow Knight</td></tr></table>
<p>The core feeling of a soulslike is <b>“I really got better”</b>: the first time you meet a boss it looks unbeatable; on the twelfth attempt you win without getting hit. Every rule in this lesson serves that feeling.</p>

<h3>The core loop</h3>
<ol>
<li><b>Explore:</b> leave the rest point, enter the unknown, pick up items, read the environment.</li>
<li><b>Fight:</b> each small fight drains health, stamina and healing flasks.</li>
<li><b>Die or rest:</b> dying drops the currency you carry and sends you back to the rest point; resting refills everything, but regular enemies usually come back too.</li>
<li><b>Open a shortcut:</b> a door opened from the far side, a ladder kicked down, linking the new area to the old rest point. The next trip is shorter.</li>
</ol>
<p>Two loops stack: the <b>short loop</b> (one attempt, a few minutes) teaches skill; the <b>long loop</b> (a whole area) gives the feeling of conquering the map. Shortcuts link the two: they turn deaths into visible progress.</p>

<h3>Stamina-based combat: every attack is a commitment</h3>
<p>Each move has 3 parts: <b>windup</b> (no damage yet), <b>active</b> (when the hit can land) and <b>recovery</b> (you can't do anything else yet). We count in frames; at 60 frames per second, 1 frame ≈ 0.017 seconds. Once pressed, the player <b>can't cancel</b> midway: that is commitment. Greedy swings get punished, so every button press carries weight.</p>
<table><tr><th>Move</th><th>Windup</th><th>Active</th><th>Recovery</th><th>Total</th><th>Stamina</th></tr>
<tr><td>Light attack</td><td>12</td><td>4</td><td>20</td><td>36 frames (0.6 s)</td><td>15</td></tr>
<tr><td>Heavy attack</td><td>30</td><td>6</td><td>34</td><td>70 frames (≈ 1.17 s)</td><td>30</td></tr>
<tr><td>Dodge roll</td><td colspan="3">Immune to damage from frame 4 to 16 (13 frames)</td><td>30 frames (0.5 s)</td><td>12</td></tr></table>
<p>The stamina bar is 100 and refills at 40 points per second, but only after 0.5 seconds without spending. Quick sum: one roll (12) then light attacks in a row leaves 88, enough for 5 swings (75), leaving 13, not enough for a 6th. Going from 10 stamina back to 100 takes 0.5 + 90 ÷ 40 = 2.75 seconds. The stamina bar is therefore the <b>breathing rhythm</b> of a fight: attack in a burst, back off to breathe, attack again.</p>
<p>Sekiro replaces stamina with a <b>posture bar</b>: well-timed deflects fill the enemy's posture, and when it is full you get a killing blow. The rule changes, the idea stays: every attack must be weighed.</p>

<h3>Enemy and boss telegraphs</h3>
<p>Players only accept death when they <b>could see</b> the attack coming. A typical person's visual reaction time is around 0.2–0.25 seconds, i.e. 12–15 frames. So:</p>
<ul>
<li><b>Regular enemies:</b> attack windups of at least 24 frames (0.4 seconds), with a clear pose (weapon raised high, a step back).</li>
<li><b>Boss heavy attacks:</b> 30–40 frames, with their own sound.</li>
<li><b>Fast attacks under 15 frames:</b> only after a different pose has warned of them (the boss changes grip), so players can predict rather than react.</li>
<li><b>Unblockable attacks:</b> one dedicated signal used consistently through the whole game. Sekiro shows a red symbol above the enemy before a perilous attack.</li>
<li><b>Punish window:</b> after each combo the boss recovers long enough for 1–3 player hits.</li>
</ul>
<p>Bosses often have 2 phases: phase 2 (usually at 50% health) adds 1–2 new attacks but keeps most of the old ones, so what players learned still counts.</p>

<h3>Level design: rest points, shortcuts and the run back</h3>
<ul>
<li><b>Rest points</b> (like bonfires in Dark Souls, Stakes of Marika in Elden Ring): full heal, refill flasks, set the respawn point, revive enemies. It is the only safe place, so finding one is a moment of real relief.</li>
<li><b>Distance:</b> the first trip from a rest point to the boss door can take 5–8 minutes; once shortcuts are open, the run back should be under about 45 seconds with no more than 2 forced fights.</li>
<li><b>One-way shortcuts:</b> a locked door visible from the rest point side that only opens from the far side. Players see it early, remember it, and feel a rush when they open it.</li>
<li><b>Folding the map:</b> the area loops back to old ground instead of being a straight line. Players understand the map through visible landmarks (a bell tower, a burning tree), with no on-screen map needed.</li>
</ul>

<h3>Death penalty and the corpse run</h3>
<p>The common pattern: dying drops all the currency you carry (used to level up and buy things) where you died. You get <b>one</b> chance to go back and pick it up (the corpse run); die again before reaching it and it is gone for good. Hollow Knight's variant: you must defeat your own shade to get the money back.</p>
<p>This penalty creates tension on the second trip without taking away <b>real progress</b>: levels, gear and opened shortcuts all stay. The craft rule: <b>punish what is in the player's hands, not what they have achieved</b>.</p>

<h3>Stats, builds and weapon movesets</h3>
<ul>
<li><b>Stats with diminishing returns</b> (soft caps): for example each Strength point adds 3% damage up to 40, 1% up to 60, and very little after. Caps push players to spread points, creating many different builds.</li>
<li><b>Weapons differ by moveset, not just numbers:</b> daggers are fast, cheap on stamina and short-ranged; greatswords are slow, sweep wide and stagger; spears thrust straight through gaps in a shield. Switching weapons must change how you play.</li>
</ul>

<h3>Difficulty without a difficulty menu</h3>
<p>Soulslikes usually have no “Easy” button, but they have many pressure valves that let players lower the difficulty themselves without losing face:</p>
<ul>
<li><b>Calling for help:</b> summon other players or spirit companions (Spirit Ashes in Elden Ring).</li>
<li><b>Levelling up:</b> go back to old areas to outgrow the boss.</li>
<li><b>Changing tools:</b> shields, magic, bows, throwables, weapon oils.</li>
<li><b>Going elsewhere:</b> an open world lets players leave a hard boss and return later.</li>
</ul>

<h3>Common mistakes</h3>
<ul>
<li>Difficulty by <b>hiding information</b>: windups that are too fast, enemies tucked around corners with no hint, a camera that loses the boss.</li>
<li>Difficulty by <b>adding health</b>: a 10,000-health boss and a 20-minute fight; long rather than hard, and players get bored before they get better.</li>
<li>A 3-minute run back full of enemies: players die of fatigue, not of the boss.</li>
<li>Punishing real progress (losing levels or gear): players quit instead of trying again.</li>
<li>Movesets that are all the same with different numbers: a big but shallow weapon system.</li>
</ul>

<div class="deep">
<h3>Why players accept dying dozens of times: the psychology</h3>
<p><b>Belief in your own ability.</b> Bandura (1977) argued that the strongest source of the belief “I can do this” (self-efficacy) is <b>mastery experience</b>: overcoming something hard yourself. Beating a boss after many attempts creates exactly that kind of experience. Winning by luck, or because the boss was too easy, does not.</p>
<p><b>Meaningful failure.</b> Jesper Juul (2013) calls this the paradox of failure: we avoid failure in real life yet seek out games full of it. The reason is that failure in a game shows us what we are missing and gives us a chance to fix it. Failure that doesn't point to a cause is just pain.</p>
<p><b>Who gets the blame.</b> According to Weiner's attribution theory (1985), people keep trying when they believe the cause of failure lies in themselves and <b>can be fixed</b> (“I rolled too early”). When they believe the cause is external and uncontrollable (“that attack can't be dodged”), they give up. Clear telegraphs are the tool that lets players put the blame in the right place.</p>
<p><b>Fear of loss.</b> Losing something hurts more than gaining something equivalent (Kahneman &amp; Tversky, 1979). The pile of currency left where you died turns the second trip into a mission to reclaim it, much more tense. But if the loss is too large, fear outweighs enjoyment and players leave.</p>
<p><b>The unopened door.</b> The Zeigarnik effect (1927): unfinished tasks are remembered better than finished ones. A locked door seen early is an unfinished task that hangs in the player's mind for the whole area.</p>
<p><b>Challenge that fits.</b> Flow (Csikszentmihalyi, 1990) needs a challenge slightly above your skill; difficulty pressure valves let players set that level themselves.</p>
<div class="case"><b>Teardown: the interconnected world of Dark Souls (2011)</b><p>Firelink Shrine is the central rest point. Players leave it, climb up to the Undead Burg, fight many battles and open doors that link back to sections already cleared. Reaching the Undead Parish, they find an elevator, and the elevator drops straight back to Firelink Shrine: a journey of tens of minutes folds into a few seconds. The moment of realising “oh, this connects back there” is a reward that needs no item. The game also teaches its death rule early: you drop your souls where you die and have one chance to collect them. <b>Craft lesson:</b> shortcuts are the reward for exploring; a map that folds back on itself makes players remember the world like a real place.</p></div>
<h3>Trade-offs</h3>
<ul>
<li><b>Difficulty and accessibility:</b> the more fixed the difficulty, the stronger the sense of conquest, but the more players quit midway. Pressure valves (help, levelling) keep both.</li>
<li><b>Harsh penalty and retention:</b> a light penalty creates no tension; a harsh one makes players quit. The test: do players want to try again right away?</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a professional</div>
<h3>Process: building one area and one boss</h3>
<ol>
<li><b>Lock the area's feeling</b> in one sentence (for example “suffocating, slow, afraid of blind corners”) and the new mechanic the area teaches.</li>
<li><b>Build a combat sandbox:</b> an empty floor, one character, one enemy. Tune frames and stamina until a 1-on-1 fight feels satisfying.</li>
<li><b>Build a moveset table</b> for the player and each enemy: windup, active, recovery, stamina, damage, range.</li>
<li><b>Draw the area diagram:</b> rest point, main path, fights, shortcut doors (note which side opens), visible landmarks, boss door.</li>
<li><b>Build a blockout</b> with grey boxes; time the first trip and the run back.</li>
<li><b>Write the boss document:</b> each attack's signal (visual, sound), windup frames, correct dodge, punish window; what phase 2 adds.</li>
<li><b>Test with real people and record numbers:</b> deaths before beating the boss, time to the first win, where players give up, which attack kills most.</li>
</ol>
<h3>Worked example: the “Sunken Floating Market” area in the hypothetical game “The Rusted Bell”</h3>
<p>Hypothetical game: a third-person soulslike set in a flooded city of temples. Rest points are bronze bells; the currency used to level up is <b>incense ash</b>. The area's feeling: suffocating and damp, with knee-deep water that slows dodge rolls.</p>
<table><tr><th>Item</th><th>Target</th><th>This version</th></tr>
<tr><td>First trip from Bell A to the boss door</td><td>5–8 minutes</td><td>7 minutes</td></tr>
<tr><td>Run back after opening shortcuts</td><td>≤ 45 seconds, ≤ 2 forced fights</td><td>35 seconds, 1 fight (avoidable)</td></tr>
<tr><td>Number of shortcuts</td><td>2–3</td><td>3 (kicked-down ladder, storehouse door, drawbridge)</td></tr>
<tr><td>Enemies in the area</td><td>15–20</td><td>18</td></tr>
<tr><td>New mechanic</td><td>1</td><td>Deep water: a roll costs 18 stamina instead of 12</td></tr></table>
<p><b>Boss “The Bell Warden”:</b> 1,500 health; the player's light attack deals 60 damage, so 25 hits are needed. Each punish window allows 2 hits, so at least 13 windows are needed (12.5 rounded up). Each boss combo lasts about 6 seconds, so a perfect fight lasts about 80 seconds and a real one about 2–3 minutes. The heavy attack has a 36-frame windup with a cracked bell sound; phase 2 at 750 health adds a 40-frame water sweep.</p>
<p><b>Death penalty:</b> suppose the player carries 2,400 incense ash while one level costs 1,800; dying drops about 1.33 levels' worth. Painful enough to make the run back tense, not enough to quit over; levels already gained are kept.</p>
<h3>Questions that come up in design reviews</h3>
<ul>
<li>When players die to this attack, can they say why?</li>
<li>Which attacks have windups under 15 frames, and what warns of them?</li>
<li>How many seconds from the nearest rest point to the boss door?</li>
<li>On death, what do players lose, and what is guaranteed to stay?</li>
<li>If stuck on this boss, what ways do players have to make it easier themselves?</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Every enemy attack has a windup of at least 24 frames or a warning sign</li><li>The moveset table lists frames, stamina, damage and range</li><li>The run back to the boss is under about 45 seconds once shortcuts are open</li><li>Each area has at least one door seen early and opened later</li><li>Death only costs what is being carried, with one chance to pick it up</li><li>At least 3 ways to lower the difficulty yourself</li><li>Deaths and quit points are recorded in every test session</li></ul>
</div>`,
  takeaways: [
    "The loop: explore, fight, die or rest, open a shortcut; shortcuts turn death into progress",
    "Every attack is a commitment: windup, active, recovery, plus stamina as the fight's breathing rhythm",
    "Hard must be fair: telegraphs long enough, players can say why they died",
    "Punish what is carried, not what was achieved; give players many ways to lower the difficulty themselves"
  ],
  exercise: "Design a small soulslike area for your game: a one-sentence feeling, a diagram with a rest point, 2–3 shortcuts and a boss door, a table of 3 boss attacks (signal, windup frames, how to dodge, punish window) and the death rule.",
  quiz: [
    { q: "In a soulslike, what does a rest point (like a bonfire) usually do?", o: ["Full heal, refill flasks, set respawn, revive foes", "Full heal and double all the currency you are carrying", "Save the game and remove every enemy from the whole area", "Open all shortcut doors and grant one free level up"], e: "The rest point is the only safe place: full heal, refill flasks, set the respawn point, and in exchange regular enemies come back." },
    { q: "Stamina is 100. The player rolls once (12) then light attacks in a row (15 each). How many hits?", o: ["4 hits, with 28 stamina left", "6 hits, with 0 stamina left", "7 hits, with just 1 stamina left", "5 hits, with 13 stamina left"], e: "100 − 12 = 88; 88 ÷ 15 = 5 hits (75), leaving 13, not enough for a 6th." },
    { q: "When is an attack with a 10-frame windup (60 frames/second) unfair?", o: ["When it comes with its own sound cue", "When no pose warns of it beforehand", "When the boss is in its second phase", "When the player uses a very heavy weapon"], e: "10 frames ≈ 0.17 seconds, shorter than normal reaction time (12–15 frames). It is only fair when a different pose warns of it so players can predict it." },
    { q: "What is the craft rule for death penalties?", o: ["Take levels away so players fear dying", "Erase every shortcut the player has opened", "Take what's carried, keep what's earned", "No penalty so players stay relaxed"], e: "Losing carried currency creates tension; losing levels or shortcuts takes real progress and drives players to quit." },
    { q: "A boss has 1,500 health, each hit deals 60, each punish window allows 2 hits. At least how many windows?", o: ["12 punish windows", "25 punish windows", "13 punish windows", "12.5 punish windows"], e: "1,500 ÷ 60 = 25 hits; 25 ÷ 2 = 12.5, rounded up to 13 windows." }
  ]
};

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g7 = {
  ex: { title: "The “Sunken Floating Market” area of “The Rusted Bell” on one page", html: `
<p><b>Feeling:</b> suffocating and damp, knee-deep water slows dodge rolls. <b>New mechanic:</b> deep water, a roll costs 18 stamina instead of 12.</p>
<p><b>Diagram:</b> Bell A → wooden bridge (2 enemies) → storehouse (3 enemies, storehouse door opens from inside back to Bell A) → market roof (ladder kicked down back to the bridge) → water dock (drawbridge back to Bell A) → boss door. First trip 7 minutes, run back 35 seconds.</p>
<ul><li>Attack 1, vertical slam: raises the bell high, 36 frames, cracked bell sound · roll sideways · punish window 2 hits</li>
<li>Attack 2, triple horizontal sweep: left foot steps back, 24 frames each · roll forward through the 3rd · 1 hit</li>
<li>Attack 3 (phase 2), water sweep: crouches to touch the water, 40 frames · run away · 3 hits</li></ul>
<p><b>Death rule:</b> drop all incense ash where you die, one chance to pick it up; levels, gear and shortcuts stay. <b>Ways to make it easier:</b> summon a spirit companion at Bell A, level up at the storehouse, fire oil sold at the market.</p>` },
  steps: [
    "Write the area's feeling in one sentence and one new mechanic it teaches",
    "Draw the diagram: rest point, main path, fights, shortcuts (note which side opens), boss door",
    "Estimate the first trip time and the run back after shortcuts open",
    "Build a table of 3 boss attacks: signal, windup frames, how to dodge, punish window",
    "Write the death rule and at least 3 ways players can lower the difficulty themselves"
  ],
  fields: [
    ["The area's feeling and new mechanic", "For example: suffocating, damp; deep water makes rolls cost more stamina", 2],
    ["Area diagram (rest point → fights → shortcuts → boss door) and times", "For example: Bell A → bridge → storehouse (door opens back to Bell A) → boss door; first trip 7 min, run back 35 s", 5],
    ["Table of 3 boss attacks (signal · windup frames · how to dodge · punish window)", "For example: vertical slam · weapon raised, 36 frames · roll sideways · 2 hits", 5],
    ["Death rule and ways to lower difficulty", "What is lost, what is kept, how to pick it up; 3 ways to make it easier", 3]
  ],
  check: [
    "At least one door seen early and opened later",
    "The run back to the boss is under about 45 seconds",
    "Every boss attack has a signal and a windup of at least 24 frames, or is warned of",
    "Death only costs what is carried, with one chance to pick it up",
    "At least 3 ways to lower the difficulty yourself"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g7 = {
  ctx: "A draft first area of a soulslike: the only rest point is at the start of the area, the path to the boss door takes 4 minutes and has 9 enemies, with no shortcuts. The boss has 6,000 health, and its strongest attack has an 8-frame windup with no sound or pose warning. Dying costs one level. There is no way to call for help.",
  qs: [
    { q: "What is the biggest problem with the 4-minute, 9-enemy path to the boss door?", o: ["Too few enemies on the path, so the area feels empty", "Players tire from the run back, not the boss", "The path is too short, so the area lacks real depth", "The rest point sits too close, so the game gets easy"], e: "Every loss to the boss costs 4 minutes of fighting 9 enemies again. Add a shortcut or a nearby rest point so the run back is under about 45 seconds." },
    { q: "Which fix best keeps the feeling of exploration?", o: ["Add another rest point right at the boss door", "Remove enemies so the run back is much faster", "A shortcut from near the boss back to rest", "Allow instant teleporting to the boss's door"], e: "A shortcut opened from the far side rewards exploring and also shortens the run back. A rest point at the boss door works too but loses the sense of conquest." },
    { q: "How long is an 8-frame windup (60 frames/second)?", o: ["About 0.13 seconds", "About 0.8 seconds", "About 0.48 seconds", "About 0.013 seconds"], e: "8 ÷ 60 ≈ 0.13 seconds, shorter than normal visual reaction time (0.2–0.25 seconds). With no warning, players can't dodge it through skill." },
    { q: "How should the 8-frame attack be fixed?", o: ["Keep it to make the fight much harder", "Raise its damage so it feels scarier", "Cut boss health to make up for the attack", "Lengthen windup or add a warning pose"], e: "Either lengthen the windup to at least about 30 frames for a heavy attack, or keep it fast but warn with a dedicated pose, so players blame the right thing." },
    { q: "Boss health 6,000, each player hit 60. How many hits, and what's the problem?", o: ["25 hits, the fight is a bit short for a boss", "100 hits, the fight is long rather than hard", "60 hits, the fight is right for a first boss", "600 hits, the fight is close to truly impossible"], e: "6,000 ÷ 60 = 100 hits. More health only makes the fight longer; players get bored before they improve. Difficulty should come from attacks, not the health bar." },
    { q: "How should “dying costs a level” and “no way to call for help” change?", o: ["Keep the level loss and drop healing flasks", "Lose both levels and gear for more tension", "Drop carried currency, add ways to ease up", "No penalty at all, and add a difficulty menu"], e: "Punish what is carried, keep what was achieved; add pressure valves such as calling for help, levelling up and changing tools so players adjust it themselves." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g7 = {
  play: ["Dark Souls (Firelink Shrine and the elevator back, the soul-drop rule)", "Sekiro: Shadows Die Twice (posture bar, perilous attack warning)", "Elden Ring (stakes near boss doors, spirit companions, open world to avoid hard bosses)", "Hollow Knight (2D soulslike, defeat your shade to recover money)", "Monster Hunter: World (power from gear crafted from monster parts)", "Diablo IV (the loot branch, for comparison)"],
  read: ["The Art of Failure – Jesper Juul (why we seek failure in games)", "Game Feel – Steve Swink (control feel and feedback)", "An Architectural Approach to Level Design – Christopher W. Totten (layout, visible landmarks)", "Game Maker's Toolkit channel – Mark Brown (many videos analysing level and boss design)"]
};
