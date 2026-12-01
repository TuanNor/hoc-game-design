// English content: core path (4 tiers, 22 lessons). Merged over the Vietnamese data when the language is English.
window.GD_EN = window.GD_EN || {};

GD_EN.tiers = [
  { name: "Foundations", level: "Beginner", desc: "What a game is, what players want, and how to look at a game the way a designer does." },
  { name: "Building", level: "Intermediate", desc: "Turn ideas into mechanics, documents, levels and numbers you can test." },
  { name: "Systems", level: "Advanced", desc: "Design connected systems, economies, probability, game feel and data." },
  { name: "Leading", level: "Expert", desc: "Creative vision, live ops, multiplayer and leading a design team." }
];

GD_EN.lessons = {
  l01: {
    time: "20 min",
    title: "What does a game designer actually do?",
    summary: "Separate ideas from design, and understand where a designer sits in a game team.",
    goals: ["Understand a game designer's daily work", "Know who a designer works with", "Drop the myth that 'designer = the idea person'"],
    body: `
<h3>Ideas are cheap, design is expensive</h3>
<p>Everyone has game ideas. A designer's job is to turn an idea into <b>concrete rules</b> that can be built, can be measured, and make players want to come back. Most of a designer's time is not spent inventing something new but on <b>clarifying, cutting, testing and fixing</b>.</p>
<h3>A typical day</h3>
<ul>
<li>Write or update a feature document (spec) for programmers and artists to build from.</li>
<li>Tune numbers in spreadsheets: enemy health, damage, item prices, cooldowns.</li>
<li>Build a rough level (blockout) or hook data into the engine.</li>
<li>Play the new build, note problems, propose fixes.</li>
<li>Meet with programming, art, QA and production to agree on scope.</li>
</ul>
<h3>The designer sits between every discipline</h3>
<p>Programmers ask “exactly how does it work?”. Artists ask “what does the player need to see?”. Producers ask “how long will it take, what can we cut?”. The designer has to answer all three. That is why <b>clear communication</b> matters as much as creativity.</p>
<div class="callout">The core question of the job: <i>What is the player doing, what do they feel, and why do they want to keep going?</i></div>`,
    takeaways: ["A designer owns the player experience, not just the idea", "Most of the work is clarifying, measuring, testing and fixing", "Communication and documents are the main tools"],
    exercise: "Pick a game you played recently. Write 5 questions a programmer would ask if they had to rebuild one of its features (for example: jumping, opening a chest, upgrading).",
    quiz: [
      { q: "What takes up most of a game designer's time?", o: ["Coming up with new game ideas", "Clarifying, testing and fixing the design", "Drawing concept art", "Writing engine code"], e: "The idea is only the starting point; the value lies in clarifying and iterating." },
      { q: "Why is communication important for a designer?", o: ["Because designers must sell the game", "Because the designer is the bridge between disciplines", "Because designers write the marketing", "It isn't very important"], e: "A design only becomes real when others understand it correctly and can build it." }
    ]
  },
  l02: {
    time: "25 min",
    title: "What is a game: rules, goals and the core loop",
    summary: "The minimum ingredients of a game and the idea of a core loop.",
    goals: ["Know the 4 ingredients of a game", "Draw the core loop of a game", "Tell short, medium and long loops apart"],
    body: `
<h3>Four minimum ingredients</h3>
<ol>
<li><b>Goal</b>: what the player tries to achieve (win, survive, score).</li>
<li><b>Rules</b>: limits on how the goal can be reached. Rules create challenge.</li>
<li><b>Feedback</b>: the game tells players whether they are getting closer or further away.</li>
<li><b>Voluntary participation</b>: players accept the rules because they want to play.</li>
</ol>
<h3>The core loop</h3>
<p>The core loop is the sequence of actions the player repeats most. If this loop isn't fun, no amount of content will save the game.</p>
<div class="loop"><span>Explore</span><span>Fight</span><span>Get rewards</span><span>Upgrade</span></div>
<h3>Three loop rhythms</h3>
<ul>
<li><b>Seconds loop (micro)</b>: aim – shoot – hit. It defines how the controls feel.</li>
<li><b>Minutes loop (core)</b>: clear a room, win a match, finish a quest.</li>
<li><b>Hours/days loop (meta)</b>: unlock characters, build a base, climb a season rank.</li>
</ul>
<p>The bigger loops give players a <i>reason</i> to keep doing the smaller ones. The small loop must be fun on its own.</p>`,
    takeaways: ["Goal + rules + feedback + voluntary play = a game", "The core loop must be fun on its own", "The meta loop gives reasons, the micro loop gives feel"],
    exercise: "Draw the core loop (3–5 steps) of 3 games from 3 different genres. Mark which step is the seconds loop, the minutes loop and the meta loop.",
    quiz: [
      { q: "Which ingredient creates challenge in a game?", o: ["Goal", "Rules", "Graphics", "Sound"], e: "Rules limit how the goal can be reached, and that limitation creates challenge." },
      { q: "Unlocking a new character after many matches belongs to which loop?", o: ["Seconds loop", "Minutes loop", "Meta loop", "No loop"], e: "It is long-term progression that gives a reason to keep playing." }
    ]
  },
  l03: {
    time: "25 min",
    title: "MDA: Mechanics – Dynamics – Aesthetics",
    summary: "The most widely used framework for linking game rules to player emotions.",
    goals: ["Understand the three layers: Mechanics, Dynamics, Aesthetics", "Know why designers and players see a game from opposite ends", "Use the 8 kinds of aesthetics to describe design goals"],
    body: `
<h3>The three layers of MDA</h3>
<ul>
<li><b>Mechanics</b>: rules and data. Example: a gun holds 6 rounds and takes 2 seconds to reload.</li>
<li><b>Dynamics</b>: behaviour that emerges when players interact with the rules. Example: players hide behind walls to reload.</li>
<li><b>Aesthetics</b>: the emotional response the player gets. Example: tension, suspense.</li>
</ul>
<h3>Two directions</h3>
<p>Designers can only directly change <b>mechanics</b>. Players only experience <b>aesthetics</b>. So designers should start from the emotion they want and work backwards: what behaviour is needed, and which rules produce that behaviour.</p>
<h3>8 kinds of aesthetics (from the original paper)</h3>
<p>Sensation, Fantasy, Narrative, Challenge, Fellowship, Discovery, Expression, Submission.</p>
<div class="callout">Working backwards: want <b>tension</b> → players must <b>lack resources and make choices</b> → rules: scarce ammo, respawning enemies, no free saving.</div>`,
    takeaways: ["Designers tune mechanics, players feel aesthetics", "Design from the target emotion and work backwards", "Dynamics are the hardest to predict; you only see them by playtesting"],
    exercise: "Pick an emotion (for example: loneliness, greed, cooperation). Write 3 different mechanics that could create it and predict how players will behave.",
    quiz: [
      { q: "“Players start moving in groups to avoid ambushes” belongs to which layer?", o: ["Mechanics", "Dynamics", "Aesthetics", "Not part of MDA"], e: "It is behaviour emerging from the rules, so it is Dynamics." },
      { q: "Which layer can a designer change directly?", o: ["Aesthetics", "Dynamics", "Mechanics", "All three"], e: "Only rules and data are in the designer's hands; the other two are results." }
    ]
  },
  l04: {
    time: "30 min",
    title: "Players: motivation and flow",
    summary: "Why people play games: Bartle, self-determination theory (SDT) and flow.",
    goals: ["Know Bartle's 4 player types and their limits", "Understand the 3 psychological needs of SDT", "Explain flow in terms of difficulty and skill"],
    body: `
<h3>Four player types (Bartle)</h3>
<ul>
<li><b>Achiever</b>: likes achievements, levels, collecting.</li>
<li><b>Explorer</b>: likes discovering the world and the secrets of the system.</li>
<li><b>Socializer</b>: likes interacting with other people.</li>
<li><b>Killer</b>: likes competing and dominating others.</li>
</ul>
<p>This model was built for text-based online role-playing games (MUDs), so treat it as a hint, not a law. One person can have several motivations at once.</p>
<h3>Self-determination theory (SDT): three needs</h3>
<ul>
<li><b>Competence</b>: feeling that you are getting better.</li>
<li><b>Autonomy</b>: feeling that you get to choose.</li>
<li><b>Relatedness</b>: feeling connected to other people or characters.</li>
</ul>
<h3>Flow</h3>
<p>Flow is the state of deep immersion when the challenge matches the player's skill. Too hard → anxiety. Too easy → boredom. Good games raise difficulty along with skill, usually in waves: tense – rest – tenser.</p>
<div class="callout">Ask of every feature: which of the three SDT needs does it feed?</div>`,
    takeaways: ["Players have several overlapping motivations", "Competence – Autonomy – Relatedness are the three core needs", "Flow = challenge matching skill, rising in waves"],
    exercise: "Take a game you like. List 3 features and note which SDT need and which player type each feature serves.",
    quiz: [
      { q: "A player quits because the game is “too easy, boring”. They have left flow in which direction?", o: ["Challenge too high", "Challenge too low", "Lack of relatedness", "Lack of story"], e: "When skill far exceeds challenge, boredom follows." },
      { q: "Letting players choose between many ways to solve a level feeds which need?", o: ["Competence", "Autonomy", "Relatedness", "None"], e: "Real choice = a sense of autonomy." }
    ]
  },
  l05: {
    time: "35 min",
    title: "Paper prototypes and your first playtest",
    summary: "Test an idea in one hour with paper, pens and dice before writing a single line of code.",
    goals: ["Build a paper prototype", "Run a playtest without leading players", "Take notes and pull out the problems"],
    body: `
<h3>Why paper?</h3>
<p>Paper prototypes are cheap, fast and easy to change right at the table. They answer the most important question: <b>do these rules create interesting choices?</b> Even action games can test their strategy, economy or progression on paper.</p>
<h3>A 5-step process</h3>
<ol>
<li>Write <b>one question</b> the prototype must answer (for example: “is choosing between attack and defence tense?”).</li>
<li>Build the minimum: cards, tokens, a paper board, dice.</li>
<li>Play one round yourself and make the rules clear.</li>
<li>Let someone else play. <b>Explain nothing</b> beyond the written rules.</li>
<li>Note where they stop, ask questions, laugh, get bored or cheat.</li>
</ol>
<h3>Rules for observing a playtest</h3>
<ul>
<li>Watch what they do; don't fully trust what they say. Players are good at pointing out problems, but the fix is your job.</li>
<li>Don't defend your design.</li>
<li>Ask open questions: “What were you thinking just then?” instead of “That part was fun, right?”.</li>
</ul>`,
    takeaways: ["Every prototype answers one question", "Observe behaviour more than opinions", "Don't explain, don't defend"],
    exercise: "Make a 2-player paper game in 60 minutes using 20 cards and 1 die. Have 2 people play it, write down 5 observations and revise the rules once.",
    quiz: [
      { q: "During a playtest a player asks “what do I do now?”. What should you do?", o: ["Explain immediately", "Write it down and let them figure it out", "Stop the session", "Change the rules on the spot"], e: "The places where players get stuck are valuable data; explaining hides the problem." },
      { q: "A good prototype should start with what?", o: ["Beautiful graphics", "One specific question to answer", "A complete story", "A price list"], e: "The question tells you what minimum to build and when to stop." }
    ]
  },
  l06: {
    time: "30 min",
    title: "Analysing games like a designer",
    summary: "Play with intent: break the game into layers, take notes and write a deconstruction.",
    goals: ["Play games with a notebook", "Break a game into systems", "Write a short analysis with a clear argument"],
    body: `
<h3>Playing is different from analysing</h3>
<p>When you play, you feel. When you analyse, you ask <b>why you feel that way</b> and <b>which rule causes it</b>. Play naturally the first time, then replay a section and take notes.</p>
<h3>A quick analysis framework</h3>
<ol>
<li><b>Fantasy</b>: who does the game let me “be”?</li>
<li><b>Core loop</b>: what actions do I repeat?</li>
<li><b>Systems</b>: combat, economy, progression, social… which connect to which?</li>
<li><b>Difficulty & pacing</b>: when is it tense, when is it calm?</li>
<li><b>Onboarding</b>: how does the game teach me?</li>
<li><b>Retention</b>: why do I want to come back tomorrow?</li>
</ol>
<h3>Write with an argument</h3>
<p>A good analysis doesn't retell the game; it makes <b>one claim</b> and proves it. For example: “Slow health regeneration makes players pull back on their own, giving combat a rhythm with rest periods.” Then propose: if rule X changed, what would happen?</p>`,
    takeaways: ["Replay to analyse", "Break the game into systems and connect them", "An analysis needs a claim and a proposal"],
    exercise: "Write a 500-word analysis of one single system in a game (for example: health regeneration, locked doors). End with a proposed change and its predicted effect.",
    quiz: [
      { q: "What is the most important part of a game analysis?", o: ["Retelling the story", "Listing features", "A claim backed by evidence", "Giving the game a score"], e: "Analysis explains causes; it isn't a summary." },
      { q: "“Who does the game let me be?” asks about what?", o: ["Core loop", "Fantasy", "Economy", "Onboarding"], e: "Fantasy is the role or experience the game promises." }
    ]
  },
  l07: {
    time: "35 min",
    title: "Mechanics, systems and feedback loops",
    summary: "How mechanics connect into systems, and the two kinds of feedback loop.",
    goals: ["Tell mechanics and systems apart", "Spot positive and negative feedback loops", "Know when to use each"],
    body: `
<h3>From mechanics to systems</h3>
<p>A <b>mechanic</b> is a single rule (jump, buy, shoot). A <b>system</b> is several mechanics acting on shared resources and affecting each other. Good systems create <b>emergent situations</b> the designer never had to script.</p>
<h3>Positive feedback loops</h3>
<p>Whoever is winning finds it easier to keep winning. Example: defeat enemies → level up → defeat enemies faster. Effect: matches end quickly, players feel themselves grow stronger. Risk: the leader runs away with it, and losing players give up.</p>
<h3>Negative feedback loops</h3>
<p>They pull the game back towards balance. Example: in a racing game, the player in last place gets stronger items. Effect: the match stays tense to the end. Risk: skilled players feel punished.</p>
<h3>Combining the two</h3>
<ul>
<li>Early match: mild positive feedback so there is visible progress.</li>
<li>Mid match: negative feedback to keep comebacks possible.</li>
<li>Late match: positive feedback to settle the result clearly.</li>
</ul>
<div class="callout">Draw a system diagram: boxes = resources, arrows = mechanics that increase or decrease them. The (+) and (−) signs show which loops amplify themselves.</div>`,
    takeaways: ["System = several mechanics sharing resources", "Positive feedback amplifies, negative feedback balances", "Combine them deliberately by match phase"],
    exercise: "Draw the resource diagram of a strategy game or MOBA. Mark at least one positive and one negative loop, then propose a way to reduce the “lose early, lose for good” effect.",
    quiz: [
      { q: "“The leading team gets smaller kill bounties” is an example of?", o: ["Positive feedback", "Negative feedback", "Core loop", "Gacha"], e: "It pulls the match back towards balance." },
      { q: "What is the main risk of overly strong positive feedback?", o: ["Matches never end", "The leader runs away and losing players give up", "Players can't level up", "There is no risk"], e: "The snowball effect decides the match far too early." }
    ]
  },
  l08: {
    time: "30 min",
    title: "Difficulty, learning curves and pacing",
    summary: "Teach players through design, and orchestrate the rhythm of tension and rest.",
    goals: ["Apply introduce – practise – combine – test", "Design a wave-shaped difficulty curve", "Know the dials for tuning difficulty"],
    body: `
<h3>Four steps to teach a skill</h3>
<ol>
<li><b>Introduce</b> it in a safe space (you can't die).</li>
<li><b>Practise</b> it with low risk.</li>
<li><b>Combine</b> it with earlier skills.</li>
<li><b>Test</b> it: the final exam, often a boss or a hard level.</li>
</ol>
<h3>A wave-shaped curve</h3>
<p>Difficulty rises gradually but not evenly. After each peak there should be a quieter stretch for players to enjoy their new power. Each peak is a little higher than the last.</p>
<h3>Difficulty dials</h3>
<ul>
<li><b>Numbers</b>: health, damage, number of enemies.</li>
<li><b>Time</b>: reaction windows, countdowns.</li>
<li><b>Information</b>: how clearly attacks are telegraphed.</li>
<li><b>Space</b>: lots of cover or open ground.</li>
<li><b>Options</b>: easy modes, assist tools, dynamic difficulty.</li>
</ul>
<p>A fair death is one where the player understands <b>why they died</b> and <b>what to do next time</b>.</p>`,
    takeaways: ["Teach in 4 steps: introduce – practise – combine – test", "Difficulty rises in waves with rests", "A fair death gives the player a clear lesson"],
    exercise: "Design 4 consecutive rooms that teach a new mechanic (for example: dashing past traps). Describe which step each room is and what the player learns.",
    quiz: [
      { q: "Which step should put a new mechanic in a space where you cannot die?", o: ["Introduce", "Combine", "Test", "Boss"], e: "A safe introduction lets players try it without fear of punishment." },
      { q: "Why is a rest needed after a difficulty peak?", o: ["To save content", "To let players enjoy new power and recover", "To make the game longer", "It isn't needed"], e: "The tension–rest rhythm keeps players in flow longer." }
    ]
  },
  l09: {
    time: "35 min",
    title: "Writing design documents: one-pagers, GDDs and specs",
    summary: "Documents are a designer's main product. Write them short, clear and testable.",
    goals: ["Know the kinds of documents and when to use them", "Write a feature spec good enough to build from", "Avoid long documents nobody reads"],
    body: `
<h3>Kinds of documents</h3>
<ul>
<li><b>One-pager / pitch</b>: one page that sells the idea: fantasy, core loop, what's different, audience.</li>
<li><b>Overall GDD</b>: a map of the whole game, linking to sub-documents. It should be a living wiki, not a 200-page file.</li>
<li><b>Feature spec</b>: a detailed description of one system so it can be built.</li>
<li><b>Data tables</b>: numbers kept separate from prose so they can be tuned quickly.</li>
</ul>
<h3>Structure of a feature spec</h3>
<ol>
<li><b>Purpose</b>: which emotion or goal does this feature serve?</li>
<li><b>Player experience</b>: step by step, from the player's point of view.</li>
<li><b>Detailed rules</b>: conditions, states, formulas, edge cases.</li>
<li><b>UI & feedback</b>: what the player sees and hears.</li>
<li><b>Data</b>: the tunable parameters and starting values.</li>
<li><b>Out of scope</b>: what is <i>not</i> being built in this version.</li>
<li><b>Open questions</b> and done criteria.</li>
</ol>
<div class="callout">Test: hand the spec to a programmer. If they have to ask you more than 3 basic questions, the spec isn't clear enough.</div>`,
    takeaways: ["Keep documents short, structured and continuously updated", "A spec needs edge cases and an out-of-scope section", "Keep numbers in a separate table"],
    exercise: "Write a 1–2 page spec for a “locked treasure chest” feature in an adventure game: how it opens, rewards, feedback, edge cases (full inventory, lost connection…).",
    quiz: [
      { q: "What is the “Out of scope” section of a spec for?", o: ["Noting future ideas for fun", "Stating clearly what won't be built to prevent scope creep", "Logging bugs", "It isn't needed"], e: "It helps the whole team agree on the limits of the current version." },
      { q: "What form should a modern GDD take?", o: ["A 200-page Word file", "A living wiki linking sub-documents", "It lives only in the designer's head", "A video"], e: "A single long document goes stale fast and few people read it." }
    ]
  },
  l10: {
    time: "40 min",
    title: "Basic balancing with spreadsheets",
    summary: "Cost curves, comparing items and simple balancing methods.",
    goals: ["Use spreadsheets to compare choices", "Understand cost curves and power per cost", "Tell symmetric and asymmetric balance apart"],
    body: `
<h3>What is balance?</h3>
<p>Balance doesn't mean everything is equal. It means <b>every choice has a time when it is worth picking</b>. If one weapon is always best, the other weapons are just wasted content.</p>
<h3>Cost curves</h3>
<p>Give each attribute a value (for example: 1 damage = 1 point, 1 health = 0.5 points, a stun effect = 3 points). The total value should match the cost. An item above the curve is too strong.</p>
<table>
<tr><th>Item</th><th>Cost</th><th>Damage</th><th>Health</th><th>Value</th><th>Diff</th></tr>
<tr><td>Wooden sword</td><td>2</td><td>2</td><td>0</td><td>2</td><td>0</td></tr>
<tr><td>Iron shield</td><td>3</td><td>0</td><td>6</td><td>3</td><td>0</td></tr>
<tr><td>Fire axe</td><td>3</td><td>4</td><td>0</td><td>4</td><td class="warn">+1</td></tr>
</table>
<h3>Symmetric and asymmetric</h3>
<ul>
<li><b>Symmetric</b>: both sides have the same tools (chess). Easy to balance, less variety.</li>
<li><b>Asymmetric</b>: the sides differ (strategy games with several factions). Balance them with <b>rock – paper – scissors</b> relationships and lots of playtesting.</li>
</ul>
<h3>Measure concretely</h3>
<p>Use metrics that are easy to compare: <b>DPS</b> (damage per second), <b>TTK</b> (time to kill), <b>value per cost</b>. A simple number makes discussions more objective than “feels a bit strong”.</p>`,
    takeaways: ["Balance = every choice has a time to be worth picking", "Cost curves reveal outlier items", "Use DPS and TTK to talk in numbers"],
    exercise: "Build a spreadsheet of 8 weapons with damage, speed, range and cost. Calculate DPS and value per cost. Adjust them so no weapon is best in every situation.",
    quiz: [
      { q: "An item sitting above the cost curve means?", o: ["Too weak for its cost", "Too strong for its cost", "Perfectly balanced", "Nothing"], e: "It gives more value than its cost allows." },
      { q: "TTK stands for?", o: ["Total Team Kills", "Time To Kill", "Tank Toughness Key", "Turn Timer Knob"], e: "The time needed to defeat a target, an important metric in shooters and action games." }
    ]
  },
  l11: {
    time: "40 min",
    title: "Level design basics",
    summary: "Guiding the player, spatial pacing and the blockout process.",
    goals: ["Understand the process from paper to blockout", "Use light and shape to guide players", "Design pacing within a level"],
    body: `
<h3>The level-making process</h3>
<ol>
<li><b>Level goals</b>: what it teaches, tests and tells.</li>
<li><b>Paper map</b>: areas, the critical path, side paths.</li>
<li><b>Blockout</b>: grey boxes in the engine at the correct character scale.</li>
<li><b>Playtest</b> and adjust the flow of movement.</li>
<li><b>Hand over to art</b> once the flow works.</li>
</ol>
<h3>Guiding without arrows</h3>
<ul>
<li><b>Light</b>: the eye is drawn towards bright areas.</li>
<li><b>Landmarks</b>: towers or big trees visible from far away.</li>
<li><b>Leading lines</b>: fences, cables, blood trails, paths.</li>
<li><b>Consistent colour</b>: one colour for things you can climb or break.</li>
<li><b>Gates & frames</b>: doors and arches frame the goal.</li>
</ul>
<h3>Pacing within a level</h3>
<p>Alternate: explore → fight → puzzle → reward → rest. Narrow spaces create tension, open spaces feel like release. Show the <b>goal ahead of time</b> (let the player see it from afar) to motivate moving forward.</p>`,
    takeaways: ["Grey blockout first, art later", "Guide with light, landmarks, colour and lines", "Narrow – open spaces shape emotional rhythm"],
    exercise: "Draw a map for a 10-minute level with 5 areas. For each area, note its purpose, how players are guided, and the intended emotion. If you use an engine, build the blockout.",
    quiz: [
      { q: "Why blockout before making art?", o: ["To save electricity", "To fix the flow while changes are still cheap", "Because art doesn't matter", "The engine requires it"], e: "Changing grey boxes is much cheaper than changing finished environments." },
      { q: "A tower visible from everywhere on the map is a?", o: ["Trap", "Landmark", "Checkpoint", "Choke point"], e: "Landmarks help players orient themselves." }
    ]
  },
  l12: {
    time: "35 min",
    title: "Game UX: onboarding and readability",
    summary: "Players have to understand what's happening before they can have fun.",
    goals: ["Design the first-time user experience (FTUE)", "Improve the readability of information", "Know basic accessibility principles"],
    body: `
<h3>First-time user experience (FTUE)</h3>
<ul>
<li>Let players <b>do</b> first, explain later.</li>
<li>Teach one thing at a time, right when it's needed.</li>
<li>Shorten the time to the “first fun moment”.</li>
<li>Don't block with walls of text; use context, icons, examples.</li>
</ul>
<h3>Readability</h3>
<p>Players must tell at a glance what is an enemy, what is dangerous, what can be interacted with. Use <b>silhouette</b>, <b>colour</b>, <b>motion</b> and <b>sound</b> consistently.</p>
<h3>HUD information hierarchy</h3>
<p>The most important information (health, ammo) should sit near the player's focus and be easy to read. Secondary information is smaller or appears only when needed.</p>
<h3>Accessible to more people</h3>
<ul>
<li>Never convey information through colour alone (colour-blind players).</li>
<li>Subtitles with adjustable size.</li>
<li>Allow key remapping, reduced screen shake and reduced flashing.</li>
</ul>`,
    takeaways: ["Do first, explain later", "Readable = understood at a glance", "Information never relies on colour alone"],
    exercise: "Record the first 10 minutes of a game. List each time the game teaches something and how. Propose 3 places where it could teach with less text.",
    quiz: [
      { q: "A good onboarding principle is?", o: ["Show all instructions at the start", "Let players act first, explain at the right moment", "Teach nothing", "Make players read a manual"], e: "Learning by doing sticks longer than reading." },
      { q: "Why shouldn't you use only red/blue to show teams?", o: ["It looks bad", "Colour-blind players can't tell them apart", "It uses memory", "Engines don't support it"], e: "Add shapes, icons or symbols too." }
    ]
  },
  l13: {
    time: "45 min",
    title: "Game economies: sources, sinks and currencies",
    summary: "Model the flow of resources to avoid inflation and keep rewards meaningful.",
    goals: ["Diagram sources and sinks", "Recognise inflation in a game", "Design a sensible multi-currency system"],
    body: `
<h3>Sources and sinks</h3>
<p><b>Sources</b> create resources: loot drops, quests, login rewards. <b>Sinks</b> consume resources: purchases, repairs, upgrade fees, trading taxes. If sources outweigh sinks over time → <b>inflation</b>: money loses value and rewards stop meaning anything.</p>
<h3>Modelling the flow</h3>
<ul>
<li>Estimate the amount coming in per hour of play for each source.</li>
<li>Estimate the amount going out per hour for each sink.</li>
<li>Look at the balance over time for new, average and heavy players.</li>
</ul>
<h3>Multiple currencies</h3>
<p>Separate currencies to control each loop: soft currency (main loop), rare currency (long-term progression), event currency (time-limited), premium currency (bought with real money). Each currency needs a clear <b>reason to exist</b>; too many confuse players.</p>
<h3>Economies with player trading</h3>
<p>When players can trade, they set the prices. You need extra sinks (taxes, listing fees), drop limits and constant data monitoring to fight bots and inflation.</p>`,
    takeaways: ["Sources > sinks over time = inflation", "Model per hour of play and per player type", "Every currency needs a reason to exist"],
    exercise: "Build a 30-day economy spreadsheet for a farming game: 4 sources, 4 sinks, 3 player types. Find the day money starts losing value and add a sink to fix it.",
    quiz: [
      { q: "An equipment repair fee is a?", o: ["Source", "Sink", "Currency", "Positive feedback"], e: "It takes resources out of the economy." },
      { q: "What is a sign of inflation in a game?", o: ["Players are always short of money", "Players have too much money and nothing worth buying", "Item prices drop over time", "There are many currencies"], e: "When sources outpace sinks, money loses meaning." }
    ]
  },
  l14: {
    time: "40 min",
    title: "Probability, randomness and perceived fairness",
    summary: "Use randomness to create surprise without making players feel cheated.",
    goals: ["Tell input and output randomness apart", "Calculate expected value and basic probability", "Use pity timers and bag randomisation to control bad streaks"],
    body: `
<h3>Input and output randomness</h3>
<p class="muted small">These two terms were popularised by designer Geoff Engelstein and are now widely used in game design.</p>
<ul>
<li><b>Input randomness</b>: randomness <i>before</i> the player decides (cards drawn, a randomly generated map). Players must adapt → it rewards skill.</li>
<li><b>Output randomness</b>: randomness <i>after</i> the decision (a 30% miss chance). It creates suspense but easily feels unfair.</li>
</ul>
<h3>Maths you need</h3>
<ul>
<li><b>Expected value</b>: the average = Σ(probability × value).</li>
<li><b>Probability of at least once</b> after n tries: 1 − (1 − p)<sup>n</sup>. With p = 1%, you need about 69 tries for a 50% chance.</li>
</ul>
<h3>Players misjudge probability</h3>
<p>A 90% hit chance still misses 1 time in 10, and players remember that miss vividly. Many games show one number but quietly adjust the odds so that the <b>feeling</b> matches expectations.</p>
<h3>Control tools</h3>
<ul>
<li><b>Pity</b>: guarantees the reward after N unsuccessful tries.</li>
<li><b>Increasing odds (pseudo-random)</b>: the chance rises after each miss and resets on a hit.</li>
<li><b>Bag randomisation</b>: put every outcome in a bag and draw until it's empty before reshuffling, like a deck of cards.</li>
</ul>`,
    takeaways: ["Input randomness creates adaptation, output randomness creates suspense", "Memorise 1 − (1 − p)^n", "Pity and bag randomisation prevent bad streaks"],
    exercise: "Design a boss loot table with 4 rarity tiers. Calculate the average number of kills needed for the rarest item, then add a pity system and recalculate.",
    quiz: [
      { q: "Drawing cards at the start of a turn and then choosing which to play is which kind of randomness?", o: ["Input", "Output", "Not random", "Pity"], e: "The randomness happens before the player's decision." },
      { q: "With a 10% drop rate, the chance of at least one drop in 10 tries is roughly?", o: ["100%", "65%", "10%", "50%"], e: "1 − 0.9^10 ≈ 0.65." }
    ]
  },
  l15: {
    time: "40 min",
    title: "Game feel: controls and juice",
    summary: "Hit-stop, screen shake, input buffering: why the same rules feel great in one game and flat in another.",
    goals: ["Understand the three components of game feel", "Know common “juice” techniques", "Know how to tune control responsiveness"],
    body: `
<h3>Three components</h3>
<ol>
<li><b>Real-time control</b>: input gets an immediate response.</li>
<li><b>Simulated space</b>: physics, acceleration, momentum.</li>
<li><b>Polish</b>: effects that enhance the feeling without changing the rules.</li>
</ol>
<h3>Common techniques</h3>
<ul>
<li><b>Hit-stop</b>: freeze a few frames on impact so the hit has weight.</li>
<li><b>Screen shake</b>: light, short, in the direction of the impact.</li>
<li><b>Anticipation – Action – Recovery</b>: wind-up, strike, follow-through. A long wind-up = a heavy attack.</li>
<li><b>Particles, sound, controller rumble</b> synced to the moment of impact.</li>
</ul>
<h3>Being forgiving</h3>
<ul>
<li><b>Coyote time</b>: still allow a jump a few frames after leaving a ledge.</li>
<li><b>Input buffer</b>: register a button press early and perform it when possible.</li>
<li><b>Hitboxes larger than the visuals</b> when the player attacks, smaller when the player is hit.</li>
</ul>
<div class="callout">With the same damage number, adding 3 frames of hit-stop and a deep sound can make a weapon “feel” twice as strong.</div>`,
    takeaways: ["Feel = control + simulation + polish", "Hit-stop and anticipation create weight", "Hidden forgiveness makes players feel skilled"],
    exercise: "In any engine, make a basic running and jumping character. Add, one at a time: acceleration, coyote time, an input buffer, screen shake. Write down how it feels after each step.",
    quiz: [
      { q: "What problem does coyote time solve?", o: ["Jumping too high", "Players pressing jump slightly after leaving a ledge", "Enemies too strong", "Choppy graphics"], e: "It forgives slightly late presses, so the controls feel fair." },
      { q: "What is hit-stop?", o: ["Pausing the game", "Freezing a few frames when an attack lands", "Locking the attack button", "The game-over screen"], e: "A technique that makes impacts feel heavy." }
    ]
  },
  l16: {
    time: "40 min",
    title: "Narrative design: telling stories through gameplay",
    summary: "Story in games isn't just dialogue: environments, choices and rules all tell stories.",
    goals: ["Tell narrative designers and writers apart", "Understand dissonance between rules and story", "Use several storytelling channels"],
    body: `
<h3>Narrative designer vs writer</h3>
<p>A <b>writer</b> writes dialogue and text. A <b>narrative designer</b> decides <b>how the story is delivered</b> through the systems: when cutscenes happen, how quests are structured, what choices affect.</p>
<h3>Ludonarrative dissonance</h3>
<p>When the rules say one thing and the story says another. For example: the character is described as gentle, but the gameplay rewards killing hundreds of people. Good design makes <b>the player's actions the story itself</b>.</p>
<h3>Storytelling channels</h3>
<ul>
<li><b>Environment</b>: a messy room, burn marks, a letter on the table.</li>
<li><b>Systemic dialogue</b>: characters comment on what the player does.</li>
<li><b>Choices</b>: branches, reputation, delayed consequences.</li>
<li><b>Mechanics</b>: the rules carry meaning themselves (for example: dwindling resources express desperation).</li>
</ul>
<h3>Sensible branching</h3>
<p>Branching multiplies content exponentially. Use <b>branch and bottleneck</b> structures (branches converge again) and <b>state variables</b> (remember choices, change small details) to give a feeling of consequence without doubling the content.</p>`,
    takeaways: ["Narrative design = how the story flows through the systems", "Avoid rules that contradict the story", "Branch-and-bottleneck plus state variables save content"],
    exercise: "Write a storytelling room without dialogue: list 6 objects and their positions so that players can infer what happened there.",
    quiz: [
      { q: "Who decides when cutscenes appear and how quests are structured?", o: ["Writer", "Narrative designer", "Audio programmer", "QA"], e: "The narrative designer handles how the story is delivered through the systems." },
      { q: "What does a branch-and-bottleneck structure help with?", o: ["Doubling the content", "Branches converge again, keeping content volume under control", "Removing choices", "Having only one ending"], e: "It gives a sense of choice without exploding costs." }
    ]
  },
  l17: {
    time: "40 min",
    title: "Methodical playtesting and reading data",
    summary: "From gut-feel observation to numbers: funnels, retention, A/B tests.",
    goals: ["Design a playtest with measurable goals", "Understand the basic metrics", "Combine quantitative and qualitative data"],
    body: `
<h3>Two kinds of data</h3>
<ul>
<li><b>Qualitative</b>: observation, interviews, think-aloud sessions. It tells you <i>why</i>.</li>
<li><b>Quantitative</b>: numbers from the game (telemetry). It tells you <i>how many, where</i>.</li>
</ul>
<h3>Basic metrics</h3>
<ul>
<li><b>Funnel</b>: what % of players pass each tutorial step or level.</li>
<li><b>D1, D7, D30 retention</b>: % of players who come back after 1, 7, 30 days.</li>
<li><b>Session length</b> and sessions per day.</li>
<li><b>Heatmaps</b>: where players die, get stuck or quit.</li>
</ul>
<h3>A/B tests</h3>
<p>Split players into two groups, change one single variable, compare the metrics. You need enough players and enough time. Don't change several things at once.</p>
<div class="callout">The data says players quit in level 3. Only observation tells you they quit because they <b>couldn't see the door</b>, not because the level was hard.</div>`,
    takeaways: ["Quantitative tells you where, qualitative tells you why", "Funnels and D1/D7/D30 are the baseline metrics", "A/B tests change one variable"],
    exercise: "Plan a playtest of a game's first 20 minutes: 3 research questions, 5 telemetry events to log, 5 post-session interview questions.",
    quiz: [
      { q: "D7 retention is?", o: ["The number of players in the first 7 days", "% of players who come back on day 7", "First-week revenue", "7 hours of play"], e: "A retention metric after one week." },
      { q: "The most important rule of an A/B test is?", o: ["Change as much as possible", "Change only one variable at a time", "No control group needed", "One hour is enough"], e: "Change one variable so you know exactly what caused the difference." }
    ]
  },
  l18: {
    time: "35 min",
    title: "Scope, production and teamwork",
    summary: "A design has to survive the time, budget and capabilities of the team.",
    goals: ["Estimate and cut scope", "Understand production milestones", "Give and receive feedback effectively"],
    body: `
<h3>Common production milestones</h3>
<ul>
<li><b>Concept</b>: ideas, pitch, research.</li>
<li><b>Prototype</b>: prove the core loop is fun.</li>
<li><b>Vertical slice</b>: one complete slice at final quality.</li>
<li><b>Production</b>: content made at scale.</li>
<li><b>Alpha / Beta</b>: feature complete / content complete; focus on bug fixing and balancing.</li>
<li><b>Launch & Live</b>: release and operation.</li>
</ul>
<h3>Cutting scope</h3>
<p>Rank features by <b>value to the experience</b> and <b>cost</b>. Keep the ones that directly serve the design pillars. One finished feature beats three half-finished ones.</p>
<h3>Giving and receiving feedback</h3>
<ul>
<li>Talk about the <b>experience</b>, not the person.</li>
<li>Separate “problem” from “solution”: whoever gives feedback is usually right about the problem, not necessarily about the fix.</li>
<li>When challenged, ask questions to understand instead of defending.</li>
</ul>`,
    takeaways: ["A vertical slice proves the final quality", "Cut by value / cost and the design pillars", "Feedback is about the experience, not the person"],
    exercise: "Take one of your game ideas. List 15 features, score value (1–5) and cost (1–5). Pick the minimum version that 3 people could ship in 3 months.",
    quiz: [
      { q: "What is a vertical slice for?", o: ["Making the whole game at low quality", "A short section at final quality that proves the vision", "Testing servers", "An unplayable marketing demo"], e: "It shows how the final game will look and feel." },
      { q: "When a playtester proposes a fix, you should?", o: ["Implement it immediately", "Ignore it", "Note the problem they hit and weigh the solution yourself", "Argue"], e: "The problem they saw is real; the solution is the designer's responsibility." }
    ]
  },
  l19: {
    time: "35 min",
    title: "Design pillars and creative vision",
    summary: "Three to five principles that help the whole team make the same decisions when you aren't in the room.",
    goals: ["Write design pillars that actually work", "Use pillars to review and cut features", "Keep the vision consistent over years"],
    body: `
<h3>Useful pillars and useless pillars</h3>
<p>“The game must be fun” isn't a pillar, because it rules nothing out. A good pillar <b>forces a choice</b>. For example: “Every match lasts 5 minutes” immediately rules out mechanics that need long preparation.</p>
<h3>How to write them</h3>
<ul>
<li>3–5 pillars, each a short, memorable sentence.</li>
<li>Add explanations: <i>what it means</i> and <i>what it doesn't mean</i>.</li>
<li>Add an example of a feature that fits and one that violates it.</li>
</ul>
<h3>Using pillars at work</h3>
<p>Every feature proposal must answer: which pillar does it strengthen? If it strengthens none, it is the first candidate to cut. Pillars also keep art, audio and marketing heading the same way.</p>
<h3>Creative vision</h3>
<p>The keeper of the vision (creative director, lead designer) isn't the person who decides everything, but the person who <b>makes the vision clear enough</b> that others can decide correctly on their own.</p>`,
    takeaways: ["Pillars must rule choices out", "State “means” and “doesn't mean”", "A clear vision lets the team decide on its own"],
    exercise: "Write 3 design pillars for a game you want to make. For each pillar, write one feature that fits and one tempting feature that violates it.",
    quiz: [
      { q: "Why is “the game must look good” a weak pillar?", o: ["Because looks don't matter", "Because it doesn't help rule out any choice", "Because it's too long", "Because it has no numbers"], e: "Pillars must steer decisions; generic statements can't." },
      { q: "How should a feature that strengthens no pillar be handled?", o: ["Build it right away", "Prioritise cutting or rethinking it", "Add a new pillar for it", "Hand it to QA"], e: "It is the first candidate to cut when resources are short." }
    ]
  },
  l20: {
    time: "45 min",
    title: "Live ops, retention and responsible monetisation",
    summary: "Running a game after launch: events, seasons, battle passes and design ethics.",
    goals: ["Plan an event and season calendar", "Understand monetisation models", "Recognise and avoid dark patterns"],
    body: `
<h3>The operating rhythm</h3>
<ul>
<li><b>Daily</b>: daily quests, login rewards.</li>
<li><b>Weekly</b>: short events, weekly challenges.</li>
<li><b>Season (6–12 weeks)</b>: battle pass, new maps, meta rebalancing.</li>
<li><b>Major updates</b>: new systems, new story.</li>
</ul>
<h3>Monetisation models</h3>
<ul>
<li><b>Premium</b> (one-time purchase) and expansion DLC.</li>
<li><b>Cosmetics</b>: outfits, effects, no change in power.</li>
<li><b>Battle pass</b>: pay to unlock extra rewards while playing.</li>
<li><b>Convenience</b>: speed-ups, extra inventory slots.</li>
<li><b>Gacha / loot boxes</b>: high ethical and legal risk; the App Store and Google Play require published odds, and some countries (for example Belgium) treat paid loot boxes as gambling.</li>
</ul>
<h3>Dark patterns to avoid</h3>
<ul>
<li>Excessive fear of missing out, fake countdowns.</li>
<li>Hiding real prices behind layers of currency.</li>
<li>Selling power that forces non-paying players to lose.</li>
<li>Targeting children or vulnerable people.</li>
</ul>
<div class="callout">Test question: would players still be happy to pay if they fully understood how it works?</div>`,
    takeaways: ["Live ops has a daily – weekly – seasonal – major-update rhythm", "Cosmetics and battle passes are lower risk than selling power", "Transparency is the line between fair design and dark patterns"],
    exercise: "Design an 8-week season: theme, a 50-level battle pass (free and paid tracks), 3 weekly events. Check it against the list of dark patterns.",
    quiz: [
      { q: "Which model affects gameplay balance the least?", o: ["Selling powerful weapons", "Selling cosmetic outfits", "Selling revives in ranked matches", "Selling stats"], e: "Cosmetics don't change power." },
      { q: "A fake countdown to push purchases is?", o: ["Good live ops", "A dark pattern", "A battle pass", "Negative feedback"], e: "It puts false pressure on players." }
    ]
  },
  l21: {
    time: "45 min",
    title: "Multiplayer design, the meta and communities",
    summary: "When players are each other's content: matchmaking, the meta, toxicity and competitive balance.",
    goals: ["Understand the meta and its life cycle", "Design basic matchmaking and ranking", "Reduce toxic behaviour through design"],
    body: `
<h3>What is the meta?</h3>
<p>The meta is the set of strategies the community considers most effective at a given time. It keeps changing: players find a strong strategy → others find counters → a new meta. Designers intervene with regular balance patches, <b>so no single choice dominates for too long</b>.</p>
<h3>Matchmaking and ranking</h3>
<ul>
<li>Estimate hidden skill (Elo/Glicko-style systems) separately from the visible rank.</li>
<li>Trade off <b>match quality</b> against <b>queue time</b>.</li>
<li>The visible rank should create a sense of progress; hidden skill keeps matches fair.</li>
</ul>
<h3>Designing against toxicity</h3>
<ul>
<li>Limit free-form communication, add built-in ping and emote systems.</li>
<li>Reward good behaviour (praising teammates), not only punish bad behaviour.</li>
<li>Reduce “one person ruins the whole team” situations through the rules.</li>
</ul>
<h3>Competition and cooperation</h3>
<p>PvP needs tight balance and high readability for spectators. Cooperative PvE needs clear complementary roles (tank, healer, damage) and reasons to help each other.</p>`,
    takeaways: ["The meta is a continuous life cycle; intervene on a rhythm", "Hidden skill ≠ visible rank", "Design safe communication with pings and praise"],
    exercise: "Design a ranking system for a 3v3 game: rank tiers, how points are gained and lost, how leavers are handled, end-of-season rewards.",
    quiz: [
      { q: "Why separate hidden skill from the visible rank?", o: ["To hide data", "Fair matchmaking while the rank still feels like progress", "To reduce server load", "No reason"], e: "Two different goals need two different systems." },
      { q: "How does a ping system instead of free chat help?", o: ["It reduces communication", "Fast communication with fewer chances for toxic language", "It increases revenue", "It doesn't help"], e: "Pings convey tactical information while limiting personal attacks." }
    ]
  },
  l22: {
    time: "35 min",
    title: "Leading a design team and building a career",
    summary: "From designer to lead: design reviews, mentoring, portfolios and the career ladder.",
    goals: ["Run effective design reviews", "Build a portfolio for the right specialisation", "Understand the ladder from junior to director"],
    body: `
<h3>A common career ladder</h3>
<ul>
<li><b>Junior Designer</b>: works from specs, enters data, builds content.</li>
<li><b>Game Designer</b>: owns a feature from spec to launch.</li>
<li><b>Senior Designer</b>: owns a large system, guides others.</li>
<li><b>Lead Designer</b>: coordinates the design team, keeps the whole game consistent.</li>
<li><b>Principal / Game Director / Creative Director</b>: sets the vision and quality of the whole project.</li>
</ul>
<h3>Effective design reviews</h3>
<ol>
<li>The presenter states the goal and the questions they want feedback on.</li>
<li>Reviewers play or read beforehand.</li>
<li>Feedback follows the stated goal, separating problems from solutions.</li>
<li>Agree on actions, owners and deadlines.</li>
</ol>
<h3>Portfolio</h3>
<ul>
<li>3–5 <b>deep</b> projects beat 15 shallow ones.</li>
<li>Each project: problem → process → decisions → results → lessons.</li>
<li>Choose samples for the role you apply for: level designers need playable levels, systems designers need spreadsheets and documents.</li>
<li>Game jams, mods and small released games all count.</li>
</ul>`,
    takeaways: ["Each career step widens what you own", "Reviews need a goal and actions", "A portfolio should be deep, role-specific and show your process"],
    exercise: "Write a case study for one of your projects using the structure: problem → process → decisions → results → lessons. One page maximum, with images.",
    quiz: [
      { q: "What usually separates a Designer from a Senior Designer?", o: ["Writing more documents", "Owning a larger scope and guiding others", "Being better at playing games", "Working overtime"], e: "Promotion comes with wider responsibility and influence." },
      { q: "What should a systems designer's portfolio include?", o: ["Only screenshots", "Spreadsheets, system documents and balancing reasoning", "A self-introduction video", "A list of games played"], e: "Show how you think about and measure systems." }
    ]
  }
};
