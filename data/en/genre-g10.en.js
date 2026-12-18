// English content: genre lesson g10 "Platformers", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};
GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g10: {
    time: "50 min",
    title: "Platformers",
    summary: "The main challenge is running and jumping. This lesson takes apart the platformer niches, how to tune a jump so it “obeys” (gravity, coyote time, jump buffering), level rhythm and where to put respawn points.",
    goals: [
      "Tell platformer niches apart by rules and loops, not by visuals",
      "Set jump numbers from height and time to apex, and derive gravity and distance",
      "Use forgiveness tricks (coyote time, buffering, corner correction) in the right places",
      "Build a level with an introduce, develop, twist, conclude rhythm and sensible respawn points"
    ],
    body: `
<h3>What is a platformer, and what niches are there?</h3>
<p>A <b>platformer</b> is a game whose main challenge is movement: running, jumping, clinging and dashing across gaps and obstacles. It may have combat or puzzles, but if you could remove the jumping and the game stayed intact, it is not a platformer.</p>
<table><tr><th>Niche</th><th>Which rule or loop differs</th><th>Reference games</th></tr>
<tr><td>Classic 2D</td><td>Reach the goal flag, 2–5 minute levels, a mid-level checkpoint</td><td>Super Mario Bros., Super Mario Bros. Wonder</td></tr>
<tr><td>Precision</td><td>Each room is a 5–30 second challenge, death respawns you instantly at the room start, no lives</td><td>Super Meat Boy, Celeste</td></tr>
<tr><td>3D collect-a-thon</td><td>Small worlds with many goals, you choose what to do first; enough collectibles open the next world</td><td>Super Mario 64, Super Mario Odyssey, A Hat in Time</td></tr>
<tr><td>Puzzle-platformer</td><td>Easy jumps, the difficulty lies in an unusual rule (rewinding time, rotating space); more thinking than pressing</td><td>Braid, Fez</td></tr>
<tr><td>Auto-runner</td><td>The character runs on their own, the player only chooses when to jump; often tied to the music or endless</td><td>Canabalt, Geometry Dash</td></tr>
<tr><td>Cinematic</td><td>Heavy, lifelike movement, little demand for fast hands, strong on atmosphere and visual storytelling</td><td>Prince of Persia (1989), Limbo, Inside</td></tr>
<tr><td>Punishing climb</td><td>One continuous tower, a fall can cost tens of minutes; the emotion comes from risk</td><td>Getting Over It, Jump King</td></tr>
<tr><td>Ability-gated exploration</td><td>New abilities open paths in old places</td><td>See the “Metroidvania” lesson</td></tr></table>

<h3>The core loop</h3>
<p>Look at the obstacle → guess the route → try → make it or die → try again with new understanding. This loop can be as short as 5 seconds. So two things decide everything: <b>how well the character obeys</b> and <b>how much each death costs</b>.</p>

<h3>Rule 1: the jump is designed, not left to physics</h3>
<ul>
<li><b>Choose height and time to apex first, then derive gravity.</b> Kyle Pittman (GDC 2016) presented this method: for height h and time to apex t, gravity g = 2h ÷ t² and launch velocity v = 2h ÷ t. Designers think in “jumps 3 tiles high, takes 0.4 seconds”, not in gravity values.</li>
<li><b>Fall faster than you rise.</b> Falling gravity of roughly 1.5–3 times the rising gravity makes the jump firm and less floaty. Many games slightly lower gravity around the apex so players have time to adjust.</li>
<li><b>Hold longer to jump higher</b> (variable jump height): releasing the button early cuts upward velocity, for example to half. One button covers both short and high jumps.</li>
<li><b>Changing direction in mid-air:</b> nobody can do it in real life, but almost every platformer allows it, because players need to correct mistakes.</li>
</ul>

<h3>Rule 2: be forgiving where players can't see it</h3>
<ul>
<li><b>Coyote time:</b> still allow a jump for about 0.07–0.15 seconds (4–9 frames at 60 frames per second) after running off a ledge. The name comes from the cartoon coyote who runs past the cliff edge before falling.</li>
<li><b>Jump buffer:</b> pressing jump about 0.1 seconds before landing is remembered, and the jump fires as soon as you land.</li>
<li><b>Corner correction:</b> when the head clips a ceiling edge by a few pixels, nudge the character sideways instead of stopping the jump.</li>
<li><b>Hitboxes that differ from the art:</b> spikes kill with a box smaller than the drawing, pickups collect with a box larger than the drawing.</li>
</ul>
<p>Players never notice these, they just feel “the game gets me”. Celeste uses many such forgiveness tricks, including coyote time, jump buffering and corner correction.</p>

<h3>Rule 3: cheap deaths, fast retries</h3>
<p>The cost of a death = time from dying to regaining control + time to walk back to the hard part. The harder the challenge, the closer the respawn point must be.</p>
<table><tr><th>Niche</th><th>Respawn point</th><th>Why</th></tr>
<tr><td>Precision</td><td>At the start of each room, respawn under 1 second</td><td>Players will die hundreds of times</td></tr>
<tr><td>Classic 2D</td><td>Mid-level</td><td>Easier levels, a little tension near the goal</td></tr>
<tr><td>3D collect-a-thon</td><td>Start of the challenge or the world entrance</td><td>Collected items are kept</td></tr>
<tr><td>Punishing climb</td><td>None, on purpose</td><td>The risk of falling is the game</td></tr></table>

<h3>Rule 4: the introduce, develop, twist, conclude rhythm</h3>
<p>Each level revolves around <b>one idea</b> (one kind of platform, one obstacle). Four steps: <b>introduce</b> it somewhere safe (a slip drops you to the ground instead of killing you); <b>develop</b> it by adding danger; <b>twist</b> it by combining it with another idea or turning it upside down; <b>conclude</b> with a short final test, then stop. This structure is often compared to the four-act kishōtenketsu form when analysing 3D Mario levels. Between hard sections come breathing sections: flat ground, a few coins, calmer music.</p>

<h3>Rule 5: the camera shows players what will kill them</h3>
<ul>
<li><b>2D:</b> the camera looks ahead in the running direction; it only changes height when the character lands, not on every jump.</li>
<li><b>3D:</b> a shadow directly under the feet to judge the landing spot; automatic camera turns in narrow sections.</li>
<li>Never let players die to something outside the frame.</li>
</ul>

<div class="deep">
<h3>Why players love jumping the same section again and again: the psychology</h3>
<p><b>Feeling yourself improve.</b> Self-determination theory holds that the need to feel competent is a core motivation; Ryan, Rigby and Przybylski (2006) found it linked to how much people enjoy games. Platformers show competence most clearly: yesterday you couldn't pass, today you pass without thinking.</p>
<p><b>Cheap failure is easy to accept.</b> Jesper Juul (2013) shows that failure in games is useful when it shows us what we are missing. A 5-second death with an instant respawn is a cheap lesson; a death that costs 3 minutes is a punishment.</p>
<p><b>The body learns before the mind.</b> Repeating a button sequence turns it into a reflex; then players' minds are free to read the next section, and they slip into flow (Csikszentmihalyi, 1990).</p>
<p><b>The feeling of control.</b> Steve Swink (2008) calls this game feel: real-time control in a simulated space, plus polish such as dust on landing or the character squashing as it touches the ground.</p>
<div class="case"><b>Teardown: Celeste (2018)</b><p>Each screen is a room; dying sends you back to the room start in under a second, so death counts climb into the thousands and players keep trying. The controls are just jump, dash and wall climb; the dash recharges on touching the ground, creating a “dash, land, dash” rhythm. Each chapter adds a new idea (chapter 2 has dream blocks you dash through) and walks through all four steps: introduce, develop, twist, conclude. Strawberries are optional collectibles placed on hard side paths for players who want more; they only count once the character lands somewhere safe. Assist Mode lets players slow the game down, get infinite dashes or become invincible, so they choose their own difficulty. <b>Craft lesson:</b> hard yet pleasant thanks to cheap deaths, precise controls and optional extra challenge.</p></div>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process</h3>
<ol>
<li><b>Lock the jump in a sandbox</b> (an empty room): height, time to apex, fall multiplier, run speed, coyote time, buffer. Don't build any level until the jump feels good.</li>
<li><b>Make a measurement sheet:</b> widest gap you can clear, highest step, so every later level uses the right numbers.</li>
<li><b>List an idea for each level</b>, one main idea per level.</li>
<li><b>Block out the level in grey boxes</b> following the four steps, and place respawn points.</li>
<li><b>Test with newcomers</b>, record where they die most and the time per room.</li>
</ol>
<h3>Worked example: “Letters on the Rooftiles” (hypothetical game)</h3>
<p>A 2D precision platformer: a young courier runs across the tiled roofs of an old town. The unit of measure is the tile (one roof tile).</p>
<table><tr><th>Parameter</th><th>Value</th><th>How it is computed</th></tr>
<tr><td>Jump height, time to apex</td><td>3 tiles, 0.4 s</td><td>Chosen first</td></tr>
<tr><td>Rising gravity</td><td>37.5 tiles/s²</td><td>2 × 3 ÷ 0.4²</td></tr>
<tr><td>Launch velocity</td><td>15 tiles/s</td><td>2 × 3 ÷ 0.4</td></tr>
<tr><td>Falling gravity (×2)</td><td>75 tiles/s²</td><td>Falling 3 tiles takes about 0.28 s</td></tr>
<tr><td>Airtime (flat ground)</td><td>about 0.68 s</td><td>0.4 + 0.28</td></tr>
<tr><td>Distance at 8 tiles/s</td><td>about 5.5 tiles</td><td>8 × 0.68</td></tr>
<tr><td>Coyote time</td><td>6 frames (0.1 s)</td><td>About 0.8 extra tiles past the ledge</td></tr></table>
<p>From the table: regular gaps are at most 4 tiles wide (easy); 5-tile gaps appear only in the conclusion. Chapter 1 has 24 rooms, each 10–25 seconds when played cleanly, with a 0.4-second respawn at the room start. The chapter's idea: cracked tiles collapse if you stand on them for more than 0.5 seconds.</p>
<h3>Common mistakes</h3>
<ul>
<li>Tuning levels before locking the jump: change gravity and you must fix a hundred gaps.</li>
<li>Dying means a long animation and a minute of walking back to the hard part.</li>
<li>All platforms look the same, so players can't tell which will collapse or which is slippery.</li>
<li>Blind jumps: the landing spot is outside the frame.</li>
<li>All the difficulty is mandatory, with no optional paths for skilled players.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>The jump is defined by height and time, with its own fall multiplier</li><li>Coyote time, a jump buffer and hold-to-jump-higher are in</li><li>A sheet of maximum gaps exists and every level follows it</li><li>The hardest challenges have a nearby respawn, under 1 second</li><li>One idea per level, through all four steps</li><li>No landing spot sits outside the frame</li></ul>
</div>`,
    takeaways: [
      "Platformer niches differ by rules: short rooms and instant respawns, open collect-a-thon worlds, unusual rules, auto-running, heavy movement",
      "The jump is defined by height and time to apex, falls faster than it rises, and goes higher when held",
      "Invisible forgiveness (coyote time, buffering, corner correction) makes the game feel obedient",
      "One idea per level in four steps; the harder the challenge, the closer the respawn"
    ],
    exercise: "Design the jump and one level for your platformer: a jump parameter table (height, time to apex, gravity, distance, coyote time), the level's main idea, its four sections introduce, develop, twist, conclude, and where the respawn points go.",
    quiz: [
      { q: "What is coyote time in a platformer?", o: ["A short window to still jump after leaving a ledge", "Letting the character float longer at the very top", "Respawning right at the spot where you just fell", "Letting the character jump twice while in the air"], e: "Coyote time is about 4–9 frames after running off a ledge during which you can still jump, so players don't feel the game “ate” their input." },
      { q: "You want a 2-tile-high jump that reaches its apex in 0.5 seconds. What is the rising gravity?", o: ["8 tiles/s²", "4 tiles/s²", "16 tiles/s²", "32 tiles/s²"], e: "g = 2h ÷ t² = 2 × 2 ÷ 0.25 = 16 tiles/s². Launch velocity is 2h ÷ t = 8 tiles/s." },
      { q: "Why do many games use stronger gravity when falling than when rising?", o: ["So the character can jump a lot further", "So the jump feels firm and less floaty", "So the camera no longer has to follow", "So there's no need to add coyote time"], e: "Falling faster than rising gives the jump weight and a predictable landing; rising slowly gives players time to adjust." },
      { q: "Where should the respawn point go for the hardest part of a precision level?", o: ["At the level start to add tension", "Nowhere, so players must stay focused", "Mid-level, about 2 minutes from the hard part", "Right before the hard part, instant respawn"], e: "The harder the challenge, the cheaper each death must be: a close, fast respawn so players retry right away." },
      { q: "In the four-step rhythm, what does the “twist” step do?", o: ["Combines the idea with another or flips it", "Lets players rest on a flat stretch of ground", "Introduces the new idea somewhere truly safe", "Drops the main idea and moves to the next one"], e: "Introduce safely, develop by adding danger, twist by combining or flipping, conclude with a short final test." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g10 = {
  ex: { title: "The jump and chapter 1 of “Letters on the Rooftiles”", html: `
<p><b>Jump:</b> 3 tiles high, 0.4 s to apex → rising gravity 37.5 tiles/s², launch velocity 15 tiles/s; falling ×2 (75 tiles/s²). Airtime about 0.68 s, running at 8 tiles/s → distance about 5.5 tiles. Coyote time 6 frames, buffer 6 frames, releasing early halves upward velocity.</p>
<p><b>Chapter idea:</b> cracked tiles collapse if you stand on them for more than 0.5 seconds.</p>
<ul><li>Introduce: a row of cracked tiles right above the street, collapsing only drops you to the ground</li>
<li>Develop: cracked tiles over a 3-tile gap, you must keep moving</li>
<li>Twist: cracked tiles on a wall, the timer starts when you cling</li>
<li>Conclude: a chain of 6 cracked tiles over 4-tile gaps, respawn right at the room start</li></ul>
<p><b>Respawn:</b> at the start of each room, 0.4 s. An optional letter sits on a high-roof side path for players who want more.</p>` },
  steps: [
    "Choose jump height and time to apex, compute gravity and launch velocity",
    "Choose a fall multiplier and run speed, compute distance on flat ground",
    "Set coyote time, the jump buffer and the hold-to-jump-higher rule",
    "Write a level's main idea and its four sections introduce, develop, twist, conclude",
    "Place respawn points and set respawn time"
  ],
  fields: [
    ["Jump parameters (height, time to apex, gravity, launch velocity, fall multiplier)", "For example: 3 tiles, 0.4 s → 37.5 tiles/s², 15 tiles/s; falling ×2", 3],
    ["Distance, coyote time, buffer", "For example: distance about 5.5 tiles; coyote 6 frames; buffer 6 frames", 2],
    ["The level's idea and four sections", "Introduce · develop · twist · conclude", 5],
    ["Respawn points and optional content for skilled players", "For example: start of each room, 0.4 s; optional collectible on a hard side path", 3]
  ],
  check: [
    "Gravity and launch velocity are computed from height and time, not guessed",
    "The widest gap in the level is smaller than the computed distance",
    "Coyote time and a jump buffer are in",
    "The level has one main idea and all four sections",
    "The hardest part has a respawn point right before it"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g10 = {
  ctx: "A draft precision platformer level: the level is 90 seconds long with 6 hard jumps, the only respawn point is at the start of the level, and each death plays a 3-second animation. The jump uses the same gravity rising and falling, its height is fixed whether the button is held long or short, and there is no coyote time. The character jumps 4 tiles high, takes 0.5 seconds to reach the apex and runs at 6 tiles per second. The level has a 7-tile gap. The camera always keeps the character dead centre and bobs up and down with every jump.",
  qs: [
    { q: "A player dies at the 6th hard jump. Roughly how long does one retry cost?", o: ["About 3 s of animation", "About 93 s or even more", "About 15 s to walk back", "About 45 s to walk back"], e: "3 seconds of animation plus almost the whole 90-second level to get back. The hardest part needs a respawn right before it and a respawn under 1 second." },
    { q: "What is the rising gravity of this jump?", o: ["16 tiles/s²", "8 tiles/s²", "64 tiles/s²", "32 tiles/s²"], e: "g = 2h ÷ t² = 2 × 4 ÷ 0.25 = 32 tiles/s²; launch velocity = 2 × 4 ÷ 0.5 = 16 tiles/s." },
    { q: "Falling with the same gravity gives 1 second of airtime (0.5 up, 0.5 down). Can the 7-tile gap be cleared?", o: ["Yes, distance is about 9 tiles", "Yes, distance is exactly 7 tiles", "No, distance is about 6 tiles", "No, distance is only 4 tiles"], e: "6 tiles/s × 1 s = 6 tiles on flat ground, 1 tile short. This gap can never be cleared; always check levels against the distance sheet." },
    { q: "What does the lack of coyote time feel like?", o: ["Jumps get “eaten” near the ledge edge", "The character floats too long at the apex", "The camera shakes hard when players jump", "Players run much faster along the ground"], e: "Players press when they see themselves at the edge, but the character left the ground a few frames ago and the game refuses. Adding 4–9 frames of coyote time fixes it." },
    { q: "How should the jump be changed to feel firm and flexible?", o: ["Double the jump height from before", "Fall faster, hold to jump higher", "Remove air control to feel realistic", "Lower run speed to judge landings"], e: "Falling gravity 1.5–3 times stronger makes the jump firm; releasing early cuts upward velocity so one button gives both short and high jumps." },
    { q: "How should the camera be fixed?", o: ["Zoom in even closer to the character", "Fix the camera at the level's centre", "Follow every jump but even faster", "Look ahead, change height on landing"], e: "The camera looks in the running direction to show the landing, and only changes height when the character lands so the view doesn't bob with every jump." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g10 = {
  play: ["Celeste (short rooms, instant respawn, Assist Mode)", "Super Meat Boy (precision platformer, replays all your deaths at once)", "Super Mario Bros. Wonder (classic 2D, one idea per level)", "Super Mario Odyssey (3D collect-a-thon, many goals in a small world)", "Braid (puzzle-platformer with a rewind rule)", "Inside (cinematic platformer)", "Jump King (punishing climb, a fall costs progress)"],
  read: ["Game Feel – Steve Swink (the feeling of control)", "Math for Game Programmers: Building a Better Jump – Kyle Pittman, GDC 2016 (computing the jump from height and time)", "Level Up! – Scott Rogers (level and camera design)", "Game Maker's Toolkit channel – Mark Brown (many videos analysing platformer levels)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g10 = Object.assign(GD_EN.sourceInfo.g10 || {}, { note: "Jump numbers, distances, room counts and times in the example are illustrative numbers (recalculated), not taken from any specific game. The 4–9 frame coyote range and the 1.5–3 times fall multiplier are common ranges, not fixed standards." });
