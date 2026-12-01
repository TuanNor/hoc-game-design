// English content: in-depth track lessons (Systems, Combat, Economy).
window.GD_EN = window.GD_EN || {};
GD_EN.trackLessons = GD_EN.trackLessons || {};

Object.assign(GD_EN.trackLessons, {
  sy1: {
    time: "45 min",
    title: "System specs: states, data and parameters",
    summary: "Write a system so programmers can build it and designers can tune it without touching code.",
    goals: ["Describe a system as a state machine", "Separate rules from data (data-driven)", "Design a table of tunable parameters"],
    body: `
<h3>State machines</h3>
<p>Most systems can be described with <b>states</b> and <b>transition conditions</b>. Example, a crop: <i>Seed → Sprout → Growing → Ripe → Withered</i>. Each arrow should state the condition (30 minutes passed, has been watered) and what happens on the transition (new sprite, a sound plays).</p>
<h3>Separating rules from data</h3>
<p>The rule is “a crop ripens after time X if watered”. The data is “X = 30 minutes for rice, 2 hours for pumpkins”. Once they're separated, adding 50 crops is just 50 new rows in a table, not new code.</p>
<h3>Parameter tables</h3>
<table><tr><th>ID</th><th>Name</th><th>Grow time (seconds)</th><th>Needs water</th><th>Sell price</th></tr>
<tr><td>crop_rice</td><td>Rice</td><td>1800</td><td>Yes</td><td>12</td></tr>
<tr><td>crop_pumpkin</td><td>Pumpkin</td><td>7200</td><td>Yes</td><td>60</td></tr></table>
<p>Good conventions: every row has a <b>plain ASCII ID</b>, units go in the column name, and optional columns have default values.</p>
<h3>Edge cases</h3>
<p>Ask: what happens when the player quits halfway? When two systems act at once (watering during rain)? Write the answers into the spec before a programmer has to ask.</p>`,
    takeaways: ["States + transition conditions describe most systems", "Write rules once, add data through tables", "Every table has IDs, units and default values"],
    exercise: "Spec a “restocking shop” system (sold-out goods come back after a while): draw the state machine, write the rules and design a parameter table for 5 items.",
    quiz: [
      { q: "What is the main benefit of data-driven design?", o: ["The game runs faster", "Content is added through data, without new code", "No documentation is needed", "Better graphics"], e: "Designers can tune and extend the system with data tables alone." },
      { q: "In a state machine, what should each transition arrow state?", o: ["A colour", "The transition condition and its consequences", "The programmer's name", "Nothing"], e: "Conditions and consequences are what programmers need to build it." }
    ],
    practice: {
      ex: { title: "State machine for a “restocking chest”", html: `<div class="loop"><span>Fully stocked</span><span>Partly bought</span><span>Sold out</span><span>Restocking (timer)</span></div><p>“Sold out → Restocking”: as soon as the last item is bought. “Restocking → Fully stocked”: after <code>restock_seconds</code>. Edge case: if the player is offline, time still counts by server time.</p>` },
      steps: ["List the shop's states", "Write the condition and consequence for each transition", "Design a parameter table for 5 items", "Write 3 edge cases and how they're handled"],
      fields: [["States and transitions", "State A → B: condition… / consequence…"], ["Parameter table (ID · name · quantity · restock time · price)", ""], ["Edge cases", ""]],
      check: ["Every state has a way in and a way out", "The table has plain IDs and clear units", "Handles the player being offline"]
    }
  },
  sy2: {
    time: "50 min",
    title: "Progression design: experience curves and unlocks",
    summary: "Choose an XP formula, calculate time to level and set the pace of content unlocks.",
    goals: ["Compare linear, polynomial and exponential curves", "Calculate levelling time in hours of play", "Set a deliberate unlock rhythm"],
    body: `
<h3>Three curve shapes</h3>
<ul><li><b>Linear</b>: XP needed = 100 × level. Predictable, but high levels come too fast.</li>
<li><b>Polynomial</b>: XP needed = 100 × level<sup>1.5</sup>. Slows down moderately; the most common choice.</li>
<li><b>Exponential</b>: XP needed = 100 × 1.15<sup>level</sup>. High levels become almost a “wall”; suits games played for a very long time.</li></ul>
<h3>Think in time, not XP</h3>
<p>Players don't feel “1,200 XP”, they feel “30 minutes”. Set targets: levels 1→10 take 1 hour, 10→20 take 4 hours… then work back to XP based on how much XP per hour players earn at each stage.</p>
<h3>Unlock rhythm</h3>
<p>Every few levels there should be something new: a skill, an area, a game mode. Long gaps (5 levels with nothing) are where players quit. Build a “level → reward” table and check the gaps between big rewards.</p>
<div class="callout">Check question: at which level do players have <b>enough tools</b> to find the game most interesting? Don't push it too far out.</div>`,
    takeaways: ["Polynomial is the safe default", "Design in hours of play, then convert to XP", "Never leave long gaps between rewards"],
    exercise: "Design a 30-level progression: choose a formula, calculate the total playtime to reach level 30, and build an unlock table with no gap longer than 3 levels.",
    quiz: [
      { q: "Which curve turns high levels into an almost-“wall”?", o: ["Linear", "Low-degree polynomial", "Exponential", "Constant"], e: "Exponential functions grow very fast at high levels." },
      { q: "Why design progression in terms of playtime?", o: ["Because XP doesn't matter", "Because players feel time, not XP numbers", "To make coding easier", "Because of regulations"], e: "Time is what players actually experience." }
    ],
    practice: {
      ex: { title: "A 30-level progression targeting 20 hours", html: `<p>Choose XP to next level = 35 × level<sup>1.5</sup> (level 10 needs ~1,100 XP, level 29 needs ~5,500 XP). Players earn ~1,500 XP/hour early on, rising to ~4,000 XP/hour late game. Total XP from level 1 to 30 ≈ 66,000 → about 21 hours of play.</p><p class="muted small">Note: with a multiplier of 100 (100 × level<sup>1.5</sup>), the total is ≈ 189,000 XP, about 60 hours at the same earning rate. The multiplier changes the total time enormously, so always recalculate in a spreadsheet.</p><p>Unlocks: level 2 second skill · level 5 the forest · level 8 crafting · level 10 mounts · … · level 30 the final dungeon.</p>` },
      steps: ["Choose a formula and explain why", "Estimate XP/hour early, mid and late game", "Calculate total playtime to level 30", "Build the unlock table and check for gaps"],
      fields: [["Formula and reasoning", ""], ["XP/hour by stage and total playtime", ""], ["Level → unlock table", "Level 2: … / Level 5: …"]],
      check: ["Has a concrete number of hours", "No gap longer than 3 levels", "Big rewards are spread out, not bunched at the end"]
    }
  },
  sy3: {
    time: "45 min",
    title: "Connected systems and emergent situations",
    summary: "Design systems that “talk” to each other to create situations the designer never scripted.",
    goals: ["Use an interaction matrix", "Understand how simple rules create complex outcomes", "Spot and handle exploits"],
    body: `
<h3>Small rules, big consequences</h3>
<p>Systemic games let elements affect each other through shared rules: fire burns grass, burning grass spreads, wind pushes fire, rain puts it out. Players invent their own ways to use these rules to solve problems.</p>
<h3>Interaction matrix</h3>
<table><tr><th></th><th>Fire</th><th>Water</th><th>Electricity</th></tr>
<tr><td>Grass</td><td>Spreads fire</td><td>—</td><td>—</td></tr>
<tr><td>Water</td><td>Extinguishes, makes steam</td><td>—</td><td>Conducts</td></tr>
<tr><td>Metal</td><td>Heats up</td><td>Rusts (slowly)</td><td>Conducts</td></tr></table>
<p>Each cell is a rule. An empty cell is either an opportunity or a hole.</p>
<h3>Exploits</h3>
<p>The more open a system, the easier it is to “break the game”: for example, placing water barrels so enemies can never get close. Ask: is that exploit <b>fun and effortful</b>? If so, keep it as a reward for creativity. If it makes the game boring, fix the root rule instead of patching individual cases.</p>`,
    takeaways: ["Shared rules applied to every object", "An interaction matrix reveals holes and opportunities", "Fix the root rule rather than patching cases"],
    exercise: "Design a 4×4 interaction matrix for an adventure game (for example: fire, water, wind, ice × wood, stone, metal, creatures). Write 3 emergent situations players could create and 1 exploit that needs handling.",
    quiz: [
      { q: "What does an empty cell in an interaction matrix tell you?", o: ["Nothing important", "A design opportunity or a hole", "A programming bug", "That the row must be deleted"], e: "Empty cells are where players can be surprised or disappointed." },
      { q: "When you find an exploit that makes the game boring, what should you do?", o: ["Patch that specific case", "Fix the root rule that causes it", "Ignore it", "Ban the players"], e: "Piecemeal patches leave many similar exploits behind." }
    ],
    practice: {
      ex: { title: "Three emergent situations from a matrix", html: `<ol><li>Set the grass alight so fire spreads downwind towards the enemy camp.</li><li>Pour water, then fire an electric arrow to stun a whole group of enemies.</li><li>Freeze a lake to cross it instead of looking for a bridge.</li></ol><p>Exploit: constantly burning the grass around yourself so enemies can't approach → rule fix: burnt grass takes 10 minutes to grow back.</p>` },
      steps: ["Choose 4 acting elements and 4 kinds of material", "Fill in the matrix's 16 cells", "Write 3 emergent situations", "Find 1 exploit and how to fix the root rule"],
      fields: [["4×4 matrix", "Rows: material · Columns: element · Cells: rule"], ["3 emergent situations", ""], ["Exploit and fix", ""]],
      check: ["Each cell is a clear rule", "The situations are not scripted into the level", "The exploit fix lives in the root rule"]
    }
  },
  cb1: {
    time: "45 min",
    title: "Anatomy of an attack: frame data",
    summary: "Startup, active, recovery: three numbers that decide the feel and balance of every attack.",
    goals: ["Read and write frame data", "Understand hitboxes and hurtboxes", "Design cancel windows"],
    body: `
<h3>The three phases of an attack (in frames, 60 frames = 1 second)</h3>
<ul><li><b>Startup</b>: from the button press until the attack can hit. Long = easy to punish, easy to read.</li>
<li><b>Active</b>: the frames in which the attack can deal damage.</li>
<li><b>Recovery</b>: winding down, unable to act. Long = punished on a miss.</li></ul>
<table><tr><th>Attack</th><th>Startup</th><th>Active</th><th>Recovery</th><th>Damage</th></tr>
<tr><td>Quick slash</td><td>6</td><td>3</td><td>12</td><td>10</td></tr>
<tr><td>Heavy slash</td><td>18</td><td>5</td><td>28</td><td>35</td></tr></table>
<h3>Hitboxes and hurtboxes</h3>
<p>The <b>hitbox</b> is the area of the attack that deals damage. The <b>hurtbox</b> is the area of the character that takes damage. A hitbox slightly larger than the weapon's visual makes players feel “if it looked like a hit, it was a hit”.</p>
<h3>Cancels and combos</h3>
<p>Allowing the recovery of one attack to be cancelled into another within a small window creates combos. A wide window = easy to play; a narrow one = high skill.</p>
<div class="callout">Rule: the stronger the attack, the longer its startup + recovery. Power must be paid for with risk.</div>`,
    takeaways: ["Startup – Active – Recovery is the shared language of combat", "Strong attacks must pay in time", "The cancel window sets combo difficulty"],
    exercise: "Design a set of 4 attacks for a melee character (quick, heavy, long-reach, special) with full frame data, and explain each attack's role.",
    quiz: [
      { q: "Which phase punishes players when they miss?", o: ["Startup", "Active", "Recovery", "Hit-stop"], e: "During recovery the character can't act, so the opponent can counter." },
      { q: "What is a hurtbox?", o: ["The area that deals damage", "The area that takes damage", "The health bar", "The hit effect"], e: "The hurtbox is where a character can be hit." }
    ],
    practice: {
      ex: { title: "The “Swordsman” move set", html: `<table><tr><th>Attack</th><th>S/A/R</th><th>DMG</th><th>Role</th></tr><tr><td>Quick slash</td><td>6/3/12</td><td>10</td><td>Probing, combo starter</td></tr><tr><td>Heavy slash</td><td>18/5/28</td><td>35</td><td>Punish an open opponent</td></tr><tr><td>Long thrust</td><td>12/4/20</td><td>18</td><td>Keep distance</td></tr><tr><td>Spin slash</td><td>14/10/30</td><td>25</td><td>Escape when surrounded</td></tr></table>` },
      steps: ["Choose a character type and the play style you want", "Design 4 attacks with frame data and damage", "Check: do strong attacks pay in time?", "Design 1 combo and its cancel window"],
      fields: [["Character and play style", ""], ["Table of 4 attacks (startup/active/recovery/damage/role)", ""], ["Combo and cancel window", ""]],
      check: ["Each attack has a different role", "Damage is proportional to risk", "The combo has a concrete cancel window (in frames)"]
    }
  },
  cb2: {
    time: "45 min",
    title: "Designing enemies and bosses",
    summary: "Enemies are questions, players are the answers. A boss is the chapter's final exam.",
    goals: ["Design enemies that pose a clear question", "Make telegraphs easy to read", "Split bosses into phases"],
    body: `
<h3>Every enemy is a question</h3>
<ul><li>The shield soldier asks: “do you know how to get behind me?”</li>
<li>The archer asks: “do you know how to close in or find cover?”</li>
<li>The suicide bomber asks: “do you know how to keep your distance?”</li></ul>
<p>If two enemies ask the same question, one of them is redundant.</p>
<h3>Telegraphs</h3>
<p>Every dangerous attack needs a signal early enough: a clear pose, a light, a distinctive sound. The stronger the attack, the longer the telegraph. Players who die because they couldn't read an attack will find the game unfair.</p>
<h3>Boss structure</h3>
<ol><li><b>Phase 1</b>: 2–3 basic attacks; players learn the rhythm.</li>
<li><b>Phase 2</b> (around 60% health): new attacks or faster variants.</li>
<li><b>Phase 3</b> (around 25% health): combinations and high pressure, but still in the language already taught.</li></ol>
<p>A good boss tests the skills that chapter taught; it doesn't introduce entirely new rules.</p>`,
    takeaways: ["Each enemy asks a different question", "Strong attacks need long, clear telegraphs", "A boss tests taught skills, in phases"],
    exercise: "Design 3 regular enemies (each asking one question) and 1 three-phase boss that tests those skills.",
    quiz: [
      { q: "What's wrong with two enemies that “ask the same question”?", o: ["Nothing", "One of them is redundant from a design standpoint", "The game is too hard", "Missing graphics"], e: "They add no new challenge for the player." },
      { q: "What should a good boss test?", o: ["Entirely new rules", "The skills the chapter taught", "Luck", "Network speed"], e: "The boss is the chapter's final exam." }
    ],
    practice: {
      ex: { title: "Boss “The Bridge Keeper”", html: `<p>Chapter skills: dodge rolling, parrying, hitting from behind.</p><ol><li>Phase 1: horizontal slash (0.8-second telegraph, roll to dodge), shield bash (can be parried).</li><li>Phase 2 (60%): adds a lunge, after which its back is exposed for 1.5 seconds.</li><li>Phase 3 (25%): two horizontal slashes in a row + lunge; the bridge gradually collapses, shrinking the arena.</li></ol>` },
      steps: ["List the skills the chapter teaches", "Design 3 enemies, each asking one question", "Design a 3-phase boss", "Note the telegraph for each dangerous attack"],
      fields: [["Skills the chapter teaches", ""], ["3 enemies and their questions", ""], ["Boss: 3 phases and telegraphs", ""]],
      check: ["No two enemies ask the same question", "Every dangerous attack has a telegraph", "The boss only uses taught skills"]
    }
  },
  cb3: {
    time: "50 min",
    title: "Balancing combat with formulas",
    summary: "Armour, critical hits, TTK and counter matrices: turn “feels a bit strong” into numbers you can check.",
    goals: ["Use damage reduction formulas", "Calculate expected damage with crits", "Build a counter matrix"],
    body: `
<h3>A common armour formula</h3>
<p>Damage reduction = Armour / (Armour + K). With K = 100: 100 armour reduces damage by 50%, 200 armour by 67%. Advantages: it never reaches 100%, and each extra point of armour is worth a little less.</p>
<h3>Expected damage</h3>
<p>Expected = Damage × (1 + Crit chance × (Crit multiplier − 1)). Example: 100 damage, 20% crit, x2 → 120 on average. Compare weapons using this number rather than base damage.</p>
<h3>TTK</h3>
<p>TTK = Target health / Effective DPS. Set a TTK target for the feel you want: tactical shooters 0.3–0.6 seconds, action RPGs 3–10 seconds against regular enemies.</p>
<h3>Counter matrix</h3>
<table><tr><th>Attack \\ Defence</th><th>Heavy</th><th>Fast</th><th>Ranged</th></tr>
<tr><td>Heavy</td><td>1.0</td><td>1.3</td><td>0.8</td></tr><tr><td>Fast</td><td>0.8</td><td>1.0</td><td>1.3</td></tr><tr><td>Ranged</td><td>1.3</td><td>0.8</td><td>1.0</td></tr></table>
<p>Each row has one advantage and one disadvantage: no choice always wins.</p>`,
    takeaways: ["Armour / (Armour + K) has diminishing returns and never hits 100%", "Compare using expected damage", "A counter matrix stops one choice from dominating"],
    exercise: "Build a table for 4 weapons (damage, speed, crit) and 3 armour types. Calculate expected DPS after armour and TTK for each pair, and adjust so every weapon is best against at least one armour type.",
    quiz: [
      { q: "With Armour/(Armour+100), how much damage does 100 armour reduce?", o: ["100%", "50%", "10%", "25%"], e: "100 / (100 + 100) = 0.5." },
      { q: "100 damage, 25% crit, x2 multiplier. Expected damage?", o: ["100", "125", "150", "200"], e: "100 × (1 + 0.25 × 1) = 125." }
    ],
    practice: {
      ex: { title: "Checking weapons with TTK", html: `<p>Enemy with 500 health, 100 armour (50% reduction). Sword: 50 DMG × 2 hits/second, 20% crit x2 → expected DPS 120 → 60 after armour → TTK 8.3 seconds. Hammer: 150 DMG × 0.6 hits/second, 5% crit → DPS 94.5 → 47 after armour → TTK 10.6 seconds. The hammer is weaker → give it “30% armour penetration”.</p>` },
      steps: ["Choose a K value for the armour formula", "Enter 4 weapons and 3 armour types", "Calculate expected DPS after armour and TTK for each pair", "Adjust so every weapon wins at least one pairing"],
      fields: [["K value and reasoning", ""], ["Weapon × armour table (TTK)", ""], ["Adjustments and reasoning", ""]],
      check: ["Uses expected damage", "Every weapon is best in at least one situation", "Changes are explained with numbers"]
    }
  },
  ec1: {
    time: "50 min",
    title: "Modelling an economy in a spreadsheet",
    summary: "Build a source–sink model per player segment to forecast before launch.",
    goals: ["Build a source–sink table per hour of play", "Simulate by player segment", "Read the signs of inflation and deflation"],
    body: `
<h3>Structure of a model</h3>
<ol><li><b>Segments</b>: light, average and heavy players (hours/day, behaviour).</li>
<li><b>Sources</b>: each with an amount per hour or per action, and a frequency.</li>
<li><b>Sinks</b>: mandatory spending (repairs) and voluntary spending (decorations).</li>
<li><b>Daily balance</b>: accumulated for each segment.</li></ol>
<h3>Two quick-read metrics</h3>
<ul><li><b>Sink/source ratio</b>: staying below 0.7 is a sign of inflation; above 1 means players are always short of money (deflation, discouraging).</li>
<li><b>The day N a target item becomes affordable</b>: compared with the intended design.</li></ul>
<h3>Wrong models are still useful</h3>
<p>No model is fully right. Its value is pointing out the <b>most sensitive assumption</b>: if raising a source by 10% makes inflation arrive a week earlier, that's what to watch after launch.</p>`,
    takeaways: ["Model by segment, not the average player", "The sink/source ratio is the quick metric", "Find the most sensitive assumption"],
    exercise: "Build a 60-day model for an RPG: 3 segments, 4 sources, 4 sinks. Find the most sensitive assumption by changing each parameter by ±20%.",
    quiz: [
      { q: "What does a sustained sink/source ratio of 0.5 indicate?", o: ["Deflation", "Inflation", "A perfect economy", "Nothing"], e: "Twice as much money comes in as goes out, and it piles up." },
      { q: "Why model by segment?", o: ["It looks nicer", "Heavy and light players have very different economic experiences", "Because there's no data", "It isn't necessary"], e: "Averages hide the players at both ends." }
    ],
    practice: {
      ex: { title: "Sensitivity analysis", html: `<table><tr><th>Change</th><th>Inflation day (heavy players)</th></tr><tr><td>Baseline</td><td>Day 24</td></tr><tr><td>Gold drops +20%</td><td>Day 17</td></tr><tr><td>Repair fees +20%</td><td>Day 29</td></tr><tr><td>Daily quests +20%</td><td>Day 23</td></tr></table><p>Conclusion: gold drops are the most sensitive assumption and should be watched first.</p>` },
      steps: ["Define 3 player segments", "List 4 sources and 4 sinks with numbers", "Calculate the 60-day balance for each segment", "Change each parameter by ±20% and record the results"],
      fields: [["Player segments", ""], ["Sources and sinks (numbers)", ""], ["Sensitivity results and conclusion", ""]],
      check: ["At least 3 segments", "A sink/source ratio for each segment", "Identifies the most sensitive assumption"]
    }
  },
  ec2: {
    time: "45 min",
    title: "Pricing and reward pacing",
    summary: "Value in hours of play, fixed and variable reward schedules, and keeping rewards meaningful.",
    goals: ["Price in hours of play", "Tell reward schedules apart", "Use anchoring responsibly"],
    body: `
<h3>The common unit: hours of play</h3>
<p>Convert every price into “how many minutes of play”. A 3,000-gold sword for a player earning 1,000 gold/hour costs 3 hours of work. The design question: is this item <b>worth 3 hours</b> to the player?</p>
<h3>Reward schedules</h3>
<ul><li><b>Fixed</b>: finish 10 matches, get a chest. Predictable, creates clear goals.</li>
<li><b>Variable</b>: every match has a chance to drop loot. Compelling, but overused it easily becomes compulsive.</li>
<li><b>Combined</b>: random drops + a guarantee after N tries (pity) is a good balance.</li></ul>
<h3>Anchoring</h3>
<p>Players judge value against the item next to it. A 5,000-gold item makes a 3,000-gold item look reasonable. Use it to help players understand the value scale, never to hide the real price.</p>`,
    takeaways: ["Price in hours of play", "Combine fixed and variable rewards with pity", "Anchor to clarify, not to mislead"],
    exercise: "Price 10 shop items in a game in “hours of play”, and design a reward schedule for the daily mode with a fixed part and a variable part.",
    quiz: [
      { q: "Why convert prices into hours of play?", o: ["To make prices look nice", "To compare them with the effort players put in", "Because of the law", "It isn't necessary"], e: "Players perceive prices in terms of the time they spent." },
      { q: "Which reward schedule is predictable and creates clear goals?", o: ["Variable", "Fixed", "Completely random", "No rewards"], e: "Players know exactly what to do to earn it." }
    ],
    practice: {
      ex: { title: "Pricing in hours of play", html: `<p>Income: 1,000 gold/hour. Health potion 50 (3 minutes) · Steel sword 3,000 (3 hours) · Rare cloak 12,000 (12 hours, a week-long goal). Daily chest: a fixed 200 gold + a 10% chance of a gem, guaranteed after 7 days.</p>` },
      steps: ["Determine the average player's income per hour", "Price 10 items in hours of play", "Design the daily reward schedule", "Check which items are “not worth” the time"],
      fields: [["Income/hour and assumptions", ""], ["10 items: price · hours of play · reasoning", ""], ["Daily reward schedule", ""]],
      check: ["Every price is converted to hours of play", "There are both short- and long-term goals", "The variable part has a guarantee"]
    }
  },
  ec3: {
    time: "45 min",
    title: "Running an economy after launch",
    summary: "Metrics to watch, signs of bots, and how to adjust a live economy without enraging players.",
    goals: ["Choose a set of economy metrics", "Recognise bots and exploits", "Adjust the economy according to a plan"],
    body: `
<h3>Metrics to watch</h3>
<ul><li><b>Total money in the game</b> by day.</li>
<li><b>Median wealth</b> (not the mean) of active players.</li>
<li><b>Sink/source ratio</b> by day.</li>
<li><b>Market prices</b> of 10 reference items.</li>
<li><b>Wealth inequality</b>: what % of all money the top 1% holds.</li></ul>
<h3>Signs of bots</h3>
<p>Accounts playing 20 hours a day, repeating exactly the same routes, transferring all their assets to one other account. Bots make sources spike and market prices fall.</p>
<h3>Adjusting without outrage</h3>
<ul><li>Prefer <b>adding attractive sinks</b> over cutting sources.</li>
<li>Announce in advance and explain why.</li>
<li>Change in small steps, measure, then change again.</li></ul>`,
    takeaways: ["Use the median, not the mean", "Bots raise sources and lower market prices", "Add attractive sinks before cutting sources"],
    exercise: "Design an economy dashboard: 6 metrics, an alert threshold for each, and a response plan for when each threshold is crossed.",
    quiz: [
      { q: "Why use median wealth instead of the mean?", o: ["It's easier to calculate", "The mean is skewed by a few extremely rich players", "There's no difference", "Regulations require it"], e: "A few rich accounts (or bots) distort the mean." },
      { q: "The adjustment that usually causes the least outrage is?", o: ["Suddenly cutting sources", "Adding attractive sinks", "Deleting players' money", "Doing nothing"], e: "Players willingly spend money on things they want." }
    ],
    practice: {
      ex: { title: "Alert thresholds", html: `<table><tr><th>Metric</th><th>Threshold</th><th>Response</th></tr><tr><td>Sink/source</td><td>&lt; 0.6 for 7 days</td><td>Open a limited decoration event</td></tr><tr><td>Ore price</td><td>Falls &gt; 40% in 3 days</td><td>Check for bots in the mining area</td></tr><tr><td>Top 1% holds</td><td>&gt; 30% of all money</td><td>Review end-game rewards</td></tr></table>` },
      steps: ["Choose 6 metrics", "Set an alert threshold for each metric", "Write the response when a threshold is crossed", "Write a sample announcement to players about one change"],
      fields: [["6 metrics and thresholds", ""], ["Response plan", ""], ["Sample announcement to players", ""]],
      check: ["Uses the median", "Every threshold has a concrete response", "The announcement explains why the change is made"]
    }
  }
});
