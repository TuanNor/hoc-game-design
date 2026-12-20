// English content: reading data as a designer (part B), stage 4, required for every specialisation.
// da3 (A/B testing and drawing the right conclusions) and xh1 (players in the short-video era: reading trends properly).
window.GD_EN = window.GD_EN || {};

GD_EN.lessons = GD_EN.lessons || {};
Object.assign(GD_EN.lessons, {
  // ───────────────────────── da3 ─────────────────────────
  da3: {
    time: "50 min",
    title: "A/B testing and drawing the right conclusions",
    summary: "An A/B test is the surest way to know whether a change really makes a game better, but also the easiest way to fool yourself if done carelessly. This lesson teaches designers to state the hypothesis first, assign players at random, estimate how many players are needed, understand “statistically significant” correctly, avoid four common traps, and know when a playtest should replace an A/B test.",
    goals: [
      "Write the hypothesis, primary metric and guardrail metrics before running an experiment",
      "Roughly estimate how many players each group needs and how many days to run",
      "Explain “statistically significant” in plain words and say what it does not mean",
      "Recognise when A/B testing is the wrong tool and choose another, such as an observed playtest"
    ],
    body: `
<h3>The phenomenon: “the new version is much better” after one week</h3>
<p>A team reworks the opening tutorial. The next week, the share of new players finishing chapter 1 rises from 40% to 45%. But that same week brought a new ad campaign and a public holiday. Did the number rise because of the tutorial, the ads, the holiday, or luck? Comparing “before and after” cannot answer that.</p>
<p>An <b>A/B test</b> (researchers call it an online controlled experiment) solves exactly this: two groups of players play at the same time, identical in every way except one thing. If the two groups differ clearly, that one difference is the most trustworthy cause.</p>

<h3>Three components: hypothesis, two groups, random assignment</h3>
<ul>
<li><b>A hypothesis written first.</b> Use the template: “If we [change], then [metric] will [rise/fall by about how much], because [reason about players]”. The “because” part forces you to think like a designer. Without a hypothesis, you will pick the nicest number after looking.</li>
<li><b>Control group and variant group.</b> The control group (group A) plays the current version. The variant group (group B) plays the version with the change. Both groups run over the same period, so a holiday or an ad campaign affects them equally.</li>
<li><b>Random assignment.</b> The server flips a coin for each new player to place them in A or B. Do not let players choose: if the people who pick the new version are the more eager ones, you are comparing two kinds of people, not two designs.</li>
</ul>
<p>Lock in two kinds of metrics beforehand: the <b>primary metric</b> (one number that decides the winner, such as the chapter 1 completion rate) and <b>guardrail metrics</b> (things that must not get worse, such as the day-7 return rate or crashes).</p>

<h3>Why you need enough players: intuition first, formula second</h3>
<p>Flipping a coin 10 times and getting 7 heads is normal; flipping it 1,000 times and getting 700 means the coin is almost certainly biased. With few players, two identical groups can still differ by a few points purely by chance. The size of this “noise from luck” is called the <b>standard error</b>. For rates, you only need a spreadsheet to compute it:</p>
<p>Standard error of the difference = sqrt( p<sub>A</sub>(1 − p<sub>A</sub>) / n<sub>A</sub> + p<sub>B</sub>(1 − p<sub>B</sub>) / n<sub>B</sub> ), where p is the rate and n the number of players in each group.</p>
<p><b>Example:</b> you hope the chapter 1 completion rate rises from 40% to 43%. If each group has only 500 players: sqrt(0.40 × 0.60 / 500 + 0.43 × 0.57 / 500) ≈ 0.031, about 3.1 percentage points. The difference you hope for (3 points) is only about one unit of noise. You cannot tell a real effect from luck.</p>
<p><b>Estimating how many players you need.</b> The book by Kohavi, Tang and Xu (2020) gives a quick rule: players per group ≈ 16 × p(1 − p) / d², where d is the smallest difference you want to detect. Here p ≈ 0.415 (between 40% and 43%) and d = 0.03: 16 × 0.415 × 0.585 / 0.0009 ≈ 4,300 players per group. This is an <b>approximate</b> figure, matching the usual conventions (the 5% level and roughly 80% chance of detection); a sample size calculator will give a slightly different number (about 4,200), but of the same size. The thing to remember: to detect a difference half as large, you need four times as many players.</p>

<h3>What “statistically significant” means, and what it does not</h3>
<p>In plain words: <b>if the two versions were really the same, a gap this large would rarely appear just by luck</b> (the usual threshold is less than 5% of the time). A quick reading: divide the difference by the standard error; if you get about 2 or more, it is usually called significant at the 5% level.</p>
<p>It does <b>not</b> mean:</p>
<ul>
<li>“There is a 95% chance B is better.” The 5% describes the data under the assumption of no difference, not the probability that your hypothesis is true.</li>
<li>“The difference is large and important.” With millions of players, a 0.1-point gap can be statistically significant yet not worth the effort.</li>
<li>“It holds for every player group.” The result is an average; smaller groups inside it may differ.</li>
<li>“Not significant means the two versions are the same.” You may simply not have had enough players to see it.</li>
</ul>
<p>So report a <b>confidence interval</b> as well: the difference ± about 2 standard errors. “B beats A by 0.9 to 5.1 points” says far more than “B wins”.</p>

<div class="case"><b>Case study: Bing's ad headlines</b><p>Kohavi and Thomke (Harvard Business Review, 2017) and the book by Kohavi, Tang and Xu tell this story: in 2012, a Bing employee proposed lengthening ad headlines by merging in text from the line below. The idea sat in the backlog for months because nobody thought it mattered. When it was finally A/B tested, revenue rose so abnormally that the system raised a “too good to be true” alert. The team looked for bugs, found none, and replicated the experiment several times. The result held: revenue rose about 12%, according to the book more than 100 million USD a year in the US alone, without hurting the key user-experience metrics. Lessons: intuition about the value of an idea is often wrong; results that look too good must be doubted first; guardrail metrics are what let you trust the primary number.</p></div>

<h3>Four traps that lead to wrong conclusions</h3>
<ol>
<li><b>Peeking and stopping early.</b> Opening the dashboard every day and stopping as soon as B leads is the surest way to a false “win”. Results bounce up and down; if you stop when they look good, you are picking the lucky moment. Lock in the number of players and days beforehand, and only conclude when you have them.</li>
<li><b>The novelty effect.</b> Existing players click a new button out of curiosity, then get bored; in week one B rises, by week three it is back to normal. Run for one or two full weeks and look at new players separately.</li>
<li><b>Testing too many things at once</b> (multiple comparisons). If you compare 20 metrics or 20 subgroups, each with a 5% chance of being “significant” by luck, the chance of at least one false “win” is 1 − 0.95<sup>20</sup> ≈ 64%. Choose one primary metric in advance; findings in small subgroups are only hints for the next experiment.</li>
<li><b>Confusing correlation with causation.</b> “Players who join a guild play three times longer” does not mean forcing everyone into a guild will keep them; perhaps only people who already love the game join guilds. Observational data only suggests; only an experiment with random assignment can isolate the cause.</li>
</ol>

<h3>When A/B testing is the wrong tool</h3>
<ul>
<li><b>Small games with few players.</b> With 300 new players a week, it would take many months to reach the 8,600 players of the example above; 8 observed playtest sessions will tell you more.</li>
<li><b>Core feel.</b> Hit-stop on a strike, the jump arc, button latency: an average does not tell you whether players find it satisfying. Playtest and watch their faces (see the lesson “Game feel: controls and juice”).</li>
<li><b>Vision decisions.</b> A/B testing optimises what exists; it does not find new directions.</li>
<li><b>Groups that affect each other.</b> In a multiplayer game, changing market prices for group B spills over to group A through trading.</li>
<li><b>Changes that could harm</b> real players.</li>
</ul>
<p>Best is to combine two kinds of evidence: <b>numbers tell you what happened, observation tells you why</b>. If B wins, watch a few B players to understand the reason; if B loses, interview players to learn where they got stuck. The lessons “Methodical playtesting and reading data” and “Reading players: emotion, behaviour and words” are the other half of this lesson.</p>

<div class="deep">
<h3>Why our brains fool us with numbers: the deeper view</h3>
<p><b>Seeing patterns in noise.</b> The human brain finds patterns even where there are none: a chart rising three days in a row looks like a trend, even if it is just random fluctuation. The standard error tells you how big normal fluctuation is.</p>
<p><b>Regression to the mean.</b> You fix the level with the highest quit rate last week, and next week it improves: partly because of the fix, partly because last week was unusually bad. Without a control group, every change looks like it worked.</p>
<p><b>Twyman's law.</b> The book by Kohavi and colleagues cites a familiar saying among analysts: any figure that looks interesting or different is usually wrong. A result that looks too good must be checked for logging errors, assignment errors and counting errors before you believe it.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“The data will speak for itself.”</b> Without a question asked beforehand, data will answer whatever you want to hear.</li>
<li><b>“A/B testing makes designers unnecessary.”</b> A/B testing only chooses between options that designers came up with.</li>
<li><b>“Not significant means failure.”</b> Knowing a change is not worth making is also valuable.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Fast or sure:</b> a short run decides early but is prone to the novelty effect; a long run is surer but keeps half the players on a possibly worse version.</li>
<li><b>Small or large differences:</b> testing a bold change needs few players to see a difference; testing a small tweak needs a great many.</li>
</ul>
<h3>Ethics of experimenting on players</h3>
<p>An A/B test is a test on real people. Do not test what you would not dare make public: different prices for vulnerable people, fake countdown timers. Always have a guardrail metric for players' long-term interests, not just revenue. The lesson “The ethics of using psychology: persuasion or manipulation” has an A/B example where the version that won in week one lost after a month.</p>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: one A/B test from start to finish</h3>
<ol>
<li><b>Write the hypothesis</b> using “if… then… because…”, with the smallest difference worth acting on.</li>
<li><b>Choose one primary metric and two to three guardrail metrics</b>, writing an acceptable threshold for each guardrail.</li>
<li><b>Estimate the sample size</b> with the rule 16 × p(1 − p) / d², then divide by the number of new players per day; round up to full weeks.</li>
<li><b>Check the assignment:</b> run for the first day and see whether the two groups have nearly the same number of players. A large imbalance means an assignment bug.</li>
<li><b>Do not peek to decide.</b> Look only to catch serious bugs.</li>
<li><b>Read the result</b> with the difference, the standard error and the confidence interval; check the guardrails.</li>
<li><b>Watch a few players from each group</b> to understand why.</li>
<li><b>Record the decision</b> in the experiment log, even when there is no result.</li>
</ol>
<h3>Worked example: “North Wind Pass”</h3>
<p>Hypothetical game: an action RPG on PC and phones, with about 630 new players a day. Many quit at the first boss because they have not learned to dodge. Hypothesis: “If we add a short, safe dodge practice fight just before the first boss, the chapter 1 completion rate will rise from 40% to at least 43%, because players will reach the boss already knowing how to dodge”. Guardrails: day-7 return must not drop by more than 1 point; time to reach the boss must not increase by more than 1 minute.</p>
<p>Sample size: about 4,300 players per group, so about 8,600 players, divided by 630 players a day ≈ 13.7 days. The team runs a round 14 days (two full weeks) and gets about 8,800 players.</p>
<table><tr><th>Metric</th><th>A: old version</th><th>B: with dodge practice</th></tr>
<tr><td>Players</td><td>4,400</td><td>4,400</td></tr>
<tr><td>Completed chapter 1</td><td>1,760 (40.0%)</td><td>1,892 (43.0%)</td></tr>
<tr><td>Returned on day 7</td><td>792 (18.0%)</td><td>774 (17.6%)</td></tr>
<tr><td>Time to first boss</td><td>9 minutes</td><td>9 minutes 40 seconds</td></tr></table>
<h3>Breakdown</h3>
<ul>
<li><b>Standard error:</b> sqrt(0.40 × 0.60 / 4,400 + 0.43 × 0.57 / 4,400) = sqrt(0.000110) ≈ 0.0105, or 1.05 points.</li>
<li><b>Difference divided by standard error:</b> 3.0 / 1.05 ≈ 2.9, greater than 2: significant at the 5% level. Confidence interval: 3.0 ± 1.96 × 1.05 ≈ 0.9 to 5.1 points.</li>
<li><b>Guardrails:</b> day 7 drops 0.4 points, within the 1-point threshold; time rises 40 seconds, within the 1-minute threshold.</li>
<li><b>Trap avoided:</b> on day two, with only about 630 players per group, B led 46% to 40% and looked “significant” (6 / 2.8 ≈ 2.2). Had they stopped then, the team would have reported twice the real gain.</li>
<li><b>Second trap:</b> someone splits 12 subgroups and finds B up 9 points among tablet players. With 12 comparisons, the chance of at least one false result is 1 − 0.95<sup>12</sup> ≈ 46%. Record it as a hint, not a conclusion.</li>
<li><b>Decision:</b> keep version B. Review 6 recordings of B players to make sure they really dodge at the boss.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Running an experiment without writing a hypothesis first</li><li>Stopping as soon as version B leads</li><li>Reporting “B wins” without a confidence interval</li><li>Digging through subgroups until a nice result turns up</li><li>Looking only at revenue, with no guardrail metrics</li><li>Using A/B tests for games with too few players or for hand feel</li></ul>
<h3>Professional checklist</h3>
<ul><li>There is an “if… then… because…” hypothesis and a difference worth acting on</li><li>One primary metric, guardrail metrics with thresholds</li><li>Sample size and number of days fixed in advance, in full weeks</li><li>Random assignment, with the two groups checked for balance</li><li>The result has a standard error and a confidence interval</li><li>Players were observed to understand why</li><li>An ethics review was done before running</li></ul>
</div>`,
    takeaways: [
      "Write the hypothesis, primary metric and guardrail metrics before running; assign players at random to two groups running at the same time",
      "Detecting small differences needs many players: halve the difference and you need four times as many",
      "“Statistically significant” only says the gap is unlikely to be luck; it does not say the difference is large or holds for every group",
      "Small games, hand feel and vision decisions call for observed playtests instead of A/B tests"
    ],
    exercise: "Pick a change you want to make in your game. Write an “if… then… because…” hypothesis, choose one primary metric and two guardrail metrics, and estimate the players per group with the rule 16 × p(1 − p) / d² and the number of days to run. If your game does not have enough players, write a replacement playtest plan.",
    quiz: [
      { q: "The current rate is about 50% and you want to detect a 5-point difference. By the rule 16 × p(1 − p) / d², roughly how many players does each group need?", o: ["About 400 players", "About 3,200 players", "About 1,600 players", "About 800 players"], e: "16 × 0.5 × 0.5 / 0.05² = 4 / 0.0025 = 1,600 players per group. It is an approximate figure to know the scale, not an exact number." },
      { q: "How should “the result is statistically significant at the 5% level” be understood?", o: ["There is a 95% certainty that B beats A", "If no real gap, a gap this size is rarely luck", "The gap is big enough to ship to the main game now", "Version B is better for every small player group"], e: "Statistical significance only says the gap would rarely appear by luck if the two versions were the same. It does not measure size, is not the probability that B is better, and says nothing about each group." },
      { q: "The team opens the dashboard every morning and plans to stop as soon as B leads clearly. What is the main problem?", o: ["Picks a lucky moment and claims a false win", "Players will realise they are being tested on", "The server has to compute more than usual", "Version A loses out by running longer than B"], e: "Results fluctuate; stopping when they look good picks the lucky moment. Fix the number of players and days in advance and only conclude when you have them." },
      { q: "An indie game with 200 new players a week wants to tune the hit-stop on a strike. Which approach fits best?", o: ["Run an A/B test for half a year to be very sure", "Survey every current player about it", "Observed playtests with a few small groups", "Change it now and check next week's quit rate"], e: "With few players an A/B test takes too long, and hand feel does not show clearly in an average. Observed playtests tell you whether players find it satisfying." },
      { q: "In week one the version with a new button is up 6 points; by week three it is only a little over 1 point. What is the most likely reason?", o: ["The random assignment was broken", "The novelty effect has worn off", "The week-three sample is too large to trust", "The guardrail metrics pulled the result down"], e: "Existing players clicked out of curiosity and then got bored. Run long enough and look at new players separately to see the real effect." }
    ]
  },

  // ───────────────────────── xh1 ─────────────────────────
  xh1: {
    time: "50 min",
    title: "Players in the short-video era: reading trends properly",
    summary: "A viral infographic claims short video has “reprogrammed players' dopamine”, so games must shorten the time to fun, use a casual shell over a deeper core, and boost multi-sensory feedback. This lesson separates the useful parts from the overstated ones, brings counter-examples, teaches a way to read any industry trend, then applies it to action RPGs and horror.",
    goals: [
      "Point out the useful and the overstated parts of a popular trend claim",
      "Briefly explain the real role of dopamine and why the “8-second goldfish attention span” is baseless",
      "Use five questions to read any trend and translate it into a hypothesis for your own game",
      "Design the opening of an action RPG or horror game to reach a meaningful moment quickly without killing depth"
    ],
    body: `
<h3>The phenomenon: one infographic speaking for the whole industry</h3>
<p>A viral infographic has this gist: short video and AI have “reprogrammed players' dopamine”; today's players are impatient, delete a game if the first 30 seconds are dull, want rewards instantly without thinking, and play in 2–5 minute fragments. So games must rest on three pillars: shorten the <b>time to fun</b>, build a <b>casual shell with a mid-core core</b> (easy at first, depth unlocked later), and optimise <b>game feel</b> with multi-sensory feedback.</p>
<p>After reading it, many newcomers will want to cut every slow part of their game's opening. Hold on. This infographic has some genuinely useful parts, some overstated ones, and some that are only true for one group of players on one platform. The skill to learn here is not memorising three pillars but <b>reading a trend properly</b>.</p>

<h3>The true and useful parts</h3>
<ul>
<li><b>Time to fun is worth measuring.</b> Count the seconds from pressing “Start” to the first time the player does something meaningful: lands a hit, dodges, solves a small puzzle. Many games let logos, an intro movie, character creation and tutorial text fill the first few minutes without anyone measuring it.</li>
<li><b>Early drop-off is real, especially on phones.</b> Many analytics company reports show that most people who install a mobile game do not come back after a few days. The exact figures vary by genre and source, but the overall direction is fairly consistent: the first minute and the first day matter a lot.</li>
<li><b>An easy shell over a deep core is an old and good idea.</b> The phrase “easy to learn, hard to master” is often attributed to Nolan Bushnell, the founder of Atari, from the arcade era. The group of mobile games often called hybrid-casual does exactly this: one-finger controls like a casual game, with upgrade systems and deeper roguelite play underneath; Archero (2019) is often mentioned as an early example. Vampire Survivors lets players control only movement, is fun almost immediately, yet its weapon and upgrade combinations are deep enough for dozens of hours of play.</li>
<li><b>Satisfying feedback gives actions their feel.</b> Screen shake, hit-stop, sound, particles: the industry has discussed this at length since Steve Swink's book Game Feel (2008) and the talk “Juice It or Lose It” (GDC Europe 2012). See also the lesson “Game feel: controls and juice”.</li>
</ul>

<h3>The overstated parts</h3>
<ul>
<li><b>“Reprogramming dopamine” is pop science, not science.</b> Dopamine is not a “pleasure chemical”. Research by Schultz, Dayan and Montague (1997) showed that dopamine cells respond strongly to <b>deviations from prediction</b>: a reward arriving better than expected. Berridge and Robinson (1998) distinguished <b>wanting</b> (the urge that pulls you toward something) from <b>liking</b> (the pleasant feeling of having it), and argued that dopamine is tied more to “wanting”. There is no evidence that short video “reprograms” this system the way the infographic claims. Studies of short video and attention are so far mostly correlational, with mixed results.</li>
<li><b>“Less focused than a goldfish” is baseless.</b> The “8 seconds” figure spread after a 2015 report by Microsoft Canada's Consumer Insights team, but that figure was quoted from an outside statistics aggregator site, not from the report's own research. The BBC (2017) and many others traced the source and found no basis; nor is there evidence that goldfish have a particularly short attention span. If someone quotes this figure, treat it as a sign they have not checked their sources.</li>
<li><b>“Today's players” are not one person.</b> The same person may scroll short videos while waiting for the bus and play a 100-hour RPG at the weekend. Session length and patience differ hugely between phones and consoles, between quick casual games and RPGs, between new players and veterans. A statement about “all players” is almost certainly wrong for many groups.</li>
</ul>

<div class="case"><b>Case study: three games with slow or demanding openings that still succeeded</b><p><b>Elden Ring (2022)</b> puts players into combat very early, but the first boss fight is almost certainly lost, guidance is sparse and mostly optional; the game is not easy at all, yet it sold more than 20 million copies. Lesson: <b>getting to action quickly does not mean being easy</b>. <b>Baldur's Gate 3 (2023)</b> has a character creator many people spend a very long time in, and dense turn-based combat rules from Dungeons & Dragons, yet it won Game of the Year at The Game Awards 2023. <b>Death Stranding (2019)</b> has slow opening hours with many cutscenes and was criticised by many as hard to get into; yet it found a player base large and loyal enough to get a sequel in 2025. These three games did not “miss the trend”; they chose the right players, and those players were willing to be patient because they knew what they would get.</p></div>

<h3>How to read any trend: five questions</h3>
<ol>
<li><b>Who says it, and what do they gain?</b> A company selling ad services, a course, or a page that needs shares all have reasons to speak louder than the truth.</li>
<li><b>What is the evidence?</b> Are there figures, where do they come from, how were they measured? “Research shows” without naming the research is not yet evidence.</li>
<li><b>True for which group, which platform?</b> Most claims about “today's players” are really about free-to-play phone games, where players have paid nothing and deleting a game costs nothing.</li>
<li><b>What are the counter-examples?</b> If many successful games do the opposite, the claim is only partly true.</li>
<li><b>What does it mean for my game?</b> Translate the slogan into a testable hypothesis. For example: “If my players hit the first monster within 90 seconds, the share who finish level 1 will rise”.</li>
</ol>

<h3>Applying it to action RPGs and horror</h3>
<p><b>Action RPGs:</b> give players a meaningful action very early, the first strike, the first dodge, but keep depth for later: stat systems, crafting and a dense story can wait. A long character creator can move to after the first level, or offer a quick pick with tweaks later. World-introduction text can be scattered into objects instead of packed into one screen (see the lessons “Openings and worldbuilding: pulling players into the journey” and “Game UX: onboarding and readability”).</p>
<p><b>Horror:</b> fear needs time to build. If you cut every slow stretch to get “instant action”, you kill exactly what players came for. Resident Evil 7 (2017) has players explore the abandoned house for quite a while before any real threat appears. For horror, turn “time to fun” into <b>“time to the first meaningful feeling”</b>: a sound in the wrong place, a figure glimpsed, a door that was open and is now shut. Unease can arrive within the first few dozen seconds, even if the first fight comes many minutes later. That is the difference between deliberately slow and slow because nobody measured.</p>

<div class="deep">
<h3>Dopamine, “wanting” and “liking”: the deeper view</h3>
<p><b>Prediction error.</b> According to Schultz and colleagues (1997), when a reward arrives exactly as predicted, the dopamine response weakens; when the reward is better than predicted, the response is strong; when an expected reward is missing, the response dips below baseline. That is why random, surprising rewards pull so strongly, as the lesson “Rewards, expectation and habit” explained.</p>
<p><b>Wanting is not liking.</b> Berridge and Robinson argue that something can be strongly “wanted” without still being “liked”: people keep scrolling even when they are not enjoying it. This is where designers must be careful: designing only to create “wanting” without “liking” slides into manipulation.</p>
<p><b>Patience depends on expectation.</b> Players are patient with what they believe is worth it. Store screenshots, the trailer, the price, the genre name and friends' words all set expectations before the game starts. Someone who bought a full-price RPG is already willing to give it an hour; someone who downloaded a free game from an ad is not yet.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Fast to fun means cutting the whole opening.”</b> It means the opening must have something to do and to feel, not that it must be short.</li>
<li><b>“The more feedback the better.”</b> Shake, explosions and flashes on every action destroy hierarchy; important hits no longer stand out.</li>
<li><b>“A widely shared trend must be true.”</b> Virality measures how shareable something is, not how true.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Quick entry or deep understanding:</b> the earlier you push action, the less room there is to build the world and pose the story's questions.</li>
<li><b>Broad or the right players:</b> an opening built for fast skimmers can dilute the experience for a main player group that loves slow, immersive play.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: turning a trend into a design decision</h3>
<ol>
<li><b>Rewrite the claim</b> in your own words, split into separate points.</li>
<li><b>Score each point</b> with the five questions: who says it, evidence, which group, counter-examples, what it means for the game.</li>
<li><b>Keep the useful points and translate them into hypotheses</b> with measurable numbers.</li>
<li><b>Measure the current state:</b> write the timeline of the first ten minutes and the share of players remaining at each milestone.</li>
<li><b>Change as little as possible,</b> keeping what gives the game its identity.</li>
<li><b>Recheck</b> with playtests, or with an A/B test if you have enough players (see the lesson “A/B testing and drawing the right conclusions”), plus a guardrail metric for depth.</li>
</ol>
<h3>Worked example: “The Lantern Down the Well”</h3>
<p>Hypothetical game: a horror action RPG where the player carries a lantern down an ancient well beneath a village. The team measures the opening with 1,000 players on version 1, reworks it, then measures version 2 with another 1,000 players.</p>
<table><tr><th>Milestone</th><th>Version 1</th><th>Version 2</th></tr>
<tr><td>Intro movie</td><td>1 minute 30 seconds, unskippable</td><td>40 seconds, controllable from second 10</td></tr>
<tr><td>First meaningful feeling</td><td>Unclear</td><td>Second 25: knocking from the bottom of the well</td></tr>
<tr><td>Character creation</td><td>2 minutes 30 seconds, at the very start</td><td>Moved to after level 1, chosen through a mirror</td></tr>
<tr><td>First fight starts</td><td>Minute 7</td><td>1 minute 50 seconds</td></tr>
<tr><td>Players reaching the first fight</td><td>700 / 1,000 (70%)</td><td>900 / 1,000 (90%)</td></tr>
<tr><td>Players winning the first fight</td><td>640 / 1,000 (64%)</td><td>850 / 1,000 (85%)</td></tr></table>
<h3>Breakdown</h3>
<ul>
<li><b>Reaching the first fight:</b> up 90% − 70% = 20 percentage points, or 200 / 700 ≈ 29% more than version 1.</li>
<li><b>Time to action:</b> from 7 minutes down to 1 minute 50 seconds, but unease arrives at second 25, before the fight. The slowness is still there, but it is deliberate.</li>
<li><b>Depth guardrail:</b> 12 playtesters rated the “tension” of level 1 on a 1–5 scale: version 1 scored 3.1, version 2 scored 3.8. Fear was not traded for speed.</li>
<li><b>Caution:</b> the two versions were measured in two different weeks, so this is not an A/B test. If the ad channel changed between the weeks, part of the gap may come from different players. Next step: run an A/B test at soft launch.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Treating an infographic as a design rule</li><li>Quoting figures whose origin cannot be traced</li><li>Applying claims about free-to-play phone games to every platform</li><li>Cutting every slow stretch from a horror game</li><li>Adding noisy feedback to every action</li><li>Changing the opening without measuring before and after</li></ul>
<h3>Professional checklist</h3>
<ul><li>The claim has been scored with the five questions</li><li>At least two counter-examples have been found</li><li>You know your game's main player group and platform</li><li>There is a timeline of the first ten minutes with the rate at each milestone</li><li>You know when the first meaningful action and feeling happen</li><li>There is a depth guardrail metric when shortening the opening</li></ul>
</div>`,
    takeaways: [
      "Time to fun, an easy shell over a deep core, and satisfying feedback are useful ideas; “reprogrammed dopamine” and the “8-second goldfish brain” are overstated or baseless",
      "Dopamine is tied to prediction error and the feeling of “wanting”, not a pleasure switch that short video has rewired",
      "Read trends with five questions: who says it, what evidence, which group, counter-examples, what it means for my game",
      "Horror games measure the time to the first meaningful feeling; deliberately slow is different from slow because nobody measured"
    ],
    exercise: "Pick a trend claim you came across recently (an article, video or infographic). Rewrite each point, score it with the five questions, find two counter-examples, then translate one useful point into a hypothesis with numbers for your game. Write the timeline of that game's first ten minutes and mark the first meaningful action and the first meaningful feeling.",
    quiz: [
      { q: "According to research by Schultz and colleagues (1997), when do dopamine cells respond most strongly?", o: ["When a reward arrives exactly as guessed", "When a reward is better than was guessed", "When the player watches a very short video", "When the player is feeling very relaxed"], e: "Dopamine responds to prediction error: a reward better than expected gives a strong response, one exactly as expected gives a weaker one." },
      { q: "What basis does the figure “8-second attention span, worse than a goldfish” have?", o: ["Measured directly in experiments on goldfish", "It is the main finding of a brain study", "Quoted from outside, origin untraceable", "It was measured repeatedly with the same result"], e: "The figure spread after Microsoft Canada's 2015 report but was quoted from an outside aggregator site; people who traced it found no basis." },
      { q: "1,000 players: the old version has 700 reaching the first fight, the new one has 900. How much did the new version improve on the old one?", o: ["20 points, about 29% higher", "20 points, about 20% higher", "29 points, about 20% higher", "90 points, about 22% higher"], e: "90% − 70% = 20 percentage points; relative to the old version, 200 / 700 ≈ 29%. These are two different ways of saying it; state which one you are using." },
      { q: "How do you apply “shorten the time to fun” to a horror game correctly?", o: ["Put the first fight in the very first second", "Cut all the slow exploration at the start", "Add many surprise scares one after another", "Measure the time to the first real feeling"], e: "Fear needs time to build. What should come early is deliberate unease, not necessarily a fight." },
      { q: "When you meet a claim about “today's players”, which question best prevents misapplying it?", o: ["How many times has this claim been shared?", "Which group and platform is it true for?", "Is the author a very famous person?", "Is the claim presented really beautifully?"], e: "Most claims of this kind are about free-to-play phone games. Knowing the group and platform helps you decide whether it applies to your game." }
    ]
  }
});

// ───────────────────────── Practice ─────────────────────────
GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.da3 = {
  ex: { title: "Experiment plan and result for “North Wind Pass”", html: `
<table><tr><th>Item</th><th>Content</th></tr>
<tr><td>Hypothesis</td><td>If we add a dodge practice fight before the first boss, the chapter 1 completion rate rises from 40% to at least 43%, because players reach the boss already knowing how to dodge</td></tr>
<tr><td>Guardrails</td><td>Day-7 return drops by no more than 1 point; time to the boss rises by no more than 1 minute</td></tr>
<tr><td>Sample size</td><td>16 × 0.415 × 0.585 / 0.03² ≈ 4,300 per group; 630 new players a day → 14 days</td></tr>
<tr><td>Result</td><td>40.0% vs 43.0%; standard error ≈ 1.05 points; confidence interval 0.9 to 5.1 points</td></tr>
<tr><td>Decision</td><td>Keep version B; review recordings of 6 B players to understand why</td></tr></table>` },
  steps: [
    "Pick a change in your game and write an “if… then… because…” hypothesis",
    "Choose one primary metric and two guardrail metrics with thresholds",
    "Estimate the sample size with the rule 16 × p(1 − p) / d² and the number of days to run",
    "If you will not have enough players within a few weeks, write a replacement playtest plan",
    "Write down in advance how you will read the result and decide"
  ],
  fields: [["“If… then… because…” hypothesis and the difference worth acting on", "", 3], ["Primary metric · guardrail metrics and thresholds", "", 3], ["Sample size, new players per day, days to run (or replacement playtest plan)", "", 4], ["How to read the result and the decision for each case", "", 4]],
  check: ["The hypothesis has a “because” part about players", "There is only one primary metric, and guardrails have specific thresholds", "The sample size is calculated correctly and the days are rounded up to full weeks", "There is a plan for the win, loss and unclear cases"]
};
GD_EN.practice.xh1 = {
  ex: { title: "Scoring the infographic about players in the short-video era", html: `
<table><tr><th>Point</th><th>Evidence</th><th>Group, platform</th><th>Counter-example</th><th>What to keep for my game</th></tr>
<tr><td>Shorten the time to fun</td><td>Yes, from mobile early drop-off data</td><td>Strongest for free-to-play phone games</td><td>Death Stranding</td><td>First fight before minute 2</td></tr>
<tr><td>Short video reprograms dopamine</td><td>No; research mostly correlational</td><td>Claims to cover everyone</td><td>Players of 100-hour RPGs</td><td>Drop it</td></tr>
<tr><td>Easy shell, deep core</td><td>An old idea, shown by many games</td><td>Broad</td><td>Baldur's Gate 3 is hard to get into</td><td>Basic controls first, crafting later</td></tr></table>` },
  steps: [
    "Pick a trend claim and rewrite each point in your own words",
    "Score each point with the five questions",
    "Find at least two counter-examples",
    "Translate one useful point into a hypothesis with numbers for your game",
    "Write the timeline of the first ten minutes and mark the first meaningful action and feeling"
  ],
  fields: [["The claim, rewritten as separate points", "", 3], ["Five-question scoring table for each point", "", 6], ["Counter-examples and a hypothesis for your game", "", 4], ["Timeline of the first ten minutes, depth guardrail metric", "", 4]],
  check: ["Each point is scored separately, not the claim as a whole", "Evidence has a specific source or is marked as missing", "The hypothesis has a measurable number", "There is a guardrail metric for depth or emotion"]
};

// ───────────────────────── Guided exercises ─────────────────────────
GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.da3 = {
  ctx: "An action RPG gets about 630 new players a day. The team adds a dodge practice fight before the first boss and runs a 14-day A/B test with 4,400 players per group. The old version has 40.0% of players completing chapter 1, the new version 43.0%. Day-7 return is 18.0% and 17.6%. On day two, the new version once led 46% to 40%. Someone also split 12 subgroups and found the new version up 9 points among tablet players.",
  qs: [
    { q: "The standard error of the difference is about 1.05 points. How should the 3-point result be read?", o: ["Not significant, because 3 points is too small", "Significant, the ratio is about 2.9", "95% certain that the new version is better", "Need more players, it cannot be read yet"], e: "3.0 / 1.05 ≈ 2.9, greater than 2, so it is significant at the 5% level. But that is not a 95% probability that the new version is better." },
    { q: "What is the approximate confidence interval of the difference?", o: ["From 0.9 to 5.1 points", "From 2.0 to 4.0 points", "From 1.9 to 4.1 points", "From 0 to 6.0 points"], e: "3.0 ± 1.96 × 1.05 ≈ 3.0 ± 2.1, so from 0.9 to 5.1 points." },
    { q: "What if the team had stopped on day two when the new version led by 6 points?", o: ["The result would be more accurate for being faster", "No different, since the new version still wins", "They would report twice the real gain", "Players would realise they are being tested"], e: "Results fluctuate; day two was a lucky moment. The real gain is about 3 points, half as much." },
    { q: "How should the finding “up 9 points on tablets” be handled?", o: ["Build a separate tablet version right away", "Record it as a hint for a later experiment", "Throw out the whole experiment's result", "Report it as the main finding"], e: "With 12 comparisons, the chance of at least one false result is about 46%. It is only a hint." },
    { q: "Day-7 return fell from 18.0% to 17.6%. How should it be read?", o: ["The new version damaged player retention", "Cancel the new version since a metric got worse", "Guardrail metrics no longer need checking", "Within the 1-point threshold set in advance"], e: "The threshold set was a drop of no more than 1 point; 0.4 points is within it and also small compared with the noise." },
    { q: "What is the most sensible next step after keeping the new version?", o: ["Watch recordings of a few players to see why", "Turn off all guardrail metrics in the next test", "Rerun it exactly the same for a nicer result", "Add practice fights to every boss immediately"], e: "Numbers tell you what happened, observation tells you why. You need to know whether players really dodge at the boss or just got lucky." }
  ]
};
GD_EN.guided.xh1 = {
  ctx: "Your team is making a horror action RPG on PC. A colleague sends a viral infographic saying short video has reprogrammed dopamine and players delete a game if the first 30 seconds are dull, and proposes cutting all the slow exploration at the start of the game. Currently the first fight starts at minute 7, and only 70% of playtesters reach it.",
  qs: [
    { q: "What is the most sensible first response to your colleague?", o: ["Agree to cut it all, the trend is clear", "Ignore it, infographics are not worth reading", "Separate the points, check evidence and group", "Ask how many views the infographic has"], e: "The infographic has useful points and overstated ones. Separate them and score each before deciding." },
    { q: "How should the “reprogrammed dopamine” point be judged?", o: ["Pop science, with no real basis", "True, because dopamine is the pleasure chemical", "True only for people under 25", "Proven by scans of human brains"], e: "Dopamine is tied to prediction error and the feeling of “wanting”. There is no evidence that short video reprograms it in the way claimed." },
    { q: "Why should this game not cut all its slow exploration?", o: ["Because redoing the opening costs too much", "Because fear needs time to build up", "Because PC players never quit games", "Because slow parts help hide graphics bugs"], e: "In horror, deliberate slowness is a tool for building tension. Cutting it all kills what players came for." },
    { q: "Which point from the infographic is most worth keeping for this game?", o: ["Sessions must be under five minutes", "Rewards must come without any thinking", "There must be a scare in the first 30 seconds", "Measure the time to a meaningful moment"], e: "Measuring the time to the first meaningful action and feeling is useful for every genre, horror included." },
    { q: "How should the opening be reworked?", o: ["An odd sound early, first fight before minute 2", "Cut the intro movie and start fighting at second 1", "Leave it alone, since PC players are patient", "Add screen shake to every single step"], e: "Early unease keeps the horror pacing; an earlier first fight gives players a meaningful action." },
    { q: "After the rework, which metric shows whether depth was lost?", o: ["Number of times the infographic was shared", "The game's loading time when first opened", "Tension score rated by playtesters", "Number who watched the whole intro"], e: "Shortening the opening needs an emotional guardrail metric; the level 1 tension score shows whether fear was traded away." }
  ]
};

// ───────────────────────── Further reading ─────────────────────────
GD_EN.references = GD_EN.references || {};
GD_EN.references.da3 = {
  play: ["Open an online game you have played for a long time and note interface changes you suspect are being A/B tested", "Pick two games of the same genre and compare how each teaches dodging before the first boss"],
  read: ["Trustworthy Online Controlled Experiments – Ron Kohavi, Diane Tang, Ya Xu (2020)", "The Surprising Power of Online Experiments – Ron Kohavi, Stefan Thomke (Harvard Business Review, 2017)", "Statistics Done Wrong – Alex Reinhart (2015)", "Games User Research – Drachen, Mirza-Babaei, Nacke (eds.)"]
};
GD_EN.references.xh1 = {
  play: ["Vampire Survivors (fun almost immediately, depth from upgrade combinations)", "Elden Ring (combat early, but not easy)", "Resident Evil 7 (a deliberately slow opening)", "A hybrid-casual phone game: write the timeline of its first five minutes"],
  read: ["What is the role of dopamine in reward – Kent Berridge, Terry Robinson (1998)", "A neural substrate of prediction and reward – Schultz, Dayan, Montague (1997)", "Game Feel – Steve Swink (2008)", "The Gamer's Brain – Celia Hodent"]
};

// ───────────────────────── Sources ─────────────────────────
GD_EN.sourceCatalog = Object.assign(GD_EN.sourceCatalog || {}, {
  dbKohavi: { t: "Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (book, Cambridge University Press)" },
  dbReinhart: { t: "Statistics Done Wrong: The Woefully Complete Guide (book)" },
  dbMsAttention: { t: "Attention Spans (Consumer Insights report)" }
});

GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  da3: { note: "The rule 16 × p(1 − p) / d² is the quick estimate given in the book by Kohavi, Tang and Xu, matching the 5% level and roughly 80% chance of detection; sample size calculators give slightly different numbers. Bing's gain of about 12% and more than 100 million USD a year follows the book and the HBR article. The “North Wind Pass” numbers are illustrative and have been recalculated." },
  xh1: { note: "The infographic is summarised, not reproduced. Research on short video and attention is recent and mostly correlational; check the latest reviews. Mobile game retention rates vary by genre and source, so the lesson gives no figure. Information about Elden Ring, Baldur's Gate 3, Death Stranding, Resident Evil 7, Archero and Vampire Survivors is public; sales figures may have changed. The “The Lantern Down the Well” numbers are illustrative and have been recalculated." }
});
