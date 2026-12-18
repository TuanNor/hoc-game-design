// English content: genre lesson g14 "Fighting games", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g14: {
    time: "50 min",
    title: "Fighting games",
    summary: "Two players, one screen, nowhere to put the blame. This lesson takes apart the fighting game niches, how to read frame data (advantage on hit and on block), neutral, mix-ups, combo scaling, input buffers, rollback netcode and how to open the door for newcomers.",
    goals: [
      "Tell fighting game niches apart: 2D, 3D, anime, platform fighters, arena fighters",
      "Read and calculate frame advantage on block, and know which moves get punished",
      "Design the rock-paper-scissors of mix-ups and a combo scaling table",
      "Explain rollback netcode and how to simplify controls for newcomers"
    ],
    body: `
<h3>Niche map</h3>
<table><tr><th>Niche</th><th>What differs in the core rules</th><th>Examples</th></tr>
<tr><td>Traditional 2D fighter</td><td>Fight on a single plane, health bars, special moves by motion inputs (a half circle then a button)</td><td>Street Fighter 6, The King of Fighters XV</td></tr>
<tr><td>3D fighter</td><td>Adds sidestepping; one button per limb (left arm, right arm, legs)</td><td>Tekken 8, Virtua Fighter 5</td></tr>
<tr><td>Anime fighter (airdasher)</td><td>Air dashes, long combos, very fast pace, often teams of 3 with assists</td><td>Guilty Gear Strive, Dragon Ball FighterZ</td></tr>
<tr><td>Tag fighter</td><td>Swap characters mid-fight, combos chain across several characters</td><td>Marvel vs. Capcom 3</td></tr>
<tr><td>Platform fighter</td><td>No health bar: damage is a percentage, the higher it is the farther you fly; win by knocking the opponent off the stage</td><td>Super Smash Bros. Ultimate, Brawlhalla</td></tr>
<tr><td>Arena fighter</td><td>Free movement in 3D space, camera behind the back, often based on comics or animated shows</td><td>Naruto Shippuden: Ultimate Ninja Storm 4, Dragon Ball: Sparking! Zero</td></tr>
<tr><td>One-hit kill</td><td>One strike loses the round; the whole match is reads and spacing</td><td>Nidhogg, Samurai Gunn</td></tr></table>

<h3>The core loop</h3>
<p>Inside a match: <b>neutral</b> (both sides fight for spacing, nobody has the advantage yet) → one side lands the first hit → <b>combo</b> (a chain of hits the opponent can't escape) → <b>pressure</b> (the opponent is knocked down and you get to run a mix-up) → back to neutral. Outside a match: lose → review → go into training mode → try again. The genre lives on the outer loop.</p>

<h3>Rule 1: frame data is the shared language</h3>
<p>Every move has <b>startup</b>, <b>active</b> and <b>recovery</b> frames, counted at 60 frames per second. When a move connects, the opponent is stuck for some frames: <b>hitstun</b> on hit, <b>blockstun</b> on block. If the move connects on its first active frame:</p>
<p><b>Advantage = frames the opponent is stuck − (remaining active frames + recovery frames)</b>. Positive (plus) means you act first; negative (minus) means the opponent acts first.</p>
<table><tr><th>Move (illustrative)</th><th>Startup</th><th>Active</th><th>Recovery</th><th>Blockstun</th><th>On block</th></tr>
<tr><td>Light punch</td><td>4</td><td>2</td><td>7</td><td>10</td><td>10 − (1 + 7) = +2</td></tr>
<tr><td>Medium kick</td><td>8</td><td>3</td><td>14</td><td>14</td><td>14 − (2 + 14) = −2</td></tr>
<tr><td>Heavy kick</td><td>12</td><td>4</td><td>22</td><td>17</td><td>17 − (3 + 22) = −8</td></tr></table>
<p>The punish rule: if a move is −N, an opponent with a move of N startup frames or fewer punishes it for sure. The −8 heavy kick gets punished by the light punch (4 frames). A −2 move is safe because no move has 2 frames of startup. Designers use this table to decide which moves are risky and which are safe, instead of tuning by feel.</p>

<h3>Rule 2: neutral and mix-ups</h3>
<ul>
<li><b>Neutral:</b> each character needs a long poke to probe, an anti-air, and a way to punish whiffed moves (whiff punish). Walking back and forth at the edge of each other's range is called “footsies”.</li>
<li><b>Mix-ups:</b> lows must be blocked crouching, overheads must be blocked standing, and throws beat both kinds of blocking. The three form a rock-paper-scissors: a strike beats a throw if it comes out first, a throw beats blocking, blocking beats a strike.</li>
<li><b>Mix-ups should be readable:</b> an overhead with 20 or more startup frames can be reacted to by strong players; faster than that, they must guess. Both are valid, as long as it is intentional.</li>
</ul>

<h3>Rule 3: combos have a ceiling</h3>
<p><b>Combo scaling</b>: each later hit in a chain deals less damage, for example 100%, 100%, 80%, 70%, 60%, 50%, then it stays at a floor. The reason: one hit shouldn't turn into losing half your health bar, so neutral always matters. Combos are also usually limited by hitstun that shrinks over time, so no combo can go on forever.</p>

<h3>Rule 4: controls that let you breathe</h3>
<ul>
<li><b>Input buffer</b>: the game remembers a button press for a few frames (often 3–8) and performs it as soon as possible. Without one, linking moves requires hitting exactly 1 frame (0.017 seconds).</li>
<li><b>Priority on simultaneous presses:</b> a clear rule for when two buttons are pressed on the same frame.</li>
<li><b>Simplified controls for newcomers:</b> Street Fighter 6 has a Modern control type: one button for special moves, in exchange for specials done with that shortcut dealing less damage than with Classic inputs. Granblue Fantasy Versus also has a shortcut skill button. The craft rule: make the inputs easier, not the decisions.</li>
</ul>

<h3>Rule 5: rollback netcode</h3>
<p><b>Delay-based netcode</b> waits for the opponent's input to arrive before running the frame, so a slow connection makes the whole game slow and stuttery. <b>Rollback netcode:</b> the game predicts that the opponent keeps holding the same input as the last frame and runs on immediately; when the real input arrives and differs, the game rolls back to that frame, re-simulates, then shows the correct result. Your own controls always feel responsive; only occasionally does the opponent “jump”. The technique was popularised by Tony Cannon's GGPO library; today the community treats rollback as practically mandatory for online fighting games.</p>

<h3>Teardown: Street Fighter 6 (2023)</h3>
<p>Capcom folded several systems into one 6-bar <b>Drive Gauge</b>: a special parry (Drive Parry), an armoured strike (Drive Impact), a forward dash (Drive Rush), and powered-up special moves. Spend the whole gauge and you fall into an exhausted state (Burnout) where you are easy to pressure. One shared resource forces players to choose: spend it on offence or defence. At the same time, the Modern control type opens the door for newcomers without erasing depth. <b>Craft lesson:</b> one resource with many uses creates more decisions than five separate resources.</p>

<div class="deep">
<h3>Why players love it: the psychology</h3>
<p><b>Nowhere to put the blame.</b> In a 1v1 match there is no weak teammate and no lucky loot drop. According to attribution theory (Weiner, 1985), people keep trying when they believe the cause of failure lies in themselves and can be fixed. Public frame data lets the loser know exactly where they went wrong.</p>
<p><b>Seeing yourself improve.</b> The strongest source of the belief “I can do this” is overcoming something hard yourself (Bandura, 1977). Landing a combo for the first time in training mode is exactly such a moment.</p>
<p><b>Comparing with others.</b> People judge themselves by comparing with others similar to them (Festinger, 1954). Elo-style ranking matches you with equals, with a win rate around 50%, right in the matched-challenge zone of flow (Csikszentmihalyi, 1990).</p>
<p><b>Reading a human.</b> Unlike fighting the computer, a human opponent has habits. Reading those habits correctly feels like winning with your head, not just your hands. Self-determination theory (Ryan, Rigby &amp; Przybylski, 2006) treats this feeling of competence as a core need.</p>
<h3>Trade-offs</h3>
<ul><li><b>Depth and barriers:</b> hard motion inputs create a sense of mastery but push newcomers away. Simplified controls should cost a little power, not depth.</li><li><b>Long combos and interaction:</b> long combos are fun for the attacker and boring for the one being hit.</li></ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process for building one character</h3>
<ol>
<li>Lock the game plan in one sentence: zoning, rushdown, counter-hitting…</li>
<li>Build a frame data table for every move: startup, active, recovery, hitstun, blockstun, advantage, damage.</li>
<li>Check: there is a poke, an anti-air and a whiff punish; at least one move is safe on block.</li>
<li>Write the main combo table and calculate scaled damage.</li>
<li>Play against the other characters and record a matchup chart (win rate for each pairing).</li>
</ol>
<h3>Worked example: the character “Pole Lady” in the hypothetical game “Market Day Duel”</h3>
<p>A 2D fighter with 1,000 health. Pole Lady fights with a long carrying pole and plays a zoning style. Main combo: light punch 40 → medium kick 70 → pole sweep special 120 → super 300, scaling 100%, 100%, 80%, 70%.</p>
<table><tr><th>Move</th><th>Base damage</th><th>Scaling</th><th>Actual</th></tr>
<tr><td>Light punch</td><td>40</td><td>100%</td><td>40</td></tr>
<tr><td>Medium kick</td><td>70</td><td>100%</td><td>70</td></tr>
<tr><td>Pole sweep</td><td>120</td><td>80%</td><td>96</td></tr>
<tr><td>Super</td><td>300</td><td>70%</td><td>210</td></tr></table>
<p>Total 416, or 41.6% of health. The target is that the strongest combo stays under about 40%, so the super is lowered to 280: 280 × 0.7 = 196, total 402, acceptable. Pole sweep: startup 14, active 3, recovery 20, blockstun 15, on block 15 − (2 + 20) = −7, punishable by light punch; in exchange it has the longest range in the kit, so it stays as an intentional risk.</p>
<h3>Common mistakes</h3>
<ul><li>Tuning moves by feel, with no frame data table.</li><li>Mix-ups with no way to block or guess: you lose without learning anything.</li><li>Combos with no ceiling: one hit and the round is over.</li><li>No input buffer: newcomers can't link a single move.</li><li>Delay-based netcode for an online game.</li></ul>
<h3>Checklist</h3>
<ul><li>The frame data table has every column, including advantage on block</li><li>Every character has a poke, an anti-air and a whiff punish</li><li>Mix-ups have a clear rock-paper-scissors</li><li>The strongest combo has a damage ceiling</li><li>There is an input buffer and a training mode that shows frame data</li><li>Rollback netcode for online play</li></ul>
</div>`,
    takeaways: [
      "Frame data is the shared language: advantage = blockstun minus what remains of the move",
      "Neutral, mix-ups and the strike – throw – block triangle are the backbone",
      "Combos need a damage ceiling; controls need an input buffer",
      "Make inputs easier, not decisions; rollback is the standard for online play"
    ],
    exercise: "Design a fighting game character: a one-sentence game plan, a frame data table for 5 moves (startup, active, recovery, blockstun, advantage), one main combo with damage scaling, and one mix-up with how to block or guess it.",
    quiz: [
      { q: "A move has 3 active frames, 18 recovery frames and 16 frames of blockstun, connecting on its first active frame. What is it on block?", o: ["+1 frame", "−4 frames", "−2 frames", "−5 frames"], e: "16 − (2 + 18) = −4. An opponent with a move of 4 startup frames or fewer can punish it." },
      { q: "In the basic mix-up rock-paper-scissors, what does a throw beat?", o: ["A throw beats a strike that comes out first", "A throw beats a player who is jumping up", "A throw beats a player who is only blocking", "A throw beats a player backing far away"], e: "A strike beats a throw if it comes out first, a throw beats blocking, blocking beats a strike." },
      { q: "Which rule sets platform fighters like Super Smash Bros. apart from traditional 2D fighters?", o: ["You win by knocking the opponent off stage", "Every limb of the character has its own button", "Special moves only come out from motion inputs", "Each match has three characters taking turns"], e: "There is no health bar: the higher the damage percentage, the farther you fly, and you win by knocking the opponent off the stage." },
      { q: "What does rollback netcode do when the opponent's input arrives late and differs from the prediction?", o: ["Pause the whole match until the input arrives", "Ignore that input and simply carry on", "Slow the game down for both players", "Roll back to that frame and re-simulate"], e: "Rollback predicts and runs right away; when wrong, it goes back to the frame with the real input and recalculates. Your own controls always feel responsive." },
      { q: "Combo 40 → 70 → 120 → 300, scaling 100%, 100%, 80%, 70%. Total damage?", o: ["530", "416", "402", "371"], e: "40 + 70 + 120 × 0.8 + 300 × 0.7 = 40 + 70 + 96 + 210 = 416." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g14 = {
  ex: { title: "The character “Pole Lady” on one page", html: `
<p><b>Game plan:</b> keep opponents out with a long pole, punish anyone who rushes in. Health 1,000.</p>
<ul><li>Light punch: 4 / 2 / 7, blockstun 10, +2</li>
<li>Medium kick: 8 / 3 / 14, blockstun 14, −2</li>
<li>Pole sweep (longest poke): 14 / 3 / 20, blockstun 15, −7 (intentional risk)</li>
<li>Rising pole (anti-air): 6 / 5 / 18, upper body invincible from frame 3</li>
<li>Mix-up: overhead pole strike at 22 frames (block standing) or low sweep at 10 frames (block crouching)</li></ul>
<p><b>Main combo:</b> 40 + 70 + 96 + 196 = 402 (40.2% of health).</p>` },
  steps: [
    "Write the game plan in one sentence",
    "Build a frame data table for 5 moves and calculate advantage on block",
    "Mark the poke, anti-air, whiff punish and safe move",
    "Write one mix-up and how to block or guess it",
    "Calculate one combo with damage scaling and compare it to the ceiling you set"
  ],
  fields: [
    ["The character's game plan", "For example: keep out with long moves, punish anyone rushing in", 2],
    ["Frame data table for 5 moves (startup / active / recovery, blockstun, advantage)", "For example: light punch 4 / 2 / 7, blockstun 10, +2", 6],
    ["Mix-up and its rock-paper-scissors", "Which move is blocked standing, which crouching, how many startup frames", 3],
    ["Main combo and damage after scaling", "For example: 40 + 70 + 96 + 196 = 402", 3]
  ],
  check: [
    "Every move has its advantage on block calculated",
    "There is a poke, an anti-air and a whiff punish",
    "At least one move is safe on block",
    "The mix-up can be blocked or guessed",
    "The strongest combo stays under the ceiling you set"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g14 = {
  ctx: "A draft online 2D fighting game: health 1,000. The main character's strongest move has 6 startup, 4 active, 10 recovery frames and 20 frames of blockstun. The main combo deals 650 damage with no scaling. An overhead has 8 startup frames and no warning pose. The game has no input buffer. The netcode is delay-based. The team wants to add a one-button control type for newcomers with the same damage as the normal type.",
  qs: [
    { q: "What is the strongest move's advantage on block?", o: ["+7 frames", "+10 frames", "−3 frames", "+4 frames"], e: "20 − (3 + 10) = +7. A strong, fast move that still lets you act first on block: too strong, no risk." },
    { q: "What is wrong with a 650-damage combo on 1,000 health?", o: ["Too weak, so rounds drag on forever", "One hit nearly ends the round", "About right for a main combo", "It only affects newcomers"], e: "65% of health from one hit makes neutral meaningless. Add scaling and set a ceiling around 40%." },
    { q: "What about an 8-frame overhead with no warning?", o: ["Strong players can still react with practice", "Nobody can react, it's pure guessing", "It is too slow to be useful", "It is balanced against the low"], e: "8 frames ≈ 0.13 seconds, faster than visual reaction. Raise the startup to about 20 frames, or keep it fast but weak and with a tell." },
    { q: "What does the missing input buffer cause?", o: ["Links require frame-perfect presses", "The game runs faster on weak machines", "Strong players are put at a disadvantage", "Online play becomes more stable"], e: "A buffer of a few frames lets slightly early presses still come out; without it, combos demand 1-frame precision (0.017 seconds)." },
    { q: "What should delay-based netcode be replaced with for online play?", o: ["Keep delay-based with a fixed extra lag", "Switch to rollback netcode", "Only allow local play on one machine", "Lower the frame rate to 30"], e: "Rollback keeps your own controls responsive, with the opponent only occasionally jumping slightly; the community treats it as practically mandatory." },
    { q: "How should one-button controls for newcomers be balanced?", o: ["Keep the same damage as the normal type", "Remove the normal control type entirely", "Pay for it with slightly lower damage", "Only allow it in training mode"], e: "Make inputs easier but charge a small price in power, like Street Fighter 6's Modern controls; don't make the decisions easier." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g14 = {
  play: ["Street Fighter 6 (Drive Gauge, Modern controls, training mode with frame data)", "Tekken 8 (3D fighter, sidestepping)", "Guilty Gear Strive (anime fighter, rollback netcode)", "Super Smash Bros. Ultimate (platform fighter, percentage and knockback)", "Dragon Ball FighterZ (teams of 3, assists)", "Nidhogg (one-hit kills, reads and spacing)"],
  read: ["Playing to Win – David Sirlin (competitive mindset, reading opponents)", "Fighting Game Glossary – Infil (fighting game terms with animated examples)", "GGPO – Tony Cannon (the rollback library, with an explanation of how it works)", "Game Feel – Steve Swink (control feel)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g14 = Object.assign(GD_EN.sourceInfo.g14 || {}, { note: "The frame data tables, scaling values and the “Pole Lady” character are illustrative numbers (recalculated), not taken from any specific game. An input buffer of 3–8 frames is a common range; every game differs." });
