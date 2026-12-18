// English content: genre lesson g25 "MMOs and live service games", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g25: {
    time: "50 min",
    title: "MMOs and live service games",
    summary: "The game is never “done”: content arrives in seasons, and players stay for their friends and because there is always a next goal. This lesson takes apart the niches, group roles, raids, vertical and horizontal progression, power creep, seasons and content cadence.",
    goals: [
      "Tell MMO and live service niches apart by their loop and by what keeps players around",
      "Design group roles and a raid boss fight that gives a reason to coordinate",
      "Calculate how fast players consume content compared with how fast the team makes it",
      "Choose between vertical and horizontal progression, and control power creep across seasons"
    ],
    body: `
<h3>Niche map</h3>
<p>An <b>MMO</b> (massively multiplayer online game) is a game where thousands of people share one world. A <b>live service game</b> is sold as a service lasting many years: the team keeps adding content, events and new seasons. The two ideas overlap but are not the same.</p>
<table><tr><th>Niche</th><th>Core difference</th><th>Reference games</th></tr>
<tr><td>Theme-park MMORPG</td><td>The developers build quests, dungeons and bosses; players follow the path, then repeat the endgame content</td><td>World of Warcraft, Final Fantasy XIV</td></tr>
<tr><td>Sandbox MMO</td><td>Players create the content: economy, wars between guilds, territory</td><td>EVE Online, Albion Online</td></tr>
<tr><td>Online survival</td><td>Build, defend, get raided; servers are wiped on a schedule so everyone starts again</td><td>Rust, ARK: Survival Evolved</td></tr>
<tr><td>Looter-shooter</td><td>Good gunplay plus drops with stats; repeat missions to find better items</td><td>Destiny 2, Warframe, The Division 2</td></tr>
<tr><td>Extraction shooter</td><td>Bring gear into a match, keep it only if you get out alive; lose it all if you die</td><td>Escape from Tarkov, Hunt: Showdown</td></tr>
<tr><td>Seasonal ARPG</td><td>Each season everyone starts a fresh character from the same line, with a new rule</td><td>Path of Exile, Diablo IV</td></tr>
<tr><td>Gacha RPG as a service</td><td>New characters released on a schedule, pulled at random; story and events by version</td><td>Genshin Impact, Honkai: Star Rail</td></tr>
<tr><td>Seasonal competitive game</td><td>Short matches, rank reset each season, rotating maps and items</td><td>Fortnite, Apex Legends</td></tr></table>

<h3>The core loop: three stacked loops</h3>
<ol>
<li><b>Session loop</b> (30–90 minutes): log in, do daily tasks, run a dungeon or a few matches.</li>
<li><b>Weekly loop</b>: rewards capped each week (weekly lockout), raids with the guild on a fixed schedule.</li>
<li><b>Season loop</b> (8–16 weeks): new rules, new content, a new power level, leaderboards reset.</li>
</ol>
<p>New players stay for the session loop; veterans stay for the weekly loop and for <b>other people</b>.</p>

<h3>Five rules that make the genre work</h3>
<p><b>1. Clear roles so players need each other.</b> The classic holy trinity: the <b>tank</b> holds the enemies' attention, the <b>healer</b> keeps the group alive, <b>DPS</b> (damage dealers) bring enemies down. Nobody can do it all, so players must group up. Five-player dungeons often use a 1/1/3 split. The downside: there are always fewer tanks and healers, so damage dealers wait longer in the queue. Many games give extra rewards to the role in short supply.</p>
<p><b>2. Raid bosses demand coordination, not just stats.</b> A raid often has mechanics that force a division of labour: two people standing on two pads at once, the whole group stacking to split damage, one person carrying a poison ring away. The fight is split into phases and has a <b>hidden time limit</b> (enrage): take too long and the boss wipes the group, forcing enough damage.</p>
<p><b>3. Social glue.</b> Guilds, fixed raid schedules, trading markets, chat channels. Players find it much harder to quit a game when leaving means leaving a group of friends.</p>
<p><b>4. Vertical or horizontal progression.</b> <b>Vertical</b>: numbers keep rising, new season gear beats old season gear. <b>Horizontal</b>: add options rather than power, for example weapons of a different style, outfits, side characters. Vertical progression motivates easily but causes <b>power creep</b>: each season must be stronger than the last, old content becomes meaningless, new players are left far behind. Long-running games often cut the numbers back (item level squish) or reset each season.</p>
<p><b>5. Content cadence.</b> Players consume content many times faster than the team makes it. So content must be <b>replayable</b>: multiple difficulty tiers, weekly reward caps, rotating rules. Seasons and the battle pass (a track of rewards unlocked by playing during the season) give players a reason to come back each week. How the battle pass is sold is covered in the economy and monetization lesson; here just remember: the battle pass is a pacing tool, not content.</p>

<div class="case"><b>Teardown: how World of Warcraft (2004) kept players for nearly twenty years</b><p>The game built the role trinity from the start, and its endgame was dungeons, then raids. Each expansion raised the level cap, so gear from the old expansion lost its value: textbook vertical progression. In 2009 (patch 3.3) the game added an automatic cross-realm group finder: grouping became far easier, but many players felt it weakened the community on each server, because strangers joined and then vanished. Legion (2016) added Mythic+ dungeons: running old dungeons with a levelled key, a timer and weekly rotating rules, turning a handful of dungeons into endlessly replayable content. In 2019 Blizzard opened Classic servers running the old version, showing that a large group missed the feeling of depending on other people. <b>Craft lesson:</b> for every convenience that removes social friction, ask “does it also remove the reason to get to know each other?”.</p></div>

<div class="deep">
<h3>Why players stay for years</h3>
<p><b>Three groups of motivation.</b> Nick Yee's survey of MMORPG players (2006) found three groups: <b>achievement</b> (levels, gear, ranking), <b>social</b> (chatting, teamwork, relationships) and <b>immersion and discovery</b>. A healthy live service game gives all three groups something to do.</p>
<p><b>Alone among a crowd.</b> Ducheneaut and colleagues (2006) observed World of Warcraft players and found that many spent most of their time alone, yet still liked having others around them, like sitting alone in a busy cafe. Steinkuehler and Williams (2006) call online worlds a <b>third place</b>: not home, not work, but a relaxed place to meet.</p>
<p><b>Comparing yourself with others.</b> According to Festinger (1954), people judge themselves by comparing with those around them. Rare gear, titles and season leaderboards are mirrors for that comparison.</p>
<p><b>Unpredictable rewards.</b> Drops by chance are a variable reward schedule (Ferster and Skinner, 1957), the schedule that sustains behaviour longest. That is why farming a boss for the fortieth time still feels exciting, and also why caps are needed so it doesn't drain players.</p>
<p><b>What is already yours.</b> The endowment effect (Kahneman, Knetsch and Thaler, 1990): we value what we already own more. A character raised for three years, a house, a guild all make leaving the game more costly.</p>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process for planning a season</h3>
<ol>
<li><b>Measure content consumption</b>: how many hours a week committed players play, and how long they take to finish new content.</li>
<li><b>Choose the season's progression axis</b>: vertical (a new power level) or horizontal (new options), and set a power cap.</li>
<li><b>Schedule</b>: week 1 releases most of the content, a small mid-season drop gives a reason to return, and the season ends with a closing event.</li>
<li><b>Put weekly caps</b> on big rewards, so players with little time are not left too far behind.</li>
<li><b>Test on a test server</b> (public test) and track: share of players returning after 7 and 30 days, time until content is finished, queues by role.</li>
</ol>
<h3>Worked example: the hypothetical game “Ash City of Twelve Gates”</h3>
<p>An online ARPG, each season 10 weeks. Committed players play about 6 hours a week, so about 60 hours per season. New content: 1 eight-player raid (about 8 hours to the first win), 3 new dungeons, 1 season rule (“Ash Fire”: dead enemies leave fire pools). The team can make about 20 hours of new content; the other 40 hours must come from replay: dungeons with 10 difficulty tiers, raid rewards locked weekly.</p>
<table><tr><th>Battle pass point source</th><th>Per week</th></tr>
<tr><td>Weekly quests</td><td>3,000</td></tr>
<tr><td>Daily quests: 300 × 7 days</td><td>2,100</td></tr>
<tr><td>Total</td><td>5,100</td></tr></table>
<p>Battle pass 50 tiers × 1,000 points = 50,000 points. Playing every day: 50,000 ÷ 5,100 ≈ 9.8 weeks, finished in week 10. Weekly quests only: 3,000 × 10 = 30,000, reaching tier 30. Enough that casual players still get most rewards, while regular players have a clear finish line.</p>
<p><b>Power creep:</b> this season raises the gear level cap from 400 to 430. If each gear level adds about 1% power, new-season players are about 30% stronger than last season's content. After 4 seasons the cap is 520 and the first raid is a stroll. The team decides: next season raises 30 again but adds 2 weapons of a different style (horizontal), and every 4 seasons the numbers are squished back to 400.</p>
<h3>Common mistakes</h3>
<ul>
<li>Dailies become “going to work”: too many, mandatory, harsh penalties for skipping a day.</li>
<li>Power creep with no brakes: new players never catch up.</li>
<li>Conveniences that remove the reason to get to know each other (automatic matchmaking everywhere, no need to talk).</li>
<li>Promising a content cadence the team can't keep, leading to “empty seasons”.</li>
<li>One role chronically short of players with no incentive.</li>
</ul>
<h3>Checklist</h3>
<ul><li>All three loops exist: session, week, season</li><li>Each role has a reason to need the other roles</li><li>New content hours have been compared with player hours in the season</li><li>There is a power cap and a plan to squish numbers</li><li>Casual players still reach most season rewards</li><li>7-day and 30-day return rates are tracked</li></ul>
</div>`,
    takeaways: [
      "Three stacked loops: session, week, season; veterans stay for the weekly loop and for other people",
      "Clear roles create a reason to group; raids force coordination through mechanics, not just stats",
      "Vertical progression motivates easily but causes power creep; it needs caps, squishes and horizontal options",
      "Players consume content faster than the team makes it: content must be replayable"
    ],
    exercise: "Plan a 10-week season for a live service game of yours: niche, the three loops, new content (in hours) compared with player hours, how content is replayed, the progression axis and power cap, and a battle pass points table.",
    quiz: [
      { q: "What is the core difference between a sandbox MMO and a theme-park MMO?", o: ["Players create most of the content themselves", "Sandboxes have no guilds and no trading markets at all", "Sandboxes can only be played alone, offline", "Theme parks have no bosses and no quests"], e: "In a sandbox like EVE Online, the economy, wars and territory are created by players; in a theme park the developers build the content." },
      { q: "A battle pass has 40 tiers of 1,000 points each, and the season is 8 weeks. How many points per week on average to finish on time?", o: ["4,000 points per week", "8,000 points per week", "5,000 points per week", "6,500 points per week"], e: "40 × 1,000 = 40,000 points; 40,000 ÷ 8 = 5,000 points per week." },
      { q: "What is the main harm of power creep?", o: ["Guilds fall apart right in the middle of a season", "Old content is pointless, newcomers fall behind", "The battle pass can no longer be sold at all", "Servers run much slower than they did before"], e: "Each season must be stronger than the last; old content becomes too easy and the gap to new players keeps growing." },
      { q: "Why is the damage dealer queue usually the longest?", o: ["Because damage dealers have few characters to choose from", "Because the game limits damage dealers per day of play", "Because the server always matches tanks first of all", "Groups need many of them, but even more players pick it"], e: "A five-player group needs 3 damage dealers, but an even larger share of players choose this role, so there are too many and they wait." },
      { q: "Which is horizontal progression?", o: ["New season gear has much higher stats than old gear", "Raising the maximum level by ten more levels", "New weapons of a different style, same power", "Raising the health of every enemy in the game"], e: "Horizontal means adding options rather than power; the other three all raise numbers (vertical)." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g25 = {
  ex: { title: "The “Ash Fire” season of “Ash City of Twelve Gates” on one page", html: `
<p><b>Niche:</b> seasonal online ARPG. <b>Season:</b> 10 weeks. <b>Season rule:</b> dead enemies leave fire pools, and players can lure enemies into the fire.</p>
<p><b>Three loops:</b> 45-minute session (2 dungeons) · week (eight-player raid with weekly reward lock, weekly quests) · season (tier-10 dungeon leaderboard, 50-tier battle pass).</p>
<p><b>Play hours:</b> 6 hours × 10 weeks = 60 hours; about 20 hours of new content; the other 40 hours come from 10 dungeon difficulty tiers and the weekly-locked raid.</p>
<p><b>Progression:</b> gear level cap 400 → 430; 2 weapons of a different style; numbers squished back to 400 every 4 seasons. <b>Battle pass:</b> 50,000 points; 5,100 a week when playing regularly; weekly quests only reaches tier 30.</p>` },
  steps: [
    "Choose a niche and write the main thing that keeps players (achievement, social or discovery)",
    "Write the three loops: session, week, season",
    "Compare player hours in the season with new content hours, and how to fill the gap",
    "Choose the progression axis, set a power cap and a plan against power creep",
    "Build a battle pass points table and check which tier casual players reach"
  ],
  fields: [
    ["Niche and what keeps players", "For example: seasonal ARPG; retention through rankings and friend groups", 2],
    ["Three loops: session, week, season", "For example: 45-minute session · weekly-locked raid · battle pass and leaderboard", 4],
    ["Play hours vs content hours, how content is replayed", "For example: 60 play hours, 20 hours of new content, 10 difficulty tiers", 4],
    ["Progression, power cap and battle pass points table", "For example: cap 400 → 430; 50 tiers × 1,000 points; 5,100 points a week", 4]
  ],
  check: [
    "All three loops exist and each has its own rewards",
    "Content hours have been compared with play hours in the season",
    "There is a power cap and a way to fight power creep",
    "Casual players still reach most of the battle pass",
    "There is at least one reason for players to need other people"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g25 = {
  ctx: "A draft online looter-shooter: each season is 12 weeks, the team can only make 10 hours of new content per season, while committed players play 8 hours a week. Each season the power cap rises by 25% and is never squished. Every activity matches strangers automatically, and there are no guilds. There are 12 daily tasks, and skipping one day breaks the reward streak. The team wants to add a six-player raid.",
  qs: [
    { q: "How many hours do committed players play in a season, compared with new content?", o: ["48 hours, almost 5 times the content", "96 hours, almost 10 times the content", "120 hours, exactly 12 times the content", "12 hours, only a bit more than content"], e: "8 × 12 = 96 hours, while new content is only 10 hours. The other 86 hours must come from replayable content." },
    { q: "Which way of filling the gap makes the most sense?", o: ["Stretch the season out to 24 weeks", "Raise drop rates so players finish faster", "Add lots more daily tasks to the list", "Add difficulty tiers and rotating rules"], e: "Replayable content (difficulty tiers, weekly rotating rules, weekly-locked rewards) stretches 10 hours of content without turning it into chores." },
    { q: "The cap rises 25% each season with no squish. After 4 seasons, how many times the starting power?", o: ["About 2.4 times the start", "Exactly 2.0 times the start", "About 1.25 times the start", "About 4.0 times the start"], e: "1.25 × 1.25 × 1.25 × 1.25 ≈ 2.44. The first content becomes far too easy and new players fall far behind." },
    { q: "What problem comes from having no guilds and only automatic matchmaking?", o: ["Queues will become a great deal longer", "No social glue, so players quit easily", "The server has far too much work to handle", "Players will get better far too quickly"], e: "Quitting is much easier when you don't leave a group of friends behind. A fixed six-player raid is a chance to add groups and shared schedules." },
    { q: "How should 12 daily tasks and losing the streak for skipping a day be fixed?", o: ["Keep it so players log in every day", "Raise it to 20 tasks for more content", "Fewer tasks, let progress add up weekly", "Remove every single weekly reward entirely"], e: "Mandatory dailies with harsh penalties turn the game into a job. Fewer tasks that accumulate weekly keep the rhythm without forcing it." },
    { q: "What mechanic should the six-player raid have so coordination is truly needed?", o: ["A boss with tons of health for a long fight", "Two players holding two pads at once", "Drops far better than any other activity", "Letting anyone enter the raid solo anytime"], e: "Mechanics that force a division of labour (holding pads, stacking to split damage, carrying a poison ring away) create a reason to coordinate; extra health only makes the fight longer." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g25 = {
  play: ["World of Warcraft (role trinity, raids, Mythic+)", "Final Fantasy XIV (theme-park MMORPG, story by expansion)", "EVE Online (sandbox MMO, player-made economy)", "Destiny 2 (looter-shooter, seasons and raids)", "Path of Exile (seasonal ARPG, a new rule each league)", "Rust (online survival, scheduled server wipes)"],
  read: ["Motivations for Play in Online Games – Nick Yee (three groups of online player motivation)", "“Alone Together?” – Ducheneaut, Yee, Nickell, Moore (social behaviour in World of Warcraft)", "Hearts, Clubs, Diamonds, Spades – Richard Bartle (four player types in online worlds)", "Game Balance – Ian Schreiber, Brenda Romero (progression and power creep)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g25 = Object.assign(GD_EN.sourceInfo.g25 || {}, { note: "Play hours, battle pass points, gear levels and the 1% power per gear level are illustrative numbers (recalculated). Season schedules, tools and rules of live service games change often." });
