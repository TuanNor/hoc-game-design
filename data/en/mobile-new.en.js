// English content: main path, two new mobile lessons.
// mb1 (stage 2): designing for phones — fingers, small screens, short sessions, across many mobile genres.
// m4 (stage 4, required for every specialisation): required teardown of a mobile game — Clash Royale.
window.GD_EN = window.GD_EN || {};

GD_EN.lessons = GD_EN.lessons || {};
Object.assign(GD_EN.lessons, {
  // ───────────────────────── mb1 ─────────────────────────
  mb1: {
    time: "50 min",
    title: "Designing for phones: fingers, small screens, short sessions",
    summary: "A phone is not a shrunken PC. The finger hides whatever it touches, there are no real buttons, players hold the phone in one hand on the bus and can be called away at any moment. This lesson covers tapping and swiping, the thumb zone, readability on a small screen and interrupted sessions, and looks at how the same problem is solved differently in match-3, puzzle, hyper-casual, hybrid-casual, idle, mid-core and hardcore mobile games.",
    goals: [
      "Pick the right touch gesture (tap, swipe, drag, hold) for each action and place buttons big enough, in the thumb zone",
      "Design for short, interrupted sessions: save anywhere, resume in the right place, sensible level length",
      "Compare how different mobile genres solve the same control and time problem",
      "Move an Action RPG idea from controller or keyboard to a phone without losing its core"
    ],
    body: `
<h3>A phone is a different platform, not a smaller screen</h3>
<p>Taking a PC game, shrinking the interface and swapping keys for virtual buttons usually produces a game that is hard to play. Phones differ in five ways, and each changes a design decision:</p>
<ul>
<li><b>The finger is both tool and obstacle:</b> it covers the spot it touches.</li>
<li><b>No physical feedback.</b> The glass is flat; players do not know whether they hit the button unless the game tells them with visuals, sound or vibration.</li>
<li><b>Many ways of holding:</b> one hand on the bus, two hands when seated.</li>
<li><b>Short sessions, often interrupted</b> by calls, messages, reaching the bus stop.</li>
<li><b>A very wide audience, mostly playing for free,</b> who decide in the first few minutes whether to stay or delete the game.</li>
</ul>

<h3>A finger is not a mouse pointer</h3>
<p>A mouse is accurate to the pixel; a finger is big and blocks the view. This is the <b>fat finger</b> problem: the smaller the target, the easier it is to hit the wrong thing. The two big platforms give minimum sizes for touch targets: Apple's Human Interface Guidelines recommend about <b>44 × 44 points</b>, and Google's Material guidelines recommend about <b>48 × 48 dp</b>. These figures are for ordinary apps and can be updated; in a game players press without looking, so treat them as a floor, and make the main buttons much bigger.</p>
<table><tr><th>Gesture</th><th>Good for</th><th>Real example</th><th>Watch out</th></tr>
<tr><td>Tap</td><td>Select, confirm, a single action</td><td>Flappy Bird: a tap is a wing flap; the whole game is one kind of tap</td><td>Wrong taps when buttons are close together</td></tr>
<tr><td>Swipe</td><td>Direction, swapping, quick actions</td><td>Candy Crush Saga: swipe to swap two neighbouring candies; Threes!: swipe to slide the whole board</td><td>Diagonal swipes misread; clashes with system gestures at the screen edge</td></tr>
<tr><td>Drag</td><td>Continuous control, aiming, placing objects</td><td>Helix Jump: drag sideways to rotate the tower; Fruit Ninja: drag a finger to slice</td><td>The finger hides what is being dragged; show the drop point beside the finger</td></tr>
<tr><td>Hold</td><td>Charging, continuous fire, viewing info</td><td>Many games use hold to charge an attack or hold to read an item description</td><td>Players do not know how long to hold without a progress bar</td></tr>
<tr><td>Virtual stick</td><td>Free movement in action games</td><td>Brawl Stars, Arena of Valor (Lien Quan Mobile in Vietnam): move stick on the left, skill buttons on the right</td><td>No feel for the stick centre; the finger drifts out of the stick area</td></tr></table>
<p>Three rules: <b>one action, one clear gesture</b>; <b>instant feedback</b> with visuals, sound and light vibration (see the lesson “Game feel: controls and juice”); <b>show information outside the area the finger covers</b>, such as an attack range circle larger than the finger.</p>

<h3>The thumb zone and one-handed portrait play</h3>
<p>When holding a phone in one hand, only the thumb works. It sweeps a fan-shaped area: the lower part, near the hand, is very easy to reach; the top corner on the opposite side is very hard. Mobile design writer Steven Hoober (2013) observed people in everyday settings and found one-handed use very common; since then many designers draw a “thumb zone map” before placing buttons.</p>
<table><tr><th>Zone</th><th>Put here</th><th>Do not put here</th></tr>
<tr><td>Bottom centre (easiest)</td><td>Main play action, continue button</td><td>Purchase or delete buttons that are easy to hit by accident</td></tr>
<tr><td>Middle sides</td><td>Secondary actions</td><td>Important text (covered by the finger)</td></tr>
<tr><td>Top (hard to reach)</td><td>Information to read: score, currency, health</td><td>Any button pressed often</td></tr></table>
<p><b>Portrait or landscape?</b> Casual games such as Royal Match, Helix Jump and Subway Surfers are played in portrait, one-handed, while the other hand holds the bus rail. Multiplayer arena games (MOBAs) and shooters are played in landscape with two thumbs. Choosing the orientation is choosing <b>when and where</b> people can play your game.</p>

<h3>Small screen: readable at a glance</h3>
<p>On a screen of about 6 inches, small text and fine detail disappear. What the lesson “Game UX: onboarding and readability” teaches matters even more:</p>
<ul>
<li><b>Shape before colour:</b> enemies and items recognisable by silhouette.</li>
<li><b>Little text on the play screen:</b> use icons and big numbers.</li>
<li><b>Safe area.</b> The notch, punch-hole camera and gesture bar at the bottom cover the edges; do not put buttons or important stats there.</li>
</ul>

<h3>Short, interrupted sessions</h3>
<p>The design has to answer three questions: <b>how long is the shortest meaningful session, what is lost when interrupted, and where does the player resume.</b></p>
<ul>
<li><b>Save anywhere, automatically.</b> When the player switches to another app, the game pauses and saves itself; reopening returns to the right place.</li>
<li><b>Short play units.</b> A match-3 level, an Archero run and a Brawl Stars match are all measured in minutes. Long levels get split into segments with save points.</li>
<li><b>Timers and energy.</b> Candy Crush Saga has long used a lives system: losing a level costs a life, and lives refill over time. Clash of Clans makes you wait for buildings. These split play into many short sessions, and they are also where the game sells ways to skip the wait.</li>
<li><b>Progress while away.</b> Idle games such as AdVenture Capitalist or Egg, Inc. keep earning money while the phone is off; reopening gives you something to spend right away. A session can then be a few dozen seconds and still bring progress.</li>
</ul>

<h3>The same problem, a different answer in each genre</h3>
<table><tr><th>Genre</th><th>Controls</th><th>One session</th><th>Answer worth learning</th></tr>
<tr><td>Match-3 (Candy Crush Saga, Royal Match)</td><td>Swipe to swap; portrait, one hand</td><td>One level, a few minutes</td><td>Turn-based: stopping mid-level costs nothing</td></tr>
<tr><td>Puzzle (Monument Valley, Threes!)</td><td>Tap to walk, drag to rotate; swipe in four directions</td><td>One level or a short game</td><td>Rules revealed through the gesture, almost no text</td></tr>
<tr><td>Hyper-casual (Helix Jump, Flappy Bird)</td><td>A single gesture</td><td>A few dozen seconds</td><td>Understood in 3 seconds; lose and replay instantly</td></tr>
<tr><td>Hybrid-casual (Archero)</td><td>One finger: drag to run, stand still and the hero fires automatically</td><td>One run, a few minutes</td><td>No attack button; the decisions are in movement</td></tr>
<tr><td>Idle (AdVenture Capitalist, Egg, Inc.)</td><td>Tap to buy and upgrade</td><td>A few dozen seconds to a few minutes</td><td>Progress even with the phone off</td></tr>
<tr><td>Mid-core (Brawl Stars, Clash of Clans)</td><td>Two virtual sticks; tap to auto-aim or drag to aim manually</td><td>A match of about 2–3 minutes; one village visit</td><td>An easy shell, with depth in team composition and tactics</td></tr>
<tr><td>Core mobile (Arena of Valor, Mobile Legends, PUBG Mobile, Call of Duty: Mobile)</td><td>Left stick, right button cluster; drag skill buttons to aim; target lock</td><td>A match of 10–20 minutes or more</td><td>Keeps the depth, adds aim assist and lets players move buttons</td></tr></table>
<div class="case"><b>Archero: removing the attack button</b><p>Archero (Habby) is an example of hybrid-casual: a shell as simple as hyper-casual, with progression as long as an RPG. One thumb drags to run and dodge bullets; lift it and the hero stops and automatically shoots the nearest target. A phone limitation (hard to run and aim at the same time) becomes a tactical question: <i>when is it safe to stand still?</i> At each level-up during a run, the player picks a skill, so every run is different.</p></div>

<h3>Free-to-play is the default</h3>
<p>Most successful phone games are free and earn money through ads, in-game purchases or season passes. Because deleting a game costs nothing, the first few minutes must reach the fun very quickly; timers and energy are often tied to the shop. The lesson “Live ops, retention and responsible monetisation” covers this in depth; here just remember: do not let monetisation break the controls and pacing.</p>

<div class="deep">
<h3>Depth: why touch and short sessions change the whole mindset</h3>
<p><b>Fitts's law.</b> Paul Fitts (1954) showed that the time to reach a target grows as the target gets farther away and smaller. On a phone, “far” means far from the thumb: a small button in the top corner is both slow and easy to miss, so the main action is always big and low.</p>
<p><b>The cost of returning.</b> After each interruption, players must recall what they were doing. Resuming in the right place and showing the current goal again lowers that cost; turn-based and idle games have a cost close to zero.</p>
<p><b>Autonomy in controls.</b> Aim assist, auto-fire and auto-targeting help newcomers, but if they are too strong, skilled players feel their skill no longer matters. A common answer is to let players choose the level of help. Call of Duty: Mobile has a simple mode (put the crosshair on an enemy and the gun fires itself) and an advanced mode (press to fire); players choose, which fits the need for autonomy in Self-Determination Theory.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Mobile games are simple games.”</b> A simple shell does not mean a simple core.</li>
<li><b>“Just add enough virtual buttons for every key.”</b> Twelve virtual buttons cannot replace twelve keys, because players cannot feel the buttons. Actions must be reduced and merged.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>More or less automation:</b> more is easier to pick up, less keeps hand skill. The way out: automate the less important parts (picking up loot, targeting the nearest enemy) and keep the player's hands on the core.</li>
<li><b>Short sessions or a deep experience:</b> split too finely and the sense of journey is lost; too long and players get interrupted midway.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: moving an idea to phones</h3>
<ol>
<li><b>List every action</b> in the original and mark which are core and which are secondary.</li>
<li><b>Merge, automate or move</b> the secondary actions: into a menu, triggered automatically, or folded into another gesture.</li>
<li><b>Choose orientation and grip</b>, then draw a thumb zone map and place the buttons on it.</li>
<li><b>Set button sizes:</b> never below the platform floor; main buttons clearly bigger.</li>
<li><b>Split the play units</b> to match the session length you want; set save points and test resuming after an interruption.</li>
<li><b>Test on the smallest real phone you support</b>, one-handed and two-handed; note mis-taps and spots the finger covers.</li>
</ol>
<h3>Worked example: “Underground Fire Temple” on phones</h3>
<p>Hypothetical game: “Underground Fire Temple”, a top-down Action RPG whose PC version uses keyboard and mouse. A dungeon lasts about 25 minutes and only saves at the end. The original has 12 actions.</p>
<table><tr><th>PC action</th><th>On the phone</th><th>Reason</th></tr>
<tr><td>Move (WASD)</td><td>Floating virtual stick on the left half</td><td>Wherever the finger lands becomes the stick centre; no drifting off the stick</td></tr>
<tr><td>Basic attack (left mouse)</td><td>Largest button, bottom right corner; hold to keep attacking</td><td>Most frequent action, placed where it is easiest to reach</td></tr>
<tr><td>Dodge (space)</td><td>Button next to the attack button</td><td>Core of the combat; must be pressable without looking</td></tr>
<tr><td>3 skills (Q, E, R)</td><td>3 buttons in an arc around the attack button; tap to auto-target the nearest enemy, drag to aim manually</td><td>Easy for newcomers, keeps skill for experts</td></tr>
<tr><td>Health potion (key 1)</td><td>A smaller button above the cluster</td><td>Rarely used, but needed in combat</td></tr>
<tr><td>Pick up loot, open chests, lock on</td><td>Automatic: walk over to pick up; auto-lock the nearest enemy, tap another enemy to switch</td><td>Three fewer buttons without losing an important decision</td></tr>
<tr><td>Inventory, map, passive skills</td><td>In the pause screen</td><td>Not needed while fighting</td></tr></table>
<p><b>Result:</b> from 12 actions down to 6 on-screen controls (stick, attack, dodge, 3 skills) plus 1 potion button. <b>Sizes (illustrative):</b> attack 80 points, dodge 64, skills 56, potion 48; the smallest button is still above the 44-point floor.</p>
<p><b>Session length.</b> Suppose (illustrative numbers) every 5-minute segment carries a 10% chance that the player is interrupted. A 25-minute dungeon is 5 segments: the chance of finishing uninterrupted = 0.9<sup>5</sup> ≈ 0.59, so about 41% of players are interrupted midway and, since the game only saves at the end, lose all progress. Split the dungeon into 5 rooms of about 5 minutes with an autosave between rooms: each room has a 90% chance of being finished uninterrupted, and an interrupted player loses at most one room. Add an autosave when switching apps and almost nothing is lost.</p>
<p><b>Dodge feel.</b> Touchscreens have latency and no real keys. The PC version gives a 0.2-second dodge window; the phone version widens it to 0.3 seconds and remembers an early press for 0.15 seconds (input buffer). These are starting numbers for playtesting.</p>
<h3>Common mistakes</h3>
<ul><li>Copying the controller button layout straight onto the screen</li><li>Small buttons, close together, in the hard-to-reach top corner</li><li>Important text and stats under the finger or in the notch area</li><li>No save when the player switches apps; reopening restarts the level</li></ul>
<h3>Professional checklist</h3>
<ul><li>Every action has one clear gesture and instant feedback through visuals, sound or vibration</li><li>Main buttons sit in the easy thumb zone and are bigger than the platform floor</li><li>Important information is not covered by the finger or the notch</li><li>There are short play units, autosave and resume in the right place</li><li>Tested on a small phone, one-handed, somewhere noisy</li><li>Monetisation does not break controls or pacing</li></ul>
</div>
<p>The required teardown of Clash Royale in stage 4 takes a mobile game apart across all five levels.</p>`,
    takeaways: [
      "Phones differ from PCs in the finger covering the screen, the lack of real keys, how the device is held and interrupted sessions",
      "Main actions must be big, in the thumb zone and give instant feedback; the platform minimum is only a minimum",
      "Design for interruption: short play units, autosave, resume in the right place",
      "Each genre solves the control problem differently: fewer buttons, automation, or letting players choose the level of help"
    ],
    exercise: "Pick a PC or console game you like (or your own idea). List every action, decide for each whether to keep, merge, automate or move it into a menu, draw a button layout on the thumb zone with sizes, and split a long session into units with save points. Calculate the chance of a player being interrupted before and after the split.",
    quiz: [
      { q: "Why should a phone game show the attack range circle or preview outside the area under the finger?", o: ["Because the finger hides the spot it is touching", "Because touchscreens cannot register a centre touch", "Because the OS forbids drawing under the finger", "Because players can only see the screen edges"] , e: "This is the finger occlusion problem: what players need to see must sit outside the area the finger covers." },
      { q: "Each 5-minute segment has a 10% chance of interruption. Roughly what share finishes a 15-minute level uninterrupted?", o: ["About 90%", "About 30%", "About 27%", "About 73%"], e: "15 minutes is 3 segments: 0.9 × 0.9 × 0.9 ≈ 0.73. So about 27% of players are interrupted midway." },
      { q: "How does Archero solve “it is hard to run and aim at the same time on a phone”?", o: ["Two virtual sticks, one to run, one to aim", "Standing still makes the hero auto-shoot", "Players tilt the phone to aim in a direction", "Players must tap directly on every single enemy"], e: "One finger drags to run; lift it and the hero shoots; the decision becomes when it is safe to stand still." },
      { q: "How should the 44-point (Apple) or 48 dp (Google) touch target size be used in a game?", o: ["As the exact size of every button in the game", "Only for purchase buttons inside the game shop", "As a floor; main buttons should be far bigger", "Only when the game is played in landscape mode"], e: "It is the minimum for ordinary apps; in games players press without looking, so main buttons need to be bigger." },
      { q: "A shooter offers both an auto-fire mode and a manual-fire mode. Which trade-off does that address?", o: ["Between sale price and production cost", "Between pretty graphics and phone battery", "Between portrait and landscape play modes", "Between easy entry and keeping skill"], e: "Newcomers get help, experts keep their skill; players choose the level, which fits the need for autonomy." }
    ]
  },

  // ───────────────────────── m4 ─────────────────────────
  m4: {
    time: "60 min",
    title: "Required teardown 3: a mobile game — Clash Royale",
    summary: "Clash Royale (Supercell, 2016) packs a real-time strategy game into a 3-minute match played in portrait with one thumb. This lesson uses the five levels from lesson l06 to take it apart: the moment of deploying a card, the 3-minute match and elixir, towers and two lanes, the 8-card deck, trophies and arenas, chests, card levels and the season pass along with how they changed, why it suits phones, and the cost of progression through card levels.",
    goals: [
      "Tear down a mobile game across all five levels: moment, loop, system, meta, business",
      "Calculate the elixir available in a match and predict the effect of changing the regeneration rate",
      "Explain the idea of a “casual shell, mid-core core” through concrete design decisions",
      "Evaluate progression through card levels in terms of both effectiveness and cost to players"
    ],
    body: `
<h3>Why tear down a mobile game?</h3>
<p>This lesson uses all five levels of the method from lesson l06 (<i>Analysing games like a designer</i>): <b>moment, loop, system, meta, business</b>, on a game born for phones. The process is still <b>observe → hypothesis → replay to verify</b>.</p>
<p>Clash Royale (Supercell, global launch in early 2016) is worth tearing down because it did something that seemed impossible: it took real-time strategy, which normally needs a mouse and long matches, and put it into a match of about 3 minutes played in portrait with one thumb. It is a clear example of a <b>casual shell with a mid-core core</b>: easy to look at, deep only after long play. Note: Supercell has changed many of the game's systems over the years; every detail about chests, card levels and the season pass in this lesson is <b>as of the time of writing</b> and may already be different.</p>

<h3>The big picture</h3>
<div class="loop"><span>Open the game</span><span>Play a match of about 3 minutes</span><span>Get trophies and rewards</span><span>Upgrade cards, tweak the deck</span><span>Reach a new arena, unlock new cards</span><span>Next match</span></div>
<p>The large loop connects to three small loops: the <b>skill loop</b> (reading the opponent, deploying at the right time), the <b>deck loop</b> (try, lose, adjust) and the <b>collection loop</b> (new cards, higher card levels). Each loop gives a different kind of progress.</p>

<h3>Moment level: deploying a card with one finger</h3>
<p>At the bottom of the screen are 4 cards in hand and a slot showing the next card. Drag a card onto the arena, release, and a unit or spell appears. Each card costs <b>elixir</b> (a resource that regenerates over time, up to 10). Units walk and fight by themselves; the player does not control them after deployment. All the skill lies in three questions: <b>which card, where, and when.</b></p>
<table><tr><th>Card (example)</th><th>Elixir</th><th>Role</th><th>The question players ask themselves</th></tr>
<tr><td>Knight</td><td>3</td><td>Sturdy, cheap melee unit</td><td>Where do I tank to pull the enemy into tower range?</td></tr>
<tr><td>Giant</td><td>5</td><td>Tanky unit that only targets buildings</td><td>Do I have enough elixir left for support units?</td></tr>
<tr><td>Skeleton Army</td><td>3</td><td>Many small units</td><td>Does the opponent still have a splash spell to clear them?</td></tr>
<tr><td>Fireball</td><td>4</td><td>Splash spell</td><td>Wait for the enemy to bunch up, or use it now?</td></tr></table>
<p><b>Thumb-friendly controls.</b> Deploy by dragging, or by tapping a card and then tapping the arena; while dragging, the game shows a ghost and range circle at the drop point so the finger hides nothing. No virtual stick, no long-hold buttons. In a match players can only send preset emotes, no chat: it suits the small screen and cuts down on nasty messages between strangers.</p>
<p><b>Hypothesis:</b> because units act on their own, hand difficulty turns into reading and timing difficulty, so the phone is no longer a disadvantage. <b>How to test:</b> record 5 losses and count those caused by mis-taps versus those caused by the wrong card or wrong timing.</p>

<h3>Loop level: the 3-minute match, elixir and towers</h3>
<p>Each side has two Princess Towers and a King's Tower in the middle. A river with two bridges creates <b>two lanes</b>. Destroying a tower earns a crown; destroying the King's Tower wins instantly with three crowns. The King's Tower only starts shooting when it is hit or when a Princess Tower falls. Destroying a Princess Tower lets you deploy deeper into the opponent's side.</p>
<p><b>Match rhythm under the long-standing settings:</b> each side starts with 5 elixir. For the first two minutes, elixir regenerates 1 point every 2.8 seconds. The last minute is “double elixir”: 1 point every 1.4 seconds. If time runs out with crowns tied, the match goes to overtime: whoever destroys a tower first wins.</p>
<table><tr><th>Phase</th><th>Time</th><th>Elixir gained</th></tr>
<tr><td>Start</td><td>—</td><td>5</td></tr>
<tr><td>Normal</td><td>120 seconds ÷ 2.8</td><td>≈ 42.9</td></tr>
<tr><td>Double</td><td>60 seconds ÷ 1.4</td><td>≈ 42.9</td></tr>
<tr><td>Regulation total</td><td>3 minutes</td><td>≈ 90.7</td></tr></table>
<p>With an average deck of about 3.5 elixir per card, each player deploys about 90.7 ÷ 3.5 ≈ 26 cards in regulation, roughly one card every 7 seconds. Double elixir packs half the elixir into a third of the time: the match <b>escalates by itself</b> towards the end.</p>
<p><b>Elixir trades.</b> Spending 2 elixir to stop a 4-elixir push is a gain of 2. This is the shared language of every decision: nobody reads a table, but everyone feels whether they gained or lost. Elixir also <b>overflows</b>: sitting at 10 without playing a card wastes one point every 2.8 seconds, so players cannot just wait.</p>

<h3>System level: the 8-card deck</h3>
<p>Each player brings 8 cards, 4 in hand; a played card goes to the back of the queue. With only 8 cards, each card comes back many times and the opponent can <b>count cards</b>: “they just used Fireball, it will not be back for a few cycles”.</p>
<ul>
<li><b>Roles:</b> win condition (hits towers directly), defence, spells, support. A deck missing a role loses systematically to some other kind of deck.</li>
<li><b>Average elixir of the deck</b> is shown while building: cheap decks cycle fast, expensive decks hit hard but slowly.</li>
<li><b>Counters:</b> swarms of small units are countered by splash spells; no card beats everything.</li>
</ul>
<table><tr><th>Casual shell (easy to enter)</th><th>Mid-core core (deep)</th></tr>
<tr><td>Drag a card down, units fight on their own</td><td>Timing, tile-by-tile placement, pulling enemies off course</td></tr>
<tr><td>3-minute match, portrait, one hand</td><td>Counting the opponent's cards and elixir</td></tr>
<tr><td>Cartoon art, easily recognised units</td><td>Many counter pairs, shifting with balance updates</td></tr>
<tr><td>A loss costs only 3 minutes</td><td>Climbing takes hundreds of matches</td></tr></table>

<h3>Meta level: trophies, arenas and clans</h3>
<p>Win and you gain trophies, lose and you drop them. Enough trophies take you to a new <b>arena</b>, unlocking more cards. Matchmaking is mainly by trophy count. Cards have <b>levels</b>, and higher levels mean higher stats: a big difference from PC strategy games, since power in a match does not come from skill alone.</p>
<p><b>Clans</b> add a social loop: members request and donate cards, play friendly battles, and later clan wars were added. Donating gives a reason to log in every day for other people. Seasonal ranked modes have also been added and changed over the years.</p>

<h3>Business level: chests, card levels and the season pass</h3>
<p><b>Timed chests (the original system).</b> Winning a match gave a chest if one of the 4 slots was free. Only one chest could unlock at a time; a silver chest took about 3 hours, a gold chest about 8 hours, rarer chests longer. Gems (bought with real money or earned slowly) opened them instantly. Inside were random cards and gold; upgrading a card needed enough duplicates and gold.</p>
<p><b>Quick maths (illustrative):</b> play 20 minutes, win 4 matches and the slots are full; further wins give no chest. If every chest were a 3-hour silver chest and the player came back at exactly the right times, the maximum is 24 ÷ 3 = 8 chests a day. If every 3 silver chests come with 1 gold chest, a cycle of 4 chests takes 3 × 3 + 8 = 17 hours, or about 4 × 24 ÷ 17 ≈ 5.6 chests a day. <b>Waiting time, not the number of matches, sets the pace of progress</b>, and it splits play into many short visits.</p>
<p><b>The changes.</b> Supercell has changed rewards many times: it added a season pass (Pass Royale, around 2019), raised the maximum card level, added the Champion card type, and later overhauled how chests and rewards work. This lesson does not describe the current system in detail because it keeps being adjusted; when you tear it down, check in the game and write down the date.</p>

<h3>Why it suits phones</h3>
<ul>
<li><b>A match fits one wait:</b> about 3 minutes, with a clear time limit.</li>
<li><b>Portrait, one finger:</b> drag and drop only.</li>
<li><b>No penalty for stopping:</b> every match is independent; timed chests reward coming back.</li>
<li><b>Readable on a small screen:</b> big units with very distinct shapes.</li>
</ul>

<h3>Costs and criticism</h3>
<ul>
<li><b>Pay to progress faster.</b> Card levels raise stats, and paying players upgrade faster; matchmaking by trophies means you can face an opponent with the same trophies but higher-level cards. The community calls this “pay to win”. The usual defence: skill still decides many matches and trophy counts even out over time. Both sides have a point.</li>
<li><b>Randomness in chests</b> makes progress for non-paying players uneven.</li>
<li><b>Balance updates:</b> a card you upgraded can be nerfed.</li>
<li><b>Ladder fatigue:</b> losing trophies easily leads to playing on “to win it back”.</li>
</ul>

<div class="deep">
<h3>Depth: the psychology behind the 3-minute match</h3>
<p><b>Cheap losses encourage experiments.</b> A match takes only 3 minutes, so players dare to try odd decks: lose fast, learn fast.</p>
<p><b>Losses loom larger than gains.</b> According to Kahneman and Tversky, losing an amount feels heavier than gaining the same amount. Losing trophies makes players want to “win it back right now”; a strong motivator that calls for care (see the lesson “The ethics of using psychology: persuasion or manipulation”).</p>
<p><b>Timers become habits.</b> A timed chest is a kind of “appointment”: the game asks you to come back in 3 hours. It builds a habit of many short visits, and it is also what the game sells to skip the wait. In terms of Self-Determination Theory, matches feed competence, building your own deck feeds autonomy, and clans feed relatedness.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Short mobile games are shallow.”</b> Depth lies in decisions (counting cards, counting elixir, counters), not in length.</li>
<li><b>“Card levels are just a sales trick.”</b> They are also a long-term progression path; the problem is that they mix purchasable power into a competitive match.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Progress through levels or through skill only:</b> with levels there is always a goal and something to sell; without them it is fairer but money must come from elsewhere.</li>
<li><b>Short or long timers:</b> short means fast progress and less reason to pay; long easily feels coercive.</li>
</ul>
</div>

<h3>How each specialisation reads the same game</h3>
<table><tr><th>Specialisation</th><th>Looks at</th><th>Question asked</th></tr>
<tr><td>Combat / gameplay</td><td>Stats, range, counters, elixir cost</td><td>Which card wins the elixir trade against which?</td></tr>
<tr><td>Economy / systems</td><td>Chests, gold, duplicate cards, gems</td><td>How long does a non-payer take to upgrade one card? Is gold or cards the bottleneck?</td></tr>
<tr><td>Level</td><td>River, two bridges, towers, deployable tiles</td><td>With three lanes, how would matches change?</td></tr>
<tr><td>UX</td><td>Drag and drop, ghost preview, next-card slot, elixir bar</td><td>After how many matches does a newcomer understand elixir?</td></tr>
<tr><td>Narrative</td><td>A world shared with Clash of Clans, unit personality through animation</td><td>What does the game tell when it has almost no story?</td></tr></table>
<p>Changing the elixir regeneration rate (combat) also changes taps per minute (UX) and the value of expensive cards (economy).</p>

<h3>Quick comparison: Marvel Snap</h3>
<p>Marvel Snap (Second Dinner, 2022) is also a short-match mobile card game: turn-based, usually 6 turns, both sides play cards simultaneously across three locations, with a 12-card deck. The biggest difference is at the business level: upgrading a card mainly changes its <b>look</b> and raises collection level to unlock new cards, without raising stats. The same card is equally strong for everyone, so the criticism shifts from “pay to win” to “pay to get cards sooner”. Being turn-based it tolerates slow hands, whereas Clash Royale is real-time and more tense.</p>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: tearing down a mobile game across five levels</h3>
<ol>
<li><b>Play naturally for 10 matches or 3 days</b>, noting when you want to keep playing, when you want to delete the game, and where you are.</li>
<li><b>Moment:</b> one main action, number of taps, what the finger covers.</li>
<li><b>Loop:</b> length of one match, how tension rises.</li>
<li><b>System:</b> resource table (source, sink, rarity), role of each part.</li>
<li><b>Meta and business:</b> progression, timers, shop; a non-payer's pace; write down the date.</li>
<li><b>Form 3–5 hypotheses, replay to test, write a counterfactual</b> (“what if X changed”) with recomputed numbers.</li>
</ol>
<h3>Worked example: what if elixir regenerated faster?</h3>
<p>Counterfactual (illustrative): change regeneration from 2.8 to 2.0 seconds per point; double elixir becomes 1.0 second.</p>
<table><tr><th>Metric</th><th>Current (2.8 seconds)</th><th>Counterfactual (2.0 seconds)</th></tr>
<tr><td>Elixir in the first two minutes</td><td>120 ÷ 2.8 ≈ 42.9</td><td>120 ÷ 2.0 = 60</td></tr>
<tr><td>Elixir in the last minute</td><td>60 ÷ 1.4 ≈ 42.9</td><td>60 ÷ 1.0 = 60</td></tr>
<tr><td>Regulation total (plus 5 at start)</td><td>≈ 90.7</td><td>125</td></tr>
<tr><td>Cards deployed (3.5 elixir / card)</td><td>≈ 26</td><td>≈ 35.7</td></tr>
<tr><td>From 0 to a full 10 elixir</td><td>28 seconds</td><td>20 seconds</td></tr>
<tr><td>Saving 8 elixir for a very expensive card</td><td>22.4 seconds</td><td>16 seconds</td></tr></table>
<p><b>Reading the result:</b> cards deployed rise by about 37%. Prediction: a crowded arena, defence almost always affordable so mistakes are harder to punish and draws more likely; expensive cards relatively stronger; more taps per minute, more demanding on a phone. <b>A lighter option</b> is to lengthen double elixir: every 30 seconds moved to double adds 30 ÷ 1.4 − 30 ÷ 2.8 ≈ 10.7 elixir (total ≈ 101.4), changing only the end of the match.</p>
<h3>Common mistakes</h3>
<ul><li>Tearing down only the business level and ignoring why the matches are fun</li><li>Describing chests and card levels as if they never change, with no date</li><li>Calling it “pay to win” without pointing to the specific mechanism</li><li>Forgetting to ask why the game suits phones</li><li>A counterfactual without recomputed numbers</li></ul>
<h3>Professional checklist</h3>
<ul><li>All five levels: moment, loop, system, meta, business</li><li>At least one calculation about resources or time</li><li>A “why it suits phones” section</li><li>Changeable information marked “as of the date viewed”</li><li>Costs and criticism, along with the defence</li><li>A counterfactual with recomputed numbers and a comparison with another game</li></ul>
</div>
<p>Further reading in the app: the lesson “Designing for phones: fingers, small screens, short sessions” and the lesson “Live ops, retention and responsible monetisation”.</p>`,
    takeaways: [
      "Clash Royale turns hand difficulty into decision difficulty: which card, where, when",
      "A 3-minute match with double elixir in the last minute escalates by itself; elixir is the shared language of every decision",
      "Casual shell, mid-core core: easy actions, with depth in the 8-card deck, card counting and counters",
      "Card levels and timers give long goals and revenue at the cost of “pay to progress” criticism; the systems changed many times, so always note the date"
    ],
    exercise: "Pick a mid-core or core mobile game you have played for at least a week. Tear it down across the five levels, calculate the rate of one key resource (elixir, energy, ammo, gold) per match or per day, write a “why it suits phones” section, name two costs, and write a counterfactual with recomputed numbers.",
    quiz: [
      { q: "Elixir regenerates 1 point every 2.8 seconds. Starting from 0, how long until it reaches 10?", o: ["10 seconds", "56 seconds", "28 seconds", "14 seconds"], e: "10 × 2.8 = 28 seconds. 14 seconds is the double elixir rate (10 × 1.4)." },
      { q: "Why can Clash Royale be played with one thumb and still have depth?", o: ["Units fight alone; skill is what, where, when", "The game picks the cards for the player every match", "Matches are turn-based, so no fast reflexes needed", "Each card has only one possible use in a match"], e: "Not controlling units means few inputs; the depth moves to decisions, timing and placement." },
      { q: "Under the original chest system, what limited the pace of progress most?", o: ["The number of wins in one play session", "The number of cards in the player's deck", "The opponent's trophy count in each match", "Chest unlock timers and the 4 slots"], e: "Once the 4 slots are full, more wins give no chests; unlock time is the bottleneck and splits play into many visits." },
      { q: "The “pay to win” criticism of Clash Royale mainly targets which mechanism?", o: ["Emotes that must be bought before use in a match", "Card levels raising stats in competitive play", "Matches that last only about three minutes", "Decks being limited to a maximum of eight cards"], e: "Card levels are power that money can raise quickly, and they directly affect match results." },
      { q: "Compared with Clash Royale, how does Marvel Snap mainly differ at the business level?", o: ["It sells nothing at all inside the game", "It only sells units for individual matches", "Upgrades change looks only, not card stats", "Players must pay before downloading the game"], e: "In Marvel Snap the same card is equally strong; money mainly buys looks and speed of unlocking cards." }
    ]
  }
});

// ───────────────────────── Practice ─────────────────────────
GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.mb1 = {
  ex: { title: "Example: moving “Underground Fire Temple” to phones", html: `
<table><tr><th>PC action</th><th>Decision</th><th>On the phone</th></tr>
<tr><td>Move</td><td>Keep</td><td>Floating virtual stick, left half</td></tr>
<tr><td>Attack, dodge, 3 skills</td><td>Keep</td><td>Button cluster bottom right: 80 / 64 / 56 points</td></tr>
<tr><td>Health potion</td><td>Keep, smaller</td><td>48 points, above the cluster</td></tr>
<tr><td>Pick up loot, open chests, lock on</td><td>Automate</td><td>Walk over to pick up; auto-lock the nearest enemy</td></tr>
<tr><td>Inventory, map, passives</td><td>Move to menu</td><td>Pause screen</td></tr></table>
<p><b>Session:</b> 25-minute dungeon, 10% interruption per 5 minutes → 0.9<sup>5</sup> ≈ 59% finish. Split into 5 rooms, autosave per room and when switching apps → an interrupted player loses at most one room.</p>` },
  steps: [
    "Pick a PC or console game, or your own idea, and list every action",
    "For each action, decide to keep, merge, automate or move it into a menu, with a reason",
    "Choose orientation and grip; draw the button layout on the thumb zone, noting each button's size",
    "Split a long session into units with save points; calculate the chance of interruption before and after",
    "Compare your solution with a real mobile game in the closest genre"
  ],
  fields: [["Action table: keep · merge · automate · move to menu", "", 6], ["Orientation, grip and button layout with sizes", "", 5], ["Play units, save points and interruption calculation", "", 4], ["Comparison with a real mobile game in the same genre", "", 4]],
  check: ["Every action has a decision and a reason", "Main buttons are in the thumb zone and not smaller than the platform floor", "The chance of interruption is calculated before and after splitting", "There is autosave when switching apps and resume in the right place", "Compared with a real mobile game, naming one lesson learned"]
};
GD_EN.practice.m4 = {
  ex: { title: "Example: five-level teardown of the hypothetical game “Windy Hill Battle”", html: `
<p>“Windy Hill Battle”: a real-time card game, 4-minute matches, 10-card deck, energy regenerates 1 point every 3 seconds, up to 8.</p>
<table><tr><th>Level</th><th>Notes</th></tr>
<tr><td>Moment</td><td>Drag a card down; 2 taps per card</td></tr>
<tr><td>Loop</td><td>240 ÷ 3 = 80 energy + 4 at start = 84; average card 4 → 21 cards / match</td></tr>
<tr><td>System</td><td>10 cards, 4 roles; counters in a cycle</td></tr>
<tr><td>Meta</td><td>Trophies and 8 arenas</td></tr>
<tr><td>Business</td><td>4-hour timed boxes, 3 slots → at most 6 boxes / day</td></tr></table>
<p><b>Counterfactual:</b> regenerate every 2 seconds → 120 + 4 = 124 energy, 31 cards, up ≈ 48%; prediction: mistakes become harder to punish.</p>` },
  steps: [
    "Pick a mid-core or core mobile game you have played for at least a week; note the date you look at it",
    "Note the moment and loop levels: main action, number of taps, match length, rising tension",
    "Note the system and meta levels: resources, roles, long-term progression",
    "Note the business level: timers, shop, a non-payer's pace of progress",
    "Write why it suits phones, two costs, a counterfactual with recomputed numbers and a comparison with another game"
  ],
  fields: [["Moment and loop (action, taps, length, rhythm)", "", 5], ["System and meta (resources, roles, long-term progression)", "", 5], ["Business and why it suits phones (note the date viewed)", "", 5], ["Costs, counterfactual with numbers, comparison with another game", "", 6]],
  check: ["All five levels, each with at least one concrete observation", "At least one calculation about resources or time", "Changeable information carries the date viewed", "Two costs, with the developer's defence", "The counterfactual has recomputed numbers and a predicted effect"]
};

// ───────────────────────── Guided ─────────────────────────
GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.mb1 = {
  ctx: "Example: the hypothetical game “Underground Fire Temple”, a top-down Action RPG. The PC version has 12 actions and a 25-minute dungeon that only saves at the end. The phone version is played in landscape with two thumbs: floating virtual stick on the left, attack button 80 points, dodge 64, 3 skills 56, potion 48. Assume every 5 minutes there is a 10% chance the player is interrupted.",
  qs: [
    { q: "Why use a floating virtual stick instead of a fixed one?", o: ["It uses less memory", "Wherever the finger lands becomes the centre, so it does not drift off", "It looks nicer", "So the dodge button can be removed"], e: "Players cannot feel the stick; a floating stick follows the finger, so there are fewer slips." },
    { q: "What is the chance of finishing the 25-minute dungeon uninterrupted?", o: ["About 90%", "About 50%", "About 59%", "About 10%"], e: "5 segments of 5 minutes: 0.9^5 ≈ 0.59." },
    { q: "Which action should be automated first?", o: ["Dodging", "Basic attack", "Using skills", "Picking up loot and opening chests"], e: "Picking up loot is rarely an important decision; dodge, attack and skills are the core of combat." },
    { q: "Is a 48-point potion button acceptable?", o: ["Yes: still above the 44-point floor and rarely used", "No: every button must be 80 points", "No: it must be below 40 points", "Only in portrait"], e: "Rarely used actions can be smaller, as long as they stay above the platform floor." },
    { q: "Why widen the dodge window from 0.2 to 0.3 seconds and add an input buffer?", o: ["To make the game far easier to win", "Touchscreens have latency and no real keys", "Because phones run slower than PCs", "So players can dodge nonstop without looking"], e: "It compensates for latency and the lack of physical feedback; it still needs playtesting to tune." },
    { q: "With 5 rooms and an autosave per room, what does an interrupted player lose at most?", o: ["The whole dungeon", "Nothing at all", "Half the dungeon", "One room, about 5 minutes"], e: "Saving per room means only the current room is lost; adding a save when switching apps loses almost nothing." }
  ]
};
GD_EN.guided.m4 = {
  ctx: "Example: the hypothetical game “Windy Hill Battle”, a real-time card game on phones. A match lasts 4 minutes, starts with 4 energy, regenerates 1 point every 3 seconds, up to 8. The deck has 10 cards with an average cost of 4. Winning a match gives a box if a slot is free; there are 3 slots, each box takes 4 hours to open, and only one box opens at a time. Cards have levels, and higher levels raise stats.",
  qs: [
    { q: "How much energy does each player get in total in one match?", o: ["80", "84", "48", "120"], e: "240 ÷ 3 = 80, plus 4 at the start = 84." },
    { q: "About how many cards can each player deploy per match?", o: ["10 cards", "84 cards", "21 cards", "40 cards"], e: "84 ÷ 4 = 21 cards." },
    { q: "What is the maximum number of boxes per day if the player comes back at the right times?", o: ["6 boxes", "3 boxes", "24 boxes", "12 boxes"], e: "24 ÷ 4 = 6. The number of wins does not change this." },
    { q: "Sitting at 8 energy for 9 seconds without playing a card wastes how much?", o: ["Nothing", "1 point", "9 points", "3 points"], e: "A full bar does not regenerate: 9 ÷ 3 = 3 points overflow." },
    { q: "Which criticism is most likely for card levels that raise stats?", o: ["Pay to progress faster and win more easily", "Matches are too long for phones", "Decks have too many cards", "No emotes in matches"], e: "Purchasable power directly affects competitive matches." },
    { q: "Regeneration is changed to 2 seconds. Who else should be consulted?", o: ["Only the audio team", "Nobody, it is just a number", "Combat, UX and economy together", "Only marketing"], e: "More cards deployed changes the feel of matches, taps per minute and the value of expensive cards." }
  ]
};

// ───────────────────────── Field help ─────────────────────────
GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  mb1: [
    ["Which actions are core and must stay in the player's hands? Which can be automated or moved to a menu?", "Keep: move, attack, dodge, 3 skills.\nAutomate: loot pickup, opening chests, lock-on.\nMenu: inventory, map."],
    ["Portrait or landscape, one hand or two? Where are the main buttons and how big are they?", "Landscape, two thumbs.\nFloating stick on the left half; attack 80, dodge 64, skills 56, potion 48 points, bottom right."],
    ["How long is one play unit? What is lost when interrupted? What is the chance of finishing before and after the split?", "Before: 25-minute dungeon, 0.9^5 ≈ 59% finish, the rest lose everything.\nAfter: 5 rooms of 5 minutes, autosave; at most one room lost."],
    ["Which real mobile game is closest? How does it solve the control problem, and what did you learn?", "Archero: stand still and it fires automatically.\nLesson: removing one button turns a limitation into a tactical question."]
  ],
  m4: [
    ["What is the main action and how many taps does it take? How long is a match and how does tension rise?", "Drag a card down, 1–2 taps.\n3-minute match; double elixir in the last minute raises tension."],
    ["Which resources flow through the game? What roles do the parts play? Where does long-term progress come from?", "Elixir in matches; gold and cards outside.\nRoles: win condition, defence, spells.\nProgress: trophies, arenas, card levels."],
    ["What does the game sell and how do its timers work? Why does it suit phones? On what date did you look?", "Timed chests, 4 slots, gems to open instantly (original system).\nSuits phones: 3-minute matches, portrait, one finger.\nDate viewed: write it down."],
    ["What are two costs and how do the developers defend them? Change one number: what is the new result?", "Costs: card levels skew matches; random chests.\nCounterfactual: regenerate every 2.0 seconds → 125 elixir, ≈ 36 cards, up ≈ 37%.\nVs Marvel Snap: upgrades only change looks."]
  ]
});

// ───────────────────────── Further reading ─────────────────────────
GD_EN.references = GD_EN.references || {};
GD_EN.references.mb1 = {
  play: ["Archero (notice: one thumb, stand still and it fires automatically)", "Monument Valley or Threes! (rules revealed through gestures, almost no text)", "Royal Match or Candy Crush Saga (portrait, one hand, stopping mid-level costs nothing)", "Arena of Valor or Call of Duty: Mobile (look at the control settings and aim assist levels)"],
  read: ["Apple – Human Interface Guidelines (layout and touch target size)", "Google – Material Design (accessibility and touch target size)", "Steven Hoober – How Do Users Really Hold Mobile Devices? (UXmatters, 2013)", "Steve Swink – Game Feel (book)"]
};
GD_EN.references.m4 = {
  play: ["Clash Royale (play 10 matches, note why you lost; note the date you looked at the shop and rewards)", "Marvel Snap (compare turn-based matches and how card upgrades work)", "Brawl Stars (another Supercell mid-core game, short matches with virtual sticks)"],
  read: ["Supercell's official Clash Royale site (update news and balance changes)", "Free-to-Play: Making Money From Games You Give Away – Will Luton", "Kahneman, Tversky – Prospect Theory (1979), on loss aversion"]
};

// ───────────────────────── Sources ─────────────────────────
GD_EN.sourceCatalog = Object.assign(GD_EN.sourceCatalog || {}, {
  mbMaterial: { t: "Material Design (accessibility guidelines)", by: "Google" },
  mbClashRoyale: { t: "Clash Royale (game and official site)", by: "Supercell" }
});
GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  mb1: { note: "Touch target sizes of 44 × 44 points (Apple) and 48 × 48 dp (Google) follow the two platforms' guidelines at the time of writing and may be updated. Game mechanics (Archero, Call of Duty: Mobile, Candy Crush Saga…) are described in general terms; details may change across updates. “Underground Fire Temple” and all its numbers are illustrative and recomputed: 0.9^5 ≈ 0.59; 0.9^3 ≈ 0.73." },
  m4: { note: "Match settings (5 starting elixir, 1 point per 2.8 seconds, double in the last minute, max 10, 8-card deck) follow the game's long-standing settings; special modes use other rules. The timed chest system (4 slots, silver about 3 hours, gold about 8 hours) is the original system; Supercell has changed chests, card levels and rewards many times, so the business section describes things at the time of writing and should be rechecked in the game. Pass Royale's launch year is given as around 2019. The elixir, chest and counterfactual calculations are illustrative and recomputed: ≈ 90.7 and 125 elixir; ≈ 26 and ≈ 35.7 cards; ≈ 5.6 chests a day." }
});
