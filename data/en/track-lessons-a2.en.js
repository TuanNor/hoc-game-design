// English content: in-depth track lessons (Monetization & LiveOps, Level, Encounter & AI).
window.GD_EN = window.GD_EN || {};
GD_EN.trackLessons = GD_EN.trackLessons || {};

Object.assign(GD_EN.trackLessons, {
  mo1: {
    time: "45 min",
    title: "A game's business metrics",
    summary: "DAU, retention, conversion, ARPDAU, LTV: read them and connect them to design decisions.",
    goals: ["Understand and calculate the main metrics", "Connect metrics to features", "Avoid optimising one metric at the expense of the experience"],
    body: `
<h3>The main metrics</h3>
<ul><li><b>DAU / MAU</b>: daily / monthly active players. A high DAU/MAU = frequent play.</li>
<li><b>Retention D1/D7/D30</b>: % of players who come back.</li>
<li><b>Conversion</b>: % of players who have ever paid.</li>
<li><b>ARPDAU</b>: average revenue per daily active player.</li>
<li><b>ARPPU</b>: average revenue per paying player.</li>
<li><b>LTV</b>: the average total revenue one player brings in over their lifetime.</li></ul>
<h3>A simple estimate</h3>
<p>LTV ≈ ARPDAU × average number of active days. Active days depend heavily on retention: raising D30 is usually worth more than raising prices.</p>
<h3>Connecting to design</h3>
<p>Low D1 retention → look at the FTUE. Low D7 → the meta loop is weak. Low conversion but high ARPPU → there's no small bundle for first-time payers.</p>
<div class="callout">Optimising one metric at any cost (for example, pressuring purchases) usually drags down retention and, later, LTV too.</div>`,
    takeaways: ["LTV depends heavily on retention", "Each metric points to a part of the design", "Don't optimise one metric at any cost"],
    exercise: "Given: DAU 50,000, conversion 3%, ARPPU $8/month, D30 8%. Calculate monthly revenue and ARPDAU, and propose 2 design changes that could improve LTV, with the metric you would track for each.",
    quiz: [
      { q: "Low D1 retention usually points to a problem where?", o: ["The meta loop", "The first-time experience (FTUE)", "The shop", "The season"], e: "Day one depends on first impressions." },
      { q: "What is ARPPU?", o: ["Revenue per player", "Revenue per paying user", "Number of payers", "Profit"], e: "Average Revenue Per Paying User." }
    ],
    practice: {
      ex: { title: "Reading the numbers", html: `<p>DAU 50,000 · conversion 3% → ~1,500 payers · ARPPU $8 → revenue ~$12,000/month · ARPDAU ≈ $12,000 / (50,000 × 30) ≈ $0.008. D30 is only 8% → prioritise the meta loop and weekly events before adding new bundles.</p>` },
      steps: ["Calculate monthly revenue and ARPDAU", "Diagnose the weak points from the metrics", "Propose 2 design changes", "Choose a metric to track for each change"],
      fields: [["Calculations", ""], ["Diagnosis", ""], ["2 proposals + tracking metrics", ""]],
      check: ["Calculations use the right units", "Proposals target the real weak point", "There is a metric to measure the result"]
    }
  },
  mo2: {
    time: "45 min",
    title: "Event design and the live ops calendar",
    summary: "Types of events, calendar rhythm, and how to make new events without a lot of new content.",
    goals: ["Classify events", "Plan a live ops calendar with rhythm", "Reuse content smartly"],
    body: `
<h3>Types of events</h3>
<ul><li><b>Collection</b>: do quests for event items and exchange them for rewards.</li>
<li><b>Competition</b>: time-limited leaderboards.</li>
<li><b>Community</b>: the whole server contributes to unlock shared rewards.</li>
<li><b>Special rules</b>: modes that change the rules (bows only, low gravity).</li>
<li><b>New content</b>: story chapters, time-limited bosses.</li></ul>
<h3>Calendar rhythm</h3>
<p>Alternate heavy and light events. Don't stack two time-hungry events at once. Include “rest” weeks so players don't burn out.</p>
<h3>Reuse</h3>
<p>Special rules and re-theming let you create new events from old levels. A good event framework can be used all year, swapping only the data and the visuals.</p>`,
    takeaways: ["Each event type feeds a different motivation", "Alternate heavy and light, with rest weeks", "Reuse event frameworks, swap the data"],
    exercise: "Plan a 12-week live ops calendar for a game: note the event type each week, how heavy/light it is, the reused content and the target metric.",
    quiz: [
      { q: "A server-wide event where everyone contributes to unlock rewards feeds which motivation?", o: ["Competition", "Community connection", "Collecting", "Relaxation"], e: "Players work towards a shared goal together." },
      { q: "Why does the calendar need “rest” weeks?", o: ["To save money", "To avoid player burnout", "Because of the servers", "It doesn't"], e: "Constant pressure makes players quit." }
    ],
    practice: {
      ex: { title: "The first 4 weeks of the calendar", html: `<table><tr><th>Week</th><th>Event</th><th>Heavy/light</th><th>Reuse</th></tr><tr><td>1</td><td>Lantern collection</td><td>Light</td><td>Old map, new items</td></tr><tr><td>2</td><td>Limited-time boss</td><td>Heavy</td><td>Old boss + new rules</td></tr><tr><td>3</td><td>Rest (login rewards)</td><td>Very light</td><td>—</td></tr><tr><td>4</td><td>Leaderboard race</td><td>Heavy</td><td>Existing mode</td></tr></table>` },
      steps: ["Choose the game and audience", "Plan 12 weeks of events", "Mark heavy/light and check the rhythm", "Note a target metric for each event"],
      fields: [["Game and audience", ""], ["12-week calendar", "Week · event · heavy/light · reuse"], ["Target metrics", ""]],
      check: ["Back-to-back heavy weeks happen at most twice", "At least 1 rest week", "At least half the events reuse content"]
    }
  },
  mo3: {
    time: "45 min",
    title: "Responsible shops and offers",
    summary: "Shop layout, starter packs, price points, and the regulations you need to know about random items.",
    goals: ["Design the layout and price points", "Design transparent offers", "Know the basic loot box regulations"],
    body: `
<h3>Shop layout</h3>
<ul><li>A rotating featured section (seasonal cosmetics).</li><li>Currency bundles at 4–6 price points.</li><li>Permanent items: battle pass, convenience bundles.</li></ul>
<h3>Starter packs</h3>
<p>A low-priced bundle for players who have never paid, with clear value, purchasable only once. The goal: let players try paying at low risk, not pressure them.</p>
<h3>Transparency</h3>
<ul><li>Show the real-money price next to the virtual currency.</li><li>Currency bundles don't leave odd leftover balances that “force” another purchase.</li><li>Publish the odds of random items.</li></ul>
<h3>Regulations to know</h3>
<p>Some documented milestones: Apple has required App Store apps to disclose the odds of items in random boxes since 2017, Google Play since 2019. China has required odds disclosure since around 2016–2017. In 2018 the Belgian Gaming Commission concluded that paid loot boxes are illegal gambling. Rules differ by country and are still changing, and many places have specific rules for minors. Always check the current regulations of your launch markets with your legal team.</p>`,
    takeaways: ["Starter packs: cheap, clear, once only", "Don't create leftover balances that force more purchases", "Check loot box regulations per market"],
    exercise: "Design the shop for a mobile game: 5 currency bundle tiers, 1 starter pack, 3 featured items. Check it against the transparency list and note the regulations to ask legal about.",
    quiz: [
      { q: "A currency bundle that leaves an unusable leftover balance is?", o: ["Good design", "A dark pattern", "A battle pass", "Pity"], e: "It pushes players to buy more to use up the balance." },
      { q: "The good purpose of a starter pack is?", o: ["Forcing players to pay", "Letting new players try paying at low risk with clear value", "Selling power", "Replacing the battle pass"], e: "Clear value and a one-time offer build trust." }
    ],
    practice: {
      ex: { title: "Checking currency bundles", html: `<p>An item costs 120 gems and the smallest bundle is 100 gems → the player must buy 2 bundles and is left with 80. Fix: add a 120 bundle, or price items as multiples of the bundles.</p>` },
      steps: ["Design 5 currency bundle tiers", "Price the featured items", "Check leftover balances for each item", "List the regulations to ask about"],
      fields: [["5 currency bundles (real price · amount)", ""], ["Starter pack and 3 featured items", ""], ["Transparency and regulation check", ""]],
      check: ["No item forces a leftover balance", "Real prices are clearly shown", "Notes on market regulations"]
    }
  },
  lv1: {
    time: "50 min",
    title: "From paper map to a correctly scaled blockout",
    summary: "Measure the character before building the level: jump height, run speed, door width.",
    goals: ["Build a metrics table", "Build blockouts at the right scale", "Use a grid and colour conventions"],
    body: `
<h3>Metrics table</h3>
<table><tr><th>Parameter</th><th>Example</th></tr>
<tr><td>Character height</td><td>1.8 m</td></tr><tr><td>Maximum jump height</td><td>1.2 m</td></tr>
<tr><td>Maximum jump distance</td><td>4 m</td></tr><tr><td>Run speed</td><td>6 m/second</td></tr>
<tr><td>Minimum door</td><td>1.5 × 2.5 m</td></tr><tr><td>Corridor</td><td>≥ 3 m (combat ≥ 6 m)</td></tr>
<tr><td>Low / high cover</td><td>1 m / 2 m</td></tr></table>
<p>Every level is built to this table. With a 4 m jump, a 3.5 m gap is “yes” and a 4.5 m gap is “no”; don't make a 4 m gap that leaves players unsure.</p>
<h3>Blockout colour conventions</h3>
<p>Grey: walls, floors · Yellow: climbable · Red: danger · Green: critical path · Blue: interactive. It lets playtesters and teammates read your intent.</p>
<h3>Measuring time</h3>
<p>At 6 m/second, a 60 m corridor takes 10 seconds. Calculate travel times between points to control pacing.</p>`,
    takeaways: ["Build the metrics table before building", "Avoid ambiguous gaps right at the threshold", "Use colour conventions in blockouts"],
    exercise: "Build a metrics table for a character in a game of your choice, then draw a scaled map (or build a blockout) of a 50×50 m area with a critical path, a side path and a secret.",
    quiz: [
      { q: "Maximum jump distance is 4 m. Which gap should you avoid?", o: ["2 m", "3.5 m", "4 m", "6 m"], e: "Right at the threshold is ambiguous: sometimes you make it, sometimes you don't." },
      { q: "Why use colour conventions in blockouts?", o: ["For looks", "To read intent: climbable, dangerous, interactive", "The engine requires it", "To save memory"], e: "Colour communicates function before real art exists." }
    ],
    practice: {
      ex: { title: "The “Stone Yard” area, 50×50 m", html: `<p>The critical path (green) runs diagonally for 70 m ≈ 12 seconds. A side path goes over the rooftops (yellow, climbable at 2 points 1 m high). Secret: a 3.5 m gap behind the water tower leads to a chest. 2 m high cover placed every 8–10 m along the critical path.</p>` },
      steps: ["Build a metrics table with 7 parameters", "Draw a scaled map of a 50×50 m area", "Apply the colour conventions", "Calculate travel times on the critical and side paths"],
      fields: [["Metrics table", ""], ["Map description (critical path, side path, secret)", ""], ["Travel times", ""]],
      check: ["Every gap and step is clearly above or below the threshold", "Uses colour conventions", "Calculates travel times"]
    }
  },
  lv2: {
    time: "45 min",
    title: "Spatial language: layout and guidance",
    summary: "Linear, loops, hub-and-spoke; reveals; locks and keys.",
    goals: ["Choose a suitable layout", "Design reveal moments", "Use locks, keys and shortcuts"],
    body: `
<h3>Layout types</h3>
<ul><li><b>Linear</b>: good pacing control, little freedom.</li>
<li><b>Loop</b>: go round, then open a shortcut back to the start; great for hard games.</li>
<li><b>Hub-and-spoke</b>: a central area connects the branches; players choose the order.</li>
<li><b>Open</b>: high freedom; needs strong landmarks for orientation.</li></ul>
<h3>Reveals</h3>
<p>Passing through a narrow, dark corridor that opens onto a vast space with the distant goal in view: that's the moment players remember. Use spatial “compression and release”.</p>
<h3>Locks, keys and shortcuts</h3>
<p>The locked door is seen early, the key is far away, and coming back to open the door creates a shortcut. Players feel the world is connected and that they have “conquered” it.</p>`,
    takeaways: ["Each layout trades freedom for control", "Compressing then releasing space creates reveals", "Shortcuts opened from the far side feel like conquest"],
    exercise: "Design a loop-shaped area: start point, the loop, a shortcut opened from the far side, a reveal moment and a lock-and-key pair.",
    quiz: [
      { q: "Which layout suits a shortcut opened from the far side best?", o: ["Linear", "Loop", "Empty space", "Straight corridor"], e: "A loop brings players back near the start." },
      { q: "What does “compression and release” create?", o: ["Collision bugs", "A memorable reveal moment", "Lower performance", "More enemies"], e: "Spatial contrast makes the opening-up moment memorable." }
    ],
    practice: {
      ex: { title: "The “Mountain Monastery” loop", html: `<p>Start at the gate → see a locked iron door on the right → loop round through the tunnels (narrow, dark) → climb the bell tower: a reveal of the whole valley and the target castle → pick up the key in the tower → go down the stairs and open the iron door from the inside → right back at the gate.</p>` },
      steps: ["Draw the loop and the start point", "Place a locked door that's visible early", "Design the compression–release stretch for the reveal", "Place a shortcut that opens back to the start"],
      fields: [["Description of the loop", ""], ["Reveal moment", ""], ["Lock, key and shortcut", ""]],
      check: ["The locked door is seen before the key", "The shortcut cuts the distance significantly", "The reveal shows the next goal"]
    }
  },
  lv3: {
    time: "50 min",
    title: "Combat spaces and multiplayer maps",
    summary: "Cover, flanking routes, sight lines, choke points, spawn points and map balance.",
    goals: ["Design combat spaces", "Control sight lines and choke points", "Balance a map for two teams"],
    body: `
<h3>Good combat spaces</h3>
<ul><li>Cover thick enough but not sealed: there's always an angle to shoot from.</li>
<li>At least 2 flanking routes.</li>
<li>Changes in height: high ground is strong but exposed.</li>
<li>Enemies shouldn't appear behind the player without warning.</li></ul>
<h3>Sight lines and choke points</h3>
<p>Long sight lines reward long-range weapons; tight corners reward close combat. A choke point is where fighting concentrates: it needs at least one alternative route so it can't be “locked down”.</p>
<h3>Multiplayer maps</h3>
<ul><li><b>Symmetric</b>: easy to balance, suits competition.</li>
<li><b>Asymmetric</b>: more interesting, needs win/loss data per side.</li>
<li>Time from spawn to the combat zones: the two sides shouldn't differ by more than 1–2 seconds.</li></ul>`,
    takeaways: ["Always at least 2 flanking routes", "Choke points need alternative routes", "Measure spawn-to-combat travel time"],
    exercise: "Design a 3-lane map for a 5v5 shooter: spawn points, 3 main combat zones, choke points, flanking routes and a table of travel times for both sides.",
    quiz: [
      { q: "A choke point with no alternative route leads to?", o: ["More tense matches", "The defending side locking the match down", "No effect", "More visibility"], e: "The attackers have no other option." },
      { q: "The key metric when balancing an asymmetric map?", o: ["Number of trees", "Win rate per side and travel times", "Colours", "Sound"], e: "The data shows which side has the advantage." }
    ],
    practice: {
      ex: { title: "Travel time table", html: `<table><tr><th>From spawn to</th><th>Team A</th><th>Team B</th></tr><tr><td>Left lane</td><td>9 seconds</td><td>10 seconds</td></tr><tr><td>Middle</td><td>12 seconds</td><td>12 seconds</td></tr><tr><td>Right lane</td><td>10 seconds</td><td>9 seconds</td></tr></table><p>Difference ≤ 1 second, team A is faster on the left, team B on the right: balanced.</p>` },
      steps: ["Draw 3 lanes and the spawn points", "Place 3 combat zones and choke points", "Add a flanking route for each choke point", "Calculate travel times for both sides"],
      fields: [["Map description and the 3 lanes", ""], ["Choke points and flanking routes", ""], ["Travel time table", ""]],
      check: ["Every choke point has an alternative route", "Time differences ≤ 2 seconds", "Has both long sight lines and tight corners"]
    }
  },
  en1: {
    time: "40 min",
    title: "Enemy rosters: roles and combinations",
    summary: "Build a “periodic table” of enemies, then combine them to create new challenges without new enemies.",
    goals: ["Assign roles to enemies", "Combine roles into encounters", "Calculate a difficulty “budget” for a fight"],
    body: `
<h3>Common roles</h3>
<ul><li><b>Grunt</b>: weak, numerous, fills space.</li><li><b>Tank</b>: slow, tough, blocks the way.</li>
<li><b>Ranged</b>: forces the player to move.</li><li><b>Harasser</b>: fast, strikes while the player is busy.</li>
<li><b>Support</b>: heals and buffs allies; must be prioritised.</li><li><b>Elite</b>: a mini-boss.</li></ul>
<h3>Combinations create new challenges</h3>
<p>Tank in front + ranged behind = the player has to flank. Support + grunts = the player has to find and prioritise the target. Ten enemies can create dozens of different situations.</p>
<h3>Difficulty budget</h3>
<p>Give each type points (grunt 1, ranged 2, tank 3, support 3, elite 6). An early-chapter fight has a budget of 6, a late-chapter fight 15. This keeps difficulty consistent.</p>`,
    takeaways: ["Each role forces the player to do something different", "Combinations create new challenges without new enemies", "A points budget keeps difficulty consistent"],
    exercise: "Design a roster of 6 enemies by role with budget points, then create 4 different encounters with the same budget of 10 and describe what each one forces the player to do.",
    quiz: [
      { q: "What does “tank in front + ranged behind” force the player to do?", o: ["Stand still", "Flank or prioritise the targets behind", "Run away", "Nothing"], e: "Attacking the tank head-on is very inefficient." },
      { q: "What does a difficulty budget help with?", o: ["Saving money", "Keeping difficulty consistent between fights", "More enemies", "Fewer bugs"], e: "Fights with the same budget have similar difficulty." }
    ],
    practice: {
      ex: { title: "4 encounters, budget 10", html: `<ol><li>Tank + 2 ranged + grunts = 3+4+1+… → flank.</li><li>Support + 7 grunts → find and prioritise.</li><li>2 harassers + 2 tanks → keep your distance, don't get trapped.</li><li>Elite + 2 grunts + ranged → control the crowd around the mini-boss.</li></ol>` },
      steps: ["Design 6 enemies with roles and points", "Create 4 encounters with the same budget of 10", "Note the behaviour each encounter forces", "Check: which encounters are too similar?"],
      fields: [["6 enemies (role · points · behaviour)", ""], ["4 encounters", ""], ["Overlapping encounters and how to fix them", ""]],
      check: ["Each enemy has a different role", "Encounters match the budget", "Each encounter forces a different behaviour"]
    }
  },
  en2: {
    time: "50 min",
    title: "Behaviour AI: state machines and behavior trees",
    summary: "Perception, decision-making, action; and why “fair” AI matters more than “smart” AI.",
    goals: ["Describe AI with a state machine", "Read and write simple behavior trees", "Design AI that is fair to the player"],
    body: `
<h3>The three layers of AI</h3>
<ol><li><b>Perception</b>: sight (angle, range), hearing (sound radius), remembering the last known position.</li>
<li><b>Decision</b>: what to do based on that information.</li><li><b>Action</b>: move, attack, take cover.</li></ol>
<h3>Behavior trees</h3>
<p>The tree is made of nodes: <b>Selector</b> (try each in turn, stop at the first that succeeds), <b>Sequence</b> (do each in turn, stop if a step fails), and <b>Actions/Conditions</b> at the leaves.</p>
<pre>Selector
├─ Sequence: [Health &lt; 30%] → [Find cover] → [Heal]
├─ Sequence: [Sees player] → [In range] → [Attack]
└─ [Patrol]</pre>
<h3>Fair AI</h3>
<ul><li><b>Attack tokens</b>: only 2–3 enemies may attack at once; the rest circle around.</li>
<li>Enemies signal when they spot the player (a shout, a “!” marker).</li>
<li>Deliberately miss the first shot so players know they're being targeted.</li></ul>`,
    takeaways: ["Perception – Decision – Action", "Selectors choose, Sequences chain", "Fair AI: limit attack tokens, signal clearly"],
    exercise: "Write a behavior tree for a guard: patrols, investigates noises, raises the alarm and attacks on seeing the player, retreats when low on health. Add 2 fairness rules.",
    quiz: [
      { q: "How does a Selector node work?", o: ["Runs all children", "Tries each in turn and stops at the first success", "Picks one at random", "Loops forever"], e: "A Selector is like “or”: it finds the first viable option." },
      { q: "Limiting how many enemies attack at once is meant to?", o: ["Reduce CPU load", "Keep fights fair and readable", "Make the AI dumber", "Save animations"], e: "Players can handle the pressure and feel they have a chance." }
    ],
    practice: {
      ex: { title: "A guard's tree (simplified)", html: `<pre>Selector
├─ Sequence: [Health &lt; 25%] → [Run to the nearest ally]
├─ Sequence: [Sees player] → [Shout alarm] → [Request attack token] → [Attack]
├─ Sequence: [Hears noise] → [Go to the location] → [Search for 5 seconds]
└─ [Patrol between points]</pre>` },
      steps: ["List the guard's senses (sight, hearing)", "Write the behavior tree in priority order", "Add 2 fairness rules", "“Run” the tree yourself through 3 situations"],
      fields: [["Perception (view angle, range, hearing radius)", ""], ["Behavior tree", "Selector / Sequence …"], ["Fairness rules and 3 test situations", ""]],
      check: ["A sensible priority order (survival first)", "Signals when the player is spotted", "Limits attack tokens"]
    }
  },
  en3: {
    time: "45 min",
    title: "Staging encounters and intensity pacing",
    summary: "Waves, spawn points, intensity curves, and an AI “director” that adapts to the player.",
    goals: ["Draw an intensity curve for a fight", "Design waves and spawn points", "Understand AI director systems"],
    body: `
<h3>Intensity curves</h3>
<p>Every fight has a rhythm: a light opening → building up → climax → release. Measure intensity as the budget of active enemies over time.</p>
<h3>Waves and spawn points</h3>
<ul><li>Enemies spawn out of sight but with a signal (a door opening, a sound).</li>
<li>A new wave starts when the old one is nearly gone (for example 2 left), without waiting for a full clear, to keep the rhythm.</li>
<li>No spawning behind the player unless it's deliberate and telegraphed.</li></ul>
<h3>AI directors</h3>
<p>The system tracks the player's “stress” (health, ammo, recent damage taken). Stress too high → fewer waves, drop items. Too low → more pressure. Each playthrough differs while the rhythm holds.</p>`,
    takeaways: ["Fights have a rhythm: light – build – climax – release", "New waves overlap old ones to keep the rhythm", "An AI director adapts to stress"],
    exercise: "Stage a 3-minute fight: draw the intensity curve in 30-second steps, design 4 waves with spawn points and trigger conditions, plus rules for a simple AI director.",
    quiz: [
      { q: "Why should a new wave start before the old one is fully cleared?", o: ["To make it harder", "To keep the rhythm and avoid dead time", "To save memory", "No reason"], e: "Gaps between waves kill the tension." },
      { q: "What does an AI director do when the player is too stressed?", o: ["Add enemies", "Reduce pressure, drop items", "End the game", "Nothing"], e: "It keeps the player in the flow zone." }
    ],
    practice: {
      ex: { title: "A 3-minute “Hold the Gate” fight", html: `<p>0:00–0:30 budget 4 (grunts, left door). 0:30–1:30 wave 2 when ≤ 2 remain: tank + ranged from the tower. 1:30–2:30 climax: an elite breaks through the right gate. 2:30–3:00 release: the grunts flee, an ammo crate drops. Director: player health &lt; 30% → delay the next wave by 10 seconds.</p>` },
      steps: ["Draw the intensity curve in 30-second steps", "Design 4 waves and spawn points", "Write the trigger condition for each wave", "Write 2 AI director rules"],
      fields: [["Intensity curve", "0:00–0:30: … "], ["4 waves: makeup · spawn point · trigger", ""], ["AI director rules", ""]],
      check: ["All 4 beats: light – build – climax – release", "Spawn points have a warning signal", "Director rules are based on measurable values"]
    }
  }
});
