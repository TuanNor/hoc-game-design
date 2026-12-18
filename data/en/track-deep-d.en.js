// English: deep dives for track lessons: Content, Technical, Lead (pairs with data/track-deep-d.js).
(function (D) {

D("ct1", `
<h3>How a senior builds templates differently from a junior</h3>
<p>Juniors usually start by inventing lots of items and then look for what they have in common. Seniors do the opposite: they write a <b>template spec</b> first, agree on it with the team, and only then let others “pour” content into it. A usable template spec has five parts:</p>
<ol>
<li><b>The axes and the values on each axis</b>, each value with one sentence on “how it changes play”.</li>
<li><b>A power budget</b>: how many points each rarity gets and how many points each trait “costs”. That way two people making two different items still end up with equivalent power.</li>
<li><b>Forbidden combinations</b>: cells that must not exist because they break the game or make no sense (for example, “ice slow” on a rapid-fire weapon would permanently lock down every boss).</li>
<li><b>Naming and description rules</b>: the name structure, maximum description length, and keywords that must be used consistently (“slow”, not sometimes “decelerate” and sometimes “freeze”).</li>
<li><b>Reference examples</b>: 3–5 sample items, each taken through every step, for newcomers to imitate.</li>
</ol>
<p>The biggest trade-off is <b>how strict the template is</b>. Too strict and the content is uniform: quick to make but bland. Too loose and every item becomes its own balancing problem. A common approach: 80% of content follows the template exactly, 20% (usually legendaries) “breaks” it in a controlled way, but must still declare where it breaks it.</p>

<h3>Worked example: a power budget for weapons</h3>
<p>The weapon template of an action RPG gives each rarity a fixed number of points; each point not spent on traits becomes +2% damage.</p>
<table>
<tr><th>Rarity</th><th>Points</th><th>Traits (cost)</th><th>Points left</th><th>Bonus damage</th></tr>
<tr><td>Common</td><td>10</td><td>None</td><td>10</td><td>+20%</td></tr>
<tr><td>Rare</td><td>20</td><td>Fire burn (6)</td><td>14</td><td>+28%</td></tr>
<tr><td>Rare</td><td>20</td><td>Ice slow (8)</td><td>12</td><td>+24%</td></tr>
<tr><td>Epic</td><td>30</td><td>Ice (8) + life steal (10)</td><td>12</td><td>+24%</td></tr>
<tr><td>Legendary</td><td>40</td><td>Unique trait (25) + fire (6)</td><td>9</td><td>+18%</td></tr>
</table>
<p>One thing jumps out of the table: the rarer the item, the more of its power goes into traits rather than raw numbers. That is deliberate: rare items differ in <b>how you play</b>, not just in size. Ice costs more than fire because control is stronger than damage over time, so if playtests show ice is still too strong, we change <b>one number</b> (the cost of ice) and every ice item rebalances itself.</p>
<p>Coverage check: 6 weapon types × 4 elements = 24 cells. The update has 36 items: first one item per cell (24), then the remaining 12 go into the cells that suit the archetypes we want to push. Any cell with 4 or more items is a sign of duplication to review.</p>

<h3>How a senior reviews a junior's template</h3>
<ul>
<li>Pick any two values on the same axis and ask: “Does the player change how they fight when switching from one to the other?” If not, merge them.</li>
<li>Work out the budget for 3 random items. If the junior had to “cheat” to make an item interesting, the costs in the table are wrong.</li>
<li>Read 10 generated names out loud in a row. Auto-combined names often produce silly or redundant phrases.</li>
<li>Ask about forbidden combinations: juniors usually haven't thought about them.</li>
</ul>

<div class="case"><b>Case study: Diablo II and Borderlands</b><p>Diablo II creates thousands of “magic” and “rare” items by combining a base name with a <b>prefix</b> and a <b>suffix</b>; each prefix and suffix is tied to a group of stats within a range, with item-level requirements so that strong affixes only appear later in the game. Players can read a name and guess what it adds: exactly the “name reveals function” principle. Borderlands goes one step further: the <b>manufacturer</b> axis changes how a gun is used. In Borderlands 2, for example, Tediore guns are thrown like grenades when you reload. One axis like that is worth more than ten axes that only add percentages.</p></div>

<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Balancing individual items instead of balancing costs.</b> Hand-tuning each item makes the cost table meaningless; by the next update nobody knows what “standard” is.</li>
<li><b>Adding a new axis to fight boredom.</b> Each axis multiplies the number of combinations, and with it the testing load and player confusion. It is usually better to make the values on existing axes more distinct.</li>
<li><b>Unversioned templates.</b> Change the cost of ice without noting the date, and three months later you have two groups of items following two different rules.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Every value on every axis has a “changes play” sentence.</li>
<li>There is a budget table, a cost for each trait, and a version note.</li>
<li>There is a list of forbidden combinations.</li>
<li>The coverage matrix has no unintended gaps and no overcrowded cells.</li>
<li>There are 3–5 reference examples taken through the whole process.</li>
</ul>`,
{ q: "Using the budget table in this lesson: rare items have 20 points, ice slow costs 8 points, and each remaining point is +2% damage. What is the maximum bonus damage for a rare bow with ice?", o: ["+16%, because 8 points times 2%", "+40%, because ice costs no points", "+24%, as 12 points remain", "+20%, because 10 points times 2%"], e: "20 − 8 = 12 points left, 12 × 2% = +24%. Trait costs are subtracted first; only the remainder turns into damage." });

D("ct2", `
<h3>Seniors start from a “set skeleton”, not from cards</h3>
<p>At studios that make card games, a set is laid out as a <b>skeleton</b> before any card exists: a table of empty “slots”, each with a rarity, cost, role (attack, defence, draw, control) and the archetype it serves. Designers may only fill cards into slots. Thanks to the skeleton the whole set is balanced in cost and role from the start; when a card is cut, you know exactly what role its replacement must fill.</p>
<p>The question a senior asks is not “is this card good?” but “<b>how often will players see this card?</b>” For pack-opening games (10-card packs), they use the idea of <b>as-fan</b>: the average number of cards from a given group that appear in one pack. For games that reward cards after fights (roguelike deckbuilders), the equivalent question is: in one run, how many cards of this archetype will the player be shown?</p>

<h3>Worked example: as-fan for a 120-card set</h3>
<p>The set has 60 commons, 40 uncommons and 20 rares. A 10-card pack contains 7 commons, 2 uncommons and 1 rare.</p>
<table>
<tr><th>Rarity</th><th>“Swarm” cards / total</th><th>Slots in pack</th><th>As-fan</th></tr>
<tr><td>Common</td><td>12 / 60</td><td>7</td><td>7 × 12/60 = 1.4</td></tr>
<tr><td>Uncommon</td><td>8 / 40</td><td>2</td><td>2 × 8/40 = 0.4</td></tr>
<tr><td>Rare</td><td>4 / 20</td><td>1</td><td>1 × 4/20 = 0.2</td></tr>
<tr><td><b>Total</b></td><td>24 / 120</td><td>10</td><td><b>2.0 cards per pack</b></td></tr>
</table>
<p>If the goal is for players to open 3 packs and build a decent Swarm deck (about 8 cards needed), 3 packs give only about 6: not enough. Two fixes: add more Swarm cards at common (the cheapest fix, since common has the most slots), or add glue cards so other archetypes' cards also work in Swarm. A senior chooses based on whether this archetype is the “front door” for new players.</p>
<h3>A cost curve for every archetype</h3>
<p>Not only the whole set needs a cost curve: <b>each archetype</b> does too. An archetype with 10 cards, 7 of them costing 4 or more, can never be played in the early turns. Draw an archetype × cost table and look at each row.</p>

<div class="case"><b>Case study: Magic: The Gathering's “New World Order”; Slay the Spire and data</b><p>Mark Rosewater, Magic's head designer, has written about the “New World Order” principle: lower the complexity at common, because commons are the cards players see most and new players see first. Complexity is pushed up to rares, where fewer appear at once. On the roguelike deckbuilder side, the Mega Crit team gave a GDC talk on using data to balance Slay the Spire: tracking which cards are picked often, which are skipped, and how that relates to win rates. The shared lesson: balancing a set means looking at <b>how often a card is seen</b> and <b>how often it is chosen</b>, not just its power on paper.</p></div>

<h3>How a senior reviews a junior's set</h3>
<ul>
<li>Count the commons with more than 2 lines of rules text. Too many is a sign the set is hard for newcomers.</li>
<li>For each archetype, calculate the as-fan (or how often it shows up in a run) and compare it with the target.</li>
<li>Look for “auto-pick” cards: cards good in every deck, which erase archetype identity.</li>
<li>Check the key cards: if the archetype still works without its key card, good; if not, it depends too much on luck.</li>
</ul>

<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Balancing rares by making them weak.</b> Weak rares are disappointing to open. Rares should be different, not necessarily stronger, but never so weak they are useless.</li>
<li><b>Designing for the best player on the team.</b> The design team plays the set hundreds of times; real players don't.</li>
<li><b>Forgetting the impact on older sets.</b> A new card that pairs perfectly with a card from a previous set can create a game-breaking combo.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>A set skeleton exists before cards are filled in.</li>
<li>Each archetype's as-fan (or frequency) meets its target.</li>
<li>Each archetype has a sensible cost curve of its own.</li>
<li>Commons are simple; complexity lives at rare.</li>
<li>No auto-picks; combinations with older content have been tested.</li>
</ul>`,
{ q: "A 10-card pack has 7 commons, 2 uncommons and 1 rare. An archetype has 12/60 commons, 8/40 uncommons and 4/20 rares. On average, how many cards of this archetype are in each pack?", o: ["About 2.0 cards per pack", "About 2.4 cards, because 24/10", "About 1.4 cards, counting only commons", "About 0.6 cards, because 12/20"], e: "7 × 12/60 = 1.4; 2 × 8/40 = 0.4; 1 × 4/20 = 0.2. Together that is 2.0 cards per pack." });

D("ct3", `
<h3>Seniors see the pipeline as an assembly line with a bottleneck</h3>
<p>A content pipeline runs only as fast as its <b>slowest step</b>, called the <b>bottleneck</b>. Juniors usually optimise their own part (designing faster) while content sits in a queue waiting for art or translation. Before mass production, a senior does three things:</p>
<ol>
<li><b>Measure the speed of every step</b>, including other departments' steps (art, audio, translation, QA).</li>
<li><b>Find the bottleneck</b> and design content to ease the load on it (for example, reusing shapes with new colours).</li>
<li><b>Define states and done criteria</b> for each step, so anyone looking at the board knows where each item is.</li>
</ol>
<p>Common states: Proposed → In design → Has data → Passed automated checks → Playtested → Approved → Handed off → Locked. Each state has clear criteria; for example, “Approved” means the lead has played it and signed the reviewer column, not “looks fine to me”.</p>
<p>Seniors also set <b>lock dates</b>: content lock (after which only bugs are fixed) and text lock (after which wording does not change, so translators can work). Changing text after text lock means paying for translation again and re-testing every language.</p>

<h3>Worked example: 100 items for an update</h3>
<table>
<tr><th>Step</th><th>Who</th><th>Speed</th><th>Days for 100 items</th></tr>
<tr><td>Design + data entry</td><td>2 designers</td><td>2 × 8 items/day = 16</td><td>100/16 ≈ 6.3</td></tr>
<tr><td>Icons</td><td>1 artist</td><td>6 icons/day</td><td>100/6 ≈ 16.7</td></tr>
<tr><td>Playtest + approval</td><td>1 lead</td><td>25 items/day</td><td>4</td></tr>
<tr><td>Translation</td><td>Partner</td><td>40 items/day</td><td>2.5</td></tr>
</table>
<p>The bottleneck is icons: about 16.7 days, even though design finishes after just over 6 days. The design fix: split the 100 items into 40 base icon shapes and 60 recolour variants by element. The artist draws 40 base icons in 40/6 ≈ 6.7 days; recolouring is much faster, 20 icons/day, so the 60 variants take 3 days. Total about 9.7 days instead of 16.7. Trade-off: players will see many items with similar shapes, so this is used only for commons and rares; legendaries still get their own icons.</p>
<p>Don't forget the <b>rework rate</b>: if 20% of items are usually sent back at approval, the plan must account for 120 item passes through design, not 100.</p>
<h3>Extra automated checks a senior writes</h3>
<pre>for each item in table:
  if id is duplicated                         → ERROR
  if damage outside range[rarity]             → ERROR
  if icon_id not found in art_folder          → WARNING (art not done)
  if description has unknown keyword (not in keyword_dictionary) → WARNING
  if status = "Locked" and data changed after lock_date → ERROR</pre>
<p>The last rule is often forgotten: it catches the “quick little fixes” after lock, which are the biggest source of bugs late in a project.</p>

<div class="case"><b>Case study: Bethesda's “Radiant” quests</b><p>In Skyrim, the Radiant system generates quests from templates: it picks a location, a target and a quest giver from lists that fit the current state of the world. This gives a nearly unlimited number of quests at low production cost. But many players found these quests repetitive and flat compared with hand-written ones. The lesson for mass production: systems solve the quantity problem, but perceived quality still needs some hand-made content mixed in.</p></div>

<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Scheduling at the designer's speed.</b> The schedule must follow the bottleneck, which is usually in another department.</li>
<li><b>Data in spreadsheets with no history.</b> Nobody knows who changed what, or when. Put data in version control, or at least turn on change history.</li>
<li><b>Approving everything at the end.</b> Reviewing 100 items at once tires the reviewer and lets bugs slip. Review in small batches of 10–20.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Every step's speed is measured and the bottleneck identified.</li>
<li>Each state has done criteria and an owner.</li>
<li>There is a content lock date and a text lock date.</li>
<li>The plan accounts for the rework rate.</li>
<li>Automated checks also catch changes after lock.</li>
</ul>`,
{ q: "A designer makes 12 items/day, an artist makes 6 icons/day, QA checks 20 items/day, and the steps run in parallel. Roughly how many days, at minimum, do 120 items take?", o: ["10 days, at the designer's speed", "6 days, at the speed of QA", "36 days, adding all three steps up", "20 days, at art's speed"], e: "An assembly line runs at the speed of its slowest step: 120 / 6 = 20 days for icons. The other steps are faster, so they wait for art." });

D("td1", `
<h3>From “it works” to “it doesn't break”</h3>
<p>A junior's script usually works the first time it is tried. A senior's script keeps working when the player does something nobody expected: dies inside the trigger area, saves and reloads while a door is opening, two players walk in at once, or an enemy pushes a crate onto a switch. The difference comes down to four habits:</p>
<ol>
<li><b>Use a state machine</b> instead of several true/false variables. An object is always in exactly one state, with a clear list of transitions.</li>
<li><b>Listen for events instead of checking every frame.</b> Checks in <code>Update</code> (Unity) or <code>Event Tick</code> (Unreal) run dozens of times per second; with hundreds of objects they cost performance and are hard to debug.</li>
<li><b>Separate data from logic</b>: times, damage and distances live in data assets (ScriptableObject, Data Asset) so they can be tuned without editing scripts.</li>
<li><b>Know the boundary with programmers</b>: designers assemble level behaviour; core systems (saving, networking, physics) are written by programmers and exposed for designers to use.</li>
</ol>

<h3>Worked example: a bridge switch, junior version and senior version</h3>
<p>The junior version uses three variables: <code>isOpen</code>, <code>isOpening</code>, <code>isLocked</code>. Three true/false variables give 2 × 2 × 2 = 8 combinations, but only 4 make sense (Locked, Closed, Opening, Open). The other 4, such as “opening while locked”, are where bugs hide. The senior version:</p>
<pre>state: LOCKED | CLOSED | OPENING | OPEN
hold_time = 2.0   (tuned in data)

when a heavy object enters the switch:
  objects_on += 1
  if state = CLOSED: start timer

when a heavy object leaves the switch:
  objects_on -= 1
  if objects_on = 0: cancel timer

when timer reaches hold_time:
  state = OPENING; play bridge animation
when animation finishes:
  state = OPEN; write to save data

when loading a game:
  if save data says OPEN: place bridge in open position, skip animation</pre>
<p>Note three details: it counts <b>objects</b> instead of using true/false (two objects enter, one leaves, and something is still pressing it); it writes the state to save data; and on load it sets the final state directly instead of replaying the animation.</p>
<h3>How a senior reviews a junior's script</h3>
<table>
<tr><th>Question</th><th>Bugs often found</th></tr>
<tr><td>What if the player dies or disappears inside the area?</td><td>The “leave area” event never arrives; the switch gets stuck</td></tr>
<tr><td>What if they save and reload midway?</td><td>The door closes again and the key is gone: the player is stuck forever</td></tr>
<tr><td>What if two things trigger it at once?</td><td>The animation plays twice, sounds overlap</td></tr>
<tr><td>Who else besides the player can enter the area?</td><td>Enemies, projectiles, physics objects trigger it by accident</td></tr>
<tr><td>Are there numbers written straight into the code?</td><td>Magic numbers designers can't tune</td></tr>
</table>

<div class="case"><b>Case study: ScriptableObject in Unity and Blueprint in Unreal</b><p>At Unite Austin 2017, Ryan Hipple gave a talk on using ScriptableObjects to structure game architecture: variables and events are stored as data assets, so designers can assemble and tune them in the editor without asking a programmer. On the Unreal side, the common approach that Epic describes in its documentation is that programmers write the core in C++ and expose nodes to Blueprint, while designers use Blueprint to assemble gameplay. Two different engines, one idea: designers work with ready-made “building blocks” instead of rewriting systems.</p></div>

<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>“Spaghetti” Blueprints.</b> A graph with hundreds of nodes and tangled wires. Split it into small named functions, just like code.</li>
<li><b>Logic scattered across the level.</b> Every door has a slightly different copy of the script; fixing one bug means fixing it in 40 places. Make one shared prefab or Blueprint that differs only in data.</li>
<li><b>No debugging tools.</b> If you can't draw the state on screen, when QA reports “the door won't open” nobody knows which state it is in.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Every interactive object has a clear state machine.</li>
<li>No per-frame checks where an event could be used.</li>
<li>Tested: dying inside the area, saving/loading midway, two objects at once, enemies triggering it.</li>
<li>Parameters live in data, not in code.</li>
<li>There is a way to display the state for debugging.</li>
</ul>`,
{ q: "A junior's door script uses three true/false variables: opening, opened, locked. What is the most sensible fix a senior would suggest?", o: ["Add a fourth variable to catch the remaining bugs", "Merge them into one state with four values", "Re-check all three variables on every frame", "Keep it as is and just add comments for clarity"], e: "Three true/false variables give 8 combinations, only 4 of which make sense. A state machine (Locked, Closed, Opening, Open) removes the meaningless combinations entirely." });

D("td2", `
<h3>Seniors set success criteria before building</h3>
<p>Juniors ask “is this prototype fun?” after it's built. Seniors write down a <b>hypothesis</b> and <b>measurable success criteria</b> before opening the engine, and commit to not moving them. The reason is the <b>sunk cost</b> effect: after 48 hours of work, everyone wants to believe what they made is good. Criteria written in advance protect you from that.</p>
<p>A one-page prototype brief contains:</p>
<ul>
<li><b>Hypothesis:</b> “Players will feel … when …”.</li>
<li><b>Prototype type:</b> paper (rules, economy), greybox (space and movement), feel (game feel), technical (can it be done at all).</li>
<li><b>Success criteria and stop criteria.</b></li>
<li><b>Timebox:</b> when time is up, you stop, even mid-task.</li>
<li><b>How to measure:</b> what to observe, what to ask, what to record.</li>
</ul>
<p>The key trade-off: the more a prototype resembles the real game, the more trustworthy the result, but the more it costs and the harder it is to throw away. A senior picks the lowest <b>fidelity</b> that can answer the question. A game-feel question needs the right speed and feedback but no art; an economy question may need only a spreadsheet and dice.</p>

<h3>Worked example: two weeks, three prototypes</h3>
<table>
<tr><th>Prototype</th><th>Hypothesis</th><th>Success criterion</th><th>Result</th><th>Decision</th></tr>
<tr><td>A. Drag-and-release bomb throw (2 days)</td><td>Throwing along an arc feels satisfying</td><td>≥ 4/6 people replay on their own when allowed to stop</td><td>5/6 replayed</td><td>Continue</td></tr>
<tr><td>B. Sticky bombs (2 days)</td><td>Sticking to walls adds tactical choices</td><td>≥ 3/6 people use wall-sticking on purpose</td><td>1/6 people</td><td>Stop</td></tr>
<tr><td>C. Combining bombs (3 days)</td><td>Combining two bombs into a new effect makes players experiment</td><td>Average ≥ 3 combinations tried per person</td><td>2.2 combinations</td><td>Change: show combination hints, retest for 1 day</td></tr>
</table>
<p>Cost: 7 days of one person's work across two weeks. Had B gone straight into production without a prototype, sticky bombs would have needed about 3 weeks of art, animation and programming. Two days of prototyping saved about 3 weeks of building something players don't use.</p>
<p>Note how A was measured: not by asking “is it fun?”, because testers usually politely say “yes”. Measure <b>behaviour</b>: say “you can stop any time”, then watch whether they keep playing.</p>

<div class="case"><b>Case study: the Experimental Gameplay Project and World of Goo</b><p>In 2005, a group of Carnegie Mellon University students started the Experimental Gameplay Project with a rule: each person makes a game in 7 days, alone, around a theme. They made many small prototypes, most of them abandoned. One of them was Tower of Goo, which later grew into 2D Boy's World of Goo. The main idea: making many cheap prototypes and accepting that most will be thrown away gives a much higher chance of finding a truly good idea than pouring everything into polishing a single one.</p></div>

<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Moving the criteria after seeing the results.</b> “2/6 is still a good sign” is sunk cost talking.</li>
<li><b>A prototype that answers the wrong question.</b> Pretty and smooth, but it doesn't answer the riskiest question. The riskiest question should be tackled first.</li>
<li><b>Only teammates playtest it.</b> Teammates already know the rules and want the idea to succeed.</li>
<li><b>A prototype quietly becomes the product.</b> Temporary code gets features piled on until nobody dares touch it. Label the folder clearly: “prototype, not for production”.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Hypothesis, success criteria and stop criteria written in advance.</li>
<li>The lowest fidelity that can answer the question.</li>
<li>A timebox, and it is respected.</li>
<li>Behaviour is measured, not just opinions; people outside the team test it.</li>
<li>A clear conclusion, one of three: continue, change, stop.</li>
</ul>`,
{ q: "The pre-written criterion: at least 4/6 people replay on their own. The result is only 2/6, but the whole team still loves the idea. What should a senior do?", o: ["Lower the criterion to 2/6 since the team likes it", "Put it into production and tune it gradually later", "Keep the criterion: stop, or change and retest", "Add nicer art so players will like it more"], e: "Criteria are written in advance to guard against sunk cost. If it fails, stop, or change the design and retest within a new timebox; don't move the criterion." });

D("td3", `
<h3>Seniors value tools more completely</h3>
<p>The “time saved × number of uses” formula in the main lesson is the starting point. Seniors add four things juniors tend to forget:</p>
<ol>
<li><b>Maintenance cost:</b> engine updates, data format changes, users asking for more features. Usually a few hours a month.</li>
<li><b>Bugs prevented:</b> every data bug that slips through to QA or to players costs hours to track down and fix. Validation tools get most of their value here.</li>
<li><b>Iteration speed:</b> the time from changing a number to seeing the result in game. Going from 5 minutes to 10 seconds doesn't just save time; it makes designers willing to try more.</li>
<li><b>Actual adoption:</b> a tool that's hard to use gets abandoned, and its value drops to zero.</li>
</ol>
<p>Seniors also decide <b>build or buy</b>: a plugin from the asset store, a built-in engine feature, or a spreadsheet with formulas. The cheapest option that meets the need usually wins.</p>

<h3>Worked example: break-even for a level validation tool</h3>
<p>The tool scans levels for unreachable chests, enemy spawn points inside walls, and missing save points.</p>
<table>
<tr><th>Item</th><th>Calculation</th><th>Hours</th></tr>
<tr><td>Building the tool</td><td>5 days × 8 hours</td><td>40 hours (one-off)</td></tr>
<tr><td>Maintenance</td><td>2 hours/month ≈ 0.5 hours/week</td><td>−0.5 hours/week</td></tr>
<tr><td>Manual checking removed</td><td>4 designers × 5 times/week × 12 minutes = 240 minutes</td><td>+4 hours/week</td></tr>
<tr><td>Bugs prevented</td><td>3 bugs/week × 1.5 hours to track and fix</td><td>+4.5 hours/week</td></tr>
<tr><td><b>Net gain</b></td><td>4 + 4.5 − 0.5</td><td><b>8 hours/week</b></td></tr>
</table>
<p>Break-even after 40 / 8 = 5 weeks. Counting only manual checking time (4 − 0.5 = 3.5 hours/week), break-even would take about 11.4 weeks: still worth it, but much slower. Most of the value comes from prevented bugs. With 40 weeks of the project left, the net gain is about 40 × 8 − 40 = 280 hours.</p>
<p>The reverse question matters too: if the project has only 4 weeks left, this tool won't break even in time. Then build a smaller version (only check save points) or check by hand with a checklist.</p>
<h3>Design tools the way you design games</h3>
<ul>
<li><b>Safe defaults:</b> never overwrite data on error; support undo.</li>
<li><b>Error messages that say how to fix it:</b> “Chest R12 in level 3 has no path; the nearest ledge is 4 m high” beats “Path error”.</li>
<li><b>Clicking an error jumps to that object in the editor.</b></li>
<li><b>Watch a first-time user</b>, like a playtest: don't explain, just note where they hesitate.</li>
</ul>

<div class="case"><b>Case study: Bethesda's Creation Kit and Valve's Hammer</b><p>Bethesda released the Creation Kit, the same kind of toolset the team used to make Skyrim, so players could make mods. Valve also let the community use Hammer, the level editor for Source games. The community has produced enormous amounts of content with these very tools. It shows that a good enough internal tool doesn't just help the team work faster: it decides who can make content, and how much.</p></div>

<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Building tools because building tools is fun.</b> Without measuring current time, you can't know whether the tool is worth it.</li>
<li><b>Tools only their author can use.</b> When that person leaves, the tool dies. Write a short guide and make sure at least one other person can maintain it.</li>
<li><b>Ignoring iteration speed.</b> Many teams optimise every small action but still have to restart the game every time a number changes.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Current time and bug counts have been measured.</li>
<li>Break-even includes maintenance and prevented bugs.</li>
<li>Cheaper options (plugin, spreadsheet, built-in feature) were considered.</li>
<li>No data loss; errors explain how to fix them.</li>
<li>At least one first-time user has been observed.</li>
</ul>`,
{ q: "A tool takes 30 hours to build, needs 1 hour of maintenance per week, and saves 4 hours per week. After roughly how many weeks does it break even?", o: ["10 weeks, since 30 / (4 − 1)", "7.5 weeks, taking just 30 / 4", "6 weeks, taking 30 / (4 + 1)", "Never, because it needs maintenance"], e: "The net gain per week is 4 − 1 = 3 hours. 30 / 3 = 10 weeks. Maintenance must be subtracted from the gain, neither ignored nor added." });

D("ld1", `
<h3>Where vision drift comes from</h3>
<p>Few games abandon their vision in one big decision. Vision usually drifts through hundreds of small decisions, each of them reasonable: a feature that “sounds cool”, a publisher request, a competitor that just shipped a new system, or a part that took three months so it feels “too costly to drop”. The job of the vision holder (creative director, lead designer) is to turn the vision into a <b>decision filter</b> the whole team can use on its own, not to stand guard alone.</p>
<p>Seniors do that with three tools:</p>
<ul>
<li><b>Vision in images and feel</b>, not just words: a reference board, a “target experience” video, and as early as possible a playable vertical slice that sets the standard.</li>
<li><b>Scoring features against pillars</b>: every proposal must say which pillar it serves, how much, and what it costs.</li>
<li><b>A decision log</b>: record the decision, the reason, and the condition for revisiting it.</li>
</ul>

<h3>Worked example: scoring features with 6 weeks left</h3>
<p>Three weighted pillars: “Heavy-hitting combat” (×3), “Uncovering mysteries” (×2), “Tight 10 hours” (×1). Each feature is scored 0–3 for each pillar.</p>
<table>
<tr><th>Feature</th><th>Combat</th><th>Mystery</th><th>Tight</th><th>Score</th><th>Weeks</th><th>Score/week</th></tr>
<tr><td>Mystery journal</td><td>0</td><td>3</td><td>2</td><td>0 + 6 + 2 = 8</td><td>2</td><td>4.0</td></tr>
<tr><td>Third boss phase</td><td>3</td><td>0</td><td>1</td><td>9 + 0 + 1 = 10</td><td>4</td><td>2.5</td></tr>
<tr><td>Crafting</td><td>1</td><td>1</td><td>0</td><td>3 + 2 + 0 = 5</td><td>5</td><td>1.0</td></tr>
<tr><td>Fishing</td><td>0</td><td>1</td><td>0</td><td>0 + 2 + 0 = 2</td><td>3</td><td>≈ 0.67</td></tr>
</table>
<p>With 6 weeks, pick the mystery journal and the third phase (2 + 4 = 6 weeks, 18 points). Crafting and fishing go on the “not doing” list, with reasons written down. This table <b>does not replace the decision maker</b>: it moves the debate from “I like it” to “which pillar does this feature serve”. If whoever proposed fishing can show it adds more to exploration than a score of 1, we re-score it openly.</p>
<h3>A sample decision log entry</h3>
<pre>ID: DEC-014   Date: week 22   Decided by: Lead design
Context: 6 weeks to alpha, 4 proposed features, room for 2
Options: (1) journal + boss; (2) crafting + fishing; (3) boss only
Decision: (1)
Reason: highest pillar score within budget; keeps "tight 10 hours"
Revisit when: playtests show players ignore the journal (&lt; 30% open it)</pre>
<p>The “revisit when” line is what a senior adds: decisions aren't permanent, but they can only be reopened with new evidence, not because someone repeats an old argument.</p>

<div class="case"><b>Case study: Pixar's “Braintrust”</b><p>In Creativity, Inc., Ed Catmull describes the Braintrust: a group of experienced people who watch a film in progress and give the director candid feedback. The key point is that the Braintrust <b>has no authority to give orders</b>; the director listens and then decides. This preserves one person's vision while keeping that person from fooling themselves. In games, regular build reviews can follow the same spirit: give feedback on problems, don't impose solutions, and let the vision holder own the decision.</p></div>

<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>The vision lives only in the lead's head.</b> The team has to ask the lead about everything, and the lead becomes the bottleneck. The vision must be written, drawn, recorded.</li>
<li><b>Not daring to cut your own favourites.</b> Leads often find it hardest to cut their own features. Apply the scoring table to your own ideas too.</li>
<li><b>Changing the vision without announcing it.</b> The vision can change for good reasons, but say so clearly, update the documents, and tell the team what is dropped as a result.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>The vision exists as images, video or a playable reference build.</li>
<li>Every new feature is scored against pillars and cost.</li>
<li>There is a “not doing” list with reasons.</li>
<li>The decision log has a “revisit when” line.</li>
<li>Reviews give feedback on problems; the vision holder decides.</li>
</ul>`,
{ q: "4 weeks left. Feature A: 8 pillar points, 2 weeks. B: 10 points, 4 weeks. C: 5 points, 2 weeks. Using the scoring method in this lesson, what should you pick?", o: ["Only B, since it scores highest alone", "A and B, since both score high", "Only A, to leave spare buffer time", "A and C, 13 points in total"], e: "A + C fits exactly 4 weeks and scores 13, more than B's 10. A + B needs 6 weeks, over budget. Look at points per week, not just each feature's score." });

D("ld2", `
<h3>From doing great work to helping others do great work</h3>
<p>The biggest mistake of new leads is to keep working like a strong designer: fixing other people's specs themselves, taking the hardest parts for themselves, and reviewing with “let me just do it, it's faster”. The result: the team doesn't grow and the lead is overloaded. A senior lead measures success with a different question: <b>if I took two weeks off, would the team keep running?</b></p>
<p>Three tools a senior uses regularly:</p>
<ul>
<li><b>Delegate by readiness</b>: Hersey and Blanchard's situational leadership model splits leadership into four styles, from step-by-step directing to full delegation, depending on how skilled and confident the person is <b>with that specific task</b>. A senior designer who is great at combat can still be a “newcomer” to economy systems.</li>
<li><b>Feedback using SBI</b> (Situation – Behavior – Impact), a model popularised by the Center for Creative Leadership: say when it happened, what they specifically did, and what effect it had. Avoid comments about personality.</li>
<li><b>Design reviews with rules</b>: the presenter states which part they want feedback on; reviewers state the problem before the solution; the lead speaks last so as not to “frame” the whole room.</li>
</ul>

<h3>Worked example: how much time does a lead have for their own work?</h3>
<p>A lead manages 6 designers on a 40-hour week:</p>
<table>
<tr><th>Task</th><th>Calculation</th><th>Hours/week</th></tr>
<tr><td>1-1s</td><td>6 people × 30 minutes</td><td>3</td></tr>
<tr><td>Team design reviews</td><td>2 sessions × 1.5 hours</td><td>3</td></tr>
<tr><td>Reading and commenting on specs</td><td>6 specs × 45 minutes</td><td>4.5</td></tr>
<tr><td>Meetings with other department leads</td><td>3 meetings × 1 hour</td><td>3</td></tr>
<tr><td>Playing the build, logging issues</td><td>5 days × 30 minutes</td><td>2.5</td></tr>
<tr><td><b>Total leadership work</b></td><td></td><td><b>16 (40%)</b></td></tr>
</table>
<p>That leaves 24 hours for the lead's own design work. If the team grows to 9, 1-1s and spec reading rise by 1.5 + 2.25 = 3.75 hours, so leadership work becomes about 19.75 hours, nearly half the week. At that point the lead should no longer own design work on the project's critical path, because they will become the bottleneck; or the team needs another person leading a sub-group.</p>
<h3>Feedback: a weak version and an SBI version</h3>
<table>
<tr><th>Weak version</th><th>SBI version</th></tr>
<tr><td>“Your spec is a bit sloppy.”</td><td>“At Tuesday's kickoff (situation), the crafting spec had no parameter table and no full-inventory case (behaviour). The programmer had to guess, and lost a day redoing work (impact). Next time shall we do a quick 15-minute review before kickoff?”</td></tr>
</table>

<div class="case"><b>Case study: psychological safety</b><p>This concept has been studied since the 1990s by Amy Edmondson, a professor at Harvard Business School: in a psychologically safe team, people believe that raising a concern, a mistake or a half-formed idea won't be punished or mocked. Google's Project Aristotle on effective teams also put this factor first. For a design team, it is precisely the condition for failed playtests to be reported honestly instead of hidden.</p></div>

<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Delegating and then taking it back.</b> Seeing someone work slowly, the lead does it themselves. The other person learns that delegation is only temporary.</li>
<li><b>Only giving feedback when something is wrong.</b> Without recognising what went well, people don't know what to keep doing.</li>
<li><b>Avoiding hard conversations.</b> Letting someone underperform for too long without saying anything is unfair to them and to the team.</li>
<li><b>Treating 1-1s as the first thing to cancel.</b> Cancelling repeatedly sends the message: “you don't matter”.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Each person has their own delegation level for each type of task.</li>
<li>Feedback follows SBI and includes recognition of good work.</li>
<li>Reviews have rules: problem first, solution after, lead speaks last.</li>
<li>Leadership time has been calculated; the lead keeps no critical-path work once the team is large.</li>
<li>Failures are shared openly, starting with the lead.</li>
</ul>`,
{ q: "Which piece of feedback best follows the SBI model (situation – behaviour – impact)?", o: ["“You work far too carelessly, fix it right away.”", "“Last meeting the spec had no table; coders guessed.”", "“This spec isn't good, go back and redo all of it.”", "“I don't think you're really suited to systems design.”"], e: "It has a situation (last meeting), a specific behaviour (no table) and an impact (programmers guessed). The others are general judgements or judgements about the person." });

D("ld3", `
<h3>Understand the person across the table</h3>
<p>Producers, publishers and marketing are not “the anti-design side”. Each carries a different kind of risk: producers carry <b>schedule and resource</b> risk, publishers carry <b>money</b> risk (they usually pay by milestone, called milestone payments, when the team delivers what was agreed), and marketing carries the risk that <b>players never hear about the game</b>. A senior presents every proposal in the language of the risk the listener carries.</p>
<ul>
<li><b>To producers:</b> cost in person-weeks, dependencies between departments, what gets pushed back.</li>
<li><b>To publishers:</b> impact on milestones and acceptance criteria, revenue risk, differentiation from competitors.</li>
<li><b>To marketing:</b> moments that can be captured on video, when a demo will exist, and what <b>must not be promised</b> because it may not make it.</li>
</ul>
<p>Seniors also know which marketing beats depend on design: the store page needs screenshots and video early, a demo for events like Steam Next Fest needs one complete stretch of play, and wishlists before launch strongly affect how visible the game will be. So part of the design (the opening, one boss fight) often has to be finished earlier than the rest.</p>

<h3>Worked example: evaluating a request to add PvP</h3>
<p>Assumption: the team costs 30,000 USD per month (counting 4 weeks as a month). The publisher wants PvP added before launch.</p>
<table>
<tr><th>Option</th><th>Schedule</th><th>Extra cost</th><th>Main risk</th></tr>
<tr><td>1. Full ranked PvP</td><td>6 weeks late</td><td>6/4 × 30,000 = 45,000 USD</td><td>Misses the booked marketing window; PvP balance needs many testers</td></tr>
<tr><td>2. Unranked 1v1 PvP</td><td>On time</td><td>0 (cut 2 side levels, 3 weeks)</td><td>Lose 2 side levels; PvP quality is “tacked on”</td></tr>
<tr><td>3. PvP in the month-2 update</td><td>On time</td><td>8 weeks after launch = 60,000 USD</td><td>Fewer players may still be around; but it gives marketing a reason to talk about the game again</td></tr>
</table>
<p>Recommendation with a reason tied to the vision: choose option 3, because the game's pillar is a story-driven single-player experience; rushed PvP could get poor reviews and drag the whole game down. But a senior doesn't hide options 1 and 2: the decision maker has the right to see every option with real numbers. One more note: on paper option 3 costs the most, but that money is spent after revenue has started coming in and player data exists.</p>
<h3>Writing for non-designers</h3>
<pre>5-line summary for marketing:
1. What the game is in one sentence (no jargon).
2. The most capturable moment and where it is in the game.
3. What sets it apart from 2 well-known games of the same kind.
4. When a capturable build / demo will exist.
5. What must NOT be said publicly yet because it isn't certain.</pre>
<p>Line 5 is the one juniors forget, and the one that prevents the most trouble.</p>

<div class="case"><b>Case study: No Man's Sky</b><p>Before its 2016 launch, No Man's Sky was promoted very widely, and many players expected things that were not in the first release, which led to a harsh backlash. Hello Games then released free updates for years and won back most of the community's goodwill. The lesson for designers: what is said to the public is part of the product. Design has to sit down with marketing to agree on what is certain and what is only a hope.</p></div>

<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Presenting in “defend the design” mode.</b> The listener hears a refusal, not options.</li>
<li><b>Estimating only the design part.</b> A feature also costs art, audio, QA and translation; leave those out and the number is wrong.</li>
<li><b>Not writing the agreement down.</b> After the meeting, send a summary email: what was chosen, what changed, who does it, which acceptance criteria changed.</li>
<li><b>Leaving marketing to guess.</b> Without a “not promised” list, a trailer may show a feature that is about to be cut.</li>
</ul>
<h3>Checklist</h3>
<ul>
<li>Each option has a schedule, a cost covering every department, and its risks.</li>
<li>The recommendation has a reason tied to the vision.</li>
<li>You know what marketing beats need from design, and when.</li>
<li>There is a list of things not yet to be said publicly.</li>
<li>Agreements are sent back in writing after every meeting.</li>
</ul>`,
{ q: "The team costs 30,000 USD per month (counting 4 weeks as a month). A new request delays launch by 6 weeks. Roughly how much extra does the team cost?", o: ["30,000 USD, rounding to one month", "180,000 USD, since 30,000 times 6", "45,000 USD, i.e. 1.5 months", "60,000 USD, rounding up to two months"], e: "6 weeks = 6/4 = 1.5 months; 1.5 × 30,000 = 45,000 USD. That is only the team cost, not counting the risk of missing the marketing window." });

})(GD_EN.trackDeep);
