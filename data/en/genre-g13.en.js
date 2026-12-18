// English content: genre lesson g13 "Battle royale and extraction", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g13: {
    time: "50 min",
    title: "Battle royale and extraction",
    summary: "A hundred people drop in and only one squad is left standing; or you carry precious gear into a raid and pray you get out. This lesson takes apart zone pacing, the loot curve, third-partying, squad play, revives, and for extraction the fear of losing gear, the raid timer and the stash.",
    goals: [
      "Tell battle royale and extraction niches apart by their core rules",
      "Build a zone pacing table and check shrink speed against running speed",
      "Design the loot curve, knockdown and revive rules for squads",
      "Calculate the expected value of an extraction raid and balance the safety net"
    ],
    body: `
<h3>Niche map</h3>
<p><b>Battle royale</b>: many players enter the same map, the safe zone shrinks, and the last one alive wins. <b>Extraction</b>: you don't need to beat anyone, you only need to get your loot out before time runs out.</p>
<table><tr><th>Niche</th><th>What differs in the core rules</th><th>Examples</th></tr>
<tr><td>Classic shooter battle royale</td><td>60–100 players, death ends your match, looting starts from nothing</td><td>PUBG: Battlegrounds</td></tr>
<tr><td>Hero battle royale</td><td>Squads of 3, each character has its own abilities, teammates can be revived</td><td>Apex Legends</td></tr>
<tr><td>Building battle royale</td><td>Raise walls and ramps mid-fight; building skill matters as much as aim</td><td>Fortnite</td></tr>
<tr><td>Battle royale with a way back</td><td>Your first death sends you to a 1v1 duel to earn your way back in</td><td>Call of Duty: Warzone (Gulag)</td></tr>
<tr><td>Short mobile battle royale</td><td>Fewer players, matches of about 10–15 minutes, touch controls</td><td>Free Fire, PUBG Mobile</td></tr>
<tr><td>Non-shooter battle royale</td><td>Keeps the elimination frame but changes the contest: stacking blocks, party races</td><td>Tetris 99, Fall Guys</td></tr>
<tr><td>Hardcore extraction</td><td>Bring real gear in, lose it all on death; both players and AI enemies (PvPvE)</td><td>Escape from Tarkov</td></tr>
<tr><td>More approachable extraction</td><td>Shorter raids, cheaper gear, a clear goal (hunt a monster for a bounty)</td><td>Hunt: Showdown, Arc Raiders, Dark and Darker</td></tr></table>

<h3>The core loop</h3>
<p><b>Battle royale:</b> choose a drop spot → loot → follow the zone → fight → zone shrinks → final fight. A match lasts 15–30 minutes and only 1 player or 1 squad wins. <b>Extraction:</b> pick gear from your stash to bring in → loot, fight players and AI → find an extraction point before time runs out → get out and keep everything, or die and lose what you brought. The long loop lives in the <b>stash</b>: every raid makes it thicker or thinner.</p>

<h3>Rule 1: the zone is the conductor</h3>
<p>The zone (the shrinking safe area, also called storm or circle) runs on a <b>wait – shrink</b> rhythm: a new circle appears, players get time to move in, then it closes. It forces fights, stops anyone hiding forever, and builds a climax at the end.</p>
<ul>
<li><b>Slow early, harsh late:</b> wait times get shorter and damage outside the zone rises. Early on you survive outside for tens of seconds; late, a few seconds kills you.</li>
<li><b>The edge moves slower than a running player</b> in the early phases. Note: when the diameter goes from 4,000 m to 2,400 m, the edge only travels 800 m (half the difference in diameter), not 1,600 m.</li>
<li><b>The new centre is random but inside the old circle:</b> players can guess the general direction but can't be sure which spot is safe.</li>
</ul>

<h3>Rule 2: the loot curve and choosing where to drop</h3>
<ul>
<li><b>A gun within the first 30–60 seconds:</b> nobody wants to die empty-handed right after landing; even small houses need at least one weapon.</li>
<li><b>Rich spots are crowded spots:</b> choosing where to land is choosing your level of risk. New players land somewhere quiet, strong players land somewhere hot.</li>
<li><b>The strongest gear drops late and in public:</b> a supply drop that falls mid-match where everyone can see it is both a reward and a trap that pulls squads together.</li>
<li><b>Mid-match, looting turns into fighting:</b> after about 5–8 minutes, good gear comes more from downed players than from the floor.</li>
</ul>

<h3>Rule 3: third-partying and squad play</h3>
<p><b>Third-partying</b>: two squads fight and make noise, and a third squad arrives to finish both while they are weak. A little is good (nobody is safe); too much and nobody dares to start a fight. Ways to balance it: limited gunfire hearing range, fast armour recharge, healing items dropped by downed players, cover on the map for retreating.</p>
<ul>
<li><b>Knocked before dead:</b> at zero health you crawl on the ground (knocked), and a teammate can pick you up in a few seconds. This is the rule that gives squads meaning.</li>
<li><b>Revive after death:</b> carry a teammate's tag to a station, or win a duel to get back in. The goal: less time spent spectating, especially for new players who die early.</li>
<li><b>Communication without voice:</b> mark enemies, items and directions with one button. A squad of strangers can still coordinate.</li>
</ul>

<h3>Rule 4: in extraction, your gear is the stake</h3>
<ul>
<li><b>Raid timer and extraction points:</b> raids have a time limit (often 20–45 minutes); extraction points can be fixed, random or conditional (pay a fee, pull a noisy lever). Staying to loot more is a bet against the clock.</li>
<li><b>PvPvE:</b> AI enemies give loot but also make noise that reveals you to other players.</li>
<li><b>Safety net:</b> a small secure container you never lose, a free loadout for zero-risk raids, insurance that returns your gear if nobody picks it up. Without a net, players on a losing streak run out of stash and quit.</li>
<li><b>Stash economy:</b> a stash with limited slots forces players to choose what to keep; there must be sinks (repairs, item-turn-in quests, fees) so the stash doesn't grow forever. Tarkov also wipes progress periodically so everyone starts again on equal footing.</li>
</ul>
<p><b>Expected value calculation</b> (illustrative numbers): bring in a kit worth 40,000, with a 60% extraction rate, and if you get out you keep the old kit plus 50,000 of new loot. Expected value: 0.6 × 90,000 = 54,000, an average profit of 14,000 per raid. A free loadout: 45% extraction rate, 30,000 average loot, expected 0.45 × 30,000 = 13,500 with nothing at risk. When the two numbers are close, players prefer the free run: the designer must make real-gear raids clearly more profitable, but not so much that the free loadout becomes pointless.</p>

<h3>Teardown: Apex Legends (2019) and squads of strangers</h3>
<p>Respawn's Apex Legends splits a match into squads of 3. One player leads the drop for the whole squad, so the squad always lands together. The ping system lets you point out enemies, items and directions with one button, and your character speaks the matching line, so squads of strangers coordinate without turning on a mic. When you are fully dead, teammates have a window of time to pick up your banner and bring it to a respawn beacon. <b>Craft lesson:</b> in a squad game, the rules for communicating and saving each other matter as much as the rules for shooting.</p>

<div class="deep">
<h3>Why players love it: the psychology</h3>
<p><b>Losing hurts more than winning pleases.</b> According to prospect theory (Kahneman &amp; Tversky, 1979), losing something hurts more than gaining something equivalent. The endowment effect (Kahneman, Knetsch &amp; Thaler, 1990) adds that things that are already ours feel more valuable. That is why your heart pounds as you run to extraction with a full backpack: extraction games sell exactly this fear.</p>
<p><b>Unpredictable rewards.</b> Opening a crate without knowing what is inside is a variable reward schedule (Ferster &amp; Skinner, 1957), the kind of schedule that keeps behaviour going most persistently.</p>
<p><b>Near-wins.</b> Coming second out of 100 feels like “just a little short”; gambling research shows near-misses increase the motivation to keep playing (Clark et al., 2009). It is a strong pull, and also a place to be ethically careful.</p>
<p><b>Bonding with the squad.</b> Self-determination theory (Ryan, Rigby &amp; Przybylski, 2006) treats relatedness to others as a core need. Picking a teammate up under fire is a very strong bonding moment.</p>
<p><b>Endings shape memory.</b> People remember an experience by its peak and its end (Redelmeier &amp; Kahneman, 1996). A zone that keeps shrinking guarantees every match ends at peak tension.</p>
<h3>Trade-offs</h3>
<ul><li><b>Big map and fast pace:</b> a big map allows many playstyles, but the stretches with nobody around get longer.</li><li><b>Harsh penalty and retention:</b> losing gear creates real tension; losing too much in a row makes players leave.</li></ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process</h3>
<ol>
<li>Lock the player count, squad size and target match length.</li>
<li>Choose map size by density: divide the area by the number of squads, test walking between the two nearest squads.</li>
<li>Build the zone table (wait, shrink, diameter, damage), calculate edge speed and total time.</li>
<li>Set loot tables by area and by time; mark hot zones and quiet zones.</li>
<li>Write knockdown, revive and communication rules; for extraction add the extraction rules, safety net, and the stash's sources and sinks.</li>
<li>Test with bots, then real people; record time of death, place of death, extraction rate, time without meeting anyone.</li>
</ol>
<h3>Worked example: the hypothetical game “Lantern Island”</h3>
<p>A battle royale with 48 players, 16 squads of 3, a 4 × 4 km map, running speed 6 m/s, 100 health. Target: matches under 18 minutes.</p>
<table><tr><th>Phase</th><th>Wait (s)</th><th>Shrink (s)</th><th>Diameter (m)</th><th>Edge speed (m/s)</th><th>Damage/s</th></tr>
<tr><td>1</td><td>120</td><td>180</td><td>4,000 → 2,400</td><td>800 ÷ 180 ≈ 4.4</td><td>1</td></tr>
<tr><td>2</td><td>90</td><td>120</td><td>2,400 → 1,400</td><td>500 ÷ 120 ≈ 4.2</td><td>2</td></tr>
<tr><td>3</td><td>75</td><td>90</td><td>1,400 → 800</td><td>300 ÷ 90 ≈ 3.3</td><td>4</td></tr>
<tr><td>4</td><td>60</td><td>60</td><td>800 → 400</td><td>200 ÷ 60 ≈ 3.3</td><td>8</td></tr>
<tr><td>5</td><td>45</td><td>45</td><td>400 → 150</td><td>125 ÷ 45 ≈ 2.8</td><td>15</td></tr>
<tr><td>6</td><td>30</td><td>60</td><td>150 → 0</td><td>75 ÷ 60 = 1.25</td><td>25</td></tr></table>
<p>Total wait 420 seconds, total shrink 555 seconds, plus 60 seconds of dropping: 1,035 seconds ≈ 17.3 minutes, on target. The edge is always slower than 6 m/s. Outside the zone you survive 100 seconds in phase 1; in phase 6 only 4 seconds.</p>
<h3>Common mistakes</h3>
<ul><li>Five minutes at the start without meeting anyone: the map is too big for the player count.</li><li>The edge outruns players in the first phase: players die from bad luck, not bad decisions.</li><li>Third-partying is too easy: everyone hides and waits all match.</li><li>Extraction with no safety net: losers run out of stash and quit.</li><li>A stash with sources but no sinks: a few weeks later everyone is rich and gear is worthless.</li></ul>
<h3>Checklist</h3>
<ul><li>The zone table includes edge speed and total time</li><li>A weapon within 30–60 seconds of landing</li><li>A knockdown rule and at least one way to revive</li><li>Communication possible without voice</li><li>Extraction: expected value of geared and free raids calculated</li><li>The stash has both sources and sinks</li></ul>
</div>`,
    takeaways: [
      "The zone is the conductor: shorter waits, rising damage, an edge slower than a running player early on",
      "The drop spot is a risk choice; the strongest gear should drop late and in public",
      "Squad games live on knockdown, revive and voiceless communication rules",
      "Extraction sells the fear of loss: it needs a safety net, sensible expected value and stash sinks"
    ],
    exercise: "Design the frame of a small battle royale or extraction game: player count, squad size, zone table (or raid timer and extraction points), knockdown and revive rules, and one expected value calculation for a raid.",
    quiz: [
      { q: "The zone diameter shrinks from 4,000 m to 2,400 m in 180 seconds. About how fast does the edge move?", o: ["About 8.9 m/s", "About 13.3 m/s", "About 4.4 m/s", "About 2.2 m/s"], e: "The edge travels half the diameter difference: (4,000 − 2,400) ÷ 2 = 800 m; 800 ÷ 180 ≈ 4.4 m/s. Using the full 1,600 m gives the wrong 8.9." },
      { q: "What is “third-partying” in a battle royale?", o: ["A third squad finishing two squads mid-fight", "The third squad member who leads the whole drop", "A third server used to matchmake squads", "A third AI monster spawning mid-map"], e: "Two squads fight, make noise and lose health; a third squad finishes both. A little is good, too much and nobody dares to fight first." },
      { q: "Why does the knockdown rule (crawling before death) matter for squad games?", o: ["Because it makes matches end much faster", "Because it lets teammates save each other", "Because it makes the map feel much larger", "Because it lets dead players loot more gear"], e: "Picking a teammate up is the most meaningful squad action, giving players a reason to stay close and coordinate." },
      { q: "Bring in 40,000 of gear, 60% extraction rate, getting out yields the old kit plus 50,000. Expected value per raid?", o: ["50,000", "90,000", "30,000", "54,000"], e: "0.6 × (40,000 + 50,000) = 54,000, an average profit of 14,000 over the 40,000 brought in." },
      { q: "An extraction stash has sources but no sinks. What usually happens?", o: ["Players get poorer season after season", "Gear loses value since everyone has plenty", "Raids become a lot shorter than before", "The extraction rate drops sharply for everyone"], e: "With no sinks (repairs, fees, turn-in quests) gear piles up forever; a few weeks later everyone is rich and the fear of loss disappears." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g13 = {
  ex: { title: "The “Lantern Island” frame on one page", html: `
<p><b>Frame:</b> 48 players, 16 squads of 3, a 4 × 4 km map, running speed 6 m/s, target match under 18 minutes.</p>
<p><b>Zone:</b> 6 phases, waits from 120 → 30 seconds, shrinks from 180 → 45 seconds, damage from 1 → 25 per second. Total 1,035 seconds ≈ 17.3 minutes. The fastest edge moves 4.4 m/s, slower than a running player.</p>
<ul><li><b>Loot:</b> every house has at least 1 gun; the lantern market and the harbour are the 2 hot zones; a supply crate drops in phase 3 with red smoke everyone can see.</li>
<li><b>Squad:</b> knocked players crawl for 60 seconds; a pick-up takes 5 seconds; when fully dead, teammates have 90 seconds to grab your lantern and bring it to a revive shrine.</li>
<li><b>Communication:</b> one button marks enemies, items and directions.</li></ul>` },
  steps: [
    "Lock the player count, squad size and target match length",
    "Build the zone table or raid timer and extraction points; calculate edge speed and total time",
    "Write the loot curve: hot zones, quiet zones, when strong gear drops",
    "Write knockdown, revive and communication rules; for extraction add the safety net and sinks",
    "Calculate expected value or check one key number with a calculation"
  ],
  fields: [
    ["Match frame (players, squad size, map, length)", "For example: 48 players, squads of 3, 4 × 4 km, under 18 minutes", 2],
    ["Zone table or raid timer and extraction points", "For example: phase 1 wait 120 s, shrink 180 s, 4,000 → 2,400 m, edge 4.4 m/s", 5],
    ["Loot, knockdown, revive, communication", "Where the hot zones are; how long players crawl; how revives work", 4],
    ["Check calculation (edge speed or expected value)", "For example: 0.6 × 90,000 = 54,000 versus the free loadout's 13,500", 3]
  ],
  check: [
    "The edge is slower than running speed in early phases",
    "A weapon within 30–60 seconds of landing",
    "A knockdown rule and one way to revive",
    "Extraction: a safety net and stash sinks",
    "At least one calculation has been rechecked"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g13 = {
  ctx: "A draft battle royale: 30 solo players on an 8 × 8 km map. The first zone shrinks from 8,000 m to 3,000 m in 120 seconds, damage outside the zone is 10 per second from the first phase, health is 100. Guns only exist in 5 military areas. There is no knockdown or revive. The producer wants to add a squads-of-3 mode and an extraction mode with no secure container.",
  qs: [
    { q: "How fast does the first zone's edge move?", o: ["About 41.7 m/s", "About 20.8 m/s", "About 25 m/s", "About 10.4 m/s"], e: "(8,000 − 3,000) ÷ 2 = 2,500 m; 2,500 ÷ 120 ≈ 20.8 m/s, several times faster than running. Players near the edge die from bad luck." },
    { q: "Outside-zone damage of 10 per second in the first phase, with 100 health, means what?", o: ["You survive 100 seconds, far too gentle", "You survive 10 seconds, too harsh this early", "You survive 1 second, still reasonable", "You survive 50 seconds, the usual standard all match"], e: "100 ÷ 10 = 10 seconds. Early on it should be light (about 1–2 per second) so players have time to run in." },
    { q: "What is wrong with 30 players on 64 km²?", o: ["Too crowded, so every match is chaos from the start", "Just right, so nothing needs to change", "Too small, so everyone lands in one spot", "Too empty, long early stretches with nobody"], e: "Over 2 km² per player: very long stretches without meeting anyone. Shrink the map or add players." },
    { q: "What happens when guns only exist in 5 military areas?", o: ["Anyone landing elsewhere dies unarmed", "Matches end faster and more cleanly", "New players beat strong players more often", "The zone becomes unnecessary"], e: "There must be a weapon within 30–60 seconds everywhere; hot zones should have better gear, not the only gear." },
    { q: "What happens with squads of 3 but no knockdown or revive?", o: ["Squads coordinate better because everyone fears dying", "Matches balance themselves automatically", "Early deaths spectate long, squads drift apart", "It makes no difference to how it feels"], e: "Knockdown and revive are the rules that give squads meaning; without them a squad is just three solo players walking side by side." },
    { q: "What does extraction with no secure container or free loadout lead to?", o: ["Losing players run out of stash and quit", "A stash economy that balances naturally", "Players taking much bigger risks every raid", "Shorter and more enjoyable raids"], e: "A safety net keeps losing players able to go on the next raid; without it, the fear of loss turns into quitting." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g13 = {
  play: ["PUBG: Battlegrounds (the classic battle royale frame, the zone)", "Apex Legends (squads of 3, one-button ping, banner revives)", "Fortnite (building mid-fight)", "Call of Duty: Warzone (Gulag: win a duel to get back in)", "Tetris 99 (a battle royale without guns)", "Escape from Tarkov (hardcore extraction, secure container, insurance)", "Hunt: Showdown (PvPvE monster bounties, then extract)"],
  read: ["Prospect Theory – Kahneman and Tversky (why we fear loss)", "Game Balance – Ian Schreiber and Brenda Romero (economies, sources and sinks)", "Advanced Game Design – Michael Sellers (seeing games as systems)", "Game Maker's Toolkit channel – Mark Brown (many videos analysing multiplayer design)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g13 = Object.assign(GD_EN.sourceInfo.g13 || {}, { note: "Player counts, map size, the zone table, extraction rates and gear values are illustrative numbers (recalculated), not taken from any specific game." });
