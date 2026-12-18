// English content: genre lesson g16 "Stealth", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g16: {
    time: "50 min",
    title: "Stealth",
    summary: "Stealth games are fun because players know exactly what the guards know. This lesson takes apart the stealth niches, how guards see and hear, alert levels, light and shadow, readable patrol routes, failure with a way out, and the player's toolkit.",
    goals: [
      "Tell pure stealth, stealth-action, immersive sims and social stealth apart",
      "Set numbers for vision, noise radius and the detection meter, and compute time to detection",
      "Design patrol routes players can watch and predict from a hiding spot",
      "Turn being spotted into a new situation rather than a game-over screen"
    ],
    body: `
<h3>Niche map</h3>
<p>A stealth game is a game where the best way to play is usually <b>not being seen</b>. With that shared idea, each niche sets different rules for getting caught:</p>
<table><tr><th>Niche</th><th>What is different</th><th>Reference games</th></tr>
<tr><td>Pure stealth</td><td>Open combat is very weak; getting caught almost always means fleeing or restarting</td><td>Thief, Mark of the Ninja</td></tr>
<tr><td>Stealth-action</td><td>You can still fight when spotted; stealth is the smarter way to play, not a requirement</td><td>Metal Gear Solid, Splinter Cell</td></tr>
<tr><td>Immersive sim</td><td>Many systems stacked together, every situation has several solutions; stealth is just one path</td><td>Deus Ex, Dishonored</td></tr>
<tr><td>Social stealth</td><td>Hide in crowds and disguises: the danger is “wrong place, wrong role”, not standing in the light</td><td>Hitman, Assassin's Creed</td></tr>
<tr><td>Stealth horror</td><td>You can't fight back; hiding is the only way to survive (see the Horror lesson)</td><td>Alien: Isolation, Outlast</td></tr>
<tr><td>Top-down tactical stealth</td><td>Control a whole team, see the guards' vision cones, plan like a puzzle</td><td>Commandos, Shadow Tactics</td></tr>
<tr><td>Co-op heist</td><td>Several players, each with a role; when spotted, the plan collapses like dominoes</td><td>Monaco, Payday 2</td></tr></table>

<h3>The core loop</h3>
<ol>
<li><b>Observe</b> from a safe spot: where the guards walk, which way they look, where it is dark.</li>
<li><b>Plan:</b> pick a route, a tool, a moment.</li>
<li><b>Execute:</b> slip past, distract, take down or avoid.</li>
<li><b>Improvise when the plan breaks:</b> hide, run, fight, then go back to step 1 from a new hiding spot.</li>
</ol>
<p>Players feel most skilled at step 4: the plan broke and they still got away. That is why failure must leave a way out.</p>

<h3>Five rules that make stealth work</h3>
<p><b>1. Players must be able to read what the guards know.</b> Guards have at least 3–4 alert levels, each with its own signs (voice lines, the way they walk, an icon above the head). Metal Gear Solid 2 and 3 have phases such as Alert, Evasion and Caution: guards chase, then search, then patrol more densely for a while.</p>
<table><tr><th>Level</th><th>What guards do</th><th>Way out</th></tr>
<tr><td>Normal</td><td>Walk their set route</td><td>-</td></tr>
<tr><td>Suspicious</td><td>Stop, turn to look, walk to where they saw movement</td><td>If nothing else is seen, return to normal</td></tr>
<tr><td>Hunting</td><td>Call allies, run to where they last saw the player</td><td>Lose the trail and they switch to searching</td></tr>
<tr><td>Cautious</td><td>Patrol wider, extra guards for a while</td><td>When time runs out, ease back to normal</td></tr></table>
<p><b>2. Being seen is a process, not a switch.</b> Guards see inside a vision cone, usually 60–90 degrees. Inside the cone, a <b>detection meter</b> fills up, faster or slower depending on distance, light and posture. Out of sight, the meter drains (decay). A familiar rule: in the middle of a guard's view, in the light, players still get at least about 0.5 seconds to react, unless they are right in the guard's face.</p>
<p><b>3. Light and sound must be consistent.</b> Darkness makes the meter fill much more slowly (Thief has a light gem, Splinter Cell a light meter). Every step makes a noise radius: running is loud, walking medium, crouching quiet, metal floors louder than grass. The same action on the same floor must always be equally loud.</p>
<p><b>4. Patrols must be readable.</b> A patrol route is a repeating loop of about 30–60 seconds, with stops and <b>gaps</b> long enough to slip through. There must be at least one hiding spot from which the whole loop can be watched. Research on short-term memory suggests people hold only about 4 things at once (Cowan, 2001), so a scene should not make players track more than 3–4 guards at a time.</p>
<p><b>5. Tools open up choices, within limits.</b> Four familiar groups of tools: <b>distraction</b> (thrown stones, fake noises), <b>changing light</b> (switching lamps off, shooting lights), <b>movement</b> (climbing, sliding, short teleports), <b>neutralising</b> (knock out, kill, hide bodies). Every tool has a limit: a count, a cooldown, or a trace left behind (a body found puts the whole area into Cautious).</p>

<h3>Teardown: Mark of the Ninja (Klei, 2012)</h3>
<p>A 2D side-view stealth game. Instead of hiding information in a small number in a screen corner, the game <b>draws the information right into the world</b>: every noise appears as a spreading ring, and anyone inside the ring hears it; the character is drawn dark when standing in shadow and in full colour when stepping into light; whatever lies outside the character's line of sight is dimmed. When aiming a thrown item, time stops so players can plan. <b>Craft lesson:</b> a stealth game is fair when players see exactly what guards use to detect them. When players get spotted, they know why at once.</p>

<div class="deep">
<h3>Why players love holding their breath: the psychology</h3>
<p><b>The hiding spot is the most comfortable place.</b> Jay Appleton's prospect–refuge theory (1975) holds that people like places where they can see far while staying sheltered. A bush, a rooftop, a dark corner overlooking the guards' courtyard is exactly that kind of place: players feel safe and in control.</p>
<p><b>Tension from waiting.</b> Uncertainty about what is about to happen raises anxiety (Grupe &amp; Nitschke, 2013). Standing behind a guard while the meter creeps up halfway and then drains back down: that is drawn-out tension, not a single jump scare.</p>
<p><b>Relief turns into delight.</b> According to excitation transfer theory (Zillmann, 1971), the body stays aroused after tension, and the feeling that follows (getting away) is amplified. That is why slipping past by a hair is more fun than walking past where no one is watching.</p>
<p><b>Choosing for yourself and feeling skilled.</b> Self-determination theory (Ryan, Rigby, Przybylski, 2006) holds that games pull us in when they give a sense of autonomy and competence. Stealth gives both: you pick your own route, then watch your own plan run smoothly.</p>
<h3>Trade-offs</h3>
<ul>
<li><b>Show or hide:</b> showing vision cones makes the game readable but puzzle-like; hiding them is tenser but feels unfair more easily.</li>
<li><b>Smart guards or predictable guards:</b> guards that are too clever leave no room to plan; guards that are too dumb leave no tension.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: building one stealth area</h3>
<ol>
<li><b>Write the detection rules table</b> before building the level: view angle, view range, fill and drain speed, light and posture multipliers, noise radii.</li>
<li><b>Build a test room</b>: one guard, one lamp, a few hiding spots; tune until testers can say why they were spotted.</li>
<li><b>Draw the area diagram</b>: at least 3 routes (a dark one, a high one, a risky but fast one), an observation spot at the start, an escape spot for when things go wrong.</li>
<li><b>Place patrols</b> and time the gaps with a stopwatch.</li>
<li><b>Test and record:</b> where players get spotted most, how many retries, whether players can tell which level the guards are at.</li>
</ol>
<h3>Worked example: the “Night Market Pier” area in the hypothetical game “Lanterns Out”</h3>
<p>Hypothetical game: the player is a night thief in a riverside town hung with lanterns. Guards see in an 80-degree cone, up to 12 m. The detection meter runs from 0 to 100 at a base speed of 50 points per second; at 40 the guard turns Suspicious, at 100 Hunting. Out of sight, the meter drains 20 points per second.</p>
<table><tr><th>Situation</th><th>Multiplier</th><th>Speed</th><th>To Suspicious (40)</th><th>To Hunting (100)</th></tr>
<tr><td>Standing, in light, 3 m away</td><td>close ×2</td><td>100/s</td><td>0.4 s</td><td>1 s</td></tr>
<tr><td>Standing, in light, 6 m away</td><td>×1</td><td>50/s</td><td>0.8 s</td><td>2 s</td></tr>
<tr><td>Crouching, in shadow, 6 m away</td><td>×1 × 0.3 × 0.7</td><td>10.5/s</td><td>≈ 3.8 s</td><td>≈ 9.5 s</td></tr></table>
<p>Distance multipliers: under 4 m ×2, 4 to 8 m ×1, 8 to 12 m ×0.5; shadow ×0.3; crouching ×0.7. Noise: running 8 m, walking 3 m, crouching 1 m; a thrown pebble makes noise within 6 m of where it lands. If the meter is at 60 and the player ducks into shadow out of sight, it drains to 0 in 3 seconds.</p>
<p>Patrol: guard A walks a 40-second loop through 3 points, stopping 4 seconds at each; the gap at the wooden bridge lasts 9 seconds, walking across takes 6 seconds, crouching takes 10. So crouching across is <b>too slow</b>: players must either walk (3 m of noise, and the guard stands 5 m away so doesn't hear) or throw a pebble to draw the guard away. If spotted, there are two escapes: jump into the river or crawl under a market stall; guards search for 30 seconds, then stay Cautious for another 60.</p>
<h3>Common mistakes</h3>
<ul>
<li>Getting spotted means instant failure with no way to recover: players reload constantly instead of improvising.</li>
<li>Guards detect through walls or from outside their cone with no noise to explain it.</li>
<li>Random patrol routes: players can't plan.</li>
<li>No safe observation spot at the start of the area.</li>
<li>One tool solves every situation (for example unlimited teleporting), making the other tools pointless.</li>
<li>Guards forget too fast: spotted, and 2 seconds later they patrol as if nothing happened.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>A detection rules table with concrete numbers</li><li>Each alert level has its own visual and audio signs</li><li>In the middle of a guard's view, in light, there are still at least about 0.5 seconds to react</li><li>Each area has an observation spot and at least 3 routes</li><li>Patrol loops repeat, with gaps measured in seconds</li><li>Getting spotted offers at least 2 ways to escape</li><li>Every tool has a limit or leaves a trace</li></ul>
</div>`,
    takeaways: [
      "The loop: observe, plan, execute, improvise when spotted; improvising is where players feel skilled",
      "Detection is a meter that fills with distance, light and posture and drains over time, not an on-off switch",
      "Players must be able to read what guards know and predict patrol routes",
      "Getting spotted opens a new situation with ways out; tools open choices but have limits"
    ],
    exercise: "Design a stealth area for your game: a detection rules table (view angle, range, fill and drain speed, light and posture multipliers), the alert levels, a diagram with 3 routes and an observation spot, one patrol loop with gaps measured in seconds, and 2 ways to escape when spotted.",
    quiz: [
      { q: "What is the core difference between social stealth and pure stealth?", o: ["There are no guards anywhere in the whole level", "The danger is wrong place, wrong role in a crowd", "Players must always stay in darkness to be safe", "Getting spotted always forces a restart from scratch"], e: "Social stealth (Hitman, Assassin's Creed) uses crowds and disguises; what gives you away is out-of-place behaviour, not light." },
      { q: "Base speed 50/s, crouching (×0.7) in shadow (×0.3) at 6 m (×1). How long until the guard is Hunting (100)?", o: ["About 2 seconds", "About 3.8 seconds", "About 9.5 seconds", "About 14 seconds"], e: "50 × 1 × 0.3 × 0.7 = 10.5 points per second; 100 ÷ 10.5 ≈ 9.5 seconds." },
      { q: "Why shouldn't guards patrol completely at random?", o: ["Players can't observe first and then make a plan", "The computer would have to work many times harder", "Random guards are always easier than looping guards", "Guards would wander off the edge of the level map"], e: "The stealth loop starts with observing and planning; only repeating patrols with measurable gaps let players do that." },
      { q: "Which approach keeps tension but stays fair when the player is spotted?", o: ["Show a game-over screen and reload at once", "Let guards always hit from any distance at all", "Remove every tool the player is carrying now", "Guards hunt, hiding spots exist, alert fades"], e: "Being spotted should open a new situation: run, hide, fight. Guards search, stay Cautious for a while, then return to normal." },
      { q: "Why shouldn't a scene make players track more than 3–4 guards at once?", o: ["Because consoles can't draw that many guards", "Short-term memory holds only about 4 things", "Because more guards wander off their loops", "Because players always want to defeat them all"], e: "According to Cowan (2001), short-term memory holds about 4 things at once; beyond that players guess instead of planning." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g16 = {
  ex: { title: "The “Night Market Pier” area of “Lanterns Out” on one page", html: `
<p><b>Detection rules:</b> 80-degree cone, 12 m; meter 0–100, base 50/s, drains 20/s; Suspicious at 40, Hunting at 100. Close under 4 m ×2, 8–12 m ×0.5; shadow ×0.3; crouching ×0.7.</p>
<p><b>Noise:</b> running 8 m, walking 3 m, crouching 1 m, pebble landing 6 m.</p>
<p><b>Diagram:</b> pier-head hut roof (observation spot) → three routes: under the dark bridge (slow, safe) · market stall roofs (fast, needs jumps, 3 m noise) · wooden bridge through the market (9-second gap).</p>
<p><b>Patrol:</b> guard A on a 40-second loop, 3 points, 4-second stop at each. Walking across the bridge takes 6 seconds, crouching 10.</p>
<p><b>When spotted:</b> jump into the river or crawl under a stall; guards search for 30 seconds, stay Cautious for 60, then return to normal.</p>` },
  steps: [
    "Write the detection rules table: view angle, range, fill and drain speed, light, distance and posture multipliers",
    "List the alert levels, what guards do at each and the signs players see",
    "Draw the area diagram with an observation spot and at least 3 routes",
    "Place one patrol loop and compute its gaps in seconds",
    "Write 2 ways to escape when spotted and how long guards take to forget"
  ],
  fields: [
    ["Detection and noise rules table", "For example: 80-degree cone, 12 m; base 50/s, drains 20/s; shadow ×0.3; running is heard at 8 m", 4],
    ["Alert levels and their signs", "For example: Suspicious: stops, turns head, yellow question mark; Hunting: shouts for help, runs to last seen spot", 4],
    ["Area diagram, 3 routes and the patrol loop", "For example: observation hut → under the bridge / stall roofs / wooden bridge; guard A 40-second loop, 9-second gap", 5],
    ["When spotted: escapes and how guards forget", "For example: jump into the river, under a stall; search 30 s, Cautious 60 s", 3]
  ],
  check: [
    "Concrete numbers for view range, fill and drain speed",
    "Each alert level has its own signs",
    "A safe observation spot and at least 3 routes",
    "The patrol gap allows at least one way across",
    "At least 2 ways to escape when spotted"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g16 = {
  ctx: "A draft first level of a stealth game: if a guard sees the player, the whole area goes on alert and a game-over screen appears at once. Guards patrol in random directions. There is no detection meter and no sign that a guard is getting suspicious. The whole area is one brightly lit courtyard with a single route, and the opening scene has 7 guards at once. The only tool is a short teleport with unlimited uses.",
  qs: [
    { q: "What is the biggest problem with “seen means instant failure”?", o: ["Players reload constantly instead of improvising", "The game becomes far too easy for first-time players", "The guards become too dumb and too easy to predict", "The level becomes much shorter than it was planned"], e: "Improvising when the plan breaks is the most fun part. Instant failure removes it." },
    { q: "What should replace “seen means failure”?", o: ["Give the player many more lives", "Make guards see worse in every way", "A detection meter and alert levels", "Remove guards from the first level"], e: "A meter that fills with distance, light and posture; Suspicious, Hunting and Cautious levels with their own signs and ways out." },
    { q: "With a meter of 100 and a speed of 50/s when standing in light 6 m away, how long until Hunting?", o: ["0.5 seconds", "1 second", "5 seconds", "2 seconds"], e: "100 ÷ 50 = 2 seconds; reaching Suspicious (40) takes only 0.8 seconds." },
    { q: "How should the random patrols be fixed?", o: ["Have guards stand still for the whole level", "30–60 second loops with stops", "Make guards run fast for extra tension", "Change routes every time the player dies"], e: "An even loop with stops and measurable gaps, watchable in full from a hiding spot, is what lets players plan." },
    { q: "How should the 7 guards in the opening scene be handled?", o: ["Keep them so players feel the challenge", "Add more guards so the area feels lively", "Cut to 2–3 guards and add more later", "Put all the guards on the same route"], e: "Short-term memory holds about 4 things; the opening scene should teach the rules with few guards, then build up." },
    { q: "What problem does an unlimited short teleport cause?", o: ["One tool solves all, routes stop mattering", "Players will forget how to control the character", "Guards will never be able to patrol again", "The level will need much more lighting than before"], e: "Give it a limit (energy, cooldown, noise) and add other tools such as distractions and switching lights off so choices are real." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g16 = {
  play: ["Mark of the Ninja (noise drawn as rings, clear light and dark)", "Thief: The Dark Project (light gem, floors with different loudness)", "Metal Gear Solid (alert phases, guards searching)", "Dishonored (immersive sim, several solutions per mission)", "Hitman (2016) (social stealth, disguises)", "Shadow Tactics: Blades of the Shogun (tactical stealth, vision cones)", "Alien: Isolation (stealth horror, links to the Horror lesson)"],
  read: ["Game AI Pro – edited by Steve Rabin (many chapters on AI perception and states)", "Postmortem: Ion Storm's Deus Ex – Warren Spector (an immersive sim from the inside)", "The Gamer's Brain – Celia Hodent (player perception and attention)", "An Architectural Approach to Level Design – Christopher W. Totten (cover, seeing and being seen)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g16 = Object.assign(GD_EN.sourceInfo.g16 || {}, { note: "View angles, view ranges, detection meter speeds, noise radii and patrol timings in the lesson are illustrative numbers (recalculated), not taken from any specific game." });
