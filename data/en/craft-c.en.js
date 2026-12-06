// English content: "Work like a pro" sections, batch 3 (lessons 16–22).
window.GD_EN = window.GD_EN || {};

GD_EN.craft("l16", `
<h3>Workflow: narrative design for a chapter</h3>
<ol>
<li><b>Premise and theme:</b> what the story is about, at an emotional level.</li>
<li><b>A story beat table matched to gameplay pacing</b> (the Story structure lesson in the Narrative track).</li>
<li><b>A branch diagram</b> and <b>a state variable table</b>: which variable each choice writes to, and where it's used again.</li>
<li><b>A content budget:</b> count the scenes to write for each branching structure before choosing one.</li>
<li><b>A dialogue script with IDs</b>, with notes for voice actors and translators.</li>
<li><b>Playtest the story:</b> ask players to retell it; where they get it wrong is where the story isn't landing.</li>
</ol>
<h3>Worked example: a branching budget</h3>
<table><tr><th>Structure (3 yes/no choices)</th><th>Scenes to write</th><th>Endings</th><th>Sense of consequence</th></tr>
<tr><td>Full branching tree</td><td>15 (1 + 2 + 4 + 8)</td><td>8</td><td>Very strong, but players only see 4 of the 15 scenes in one playthrough</td></tr>
<tr><td>Branch and bottleneck</td><td>7 (1 shared scene + 2 variants × 3 parts)</td><td>1–2</td><td>Enough; every scene is seen by many players</td></tr>
<tr><td>State variables + small details</td><td>4 scenes + about 20 variant dialogue lines</td><td>1</td><td>Light but cheap; suits long games</td></tr></table>
<p>The budget decides the structure, not the other way round: know how many scenes the team can write before promising players that “every choice matters”.</p>
<h3>Teardown: The Witcher 3's “Bloody Baron” quest</h3>
<ul>
<li><b>Structure:</b> the quest starts as an ordinary search for someone, then reveals a complicated family story where no choice is entirely right.</li>
<li><b>Delayed consequences:</b> the fate of the Baron's family depends on a choice in another, earlier quest (whether to free the spirit trapped in the tree). Players usually only understand the connection when it's too late to change.</li>
<li><b>The craft lesson:</b> delayed, unannounced consequences give choices weight; players feel the world runs by its own rules rather than revolving around them.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Scenes counted before choosing a branching structure</li><li>Every state variable is used again at least once</li><li>Every dialogue line has an ID and a context note</li><li>Playtested by having players retell the story</li></ul>`);

GD_EN.craft("l17", `
<h3>Workflow: a complete data plan</h3>
<ol>
<li><b>Questions first, events second:</b> every logged event must answer a specific question.</li>
<li><b>An event catalogue:</b> name, parameters, when it fires, which question it serves.</li>
<li><b>Precise metric definitions</b> (is D1 counted by calendar day or 24 hours?).</li>
<li><b>Funnels and cohorts by install date</b> to compare updates.</li>
<li><b>A/B tests with sample sizes calculated in advance</b>, never stopped early when results look good.</li>
<li><b>A dashboard</b> containing only metrics that lead to decisions.</li>
</ol>
<h3>Worked example: an event catalogue and A/B sample size</h3>
<table><tr><th>Event</th><th>Parameters</th><th>When</th><th>Question</th></tr>
<tr><td>tutorial_step</td><td>step_id, time</td><td>Each tutorial step completed</td><td>At which step do players quit?</td></tr>
<tr><td>player_death</td><td>level_id, x, y, cause</td><td>Every death</td><td>Where is it unusually hard?</td></tr>
<tr><td>session_end</td><td>length, last level</td><td>Quitting the game</td><td>Where do players stop?</td></tr></table>
<p><b>Sample size:</b> to detect D1 rising from 40% to 44% (95% confidence, 80% power), the two-proportion formula gives about <b>2,400 players per group</b>. Smaller changes need far more players; that's why small games often can't A/B test small differences.</p>
<h3>Teardown: measuring physiological responses at Valve</h3>
<ul>
<li><b>Source:</b> in a talk on biofeedback (GDC 2011), Mike Ambinder (an experimental psychologist at Valve) described trying to measure bodily responses such as skin conductance during playtests, and trying to let Left 4 Dead 2's “AI director” use that signal to adjust tension.</li>
<li><b>Why:</b> what players say and how they behave in the game isn't enough to know whether they're tense or bored second by second; physiological measurement adds another data source, alongside observation and telemetry.</li>
<li><b>The craft lesson:</b> professional playtesting combines several data sources, each answering one kind of question; none is enough on its own.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Every event tied to a question</li><li>Metrics precisely defined in writing</li><li>A/B sample sizes calculated before running</li><li>The dashboard only has metrics that lead to decisions</li></ul>`);

GD_EN.craft("l18", `
<h3>Workflow: planning and holding scope</h3>
<ol>
<li><b>A feature list</b> scored 1–5 for value and cost.</li>
<li><b>MoSCoW sorting:</b> must have, should have, could have, won't have this time.</li>
<li><b>Three-point estimates</b> for each task: best, most likely, worst.</li>
<li><b>Milestones with measurable completion criteria</b> (not “combat done” but “3 enemy types and 1 boss playable from start to finish”).</li>
<li><b>A 20–30% buffer</b> for unknowns.</li>
<li><b>Weekly tracking:</b> work done against the plan; cut early when it slips.</li>
</ol>
<h3>Worked example: three-point estimation (PERT)</h3>
<p>Formula: <code>expected = (best + 4 × most likely + worst) / 6</code>, uncertainty ≈ <code>(worst − best) / 6</code>.</p>
<table><tr><th>Feature</th><th>Best</th><th>Most likely</th><th>Worst</th><th>Expected (person-weeks)</th><th>± </th></tr>
<tr><td>Combat</td><td>5</td><td>8</td><td>14</td><td>8.5</td><td>1.5</td></tr>
<tr><td>Crafting</td><td>3</td><td>5</td><td>12</td><td>5.8</td><td>1.5</td></tr>
<tr><td>Online co-op</td><td>10</td><td>15</td><td>30</td><td>16.7</td><td>3.3</td></tr>
<tr><td>3 bosses</td><td>6</td><td>9</td><td>15</td><td>9.5</td><td>1.5</td></tr></table>
<p>Total expected: 40.5 person-weeks. A team of 3 for 3 months (about 39 person-weeks) is already short before counting the buffer: online co-op is the clearest cut candidate, being the most expensive and the most uncertain.</p>
<h3>Teardown: Minecraft's public development</h3>
<ul>
<li><b>What happened:</b> Minecraft released a public test version in 2009 while still very rough, sold the alpha at a low price and updated it continuously until the full release in 2011.</li>
<li><b>On scope:</b> instead of trying to finish everything before launch, the game launched with a small core (placing and breaking blocks, simple survival), then expanded based on how players actually played, while earning money to keep going.</li>
<li><b>The craft lesson:</b> cutting scope isn't only dropping features; sometimes it's reordering, launching the core early and letting real data decide what comes next.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Three-point estimates, not a single number</li><li>Milestones with measurable criteria</li><li>A buffer for unknowns</li><li>Cut decisions based on remaining value and cost, not effort already spent</li></ul>`);

GD_EN.craft("l19", `
<h3>Workflow: writing and using pillars</h3>
<ol>
<li><b>Write 5–8 candidate pillars</b> from the target emotions.</li>
<li><b>Test them against 10 existing features:</b> which pillars help decide whether to keep or cut? Drop a pillar that rules nothing out.</li>
<li><b>Keep 3–5 pillars</b>, each with “means / doesn't mean”.</li>
<li><b>Make them a poster</b> where the whole team sees it, and put them at the top of every document.</li>
<li><b>Use them in reviews:</b> every proposal must answer “which pillar does this serve?”.</li>
<li><b>Revisit at each major milestone</b>; change deliberately if prototypes show the need.</li>
</ol>
<h3>Worked example: a feature × pillar matrix</h3>
<table><tr><th>Feature</th><th>The storm is the opponent</th><th>20-minute expeditions</th><th>Preparation over reflexes</th><th>Decision</th></tr>
<tr><td>Weather forecast before an expedition</td><td>✓</td><td>✓</td><td>✓</td><td>Keep, prioritise</td></tr>
<tr><td>Crafting storm gear</td><td>✓</td><td></td><td>✓</td><td>Keep</td></tr>
<tr><td>10-hit combat combos</td><td></td><td></td><td>✗</td><td>Cut</td></tr>
<tr><td>2-hour dungeons</td><td></td><td>✗</td><td></td><td>Cut</td></tr>
<tr><td>A pet companion</td><td></td><td></td><td></td><td>Serves no pillar: later</td></tr></table>
<h3>Teardown: God of War (2018)'s single-shot camera</h3>
<ul>
<li><b>The decision:</b> director Cory Barlog chose to have no camera cuts in the entire game: from start to finish it is one continuous shot following the character.</li>
<li><b>The cost:</b> this made staging, transitions and production much harder; many things had to be redesigned to avoid needing a cut.</li>
<li><b>Why keep it:</b> it directly serves the feeling of closeness and continuity in the father and son's journey, and everyone on the team understands the rule without asking.</li>
<li><b>The craft lesson:</b> a clear, easily checked vision rule (is there a camera cut or not) has far more steering power than a vague emotional description.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Each pillar has ruled out at least one real feature</li><li>Each has “means / doesn't mean”</li><li>Every proposal in reviews is tied to a pillar</li><li>Pillars revisited at each major milestone</li></ul>`);

GD_EN.craft("l20", `
<h3>Workflow: designing a live ops season</h3>
<ol>
<li><b>A season theme and goal</b> (retain new players, bring old ones back…).</li>
<li><b>A weekly calendar</b>, alternating heavy, light and rest events.</li>
<li><b>Battle pass:</b> number of levels, points per level, points earned per hour, rewards per track.</li>
<li><b>An ethics check</b> against the dark pattern list before launch.</li>
<li><b>Target metrics</b> for each event.</li>
<li><b>An end-of-season postmortem:</b> what to keep and what to drop next season.</li>
</ol>
<h3>Worked example: calculating battle pass completion time</h3>
<table><tr><th>Item</th><th>Value</th></tr>
<tr><td>Levels</td><td>50</td></tr>
<tr><td>Points per level</td><td>1,000</td></tr>
<tr><td>Total points</td><td>50,000</td></tr>
<tr><td>Points earned in normal play</td><td>1,500 / hour</td></tr>
<tr><td>Hours of play to finish</td><td>≈ 33 hours</td></tr>
<tr><td>Season length</td><td>8 weeks → ≈ 4.2 hours / week</td></tr></table>
<p><b>Reading the result:</b> for regular players at about 4–5 hours a week, this season is completable without buying levels. If tuned to 2,000 points per level, it takes ≈ 8.3 hours per week: most players won't make it, and pressure to “buy levels at the end of the season” appears. This number is an ethical decision, not just balance.</p>
<h3>Teardown: Fortnite's battle pass</h3>
<ul>
<li><b>Mechanism:</b> Fortnite's paid battle pass gives players who complete it enough virtual currency to buy the next season's battle pass.</li>
<li><b>Psychology:</b> players feel that buying once is “forever” if they play regularly, creating a sense of high value and a habit of returning every season; it also ties them to a steady play rhythm (if they don't finish, they have to buy again).</li>
<li><b>The craft lesson:</b> the best monetisation design is often something players find fair and generous, but you still need to check whether it becomes an obligation.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Hours per week to complete the battle pass calculated</li><li>Free players still have a complete experience</li><li>Every event has target metrics</li><li>Checked against the dark pattern list before launch</li></ul>`);

GD_EN.craft("l21", `
<h3>Workflow: designing matchmaking and ranking</h3>
<ol>
<li><b>Choose a hidden skill model</b> (Elo, Glicko-2, TrueSkill…), estimating skill with its uncertainty.</li>
<li><b>Matching rules:</b> the allowed skill gap, widening gradually with waiting time.</li>
<li><b>A visible rank</b> separate from hidden skill, creating a sense of progress.</li>
<li><b>Rules for leaving matches and behaviour.</b></li>
<li><b>Measure match quality:</b> the distribution of predicted win chances, the rate of lopsided matches, waiting times.</li>
</ol>
<h3>Worked example: Elo and widening the match range</h3>
<p>Probability of A beating B under Elo: <code>E = 1 / (1 + 10^((R_B − R_A) / 400))</code>. Update: <code>R_new = R_old + K × (result − E)</code>.</p>
<table><tr><th>Situation</th><th>Value</th></tr>
<tr><td>A is 200 points above B</td><td>E ≈ 0.76</td></tr>
<tr><td>A wins (K = 32)</td><td>+7.7 points</td></tr>
<tr><td>A loses (K = 32)</td><td>−24.3 points</td></tr></table>
<table><tr><th>Waiting time</th><th>Allowed gap</th></tr>
<tr><td>0–30 seconds</td><td>± 50</td></tr><tr><td>30–60 seconds</td><td>± 100</td></tr><tr><td>60–120 seconds</td><td>± 200</td></tr><tr><td>&gt; 120 seconds</td><td>± 300, preferring others who have also waited long</td></tr></table>
<p class="muted small">The widening steps are illustrative; real numbers depend on player population and how sensitive the genre is to skill gaps.</p>
<h3>Teardown: Overwatch's role queue</h3>
<ul>
<li><b>The problem:</b> before 2019, Overwatch players picked heroes freely in the match; many matches had lopsided teams (everyone wanted damage, nobody tanked or healed), leading to arguments and losses caused by composition rather than skill.</li>
<li><b>The solution:</b> in 2019 Blizzard added role queue: players choose a role before queuing, and each team has 2 tanks, 2 damage and 2 support.</li>
<li><b>The trade-off:</b> fairer matches with fewer arguments, but much longer waits for the damage role (the most popular one).</li>
<li><b>The craft lesson:</b> many “players behaving badly” problems are really structural; changing matchmaking rules can reduce conflict more than punishing players.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Hidden skill separate from visible rank</li><li>Rules widening the match range with waiting time</li><li>The distribution of predicted win chances measured</li><li>Checked whether behaviour problems have a structural cause before only punishing</li></ul>`);

GD_EN.craft("l22", `
<h3>Workflow: leading a design team</h3>
<ol>
<li><b>Structured design reviews:</b> documents sent in advance, clear goals, time-boxed feedback, decisions recorded.</li>
<li><b>A decision log:</b> context, options, decision, reason, who decided, how to reverse it.</li>
<li><b>1-1 meetings</b> with a fixed template; it's the other person's time.</li>
<li><b>A competency framework</b> per level, for evaluation and development.</li>
<li><b>Portfolio case studies</b> for yourself and the team.</li>
</ol>
<h3>Worked example: a 45-minute review agenda and a competency framework</h3>
<table><tr><th>Minutes</th><th>Content</th></tr>
<tr><td>0–5</td><td>The presenter states the goal and 2–3 questions they want feedback on</td></tr>
<tr><td>5–20</td><td>Play the build or watch the prototype (everyone has read the document beforehand)</td></tr>
<tr><td>20–35</td><td>Feedback on the questions, separating problems from solutions</td></tr>
<tr><td>35–45</td><td>Wrap-up: decisions, actions, owners, deadlines; recorded in the decision log</td></tr></table>
<table><tr><th>Competency</th><th>Junior</th><th>Designer</th><th>Senior</th></tr>
<tr><td>Scope</td><td>A task</td><td>A feature</td><td>A system</td></tr>
<tr><td>Documentation</td><td>Follows templates</td><td>Writes full specs independently</td><td>Sets documentation standards</td></tr>
<tr><td>Data</td><td>Reads reports</td><td>Asks questions, reads metrics</td><td>Designs measurement plans</td></tr>
<tr><td>Influence</td><td>Within the team</td><td>With other departments</td><td>Mentors others</td></tr></table>
<h3>Teardown: Valve's employee handbook</h3>
<ul>
<li><b>What happened:</b> in 2012, Valve's handbook for new employees became public. It describes a flat structure: no managers in the traditional sense, and desks on wheels so anyone can move to the project they think is most valuable.</li>
<li><b>Strength:</b> skilled people have high autonomy and can choose work they believe matters (the Autonomy need in the Motivation lesson).</li>
<li><b>The downside often mentioned:</b> many people who worked there say the flat structure still has hidden hierarchies, and who does what can depend more on relationships than on clear process.</li>
<li><b>The craft lesson:</b> there's no perfect team structure; what matters is that decisions are made and recorded clearly, and people know how to give feedback safely.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Reviews have goals, time limits and recorded decisions</li><li>A decision log that can be read back</li><li>A clear competency framework per level</li><li>1-1s focus on the other person, not on progress</li></ul>`);
