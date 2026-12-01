// English content: practice sections for the 22 core lessons.
window.GD_EN = window.GD_EN || {};

GD_EN.practice = {
  l01: {
    ex: { title: "Breaking down the “Jump” of a platformer", html: `
<p>Players only see “press the button and the character jumps”. A designer has to be able to answer:</p>
<ul><li><b>Programming asks:</b> how many tiles high is the jump? Does holding the button jump higher? Can you jump while falling? Is there a double jump?</li>
<li><b>Art/audio asks:</b> how many poses (wind-up, rising, falling, landing)? Is there dust or a sound on landing?</li>
<li><b>The producer asks:</b> is a wall jump needed for the first version, or can it wait?</li></ul>
<p>Each question maps to a design decision. If you can write this list, you have started thinking like a designer.</p>` },
    steps: ["Pick a game and one small feature (jumping, opening a chest, picking up items…)", "Replay that feature at least 5 times, including trying to “break” it", "Write questions from each discipline that will have to build the feature", "Answer them yourself from what you observed in the game"],
    fields: [["Game and feature", "E.g. Hollow Knight – the jump"], ["Programmer questions", "One question per line"], ["Art / audio questions", ""], ["Producer questions", ""], ["Answers from your observations", ""]],
    check: ["At least 5 concrete questions that can be answered with a number or yes/no", "At least 1 question about an edge case (falling, hitting the ceiling, being hit…)", "Separates what players see from the rules underneath"]
  },
  l02: {
    ex: { title: "The core loop of a farming game", html: `
<div class="loop"><span>Plant seeds</span><span>Wait to grow</span><span>Harvest</span><span>Sell</span><span>Buy seeds / upgrade</span></div>
<ul><li><b>Seconds loop:</b> tap to plant, water and harvest each plot (it needs pleasing sound and visual feedback).</li>
<li><b>Minutes loop:</b> one crop cycle: plant → harvest → sell.</li>
<li><b>Meta loop:</b> expand the land, unlock new crops, decorate the house.</li></ul>
<p>Check: if you removed the meta loop, would planting and harvesting still be fun for 10 minutes? If not, the minutes loop needs more choices (which crop is more profitable, how to arrange plots).</p>` },
    steps: ["Pick 3 games from 3 different genres", "Write each game's core loop as 3–5 steps", "Label each step as seconds / minutes / meta loop", "Answer: is the minutes loop fun on its own?"],
    fields: [["Game 1: core loop and loop types", "Step 1 → Step 2 → …"], ["Game 2: core loop and loop types", ""], ["Game 3: core loop and loop types", ""], ["Comparison: similarities and differences between the 3 loops", ""]],
    check: ["Each loop is closed (the last step leads back to the first)", "All 3 rhythms are present: seconds, minutes, meta", "Explains why the minutes loop is fun (or not yet)"]
  },
  l03: {
    ex: { title: "Working back from “tension” to rules", html: `
<table><tr><th>Layer</th><th>Survival horror game</th></tr>
<tr><td>Aesthetics</td><td>Tension, fear</td></tr>
<tr><td>Dynamics</td><td>Players creep around, avoid fights, count every bullet</td></tr>
<tr><td>Mechanics</td><td>Ammo is very scarce · monsters hear running · saving only in safe rooms</td></tr></table>
<p>Note: if monsters are too easy to dodge, the behaviour becomes “run past everything” and the emotion turns into boredom. Dynamics must be verified by playtesting.</p>` },
    steps: ["Pick a target emotion (loneliness, greed, cooperation, pride…)", "Write 3 different sets of mechanics that could create it", "For each set, predict how players will behave (dynamics)", "Find a way players could “work around” it and break the emotion"],
    fields: [["Target emotion", ""], ["Option 1: mechanics → predicted behaviour", ""], ["Option 2: mechanics → predicted behaviour", ""], ["Option 3: mechanics → predicted behaviour", ""], ["Risk: how could players work around it?", ""]],
    check: ["Mechanics are written as concrete rules, not adjectives", "Each option has a clear predicted behaviour", "Identifies at least one risk that would derail the emotion"]
  },
  l04: {
    ex: { title: "Which needs does a skill tree feed?", html: `
<ul><li><b>Competence:</b> every skill point makes the character visibly stronger.</li>
<li><b>Autonomy:</b> many branches, each a different play style.</li>
<li><b>Relatedness:</b> weak, unless branches support teammates.</li>
<li><b>Player types:</b> Achievers (unlock the whole tree), Explorers (try odd combinations).</li></ul>
<p>Proposal: add team-support skills to feed the need for Relatedness.</p>` },
    steps: ["Pick a game you like", "List 3 main features", "Note which SDT need each feature feeds and which player type it suits", "Find a neglected need and propose a feature"],
    fields: [["Game", ""], ["Feature 1 → SDT need / player type", ""], ["Feature 2 → SDT need / player type", ""], ["Feature 3 → SDT need / player type", ""], ["Neglected need and proposal", ""]],
    check: ["Explains why the feature feeds that need", "Doesn't assign one feature to every need", "The proposal is concrete, not just “add more content”"]
  },
  l05: {
    ex: { title: "Paper prototype “Treasure Raid”", html: `
<p><b>Question:</b> is choosing between “grab more treasure” and “retreat safely” tense?</p>
<p><b>Rules v1:</b> 20 cards (treasure 1–5, traps). Flip 1 card per turn. A second trap of the same kind → lose all treasure you are holding. You can retreat at any time to keep your points.</p>
<p><b>Observation:</b> players retreat too early because there are too many traps. <b>Fix in v2:</b> reduce traps from 8 to 5 cards, add a “torch” card that lets you peek at the next card.</p>` },
    steps: ["Write the one question the prototype must answer", "Make the minimum paper version (20 cards + 1 die)", "Play one round yourself and rewrite the rules clearly", "Have 2 people play without extra explanation and note observations", "Change one rule and play again"],
    fields: [["Prototype question", ""], ["Rules version 1", ""], ["5 observations while others played", ""], ["Rule changes in version 2 and why", ""]],
    check: ["The question is narrow enough to answer in one session", "Observations are behaviours, not opinions", "Rule changes come from observations"]
  },
  l06: {
    ex: { title: "Analysis: regenerating health in a shooter", html: `
<p><b>Claim:</b> regenerating health turns taking cover into a deliberate rest beat, giving fights a tension–rest wave.</p>
<p><b>Evidence:</b> (1) players fall back behind walls when the screen turns red; (2) levels always have cover after each enemy wave; (3) enemies are designed to force players out of cover.</p>
<p><b>Proposal:</b> switching to scattered health packs would make players push forward to find health; the pace gets faster but players get “stuck” more easily when low.</p>` },
    steps: ["Replay a short section of a game with intent", "Pick exactly one system to analyse", "Write a single claim", "Give 3 pieces of gameplay evidence", "Propose one change and predict the consequences"],
    fields: [["Game and system", ""], ["Claim (one sentence)", ""], ["3 pieces of evidence", ""], ["Proposed change and predicted consequences", ""]],
    check: ["Doesn't retell the story or list features", "Evidence is observable in the game", "Predicts the consequences of the change"]
  },
  l07: {
    ex: { title: "Feedback diagram of a MOBA", html: `
<ul><li><b>Positive loop (+):</b> kills → gold → items → easier kills.</li>
<li><b>Negative loop (−):</b> a player on a kill streak carries a big bounty; the losing team gets extra gold for comebacks.</li>
<li><b>Negative loop (−):</b> defensive towers near the base are stronger, so the losing team defends more easily.</li></ul>
<p>Remaining problem: the winning team still runs away with it if it controls the big objectives. Proposal: big objectives give rewards to both teams, split by contribution.</p>` },
    steps: ["Pick a competitive game (MOBA, strategy, racing…)", "List the main resources", "Draw arrows: which mechanics increase/decrease each resource", "Mark the (+) and (−) loops", "Propose a way to reduce “lose early, lose for good”"],
    fields: [["Game and main resources", ""], ["Positive feedback loop", "A → B → C → A"], ["Negative feedback loop", ""], ["Balance proposal", ""]],
    check: ["Each loop is a closed chain", "At least 1 (+) loop and 1 (−) loop", "The proposal names the exact loop it affects"]
  },
  l08: {
    ex: { title: "4 rooms that teach “dashing past traps”", html: `
<ol><li><b>Introduce:</b> slow traps; touching one only pushes you back, no damage.</li>
<li><b>Practise:</b> 3 traps getting faster, small damage, a healing point right after.</li>
<li><b>Combine:</b> you must dash and then immediately jump over a pit.</li>
<li><b>Test:</b> a corridor of chained traps, with a checkpoint at its start.</li></ol>` },
    steps: ["Pick a new mechanic to teach", "Design 4 rooms following the 4 steps", "Note the risk and what players learn in each room", "Place checkpoints so deaths are fair"],
    fields: [["Mechanic to teach", ""], ["Room 1 · Introduce", ""], ["Room 2 · Practise", ""], ["Room 3 · Combine", ""], ["Room 4 · Test", ""]],
    check: ["You can't lose in room 1", "Difficulty rises gradually with rests", "Room 4 tests exactly the skill that was taught"]
  },
  l09: {
    ex: { title: "Short spec: Locked treasure chest", html: `
<ul><li><b>Purpose:</b> reward exploring side paths.</li>
<li><b>Experience:</b> see a glowing chest → walk up, “Open (key needed)” appears → open → items burst out.</li>
<li><b>Rules:</b> needs 1 bronze key; the key is consumed; an opened chest doesn't close again.</li>
<li><b>Edge cases:</b> full inventory → items drop to the ground for 5 minutes; connection lost while opening → the server decides.</li>
<li><b>Data:</b> loot table per area, opening time 0.8 seconds.</li>
<li><b>Out of scope:</b> trapped chests, unlocking via a mini-game.</li></ul>` },
    steps: ["Pick a small feature", "Fill in every section of the spec template", "Write at least 3 edge cases", "Give it to someone else to read and count how many questions they have to ask"],
    fields: [["Purpose", ""], ["Player experience (step by step)", ""], ["Detailed rules", ""], ["Edge cases", ""], ["Tunable data", ""], ["Out of scope", ""]],
    check: ["A reader can build it without asking more than 3 questions", "At least 3 edge cases", "Has an “out of scope” section"]
  },
  l10: {
    ex: { title: "Spotting an outlier weapon with a cost curve", html: `
<p>Convention: 1 damage = 1 point, 1 health = 0.5 points, each point of cost must buy 1 point of value. The fire axe costs 3 but gives 4 points → 1 point stronger than allowed.</p>
<p>Three fixes: raise the cost to 4, lower damage to 3, or add a weakness (slow attacks). Try it in the tool below.</p>` },
    steps: ["Set a weight for each attribute in the tool", "Enter 5 items with their cost and stats", "Find the items that sit off the curve", "Bring every item close to 0 and note why"],
    fields: [["The weights you chose and why", ""], ["Outlier items and how far off they are", ""], ["How you fixed them and why you chose that fix", ""]],
    check: ["Weights have reasons (not picked at random)", "No item is off by more than ±1 point", "There is still an item worth picking in each situation"]
  },
  l11: {
    ex: { title: "Level “Abandoned Factory” (10 minutes)", html: `
<ol><li><b>Gate:</b> the factory chimney is visible from afar (landmark) – curiosity.</li>
<li><b>Warehouse yard:</b> light combat, lots of cover – getting comfortable.</li>
<li><b>Narrow corridor:</b> dark, red lights lead the way – tension.</li>
<li><b>Main workshop:</b> the main fight, open multi-level space – climax.</li>
<li><b>Rooftop:</b> reward, a view back over everything – release.</li></ol>` },
    steps: ["Set the level goals: what it teaches, tests and tells", "Draw a map of 5 areas", "Note how players are guided in each area", "Assign the intended emotion and check the tension–rest rhythm", "If you have an engine: build the blockout and play it yourself"],
    fields: [["Level goals", ""], ["5 areas: purpose · guidance · emotion", ""], ["Overall pacing", ""], ["Notes after playing the blockout yourself (if any)", ""]],
    check: ["There is a landmark visible early", "The rhythm has both tense and calm stretches", "Guidance works without arrows"]
  },
  l12: {
    ex: { title: "Cutting text from the first 10 minutes", html: `
<p>The original game shows 4 text panels before letting you move. The fix:</p>
<ul><li>Let players move right away; show the key icon when they stand still for 3 seconds.</li>
<li>Teach attacking with a training dummy standing in the path.</li>
<li>Fold the inventory explanation into the moment the first item is picked up.</li></ul>` },
    steps: ["Record or take notes on the first 10 minutes of a game", "List each time the game teaches something and how", "Mark the places that rely on lots of text", "Propose 3 ways to teach through action"],
    fields: [["Game", ""], ["List of things taught (time · method)", ""], ["3 places that could use less text, and how", ""]],
    check: ["Each teaching moment has a timestamp", "Proposals use action, not just “shorter text”", "Considers accessibility (colour, text size)"]
  },
  l13: {
    ex: { title: "A 30-day farming economy", html: `
<p>Source: selling crops, 120 coins/hour. Sinks: seeds 40 coins/hour, barn upgrades whose price rises 25% each time.</p>
<p>A player who plays 5 hours/day buys every upgrade by day 12, then money piles up → inflation. Fix: add an expensive, unlimited “decoration” sink.</p>` },
    steps: ["Run the simulator with the default numbers", "Note the day heavy players start having surplus money", "Change source/sink parameters to push that day further out", "Propose a new sink that means something to players"],
    fields: [["Your table of sources and sinks", ""], ["Day inflation starts (for each player type)", ""], ["Proposed new sink and why players would want to spend on it", ""]],
    check: ["Considers at least 3 player types", "Pinpoints when inflation starts", "The new sink has emotional value, not just a penalty fee"]
  },
  l14: {
    ex: { title: "A boss loot table", html: `
<table><tr><th>Rarity</th><th>Rate</th><th>Average kills</th></tr>
<tr><td>Common</td><td>70%</td><td>~1.4</td></tr><tr><td>Rare</td><td>25%</td><td>4</td></tr>
<tr><td>Epic</td><td>4.5%</td><td>~22</td></tr><tr><td>Legendary</td><td>0.5%</td><td>200</td></tr></table>
<p>200 kills is far too long, and an unlucky player could kill it 600 times and still not get it. Add <b>pity at kill 100</b>: the average drops to ~79 kills and nobody has to go past 100.</p>` },
    steps: ["Design a loot table with 4 rarity tiers", "Use the tool to calculate the average number of kills for the rarest item", "Check how many kills the unlucky players (the unluckiest 10%) need", "Add pity and recalculate"],
    fields: [["Your loot table", ""], ["Results before pity", ""], ["Pity threshold chosen and results after", ""], ["Why you chose that number", ""]],
    check: ["The rates add up to 100%", "Considers unlucky players", "Pity doesn't make the rare item lose its value"]
  },
  l15: {
    ex: { title: "Adding “feel” to a character layer by layer", html: `
<table><tr><th>Layer</th><th>Suggested value (60 frames/second)</th></tr>
<tr><td>Running acceleration</td><td>Reaches top speed in ~0.1 seconds</td></tr>
<tr><td>Coyote time</td><td>~6 frames (0.1 seconds)</td></tr>
<tr><td>Jump input buffer</td><td>~6–8 frames</td></tr>
<tr><td>Hit-stop</td><td>3–6 frames, longer for heavy hits</td></tr>
<tr><td>Screen shake</td><td>Small amplitude, &lt; 0.2 seconds</td></tr></table>
<p>Add one layer at a time and note how it feels, so you know which layer contributes most.</p>` },
    steps: ["Make a basic running and jumping character in any engine", "Add acceleration, playtest, note how it feels", "Add coyote time, note how it feels", "Add an input buffer, note how it feels", "Add screen shake / landing effects, note how it feels"],
    fields: [["Engine and approach", ""], ["After adding acceleration", ""], ["After adding coyote time", ""], ["After adding the input buffer", ""], ["After adding effects", ""], ["Which layer made the biggest difference?", ""]],
    check: ["Notes after each layer, not lumped together", "Concrete numbers for each parameter", "Compares the first and last versions yourself"]
  },
  l16: {
    ex: { title: "A room that tells a story without words", html: `
<p><b>The hidden story:</b> a family had to leave their home in a hurry during the night.</p>
<ul><li>The dinner table is set for 3, the food untouched.</li><li>A chair has toppled backwards.</li><li>A half-packed suitcase, children's clothes spilling out.</li>
<li>A wall calendar with one day circled in red.</li><li>A broken window, glass fallen <i>into</i> the house.</li><li>A teddy bear lying right by the exit.</li></ul>
<p>Players work it out themselves: something broke in from outside, they ran in a hurry, the child dropped the teddy bear.</p>` },
    steps: ["Write the hidden story in 1–2 sentences (players won't read it)", "Choose 6 objects and their positions", "Check: each object answers “what happened / who / why”", "Have someone else read the list and guess the story"],
    fields: [["Hidden story", ""], ["6 objects and their positions", ""], ["What did the other person guess?", ""]],
    check: ["Uses no text or dialogue", "Has details showing the direction/order of events", "The reader guesses the story roughly right"]
  },
  l17: {
    ex: { title: "Playtest plan for the first 20 minutes", html: `
<ul><li><b>Research questions:</b> do players understand how to heal? Do they find the way to the village? Do they want to keep playing?</li>
<li><b>Telemetry events:</b> deaths (location, cause), time to reach the village, number of times the map is opened, first potion use, the moment they quit.</li>
<li><b>Interview:</b> “When did you feel most confused?”, “Describe this game to a friend in one sentence”…</li></ul>` },
    steps: ["Write 3 research questions", "Choose 5 events to log in order to answer those questions", "Write 5 open interview questions", "Define “success” as a number for each question"],
    fields: [["3 research questions", ""], ["5 telemetry events", ""], ["5 interview questions", ""], ["Success criteria", ""]],
    check: ["Each event is tied to a research question", "Interview questions are open, not leading", "Criteria are measurable"]
  },
  l18: {
    ex: { title: "Cutting the scope of a 3-month, 3-person game", html: `
<table><tr><th>Feature</th><th>Value</th><th>Cost</th><th>Decision</th></tr>
<tr><td>Basic combat</td><td>5</td><td>3</td><td>Keep</td></tr><tr><td>Crafting</td><td>3</td><td>4</td><td>Cut</td></tr>
<tr><td>Online co-op</td><td>4</td><td>5</td><td>Later</td></tr><tr><td>3 bosses</td><td>5</td><td>3</td><td>Keep</td></tr></table>
<p>Principle: keep what has high value, low cost and directly serves a design pillar.</p>` },
    steps: ["List 15 features for a game idea", "Score value and cost from 1–5", "Pick the minimum version for 3 months / 3 people", "Write the list of cut features and why"],
    fields: [["15 features (name · value · cost)", ""], ["Minimum version (MVP)", ""], ["Cut list and reasons", ""]],
    check: ["The minimum version still has a complete core loop", "Cuts are justified by value/cost", "The estimate is realistic for 3 people"]
  },
  l19: {
    ex: { title: "Pillars for the game “Storm Hunters”", html: `
<ol><li><b>The storm is the main opponent.</b> Fits: weather changes the route. Violates: a giant humanoid boss.</li>
<li><b>Every trip lasts 20 minutes.</b> Fits: short journeys with a return point. Violates: a 2-hour dungeon.</li>
<li><b>Preparation matters more than reflexes.</b> Fits: choosing gear before a trip. Violates: complex combat combos.</li></ol>` },
    steps: ["Write 3 pillars for a game you want to make", "For each pillar write “means” and “doesn't mean”", "Note one feature that fits and one tempting feature that violates it", "Check: does the pillar rule any choice out?"],
    fields: [["Pillar 1 · means / doesn't mean · fits / violates", ""], ["Pillar 2", ""], ["Pillar 3", ""]],
    check: ["Each pillar rules out at least one idea", "Short and memorable", "The violating example is genuinely tempting (a hard test)"]
  },
  l20: {
    ex: { title: "An 8-week “Lantern Festival” season", html: `
<ul><li><b>50-level battle pass:</b> the free track has a gift every 5 levels; the paid track has outfits and effects.</li>
<li><b>Events in weeks 2, 5, 7:</b> lantern release (co-op), boat race (competitive), lantern puzzles (solo).</li>
<li><b>Ethics check:</b> no selling power, prices shown in real money, no fake countdowns.</li></ul>` },
    steps: ["Choose a season theme", "Design the battle pass structure (free / paid)", "Plan 3 weekly events with different rules", "Check against the list of dark patterns"],
    fields: [["Season theme", ""], ["Battle pass structure", ""], ["3 weekly events", ""], ["Dark pattern check", ""]],
    check: ["Free players still get a complete experience", "Events cover varied play styles", "Nothing violates the dark pattern list"]
  },
  l21: {
    ex: { title: "Ranking for a 3v3 game", html: `
<ul><li><b>Hidden skill:</b> an Elo-style score used for matchmaking.</li>
<li><b>Visible rank:</b> Bronze → Silver → Gold → Diamond, 100 points per tier, win +20, loss −15.</li>
<li><b>Leaving:</b> the leaver gets −30 and a 10-minute lockout; the remaining teammates lose only −5.</li>
<li><b>End of season:</b> a profile frame based on the highest rank reached.</li></ul>` },
    steps: ["Separate hidden skill from the visible rank", "Design rank tiers and how points are gained and lost", "Handle players who leave", "Design end-of-season rewards"],
    fields: [["Hidden skill and matchmaking", ""], ["Rank tiers and points", ""], ["Handling leavers", ""], ["End-of-season rewards", ""]],
    check: ["Players who win steadily see themselves progress", "A leaver's teammates aren't punished heavily", "Rewards don't affect power"]
  },
  l22: {
    ex: { title: "A one-page case study template", html: `
<ol><li><b>Problem:</b> players quit at level 3 (40%).</li>
<li><b>Process:</b> looked at heatmaps, observed 5 players.</li>
<li><b>Decision:</b> moved the door, added guiding light.</li>
<li><b>Result:</b> level completion rose from 60% to 85%.</li>
<li><b>Lesson:</b> “hard” often means “not understood”.</li></ol>` },
    steps: ["Pick a project you have done (exercises on this site count)", "Write it up with the 5-part structure", "Add 1–2 images (diagrams, before/after shots)", "Cut it down to one page at most"],
    fields: [["Problem", ""], ["Process", ""], ["Decision", ""], ["Result", ""], ["Lesson", ""]],
    check: ["Has numbers or evidence for the result", "Shows the thinking process, not just the end product", "Can be read in 2 minutes"]
  }
};
