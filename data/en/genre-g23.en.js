// English content: genre lesson g23 "Adventure and storytelling", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g23: {
    time: "50 min",
    title: "Adventure and storytelling",
    summary: "Games where the story is what players come to live through: point-and-click adventures, visual novels, walking sims, interactive dramas with choices, deduction games. This lesson takes apart how to branch a story without the writing load exploding, how to make choices with consequences, and how to tie puzzles into the story.",
    goals: [
      "Tell apart the adventure and story niches by what players actually do",
      "Choose a branching structure (branch and bottleneck, foldback) and work out the writing load",
      "Design choices whose consequences players notice",
      "Tie puzzles and deduction into the story instead of interrupting it"
    ],
    body: `
<h3>Niche map</h3>
<p>In this family, the main reward is <b>learning more of the story</b>. But what players do to learn more differs by niche:</p>
<table><tr><th>Niche</th><th>What players do (loop, rule)</th><th>Reference games</th></tr>
<tr><td>Point-and-click adventure</td><td>Pick up items, combine them, talk to people to open new scenes; puzzles are the story's doors</td><td>The Secret of Monkey Island, Grim Fandango</td></tr>
<tr><td>Visual novel</td><td>Mostly reading, choosing at a few branch points; multiple endings</td><td>Steins;Gate, Doki Doki Literature Club</td></tr>
<tr><td>Courtroom adventure</td><td>Gather evidence, then point out contradictions in testimony</td><td>Phoenix Wright: Ace Attorney, Danganronpa</td></tr>
<tr><td>Walking sim, environmental storytelling</td><td>Walk, look, read objects; the story is pieced together from what was left in the space</td><td>Gone Home, What Remains of Edith Finch, Firewatch</td></tr>
<tr><td>Interactive drama with choices</td><td>Choose in dialogue, often timed; characters remember and change their attitude</td><td>The Walking Dead (Telltale), Until Dawn, Detroit: Become Human</td></tr>
<tr><td>Knowledge-based deduction</td><td>Progress is unlocked by understanding, not items; players build their own hypotheses</td><td>Return of the Obra Dinn, Her Story, The Case of the Golden Idol, Outer Wilds</td></tr>
<tr><td>Interactive fiction</td><td>Type commands or pick sentences; text is the whole world</td><td>Zork, 80 Days</td></tr></table>
<p>Dialogue-heavy RPGs (Disco Elysium) sit between this family and RPGs; see the RPG lesson too.</p>

<h3>The core loop</h3>
<ol>
<li><b>Curiosity:</b> the story opens a question (who, why, what happened).</li>
<li><b>Action:</b> explore, ask, choose, combine items or combine hypotheses.</li>
<li><b>Reveal:</b> a new piece of story answers part of the question and opens the next one.</li>
<li><b>Consequence:</b> the world, characters or ending change based on what the player did.</li>
</ol>
<p>Without consequences it is a film; without reveals it is a dry puzzle. The two must alternate.</p>

<h3>Branching structure: don't let the story explode</h3>
<p>If each branch point has 2 directions that never merge, after 5 branch points there are 2<sup>5</sup> = 32 endings, and the writers must write 1 + 2 + 4 + 8 + 16 = 31 scenes while each player reads only 5. That is the <b>full branching tree</b> (Sam Kabo Ashwell calls it the “time cave”). Structures that work in production:</p>
<ul>
<li><b>Branch and bottleneck:</b> the story splits and then merges back into a shared mandatory scene. Choices are recorded as variables (state) to be called back later.</li>
<li><b>Foldback:</b> every branch returns to one main spine; they differ in how you travel, not where you arrive.</li>
<li><b>Floating modules:</b> small scenes met in any order, gated only by conditions.</li>
<li><b>Open map with gates:</b> many parallel quests, with the ending assembled from variables.</li>
</ul>
<p>The craft rule: separate the <b>story frame</b> (fixed by the writer) from the <b>flavour</b> (chosen by the player). Players rarely need to change the destination; they need to see their choices <b>remembered</b>.</p>

<h3>Choices with consequences</h3>
<ul>
<li><b>Three kinds of choice:</b> tone (how you say it), action (what you do), values (who to sacrifice, whether to keep your word). Value choices are what players remember longest.</li>
<li><b>Both sides cost something:</b> if one option is clearly better, it is a puzzle, not a choice.</li>
<li><b>Acknowledge it:</b> Telltale's The Walking Dead shows a line saying a character “will remember that”. One cheap line makes players believe the choice has weight.</li>
<li><b>Delayed consequences:</b> call the choice back 1–3 chapters later. Instant consequences are predictable; delayed ones surprise.</li>
<li><b>Use a timer</b> when you want urgency; skip it when you want players to weigh values.</li>
</ul>

<h3>Tying puzzles into the story</h3>
<p>A puzzle in an adventure game should be <b>a scene of the story</b>, not an exam that interrupts it (see the Puzzle lesson for fairness rules and puzzle dependency charts). Three tests:</p>
<ul>
<li><b>Does the character have a reason</b> to do this, or does only the player need it?</li>
<li><b>Does the solution fit the world's logic?</b> “Moon logic” (a solution only the writer could think of) ruined many old point-and-click games.</li>
<li><b>Does solving it reveal more story?</b> The reward of a good puzzle is a piece of story.</li>
</ul>

<div class="deep">
<h3>Why players love being told stories</h3>
<p><b>Being carried into the story.</b> Green and Brock (2000) call the state of “entering” a story transportation: attention, emotion and imagery all focus on the story world. The more deeply transported people are, the more easily they empathise with characters.</p>
<p><b>The information gap.</b> Loewenstein (1994) argues that curiosity arises when we notice a gap between what we know and what we want to know. Each good reveal fills one gap and opens a new one, smaller and closer.</p>
<p><b>The feeling of “I did that”.</b> Janet Murray (1997) calls the pleasure of seeing your actions produce meaningful results agency. A choice that is acknowledged, even if it doesn't change the ending, still gives that feeling.</p>
<p><b>Unfinished business.</b> The Zeigarnik effect: an unanswered question sticks in the mind. Ending a chapter on an open question is how you bring players back.</p>
<div class="case"><b>Teardown: Return of the Obra Dinn (Lucas Pope, 2018)</b><p>The player is an insurance investigator boarding a ghost ship, using a pocket watch to replay the moment of each person's death. The task: fill in a logbook with the name, the cause of death and the killer for the 60 people aboard. The game never says outright who is who; players deduce it from voices, clothes, sleeping places, who stands next to whom. The key design choice: the book only confirms when the player has <b>3 fates right at once</b>, so random guessing is nearly useless, yet correct reasoning is confirmed regularly. <b>Craft lesson:</b> a deduction game needs confirmation strict enough to block guessing, but frequent enough for players to know they are on the right track.</p></div>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process</h3>
<ol>
<li><b>Write the story's big question</b> and its answer (the writer knows the ending first).</li>
<li><b>Draw the branch diagram</b> on paper or in tools like Twine or ink: scenes, branch points, bottlenecks, recorded variables.</li>
<li><b>Count words:</b> total words to write and words one playthrough reads, and the reuse rate.</li>
<li><b>Build a variable table:</b> what each choice records and which scene calls it back.</li>
<li><b>Build a playable text draft</b> before any art.</li>
<li><b>Test and ask:</b> how players retell the story, which choices they remember, which felt pointless.</li>
</ol>
<h3>Worked example: “The Nameless Ferry” (hypothetical game)</h3>
<p>An interactive drama with deduction: the player is the last ferryman of a village about to be flooded; each chapter carries one passenger and guesses their secret. 5 chapters, one 2-way branch point each.</p>
<table><tr><th>Structure</th><th>Words to write</th><th>Words per playthrough</th><th>Reuse</th></tr>
<tr><td>Full tree, 3,000 words per scene</td><td>31 × 3,000 = 93,000</td><td>5 × 3,000 = 15,000</td><td>≈ 16%</td></tr>
<tr><td>Branch and bottleneck: spine 3,000 + 2 branches × 800 per chapter</td><td>5 × 4,600 = 23,000</td><td>5 × 3,800 = 19,000</td><td>≈ 83%</td></tr></table>
<p>The bottleneck version is 4 times cheaper and each playthrough is longer. Consequences live in 3 variables: <b>trust</b> (0–5, +1 when you keep a passenger's secret), <b>correct guesses</b> (number of passengers whose secret you guessed) and <b>who is still aboard</b> in the last chapter. Three endings come from variables, not from one final choice: trust 4 or more, trust 2–3, trust under 2.</p>
<h3>Common mistakes</h3>
<ul>
<li>A full branching tree: the writing load explodes, the team cuts, and every branch ends up thin.</li>
<li>Fake choices: two options lead to the same line, and no variable records anything.</li>
<li>One option clearly right, turning the choice into a test.</li>
<li>Moon-logic puzzles, or puzzles that give no story when solved.</li>
<li>An ending decided only by the last choice: everything before feels pointless.</li>
</ul>
<h3>Checklist</h3>
<ul><li>There is a big question and the writer knows the answer</li><li>The branch diagram has bottlenecks; word reuse above 60%</li><li>Every choice records a variable that is called back at least once</li><li>Every value choice has a cost on both sides</li><li>Every puzzle has a story reason and rewards with story</li><li>The ending is computed from several variables</li></ul>
</div>`,
    takeaways: [
      "Niches differ in what players do to learn more of the story",
      "A full branching tree explodes the writing load; use branch and bottleneck, foldback, remembered variables",
      "Players need to see choices remembered more than to change the destination",
      "A good puzzle is a scene of the story: a reason, world logic, a story reward"
    ],
    exercise: "Write a branch diagram for a 4-chapter story of yours using branch and bottleneck: one branch point per chapter, note the recorded variables, work out total words to write and words one playthrough reads, then point out one delayed consequence.",
    quiz: [
      { q: "A full branching tree, 2 directions per branch point, 4 branch points. How many endings?", o: ["8 endings", "4 endings", "32 endings", "16 endings"], e: "2 to the power of 4 = 16 endings, while each player follows only one path." },
      { q: "What is “branch and bottleneck”?", o: ["Splits that merge into a shared scene", "A story with no choices at all", "Each choice opens up its own separate ending", "Only one bottleneck at the start"], e: "Branches split and merge at a mandatory scene; choices are recorded as variables to be called back later." },
      { q: "What does the line that a character “will remember that” in Telltale's The Walking Dead do?", o: ["Tells players the game is about to save", "Makes players believe choices have weight", "Tells players they picked the wrong answer", "Unlocks the game's secret ending for them"], e: "A cheap signal that makes players feel the choice was recorded and has weight." },
      { q: "In Return of the Obra Dinn, why does the book confirm only in groups of 3 correct fates?", o: ["To make the game longer with more levels", "To make players restart from the beginning", "To block guessing yet confirm regularly", "To hide the ending from players entirely"], e: "Guessing 3 right at once is very hard, but correct reasoning still gets confirmed regularly." },
      { q: "Which puzzle best suits an adventure game?", o: ["One with a story reason and story reward", "The hardest possible, to stretch the game", "A random one unrelated to the story", "One that needs guessing the writer's mind"], e: "A puzzle is a scene of the story: the character has a reason, the solution fits world logic, solving it reveals story." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g23 = {
  ex: { title: "The branch frame of “The Nameless Ferry” on one page", html: `
<p><b>Big question:</b> why was the village abandoned and who decided it? <b>Niche:</b> interactive drama with deduction.</p>
<p><b>Structure:</b> 5 chapters, branch and bottleneck. Each chapter has a 3,000-word spine and 2 branches × 800 words. Total 23,000 words, one playthrough 19,000 (≈ 83%).</p>
<ul><li>Variable <b>trust</b> 0–5: +1 when you keep a passenger's secret</li><li>Variable <b>correct guesses</b>: number of passengers whose secret you guessed</li><li>Variable <b>who is still aboard</b> in chapter 5</li></ul>
<p><b>Delayed consequence:</b> keep the tea seller's secret in chapter 1 → in chapter 4 she is the only one willing to talk about the night the dyke broke. <b>Endings:</b> trust ≥ 4, 2–3, under 2.</p>` },
  steps: [
    "Pick a niche and write the story's big question with its answer",
    "Draw the branch diagram with branch points and bottlenecks",
    "Count words to write, words per playthrough and the reuse rate",
    "Build the variable table: what each choice records, where it is called back",
    "Check each puzzle with the three tests"
  ],
  fields: [
    ["Niche and big question (with the answer)", "For example: interactive drama with deduction; why the village was abandoned", 2],
    ["Branch diagram: chapters, branch points, bottlenecks", "For example: 5 chapters, each splits 2 ways and merges at the ferry scene", 5],
    ["Word count and reuse rate", "For example: 23,000 words total, 19,000 per playthrough, ≈ 83%", 3],
    ["Variable table and delayed consequences", "Variable · when recorded · which chapter calls it back", 5]
  ],
  check: [
    "At least one bottleneck merges branches",
    "Word reuse above 60%",
    "Every choice records a variable that is called back",
    "At least one consequence delayed by 1–3 chapters",
    "The ending is computed from several variables, not only the last choice"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g23 = {
  ctx: "A draft point-and-click adventure with choices: 4 chapters, each with a 2-way branch point that never merges, 2,500 words per scene. The ending is decided only by the choice in the last scene. In chapter 2, the player must combine a dried fish with an umbrella to unlock a cabinet, and the character has no reason to open that cabinet. The choice in chapter 3 is save your friend or leave them, and saving them costs nothing.",
  qs: [
    { q: "How many scenes does a 4-chapter tree that never merges need?", o: ["4 scenes", "8 scenes", "16 scenes", "15 scenes"], e: "1 + 2 + 4 + 8 = 15 scenes, while each playthrough reads only 4." },
    { q: "What share of the words does one playthrough read?", o: ["About 27%", "About 50%", "About 13%", "About 75%"], e: "4 × 2,500 = 10,000 out of 15 × 2,500 = 37,500 words ≈ 27%." },
    { q: "What is the most sensible structural fix?", o: ["Remove all choices to save on words", "Add more branch points for a richer, fuller story", "Merge into bottlenecks, record variables", "Cut every scene down to 500 words"], e: "Branch and bottleneck keeps the feeling of choice without the writing load exploding; variables let choices be called back later." },
    { q: "Which tests does the dried fish and umbrella puzzle fail?", o: ["None, strange puzzles are good", "It fails reason and world logic", "It only fails the difficulty test", "It only fails the art quality test"], e: "The character has no reason to open the cabinet and the solution doesn't fit world logic: textbook moon logic." },
    { q: "What is wrong with “save your friend, at no cost”?", o: ["One side is clearly right, so it's no choice", "The choice is too hard, so players will quit", "Nothing, players like saving their friends", "The choice comes too early, so move it later"], e: "A value choice needs a cost on both sides; saving the friend should cost something the player values." },
    { q: "How should an ending decided only by the last choice be fixed?", o: ["Add one more final choice at the end to be sure", "Make the ending random for a surprise", "Drop the ending, leave the story open", "Compute it from variables across the game"], e: "An ending assembled from many variables makes every earlier choice matter." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g23 = {
  play: ["Return of the Obra Dinn (deduction, confirmation in groups of 3)", "Telltale's The Walking Dead season 1 (value choices, characters remember)", "What Remains of Edith Finch (environmental storytelling, each room plays differently)", "Her Story (deduction by searching video clips)", "Thimbleweed Park (modern point-and-click, with a hint mode)", "inkle's 80 Days (large branching interactive fiction)"],
  read: ["Standard Patterns in Choice-Based Games – Sam Kabo Ashwell (branching structures)", "Hamlet on the Holodeck – Janet Murray (agency)", "Puzzle Dependency Charts – Ron Gilbert (puzzle dependency charts)", "inkle's ink documentation (writing branching stories with variables)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g23 = Object.assign(GD_EN.sourceInfo.g23 || {}, { note: "Word counts, scene counts and variables in the example are illustrative numbers (recalculated). The names “time cave”, “branch and bottleneck” and floating modules follow Sam Kabo Ashwell's terms." });
