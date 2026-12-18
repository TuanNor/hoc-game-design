// English content: genre lesson g21 "Racing and sports", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g21: {
    time: "50 min",
    title: "Racing and sports",
    summary: "From true-to-life simulators to kart racers throwing banana peels, from licensed football to football played with cars. This lesson takes apart handling at a conceptual level, track design, AI and difficulty (including “rubber-banding” and catch-up items), the sports niches, and what you need to know about licensing.",
    goals: [
      "Place a racing or sports game on the sim – arcade scale and explain the choice",
      "Design the rhythm of a lap and calculate corner sign distance from speed",
      "Balance catch-up AI (rubber-banding, position-based items) so skilled players still feel it is fair",
      "Recognise when a licence is needed and how to make a game without one"
    ],
    body: `
<h3>Niche map</h3>
<table><tr><th>Niche</th><th>What is fundamentally different</th><th>Reference games</th></tr>
<tr><td>Sim racing</td><td>Near-real physics: tyres, weight transfer, braking points; you win by driving the right racing line</td><td>Gran Turismo, Assetto Corsa, iRacing</td></tr>
<tr><td>Arcade racing</td><td>Easy grip, rewarded drifting, boost, crashes are part of the fun</td><td>Burnout, Need for Speed</td></tr>
<tr><td>Open-world racing</td><td>Drive between events you pick; the car collection is the long loop</td><td>Forza Horizon</td></tr>
<tr><td>Kart racing</td><td>Attack and catch-up items; the whole room can play together</td><td>Mario Kart, Crash Team Racing</td></tr>
<tr><td>Time attack</td><td>Race the clock and other people's “ghosts”; tracks built by players</td><td>Trackmania</td></tr>
<tr><td>Sports sim</td><td>Real rules, real (licensed) teams, control the whole team</td><td>EA Sports FC, NBA 2K</td></tr>
<tr><td>Arcade sports</td><td>Simplified rules, exaggeration, short matches</td><td>Rocket League, Mario Tennis</td></tr>
<tr><td>Sports management</td><td>No control of players; pick line-ups, tactics, transfers</td><td>Football Manager</td></tr>
<tr><td>Extreme sports</td><td>Chain moves into score combos; the bigger the risk, the higher the score</td><td>Tony Hawk's Pro Skater</td></tr></table>

<h3>The core loop</h3>
<p>The <b>short loop</b> (a few seconds) is one corner: brake → turn in → hug the inside point (apex) → accelerate out. The <b>middle loop</b> is a race or a match. The <b>long loop</b> is the career: money, new cars, upgrades, seasons. In sports, the short loop is one play: win position → pass → shoot.</p>

<h3>Rule 1: choose your place on the sim – arcade scale</h3>
<p>The handling model decides how the whole game feels. At a conceptual level, answer three questions: how much does the car <b>grip</b> before it slides; is sliding <b>punished</b> (lost speed) or <b>rewarded</b> (charging boost); and how much <b>assistance</b> do players get (anti-lock brakes, traction control, a racing line guide). Sims treat sliding as a mistake; arcade games turn it into the main skill. Games in the middle use toggleable assists so one model serves both groups.</p>

<h3>Rule 2: a track is a chain of questions about braking points</h3>
<ul>
<li><b>Rhythm:</b> mix fast and slow corners, long straights and chains of corners. A long straight before a tight corner is a natural <b>overtaking spot</b>.</li>
<li><b>Readable in advance:</b> corner signs must appear early enough. To give players 2.5 seconds to prepare at 200 km/h (≈ 55.6 m/second), the sign sits about 139 m before the braking point.</li>
<li><b>Lap length:</b> arcade laps are often 1–1.5 minutes, 3 laps per race: long enough to learn the track, short enough not to bore.</li>
<li><b>Sense of speed</b> comes from nearby objects rushing past (fences, lamp posts), a widening field of view, wind noise and camera shake; an empty track makes 300 km/h look like 80.</li>
</ul>

<h3>Rule 3: AI and difficulty, including “rubber-banding”</h3>
<p>Racing AI usually follows an <b>ideal line</b> plus some error; difficulty is how small or large the error is. <b>Rubber-banding</b> adjusts AI speed according to its distance from the player so the pack stays close. Done crudely, skilled players feel robbed: a perfect run still gets caught by impossible speed. Craft rules:</p>
<ul>
<li>Prefer <b>slowing the leading AI</b> over letting trailing AI exceed the top speed the player can also reach.</li>
<li>Cap the adjustment (for example at most ±5%) and turn it off entirely in time attack or ranked modes.</li>
<li>Catch-up items must be <b>visible and counterable</b>: players know what hit them and have a way to defend.</li>
</ul>

<h3>Rule 4: sports are selective abstraction</h3>
<p>Nobody can control eleven players at once. Sports sims let players control <b>one person</b>, with AI handling the rest and aim assistance on passes. Arcade sports keep the core (get the ball in the goal) and drop or exaggerate the rest: Rocket League is football played with flying cars, in 5-minute matches. Sports management drops control entirely and keeps the decisions and the data. The design question: <b>which part of the sport is the fun, and which part is just friction?</b> Online modes need skill-based matchmaking (for example an Elo system).</p>

<h3>Rule 5: know about licensing</h3>
<p>Real names and likenesses of cars, teams, players, leagues and stadiums usually need separate licences, with time limits and conditions. A few things worth knowing:</p>
<ul>
<li>EA's FIFA series was renamed EA Sports FC from 2023 after the deal to use the FIFA name ended; the game kept its separate licences with leagues and clubs.</li>
<li>The Pro Evolution Soccer series used made-up team names for teams it had no licence for.</li>
<li>Licences expire: racing games with licensed cars or music can be pulled from stores when a licence runs out.</li>
<li>Small games should use fictional cars, teams and leagues and build their own identity; don't make a car that “looks almost like” a real model without asking someone who knows the law.</li>
</ul>

<div class="case"><b>Teardown: Mario Kart 8 (Nintendo, 2014; Deluxe edition 2017)</b><p>Items are handed out by position: the leader usually gets defensive items, the last-place racer gets strong speed items. The blue Spiny Shell flies straight at the leader, keeping the pack close; this game added the Super Horn item, which can destroy it, giving the leader a counter. Drifting through corners charges sparks, and releasing them gives a short boost: the game's main skill is drifting at the right moment. The Deluxe edition added smart steering that keeps newcomers from falling off the track. <b>Craft lesson:</b> catch-up must come with a counter, and help for newcomers should be toggleable.</p></div>

<div class="deep">
<h3>Why people love racing and sports: the psychology</h3>
<p><b>The right level of arousal.</b> Yerkes and Dodson (1908) showed that performance rises with arousal up to a point and then falls. Speed, engine noise and crowds push arousal up; a good track gives breathing room so players don't overload.</p>
<p><b>So close.</b> Medvec, Madey and Gilovich (1995) found that Olympic bronze medallists looked happier than silver medallists: the runner-up thinks “I almost got gold”. Losing by 0.2 seconds pulls people back to race again harder than losing by 20 seconds.</p>
<p><b>Comparing yourself with others.</b> Festinger (1954): we judge our ability by comparing ourselves with people close to us. Ghosts and friend leaderboards in time attack games use exactly this.</p>
<p><b>Basking in reflected glory.</b> Cialdini and colleagues (1976) named it: fans feel that when their team wins, they win. Games licensed with real teams sell that feeling.</p>
<p><b>Flow.</b> Racing is a classic flow activity (Csikszentmihalyi, 1990): clear goals and immediate feedback at every corner.</p>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process</h3>
<ol>
<li><b>Choose a place on the sim – arcade scale</b> and write the sliding rule: punish or reward.</li>
<li><b>Build a handling test ground:</b> a circle, an S-bend, a straight. Tune until driving is fun before drawing any real track.</li>
<li><b>Sketch the track</b> in lines: mark braking points, overtaking spots, item spots; time a lap.</li>
<li><b>Write the AI table:</b> error by difficulty, maximum rubber-band strength, which modes switch rubber-banding off.</li>
<li><b>Test with three groups:</b> newcomers, regular players, skilled players. Record the gap at the finish and the answer to “did it feel like cheating?”</li>
</ol>
<h3>Worked example: the hypothetical game “Flood Season Boat Race”</h3>
<p>Kart-style boat racing on a river in the flood season: 8 boats, 3 laps, about 75 seconds per lap. Top speed 90 km/h (25 m/second), so bend signs sit 62.5 m before the slowing point to give 2.5 seconds to prepare. Illustrative numbers:</p>
<table><tr><th>Position</th><th>Water hyacinth (drop blocker)</th><th>Bamboo shield</th><th>Small wave push</th><th>Big wave push</th><th>Homing snakehead fish</th></tr>
<tr><td>1–2</td><td>50%</td><td>40%</td><td>10%</td><td>0%</td><td>0%</td></tr>
<tr><td>3–5</td><td>25%</td><td>25%</td><td>30%</td><td>0%</td><td>20%</td></tr>
<tr><td>6–8</td><td>0%</td><td>0%</td><td>20%</td><td>40%</td><td>40%</td></tr></table>
<p><b>Rubber-banding:</b> for each second the player leads, the front AI boat of the chasing pack gets 1% more speed, up to 5%; AI boats ahead of the player are slowed the same way. With a 3-second lead, the chasing AI is 3% faster. A maximum of 5% of 25 m/second is 1.25 m/second; over a 75-second lap the AI can only close about 94 m, under 4 seconds, so a skilled player leading by more than 4 seconds keeps first place. Rubber-banding is fully off in time attack. <b>Counter:</b> the bamboo shield blocks the homing snakehead fish.</p>
<h3>Common mistakes</h3>
<ul>
<li>Uncapped rubber-banding: perfect runs still get caught, skilled players quit.</li>
<li>Corner signs placed too close for the speed.</li>
<li>Empty tracks where the sense of speed disappears.</li>
<li>Items that punish the leader with no way to defend.</li>
<li>Using names or shapes close to real cars or teams without a licence.</li>
</ul>
<h3>Checklist</h3>
<ul><li>The sliding rule and assists are written down</li><li>Every corner has a sign early enough for the speed</li><li>At least one overtaking spot per lap</li><li>Rubber-banding has a cap and an off mode</li><li>Every catch-up item has a counter</li><li>A list of real names needing a licence, or fictional replacements</li></ul>
</div>`,
    takeaways: [
      "Choose a place on the sim – arcade scale: grip, sliding punished or rewarded, level of assistance",
      "A track is a chain of questions about braking points; signs must be placed by speed",
      "Catch-up needs a cap, a counter, and to be off in serious competitive modes",
      "Sports are selective abstraction; real names need licences"
    ],
    exercise: "Design a small racing or sports game: its place on the sim – arcade scale and sliding rule, one lap (or one play) with rhythm, an item table or capped catch-up rule, and a list of things that need a licence or fictional names to replace them.",
    quiz: [
      { q: "At 200 km/h (≈ 55.6 m/second), to give 2.5 seconds to prepare, about how far before the braking point should the sign be?", o: ["About 22 metres", "About 80 metres", "About 500 metres", "About 139 metres"], e: "55.6 × 2.5 ≈ 139 metres." },
      { q: "What is the core difference between sim and arcade racing about sliding?", o: ["Sims treat it as error, arcade rewards it", "Sims ban sliding, arcade always slides", "Both reward sliding in exactly the same way", "Arcade treats it as error, sims reward it"], e: "Sims punish sliding with lost speed; arcade games often make sliding the main skill for charging boost." },
      { q: "Which rubber-banding approach least makes skilled players feel robbed?", o: ["Trailing AI may break every speed limit", "Capped, mainly slowing the leading AI", "Stronger rubber-banding in ranked mode", "Fully hide items that are aimed at you"], e: "Cap the adjustment, prefer slowing the AI in front, and switch it off in serious competitive modes." },
      { q: "Why are silver medallists often less happy than bronze medallists (Medvec et al., 1995)?", o: ["Because silver pays far less prize money", "Because bronze winners tend to be older", "Silver winners think “almost gold”", "Because bronze is always awarded last"], e: "Comparison with what almost happened: silver compares to gold, bronze to no medal. Narrow losses pull people back to try again." },
      { q: "A small studio wants to make a football game. What is the licence-safe approach?", o: ["Use real team names with one letter changed", "Use real logos but only change kit colours", "Use real player names since they are famous", "Create fictional teams with an identity"], e: "Real names, logos and likenesses need licences. Without one, build a fictional identity; don't make near-copies." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g21 = {
  ex: { title: "“Flood Season Boat Race” on one page", html: `
<p><b>Sim – arcade scale:</b> arcade. Drifting through bends charges a wave, releasing it gives a small wave push; toggleable steering assistance for newcomers.</p>
<p><b>Lap:</b> 75 seconds, 3 laps, 8 boats. Market pier (long straight, overtaking spot) → cotton tree bend (tight, sign 62.5 m ahead) → coconut canal (a chain of 3 gentle bends) → monkey bridge (item boxes) → finish.</p>
<p><b>Catch-up:</b> position-based items (table in the lesson); rubber-banding ±1% per second of gap, capped at 5%, off in time attack; the bamboo shield blocks the homing snakehead fish.</p>
<p><b>Licensing:</b> no real boat-racing event names; every boat team is a fictional village with its own flag colours.</p>` },
  steps: [
    "Choose a place on the sim – arcade scale and write the sliding rule and assists",
    "Sketch one lap (or one play): straights, corners, overtaking spots, time",
    "Calculate the sign distance for the tightest corner from the top speed",
    "Write the catch-up rule: an item table or capped rubber-banding, plus a counter",
    "List what needs a licence or fictional replacement names"
  ],
  fields: [
    ["Place on the sim – arcade scale, sliding rule and assists", "For example: arcade; drifting charges boost; toggleable steering assist", 3],
    ["Lap and sign calculation", "For example: 75 s per lap; 25 m/s × 2.5 s = 62.5 m", 4],
    ["Catch-up rule and counter", "Position-based item table; rubber-banding capped at 5%; a shield against leader-seeking items", 4],
    ["Licensing", "What needs a licence, what becomes fictional", 2]
  ],
  check: [
    "The sliding rule states punish or reward",
    "Signs are placed early enough for the top speed",
    "Catch-up is capped and has a counter",
    "No real names or logos without a licence"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g21 = {
  ctx: "A draft arcade racing game: cars reach 180 km/h (50 m/second), and the sign for a tight corner sits 40 m before the braking point. Trailing AI gets unlimited speed boosts so it always stays right behind the player, even in ranked mode. A lightning item slows everyone except the user, with no way to block it. The track runs through a completely empty desert. The cars carry the name of a real car maker because the team thinks those cars look nice.",
  qs: [
    { q: "At 50 m/second, how much time does a sign 40 m ahead give the player?", o: ["About 0.8 seconds", "About 2.5 seconds", "About 1.25 seconds", "About 4 seconds"], e: "40 ÷ 50 = 0.8 seconds, too short to read and brake. For 2.5 seconds the sign must sit 125 m ahead." },
    { q: "How far out should the sign move for 2.5 seconds of preparation?", o: ["About 80 metres", "About 250 metres", "About 100 metres", "About 125 metres"], e: "50 m/second × 2.5 seconds = 125 m before the braking point." },
    { q: "Who does uncapped rubber-banding hurt most?", o: ["Newcomers playing for the first time", "Skilled players running perfect laps", "Players who only enjoy the scenery", "Players racing friends at home"], e: "A perfect run still gets caught by impossible speed: skilled players feel robbed. Add a cap and switch it off in ranked mode." },
    { q: "How should the unblockable lightning item be fixed?", o: ["Make the slowdown last twice as long", "Let lightning appear at every position", "Add a warning and a way to block it", "Remove all items from the racing game"], e: "Catch-up items must be visible and counterable, such as a shield or a well-timed dodge." },
    { q: "Why does an empty desert track ruin the feeling?", o: ["No nearby objects rush past to show speed", "Because the sand colour makes players sleepy", "Because deserts have no room for items", "Because cars on sand always slide out"], e: "The sense of speed comes from nearby objects rushing past; add markers, rocks, fences beside the road, a wider view and wind noise." },
    { q: "What should be done about using a real car maker's name without permission?", o: ["Keep the name, just change the paint", "Keep the name but note it's just a game", "Change one letter, keep the car's shape", "Design fictional cars of its own"], e: "Real car names and shapes usually need a licence. Without one, create fictional models; don't make near-copies." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g21 = {
  play: ["Mario Kart 8 Deluxe (position-based items, drift boost, steering assist)", "Gran Turismo 7 (sim racing, toggleable assists)", "Forza Horizon 5 (open-world racing)", "Trackmania (time attack, ghosts, player-made tracks)", "Rocket League (arcade sports)", "Football Manager (sports management)"],
  read: ["Game Feel – Steve Swink (control feel and speed)", "Game AI Pro – edited by Steve Rabin (many chapters on game AI, free to read)", "Juice It or Lose It – Martin Jonasson, Petri Purho (feedback that makes games feel good)", "Game Maker's Toolkit channel – Mark Brown (design analysis)"]
};

GD_EN.sourceCatalog = GD_EN.sourceCatalog || {};
Object.assign(GD_EN.sourceCatalog, {
  cialdini76: { by: "Robert Cialdini et al." }
});
GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g21 = Object.assign(GD_EN.sourceInfo.g21 || {}, { note: "The numbers of “Flood Season Boat Race” (speeds, item odds, rubber-band strength) are illustrative (recalculated). Sports licensing changes from year to year; check again before relying on it." });
