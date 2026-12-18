// English content: genre lesson g24 "MOBA and hero games", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g24: {
    time: "50 min",
    title: "MOBA and hero games",
    summary: "Two teams, each player a hero with their own kit, fighting over a map and its objectives. This lesson takes apart lanes, last-hitting, the jungle, big objectives, snowball and comeback mechanics, how to design hero kits around roles and counters, hero shooters, matchmaking, toxicity and how to bring new players into a very complex game.",
    goals: [
      "Tell apart MOBA and hero game niches by their core rules",
      "Work out gold from last-hitting and balance snowball against comeback",
      "Design a hero kit around a role, with a strength, a weakness and a counter",
      "Propose matchmaking, toxicity reduction and onboarding for new players"
    ],
    body: `
<h3>Niche map</h3>
<p>A <b>MOBA</b> (multiplayer online battle arena) is a two-team game where each player controls a <b>hero</b> and both teams try to destroy the other's main base. <b>Hero games</b> are broader: any team game where each player picks a character with a fixed set of abilities.</p>
<table><tr><th>Niche</th><th>What is different (loop, rule)</th><th>Reference games</th></tr>
<tr><td>Classic 5v5 PC MOBA</td><td>3 lanes, a jungle, item shop, 30–45 minute matches; last-hit minions for gold</td><td>Dota 2, League of Legends</td></tr>
<tr><td>Mobile MOBA</td><td>As above, but 12–20 minute matches, touch controls, suggested items</td><td>Arena of Valor, Mobile Legends, Honor of Kings</td></tr>
<tr><td>Shared-XP MOBA</td><td>No last-hitting, no item shop; team-wide experience, many maps with their own objectives</td><td>Heroes of the Storm</td></tr>
<tr><td>Third-person MOBA</td><td>Aim by hand like a shooter, still with lanes and items</td><td>Smite</td></tr>
<tr><td>Small arena</td><td>2–3 players per team, no lanes or minions, played in rounds</td><td>Battlerite</td></tr>
<tr><td>Scoring MOBA</td><td>Carry points into the enemy goals instead of destroying a base</td><td>Pokemon Unite</td></tr>
<tr><td>Hero shooter</td><td>First-person shooting, heroes with roles, capture points or push a payload; no in-match gold</td><td>Overwatch 2, Team Fortress 2, Marvel Rivals</td></tr>
<tr><td>Tactical shooter with heroes</td><td>One life per round, buy weapons; hero abilities are side tools</td><td>Valorant</td></tr></table>

<h3>The core loop</h3>
<ol>
<li><b>Lane:</b> last-hit minions for gold and experience, harass your lane opponent.</li>
<li><b>Power up:</b> level up to unlock abilities, buy items to change stats.</li>
<li><b>Teamfight:</b> group up and fight around an objective.</li>
<li><b>Take objectives:</b> towers, big monsters, gates; use the advantage to push into the enemy base.</li>
</ol>
<p>The short loop is each last hit (a few seconds), the middle loop is one match (15–40 minutes), the long loop is climbing the ranks and learning more heroes over hundreds of matches.</p>

<h3>Five MOBA rules</h3>
<p><b>1. Last-hitting: only the killing blow gives gold.</b> Minions from both sides march down the lanes in waves. Players only get gold for the final hit (last hit). A small skill, repeated hundreds of times per match, separates skilled players from new ones. Dota 2 adds <b>denying</b>: killing your own minions so the opponent loses the gold and some experience.</p>
<p><b>2. The jungle and objectives give reasons to leave the lane.</b> Jungle monsters are a second gold source and a base for one player to “gank” (ambush another lane). Big objectives such as Roshan (Dota 2), Dragons and Baron (League of Legends) reward the whole team and force both sides to meet.</p>
<p><b>3. Snowball and comeback must balance.</b> Snowball: the side that wins early grows stronger and wins more easily. Without it the mid-game means nothing; too much and the last 10 minutes are a stroll. Common comeback tools:</p>
<ul>
<li><b>Streak bounties:</b> a hero on a kill streak is worth more; killing them gives the weaker side lots of gold.</li>
<li><b>Bonus for the side behind in gold</b> when they get kills or objectives.</li>
<li><b>Respawn timers that grow longer:</b> late in the match, one won teamfight can flip everything.</li>
<li><b>Defender's advantage:</b> towers near the base are stronger, and the attackers walk further.</li>
</ul>
<p><b>4. A hero kit is a promise about a role.</b> Usually 3 basic abilities and 1 ultimate plus a passive. A good kit has <b>one clear strength</b>, <b>one clear weakness</b> and <b>one way to be countered</b>. Common roles: tank, support, carry (weak early, strong late), mage, assassin.</p>
<p><b>5. Readable in 1 second.</b> 10 heroes and dozens of abilities on screen: each ability needs its own shape, colour and sound. The most dangerous ability must be the easiest to recognise.</p>

<h3>Hero shooters: how they differ from MOBAs</h3>
<ul>
<li>No in-match gold; ultimate charge fills from damage dealt and healing done.</li>
<li><b>Switching heroes mid-match</b> (Overwatch): counters play out during the match, not only at the pick.</li>
<li><b>Role queue:</b> Overwatch 2 is 5v5, split into tank, damage and support. The rule keeps teams balanced, at the cost of longer waits for popular roles.</li>
</ul>

<h3>Matchmaking, toxicity and new players</h3>
<p><b>Matchmaking</b> uses a hidden skill rating (MMR). Elo is the root; TrueSkill (Microsoft Research, 2006) extends it to team games and tracks an uncertainty for each player. Matchmaking always trades <b>fair matches</b> against <b>short waits</b>.</p>
<p><b>Toxicity</b> is a big risk in this genre: long matches, losses caused by teammates, anonymous chat. Tools: reports with feedback, chat off by default for new players, pings (quick map markers) instead of text, penalties that escalate.</p>
<p><b>New players</b>: play against bots first, a small curated hero pool for beginners, matchmaking among beginners, automatic item suggestions. Unlock things gradually; don't throw a hundred heroes at them on day one.</p>

<div class="deep">
<h3>Why players stay for thousands of hours</h3>
<p><b>Competence, autonomy, relatedness.</b> Ryan, Rigby and Przybylski (2006) found these three needs predict how much people enjoy a game. MOBAs give all three: skill measured by rank, free choice of hero and playstyle, playing with teammates.</p>
<p><b>Social comparison.</b> Festinger (1954) argued that we judge ourselves by comparing with others. Ranks and ratings are a constant yardstick: they pull players to climb and make losses hurt more.</p>
<p><b>I won it, my team lost it.</b> The self-serving bias (Miller and Ross, 1975): people tend to take credit for success and blame outside causes for failure. In a 5-player game, the “outside” is 4 teammates, so the anger flows to them.</p>
<p><b>Losing the brakes when anonymous.</b> Suler (2004) calls it the online disinhibition effect: anonymity, not seeing faces and no immediate consequences make people say things they wouldn't say offline. Design must replace the missing brakes.</p>
<div class="case"><b>Teardown: last-hitting in Dota 2 and the opposite choice of Heroes of the Storm</b><p>Dota 2 keeps last-hitting and denying: gold only comes from the final hit, and players can kill their own minions so the opponent loses out. The middle lane thus becomes a clean duel of hand skill between two people. Roshan drops the Aegis, an extra life for its holder, giving both teams a reason to fight over one spot. Heroes of the Storm (Blizzard) went the other way: no last-hitting and no item shop, experience shared by the whole team, each map with its own objectives. Matches are shorter and new players feel less overwhelmed, at the cost of a layer of individual skill that Dota players value. <b>Craft lesson:</b> every base rule is a choice about where to separate skilled players from new ones; no choice is right for every audience.</p></div>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process for a new hero</h3>
<ol>
<li><b>Write the hero's promise</b> in one sentence (role, play feel) and the gap it fills in the roster.</li>
<li><b>Design the kit</b>: strength, weakness, how it is countered; an ultimate that can swing a teamfight.</li>
<li><b>Build a numbers table</b>: damage, cooldown, range, warning time for each ability.</li>
<li><b>Check readability</b>: can the shape, colour and sound of the most dangerous ability be recognised in one second?</li>
<li><b>Test internally</b> by matchup: the hero against its counters and against heroes it counters.</li>
<li><b>Track numbers after launch</b>: win rate by rank tier, pick rate, ban rate.</li>
</ol>
<h3>Worked example: “Three River Forks” (hypothetical game)</h3>
<p>A 5v5 mobile MOBA, matches of about 15 minutes. A minion wave spawns every 30 seconds: 3 melee minions (20 gold) and 3 ranged minions (15 gold), i.e. 105 gold per wave if you get every last hit.</p>
<table><tr><th>Situation</th><th>Calculation</th><th>Result</th></tr>
<tr><td>First 10 minutes, one lane</td><td>20 waves × 105</td><td>2,100 gold maximum</td></tr>
<tr><td>New player gets 50% of last hits</td><td>2,100 × 0.5</td><td>1,050 gold</td></tr>
<tr><td>Skilled player gets 80%</td><td>2,100 × 0.8</td><td>1,680 gold</td></tr>
<tr><td>Streak bounty</td><td>200 + 50 × (streak − 1), max 500</td><td>streak 4 = 350; streak 7 or more = 500</td></tr></table>
<p>A 630-gold gap from last-hitting alone, close to a small item. Comeback: the side 2,000 or more gold behind gets 25% extra gold from objectives. <b>Sample hero “Old Ferryman”</b> (tank): ability 1 hooks and pulls an enemy (0.4-second warning, 12-second cooldown), ability 2 reduces damage taken by 30% for 3 seconds, ability 3 shoves back, the ultimate raises a wave that blocks the path for 4 seconds. Strength: starting teamfights. Weakness: slow, low damage. Countered by heroes with shields that block the hook.</p>
<h3>Common mistakes</h3>
<ul>
<li>Snowball with no brakes: whoever loses the first 5 minutes surrenders.</li>
<li>Comebacks too strong: playing well all match and still losing to one fight.</li>
<li>A hero with no weakness: its ban rate soars and the whole roster tips over.</li>
<li>Dangerous abilities that are hard to read in big teamfights.</li>
<li>Throwing new players into ranked with a hundred heroes and open chat.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Last-hit gold and the gap between skilled and new players worked out</li><li>At least 2 comeback rules with clear thresholds</li><li>Every hero has a strength, a weakness and a counter</li><li>The most dangerous ability is readable in one second</li><li>Matchmaking states its trade-off between fair matches and waiting time</li><li>There is a new-player path and toxicity tools</li></ul>
</div>`,
    takeaways: [
      "Last-hitting, the jungle and objectives are the three reasons for where players stand on the map",
      "Snowball makes advantages matter; comebacks keep matches alive; the two must balance",
      "A good hero kit has a strength, a weakness, a counter, and reads in one second",
      "Matchmaking, anti-toxicity and new-player paths are design, not side work"
    ],
    exercise: "Design a hero for a MOBA or hero shooter: a one-sentence promise, a 4-ability kit with numbers, a strength, a weakness, and the hero that counters it. Then work out 10 minutes of last-hit gold for a new and a skilled player in your game and propose one comeback rule.",
    quiz: [
      { q: "In a MOBA with last-hitting, when does a player get gold?", o: ["When standing near a minion as it dies", "When hitting a minion at any point once", "When landing the killing blow on it", "When their minions walk past enemy towers"], e: "Only the last hit gives gold; it is a small skill repeated hundreds of times per match." },
      { q: "A full minion wave is worth 105 gold, one wave every 30 seconds. How much for 60% of last hits over 10 minutes?", o: ["1,260 gold", "2,100 gold", "1,050 gold", "630 gold"], e: "10 minutes = 20 waves; 20 × 105 = 2,100; × 0.6 = 1,260 gold." },
      { q: "Which mechanic is a comeback mechanic?", o: ["Heroes with many kills get shorter cooldowns", "Killing a hero on a long streak gives more gold", "The leading side gets extra gold every minute", "The losing side's towers grow steadily weaker over time"], e: "Streak bounties reward the weaker side for taking down a strong hero; the other options make the snowball roll faster." },
      { q: "What does a good hero kit need?", o: ["Strong in every phase and every role", "As many abilities as possible to learn", "The highest damage in the whole game", "A strength, a weakness and a counter"], e: "A clear strength, a clear weakness and a way to be countered create choices at the pick and keep the roster balanced." },
      { q: "Why do MOBA players often blame teammates when they lose?", o: ["The self-serving bias after a loss", "Teammates always play worse than them", "The game has no post-match scoreboard", "Matchmaking always pairs the wrong people"], e: "The self-serving bias: take credit when winning, blame outside causes when losing; in a 5-player game, the outside is your teammates." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g24 = {
  ex: { title: "Lane economy and the “Old Ferryman” hero of “Three River Forks”", html: `
<p><b>Minions:</b> every 30 seconds, 3 melee (20 gold) + 3 ranged (15 gold) = 105 gold. 10 minutes = 20 waves = 2,100 gold max; a new player at 50% = 1,050, a skilled one at 80% = 1,680.</p>
<p><b>Comeback:</b> bounty 200 + 50 per kill in the streak, max 500; the side 2,000 gold behind gets 25% extra objective gold.</p>
<ul><li>Ability 1, hook: 0.4-second warning, 12-second cooldown</li><li>Ability 2, 30% less damage taken for 3 seconds</li><li>Ability 3, shove back</li><li>Ultimate, a wave blocking the path for 4 seconds</li></ul>
<p><b>Strength:</b> starting teamfights. <b>Weakness:</b> slow, low damage. <b>Countered by:</b> heroes with shields that block the hook.</p>` },
  steps: [
    "Pick a niche and write the base rule for gold or energy",
    "Work out the lane economy: gold per wave, gold in 10 minutes, gaps by last-hit rate",
    "Write the snowball rule and at least 2 comeback rules with thresholds",
    "Design one hero: promise, 4 abilities with numbers, strength, weakness, counter",
    "Write the new-player path and toxicity tools"
  ],
  fields: [
    ["Niche and base rule (gold, experience, ultimate charge)", "For example: mobile MOBA, gold only from last hits, 15-minute matches", 2],
    ["Lane economy and comeback rules", "For example: 105 gold per wave; 2,100 in 10 minutes; bounty 200 + 50 per streak", 4],
    ["Hero: promise, 4 abilities with numbers, strength, weakness, counter", "For example: tank who starts fights; hook with a 0.4 s warning, 12 s cooldown", 5],
    ["New-player path and anti-toxicity", "For example: bots first, a 10-hero pool, chat off by default, pings instead of text", 3]
  ],
  check: [
    "The gold calculation is right and shows the skilled versus new player gap",
    "At least 2 comeback rules with thresholds",
    "The hero has a strength, a weakness and a counter",
    "The most dangerous ability has a warning time and its own signal",
    "There is a new-player path and at least 2 toxicity tools"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g24 = {
  ctx: "A draft 5v5 mobile MOBA: each minion wave is worth 120 gold, one wave every 30 seconds, and gold is split among anyone standing near a minion when it dies. The team that gets the first hero kill gets +20% gold for the whole match. There are no streak bounties. The new hero “Fire Dragon” has the highest damage in the game, the fastest movement, and an ultimate with a 0.1-second warning. New players go straight into ranked with all 80 heroes and open chat.",
  qs: [
    { q: "What is the maximum gold from one lane in 10 minutes?", o: ["1,200 gold", "4,800 gold", "3,600 gold", "2,400 gold"], e: "10 minutes = 20 waves; 20 × 120 = 2,400 gold." },
    { q: "What does splitting gold among anyone nearby take away?", o: ["The feel of big crowded teamfights", "The last-hit skill that sets players apart", "Any reason at all to visit the jungle and objectives", "The readability of abilities on screen"], e: "Without the final hit, a small skill repeated hundreds of times disappears. It can be a deliberate choice (as in Heroes of the Storm), but must be replaced by another skill layer." },
    { q: "What does “+20% gold all match for the first kill” cause?", o: ["A snowball that is far too strong, early", "Comebacks that become far too strong late on", "No effect since it's only one kill", "Longer, more balanced matches overall"], e: "One early fight decides the advantage for the whole match; the losing side has no way back." },
    { q: "What should be added to allow comebacks?", o: ["Extra gold each minute for the leading side", "Shorter respawn timers for the leading side", "Streak bounties rewarding the side behind", "Remove towers so matches end more quickly"], e: "Streak bounties and extra objective gold for the side behind give the losing team a conditional way back." },
    { q: "What is the biggest problem with “Fire Dragon”?", o: ["The hero's name is too long", "No weakness, unreadable ult", "The ultimate recharges slowly", "The hero art is far too dark"], e: "Strong at everything means no counter; a 0.1-second warning means nobody can react in time." },
    { q: "How should the new-player entry be fixed?", o: ["Keep it, ranked filters players itself", "Give all 80 heroes for free choice", "Bots first, small pool, chat off", "Force 100 normal matches first"], e: "Bots first, a small curated hero pool, beginner matchmaking, chat off by default and pings instead of text." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g24 = {
  play: ["Dota 2 (last-hitting, denying, Roshan and the Aegis)", "League of Legends (jungle, Dragons, Baron, position-based matchmaking)", "Arena of Valor (mobile MOBA, short matches, item suggestions)", "Heroes of the Storm (shared experience, no item shop)", "Overwatch 2 (hero shooter, mid-match hero swaps, role queue)", "Pokemon Unite (scoring MOBA, easy to get into)"],
  read: ["TrueSkill: A Bayesian Skill Rating System – Herbrich, Minka, Graepel (matchmaking for team games)", "The Online Disinhibition Effect – John Suler (why anonymity makes people harsher)", "The Motivational Pull of Video Games – Ryan, Rigby, Przybylski", "Game Balance – Ian Schreiber, Brenda Romero (balancing asymmetric characters)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g24 = Object.assign(GD_EN.sourceInfo.g24 || {}, { note: "Gold, wave timing, bounties and hero numbers in the example are illustrative (recalculated), not taken from any specific game. Rules in real games can change with updates." });
