// English content: game teardowns part 2 - Hades (t4), Celeste (t5), Slay the Spire (t6), with practice, field help and further reading.
window.GD_EN = window.GD_EN || {};
GD_EN.teardowns = GD_EN.teardowns || {};

Object.assign(GD_EN.teardowns, {
  t4: {
    time: "60 min",
    title: "Hades teardown: death is the next chapter",
    summary: "Hades turns dying, usually the moment players want to quit, into the moment they look forward to most: going home to hear something new. This lesson dissects the 5 design decisions behind that, the cost of each, and how to bring them into your own game.",
    goals: [
      "Explain why weaving story into the die-and-retry loop holds players better than purely numerical rewards",
      "Analyse boon choices and synergies as \"a different build every run\"",
      "Evaluate God Mode as an accessibility decision, including its cost",
      "Apply at least 2 of these decisions to a hypothetical roguelite of yours, with numbers"
    ],
    body: `
<h3>What this game is</h3>
<p><b>Hades</b> (Supergiant Games, early access from late 2018, full release 2020) is a top-down action roguelite: Zagreus, son of the god Hades, keeps trying to escape the Underworld and is dragged back home every time he dies.</p>
<p>Each run passes through random rooms where he collects powers from the Olympian gods; between runs is \"home\", where the story and relationships move forward.</p>
<p class="muted small">Roguelite: a run-based genre where death sends you back to the start, but some long-term progress is kept (unlike a pure roguelike, where you lose almost everything).</p>

<h3>Five key design decisions</h3>
<table><tr><th>#</th><th>Decision</th><th>Why it works</th><th>Cost</th></tr>
<tr><td>1</td><td>Dying sends you home, and home is where the story advances</td><td>Turns failure into a reward; players have a reason to replay beyond numbers</td><td>A huge amount of dialogue and a complex system for choosing it</td></tr>
<tr><td>2</td><td>Boons: pick 1 of a few, with synergies between two gods</td><td>Every run is a different build; choices matter</td><td>Hard to balance; some builds are far too strong or too weak</td></tr>
<tr><td>3</td><td>Doors show the reward behind them</td><td>Players steer their own run and feel in control</td><td>Less surprise; skilled players who \"optimise\" can lose the fun</td></tr>
<tr><td>4</td><td>God Mode: toggle any time, grows stronger with each death</td><td>Everyone can see the whole story; not treated as \"cheating\"</td><td>Some feel it cheapens victory</td></tr>
<tr><td>5</td><td>Nearly two years of early access, with major updates in waves</td><td>Tested with real players before locking things down; a loyal community</td><td>The game must always be playable; an unfinished version is public</td></tr></table>

<h3>Decision 1: death pushes the story forward</h3>
<p><b>Decision.</b> When Zagreus dies he returns to the hall of the House of Hades. The characters there talk about what just happened: who struck him down, how far he got, the gift he just gave. The game's true ending doesn't come with the first escape; it takes many escapes.</p>
<p><b>Why it works.</b> In most roguelites the death screen is the saddest moment, the one most likely to make players quit. Hades puts a reward (new dialogue, a relationship moving forward) right at that moment. Disappointment is immediately traded for something new to be curious about. The dialogue also mentions the actual cause of death, so players feel the game is \"paying attention\" to them.</p>
<p><b>Cost.</b> To avoid repetition the game needs an enormous number of lines and a system that picks lines by condition (who you've met, what you've done, where you died). Writing, recording and testing thousands of situations is expensive; a small team usually can't do it at that scale.</p>

<h3>Decision 2: boons and synergies</h3>
<p><b>Decision.</b> Each god grants boons around a theme (lightning, knockback waves, weakening, stunning...). When receiving one, players usually choose one of a few. Some \"duo\" boons only appear once you hold the right boons from two gods.</p>
<p><b>Why it works.</b> Small, repeated choices add up to a personal build. Duo boons create the \"oh, these two combine\" moment, a kind of discovery players feel is their own. Each god's clear theme makes the next offer predictable, so choices can be planned.</p>
<p><b>Cost.</b> The number of combinations grows very fast; there are always a few combinations that are overwhelmingly strong or useless. Randomness can also produce a \"bad\" run, so the game needs bad-luck tools (items that make a particular god appear, upgrades at home).</p>

<h3>Decision 3: doors show the reward</h3>
<p><b>Decision.</b> At the end of each room, the exit doors carry an icon for the next room's reward (a boon from which god, money, an upgrade item...). Players choose their path according to their build's needs.</p>
<p><b>Why it works.</b> Randomness that is announced in advance still lets players feel they are deciding. They trade off: a boon room, or a money room to spend at the shop? This is input randomness (you know first, then choose), which feels less unfair than output randomness.</p>
<p><b>Cost.</b> Surprise is lost; meticulous players can choose by formula and runs start to feel alike.</p>

<h3>Decision 4: God Mode</h3>
<p><b>Decision.</b> The settings include God Mode: according to the in-game description, the character takes 20% less damage, and each death reduces damage by another 2%, up to 80%. It can be turned on or off at any time.</p>
<p><b>Why it works.</b> There is no \"easy / normal / hard\" choice at the start, so nobody has to guess their own skill. Growing with each death means the mode adjusts itself to whoever is struggling. The playful name, fitting the mythological world, makes people less embarrassed to use it.</p>
<p><b>Cost.</b> Some players feel a win with God Mode \"doesn't count\"; conversely, some refuse to turn it on even when stuck. The base difficulty still has to be well designed; God Mode is only a safety net.</p>

<h3>Decision 5: early access as a long testing loop</h3>
<p><b>Decision.</b> Hades was released in early access (selling an unfinished version and updating it over time) from late 2018 to 2020, with each major update adding areas, weapons, characters and reworking systems.</p>
<p><b>Why it works.</b> A game with hundreds of combinations needs a great many hours of real play to balance. The team watched what players <i>did</i> with each update, not just what they <i>said</i>. Players also felt part of the process.</p>
<p><b>Cost.</b> Every release must be stable; the team must split effort between new content and keeping the community; a first impression of an unfinished version can be hard to fix.</p>

<div class="deep">
<h3>The psychology underneath: why players want to die one more time</h3>
<p><b>Unfinished business.</b> The Zeigarnik effect (1927): unfinished tasks stay in mind longer than finished ones. Every return home opens a new thread without closing it (a character mid-conversation, a gift not yet returned). Players start the next run with an unanswered question.</p>
<p><b>Three psychological needs.</b> According to self-determination theory (Ryan, Rigby &amp; Przybylski, 2006), games appeal when they satisfy <b>autonomy</b> (choosing doors, choosing boons), <b>competence</b> (seeing yourself fight better, get further) and <b>relatedness</b> (relationships with the characters at home). Most roguelites satisfy only the first two; Hades adds the third right at the moment of defeat.</p>
<p><b>Meaningful failure.</b> Jesper Juul (2013) describes a paradox: we avoid failure in life but seek out games full of it, because failure in a game tells us how to do things differently. Hades adds a layer: failure also gives players a piece of story.</p>
<p><b>Who gets the blame.</b> According to attribution theory (Weiner, 1985), people keep trying when they believe the cause lies with them and can be fixed. Clear attack tells, short rooms, informative doors: players usually know why they died, so they try again instead of quitting.</p>
<p><b>Transported by the story.</b> Green &amp; Brock (2000) showed that once people are \"absorbed\" in a story they look for flaws less and feel more strongly. Hades tells its story during the downtime (at home) rather than interrupting combat, so it doesn't break the rhythm of play.</p>
<div class="case"><b>Case study: why \"die and go home\" isn't something everyone can pull off</b><p>Many earlier roguelites also had a \"hub\" between runs, but the hub was mostly a place to buy upgrades. What makes Hades different is that the hub <b>reacts</b> to the run you just played. A hub that is only a shop gives players an economic reason to come back; a hub that knows who just killed you gives them an emotional one. To learn from this, start by recording what happens in a run (where you died, whom you met, what you picked up) so later dialogue can refer to it.</p></div>
</div>

<h3>Lessons for your game: \"Ten Floors of the Well\" (hypothetical game)</h3>
<p>An ARPG roguelite: a gravekeeper descends ten floors of an ancient well to find their younger brother. On death they wake in the temple at the mouth of the well, home to 5 characters.</p>
<table><tr><th>Item</th><th>Calculation</th><th>Result</th></tr>
<tr><td>Expected returns to the temple before the ending</td><td>Set as a target</td><td>60 returns</td></tr>
<tr><td>Conversations per return</td><td>Average 3 (meet 3 of the 5 characters)</td><td>60 × 3 = 180 conversations minimum</td></tr>
<tr><td>Event-triggered dialogue (killed by boss X, picked up item Y)</td><td>40% of 180</td><td>72 conversations</td></tr>
<tr><td>General dialogue (relationships advancing in order)</td><td>60% of 180</td><td>108 conversations, about 22 per character</td></tr>
<tr><td>God Mode-style assist</td><td>Start at 15%, +3% per death, cap 60%</td><td>Reaches the cap after (60 − 15) ÷ 3 = 15 deaths</td></tr></table>
<p>180 conversations is a number a small team can write, but voice acting must be cut (record only key event dialogue). General dialogue plays in order; event dialogue jumps the queue when its condition occurs. If players return more than 60 times, characters say short repeated lines with variations instead of staying silent.</p>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>How to tear down a game like this yourself</h3>
<ol>
<li><b>Play it first as a player.</b> No notes; just mark the moments you feel \"I want to keep going\" or \"I want to quit\". For a roguelite, play at least 5-10 runs.</li>
<li><b>Draw the loops.</b> Inner (one room), middle (one run), outer (between runs). Write down each loop's reward.</li>
<li><b>Find the most unpleasant moment</b> (for a roguelite: death) and see what the game does exactly then.</li>
<li><b>Write up each decision with the template</b> below; every decision needs an \"instead of\" (an alternative the team could have chosen).</li>
<li><b>Verify by replaying.</b> Turn each claim into a test: \"If the dialogue really reacts to the cause of death, dying to two different bosses will give different lines.\" Replay and record the result.</li>
<li><b>Separate what you observed from what you guessed.</b> Mark guesses as \"hypothesis\" and look for talks or articles by the developers themselves to check against.</li>
</ol>
<pre>GAME: ...          VERSION / PLATFORM: ...         HOURS PLAYED: ...
MOMENT: (which run, minute, what happened)
OBSERVATION: what I saw / heard / did (no inference yet)
DECISION: the team chose ...
INSTEAD OF: they could have chosen ...
WHY IT WORKS: (psychological need or design principle)
COST: (production cost, risk, which players dislike it)
VERIFICATION: replay test -> result
CONFIDENCE: seen first-hand / retested / developer source / only a guess</pre>
<p><b>Verification tips:</b> record video while playing; compare two runs with different conditions (dying on a different floor, using a different weapon); ask someone else to play and see if they hit the same moment. A claim that only holds for you is not yet a design lesson.</p>
</div>

<h3>Common misreadings</h3>
<ul>
<li><b>\"Just add story to a roguelite and players will stay.\"</b> Story only holds players when it reacts to the run and arrives right at defeat. A fixed cutscene after every death becomes a nuisance.</li>
<li><b>\"Hades is easy because it has God Mode.\"</b> The base difficulty is still high; God Mode is optional, and the Heat system lets skilled players raise the difficulty themselves.</li>
<li><b>\"Boons are strong because of big numbers.\"</b> The appeal lies in choosing and combining, not in the numbers. Replace them with random items you don't choose and most of the pull is gone.</li>
<li><b>\"Early access is for making money early.\"</b> For Hades it was a long testing loop; if a team can't update regularly, early access can do harm.</li>
</ul>
<h3>Checklist</h3>
<ul><li>All 3 loops drawn, with each loop's reward</li><li>Every decision has an \"instead of\" and a \"cost\"</li><li>Every claim has a replay test or a developer source</li><li>The lesson for your game has concrete numbers</li></ul>`,
    takeaways: [
      "Put a reward (story, relationships) right at the moment of defeat and defeat becomes a reason to keep playing",
      "Boons work because players choose and discover synergies themselves, not because of big numbers",
      "Randomness announced in advance (doors with icons) keeps the feeling of control",
      "Assistance that grows with each death helps those who struggle without making anyone admit they're bad"
    ],
    exercise: "Pick a roguelite you've played. Describe what the game does right when you die. Then redesign that moment so it gives players an emotional reason (not just currency) to keep playing.",
    quiz: [
      { q: "What most sets the \"home\" in Hades apart from the hub in many other roguelites?", o: ["Home has far more shops than other hubs", "Home reacts to the run you just played", "Home has much better background music", "Home lets you buy back old boons"], e: "A hub that is only a shop gives an economic reason; a hub that knows who just killed you gives an emotional one." },
      { q: "A hypothetical game has an assist mode: 15% less damage, +3% per death, up to 60%. After how many deaths does it reach the cap?", o: ["20 deaths in total", "45 deaths in total", "15 deaths in total", "12 deaths in total"], e: "(60 - 15) ÷ 3 = 15 deaths." },
      { q: "Why do doors with reward icons make a run feel less unfair?", o: ["Because the rewards are always bigger", "Because there's no randomness left", "Because doors make the game load faster", "Because you know first, then choose"], e: "This is input randomness: information comes before the decision, so players feel they are the ones choosing." },
      { q: "Under self-determination theory, which need does Hades add right at the moment of defeat?", o: ["Relatedness to characters", "Competence in combat", "Autonomy in picking paths", "The urge to collect items"], e: "Autonomy and competence exist in many roguelites; Hades puts relatedness (relationships with the characters at home) at the moment of death." }
    ]
  },

  t5: {
    time: "60 min",
    title: "Celeste teardown: hard but fair, and anxiety turned into mechanics",
    summary: "Celeste is a very hard platformer, yet few players feel they died unfairly. This lesson dissects the controls, challenges packed into one screen, Assist Mode, optional strawberries, and how the theme of anxiety is told through the mechanics themselves.",
    goals: [
      "Name and explain the forgiveness mechanics (coyote time, jump buffering, variable jump height)",
      "Calculate the time cost of each death and why instant respawn matters",
      "Analyse Assist Mode and strawberries as two ways to split difficulty for different kinds of players",
      "Point out at least 2 places where the story's theme is expressed through mechanics"
    ],
    body: `
<h3>What this game is</h3>
<p><b>Celeste</b> (2018, Maddy Thorson and Noel Berry, music by Lena Raine) is a 2D platformer: a young woman, Madeline, climbs Celeste Mountain, overcoming the terrain while facing her own anxiety.</p>
<p>The controls are just jump, a single mid-air dash and wall-climbing; the difficulty comes from how levels combine those three. The first version was a small PICO-8 game made during a game jam in 2015.</p>

<h3>Five key design decisions</h3>
<table><tr><th>#</th><th>Decision</th><th>Why it works</th><th>Cost</th></tr>
<tr><td>1</td><td>Controls with many hidden forgiveness mechanics</td><td>The game does what the player meant, not exactly what each frame says</td><td>Laborious tuning; hard to explain to teammates</td></tr>
<tr><td>2</td><td>Each challenge fits in one screen; death respawns you almost instantly</td><td>Failure is cheap, the cause is clear, retries are constant</td><td>Very dense level design; every room must stand on its own</td></tr>
<tr><td>3</td><td>Assist Mode: adjust speed, extra dashes, invincibility</td><td>Everyone can reach the end of the story</td><td>Debate about \"playing it properly\"</td></tr>
<tr><td>4</td><td>Strawberries: optional challenges that give almost no power</td><td>Skilled players get more to do, newcomers aren't blocked</td><td>Some feel the reward is missing</td></tr>
<tr><td>5</td><td>The theme of anxiety told through mechanics</td><td>Players feel it rather than just being told</td><td>Story and mechanics must be built together from early on</td></tr></table>

<h3>Decision 1: tight but generous controls</h3>
<p><b>Decision.</b> The developer publicly shared a list of the hidden forgiveness mechanics in Celeste. The three best known:</p>
<ul>
<li><b>Coyote time:</b> you can still jump for a brief moment after leaving a ledge.</li>
<li><b>Jump buffering:</b> press jump slightly before landing and the game remembers it, jumping the moment you touch down.</li>
<li><b>Variable jump height:</b> a quick tap gives a low jump, holding gives a high one.</li>
</ul>
<p>There are also small corrections such as nudging the character around a corner when their head just clips the edge of a ceiling. Madeline's hair colour shows whether a dash is available, so players don't need to look at a meter.</p>
<p><b>Why it works.</b> Players judge a game by their intent, not by frames. When they press \"on time\" by feel and the game doesn't jump, they blame the game. Forgiveness mechanics close the gap between intent and result, so the game can be very hard and still feel fair.</p>
<p><b>Cost.</b> Each mechanic is another constant to tune and may interact oddly with others (coyote time plus dash, for example). Speedrunners will exploit them, so the team has to decide which are bugs and which are skills.</p>

<h3>Decision 2: one screen, one challenge, instant respawn</h3>
<p><b>Decision.</b> Levels are split into rooms roughly one screen in size. Death returns you to the start of the room almost instantly, with no loading screen or penalty.</p>
<p><b>Why it works.</b> The shorter the time from death to retry, the better players keep their rhythm and the idea they just had. A small room means the whole challenge is visible, so when they die they know where they went wrong. Failure becomes part of learning, not a punishment.</p>
<p><b>Cost.</b> Every room has to be a complete small puzzle; the number of rooms to build is very large. Wide spaces and free exploration are harder to do within this frame.</p>

<h3>Decision 3: Assist Mode</h3>
<p><b>Decision.</b> The settings include Assist Mode, which allows: slowing the game speed, infinite wall-climb stamina, extra mid-air dashes, and invincibility. The game states clearly that the original experience is designed to be hard, but using assistance is a valid choice for the player.</p>
<p><b>Why it works.</b> Instead of lumping difficulty into one \"easy/hard\" switch, Celeste lets each part be adjusted, so players take exactly what they need (someone with slower reflexes might only lower the speed). A story about overcoming your own limits reaches many more people.</p>
<p><b>Cost.</b> Some players and writers have argued that assistance dilutes the sense of conquest. Assist Mode itself also has to be tested (being invincible yet still able to get stuck somewhere is a bug).</p>

<h3>Decision 4: strawberries are a challenge, not power</h3>
<p><b>Decision.</b> Strawberries sit in places harder than the main path. Collecting them doesn't make the character stronger; the game makes clear they're mostly for bragging rights. Besides strawberries there are cassette tapes that unlock harder \"B-sides\" and golden strawberries that require clearing a whole chapter without dying.</p>
<p><b>Why it works.</b> The main path is for everyone; skilled players set extra goals for themselves. Because strawberries give no power, those who skip them aren't disadvantaged later, so nobody feels forced.</p>
<p><b>Cost.</b> Players who like concrete rewards may ignore them entirely; others feel uneasy about \"not collecting enough\".</p>

<h3>Decision 5: anxiety told through mechanics</h3>
<p><b>Decision.</b> A few examples: in the gondola scene, when Madeline panics, the player keeps a feather inside a box that moves up and down, like a breathing exercise. Madeline's \"other self\" chases her and repeats the player's path, so they can't stop. When Madeline accepts that part of herself, she gains an extra dash for the final climb.</p>
<p><b>Why it works.</b> Players aren't just told the character is anxious; their hands feel the pressure and feel the relief. The story's reward (self-acceptance) is a mechanical reward (two dashes), so the two reinforce each other.</p>
<p><b>Cost.</b> Story and mechanics must be made at the same time; you can't write the story and then \"attach\" it. A sensitive theme also requires careful writing so real suffering doesn't become decoration.</p>

<div class="deep">
<h3>The psychology underneath: why you'd die a thousand times and still want to play</h3>
<p><b>Flow.</b> Csikszentmihalyi (1990) describes the absorbed state that comes when a challenge matches your skill and feedback is immediate. Instant respawn keeps feedback immediate; short rooms keep goals clear; strawberries and B-sides give skilled players extra challenge so they don't get bored.</p>
<p><b>Attribution.</b> According to Weiner (1985), people keep trying when they believe a failure was caused by them and is fixable. Forgiveness mechanics remove the deaths caused \"by the game\"; what's left is the player's own mistake, and they see it as fixable.</p>
<p><b>Meaningful failure.</b> Juul (2013): failure in games is appealing when it tells us what to do differently. A death that costs a few seconds and gives new information is a death \"worth it\".</p>
<p><b>Competence and autonomy.</b> Under self-determination theory (Ryan, Rigby &amp; Przybylski, 2006), feeling yourself improve is a core need. Assist Mode respects autonomy: players decide their own level of assistance and aren't judged by the game.</p>
<p><b>The body understands before the head.</b> Swink (2008) calls the feeling of control \"game feel\": the blend of real-time control, simulated space and polish. When game feel is good, players feel the character as an extension of their hands, so a theme of anxiety told through the hands reaches deeper than one told through text.</p>
<div class="case"><b>Case study: the control code made public</b><p>In 2020 the developers put the source code for Celeste's character controller on GitHub for people to learn from. Game makers can read the constants and states (standing, jumping, dashing, climbing...) directly instead of guessing. This is a rare example of a teardown claim that can be checked against the original source.</p></div>
</div>

<h3>Lessons for your game: \"Breathless Corridor\" (hypothetical game)</h3>
<p>A horror platformer: players hold their breath to sneak past things that react to sound. Goal: hard, tense, but never an unfair death. The game runs at 60 frames per second (1 frame ≈ 16.7 ms).</p>
<table><tr><th>Parameter</th><th>Value</th><th>In time</th></tr>
<tr><td>Coyote time</td><td>6 frames</td><td>6 × 16.7 ≈ 100 ms</td></tr>
<tr><td>Jump buffering</td><td>6 frames</td><td>≈ 100 ms</td></tr>
<tr><td>Hold time for maximum jump height</td><td>12 frames</td><td>≈ 200 ms</td></tr>
<tr><td>Time from death to regaining control</td><td>30 frames</td><td>0.5 seconds</td></tr></table>
<p><b>The cost of dying.</b> In a hard room the average player dies 30 times. A 0.5-second respawn: 30 × 0.5 = 15 seconds of waiting. With a 4-second respawn (death screen + loading): 30 × 4 = 120 seconds, 2 minutes just waiting, 8 times as much. In horror games this is a common mistake: wanting \"tension\", designers make the death screen long; the result is that fear turns into boredom.</p>
<p><b>Theme through mechanics:</b> breath-holding is limited (like wall-climb stamina); as breath runs out, a heartbeat sound grows louder. In the final chapter the character learns to breathe slowly: the breath bar gets longer, as the story's reward. <b>Assist mode:</b> lower speed, infinite breath, mute the heartbeat (for players sensitive to pounding sounds).</p>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>How to tear down a game like this yourself</h3>
<ol>
<li><b>Separate the layers:</b> controls (what your hands feel), levels (how challenges are arranged), structure (chapters, collectibles), story and theme.</li>
<li><b>Dissect the controls with tests:</b> leave a ledge and press jump later and later; press jump earlier and earlier before landing; hold the jump button for different lengths. Record video at 60 frames per second and count frames to estimate.</li>
<li><b>Measure the cost of death:</b> time from death to regaining control; count deaths in one room; multiply to get total waiting time.</li>
<li><b>Find where story touches mechanics:</b> which moments change the mechanics because of the story, or tell the story through what your hands do?</li>
<li><b>Write it up with the template</b> and check against original sources where they exist (developer articles or talks, public source code).</li>
</ol>
<pre>MECHANIC / MOMENT: ...
TEST: what I did to check (e.g. leave the ledge then press jump 1, 2, 3... frames late)
RESULT: (frames counted on video: can still jump up to frame ...)
INFERRED DECISION: ...
INSTEAD OF: ...
WHY IT WORKS: ...
COST: ...
CONFIDENCE: frame count / read the source / feel only</pre>
<p><b>Note when counting frames:</b> screen-recording video can lag or drop frames; run each test at least 5 times and take the most frequent result. Note clearly that it's an estimate.</p>
</div>

<h3>Common misreadings</h3>
<ul>
<li><b>\"Celeste is hard because the controls are strict.\"</b> The opposite: the controls are very generous; the difficulty is in how rooms are arranged.</li>
<li><b>\"Add coyote time and you're done.\"</b> Forgiveness is a set; without jump buffering or ceiling-corner correction there are still \"unfair death\" spots.</li>
<li><b>\"Assist Mode is easy mode.\"</b> It's a set of separate adjustments; players pick exactly the part they need, and the game doesn't judge them.</li>
<li><b>\"The theme is part of the plot.\"</b> In Celeste the theme lives in the mechanics too; remove the mechanics and the story loses half its weight.</li>
</ul>
<h3>Checklist</h3>
<ul><li>All 3 forgiveness mechanics tested and results recorded</li><li>Time from death to retry measured and total waiting time calculated</li><li>At least 2 places found where the theme is told through mechanics</li><li>The lesson for your game has concrete parameters (frames, milliseconds)</li></ul>`,
    takeaways: [
      "A game is hard but fair when the controls follow the player's intent, thanks to a set of forgiveness mechanics",
      "Time from death to retry is the cost of failure: the shorter it is, the more players dare to try",
      "Split difficulty into separate adjustments and optional challenges instead of one easy/hard switch",
      "A theme is strongest when the player's hands feel it, not just when their eyes read it"
    ],
    exercise: "Open a platformer you own. Run 3 tests (coyote time, jump buffering, variable jump height), record video and estimate the frame counts. Also note the time from death to retry. Compare with the numbers you plan to use in your own game.",
    quiz: [
      { q: "The game runs at 60 frames per second with a 4-frame jump buffer. A player presses jump 90 ms before landing. What happens?", o: ["The input is dropped: 4 frames is only ≈ 67 ms", "The character jumps the moment they land on the ground", "The character jumps immediately in mid-air", "The character jumps twice as high as normal"], e: "4 × 16.7 ≈ 67 ms < 90 ms, so the input expired before landing. To catch it you'd need at least 6 frames (≈ 100 ms)." },
      { q: "Why do forgiveness mechanics let a game be hard yet feel fair?", o: ["They reduce the number of rooms to clear", "They dodge obstacles automatically", "Results match what the player intended", "They make the character invincible"], e: "Players judge by intent. When they press on time by feel and the game still jumps, the remaining deaths are their own mistakes and fixable." },
      { q: "A hard room averages 30 deaths. How much does total waiting time differ between a 0.5-second and a 4-second respawn?", o: ["A difference of roughly 45 seconds or so", "A difference of exactly 105 seconds", "A difference of about 30 seconds", "Hardly any difference at all"], e: "30 × 4 = 120 seconds versus 30 × 0.5 = 15 seconds: 105 seconds apart for just one room." },
      { q: "Strawberries in Celeste give almost no power. How does that help?", o: ["Skilled players get goals, newcomers lose nothing", "The game gets much shorter because there are fewer rooms", "Players must collect all to clear a chapter", "It helps the game sell more paid content"], e: "An optional challenge that gives no power means nobody is forced to collect it to keep up later." }
    ]
  },

  t6: {
    time: "60 min",
    title: "Slay the Spire teardown: informed choices and data-driven balance",
    summary: "Slay the Spire combines deck-building with a roguelike and shows players in advance what enemies intend to do. This lesson dissects why clear information makes choices deeper, how cards and relics create archetypes, and how the team used data to balance.",
    goals: [
      "Explain why showing enemy intent turns every turn into a solvable puzzle",
      "Analyse card-relic synergies and archetypes",
      "Read a table of pick rates and win rates and spot selection bias",
      "Apply intent display and data-driven balance to a hypothetical game"
    ],
    body: `
<h3>What this game is</h3>
<p><b>Slay the Spire</b> (Mega Crit Games, early access from late 2017, full release early 2019) is a deck-building roguelike: players climb a spire through three acts, each fight a turn-based battle played with cards.</p>
<p>You start with a weak deck; after each fight you pick one more card (or skip), collect relics with passive effects, and choose a path on a branching map. The developers have said the game was inspired by Dream Quest.</p>
<p class="muted small">Deck-building: the deck is built up during play, unlike card games where the deck is assembled before a match.</p>

<h3>Five key design decisions</h3>
<table><tr><th>#</th><th>Decision</th><th>Why it works</th><th>Cost</th></tr>
<tr><td>1</td><td>Show enemy intent (how much it will hit, will it defend, will it buff)</td><td>Every turn is a puzzle with full information</td><td>Less surprise; enemies must be designed differently</td></tr>
<tr><td>2</td><td>After a fight: pick 1 of 3 cards, or skip</td><td>Refusing is also a choice; a lean deck is a strong deck</td><td>Newcomers often take too many and don't understand why they lose</td></tr>
<tr><td>3</td><td>Cards and relics synergise into archetypes</td><td>Each climb has its own identity; combinations to discover</td><td>A huge combination space, hard to balance</td></tr>
<tr><td>4</td><td>A branching map showing the whole act, with elites, campfires, shops</td><td>Long-range risk-reward planning</td><td>Meticulous players optimise until surprise is gone</td></tr>
<tr><td>5</td><td>Balancing based on data from real players during early access</td><td>Spots problems a handful of testers can't</td><td>Data is easy to misread; it must be combined with feel</td></tr></table>

<h3>Decision 1: show enemy intent</h3>
<p><b>Decision.</b> Above each enemy is an icon showing what it will do next turn: attack (with the damage number, accounting for current effects), defend, buff, inflict a debuff, or unknown.</p>
<p><b>Why it works.</b> In a card game the biggest risk is losing to something you couldn't have known. Seeing \"the enemy will hit for 14\", players ask: block all 14, kill it first, or take the hit to attack hard? The information doesn't make the game easier; it makes the question clearer. The randomness is in the cards you draw; the decision belongs to the player.</p>
<p><b>Cost.</b> Enemies can no longer ambush you; difficulty must come from combinations of intents (defend and attack, multi-hit attacks) and resource pressure. Some enemies still show an \"unknown\" intent to keep a little surprise, but sparingly.</p>

<h3>Decision 2: you get to choose, and to refuse</h3>
<p><b>Decision.</b> After a fight you usually pick 1 of 3 cards or skip. There are ways to remove cards from the deck (shops, events) and to upgrade cards at campfires.</p>
<p><b>Why it works.</b> The more cards in a deck, the harder it is to draw the strong ones. So \"skip\" is a real decision, not a wasted turn. Players gradually learn that few-but-right beats many-but-messy: a strategic lesson the game teaches through consequences, not text.</p>
<p><b>Cost.</b> Newcomers rarely grasp this early and easily lose without knowing why. The game relies on many losses to teach, so those who won't accept losing quit early.</p>

<h3>Decision 3: synergies and archetypes</h3>
<p><b>Decision.</b> Each character has groups of cards built around an idea (for example: stacking strength, exhausting cards for effects, accumulating poison, energy orbs). Relics bend the rules (extra energy each turn but with a condition) and can turn an ordinary card into the centre of the whole deck.</p>
<p><b>Why it works.</b> Archetypes give players a story for each climb (\"this run is a poison deck\"). Because cards are offered at random, players must adapt: want a poison deck but don't see good poison cards, so switch direction. That's the skill of reading the situation, not memorising a formula.</p>
<p><b>Cost.</b> With hundreds of cards and relics, some combinations break the game. The team has to accept some very strong combinations as rare rewards, and only fix them when they appear too often.</p>

<h3>Decision 4: the map shows the whole act</h3>
<p><b>Decision.</b> At the start of each act, players see the whole branching map: normal fights, elite fights (harder, rewarding relics), campfires (heal or upgrade a card), shops, events, and even the name of the act's boss.</p>
<p><b>Why it works.</b> Players plan: with a strong deck, route through more elites; with low health, choose the path with campfires. Knowing the boss helps pick suitable cards early. It's the same principle as enemy intent: give information first so decisions carry weight.</p>
<p><b>Cost.</b> Less surprise at the map level; the game compensates with random events and rewards you can't see in advance.</p>

<h3>Decision 5: balance with data</h3>
<p><b>Decision.</b> During early access, the team collected run data (which cards were offered, how often they were picked, how often decks containing them won, where players died) to decide what to change. Anthony Giovannetti presented this approach in a GDC 2019 talk on metrics-driven design and balance.</p>
<p><b>Why it works.</b> With thousands of combinations, a few testers can't find everything. Data from a very large number of runs shows which cards almost nobody picks and which bosses kill too many people.</p>
<p><b>Cost.</b> Data tells you <i>what</i>, not <i>why</i>. A rarely picked card might be weak, or might just be hard to understand. Misreading leads to wrong fixes (see the example below).</p>

<div class="deep">
<h3>The psychology underneath: why information makes choices deeper</h3>
<p><b>Interesting choices need information.</b> Sid Meier (GDC 2010) spoke about player psychology: players judge a game by perception, not by the real numbers. A choice is only interesting when players can anticipate its consequences. Without information, any choice is a coin toss.</p>
<p><b>Attribution.</b> According to Weiner (1985), when players see the cause of a loss in their own decision (\"I should have blocked that turn\"), they want to try again. Visible intent means almost every loss can be traced back to a choice.</p>
<p><b>Input and output randomness.</b> Geoff Engelstein distinguishes randomness that happens before a decision (input: the cards you draw, the cards offered) from randomness that decides the outcome after you choose (output: does the hit land). Slay the Spire uses almost only input randomness in combat, so players always have something to think about.</p>
<p><b>What you make yourself, you value more.</b> The IKEA effect (Norton, Mochon &amp; Ariely, 2012): people value what they built themselves. A deck built through dozens of choices gives a sense of ownership a pre-built deck lacks.</p>
<p><b>Competence.</b> Self-determination theory (Ryan, Rigby &amp; Przybylski, 2006): players feel themselves improving through better decisions, not through character stats. That's why veteran players keep returning to higher difficulty levels.</p>
</div>

<h3>Worked example: reading the data of \"Talisman Book\" (hypothetical game)</h3>
<p>A horror deck-builder: an exorcist fights ghosts with talismans. Data from 10,000 runs, overall win rate 20% (2,000 winning runs).</p>
<table><tr><th>Talisman</th><th>Times offered</th><th>Times picked</th><th>Pick rate</th><th>Wins with card</th><th>Win rate with card</th></tr>
<tr><td>Fire Talisman</td><td>4,000</td><td>2,400</td><td>60%</td><td>360</td><td>15%</td></tr>
<tr><td>Stone Talisman</td><td>3,500</td><td>1,750</td><td>50%</td><td>350</td><td>20%</td></tr>
<tr><td>Mirror Talisman</td><td>3,000</td><td>450</td><td>15%</td><td>135</td><td>30%</td></tr></table>
<ul>
<li><b>Fire Talisman:</b> picked often but wins less than average (15% vs 20%). It may be a \"trap\": looks strong (big damage number) but weakens the deck. Possible fix: revise the description, or add a clearer drawback so players pick it at the right time.</li>
<li><b>Stone Talisman:</b> right at the average, no need to touch it.</li>
<li><b>Mirror Talisman:</b> rarely picked but wins a lot (30%). Don't rush to buff it: maybe only skilled players pick it, or only when the deck already has matching cards. This is <b>selection bias</b>. Check by splitting the data by player skill and by archetype before changing anything.</li>
</ul>
<p><b>Ghost intent in \"Talisman Book\":</b> replace icons with omens that fit the theme (a lengthening shadow = about to attack, with the number; a candle going out = about to inflict a debuff). Keep the number clear: the theme must not hide the information.</p>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>How to tear down a game like this yourself</h3>
<ol>
<li><b>List all the information the game shows before players decide</b> (enemy intent, the map, shop prices, cards offered). Then list what is hidden. The balance between the two lists tells you whether the game tests mind or reflexes, planning or adapting.</li>
<li><b>Record one hard fight turn by turn:</b> cards in hand, enemy intent, what you played and why. After the fight, find the turn that decided the outcome.</li>
<li><b>Test the opposite:</b> replay with the same character but deliberately take every card offered. Compare. If the big deck loses more, you've verified the claim \"skipping is a real choice\".</li>
<li><b>Draw a synergy map:</b> pick 5-8 cards and relics, draw \"strengthens\" arrows. A cluster with many arrows is an archetype.</li>
<li><b>Look for developer sources</b> (talks, patch notes) to check balance claims; patch notes show what the team changed and in what order.</li>
</ol>
<pre>FIGHT: (act, floor, enemy)          CHARACTER / DECK: ...
TURN | HAND | ENEMY INTENT | I PLAYED | WHY
1    | ...  | ...          | ...      | ...
OBSERVED DESIGN DECISION: ...
INSTEAD OF: ...
WHY IT WORKS: ...
COST: ...
VERIFICATION: replay test -> result
CONFIDENCE: ...</pre>
</div>

<h3>Common misreadings</h3>
<ul>
<li><b>\"Showing intent makes the game easier.\"</b> It makes the question clearer, and lets the team design fights that demand more precise calculation.</li>
<li><b>\"A rarely picked card is a weak card.\"</b> It may be hard to understand, or strong only in one archetype; look at win rates by group before fixing.</li>
<li><b>\"With data you don't need feel.\"</b> Data only shows what happened; why needs play and talking to players.</li>
<li><b>\"The more synergies the better.\"</b> If every card fits every other card, there are no clear archetypes; synergies need boundaries.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Listed the information shown and the information hidden</li><li>Recorded one hard fight turn by turn and found the deciding turn</li><li>Ran at least one opposite test when replaying</li><li>Considered selection bias when reading data</li></ul>`,
    takeaways: [
      "Showing players in advance what enemies will do turns luck into a solvable puzzle",
      "Being able to refuse is a real choice: a lean, focused deck beats a big one",
      "Archetypes come from bounded synergies between cards and relics",
      "Data tells you what, not why; beware selection bias"
    ],
    exercise: "Play a deck-builder or turn-based tactics game. Record one hard fight turn by turn (cards in hand, opponent intent, what you played, why). Then list all the information the game gives you in advance and propose one piece of information to add or remove, with your reasons.",
    quiz: [
      { q: "Why doesn't showing enemy intent make Slay the Spire easier?", o: ["Enemies get double health to compensate for it", "Intents are often shown incorrectly", "Players can't read the icons", "Difficulty shifts to resource calculation"], e: "The question is clearer, not easier: do you have enough energy to block and attack? The team can design fights that demand more precise calculation." },
      { q: "You have 3 energy and 15 health. The enemy has 10 health and intends to hit for 14. In hand: Block 5 (1 energy), Slash 6 (1), Heavy Blow 12 (2). What's the best play?", o: ["Play Block 5 then Slash 6, taking 9 damage", "Play Heavy Blow 12 so the enemy dies first", "Play Slash 6 twice if you can draw another", "Play nothing and save all energy for next turn"], e: "12 ≥ 10 health: the enemy dies on your turn and the 14 never lands. Knowing the intent lets you compare \"block\" with \"kill first\"." },
      { q: "Mirror Talisman: 15% pick rate, 30% win rate (overall 20%). What should you do first?", o: ["Split the data by skill and by archetype", "Buff it right away because few players pick it", "Nerf it now because it wins too much", "Remove the card to keep things simple"], e: "Maybe only skilled players or already-matching decks pick it (selection bias). Split the groups before drawing conclusions." },
      { q: "Why is \"skip\" a real choice in a deck-builder?", o: ["Because skipping grants extra gold", "Because the skipped card returns later", "Big decks rarely draw the strong cards", "Because skipping weakens the enemies"], e: "Each weak card added lowers the chance of drawing strong ones; a lean, focused deck is usually stronger." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
Object.assign(GD_EN.practice, {
  t4: {
    ex: { title: "Sample teardown of one Hades decision", html: `
<p><b>Moment:</b> run 4, killed by the floor 1 boss, back home.</p>
<p><b>Observation:</b> a character at home mentions exactly the boss that just killed me; in the previous run I died elsewhere and the line was different.</p>
<p><b>Decision:</b> home dialogue reacts to the cause of death. <b>Instead of:</b> a \"Defeat\" screen with a retry button.</p>
<p><b>Why it works:</b> turns disappointment into curiosity; the need for relatedness is met right at the moment of defeat.</p>
<p><b>Cost:</b> a lot of dialogue and conditions. <b>Verification:</b> died to 2 different bosses -> 2 different lines (tried 3 times). <b>Confidence:</b> retested.</p>` },
    steps: [
      "Pick a game (ideally one you've played for at least 5 hours) and write 2 lines: what the game is",
      "Draw the 3 loops (inner, middle, outer) and write down each loop's reward",
      "Choose 3 design decisions; for each write: decision -> instead of -> why it works -> cost",
      "For the most important decision, design a replay test, play it and record the result",
      "Write one lesson to apply to your game, with at least one number"
    ],
    fields: [["Chosen game and its 3 loops with rewards", "", 4], ["3 decisions (decision -> instead of -> why it works -> cost)", "", 7], ["Replay test and result", "", 3], ["Lesson for your game (with numbers)", "", 4]],
    check: ["Every decision has an \"instead of\" and a \"cost\"", "\"Why it works\" links to a psychological need or design principle", "At least one test was actually replayed", "What was observed is clearly separated from what was guessed", "The lesson for your game has concrete numbers"]
  },
  t5: {
    ex: { title: "Sample control-feel measurement sheet", html: `
<p><b>Game:</b> a 2D platformer, PC version, recorded at 60 frames per second.</p>
<ul><li>Coyote time: leave the ledge then press late; can still jump up to about frame 5 (≈ 83 ms), 5/5 tries.</li>
<li>Jump buffering: pressing 6 frames early still jumps, 8 frames doesn't (≈ 100-133 ms).</li>
<li>Variable jump height: yes; a quick tap jumps about half the height of a long hold.</li>
<li>Death to regaining control: ≈ 1.2 seconds. Hardest room: 22 deaths -> ≈ 26 seconds of waiting.</li></ul>
<p><b>Conclusion:</b> generous controls; low cost of death. Applied: my game uses 6 frames of coyote time and a respawn under 1 second.</p>` },
    steps: [
      "Pick a platformer or action game you own; turn on screen recording at 60 frames per second",
      "Run the 3 forgiveness tests, each at least 5 times, counting frames on the video",
      "Measure time from death to regaining control, count deaths in one hard room, calculate total waiting time",
      "Find one place where a theme or emotion is told through mechanics (if there isn't one, say so)",
      "Write parameters for your game and explain why"
    ],
    fields: [["Chosen game and results of the 3 forgiveness tests (frames, ms, number of tries)", "", 5], ["Cost of death: respawn time × number of deaths", "", 3], ["Where the theme is told through mechanics", "", 3], ["Parameters for your game and reasons", "", 4]],
    check: ["Each test run at least 5 times and noted as an estimate", "Frames converted to milliseconds correctly (1 frame at 60 fps ≈ 16.7 ms)", "Total waiting time calculated for one room", "Your game's parameters have reasons tied to the feeling you want to create"]
  },
  t6: {
    ex: { title: "Recording one fight turn by turn (sample)", html: `
<table><tr><th>Turn</th><th>Hand</th><th>Enemy intent</th><th>I played</th><th>Why</th></tr>
<tr><td>1</td><td>Block, Block, Slash, Slash, Heavy Blow</td><td>Attack 11</td><td>Block, Heavy Blow</td><td>Block 5, take 6 to deal 12</td></tr>
<tr><td>2</td><td>Block, Slash, Slash, Buff, Block</td><td>Buff</td><td>Slash, Slash, Buff</td><td>The enemy isn't attacking: pile on damage</td></tr>
<tr><td>3</td><td>Block, Block, Slash, Heavy Blow, Slash</td><td>Attack 6 × 3</td><td>Block, Block, Slash</td><td>18 damage is too much, must block</td></tr></table>
<p><b>Deciding turn:</b> turn 2, the enemy buffed so no need to block. <b>Shown:</b> intent, health, effects. <b>Hidden:</b> order of the draw pile. <b>Proposal for my game:</b> also show how many cards are left in the draw pile, so players can calculate odds.</p>` },
    steps: [
      "Pick a deck-builder or turn-based tactics game",
      "List the information shown and the information hidden before each decision",
      "Record one hard fight turn by turn and point out the turn that decided the outcome",
      "Run one opposite test when replaying (e.g. take every card) and compare",
      "Propose one change to information in your game, with reasons"
    ],
    fields: [["Chosen game: information shown / hidden", "", 4], ["Turn-by-turn table of one fight and the deciding turn", "", 6], ["Opposite test and result", "", 3], ["Information proposal for your game", "", 3]],
    check: ["Both lists present: shown and hidden", "The table gives a reason for each turn, not just the cards played", "The opposite test was actually played and has a result", "The proposal says clearly what decision the information helps players make"]
  }
});

GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  t4: [
    ["What is the game in 2 lines? What are the inner, middle and outer loops, and what does each reward?", "Dead Cells: action roguelite.\nInner: one fight -> gold, cells.\nMiddle: one run -> weapons, power scrolls.\nOuter: between runs -> permanent unlocks paid with cells."],
    ["What did the team choose, instead of what? Why does it work for players? What does it cost?", "Permanent unlocks from cells -> instead of losing everything on death -> losing still feels like progress (competence) -> later runs get easier over time, hard to balance."],
    ["If your claim is right, what will you see when you replay? Have you seen it?", "If unlocks really lower difficulty, runs after unlocking an extra healing flask will go further. Tested 3 runs before and 3 after: average floor went from 2 to 3."],
    ["What will you bring into your game, with concrete numbers?", "My ARPG: on each death keep 30% of the gold collected, up to 500; the average player unlocks the second weapon after about 5 runs."]
  ],
  t5: [
    ["How did you test, how many frames did you count, how many ms is that, how many tries?", "A platformer I own, recorded at 60 fps.\nCoyote: can still jump up to about frame 4 (≈ 67 ms), 5/5 tries.\nEarly jump: 5 frames still jumps (≈ 83 ms).\nHold: yes, high and low jumps."],
    ["How long from death to regaining control? How many times did you die in a hard room? Total waiting time?", "Respawn ≈ 3 seconds (with a fade to black). Hard spike section: 15 deaths -> ≈ 45 seconds of waiting."],
    ["Is there anywhere an emotion or theme is told through what your hands do?", "Nothing clear. The closest: at low health the music fades and only a heartbeat remains, and I press buttons more hastily: danger told through sound."],
    ["What parameters for your game? Why those numbers?", "Coyote 6 frames, early jump 6 frames, respawn 0.5 seconds: a horror game needs tension but must not bore players with waiting."]
  ],
  t6: [
    ["Before each decision, what does the game tell you? What does it hide?", "Shown: enemy intent, health, the whole act map, shop prices.\nHidden: draw pile order, event contents."],
    ["Each turn: what's in hand, what does the enemy intend, what did you play, why? Which turn decided it?", "Turn 3: the enemy attacks 6 × 3. I played 2 Blocks even though I wanted to attack, because 18 damage would drop me below half health. This was the deciding turn."],
    ["You deliberately did the opposite of what you think is right. What happened?", "Took every card offered for 2 climbs: a 35-card deck, died in act 1 both times; normally I clear act 1 with about 20 cards."],
    ["What information would you add or remove in your game? What decision does it help players make?", "Show the number of cards left in the draw pile: players can calculate the chance of drawing a block card next turn, so they dare to attack this turn."]
  ]
});

GD_EN.references = GD_EN.references || {};
Object.assign(GD_EN.references, {
  t4: {
    play: ["Hades (the die - go home - story advances loop, God Mode in the settings)", "Dead Cells (action roguelite, compare how progress is kept)", "Hades II (see what the team kept and changed in the sequel)"],
    read: ["The Art of Failure – Jesper Juul (why we seek out failure in games)", "Search: Noclip documentary Hades Supergiant (documentary on the game's development)", "Search: Hades early access patch notes (see what the team changed in each wave)"]
  },
  t5: {
    play: ["Celeste (chapters 1-3 to dissect the controls, Assist Mode settings)", "Super Meat Boy (instant respawn, compare how difficulty is built)", "Hollow Knight (compare a higher cost of death)"],
    read: ["Game Feel – Steve Swink (the feeling of control)", "Search: Maddy Thorson Celeste forgiveness mechanics (list of forgiveness mechanics)", "Search: Celeste Player.cs GitHub (the published character controller code)"]
  },
  t6: {
    play: ["Slay the Spire (enemy intent, branching map, pick 1 of 3)", "Monster Train (deck-building across several floors, compare how information is shown)", "Into the Breach (shows every enemy attack in advance)"],
    read: ["Search: Slay the Spire Metrics Driven Design and Balance GDC 2019 (Anthony Giovannetti)", "Search: Geoff Engelstein input output randomness", "Game Balance – Ian Schreiber & Brenda Romero"]
  }
});
