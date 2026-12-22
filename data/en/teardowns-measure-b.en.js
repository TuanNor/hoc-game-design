// English content: comparing two games with the same mechanic, Threes! and 2048 (t12), with practice, field help and further reading.
window.GD_EN = window.GD_EN || {};
GD_EN.teardowns = GD_EN.teardowns || {};

Object.assign(GD_EN.teardowns, {
  t12: {
    time: "60 min",
    title: "Comparing two games with the same mechanic: Threes! and 2048",
    summary: "Put two games with a shared core side by side and each design decision becomes easy to see. This lesson gives you a 7-row comparison frame that works for any pair, a complete comparison of Threes! and 2048 (movement, merge rules, next tile, scoring, ending, price), and a way to turn it into a decision for your own game.",
    goals: [
      "Explain why comparing two games that share a mechanic exposes design decisions, and what it cannot prove",
      "Pick a sensible pair of games and fix the scope of the comparison before playing",
      "Fill in the 7-row frame: fact in A, fact in B, consequence, evidence, confidence",
      "Turn one difference into a decision for your own game, with a measurement and a condition for changing your mind"
    ],
    body: `
<h3>Why put two games side by side</h3>
<p>When you take one game apart, it is easy to treat everything in it as a given: "tiles move one step, that's just how it is". Put it next to a game with the same core where tiles slide all the way to the wall, and you see at once that this was a <b>choice</b>. Now you can ask: what does that choice gain, and what does it lose?</p>
<p>The shared part acts as the background. Threes! and 2048 both have a 4 × 4 board, swipes in four directions, tiles that merge into bigger numbers, and a loss when no move is left. The background stays almost still, so a difference in how you play has fewer possible causes.</p>
<div class="deep"><b>A limit to remember.</b> "Almost still" is not still. These two games differ at the same time in rules, art, price, platform and release timing. So you <b>cannot</b> say "2048 spread fast because its tiles slide all the way": at least four other causes come along with it. A comparison gives you good hypotheses. Playing two games yourself and comparing them is not an A/B test either; to see what a real test needs, read the lesson "A/B testing and drawing the right conclusions". Your own log is a sample of one person.</div>

<h3>Pick a pair and fix the scope</h3>
<ol>
<li><b>Shared core:</b> you can describe the loop of both games in one sentence. If you cannot write that sentence, the pair is too far apart.</li>
<li><b>At least three differences in the rules,</b> not only in the art.</li>
<li><b>Same playing conditions:</b> same device, same number of games, mixed order (A, B, B, A) so that practice in one game does not skew the other. Write down the version and the date you played.</li>
<li><b>One single question:</b> "How do the two games make me think differently within one move?" is better than "Which game is better?".</li>
<li><b>A stopping point:</b> for example 4 games of each, at most 60 minutes of play and 60 minutes of writing.</li>
</ol>

<h3>The 7-row comparison frame</h3>
<p>You still log each game with the template from the lesson "Analysing games like a designer". This frame is the next step: it joins the two logs. Each row fills all five columns.</p>
<table><tr><th>Row</th><th>Question that fills the two fact columns (A and B)</th></tr>
<tr><td>1. Core loop</td><td>Which chain of actions does the player repeat, and how many seconds does each round take?</td></tr>
<tr><td>2. Rules</td><td>What is allowed, what is forbidden, what does the game add after each turn?</td></tr>
<tr><td>3. Fantasy and feel</td><td>What do the art, sound and words make me feel I am doing?</td></tr>
<tr><td>4. Progression and dead ends</td><td>What moves you forward, what gets you stuck, how does it end?</td></tr>
<tr><td>5. Difficulty</td><td>Where does difficulty come from: rules, luck or speed? Which mistake kills me?</td></tr>
<tr><td>6. Controls and first minute</td><td>How many seconds until I can play, how many minutes until I understand the rules?</td></tr>
<tr><td>7. Business model</td><td>When do players pay, with what, and where do they play?</td></tr></table>
<p>The other three columns are <b>Consequence</b> (how the difference makes players act differently), <b>Evidence</b> (your log, the rules, a source you have read) and <b>Confidence</b>. Rate confidence on three levels: <b>high</b> means anyone who tries it will see it; <b>medium</b> means a reasonable inference from the rules; <b>low</b> means a guess, or the word of a party with a stake in it.</p>

<h3>Sample log: five moves</h3>
<p>Before filling in the frame, try a few small positions. Below is one horizontal row of four cells, always swiped left. The mark _ is an empty cell, and the new tile added by the game is not counted yet.</p>
<table><tr><th>Game</th><th>Before</th><th>After</th><th>Merges</th><th>Why</th></tr>
<tr><td>Threes!</td><td>_ 3 3 _</td><td>3 3 _ _</td><td>0</td><td>Each tile moves only one step; nothing is blocked yet, so nothing merges</td></tr>
<tr><td>2048</td><td>_ 2 2 _</td><td>4 _ _ _</td><td>1</td><td>The tiles run to the wall and the second one hits the first</td></tr>
<tr><td>Threes!</td><td>3 3 3 3</td><td>6 3 3 _</td><td>1</td><td>The pair at the wall merges, the two tiles behind only shift one step</td></tr>
<tr><td>2048</td><td>2 2 2 2</td><td>4 4 _ _</td><td>2</td><td>Two pairs merge at once; a tile that has just merged does not merge again in the same turn</td></tr>
<tr><td>Threes!</td><td>1 1 2 3</td><td>1 3 3 _</td><td>1</td><td>1 does not merge with 1, so it becomes a block; the 2 merges into the second 1</td></tr></table>
<p><b>What it tells us:</b> with four equal tiles, one swipe frees 2 cells in 2048 and only 1 in Threes!. The same hand movement wins back twice as much space. Empty space is the player's "health" in this kind of game.</p>

<h3>The full comparison: Threes! and 2048</h3>
<p>A is Threes! (Sirvo, iOS, 6 February 2014). B is the web version of 2048 by Gabriele Cirulli (9 March 2014), because its open source code lets us check the rules directly. Other versions of 2048 may differ.</p>
<table><tr><th>Point compared</th><th>Threes! (A)</th><th>2048 (B)</th><th>Consequence</th><th>Evidence</th><th>Confidence</th></tr>
<tr><td>Movement (rows 1, 2)</td><td>On each swipe, every tile that can move goes exactly one step</td><td>Tiles slide as far as they can</td><td>A: you can adjust single tiles, and small offsets matter. B: the board gathers on one side and big results show at once</td><td>Try the rows above</td><td>High</td></tr>
<tr><td>Merge rules (2)</td><td>1 + 2 = 3; from 3 up, two equal tiles</td><td>Any equal pair</td><td>A: two neighbouring 1s are an obstacle, so you must balance 1s and 2s. B: one rule covers every tile</td><td>In-game rules</td><td>High</td></tr>
<tr><td>Next tile (2, 5)</td><td>Shows the type in advance: 1, 2, or 3 and up; large white tiles carry a "+"</td><td>Not shown; 90% are a 2, 10% are a 4</td><td>A: you prepare a landing spot. B: you keep spare room just in case</td><td>On-screen preview; source code</td><td>High</td></tr>
<tr><td>Where the new tile lands (2, 5)</td><td>Enters from the edge opposite the swipe, in a row or column that just moved</td><td>Any empty cell, at random</td><td>A: a swipe also chooses the area where the new tile lands. B: a small tile can land in the middle of your big ones</td><td>Play test; source code</td><td>High</td></tr>
<tr><td>Scoring (4)</td><td>Counted from the tiles left on the board at the end; 1 and 2 are worth 0; each step up triples: 3, 9, 27, 81, 243...</td><td>Each merge adds the value of the new tile at once</td><td>A: rewards the final board. B: rewards every merge immediately</td><td>Score table worked out by players; source code</td><td>High</td></tr>
<tr><td>End (4)</td><td>No moves left. Merging two 6,144 tiles also ends the game</td><td>No moves left. Reaching the 2048 tile announces a win and you may continue</td><td>A: nearly everyone ends with a loss and chases a record. B: there is a clear finish line, right there in the name</td><td>In-game rules</td><td>High</td></tr>
<tr><td>Learning speed and depth (5, 6)</td><td>Two merge rules, with a separate tutorial</td><td>One merge rule, introduced in a sentence</td><td>B is easier to enter; A makes you weigh more things per move</td><td>Count the rules; your log</td><td>Medium</td></tr>
<tr><td>Tone (3)</td><td>Tiles have faces and voices, and each number has a personality</td><td>Flat tiles that change colour by number, no characters</td><td>A: meeting a new character is also a reward. B: the number is the reward and reads at a glance</td><td>Playing both games</td><td>Fact: high. Consequence: medium</td></tr>
<tr><td>Price and distribution (7)</td><td>1.99 USD at launch; a free version that trades ads for plays since June 2015</td><td>Free, playable straight in the browser, open source (MIT licence)</td><td>B: send a link and another person can play at once. A: earns money from each buyer</td><td>Press of the time; code repository</td><td>Fact: high. Effect on how far it spread: low</td></tr></table>

<h3>A closer look at three differences</h3>
<p><b>Information about the next tile is a dial.</b> Threes! also lets you hold your finger down to preview the result of a swipe. In the development emails the Threes! team published, friends testing the game in December 2013 found that piling tiles into one corner was too strong. The team tried two small changes: add no tile if nothing can move, and hide the number on the incoming white tile. Later they gave a little information back with the "+" mark. This is precious evidence: you can see the decision, the reason and the later adjustment.</p>
<p><b>Scoring tells players what is worth doing.</b> In Threes!, two 48 tiles are worth 243 + 243 = 486 points; merged into a 96 they are worth 729, or 1.5 times as much. In 2048, merging two 64 tiles adds 128 at once. Both encourage merging, but one pays wages at the end of the game and the other pays every time.</p>
<p><b>Be careful when you talk about depth.</b> In 2048, each turn the game adds an average of 0.9 × 2 + 0.1 × 4 = 2.2 to the sum of all tiles, and merging does not change that sum. A 2048 tile therefore needs about 2048 ÷ 2.2 ≈ 931 turns. So the game has a goal, but it is not short at all. The Threes! team wrote that 2048 is broken as a design because both of them beat it on their first try; that is the word of a party involved, so mark it low confidence until you have tried it yourself.</p>

<h3>The copying question: record only what is documented</h3>
<ul>
<li>The Threes! team says it spent 14 months on the game and published about 45,000 words of emails. By their account, 1024 came out on 27 February 2014, 21 days after Threes!; 2048 followed about ten days later.</li>
<li>The 2048 code repository states clearly that it is a clone of 1024, based on a 2048 by Saming, and indirectly inspired by Threes!. Cirulli said he did not know of Threes! when he made it, and he did not charge players (the page had donation buttons).</li>
<li>The Threes! team wrote that it hurt to see their game called a clone of 2048. They did not object to people learning from each other, but wished the original makers had time to enjoy the results first.</li>
</ul>
<p>These two accounts do not rule each other out. When you write a comparison, record who said what and where, and do not guess at motives. The useful question for a designer is: how simple is my core, and which part of my game would be hard to rebuild in a weekend?</p>

<h3>From difference to decision: the "Lantern Wharf" example</h3>
<p>An invented game: <b>Lantern Wharf</b>, a horror puzzle on a 5 × 5 grid. You push lantern rafts along canals; two rafts of the same colour join and shine brighter, while dark areas let the thing under the water creep closer. The question: does a raft drift <b>one cell</b> or <b>until it is blocked</b>?</p>
<p>The comparison above gives a hypothesis: drifting one cell is slow, but players recognise their own mistakes; drifting all the way is fast, but it is hard to know where you went wrong. Make two paper versions and play 5 games of each yourself, in mixed order (illustrative numbers):</p>
<table><tr><th>Measurement</th><th>Version 1: one cell</th><th>Version 2: all the way</th></tr>
<tr><td>Pushes over 5 games</td><td>62, 48, 75, 55, 60 (total 300)</td><td>88, 140, 70, 112, 90 (total 500)</td></tr>
<tr><td>Total time</td><td>1,500 seconds</td><td>1,000 seconds</td></tr>
<tr><td>Average per game</td><td>5 minutes</td><td>3 minutes 20 seconds</td></tr>
<tr><td>Seconds per push</td><td>1,500 ÷ 300 = 5</td><td>1,000 ÷ 500 = 2</td></tr>
<tr><td>Lost games where I could name the wrong push</td><td>4/5</td><td>2/5</td></tr></table>
<p><b>Decision:</b> drift one cell, because this horror game needs players to think and blame themselves, and the target game length is 4-6 minutes. <b>Cost:</b> we lose the satisfying feel of sweeping the whole board. <b>Compensation:</b> the sound of water and the lantern light change clearly at every step. <b>Condition for changing my mind:</b> invite 5 testers; if fewer than 3 can name their wrong push, or the average game runs over 7 minutes, reopen the question. This is still a sample of one, so the decision is only good enough for building the next test version.</p>

<h3>Other pairs to try yourself</h3>
<table><tr><th>Genre</th><th>Pair</th><th>Question to examine</th></tr>
<tr><td>Match-3</td><td>Candy Crush Saga and Royal Match</td><td>When you are one move short, what does the game do in the next 10 seconds?</td></tr>
<tr><td>Auto-shooter</td><td>Vampire Survivors and Archero</td><td>Shooting while moving, or only when standing still: what must the thumb decide?</td></tr>
<tr><td>MOBA</td><td>Lien Quan Mobile and Wild Rift</td><td>How many things does each game ask a newcomer to learn in the first three minutes?</td></tr>
<tr><td>Idle</td><td>Cookie Clicker and AdVenture Capitalist</td><td>When does the player stop tapping, and what is the reason to come back?</td></tr></table>

<h3>Common mistakes</h3>
<ul>
<li><b>Listing without consequences.</b> "A has smiling faces, B doesn't" is only half a sentence. Add: "so players of A...". If you cannot fill it in, delete the row.</li>
<li><b>Picking a winner by downloads.</b> 2048 was reported to have had over 4 million visitors in less than a week; Threes! was Apple's choice for best iPhone game of 2014. The two facts measure different things, and neither one grades the rules.</li>
<li><b>Survivorship bias:</b> looking only at games people still talk about. Many number-merging games were also free and also simple, yet nobody remembers them. Find one more game with the same core that sank, and ask whether it had that "secret" too.</li>
<li><b>Giving all the credit to one difference.</b> Change "because" to "may have contributed", then write down two other causes.</li>
</ul>

<h3>One-page comparison sheet</h3>
<pre>PAIR / VERSIONS / DATE PLAYED / DEVICE:
SHARED CORE (one sentence):
SINGLE QUESTION:
GAMES OF EACH, PLAYING ORDER:

ROW             | A | B | CONSEQUENCE | EVIDENCE | CONFIDENCE
1 Core loop     |   |   |             |          |
2 Rules         |   |   |             |          |
3 Fantasy, feel |   |   |             |          |
4 Progression   |   |   |             |          |
5 Difficulty    |   |   |             |          |
6 First minute  |   |   |             |          |
7 Business      |   |   |             |          |

THE THREE MOST VALUABLE DIFFERENCES:
WHAT I CANNOT CONCLUDE, AND WHY:
DECISION FOR MY GAME:
COST:
MEASUREMENT AND CONDITION FOR CHANGING MY MIND:</pre>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<p><b>Learn without copying the expression.</b> Take home the <i>questions and the cause-and-effect links</i> ("showing the next tile lets players plan"), not the art, names, text, sound, screen layout, or the whole rule set with its numbers. Three practical steps:</p>
<ol><li>Write the lesson as one sentence that names no game.</li>
<li>Close your log and design from that sentence and from your own theme.</li>
<li>Open it again and put the two side by side: if a stranger would take them for the same game, you must change more. Name the games you learned from in your credits or documents.</li></ol>
<p>The legal line differs from country to country; when you plan to release, ask a qualified professional.</p></div>

<h3>Checklist</h3>
<ul><li>The shared core fits in one sentence</li><li>All seven rows have a consequence, evidence and a confidence level</li><li>There are at least three positions or situations that can be tried again, with numbers</li><li>One line states what cannot be concluded</li><li>The decision for your own game has a cost and a condition for changing your mind</li></ul>`,
    takeaways: [
      "The shared part is the background and the differences expose decisions; but many things differ at once, so a comparison only gives hypotheses",
      "A difference is only valuable when it comes with a consequence, evidence and a confidence level",
      "Threes! and 2048 share the board and the swipe, but differ in precision, information, where new tiles land and when rewards are paid",
      "Take home questions and cause-and-effect links, not the art, text, name or the whole rule set"
    ],
    exercise: "Tonight, pick a pair of free games with the same core (or the free version of Threes! and 2048). Play 4 games of each in the order A, B, B, A, then repeat that order once more. Log at least 5 situations with numbers, fill in the 7-row frame, then write one decision for your own game with its cost and a condition for changing your mind.",
    quiz: [
      { q: "Why can't we conclude that \"2048 spread fast because its tiles slide all the way\"?", o: ["Because both games actually share the same sliding rule", "Because price, platform and timing differed as well", "Because only the developers are allowed to explain it", "Because puzzle games can never spread through their rules"], e: "Many things differ at once: rules, price, browser or store, timing, art. A comparison only gives a hypothesis and cannot isolate the credit of one difference." },
      { q: "In Threes!, a 48 tile is worth 243 points and each step up triples. If you merge two 48 tiles into one 96, how much does the board's total score rise?", o: ["96 points", "486 points", "729 points", "243 points"], e: "Before the merge: 243 + 243 = 486. After the merge: 243 × 3 = 729. The gain is 729 - 486 = 243 points." },
      { q: "A row holds four equal tiles that can merge, and you swipe once along it. Not counting the new tile, how many empty cells does the row gain?", o: ["Threes! gains 1, 2048 gains 2", "Threes! gains 2, 2048 gains 1", "Both of the games gain 2 cells", "Threes! gains 0, 2048 gains 3"], e: "Say the four tiles are all 3s in Threes!: only the pair at the wall merges, leaving 6 3 3 _. In 2048 both pairs merge: 2 2 2 2 becomes 4 4 _ _." },
      { q: "Which line in a comparison table is a usable one?", o: ["Threes! is far cuter than 2048, and everybody likes it", "2048 has more players than Threes!, so its rules are better", "Threes! shows the next tile type, so players clear a spot", "Threes! has two merge rules, while 2048 has only one merge rule"], e: "This line has a fact and its consequence for behaviour, and it can be tried again. The last line is true but has no consequence; the other two are taste, or use popularity as evidence." },
      { q: "You learned from Threes! that advance notice helps players plan. What is the best way to take that home?", o: ["Keep the same rules and numbers, and replace only the art", "Ask what your game should show in advance, then test it", "Reuse the tiles with smiling faces but in another colour", "Copy the screen layout, then credit the original at the end"], e: "Take home the question and the cause-and-effect link, then design an answer from your own theme and playtest it. The other three still take the expression or the whole rule set of another game." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
Object.assign(GD_EN.practice, {
  t12: {
    ex: { title: "Sample comparison sheet, partly filled in", html: `
<p><b>Pair:</b> Threes! and the web version of 2048. <b>Shared core:</b> swipe a 4 × 4 board to merge tiles into bigger numbers before space runs out. <b>Question:</b> what do I have to think about on each move? <b>How I played:</b> 4 games of each, order A, B, B, A, done twice (personal measurements are illustrative).</p>
<table><tr><th>Row</th><th>A</th><th>B</th><th>Consequence</th><th>Evidence</th><th>Confidence</th></tr>
<tr><td>Core loop</td><td>About 4 seconds per move</td><td>About 1.5 seconds per move</td><td>In A I think about each move, in B I play in a rhythm</td><td>Timed 50 moves: 200 seconds and 75 seconds</td><td>Medium, one player</td></tr>
<tr><td>Rules</td><td>1 only merges with 2</td><td>Any equal pair merges</td><td>A: two stuck 1s become an obstacle</td><td>1 1 2 3 swiped left leaves 1 3 3 _</td><td>High</td></tr>
<tr><td>Business</td><td>Sold for a one-time price at launch</td><td>Free on the web</td><td>B is easier to send to friends</td><td>Price of 1.99 USD in 2014 press</td><td>Fact high, effect low</td></tr></table>
<p><b>Cannot conclude:</b> why 2048 spread fast, because price, platform and rules differ at the same time. <b>Decision for my game:</b> show the type of enemy in the next wave in advance, but not the position. <b>Cost:</b> less surprise. <b>Change my mind if:</b> fewer than 3 of 5 testers look at the preview.</p>` },
    steps: [
      "Pick a pair of games with a shared core; write the core in one sentence and one single question",
      "Play 4 games of each in mixed order; note the version, the date and the length of each game",
      "Set up at least 5 small situations; log before, after, the number and the cause",
      "Fill in the 7-row frame, with a consequence, evidence and confidence in every row",
      "Underline the 3 most valuable differences and write one thing you cannot conclude",
      "Write one decision for your own game, with its cost and a condition for changing your mind"
    ],
    fields: [["Pair, shared core, question and how you played", "", 4], ["Log of at least 5 situations (before, after, number, cause)", "", 6], ["7-row frame (A, B, consequence, evidence, confidence)", "", 8], ["What you cannot conclude, and the decision for your game", "", 5]],
    check: ["The shared core fits in one sentence and there is only one question", "Every situation has a number and a cause", "No row is missing a consequence or a confidence level", "Downloads are not used to pick a winner", "The decision has a cost and a number that would change your mind"]
  }
});

GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  t12: [
    ["Which two games, which versions? Can you describe the shared core in one sentence? What question do you want to answer, how many games, in what order?", "Vampire Survivors and Archero, phone versions, same device.\nShared core: move to survive, weapons fire on their own, level up to pick skills.\nQuestion: when do I dare to stand still?\n4 runs of each, order A, B, B, A, done twice."],
    ["What was the situation? What did you do, what happened, what is the number? Which rule caused it?", "Archero, room 6: 3 monsters shooting at once, I stood still for 2 seconds and took 1 hit.\nWhy: you only shoot when you stop, so dealing damage means taking a risk.\nVampire Survivors, minute 4: ran non-stop for 30 seconds and still killed monsters, because weapons fire while moving."],
    ["In each row, what does A do and what does B do? So how do players act differently? Where did you see it, and how sure are you?", "Row 2, rules: A shoots only when stopped | B shoots while moving | A must choose the moment, B must choose the path | log situations 1 and 2 | high.\nRow 5, difficulty: A is hard because of bullets | B is hard because of numbers | in A I watch the bullet, in B I watch the gaps | 4 runs of each | medium."],
    ["Is there something you want to conclude without enough evidence? What will you change in your game, what does it cost, and which number would change your mind?", "I don't know which game keeps players longer: I only have my own log.\nDecision: the character's heavy attack only charges after standing still for 1 second.\nCost: newcomers get hit more easily.\nChange my mind if more than 3 of 5 testers never use the heavy attack."]
  ]
});

GD_EN.references = GD_EN.references || {};
Object.assign(GD_EN.references, {
  t12: {
    play: ["Threes! (the paid version, or the free Threes! Freeplay)", "2048, the web version by Gabriele Cirulli (play2048.co)", "Drop7 (number puzzle that Asher Vollmer names as an inspiration)", "Vampire Survivors and Archero (a second pair for practising the 7-row frame)"],
    read: ["Threes: development emails – Asher Vollmer, Greg Wohlwend (asherv.com/threes/threemails; find the December 2013 part about the corner strategy)", "2048 code repository – Gabriele Cirulli (GitHub; read the introduction and the file game_manager.js)", "2048 and the battle of the Threes clones – The Daily Dot (2014 report)"]
  }
});

GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  t12: { note: "The 2048 rules follow the open-source web version by Gabriele Cirulli; the Threes! rules follow guides, a score table and public descriptions. Updated versions may differ. The Threes! team's opinions about 2048 are recorded as their own words. \"Lantern Wharf\", the personal measurements and all their numbers are illustrative and recalculated: 1,500 ÷ 300 = 5; 1,000 ÷ 500 = 2; 2048 ÷ 2.2 ≈ 931." }
});
