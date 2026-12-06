// English content: "Work like a pro" sections, batch 2 (lessons 9–15).
window.GD_EN = window.GD_EN || {};

GD_EN.craft("l09", `
<h3>Workflow: writing a spec programmers can build from immediately</h3>
<ol>
<li><b>Outline first:</b> purpose, experience, rules, states, parameters, feedback, edge cases, out of scope.</li>
<li><b>Numbered rules</b>, each one condition → result.</li>
<li><b>A parameter table</b> with variable names, values, units and allowed ranges.</li>
<li><b>A state × event matrix</b> to find edge cases systematically instead of at random.</li>
<li><b>Review with a programmer:</b> count the questions they have to ask; each is a place to fix.</li>
<li><b>Version it</b> and keep a change history at the top of the document.</li>
</ol>
<h3>Worked example: a state × event matrix for a dash</h3>
<table><tr><th>State \\ Event</th><th>Press dash</th><th>Get hit</th><th>Connection lost</th></tr>
<tr><td>Standing / running</td><td>Normal dash</td><td>Take damage</td><td>Server keeps the last position</td></tr>
<tr><td>Dashing</td><td>Ignore (buffer for 0.1 seconds)</td><td>Invincible on frames 2–8, then take it</td><td>Stop the dash at the server position</td></tr>
<tr><td>In the air</td><td>Dash if one is left</td><td>Fall, lose the air dash</td><td>As above</td></tr>
<tr><td>Stunned</td><td>Can't dash, button flashes red</td><td>Stun time extended, at most 2 seconds</td><td>As above</td></tr>
<tr><td>Menu open</td><td>Ignore</td><td>The game doesn't pause online</td><td>Close the menu, show a message</td></tr></table>
<p>15 cells = 15 questions answered before a programmer has to ask. Any cell you can't answer immediately is a design decision still to make.</p>
<h3>Teardown: the “Doom Bible” and the fate of design documents</h3>
<ul>
<li><b>What happened:</b> in 1992 Tom Hall wrote the “Doom Bible”, a design document for DOOM with story, characters and lots of detail. Most of it was dropped when the team (especially John Carmack) chose to focus on fast action with little story. Tom Hall left id Software in 1993.</li>
<li><b>The craft lesson:</b> long documents written before a prototype easily drift away from the real game. Good documents follow decisions proven by prototypes, and are updated when the game's direction changes.</li>
<li><b>On the other hand:</b> writing it down helped the team see disagreements early. A discarded document isn't a wasted one.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>A state × event matrix for features with many states</li><li>Every parameter has a unit and an allowed range</li><li>You've counted the questions the programmer had to ask</li><li>A version number and change history</li></ul>`);

GD_EN.craft("l10", `
<h3>Workflow: systematic balancing</h3>
<ol>
<li><b>Choose a base unit</b> (for example, 1 point = 1 damage).</li>
<li><b>Derive weights</b> from a few reference items the team agrees are “fairly priced”, instead of guessing.</li>
<li><b>Calculate value and deviation</b> for every item with formulas.</li>
<li><b>Calculate situational metrics</b> (DPS, TTK by armour type, by range).</li>
<li><b>After launch:</b> read each item's pick rate and win rate, and place it in one of 4 quadrants.</li>
<li><b>Adjust in small steps</b>, preferring to buff weak items over nerfing strong ones (the Balance lesson, psychology section).</li>
</ol>
<h3>Worked example: deriving weights and reading the data</h3>
<p><b>Reference items:</b> Sword (2 damage, cost 2) → 1 damage = 1 point. Shield (6 health, cost 3) → 1 health = 0.5 points. Mace (1 damage + stun, cost 4) → stun = 3 points. Spreadsheet formula: <code>=SUMPRODUCT(stats; weights) − cost</code>.</p>
<table><tr><th></th><th>High win rate</th><th>Low win rate</th></tr>
<tr><td><b>High pick rate</b></td><td>Nerf candidate, check first</td><td>Easy to use or a “newbie trap”: add guidance, don't rush to buff</td></tr>
<tr><td><b>Low pick rate</b></td><td>Strong but little known or hard to use: watch it, it may be a niche pick</td><td>Buff or rework candidate</td></tr></table>
<p class="muted small">Win rates of rarely picked items are easily skewed by small samples and by only skilled players picking them; always look at the number of matches too.</p>
<h3>Teardown: Slay the Spire's energy curve</h3>
<ul>
<li><b>The unit:</b> each turn gives 3 energy. The basic Strike costs 1 energy and deals 6 damage; Defend costs 1 energy for 5 block. That's an implicit cost curve: 1 energy ≈ 6 damage ≈ 5 block.</li>
<li><b>Comparison:</b> Bash costs 2 energy, deals 8 damage and applies 2 turns of Vulnerable (taking extra damage). By raw damage it's “weaker” than two Strikes (12), but its effect makes later attacks stronger, so its value lies in combination.</li>
<li><b>The craft lesson:</b> a clear base unit (energy) makes it possible to balance hundreds of cards; effects must be valued by how they multiply with other cards, not just add.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Weights derived from reference items, not guessed</li><li>Every item has a deviation column calculated by formula</li><li>Pick and win rates read together, with match counts</li><li>Every change records its reason and before/after numbers</li></ul>`);

GD_EN.craft("l11", `
<h3>Workflow: building a level from start to finish</h3>
<ol>
<li><b>Level brief:</b> what it teaches/tests/tells, length, mechanics used, available enemies.</li>
<li><b>Bubble diagram:</b> the areas and how they connect, no scale yet.</li>
<li><b>A scaled map</b> based on the character metrics table.</li>
<li><b>A pacing chart:</b> intensity over time.</li>
<li><b>Blockout</b> in the engine, played over and over.</li>
<li><b>Playtest</b> with heatmaps (deaths, stops, turning back).</li>
<li><b>Hand off to art</b> once the flow works; recheck sight lines after art (art can hide guidance).</li>
</ol>
<h3>Worked example: the brief and pacing for “Abandoned Factory”</h3>
<table><tr><th>Item</th><th>Content</th></tr>
<tr><td>Goal</td><td>Test using height; introduce the sniper enemy</td></tr>
<tr><td>Length</td><td>10–12 minutes (first-time players)</td></tr>
<tr><td>Landmarks</td><td>A chimney visible from the gate, a gantry crane in the main workshop</td></tr>
<tr><td>Main / side path</td><td>Main through the yard; side over the rooftops, 40 seconds faster but exposed to the sniper</td></tr></table>
<table><tr><th>Minute</th><th>Area</th><th>Intensity (1–10)</th><th>Notes</th></tr>
<tr><td>0–2</td><td>Gate</td><td>2</td><td>Chimney visible, no enemies</td></tr>
<tr><td>2–5</td><td>Yard</td><td>5</td><td>3 soldiers, lots of cover</td></tr>
<tr><td>5–7</td><td>Corridor</td><td>6</td><td>Dark; first sniper met from a safe angle</td></tr>
<tr><td>7–10</td><td>Main workshop</td><td>9</td><td>The main fight, 3 levels</td></tr>
<tr><td>10–12</td><td>Rooftop</td><td>2</td><td>Reward, a view back over everything</td></tr></table>
<h3>Teardown: Dark Souls' interconnected world</h3>
<ul>
<li><b>Structure:</b> areas link into a network rather than a chain of separate levels. Players keep unlocking shortcuts back to earlier areas; the most famous is the elevator from the Undead Parish straight down to Firelink Shrine, where you started.</li>
<li><b>Psychology:</b> shortcuts turn the fear of losing progress (loss aversion) into a sense of conquest; each one unlocked is an “oh, so that's where it goes” moment (a curiosity gap closed).</li>
<li><b>Technique:</b> locked doors seen early from the other side, bonfires placed sparsely so shortcuts have value.</li>
<li><b>The craft lesson:</b> the placement of save points and shortcuts is a difficulty tool as powerful as enemy strength.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>A one-page brief before building</li><li>A pacing chart with rests</li><li>Path travel times measured with the character's speed</li><li>Guidance rechecked after art</li></ul>`);

GD_EN.craft("l12", `
<h3>Workflow: UX for a feature</h3>
<ol>
<li><b>Task analysis:</b> what players want to do, how often, in what situation (mid-fight or resting).</li>
<li><b>Screen flows</b> and tap counts for each task.</li>
<li><b>An information priority matrix</b> by frequency × urgency.</li>
<li><b>Wireframe → clickable prototype</b> → test with 5 people.</li>
<li><b>Heuristic evaluation</b> and an accessibility checklist.</li>
<li><b>Measure afterwards:</b> time on task, mis-tap rate, help page opens.</li>
</ol>
<h3>Worked example: a HUD priority matrix and before/after measurements</h3>
<table><tr><th></th><th>High urgency</th><th>Low urgency</th></tr>
<tr><td><b>Needed often</b></td><td>Health, ammo: always shown, near the centre of the screen</td><td>Minimap: corner, collapsible</td></tr>
<tr><td><b>Needed occasionally</b></td><td>Being-targeted warning: only when it happens, with sound</td><td>Side quests, money: hidden, shown on change or in menus</td></tr></table>
<table><tr><th>Task</th><th>Before: taps · time</th><th>After: taps · time</th></tr>
<tr><td>Equip a new item</td><td>6 · 21 seconds</td><td>3 · 8 seconds</td></tr>
<tr><td>Compare 2 weapons</td><td>Not possible</td><td>1 (hold a button) · 3 seconds</td></tr></table>
<h3>Teardown: The Last of Us Part II's accessibility options</h3>
<ul>
<li><b>Scale:</b> at launch (2020), Naughty Dog announced over 60 accessibility options: full remapping, a text-to-speech screen reader, a high-contrast mode, navigation assistance, puzzle skipping, slowing the game…</li>
<li><b>Organisation:</b> presets for groups of needs (vision, hearing, motor) so players don't have to adjust every item.</li>
<li><b>The craft lesson:</b> accessibility isn't a list added at the end of a project; it needs designing from the start (audio carrying information, everything important on more than one channel), and many non-disabled players use it too.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Each main task has before and after tap counts</li><li>HUD information arranged by frequency × urgency</li><li>The prototype tested with at least 5 people</li><li>All important information on at least 2 channels (visual, audio, rumble)</li></ul>`);

GD_EN.craft("l13", `
<h3>Workflow: designing and running an economy</h3>
<ol>
<li><b>A list of currencies</b>, each with one sentence on “why it exists”.</li>
<li><b>Sources and sinks per hour of play</b> for each player segment.</li>
<li><b>An item price curve:</b> how much pricier each tier is, and how many hours of play that means.</li>
<li><b>Simulate 60–90 days</b>, finding the inflation day and the most sensitive assumption.</li>
<li><b>Post-launch metrics</b> with alert thresholds.</li>
<li><b>Regular reports</b> and a response plan.</li>
</ol>
<h3>Worked example: a price curve in hours of play</h3>
<p>Average income is 600 gold/hour. Each gear tier costs 1.6× the previous one: <code>price_tier_n = 600 × 1.6^(n−1)</code>.</p>
<table><tr><th>Tier</th><th>Price</th><th>Hours to afford</th><th>Notes</th></tr>
<tr><td>1</td><td>600</td><td>1.0</td><td>A first-session goal</td></tr>
<tr><td>2</td><td>960</td><td>1.6</td><td></td></tr>
<tr><td>3</td><td>1,536</td><td>2.6</td><td>An evening's goal</td></tr>
<tr><td>4</td><td>2,458</td><td>4.1</td><td></td></tr>
<tr><td>5</td><td>3,932</td><td>6.6</td><td>A weekend goal</td></tr>
<tr><td>6</td><td>6,291</td><td>10.5</td><td>A long goal; income must rise by tier or it becomes a “wall”</td></tr></table>
<p>If income also rises (later areas drop more), the time per tier can stay fairly even. The 1.6 multiplier is an example; what matters is deciding the rhythm of “a new item every how long” first, then deriving the numbers.</p>
<h3>Teardown: EVE Online and the studio economist</h3>
<ul>
<li><b>What happened:</b> EVE Online's economy is almost entirely player-run: mining, manufacturing, trading, and wars that destroy ships (a huge sink). In 2007 CCP hired an economist (Eyjólfur Guðmundsson) to analyse the data and publish regular economic reports for the community.</li>
<li><b>Why the sink works:</b> destroyed ships are really lost, so there's always demand for new ones; player warfare itself is the sink.</li>
<li><b>The craft lesson:</b> an economy with player trading needs measuring like a real economy; a good sink is something players do willingly because it's fun.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Every currency has a one-sentence reason to exist</li><li>Prices written in hours of play, not just numbers</li><li>Several player segments simulated</li><li>Alert thresholds and a response plan</li></ul>`);

GD_EN.craft("l14", `
<h3>Workflow: designing a random system</h3>
<ol>
<li><b>Describe the desired experience as a distribution:</b> “half of players get the item within X tries, 90% within Y, nobody beyond Z”.</li>
<li><b>Choose a mechanism:</b> independent, pity, pseudo-random (PRD), or a bag.</li>
<li><b>Calculate percentiles</b> with formulas or simulation.</li>
<li><b>Check the worst case</b> (the unluckiest 10% or 1%).</li>
<li><b>Verify perception</b> through playtesting; publish rates if money is involved.</li>
</ol>
<h3>Worked example: percentiles at a 1% rate</h3>
<p>Tries needed for at least one hit with probability q: <code>n = ln(1 − q) / ln(1 − p)</code>.</p>
<table><tr><th>Level</th><th>Tries (p = 1%)</th><th>Meaning</th></tr>
<tr><td>50% of players</td><td>≈ 69</td><td>What the “typical” player experiences</td></tr>
<tr><td>90% of players</td><td>≈ 230</td><td>The other 10% still don't have it</td></tr>
<tr><td>99% of players</td><td>≈ 459</td><td>The unluckiest 1%</td></tr></table>
<p>If the design wants “nobody past 100 tries”, only pity at try 100 achieves it; simply raising the rate isn't enough.</p>
<h3>Teardown: pseudo-randomness in Dota 2</h3>
<ul>
<li><b>Mechanism:</b> many probability-based effects (crits, bashes) in Dota 2 (inherited from Warcraft III) use a pseudo-random distribution: the first chance is lower than the nominal rate, each miss raises it by a fixed amount, and a hit resets it. For an effect listed at 25%, the starting chance is about 8.5%.</li>
<li><b>Result:</b> the long-run average stays 25%, but long miss streaks and consecutive hits become much rarer.</li>
<li><b>The craft lesson:</b> in competitive games, reducing variance makes results depend more on skill, while keeping a number players can understand.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>The desired experience written as percentiles, not just an average</li><li>50%, 90% and 99% calculated</li><li>The chosen mechanism matches the worst-case limit</li><li>Rates published when money is involved</li></ul>`);

GD_EN.craft("l15", `
<h3>Workflow: tuning control feel</h3>
<ol>
<li><b>Describe the feel in words:</b> “heavy, solid, with momentum” or “light, responsive, stops instantly”.</li>
<li><b>Turn words into parameters:</b> acceleration, deceleration, height, time to apex, fall gravity.</li>
<li><b>Build an in-game tuning panel</b> to change parameters while playing, without recompiling.</li>
<li><b>Compare in pairs:</b> play version A and B back to back and note which is closer to the description.</li>
<li><b>Add polish layers</b> one at a time (sound, hit-stop, shake, particles).</li>
<li><b>Measure latency</b> from the button press to the feedback frame.</li>
</ol>
<h3>Worked example: deriving gravity from the feel of a jump</h3>
<p>Instead of fiddling with gravity and jump velocity, the designer sets two easy-to-picture numbers: <b>height h</b> and <b>time to apex t</b>, then derives:</p>
<p><code>gravity g = 2h / t²</code> · <code>jump velocity v = 2h / t</code></p>
<table><tr><th>Item</th><th>Value</th></tr>
<tr><td>h (height)</td><td>3 tiles</td></tr>
<tr><td>t (to apex)</td><td>0.35 seconds</td></tr>
<tr><td>g</td><td>≈ 49 tiles/second²</td></tr>
<tr><td>v</td><td>≈ 17.1 tiles/second</td></tr>
<tr><td>Fall gravity (× 1.6)</td><td>≈ 78.4 tiles/second²</td></tr></table>
<p>The benefit: to jump higher while staying fast, just change h; for a floatier jump, increase t. The numbers carry design meaning, not just physics constants.</p>
<h3>Teardown: “The Art of Screenshake”</h3>
<ul>
<li><b>Source:</b> in a 2013 talk, Jan Willem Nijman (Vlambeer) took a simple shooter and added small changes one by one, showing the audience how the feel changed after each step.</li>
<li><b>Layers added:</b> bigger bullets, muzzle flashes, impact effects, enemy knockback, bodies and shell casings staying on the floor, screen shake, a brief freeze on hits, the camera leaning slightly towards where you aim, stronger sounds.</li>
<li><b>The craft lesson:</b> no layer changes the rules, but together they turn a bland game into a satisfying one. Adding and checking one layer at a time is the only way to know which ones actually work.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>The target feel written in words before tuning numbers</li><li>Parameters tunable while playing</li><li>Polish layers added and evaluated one at a time</li><li>Input latency measured</li></ul>`);
