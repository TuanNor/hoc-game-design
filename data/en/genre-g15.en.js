// English content: genre lesson g15 "Hack and slash, beat 'em up, character action", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g15: {
    time: "50 min",
    title: "Melee action: hack and slash, beat 'em up, character action",
    summary: "The question isn't “can you survive” but “how stylishly can you fight”. This lesson takes apart the melee action niches, combo trees, juggling enemies in the air, crowd control, enemy attack tokens, cancel windows, hitstop, style ranking, and why it differs from soulslikes.",
    goals: [
      "Tell beat 'em ups, musou, character action, freeflow and soulslikes apart",
      "Draw a combo tree with cancel windows and hitstop frame counts",
      "Design attack-token rules for crowds of enemies",
      "Build a style scoring formula that rewards switching moves"
    ],
    body: `
<h3>Niche map</h3>
<table><tr><th>Niche</th><th>What differs in the core rules</th><th>Examples</th></tr>
<tr><td>Side-scrolling beat 'em up</td><td>Walk along a strip of road, fight crowds wave by wave, 2–4 player co-op</td><td>Streets of Rage 4, Teenage Mutant Ninja Turtles: Shredder's Revenge</td></tr>
<tr><td>Musou (one against a thousand)</td><td>One hero sweeps hundreds of weak soldiers and captures bases on a large map</td><td>Dynasty Warriors, Hyrule Warriors</td></tr>
<tr><td>Character action</td><td>Deep combos, free cancelling, style ranking, replaying to fight more stylishly</td><td>Devil May Cry 5, Bayonetta, Ninja Gaiden</td></tr>
<tr><td>Freeflow combat</td><td>One attack button, one counter button; leap around a ring of enemies in rhythm</td><td>Batman: Arkham City, Marvel's Spider-Man</td></tr>
<tr><td>Action adventure</td><td>Heavier melee, mixed with puzzles and exploration, over-the-shoulder camera</td><td>God of War (2018)</td></tr>
<tr><td>Roguelite hack and slash</td><td>Simple combos, power comes from random rewards each run (see the Roguelike lesson)</td><td>Hades</td></tr></table>

<h3>How it differs from soulslikes</h3>
<p>The “Action RPG and soulslike” lesson (g7) is built on <b>commitment</b>: once pressed, a move can't be cancelled, and every attack is a promise. Melee action is the opposite: <b>generous cancelling</b>, players can correct themselves midway. Soulslikes treat a fight as a life-or-death duel; melee action treats enemies as <b>toys</b> to juggle. The soulslike measure is “did you win”, the melee action measure is “how stylishly did you fight”: winning is the floor, style is the goal.</p>

<h3>The core loop</h3>
<p>Enter a fight → gather enemies → combo, juggle, dodge → style score rises → wave ends → grade → unlock new moves → replay the level on a higher difficulty. The long loop is a <b>growing moveset</b> and the skill to express yourself.</p>

<h3>Rule 1: combo trees and cancel windows</h3>
<ul>
<li><b>Combo tree</b>: the same button with a different rhythm or direction branches into a different string. Bayonetta has pause combos: waiting a moment mid-string leads to a different branch. A good tree has few buttons but many branches.</li>
<li><b>Cancel window</b>: the span of frames during which a move's recovery can be cut off by a dodge, a jump or another move. A wide window feels liberating, a narrow window demands skill.</li>
<li><b>A rewarded perfect dodge:</b> in Bayonetta a well-timed dodge slows time (Witch Time), turning defence into an attacking opportunity.</li>
</ul>

<h3>Rule 2: juggling and crowd control</h3>
<ul>
<li><b>Juggling</b>: a launcher sends the enemy into the air, where you continue the combo. With each airborne hit gravity increases or hitstun shrinks, so combos can't go on forever.</li>
<li><b>Crowd control</b>: attacks that hit several enemies, push back, knock down. You need at least one circular sweep to escape being surrounded.</li>
<li><b>Hitstop</b>: when an attack lands, both the attacker and the target freeze for a few frames. Light attacks about 3–5 frames, heavy attacks 8–12 frames (common values, every game differs). This is the biggest source of the feeling that “hits have weight”, together with screen shake and sound.</li>
</ul>

<h3>Rule 3: enemies take turns, not all at once</h3>
<p>Ten enemies swinging at the same moment can't be blocked or read. The solution is <b>attack tokens</b>: the player has only a few tokens, an enemy that wants to attack must get one, and returns it after attacking. Example: 2 melee tokens and 1 ranged token; enemies without a token circle, roar and reposition so they still look numerous and dangerous. DOOM (2016) uses a similar limit on how many demons attack at once; Batman: Arkham uses a warning sign above enemies about to strike so players can counter in time. Token counts can rise with difficulty.</p>

<h3>Rule 4: style ranking</h3>
<p>The style meter rises when you land hits, rises more when you switch moves, drops when you repeat a move and drops sharply when you get hit. It teaches players to vary their moves without any explanation. At the end of a level, a grade combines time, style score and hits taken.</p>

<h3>Rule 5: camera, lock-on and reading the fight</h3>
<ul>
<li><b>Pull the camera back far enough</b> to see enemies behind you; an off-screen enemy about to attack needs a warning at the screen edge or its own sound.</li>
<li><b>Soft lock-on</b>: attacks automatically aim at the nearest enemy in the stick's direction, so players think about combos rather than angles.</li>
<li><b>Each enemy type teaches a move:</b> shielded enemies teach guard breaks, flying enemies teach launchers, big enemies teach dodging. Mixing them in one wave makes players switch moves naturally.</li>
</ul>

<h3>Teardown: Devil May Cry 5 (2019)</h3>
<p>The style meter climbs through 7 ranks from D (Dismal) to SSS (Smokin' Sexy Style!!). Reusing the same move over and over earns fewer points; getting hit drops your rank. Dante has 4 fighting styles that can be switched at any time mid-fight, each adding its own set of moves. The music even gains layers as your rank rises. <b>Craft lesson:</b> one clear meter with visual and audio feedback teaches “switch your moves” better than any tutorial screen.</p>

<div class="deep">
<h3>Why players love it: the psychology</h3>
<p><b>Self-expression.</b> According to self-determination theory (Ryan, Rigby &amp; Przybylski, 2006), players need a sense of autonomy and competence. A combo tree with many branches gives each player their own “signature”, unlike a game with only one way to win.</p>
<p><b>Instant feedback.</b> Hitstop, screen shake, sparks and slashing sounds are a reward after every button press. The talk “Juice It or Lose It” (Jonasson &amp; Purho, 2012) shows that the same game feels completely different once feedback is added.</p>
<p><b>Challenge that fits.</b> Flow (Csikszentmihalyi, 1990) needs challenge matched to skill; Jenova Chen (2006) suggests letting players choose their own difficulty. Melee action does this through the style score: for newcomers winning is enough, strong players set their own S-rank goal.</p>
<p><b>Visible improvement.</b> The end-of-level grade is a clear measure of skill; replaying and jumping from B to S is a mastery experience (Bandura, 1977).</p>
<h3>Trade-offs</h3>
<ul><li><b>Depth and newcomers:</b> a deep combo tree pushes newcomers away; many games have a mode that performs combos with one button.</li><li><b>Crowded and readable:</b> many enemies look spectacular but are hard to read; attack tokens keep both.</li></ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process</h3>
<ol>
<li>Lock the niche and the main measure (survival, time or style).</li>
<li>Draw the combo tree for one weapon; note each move's startup, cancel window and hitstop.</li>
<li>Build a sandbox: one character, three enemies; tune hitstop and shake until it feels satisfying.</li>
<li>Write the attack-token rules and enemy waiting behaviours.</li>
<li>Build the style scoring formula and rank thresholds.</li>
<li>Test with real people: count the most-used moves, the average grade, where players die surrounded.</li>
</ol>
<h3>Worked example: the hypothetical game “Fire Opera Troupe”</h3>
<p>Character action; the hero is an opera singer who fights with iron fans. Scoring rules (illustrative numbers): every hit adds its base points; a move identical to the one just before earns only 50%; getting hit loses 50% of your current points. Ranks: D 0, C 100, B 250, A 450, S 700.</p>
<table><tr><th>Move</th><th>Startup</th><th>Cancel window (frames)</th><th>Hitstop</th><th>Base points</th></tr>
<tr><td>Light fan</td><td>6</td><td>12–20</td><td>4</td><td>40</td></tr>
<tr><td>Fan launcher</td><td>14</td><td>22–30</td><td>8</td><td>80</td></tr>
<tr><td>Aerial fan dance</td><td>8</td><td>14–22</td><td>5</td><td>60</td></tr>
<tr><td>Ground slam (finisher)</td><td>18</td><td>no cancel</td><td>12</td><td>150</td></tr></table>
<p><b>Varied string:</b> light, launcher, aerial, aerial, slam = 40 + 80 + 60 + 30 + 150 = 360, rank B. <b>Repeated string:</b> 7 light fans = 40 + 6 × 20 = 160, rank C. Players see for themselves that switching pays. If the varied string gets hit midway at 180 points, 90 remain and the rank drops to D.</p>
<p><b>Attack tokens:</b> 2 melee and 1 ranged on normal difficulty; 3 and 2 on hard. Enemies waiting for a token circle at a distance of 4–6 m.</p>
<h3>Common mistakes</h3>
<ul><li>No hitstop: hits feel like slashing at air.</li><li>Every enemy rushes in at once: surrounded deaths that can't be read.</li><li>The style score doesn't punish repetition: everyone mashes one button.</li><li>A combo tree with many buttons but few usable branches.</li><li>Forgetting a move to escape being surrounded.</li></ul>
<h3>Checklist</h3>
<ul><li>Every move has hitstop and a cancel window written down</li><li>There is a launcher and a juggle limit</li><li>There is at least one circular sweep</li><li>There are attack-token rules and waiting behaviours</li><li>The style score rewards variety and punishes repetition and getting hit</li></ul>
</div>`,
    takeaways: [
      "Melee action asks “how stylishly”: generous cancels, enemies as toys, unlike commitment-based soulslikes",
      "Combo trees with few buttons and many branches; cancel windows and hitstop decide how it feels",
      "Attack tokens keep crowds both large and readable",
      "Style scoring teaches variety: reward switching, punish repetition and getting hit"
    ],
    exercise: "Design the moveset for one weapon in a melee action game: a combo tree of 4–6 moves (startup, cancel window, hitstop, base points), the enemies' attack-token rules, and a style scoring formula with rank thresholds.",
    quiz: [
      { q: "What is the core difference between melee action and soulslikes?", o: ["Melee action has no boss at the end of a level", "Melee action cancels freely, soulslikes commit", "Soulslikes always have more enemies on screen", "Soulslikes never have any attacks in the air"], e: "Soulslikes: pressing is committing, no cancelling. Melee action allows generous cancels so players can perform freely." },
      { q: "What problem do attack tokens solve?", o: ["Too many enemies rushing in at once", "Players running out of stamina too early", "Air combos that go on forever", "The camera losing track of the hero"], e: "Only enemies holding a token may attack; the rest circle and wait. The fight stays crowded but readable." },
      { q: "What is hitstop?", o: ["The screen slowly fading when the hero dies", "Enemies standing still waiting their turn", "The game pausing to show the score", "Both sides freezing a few frames on hit"], e: "When an attack lands, both sides freeze for a few frames (more for heavy attacks). It is the main source of the feeling that hits have weight." },
      { q: "A move is worth 40 base points, repeats earn only 50%. How many points for using it 5 times in a row?", o: ["200 points", "120 points", "100 points", "80 points"], e: "40 for the first, 20 for each of the next four: 40 + 4 × 20 = 120." },
      { q: "Why do air juggles need gravity that increases over time?", o: ["So enemies fall quickly and look good", "So players have to use a finisher", "So combos can't go on forever", "So hitstop frames are reduced"], e: "With each airborne hit the enemy falls faster or stays stunned for less time, so combos have a natural end." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g15 = {
  ex: { title: "The iron fans of “Fire Opera Troupe” on one page", html: `
<p><b>Main measure:</b> style. Ranks D 0, C 100, B 250, A 450, S 700. Repeating the previous move earns 50%; getting hit loses 50% of current points.</p>
<ul><li>Light fan: startup 6, cancel 12–20, hitstop 4, 40 points</li>
<li>Fan launcher: startup 14, cancel 22–30, hitstop 8, 80 points</li>
<li>Aerial fan dance: startup 8, cancel 14–22, hitstop 5, 60 points</li>
<li>Ground slam: startup 18, no cancel, hitstop 12, 150 points</li></ul>
<p><b>Sample string:</b> light, launcher, aerial, aerial, slam = 360 (rank B). <b>Attack tokens:</b> 2 melee + 1 ranged; waiting enemies circle at 4–6 m.</p>` },
  steps: [
    "Choose the niche and the main measure",
    "Draw a combo tree of 4–6 moves: startup, cancel window, hitstop, base points",
    "Write the attack-token rules and enemy waiting behaviours",
    "Write the style scoring formula and rank thresholds",
    "Calculate two strings, one varied and one repeated; check that variety clearly pays"
  ],
  fields: [
    ["Niche and main measure", "For example: character action, graded on style", 2],
    ["Combo tree (move · startup · cancel window · hitstop · points)", "For example: light fan · 6 · 12–20 · 4 · 40", 6],
    ["Attack-token rules", "For example: 2 melee + 1 ranged; waiting enemies circle at 4–6 m", 3],
    ["Style scoring formula and the two-string calculation", "For example: varied 360 (B), repeated 160 (C)", 3]
  ],
  check: [
    "Every move has hitstop and a cancel window",
    "There is a launcher and a juggle limit",
    "There is a move to escape being surrounded",
    "There are attack-token rules",
    "The varied string scores clearly higher than the repeated one"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g15 = {
  ctx: "A draft melee action game: no move can be cancelled and there is no hitstop. Each wave has 8 enemies, all attacking at the same time. The style score adds 50 for every hit regardless of the move, and nothing is taken away when you get hit. Air combos have no limit. The team says the game is “like a soulslike but faster”.",
  qs: [
    { q: "“No move can be cancelled” makes the game closer to which genre?", o: ["Close to a side-scrolling beat 'em up", "Close to musou, one against a thousand", "Close to a commitment-based soulslike", "Close to freeflow combat with rhythm counters"], e: "No cancelling is the soulslike commitment rule. To be melee action it needs generous cancel windows." },
    { q: "Without hitstop, how do hits feel?", o: ["Like slashing at thin air", "Much too slow and too heavy", "Harder but still fair", "Enemies become much easier to read"], e: "A few frames of freeze on hit are the main source of weight; without them, a hit feels like a miss." },
    { q: "How should 8 enemies attacking at once be fixed?", o: ["Cut each wave down to 2 enemies to make it easier", "Double the player's health", "Make enemies attack half as fast", "Add attack tokens, waiting enemies circle"], e: "Attack tokens keep waves large yet readable: only the 2–3 enemies holding a token may attack." },
    { q: "50 points per hit, nothing deducted: what does using the same move 10 times score, and what's the problem?", o: ["250, the player is punished too harshly", "500, mashing one button equals variety", "50, the meter barely moves", "1,000, the score rises too fast"], e: "10 × 50 = 500, exactly the same as a varied string. The meter teaches nothing; it needs reduced points for repeats and a penalty for getting hit." },
    { q: "What do unlimited air combos cause?", o: ["Players keep enemies in the sky forever", "Enemies fall too fast to link anything", "The camera always holds the best possible angle", "Newcomers never use launchers"], e: "Without rising gravity or shrinking hitstun, one simple loop keeps enemies up forever and breaks the challenge." },
    { q: "How should you answer “like a soulslike but faster”?", o: ["Agree, just speed up the attacks", "Pick one: commitment or performance", "Remove regular enemies to go faster", "Adding rest points is enough to differ"], e: "The two genres have different measures (survival and style). Pick one as the root and make every rule serve it." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g15 = {
  play: ["Devil May Cry 5 (7-rank style meter, switching fighting styles)", "Bayonetta (pause combos, perfect dodges that slow time)", "Streets of Rage 4 (side-scrolling beat 'em up, co-op)", "Batman: Arkham City (freeflow, counter warnings)", "Dynasty Warriors (musou, one against a thousand)", "DOOM (2016) (limiting how many demons attack at once)"],
  read: ["Game Feel – Steve Swink (control feel, feedback)", "Juice It or Lose It – Martin Jonasson and Petri Purho (feedback that makes games satisfying)", "The Art of Screenshake – Jan Willem Nijman (screen shake, hitstop)", "Masahiro Sakurai on Creating Games channel (many videos on hitstop and the feel of attacks)"]
};

GD_EN.sourceCatalog = GD_EN.sourceCatalog || {};
Object.assign(GD_EN.sourceCatalog, {
  sakuraiYT: { t: "YouTube channel Masahiro Sakurai on Creating Games" }
});
GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g15 = Object.assign(GD_EN.sourceInfo.g15 || {}, { note: "Frame counts, style points, rank thresholds and token counts are illustrative numbers (recalculated). Hitstop of 3–5 and 8–12 frames is a common range; every game differs." });
