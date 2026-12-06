// English content: "Work like a pro" sections, batch 1 (lessons 1, 2, 3, 5, 6, 7, 8).
window.GD_EN = window.GD_EN || {};
GD_EN.craft = function (id, html) {
  const l = GD_EN.lessons && GD_EN.lessons[id];
  if (l) l.body += `<div class="craft"><div class="craft-tag">Work like a pro</div>${html}</div>`;
};

GD_EN.craft("l01", `
<h3>Workflow: from receiving a feature to hand-off</h3>
<ol>
<li><b>Read the brief and ask back.</b> Which pillar does the feature serve, for which players, by when, with whom. Write down your assumptions.</li>
<li><b>Write the mechanic statement and target emotion</b> (Workshop lesson 1): “When the player …, …, so that …”.</li>
<li><b>List questions by discipline</b> (programming, art, animation, audio, UI, QA, production). Any unanswered question is a risk.</li>
<li><b>Prototype quickly</b> the biggest question (usually control feel or how fun the loop is).</li>
<li><b>Spec version 1</b> with a parameter table and edge cases; kickoff meeting with the disciplines.</li>
<li><b>Tuning loop:</b> play the build daily, log problems, tune parameters, playtest with outsiders every 1–2 weeks.</li>
<li><b>Lock the design</b> when it meets the criteria, and update the spec to match what was actually built.</li>
<li><b>Hand off and monitor:</b> a test list for QA, notes for whoever maintains it, metrics to watch after launch.</li>
</ol>
<h3>Worked example: two weeks building a dash</h3>
<table><tr><th>Day</th><th>Designer's work</th><th>Output</th></tr>
<tr><td>1</td><td>Mechanic statement, target emotion “crisp dodging”, 18 questions by discipline</td><td>A one-page note</td></tr>
<tr><td>2–3</td><td>Prototype with a programmer: try 3 parameter sets (distance 3/4/5 tiles, duration 0.15/0.2/0.25 seconds)</td><td>Test build + feel notes</td></tr>
<tr><td>4</td><td>Spec v1: 9 rules, 8 parameters, 7 edge cases</td><td>Spec + parameter table</td></tr>
<tr><td>5</td><td>Kickoff: animation needs 3 poses, audio needs 2 sounds, UI needs a cooldown icon</td><td>Task list per discipline</td></tr>
<tr><td>6–9</td><td>Play the build daily, tune: cooldown 0.6 → 0.45 seconds because players felt “stuck”</td><td>Parameter change log</td></tr>
<tr><td>10</td><td>Playtest with 5 people: 4/5 use the dash to dodge the boss after 3 minutes</td><td>A one-page report</td></tr>
<tr><td>11–12</td><td>Fix 2 edge cases found in testing (dashing through thin walls, dashing while stunned)</td><td>Spec v2</td></tr>
<tr><td>13–14</td><td>Lock the design, write the QA test list</td><td>25-item QA checklist</td></tr></table>
<p>Notice: the designer writes very little long prose, but produces many concrete things: parameter tables, a change log, short reports, test lists.</p>
<h3>Teardown: Celeste's dash through each discipline's eyes</h3>
<ul>
<li><b>Rules:</b> dash in 8 directions; only one dash in the air, regained on touching the ground. This is the source of nearly every puzzle in the game.</li>
<li><b>Feedback:</b> the character's hair changes colour once the dash is used, so players know whether they have a dash left without looking at a HUD.</li>
<li><b>Levels:</b> many objects interact with the dash (crystals refill your air dash), so one verb generates a huge number of situations.</li>
<li><b>The craft lesson:</b> a good feature is designed at the same time in rules, feedback and level content; the designer has to think about all three from the start.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>A mechanic statement and target emotion exist before the spec</li><li>Every discipline has received and answered its questions</li><li>There's a parameter change log with reasons</li><li>Playtested with people outside the team at least once</li><li>The final spec matches what was actually built</li></ul>`);

GD_EN.craft("l02", `
<h3>Workflow: mapping and health-checking a loop</h3>
<ol>
<li><b>List the verbs</b> players perform most (press, choose, buy…).</li>
<li><b>Group them into loops</b> by duration: seconds, minutes, session, days.</li>
<li><b>Measure each loop's real duration</b> with a stopwatch while playtesting; don't guess.</li>
<li><b>Note the reward and decision</b> at the end of each loop: what players get, what they must choose.</li>
<li><b>Two tests:</b> without the meta loop, is the minutes loop still fun? Without the reward, do players still want to repeat it?</li>
<li><b>Check the links:</b> does each bigger loop give a reason to start the next smaller loop?</li>
</ol>
<h3>Worked example: a roguelite's loop health table</h3>
<table><tr><th>Loop</th><th>Measured duration</th><th>Decision</th><th>Reward</th><th>Verdict</th></tr>
<tr><td>Attack</td><td>0.4–1 seconds</td><td>Attack or dodge</td><td>Hit-stop, enemy knockback</td><td>Fine</td></tr>
<tr><td>One room</td><td>45–90 seconds</td><td>Order of killing enemies</td><td>Gold, sometimes an item</td><td>Rooms 5–8 feel the same → boring</td></tr>
<tr><td>Picking a reward</td><td>Every 2 rooms</td><td>1 of 3 upgrades</td><td>New power</td><td>The best option is too obvious → not a decision</td></tr>
<tr><td>One run</td><td>25–35 minutes</td><td>Route, build</td><td>Meta currency</td><td>Fine</td></tr>
<tr><td>Meta</td><td>Between runs</td><td>What to unlock first</td><td>New weapons, characters</td><td>Unlocks only raise stats → weak</td></tr></table>
<p><b>Conclusion:</b> fix the room loop (add room variants), fix reward picks (make the 3 options real trade-offs), change the meta from “+5% damage” to unlocking new ways to play.</p>
<h3>Teardown: the loops of Hades</h3>
<ul>
<li><b>Seconds and room loops:</b> attack, dash, abilities; after each room you choose your next reward from symbols shown on the doors, so players pick their own route.</li>
<li><b>The run loop:</b> 4 regions (Tartarus, Asphodel, Elysium, the Temple of Styx), each ending in a boss. Boons from the gods synergise with each other (the Design by genre lesson: roguelikes).</li>
<li><b>The meta loop:</b> currencies brought back after each run buy permanent upgrades, unlock weapons and renovate the house.</li>
<li><b>The story loop:</b> each death returns you home, you talk to characters, and the story advances. Death, usually a punishment, becomes a story reward.</li>
<li><b>The craft lesson:</b> tying the story loop tightly to the failure loop is a rare way of turning losing into a reason to keep playing.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Each loop's duration is measured, not guessed</li><li>Each loop ends with a meaningful decision</li><li>The minutes loop is still fun without the meta</li><li>Bigger loops give reasons to start the next smaller loop</li></ul>`);

GD_EN.craft("l03", `
<h3>Workflow: designing backwards from emotion</h3>
<ol>
<li><b>Write the target emotion</b> as a specific sentence (“controlled tension”, not just “fun”).</li>
<li><b>Describe the desired behaviour</b> players will show when they feel it.</li>
<li><b>List candidate mechanics</b> that could lead to that behaviour, each with tunable parameters.</li>
<li><b>Predict failure modes:</b> which unintended behaviours could appear (exploits, too easy, too hard).</li>
<li><b>Choose observable signals</b> in playtests to know whether the emotion arrives.</li>
<li><b>Test, measure, tune parameters;</b> change the mechanic if the signals don't appear.</li>
</ol>
<h3>Worked example: a stealth level with “controlled tension”</h3>
<table><tr><th>Layer</th><th>Design</th></tr>
<tr><td>Emotion</td><td>Tense, but players feel in control rather than panicked</td></tr>
<tr><td>Desired behaviour</td><td>Watch the patrol rhythm, wait for an opening, move in short stretches</td></tr>
<tr><td>Mechanics</td><td>Guards patrol a 24-second loop · 60°, 12 m vision cone · the detection bar fills in 1.5 seconds · 3 hiding spots along the route</td></tr>
<tr><td>Predicted failure modes</td><td>Rushing through if detection is too slow; frustration if patrols are unpredictable</td></tr>
<tr><td>Playtest signals</td><td>Players stop and watch ≥ 5 seconds before moving; first-attempt detection rate 30–50%; players say “so close”, not “that's nonsense”</td></tr></table>
<h3>Teardown: Into the Breach</h3>
<ul>
<li><b>Mechanics:</b> enemies telegraph exactly which tile they'll attack next turn; an 8×8 grid; players control 3 mechs that can push enemies around.</li>
<li><b>Behaviour:</b> because every attack is visible in advance, players don't “kill everything” but work out how to push enemies so they miss or hit each other.</li>
<li><b>Emotion:</b> it feels like solving a puzzle, clever when you find a move that saves every tile. Output randomness is almost entirely removed (the Probability lesson), so losses are your own fault.</li>
<li><b>The craft lesson:</b> changing one rule (perfect information about incoming attacks) turns turn-based tactics from guessing probabilities into puzzle-solving.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>The target emotion is written as a specific sentence</li><li>Every mechanic has tunable parameters</li><li>Failure modes are written down in advance</li><li>There are observable signals to tell whether the emotion arrives</li></ul>`);

GD_EN.craft("l05", `
<h3>Workflow: a professional playtest session</h3>
<ol>
<li><b>Prepare:</b> 1–3 research questions, a stable build, a scripted introduction, an observation sheet, players from the right target group.</li>
<li><b>Two roles:</b> a facilitator (talks to the player, never helps) and a note-taker (writes with timestamps).</li>
<li><b>The same introduction</b> for everyone, word for word.</li>
<li><b>Play and think aloud;</b> the facilitator only prompts “what are you thinking?” when the player goes quiet for long.</li>
<li><b>A short interview afterwards</b> with open questions.</li>
<li><b>Synthesis:</b> cluster similar observations, rate severity, decide what to fix first.</li>
</ol>
<h3>Worked example: the introduction, observation sheet and severity scale</h3>
<div class="callout">“Thanks for coming. We're testing the game, not you, so there's no wrong way to play. Please think out loud as you play, especially when you're confused. I won't help you while you play, because we want to know where the game isn't clear yet.”</div>
<table><tr><th>Time</th><th>Observation (behaviour)</th><th>Player's words</th><th>Research question</th></tr>
<tr><td>03:20</td><td>Walks past the cave entrance twice without going in</td><td>“That way probably isn't open yet”</td><td>Q2 (wayfinding)</td></tr>
<tr><td>07:45</td><td>Dies 3 times to the same sweep attack</td><td>“I didn't see it attack”</td><td>Q1 (reading attacks)</td></tr></table>
<table><tr><th>Level</th><th>Meaning</th><th>Example</th></tr>
<tr><td>4 – blocker</td><td>Can't proceed without help</td><td>Can't find the cave entrance</td></tr>
<tr><td>3 – major</td><td>Gets through but very frustrated or slow</td><td>Dies 3 times because the telegraph isn't visible</td></tr>
<tr><td>2 – moderate</td><td>Brief confusion, self-recovers</td><td>Mixes up the weapon-switch button</td></tr>
<tr><td>1 – minor</td><td>Aesthetic feedback</td><td>“The menu colour is a bit dark”</td></tr></table>
<p><b>Fix priority</b> = severity × number of players affected. A level-4 issue hit by 3/5 people gets fixed before a level-2 issue hit by 5/5.</p>
<h3>Teardown: Celeste started as a 4-day prototype</h3>
<ul>
<li><b>The prototype:</b> the first Celeste was a PICO-8 game made for a 2015 game jam (Maddy Thorson and Noel Berry), in about 4 days.</li>
<li><b>The question it answered:</b> is the jump – dash – climb trio on one small screen fun enough? The PICO-8 version answered “yes” before years of investment.</li>
<li><b>From prototype to game:</b> the full game (2018) kept the control core, added new mechanics chapter by chapter, a story and Assist Mode.</li>
<li><b>The craft lesson:</b> a small, tightly constrained prototype answers the most important question (control feel) cheaply and quickly.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>The same introduction for everyone</li><li>Notes with timestamps, separating behaviour from words</li><li>Severity rated before deciding what to fix</li><li>Every problem tied to a research question</li></ul>`);

GD_EN.craft("l06", `
<h3>Workflow: tearing down a game like a professional</h3>
<ol>
<li><b>Frame:</b> choose exactly one system and one question (“why does the charm system make players try many play styles?”).</li>
<li><b>A timestamped play log:</b> note each decision, each change of mind, each death.</li>
<li><b>A system map:</b> resources, rules, inputs, outputs, and the systems it connects to.</li>
<li><b>Claim:</b> one sentence explaining a cause.</li>
<li><b>Evidence:</b> from the log and the rules, not from feelings.</li>
<li><b>Counterfactual:</b> if rule X changed, how would behaviour Y change?</li>
<li><b>Write it short:</b> 1–2 pages, with the map.</li>
</ol>
<h3>Worked example: a condensed play log</h3>
<table><tr><th>Time</th><th>Event</th><th>Decision / feeling</th></tr>
<tr><td>00:42</td><td>Picked up a new charm costing 3 notches</td><td>Not enough notches; removed 2 old charms</td></tr>
<tr><td>01:05</td><td>Lost to the boss twice</td><td>Swapped to a health charm, dropped the speed charm</td></tr>
<tr><td>01:20</td><td>Beat the boss</td><td>Swapped back to the speed charm for exploring</td></tr></table>
<p><b>The claim drawn from it:</b> limited notches force players to swap charms by situation, so the system creates repeated choices instead of one choice that's then forgotten.</p>
<h3>Teardown: Hollow Knight's charm system</h3>
<ul>
<li><b>Rules:</b> each charm costs a number of notches; players start with few and unlock more over time, up to 11. You can exceed the limit (overcharm), but then take double damage.</li>
<li><b>Behaviour:</b> players swap charm sets by area and by boss, and try unusual combinations.</li>
<li><b>Psychology:</b> choices with trade-offs feed Autonomy; finding a strong set you came up with yourself feels like mastery (the IKEA effect). Overcharming is a clear risk–reward choice.</li>
<li><b>Counterfactual:</b> without a notch limit, players would equip every charm and stop choosing; with too few notches, only 1–2 sets would make sense and the system would lose depth.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Only one system, one question</li><li>A timestamped log as evidence</li><li>A system map</li><li>A counterfactual: how behaviour changes when a rule changes</li></ul>`);

GD_EN.craft("l07", `
<h3>Workflow: modelling feedback loops in a spreadsheet</h3>
<ol>
<li><b>List the resources</b> and who holds them.</li>
<li><b>Write the rules as formulas:</b> how each resource rises/falls per turn.</li>
<li><b>Simulate turn by turn</b> in a spreadsheet, with two players slightly apart at turn 0.</li>
<li><b>Measure the gap</b> between the leader and the trailer over time.</li>
<li><b>Add a balancing mechanic</b> and simulate again; compare the two curves.</li>
<li><b>Verify by playing:</b> the simulation only shows the direction; it doesn't replace playtesting.</li>
</ol>
<h3>Worked example: compound income and catch-up</h3>
<p>Each turn, a player gets <code>10 + 10% of the gold they hold</code>. A starts with 110, B with 100. The second version adds a rule: whoever has less gold gets an extra <code>25% of the gap</code>.</p>
<table><tr><th>Turn</th><th>A</th><th>B</th><th>Gap</th><th>Catch-up: A</th><th>Catch-up: B</th><th>Gap</th></tr>
<tr><td>0</td><td>110</td><td>100</td><td>10</td><td>110</td><td>100</td><td>10</td></tr>
<tr><td>2</td><td>154</td><td>142</td><td>12</td><td>154</td><td>147</td><td>7</td></tr>
<tr><td>4</td><td>207</td><td>193</td><td>15</td><td>207</td><td>202</td><td>5</td></tr>
<tr><td>6</td><td>272</td><td>254</td><td>18</td><td>272</td><td>268</td><td>4</td></tr>
<tr><td>8</td><td>350</td><td>329</td><td>21</td><td>350</td><td>347</td><td>3</td></tr>
<tr><td>10</td><td>445</td><td>419</td><td>26</td><td>445</td><td>443</td><td>2</td></tr></table>
<p><b>Reading the result:</b> without catch-up, the gap grows 2.6× in 10 turns (a positive loop). With catch-up, the gap nearly vanishes: this negative loop is too strong, and skill barely matters. A sensible level sits in between, for example 5–10% catch-up, and only once the gap passes a threshold.</p>
<h3>Teardown: Monopoly and Catan</h3>
<ul>
<li><b>Monopoly:</b> more property → more rent → more houses → even more rent. A strong positive loop with almost no negative loop, so players who fall behind early wait a long time for the game to end. It's the textbook “snowball”.</li>
<li><b>Catan:</b> also has a positive loop (more settlements → more resources → more settlements), but with negative loops: the robber placed by players (often targeting the leader), discarding when holding too many cards on a 7, and trading (nobody wants to trade with the player about to win).</li>
<li><b>The craft lesson:</b> the best negative loops are often controlled <b>by the players themselves</b> (placing the robber, refusing trades), so they feel fairer than automatic rule-based catch-up.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>The rules can be written as formulas</li><li>Simulated at least 10 turns with two players slightly apart</li><li>The gap is measured over time, not just at the end</li><li>Negative loops have a threshold or condition, not unconditional catch-up</li></ul>`);

GD_EN.craft("l08", `
<h3>Workflow: building a measured difficulty curve</h3>
<ol>
<li><b>Skill ladder:</b> list skills in teaching order.</li>
<li><b>Challenge parameters</b> for each skill (trap speed, jump distance, telegraph time).</li>
<li><b>Arrange segments</b> in introduce – practise – combine – test order, with rests in between.</li>
<li><b>Set targets</b> for first-attempt clear rates by segment type.</li>
<li><b>Log deaths</b> per room during playtests.</li>
<li><b>Compare with the targets and tune</b> the most-off segment first.</li>
</ol>
<h3>Worked example: a chapter teaching “dashing past traps”</h3>
<table><tr><th>Room</th><th>Type</th><th>Parameters</th><th>First-try target</th><th>Measured</th><th>Action</th></tr>
<tr><td>1</td><td>Introduce</td><td>1 trap, 2-second cycle, no damage</td><td>≥ 95%</td><td>100%</td><td>Keep</td></tr>
<tr><td>2</td><td>Practise</td><td>3 traps, 1.5-second cycle</td><td>70–90%</td><td>85%</td><td>Keep</td></tr>
<tr><td>3</td><td>Rest</td><td>No traps, a reward</td><td>100%</td><td>100%</td><td>Keep</td></tr>
<tr><td>4</td><td>Combine</td><td>Dash + jump a 3-tile pit</td><td>50–70%</td><td>20%</td><td>Too hard: pit 3 → 2.5 tiles</td></tr>
<tr><td>5</td><td>Test</td><td>A corridor of 6 traps, 1-second cycle</td><td>30–50%</td><td>45%</td><td>Keep</td></tr></table>
<p class="muted small">These targets are illustrative; each studio and genre sets its own. What matters is having targets before you measure.</p>
<h3>Teardown: the four-beat structure of Super Mario 3D Land</h3>
<ul>
<li><b>Source:</b> in a 2012 interview about Super Mario 3D Land, Koichi Hayashida (Nintendo) described how the team designed levels around the four-beat kishōtenketsu structure: introduce a mechanic, develop it, add a twist, then conclude.</li>
<li><b>In practice:</b> each level revolves around a new mechanic; players meet it safely, then it gets harder, then it appears in a surprising situation, and the level ends before the mechanic gets stale.</li>
<li><b>The craft lesson:</b> difficulty isn't just bigger numbers; a twist (using the mechanic in a new way) creates challenge without making players feel punished.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Clear-rate targets exist before playtesting</li><li>Deaths are logged per room</li><li>Every hard segment is followed by a rest</li><li>Tune the segment furthest from its target first</li></ul>`);
