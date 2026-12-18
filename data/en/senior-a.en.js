// English content: Stage 6 "Becoming senior" (tier 5), part A: production and milestones, estimation and scope cutting, postmortems and decision making.
window.GD_EN = window.GD_EN || {};

GD_EN.lessons = GD_EN.lessons || {};
Object.assign(GD_EN.lessons, {
  // ───────────────────────── s01 ─────────────────────────
  s01: {
    time: "50 min",
    title: "Production and development milestones",
    summary: "A game passes through many gates: concept, pre-production, vertical slice, production, alpha, beta, release and post-launch. This lesson teaches what a designer must deliver at each gate, what “done” means, and why projects tend to break in exactly those places.",
    goals: [
      "Name the milestones in the right order and the purpose of each",
      "Write measurable “done” criteria for a gate review",
      "Know what a designer must deliver in each phase",
      "Recognise how small and large studios differ when passing the same milestone"
    ],
    body: `
<h3>Why split a project into milestones?</h3>
<p>Making a game means putting money and time into something nobody yet knows is fun. Milestones split that journey into stages, and each stage answers one big question. At the end of each stage is a <b>gate review</b> (some places call it a greenlight): the people holding the money and the people holding the project sit down, look at the evidence, and decide whether to <b>continue, change course, or stop</b>.</p>
<p>The question each stage must answer shifts over time:</p>
<ol>
<li><b>Should we make it?</b> (concept)</li>
<li><b>Is it fun, and can we build it?</b> (pre-production, vertical slice)</li>
<li><b>Can we build all of it, on time?</b> (production)</li>
<li><b>Is it good enough to sell?</b> (alpha, beta, release)</li>
<li><b>Can it keep players?</b> (post-launch)</li>
</ol>
<p>Names and boundaries differ from place to place. The table below is a common split; when you join a new studio, the first thing to do is ask for their own definitions.</p>

<h3>The milestones and what “done” means</h3>
<table><tr><th>Milestone</th><th>Main question</th><th>“Done” when</th><th>The designer delivers</th></tr>
<tr><td><b>Concept</b></td><td>Is it worth making?</td><td>Reviewers understand the game in 2 minutes and agree to fund pre-production</td><td>One-pager, 3 design pillars, target players, reference games, list of major risks</td></tr>
<tr><td><b>Pre-production</b></td><td>Is the core loop fun? How will we build it?</td><td>A prototype proves the core loop; the content pipeline has been tried; a production plan exists</td><td>GDD for the core systems, prototype, playtest results, vertical slice spec</td></tr>
<tr><td><b>Vertical slice</b></td><td>What will the final game look and play like?</td><td>About 10–20 minutes of play at near-final quality, through every layer: controls, combat, level, visuals, sound, UI</td><td>A complete level, tuning sheet, notes on what is still an assumption</td></tr>
<tr><td><b>Production</b></td><td>Can we build the full volume?</td><td>Each content batch finishes on plan; the real pace is measured and matches the estimate</td><td>Specs for each level, enemy, boss, item; tuning data; reviewing other people's content</td></tr>
<tr><td><b>Alpha</b></td><td>Are all features in?</td><td>Every feature is in the game, playable from start to end; placeholder art and sound are still allowed</td><td>Every system works and is roughly tuned; the feature list is locked (no new features)</td></tr>
<tr><td><b>Beta</b></td><td>Is all content in, and is it stable?</td><td>No placeholder content left; only bug fixing, balancing, optimisation remain</td><td>Balance passes, difficulty curve, text lock for localisation</td></tr>
<tr><td><b>Release</b> (release candidate, gold)</td><td>Can we ship it?</td><td>No known blocker bugs; passes platform certification if shipping on console</td><td>Re-check the design on the final build, day-one patch list, release notes</td></tr>
<tr><td><b>Post-launch</b></td><td>What do real players do?</td><td>Data, patches and an update plan exist</td><td>Read data and feedback, propose balance changes, update content</td></tr></table>
<p>Two milestones newcomers often confuse:</p>
<ul>
<li><b>A prototype is not a vertical slice.</b> A prototype answers “is it fun” and is allowed to be ugly. A vertical slice answers “what will the final game be like” and must look close to final, because it is also used to convince publishers and to measure the cost of one minute of real content.</li>
<li><b>Alpha is not beta.</b> Alpha means <i>feature complete</i>; beta means <i>content complete</i>, with only polish left. Adding features after alpha is a sign the project is drifting.</li>
</ul>

<h3>How does a gate review work?</h3>
<p>A good milestone review is not a presentation for fun. It has four parts:</p>
<ol>
<li><b>Criteria agreed in advance.</b> Written at the start of the stage, measurable: not “combat done” but “3 enemy types and 1 boss playable start to end; of 5 playtesters, 4 beat the boss within 3 tries”.</li>
<li><b>Evidence.</b> A playable build, playtest data, real pace versus plan, an updated risk list.</li>
<li><b>Play on the spot.</b> Reviewers hold the controller themselves. A staged video can hide a lot.</li>
<li><b>A clear decision.</b> Continue / continue with conditions (fix X by date Y) / go back to the previous stage / stop. Record the reasons.</li>
</ol>
<p>The designer usually owns the “is it fun” part of the review. Your job is to be honest: what has been proven, and what is still hope.</p>

<h3>Small studios versus large studios</h3>
<table><tr><th></th><th>Indie (2–10 people)</th><th>Large studio (100+ people)</th></tr>
<tr><td>Reviewers</td><td>The team itself, the publisher, a funding body</td><td>Leadership, the publisher, several levels</td></tr>
<tr><td>Gate reviews</td><td>Few and soft; easy to fool yourself because nobody forces a stop</td><td>Many and strict; easily become a formality, reports look better than reality</td></tr>
<tr><td>Pre-production</td><td>Often too short because people are eager to build content</td><td>Can last years when the vision isn't settled</td></tr>
<tr><td>Designer's role</td><td>Covers many roles: systems, levels, writing, sometimes production</td><td>Specialises in one area; works through many layers of communication</td></tr>
<tr><td>Post-launch</td><td>Fast patches, direct talk with the community</td><td>A dedicated team, a long-term update schedule</td></tr></table>
<p>For indies, milestones are also tied to money: publishers often pay per milestone (milestone payments), and no milestone means no money next month. So the milestone criteria in the contract must be things the team <b>can actually deliver</b>, not things that sound good.</p>

<h3>Where it usually breaks</h3>
<ul>
<li><b>Pre-production too short.</b> Entering production before the core loop is fun; a team of 20 builds content for a mechanic that will change, and everything has to be redone.</li>
<li><b>A “staged” vertical slice.</b> Every detail is hand-crafted to pass the review, but nobody knows what mass production will cost. A vertical slice must be built with the same pipeline production will use.</li>
<li><b>Fake alpha.</b> “Feature complete” is reported but half the features are only scaffolding. Bugs pile into beta, beta becomes extended production, and crunch (prolonged overtime) begins.</li>
<li><b>No time for post-launch.</b> The plan stops at launch day, while the first week always brings bugs and feedback that need handling at once.</li>
</ul>

<div class="deep">
<h3>Why the gates sit where they do: a deeper view</h3>
<p><b>The cone of uncertainty.</b> Steve McConnell (2006), building on earlier research by Barry Boehm, describes the “cone of uncertainty”: at the concept stage an estimate can be off by several times; the more decisions are made, the narrower the range becomes. Milestones sit exactly where a big kind of uncertainty is removed: pre-production removes “is it fun”, the vertical slice removes “how much does a minute of content cost”, alpha removes “do the systems fit together”.</p>
<p><b>Later changes cost more.</b> Changing a mechanic in pre-production means fixing a prototype. Changing it mid-production means fixing every level, every enemy, every piece of text that relied on it. That is why pre-production should get a lot of time from the best people, even though it is a small part of the cost sheet.</p>
<p><b>People fill every gap.</b> Parkinson (1955) wrote that work expands to fill the time available for its completion. Without intermediate milestones, every team feels “the deadline is far away” until it is too late. Short milestones with concrete criteria create moderate, steady pressure instead of piling it all at the end.</p>
<div class="case"><b>Case study: Destiny (2014)</b><p>According to Jason Schreier's book Blood, Sweat, and Pixels (2017), Destiny's original story was scrapped and rebuilt when the game was only a little over a year from release, because studio leadership felt it wasn't working. The game still shipped in September 2014, but players criticised its disjointed story. The professional lesson: when a big question (here, the story) isn't answered in pre-production, it doesn't go away; it moves to the most expensive moment to answer it.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Milestones are for reporting to the boss.”</b> Milestones are for the team to know where it stands. A nice but false report only moves the pain to later.</li>
<li><b>“A beautiful vertical slice means the project is fine.”</b> It only proves one level can be beautiful. It must come with a number: how many person-weeks that level took.</li>
<li><b>“Indies don't need milestones.”</b> Indies need them more, because nobody outside forces a stop; milestones are how you ask “are we still on track” before the money runs out.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Long or short pre-production:</b> long is safer but costs money while there is nothing to sell; short is fast but risks rework. A sensible exit point: when strangers have played the core loop and liked it, not when the calendar runs out.</li>
<li><b>Strict or soft gates:</b> strict gates help stop at the right time but easily turn into paperwork; soft gates are flexible but drift. Keep few criteria, and make every one measurable.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: preparing a gate review</h3>
<ol>
<li><b>At the start of the stage, write the “done” criteria</b> with the producer and the leads: 3–6 lines, every one measurable.</li>
<li><b>Split the criteria by discipline:</b> design, art, audio, programming, QA. Each line has one owner.</li>
<li><b>Every week, mark each criterion</b> green / yellow / red. Yellow two weeks in a row gets escalated; don't wait for the review.</li>
<li><b>Two weeks before the review:</b> lock the build, run a playtest with people outside the team, gather data.</li>
<li><b>Write a one-page summary:</b> what has been proven, what hasn't, new risks, recommendation (continue / with conditions / go back).</li>
<li><b>After the review:</b> record the decision and reasons in the decision log; update the plan for the next stage.</li>
</ol>
<h3>Worked example: an 18-month schedule for “Black Salt”</h3>
<p>Hypothetical game: “Black Salt”, an ARPG with puzzle elements set in an abandoned salt mine, a team of at most 6, an assumed cost of 30 million VND per person-month.</p>
<table><tr><th>Phase</th><th>Months</th><th>People</th><th>Person-months</th><th>Cost (million VND)</th></tr>
<tr><td>Concept</td><td>1</td><td>2</td><td>2</td><td>60</td></tr>
<tr><td>Pre-production + vertical slice</td><td>2–5</td><td>4</td><td>16</td><td>480</td></tr>
<tr><td>Production (alpha at end of month 12)</td><td>6–12</td><td>6</td><td>42</td><td>1,260</td></tr>
<tr><td>Alpha → beta</td><td>13–15</td><td>6</td><td>18</td><td>540</td></tr>
<tr><td>Beta → release</td><td>16–17</td><td>5</td><td>10</td><td>300</td></tr>
<tr><td>Launch and first month of patches</td><td>18</td><td>3</td><td>3</td><td>90</td></tr>
<tr><td><b>Total</b></td><td>18</td><td></td><td><b>91</b></td><td><b>2,730</b></td></tr></table>
<p><b>Reading the table:</b> pre-production is only 16 / 91 ≈ 17.6% of the effort, yet it decides almost everything after it. Suppose the vertical slice shows the “salt hardening into stairs” mechanic isn't fun yet and needs 2 more months:</p>
<ul>
<li>Fixed right away in pre-production: 2 months × 4 people = 8 person-months = <b>240 million</b>.</li>
<li>Discovered mid-production: 2 months × 6 people = 12 person-months = 360 million, <b>plus</b> redoing about 1/3 of the levels already built (assuming 3 months of production have passed, i.e. 18 person-months, redoing 1/3 is 6 person-months = 180 million) → <b>540 million</b>, 2.25 times as much.</li>
</ul>
<p><b>“Done” criteria for the vertical slice (month 5):</b></p>
<ul>
<li>1 complete mine floor, 15 minutes of play, visuals and sound close to final</li>
<li>2 salt puzzles, 3 enemy types, 1 boss</li>
<li>5 strangers playtest: at least 4 solve the first puzzle without hints; at least 4 say they want to play the next floor</li>
<li>Measured: how many person-weeks one floor takes, to recompute the 6-floor plan</li>
</ul>
<h3>Teardown: the vertical slice as a measurement</h3>
<ul>
<li><b>What happened (hypothetical):</b> the “Black Salt” vertical slice took 12 person-weeks for 1 floor. The original production plan for 6 floors assumed 8 person-weeks per floor.</li>
<li><b>Recalculation:</b> 6 × 12 = 72 person-weeks versus 6 × 8 = 48, a shortfall of 24 person-weeks, about 1 month for the whole team of 6. Assuming the first floor carried tool-building costs and later floors are 25% faster: 12 + 5 × 9 = 57, still 9 person-weeks short.</li>
<li><b>Decision at the gate:</b> continue with conditions: cut to 5 floors or reuse prop sets across floors, settled before production starts.</li>
<li><b>Professional lesson:</b> the vertical slice is most valuable not because it is beautiful but because it gives a real number for the cost of one unit of content.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Milestone criteria like “most of combat done”: nobody can check them</li><li>Adding features after alpha “because it's small”</li><li>A hand-crafted vertical slice that doesn't follow the real production pipeline</li><li>No time reserved for platform certification and the day-one patch</li></ul>
<h3>Professional checklist</h3>
<ul><li>Know how your studio defines each milestone</li><li>Each milestone has 3–6 measurable criteria, each with an owner</li><li>The vertical slice yields the cost of one unit of content</li><li>No new features after alpha; no new content after beta</li><li>The plan includes post-launch</li><li>Every gate decision is recorded with its reasons</li></ul>
</div>`,
    takeaways: [
      "Each milestone answers one big question; the gate review decides to continue, change course or stop",
      "Alpha is feature complete, beta is content complete; a prototype is not a vertical slice",
      "“Done” criteria must be measurable and agreed at the start of the stage",
      "Later changes cost more: pre-production is cheap but decides almost everything"
    ],
    exercise: "Pick the game you are making or want to make. Write a milestone schedule (months, people, person-months) and 3–6 measurable “done” criteria for the vertical slice.",
    quiz: [
      { q: "What is the main difference between alpha and beta?", o: ["Alpha is feature complete, beta is content complete", "Alpha is for players, beta is for the internal team", "Alpha has music, beta does not have music yet", "Alpha is built on PC, beta is built on console"], e: "Alpha: every feature is in the game (placeholder art and sound allowed). Beta: no placeholder content left, only bug fixing, balancing, optimisation." },
      { q: "Where is a vertical slice most valuable?", o: ["It is always prettier than the final game", "It completely replaces the prototype", "It gives a real number for content cost", "It is allowed to skip the audio entirely"], e: "Besides showing what the final game looks like, a vertical slice built with the real pipeline measures how much effort a minute or a level of content costs." },
      { q: "Which criterion is measurable and works for a gate review?", o: ["Most of the combat is finished", "The team feels that the game is quite fun", "Visuals look better than last month", "4/5 strangers beat the boss in 3 tries"], e: "A good criterion has a number and a concrete way to check; nobody can check the other three." },
      { q: "“Black Salt”: fixing a mechanic takes 2 months. In pre-production the team has 4 people; in production it has 6 people and must also redo 6 person-months. What is the difference in cost, in person-months?", o: ["4 person-months", "10 person-months", "12 person-months", "6 person-months"], e: "Pre-production: 2 × 4 = 8. Production: 2 × 6 = 12, plus 6 of rework = 18. Difference 18 − 8 = 10 person-months." },
      { q: "After alpha, a team member wants to add a small feature. What is the best response?", o: ["Add it right now since it is very small", "Note it, consider it for an update", "Add it and skip the testing step", "Delay beta to get it finished"], e: "After alpha the feature list is locked; a new feature brings new bugs and new balancing work. Put it on the list for a later version." }
    ]
  },

  // ───────────────────────── s02 ─────────────────────────
  s02: {
    time: "50 min",
    title: "Estimation, planning and cutting scope",
    summary: "The Scope and production lesson taught three-point estimation. This lesson goes deeper: splitting a feature into tasks per discipline, estimating with ranges and confidence, finding the critical path, setting a buffer for the whole chain, cutting scope without killing the design pillars, and reporting slips early.",
    goals: [
      "Split a feature into tasks per discipline, with dependencies",
      "Estimate with 50% / 90% ranges and calculate a buffer for the whole chain",
      "Use must / should / could and a cut ladder to protect the pillars",
      "Report slips early with numbers and options"
    ],
    body: `
<h3>From features to concrete tasks</h3>
<p>“Make a boss” can't be estimated. “Write a 3-phase boss spec”, “model and rig”, “make 8 animations”, “program the behaviour”, “visual and sound effects”, “2 rounds of playtesting and tuning” can. Rules for splitting work:</p>
<ul>
<li><b>Each task has one owner or discipline</b> and a visible output.</li>
<li><b>Tasks longer than about 2 weeks get split further.</b> The bigger the task, the easier it is to misjudge.</li>
<li><b>Record dependencies:</b> which task must finish before which. Most delays in games come from the hand-offs between disciplines, not from inside one discipline.</li>
<li><b>Write a “definition of done”</b> for each task: “8 animations are in the game, firing the damage events correctly”, not “animations done”.</li>
</ul>

<h3>Estimate with a range, not a single number</h3>
<p>A single number (“10 days”) sounds certain but doesn't tell you how certain it is. Experienced people give <b>two numbers</b>:</p>
<ul>
<li><b>The 50% level</b>: half the chance of finishing earlier, half later. This is the “if everything is normal” number.</li>
<li><b>The 90% level</b>: almost certainly done within this, barring a major incident.</li>
</ul>
<p>The gap between the two numbers shows the <b>uncertainty</b>. Familiar work (the 5th level of the same kind) has a narrow range; work nobody has done before (a new salt physics system) has a wide range. A wide range is a signal: either build a small prototype to narrow it, or prepare a cutting option.</p>
<p>The best source of estimates is <b>past data</b>: how long did an enemy take last time? The vertical slice is exactly where this data is produced. Without data, ask the person who will do the work, not their manager.</p>

<h3>The critical path and a buffer for the whole chain</h3>
<p>The <b>critical path</b> is the longest chain of sequential tasks from start to finish. A task on the critical path that slips one day makes the whole feature slip one day; tasks off it have slack. To pull the schedule in, the only way is to shorten the critical path.</p>
<p>If you add up the 90% level of every task, the schedule will be too long, because tasks rarely all go badly at once. If you add up the 50% levels, the schedule will almost certainly slip. The balance, in the spirit of Goldratt's “critical chain” (1997): schedule with the 50% levels, then put <b>one shared buffer at the end of the chain</b>. A common way to size it:</p>
<p style="text-align:center"><b>Buffer ≈ square root of the sum of (90% level − 50% level)² for the tasks on the critical path</b></p>
<p>This assumes the tasks slip independently of each other. If they share a risk (for example, all waiting on an unfinished tool), the buffer must be bigger.</p>

<h3>Must, should, could</h3>
<p>MoSCoW (Must / Should / Could / Won't this time), from the DSDM method, sorts the list into four groups. What newcomers often miss: <b>the “must” group should take no more than about 60% of the effort</b> (a DSDM recommendation). The rest is a natural buffer: when things slip, we cut from “could” upward without touching what makes the game.</p>
<p>“Must” means the game <b>can't stand</b> without it or a design pillar breaks, not “someone really likes it”.</p>

<h3>Cutting without killing the pillars: the cut ladder</h3>
<p>Cutting scope isn't only removing things. Before dropping a feature, go down the ladder in order:</p>
<ol>
<li><b>Reduce quantity:</b> 8 animations become 6; 6 floors become 5.</li>
<li><b>Reuse:</b> reuse existing effects, recolour an old enemy into a new one with a different attack.</li>
<li><b>Simplify:</b> a 3-phase boss becomes 2 phases; crafting uses fixed recipes.</li>
<li><b>Move to an update:</b> keep the design and the prototype, build it after launch.</li>
<li><b>Drop it.</b></li>
</ol>
<p>At each step, ask: <b>which pillar is still served?</b> If “Black Salt”'s pillar is “every fight is a puzzle”, cutting a few weapon types hurts far less than cutting the in-combat salt mechanic.</p>

<h3>Report slips early</h3>
<p>Bad news reported early is an option; reported late, it is an incident. Experienced people report in three parts: <b>the number</b> (how late, and why), <b>the impact</b> (which tasks and milestones are dragged along), <b>the options</b> (2–3 choices, each with its cost, and which one you recommend). Nobody likes hearing about a slip, but everyone hates hearing it in the final week.</p>

<div class="deep">
<h3>Why estimates are always optimistic: a deeper view</h3>
<p>The <b>planning fallacy</b> was covered in the Scope and production lesson: Buehler, Griffin and Ross (1994) found that people predict how long their own work will take using the smooth scenario, even knowing they were late last time. The most effective remedy is the <b>outside view</b>: “how long did features like this take before?” instead of “how will I do this task?”.</p>
<p><b>Student syndrome and Parkinson's law.</b> Goldratt (1997) points to two reasons why buffers built into each task usually get used up: people only start in earnest near the deadline (student syndrome), and work finished early is rarely reported early; it expands to fill the time given (Parkinson, 1955). Pooling the buffer in one place at the end of the chain makes it visible and used at the right time.</p>
<p><b>Adding people doesn't rescue a late project.</b> Frederick Brooks (1975) stated the law: adding people to a late software project makes it later, because newcomers need onboarding and the number of communication channels grows quickly with team size. Games are the same: newcomers need time to learn the tools, conventions and vision.</p>
<div class="case"><b>Case study: Shovel Knight</b><p>Yacht Club Games raised funds on Kickstarter in 2013 and promised many stretch goals, including campaigns playing as the boss knights and a versus mode. The 2014 release focused on the main campaign; the promised parts were built and released gradually over the following years as free updates. This is the “move to an update” step of the cut ladder: keep the promise, but don't let it slow down the core.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“An estimate is a promise.”</b> An estimate is a prediction with uncertainty. A commitment is a decision made after seeing the estimate range and the risks.</li>
<li><b>“Adding 20% to every task is safe enough.”</b> Certain work doesn't need 20%; brand-new work may need 100%. The buffer must follow each task's uncertainty.</li>
<li><b>“More people will get it done in time.”</b> Only true when the work splits well, has few dependencies, and the newcomers already know the tools.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Committing at 50% or 90%:</b> 50% makes an attractive schedule that usually slips; 90% is safe but can make the publisher see the project as too expensive. A common approach: plan internally at 50%, commit externally at 50% plus the buffer.</li>
<li><b>Cut early or wait for more data:</b> cutting early saves effort but may drop a future highlight; waiting means more effort spent, which makes cutting harder.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: planning a feature</h3>
<ol>
<li><b>Write a short spec</b> and the pillar the feature serves.</li>
<li><b>Split tasks by discipline</b>, each ≤ 2 weeks, with a definition of done and an owner.</li>
<li><b>Get 50% / 90% estimates from the people doing the work</b>; compare with past data if any.</li>
<li><b>Draw the dependencies</b> and find the critical path.</li>
<li><b>Schedule at 50%</b> and calculate a shared buffer for the critical path.</li>
<li><b>Compare with the time available:</b> if short, go down the cut ladder, starting from “could”.</li>
<li><b>Track weekly:</b> percentage of the chain done versus percentage of the buffer used; if they diverge, report at once with options.</li>
</ol>
<h3>Worked example: the “Mute Digger” boss in “Black Salt”</h3>
<p>Unit: working days. The numbers were set by the lesson for illustration.</p>
<table><tr><th>#</th><th>Task</th><th>Discipline</th><th>Depends on</th><th>50%</th><th>90%</th><th>90% − 50%</th></tr>
<tr><td>1</td><td>3-phase boss spec</td><td>Design</td><td>—</td><td>3</td><td>5</td><td>2</td></tr>
<tr><td>2</td><td>Arena greybox</td><td>Level</td><td>1</td><td>4</td><td>7</td><td>3</td></tr>
<tr><td>3</td><td>Model and rig</td><td>Art</td><td>1</td><td>10</td><td>16</td><td>6</td></tr>
<tr><td>4</td><td>8 animations</td><td>Animation</td><td>3</td><td>12</td><td>20</td><td>8</td></tr>
<tr><td>5</td><td>Program behaviour and attacks</td><td>Programming</td><td>1, 2</td><td>8</td><td>14</td><td>6</td></tr>
<tr><td>6</td><td>Visual and sound effects</td><td>VFX / audio</td><td>4</td><td>5</td><td>9</td><td>4</td></tr>
<tr><td>7</td><td>2 rounds of playtesting and tuning</td><td>Design</td><td>5, 6</td><td>4</td><td>8</td><td>4</td></tr>
<tr><td></td><td><b>Total effort</b></td><td></td><td></td><td><b>46</b></td><td><b>79</b></td><td></td></tr></table>
<p><b>Step 1 – critical path.</b> Art branch: 1 → 3 → 4 → 6 → 7 = 3 + 10 + 12 + 5 + 4 = <b>34 days</b>. Programming branch: 1 → 2 → 5 = 3 + 4 + 8 = 15 days, then it waits for task 6 before task 7. So the critical path is the art branch, 34 days at the 50% level.</p>
<p><b>Step 2 – buffer.</b> Gaps on the critical path: 2, 6, 8, 4, 4. Squares: 4 + 36 + 64 + 16 + 16 = 136. Square root of 136 ≈ 11.7 → <b>12 days</b>. Committed schedule: 34 + 12 = <b>46 days</b>. Compare: adding the 90% levels on the critical path gives 5 + 16 + 20 + 9 + 8 = 58 days, 12 days longer without being much safer.</p>
<p><b>Step 3 – compare with the time available.</b> The milestone has only 40 days, 6 short. Go down the cut ladder, keeping the pillar “every fight is a puzzle” (the in-combat salt mechanic is untouched):</p>
<table><tr><th>Step</th><th>Change</th><th>50%</th><th>90%</th><th>Gap</th></tr>
<tr><td>Reduce quantity</td><td>Task 4: 8 → 6 animations (drop 2 minor attacks)</td><td>12 → 9</td><td>20 → 15</td><td>8 → 6</td></tr>
<tr><td>Reuse</td><td>Task 6: reuse the existing salt dust effect</td><td>5 → 3</td><td>9 → 5</td><td>4 → 2</td></tr></table>
<p>New critical path: 3 + 10 + 9 + 3 + 4 = <b>29 days</b>. Gaps: 2, 6, 6, 2, 4 → squares 4 + 36 + 36 + 4 + 16 = 96, square root ≈ 9.8 → <b>10 days</b>. Committed schedule: 29 + 10 = <b>39 days ≤ 40</b>. It fits, with 1 day to spare. The second playtest round is not cut, because it is the only place to check whether the boss really works as a puzzle.</p>
<p><b>Step 4 – tracking.</b> Day 15: the chain is 12 / 29 ≈ 41% done, the buffer is 6 / 10 = 60% used. The buffer is burning faster than progress: report now, with options (for example, moving the 6th minor attack to an update); don't wait until the buffer is gone.</p>
<h3>Teardown: a good slip report email</h3>
<ul>
<li><b>The number:</b> “The Mute Digger boss has used 60% of its buffer with only 41% of the work done. Cause: the rig had to be redone because the boss needs to crouch and dig.”</li>
<li><b>The impact:</b> “If nothing changes, it is likely to be 3–5 days late against the day-40 milestone.”</li>
<li><b>The options:</b> “A. Move 1 minor attack to an update, keep the milestone. B. Keep all attacks, the milestone slips 4 days. C. Borrow 1 animator for a week from the regular enemy team, which then slips 3 days. I recommend A, because the minor attack doesn't serve a pillar.”</li>
<li><b>Professional lesson:</b> the recipient can decide in 5 minutes, with no extra meeting.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Estimating on someone else's behalf instead of asking the person doing the work</li><li>One 20% buffer for every task, regardless of uncertainty</li><li>Forgetting the “glue” work: integration, bug fixing, playtesting, waiting for reviews</li><li>“Must” takes almost all the effort, so there's nothing left to cut</li><li>Cutting what is easy to cut instead of what serves the pillars least</li></ul>
<h3>Professional checklist</h3>
<ul><li>Each task ≤ 2 weeks, with an owner and a definition of done</li><li>50% / 90% estimates from the people doing the work</li><li>Dependencies drawn and the critical path known</li><li>A shared buffer sized by uncertainty, with its assumptions written down</li><li>“Must” ≤ about 60% of the effort</li><li>A cut ladder prepared in advance, tied to the pillars</li><li>Slips reported with the number, the impact and 2–3 options</li></ul>
</div>`,
    takeaways: [
      "Split features into tasks of ≤ 2 weeks per discipline; most delays sit at the hand-offs between disciplines",
      "Estimate with 50% / 90% ranges; schedule at 50% and put one shared buffer on the critical path",
      "“Must” no more than about 60% of the effort; cut down the ladder: reduce, reuse, simplify, move, drop",
      "Report slips early with the number, the impact and options"
    ],
    exercise: "Pick a feature in your game. Split it into 5–8 tasks by discipline, record dependencies, estimate 50% / 90%, find the critical path and calculate the buffer. If time is short, write a cut ladder and show which pillar is still kept.",
    quiz: [
      { q: "Three sequential tasks on the critical path have gaps (90% − 50%) of 3, 4 and 12 days. Using the square root of the sum of squares, what is the shared buffer?", o: ["19 days", "13 days", "16 days", "9 days"], e: "3² + 4² + 12² = 9 + 16 + 144 = 169; square root = 13 days. Adding 3 + 4 + 12 = 19 would be too long, because tasks rarely all go badly at once." },
      { q: "Why pool the buffer at the end of the chain instead of building it into each task?", o: ["Per-task buffers tend to get used up", "That way managers won't know there is a buffer", "Because every task has the same uncertainty", "That way you can skip the estimation step"], e: "Student syndrome and Parkinson's law make each task's own buffer get used up; pooled, it stays visible and is used only when truly needed." },
      { q: "According to the DSDM recommendation, about how much of the effort should the “must” group take?", o: ["All of it, so the game is surely complete", "No more than about 30%", "Any amount, if the team agrees", "No more than about 60%"], e: "The rest (should, could) is where you cut when things slip, without touching what makes the game." },
      { q: "A feature is short of time. Which step should you try before dropping it entirely?", o: ["Add more people right away to meet the date", "Cut the final rounds of playtesting", "Reduce quantity or reuse existing work", "Make the team do overtime for weeks"], e: "The cut ladder: reduce quantity → reuse → simplify → move to an update → drop. Adding people to late work often makes it later (Brooks's law)." },
      { q: "Day 15: the chain is 40% done and 70% of the buffer is used. What should you do?", o: ["Wait until the buffer runs out, then report", "Report now, with 2–3 options and a pick", "Quietly cut tasks without asking anyone", "Raise the 90% level of the remaining tasks"], e: "A buffer burning faster than progress is an early signal. Reporting early with options gives the decision-maker time to choose." }
    ]
  },

  // ───────────────────────── s03 ─────────────────────────
  s03: {
    time: "50 min",
    title: "Learning from projects and making decisions",
    summary: "A senior isn't someone who is never wrong, but someone whose mistakes are cheap, fixed fast and learned from. This lesson teaches how to write a blameless postmortem, keep a decision log, tell reversible from irreversible decisions, avoid the sunk cost trap and set criteria for stopping a feature in advance.",
    goals: [
      "Run and write a blameless postmortem",
      "Keep a decision log good enough for later readers to understand why",
      "Choose how fast to decide based on how reversible the decision is",
      "Set kill criteria and decide whether to keep or drop a feature with data"
    ],
    body: `
<h3>Postmortems: looking back to do better next time</h3>
<p>A postmortem (a look back after a project or a milestone) is a session where the whole team answers: <b>what happened, why, and what we will do differently next time</b>. Game Developer magazine (formerly Game Developer Magazine, a sister publication of Gamasutra) is famous for its postmortem column: each article is written by the team that made the game, split into “what went right” and “what went wrong”, usually about five items each. The format is simple and worth copying.</p>
<p>You don't have to wait for the end of the project. A postmortem after each major milestone (vertical slice, alpha) helps fix things within this project, not only the next one.</p>

<h3>Blameless: why and how</h3>
<p>The blameless postmortem was described by John Allspaw in 2012, writing about engineering culture at Etsy: if anyone who honestly tells what they did wrong gets punished, people will hide things, and the organisation loses exactly the information it needs most. Blameless <b>does not mean nobody is accountable</b>; it means we ask “what system led a capable person to make that decision” instead of “who was stupid”.</p>
<ul>
<li>Talk about <b>decisions and the information available at the time</b>, not about personality.</li>
<li>Turn “Nam broke the build” into “the build had no automated check, so a faulty change slipped through”.</li>
<li>Every “what went wrong” must lead to <b>one concrete action</b>, with an owner and a deadline; otherwise the session is just venting.</li>
</ul>

<h3>Structure of a postmortem session</h3>
<ol>
<li><b>Timeline:</b> the main events and main decisions, with dates. Written before the meeting.</li>
<li><b>Data:</b> plan versus reality (time, scope, quality, results with players).</li>
<li><b>Went right / went wrong:</b> everyone writes separately first, then the notes are gathered, so loud voices don't drown out quiet ones.</li>
<li><b>Group and pick the 3 most important items</b> to act on. Ten action items means none get done.</li>
<li><b>Action items:</b> who, what, by when; the next postmortem checks them.</li>
</ol>

<h3>The decision log</h3>
<p>Six months later, nobody remembers why the boss has 3 phases instead of 4, or why crafting was dropped. Without records, the team argues the old question again or, worse, repeats a known mistake. A <b>decision log</b> (programmers call it an ADR, Architecture Decision Record, as proposed by Michael Nygard in 2011) records each important decision as a short entry:</p>
<table><tr><th>Field</th><th>Content</th></tr>
<tr><td>Context</td><td>What the problem is, which constraints (time, money, pillars)</td></tr>
<tr><td>Options</td><td>What was considered, what each gains and loses</td></tr>
<tr><td>Decision</td><td>What was chosen, by whom, on which date</td></tr>
<tr><td>Expected consequences</td><td>What we hope will happen and the risks accepted</td></tr>
<tr><td>When to revisit</td><td>Which signal would show the decision was wrong (review criteria)</td></tr></table>

<h3>Reversible or not</h3>
<p>In Amazon's 2015 letter to shareholders, Jeff Bezos split decisions into two types: those you can't come back from (he likened them to one-way doors) and those you can (two-way doors). The first type needs to be slow and careful; the second should be decided fast, by the people closest to the work. A common mistake is using the heavy process of type one for every decision.</p>
<table><tr><th>Reversible (decide fast)</th><th>Hard to reverse (decide slowly)</th></tr>
<tr><td>Damage values, cooldowns</td><td>Engine, release platform</td></tr>
<tr><td>Level order within a chapter</td><td>Monetisation model after launch</td></tr>
<tr><td>UI colours, tutorial text</td><td>Camera angle once half the levels are built</td></tr>
<tr><td>Trying a mechanic in a prototype</td><td>Cutting a character already announced to players</td></tr></table>
<p>A decision can change type over time: the camera angle is a two-way door in pre-production, but almost a one-way door once half the levels are built. That's one more reason to settle these things early.</p>

<h3>When to stop a feature</h3>
<p>The right question isn't “how much effort have we put into it” but <b>“from now on, is putting more effort into it worth more than using that effort on something else”</b>. Experienced people set <b>kill criteria</b> right at the start, while heads are still clear: “if by date X metric Y hasn't reached Z, we stop or change direction”.</p>

<div class="deep">
<h3>Why good people still decide badly: a deeper view</h3>
<p><b>The sunk cost trap.</b> Arkes and Blumer (1985) showed that people who paid full price for a theatre season ticket attended more plays than those who got a discount, even though the money paid couldn't be recovered in either case. In game development, “we've already spent 6 weeks” sounds very reasonable but is not a reason to continue.</p>
<p><b>Hindsight bias.</b> Fischhoff (1975) showed that once people know the outcome, they believe they “knew it all along” and judge that outcome as more predictable than it was. In postmortems this makes us blame past decisions too harshly. A timeline that records the information available <i>at the time</i> is the remedy.</p>
<p><b>Outcome bias.</b> Baron and Hershey (1988) showed that people judge a decision as good or bad largely by its outcome, even when the outcome came down to luck. Annie Duke (2018) calls this habit “resulting”. A good decision can have a bad outcome and vice versa; a postmortem should grade the two separately: <b>the decision process</b> and <b>the outcome</b>.</p>
<p><b>The premortem.</b> Gary Klein (2007) proposed the “premortem”: before starting, the team imagines the project has failed and writes down why. This helps people voice risks they would normally keep to themselves.</p>
<div class="case"><b>Case study: the Game Developer postmortem format</b><p>Game Developer's postmortem column ran for many years and was collected into a book (Postmortems from Game Developer, edited by Austin Grossman, 2003). Its strength: a fixed format makes many projects comparable, and readers see the same mistakes repeated across many studios (overly optimistic schedules, late features, weak tools). Its limit: the articles were written for publication, almost only about shipped games, so they say little about cancelled projects and often soften the hard parts. Read them as selected data, not the whole truth.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Blameless means nobody is accountable.”</b> Every action item still has an owner; only punishment for telling the truth is removed.</li>
<li><b>“A good outcome means the decision was right.”</b> It may have been luck. Ask: with the information available then, was the decision reasonable?</li>
<li><b>“Important decisions need long meetings.”</b> Only hard-to-reverse decisions need to be slow. Long meetings over reversible decisions waste the whole team's time.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Decide fast or wait for more information:</b> waiting is safer but the team stands still. A rule of thumb: once you have about 70% of the information you need and the decision is reversible, decide.</li>
<li><b>Detailed or light records:</b> record everything and nobody reads it; record nothing and old arguments return. Only record decisions that affect the pillars, the schedule or several disciplines.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: keep or stop a feature</h3>
<ol>
<li><b>From the start, write kill criteria</b>: metric, threshold, check date. Put them in the decision log.</li>
<li><b>On the check date, gather data</b>: playtests, effort used, 50% / 90% estimate of the remaining work.</li>
<li><b>Remove the “already spent” column from the comparison table.</b> Compare only what is left: remaining effort, value delivered, pillar served.</li>
<li><b>Compare with using that effort on something else.</b></li>
<li><b>Decide, record, tell the team.</b> If stopping: keep the prototype and documents, write down what was learned.</li>
</ol>
<h3>Worked example: the salt grappling hook in “Black Salt”</h3>
<p>Feature: a grappling hook (fire a hook into a salt block to pull yourself or pull enemies). 6 person-weeks already spent. Kill criteria written at the start: “After 2 playtest rounds, at least 50% of players use the hook in combat of their own accord (not only when the game forces it), and the average liking score is ≥ 3.5/5.” The numbers were set by the lesson for illustration.</p>
<table><tr><th>Metric</th><th>Threshold</th><th>Result</th></tr>
<tr><td>Used in combat voluntarily</td><td>≥ 50%</td><td>3 / 10 players = 30%</td></tr>
<tr><td>Average liking score</td><td>≥ 3.5</td><td>(4 + 3 + 2 + 3 + 4 + 2 + 3 + 3 + 4 + 2) / 10 = 30 / 10 = 3.0</td></tr></table>
<p>Neither metric passes. The developer estimates the remaining work: 5 person-weeks (50%), 9 person-weeks (90%). The alternative: use those 5 person-weeks to build 1 more boss and 4 salt puzzles, content that playtests scored 4.2/5.</p>
<table><tr><th>Option</th><th>Remaining effort (50% / 90%)</th><th>Expected value</th><th>Pillar “every fight is a puzzle”</th></tr>
<tr><td>A. Keep building the hook</td><td>5 / 9 person-weeks</td><td>Unproven (3.0 / 5)</td><td>Possibly, if players use it</td></tr>
<tr><td>B. Change direction: hook only in puzzles</td><td>2 / 3 person-weeks</td><td>Medium; 2 players praised it in puzzles</td><td>Partly</td></tr>
<tr><td>C. Stop, move effort to the boss and puzzles</td><td>5 / 7 person-weeks</td><td>Proven (4.2 / 5)</td><td>Yes</td></tr></table>
<p><b>Decision:</b> choose B for 2 weeks with new kill criteria (≥ 6 / 10 players solve the hook puzzle without hints); if it fails, switch to C. The 6 weeks already spent don't appear in the table, because they can't be recovered under any option. This is a reversible decision, so the lead designer and the producer decide in a 30-minute meeting and record it in the log.</p>
<h3>Teardown: a one-page postmortem of the “Black Salt” vertical slice</h3>
<ul>
<li><b>Went right:</b> playtesting with strangers from week 3 caught the overly hard first puzzle early; milestone criteria had numbers, so the review took only 1 hour.</li>
<li><b>Went wrong:</b> the boss rig had to be redone because the spec didn't say the boss needs to crouch and dig; the hook was built for 6 weeks before it had clear kill criteria.</li>
<li><b>Rewritten blamelessly:</b> not “the artist built the rig wrong”, but “the boss spec template had no field for special poses, so the information never reached the rigger”.</li>
<li><b>Action items:</b> add a “special poses” field to the spec template (lead designer, next week); every new feature must have kill criteria before it starts (producer, effective immediately).</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>The postmortem turns into a bragging session or a blame session</li><li>A list of lessons with no owners and no deadlines</li><li>Judging decisions by outcome, forgetting to ask what was known then</li><li>Keeping a feature because “we've worked on it so long”</li><li>Setting kill criteria after seeing the data</li></ul>
<h3>Professional checklist</h3>
<ul><li>A postmortem after each major milestone, with a timeline written beforehand</li><li>Everyone writes separately before the group discussion</li><li>At most 3 action items, with owners and deadlines</li><li>Important decisions have a log entry: context, options, reasons, review criteria</li><li>Classify a decision as reversible or not before choosing how to decide</li><li>New features have kill criteria from day one</li><li>The comparison table only has what remains, not what was already spent</li></ul>
</div>`,
    takeaways: [
      "A blameless postmortem asks which system led to a decision, and always ends with owned action items",
      "A decision log records context, options, reasons and review criteria",
      "Decide reversible things fast; decide hard-to-reverse things slowly and settle them early",
      "Set kill criteria at the start; when deciding to keep or drop, compare only what remains, not effort already spent"
    ],
    exercise: "Write a one-page postmortem for your latest project or game jam: timeline, 3 things that went right, 3 that went wrong (written blamelessly), 3 action items with deadlines. Then write a decision log entry for one big decision in that project.",
    quiz: [
      { q: "Which sentence is written in blameless postmortem style?", o: ["Nam was careless, so the build broke down", "No automated check, so the bug slipped by", "Everyone was at fault, so nothing needs fixing", "Next time everyone should be more careful"], e: "Blameless looks for gaps in the system and leads to fixable actions; it isn't ignoring accountability or a vague general appeal." },
      { q: "Which decision is hardest to reverse and should be made slowly and carefully?", o: ["Tuning the damage of one sword", "Swapping two levels in chapter 2", "Changing engine with half the game built", "Changing the wording on a tutorial screen"], e: "Changing engine midway is a one-way door: everything built must be ported or redone. The other three can be fixed in hours." },
      { q: "10 players rate a feature: 4, 3, 2, 3, 4, 2, 3, 3, 4, 2. The kill criterion is an average ≥ 3.5. Which conclusion is correct?", o: ["Average 3.0, below the threshold", "Average 3.5, just meets the threshold", "Average 3.2, close to the threshold", "Average 2.8, well below the threshold"], e: "Sum 4+3+2+3+4+2+3+3+4+2 = 30; 30 / 10 = 3.0 < 3.5." },
      { q: "Why set kill criteria right when a feature starts?", o: ["To keep the publisher happy", "So no playtesting is needed later", "So the feature is sure to be kept", "To avoid the sunk cost trap later"], e: "At the start no effort has been sunk yet, so the threshold is more objective. Set after seeing the data, it's easy to adjust the threshold to fit." },
      { q: "A decision had a good outcome. How should the postmortem grade it?", o: ["Right, the outcome has proven it", "Grade process and outcome apart", "Skip it, only look at what failed", "Wrong, it may have been pure luck"], e: "Outcome bias (Baron & Hershey, 1988) makes us grade by outcome. Ask separately: with the information then, was the process reasonable?" }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.s01 = {
  ex: { title: "“Done” criteria for the “Black Salt” vertical slice", html: `
<table><tr><th>Discipline</th><th>Criterion</th><th>How to check</th></tr>
<tr><td>Design</td><td>2 salt puzzles, 3 enemy types, 1 boss playable start to end</td><td>Play the whole floor with no debug commands</td></tr>
<tr><td>Design</td><td>Strangers understand the first puzzle</td><td>≥ 4/5 people solve it without hints</td></tr>
<tr><td>Art / audio</td><td>Near-final quality for 1 floor</td><td>Art lead approves; no placeholder art left</td></tr>
<tr><td>Production</td><td>Measure the cost of 1 floor</td><td>Record actual person-weeks, recompute the 6-floor plan</td></tr></table>
<p>18-month schedule: 91 person-months, pre-production 16 (≈ 17.6%).</p>` },
  steps: [
    "Pick your game (or a hypothetical one) and a team size",
    "Build a milestone table: months, people, person-months",
    "Write the main question each milestone must answer",
    "Write 3–6 measurable “done” criteria for the vertical slice, each with a way to check",
    "Note the 3 biggest risks and which milestone removes each"
  ],
  fields: [["Milestone table (months · people · person-months)", "", 6], ["Main question of each milestone", "", 4], ["Vertical slice “done” criteria and how to check", "", 5], ["3 big risks and the milestone that removes each", "", 3]],
  check: ["All milestones from concept to post-launch", "Person-months add up correctly", "Every criterion has a number or a concrete check", "The vertical slice measures the cost of one unit of content", "Each big risk is tied to a milestone"]
};
GD_EN.practice.s02 = {
  ex: { title: "Critical path and buffer for the “Mute Digger” boss", html: `
<table><tr><th>Task on the critical path</th><th>50%</th><th>90%</th><th>Gap</th></tr>
<tr><td>Spec</td><td>3</td><td>5</td><td>2</td></tr><tr><td>Model + rig</td><td>10</td><td>16</td><td>6</td></tr><tr><td>Animation</td><td>12</td><td>20</td><td>8</td></tr><tr><td>Effects</td><td>5</td><td>9</td><td>4</td></tr><tr><td>Playtest + tuning</td><td>4</td><td>8</td><td>4</td></tr></table>
<p>Critical path 34 days; buffer √136 ≈ 12; commitment 46 days. Milestone has 40 days → animations 8 → 6, reuse effects → 29 + √96 ≈ 29 + 10 = 39 days.</p>` },
  steps: [
    "Pick a feature and write the pillar it serves",
    "Split it into 5–8 tasks by discipline, recording dependencies",
    "Write the 50% and 90% levels for each task",
    "Find the critical path and size the buffer as the square root of the sum of squared gaps",
    "If time is short, write a cut ladder and recalculate"
  ],
  fields: [["Feature and the pillar it serves", "", 2], ["Task table (discipline · depends on · 50% · 90%)", "", 7], ["Critical path, buffer and committed schedule", "", 3], ["Cut ladder if time is short (and pillar kept)", "", 4]],
  check: ["Each task ≤ 2 weeks, with a responsible discipline", "Dependencies recorded and the critical path shown", "The buffer is calculated, not guessed", "The cut ladder starts with what serves the pillars least", "The calculations have been checked"]
};
GD_EN.practice.s03 = {
  ex: { title: "Keep or stop the grappling hook in “Black Salt”", html: `
<table><tr><th>Option</th><th>Remaining effort (50% / 90%)</th><th>Value</th></tr>
<tr><td>A. Keep building</td><td>5 / 9 person-weeks</td><td>Unproven (3.0/5)</td></tr>
<tr><td>B. Hook only in puzzles</td><td>2 / 3 person-weeks</td><td>Medium</td></tr>
<tr><td>C. Stop, build boss and puzzles</td><td>5 / 7 person-weeks</td><td>Proven (4.2/5)</td></tr></table>
<p>Choose B for 2 weeks with new kill criteria; if it fails, switch to C. The 6 weeks already spent are not in the table.</p>` },
  steps: [
    "Pick a finished project or game jam",
    "Write a timeline of the main decisions",
    "Write 3 things that went right and 3 that went wrong, blamelessly",
    "Pick 3 action items, with owners and deadlines",
    "Write a decision log entry, stating whether it is reversible and the review criteria"
  ],
  fields: [["Timeline of the main decisions", "", 4], ["3 went right · 3 went wrong (blameless)", "", 6], ["3 action items (who · what · deadline)", "", 3], ["One decision log entry", "", 5]],
  check: ["The timeline records what was known then, not hindsight", "No sentence blames a person's character", "Each thing that went wrong leads to a concrete action", "The log entry has options, reasons and review criteria", "The decision is classified as reversible or not"]
};

GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  s01: [
    ["How many months and people per phase? Multiply for person-months, then add up.", "Concept: month 1, 2 people, 2\nPre-production: months 2–5, 4 people, 16\nProduction: months 6–12, 6 people, 42\nAlpha → beta: 13–15, 6 people, 18\nBeta → release: 16–17, 5 people, 10\nPost-launch: 18, 3 people, 3\nTotal 91 person-months"],
    ["Which big question does each milestone remove? One sentence each.", "Concept: is it worth making?\nPre-production: is the loop fun?\nVertical slice: what will the final look like, what does a floor cost?\nAlpha: are all features in?\nBeta: is all content in and stable?"],
    ["Does each line have a number or a check? Could someone else check it alone?", "1 floor, 15 minutes of play, no placeholder art (art lead approves)\n≥ 4/5 strangers solve the first puzzle alone\n≥ 4/5 say they want the next floor\nRecord actual person-weeks for 1 floor"],
    ["What could break the project? Which milestone is the earliest point to find out?", "Salt mechanic not fun → pre-production\nOne floor costs more than planned → vertical slice\nSystems don't fit together → alpha"]
  ],
  s02: [
    ["What is the feature, and which pillar of the game does it serve?", "The “Mute Digger” boss, serving the pillar “every fight is a puzzle”."],
    ["Which discipline owns each task, what does it wait for, and what are the 50% / 90% days?", "1 Spec · Design · — · 3 / 5\n2 Greybox · Level · 1 · 4 / 7\n3 Model + rig · Art · 1 · 10 / 16\n4 Animation · Animation · 3 · 12 / 20\n5 Behaviour · Programming · 1, 2 · 8 / 14\n6 Effects · VFX · 4 · 5 / 9\n7 Playtest · Design · 5, 6 · 4 / 8"],
    ["Which chain is longest? Square the gaps on it, add them, take the square root.", "Critical path 1 → 3 → 4 → 6 → 7 = 34 days\nGaps 2, 6, 8, 4, 4 → 136 → √136 ≈ 12\nCommitment 46 days"],
    ["How many days short? Go down the ladder: reduce, reuse, simplify, move, drop.", "6 days short.\nAnimations 8 → 6; reuse the salt dust effect.\nNew: 29 + √96 ≈ 39 days. Keep the in-combat salt mechanic and both playtest rounds."]
  ],
  s03: [
    ["Which decisions changed the project's direction, and what did the team know then?", "Week 2: chose the salt mechanic (prototype existed).\nWeek 5: started the hook, no kill criteria.\nWeek 9: first playtest with strangers."],
    ["Write about systems and decisions, not people's character.", "Right: stranger playtests from week 3; milestone criteria with numbers; reused old tools.\nWrong: spec template lacked a special-poses field; the hook had no kill criteria; no automated build check."],
    ["Who, what, by when? At most 3 items.", "Lead designer: add a poses field to the spec template, next week.\nProducer: new features need kill criteria, effective now.\nProgramming: add a build check, 2 weeks."],
    ["Context · options · decision · reversible? · when to revisit?", "Context: hook at 30% voluntary use, 3.0/5.\nOptions: keep building / puzzles only / stop.\nDecision: puzzles only, 2 weeks (reversible).\nRevisit: if < 6/10 players solve it alone, stop."]
  ]
});

GD_EN.references = GD_EN.references || {};
GD_EN.references.s01 = {
  play: ["Watch: Double Fine Adventure (documentary series following the making of Broken Age)", "Watch: Noclip's documentaries on how games were made", "Play a game with an old demo and its final release to compare the vertical slice with what shipped"],
  read: ["Blood, Sweat, and Pixels – Jason Schreier (many stories about milestones and crunch)", "The Game Production Handbook – Heather Maxwell Chandler (production phases)", "Agile Game Development with Scrum – Clinton Keith (milestones and short iterations in game development)"]
};
GD_EN.references.s02 = {
  play: ["Shovel Knight (compare the original with the later campaign updates)", "Replay one of your game jams and note which tasks took longer than planned"],
  read: ["Software Estimation: Demystifying the Black Art – Steve McConnell (estimating with ranges, the cone of uncertainty)", "Critical Chain – Eliyahu M. Goldratt (a buffer for the whole chain)", "The Mythical Man-Month – Frederick P. Brooks Jr. (why adding people doesn't rescue a late project)"]
};
GD_EN.references.s03 = {
  play: ["Read a postmortem on Game Developer (gamedeveloper.com) and note the recurring “what went wrong” items", "Play a game with a feature cut during development (often told in postmortems or interviews) and guess why"],
  read: ["Blameless PostMortems and a Just Culture – John Allspaw (Etsy, 2012)", "Thinking in Bets – Annie Duke (decisions and outcomes are two different things)", "Performing a Project Premortem – Gary Klein (Harvard Business Review, 2007)", "Postmortems from Game Developer – edited by Austin Grossman"]
};

GD_EN.sourceCatalog = Object.assign(GD_EN.sourceCatalog || {}, {
  snChandlerProd: { t: "The Game Production Handbook (book)" },
  snKeith: { t: "Agile Game Development with Scrum (book)" },
  snMcConnell: { t: "Software Estimation: Demystifying the Black Art (book)" },
  snGoldratt: { t: "Critical Chain (book)" },
  snBrooks: { t: "The Mythical Man-Month (book)" },
  snDuke: { t: "Thinking in Bets (book)" },
  snGrossman: { t: "Postmortems from Game Developer (book)" }
});

GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  s01: { note: "Milestone names and boundaries differ between studios; the table in the lesson is a common split. The 18-month schedule, costs and numbers for “Black Salt” are illustrative and have been recalculated. The Destiny details follow Jason Schreier's book." },
  s02: { note: "Sizing the buffer as the square root of the sum of squares is a common approach when applying critical chain, and assumes tasks slip independently. The “must” threshold of about 60% is a DSDM recommendation. The numbers for the “Mute Digger” boss are illustrative and have been recalculated." },
  s03: { note: "“Decide at about 70% of the information” is a common rule of thumb, not a research finding. The grappling hook playtest numbers are illustrative and have been recalculated." }
});
