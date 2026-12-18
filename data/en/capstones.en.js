// English content: "Capstone projects" lane (c1 Action RPG fight, c2 puzzle sequence, c3 horror segment), with practice, field help and further reading.
window.GD_EN = window.GD_EN || {};
GD_EN.capstones = GD_EN.capstones || {};

(function () {
  const RULE_ORIGINAL = `<p class="note"><b>Mandatory rule:</b> everything in the project must be yours: the world, names, characters, the specific mechanics. You may study how real games do things, but <b>do not recreate an existing game</b> (no "mini Dark Souls", no copying another game's levels). Recruiters want to see how you make decisions, not how well you can copy.</p>`;

  Object.assign(GD_EN.capstones, {
    c1: {
      time: "3–4 weeks",
      title: "Project 1: An Action RPG fight",
      summary: "Build a playable fight: one arena, one regular enemy type, one boss with two phases. Controls with stamina, dodge and attack; every enemy attack is telegraphed. Validated with 2 playtest rounds backed by data.",
      goals: [
        "Keep scope small with a brief that has constraints and a \"won't build\" list",
        "Write a one-pager, a combat mechanic spec and a boss plan with numbers",
        "Run 2 playtest rounds with at least 5 people, classify every death and fix based on data",
        "Package it as a portfolio page with video and before/after numbers"
      ],
      body: `
<h3>The brief</h3>
<p><b>Goal:</b> build a fight lasting about 5–10 minutes for a first-time player, in which they <b>learn the boss through each defeat</b> and win after a few attempts. What you are proving is not pretty graphics but this: attacks are readable, deaths are fair, and difficulty is tuned with data.</p>
${RULE_ORIGINAL}
<table><tr><th>Must have</th><th>Limits</th></tr>
<tr><td>1 enclosed arena</td><td>One room, no side areas, no world map</td></tr>
<tr><td>Character: move, basic attack, dodge (roll or dash), stamina bar</td><td>At most 1 special attack; no skill tree, no equipment</td></tr>
<tr><td>1 regular enemy type (2–3 of them before the boss)</td><td>At most 2 attacks for the regular enemy</td></tr>
<tr><td>1 boss with 2 phases</td><td>Phase 1: 3 attacks · phase 2: at most 2 extra attacks or variations of old ones</td></tr>
<tr><td>A telegraph for every enemy attack: pose, sound, optionally a floor marker</td><td>No attack comes without warning; minimum warning time 0.4 seconds</td></tr>
<tr><td>Defeat screen → quick retry (under 5 seconds)</td><td>No long cutscenes; at most 2 lines of dialogue</td></tr></table>
<p><b>Won't build:</b> levelling systems, inventory, multiple weapons, branching dialogue, open map, multiple enemy types, original music if you are not used to composing (use free music with a clear licence). Everything on this list sounds attractive, and every one of them can eat a whole week.</p>
<p><b>Suggested tools:</b> Unity (2D or top-down 3D is fastest) or Godot (free, lightweight). Use cubes, cylinders, simple sprites; "grey box" graphics are enough until week 3.</p>

<h3>Required design documents</h3>
<ol>
<li><b>One-pager:</b> a one-line experience statement ("a slow, heavy duel won by reading attacks"), target player, 3 feel pillars, the brief and the won't-build list.</li>
<li><b>Mechanic spec:</b> a table of numbers for the character (health, stamina, stamina cost per action, regen rate, invincibility frames on dodge), for the regular enemy and for the boss. One row per boss attack: how it is telegraphed, warning time, damage, range, recovery window after the attack, the correct way to dodge.</li>
<li><b>Boss plan:</b> what phase 1 teaches, when the phase changes, what phase 2 tests, how music and visuals change, a top-down drawing of the arena with dimensions.</li>
</ol>

<h3>Worked example: the boss "Wandering Iron Anvil"</h3>
<p>Hypothetical game: an abandoned forge where the anvil moves by itself. The numbers are illustrative and have been recalculated.</p>
<table><tr><th>Character stat</th><th>Value</th></tr>
<tr><td>Stamina</td><td>100; basic attack costs 15, dodge costs 25; regenerates 30/second after 0.6 seconds of not using it</td></tr>
<tr><td>Basic attack damage</td><td>20, combo of up to 3 hits in 1.5 seconds</td></tr>
<tr><td>Dodge</td><td>0.5 seconds, of which 0.25 seconds are invincible</td></tr></table>
<table><tr><th>Boss attack</th><th>Telegraph</th><th>Warning time</th><th>Recovery window</th><th>Correct dodge</th></tr>
<tr><td>Straight slam</td><td>Raises high, metal screech</td><td>0.8 s</td><td>1.2 s</td><td>Dodge sideways</td></tr>
<tr><td>Spin sweep</td><td>Twists body, red marker on the floor</td><td>0.7 s</td><td>1.0 s</td><td>Dodge away or through it</td></tr>
<tr><td>Charge</td><td>Steps back, sparks under it</td><td>0.6 s</td><td>1.5 s (hits the wall)</td><td>Dodge sideways, hit its back</td></tr>
<tr><td>(Phase 2) Double slam</td><td>Like the straight slam but with redder fire</td><td>0.8 + 0.5 s</td><td>1.2 s</td><td>Dodge twice, keep at least 50 stamina</td></tr></table>
<p><b>Quick fight-length estimate:</b> the boss has 600 health. In each 1.2-second window the player lands 2 hits = 40 damage → 15 windows needed. The boss attacks roughly every 4 seconds → about 60 seconds with perfect play; a newcomer misses half the windows → about 2 minutes per winning attempt. Phase 2 starts at 50% health (300). The double slam costs the player 2 × 25 = 50 stamina, so phase 2 teaches one more thing: <b>don't spend all your stamina attacking</b>.</p>

<h3>Weekly milestones</h3>
<table><tr><th>Milestone</th><th>When</th><th>Deliverable</th></tr>
<tr><td>Paper and grey box</td><td>Week 1, days 1–3</td><td>The 3 documents above; grey-box arena; character moves, attacks, dodges</td></tr>
<tr><td>First playable</td><td>End of week 1</td><td>Boss phase 1 can be fought start to finish; losing lets you retry</td></tr>
<tr><td>Playtest round 1</td><td>Start of week 2</td><td>Both phases, regular enemies, notes from 5 people</td></tr>
<tr><td>Fix</td><td>Middle to end of week 2</td><td>Issue list sorted by severity, a reason recorded for every change</td></tr>
<tr><td>Playtest round 2</td><td>Start of week 3</td><td>5 new people (no one from round 1), same measurements</td></tr>
<tr><td>Polish</td><td>End of week 3</td><td>Screen shake, hit-stop (a brief freeze on impact), sound, simple but consistent visuals</td></tr>
<tr><td>Portfolio page</td><td>Week 4</td><td>Playable build on itch.io, video, write-up</td></tr></table>

<h3>Playtest protocol</h3>
<ul>
<li><b>At least 5 people</b> who have never seen the game; ideally 2–3 who play action games often and 2 who rarely do.</li>
<li><b>You stay silent.</b> Only say: "Play as you would at home, and think out loud." No explaining, no apologising.</li>
<li><b>Record every death:</b> which attack, at what second, and ask one question right away: "Why did you die?" Sort into 3 types: <i>understood and can fix it myself</i> ("I dodged too early"), <i>didn't see the attack coming</i>, <i>controls didn't respond</i>.</li>
<li><b>Measure:</b> attempts until victory, time per attempt, who gave up and where, stamina left at death (if the game can log it).</li>
<li><b>Ask after playing:</b> "Describe the boss's attacks." and "When did you feel most frustrated?"</li>
</ul>
<table><tr><th>Metric</th><th>Pass threshold</th></tr>
<tr><td>Attempts until victory (median)</td><td>3–8</td></tr>
<tr><td>People who win within 12 attempts or 25 minutes</td><td>≥ 4/5</td></tr>
<tr><td>Share of deaths that are "didn't see it coming" + "controls didn't respond"</td><td>≤ 20%</td></tr>
<tr><td>People who correctly describe at least 3 attacks and their telegraphs</td><td>≥ 4/5</td></tr></table>
<p><b>Example before/after data (illustrative):</b> round 1, median 11 attempts, only 2/5 people won; 18 of 45 deaths (40%) were "didn't see it coming", almost all from the spin sweep, which at that point warned for only 0.4 seconds with no floor marker. Fix: warning 0.4 → 0.7 seconds, add a red marker and a screech. Round 2: median 5 attempts, 5/5 won, "didn't see it coming" down to 3 of 28 deaths (≈ 11%).</p>

<h3>Scoring rubric</h3>
<table><tr><th>Criterion</th><th>Pass</th><th>Good</th><th>Excellent</th></tr>
<tr><td>Attack telegraphs</td><td>Every attack has a visual telegraph</td><td>Both visual and audio; ≥ 4/5 people describe 3 attacks correctly</td><td>Each attack has its own "signature", recognisable even with eyes closed</td></tr>
<tr><td>Controls</td><td>Attack, dodge and stamina work without bugs</td><td>Input buffer, dodge has clear invincibility frames</td><td>Hit-stop, shake, sound; players say it "feels great to hit" without being prompted</td></tr>
<tr><td>2-phase boss</td><td>There is a phase change</td><td>Phase 2 tests what phase 1 taught</td><td>Phase change is telegraphed, music/visuals change, players recognise the new rule without text</td></tr>
<tr><td>Data-driven difficulty</td><td>A 5-person playtest</td><td>2 rounds, with a death classification table</td><td>Every threshold met; every change has before/after numbers</td></tr>
<tr><td>Scope and completion</td><td>Playable start to finish</td><td>No blocking bugs, on time</td><td>A cut list with reasons; the build runs straight away on a stranger's machine</td></tr>
<tr><td>Portfolio</td><td>Video and play link</td><td>Write-up covers 3 design decisions</td><td>Before/after number table, 60–90 second video opening on the best moment</td></tr></table>

<h3>What goes into the portfolio</h3>
<ul>
<li><b>60–90 second video:</b> the first 5 seconds are the phase change; then one short shot per boss attack; end on the victory.</li>
<li><b>800–1,200 word write-up:</b> the brief and won't-build list · 3 design decisions (why you chose them, what you dropped) · data table for rounds 1 and 2 · one thing you would do differently.</li>
<li><b>Images:</b> arena drawing, attack spec table, before/after chart of attempts.</li>
</ul>

<h3>Teardown: Hollow Knight's first boss</h3>
<p>The large armoured boss early in the game (False Knight) has few attacks, each with a clear wind-up pose and a body much bigger than the player, so players can read it even when they are new to the controller. After taking enough hits, the armour collapses and exposes a weak point for a short time: players clearly see "now is the time to attack". Craft lesson: a first boss doesn't need many attacks; it needs a few readable ones and a clear "door opens" moment for the player to strike back.</p>

<h3>Common mistakes and scope traps</h3>
<ul>
<li><b>Building systems before the fight:</b> week 1 spent on inventory, menus, saving. The fight is the product; everything else is secondary.</li>
<li><b>Graphics first, feel later:</b> buying a nice character pack and losing 4 days wiring animations. Grey box until week 3.</li>
<li><b>Boss is hard because it is fast, not because it is readable:</b> cutting warning time to 0.3 seconds to make it "hard" makes players blame the game.</li>
<li><b>Phase 2 is just more health and damage:</b> it must test something new or combine two things already learned.</li>
<li><b>Testing only with friends who play Souls games:</b> falsely good numbers. You need people who rarely play too.</li>
<li><b>Fixing every comment:</b> players point at the symptom correctly; you decide the cure.</li>
</ul>
<h3>Checklist</h3>
<ul><li>The brief has a won't-build list you have committed to</li><li>The spec table has warning time and recovery window for every attack</li><li>First playable done in week 1</li><li>2 playtest rounds, each with ≥ 5 new people, same measurements</li><li>Every death classified; unfair death share ≤ 20%</li><li>Portfolio page has video, play link and before/after table</li></ul>

<div class="deep">
<h3>Going deeper: what this project trains for senior work</h3>
<p><b>Target psychology: losing yet still wanting to retry.</b> According to attribution theory (Weiner, 1985), people keep trying when they believe the cause of failure lies with them and can be fixed. Clear telegraphs, enough recovery time and retrying within seconds are three tools that let players blame the right thing. The feeling of "I'm getting better" is the need for competence in self-determination theory (Ryan, Rigby, Przybylski, 2006); a falling number of attempts is measurable evidence of it.</p>
<p><b>Senior skills this project forces you to practise:</b></p>
<ul>
<li><b>Holding scope:</b> juniors add features; seniors cut features so what remains is better. The won't-build list is proof you know how to cut.</li>
<li><b>Writing numbers down before building:</b> warning time, recovery window and stamina cost are hypotheses; playtests are experiments. Without numbers you can't tell whether a fix was right.</li>
<li><b>Reading data instead of feelings:</b> "the game is too hard" is a symptom; "40% of deaths come from one attack nobody sees" is a diagnosis.</li>
<li><b>Owning a whole experience:</b> from paper to a build a stranger can play. Recruiters trust builds more than documents.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<p>Professionals run a small project like a miniature production:</p>
<ol>
<li><b>Lock the brief on day 1:</b> write the brief, the won't-build list and the due date. Put it somewhere visible. Every new idea goes into "later", not into the build.</li>
<li><b>Estimate, then double:</b> people tend to underestimate how long things take (the planning fallacy, Buehler et al. 1994). After estimating each task, multiply by 1.5–2.</li>
<li><b>A working build every day:</b> at the end of each day there is always a playable build, committed to Git. Never leave the game broken overnight.</li>
<li><b>Decision log:</b> one line per number change: date, what changed, why, which data. This is the raw material for your portfolio write-up.</li>
<li><b>Same playtest script every round:</b> same opening line, same questions, same recording sheet. Changing how you measure means losing the ability to compare.</li>
<li><b>Feature freeze at the end of week 2:</b> after that, only tune numbers, fix bugs and polish.</li>
</ol>
</div>`,
      takeaways: [
        "Small scope is the condition for doing it well: one arena, one enemy, one two-phase boss",
        "Every attack has a telegraph and a recovery window written as numbers; deaths must be blameable on yourself",
        "Classify every death; fix based on data, re-measure with new people",
        "The portfolio shows decisions and before/after numbers, not just pretty shots"
      ],
      exercise: "Write the brief and won't-build list for your fight, build the boss attack spec table, make the first playable in week 1, then run 2 playtest rounds using exactly the measurements in this lesson.",
      quiz: [
        { q: "At the end of week 1, the boss fight only has phase 1 done. You have a great idea for an equipment system. What should you do?", o: ["Build it right away, great ideas rarely come back twice", "Note it under \"later\" and finish both phases first", "Drop the boss's phase 2 and build equipment instead", "Push the playtest back a week to fit in equipment"], e: "The brief already has a won't-build list. Playtesting on time matters more than any new feature; the idea is saved for the next project." },
        { q: "Round 1 has 50 deaths: 22 \"didn't see it coming\", 4 \"controls didn't respond\", the rest understood and fixable. What is the unfair death share, and does it meet the 20% threshold?", o: ["44%, not met", "52%, not met", "18%, met", "8%, met"], e: "(22 + 4) / 50 = 52%. Far above the 20% threshold: fix telegraphs and controls before tuning difficulty." },
        { q: "What is the best thing for the boss's phase 2 to do?", o: ["Double the boss's health and damage to make it harder", "Add 6 completely new attacks to surprise players", "Test what phase 1 taught, with up to 2 variations", "Switch to a different genre for a big surprise"], e: "Phase 2 is a test: it builds on what the player just learned and pushes one step further, without making them learn from scratch." }
      ]
    },
    c2: {
      time: "3–4 weeks",
      title: "Project 2: A sequence of 8 puzzles",
      summary: "Build 8 puzzle levels around one core mechanic: introduce, practise, twist, combine. With a dependency chart between levels, solution checks and 2 playtest rounds measuring solve times.",
      goals: [
        "Choose one core mechanic deep enough and write its rules in 3 sentences",
        "Order 8 levels by the rhythm introduce → practise → twist → combine, with a dependency chart",
        "Check solutions: no shortcut that skips a level's main idea",
        "Measure solve times and stuck players over 2 playtest rounds, and fix based on data"
      ],
      body: `
<h3>The brief</h3>
<p><b>Goal:</b> a sequence of 8 levels playable in about 30 minutes, built around <b>one</b> core mechanic, so that players discover the consequences of the rules themselves without instructional text. What you are proving: you can teach through levels, create an "aha" moment, and verify solutions.</p>
${RULE_ORIGINAL}
<table><tr><th>Must have</th><th>Limits</th></tr>
<tr><td>1 core mechanic whose rules fit in 3 sentences</td><td>At most 1 secondary element (introduced in levels 4–5)</td></tr>
<tr><td>8 levels, with a level reset button and undo if the game is turn-based</td><td>Small grid (roughly 10 × 10 at most), no countdown timer</td></tr>
<tr><td>Level 1 teaches the rule without text</td><td>At most 1 line of text in the whole sequence</td></tr>
<tr><td>Level select screen or seamless level transitions</td><td>No story, no speaking characters, no branching plot</td></tr></table>
<p><b>Won't build:</b> many mechanics for "variety", random level generation, star and score systems, leaderboards, a hint shop. Every new element multiplies the number of combinations you have to check.</p>
<p><b>Suggested tools:</b> <b>PuzzleScript</b> (free, runs in the browser, rules written in a few lines, ideal for turn-based grid games) is the fastest route. If the mechanic needs physics or real time, use Unity or Godot. Before anything: a paper version with grid paper and coins.</p>

<h3>Required design documents</h3>
<ol>
<li><b>One-pager:</b> experience statement, core rules in 3 sentences, secondary element, the feeling you want, won't-build list.</li>
<li><b>Mechanic spec:</b> every interaction between objects as a table (what happens when A meets B), including edge cases: standing still, pushing into a corner, two things at once.</li>
<li><b>Level plan:</b> a table of 8 levels (main idea, target solve time, what must be known first) + dependency chart + a written solution for each level.</li>
</ol>

<h3>Four beats: introduce → practise → twist → combine</h3>
<ul>
<li><b>Introduce:</b> a safe level, almost a single path, where the player sees the rule happen.</li>
<li><b>Practise:</b> use the rule in a situation with choices; wrong paths start to exist.</li>
<li><b>Twist:</b> a new consequence of the same old rule that the player hasn't thought of. This is where the aha moment lives.</li>
<li><b>Combine:</b> use two known things at once. Teach nothing new here.</li>
</ul>

<h3>Worked example: "Roots That Follow"</h3>
<p>Hypothetical game: the player is a seed moving on a grid. <b>Core rule:</b> each tile you leave grows into a vine wall; nothing can pass through vines; reaching the flowerpot wins. <b>Secondary element (from level 4):</b> stones on ice slide until they hit a wall. Times are targets for first-time players.</p>
<table><tr><th>Level</th><th>Beat</th><th>Main idea</th><th>Needs first</th><th>Target</th></tr>
<tr><td>1</td><td>Introduce</td><td>L-shaped corridor: see vines grow behind you</td><td>—</td><td>0:30</td></tr>
<tr><td>2</td><td>Practise</td><td>Must visit 2 flowers before the pot: order matters</td><td>1</td><td>1:30</td></tr>
<tr><td>3</td><td>Practise</td><td>Spiral inward so you don't trap yourself</td><td>2</td><td>3:00</td></tr>
<tr><td>4</td><td>Introduce B</td><td>Stones slide on ice, stop at existing walls</td><td>1</td><td>1:00</td></tr>
<tr><td>5</td><td>Twist</td><td>Your own vines are walls: use them to stop stones</td><td>3, 4</td><td>4:00</td></tr>
<tr><td>6</td><td>Combine</td><td>Stop a stone and keep a path to the pot</td><td>5</td><td>5:00</td></tr>
<tr><td>7</td><td>Combine</td><td>2 stones, the order of stopping them decides</td><td>6</td><td>7:00</td></tr>
<tr><td>8</td><td>Finale</td><td>All the ideas above in a larger level</td><td>7</td><td>8:00</td></tr></table>
<p>Total target time: 0.5 + 1.5 + 3 + 1 + 4 + 5 + 7 + 8 = 30 minutes. <b>Dependency chart</b> as arrows: 1 → 2 → 3; 1 → 4; (3 + 4) → 5 → 6 → 7 → 8. If a level needs an idea that no earlier level teaches, the chart exposes the gap immediately.</p>
<p><b>Solution check:</b> for each level, write the solution as a sequence of moves (e.g. "right, right, up, left…"), and replay exactly that sequence after every level edit. Then ask yourself: "Is there a way to win <b>without</b> the level's main idea?" If there is (a shortcut, "cheese"), block it; a level players beat by a shortcut teaches nothing. A unique solution is not required, but every solution must go through the main idea.</p>

<h3>Weekly milestones</h3>
<table><tr><th>Milestone</th><th>When</th><th>Deliverable</th></tr>
<tr><td>Paper version</td><td>Week 1, days 1–2</td><td>3 documents, 8 levels drawn on grid paper, 2 people try the paper version</td></tr>
<tr><td>First playable</td><td>End of week 1</td><td>The mechanic behaves according to the interaction table; levels 1–5 playable</td></tr>
<tr><td>Playtest round 1</td><td>Start of week 2</td><td>All 8 levels, solutions checked, notes from 5 people</td></tr>
<tr><td>Fix</td><td>Middle to end of week 2</td><td>Fix levels based on data, rerun every level's solution sequence</td></tr>
<tr><td>Playtest round 2</td><td>Start of week 3</td><td>5 new people, same measurements</td></tr>
<tr><td>Polish</td><td>End of week 3</td><td>Sounds for moving and winning; small effects when a rule fires</td></tr>
<tr><td>Portfolio page</td><td>Week 4</td><td>Web build, video, write-up</td></tr></table>

<h3>Playtest protocol</h3>
<ul>
<li><b>At least 5 people</b> who haven't seen the game, including both regular puzzle players and people who rarely play.</li>
<li><b>No hints.</b> If someone is stuck for more than 3× the target time, let them skip the level and note it.</li>
<li><b>Measure each level:</b> solve time, number of resets, whether it was skipped, whether it was solved in an unintended way.</li>
<li><b>After each level ask one question:</b> "What was the trick in this level?" If they state the main idea correctly in their own words, the level taught it.</li>
<li><b>Watch for aha moments:</b> laughing, saying "oh", sitting up, moving without pause after a long stop.</li>
</ul>
<table><tr><th>Metric</th><th>Pass threshold</th></tr>
<tr><td>Median solve time per level</td><td>Within 0.5–2× the target</td></tr>
<tr><td>People who solve the twist level without skipping</td><td>≥ 4/5</td></tr>
<tr><td>People who correctly state each level's main idea</td><td>≥ 4/5</td></tr>
<tr><td>Levels solved by a shortcut</td><td>0</td></tr>
<tr><td>People who finish all 8 levels</td><td>≥ 4/5</td></tr></table>
<p><b>Example before/after data (illustrative):</b> round 1, level 5 had a median of 11 minutes (almost 3× the 4:00 target), only 2/5 people solved it. Three stuck players said "I didn't know stones stop anywhere except walls". Cause: level 4 never showed a stone stopping at a vine. Fix: in level 4, place a pre-grown vine on the sliding path (planting the idea early), without adding a new level. Round 2: level 5 median 4:30, 4/5 solved it, 4/5 stated the trick correctly.</p>

<h3>Scoring rubric</h3>
<table><tr><th>Criterion</th><th>Pass</th><th>Good</th><th>Excellent</th></tr>
<tr><td>Core mechanic</td><td>Clear rules, working correctly</td><td>Rules fit in 3 sentences, interaction table covers all cases</td><td>A simple rule produces at least 1 surprising consequence used as the twist level</td></tr>
<tr><td>8-level rhythm</td><td>Levels get harder</td><td>All 4 beats, with a dependency chart</td><td>Each level teaches exactly 1 idea; ≥ 4/5 people state every level's main idea</td></tr>
<tr><td>Solutions</td><td>Every level is solvable</td><td>Recorded solution sequences, rerun after each edit</td><td>0 shortcuts across 2 playtest rounds</td></tr>
<tr><td>Teaching without text</td><td>Short instructions present</td><td>At most 1 line of text</td><td>No text; everyone understands the rule in level 1</td></tr>
<tr><td>Playtest data</td><td>5 people</td><td>2 rounds, solve time per level</td><td>Every threshold met, before/after numbers for each change</td></tr>
<tr><td>Portfolio</td><td>Video and play link</td><td>Write-up includes the dependency chart</td><td>Chart of per-level solve times across both rounds and an explanation of one fix</td></tr></table>

<h3>What goes into the portfolio</h3>
<ul>
<li><b>60–90 second video:</b> level 1 sped up, then focus on the twist moment in level 5 (let viewers guess for 2 seconds first), end on level 8.</li>
<li><b>800–1,200 word write-up:</b> the 3-sentence rules · 8-level table and dependency chart · one fixed level with before/after numbers · one cut level and why.</li>
<li><b>Images:</b> paper version and in-game version side by side, solve-time chart.</li>
</ul>

<h3>Teardown: Portal</h3>
<p>Portal's early test chambers teach portals step by step: first the player only walks through existing portals, then places one end, and only then places both. Only once players are comfortable does the game teach a consequence of the same old rule: fall into one portal and you fly out of the other at the same speed. The game's developer commentary describes many chambers being revised repeatedly after watching playtesters. Craft lesson: the best twist adds no new rule; it lets players see the old rule in a new way.</p>

<h3>Common mistakes and scope traps</h3>
<ul>
<li><b>Hard because cluttered, not because clever:</b> too many objects hide the main idea. Remove everything not needed for the solution.</li>
<li><b>"Read the designer's mind" levels:</b> only one correct move with no reason to think of it. The twist must be deducible from known rules.</li>
<li><b>Adding a 3rd, 4th mechanic:</b> 8 levels don't have room for many mechanics; each new one only gets introduced, never explored.</li>
<li><b>Not rechecking solutions after edits:</b> changing one tile can make a level unsolvable or open a shortcut.</li>
<li><b>Self-testing:</b> you know the solution, so you can't see how hard the level is.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Core rules in 3 sentences, interaction table covers edge cases</li><li>8 levels cover all 4 beats; the dependency chart has no untaught idea</li><li>Solution sequence per level, rerun after every edit; 0 shortcuts</li><li>2 playtest rounds, each with ≥ 5 new people, per-level times measured</li><li>≥ 4/5 people state each level's main idea correctly</li><li>Portfolio page has a before/after chart</li></ul>

<div class="deep">
<h3>Going deeper: what this project trains for senior work</h3>
<p><b>Target psychology: the moment of figuring it out yourself.</b> Puzzle players don't buy solutions; they buy the feeling of "I thought of it". That feeling only happens when the solution can be deduced from what they already know, and they must take the last step themselves. Teach too thoroughly and there is nothing left to figure out; teach too little and players blame the level. This is also about cognitive load (Sweller 1988): each level should ask players to hold only one new idea in mind, with the others already second nature.</p>
<p><b>Senior skills it trains:</b></p>
<ul>
<li><b>Designing from constraints:</b> one mechanic, 8 levels. Few ingredients force you to go deep rather than wide.</li>
<li><b>Thinking in dependencies:</b> just like ordering content in a large game, each level is a link in a chain; a dependency chart works equally for quests, skills and areas.</li>
<li><b>Systematic testing:</b> recorded solution sequences are a hand-run automated test; seniors never trust "it probably still works".</li>
<li><b>Seeing through a stranger's eyes:</b> you can never see your own level for the first time again; only playtests show you that.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<ol>
<li><b>Paper first, computer later:</b> draw 15–20 levels on grid paper, keep the best 8. Cutting a level on paper is far cheaper than cutting it in the engine.</li>
<li><b>Design backwards from the twist:</b> find the aha moment first (level 5), then ask "what must players know to work this out themselves?" and build levels 1–4 to teach exactly those things.</li>
<li><b>One sentence per level:</b> write the level's main idea in one sentence at the top of the level file. If you can't, the level has no idea yet.</li>
<li><b>Solution bank:</b> one file storing every level's solution sequence; after every edit, rerun them all.</li>
<li><b>Reorder by data:</b> if level 7 is solved faster than level 6, swap them; order is the cheapest difficulty tool there is.</li>
</ol>
</div>`,
      takeaways: [
        "One core mechanic, rules in 3 sentences; depth comes from consequences, not the number of mechanics",
        "8 levels in the rhythm introduce, practise, twist, combine; the dependency chart exposes gaps",
        "Every solution must go through the main idea; rerun solution sequences after every edit",
        "Measure each level's solve time and ask players \"what was the trick\" to know whether the level taught"
      ],
      exercise: "Pick one core mechanic, write its rules in 3 sentences, draw 15 levels on paper and keep 8 across the 4 beats. Build the dependency chart, record solutions, make a playable build and run 2 playtest rounds.",
      quiz: [
        { q: "Level 6 has a target time of 5 minutes. Five players took 3, 4, 14, 6, 16 minutes. What is the median, and is it within 0.5–2× the target?", o: ["8.6 minutes, not within", "6 minutes, within", "4 minutes, within", "14 minutes, not within"], e: "Sorted: 3, 4, 6, 14, 16 → median 6 minutes, inside 2.5–10 minutes. But 2 people took 14–16 minutes: look at where they got stuck even though the median passes." },
        { q: "A player solves the twist level by a shortcut that doesn't need the main idea. What should you do?", o: ["Keep it, since the player found their own creative way", "Add a line of text reminding players of the right way", "Remove the twist level from the sequence to be safe", "Block the shortcut in the level, rerun all solutions"], e: "A level that can be shortcut doesn't teach its main idea, and later levels that rely on that idea will break. Block the shortcut and recheck the full solution set." },
        { q: "What should combination levels (levels 6–8) avoid doing?", o: ["Teaching a completely new idea", "Using two known things at once", "Having a larger grid than early levels", "Taking longer to solve"], e: "Combination levels test what has been learned. Teaching a new idea here makes players learn and be tested at the same time, so they get stuck and quit." }
      ]
    },
    c3: {
      time: "3–4 weeks",
      title: "Project 3: A 10-minute horror segment",
      summary: "Build a horror segment of about 10 minutes: one threat, sound made first, at most 2 jump scares, one safe room. Draw the tension curve, then measure it on real players.",
      goals: [
        "Plan a minute-by-minute tension curve before building the level",
        "Design a single threat, recognisable by sound",
        "Use at most 2 scares and one safe room at the right moments",
        "Compare the planned curve with the curves players draw over 2 playtest rounds"
      ],
      body: `
<h3>The brief</h3>
<p><b>Goal:</b> a segment of about 10 minutes in which players are <b>afraid because they are waiting</b>, not only because they get startled. What you are proving: you can control the rhythm of tension and release, use sound as a design tool, and measure an emotion that is hard to measure.</p>
${RULE_ORIGINAL}
<table><tr><th>Must have</th><th>Limits</th></tr>
<tr><td>1 small space (3–6 rooms or one long corridor)</td><td>No large map, no inventory, no combat</td></tr>
<tr><td>1 single threat with its own sound "signature"</td><td>No second monster "for variety"</td></tr>
<tr><td>1 simple goal (find 3 things, open a door…)</td><td>At most 3 small objectives; no hard puzzles (getting stuck kills fear)</td></tr>
<tr><td>At most 2 jump scares</td><td>A 3rd scare or more is forbidden</td></tr>
<tr><td>1 safe room: a place the threat cannot enter</td><td>Players must recognise it as safe without text</td></tr>
<tr><td>A clear ending (escape, or a final image)</td><td>No need to explain everything about the threat</td></tr></table>
<p><b>Won't build:</b> gore instead of tension, multiple monsters, a complex flashlight battery system, code-lock puzzles, long story told through notes. <b>Suggested tools:</b> Unity or Godot (first-person 3D or top-down 2D both work). Rough graphics, dark lighting and good sound are scarier than beautiful graphics in silence.</p>

<h3>Required design documents</h3>
<ol>
<li><b>One-pager:</b> experience statement, the threat in 2 sentences (what it wants, how it detects the player), its rules, won't-build list.</li>
<li><b>Mechanic spec:</b> what the player can do (walk, hide, hold a lamp…), how the threat behaves (patrols, hears noise, how long it chases), what happens when the player loses (where they restart).</li>
<li><b>Tension plan:</b> a minute-by-minute table (expected tension 1–5, what happens, sound, lighting) + a drawing of the space + a <b>sound list</b> made before any visuals.</li>
</ol>

<h3>Sound first</h3>
<p>In horror, the ear gets the news before the eye: sound comes from places you can't see, so the brain has to imagine. Make the sound list before the visuals: the ambience of each room, the threat's signature sound (far, near), the player's footsteps on each floor type, the safe room's sound, and <b>where the silences are</b>. Sudden silence after steady ambience is one of the strongest signals you have.</p>

<h3>Worked example: "Night Shift at the Pump Station"</h3>
<p>Hypothetical game: the player is a night-shift worker at a water pump station who must close 3 valves before the water rises. The threat: something living in the drainage canal that follows noise, announced by quickening dripping water. Safe room: the duty room with a yellow lamp and a radio; while the radio plays, the thing doesn't come in. The numbers are illustrative.</p>
<table><tr><th>Minute</th><th>Planned tension (1–5)</th><th>What happens</th><th>Sound</th></tr>
<tr><td>0–2</td><td>1</td><td>Duty room, listen to the radio, get the task</td><td>Radio, steady pump hum</td></tr>
<tr><td>2–4</td><td>2</td><td>Close valve 1, everything normal but slightly off</td><td>Pump, distant dripping</td></tr>
<tr><td>4–5</td><td>3</td><td>See a shadow in the canal; it vanishes</td><td>Dripping quickens, then stops</td></tr>
<tr><td>5–7</td><td>4</td><td>Walk to valve 2, slowly to avoid noise</td><td>Pump stops, only breathing and footsteps</td></tr>
<tr><td>7</td><td>5</td><td><b>Scare 1:</b> close valve 2, the thing surges up right at the canal edge</td><td>2 seconds of silence first, then water bursting</td></tr>
<tr><td>7–8</td><td>2</td><td>Run back to the safe room, breathe</td><td>Radio, yellow light</td></tr>
<tr><td>8–9.5</td><td>4 → 5</td><td>Valve 3 at the end of the tunnel; chased on the way back</td><td>Dripping getting closer</td></tr>
<tr><td>9.5</td><td>5</td><td><b>Scare 2:</b> the radio cuts out just as you reach the duty room door</td><td>Total silence</td></tr>
<tr><td>9.5–10</td><td>3</td><td>Final image, black screen</td><td>A single drop of water</td></tr></table>
<p>The curve has two peaks, with a release in the safe room between them. Without release, players go numb; the tension–release rhythm resembles how Left 4 Dead's AI Director builds tension, holds the peak, then lets players rest (Booth, 2009). Scare 2 breaks the safe room itself: it only works because players have come to trust that room.</p>

<h3>Weekly milestones</h3>
<table><tr><th>Milestone</th><th>When</th><th>Deliverable</th></tr>
<tr><td>Paper and grey box</td><td>Week 1, days 1–3</td><td>3 documents, sound list, walkable grey-box space</td></tr>
<tr><td>First playable</td><td>End of week 1</td><td>Walkable from start to end, with ambience and signature sound, a simple threat</td></tr>
<tr><td>Playtest round 1</td><td>Start of week 2</td><td>Both scares, safe room, notes from 5 people</td></tr>
<tr><td>Fix</td><td>Middle to end of week 2</td><td>Compare curves, fix flat stretches and places where people get lost</td></tr>
<tr><td>Playtest round 2</td><td>Start of week 3</td><td>5 new people, same measurements</td></tr>
<tr><td>Polish</td><td>End of week 3</td><td>Lighting, 3D sound, per-sound volume balance</td></tr>
<tr><td>Portfolio page</td><td>Week 4</td><td>Build, video, write-up</td></tr></table>

<h3>Playtest protocol</h3>
<ul>
<li><b>At least 5 people</b>, wearing headphones, in a dark room if possible. Don't tell them how many scares there are.</li>
<li><b>Film the player's face</b> (ask permission first) or sit beside them and note: flinching, holding breath, leaning back, saying "no", tense laughter.</li>
<li><b>Note where they get lost:</b> any time a player wanders for more than 60 seconds not knowing where to go. Being lost for long turns tension into boredom.</li>
<li><b>After playing:</b> hand them a sheet with a 0–10 minute axis and ask them to draw their own tension level (1–5). Ask: "What did the thing look like, what did it sound like?" and "Where did you feel safe?"</li>
</ul>
<table><tr><th>Metric</th><th>Pass threshold</th></tr>
<tr><td>People whose self-drawn tension peak is within 1 minute of the planned peak</td><td>≥ 4/5</td></tr>
<tr><td>People with a visible physical reaction to at least 1 scare</td><td>≥ 3/5</td></tr>
<tr><td>People who describe the threat by its sound</td><td>≥ 4/5</td></tr>
<tr><td>People who say the duty room was the safe place</td><td>≥ 4/5</td></tr>
<tr><td>Times lost for more than 60 seconds (whole group)</td><td>0–1</td></tr>
<tr><td>Play time</td><td>8–13 minutes</td></tr></table>
<p><b>Example before/after data (illustrative):</b> round 1, players' curves were flat at level 2 from minute 2 to 6 (planned rise to 4); 2/5 people got lost for 3 minutes looking for valve 2, and by the time they met the thing they were no longer scared. Only 2/5 saw scare 1 because they were looking elsewhere. Fix: add a trail of lights leading to valve 2, and play the quickening drips <b>from the canal edge</b> 2 seconds before the scare to draw the player's eyes. Round 2: 4/5 people had a peak within ±1 minute, 4/5 reacted to scare 1, nobody was lost over 60 seconds, median play time 10.5 minutes.</p>

<h3>Scoring rubric</h3>
<table><tr><th>Criterion</th><th>Pass</th><th>Good</th><th>Excellent</th></tr>
<tr><td>Tension curve</td><td>Minute-by-minute plan exists</td><td>At least 1 release between two peaks</td><td>≥ 4/5 people draw a peak within ±1 minute</td></tr>
<tr><td>Threat</td><td>One threat with rules</td><td>Has a sound signature; players can tell whether it is near or far</td><td>≥ 4/5 people describe it by sound; players change how they move because of it</td></tr>
<tr><td>Scares</td><td>At most 2</td><td>Each is set up (silence, lighting)</td><td>≥ 3/5 people react; the 2nd scare uses a trust players have built</td></tr>
<tr><td>Safe room</td><td>Exists</td><td>Recognised without text (different light, sound)</td><td>The safe room becomes a storytelling tool (broken or changed at the right moment)</td></tr>
<tr><td>Playtest data</td><td>5 people</td><td>2 rounds, self-drawn curves</td><td>Every threshold met, an overlay image of planned and actual curves</td></tr>
<tr><td>Portfolio</td><td>Video and link</td><td>Write-up covers 3 decisions</td><td>Before/after curve overlay and the sound list</td></tr></table>

<h3>What goes into the portfolio</h3>
<ul>
<li><b>60–90 second video</b> with good audio (viewers wear headphones): a slow walk with the signature sound, one scare, the safe room. Don't put both scares in the video.</li>
<li><b>800–1,200 word write-up:</b> the planned curve · the sound list · an overlay of the planned curve and the players' average drawn curve, rounds 1 and 2 · why only 2 scares.</li>
</ul>

<h3>Teardown: Alien: Isolation</h3>
<p>The game builds almost all of its fear around a single creature you cannot kill. The motion tracker beeps to tell you it is close, but raising the tracker blocks your view and its beeping can draw attention: sound is both information and risk. Save stations take a few seconds to save, during which the player can do nothing, so even the "safe place" is not completely safe. Craft lesson: one threat with clear rules is far scarier than many random monsters, and tools that help the player should come with a cost.</p>

<h3>Common mistakes and scope traps</h3>
<ul>
<li><b>Constant scares:</b> the 3rd and 4th scares lose their effect as players get used to them (habituation); what is scary is the wait before a scare.</li>
<li><b>So dark you can't see the way:</b> getting lost kills fear. Dark, but with a clear guiding path.</li>
<li><b>A threat without rules:</b> if it appears randomly and kills for no reason, players get annoyed, not scared.</li>
<li><b>Overly harsh failure:</b> replaying the first 5 minutes means nothing is scary the second time.</li>
<li><b>Visuals before sound:</b> adding sound at the end of week 3 leaves no time to tune the rhythm.</li>
<li><b>Explaining everything:</b> say exactly what the thing is and the player's imagination stops working.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Minute-by-minute tension table with at least 1 release</li><li>One threat, with rules and a sound signature</li><li>Sound list finished before visuals</li><li>At most 2 scares, each set up beforehand</li><li>Safe room recognised without text</li><li>2 playtest rounds, self-drawn curves, nobody lost for more than 60 seconds</li></ul>

<div class="deep">
<h3>Going deeper: what this project trains for senior work</h3>
<p><b>Target psychology: fear of the unknown, and waiting.</b> Some researchers consider fear of the unknown a fundamental fear (Carleton, 2016): uncertainty and unpredictability are what make people most uneasy. That is why waiting for something about to happen is often more tense than the moment it arrives. Sound gives players enough information to know "something is there", but not enough to know "what, or where". A repeated stimulus produces a weaker and weaker response (habituation), so the more scares there are, the weaker they get. Finally, people remember an experience by its peaks and its ending (the peak–end effect, Redelmeier and Kahneman 1996): the two peaks and the final image decide what players tell others about your game.</p>
<p><b>Senior skills it trains:</b></p>
<ul>
<li><b>Designing emotion over time:</b> the tension curve is a tool for every genre: boss fights, openings, a single quest.</li>
<li><b>Measuring the hard-to-measure:</b> turning emotion into numbers (self-drawn curves, observable reactions) without fooling yourself.</li>
<li><b>Treating sound like level design:</b> write a sound list, and talk to sound designers in terms of purpose ("signal that it's close") rather than adjectives ("make it creepier").</li>
<li><b>Restraint:</b> 2 scares, 1 threat. Knowing how to use less is a sign of craft.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<ol>
<li><b>Start with a listening pass:</b> before building rooms, string the sounds from your list together in curve order into a 10-minute audio track. Listen with your eyes closed; if the audio alone feels tense, the visuals only need not to break it.</li>
<li><b>Grey box with lighting:</b> build rooms from blocks, but do lighting early; in horror, lighting is level layout.</li>
<li><b>Path first, fear later:</b> run a test purely to check nobody gets lost; only once the path is clear do you add the threat.</li>
<li><b>One tuning knob per peak:</b> numbers like chase speed, hearing range and silence length before a scare live in a tunable file, not buried in code.</li>
<li><b>Keep round 1 recordings:</b> save the round 1 video to cut before/after clips for your portfolio.</li>
</ol>
</div>`,
      takeaways: [
        "Fear comes from waiting and uncertainty, not from the number of scares",
        "One threat with rules and a sound signature; sound is made before visuals",
        "The curve needs a release; a safe room makes the later peak stronger",
        "Measure with curves players draw themselves and observable reactions, over 2 rounds"
      ],
      exercise: "Write the threat in 2 sentences, build a 10-minute tension table and a sound list, make the first playable in week 1, then run 2 playtest rounds with self-drawn curves.",
      quiz: [
        { q: "In round 1, 2/5 people got lost for 3 minutes before meeting the threat, and said \"by the time I met it I wasn't scared\". What should you fix first?", o: ["Add a 3rd scare right while they are lost", "Increase how fast the threat moves around", "Make the path to the objective clearer", "Make the whole game darker to be scarier"], e: "Getting lost turns tension into boredom. Fix the guiding path first; fear only works while players are still moving forward." },
        { q: "The planned tension peak is at minute 7. The 5 players' drawn peaks: minute 7; 6.5; 9; 7.5; 6. How many are within ±1 minute, and is the ≥ 4/5 threshold met?", o: ["3/5, not met", "5/5, met", "2/5, not met", "4/5, met"], e: "Within range: 7; 6.5; 7.5; 6 (exactly 1 minute) → 4 people; minute 9 is 2 minutes off. 4/5 passes." },
        { q: "Why does a safe room make the whole horror segment scarier?", o: ["Because it makes the whole segment last longer", "Because a release makes the next peak stronger", "Because it can stand in for the save screen", "Because players enjoy decorating their own room"], e: "Constant tension makes players numb. A release lets them recover, so the next tension hits harder; breaking the safe room at the right moment adds yet another peak." }
      ]
    }
  });

  GD_EN.practice = GD_EN.practice || {};
  Object.assign(GD_EN.practice, {
    c1: {
      ex: { title: "Condensed plan for \"Wandering Iron Anvil\"", html: `
<p><b>Brief:</b> 1 abandoned forge, 3 "Rusty Hammers" (regular enemies, 2 attacks), Iron Anvil boss with 600 health, phase change at 50%. <b>Won't build:</b> levelling, equipment, multiple weapons, dialogue.</p>
<p><b>Spec:</b> stamina 100 (attack 15, dodge 25, regen 30/second after 0.6 seconds) · straight slam warns 0.8 s, recovery 1.2 s · spin sweep warns 0.7 s · charge warns 0.6 s, recovery 1.5 s · phase 2 double slam.</p>
<p><b>Round 1:</b> median 11 attempts, 2/5 won, 40% of deaths "didn't see it coming" (spin sweep warned 0.4 s) → warning 0.7 s, added red marker and screech.</p>
<p><b>Round 2:</b> median 5 attempts, 5/5 won, "didn't see it coming" ≈ 11%. 75-second video, 1,000-word write-up.</p>` },
      steps: [
        "Write the brief, the won't-build list and the one-pager",
        "Build the spec table: character stats and every boss attack (telegraph, warning time, recovery, dodge)",
        "Make the grey box and the first playable in week 1",
        "Playtest round 1 with 5 people, classify every death, fix based on data",
        "Playtest round 2 with 5 new people, polish, build the portfolio page"
      ],
      fields: [["One-pager: goal, must-haves, won't-build", "", 5], ["Mechanic spec and boss plan (attack table)", "", 6], ["Playtest round 1: data and what you fixed", "", 5], ["Playtest round 2 compared with round 1, and portfolio page contents", "", 5]],
      check: ["The won't-build list has at least 5 items", "Every attack has a warning time and a recovery window in numbers", "First playable done by the end of week 1", "Each round has ≥ 5 new people, deaths classified", "Unfair death share ≤ 20% in round 2", "Portfolio has a 60–90 second video and a before/after table"]
    },
    c2: {
      ex: { title: "Condensed plan for \"Roots That Follow\"", html: `
<p><b>Rules:</b> each tile you leave grows a vine · nothing passes through vines · reaching the pot wins. <b>Secondary element:</b> stones slide on ice until they hit a wall.</p>
<p><b>8 levels:</b> 1 corridor (0:30) · 2 flower order (1:30) · 3 spiral (3:00) · 4 stones on ice (1:00) · 5 vines stop stones (4:00) · 6–8 combine (5:00, 7:00, 8:00). Total 30 minutes.</p>
<p><b>Dependencies:</b> 1 → 2 → 3; 1 → 4; (3 + 4) → 5 → 6 → 7 → 8.</p>
<p><b>Round 1:</b> level 5 median 11 minutes, 2/5 solved → level 4 gets a pre-grown vine on the sliding path. <b>Round 2:</b> level 5 median 4:30, 4/5 solved, 4/5 stated the trick correctly.</p>` },
      steps: [
        "Write the core rules in 3 sentences, the interaction table and the won't-build list",
        "Draw 15 levels on paper, keep 8 across the 4 beats, build the dependency chart and record solutions",
        "Make a playable build, rerun the solution sequences, block shortcuts",
        "Playtest round 1 with 5 people: per-level times, the \"what was the trick\" question",
        "Fix, playtest round 2 with 5 new people, build the portfolio page"
      ],
      fields: [["One-pager: 3-sentence rules, secondary element, won't-build", "", 5], ["8-level table, dependency chart and how you check solutions", "", 7], ["Playtest round 1: per-level times, sticking points, what you fixed", "", 5], ["Playtest round 2 compared with round 1, and portfolio page contents", "", 5]],
      check: ["Core rules fit in 3 sentences", "All 4 beats present; each level has a one-sentence main idea", "The dependency chart has no untaught idea", "Solution sequences rerun after every edit; 0 shortcuts", "Median per level within 0.5–2× target in round 2", "Portfolio has a solve-time chart for both rounds"]
    },
    c3: {
      ex: { title: "Condensed plan for \"Night Shift at the Pump Station\"", html: `
<p><b>Threat:</b> something living in the canal that follows noise; its signature is quickening dripping water. <b>Safe room:</b> the duty room with a radio and a yellow lamp.</p>
<p><b>Curve:</b> 0–2 level 1 · 2–4 level 2 · 4–5 level 3 · 5–7 level 4 · minute 7 scare 1 (level 5) · 7–8 rest in the duty room (level 2) · 8–9.5 chased (4 → 5) · 9.5 scare 2: the radio cuts out · 9.5–10 ending.</p>
<p><b>Round 1:</b> curve flat from minute 2–6, 2/5 people lost for 3 minutes, only 2/5 saw scare 1 → added a light trail, a water cue from the canal edge beforehand.</p>
<p><b>Round 2:</b> 4/5 peaks within ±1 minute, 4/5 reacted to scare 1, nobody lost over 60 seconds.</p>` },
      steps: [
        "Write the threat in 2 sentences, its rules and the won't-build list",
        "Build the minute-by-minute tension table and sound list; assemble a 10-minute listening track",
        "Make a lit grey box and the first playable in week 1",
        "Playtest round 1 with 5 people: self-drawn curves, reactions, where they got lost",
        "Fix, playtest round 2 with 5 new people, build the portfolio page"
      ],
      fields: [["One-pager: feeling, the threat in 2 sentences, won't-build", "", 5], ["Minute-by-minute tension table and sound list", "", 7], ["Playtest round 1: players' drawn curves, reactions, what you fixed", "", 5], ["Playtest round 2 compared with round 1, and portfolio page contents", "", 5]],
      check: ["A single threat with a sound signature", "The curve has at least 1 release between two peaks", "At most 2 scares, each set up beforehand", "Safe room recognised without text", "Round 2: ≥ 4/5 peaks within ±1 minute, lost over 60 seconds at most once", "Portfolio has a before/after curve overlay"]
    }
  });

  GD_EN.fieldHelp = GD_EN.fieldHelp || {};
  Object.assign(GD_EN.fieldHelp, {
    c1: [
      ["What feeling should the fight create, in one sentence? What must it have, and which 5 things do you promise not to build?", "A slow, heavy duel won by reading attacks.\nMust have: 1 arena, 3 regular enemies, a 2-phase boss.\nWon't build: levelling, equipment, multiple weapons, dialogue, a map."],
      ["For each boss attack: how is it telegraphed, how long is the warning, how long the recovery, how do you dodge? What does phase 2 test?", "Straight slam: raised high + screech, warns 0.8 s, recovery 1.2 s, dodge sideways.\nPhase 2 (50% health): double slam, tests keeping 50 stamina in reserve."],
      ["Median attempts? How many people won? Share of each death type? What did you fix, and why?", "Median 11 attempts, 2/5 won; 40% of deaths from not seeing the spin sweep.\nFix: warning 0.4 → 0.7 s, added a red marker and a screech."],
      ["How do round 2 numbers compare with round 1? What does the video open on, and which 3 decisions does the write-up cover?", "Round 2: median 5 attempts, 5/5 won, unseen attacks ≈ 11%.\n75-second video opens on the phase change; write-up: cutting equipment, warning times, the double slam."]
    ],
    c2: [
      ["What are the core rules in 3 sentences? What is the secondary element? What won't you build?", "Each tile you leave grows a vine; nothing passes vines; reaching the pot wins.\nSecondary: stones slide on ice.\nWon't build: random levels, star scores, a 3rd mechanic."],
      ["What idea does each level teach, which levels must come first, how long should it take? How do you check solutions?", "Level 5 (twist): use vines to stop stones, needs levels 3 and 4, target 4:00.\nEach level has a recorded solution sequence, rerun after every edit."],
      ["Which level missed its target the most? Why did players get stuck? Do you fix that level or an earlier one?", "Level 5 median 11 minutes, 2/5 solved; they had never seen a stone stop at a vine.\nFix level 4: place a pre-grown vine on the sliding path."],
      ["What changed in round 2 compared with round 1? Which level does the video focus on, and what chart is in the write-up?", "Level 5: median 4:30, 4/5 solved, 4/5 stated the trick.\nVideo pauses 2 seconds before the twist move; write-up has a solve-time chart for all 8 levels over both rounds."]
    ],
    c3: [
      ["What should players feel? What does the threat want, and how does it detect the player? What won't you build?", "Fear from waiting, not from gore.\nThe thing in the canal follows noise, announced by dripping water.\nWon't build: combat, a second monster, code-lock puzzles."],
      ["For each minute: what tension level, what happens, what is heard? Where is the release, where are the 2 scares?", "Minutes 5–7 level 4: the pump stops, only breathing remains.\nMinute 7 scare 1; minutes 7–8 rest in the duty room; minute 9.5 scare 2: the radio cuts out."],
      ["Where do players' drawn curves differ from the plan? Did anyone get lost? Did anyone see the scares? What did you fix?", "Flat at level 2 from minute 2–6; 2/5 lost for 3 minutes; only 2/5 saw scare 1.\nFix: a light trail, a water cue from the canal edge beforehand."],
      ["Which thresholds did round 2 meet? What shots are in the video, what images in the write-up?", "4/5 peaks within ±1 minute, 4/5 reacted, nobody lost.\n80-second video with good audio; write-up has an overlay of planned and actual curves for both rounds."]
    ]
  });

  GD_EN.references = GD_EN.references || {};
  Object.assign(GD_EN.references, {
    c1: {
      play: ["Hollow Knight (first boss: few attacks, clear wind-ups, a window to strike back)", "Dark Souls (stamina decides when you may attack)", "Hades (very fast retry after defeat)"],
      read: ["Game Feel – Steve Swink (control feel)", "Spelunky – Derek Yu (Boss Fight Books; one person carrying a small game to completion)", "Blood, Sweat, and Pixels – Jason Schreier (stories of scope and delays)"]
    },
    c2: {
      play: ["Portal (teaches portals step by step, twists from the same old rule)", "Baba Is You (one rule idea, a huge number of consequences)", "Games made with PuzzleScript on the official site (small levels, compact rules)"],
      read: ["A Game Design Vocabulary – Anna Anthropy, Naomi Clark (teaching through levels)", "Game Maker's Toolkit (videos on how levels teach players)", "PuzzleScript – official documentation"]
    },
    c3: {
      play: ["Alien: Isolation (one threat, sound as both information and risk)", "Amnesia: The Dark Descent (no combat, only hiding)", "Resident Evil (save rooms with their own music as places to rest)"],
      read: ["The AI Systems of Left 4 Dead – Michael Booth (tension and release rhythm)", "The Gamer's Brain – Celia Hodent (attention, emotion)", "Fear of the unknown: One fear to rule them all? – R. Nicholas Carleton"]
    }
  });
})();
