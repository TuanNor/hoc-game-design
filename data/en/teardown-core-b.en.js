// English content: main path, two required teardowns.
// m2 (stage 4, required for every specialisation): a whole system — Monster Hunter: World.
// m3 (stage 6): design and business — Genshin Impact.
window.GD_EN = window.GD_EN || {};

GD_EN.lessons = GD_EN.lessons || {};
Object.assign(GD_EN.lessons, {
  // ───────────────────────── m2 ─────────────────────────
  m2: {
    time: "60 min",
    title: "Required teardown 2: a whole system — the hunt, crafting and weapons of Monster Hunter: World",
    summary: "Monster Hunter: World (Capcom, 2018) makes players fight the same monster dozens of times, yet a great many players find that purposeful. This lesson uses the teardown method from lesson l06 to take apart a whole system: the hunt loop, monster parts and rarity, the crafting tree, 14 weapon types, tracking and co-op, plus the costs and how each specialisation reads the same system.",
    goals: [
      "Draw the hunt → carve → craft → hunt something stronger loop and point out where the smaller loops plug in",
      "Explain why monster parts and rarity turn grinding into a directed goal",
      "Calculate the probability and expected number of hunts for a rare item, and what bad-luck protection does",
      "Read the same system through the eyes of a combat, economy, level, UX and narrative designer"
    ],
    body: `
<h3>Why tear down a whole system?</h3>
<p>The first required teardown focused on moments and loops. This lesson climbs two more levels of the teardown method from lesson l06 (<i>Analysing games like a designer</i>): the <b>system level</b> (how the parts connect) and part of the <b>meta level</b> (what brings players back after 50 hours). The process is the same: <b>observe → form a hypothesis → replay to verify</b>. The lesson does not re-teach the method; it applies it to a system big enough for you to see how the parts pull on each other.</p>
<p>Monster Hunter: World (MHW from here on) is a good subject because it does something that sounds absurd: it asks you to fight the same monster 5, 10, sometimes 20 times to get enough gear. In many other games that is called “grinding” and players hate it. In MHW's case, according to figures Capcom has published, the game has sold more than 20 million copies and is the company's best-selling title. The question of this lesson: <b>which systems make repetition feel meaningful?</b></p>

<h3>The big picture: one large loop, three small loops</h3>
<div class="loop"><span>Take a hunt quest</span><span>Prepare (meal, items, weapon)</span><span>Track and fight</span><span>Break parts, capture or slay, carve</span><span>Back to town to craft</span><span>Hunt something stronger</span></div>
<p>The large loop connects to three small loops:</p>
<ul>
<li><b>The learning loop</b>: each fight, you read the monster's moves more clearly; next time you get hit less and kill faster.</li>
<li><b>The crafting loop</b>: monster materials → new weapons and armour → access to the next monster you could not beat before.</li>
<li><b>The research loop</b>: following the monster's footprints, claw marks and mucus raises its research level, unlocking more information on weak points and materials.</li>
</ul>
<p>The key point: <b>each small loop gives a different kind of progress</b> (hand skill, gear power, knowledge). A failed hunt can still raise skill and research, so it is rarely completely wasted time.</p>

<h3>Moment level: a weapon is a moveset, not a number</h3>
<p>MHW has 14 weapon types. What is worth learning is not the number 14 but that each type is almost <b>its own way of playing</b>: different rhythm, range, defence and role in the group.</p>
<table><tr><th>Weapon</th><th>Rhythm and own rules</th><th>Question the player asks</th></tr>
<tr><td>Great Sword</td><td>Slow; charge attacks for more damage</td><td>Will the monster stay still long enough for me to charge?</td></tr>
<tr><td>Lance</td><td>Big shield, guarding, continuous thrusts</td><td>Which attacks can I block and which must I dodge?</td></tr>
<tr><td>Hunting Horn</td><td>Hits while playing notes that form songs buffing the whole group</td><td>When should I attack and when should I play for my team?</td></tr>
<tr><td>Charge Blade</td><td>Switches between sword-and-shield and axe; stores energy in phials, then releases it</td><td>Have I stored enough, and is it safe to release?</td></tr>
<tr><td>Insect Glaive</td><td>Vaults into the air, sends a kinsect to gather extracts that buff you</td><td>Do I have enough extracts, and should I vault up to mount the monster?</td></tr>
<tr><td>Bow</td><td>Ranged, shoots while moving, stamina management</td><td>Where do I stand to hit the weak point without running out of stamina?</td></tr></table>
<p><b>Hypothesis:</b> because weapons differ in how they play and not only in stats, fighting the same monster with another weapon is a different experience. The real content multiplies as “monsters × weapons” without adding levels. <b>How to verify:</b> fight the same monster with the Great Sword and then with the Bow; list the monster moves you had to relearn. If the list is long, the hypothesis holds.</p>

<h3>Loop level: anatomy of one hunt</h3>
<ol>
<li><b>Prepare:</b> eat at the canteen for temporary buffs, pick a weapon that suits the monster's weakness, bring potions and traps. Decisions before the fight carry weight.</li>
<li><b>Track:</b> a swarm of scoutflies follows the monster's tracks. This was a big change from earlier entries, where players had to find the monster themselves and throw paintballs to mark it.</li>
<li><b>Fight:</b> the monster has states you can read by eye: enraged, tired (drooling, slowing down), weak (limping, fleeing to its nest to sleep).</li>
<li><b>Break parts:</b> hit a horn, tail or wing enough and it breaks, giving extra materials. The player has a reason to choose <i>where</i> to hit, not just <i>how much</i>.</li>
<li><b>Finish:</b> slay it and you carve materials; capture it with a trap when it is weak enough and you get capture rewards. The two routes give different reward tables.</li>
<li><b>Back to town:</b> check materials, craft or upgrade, pick the next hunt.</li>
</ol>
<p>A hunt usually lasts from a few minutes to a few dozen minutes, with a time limit and a cap on faints (fainting three times fails the quest). That length is long enough to have its own story and short enough for “one more hunt”.</p>

<h3>System level: parts, rarity and the crafting tree</h3>
<p>Every monster has a material table: common items (scales, hide), part-specific items (a horn only drops if you break the horn) and rare items (for example the gems of dragons). Each item has three sources: carving, part breaks and end-of-quest rewards. Weapons and armour are crafted from <b>exactly</b> the materials of <b>exactly</b> the right monster.</p>
<table><tr><th>Design</th><th>Effect on the player</th></tr>
<tr><td>Gear looks like the monster that made it</td><td>The item is a souvenir of the fight; one look at your armour shows what you have hunted</td></tr>
<tr><td>A branching weapon upgrade tree</td><td>Players make their own plans: to reach weapon X, hunt A and then B</td></tr>
<tr><td>Armour has skills; pieces from different sets can be mixed</td><td>The build question has no single solution</td></tr>
<tr><td>Parts only drop when you break the right spot</td><td>A concrete goal inside the fight, linking the moment level to the system level</td></tr>
<tr><td>Rare items drop randomly</td><td>A reason to hunt again; also the biggest source of frustration</td></tr></table>
<p><b>Tracking and research.</b> Each track both guides you and adds research points. Higher research levels unlock weak points and material info. This system turns even <i>finding</i> the monster into progress.</p>
<p><b>Co-op.</b> Up to 4 players; you can fire an SOS flare so strangers join to help. Monster health goes up in multiplayer so fights don't become too easy. Materials are not split: each player gets their own rewards, so helping others is also farming for yourself.</p>

<h3>Why grinding feels purposeful</h3>
<p>Form the following hypotheses, each with a way to verify it by replaying:</p>
<ul>
<li><b>Players set their own goals.</b> The crafting tree shows clearly what is needed; players choose “this week I'm making the fire sword”. <i>Verify:</i> open the weapon tree and count the steps to see what you need to hunt; if you can read off a plan in one minute, the goal is clear enough.</li>
<li><b>Every hunt moves you forward a little.</b> Common materials are almost guaranteed; only rare items are random. <i>Verify:</i> log 5 hunts in a row and count how many come back empty-handed.</li>
<li><b>Repetition without sameness.</b> Monsters fight other monsters, run to other zones, and the environment has natural traps. <i>Verify:</i> compare two hunts of the same monster and note what differed.</li>
<li><b>Visible growth in hand skill.</b> The 10th fight is clearly faster than the first. <i>Verify:</i> time each hunt.</li>
</ul>

<h3>The costs</h3>
<ul>
<li><b>Long bad-luck streaks.</b> A rare item may not drop after very many hunts; randomly dropping skill jewels (decorations) are a familiar community complaint.</li>
<li><b>A steep learning curve.</b> Many menus, many material types, 14 weapons with their own rules; the first hour can easily make newcomers quit.</li>
<li><b>Friction in co-op.</b> In story quests, players had to watch the cutscene on their own before friends could join; many players complained about this at launch.</li>
<li><b>Late-game fatigue.</b> When gear is almost complete, the only goals left are small rare items, and the sense of progress thins out.</li>
</ul>

<div class="deep">
<h3>Depth: the psychology behind purposeful grinding</h3>
<p><b>The closer the goal, the harder the effort.</b> Kivetz and colleagues (2006) showed that people increase effort as they approach a goal (the goal gradient). The crafting tree clearly shows “one horn missing”; that line pulls players into one more hunt more strongly than a generic experience bar.</p>
<p><b>Mixing guaranteed and random rewards.</b> According to research on reinforcement schedules (Ferster and Skinner), variable-ratio rewards produce persistent repeated behaviour. MHW uses them for rare items but sets them on a base of almost-guaranteed common materials, similar to how lesson ps4 analyses fixed and variable rewards.</p>
<p><b>Competence, autonomy, relatedness.</b> According to self-determination theory (Ryan, Rigby, Przybylski 2006): the learning loop feeds competence, choosing your own weapon and build feeds autonomy, hunting together and SOS feed relatedness. A grind system that “lives” long usually touches all three.</p>
<p><b>Things you made are worth more.</b> The IKEA effect (Norton and colleagues, 2012): things we put effort into making are valued more. Armour made from the hide of the monster that killed you 4 times carries an emotional value that bought gear doesn't.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“A low drop rate means players will hunt more.”</b> A low rate only works when each hunt still gives other progress (common materials, skill, research). Without that base, it becomes a punishment.</li>
<li><b>“More weapons means more content.”</b> Only true when each weapon changes how players read the monster. 14 copies that differ only in stats add nothing.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>More or less randomness:</b> more stretches play time but raises frustration; less is fair but runs out of goals sooner. A common way out: bad-luck protection (material trading, a guaranteed reward after a number of tries).</li>
<li><b>Depth or accessibility:</b> MHW keeps the series' depth but adds plenty to help newcomers (scoutflies, damage numbers on screen, drinking potions while walking). Each friction cut is chosen so that it doesn't touch the core difficulty: reading and fighting the monster.</li>
</ul>
</div>

<h3>Each specialisation reads the same system differently</h3>
<table><tr><th>Specialisation</th><th>Looks at</th><th>Questions asked</th></tr>
<tr><td>Combat</td><td>Each weapon's moveset, the monster's telegraphs, zones that take more damage</td><td>Why does each weapon change how you read the same monster? How long is the punish window?</td></tr>
<tr><td>Economy / systems</td><td>Material tables, resource sources and sinks, rarity</td><td>How many hunts does one weapon take on average? Which item is the bottleneck?</td></tr>
<tr><td>Level</td><td>The zones (Ancient Forest, Wildspire Waste…), camps, shortcuts, vertical layers</td><td>How does the map create different fights? Where does the monster run when hurt?</td></tr>
<tr><td>UX</td><td>Scoutflies, monster states readable by eye, the item menu, the crafting tree</td><td>How long until a newcomer understands “what's missing”? Which friction is just friction?</td></tr>
<tr><td>Narrative</td><td>The research commission framing in the New World, monster ecology, turf wars between monsters</td><td>How does the world tell stories through ecology when the main plot is fairly thin?</td></tr></table>
<p>A strong designer can read at least two columns outside their own specialisation, because a decision in one column always pulls on others: raising rarity (economy) changes the feel of every fight (combat) and the clarity of the crafting tree (UX).</p>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: tear down a system in 3 play sessions</h3>
<ol>
<li><b>Session 1, play naturally</b> and only note feelings: when you want to keep playing, when you get bored.</li>
<li><b>Draw the system diagram:</b> the large loops, small loops, and what flows from one loop to another (materials, knowledge, skill).</li>
<li><b>Build a source-and-sink table:</b> where each resource comes from, where it goes, whether it is rare.</li>
<li><b>Write 3–5 hypotheses</b> in the form “because X, players Y”, each with a way to verify.</li>
<li><b>Sessions 2 and 3, replay to verify:</b> time things, count hunts, log each hunt's result.</li>
<li><b>Write a one-page conclusion:</b> which hypotheses held, which fell, the system's costs, and one proposed change with a predicted consequence.</li>
</ol>
<h3>Worked example: the bottleneck of “Limestone Marsh”</h3>
<p>Hypothetical game: “Limestone Marsh”, a third-person monster hunter. The sword “Limestone Fang” needs: 10 scales, 2 horns, 1 Limestone Lizard gem. Data (illustrative):</p>
<table><tr><th>Material</th><th>Source per hunt</th><th>Average hunts</th></tr>
<tr><td>Scale</td><td>4 on average</td><td>10 / 4 = 2.5</td></tr>
<tr><td>Horn</td><td>1 if the horn is broken; broken in 70% of hunts</td><td>2 / 0.7 ≈ 2.9</td></tr>
<tr><td>Gem</td><td>3 carves at 5% each; end reward 3%</td><td>≈ 5.9</td></tr></table>
<p><b>The gem maths:</b> the chance a hunt has no gem = 0.95 × 0.95 × 0.95 × 0.97 ≈ 0.832, so a hunt yields a gem ≈ 16.8% of the time. On average you need 1 / 0.168 ≈ 5.9 hunts. But the average hides the tail: after 6 hunts only about 67% of players have the gem (1 − 0.832<sup>6</sup>); after 10 hunts about 16% still don't.</p>
<p><b>Reading the result:</b> the bottleneck is the gem, not scales or horns. About 1 in 6 players will fight 10 hunts and still be missing exactly one item, and that is when they quit.</p>
<p><b>Proposal:</b> add bad-luck protection: on the 8th hunt in a row without a gem, the end reward is guaranteed to contain one. The average falls from ≈ 5.9 to ≈ 4.6 hunts; about 27.5% of players reach the protection threshold (0.832<sup>7</sup>). Lucky players still feel lucky; unlucky players get a known stopping point.</p>
<h3>Common mistakes</h3>
<ul><li>Retelling the game instead of forming and verifying hypotheses</li><li>Looking only at the average and ignoring the unluckiest players</li><li>Tearing down one part and forgetting what it connects to</li><li>Judging a system only through your own specialisation</li><li>Praising or criticising without naming the cost traded for it</li></ul>
<h3>Professional checklist</h3>
<ul><li>A diagram of the large loop and small loops, noting what flows between them</li><li>Every resource has a source, a sink and a rarity</li><li>Every hypothesis has a way to verify by replaying or measuring</li><li>Both the average and the unluckiest group are calculated</li><li>At least 2 costs of the system are named</li><li>The system is read through at least two specialisations</li></ul>
</div>`,
    takeaways: [
      "A good grind system gives several kinds of progress at once: hand skill, gear, knowledge",
      "A weapon earns its place when it changes how you read the monster, not when it only changes stats",
      "Rare items only motivate when set on a base of almost-guaranteed materials; always account for the unlucky",
      "The same system raises a different question for each specialisation; strong designers read many columns"
    ],
    exercise: "Pick a game with a grind or crafting system you have played for more than 10 hours. Draw the large loop and small loops, build a source-and-sink table for 3 resources, write 3 hypotheses with ways to verify them, and calculate the average number of repeats for one rare item.",
    quiz: [
      { q: "Why is a failed hunt in MHW rarely completely wasted time?", o: ["The game always refunds all materials used", "Monster-reading skill and research points still grow", "Losing makes the monster noticeably weaker on the next hunt", "Players get a rare item to make up for the loss"], e: "The learning loop and the research loop still advance even when the hunt fails; that is a different kind of progress from materials." },
      { q: "An item has a 15% drop chance per hunt. Roughly what is the chance of having at least one after 10 hunts?", o: ["About 80%", "Exactly 100%", "About 15%", "About 150%"], e: "1 − 0.85^10 ≈ 1 − 0.197 ≈ 0.80. Ten hunts don't guarantee it: about 1 in 5 players still lack it." },
      { q: "What makes 14 weapon types truly multiply the content?", o: ["Each type has higher damage than the last", "Each type needs its own material to craft", "Each type has a different shape, size and colour scheme", "Each type forces players to reread the monster"], e: "When moveset, rhythm and range differ, the same monster is a new problem; different stats or looks don't do that." },
      { q: "Adding bad-luck protection to a rare item mainly helps which group of players?", o: ["The luckiest group of players", "The unluckiest group in the tail", "Players who mostly play with friends", "New players in their first hour"], e: "The average changes little, but the unlucky group gets a known stopping point, and that group is most likely to quit." },
      { q: "An economy designer wants to make the gem less rare. Who else should be consulted before deciding?", o: ["Only the audio team needs to be asked", "Nobody, since it is just a number", "Combat and UX, since fights feel different", "Only the publishing team and the marketing team"], e: "Rarity decides how many fights must be repeated (combat) and how clear the goal is on the crafting tree (UX); a decision in one column pulls on the others." }
    ]
  },

  // ───────────────────────── m3 ─────────────────────────
  m3: {
    time: "60 min",
    title: "Required teardown 3: design and business — Genshin Impact",
    summary: "Genshin Impact (miHoYo, now HoYoverse, 2020) is a free-to-play open-world action RPG that makes money through character gacha. This lesson tears it down at the business level: a pull system with published rates and pity, resin limiting progress, a version cadence of about 6 weeks, characters as products, a cross-platform launch, what makes players pay or leave, and the ethical questions of this model.",
    goals: [
      "Separate game design from business design and point out where they meet",
      "Read published rates and pity correctly and calculate the expected and worst-case number of pulls",
      "Explain the role of progress limits and the version schedule in retention and revenue",
      "Evaluate a monetisation model built on randomness for both effectiveness and ethics"
    ],
    body: `
<h3>What does a business-level teardown mean?</h3>
<p>The method from lesson l06 ends with the <b>business level</b>: how the game makes money, and where that way of making money pulls the design. In a pay-once game (lessons s07 and s08), business decisions mostly happen before purchase. In a free game that lives on updates, business sits <b>inside</b> the game every day. Genshin Impact is the biggest and clearest example in the action RPG space, very close to the Action RPG direction many of you follow.</p>
<p>The process is still observe → hypothesis → replay to verify. The difference: many questions at this level are verified not with a controller but with <b>numbers</b>: pulls, prices, time, release schedules. Every number in this lesson without a cited source is an <b>illustrative number</b>.</p>

<h3>The big picture: a free game that sells characters</h3>
<p>Genshin launched in September 2020 simultaneously on PC, mobile (Android, iOS) and PS4, with cross-play between platforms; other platforms were added later. The core is an open world to explore (climbing, gliding, swimming), a party of 4 characters swapped during combat, and an <b>elemental reaction</b> system: a fire hit on a target soaked with water triggers a stronger reaction. The reaction system is where design meets business: it means <b>each new character can change how the whole party fights</b>, so characters are worth buying.</p>
<table><tr><th>Layer</th><th>Game design</th><th>Business design</th></tr>
<tr><td>Open world</td><td>Exploration, puzzles, chests</td><td>Pulls newcomers in for free; each new region is a reason to return</td></tr>
<tr><td>Characters</td><td>Moveset, element, role in the party</td><td>The main product, sold through the pull system</td></tr>
<tr><td>Upgrades</td><td>Levels, weapons, artifacts</td><td>Resin limits speed; builds a daily login habit</td></tr>
<tr><td>Versions</td><td>New regions, story, events</td><td>Character release rhythm, revenue calendar</td></tr></table>

<h3>The pull system: published rates and pity</h3>
<p>Players spend Primogems on wishes, 160 Primogems per wish. Primogems are earned in game or converted from real money. According to the in-game details for the character event wish (at the time of writing; subject to change):</p>
<ul>
<li>The base 5-star rate is 0.6%; the consolidated rate (including pity) is 1.6%.</li>
<li><b>Hard pity</b>: a 5-star is guaranteed by the 90th wish at the latest. At least one 4-star or better every 10 wishes.</li>
<li><b>50/50:</b> when you get a 5-star, there is a 50% chance it is the featured character. If not, the next 5-star is guaranteed to be the featured character.</li>
<li>The weapon wish has its own rules (80-wish pity, a mechanism to pre-select the weapon you are aiming for), and these rules have been adjusted across versions.</li>
</ul>
<p><b>Quick maths (rough estimate):</b> a consolidated rate of 1.6% means about 1 / 0.016 = 62.5 wishes per 5-star on average. Because of the 50/50, the featured character takes about 62.5 × 1.5 ≈ 94 wishes on average. Worst case: 90 wishes give the wrong 5-star, then 90 more = 180 wishes = 28,800 Primogems.</p>
<p>The design point: pity turns a <b>bottomless</b> game of chance into one with a <b>known ceiling</b>. Players can plan their saving (“save 180 wishes for character X”). That plan lasts weeks and keeps them around.</p>

<h3>Resin: limiting progress limits how much you play</h3>
<p>Important upgrade rewards (ascension materials, artifacts) cost Original Resin. Resin regenerates 1 point every 8 minutes; a domain run costs 20. With a cap of 160 (the value used for years, later adjusted), a full tank takes 160 × 8 = 1,280 minutes ≈ 21 hours 20 minutes.</p>
<ul>
<li><b>Intended effect:</b> nobody grinds through all the content in one week; players log in a little every day; the gap between heavy and light players is compressed.</li>
<li><b>Side effect:</b> players who want to play a lot are blocked; it feels like “logging in to do chores”; many leave between versions because there is “nothing to do”.</li>
</ul>

<h3>Version schedule and live operations</h3>
<p>Genshin releases new versions on a rhythm of about 6 weeks, each usually split into two wish phases. Each version brings several things: new characters or reruns of old ones, time-limited events, sometimes a new region and a new story chapter. This steady rhythm is an <b>unspoken contract</b> with players: there is always something new to wait for, and always a reason to save or spend. Behind it is a production pipeline that must deliver on time continuously, far more expensive than a game released once.</p>

<h3>The character as a product</h3>
<p>A 5-star character is “launched” like a product, in three parts:</p>
<ol>
<li><b>The kit:</b> elemental skill, burst, role in the party. Duplicate copies unlock constellations that add power, so there is still something to pull for after you own the character.</li>
<li><b>The story:</b> appears in the main story or events before being sold; has their own quest. Players bond first, then are invited to buy.</li>
<li><b>Marketing:</b> character trailers, gameplay demo videos, social media announcements before each phase.</li>
</ol>
<p>The three parts target three different reasons to pay: wanting to be stronger, wanting to own a character you love, not wanting to miss the phase. Psychology lessons “The psychology of money and spending in games” and “The ethics of using psychology” cover these motivations at an advanced level; here it is enough to see that all three are deliberately designed.</p>

<div class="deep">
<h3>Depth: why people pay, why people leave</h3>
<p><b>Paying.</b> Several psychological mechanisms are visible in this model:</p>
<ul>
<li><b>Time limits and fear of missing out:</b> the featured character is in the wish for only about three weeks; players don't know when it will rerun. This is scarcity pressure (see Cialdini and lesson s08).</li>
<li><b>Money already spent:</b> “I've done 70 wishes, pity is close” makes it hard to stop (Arkes and Blumer 1985 on sunk cost).</li>
<li><b>Virtual currency hides real money:</b> prices are in wishes and Primogems, not cash; according to research on mental accounting (Thaler), separating spending from a familiar unit makes it harder to feel how much you have spent.</li>
<li><b>A cheap first payment:</b> the monthly pass (Blessing of the Welkin Moon) gives 300 crystals immediately and 90 Primogems a day for 30 days, 3,000 in total, about 18.75 wishes. The value per wish is far higher than the big packs, exactly the “turn non-payers into payers” move from lesson s08.</li>
</ul>
<p><b>Leaving.</b> Common reasons: running out of content between versions, resin blocking those who want to play a lot, losing the 50/50 on a long-awaited character, and fatigue with daily chores. The model trades large revenue from a small group for the risk that ordinary players feel treated like wallets.</p>
<h3>Ethical critique</h3>
<ul>
<li><b>Close to gambling:</b> paying real money for random outcomes. Zendle and Cairns (2018) found a link between loot box spending and problem gambling severity (a correlation, not proof of cause). King and Delfabbro (2018) call some monetisation “predatory” when it hides the true cost.</li>
<li><b>The law is changing:</b> China has required published rates since 2017; Apple has required odds disclosure on the App Store since 2017; Japan banned “complete gacha” (kompu gacha) in 2012; Belgium classified some loot boxes as gambling in 2018. Laws differ by country and keep changing.</li>
<li><b>What Genshin does better than many games:</b> published rates, a known ceiling, a main story and open world playable without paying. What still deserves criticism: time limits create pressure, virtual currency hides the real price, the total spent is hard to work out.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Low or high pity ceiling:</b> low is fair and easy to plan but lowers revenue per character; high raises revenue but lengthens the unlucky tail and erodes trust.</li>
<li><b>Fast or slow version rhythm:</b> fast holds attention but burns out the team; slow allows quality but players drift to other games.</li>
</ul>
</div>

<h3>Cross-platform launch: a business decision</h3>
<p>Launching on PC, mobile and console at once raises costs (optimising for weak devices, several control schemes, certification on several stores). In return, players play on a computer at home and continue on their phone when out, so the daily habit is easier to keep; the market is also wider from day one. According to outside estimates such as Sensor Tower's, mobile revenue alone passed 1 billion USD within roughly the first half year.</p>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: business teardown of a free game</h3>
<ol>
<li><b>Draw the money flow:</b> where players pay, what they get, whether they can earn it free, and how fast.</li>
<li><b>Read the published rates and pity rules;</b> calculate the average and the worst case.</li>
<li><b>Find the progress limits</b> (energy, wait timers, daily caps) and calculate the maximum play per day.</li>
<li><b>Read the calendar:</b> version rhythm, length of each wish, how often reruns come.</li>
<li><b>Form hypotheses</b> about who pays and why people leave; verify by playing as a non-payer for 2–3 weeks and logging it.</li>
<li><b>Write the ethics part:</b> which mechanisms help players decide for themselves, which make the real price hard to see.</li>
</ol>
<h3>Worked example: a non-payer's wish plan (illustrative numbers)</h3>
<p>Assume a non-paying player collects about 60 wishes per version from quests, events and exploration (illustrative; reality varies).</p>
<table><tr><th>Goal</th><th>Wishes</th><th>Versions of saving needed</th></tr>
<tr><td>Any 5-star (average)</td><td>≈ 62.5</td><td>≈ 1</td></tr>
<tr><td>Featured character (rough average)</td><td>≈ 94</td><td>≈ 1.6</td></tr>
<tr><td>Featured character (worst case)</td><td>180</td><td>3</td></tr></table>
<p><b>How far apart is a payer?</b> Assume one wish works out to about 2 USD (illustrative; real prices vary by region and pack). A player with 20 wishes who wants to be sure of the character this phase: on average needs 94 − 20 = 74 more wishes ≈ 148 USD; in the worst case 180 − 20 = 160 more wishes ≈ 320 USD. The big gap between average and worst case is exactly where unlucky players feel “cheated”.</p>
<p><b>Illustrative revenue:</b> 1,000,000 monthly players, 5% pay, each payer spends 40 USD/month on average → 50,000 × 40 = 2,000,000 USD. If a new character lifts the paying rate to 6% that month: 60,000 × 40 = 2,400,000 USD. One percentage point of payers is worth 400,000 USD, which is why each character is invested in like a product.</p>
<h3>Common mistakes</h3>
<ul><li>Just calling it “predatory” without pointing to specific mechanisms and why they work</li><li>Using the 0.6% base rate instead of the consolidated rate when calculating the average</li><li>Forgetting the worst case and the unlucky group</li><li>Treating outside revenue estimates as official published figures</li><li>Analysing the business while ignoring the game: why a character is worth buying in terms of play</li></ul>
<h3>Professional checklist</h3>
<ul><li>A money-flow diagram: where you pay, what you buy, how long it takes free</li><li>Average and worst case calculated from the published rates</li><li>Maximum play per day calculated from progress limits</li><li>The version calendar and wish durations read</li><li>Reasons to pay and reasons to leave, each with a way to verify</li><li>An ethics part naming both good points and points that deserve criticism</li></ul>
</div>
<p>Further reading on this site: lessons s07 (market, positioning) and s08 (pricing, the first payment) for pay-once games; psychology lessons “The psychology of money and spending in games” and “The ethics of using psychology” for advanced motivation; the Game teardowns course (Dark Souls, Portal, Alien: Isolation, Hades, Celeste, Slay the Spire) for the lower levels of the method.</p>`,
    takeaways: [
      "In a free game, business sits inside the game every day; tear down both layers and where they meet",
      "Pity turns a bottomless pull system into one with a ceiling; always calculate both average and worst case",
      "Progress limits and version rhythm control play volume, habit and the revenue calendar",
      "Characters are sold as products: kit, story, marketing; and this model always comes with ethical questions"
    ],
    exercise: "Pick a free game you know. Draw the money flow, read the published rates and calculate the average and worst case for the item players want most, calculate the maximum play per day, write 3 reasons to pay and 3 reasons to leave, and a paragraph of ethical evaluation.",
    quiz: [
      { q: "A wish system has 90-wish pity and a 50/50 rule. In the worst case, how many Primogems (160 per wish) are needed to be sure of the featured character?", o: ["14,400 Primogems", "25,600 Primogems", "28,800 Primogems", "32,000 Primogems"], e: "90 wishes give the wrong 5-star, then 90 more guarantee the right one: 180 × 160 = 28,800. 14,400 is only one pity." },
      { q: "When calculating the average number of wishes for a 5-star, which rate should you use?", o: ["The consolidated rate including pity", "The base rate at the top of the details", "The 50% rate of the 50/50 rule", "The 4-star rate of every 10 wishes"], e: "The consolidated rate (1.6%) already includes the effect of pity; using the 0.6% base rate gives an average that is far too high." },
      { q: "What is the biggest side effect of resin (a progress limit)?", o: ["New players cannot explore the world", "The open world has to be paid for", "Characters grow stronger far too quickly", "Blocks heavy players, easy to run dry"], e: "Resin compresses the gap and builds a daily habit; in return, players who want to play a lot are blocked and tend to leave between versions." },
      { q: "Why do characters appear in the story before being sold in the wish?", o: ["To cut the cost of making character trailers", "So players bond before being invited to buy", "Because the law requires doing so", "So the character is weaker in the wish"], e: "The story is part of the product: bonding emotionally first makes the “want to own it” reason stronger." },
      { q: "Which aspect of the gacha model still deserves criticism even with published rates?", o: ["The open world is fully playable without paying", "There is a known pity ceiling per phase", "Time limits pressure and currency hides price", "The main story is open to every player"], e: "Published rates and a ceiling are good points; time-limit pressure and prices in virtual currency still make the total spent hard to see." }
    ]
  }
});

// ───────────────────────── Practice ─────────────────────────
GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.m2 = {
  ex: { title: "Sample system teardown: the “Limestone Fang” sword in “Limestone Marsh”", html: `
<div class="loop"><span>Hunt the Limestone Lizard</span><span>Break horn, carve</span><span>Craft “Limestone Fang”</span><span>Hunt deep-marsh monsters</span></div>
<table><tr><th>Resource</th><th>Source</th><th>Sink</th><th>Rare?</th></tr>
<tr><td>Scale</td><td>Carving, 4 per hunt on average</td><td>Sword, armour</td><td>No</td></tr>
<tr><td>Horn</td><td>Horn break (70% of hunts)</td><td>Sword</td><td>Medium</td></tr>
<tr><td>Gem</td><td>3 carves × 5%, reward 3%</td><td>Sword</td><td>Yes, ≈ 16.8% per hunt</td></tr></table>
<p><b>Hypothesis:</b> players quit because of the gem, not the scales. <b>Verify:</b> 10 hunts, log which ones give a gem. <b>Calculated result:</b> average ≈ 5.9 hunts, after 10 hunts ≈ 16% still lack it. <b>Proposal:</b> bad-luck protection on the 8th hunt → average ≈ 4.6.</p>` },
  steps: [
    "Pick a game with a grind, crafting or upgrade system you have played for more than 10 hours",
    "Draw the large loop and small loops, noting what flows between them",
    "Build a source, sink and rarity table for at least 3 resources",
    "Write 3 hypotheses “because X, players Y”, each with a way to verify; replay to verify",
    "Calculate the average repeats and the unlucky group for one rare item; write the costs and one proposal, read through at least two specialisations"
  ],
  fields: [["Diagram of the large loop and small loops", "", 4], ["Source · sink · rarity table (≥ 3 resources)", "", 5], ["3 hypotheses and the results of verifying them by replaying", "", 6], ["Rare-item maths, costs, proposal and two specialisations' views", "", 6]],
  check: ["The diagram has at least one small loop feeding the large loop", "Every resource has a source, a sink and a rarity", "Every hypothesis has a way to verify and a real result from replaying", "Both the average and the unluckiest group are calculated", "At least 2 costs named and at least 2 specialisations used"]
};
GD_EN.practice.m3 = {
  ex: { title: "Sample business teardown: hypothetical game “Cloud Citadel”", html: `
<p><b>Money flow:</b> pay → Cloud Gems → character pulls (100 Cloud Gems per pull). Monthly pass: 1,500 Cloud Gems over 30 days.</p>
<table><tr><th>Published rules (hypothetical)</th><th>Maths</th></tr>
<tr><td>Consolidated rate 2%</td><td>Average 1 / 0.02 = 50 pulls</td></tr>
<tr><td>70-pull pity, 50/50</td><td>Worst case 140 pulls = 14,000 Cloud Gems</td></tr>
<tr><td>Energy regenerates 1 per 6 minutes, cap 120, 20 per stage</td><td>Full after 12 hours; at most 12 stages a day if you log in twice</td></tr></table>
<p><b>Reasons to pay:</b> characters leave after 3 weeks; the monthly pass is cheap. <b>Reasons to leave:</b> nothing to do mid-version; losing the 50/50. <b>Ethics:</b> a ceiling and published rates (good); a red countdown in the shop (should go).</p>` },
  steps: [
    "Pick a free game you have played for at least 2 weeks",
    "Draw the money flow: where you pay, what you buy, how long it takes free",
    "Read the published rates and pity rules; calculate the average and worst case for the item players want most",
    "Find the progress limits and version calendar; calculate the maximum play per day",
    "Write 3 reasons to pay, 3 reasons to leave, and an ethics paragraph naming both good points and points that deserve criticism"
  ],
  fields: [["Money flow (where you pay · what you buy · the free path)", "", 4], ["Rates, pity and the average / worst-case maths", "", 5], ["Progress limits, version calendar, maximum play per day", "", 4], ["3 reasons to pay · 3 reasons to leave · ethical evaluation", "", 6]],
  check: ["The money flow has both the paying path and the free path", "The maths uses the consolidated rate and includes the worst case", "Progress limits are converted into plays per day", "Each reason to pay or leave is tied to a specific mechanism", "The ethics part has both good and critical points, and estimates are clearly marked as estimates"]
};

// ───────────────────────── Guided ─────────────────────────
GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.m2 = {
  ctx: "Example: hypothetical game “Limestone Marsh”. The player needs the sword “Limestone Fang”: 10 scales (4 per hunt on average), 2 horns (the horn breaks in 70% of hunts, 1 each time) and 1 gem (about 16.8% per hunt). There are 6 weapon types, each with its own moveset. Co-op up to 4 players, each player gets their own rewards.",
  qs: [
    { q: "Which material is the bottleneck?", o: ["Scales, because you need the most", "The gem, because it takes about 6 hunts on average", "Horns, because you must break the right spot", "There is no bottleneck"], e: "Scales take 2.5 hunts, horns about 2.9, the gem about 1 / 0.168 ≈ 5.9 hunts." },
    { q: "After 10 hunts, roughly how many players still have no gem?", o: ["About 0%", "About 16%", "About 50%", "About 84%"], e: "0.832^10 ≈ 0.16. The 5.9 average hides this unlucky group." },
    { q: "Why is horn breaking good design?", o: ["It makes fights longer", "It gives players a reason to choose where to hit, linking the fight to the crafting tree", "It reduces the scales needed", "It makes the monster easier"], e: "The goal inside the fight ties directly to the crafting goal." },
    { q: "What makes 6 weapons genuinely new content?", o: ["Each has its own colour", "Each forces players to reread the monster's moves", "Each is stronger than the last", "Each costs more scales"], e: "Different ways of playing, not just different stats." },
    { q: "Why does “each player gets their own rewards” matter in co-op?", o: ["It saves memory", "Helping others is also farming for yourself, so people are willing to help", "It weakens the monster", "It doesn't matter"], e: "No loot splitting, so co-op doesn't conflict with self-interest." },
    { q: "Bad-luck protection is added on the 8th hunt. Who should review it most carefully before deciding?", o: ["Only the economy designer", "Economy, combat and UX together", "Only the audio team", "Nobody"], e: "The number of hunts changes how repetitive fights feel and how the crafting tree shows progress." }
  ]
};
GD_EN.guided.m3 = {
  ctx: "Example: hypothetical game “Cloud Citadel”. Each pull costs 100 Cloud Gems. The consolidated 5-star rate is 2%, hard pity at pull 70, a 50/50 rule for the featured character. Energy regenerates 1 point every 6 minutes, cap 120, each upgrade stage costs 20. A new version every 6 weeks. A cheap monthly pass gives 1,500 Cloud Gems over 30 days.",
  qs: [
    { q: "On average, how many pulls does any 5-star take?", o: ["2 pulls", "50 pulls", "70 pulls", "140 pulls"], e: "1 / 0.02 = 50 pulls, using the consolidated rate." },
    { q: "In the worst case, how many Cloud Gems are needed to be sure of the featured character?", o: ["7,000", "10,000", "14,000", "5,000"], e: "70 wrong pulls + 70 guaranteed pulls = 140 × 100 = 14,000." },
    { q: "How long does energy take to fill from 0 to 120?", o: ["2 hours", "6 hours", "12 hours", "20 hours"], e: "120 × 6 = 720 minutes = 12 hours." },
    { q: "How many pulls is the 1,500 Cloud Gem monthly pass worth, and what is its business role?", o: ["15 pulls; turning non-payers into first-time payers", "150 pulls; replacing the pull system", "1.5 pulls; a gift", "15 pulls; just decoration"], e: "1,500 / 100 = 15. A cheap, high-value pack is the doorway to the first payment." },
    { q: "Which reason for leaving is tied to the 6-week version rhythm?", o: ["Losing the 50/50", "Running out of things to do late in the version", "The monthly pass price", "Characters that look too good"], e: "New content clusters at the start of a version; the end easily feels empty." },
    { q: "Which aspect of “Cloud Citadel” is ethically good?", o: ["A red countdown in the shop", "A known ceiling and published rates", "Prices shown only in Cloud Gems", "Characters sold for only 3 weeks"], e: "The ceiling and published rates help players plan and decide for themselves; the other three create pressure or hide the price." }
  ]
};

// ───────────────────────── Field help ─────────────────────────
GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  m2: [
    ["What large loop do players repeat? Which small loops feed in, and what flows between them?", "Large loop: hunt → carve → craft → hunt something stronger.\nSmall loops: learning monster moves (skill), researching tracks (knowledge), crafting tree (gear)."],
    ["Where does each resource come from, where does it go, how rare is it?", "Scale: carving, 4 per hunt → sword, armour · not rare\nHorn: horn break 70% → sword · medium\nGem: 3 carves × 5%, reward 3% → sword · rare"],
    ["Is each hypothesis in the form “because X, players Y”? How did you verify it, and what happened?", "Because common materials are almost guaranteed, few hunts end empty-handed → 5 hunts, 0 empty-handed (holds).\nBecause monsters fight other monsters, each hunt differs → 2/3 hunts had another monster interfere (partly holds)."],
    ["How many tries does the rare item take on average? How many players still lack it after 10? What's the cost, and what do two specialisations see?", "Gem 16.8% per hunt → average 5.9; after 10 hunts 16% still lack it.\nCost: long unlucky tail; weapons are hard to learn.\nProposal: protection on hunt 8 → 4.6.\nCombat: fights repeat a lot; UX: show protection progress."]
  ],
  m3: [
    ["Where do players pay, what do they get, and how long does it take to earn it without paying?", "Money → crystals → wishes. Cheap monthly pass.\nFree: about 60 wishes per version (illustrative)."],
    ["What is the consolidated rate? Where is the pity ceiling? What are the average and worst case in wishes?", "Consolidated 1.6% → average 62.5 wishes per 5-star.\nFeatured character ≈ 94 (rough); worst case 180 wishes = 28,800."],
    ["What limits the pace? How fast does it regenerate, what's the cap, what does one run cost?", "Regenerates 1 per 8 minutes, cap 160 → full after ≈ 21 hours 20 minutes; 20 per run → 8 runs a day.\nVersion ≈ 6 weeks, two wish phases."],
    ["Is each reason tied to a specific mechanism? Does the ethics part have both the good and the critical side?", "Pay: 3-week time limit; cheap monthly pass; sunk cost near pity.\nLeave: nothing to do late in the version; losing the 50/50; daily chore fatigue.\nEthics: a ceiling and published rates (good); virtual currency hides the price (deserves criticism)."]
  ]
});

// ───────────────────────── References ─────────────────────────
GD_EN.references = GD_EN.references || {};
GD_EN.references.m2 = {
  play: ["Monster Hunter: World (fight the same monster with two different weapons, note what you had to relearn)", "Monster Hunter Rise (compare how it cuts movement and co-op friction against MHW)", "A loot game such as Diablo III or Destiny 2 to compare how random drops are used"],
  read: ["Kivetz, Urminsky, Zheng – The Goal-Gradient Hypothesis Resurrected (2006)", "Ryan, Rigby, Przybylski – The Motivational Pull of Video Games (2006)", "Game Mechanics: Advanced Game Design – Ernest Adams, Joris Dormans (sources, sinks and resource flows)", "Capcom's sales table (Platinum Titles) to see the scale of the series"]
};
GD_EN.references.m3 = {
  play: ["Genshin Impact (play as a non-payer for 2–3 weeks, logging the Primogems earned each day and the resin used)", "Honkai: Star Rail (compare how the same company applies the model to a turn-based game)", "A free game that sells cosmetics, not power, to compare how paying feels"],
  read: ["Free-to-Play: Making Money From Games You Give Away – Will Luton", "Social Game Design: Monetization Methods and Mechanics – Tim Fields, Brandon Cotton", "Zendle, Cairns – Video game loot boxes are linked to problem gambling (PLOS ONE, 2018)", "King, Delfabbro – Predatory monetization schemes in video games (Addiction, 2018)"]
};

// ───────────────────────── Sources ─────────────────────────
GD_EN.sourceCatalog = Object.assign(GD_EN.sourceCatalog || {}, {
  mdCapcomPlat: { t: "Platinum Titles (sales of Capcom games)", by: "Capcom" },
  mdGenshin: { t: "Genshin Impact (game and official site)", by: "miHoYo / HoYoverse" },
  mdFieldsCotton: { t: "Social Game Design: Monetization Methods and Mechanics (book)", by: "Tim Fields, Brandon Cotton" },
  mdLehdonvirta: { t: "Virtual Economies: Design and Analysis (book, MIT Press)", by: "Vili Lehdonvirta, Edward Castronova" }
});
GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  m2: { note: "Monster Hunter: World gameplay details describe the original 2018 release, not the changes in the Iceborne expansion. Sales (over 20 million copies, Capcom's best seller) follow the Platinum Titles table and are still rising. No real drop rates from the game are given. “Limestone Marsh” and all its numbers are illustrative and recomputed: 0.95³ × 0.97 ≈ 0.832; average ≈ 5.9 hunts; protection on hunt 8 gives an average ≈ 4.6." },
  m3: { note: "Rates (0.6% base, 1.6% consolidated), 90-wish pity, the 50/50 rule, 160 Primogems per wish, resin regenerating 1 point per 8 minutes, and the monthly pass of 300 + 90 × 30 follow in-game information at the time of writing; HoYoverse has adjusted some rules (weapon wish, resin cap) across versions. “About 94 wishes” is a rough estimate (62.5 × 1.5) that does not model pity exactly. The Sensor Tower revenue figure is an outside estimate. 2 USD per wish, 60 wishes per version and the revenue figures are illustrative and recomputed. Legal information may change." }
});
