// English content: reading data for designers, on the main path.
// da1, da2 (stage 4, required for every specialisation). Load before i18n.js.
window.GD_EN = window.GD_EN || {};

GD_EN.lessons = GD_EN.lessons || {};
Object.assign(GD_EN.lessons, {
  // ───────────────────────── da1 ─────────────────────────
  da1: {
    time: "50 min",
    title: "What to measure: from a design question to the events you log",
    summary: "The Methodical playtesting and reading data lesson introduced funnels, retention and an event catalogue. This lesson teaches designers to build their own measurement plan: go from a design question to metrics and then to exactly the events you need to log, name events and their parameters, separate vanity metrics from metrics that drive decisions, use leading metrics and guardrail metrics, log only the minimum data, and combine numbers with playtests.",
    goals: [
      "Turn a design question into hypotheses, metrics and a list of events to log",
      "Write an event table with name, when it fires, parameters and the question each event answers",
      "Tell vanity metrics from metrics that drive decisions, and leading metrics from lagging ones",
      "Set guardrail metrics and keep data to the minimum you need"
    ],
    body: `
<h3>The phenomenon: “just log everything, we'll figure it out later”</h3>
<p>A team making an action RPG is about to open a wide playtest. The programmer asks the designer which events to log; the designer says “log everything, we'll look at what we need later”. Three weeks on, the data store holds more than two hundred event types. When the team asks “why do so many people quit at the second boss?”, nobody can answer: the death event does not record which attack killed the player, the boss-entry event does not record which attempt it was, and no event tells you whether players walked away right after losing or went to play somewhere else.</p>
<p>Logging more does not mean knowing more. In-game data (telemetry, the events a game sends back on its own when the player does something) is only useful when it is designed to answer a question. The designer owns the question, so the designer must plan the measurement, not hand it all to a programmer or an analyst.</p>

<h3>Start from the question: question → hypotheses → metrics → events</h3>
<p>A good measurement plan follows four steps, each narrower than the last:</p>
<ol>
<li><b>Design question:</b> something you genuinely need answered to make a decision. “Do players like the game?” is too broad. “Why do players quit at the second boss?” is narrow enough to act on.</li>
<li><b>Hypotheses:</b> the possible causes. Write at least three, because the first hypothesis you think of is usually the one you want to be true. For example: the boss is too hard; players arrive with a character that is still weak; the respawn point is far away, so every loss means a long walk back; one attack is hard to read.</li>
<li><b>Metrics:</b> numbers that tell the hypotheses apart. Win rate per attempt, which attack killed the player, character level on entering the fight, time from the respawn point to the boss door.</li>
<li><b>Events to log:</b> what the game must send back to compute those metrics, and only that.</li>
</ol>
<p>A quick test: for each metric, ask “if this number comes out high, what do we do; if it comes out low, what do we do?”. If both cases lead to the same action, or to no action, that metric does not need measuring yet.</p>

<h3>Naming events and parameters</h3>
<p>An <b>event</b> is one row of data recording something that happened; <b>parameters</b> are the information attached to it, such as the boss ID, which attempt it was, the result. A few conventions keep data usable for a long time:</p>
<ul>
<li><b>Names in an “object_action” pattern</b>, lower case, joined by underscores: <code>boss_started</code>, <code>boss_ended</code>, <code>player_died</code>. The whole team uses one pattern.</li>
<li><b>Merge rather than split:</b> one <code>boss_ended</code> event with a <code>result</code> parameter (win, death, quit) beats three separate events: easier to compare, harder to forget a branch.</li>
<li><b>Common parameters on every event:</b> anonymous player ID, session ID, build version, timestamp, platform. Without the build version you cannot compare before and after an update.</li>
<li><b>Write the definition down:</b> does <code>boss_started</code> fire when the fog gate closes, or when the boss starts to move? It must be clear enough that two programmers produce the same result.</li>
<li><b>Do not rename after release:</b> renaming cuts off the history of the data.</li>
</ul>

<h3>Vanity metrics and metrics that drive decisions</h3>
<p>In The Lean Startup (2011), Eric Ries calls the numbers that only go up and make the team feel good <b>vanity metrics</b>. In games these are usually total downloads, total hours played, total matches. They almost always rise, so they never tell you something is wrong.</p>
<p><b>Actionable metrics</b>, the ones that drive decisions, are usually a rate, tied to one specific place in the game, and comparable between two groups or two versions.</p>
<table><tr><th>Vanity</th><th>Drives decisions</th></tr>
<tr><td>Total number of times boss 2 was defeated</td><td>Boss 2 win rate by attempt number</td></tr>
<tr><td>Total hours played across the playtest</td><td>Median time to clear each level</td></tr>
<tr><td>Number of events logged per day</td><td>Percentage of players who quit right after a loss</td></tr></table>

<h3>Leading and lagging metrics</h3>
<p><b>Lagging metrics</b> are the outcomes you really care about but only learn about late: the share still playing after 7 or 30 days, the store rating. <b>Leading metrics</b> change early and are related to that outcome: the rate of beating boss 2 in the first session, the number of attempts before winning. Leading metrics tell you quickly whether a change is heading the right way; lagging metrics confirm that this direction really leads to the outcome. The link between the two must be checked with data, not assumed.</p>

<h3>Guardrail metrics: what must not get worse</h3>
<p>Every change targets one main metric. <b>Guardrail metrics</b> are the things that must not get worse while the main metric improves. The book Trustworthy Online Controlled Experiments (Kohavi, Tang, Xu, 2020) uses this idea for experiments on digital products. In games: make boss 2 easier to reduce quitting, but the first-attempt win rate must not go above the level the team has set, because the feeling of overcoming a hard boss is part of the game; add rewards to improve retention, but complaints about grinding must not rise. Write the guardrail metrics <b>before</b> you look at the results, so you cannot explain them away afterwards.</p>

<h3>Minimal data and privacy</h3>
<p>Every data field is a responsibility. The European Union's General Data Protection Regulation (GDPR) has a principle of <b>data minimisation</b>: collect only what you need for the stated purpose. It is a good habit in every market:</p>
<ul>
<li>Use a random player ID; do not log names, email addresses or phone numbers.</li>
<li>Do not log chat content or the player's real-world location; the position inside the level is enough.</li>
<li>Set a retention period for raw data; tell players clearly what the game logs and why.</li>
<li>Games played by children need more care; laws differ by country and change often, so ask whoever handles legal matters.</li>
</ul>
<p>The design question is the filter: an event that serves no question is not logged.</p>

<h3>Numbers say “what”, playtests say “why”</h3>
<p>Data from thousands of people tells you <b>what</b> happens and <b>where</b>: 46% of deaths at boss 2 come from one attack. It does not tell you <b>why</b>: do players not see the attack, see it but not understand how to dodge, or is the dodge button laggy? Five playtesters, observed and questioned the right way (the Reading players: emotion, behaviour and words lesson), will answer that. The working loop: numbers point to the place, the playtest explains, you fix, and the numbers check again.</p>

<div class="case"><b>Case study: Replica Island and a few simple events</b><p>Replica Island is a platformer for Android developed by Chris Pruett. In the article “Hot Failure: Tuning Gameplay With Simple Player Metrics” (Gamasutra, 2010), he describes how the game sent back only a few very simple kinds of events, mainly where players died and when they completed a level. Plotting the deaths on a map of each level, he saw places where deaths clustered, which pointed to problem sections of the design, and he fixed those levels in an update. The lesson: a few events chosen for the right question are worth more than hundreds of events logged for completeness.</p></div>

<div class="deep">
<h3>Why starting from the question works: a deeper look</h3>
<p><b>Goal, question, metric.</b> Software engineering has a method called Goal-Question-Metric (Basili and colleagues, 1994): write the goal, break it into questions, and only then choose metrics that answer those questions. Google has the HEART framework (Rodden, Hutchinson, Fu, 2010) with a similar idea: goals, signals, then metrics. Both fight the habit of measuring what is easy to measure instead of what you need to know.</p>
<p><b>When a metric becomes a target.</b> Goodhart's law says that when a number is turned into a target, people find ways to push it up, and it stops reflecting what it used to measure. A team told to “increase daily play time” may add waiting times and long walking sections: the number rises, the game gets worse. That is why a main metric always needs guardrail metrics alongside it.</p>
<p><b>Data has biases too.</b> You only see what you chose to log. Log only deaths and you will not see players who leave mid-level without ever dying.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Log everything to be safe.”</b> Logging more slows analysis and raises privacy risk, and you still lack the exact parameter you need.</li>
<li><b>“With data, we don't need playtests.”</b> Numbers tell you where; only observation tells you why.</li>
<li><b>“If the leading metric rises, the outcome will rise.”</b> Sometimes the boss clear rate goes up and players still quit later for another reason.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Detailed or lean logging:</b> logging position every second gives a beautiful path map but costs a lot; logging key moments (death, level clear, quit) is cheaper and usually enough.</li>
<li><b>Adding events early or late:</b> add them late and you lose the data from your first players; add them too early and you easily log things nobody uses later.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: a measurement plan for one question</h3>
<ol>
<li><b>Write the design question</b> and the decision it leads to.</li>
<li><b>Write at least three hypotheses</b>, each with “if this is true, what the numbers will look like”.</li>
<li><b>Choose the main metric, a leading metric and guardrail metrics</b>, with action thresholds.</li>
<li><b>Write the event table:</b> name, when it fires, parameters, the question it answers. Strike out every row that answers no question.</li>
<li><b>Review privacy:</b> remove every field that could identify a real person.</li>
<li><b>Play the build and check the data</b> before release.</li>
<li><b>Schedule a playtest</b> to explain what the numbers point to.</li>
</ol>
<h3>Worked example: “Ember Seal of the Ash Forest”</h3>
<p>Hypothetical game: a top-down action RPG. Question: <b>why do players quit at the second boss, the Ash Spider Mother?</b> Event table:</p>
<table><tr><th>Event name</th><th>When it fires</th><th>Parameters</th><th>Question it answers</th></tr>
<tr><td>boss_started</td><td>The fog gate closes behind the player</td><td>boss_id, attempt_no, player_level, potion_count</td><td>Do players arrive while still weak? How many attempts?</td></tr>
<tr><td>boss_ended</td><td>The fight ends for any reason</td><td>boss_id, attempt_no, result, duration_s, boss_hp_left_pct</td><td>Win rate per attempt, which phase do they lose in?</td></tr>
<tr><td>player_died</td><td>The character's health reaches 0</td><td>zone_id, source_attack_id, x, y</td><td>Which attack kills most, does it drop with retries?</td></tr>
<tr><td>checkpoint_left</td><td>Leaving the respawn point near the boss</td><td>checkpoint_id</td><td>How long does it take to get back to the boss door after each loss?</td></tr>
<tr><td>session_ended</td><td>Quit to menu or close the game</td><td>last_zone_id, seconds_since_last_death</td><td>Do players leave right after losing?</td></tr></table>
<p><b>First week:</b> 2,000 people reach boss 2. 1,240 win (62%), 600 stop playing (30%), 160 are still trying (8%). There are 9,000 deaths at boss 2, an average of 4.5 per player who got there. Character level on entering the fight is almost the same for winners and quitters, so the “arrive while still weak” hypothesis weakens. Getting back to the boss door takes about 40 seconds, not a big problem yet.</p>
<table><tr><th>Attempt</th><th>Deaths</th><th>From “Silk Rain”</th><th>From “Lunging Bite”</th></tr>
<tr><td>1–2</td><td>4,000</td><td>48% (1,920)</td><td>34% (1,360)</td></tr>
<tr><td>3–5</td><td>3,000</td><td>46% (1,380)</td><td>21% (630)</td></tr>
<tr><td>6 or more</td><td>2,000</td><td>42% (840)</td><td>13% (260)</td></tr>
<tr><td><b>Total</b></td><td><b>9,000</b></td><td><b>46% (4,140)</b></td><td><b>25% (2,250)</b></td></tr></table>
<h3>Breakdown: what does this table say?</h3>
<ul>
<li><b>“Lunging Bite” is learnable:</b> its share of deaths falls from 34% to 13% as players retry. Hard but fair.</li>
<li><b>“Silk Rain” is almost unlearnable:</b> after six attempts it still causes 42% of deaths. That is the sign of an attack that is hard to read, not an attack that is hard.</li>
<li><b>The playtest explains:</b> 4 out of 5 playtesters do not see the silk shadow on the grey ash floor; two say “I died and didn't know why”.</li>
<li><b>Change:</b> a faint red circle on the floor and a hiss 0.6 seconds in advance; no damage reduction.</li>
<li><b>Main metric:</b> “Silk Rain” share of deaths on attempt 6 or more under 25%. <b>Leading:</b> boss 2 win rate within the first 5 attempts. <b>Lagging:</b> the share of players who reached boss 2 still playing after 7 days. <b>Guardrail:</b> first-attempt win rate under 15%, average attempts not below 3.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Logging events first and thinking of the question later</li><li>Missing key parameters such as the attempt number or the killing attack</li><li>Not logging the build version, so before and after cannot be compared</li><li>Reporting totals instead of rates</li><li>No guardrail metric, so the game gets easier without anyone noticing</li><li>Logging information that identifies real people</li></ul>
<h3>Professional checklist</h3>
<ul><li>Each event answers at least one written question</li><li>At least three hypotheses exist before looking at the data</li><li>Each metric has an action threshold</li><li>There is a leading metric, a lagging metric and a guardrail metric</li><li>Event names follow one shared pattern and have written definitions</li><li>No unnecessary personal data fields</li><li>A playtest is scheduled to explain the numbers</li></ul>
</div>`,
    takeaways: [
      "A measurement plan starts from a design question, goes through hypotheses and metrics, and only then reaches the events to log",
      "A good event has a name in a shared pattern, a clear definition of when it fires and enough parameters to separate the hypotheses",
      "Metrics that drive decisions are usually rates at a specific place; always pair them with leading, lagging and guardrail metrics",
      "Log the minimum data, and use playtests to understand why after the numbers show where"
    ],
    exercise: "Choose a place in your game (or a game you know well) where you suspect players give up. Write the design question, three hypotheses, the metrics that tell those three hypotheses apart, then make a table of 4–6 events with name, when it fires, parameters and the question each event answers. Add one guardrail metric.",
    quiz: [
      { q: "What is the right first step when planning measurement for a playtest build?", o: ["Log every possible event, analyse later", "Write the design question to answer", "Choose a data analysis tool to use", "Build a really good-looking dashboard"], e: "The question decides which metrics and which events you need; logging first and asking later usually misses the exact parameter you need." },
      { q: "Which metric is most clearly a vanity metric?", o: ["Boss win rate by attempt number", "Rate of quitting right after a loss", "Median time to clear each level", "Total hours played by all players"], e: "Total hours played almost always rises and points to nothing to fix; the other three are rates tied to a specific place." },
      { q: "There are 9,000 deaths at a boss, 4,140 of them from one attack. What percentage is that attack?", o: ["41%", "64%", "46%", "54%"], e: "4,140 / 9,000 = 0.46 = 46%. To know whether the attack is learnable, look next at how this percentage changes across attempts." },
      { q: "An attack still causes about 42% of deaths after six attempts. What does that suggest most?", o: ["It is hard to read; players can't learn it", "It is hard but fair, so leave it alone", "Players reach the boss while still weak", "The respawn point is too far from the boss"], e: "A hard but readable attack drops as players retry; an attack whose share stays the same is usually hard to see or understand, and a playtest is needed to confirm." },
      { q: "Why write guardrail metrics before looking at the results?", o: ["To add more nice numbers to the report", "So you can't explain away the results", "To replace the main metric completely", "So programmers have fewer events to log"], e: "Writing them first keeps the team honest: if the change worsens what must not get worse, the team committed in advance to treating that as a problem." }
    ]
  },

  // ───────────────────────── da2 ─────────────────────────
  da2: {
    time: "50 min",
    title: "Reading funnels, retention and player cohorts",
    summary: "This lesson teaches designers to read familiar charts without fooling themselves: level funnels and where players drop off, D1, D7, D30 retention and cohort tables by install date, the shape of the retention curve, average and median, segmenting players by behaviour, Simpson's paradox, survivorship bias, and then turning a chart into a design hypothesis and a playtest.",
    goals: [
      "Read a funnel by step-to-step rate to find exactly where players drop off",
      "Read a cohort table by install date and the shape of a retention curve",
      "Recognise the average trap, Simpson's paradox and survivorship bias",
      "Turn a chart into a design hypothesis that a playtest can test"
    ],
    body: `
<h3>The phenomenon: “this week is worse, the patch must have broken it”</h3>
<p>A team making a horror puzzle game looks at the dashboard on Monday morning: the share of new players who come back the next day has dropped from 41% to 39%. Someone proposes rolling back the patch that just went out. Someone else splits the data by player source and sees that both the players who found the game themselves and those who came from ads did <b>better</b> than the week before. The overall number fell only because this week had more players from ads. Had the team rolled back the patch, they would have thrown away a good change.</p>
<p>Reading data is not hard because of the arithmetic; it is hard because there are many ways for a correct number to tell a wrong story. This lesson walks through the charts designers meet most and the traps that come with them. Business metrics such as daily players, average revenue per user and lifetime value are covered in the Game business metrics lesson; here we focus on where they touch design.</p>

<h3>Funnels: read each step, not from the start</h3>
<p>A <b>funnel</b> counts how many people remain after each step in order: open the game, finish the tutorial, clear level 1, level 2 and so on. There are two ways to read it:</p>
<ul>
<li><b>Against the start:</b> what percentage of people who opened the game reached this step. This number always falls, so every later step looks “bad”.</li>
<li><b>Against the step just before:</b> what percentage of people who reached the previous step got past this one. This is how you find what is broken: a normal step keeps around 90–95%, and the step that drops sharply is where to look.</li>
</ul>
<p>Two things to remember: a funnel is only valid when everyone passes the steps in the same order (if the game lets players choose a route, draw several funnels); and someone who “has not passed” has not necessarily quit, they may simply not have got there yet. Fix a time window, for example “cleared level 4 within the first 7 days”.</p>

<h3>Retention and cohort tables by install date</h3>
<p><b>Day N retention</b> (D1, D7, D30) is the percentage of people who installed the game on a given day and came back to play on day N after that. Two calculations are often mixed up: <b>classic</b> retention counts only people who come back exactly on day N; <b>rolling</b> retention counts people who come back on day N or any day after it. For the same game, rolling always gives a higher number. When comparing with another game or an article, first ask which one they used.</p>
<p>Do not lump all players into one number. Split them into <b>groups of players who installed at the same time</b> (cohorts): everyone who installed in week 1 is one cohort, week 2 is another. A cohort table shows whether an update made new players stay longer, which the overall number hides because it mixes old players with new.</p>

<h3>The shape of the retention curve</h3>
<p>Plot retention by day for one cohort and you get a falling line. Its shape says more than any single number:</p>
<ul>
<li><b>Sharp drop, then flat:</b> the game loses people who are not a fit early on, then keeps a core group. This is the shape of a game with a long-term loop.</li>
<li><b>Steady fall towards 0:</b> there is no reason to stay long. The game may be made to be finished and put down (reasonable for a short story game), or the long-term loop may be missing.</li>
<li><b>Very sharp drop on day one:</b> look first at the opening and the tutorial (the UX in games: onboarding and readability lesson).</li>
<li><b>Bumps:</b> players return on a rhythm, for example at weekends or during events.</li>
</ul>

<h3>Average and median</h3>
<p>Play time, attempts and spending are usually <b>skewed</b>: most people are at the low end, a few are very high. Ten players play 5, 8, 10, 12, 13, 15, 18, 20, 25 and 254 minutes. The average is 380 / 10 = 38 minutes, yet 9 out of 10 played less than 30 minutes. The <b>median</b>, the middle value when sorted from smallest to largest, is (13 + 15) / 2 = 14 minutes, which describes the typical player far better. With skewed data, report the median along with a few markers such as the 25% and 75% points, and look at the very heavy players separately.</p>

<h3>Segmenting players by behaviour</h3>
<p>Instead of asking “what do players like”, split them by what they did: people who used a hint on level 2 and people who did not, people who read the optional diary and people who skipped it. This links directly to the player groups in the Players are not alike lesson. But remember: the diary readers staying longer does <b>not</b> mean forcing everyone to read the diary will keep them. Maybe only people who already like the game bother to read it. Segments give you hypotheses; to know the cause you need a randomised experiment (the Methodical playtesting and reading data lesson).</p>

<h3>Simpson's paradox</h3>
<p><b>Simpson's paradox</b> is when a trend appears in every group but reverses when the groups are combined. It happens when the mix of groups changes. In the opening example, the later week was better in both source groups, but because the ad group (which returns less) took up more of the total, the overall number fell. The defence: whenever the overall number changes, ask “has the player mix changed?” and split by source, platform, country, version.</p>

<h3>Survivorship bias</h3>
<p>The data and opinions you collect usually come from people who <b>stayed</b>. Survey players who passed 30 days and they praise level 4 as hard but great; but those who hated level 4 have left and are not there to answer. The famous story is the statistician Abraham Wald in World War II: looking at bullet holes on the planes that came back, he pointed out that the places to reinforce were where there were no holes, because planes hit there had not made it back. To understand people who left, look at their last events, do not ask the ones who stayed.</p>

<h3>From chart to hypothesis to playtest</h3>
<p>A chart is only a starting point. Write the hypothesis in this pattern: <i>“We see [number] in [group, place]. We think the cause is [reason]. If so, in the playtest we will see [specific behaviour]. If we change [change], [metric] will move from A to B, and [guardrail metric] will not get worse.”</i> The “in the playtest we will see” part forces you to say in advance what would prove you wrong.</p>

<div class="case"><b>Case study: reading a public funnel through Steam achievements</b><p>Many games' Steam pages show the percentage of players who unlocked each achievement. For a game whose achievements follow story chapters, that row of percentages is a funnel anyone can read: a sharp drop between two consecutive chapters is a place worth playtesting to find the reason. It is a great exercise for training your eye, but read it carefully: the denominator includes buyers who barely played, players may turn things off or play offline, and optional achievements are not in order. These are exactly the questions to ask of every funnel: who is counted, counted from when, and are the steps really in order.</p></div>

<div class="deep">
<h3>Why correct numbers still tell wrong stories: a deeper look</h3>
<p><b>The classic example of Simpson's paradox.</b> Bickel, Hammel and O'Connell (1975) looked at the 1973 graduate admissions data of the University of California, Berkeley. Combined, the admission rate for women was lower than for men. Split by department, most departments showed no disadvantage for women; the overall gap came mainly from women applying more to departments with low admission rates. The overall number was correct, but the story “treated unfairly in each department” was not.</p>
<p><b>The Wald story is told in simplified form.</b> Mangel and Samaniego (1984) describe Wald's actual work: a statistical method for estimating aircraft vulnerability from data on the planes that returned. The image of “reinforce where there are no holes” is the memorable version, but the core idea holds: the data sample is filtered by the very outcome you are trying to understand.</p>
<p><b>Human eyes love stories.</b> When two lines rise together, we want to say one causes the other. When one group does better, we want a reason. A good habit is to write down at least two explanations for the same number before choosing one.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“The funnel drops at the last step, so the last step is the worst.”</b> Compare against the step just before, not against the start.</li>
<li><b>“Average play time went up, so players like it more.”</b> A few very heavy players may be pulling the number up.</li>
<li><b>“The group that does X retains better, so make everyone do X.”</b> Correlation is not cause.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Small segments or large groups:</b> splitting a lot shows differences clearly, but each group has few people and random differences are easy to see.</li>
<li><b>Wait for D30 or decide on D1, D7:</b> waiting is safer but slow; deciding on early numbers is fast but must be checked later.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: reading a data table before concluding</h3>
<ol>
<li><b>Ask who is counted:</b> which group, from which date, which version, which calculation.</li>
<li><b>Read the funnel against the step just before</b> and mark any abnormal drop.</li>
<li><b>Read the cohort table by row</b> (one cohort over time) and then by column (cohorts on the same day N).</li>
<li><b>If the overall number changes, split it</b> by source, platform, version to check for Simpson's paradox.</li>
<li><b>For skewed data, look at the median</b> and at heavy players separately.</li>
<li><b>Write a hypothesis in the pattern</b> and schedule a playtest.</li>
</ol>
<h3>Worked example: “Oil Lamp Below”</h3>
<p>Hypothetical game: a horror puzzle game, each level a few minutes long. Funnel of the first 10,000 installs (version 1.0, weeks 1 and 2):</p>
<table><tr><th>Step</th><th>Players</th><th>Vs previous step</th><th>Vs start</th></tr>
<tr><td>First game open</td><td>10,000</td><td></td><td>100%</td></tr>
<tr><td>Tutorial finished</td><td>8,600</td><td>86.0%</td><td>86.0%</td></tr>
<tr><td>Level 1 cleared</td><td>8,000</td><td>93.0%</td><td>80.0%</td></tr>
<tr><td>Level 2 cleared</td><td>7,360</td><td>92.0%</td><td>73.6%</td></tr>
<tr><td>Level 3 cleared</td><td>6,920</td><td>94.0%</td><td>69.2%</td></tr>
<tr><td>Level 4 cleared</td><td>4,100</td><td><b>59.2%</b></td><td>41.0%</td></tr>
<tr><td>Level 5 cleared</td><td>3,850</td><td>93.9%</td><td>38.5%</td></tr>
<tr><td>Level 6 cleared</td><td>3,620</td><td>94.0%</td><td>36.2%</td></tr></table>
<p>Level 4 (the gear puzzle) keeps only 59.2%, while the other levels keep 92–94%. Of the 2,820 people who did not clear level 4, 1,950 (69%) quit the game in the middle of the level. Hypothesis: players do not realise the gears can turn. Playtest with 5 people: 3 click the door repeatedly and never touch the gears. Version 1.1 makes the gears click and shake slightly when the lamp shines on them.</p>
<p><b>Cohort table by install week</b> (version 1.1 released at the start of week 3, ads running from week 4):</p>
<table><tr><th>Install week</th><th>Players</th><th>D1</th><th>D7</th><th>D30</th></tr>
<tr><td>Week 1</td><td>4,000</td><td>37.0%</td><td>15.0%</td><td>6.0%</td></tr>
<tr><td>Week 2</td><td>6,000</td><td>36.0%</td><td>14.0%</td><td>5.6%</td></tr>
<tr><td>Week 3</td><td>4,500</td><td>41.2%</td><td>18.0%</td><td>not enough days yet</td></tr>
<tr><td>Week 4</td><td>6,000</td><td>38.7%</td><td>15.0%</td><td>not enough days yet</td></tr></table>
<h3>Breakdown: is week 4 worse than week 3?</h3>
<table><tr><th>Source</th><th>Week 3: players · D1</th><th>Week 4: players · D1</th></tr>
<tr><td>Found it themselves</td><td>3,500 · 1,505 (43.0%)</td><td>2,000 · 880 (44.0%)</td></tr>
<tr><td>Ads</td><td>1,000 · 350 (35.0%)</td><td>4,000 · 1,440 (36.0%)</td></tr>
<tr><td><b>Overall</b></td><td><b>4,500 · 1,855 (41.2%)</b></td><td><b>6,000 · 2,320 (38.7%)</b></td></tr></table>
<ul>
<li><b>Split apart:</b> week 4 is better than week 3 in both sources. The overall number fell because the ad group grew from 1,000 to 4,000 people. This is Simpson's paradox.</li>
<li><b>Did version 1.1 work?</b> D1 rose from 36–37% to about 41–44% among players who found it themselves. That is a good sign, but matching timing is not proof; look separately at the level 4 clear rate in version 1.1 and wait for D30.</li>
<li><b>Next step:</b> track D7 and D30 by source; for the ad group, look at a separate funnel to see whether they drop at the tutorial or at level 4.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Reading the funnel against the start, so every step looks bad</li><li>Lumping all players into one retention number</li><li>Comparing retention with other games without asking how it was calculated</li><li>Reporting the average for skewed data</li><li>Concluding a cause from a behaviour segment</li><li>Surveying only the people who stayed</li></ul>
<h3>Professional checklist</h3>
<ul><li>You know who is counted, from when, and how</li><li>The funnel has rates against the previous step</li><li>Retention is read by install cohort</li><li>When the overall number changed, it was split by source and version</li><li>Skewed data is reported with the median</li><li>There is a hypothesis in the pattern and a playtest scheduled</li></ul>
</div>`,
    takeaways: [
      "Read a funnel by the rate against the step just before to find exactly where players drop off",
      "Retention must be read by install cohort, and you must know whether it is classic or rolling",
      "Skewed data needs the median; when the overall number changes, split the groups to avoid Simpson's paradox; people who left do not answer surveys",
      "Every chart is only the starting point for a hypothesis that a playtest can test"
    ],
    exercise: "Choose a game on Steam with achievements tied to chapters. Write down the percentage for each chapter as a funnel, calculate the rate against the previous chapter, pick the sharpest drop, write two explanations and one hypothesis in the pattern “we see, we think, in the playtest we will see”. Note three things that could distort this funnel.",
    quiz: [
      { q: "Why read a funnel by the rate against the step just before?", o: ["Because the vs-start figure is always wrong", "It shows the step with an abnormal drop", "Because analysts are used to doing it that way", "Because it always gives higher, nicer numbers"], e: "The vs-start figure always falls so every step looks bad; comparing with the previous step shows which step drops abnormally." },
      { q: "Ten players play 5, 8, 10, 12, 13, 15, 18, 20, 25 and 254 minutes. What is the median?", o: ["38 minutes", "13 minutes", "15 minutes", "14 minutes"], e: "Sorted, the two middle values are 13 and 15, median = 14 minutes. The average is 38 minutes because one player at 254 minutes pulls it up." },
      { q: "Overall D1 fell from 41.2% to 38.7%, yet both player sources went up. What happened?", o: ["The mix of groups has changed", "The new patch broke the game", "The data must have been logged wrongly", "Old players quit the game en masse"], e: "This is Simpson's paradox: the group that returns less took up more of the total, so the overall number fell even though each group improved." },
      { q: "Diary readers have 24% D7, non-readers 12%. Which conclusion is most cautious?", o: ["Make everyone read the optional diary", "Remove the diary since few people read it", "Only a hypothesis; test it randomly", "The diary doubles retention by itself"], e: "Maybe only people who already like the game read the diary; correlation only gives a hypothesis, and the cause needs a randomised experiment." },
      { q: "A survey of players past 30 days shows they love the hard level 4. Which trap should you remember?", o: ["The anchoring effect during the survey", "Survivorship bias in the sample", "Simpson's paradox between groups", "Goodhart's law on retention metrics"], e: "People who hated level 4 have left, so they are not in the survey; to understand them, look at their last events." }
    ]
  }
});

// ───────────────────────── Practice ─────────────────────────
GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.da1 = {
  ex: { title: "Measurement plan for boss 2 of “Ember Seal of the Ash Forest”", html: `
<p><b>Question:</b> why do players quit at boss 2? <b>Hypotheses:</b> the boss is too hard · players arrive while still weak · the walk back is too long · one attack is hard to read.</p>
<table><tr><th>Event</th><th>When it fires</th><th>Parameters</th><th>Question answered</th></tr>
<tr><td>boss_started</td><td>Fog gate closes</td><td>boss_id, attempt_no, player_level</td><td>Do they arrive while still weak?</td></tr>
<tr><td>boss_ended</td><td>Fight ends</td><td>result, duration_s, boss_hp_left_pct</td><td>Win rate per attempt</td></tr>
<tr><td>player_died</td><td>Health reaches 0</td><td>source_attack_id, x, y</td><td>Which attack kills most, is it learnable?</td></tr>
<tr><td>session_ended</td><td>Quit the game</td><td>last_zone_id, seconds_since_last_death</td><td>Do they leave right after losing?</td></tr></table>
<p>Result: “Silk Rain” causes 46% of deaths (4,140 / 9,000) and still 42% on attempt 6 or more. Main metric: under 25% on attempt 6 or more. Guardrail: first-attempt win rate under 15%.</p>` },
  steps: [
    "Choose a place where players may give up and write the design question and the decision it leads to",
    "Write at least three hypotheses, each with what the numbers will look like if it is true",
    "Choose the main metric, a leading metric, a lagging metric and guardrail metrics, with thresholds",
    "Make a table of 4–6 events: name, when it fires, parameters, the question it answers",
    "Review privacy and strike out every event or parameter that serves no question"
  ],
  fields: [["Design question and the decision it leads to", "", 2], ["Three hypotheses and the expected numbers if each is true", "", 5], ["Event table (name · when it fires · parameters · question)", "", 6], ["Main, leading, lagging and guardrail metrics with thresholds", "", 4]],
  check: ["The question is narrow enough to lead to a decision", "Each hypothesis has numbers that tell it apart from the others", "Each event has a clear firing moment and enough parameters", "There is a guardrail metric written before looking at the results", "No data field identifies a real person"]
};
GD_EN.practice.da2 = {
  ex: { title: "Reading the funnel and cohort table of “Oil Lamp Below”", html: `
<table><tr><th>Step</th><th>Players</th><th>Vs previous step</th></tr>
<tr><td>Level 3 cleared</td><td>6,920</td><td>94.0%</td></tr>
<tr><td>Level 4 cleared</td><td>4,100</td><td><b>59.2%</b></td></tr>
<tr><td>Level 5 cleared</td><td>3,850</td><td>93.9%</td></tr></table>
<p><b>Hypothesis:</b> we see level 4 keeping only 59.2% of players, and 69% of those who fail quit mid-level. We think they do not realise the gears can turn. If so, in the playtest we will see players clicking the door without touching the gears.</p>
<p><b>Simpson's paradox:</b> overall week 4 D1 (38.7%) is lower than week 3 (41.2%), but both the found-it-themselves group (44.0% vs 43.0%) and the ad group (36.0% vs 35.0%) went up; the ad group grew from 1,000 to 4,000 people.</p>` },
  steps: [
    "Take a funnel (your game, hypothetical numbers or Steam achievements) and note who is counted and from when",
    "Calculate the rate against the previous step and mark any abnormal drop",
    "Make a cohort table by install week with D1 and D7, and split at least one cohort by source or version",
    "Check whether the overall number changed because the player mix changed",
    "Write a hypothesis in the pattern and a playtest plan to test it"
  ],
  fields: [["Funnel: steps, players, rate against the previous step", "", 6], ["Cohort table by install week and the split by source or version", "", 5], ["Traps checked (average, Simpson, survivorship) and conclusion", "", 4], ["Hypothesis in the pattern and playtest plan", "", 4]],
  check: ["Funnel rates are calculated against the previous step and correctly", "It is clear who is counted and how retention is calculated", "When the overall number changed, it was split by group", "Skewed data is reported with the median", "The hypothesis states in advance what the playtest will show if it is true"]
};

// ───────────────────────── Guided exercises ─────────────────────────
GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.da1 = {
  ctx: "An action RPG is about to open a wide playtest. 30% of the people who reach the second boss stop playing there. The programmer asks which events to log. You suspect four causes: the boss is too hard, players arrive while their character is still weak, the respawn point is too far, or one attack is hard to read. The team wants to know what to fix without the boss losing its feeling of being hard and worth overcoming.",
  qs: [
    { q: "Which design question is narrow enough to lead to a decision?", o: ["Do players like this game or not?", "Why do players quit at boss two?", "Does the game have content for all?", "Are the game's graphics good enough?"], e: "A question tied to a specific place and a decision (fix the boss or not) tells you what to measure." },
    { q: "Which parameter should be added to the death event to test the “one attack is hard to read” hypothesis?", o: ["The player's account name", "The colour of the hero's armour", "The ID of the killing attack", "The volume the player chose"], e: "Knowing which attack killed, and how that share changes across attempts, separates a hard-to-read attack from a hard one." },
    { q: "To know whether players leave right after losing, which event do you need?", o: ["Quit game, with seconds since death", "Open the shop, with gold being carried", "Switch weapon, with the new weapon's ID", "Level up, with the hero's current level"], e: "A quit event with the seconds since the last death shows whether players leave the game right after a loss." },
    { q: "Which is a sensible leading metric for a change to boss 2?", o: ["Store rating after 3 months", "Share still playing after 30 days", "Total revenue for the next quarter", "Win rate in the first 5 attempts"], e: "The win rate in the first attempts changes right after the patch; the other three are outcomes that come late." },
    { q: "Which guardrail metric keeps the boss feeling hard and worth overcoming?", o: ["First-attempt win rate under 15%", "Total boss fights fought per day", "Events logged per hour of play", "Playtest downloads per week"], e: "If after the fix too many people win on the first attempt, the boss has lost its challenge; that is what must not get worse." },
    { q: "The programmer suggests adding the player's email to every event. What is the most sensible response?", o: ["Agree, more information is always better", "Agree, but only for players in Europe", "No, a random ID is enough here", "Log nothing at all, for total safety"], e: "The design question does not need to know who the player is; data minimisation means using a random ID." }
  ]
};
GD_EN.guided.da2 = {
  ctx: "A horror puzzle game has this funnel: 6,920 people clear level 3, 4,100 clear level 4, 3,850 clear level 5. The cohort table shows overall week 4 D1 at 38.7%, lower than week 3 at 41.2%. Split by source, the found-it-themselves group reaches 44.0% in week 4 vs 43.0% in week 3, and the ad group 36.0% vs 35.0%. Ads started running in week 4.",
  qs: [
    { q: "What is the level 4 clear rate against the previous step?", o: ["41.0%", "59.2%", "93.9%", "68.4%"], e: "4,100 / 6,920 ≈ 59.2%, far below the roughly 92–94% of the other levels." },
    { q: "A colleague wants to roll back the patch because overall D1 fell. What should you say?", o: ["Agree to roll it back this very morning", "Wait a whole year before deciding", "Stop the ads, they make the numbers look bad", "Each source rose; the mix changed"], e: "Both sources improved; the overall number fell because the ad group took up more of the total. This is Simpson's paradox." },
    { q: "How should you write the hypothesis about level 4?", o: ["See, think, what the playtest shows", "Level 4 is hard, lower all difficulty", "Players are lazy, nothing to fix", "Wait for more data before thinking"], e: "The pattern “we see, we think, in the playtest we will see” forces you to say in advance what would prove you wrong." },
    { q: "Daily play time has an average of 38 minutes but a median of 14 minutes. What does that suggest?", o: ["The data must have been logged wrong somewhere", "Every player plays about 38 minutes", "A few heavy players pull the average", "The median is a number never to be trusted"], e: "Skewed data: most play little, a few play a lot. The median describes the typical player better." },
    { q: "To understand why players quit at level 4, where should you look?", o: ["A survey of players who passed 30 days", "Quitters' last events, and a playtest", "Five-star reviews on the store page", "The development team's own opinions"], e: "People who stayed do not represent those who left; quitters' last events and playtest observation show what happened." },
    { q: "Version 1.1 came out at the same time D1 rose. Which conclusion is most cautious?", o: ["Version 1.1 is certainly the cause", "Version 1.1 had no effect at all", "D1 rose by luck, so ignore it", "Good sign; check level 4 as well"], e: "Matching timing is not proof; look at the level 4 clear rate in version 1.1 and wait for D7 and D30 by source." }
  ]
};

// ───────────────────────── Further reading ─────────────────────────
GD_EN.references = GD_EN.references || {};
GD_EN.references.da1 = {
  play: ["Replica Island (read Chris Pruett's “Hot Failure” article, then think about which events you would log for your own platformer)", "Pick a boss fight you died to many times and log it by hand: attempt, killing attack, time; see which attacks you learned and which you did not"],
  read: ["Game Analytics: Maximizing the Value of Player Data – Magy Seif El-Nasr, Anders Drachen, Alessandro Canossa (eds., 2013)", "Hot Failure: Tuning Gameplay With Simple Player Metrics – Chris Pruett (Gamasutra, 2010)", "Trustworthy Online Controlled Experiments – Ron Kohavi, Diane Tang, Ya Xu (2020)", "The Lean Startup – Eric Ries (2011, the part on vanity metrics)"]
};
GD_EN.references.da2 = {
  play: ["Open the Steam achievements page of a game with chapter achievements and draw the funnel", "Replay the start of a puzzle game you once abandoned and note the step where you stopped"],
  read: ["Sex Bias in Graduate Admissions: Data from Berkeley – Bickel, Hammel, O'Connell (Science, 1975)", "Abraham Wald's Work on Aircraft Survivability – Marc Mangel, Francisco Samaniego (1984)", "Lean Analytics – Alistair Croll, Benjamin Yoskovitz (2013)", "Game Analytics: Maximizing the Value of Player Data – Seif El-Nasr, Drachen, Canossa (eds., 2013)"]
};

// ───────────────────────── Sources ─────────────────────────
GD_EN.sourceCatalog = Object.assign(GD_EN.sourceCatalog || {}, {
  daGameAnalytics: { t: "Game Analytics: Maximizing the Value of Player Data (book, Springer)", by: "Magy Seif El-Nasr, Anders Drachen, Alessandro Canossa (eds.)" },
  daRies: { t: "The Lean Startup (book)" },
  daKohavi: { t: "Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (book)" },
  daGdpr: { t: "General Data Protection Regulation (GDPR, Regulation (EU) 2016/679)", by: "European Union" },
  daLeanAnalytics: { t: "Lean Analytics (book)" },
  daHuff: { t: "How to Lie with Statistics (book)" }
});

GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  da1: { note: "The Replica Island case study is summarised from Chris Pruett's article, without quoting specific figures. The event naming conventions are common practice; each studio may differ. Personal data laws differ between countries and change often; the lesson only states general principles and is not legal advice. The numbers for “Ember Seal of the Ash Forest” are illustrative and have been recalculated." },
  da2: { note: "The Wald story is often told in simplified form; the lesson follows the account by Mangel and Samaniego (1984). How Steam calculates achievement percentages may change, so read them as indicative. The 90–95% per funnel step is a working benchmark, not an industry standard. The numbers for “Oil Lamp Below” are illustrative and have been recalculated." }
});
