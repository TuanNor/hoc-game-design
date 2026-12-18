// English content: genre lesson g28 "Idle and incremental games", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g28: {
    time: "50 min",
    title: "Idle and incremental games",
    summary: "The numbers keep growing, even while the player is away. This lesson takes apart exponential growth curves, the reset-to-get-stronger loop (prestige), offline progress, how to write huge numbers, unlock pacing, and the balance between active play and letting the game run itself.",
    goals: [
      "Tell the idle and incremental niches apart and the loop specific to each",
      "Set exponential prices and calculate the payback time of a purchase",
      "Design a reset loop (prestige) whose reward currency grows more and more slowly",
      "Balance active play, idle production and offline progress"
    ],
    body: `
<h3>Niche map</h3>
<p>An <b>incremental</b> game is one where the main reward is a number going up and the new things that open when the number is big enough. An <b>idle</b> game is the branch where the number keeps rising while the player presses nothing. Ultra-light one-tap mobile games are already covered in the “Mobile casual games” lesson; this lesson is only about the incremental branch.</p>
<table><tr><th>Niche</th><th>What is different</th><th>Well-known games</th></tr>
<tr><td>Clicker</td><td>Starts with clicking by hand, then you buy machines to replace your hand; surprise rewards for whoever is watching</td><td>Cookie Clicker, Clicker Heroes</td></tr>
<tr><td>Management idle</td><td>Many “businesses” in parallel, hire managers so they run themselves, reset to multiply</td><td>AdVenture Capitalist</td></tr>
<tr><td>Narrative / reveal incremental</td><td>The interface starts almost empty; each milestone opens new rules and a piece of the story</td><td>A Dark Room, Universal Paperclips</td></tr>
<tr><td>Multi-layer incremental</td><td>Several reset layers stacked on top of each other, each one changing the rules</td><td>Antimatter Dimensions, NGU Idle</td></tr>
<tr><td>Idle RPG / auto-battler</td><td>A team fights enemies on its own; the player handles the line-up and upgrades; often paired with gacha on mobile</td><td>AFK Arena, Melvor Idle</td></tr>
<tr><td>Idle mixed with another genre</td><td>A self-running loop attached to a game with real actions: camp building, farming, watchtowers</td><td>Kittens Game, Idle Slayer</td></tr></table>

<h3>The core loop</h3>
<ol>
<li><b>Earn:</b> click by hand or let machines produce money.</li>
<li><b>Buy:</b> buy more money-making machines (generators) or multiplier upgrades.</li>
<li><b>Hit the wall:</b> prices rise faster than income, so each purchase takes longer to wait for.</li>
<li><b>Reset to get stronger</b> (prestige): wipe most of your progress in exchange for a permanent reward currency; the next run goes much faster.</li>
</ol>
<p>The short loop (seconds to minutes) is “buy the next thing”. The long loop (hours to days) is “reset to go further than last time”. The core feeling: <b>“this time I'm going twice as fast as last time”</b>.</p>

<h3>Five rules that make the genre</h3>
<p><b>1. Prices grow exponentially, income grows linearly.</b> Every machine of a type produces the same amount, but the nth machine costs a fixed ratio more than the previous one. Cookie Clicker uses a factor of 1.15 per building owned. Formula: price of machine n (counting from 0) = base price × factor<sup>n</sup>. With base price 10 and factor 1.15: the 10th machine costs 10 × 1.15<sup>9</sup> ≈ 35.2; the first 10 machines total ≈ 203. The bigger the factor, the sooner the wall. Around 1.07–1.15 is the common range.</p>
<p><b>2. Measure with payback time.</b> Payback time = price ÷ the extra income it buys. Players (and designers) decide by this number, not by price. When every option takes too long to pay back (for example over 10 minutes for someone actively watching), the player has hit the wall.</p>
<p><b>3. Multiplier milestones break the wall.</b> Owning 25, 50, 100 machines of a type multiplies that type's output by ×2 or ×3. Milestones turn a smooth curve into a staircase and give the player a near goal to aim at.</p>
<p><b>4. The reset currency grows more and more slowly.</b> Reset rewards are often based on a root of the run's total earnings, so to double the reward you must earn 4 times (square root) or 8 times (cube root) the previous run. This keeps every reset meaningful without breaking the game.</p>
<p><b>5. Every unlock is a new rule, not just a new number.</b> Good games change how you play in layers: first clicking, then buying machines, then choosing upgrades, then resetting, then a second reset layer.</p>

<h3>Writing huge numbers</h3>
<p>Numbers in idle games go far beyond everyday numbers, so how they are written is part of the design. Three common styles:</p>
<ul>
<li><b>Abbreviations:</b> K (thousand), M (million), B (billion), T (trillion), then aa, ab, ac… Easy to read at first, confusing very high up.</li>
<li><b>Scientific notation:</b> 1.23e15 means 1.23 × 10<sup>15</sup>. Compact and quick to compare, but dry for newcomers.</li>
<li><b>Let players choose:</b> most long-running games have an option to switch notation.</li>
</ul>
<p>The craft rule: keep <b>3 significant digits</b>, use the same notation on every screen, and when numbers get too large, switch to comparing rates (“+12% per second”) instead of absolute amounts.</p>

<h3>Active, idle and away</h3>
<ul>
<li><b>Active:</b> clicking, catching surprise rewards (golden cookies in Cookie Clicker), using skills with cooldowns. Rewards whoever is watching but is not required.</li>
<li><b>Idle:</b> the main production. Active play should only be about 1.5–3 times faster, otherwise players feel forced to sit and click.</li>
<li><b>Away</b> (offline progress): when the player returns, the game pays for the time away, usually at a fraction of the normal rate with a cap on hours. The cap gives a reason to come back each day without punishing busy people.</li>
</ul>

<h3>Common mistakes</h3>
<ul>
<li>The first wall arrives after 2 minutes: players feel it is slow before they are hooked.</li>
<li>Reset rewards too small: resetting feels like a punishment; too large: the next run burns through all content in 5 minutes.</li>
<li>Only bigger numbers, no new rules: after an hour everything feels the same.</li>
<li>Active play 10 times stronger than idle: an “idle” game you must sit and click.</li>
</ul>

<div class="deep">
<h3>Why players love watching numbers grow: the psychology</h3>
<p><b>The closer the goal, the faster you run.</b> The goal-gradient effect: people try harder as a goal gets closer. Kivetz and colleagues (2006) found that coffee loyalty card customers bought more often as they neared a full card. A progress bar to the 25-machine milestone or to the next purchase always offers a near goal like that.</p>
<p><b>Starting with some progress.</b> Nunes and Drèze (2006) found that loyalty cards with 2 stamps given for free were completed more often than cards without, even though the number of stamps left to earn was the same. A reset run that starts with multipliers already earned is a form of endowed progress.</p>
<p><b>Unfinished business.</b> The Zeigarnik effect (1927): unfinished tasks are remembered better. A purchase a few minutes away, a milestone almost reached, keep players thinking about the game even after they close it, and offline earnings turn coming back into a gift.</p>
<p><b>Reward schedules.</b> Research on schedules of reinforcement (Ferster and Skinner, 1957) shows that unpredictable rewards keep a behaviour going most persistently. Surprise rewards for active players use exactly that mechanism, so keep them light.</p>
<p><b>Regretting effort already spent.</b> The sunk cost effect (Arkes and Blumer, 1985): the more you have invested, the harder it is to stop. This is why idle games retain well, and also why designers must ask themselves whether players stay because it is fun or because they would regret leaving. Don't use it to hold players through guilt.</p>
<div class="case"><b>Teardown: Cookie Clicker (Orteil, 2013)</b><p>It starts with one cookie to click. The first few dozen cookies buy a cursor that clicks for you, then a grandma who bakes, then farms, factories… each later building costs more and produces far more than the one before, and the price of each type rises 15% with every purchase. Golden cookies appear at random every few minutes and give a big reward when clicked: the active layer for whoever is watching. When total cookies are large enough, the player “ascends”: they lose cookies and buildings and receive prestige levels based on the cube root of all cookies baked; each level permanently raises production and unlocks new upgrades. A news ticker running across the screen changes tone as progress grows, slowly telling a strange story. <b>Craft lesson:</b> exponents create the wall, milestones give near goals, resets give far goals, and small text on screen gives personality.</p></div>
<h3>Trade-offs</h3>
<ul>
<li><b>Retention and respect for time:</b> a short offline cap brings players back more often but easily becomes a chore. A cap of 8–12 hours allows “wake up and collect”.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: building the curve of an idle game</h3>
<ol>
<li><b>Lock the feeling and theme</b> in one sentence, plus a plan of rule layers: what layer 1 does, what layer 2 opens.</li>
<li><b>Build a spreadsheet before any art:</b> each machine has a base price, price factor and output; add a payback time column.</li>
<li><b>Simulate a greedy player</b> (always buys whatever pays back fastest) second by second in a spreadsheet or a short script, recording when each unlock happens.</li>
<li><b>Draw the unlock pacing:</b> in the first 5 minutes something new about every 30 seconds; in the first hour about every 2–5 minutes; after that big milestones every 15–30 minutes.</li>
<li><b>Place the first reset</b> where the wall starts to bite (often 1–3 hours of play), and check how many times faster run 2 reaches the same point.</li>
<li><b>Test with real people:</b> record where they stop playing longest, where they ask “what now?”, and when they choose to reset on their own.</li>
</ol>
<h3>Worked example: “Riverside Pottery” (hypothetical game)</h3>
<p>The player builds a pottery village. The currency is <b>bowls</b>; the first machine is the <b>potter's wheel</b>: base price 10 bowls, price factor 1.15, each wheel makes 1 bowl per second.</p>
<table><tr><th>Buying wheel no.</th><th>Price (bowls)</th><th>Extra income</th><th>Payback</th></tr>
<tr><td>1</td><td>10</td><td>+1/second</td><td>10 seconds</td></tr>
<tr><td>10</td><td>≈ 35.2</td><td>+1/second</td><td>≈ 35 seconds</td></tr>
<tr><td>25</td><td>≈ 286</td><td>+1/second</td><td>≈ 4.8 minutes</td></tr></table>
<p>Wheel 25 costs 10 × 1.15<sup>24</sup> ≈ 286. The 25-wheel milestone doubles wheel output, so just as payback nears 5 minutes, the milestone cuts it in half. The second machine (the <b>kiln</b>, base price 300, 8 bowls per second) opens around the same time so there is always an option that pays back in under 1 minute.</p>
<p><b>Reset:</b> burn the village to receive <b>rare glaze</b> = the whole-number part of √(total bowls this run ÷ 1,000,000); each rare glaze gives +2% production forever. Earning 100 million bowls in the first run → √100 = 10 glaze → +20%. Getting 20 glaze needs 400 million, 4 times as much. <b>Away:</b> paid at 50% rate, capped at 8 hours. Making 1,000 bowls per second, 8 hours away (28,800 seconds) pays 28,800 × 1,000 × 0.5 = 14.4 million bowls. <b>Active:</b> a golden carp swims by about every 3 minutes; clicking it gives 60 seconds of production.</p>
<h3>Questions that come up in design reviews</h3>
<ul>
<li>At what minute do players hit the first wall, and what breaks it?</li>
<li>How many times faster does the second run reach the same point as the first?</li>
<li>Does someone who opens the game only twice a day fall too far behind someone who sits there all day?</li>
<li>After the first reset layer, what new rule appears?</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>The spreadsheet has base price, price factor, output and a payback column for every machine</li><li>There is always at least one option that pays back in under about 1 minute in the first hour</li><li>Multiplier milestones sit right where payback starts to get long</li><li>Reset rewards grow more and more slowly (square or cube root)</li><li>Active play is no more than about 3 times faster than idle</li><li>Offline progress has a clear rate and hour cap, with a summary screen on return</li><li>One consistent number notation, 3 significant digits, with an option to switch</li></ul>
</div>`,
    takeaways: [
      "Prices grow exponentially, income linearly: that is the wall, and payback time is the measure",
      "Multiplier milestones give near goals, resets (prestige) give far goals; reset rewards must grow more and more slowly",
      "Each layer opens a new rule, not just a bigger number",
      "Active play only moderately faster; offline progress with a rate and hour cap respects players' time"
    ],
    exercise: "Design the first hour of an idle game: theme, 3 machines (base price, price factor, output), a payback table at purchases 1, 10 and 25, multiplier milestones, a reset reward formula and the offline rule.",
    quiz: [
      { q: "A machine has base price 20 and price factor 1.1. What does the 3rd machine (counting from 0, n = 2) cost?", o: ["22 money", "24.2 money", "26.6 money", "60 money"], e: "20 × 1.1² = 20 × 1.21 = 24.2." },
      { q: "Why do idle designers measure with payback time rather than price?", o: ["Because price is always lower than the player's income", "Because it shows good buys and where the wall is", "Because players can never actually see the price", "Because payback time stays the same throughout the game"], e: "Payback = price ÷ extra income. When every option takes too long to pay back, the player has hit the wall." },
      { q: "Reset rewards are the square root of total money. To double the reward, how many times more must you earn?", o: ["2 times as much", "8 times as much", "4 times as much", "16 times as much"], e: "√(4x) = 2√x, so you must earn 4 times the previous run's total." },
      { q: "What problem does active play 10 times faster than idle cause?", o: ["Players feel forced to sit and click nonstop", "Players buy new machines faster than expected", "Offline earnings become much too large", "The first reset comes much later than planned"], e: "An idle game you must click to progress loses its point; active play should be about 1.5–3 times faster." },
      { q: "By the goal-gradient effect, why does a 25-machine milestone keep players playing?", o: ["Because the milestone lowers machine prices", "Because players receive a cash reward", "Because it removes some of the old machines", "Because a near goal makes people try harder"], e: "People try harder as a goal gets closer; a milestone creates a visible near goal." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g28 = {
  ex: { title: "The first hour of “Riverside Pottery” on one page", html: `
<p><b>Theme:</b> building a riverside pottery village. <b>Rule layers:</b> click to shape bowls → buy potter's wheels → open kilns, glaze ovens → burn the village to receive rare glaze.</p>
<ul><li>Potter's wheel: base price 10, factor 1.15, +1 bowl per second; milestones at 25/50/100 wheels: ×2</li>
<li>Kiln: base price 300, factor 1.15, +8 bowls per second</li>
<li>Glaze oven: base price 6,000, factor 1.15, +60 bowls per second</li></ul>
<p><b>Wheel payback:</b> purchase 1: 10 seconds · purchase 10: ≈ 35 seconds · purchase 25: ≈ 4.8 minutes (the ×2 milestone brings it down to ≈ 2.4 minutes).</p>
<p><b>Reset:</b> rare glaze = whole-number part of √(total bowls ÷ 1,000,000), each glaze +2%. <b>Away:</b> 50% rate, 8-hour cap. <b>Active:</b> a golden carp every 3 minutes, rewarding 60 seconds of production.</p>` },
  steps: [
    "Write the theme and the rule layers that open in the first hour",
    "Set 3 machines with base price, price factor and output",
    "Calculate payback at purchases 1, 10 and 25 and place multiplier milestones",
    "Write the reset reward formula and test one run",
    "Write the offline rule and the reward for active players"
  ],
  fields: [
    ["Theme and rule layers", "For example: pottery village; click → wheel → kiln → burn the village for rare glaze", 3],
    ["3 machines (base price · price factor · output) and milestones", "For example: wheel · 10 · 1.15 · 1/second; 25 wheels ×2", 4],
    ["Payback table at purchases 1, 10, 25", "For example: 10 seconds · 35 seconds · 4.8 minutes", 3],
    ["Reset, offline, active", "Reset reward formula, offline rate and hour cap, reward for whoever is watching", 4]
  ],
  check: [
    "Each machine has a base price, price factor and output",
    "There is a payback column and milestones sit where payback starts to get long",
    "Reset rewards grow more and more slowly",
    "Offline progress has a rate and an hour cap",
    "Active play is no more than about 3 times faster"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g28 = {
  ctx: "A draft idle game: the first machine has base price 10, price factor 1.5, and each machine makes 1 money per second. Apart from this machine there is nothing else in the first 20 minutes. Each click gives 5 money, and players click about 6 times per second. Resetting gives a reward equal to the run's total money divided by 1,000, each point +1% production. Nothing is paid while the player is away.",
  qs: [
    { q: "With factor 1.5, about how much does the 6th machine (n = 5) cost?", o: ["About 15 money", "About 50 money", "About 76 money", "About 114 money"], e: "10 × 1.5⁵ = 10 × 7.59 ≈ 76. Payback is already about 76 seconds after only 6 machines: the wall comes far too early." },
    { q: "How should the 1.5 price factor be fixed?", o: ["Lower it to about 1.07–1.15", "Raise it to about 2 for challenge", "Keep it and add more ads", "Drop it, fixed prices forever"], e: "1.07–1.15 is the common range; fixed prices never create a wall, and a factor that is too large brings the wall within minutes." },
    { q: "How do 6 clicks × 5 money per second compare with one machine at 1 money per second?", o: ["Balanced, since clicking takes more effort", "Clicking is too strong, players must click", "Clicking is too weak, nobody will click", "It has nothing to do with balance"], e: "30 money per second equals 30 machines. Players will feel they must click to progress; idle production should be the main source." },
    { q: "What is the problem with only one machine type for the first 20 minutes?", o: ["Players buy machines too quickly", "The game runs out of content too early", "The spreadsheet gets far too complex", "Nothing new to look forward to"], e: "The first 5 minutes should bring something new about every 30 seconds. One machine for 20 minutes means no near goal at all." },
    { q: "What harm does a reset reward of total money ÷ 1,000 (linear growth) do?", o: ["Next runs soar, the game breaks fast", "The reward is too small, nobody resets", "Players can't understand the formula", "No harm at all, it is well balanced"], e: "A linear reward grows as fast as money, which grows exponentially; use a root so the reward grows more and more slowly." },
    { q: "How should “nothing paid while away” change?", o: ["Pay 100% with no limit on time away", "Pay part of the rate, with an hour cap", "Take money away if they stay away too long", "Keep it so players stay in the game longer"], e: "A fraction of the rate (for example 50%) and an 8–12 hour cap give a reason to return without punishing busy people." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g28 = {
  play: ["Cookie Clicker (prices up 15% per purchase, golden cookies, ascension)", "Universal Paperclips (each layer completely changes the rules)", "A Dark Room (an interface revealed step by step with the story)", "AdVenture Capitalist (hire managers to run things, reset to multiply)", "Antimatter Dimensions (several stacked reset layers)", "Melvor Idle (idle RPG, for comparison)"],
  read: ["The Math of Idle Games (3-part series on Game Developer) – Anthony Pecorella", "Idle Games: The Mechanics and Monetization of Self-Playing Games (GDC 2015) – Anthony Pecorella", "Game Mechanics: Advanced Game Design – Ernest Adams, Joris Dormans (feedback loops, in-game economies)", "Game Maker's Toolkit channel – Mark Brown"]
};

GD_EN.sourceCatalog = GD_EN.sourceCatalog || {};
Object.assign(GD_EN.sourceCatalog, {
  pecorellaMath: { t: "The Math of Idle Games (article series, Game Developer)" }
});
GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g28 = Object.assign(GD_EN.sourceInfo.g28 || {}, { note: "Prices, factors, output, reset rewards and timings in the lesson are illustrative numbers (recalculated). The 1.15 factor and cube-root prestige are Cookie Clicker's; the unlock pacing ranges are common practice, not a standard." });
