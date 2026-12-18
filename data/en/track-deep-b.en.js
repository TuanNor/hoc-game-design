// English: deep dives for track lessons Monetization, Level, Encounter (pairs with data/track-deep-b.js).
(function (D) {
  D("mo1", `
<h3>How a senior reads metrics differently from a junior</h3>
<p>A junior looks at one total (DAU is up 8% this month) and draws a conclusion. A senior immediately asks three questions: <b>which group of players is this number about</b>, <b>over what time window</b>, and <b>could it have gone up for reasons unrelated to design</b> (holidays, an ad campaign, a counting bug). That is why they work mainly with <b>cohorts</b> (groups of players who installed on the same day or week) instead of blended totals. Blended DAU can rise just because this week's ad spend was high, while the retention of each cohort is going down.</p>
<h3>The process when proposing a change</h3>
<ol>
<li><b>Ask a question and form a hypothesis.</b> “If we cut the FTUE from 12 to 7 minutes, D1 will rise, because the logs show 30% of players quit at minutes 8–10.”</li>
<li><b>Pick one primary metric and a few guardrail metrics.</b> Primary: D1. Guardrails: D7, conversion, sessions per day. A change that raises D1 but lowers D7 is a bad change.</li>
<li><b>Design an A/B test</b> (split new players into two random groups, one gets the old version, one gets the new). Estimate in advance how many players you need.</li>
<li><b>Read results by cohort and by segment</b> (payers and non-payers, by country, by device).</li>
<li><b>Decide and write it down</b>: keep, drop or keep tuning, with the reason, so nobody later re-tests exactly what already failed.</li>
</ol>
<p>When reviewing a junior's work, a senior usually marks exactly these spots: no metric definition (is D1 “came back on calendar day 1” or “came back within 24 hours”?), no guardrail metrics, a sample that is too small, and comparing two periods in different seasons.</p>
<h3>Worked example: choosing between “raise prices” and “fix the FTUE”</h3>
<p>Estimate active days in the first 30 days by adding up daily retention (day 0 is always 100%). Split into three stretches and use the average retention of each stretch. Current ARPDAU is 1,500 VND.</p>
<table><tr><th>Option</th><th>Day 0</th><th>Days 1–6 (6 days)</th><th>Days 7–29 (23 days)</th><th>Active days</th><th>ARPDAU</th><th>30-day LTV</th></tr>
<tr><td>Current</td><td>1</td><td>6 × 25% = 1.5</td><td>23 × 10% = 2.3</td><td>4.8</td><td>1,500 VND</td><td>7,200 VND</td></tr>
<tr><td>A: raise bundle prices</td><td>1</td><td>6 × 22% = 1.32</td><td>23 × 8.5% = 1.955</td><td>4.275</td><td>1,800 VND</td><td>7,695 VND</td></tr>
<tr><td>B: fix the FTUE</td><td>1</td><td>6 × 30% = 1.8</td><td>23 × 12% = 2.76</td><td>5.56</td><td>1,500 VND</td><td>8,340 VND</td></tr></table>
<p>Option A raises ARPDAU by 20% but makes some players quit early, so LTV only rises about 7%. Option B doesn't change prices, yet LTV rises about 16%, and it also keeps more players for the community, events and leaderboards. This is why the main lesson says “raising D30 is usually worth more than raising prices”.</p>
<p><b>How many players do you need for a test?</b> A common rule of thumb (Lehr's rule, for 95% confidence and 80% power): each group needs about 16 × p × (1 − p) / δ² players, where p is the current rate and δ is the difference you want to detect. Conversion is 3% and you want to detect a rise to 3.3% (δ = 0.003): 16 × 0.03 × 0.97 / 0.000009 ≈ 51,700 players per group. A game with 2,000 installs a day needs almost 52 days to fill both groups. A senior knows this before promising the producer “results in two weeks”.</p>
<div class="case"><b>Case study: Supercell and soft launch</b><p>Supercell is known for soft-launching games in a few small markets before going global, then stopping games whose metrics miss expectations even after many months of work. Smash Land is a public example: it was soft-launched in 2015 and then cancelled. The lesson for designers: early metrics (retention, sessions per day) are used as a real gate, not to decorate a report, and the team must agree in advance which numbers mean go and which mean stop.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Being fooled by a change in player mix.</b> ARPDAU can rise just because more non-payers left, not because anyone bought more.</li>
<li><b>Stopping a test as soon as results look good.</b> Checking every day and stopping the moment it looks “significant” sharply raises the chance of a wrong conclusion.</li>
<li><b>Optimising for the biggest spenders.</b> A very small group of big spenders can pull ARPPU up, but designing around them easily harms the experience for the majority and creates ethical risk.</li>
<li><b>Reporting only averages.</b> Averages hide the distribution; also look at the median and at segments.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Metric definitions written in the document</li><li>One primary metric and at least two guardrail metrics</li><li>Sample size and test duration estimated before starting</li><li>Read by cohort and segment, not just blended totals</li><li>Decision and reason recorded</li></ul>`,
  { q: "Day 0 counts as 1 day, days 1–6 average 20% retention, days 7–29 average 10%, ARPDAU is 2,000 VND. Roughly what is the 30-day LTV?", o: ["About 4,500 VND per player", "About 6,600 VND per player", "About 9,000 VND per player", "About 12,000 VND per player"], e: "Active days = 1 + 6 × 0.2 + 23 × 0.1 = 1 + 1.2 + 2.3 = 4.5 days. 30-day LTV ≈ 4.5 × 2,000 = 9,000 VND. If you forget that retention falls over time, you get a much higher number." });

  D("mo2", `
<h3>A live ops calendar at senior level: a capacity plan, not a list of ideas</h3>
<p>A junior writes the calendar as a list of cool events. A senior writes it as a <b>production plan</b>: every slot must answer who builds it, how many person-days it costs, which content is reused, what the operational risks are, and which metric measures success. In live games the calendar is usually <b>locked 6–8 weeks ahead</b>, because art, audio, localisation, testing and app store review all take time.</p>
<h3>The process for one event, start to finish</h3>
<ol>
<li><b>Goal</b>: is this event meant to bring lapsed players back, hold players mid-season, or launch new content? An event should have one main goal.</li>
<li><b>Pick a template</b>: reuse an existing template (collection, leaderboard, community) and only change the data. Build a new template only for a clear reason.</li>
<li><b>Playtime budget</b>: calculate how many minutes a day the median player needs to finish (see the example below).</li>
<li><b>Runbook</b>: on/off times per time zone, who is on call, how to switch it off in an emergency, the compensation policy if something breaks.</li>
<li><b>Post-mortem</b>: participation rate, completion rate, effect on retention and revenue, community feedback, and one thing to do differently next time.</li>
</ol>
<p>When reviewing a junior's calendar, a senior checks: do two time-hungry events overlap; do events “cannibalise” each other's revenue (two big offers in the same week usually make each sell worse); is there a week where the team must build brand-new content while also fixing bugs from a big update.</p>
<h3>Worked example: the playtime budget</h3>
<p>Data shows the median player plays 35 minutes a day, and daily routines (daily quests, harvesting, ranked matches) already take 20 of them. So the event should ask for about <b>15 minutes a day</b> if you want the median player to finish without feeling pressured.</p>
<table><tr><th>Option</th><th>Event points needed</th><th>Points per minute played</th><th>Total minutes</th><th>Days</th><th>Minutes per day</th><th>Verdict</th></tr>
<tr><td>A</td><td>1,400</td><td>15</td><td>≈ 93</td><td>7</td><td>≈ 13</td><td>Within budget</td></tr>
<tr><td>B</td><td>2,100</td><td>15</td><td>140</td><td>7</td><td>20</td><td>5 minutes over, only heavy players finish</td></tr>
<tr><td>B revised</td><td>2,100</td><td>15</td><td>140</td><td>10</td><td>14</td><td>Event lengthened to fit the budget</td></tr></table>
<p>Seniors usually set two milestones: the main reward reachable on the median player's budget, and a bonus reward (usually cosmetic) for heavier players. Target: around 55–65% of participants reach the main reward. Much lower means the event is too heavy; close to 100% means it's too easy and the reward is wasted.</p>
<h3>The cost of a reusable template</h3>
<p>Suppose a “collection” template costs 15 person-days of programming and UI the first time, and each reuse costs 3 person-days for data, art and testing. Used 8 times a year: 15 + 8 × 3 = 39 person-days, versus 8 × 15 = 120 person-days if every event were built from scratch. This is why seniors invest in flexible templates before planning a dense calendar.</p>
<div class="case"><b>Case study: Fortnite's seasonal rhythm</b><p>Fortnite builds its calendar around seasons: each season has its own battle pass, new challenges unlock weekly, and occasionally there is a one-time live event inside the game. The event that ended Chapter 1 in 2019 is a famous example: a black hole swallowed the map, and the game was essentially unplayable for about two days until Chapter 2 launched. The lesson: a steady rhythm (weekly challenges, seasons) sustains habits, while rare big moments give the community something to talk about. A moment like that takes the whole team months to prepare, so it can't be a weekly thing.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Measuring an event only by that week's revenue.</b> A heavy event can sell well but lower next week's retention; look at both.</li>
<li><b>A calendar with no room for incidents.</b> An update slipping by a week is normal; a good calendar has a backup event built from old content.</li>
<li><b>Too much fear of missing out (FOMO).</b> Rewards that appear once and never return tire players and make them anxious; many games bring old rewards back after a while.</li>
<li><b>Forgetting time zones and busy players.</b> A 48-hour event that falls on working days in one region is unfair to players there.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Each event has one main goal and a metric</li><li>The median player's minutes per day fit the budget</li><li>There is a runbook and a compensation policy</li><li>No two heavy events or two big offers in the same week</li><li>A post-mortem after every event</li></ul>`,
  { q: "An event needs 1,800 points, players earn 15 points per minute, it runs 8 days, and the budget is 15 minutes a day. Which assessment is right?", o: ["Needs 15 minutes a day, right on budget", "Needs 12 minutes a day, under the budget", "Needs 20 minutes a day, over the budget", "Needs 18 minutes a day, a bit over budget"], e: "1,800 / 15 = 120 minutes; 120 / 8 = 15 minutes a day, exactly the budget." });

  D("mo3", `
<h3>Pricing is design, not just a number</h3>
<p>Players don't compare a price with the cost of making the game; they compare it with <b>a reference point in their head</b>: the bundle next to it, the price last time, the price of a coffee. A senior understands these psychological mechanisms to make the shop clear and fair, and also to <b>notice when they themselves are being manipulative</b>. The line is simple: techniques that help players understand value correctly are fine; techniques that make them misunderstand, or decide when they aren't thinking clearly, are not.</p>
<h3>Concepts to know</h3>
<ul>
<li><b>Anchoring</b>: the first number people see shapes how they perceive later numbers. Responsible use: list bundles from small to large, state amount and price clearly. Never create a fake struck-through “original price” that was never actually charged; consumer protection law in many countries forbids this.</li>
<li><b>Price points</b>: app stores only let you choose prices from fixed tiers. A bundle ladder usually has 5–6 tiers, spaced far enough apart that each bundle has a reason to exist.</li>
<li><b>Value perception</b>: players judge bundles by “how much do I get per unit of money”. Bonuses on bigger bundles must be real and calculable.</li>
<li><b>The first purchase</b>: the biggest barrier is moving from “never paid” to “paid once”. A starter pack lowers that barrier with a low price and clear value.</li>
<li><b>Regional pricing</b>: the same bundle priced according to each country's purchasing power. Steam offers publishers a regional pricing recommendation tool.</li>
</ul>
<h3>Worked example: a gem bundle ladder</h3>
<p>Base rate: 5 gems per 1,000 VND on the smallest bundle.</p>
<table><tr><th>Price</th><th>Gems</th><th>Gems / 1,000 VND</th><th>Bonus vs smallest bundle</th></tr>
<tr><td>20,000 VND</td><td>100</td><td>5.0</td><td>0%</td></tr>
<tr><td>50,000 VND</td><td>260</td><td>5.2</td><td>+4%</td></tr>
<tr><td>100,000 VND</td><td>550</td><td>5.5</td><td>+10%</td></tr>
<tr><td>200,000 VND</td><td>1,150</td><td>5.75</td><td>+15%</td></tr>
<tr><td>500,000 VND</td><td>3,000</td><td>6.0</td><td>+20%</td></tr>
<tr><td>1,000,000 VND</td><td>6,250</td><td>6.25</td><td>+25%</td></tr></table>
<p>The bonus rises evenly and modestly, with no jump at the top bundle, so players aren't pushed to a bundle beyond their means just because it's “a better deal”. The featured item costs 550 gems, matching the 100,000 VND bundle exactly, so no leftover balance.</p>
<p><b>Starter pack</b>: 25,000 VND, one purchase only, giving 300 gems and an outfit. The 300 gems alone, at the base rate, are worth 300 / 5 = 60 thousand VND, i.e. 60 / 25 = 2.4 times the price. A senior weighs two things: the value must be clear enough for players to try, but if it's too high, every later bundle looks “expensive” and feels disappointing. So the starter pack clearly says “one time only, for new players”, uses no fake countdown timer, and doesn't pop up to block the screen again and again.</p>
<h3>Responsible design: what a senior requires in the spec</h3>
<ul>
<li>Real-money price shown next to virtual currency wherever there is a buy button.</li>
<li>A clear confirmation step before charging; no buy button where it's easy to tap by accident.</li>
<li>Spending limits and parental controls for minors.</li>
<li>No offers targeted at moments when the player keeps losing or is frustrated.</li>
<li>Random items: publish the odds, have a guaranteed threshold (pity), and show how many pulls remain until it. Genshin Impact is a well-known example of publishing the guarantee threshold for character banners.</li>
</ul>
<div class="case"><b>Case study: Epic Games and the FTC in 2022</b><p>At the end of 2022, the US Federal Trade Commission (FTC) reached a settlement with Epic Games in which Epic paid 245 million USD to refund Fortnite players. The FTC alleged that the interface made it easy to make unintended purchases with a single button press and that children could buy without parental consent. Epic changed its purchase flow. The lesson for designers: button layout, confirmation steps and refund policy aren't small UI details; they are decisions with legal and trust consequences.</p></div>
<h3>On loot-box regulation (information that changes easily)</h3>
<p>Beyond the milestones above: in 2022 the Dutch Council of State ruled that card packs in the FIFA games did not breach the country's gambling law, overturning an earlier fine; in the US, the ESRB has had a dedicated label since 2020 for games that sell random items. This area changes constantly; always re-check with your legal team before launch.</p>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>A huge bonus jump on the biggest bundle</b> (+100% at the top) pushes players to spend beyond their means.</li>
<li><b>Copying the USD price ladder</b> to another market without considering purchasing power.</li>
<li><b>A starter pack that's too generous</b> makes every later bundle look bad.</li>
<li><b>Personalised offers</b> based on signs that a player is vulnerable.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Bundle bonuses rise evenly and are calculable</li><li>Item prices match multiples of bundles</li><li>Starter pack is one-time, no fake countdown</li><li>Confirmation step and limits for children</li><li>Legal consulted for every market</li></ul>`,
  { q: "Base rate is 5 gems per 1,000 VND. A 25,000 VND starter pack gives 300 gems. About how many times the pack price are the gems alone worth?", o: ["About 1.25 times the price", "About 3 times the price", "About 6 times the price", "About 2.4 times the price"], e: "300 gems / 5 = 60 thousand VND of value; 60 / 25 = 2.4 times." });

  D("lv1", `
<h3>A senior locks metrics first, then builds levels</h3>
<p>In a studio, changing jump height after 20 levels are built means re-checking every gap, every ledge, every wall. So seniors <b>lock the metrics table with the gameplay programmer and the camera designer before building real levels</b>, then treat it as law. They build a <b>metrics gym</b>: an area of grey blocks only, with gaps from 2 to 6 m in 0.5 m steps, ledges from 0.5 to 2.5 m, doors, corridors, cover of every size. Whenever character stats change, running through this level shows immediately what is affected.</p>
<h3>Blockout process at senior level</h3>
<ol>
<li><b>Standard grid</b>: choose a grid step (usually 0.5 m or 1 m) and snap every block to it, so art can easily replace blocks with a modular kit of the same sizes.</li>
<li><b>Camera first, decoration later</b>: third-person games need ceilings much higher than the character (often 4 m or more) so the camera doesn't hit the ceiling in corridors.</li>
<li><b>Time the critical path with a stopwatch</b>: run it, time each section, compare with the intended pacing.</li>
<li><b>Blockout review</b>: the lead looks at the level before any art. Fixes are cheapest at this stage.</li>
<li><b>Hand-off to art</b>: with notes on measurements that must not change (jump gaps, cover heights, sightlines to landmarks).</li>
</ol>
<p>When reviewing a junior's blockout, a senior walks the level looking for: gaps in the ambiguous zone, ledges exactly at jump height, spots where the camera gets stuck, a critical path without landmarks, and blocks not snapped to the grid.</p>
<h3>Worked example: calculating jump distance from physics values</h3>
<p>The programmer tells you: jump launch speed 7 m/s, gravity 20 m/s² (games often use stronger-than-real gravity for snappy jumps), run speed 6 m/s.</p>
<ul>
<li>Maximum jump height = v² / (2g) = 49 / 40 ≈ 1.2 m.</li>
<li>Air time when landing at the same height = 2v / g = 14 / 20 = 0.7 s.</li>
<li>Jump distance on flat ground = 6 × 0.7 = 4.2 m.</li>
</ul>
<p>Jumping up or down a ledge changes the distance. Height over time: y = 7t − 10t².</p>
<table><tr><th>Situation</th><th>Equation</th><th>Landing time</th><th>Max distance</th><th>Safe gap (design)</th></tr>
<tr><td>Flat ground</td><td>7t − 10t² = 0</td><td>0.7 s</td><td>4.2 m</td><td>≤ 3.5 m</td></tr>
<tr><td>Up onto a 1 m ledge</td><td>7t − 10t² = 1</td><td>0.5 s</td><td>3.0 m</td><td>≤ 2.5 m</td></tr>
<tr><td>Down a 2 m drop</td><td>7t − 10t² = −2</td><td>≈ 0.92 s</td><td>≈ 5.5 m</td><td>≤ 4.5 m</td></tr></table>
<p>For a 1 m ledge: 10t² − 7t + 1 = 0 gives t = 0.2 or 0.5; the character reaches the edge on the way down, i.e. t = 0.5 s, distance 3 m. Many juniors take the 4 m figure from the table and put a 3.5 m gap up a 1 m ledge, and players can never make it. A “can't cross” gap should be clearly wider than the maximum (for example from 5.5 m on flat ground) so players don't keep trying.</p>
<p>If the game has <b>coyote time</b>, allowing a jump 0.1 s after leaving the edge, the character can launch up to 6 × 0.1 = 0.6 m later. That's a forgiveness zone and shouldn't be counted in the designed gap.</p>
<div class="case"><b>Case study: guidance colour moving from blockout into final art</b><p>Many third-person action games, such as Uncharted and the recent Tomb Raider games, mark climbable edges with a bright colour, often yellow or white. In 2023 “yellow paint” became a community debate: some felt it broke the sense of a real world, others needed it to avoid getting lost. Mirror's Edge (2008) took a different route: it coloured objects on the running route red, turning guidance colour into the visual style of the whole game. The lesson: blockout colour conventions are a design decision to lock early with art, not something for art to sort out at the end of the project.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Using one jump distance for every situation</b>, forgetting that jumping up a ledge is much shorter.</li>
<li><b>Not updating the metrics gym</b> when the programmer tweaks physics.</li>
<li><b>Designing with mouse and keyboard</b> and then testing on a gamepad: gamepads are less precise for aiming and movement, so gaps near the threshold become too hard.</li>
<li><b>Ignoring the camera</b>: the level fits the character but walls block the camera.</li>
</ul>
<h3>Checklist</h3>
<ul><li>A metrics gym exists and is updated with new values</li><li>Safe gaps calculated separately for flat, up a ledge, down a ledge</li><li>Every block snapped to the standard grid</li><li>Ceilings and corridors leave room for the camera</li><li>Notes on fixed measurements handed to art</li></ul>`,
  { q: "Jump launch speed 7 m/s, gravity 20 m/s², run speed 6 m/s. When jumping up onto a 1 m ledge, roughly what is the widest gap?", o: ["About 2 m from the edge", "About 3 m from the edge", "About 4.2 m from the edge", "About 5.5 m from the edge"], e: "7t − 10t² = 1 gives t = 0.5 s on the way down; 6 × 0.5 = 3 m. 4.2 m is the flat-ground distance, 5.5 m is jumping down a 2 m drop." });

  D("lv2", `
<h3>Guidance at senior level: several cues pointing the same way</h3>
<p>Juniors often guide with one thing: a lamp, an arrow. Seniors use <b>layered cues</b> so players don't get lost even if they miss one: shape (a wider path, leading lines), light (bright spots draw the eye), motion (birds flying, flags waving), sound (running water, music), and distant landmarks. Disney calls a big landmark at the end of a view that pulls visitors forward a <b>“weenie”</b>, for example the castle at the end of the park's main street; level designers borrow this idea a lot.</p>
<p>Seniors also use <b>prospect–refuge</b> theory from geographer Jay Appleton (the book <i>The Experience of Landscape</i>, 1975): people like places where they can both see far and have somewhere to hide. Standing on a sheltered rock ledge looking down into a valley feels safe; standing in the middle of an open field visible from every direction feels unsafe. Horror games and action games use these two feelings in opposite ways.</p>
<h3>Process</h3>
<ol>
<li><b>Beat chart</b>: list each section of the level with its target emotion, difficulty, expected time and new mechanics.</li>
<li><b>Mark decision points</b>: at every fork, note the main path, side paths and at least two cues for the main path.</li>
<li><b>Playtest with people who have never played</b>, saying nothing, and record: wrong turns, time spent looking around at each fork, places where they turn back.</li>
<li><b>Fix with the lightest effective cue</b>: try light and shape first, arrows and text last.</li>
</ol>
<p>When reviewing a junior's level, a senior asks: “Standing at this fork, does the player know where to go within 3 seconds?” and “How much time does this shortcut save, and is it enough to feel good?”.</p>
<h3>Worked example: how much is a shortcut worth</h3>
<p>From the respawn point to the boss door: a 540 m route, at 6 m/s that's 90 seconds of walking, plus about 60 seconds fighting through 3 enemy rooms, 150 seconds total. After the shortcut opens (a short 24 m lift), the trip takes 24 / 6 = 4 seconds.</p>
<table><tr><th></th><th>No shortcut</th><th>With shortcut</th></tr>
<tr><td>Each return to the boss</td><td>150 s</td><td>4 s</td></tr>
<tr><td>8 attempts</td><td>1,200 s (20 minutes)</td><td>32 s</td></tr>
<tr><td>Saved</td><td colspan="2">146 × 8 = 1,168 s ≈ 19.5 minutes</td></tr></table>
<p>Twenty minutes of running back is too much for a hard boss, so the shortcut should open <b>before</b> the boss door. But if it opens too early, players skip the whole area. One number seniors often track is the <b>backtracking ratio</b>: total distance players actually travelled divided by the critical path length. A ratio around 1.3–1.6 usually feels like exploration; above 2.5 usually means being lost or too much retracing (these are rule-of-thumb starting points; each game calibrates its own).</p>
<div class="case"><b>Case study: Dark Souls (2011) and its interconnected world</b><p>The early part of Dark Souls is famous for areas linked by shortcuts that open backwards: after getting through the Undead Burg and Undead Parish, players ride a lift and suddenly arrive back at Firelink Shrine, the original hub. That moment is both a shortcut that cuts running time and a “reveal” of the world's structure: players realise they have walked a big loop. The lesson: a good shortcut serves both purposes, reducing frustration and building understanding of the space.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>A landmark visible from only one angle.</b> A landmark must be visible from many places in the area, otherwise it's just decoration.</li>
<li><b>Using light for guidance, then placing bright decorations elsewhere</b>, diluting the cue.</li>
<li><b>A reveal with nothing to see.</b> A big space must show the goal or something new, not just be wide.</li>
<li><b>A shortcut that opens from the wrong side</b>: players see the door from the side that can't open it but don't understand where it opens from.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Every fork has at least two cues for the main path</li><li>Landmarks visible from many positions</li><li>Time saved calculated for each shortcut</li><li>Backtracking ratio measured in playtests</li><li>Beat chart has a target emotion for each section</li></ul>`,
  { q: "Running back to the boss takes 120 seconds, the shortcut cuts it to 10 seconds. The player loses to the boss 6 times. How much does the shortcut save in total?", o: ["About 6 minutes of running", "About 12 minutes of running", "About 11 minutes of running", "About 19.5 minutes of running"], e: "(120 − 10) × 6 = 660 seconds = 11 minutes. 12 minutes is forgetting to subtract the shortcut's 10 seconds." });

  D("lv3", `
<h3>Seniors balance maps with measurements, not gut feeling</h3>
<p>A junior looks at the map from above and thinks it “looks balanced”. A senior knows a map is only balanced when <b>timings, sightlines and match data</b> say so. They always have three kinds of measurement:</p>
<ul>
<li><b>Timing table</b>: from each side's spawn to each contested area, and rotation time between areas.</li>
<li><b>Sightline table</b>: every sightline longer than the effective range of common weapons, with where cover cuts across it.</li>
<li><b>Match data</b>: win rate per side, heatmaps of deaths and kills, location of the first engagement.</li>
</ul>
<h3>Process</h3>
<ol>
<li><b>Paper layout and target timing table</b>: decide in advance which side reaches which area first, and by how many seconds.</li>
<li><b>Blockout and measure</b>: run each route, time it, adjust corridor lengths to match the table.</li>
<li><b>Many rounds of internal playtests</b>: swap sides between rounds to separate player skill from map advantage.</li>
<li><b>Collect data</b> from enough matches before concluding (see the example below).</li>
<li><b>Safe spawns</b>: check there is no sightline from the enemy's areas into the spawn, so players aren't shot the moment they appear.</li>
</ol>
<p>When reviewing a junior's map, a senior opens the sightline table first: a straight 55 m corridor with no cover, in a game where rifles are effective to 40 m and SMGs to 15 m, means only snipers have a chance there. A common fix is to place cover or a bend about every 20 m, splitting the sightline into segments that suit more weapon types.</p>
<h3>Worked example: is a 58% win rate a real imbalance?</h3>
<p>After 400 matches, the Attack side won 232, i.e. 58%. If the map were perfectly balanced (50%), the random fluctuation of the win rate is measured by the <b>standard error</b> = √(0.5 × 0.5 / 400) = √0.000625 = 0.025, i.e. 2.5 percentage points.</p>
<table><tr><th>Matches</th><th>Standard error</th><th>Usual fluctuation range (± 2 standard errors)</th><th>Is 58% outside the range?</th></tr>
<tr><td>40</td><td>≈ 7.9%</td><td>≈ 34% – 66%</td><td>No, can't conclude yet</td></tr>
<tr><td>400</td><td>2.5%</td><td>45% – 55%</td><td>Yes, a real imbalance</td></tr>
<tr><td>4,000</td><td>≈ 0.8%</td><td>≈ 48.4% – 51.6%</td><td>Yes, very certain</td></tr></table>
<p>With 400 matches, 58% is exactly 8 / 2.5 = 3.2 standard errors from 50%, almost certainly not luck. But with 40 matches the same rate is still within normal fluctuation. Seniors don't change a map after one 10-match playtest; they note the impression and wait for enough data. When they do change it, they change one thing at a time (for example, lengthening the Attack route by 1 second) to know which change worked.</p>
<div class="case"><b>Case study: Dust2 in Counter-Strike</b><p>Dust2 is one of the most analysed maps in shooters. Its clear three-route layout (Long A, middle, and the tunnels to B) gives each side readable options. Travel times are arranged so the two sides meet at familiar points such as Long doors or mid, creating opening gunfights players can learn and predict. The map has also been adjusted and remade across many versions, showing that even a classic map is rebalanced continuously based on how real players use it.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Concluding from too few matches</b> or from a group with uneven skill.</li>
<li><b>Changing several things at once</b>, so nobody knows which change moved the win rate.</li>
<li><b>Measuring only spawn timings</b> and forgetting rotation times: if defenders rotate between two sites much faster than attackers, every fake is useless.</li>
<li><b>High ground with no cost</b>: a high position that both sees far and is safe becomes the spot everyone must take.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Spawn and rotation timing tables for both sides</li><li>Every long sightline has cover cutting across it</li><li>Spawns not visible from enemy areas</li><li>Balance conclusions based on enough matches</li><li>Only one factor changed per adjustment</li></ul>`,
  { q: "After 100 matches, one side wins 56%. The standard error for a balanced map is √(0.25 / 100) = 5%. Which conclusion is reasonable?", o: ["Can't conclude yet, need more matches", "Clearly unbalanced, fix the map now", "The losing side just plays worse, keep it", "Exactly 6% off, nerf the winners by 6%"], e: "56% is only about 1.2 standard errors from 50%, still within normal fluctuation. You need more data before changing anything." });

  D("en1", `
<h3>Seniors design each enemy as a question for the player</h3>
<p>For a senior, every enemy is <b>a question</b>: “Can you dodge ranged attacks?”, “Can you prioritise targets?”, “Can you keep your distance?”. Their enemy documents therefore always include: role, the question it asks, how the player answers it (the counter), attack telegraph timing, threat radius, and <b>production cost</b> (how many animations, sounds, effects). An enemy needing 40 animations must be worth that cost; often a variant of an existing enemy (new colours, one changed behaviour) delivers the same value at a fraction of the cost.</p>
<h3>Process</h3>
<ol>
<li><b>Role × player verb matrix</b>: rows are enemies, columns are verbs (dodge, block, shoot, dash, use skill). Each enemy should highlight at least one verb.</li>
<li><b>Introduction ladder</b>: introduce a new enemy alone in a safe place, then pair it with familiar enemies, finally add a twist (different environment, larger numbers).</li>
<li><b>Calibrate budget points with measurements</b>, not just feel (see the example).</li>
<li><b>Test combinations</b>: added-up points can't capture the synergy between roles, so new combinations must be playtested.</li>
</ol>
<p>When reviewing a junior's enemy set, a senior asks: “Do these two enemies ask the same question? If so, cut one”, and “Where did this budget number come from?”.</p>
<h3>Worked example: measuring threat points instead of guessing</h3>
<p>The player deals 50 damage per second. We measure each enemy's <b>expected damage</b> before it dies = enemy damage per second × time it remains a threat × hit rate. The basic grunt is the 1-point baseline.</p>
<table><tr><th>Enemy</th><th>HP</th><th>Threat time</th><th>Damage/s</th><th>Hit rate</th><th>Expected damage</th><th>Measured points</th><th>Paper points</th></tr>
<tr><td>Grunt</td><td>100</td><td>2 s</td><td>8</td><td>50%</td><td>8</td><td>1</td><td>1</td></tr>
<tr><td>Ranged</td><td>150</td><td>5 s (3 s to kill + 2 s to reach)</td><td>6</td><td>60%</td><td>18</td><td>2.25</td><td>2</td></tr>
<tr><td>Tank</td><td>600</td><td>12 s</td><td>10</td><td>25%</td><td>30</td><td>3.75</td><td>3</td></tr>
<tr><td>Elite</td><td>1,000</td><td>20 s</td><td>15</td><td>25%</td><td>75</td><td>≈ 9.4</td><td>6</td></tr></table>
<p>The elite is 6 points on paper but measures almost 9.4: every encounter with an elite is harder than planned. A senior picks one of two fixes: raise its cost to 9, or weaken it (for example, cutting HP to 700 makes threat time 14 s, expected damage 15 × 14 × 0.25 = 52.5, about 6.6 points).</p>
<p><b>Synergy</b>: when a tank blocks the way, the player needs 4 more seconds to reach the ranged enemy. The ranged enemy's threat time becomes 9 s: 6 × 9 × 0.6 = 32.4, about 4 points instead of 2. The combination “tank + 2 ranged” is 3 + 2 + 2 = 7 points on paper, but measures about 3.75 + 4.05 × 2 = 11.85. This is why new combinations must always be playtested.</p>
<div class="case"><b>Case study: the Covenant roster in Halo: Combat Evolved (2001)</b><p>Halo has a small enemy set, but each type asks a different question: Grunts are weak, numerous, and panic and flee when their leader goes down; Jackals carry energy shields, forcing players to aim at the gap or throw grenades; Elites have recharging shields and dodge, making them peer opponents; Hunters come in pairs, are very tough, and are vulnerable only at a few exposed spots on the back and body, forcing players to flank. Combining these types (an Elite leading a group of Grunts) creates many situations from few enemies. It is an example often cited when discussing role-based enemy design.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Trusting added-up points</b> without playtesting the combination.</li>
<li><b>Two enemies asking the same question</b>, differing only in looks.</li>
<li><b>Ignoring the player's growing power</b>: keeping the budget flat while the player has doubled in strength makes the late game easier than the early game.</li>
<li><b>Adding new enemies instead of variations</b>, inflating animation cost.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Each enemy states the question it asks and how to answer it</li><li>Budget points come with measurements</li><li>New combinations have been playtested</li><li>An introduction ladder for each new enemy</li><li>Production cost noted before approving a new enemy</li></ul>`,
  { q: "A ranged enemy deals 6 damage/s and hits 60% of the time. A tank blocks the path, so it stays a threat for 9 seconds. A grunt's 8 expected damage = 1 point. Roughly what are the ranged enemy's measured points?", o: ["About 2 budget points", "About 3 budget points", "About 6.75 budget points", "About 4 budget points"], e: "6 × 9 × 0.6 = 32.4 expected damage; 32.4 / 8 ≈ 4.05, about 4 points, double the paper value." });

  D("en2", `
<h3>Seniors build AI for the player to read, not to win</h3>
<p>Action-game AI doesn't lose to the player because it's “dumb”; it's designed to <b>lose gracefully</b>. Seniors set goals in this order: the player understands what the enemy is thinking → the player has time to react → the enemy seems smart → the enemy actually is smart. Most of the effort goes into the first three: attack telegraphs, an awareness meter, barks (lines announcing actions), and limiting how many enemies attack at once.</p>
<h3>Working process with the AI programmer</h3>
<ol>
<li><b>Perception parameter table</b>: view angle, sight range, hearing radius per sound type, light factor, stance factor (standing, crouching).</li>
<li><b>Telegraph timing table</b>: every attack has a wind-up (often 0.4–0.8 s for a normal melee attack, longer for heavy attacks) plus visual and audio cues.</li>
<li><b>Visual debug tools</b>: ask for view cones, awareness meters and the current state displayed above enemies. Without these tools, designers can't tune AI.</li>
<li><b>Scenario testing</b>: write 10–20 scenarios (player hides behind a pillar, circles around, stands on high ground) and the expected AI behaviour for each.</li>
</ol>
<p>Besides behavior trees, seniors know two other approaches: <b>utility AI</b> (score each action for the current situation and pick the highest) and <b>goal-oriented action planning (GOAP)</b>, where the AI chains actions itself to reach a goal. Each has trade-offs: the more freedom, the harder the AI is to predict, even for designers.</p>
<h3>Worked example: a guard's awareness meter</h3>
<p>The awareness meter runs from 0 to 100. For every second the player is inside the view cone, it rises by:</p>
<pre>rise rate = 120 × (1 − distance / 20) × light factor × stance factor</pre>
<p>Maximum sight range is 20 m. Light: bright 1, dark 0.4. Stance: standing 1, crouching 0.5. From 50 up, the guard is “suspicious” and goes to check; at 100 it has “detected” the player. Out of sight, the meter falls by 10 per second.</p>
<table><tr><th>Situation</th><th>Rise rate</th><th>To 50 (suspicious)</th><th>To 100 (detected)</th></tr>
<tr><td>10 m, bright, standing</td><td>120 × 0.5 × 1 × 1 = 60/s</td><td>≈ 0.83 s</td><td>≈ 1.67 s</td></tr>
<tr><td>10 m, bright, crouching</td><td>120 × 0.5 × 1 × 0.5 = 30/s</td><td>≈ 1.67 s</td><td>≈ 3.33 s</td></tr>
<tr><td>10 m, dark, crouching</td><td>120 × 0.5 × 0.4 × 0.5 = 12/s</td><td>≈ 4.17 s</td><td>≈ 8.33 s</td></tr>
<tr><td>15 m, dark, crouching</td><td>120 × 0.25 × 0.4 × 0.5 = 6/s</td><td>≈ 8.33 s</td><td>≈ 16.7 s</td></tr></table>
<p>This table lets designers talk in numbers: “A player standing in the light at 10 m must be detected in under 2 seconds; crouching in the dark at 15 m is almost safe”. If playtests show players think guards are “blind”, you only tune the 120 factor or the light factor, without rewriting behaviour.</p>
<div class="case"><b>Case study: the AI of F.E.A.R. (2005)</b><p>The soldiers in F.E.A.R. are often praised as smart: they flank, throw grenades to flush the player out of cover, and coordinate. Jeff Orkin, who built the game's AI, presented at GDC 2006 in the talk “Three States and a Plan: The AI of F.E.A.R.” how the system used goal-oriented planning instead of one big state machine. An important part of the “smart” feeling comes from soldiers shouting what they are doing, such as announcing a flank or calling for backup: players hear the intention, so they can read it and believe the AI is thinking. The lesson: making the AI's thinking visible to the player is often worth more than making the AI think in more complex ways.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>AI that's too good</b>: hits the first shot at long range, reacts instantly. Players feel cheated, not challenged.</li>
<li><b>AI cheating that shows</b>: knowing the player's position through walls. Sometimes necessary, but players must never notice.</li>
<li><b>No intermediate state</b> between “unaware” and “detected”, making stealth unfair.</li>
<li><b>Tuning AI without visual debug tools</b>, guessing at the cause of strange behaviour.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Perception parameter and telegraph timing tables exist</li><li>The awareness meter has suspicious and detected thresholds</li><li>Enemies announce important actions with sound or visuals</li><li>Limit on how many enemies attack at once</li><li>A tool showing AI state during playtests</li></ul>`,
  { q: "Using the lesson's formula, the player is crouching in the light, 10 m from the guard. How long until the guard becomes suspicious (meter reaches 50)?", o: ["About 0.83 seconds", "About 1.67 seconds", "About 3.33 seconds", "About 10 seconds or more"], e: "120 × (1 − 10/20) × 1 × 0.5 = 30 per second; 50 / 30 ≈ 1.67 seconds. 3.33 seconds is the time to full detection." });

  D("en3", `
<h3>Seniors stage encounters like a director: hand-author the frame, let the system fill the gaps</h3>
<p>There are two extremes: fully hand-authored encounters (every wave and spawn point fixed) and system-generated ones. Seniors rarely choose an extreme. They hand-author the <b>key moments</b> (the first elite encounter, the climax at the city gate), then let a director system adjust <b>the parts in between</b> based on the player's state. The designer's job is to write that system's rules using measurable numbers, set limits so it can't break the experience, and review the data after playtests.</p>
<h3>Process</h3>
<ol>
<li><b>Draw the target intensity curve</b> for the whole level, not just one fight: peaks need valleys between them.</li>
<li><b>Define “intensity” with measurements</b>: damage taken, enemies within close range, times downed, ammo left.</li>
<li><b>Write director rules</b> and hard limits: no spawns in view, none closer than 25 m, no spawns behind the player in an area just cleared.</li>
<li><b>Log intensity</b> in every playtest and overlay the actual curve on the target curve.</li>
<li><b>Test bad cases</b>: a player camping in a corner, a player sprinting straight through, very skilled and very weak players.</li>
</ol>
<p>When reviewing a junior's staging, a senior looks for three things: a curve with no valleys (players burn out), director rules based on things that can't be measured (“when the player gets bored”), and spawn points the player could see.</p>
<h3>Worked example: running a simple director by hand</h3>
<p>Rules: intensity (0–100) rises by 0.5 per HP lost and by 5 per enemy killed within 5 m. When no enemies are near, intensity falls by 4 per second. At 70 the director holds the peak for 5 seconds, then switches to <b>relax</b>: no new waves until intensity is below 20 <b>and</b> at least 20 seconds of relax have passed.</p>
<table><tr><th>Time</th><th>What happens</th><th>Change</th><th>Intensity</th></tr>
<tr><td>0–20 s</td><td>Loses 40 HP, kills 6 nearby enemies</td><td>+20 +30</td><td>50</td></tr>
<tr><td>20–30 s</td><td>Loses 30 HP, kills 2 nearby enemies</td><td>+15 +10</td><td>75: peak reached</td></tr>
<tr><td>30–35 s</td><td>Hold peak, no new spawns</td><td>—</td><td>≈ 75</td></tr>
<tr><td>From 35 s</td><td>Relax, falling 4 per second</td><td>(75 − 20) / 4 ≈ 13.75 s</td><td>Below 20 at ≈ 48.75 s</td></tr>
<tr><td>55 s</td><td>20 seconds of relax done</td><td>—</td><td>New waves allowed</td></tr></table>
<p>Relax time is the larger of the two conditions: 13.75 s from intensity and the 20 s minimum, so the new wave opens at 55 s. The minimum guarantees that skilled players (whose intensity drops quickly) still get breathing room to pick up items and look around.</p>
<div class="case"><b>Case study: the AI Director of Left 4 Dead (2008)</b><p>Valve's Michael Booth presented this system in the talk “The AI Systems of Left 4 Dead” (AIIDE 2009). The director tracks each survivor's emotional intensity based on damage taken, being incapacitated and enemies dying near them; intensity decays over time. It runs in phases: build up, sustain peak, peak fade, and relax, where the relax phase holds back major threats until the team recovers. The director also decides where enemies spawn out of the players' view and how items are distributed. The result is that the same map gives each run a different rhythm, which gives the game high replay value.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>A director that's too obvious</b>: health items appear the moment the player weakens, and players learn to exploit it.</li>
<li><b>No minimum length for the relax phase</b>, so skilled players get hit by waves non-stop.</li>
<li><b>Measuring only the strongest player's intensity</b> in multiplayer, forgetting the one who is struggling.</li>
<li><b>Letting the director control hand-authored moments</b> too, so the main climax sometimes happens and sometimes doesn't.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Intensity defined with measurable numbers</li><li>Hard limits on enemy spawn positions</li><li>The relax phase has a minimum length</li><li>Key moments hand-authored, independent of the director</li><li>Actual vs target curve compared after every playtest</li></ul>`,
  { q: "Intensity peaks at 80 and enters relax, falling 5 per second. A new wave opens when intensity is below 20 and at least 10 seconds of relax have passed. How long does relax last?", o: ["10 seconds, the minimum", "16 seconds, from 100 down to 20", "12 seconds, from the decay rate", "22 seconds, adding both conditions"], e: "(80 − 20) / 5 = 12 seconds, more than the 10-second minimum, so relax lasts 12 seconds." });
})(GD_EN.trackDeep);
