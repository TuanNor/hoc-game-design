// English content: genre lesson "Puzzle games" (g8), with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
GD_EN.genres.g8 = {
  time: "60 min",
  title: "Puzzle games",
  summary: "A good puzzle doesn't test memory or sharp eyes; it leads players to an “aha” moment where they break one of their own misconceptions. This lesson teaches how to create that moment, teach rules without words, sequence puzzles and test them so they are fair.",
  goals: [
    "Write a puzzle around exactly one misconception and one insight to discover",
    "Teach a mechanic without words in 4 steps: introduce, practise, twist, combine",
    "Draw a puzzle dependency chart and design a hint ladder",
    "Test puzzles: count states, look for shortcuts, try them with real people"
  ],
  body: `
<h3>What is a puzzle, and what makes a good one?</h3>
<p>A puzzle is a challenge whose solution comes from <b>understanding</b>, not from fast reflexes or luck. Once solved, players know how to do it without repeating it, unlike a fight, which they can still lose next time.</p>
<p>A good puzzle has three things:</p>
<ol>
<li><b>A misconception (the “trap” in the head).</b> Players walk in with an assumption that seems right: “this box is for standing on”, “this monster must be avoided”. The puzzle is built so that assumption leads to a dead end.</li>
<li><b>An insight to discover.</b> Once the wrong assumption is dropped, the solution appears almost at once. That's the “aha” moment. Each puzzle should have <b>exactly one</b> main insight; with two insights in one room, players can't tell where they are stuck.</li>
<li><b>Clear rules, nothing hidden.</b> Everything needed to solve it has already been taught and can be seen. Players are stuck because of <i>how they think</i>, not because information is missing.</li>
</ol>
<p>A quick test: can you write the sentence “The player thinks ___, but actually ___”? If not, it may just be a time sink, not yet a puzzle.</p>

<h3>Example: a puzzle room written out step by step</h3>
<p>Hypothetical game: <b>“Silent Shrine”</b>, a top-down horror puzzle game. The player carries a lantern that shines the way they face. Rule taught in earlier rooms: <b>stone statues only move when the lantern is not shining on them</b>, one tile at a time towards the player; touching the player sends them back to the start of the room.</p>
<pre>
# # # # # # #
# T . X . . D
# . . . . . #
# . . P . . #
# # # # # # #
T: statue   X: pressure plate   D: door   P: player
</pre>
<p>Door D only opens while something heavy is on plate X.</p>
<ol>
<li>The player stands on X: the door opens. They step off: it closes. There is no rock or box in the room.</li>
<li>The player keeps the lantern on the statue because they are afraid of it. This is the <b>misconception</b>: “the statue is a danger, keep it frozen”.</li>
<li>They try walking straight to the door: they have to turn their back, the statue follows and catches them.</li>
<li><b>Insight:</b> the statue is the only heavy thing in the room, and the player can steer it by turning their back. Stand so X is between you and the statue, turn away for two beats, and the statue steps onto X. Turn back and shine: the statue freezes on the plate and the door opens. Walk backwards to the door while keeping the light on it (walking backwards was taught in the previous room).</li>
</ol>
<p>The test sentence: “The player thinks the statue is something to avoid, but actually it's a weight they can lead.” This room uses the fear of a horror game as the trap in the head.</p>

<h3>Teaching rules without words: 4 steps</h3>
<table><tr><th>Step</th><th>What the player meets</th><th>Example in “Silent Shrine”</th></tr>
<tr><td>1. Introduce</td><td>The mechanic alone, almost impossible to get wrong</td><td>A narrow corridor, one statue; shine and it stops, turn away and it steps</td></tr>
<tr><td>2. Practise</td><td>Use the mechanic in an easy, safe situation</td><td>Two statues, choose which one to light as you pass</td></tr>
<tr><td>3. Twist</td><td>The mechanic used against habit</td><td>The room above: deliberately let the statue move</td></tr>
<tr><td>4. Combine</td><td>Mixed with another mechanic already learned</td><td>A mirror reflects the lantern: freeze a statue you're not looking at directly</td></tr></table>
<p>An introduction room should be built so that <b>the only way forward is to do it right</b>: players learn the rule with their hands, not by reading. Each room adds only one new thing.</p>

<h3>Puzzle dependency charts</h3>
<p>Ron Gilbert (Maniac Mansion, Monkey Island) uses puzzle dependency charts: each box is a task, and an arrow means “this needs that to be done first”. Draw it backwards from the goal.</p>
<table><tr><th>Task</th><th>Needs first</th></tr>
<tr><td>Open the crypt gate (goal of the chapter)</td><td>Bronze key + a lantern with oil</td></tr>
<tr><td>Bronze key</td><td>Solve the statue and plate room</td></tr>
<tr><td>Lantern with oil</td><td>Get oil from the kitchen (needs the rat scared off with the bell)</td></tr>
<tr><td>Bell</td><td>Solve the mirror puzzle in the bell tower</td></tr></table>
<p>Reading the chart shows: there are <b>two parallel branches</b> (key and oil), so a player stuck on one can switch to the other and stays less frustrated. If everything sits on one line, one sticking point stops the whole game (a bottleneck). The chart also reveals items picked up far too early, long before they are used.</p>

<h3>Difficulty and hints</h3>
<ul>
<li><b>Sawtooth difficulty:</b> after a hard puzzle, give an easy one to breathe, then go harder. Very hard puzzles should be <b>optional</b>, for players who love a challenge.</li>
<li><b>A 3-step hint ladder:</b> (1) direct attention: “Notice the pressure plate.” (2) restate a rule: “Statues move when they're not lit.” (3) nearly the solution. Each step unlocks after a while of being stuck, and players choose whether to look.</li>
<li><b>Block guessing:</b> Return of the Obra Dinn only confirms crew members' fates in groups of 3 correct answers, so guessing one at a time rarely pays off.</li>
</ul>

<h3>Two classic mistakes: pixel hunting and moon logic</h3>
<ul>
<li><b>Pixel hunting:</b> the solution sits on a small, dark object that blends into the background. The puzzle becomes an eye test. Fix: usable objects must stand out through shape, light or sound, or get an outline when you come close.</li>
<li><b>Moon logic:</b> the solution only makes sense in the creator's head. An often-cited example is the fake moustache made from cat hair in Gabriel Knight 3. Fix: every step must follow world rules that were taught, and players can say out loud why it works.</li>
</ul>

<h3>Unique solutions and testing</h3>
<p>Players are very good at finding <b>shortcuts</b> (unintended solutions). For each shortcut, decide: block it, or accept it because it still needs the main insight. Grid puzzles let you count states: a 3×3 grid with one rock and the player (not on the same tile) has at most 9 × 8 = 72 states, small enough for a program that searches every move (a solver) to list every solution. Bigger puzzles need many testers and a record of what they did.</p>

<h3>Puzzles in action and horror games, and in pure puzzle games</h3>
<table><tr><th>Type of game</th><th>What puzzles are for</th><th>Watch out</th></tr>
<tr><td>ARPGs, Zelda dungeons</td><td>Change pace after fights; a new item used for both fighting and solving</td><td>Short puzzles that don't block the flow for too long</td></tr>
<tr><td>Horror</td><td>Make players think while afraid, raising tension</td><td>Rules must be very clear; fear shortens memory</td></tr>
<tr><td>Pure puzzle (The Witness, Baba Is You)</td><td>Puzzles are the whole game; depth from rules interweaving</td><td>Needs many puzzles and a long difficulty ramp</td></tr>
<tr><td>Knowledge-based (Outer Wilds)</td><td>The only thing players carry is what they know</td><td>Clues must be planted in many places</td></tr></table>
<p>Monument Valley is easy on purpose: puzzles are a way to look at and touch impossible shapes, not to be hard.</p>

<h3>Teardown: Portal (2007)</h3>
<ul>
<li><b>Teaching step by step:</b> the first test chambers give only one portal, then two, then heavy objects and plates; each chamber adds exactly one thing.</li>
<li><b>The main misconception:</b> players think portals are only for getting somewhere else. The big insight: things going through a portal keep their speed, so falling from high into a floor portal launches you out of a wall portal.</li>
<li><b>Twist, then combine:</b> once players know how to “fly”, later chambers ask them to place portals mid-flight.</li>
<li><b>The craft lesson:</b> one rich enough mechanic can carry a whole game if it is sequenced right, from easy to understand to surprising.</li>
</ul>
<div class="deep">
<h3>Why players like being stuck: a psychological view</h3>
<p><b>Stuck on the familiar use.</b> In Duncker's candle experiment (1945), people had to fix a candle to a wall using a box of tacks. Many got stuck because they saw the box only as a container for tacks, not as a possible shelf. This is called functional fixedness. Good puzzles exploit exactly that: the box, the statue, the portal has an “obvious” use that hides a second one.</p>
<p><b>Seeing the problem differently.</b> Ohlsson (1992) explains the “aha” moment as the point where people <i>change how they represent the problem</i> (restructuring): relaxing a constraint they set for themselves, or grouping parts in a new way. So designers should know exactly which constraint players will impose on themselves, and let the world gently nudge them to relax it.</p>
<p><b>Solutions arrive suddenly.</b> Metcalfe and Wiebe (1987) found that on insight problems, solvers usually don't feel they are “getting close” until just before they solve it. A stuck player doesn't know how far they are, so a hint ladder matters more than we think.</p>
<p><b>Practice makes blind.</b> Luchins (1942) had people solve many water-jar problems with the same long method; when a problem had a shorter method, most still used the old one (the Einstellung effect). This is the basis of the “twist” step: after a few rooms with the same kind of solution, change the hidden rule so players have to wake up.</p>
<p><b>Step away and come back.</b> Wallas (1926) described creative thinking in stages: preparation, incubation, illumination, verification. Together with the Zeigarnik effect (unfinished tasks are remembered better), this explains why letting players leave a puzzle and return to it (thanks to parallel branches) often helps them solve it on their own.</p>
<p><b>Flow.</b> Csikszentmihalyi (1990) described the absorbed state that comes when a challenge matches ability. For puzzles, “matching” means being stuck long enough for the solution to feel valuable, not so long that players give up.</p>
<h3>Trade-offs</h3>
<ul>
<li><b>Hints vs. feeling you solved it:</b> the earlier the hint, the fewer players quit, but the fewer “aha” moments. Let players ask for hints themselves.</li>
<li><b>Freedom vs. control:</b> many ways to solve make players feel clever, but are hard to test fully and leak shortcuts.</li>
<li><b>Tension vs. thinking:</b> in horror, threat makes puzzles more gripping but also makes players think less well; puzzles under pressure should be easier.</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Do it like a professional</div>
<h3>Process for building a puzzle sequence</h3>
<ol>
<li><b>List the mechanic's rules</b>, then write an insight list: each line is one “the player thinks ___, but actually ___”. Merge or cut insights that are just variants of others.</li>
<li><b>Order them in 4 steps</b> introduce, practise, twist, combine; draw a dependency chart for the whole chapter.</li>
<li><b>Build on paper or as a rough version</b> (grey blocks, no nice art needed) and solve it yourself. Write down the intended solution for each room.</li>
<li><b>Hunt for shortcuts:</b> for grid puzzles, count states and let a program search them all; for big puzzles, ask others to deliberately break them.</li>
<li><b>Silent tests:</b> the tester plays, the designer only watches and never prompts. Record solve time, where players look, what they say out loud, and when they almost quit.</li>
<li><b>Fix, then test with new people:</b> someone who has solved a puzzle once can no longer test that puzzle.</li>
</ol>
<h3>Example: reading test data</h3>
<table><tr><th>Room</th><th>Solved / testers</th><th>Median time (min)</th><th>Used hints</th><th>Conclusion</th></tr>
<tr><td>1. Introduce</td><td>8 / 8</td><td>0.5</td><td>0</td><td>Passes</td></tr>
<tr><td>3. Twist</td><td>6 / 8</td><td>7</td><td>3</td><td>Passes, but hint step 1 isn't clear enough</td></tr>
<tr><td>4. Combine</td><td>3 / 8</td><td>15</td><td>6</td><td>Too hard for this position: split into 2 rooms</td></tr></table>
<p>These are illustrative numbers: 6/8 = 75% solved; 3/8 ≈ 38% is a sign the puzzle is asking for two insights at once.</p>
<h3>Questions when reviewing a puzzle</h3>
<ul><li>What is the misconception, what is the insight? Is there exactly one insight?</li><li>Has every rule it needs been taught before?</li><li>Are the objects needed easy to notice and see?</li><li>Are there shortcuts? Were they blocked, or accepted for a reason?</li><li>If players are stuck here, do they have something else to do?</li></ul>
<h3>Common mistakes</h3>
<ul><li>Two new insights in one room.</li><li>Teaching rules with a text panel instead of an introduction room.</li><li>Pixel hunting, moon logic.</li><li>A puzzle chain in a single line, with no parallel branches.</li><li>Designers testing their own puzzle and concluding “it's easy”.</li></ul>
</div>
<p class="muted small">Reference games: Portal, The Witness, Baba Is You, Stephen's Sausage Roll, Return of the Obra Dinn, Monument Valley, Zelda dungeons, Inscryption, Outer Wilds.</p>`,
  takeaways: [
    "A good puzzle revolves around one misconception and exactly one insight to discover",
    "Teach rules without words: introduce, practise, twist, combine",
    "A dependency chart gives you parallel branches and avoids bottlenecks",
    "Test by counting states, hunting shortcuts and running silent tests with new people"
  ],
  exercise: "Pick a simple mechanic (box, switch, lantern, mirror...). Write 4 rooms following the 4 steps introduce, practise, twist, combine; for each room write one sentence “The player thinks ___, but actually ___”. Draw a dependency chart for the 4 rooms, write a 3-step hint ladder for the hardest room, then give the paper version to someone to solve without prompting.",
  quiz: [
    { q: "In a good puzzle, where does the “aha” moment usually come from?", o: ["Trying every combination until one works", "Dropping a wrong assumption about a rule", "Spotting an item hidden in a dark corner", "Pressing the right button before time ends"], e: "A good puzzle sets up a misconception; the solution appears when players drop that wrong assumption themselves." },
    { q: "A puzzle has 4 switches, each independently on or off. How many states are there?", o: ["8 states, because 4 times 2", "4 states, one for each switch", "10, because 4 + 3 + 2 + 1", "16, because 2 to the 4th"], e: "Each switch has 2 possibilities and they are independent: 2 × 2 × 2 × 2 = 16." },
    { q: "What is a puzzle dependency chart (Ron Gilbert) used for?", o: ["Estimating art hours for each room", "Writing dialogue for every character", "Seeing which tasks must come first", "Ranking difficulty by player votes"], e: "The chart shows the required order, the parallel branches and the bottlenecks of a puzzle chain." },
    { q: "What should the first step of a hint ladder do?", o: ["Point attention to the spot", "Show the full solution at once", "Drop to the lowest difficulty", "Let players skip the puzzle now"], e: "The first step should only direct attention, so players still get their own “aha” moment." },
    { q: "In Duncker's candle experiment (1945), what made many people get stuck?", o: ["Not enough time to try every idea", "Missing a tool needed to finish it", "Seeing the box as just a holder", "The task text was too long and vague"], e: "Functional fixedness: seeing the box as “a container” hides the possibility of using it as a candle shelf." }
  ]
};

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g8 = {
  ex: { title: "The 4-room sequence of “Silent Shrine”", html: `
<p><b>Mechanic:</b> stone statues only move when the lantern isn't shining on them, one tile at a time towards the player.</p>
<ul>
<li><b>Room 1, introduce:</b> a narrow corridor, one statue. The player thinks the statue is a still decoration, but actually it moves when they turn their back.</li>
<li><b>Room 2, practise:</b> two statues on either side of the path. The player thinks they must run fast, but actually they only need to light the nearer statue.</li>
<li><b>Room 3, twist:</b> a plate that holds the door. The player thinks the statue is something to avoid, but actually it's a weight they can lead.</li>
<li><b>Room 4, combine:</b> add a mirror. The player thinks they must look straight at the statue, but actually lantern light reflected in the mirror also freezes it.</li>
</ul>
<p><b>Chart:</b> Room 1 → Room 2 → (Room 3 and a mirror practice room, in parallel) → Room 4.</p>
<p><b>Hints for room 3:</b> (1) “The plate needs something heavy.” (2) “Statues move when you turn your back.” (3) “Put the plate between you and the statue.”</p>` },
  steps: [
    "Pick a simple mechanic and write its rule in 1–2 sentences",
    "Write 4 rooms following the 4 steps, each with one sentence “The player thinks ___, but actually ___”",
    "Draw a dependency chart: which room must come before which, and are there parallel branches",
    "Write a 3-step hint ladder for the hardest room",
    "Give the paper version to someone to solve, don't prompt, and note where they get stuck"
  ],
  fields: [
    ["The mechanic and its rule", "E.g. a heavy box holds a plate, light freezes statues...", 3],
    ["4 rooms: the player thinks ___, but actually ___", "Room 1 introduce, room 2 practise, room 3 twist, room 4 combine", 6],
    ["Dependency chart", "Which room needs which; where the parallel branches are", 3],
    ["3-step hint ladder and the tester's result", "Step 1 directs attention, step 2 restates a rule, step 3 is nearly the solution", 4]
  ],
  check: [
    "Each room has exactly one new insight",
    "The introduction room can only be passed by following the rule",
    "Every rule used in rooms 3 and 4 was taught earlier",
    "There is at least one parallel branch or something else to do when stuck",
    "Hints go from directing attention to nearly the solution, not giving it all away at step 1",
    "Tested with at least one person who didn't know the solution"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g8 = {
  ctx: "A draft puzzle chapter for a top-down horror game set in an abandoned hospital. (1) The operating room key is a tiny 4-pixel dot in a dark corner. (2) To open the safe, players must mix doll hair with printer ink to fake a fingerprint; no clue mentions this. (3) The first room teaches 3 new mechanics at once: mirrors, lantern and statues. (4) There are no hints at all. (5) A tester found they can push a crate to wedge the door and skip the whole puzzle. (6) There is a rock-pushing puzzle on a 3×3 grid whose solutions nobody has fully checked.",
  qs: [
    { q: "The key is a 4-pixel dot in a dark corner. What mistake is this?", o: ["The puzzle has two insights at once", "The rule wasn't taught in earlier rooms", "Pixel hunting: solved by sharp eyes", "The difficulty curve rises too slowly"], e: "The solution depends on seeing a small object, not on how players think. Fix: make the key stand out through shape, light or sound." },
    { q: "Mixing doll hair with ink to fake a fingerprint, with no clues. What's the problem?", o: ["Moon logic, with no rule behind it", "The puzzle is far too easy for players", "No background music when the safe opens", "The safe is too far from where the key is"], e: "The chain of reasoning only makes sense in the creator's head. Each step must follow a rule that was taught, and players can say why it works." },
    { q: "The first room teaches mirrors, lantern and statues at once. How should it be fixed?", o: ["Add a text panel explaining all three", "Put all three in one short video clip", "Cut two of the mechanics from the game", "One room for each new mechanic"], e: "Each room adds only one new thing; once players know each mechanic, bring them to a combination room." },
    { q: "The chapter has no hints. What's the best way to add them?", o: ["Show the solution after 30 seconds stuck", "A 3-step ladder, players ask for it", "Let players skip every puzzle for free", "Add a help page in the main menu"], e: "Go from directing attention, to restating a rule, to nearly the solution; players decide when to look, so they keep the feeling they solved it." },
    { q: "A tester wedged the door with a crate and skipped the puzzle. What should you do?", o: ["Leave it, few people will notice", "Remove the puzzle from the chapter", "Block it, or make it a real answer", "Punish players who use the shortcut"], e: "A shortcut needs a clear decision: block it if it skips the main insight, accept it if it needs that same insight too." },
    { q: "A 3×3 grid, one rock and the player, never on the same tile. At most how many states are there?", o: ["81, because 9 tiles times 9 tiles", "72, because 9 tiles times 8", "18, because 9 tiles plus 9 tiles", "17, because 9 tiles plus 8 tiles"], e: "The rock has 9 places and the player has 8 left: 9 × 8 = 72. That's small enough for a program to search every solution and shortcut." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g8 = {
  play: ["Portal (one mechanic taught chamber by chamber)", "The Witness (rules learned without words)", "Baba Is You (the rules are objects you push)", "Return of the Obra Dinn (deduction, confirmed in groups of 3)", "Outer Wilds (progress through knowledge)", "Dungeons in the Zelda games (items used for both fighting and solving)"],
  read: ["Puzzle Dependency Charts – Ron Gilbert (post on the Grumpy Gamer blog)", "The Art of Game Design – Jesse Schell (the part on puzzles)", "A Theory of Fun for Game Design – Raph Koster (learning as fun)"]
};
