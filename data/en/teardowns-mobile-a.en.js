// English content: mobile game teardowns part A - Royal Match (t7), Monument Valley (t8), with practice, field help, further reading and source notes.
window.GD_EN = window.GD_EN || {};
GD_EN.teardowns = GD_EN.teardowns || {};

Object.assign(GD_EN.teardowns, {
  t7: {
    time: "60 min",
    title: "Royal Match teardown: match-3 polished down to every move",
    summary: "Royal Match is a portrait match-3 game played with one finger, a few minutes per level. This lesson dissects the 6 decisions behind it: hand-built levels with blockers, move limits and the near-win feeling, boosters, difficulty waves, King Robert's castle, and its fast, smooth feel; plus the live-ops layer (lives, teams, events) and the cost of each.",
    goals: [
      "Explain why a match-3 level is a hand-built puzzle, with blockers as the level's \"language\"",
      "Analyse move limits, the near-win feeling and selling extra moves, including the ethical line",
      "Calculate the attempts, lives spent and play time of a level sequence built on difficulty waves",
      "Point out what in Royal Match is specific to mobile: one-handed portrait play, short sessions, free-to-play, long-term live ops"
    ],
    body: `
<h3>What this game is</h3>
<p><b>Royal Match</b> (Dream Games, a studio in Istanbul, Turkey; released widely in 2021 after a test period in a few countries) is a match-3 game: swap two neighbouring pieces to make a line of 3 or more of the same colour, those pieces burst, and new ones fall in.</p>
<p>Each level has a goal (break all the boxes, collect enough of one piece type...) and a limited number of moves. Winning a level earns a star; stars are spent repairing and decorating each area of the castle of King Robert, the game's comic main character.</p>
<p class="muted small">Match-3: a puzzle genre on a grid where you line up pieces of the same kind to clear them. The best-known game of the genre on mobile is Candy Crush Saga (King, 2012).</p>

<h3>Six key design decisions</h3>
<table><tr><th>#</th><th>Decision</th><th>Why it works</th><th>Cost</th></tr>
<tr><td>1</td><td>Every level is a hand-built puzzle; blockers decide what the level is about</td><td>Thousands of levels, each with its own "problem"</td><td>Needs a large level team, tools and constant testing</td></tr>
<tr><td>2</td><td>Limited moves; lose by a hair and you are offered extra moves</td><td>Every move has value; a narrow loss makes you want to retry</td><td>Easily slides into pressuring players to pay</td></tr>
<tr><td>3</td><td>Boosters: made by matching in a level, brought in before a level, tools used during a level</td><td>Big explosive moments; players have a way to get unstuck</td><td>Balancing two economies: free play and paid play</td></tr>
<tr><td>4</td><td>Difficulty moves in waves; hard levels are flagged in advance</td><td>Tension then rest, not monotony; players prepare mentally</td><td>"Wall" levels make some players quit</td></tr>
<tr><td>5</td><td>The wrapper: a castle to repair and a comic King Robert</td><td>Each win adds to a long project; ads have a memorable character</td><td>Costly decoration content; most players skim the story</td></tr>
<tr><td>6</td><td>Fast and smooth down to every animation</td><td>Only seconds from opening the app to the first move; short sessions still satisfy</td><td>High polish cost, hard to see in a spreadsheet</td></tr></table>

<h3>Decision 1: levels are hand-built puzzles, blockers are the language</h3>
<p><b>Decision.</b> Each level's board has its own shape (empty cells, narrow passages, blocked zones) and blockers such as wooden boxes that need several hits, grass tiles that clear only when you break the piece above them, and locked pieces that need a match next to them. The goal is shown at the top of the screen with icons and numbers, no text needed.</p>
<p><b>Why it works.</b> Anyone understands the match-3 rule in seconds; depth comes from each level asking a different question: "open a path to the bottom corner", "break the boxes on the edge where falling pieces rarely reach". New blockers are introduced gradually, first alone, then combined with old ones, much like a puzzle game teaches a mechanic. That lets the game have thousands of levels without changing the core rule.</p>
<p><b>Cost.</b> Levels are built by hand and tuned with data, so the game needs a level team, level-building tools and a simulation system (a bot plays thousands of times to measure the win rate). Because falling pieces are random, the same level can be easy or hard depending on the attempt; level designers must design around probability rather than a single solution.</p>

<h3>Decision 2: move limits, near-wins and extra moves</h3>
<p><b>Decision.</b> Each level has a fixed number of moves. When you run out before finishing the goal, the game shows how much is left and offers a few extra moves for coins (in-game currency, buyable with real money). Decline and you lose, and a life is gone (see the live-ops layer below).</p>
<p><b>Why it works.</b> The move limit turns every swap into a decision with a price; without it, players could just swap at random until done. Losing with only 1-2 targets left gives an "almost" feeling that pushes a retry. The extra-moves offer arrives exactly when players are about to lose the progress they have made in the level, so it weighs far more than an item sold before the level.</p>
<p><b>Cost.</b> This is where the genre most easily goes too far. If levels are tuned to make players lose by a hair on purpose and often, players feel manipulated and lose trust. The offer must be honest (show exactly what is missing) and limited; the team has to set its own line, because short-term data always "rewards" pushing harder.</p>

<h3>Decision 3: three tiers of boosters</h3>
<p><b>Decision.</b> Tier one: special matches create boosters right in the level (using the in-game names at the time of writing: 4 in a row makes a rocket, a 2×2 square makes a propeller that flies to a target, an L or T shape makes TNT, 5 in a row makes a light ball that clears every piece of one colour); swapping two boosters together creates a stronger combo. Tier two: boosters chosen to bring in before a level. Tier three: tools used mid-level (a hammer that smashes one cell, a board shuffle...). Winning several levels in a row grants boosters to bring into the next level.</p>
<p><b>Why it works.</b> Tier one rewards reading the board: players hold back and look for a 5-match instead of clearing hastily. Combos create big explosive moments that look and sound "satisfying". Tiers two and three give a stuck player a way out, earned by playing or bought. The win-streak reward makes players reluctant to lose, so each level carries an extra stake.</p>
<p><b>Cost.</b> Two economies run side by side: free players get boosters from events, paying players buy them. Give away too many and nobody buys and levels become easy; give away too few and free players get stuck and leave. The streak has a downside too: losing it on a hard level makes the loss hurt twice as much.</p>

<h3>Decision 4: difficulty waves and flagged hard levels</h3>
<p><b>Decision.</b> Difficulty does not rise steadily but goes up and down in a rhythm: a few easy levels, a medium one, a hard one, then a few easy ones again. As in many games of the genre, hard and super hard levels are clearly flagged before you enter.</p>
<p><b>Why it works.</b> An easy level after a hard one is a moment to breathe and feel skilled; a hard level gives a sense of conquest. The warning helps players prepare (bring boosters, play more carefully), and when they lose they feel less cheated because they were warned.</p>
<p><b>Cost.</b> Super hard levels are "walls": some players stop there for good. Hard levels are also where most extra-move offers appear, so there is always a temptation to make them harder to sell more. The team has to watch both the win rate and the churn rate at each level.</p>

<h3>Decision 5: King Robert's castle</h3>
<p><b>Decision.</b> Beyond the level sequence there is a "decoration" layer (meta): each win gives a star; stars complete repair tasks in the castle, and when one area is done you move to the next. King Robert is a comic cartoon character who appears in short scenes and in the game's ads.</p>
<p><b>Why it works.</b> Winning a level is a few minutes of fun; a castle area that is nearly finished is an unfinished long project that pulls players back. Combining match-3 with home decoration and a story was popularised earlier by games such as Playrix's Gardenscapes; Royal Match keeps its decoration light so players get back to the levels quickly. On mobile, a memorable character is also an advertising tool: the game's ads are known for scenes of King Robert in danger, pulling viewers to install.</p>
<p><b>Cost.</b> Decoration content is costly to draw and does not deepen the gameplay; many players tap through it. "Rescue the character" ads used by many match-3 games have been criticised for not matching the main gameplay; if new installs find something different from the ad, they uninstall right away and leave bad reviews.</p>

<h3>Decision 6: fast and smooth</h3>
<p><b>Decision.</b> From opening the app to the first swap takes only a few seconds and one or two taps. Falling, bursting and chain reactions happen quickly; players can make the next move before every effect has finished. At the end of a level, rewards are handed out briskly with few screens in between. Everything is played in portrait with one thumb.</p>
<p><b>Why it works.</b> Mobile play sessions are usually short and often interrupted (waiting for a bus, standing in line). Every second of waiting for an animation is repeated thousands of times over a player's life with the game. The feeling that "the game keeps up with my hand" (game feel) makes a familiar genre feel fresh. It is also why many long-time players of other match-3 games switch over: the same gameplay with less waiting.</p>
<p><b>Cost.</b> Speed polish is not on the feature list; it needs programming, animation, sound and testing on a huge range of devices, including weak ones. Its value is hard to prove in a spreadsheet before doing it.</p>

<h3>The live-ops layer around the core: lives, teams, events</h3>
<ul>
<li><b>Lives.</b> Losing a level costs a life; lives refill over time (in many games of the genre, 5 lives, each refilling in about 30 minutes). Lives limit back-to-back attempts, create a "play a few levels then rest" rhythm, and are a selling point (unlimited lives for a while).</li>
<li><b>Teams.</b> Players join a team, ask for and give lives to each other, and take part in team events. This is a light social layer: no need to chat, just help each other.</li>
<li><b>Events.</b> Short races and tournaments (win in a row, collect many stars within a time limit...) rotate, each week with a new goal. Event names and rules change often; check in the game at the time you read this.</li>
</ul>

<h3>What is specific to mobile in Royal Match</h3>
<table><tr><th>Mobile trait</th><th>How Royal Match handles it</th><th>Comparison with other genres</th></tr>
<tr><td>Touch</td><td>A single action: swipe two neighbouring pieces; pieces big enough for a thumb</td><td>Mobile shooters must build a whole set of virtual buttons; match-3 fits touch natively</td></tr>
<tr><td>Portrait screen</td><td>Played one-handed, the other hand holding a bag or a rail</td><td>Subway Surfers is also portrait and one-handed; strategy games often go landscape</td></tr>
<tr><td>Short sessions</td><td>A level takes a few minutes; stopping midway costs nothing</td><td>Mobile MOBAs such as Lien Quan need one unbroken match of a dozen-plus minutes</td></tr>
<tr><td>Free-to-play, in-game sales</td><td>Sells coins, boosters, lives; the main selling point is running out of moves</td><td>Card games such as Marvel Snap sell collection progress and cosmetics</td></tr>
<tr><td>Long-term live ops</td><td>New levels added regularly, rotating events, teams</td><td>A pay-once game (see the Monument Valley lesson) barely needs it</td></tr>
<tr><td>Store and installs</td><td>Ads with a memorable character; the first levels are very easy to keep newcomers</td><td>Paid games rely on reviews and store featuring</td></tr></table>

<div class="deep">
<h3>The psychology underneath: why "one more level"</h3>
<p><b>Near-misses.</b> Clark and colleagues (2009) showed that "near-miss" outcomes in gambling increase the desire to keep playing and activate reward-related brain areas, even though they are losses. Losing with one box left creates a similar feeling. It is a powerful tool and the reason restraint is needed: deliberately creating fake near-wins is manipulation.</p>
<p><b>Fear of losing outweighs the wish to gain.</b> Prospect theory (Kahneman &amp; Tversky, 1979): a loss feels heavier than a gain of the same size. The extra-moves offer arrives when players are about to lose a level in progress, so a price of a few hundred coins seems small. Losing a win streak works the same way. Add sunk cost (Arkes &amp; Blumer, 1985): having put five minutes into the level makes it harder to let go.</p>
<p><b>The closer the goal, the faster we go.</b> The goal-gradient hypothesis (Kivetz and colleagues, 2006): people try harder as they near the finish. A castle task bar that is almost full, needing just two more stars, makes players play two more levels. The endowed progress effect (Nunes &amp; Dreze, 2006): a progress bar that starts partly filled makes people more likely to complete it.</p>
<p><b>Unfinished business.</b> The Zeigarnik effect: a half-repaired castle area stays on the mind longer than a finished one.</p>
<p><b>Flow and waves.</b> According to Csikszentmihalyi (1990) and Jenova Chen's thesis "Flow in Games", challenge must match skill; difficulty waves keep players in that zone by alternating tension and rest instead of rising steadily.</p>
<p><b>Relatedness.</b> Under self-determination theory (Ryan, Rigby &amp; Przybylski, 2006), the need for relatedness is met lightly by gifting lives to teammates: helping others without having to talk.</p>
<div class="case"><b>Case study: Royal Match and Candy Crush Saga</b><p>Candy Crush Saga (King, 2012) laid the foundation for nearly everything: a long level map, lives that refill over time, special candies from 4- and 5-matches, buying extra moves when you lose. In its early days the game relied heavily on Facebook: asking friends for lives and tickets to pass gates. Royal Match keeps that framework but changes three things: a castle decoration layer instead of the level map, in-game teams instead of Facebook friends, and noticeably faster animations. The lesson: a crowded genre still has room for a new game if it does clearly better at the details players touch thousands of times a week.</p></div>
</div>

<h3>Lessons for your game: "Lantern Garden" (hypothetical game)</h3>
<p>A portrait match-3 game: the player lights lanterns for an old garden. Each win earns a lantern; with enough lanterns a corner of the garden lights up. Below is a difficulty-wave plan for levels 41-50. "Expected attempts" = 1 ÷ win rate per attempt.</p>
<table><tr><th>Level</th><th>Role</th><th>Moves</th><th>Win rate per attempt (target)</th><th>Expected attempts</th></tr>
<tr><td>41</td><td>Easy</td><td>30</td><td>80%</td><td>1.25</td></tr>
<tr><td>42</td><td>Easy</td><td>28</td><td>75%</td><td>1.33</td></tr>
<tr><td>43</td><td>Medium, introduces the "vine" blocker</td><td>26</td><td>55%</td><td>1.82</td></tr>
<tr><td>44</td><td>Easy</td><td>30</td><td>80%</td><td>1.25</td></tr>
<tr><td>45</td><td>Medium</td><td>25</td><td>50%</td><td>2.00</td></tr>
<tr><td>46</td><td>Hard (flagged)</td><td>24</td><td>35%</td><td>2.86</td></tr>
<tr><td>47</td><td>Breather</td><td>30</td><td>85%</td><td>1.18</td></tr>
<tr><td>48</td><td>Medium, vines combined with boxes</td><td>25</td><td>50%</td><td>2.00</td></tr>
<tr><td>49</td><td>Hard (flagged)</td><td>22</td><td>30%</td><td>3.33</td></tr>
<tr><td>50</td><td>Super hard (flagged)</td><td>22</td><td>20%</td><td>5.00</td></tr></table>
<ul>
<li><b>Total expected attempts:</b> 1.25 + 1.33 + 1.82 + 1.25 + 2 + 2.86 + 1.18 + 2 + 3.33 + 5 ≈ 22 attempts for 10 levels. About 2.5 minutes per attempt → about 55 minutes of play.</li>
<li><b>Lives spent:</b> each loss costs a life; 22 attempts − 10 wins = 12 losses ≈ 12 lives. With 5 lives, each refilling in 30 minutes (full again after 5 × 30 = 150 minutes), a non-paying player gets through this sequence over a few app openings, matching the short-session rhythm.</li>
<li><b>Level 50:</b> the chance of losing 5 times in a row (out of lives on the first sitting) = 0.8<sup>5</sup> ≈ 0.33, about a third of players. This is where churn needs watching.</li>
<li><b>Extra moves with limits:</b> only offer 5 extra moves when no more than 25% of the goal is left; 900 coins the first time, 1,800 coins the second time in the same attempt, at most twice. Show exactly what is missing, and never change the falling pieces after purchase. Give one free extra-moves use per day through an event so non-payers have a safety net too.</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>How to tear down a game like this yourself</h3>
<ol>
<li><b>Play the first 30 levels as a newcomer</b>, timing from tapping the app icon to the first move, and counting the taps.</li>
<li><b>Record a run of 10 consecutive levels</b>: moves, goal, new blockers, win or loss, how much was left on a loss, whether you were offered anything. Then draw the difficulty wave.</li>
<li><b>Find every selling point</b>: where, when, after which emotion (just lost by a hair, just lost a streak, just ran out of lives). Mark where you felt respected and where you felt pushed.</li>
<li><b>Measure speed</b>: record a level and time from a swap to when you can swap again. Compare with another match-3 game.</li>
<li><b>Write each decision with the template</b> (decision -> instead of -> why it works -> cost) and mark what is only a guess, especially any claim that the game "deliberately" makes things hard: you cannot see the level-tuning code.</li>
</ol>
<pre>LEVEL | MOVES | GOAL      | NEW BLOCKER | RESULT | LEFT | PURCHASE OFFER
41    | 30    | 40 boxes  | none        | win    | -    | none
…
SELLING POINTS: (which screen, after which emotion)
DECISION: …   INSTEAD OF: …   WHY IT WORKS: …   COST: …
CONFIDENCE: seen first-hand / retested / only a guess</pre>
<p><b>Tip:</b> if possible, play on a new account and a long-played account; free-to-play games may show different content or offers to different player groups, so what you see is not necessarily what everyone sees.</p>
</div>

<h3>Common misunderstandings and mistakes</h3>
<ul>
<li><b>"Match-3 is an easy genre to make."</b> The core rule is easy; the hard parts are thousands of data-tuned levels, a booster economy and weekly live ops.</li>
<li><b>"Hard levels exist to sell extra moves."</b> Hard levels also create rhythm and a sense of conquest. When a hard level is nothing but a sales point, players notice and leave.</li>
<li><b>"The decoration layer is secondary."</b> It gives levels a long-term meaning and is content for ads, but it must stay light so it doesn't block the way back to the levels.</li>
<li><b>"Faster is just a technical matter."</b> Speed is a design decision: it defines how the whole game feels to short-session players.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Recorded a run of 10 levels and drew the difficulty wave</li><li>Listed every selling point and the emotion right before it</li><li>Measured the time from opening the app to the first move and the wait between moves</li><li>The lesson for your game has concrete attempts, lives and a sales limit</li></ul>`,
    takeaways: [
      "The core rule is simple; depth lies in hand-built levels and blockers introduced gradually",
      "Move limits give every move a price; the extra-moves offer is strong because it comes just before a loss, so it needs an honest limit",
      "Difficulty waves alternate tension and rest; flagging hard levels reduces the sense of unfairness",
      "On mobile, speed and one-handed portrait play are design decisions, not just technical ones"
    ],
    exercise: "Play 10 consecutive levels of a match-3 game on your phone. Record moves, goal, result, what was left on a loss and every purchase offer. Draw the difficulty wave, then propose an extra-moves sales rule with limits for your game, with numbers.",
    quiz: [
      { q: "A level has a 20% win rate per attempt and the player has 5 lives. About how many players run out of lives on the first sitting?", o: ["About 20% of players", "About 59% of players", "About 33% of players", "About 80% of players"], e: "Losing 5 times in a row: 0.8^5 ≈ 0.33, about a third of players." },
      { q: "Why is the extra-moves offer at the end stronger than an item sold before the level?", o: ["Because coins always cost less then", "Because players fear losing their work", "Because nothing can be sold before it", "Because extra moves make it much easier"], e: "Under prospect theory, losses weigh more than gains; players about to lose a level in progress see the price as small." },
      { q: "Why put an easy level right after a hard one in a difficulty wave?", o: ["To reduce the number of levels to make", "To sell a lot more boosters", "To run faster on weak devices", "To let players rest and feel skilled"], e: "Difficulty waves alternate tension and rest, keeping players in the zone instead of rising steadily until they give up." },
      { q: "What is the main role of the castle to repair in Royal Match?", o: ["Give every win a long-term meaning", "Fully replace the whole map of levels", "Sell extra power-up boosters", "Teach players how to match pieces"], e: "A half-repaired area is an unfinished long project (Zeigarnik, goal gradient) that pulls players back to the levels." }
    ]
  },

  t8: {
    time: "60 min",
    title: "Monument Valley teardown: puzzles made of optical illusions",
    summary: "Monument Valley is a pay-once puzzle game where an \"impossible\" path becomes walkable just because it looks connected. This lesson dissects 6 decisions: impossible architecture, touching the world directly, teaching without words, short chapters, art and sound as feedback, and how the game was sold, from pay-once to an expansion, sequels and a subscription service.",
    goals: [
      "Explain the core rule \"what you see is the truth\" and why it creates aha moments",
      "Analyse how the game teaches mechanics through touch gestures and object shapes, almost without text",
      "Calculate the chapter pacing and length of a hypothetical puzzle game",
      "Compare the pay-once model with free-to-play on mobile, including the cost of each"
    ],
    body: `
<h3>What this game is</h3>
<p><b>Monument Valley</b> (ustwo games, London, 2014) is a puzzle game for phones and tablets: the player guides Princess Ida through architecture that could not exist in real life, inspired by the art of M. C. Escher. The player taps to make Ida walk, turns cranks and drags sliding platforms to change the shape of the structure.</p>
<p>The original has 10 chapters, and the whole game takes about one to two hours. The music was written mainly by Stafford Bawler (with Obfusc and Grigori); Ken Wong was the lead designer (he later founded the studio Mountains and made Florence).</p>
<p class="muted small">Impossible geometry: a drawing that looks plausible from one angle but could not exist in three-dimensional space, like the Penrose triangle.</p>

<h3>Six key design decisions</h3>
<table><tr><th>#</th><th>Decision</th><th>Why it works</th><th>Cost</th></tr>
<tr><td>1</td><td>Two paths that look connected can be walked</td><td>A strange rule anyone can read at a glance; every solution is an aha</td><td>Hard to invent new puzzles; ideas run out easily</td></tr>
<tr><td>2</td><td>Touching the world directly: cranks, sliders, tap to walk</td><td>No virtual buttons; the player's hand changes the world</td><td>Every object must show how it is used</td></tr>
<tr><td>3</td><td>Teaching without words</td><td>Players discover things themselves and feel clever; easy to release in many countries</td><td>Some players get stuck with no hint</td></tr>
<tr><td>4</td><td>Short chapters, no death, a short game overall</td><td>Fits mobile sessions; nobody is blocked by reflexes</td><td>Criticised as short for the price; little reason to replay</td></tr>
<tr><td>5</td><td>Art and sound as feedback</td><td>Every touch sounds like a musical note; every level looks like a painting</td><td>Costly art and sound for each level</td></tr>
<tr><td>6</td><td>Pay once, then an expansion, sequels and a subscription service</td><td>No sales screen during play; a complete experience</td><td>Hard to last on a store full of free games; easy to copy</td></tr></table>

<h3>Decision 1: what you see is the truth</h3>
<p><b>Decision.</b> The game uses a view with no perspective (parallel projection, where parallel lines never converge). When you rotate part of a structure so that two paths touch on screen, Ida can walk across, even though in three-dimensional space they are far apart.</p>
<p><b>Why it works.</b> The rule goes against real life but is perfectly consistent: just look at the screen to know whether a path is walkable. The solution is always in plain sight, so when players find it they get an aha (sudden insight) rather than a lucky guess. It is a rare example of an optical illusion becoming a mechanic rather than mere decoration.</p>
<p><b>Cost.</b> The puzzle space is narrow: there are only so many ways to create the illusion, and repetition comes easily. The game has to add secondary mechanics (sliding platforms, objects that change gravity, the companion Totem in the second half of the game) to stay fresh, and stop before running out of ideas.</p>

<h3>Decision 2: touching the world directly</h3>
<p><b>Decision.</b> There is no virtual joystick and no jump button. Players tap a tile to make Ida walk there on her own, and use a finger to turn cranks and drag sliding platforms. Controllable objects have distinct shapes (round knobs, handles) so they are easy to spot.</p>
<p><b>Why it works.</b> On a touch screen, touching exactly what you want to change is the most natural thing; no layer of buttons covers the screen and no reflexes are required. Turning a crank with a finger feels tactile, like winding a mechanical toy. The game is playable one-handed, in portrait, on both phones and tablets.</p>
<p><b>Cost.</b> Every object must show how it is used (cranks turn, sliders move along one axis); one confusing object can block a whole level. Tap-to-walk also means players don't control each step, so the game has no reflex challenge; action lovers will find it lacking.</p>

<h3>Decision 3: teaching without words</h3>
<p><b>Decision.</b> There is almost no instructional text. Each chapter introduces one new idea in sequence: first in a safe situation where it is almost impossible to fail; then practice; then a twist (using it in an unexpected way); finally combining it with old ideas.</p>
<p><b>Why it works.</b> Rules that players discover themselves are remembered longer and make them feel clever, instead of feeling like they are following instructions. No text also means the game needs little translation, making it easy to release in many countries at once on app stores.</p>
<p><b>Cost.</b> Without instructions, stuck players have no one to ask; the game must rely on very clear levels. Every ambiguity must be found through playtesting with people who have never seen the game.</p>

<h3>Decision 4: short chapters, no death</h3>
<p><b>Decision.</b> Each chapter takes under about fifteen minutes. Ida does not die; the patrolling crow people only block the way. There is no score and no timer.</p>
<p><b>Why it works.</b> A chapter fits one wait for a bus, matching the mobile session rhythm. No failure means nobody is blocked by slow hands; the challenge lies only in figuring things out. No score keeps the quiet mood, like strolling through a painting.</p>
<p><b>Cost.</b> At launch, many people complained the game was short for its price. There is no reason to replay (no score, little to collect), so the game doesn't hold players as long as a free-to-play game with long-term live ops.</p>

<h3>Decision 5: art and sound as feedback</h3>
<p><b>Decision.</b> Each chapter has its own colour palette. Every crank turn or object touch makes a sound like a musical note that blends into the music. When a section is solved, the structure moves and opens up with sound, like a small reward.</p>
<p><b>Why it works.</b> Sound feedback confirms an action without icons or text. Players "hear" that they are on the right track. Every level is as pretty as a postcard, so screenshots spread on their own; for a paid game, being shared and featured by the store is the main advertising channel.</p>
<p><b>Cost.</b> Art and sound must be made specifically for each level and are hard to reuse. The minimalist style is also easy to imitate: after the game's success, many similar-looking games appeared on the store.</p>

<h3>Decision 6: selling the game as a one-time purchase</h3>
<p><b>Decision.</b> The original was sold as a one-time purchase, with no ads and no in-game sales. In late 2014, ustwo released a paid expansion, Forgotten Shores, with 8 new chapters. Monument Valley 2 came out in 2017. Monument Valley 3 came out in late 2024 and at launch was available on Netflix Games (for Netflix subscribers); the first two games were also brought to that service. Distribution may have changed since; check again at the time you read this.</p>
<p><b>Why it works.</b> No sales screen interrupts the experience, so the game's emotion stays intact. Players pay once and know what they get. A subscription service gives the game a way to reach players without them deciding to buy each game.</p>
<p><b>Cost.</b> When Forgotten Shores came out at a separate price, the game got many one-star reviews from players who felt the new chapters should be free; ustwo said publicly that this made the team sad. On app stores, where players are used to free games, every payment is a barrier. Pay-once revenue peaks at launch and then declines, so the studio has to make new installments or find new channels (subscription, PC) to keep going.</p>

<h3>What is specific to mobile in Monument Valley</h3>
<table><tr><th>Mobile trait</th><th>How Monument Valley handles it</th><th>Comparison with other games</th></tr>
<tr><td>Touch</td><td>Touch objects directly; turn and drag with a finger</td><td>The Room (Fireproof Games) also uses touch to open mechanical boxes; action games must build virtual buttons</td></tr>
<tr><td>Portrait screen</td><td>Played in portrait, one-handed; tall structures fit the vertical frame</td><td>Match-3 games such as Royal Match are also portrait; racing games usually go landscape</td></tr>
<tr><td>Short sessions</td><td>A chapter takes under fifteen minutes, with no losing</td><td>Open-world RPGs on mobile need much longer sessions</td></tr>
<tr><td>Business model</td><td>Pay once, a paid expansion, later a subscription too</td><td>Threes! also started as a paid game, later adding a free version with ads</td></tr>
<tr><td>Live ops</td><td>Almost none; new content comes as new installments</td><td>Free games such as Royal Match release new levels and events every week</td></tr>
<tr><td>Store and installs</td><td>Relies on reviews, awards, store featuring and beautiful images spreading</td><td>Free games buy install ads at large scale</td></tr></table>

<div class="deep">
<h3>The psychology underneath: why a fake path brings real joy</h3>
<p><b>The aha moment.</b> Ohlsson (1992) explains insight as breaking a wrong initial understanding of a problem. In Monument Valley, the wrong understanding is our real-world spatial intuition ("two distant paths can't connect"). When players drop that intuition and trust the image on screen, the solution appears. The joy comes from the very moment the way of seeing changes.</p>
<p><b>Objects that tell you how to use them.</b> Don Norman (The Design of Everyday Things) describes affordances and signifiers: an object's shape tells you how to use it. A crank with a prominent round knob, a slider with a groove: players know what to do without text.</p>
<p><b>Competence without failure.</b> Under self-determination theory (Ryan, Rigby &amp; Przybylski, 2006), feeling competent is a core need. Monument Valley meets it through figuring things out, not through overcoming failure. Flow (Csikszentmihalyi, 1990) is kept through short chapters and gently rising difficulty.</p>
<p><b>Peak and end.</b> According to research by Redelmeier &amp; Kahneman (1996), people remember an experience mainly through its most intense moment and its ending. Each chapter ends with a large moving structure; the game is short but has many peaks, so it lingers well in memory.</p>
<p><b>The price of zero.</b> Shampanier, Mazar &amp; Ariely (2007) showed that a "free" price attracts people very differently from a very low price. On app stores, the gap between zero and a small price is bigger than we think; it is the barrier every pay-once mobile game has to overcome.</p>
<div class="case"><b>Case study: Monument Valley and Threes!</b><p>Threes! (Sirvo, 2014) is a number puzzle game for phones: swipe to merge numbered tiles. Like Monument Valley, it teaches its rules through a few play steps with almost no text and was sold as a one-time purchase. Within just a few weeks, many free clones, most famously 2048, spread everywhere and captured most of the attention. The lesson for paid mobile games: a simple, good rule is very easy to copy; what is hard to copy is the art, sound, feel and level pacing. Monument Valley was partly protected because every level is hand-built with its own art and sound, which a hasty clone struggles to remake.</p></div>
</div>

<h3>Lessons for your game: "Sleeping Mirror Tower" (hypothetical game)</h3>
<p>A light-horror puzzle game, pay once, played in portrait: a sleepwalking child moves through a tower where mirrors reveal paths the naked eye cannot see. Core rule: a path reflected in a mirror can be walked. Each chapter introduces one new idea and teaches it over 4 puzzles.</p>
<table><tr><th>Chapter</th><th>New idea</th><th>Puzzle 1: safe introduction</th><th>Puzzles 2-3: practice</th><th>Puzzle 4: twist</th></tr>
<tr><td>1</td><td>Tap to walk</td><td>A straight path, impossible to get wrong</td><td>A path with turns</td><td>A path that must loop around</td></tr>
<tr><td>2</td><td>Mirrors reflect paths</td><td>One mirror, one path</td><td>Pick the right mirror of two</td><td>A path that exists only in the mirror</td></tr>
<tr><td>3</td><td>Turning mirrors with a crank</td><td>Turn until the path appears</td><td>Two mirrors turning together</td><td>Turning a mirror removes the old path</td></tr>
<tr><td>4-8</td><td>Sliding platforms, candlelight, a pursuing shadow (it doesn't kill, only blocks), a companion, combining everything</td><td colspan="3">Same pattern: introduce -> practice -> twist, then combine with old ideas</td></tr></table>
<ul>
<li><b>Length:</b> 8 chapters × 4 puzzles = 32 puzzles. An average of 2.5 minutes per puzzle → 32 × 2.5 = 80 minutes, about 10 minutes per chapter, one mobile session.</li>
<li><b>Wordless teaching test:</b> have 5 people who have never seen the game play chapter 2. Target: at least 4 out of 5 solve puzzle 1 on their own in under 1 minute. If not, fix the mirror's shape (add a glowing rim) before thinking about adding text.</li>
<li><b>Sales:</b> pay once for 8 chapters; if you make an expansion, announce from the start that it is new paid content and state the number of chapters, to avoid the feeling that "it should have been free".</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>How to tear down a game like this yourself</h3>
<ol>
<li><b>Play one chapter straight through without guides</b>; note every time you are stuck for more than 1 minute and when you "suddenly see it".</li>
<li><b>Build a teaching map</b>: for each puzzle, note the new idea and whether the puzzle introduces, practises, twists or combines. Check whether any puzzle introduces two new ideas at once.</li>
<li><b>List the touch gestures</b>: tap, drag, turn, hold; which objects accept which gesture, and how their shape suggests it.</li>
<li><b>Try muting the sound</b> and replaying a section: how much harder is it to understand? That tells you how much feedback the sound carries.</li>
<li><b>Record the business model and release history</b> from the store page and the developer's announcements; separate what is certain from what you guess about revenue.</li>
</ol>
<pre>CHAPTER: …   PUZZLE: …   ROLE: introduce / practise / twist / combine
NEW IDEA: …
HOW IT IS TAUGHT: (object shape, placement, sound; any text?)
I GOT STUCK: how long, why   AHA MOMENT: …
DECISION: …   INSTEAD OF: …   WHY IT WORKS: …   COST: …
CONFIDENCE: seen first-hand / retested / only a guess</pre>
</div>

<h3>Common misunderstandings and mistakes</h3>
<ul>
<li><b>"No text means no teaching."</b> The game teaches very carefully, just through puzzle order and object shapes.</li>
<li><b>"The game is beautiful thanks to the artists."</b> The beautiful art here does the job of an interface: colour, shape and sound are all feedback to the player.</li>
<li><b>"Short is a flaw."</b> Short is a choice: no filler puzzles. The flaw is when the price and players' expectations don't match the length.</li>
<li><b>"Pay once means no need to think about business."</b> The opposite: with no long-term live ops, every decision about price, expansions and release channels weighs more.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Built a teaching map for at least one chapter</li><li>Listed touch gestures and how objects suggest them</li><li>Tried muting the sound and noted the difference</li><li>The lesson for your game has the number of chapters, puzzles, length and a wordless teaching test</li></ul>`,
    takeaways: [
      "A strange but consistent rule (what you see is the truth) creates aha moments because the solution is always in plain sight",
      "On a touch screen, touching the world directly beats building virtual buttons; objects must suggest how they are used",
      "Teach without words using the pattern introduce -> practise -> twist -> combine",
      "Pay-once keeps the experience whole but must overcome the price barrier on a store full of free games"
    ],
    exercise: "Pick a puzzle game on your phone. Build a teaching map for one chapter: is each puzzle an introduction, practice, twist or combination, and what is it taught with? Then design a 4-puzzle chapter for your game that teaches one new idea without using text.",
    quiz: [
      { q: "In Monument Valley, why can Ida cross between two paths that are far apart?", o: ["Because Ida can briefly fly", "Because the visible image is the rule", "Because a hidden bridge quietly joins them", "Because the player bought an item"], e: "A view without perspective: if two paths touch on screen, they can be walked. The rule \"what you see is the truth\"." },
      { q: "A hypothetical game has 8 chapters, 4 puzzles per chapter, 2.5 minutes per puzzle on average. About how long is the whole game?", o: ["About 32 minutes", "About 100 minutes", "About 60 minutes", "About 80 minutes"], e: "8 × 4 = 32 puzzles; 32 × 2.5 = 80 minutes, about 10 minutes per chapter." },
      { q: "A paid expansion gets many one-star reviews. What is the most sensible lesson?", o: ["Never sell an expansion at all", "Cut the base game's price down to zero", "State its value clearly before launch", "Add ads to the base game"], e: "The barrier is expectation: announce from the start that it is new paid content and state the number of chapters, so players don't feel charged unfairly." },
      { q: "What does a crank with a prominent round knob help the player do?", o: ["Guess how to use it with no text", "Know whether this level is scored", "Open the in-game store", "Play with two hands more easily"], e: "That is an affordance in Norman's sense: the shape tells you how the object is used." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
Object.assign(GD_EN.practice, {
  t7: {
    ex: { title: "Recording a run of 10 levels in a match-3 game (sample, illustrative numbers)", html: `
<table><tr><th>Level</th><th>Moves</th><th>Goal</th><th>Result</th><th>Left</th><th>Offer</th></tr>
<tr><td>1</td><td>30</td><td>40 boxes</td><td>Win (6 moves left)</td><td>-</td><td>None</td></tr>
<tr><td>2</td><td>25</td><td>Break grass</td><td>Loss, then win</td><td>3 grass tiles</td><td>5 extra moves</td></tr>
<tr><td>3 (hard)</td><td>22</td><td>Boxes + grass</td><td>Lost 3 times, won on the 4th</td><td>1-4 targets</td><td>Extra moves, boosters</td></tr></table>
<p><b>Difficulty wave:</b> easy - medium - hard - easy... Hard levels are flagged with a special label.</p>
<p><b>Selling points:</b> when out of moves, when out of lives. <b>Feeling:</b> level 2 felt fair (really little was missing); level 3 on the third try felt pushy.</p>
<p><b>Decision:</b> the extra-moves offer appears right after a narrow loss. <b>Instead of:</b> selling only before the level. <b>Why it works:</b> fear of losing work done. <b>Cost:</b> lost trust if repeated too often. <b>Confidence:</b> seen first-hand; whether levels are deliberately tuned to be close: only a guess.</p>` },
    steps: [
      "Pick a free match-3 or puzzle game on your phone; time from opening the app to the first move",
      "Play and record a run of 10 consecutive levels: moves, goal, new blockers, result, what was left, purchase offers",
      "Draw the difficulty wave and list every selling point with the emotion right before it",
      "Choose 2 design decisions and write them as decision -> instead of -> why it works -> cost",
      "Write a lesson for your game: expected attempts, lives spent, and a sales rule with limits"
    ],
    fields: [["Chosen game, time from opening the app to the first move, and the 10-level table", "", 6], ["Difficulty wave and selling points (with emotions)", "", 4], ["2 decisions (decision -> instead of -> why it works -> cost)", "", 5], ["Lesson for your game (attempts, lives, sales limits)", "", 4]],
    check: ["The 10-level table records what was left on each loss", "Every selling point has the emotion right before it", "What was observed is clearly separated from what was guessed (especially about \"deliberate difficulty\")", "Expected attempts are correctly calculated as 1 ÷ win rate", "The sales rule has concrete limits"]
  },
  t8: {
    ex: { title: "Teaching map of one puzzle chapter (sample)", html: `
<p><b>Game:</b> a puzzle game on a phone, chapter 3, played without guides.</p>
<table><tr><th>Puzzle</th><th>Role</th><th>New idea</th><th>Taught with</th><th>I got stuck</th></tr>
<tr><td>1</td><td>Introduce</td><td>A crank turns a bridge</td><td>A glowing round knob, the only touchable thing</td><td>No</td></tr>
<tr><td>2</td><td>Practise</td><td>Turn to the right angle</td><td>A "click" sound when it aligns</td><td>20 seconds</td></tr>
<tr><td>3</td><td>Twist</td><td>Turning the bridge removes the old path</td><td>No hint</td><td>3 minutes</td></tr>
<tr><td>4</td><td>Combine</td><td>Crank + slider</td><td>Both objects share a colour</td><td>1 minute</td></tr></table>
<p><b>Aha:</b> puzzle 3, realising I had to walk halfway first and then turn. <b>Muted:</b> puzzle 2 got clearly harder, because the "click" that signals alignment was gone.</p>
<p><b>Applied:</b> my game teaches each idea over 4 puzzles; the twist puzzle always has a small signal (a light) so nobody is stuck for more than 5 minutes.</p>` },
    steps: [
      "Pick a puzzle game on your phone; play one chapter straight through without guides",
      "Build a teaching map: is each puzzle an introduction, practice, twist or combination, and what is it taught with",
      "List the touch gestures, the objects that accept them and how their shapes suggest them",
      "Mute the sound and replay a section, noting the difference; record the game's business model",
      "Design a 4-puzzle chapter for your game and calculate the length of the whole game"
    ],
    fields: [["Chosen game and teaching map of one chapter (role, new idea, taught with, time stuck)", "", 6], ["Touch gestures and how objects suggest their use", "", 3], ["Mute test and business model", "", 3], ["A 4-puzzle chapter for your game and the whole game's length", "", 5]],
    check: ["Every puzzle has a clear role: introduce, practise, twist or combine", "Time stuck and a real aha moment are recorded", "The mute test was actually done and the result recorded", "The new chapter teaches one idea without text", "The whole game's length is calculated from chapters, puzzles and time per puzzle"]
  }
});

GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  t7: [
    ["Which game did you pick? How long from tapping the icon to the first move? How did the 10 levels go?", "A free match-3 game. App open to first move: 6 seconds, 2 taps.\nLevel 1: 30 moves, 40 boxes, win.\nLevel 2: 25 moves, break grass, lost with 3 tiles left, offered 5 extra moves..."],
    ["How does difficulty rise and fall? What does the game offer you, when, right after which emotion?", "Easy - easy - medium - easy - hard - breather - medium - hard - super hard.\nExtra moves offer: right after a narrow loss (regret).\nLives offer: when out of lives on the super hard level (frustration)."],
    ["What did the team choose, instead of what? Why does it work? What does it cost?", "Flagging hard levels -> instead of letting players stumble into them -> mental preparation, bringing boosters, losses feel less unfair -> the warning also makes some players avoid or fear that level."],
    ["What will you bring to your game, with attempts, lives and sales limits?", "A 10-level run ≈ 20 attempts, ≈ 10 lives spent. Offer extra moves only when ≤ 25% of the goal is left, at most 2 times per attempt, 1 free use per day."]
  ],
  t8: [
    ["What role does each puzzle in the chapter play, what idea does it teach, and how? How long were you stuck?", "Puzzle 1 introduces: the crank, taught with a glowing knob, not stuck.\nPuzzle 2 practises: turning to the right angle, a sound signals alignment, 20 seconds.\nPuzzle 3 twist: 3 minutes.\nPuzzle 4 combines: 1 minute."],
    ["Which gestures does the game accept? Which objects accept them, and how does their shape suggest it?", "Tap to walk (the tile glows softly when touched); turn (round knob); drag (platform with a groove). No hold or multi-finger swipes."],
    ["With sound muted, where is the game harder to understand? How does the game make money?", "Muted: hard to tell when the crank is aligned. Business: pay once, a paid expansion, no ads."],
    ["What idea does your chapter teach over 4 puzzles? How long is the whole game?", "New idea: turning mirrors. Puzzle 1 one mirror, puzzles 2-3 two mirrors, puzzle 4 turning removes the old path. 8 chapters × 4 puzzles × 2.5 minutes = 80 minutes."]
  ]
});

GD_EN.references = GD_EN.references || {};
Object.assign(GD_EN.references, {
  t7: {
    play: ["Royal Match (level sequence, blockers, extra-moves offer, castle, teams)", "Candy Crush Saga (the genre's original mobile framework: level map, lives, special candies)", "Gardenscapes (match-3 with decoration and story, compare how long the decoration layer is)"],
    read: ["Free-to-Play: Making Money From Games You Give Away – Will Luton (the business of free games)", "Search: match-3 level design GDC (talks on match-3 level design)", "Search: Dream Games Royal Match interview (interviews with the team about speed and level making)"]
  },
  t8: {
    play: ["Monument Valley (chapters 1-3 to dissect the teaching, Forgotten Shores to see the expansion)", "Threes! (rules taught in a few play steps, compare the sales model)", "The Room (touch puzzle game on mobile, pay once)"],
    read: ["The Design of Everyday Things – Don Norman (affordances and signifiers)", "Search: Monument Valley GDC ustwo (the team's talks on the design)", "Search: ustwo Monument Valley one star reviews Forgotten Shores (the reaction to the paid expansion)"]
  }
});

GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  t7: { note: "Royal Match mechanics (boosters from 4, 2×2, L/T and 5 matches; pre-level boosters and in-level tools; the extra-moves offer; flagged hard levels; teams and events) are described as in the game at the time of writing; names and rules may change between updates. The number of lives and refill time (5 lives, about 30 minutes) is a common level for the genre, not a claim specific to Royal Match. The lesson gives no revenue or download figures. \"Lantern Garden\" and all its numbers are illustrative, recalculated: total attempts ≈ 22.02; 12 losses; 0.8^5 ≈ 0.328." },
  t8: { note: "Release milestones (original 2014, Forgotten Shores late 2014, the sequel in 2017, the third game in late 2024 on Netflix Games) and availability on a subscription service are given as announced at the time of writing; distribution may have changed. Chapter and game lengths are estimates from typical play. The lesson gives no revenue figures. \"Sleeping Mirror Tower\" and its numbers are illustrative, recalculated: 8 × 4 = 32 puzzles; 32 × 2.5 = 80 minutes." }
});
