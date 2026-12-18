// English content: genre lesson g29 "Party, social deduction and co-op", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g29: {
    time: "50 min",
    title: "Party, social deduction and co-op",
    summary: "In this family of games, what players take home is not victory but a story to retell with friends. This lesson takes apart minigame party collections, find-the-hidden-traitor games, shared-screen and online co-op, clumsy physics co-op, and communication tools such as pings.",
    goals: [
      "Tell the party, social deduction and co-op niches apart and the loop of each",
      "Design information asymmetry and the ratio of hidden players for a social deduction game",
      "Create interdependence between roles in co-op so players have to talk to each other",
      "Keep eliminated players busy and choose communication tools that fit the group"
    ],
    body: `
<h3>Niche map</h3>
<p>What the whole family shares: <b>other players are the content</b>. Rules only build the stage; the laughter, arguments and betrayals come from people.</p>
<table><tr><th>Niche</th><th>What is different</th><th>Well-known games</th></tr>
<tr><td>Minigame collection (party minigames)</td><td>Many games of 10 seconds to 1 minute, rules understood at once, enough luck that weaker players still win</td><td>Mario Party, WarioWare</td></tr>
<tr><td>Phone-based party</td><td>Phones are the controllers, anyone can play; usually writing, drawing, guessing</td><td>Jackbox Party Pack</td></tr>
<tr><td>Clumsy physics brawler</td><td>Floppy characters, controls just hard enough that falling over is funny</td><td>Gang Beasts, Fall Guys</td></tr>
<tr><td>Social deduction</td><td>Some players hide their role; the majority lacks information, the minority knows everything; won by lying and catching lies</td><td>Werewolf / Mafia, Among Us, Town of Salem</td></tr>
<tr><td>Shared-screen co-op</td><td>Same couch, one screen; a flood of tasks that must be split up</td><td>Overcooked, Moving Out</td></tr>
<tr><td>Role-dependent co-op (asymmetric co-op)</td><td>Each person sees or can do something different, so they must talk</td><td>Keep Talking and Nobody Explodes, It Takes Two</td></tr>
<tr><td>“Fun with friends” physics co-op (friendslop)</td><td>Rough graphics, clumsy physics, proximity voice chat; fun because you fail together</td><td>Lethal Company, R.E.P.O., PEAK</td></tr>
<tr><td>Online squad mission co-op</td><td>4 players, one class each, repeatable missions with rising difficulty</td><td>Deep Rock Galactic, Left 4 Dead 2</td></tr></table>
<p>“Friendslop” is recent internet slang for cheap, somewhat janky co-op games that are great fun with friends. The name may change, but the niche is real and sells very well.</p>

<h3>The core loop</h3>
<p><b>Party:</b> enter a game → understand the rules in seconds → play briefly → laugh, compare scores → next game. <b>Social deduction:</b> work and observe → an incident happens (someone dies) → meet, argue, vote → remove one player → repeat until one side wins. <b>Co-op:</b> receive a job → split roles → chaos → rescue each other → finish or fail together. The most valuable part often comes <b>after</b> the match: “you pushed me off the cliff back there, didn't you”.</p>

<h3>Five rules that make the genre</h3>
<p><b>1. Rules understood in 10 seconds, but room for skill.</b> Parties include people who don't play games. One-sentence rules, few buttons, and an element of luck so newcomers sometimes beat experts. Mario Party awards bonus stars at the end (many entries pick the bonus categories at random), one way to keep a comeback possible for whoever is behind.</p>
<p><b>2. Information asymmetry is the engine of social deduction.</b> The majority (villagers) doesn't know who is who; the minority (hidden traitors) knows each other. The minority is usually about 1/5 to 1/4 of the players: 2 hidden traitors among 8. Fewer and villagers find them too easily; more and villagers have no time to reason.</p>
<p><b>3. There must be verifiable evidence and plausible lies.</b> If nothing can be checked, voting is just guessing. If everything can be checked, traitors can't lie. Good games offer “almost certain” clues: who stood near whom, who did which task, who stayed quiet.</p>
<p><b>4. Role interdependence: nobody can do it alone.</b> In good co-op the job is bigger than one person and each person holds a piece. Keep Talking and Nobody Explodes takes it to the extreme: one person sees the bomb, the other holds the manual, and only speech connects them. Overcooked doesn't pre-assign roles, but the cramped kitchen and flood of orders force the team to split the work themselves.</p>
<p><b>5. Eliminated players must still have something to do.</b> Watching for 15 minutes is the fastest way to ruin a session. Either keep matches short, or let dead players keep playing in another form (as ghosts, watching and giving small hints, playing a side game).</p>

<h3>Shared-screen and online co-op</h3>
<ul>
<li><b>Shared screen:</b> choose one shared screen (the camera follows the whole group, with a distance limit) or split screen. Allow joining and leaving mid-game (drop-in/drop-out) so latecomers can play at once.</li>
<li><b>Difficulty by player count:</b> 2 players and 4 players need different numbers of enemies, time or orders.</li>
<li><b>Friendly fire:</b> in serious co-op turn it off or reduce it; in party games it is a source of comedy.</li>
<li><b>Clumsy physics is deliberate:</b> players laugh when a character falls at the crucial moment. But failure must be cheap: quick respawns, small losses.</li>
</ul>

<h3>Communication tools</h3>
<ul>
<li><b>Pings:</b> press one button to mark an object, enemy or destination, with a pre-recorded line from the character. Apex Legends (2019) made this system famous: you can coordinate with strangers without a microphone.</li>
<li><b>Proximity chat:</b> you only hear nearby players, fading with distance. Lethal Company uses this to create scenes where your friend screams and then goes silent in the next room.</li>
<li><b>Quick lines and emotes:</b> “thanks”, “sorry”, “watch out” for people who don't want to talk.</li>
<li><b>Safety:</b> mute, report, turn off chat with strangers, especially in games with children.</li>
</ul>

<h3>Common mistakes</h3>
<ul>
<li>Players eliminated early wait 15 minutes with nothing to do.</li>
<li>Social deduction with no clues: voting becomes guessing, and the best talker always wins.</li>
<li>Co-op where one skilled player can do everything: the rest just stand and watch.</li>
<li>A party game with a 5-minute minigame and complex rules: non-gamers put the controller down.</li>
<li>No pings or quick lines: playing with strangers turns into everyone going their own way.</li>
</ul>

<div class="deep">
<h3>Why people love playing together: the psychology</h3>
<p><b>Fun from people.</b> Nicole Lazzaro (2004) split play emotions into four kinds, one of which is <b>people fun</b>: gloating, pride in front of friends, bonding. This family of games lives almost entirely on that kind of fun.</p>
<p><b>The need for connection.</b> Self-determination theory (Ryan, Rigby and Przybylski, 2006) treats connection with others (relatedness) as one of three core needs in play, alongside feeling competent and feeling free to choose. Role-dependent co-op makes the feeling “I need you, you need me” very clear.</p>
<p><b>Laughter is social.</b> Robert Provine (2000) observed that people laugh far more often with others than when alone. Clumsy physics, falling at the right moment and being betrayed by a friend are all reasons to laugh together, and laughing together brings a group closer.</p>
<p><b>Reading other people.</b> Social deduction is a game about guessing what others are thinking. Players love it because they get to test their ability to read faces and voices, and to lie within a safe frame where nobody is really hurt.</p>
<p><b>The dark side.</b> The online disinhibition effect (Suler, 2004): anonymity and not seeing faces make people say things they wouldn't say in real life. Games with voice chat among strangers must plan for muting, reporting and friends-only modes.</p>
<div class="case"><b>Teardown: Among Us (Innersloth, 2018, exploded in 2020)</b><p>4 to 15 players on a spaceship. Crewmates do small tasks scattered across the map; 1 to 3 impostors sabotage and kill, with a cooldown between kills. Finding a body or pressing the emergency button calls a meeting where the group argues and votes to eject one player. Three smart decisions: <b>tasks</b> give crewmates something to do and create alibis (who was where and when); some tasks are <b>visible to others</b>, so doing one proves you are innocent; <b>dead players become ghosts</b> who still do tasks to help their side win, so nobody sits idle. Crewmates can also win by finishing all tasks, so impostors are always pressed for time. <b>Craft lesson:</b> give the majority a way to win without deduction, give eliminated players something to do, and let the rules create “almost certain” evidence.</p></div>
<h3>Trade-offs</h3>
<ul>
<li><b>Luck and skill:</b> more luck pleases newcomers and annoys experts; less luck does the reverse. Party games lean towards luck, squad mission co-op towards skill.</li>
<li><b>Freedom and dependence:</b> the more separate the roles, the more players must talk, but if one person leaves the whole group is stuck.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: making a game people play together</h3>
<ol>
<li><b>Lock the moment you want players to retell</b> after the match in one sentence (for example “I knew it was you from the start”).</li>
<li><b>Test on paper first</b> for social deduction: role cards, a timer, notes. Rules that break on paper will break on screen.</li>
<li><b>Write a player-count table:</b> for 4, 6, 8 players, how many hidden traitors, how many tasks, how long a match lasts.</li>
<li><b>Calculate the worst case:</b> if the majority keeps guessing wrong, after how many rounds do they lose; how long does the first eliminated player wait.</li>
<li><b>Add communication tools</b> from the very first test build, not at the end.</li>
<li><b>Test with real groups, including non-gamers:</b> note where they laugh, where they go quiet, where someone picks up their phone to scroll.</li>
</ol>
<h3>Worked example: “Lantern Festival Night” (hypothetical game)</h3>
<p>8 players in an old town on a festival night. 6 are <b>lantern makers</b> who must light 48 lanterns (6 each) before dawn. 2 are <b>lantern snuffers</b> who know each other, can “snuff out” a player (remove them from the game) every 40 seconds, and can blow out lit lanterns. Guessing one player at random finds a snuffer with probability 2/8 = 25%.</p>
<table><tr><th>Round</th><th>After a snuff-out</th><th>If the vote is wrong</th></tr>
<tr><td>1</td><td>5 makers, 2 snuffers</td><td>4 makers, 2 snuffers</td></tr>
<tr><td>2</td><td>3 makers, 2 snuffers</td><td>2 makers, 2 snuffers: the snuffers win</td></tr></table>
<p>This means the makers can only afford <b>about one wrong vote</b>: tense but not hopeless, because they have a second way to win by lighting every lantern. Each round lasts about 3 minutes; a full match takes 8–12 minutes. <b>Almost certain clues:</b> a lit lantern can be seen across the whole town, so lighting one in front of others proves your innocence; snuffers can “fake-light” but the lantern stays dark. <b>Eliminated players</b> become fireflies who can still light lanterns (at half speed) and follow one player to watch, but may not speak.</p>
<h3>Questions that come up in design reviews</h3>
<ul>
<li>How long does the first eliminated player wait, and what do they do in the meantime?</li>
<li>Which evidence in the game is “almost certain”, and can the hidden traitors fake it?</li>
<li>Can one skilled player do the whole group's work?</li>
<li>When playing with strangers without a microphone, how do players coordinate?</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Rules understood in about 10 seconds by a non-gamer</li><li>There is a player-count table: roles, tasks, match length for 4, 6, 8 players</li><li>The hidden side is about 1/5 to 1/4 of the players</li><li>The majority has at least one way to win without guessing correctly</li><li>Eliminated players still have something to do</li><li>There are pings or quick lines, plus mute and report</li><li>Failure in co-op is cheap: quick respawns, small losses</li></ul>
</div>`,
    takeaways: [
      "Other players are the content: rules build the stage, the story retold after the match is the product",
      "Social deduction runs on information asymmetry, the ratio of hidden players and almost certain evidence",
      "Co-op works when the job is bigger than one person and each person holds a piece",
      "Eliminated players need something to do; pings and quick lines make playing with strangers work"
    ],
    exercise: "Design a social deduction or co-op game for 4–8 players: the moment you want players to retell, a player-count table (roles, tasks, match length), a worst-case round calculation, something for eliminated players to do, and communication tools.",
    quiz: [
      { q: "A 10-player social deduction game should have about how many hidden traitors?", o: ["2 to 3 players", "Just 1 player", "5 players, a half", "7 to 8 players"], e: "About 1/5 to 1/4 of the players: 2–3 hidden traitors among 10." },
      { q: "Why does Among Us turn dead players into ghosts who still do tasks?", o: ["So impostors can win more quickly", "So matches are cut down by half", "So the eliminated still have work", "So crewmates know who has died"], e: "Eliminated players sitting idle is the fastest way to ruin a session; as ghosts they still help their side win." },
      { q: "How does Keep Talking and Nobody Explodes create role interdependence?", o: ["Each player gets a different weapon", "One sees the bomb, the other has the book", "The screen is split into four equal parts", "The losing side respawns right away"], e: "The defuser has no manual, the manual holder can't see the bomb; only speech connects them." },
      { q: "8 players, 2 hidden traitors, each round 1 is killed then 1 is voted out. If the majority keeps voting wrong, after how many rounds do the traitors win?", o: ["After 1 round", "After 4 rounds", "After 3 rounds", "After 2 rounds"], e: "Round 1: 6→5→4 villagers. Round 2: 4→3→2 villagers, equal to the 2 traitors, so the traitors win." },
      { q: "What problem does a ping system solve?", o: ["Coordinating with strangers without a mic", "Cutting down the level loading time", "Making the game's graphics look much better", "Letting players cast their votes faster"], e: "Press one button to point out an object, enemy or destination with a pre-recorded line; strangers can still coordinate." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g29 = {
  ex: { title: "“Lantern Festival Night” on one page", html: `
<p><b>Moment to retell:</b> “you fake-lit a lantern right in front of me and I didn't notice”.</p>
<p><b>Player-count table:</b> 6 players → 1 snuffer, 36 lanterns · 8 players → 2 snuffers, 48 lanterns · 10 players → 2 snuffers, 60 lanterns. Each round about 3 minutes, a match 8–12 minutes.</p>
<p><b>Worst case (8 players):</b> round 1: 6 makers → 1 snuffed → 5 → wrong vote → 4. Round 2: 4 → 3 → wrong vote → 2 makers, 2 snuffers: the snuffers win. The makers can afford about one wrong vote, and still have a second way to win by lighting every lantern.</p>
<ul><li>Almost certain evidence: a lit lantern is seen across town; fake-lighting leaves it dark</li>
<li>Eliminated players: become fireflies, light lanterns at half speed, follow someone to watch, may not speak</li>
<li>Communication: ping a person or lantern with the line “saw this person here”; proximity chat outside meetings</li></ul>` },
  steps: [
    "Write the moment you want players to retell after the match",
    "Build a player-count table: roles, number of tasks, match length for each player count",
    "Calculate the worst case: if the majority keeps getting it wrong, after how many rounds do they lose",
    "Design almost certain evidence and something for eliminated players to do",
    "Choose communication tools and safety features"
  ],
  fields: [
    ["Moment to retell and niche", "For example: social deduction; “you fake-lit a lantern right in front of me”", 2],
    ["Player-count table (players · roles · tasks · match length)", "For example: 8 players · 2 hidden traitors · 48 lanterns · 8–12 minutes", 4],
    ["Worst case and second way to win", "For example: 2 wrong votes means losing; lighting every lantern also wins", 3],
    ["Evidence, eliminated players and communication", "Almost certain clues, what eliminated players do, pings and safety", 4]
  ],
  check: [
    "The hidden side is about 1/5 to 1/4 of the players",
    "There is a worst-case round calculation",
    "The majority has a way to win without guessing correctly",
    "Eliminated players still have something to do",
    "There are communication tools for players without a mic"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g29 = {
  ctx: "A draft 4-player co-op game: four people on one screen, each with the same set of skills. A level lasts 20 minutes, and dead players must wait until the level ends. Difficulty is the same whether 2 or 4 people play. There is no ping button; the game assumes everyone always uses a microphone. The team wants to add a 6-player social deduction mode with 3 hidden traitors and no clues other than speech.",
  qs: [
    { q: "What risk comes from everyone having the same skill set?", o: ["One skilled player does it all, others watch", "Players don't know which character to pick", "The level becomes far shorter than first planned", "The server has to handle too much at once"], e: "Without role interdependence the skilled player carries the group; split roles or make the job bigger than one person." },
    { q: "How should “dead players wait until the 20-minute level ends” be fixed?", o: ["Stretch the level to 30 minutes to make up", "Ban death by removing all damage entirely", "Quick respawns, or a job while waiting", "Keep it so players learn to be careful"], e: "Failure in co-op must be cheap; eliminated players need to come back soon or have something to do." },
    { q: "What does the same difficulty for 2 and 4 players lead to?", o: ["Two players find it too easy, four too hard", "Two players find it too hard, four too easy", "Nothing changes, since difficulty is fixed", "Four players find the level far too short"], e: "The workload is split among fewer people; adjust enemies, time or tasks to the player count." },
    { q: "What is wrong with no pings and assuming everyone uses a mic?", o: ["Nothing, since everyone has a mic", "The game runs slower on weak machines", "Players will talk far too much", "Strangers or shy players get left out"], e: "Many people play with strangers or don't want to talk; pings and quick lines give them a way to coordinate." },
    { q: "What ratio is 3 hidden traitors among 6, and is it reasonable?", o: ["1/2, too many, villagers can't keep up", "1/6, too few, villagers find them too easily", "1/3, about right, it suits this genre fine", "1/4, reasonable for every game of this kind"], e: "3/6 = 1/2, far above about 1/5–1/4. With 6 players use 1, at most 2 hidden traitors." },
    { q: "With no clues other than speech, what does voting become?", o: ["A purely logical puzzle to solve", "Guessing, the best talker wins", "Fairer for players who are new", "Faster, since nothing needs checking"], e: "Almost certain evidence (who was where, visible tasks) is needed so deduction has a basis." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g29 = {
  play: ["Among Us (tasks as alibis, dead players become ghosts)", "Keep Talking and Nobody Explodes (role interdependence through speech)", "Overcooked! 2 (shared-screen co-op, a flood of tasks)", "It Takes Two (co-op that requires 2 players, a new skill pair each level)", "Lethal Company (proximity chat, clumsy physics)", "Jackbox Party Pack (phones as controllers)", "Apex Legends (ping system)"],
  read: ["Why We Play Games: Four Keys to More Emotion Without Story – Nicole Lazzaro (people fun)", "Characteristics of Games – Elias, Garfield, Gutschera (multiplayer games, luck and skill)", "Laughter: A Scientific Investigation – Robert Provine", "Game Maker's Toolkit channel – Mark Brown"]
};

GD_EN.sourceCatalog = GD_EN.sourceCatalog || {};
Object.assign(GD_EN.sourceCatalog, {
  provine00: { t: "Laughter: A Scientific Investigation (book)" }
});
GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g29 = Object.assign(GD_EN.sourceInfo.g29 || {}, { note: "The ratio of hidden players, round lengths and lantern counts in the example are illustrative numbers (recalculated). The word “friendslop” is new internet slang; its meaning and usage may change." });
