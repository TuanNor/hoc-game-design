// English content: mobile game teardowns part B - Archero (t9), Lien Quan Mobile (t10), with practice, field help and further reading.
window.GD_EN = window.GD_EN || {};
GD_EN.teardowns = GD_EN.teardowns || {};

Object.assign(GD_EN.teardowns, {
  t9: {
    time: "60 min",
    title: "Archero teardown: one-thumb action and a casual shell around a roguelite core",
    summary: "Archero packs an action roguelite into a single thumb on a portrait screen: move to dodge, stop to shoot. This lesson dissects 6 design decisions (controls, short rooms, pick 1 of 3 skills, energy, gear between runs, ads), the cost of each, why it opened the door to many imitators, and how to bring the lessons into your own game.",
    goals: [
      "Explain why the rule \"move to dodge, stop to shoot\" turns a single thumb into a tactical decision",
      "Analyse the \"casual shell, roguelite core\" model (hybrid-casual): which part pulls in newcomers and which part keeps players for a long time",
      "Calculate the play rhythm created by an energy system and evaluate its cost",
      "Apply at least 2 of these decisions to a hypothetical mobile action game of yours, with numbers"
    ],
    body: `
<h3>What this game is</h3>
<p><b>Archero</b> (Habby, global release in 2019) is an action roguelite for phones, played on a portrait screen. The player controls an archer moving through small rooms full of monsters; clear a room and the door opens to the next one. Dying loses that run, but the gold and gear collected are kept and used to make the character stronger.</p>
<p>There is only one control rule: drag your thumb to move, lift it (stand still) and the character automatically shoots the nearest monster.</p>
<p class="muted small">Hybrid-casual: an industry label for mobile games whose play is as simple as a hyper-casual game (open it and you get it, play immediately) but which add a deep upgrade layer like a mid-core game, to keep players longer and earn from both ads and purchases. The details of Archero in this lesson match the versions released at the time of writing; the game may have changed.</p>

<h3>What is specific to mobile in this game</h3>
<ul>
<li><b>Touch and portrait:</b> the phone is held in one hand and only the thumb works; no buttons, no controller.</li>
<li><b>Short sessions:</b> played while waiting for the bus or during a lunch break; each room lasts only a few dozen seconds.</li>
<li><b>Free-to-play:</b> downloading costs nothing; money comes from rewarded ads and in-game purchases.</li>
<li><b>Store and install:</b> players decide whether to keep the game in the first few minutes; images and videos on the store page must show how to play instantly.</li>
<li><b>Live ops:</b> new chapters, events and characters are added continuously after launch.</li>
</ul>

<h3>Six key design decisions</h3>
<table><tr><th>#</th><th>Decision</th><th>Why it works</th><th>Cost</th></tr>
<tr><td>1</td><td>Move to dodge, stop to shoot, with a single thumb</td><td>Anyone understands it in seconds; every stop is a trade-off</td><td>Lower skill ceiling than two-handed games; fewer distinct play styles</td></tr>
<tr><td>2</td><td>Runs split into short rooms, grouped into chapters</td><td>Fits short sessions; each room is a small goal</td><td>Repetition gets boring fast if monsters and rooms lack variety</td></tr>
<tr><td>3</td><td>Level up during a run: pick 1 of 3 skills</td><td>A different build every run; decisions need no fast hands</td><td>Hard to balance; some skills are almost mandatory</td></tr>
<tr><td>4</td><td>Energy limits the number of runs</td><td>Splits up the day's play; creates room for ads and purchases</td><td>Blocks players when they are most excited; easily seen as \"asking for money\"</td></tr>
<tr><td>5</td><td>Gear and talents upgraded between runs</td><td>Losing still means progress; goals lasting many days</td><td>Power gradually outweighs skill; long-time players may \"grind\" instead of playing well</td></tr>
<tr><td>6</td><td>Rewarded ads placed when players want another chance</td><td>Players choose to watch; the ad becomes a gift rather than an interruption</td><td>Revenue must be balanced against feeling forced; easy to abuse</td></tr></table>

<h3>Decision 1: move to dodge, stop to shoot</h3>
<p><b>Decision.</b> Dragging your thumb anywhere on the lower half of the screen acts as a virtual joystick. While moving, the character does not shoot. When you lift your thumb, the character stands still and automatically shoots the nearest target. There is no attack button and no dodge button.</p>
<p><b>Why it works.</b> Holding the phone in one hand leaves only one thumb free; action games usually need at least two things at once (moving and attacking). Archero separates those two things by time instead of by finger: at every moment the player answers just one question, \"dodge or shoot?\". The question is simple, but answering it at the right moment is real skill: stop just after an enemy bullet flies past, run when an enemy winds up. Auto-targeting the nearest monster removes aiming, which is very hard on a touch screen.</p>
<p><b>Cost.</b> The skill ceiling (the highest level of skill a player can reach) is lower than in a two-handed game. Auto-targeting sometimes goes against what the player wants (they want to shoot the dangerous monster, but the character shoots the close one). There are few differences in how newcomers and experts play, so the game has to rely on builds and gear for depth.</p>

<h3>Decision 2: short rooms, grouped into chapters</h3>
<p><b>Decision.</b> Each run is a chapter made of many rooms; each room fits on one screen and is cleared in a few dozen seconds. Mixed in are boss rooms and rooms with no monsters but a gift.</p>
<p><b>Why it works.</b> On a phone, players can be interrupted at any moment (a message, a call, arriving at the stop). Short rooms mean that every few dozen seconds there is a \"done\" point, a small sense of completion. The chapter progress bar shows how far you have come, so players want \"one more room\".</p>
<p><b>Cost.</b> Small rooms limit the types of monsters and layouts; if content is not varied enough, players feel the repetition after a few chapters. A full chapter is still longer than one wait for the bus, so the game has to handle quitting midway.</p>

<h3>Decision 3: pick 1 of 3 skills on each level-up</h3>
<p><b>Decision.</b> Killing monsters gives experience; on each level-up during a run, the fight pauses and the player picks 1 of 3 random skills (for example an extra arrow shot forward, arrows that bounce between monsters, an extra shot backwards). In addition, in certain special rooms the game offers trades (take a skill by sacrificing part of your maximum health). At the end of the run, all skills are lost.</p>
<p><b>Why it works.</b> The hardest thing on a phone is fast and precise input; the easiest is tapping to pick something while the game is paused. Archero puts its depth where input is easy: tactical decisions happen while the game is paused and do not demand fast hands. Stacking skills creates very strong builds, giving the feeling of \"breaking the game\" within a single run.</p>
<p><b>Cost.</b> Some skills are so strong that players always take them when offered, making the other choices meaningless. Randomness can produce a run full of weak skills. Compared with Hades (lesson t4), where each god has a clear theme you can plan around, players here can predict less about what they will get next.</p>

<h3>Decision 4: energy limits the number of runs</h3>
<p><b>Decision.</b> Entering a chapter costs energy; energy refills slowly in real time up to a maximum. Extra energy can be obtained by watching ads or buying it with in-game currency (exact numbers change by version).</p>
<p><b>Why it works.</b> For the developer, energy splits a day of play into several short sessions and brings players back many times (each return is a chance to see events and offers). It also slows down how fast content is \"eaten\", giving the team time to release new chapters. It is the same idea as the lives system in match-3 games like Candy Crush Saga: run out of lives and you wait.</p>
<p><b>Cost.</b> Energy blocks exactly the most excited players, at the moment they most want to keep playing. If it refills too slowly, players feel pushed to pay; too fast and it stops working. In an action game, waiting is even more annoying than in a match-3 game, because the player is \"warmed up\".</p>

<h3>Decision 5: gear and talents between runs</h3>
<p><b>Decision.</b> Outside the run is a long-term RPG-style upgrade layer: weapons, armour, rings, pets, each with a rarity and a level; talents unlocked with gold for permanent stat bonuses; merging duplicate gear to reach higher rarities.</p>
<p><b>Why it works.</b> This is the \"mid-core core\" inside the casual shell. A run gives a few minutes of fun; the upgrade layer gives goals for a few weeks. Losing still brings back gold and gear, so players always feel they are moving forward. A chapter you are stuck on can be cleared after a few days of upgrades, creating a \"stuck, then through\" rhythm.</p>
<p><b>Cost.</b> Later on, gear stats decide more than dodging skill; skilled players may feel blocked by numbers rather than by their hands. The upgrade layer is also where power is sold, so it is easily criticised as \"pay to win\".</p>

<h3>Decision 6: rewarded ads at the right moment</h3>
<p><b>Decision.</b> Ads are mainly rewarded ads (the player taps to watch in exchange for a reward): watch to revive after dying mid-chapter, to get an extra choice, to double the end-of-run reward, or to get more energy. Alongside them are purchases: currency packs, gear packs, monthly or seasonal passes.</p>
<p><b>Why it works.</b> The ad appears exactly when the player wants another chance, and they are the one who chooses to tap. That way the ad feels like a gift with a condition, not an interruption. Players who never pay still generate revenue; big spenders have somewhere to spend.</p>
<p><b>Cost.</b> If the ad reward is too big, players feel they must watch; if the game is deliberately made hard to push players towards revive ads, they feel manipulated. Interstitial ads (shown midway without asking) break the rhythm much faster than rewarded ads.</p>

<h3>Why Archero opened the door to many imitators</h3>
<p>After Archero, app stores saw many games with the same frame: one thumb, auto-attack, pick skills on level-up, gear between runs. One obvious example is <b>Survivor.io</b> (also by Habby, released in 2022): it keeps the portrait screen, the single thumb, skill picks and the gear layer, but replaces small rooms with a wide field where hundreds of monsters swarm in, closer to <b>Vampire Survivors</b>. According to industry analyses, the reason this frame was copied so often is probably that it solves the mobile problem well: understandable in seconds (good for install ads), deep enough to keep players for weeks, and with ready-made room for both ads and purchases. This is a cautious interpretation, not a statistic.</p>
<table><tr><th>Point of comparison</th><th>Archero</th><th>Vampire Survivors</th></tr>
<tr><td>Attacking</td><td>Shoots automatically when standing still</td><td>Always attacks automatically, even while running</td></tr>
<tr><td>Decision in the hand</td><td>Dodge or shoot, moment by moment</td><td>Where to go, how to herd monsters</td></tr>
<tr><td>Space</td><td>Small rooms with doors</td><td>Wide field, monsters keep swarming</td></tr>
<tr><td>Original platform and business model</td><td>Mobile, free, ads and purchases</td><td>Released on PC first, one-off purchase, mobile version later</td></tr></table>
<p>The point worth learning: Vampire Survivors drops the \"stop to shoot\" decision entirely, so the player's hand only handles movement and positioning; Archero keeps that decision and turns it into a rhythm. Both are \"one thumb\", but they are two different feelings.</p>

<div class="deep">
<h3>The psychology underneath: why one thumb is enough</h3>
<p><b>The thumb zone.</b> Steven Hoober (2013) observed people using phones in real life more than 1,300 times and found that about half (49%) held the phone in one hand and tapped with the thumb. The area a thumb reaches comfortably is only part of the screen. Archero puts all of its controls in that area and never makes the thumb stretch to the top corners.</p>
<p><b>Immediate competence.</b> According to self-determination theory (Ryan, Rigby &amp; Przybylski, 2006), feeling capable is a core need. The one-thumb rule makes newcomers feel skilled in the very first room; the skill picked on each level-up gives a feeling of growing stronger quickly within the same run.</p>
<p><b>The closer the goal, the harder we try.</b> Kivetz, Urminsky &amp; Zheng (2006) showed that people increase effort when they see they are close to a goal. The chapter progress bar and the boss room ahead make players go for \"one more room\", especially when only a few rooms remain.</p>
<p><b>Unfinished business.</b> The Zeigarnik effect (1927): unfinished tasks stay in the mind longer. A chapter you are stuck on, a piece of gear a few parts short of merging: these are unfinished business that pulls players back when energy is full again.</p>
<p><b>Uneven rewards.</b> Ferster &amp; Skinner (1957) described variable schedules of reinforcement: when rewards come unevenly, behaviour is repeated more persistently. End-of-chapter chests and random skills use this principle. Designers need to know how powerful it is so as not to turn it into a compulsion loop.</p>
<div class="case"><b>Case study: the same thumb, two feelings</b><p>Subway Surfers (swipe to change lane, jump, slide) and Archero both use one thumb on a portrait screen. Subway Surfers asks \"which lane?\" several times a second and never stops; Archero asks \"dodge or shoot?\" and lets you pause to think when you level up. To learn from this, write down the single question your player's thumb answers in your game. If you cannot write it in one line, the controls are probably too complex for one hand.</p></div>
</div>

<h3>Lessons for your game: \"Crypt Lantern\" (a hypothetical game)</h3>
<p>A mobile horror action roguelite on a portrait screen: a gravekeeper carrying a lantern descends into a crypt. The one-thumb rule is adapted to the theme: <b>moving dims the lantern, standing still makes it bright and automatically burns the nearest monster</b>. To attack you must stop, and stopping lets the monsters in the dark come closer.</p>
<table><tr><th>Item</th><th>Calculation</th><th>Result</th></tr>
<tr><td>Length of one room</td><td>Target</td><td>40 seconds</td></tr>
<tr><td>Rooms per chapter</td><td>One run about 10 minutes</td><td>600 ÷ 40 = 15 rooms</td></tr>
<tr><td>Level-ups per run</td><td>1 level every 2 rooms (excluding the final boss room)</td><td>14 ÷ 2 = 7 skill picks</td></tr>
<tr><td>Energy</td><td>Cap 20, 5 per run, refills 1 point every 12 minutes</td><td>Full bar = 4 runs; from 0 to enough for 1 run: 5 × 12 = 60 minutes</td></tr>
<tr><td>Time to refill completely from 0</td><td>20 × 12</td><td>240 minutes = 4 hours</td></tr>
<tr><td>Revive ads</td><td>At most 1 per run</td><td>At most 4 revive ads per full bar</td></tr></table>
<p>With this rhythm, a player can play 4 runs in the morning and come back after 4 hours for 4 more. If playtests show players quitting right after running out of energy for the first time, make the first day free of energy costs (newcomers need to warm up before meeting a limit). Do not sell real-money revives at the chapter 1 boss: players are not yet attached enough to see it as a gift.</p>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>How to tear down a mobile game like this yourself</h3>
<ol>
<li><b>Record the first 10 minutes with phone screen recording.</b> Mark the second you first get control, the second you first have fun (time-to-fun), the first ad, the first time you see the shop.</li>
<li><b>Play one-handed, standing or walking.</b> A mobile game must be dissected in real conditions, not only sitting at a desk.</li>
<li><b>Draw two loops:</b> the in-run loop (room -> level up -> skill) and the outer loop (energy -> run -> gold, gear -> upgrade -> harder chapter). Mark where money and ads touch the loop.</li>
<li><b>List every ad and purchase placement</b>, with timing: on winning, on losing, while waiting. Mark which ones the player chooses and which are forced.</li>
<li><b>Measure the energy rhythm:</b> cost per run, refill speed, cap. Calculate runs per day without paying.</li>
<li><b>Compare with a game of a different genre using the same frame</b> (for example a horde survival game, or a match-3 game with lives) to separate what is specific to this game from what belongs to the model.</li>
</ol>
<pre>GAME: …           VERSION / DEVICE: …        DAY OF PLAY: …
FIRST 10 MINUTES: control at … / fun at … / ad at … / shop at …
THE THUMB'S QUESTION: (one line)
DECISION: the team chose …
INSTEAD OF: they could have chosen …
WHY IT WORKS: (psychological need, context of playing on a phone)
COST: (who dislikes it, what risk)
WHERE MONEY TOUCHES: …
CONFIDENCE: seen first-hand / retested / developer source / just a guess</pre>
<p><b>Tip:</b> mobile games update very often. Write the version number and date of play on every note; a claim about energy or ads may be wrong after one update.</p>
</div>

<h3>Common misconceptions</h3>
<ul>
<li><b>\"One-thumb games are for kids.\"</b> Deciding \"dodge or shoot\" at the right moment is real skill; simple controls do not mean simple decisions.</li>
<li><b>\"Just add pick 1 of 3 skills and you get a good roguelite.\"</b> Skills must create clearly different builds; if they are just \"+10% damage\", the choice is empty.</li>
<li><b>\"Energy is only for making money.\"</b> It also paces play and slows content consumption; but placed badly (on day one, right after a painful loss) it drives players away.</li>
<li><b>\"Players don't mind rewarded ads.\"</b> They don't mind when they choose and the reward is moderate; they hate it when the game is made deliberately hard to push them towards ads.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Recorded the first 10 minutes' milestones (control, fun, ad, shop)</li><li>Wrote the thumb's question in one line</li><li>Drew the in-run and outer loops, marking where money touches them</li><li>Calculated runs per day without paying</li><li>The lesson for your game has concrete numbers</li></ul>`,
    takeaways: [
      "On a one-handed phone, separate actions by time (dodge, then shoot) instead of making several fingers do several things",
      "Put depth into the moments the game is paused (skill picks), not into fast hands on a touch screen",
      "The casual shell pulls in newcomers; the upgrade core keeps players for weeks; both must be designed together",
      "Energy and rewarded ads are pacing tools, but placed at the wrong moment they drive players away"
    ],
    exercise: "Install a one-handed mobile action game (Archero or a game with the same frame). Record the first 10 minutes' milestones, write the thumb's question in one line, and list every ad and purchase placement. Then redesign the one placement you find most annoying, with reasons and numbers.",
    quiz: [
      { q: "Why does the rule \"move to dodge, stop to shoot\" suit a phone held in one hand?", o: ["Because it makes the game run more smoothly on low-end phones", "Because it lets you shoot twice as fast while you are running", "Because it splits two actions by time, so one thumb is enough", "Because it removes every enemy that attacks from range"], e: "One hand leaves only one thumb free. Separating movement and attack by time means each moment needs only one answer: dodge or shoot." },
      { q: "Energy: cap 20, 5 per run, refills 1 point every 12 minutes. A player has just run out completely. How long until they can play their next run?", o: ["60 minutes", "12 minutes", "240 minutes", "100 minutes"], e: "5 points are needed, 12 minutes each: 5 × 12 = 60 minutes. 240 minutes is the time to refill the whole 20-point bar." },
      { q: "What is the core difference in the player's hand between Archero and Vampire Survivors?", o: ["Vampire Survivors makes players aim every single shot", "Archero always shoots, even while running", "Vampire Survivors has no skill choices at all", "Vampire Survivors drops the stop-to-shoot decision"], e: "Vampire Survivors always attacks automatically; the hand only handles movement and positioning. Archero keeps the stop-to-shoot decision and turns it into a dodge-shoot rhythm." },
      { q: "Where should a rewarded ad go to feel least forced?", o: ["Shown automatically after every single cleared room", "When players want another chance and choose it", "Required before entering the very first chapter", "Mid boss fight, pausing to play an ad"], e: "An ad feels like a gift when players choose to watch it at the moment they want another chance (for example a revive). Showing it automatically or mid-fight is an interruption." }
    ]
  },
  t10: {
    time: "60 min",
    title: "Lien Quan Mobile teardown: shrinking the MOBA for phones",
    summary: "Lien Quan Mobile (Arena of Valor) belongs to the Honor of Kings family of mobile MOBAs: it took a 5v5 genre that needed a mouse, a keyboard and 30-40 minutes, and shrank it to two thumbs and a lunch break. This lesson dissects 6 of those shrinking decisions, the cost of each, why the game is huge in Vietnam, and what action RPG designers can learn from touch-based combat.",
    goals: [
      "Identify what was cut, shortened or automated when bringing the MOBA from PC to phones, and why",
      "Analyse touch controls: virtual joystick, tap to auto-target, drag to aim, cancel zone",
      "Evaluate the out-of-match systems (ranking, credit, heroes and skins) in terms of what they gain and what they cost",
      "Apply touch-control lessons to a hypothetical action RPG, with parameters"
    ],
    body: `
<h3>What this game is</h3>
<p><b>Lien Quan Mobile</b> is the Vietnamese name of <b>Arena of Valor</b>, a mobile MOBA developed by TiMi Studio Group (Tencent); the international version is based on <b>Honor of Kings</b> (launched in China in 2015). In Vietnam the game has been published by Garena since around late 2016.</p>
<p>Two teams of 5, each player with one hero, move along a three-lane map, destroy towers and finally destroy the enemy's main base. This is the frame of PC MOBAs such as League of Legends and Dota 2.</p>
<p class="muted small">MOBA (multiplayer online battle arena): an online arena for many players, usually 5v5, where each player controls a hero with their own skill set and buys items during the match. The details of Lien Quan in this lesson match the versions at the time of writing; the game updates often and may have changed.</p>

<h3>What is specific to mobile in this game</h3>
<ul>
<li><b>Touch and landscape:</b> two thumbs, the left one moves, the right one uses skills; no mouse for precise pointing.</li>
<li><b>Short but committed sessions:</b> a match cannot be paused, so it must be short enough to play during a break.</li>
<li><b>Varied devices and networks:</b> low-end phones, unstable mobile data; install size affects whether people download the game at all.</li>
<li><b>Free-to-play and live ops:</b> new heroes, new skins, ranked seasons, holiday events.</li>
<li><b>Playing with real friends:</b> inviting each other via social networks, playing with friends from real life.</li>
</ul>

<h3>Six key design decisions</h3>
<table><tr><th>#</th><th>Decision</th><th>Why it works</th><th>Cost</th></tr>
<tr><td>1</td><td>Shorter matches: a tighter map, faster gold and experience</td><td>A match fits a break; teamfights arrive early</td><td>Less time for comebacks and long-term strategy</td></tr>
<tr><td>2</td><td>Virtual joystick, tap to auto-target, drag to aim, with a cancel zone</td><td>Newcomers can play immediately; experts can still aim precisely</td><td>Auto-target sometimes picks the wrong target; hard to match mouse precision</td></tr>
<tr><td>3</td><td>Recommended item builds, a quick-buy button appears when you have enough gold</td><td>No need to memorise the item tree; eyes stay on the match</td><td>Players learn less about why they buy an item; builds become similar</td></tr>
<tr><td>4</td><td>Ranking by tiers and stars, split into seasons</td><td>Every win shows progress immediately; a new season gives new goals</td><td>Pressure from losing streaks; players blame teammates</td></tr>
<tr><td>5</td><td>Money made mainly from heroes and skins</td><td>Non-paying players still get fair matches</td><td>Beautiful content must ship constantly; debate when skins affect stats</td></tr>
<tr><td>6</td><td>A credit score system for behaviour</td><td>Protects the match of the other 9 players from people who quit</td><td>False reports, wrongful penalties; attitude is hard to measure</td></tr></table>

<h3>Decision 1: shorter matches</h3>
<p><b>Decision.</b> Compared with PC MOBAs, where a match often lasts about 30-40 minutes, Lien Quan matches are usually noticeably shorter (commonly around 15-20 minutes, depending on skill level and version). The map is tighter, heroes level up and complete their items faster, and towers weaken over time so the match does not drag on forever.</p>
<p><b>Why it works.</b> A MOBA match cannot be paused because there are 9 other people. On a phone, players need to be sure they will finish before the break ends or they reach their stop. Shorter matches also push teamfights (group fights) earlier: the dull \"farming\" phase is cut, and the most exciting part comes sooner.</p>
<p><b>Cost.</b> Less time for long-term strategy and comebacks when behind. The leading team has a bigger advantage, so a losing match can feel \"decided\" early. The fast pace also leaves less room for heroes who are strong late in the match.</p>

<h3>Decision 2: two-thumb controls</h3>
<p><b>Decision.</b> The left thumb drags a virtual joystick to move. The right thumb has a large basic attack button and a few skill buttons arranged in an arc around it, within thumb reach. Tapping a skill button quickly makes the game auto-target according to a priority rule (adjustable in the settings, for example prioritising the lowest-health target or the nearest one); dragging the button out shows a direction or area to aim manually, and releasing casts the skill. Dragging your thumb to the cancel zone abandons the skill.</p>
<p><b>Why it works.</b> On PC, a mouse points accurately down to the pixel; a finger covers the spot it touches and is less precise. Two ways of using the same button solve that problem: newcomers tap and the skill fires, no aiming needed; experts drag to aim exactly where they want. The cancel zone lets players change their mind, something PC players do simply by not pressing. The arc layout puts every button within thumb reach without lifting the thumb from the screen.</p>
<p><b>Cost.</b> Auto-target sometimes picks wrongly (hitting a minion instead of a hero, hitting the tank instead of the low-health hero), annoying players because \"the machine chose for me\". Precision is still lower than a mouse, so skills need wider hit areas and slower projectiles to compensate.</p>

<h3>Decision 3: recommended item builds</h3>
<p><b>Decision.</b> Each hero has a recommended item build (players can create their own before a match). During the match, when you have enough gold for the next item, a quick-buy button appears at the edge of the screen; tap it and the item is bought, no need to open the shop.</p>
<p><b>Why it works.</b> On PC, opening the shop and finding an item is a quick mouse action; on a phone, opening a screen full of icons mid-match means losing sight of the fight and possibly dying. Recommended builds also remove the biggest knowledge wall of the MOBA for newcomers: nobody has to memorise hundreds of items before being able to play.</p>
<p><b>Cost.</b> Many players just tap the recommendation without understanding why, so they do not know how to adapt their items to a different enemy team. Item knowledge becomes an advantage for those willing to research, but the game rarely teaches it directly.</p>

<h3>Decision 4: ranking by tiers and stars</h3>
<p><b>Decision.</b> Ranked mode is divided into tiers from low to high, each split into subdivisions; winning earns a star, losing loses a star, and enough stars moves you up. Each ranked season lasts a few months, end-of-season rewards depend on the highest tier reached, and the new season partially resets ranks. (Tier names and specific rules such as star protection may change by season.)</p>
<p><b>Why it works.</b> A hidden rating (Elo-style) is accurate but hard to feel; a star is a small unit you can see after every match. Each win is a clear step forward. New seasons and partial resets give players a reason to climb again, and end-of-season rewards provide a goal with a deadline.</p>
<p><b>Cost.</b> Losing streaks cost stars again and again, which easily makes people tilt. In a team game, losers often blame others, so the ranked system increases tension within teams and needs to come with a behaviour system (decision 6).</p>

<h3>Decision 5: making money from heroes and skins</h3>
<p><b>Decision.</b> Heroes can be unlocked with gold earned in the game or with currency bought with real money; skins are mainly bought with real money or obtained through events and lucky spins. A few heroes are free to use each week.</p>
<p><b>Why it works.</b> A competitive game only lives when players believe matches are fair. Selling looks rather than power lets non-paying players still beat paying ones, so the community is large, and a large community is exactly what gives skins value (there are people to see you wearing them). Skins are also tied to holidays, pro players and teams, so there is always a reason to release new ones.</p>
<p><b>Cost.</b> The team has to make beautiful skins constantly, which costs a lot of art and effects work. In some versions skins have come with small stat bonuses; players argue about whether that counts as selling power. Lucky spins for skins are also caught up in the debates around loot boxes.</p>

<h3>Decision 6: the credit score</h3>
<p><b>Decision.</b> Each account has a credit score (the name may change by version). Quitting matches, going AFK, griefing teammates, or being reported and confirmed as violating the rules lowers the score; a low score brings restrictions, for example not being allowed into ranked matches; playing properly lets the score recover gradually.</p>
<p><b>Why it works.</b> In a 5v5 game, one player quitting ruins 15 minutes for 9 others. Penalising by restricting play hits what offenders care about (getting into ranked), and recovering the score through good play gives them a way back instead of an outright ban.</p>
<p><b>Cost.</b> Genuine mobile network drops can be counted as quitting; mass reports can be used to harass others; toxic language is harder to measure than quitting. The system needs a way to review cases, or players lose trust.</p>

<h3>Why the game is huge in Vietnam</h3>
<p>There are no official figures here, only reasons that are often mentioned, so read them as hypotheses:</p>
<ul>
<li><b>The phone is the first gaming device</b> for very many people; PC MOBAs need a computer and often an internet cafe.</li>
<li><b>It runs on mid-range phones</b> and takes much less storage than many other big 3D games.</li>
<li><b>It has a local publisher</b>: Vietnamese voice-over and text, events for Vietnamese holidays, a domestic pro league (Dau Truong Danh Vong) with a large audience.</li>
<li><b>Playing with real friends:</b> inviting each other via social networks, playing with classmates and roommates.</li>
</ul>
<table><tr><th>Point of comparison</th><th>Lien Quan Mobile</th><th>Mobile Legends: Bang Bang</th><th>League of Legends / Dota 2 (PC)</th></tr>
<tr><td>Platform</td><td>Phone, landscape</td><td>Phone, landscape</td><td>Computer, mouse and keyboard</td></tr>
<tr><td>Typical match length</td><td>Short (about 15-20 minutes)</td><td>Short, similar</td><td>Longer (about 30-40 minutes)</td></tr>
<tr><td>Controls</td><td>Virtual joystick, tap to auto-target, drag to aim</td><td>Virtual joystick, tap to auto-target, drag to aim</td><td>Mouse pointing, skill hotkeys</td></tr>
<tr><td>Items</td><td>Recommended builds, quick-buy button</td><td>Recommended builds, quick-buy button</td><td>Full shop, players choose themselves</td></tr>
<tr><td>Markets often mentioned</td><td>Vietnam, Thailand, Taiwan</td><td>Indonesia, Philippines, Malaysia</td><td>Global, strong in PC markets</td></tr></table>
<p>Mobile Legends (Moonton, 2016) and Lien Quan have very similar frames; the big difference lies in who entered which market first and which publisher built the community better. This is a lesson about mobile publishing: with the same design, success can depend heavily on market and operations. Riot later also made League of Legends: Wild Rift (2020) for phones, following many similar shrinking decisions.</p>

<div class="deep">
<h3>The psychology underneath: why 15 minutes on a phone is still intense enough</h3>
<p><b>A finger is not a mouse.</b> Fitts's law (Fitts, 1954): the time to reach a target grows as the target gets smaller and farther away. A thumb on glass is a big, imprecise \"pointer\", so buttons must be large and near the area the thumb reaches comfortably (Hoober, 2013). Auto-targeting and wide hit areas are how the game compensates for the body's limits, not a way of \"spoiling\" players.</p>
<p><b>Competence, autonomy, relatedness.</b> According to self-determination theory (Ryan, Rigby &amp; Przybylski, 2006): tap-to-cast gives an immediate sense of competence; choosing a hero, a targeting style and building your own item set gives autonomy; playing with real friends gives relatedness. A mobile MOBA meets all three in one short session.</p>
<p><b>Who gets the blame.</b> According to attribution theory (Weiner, 1985), people keep trying when they believe failure comes from causes they control. In a team game, the cause is easily pushed outward (\"it's my teammates' fault\"), so losers get angry instead of trying again. Wrong auto-targeting is also an external cause; that is why letting players adjust target priority and drag to aim manually matters.</p>
<p><b>Motivations for online play.</b> Nick Yee (2006) grouped motivations for playing online games into three broad components: achievement, social and immersion. Ranking serves achievement, playing with friends serves social, and skins and heroes with stories partly serve immersion.</p>
<div class="case"><b>Case study: cutting things and still being a MOBA</b><p>Many things from PC are dropped or reduced in mobile MOBAs: the number of items to remember, the action of opening the shop, match length, the precision of each click. What stays intact is the core frame: 5v5, three lanes, heroes with roles, destroying towers, full teamfights. The lesson: when moving a genre to a new platform, list what is the \"backbone\" that must not be touched and what are \"habits of the old platform\" that can go.</p></div>
</div>

<h3>What action RPG designers can learn from touch combat</h3>
<p>If you make action RPGs and want a phone version, mobile MOBAs are where touch controls have been tested with millions of players. Things worth bringing home:</p>
<ol>
<li><b>One button, two uses.</b> Tap to auto-target for newcomers and urgent moments; drag to aim for experts and skills that need precision. Do not make players choose one or the other in the settings.</li>
<li><b>Always provide a way to cancel.</b> Once a finger has dragged out, there must be somewhere to pull back. In an action RPG, a charged skill that cannot be cancelled on touch will make players die unfairly.</li>
<li><b>Target priority must be readable.</b> Clearly mark the monster being targeted (a glowing ring, an arrow); let players tap a monster to lock on. Players only forgive auto-targeting when they can see who it is aiming at.</li>
<li><b>Wider hit areas, bigger telegraphs.</b> The screen is small and the finger covers part of it, so enemy attacks need clearer warning than on PC; the player's hit areas should be a little wider to make up for lower precision.</li>
<li><b>Dodge is a button, not a swipe.</b> A swipe is easily confused with dragging the joystick; a large dodge button in the skill arc, with input buffering of a few frames, is safer.</li>
<li><b>Feedback that makes up for touch.</b> Flat glass has no button travel. Light phone vibration (if the player turns it on), a short hit-stop on impact and clear sound help players know the attack has fired.</li>
</ol>

<h3>Lessons for your game: \"North Wind Blade\" (a hypothetical game)</h3>
<p>A boss-fighting action RPG with a PC version that wants a phone version, in landscape. Goal: a boss fight on the phone lasts about half as long as on PC, controlled with two thumbs.</p>
<table><tr><th>Item</th><th>PC version</th><th>Phone version</th><th>Calculation</th></tr>
<tr><td>Target boss fight length</td><td>6 minutes</td><td>3 minutes</td><td>Halved to fit a short session</td></tr>
<tr><td>Boss health (average player damage 50/second)</td><td>18,000</td><td>9,000</td><td>50 × 360 = 18,000; 50 × 180 = 9,000</td></tr>
<tr><td>Number of boss phases</td><td>3</td><td>2</td><td>Keep each phase about 90 seconds</td></tr>
<tr><td>Heavy attack telegraph</td><td>0.5 seconds</td><td>0.7 seconds</td><td>+0.2 seconds to make up for the small screen and the covering finger</td></tr>
<tr><td>Auto-target on tap</td><td>None</td><td>60° cone in front, 8 m range</td><td>If no monster is in the cone, attack in the facing direction</td></tr>
<tr><td>Early dodge input buffer</td><td>6 frames</td><td>9 frames (≈ 150 ms at 60 frames per second)</td><td>9 × 16.7 ≈ 150 ms</td></tr>
<tr><td>Button size</td><td>Not applicable</td><td>No smaller than 44 × 44 points</td><td>Following Apple's interface guidelines; the basic attack button about 2 times larger</td></tr></table>
<p>Verify with a playtest: have 5 people play the phone version and count \"deaths from a skill not firing\" (pressing with nothing happening, or firing in the wrong direction). If this number is higher than deaths from telegraphed attacks, the problem lies in the controls, not the difficulty.</p>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>How to tear down a game shrunk from PC to phone yourself</h3>
<ol>
<li><b>Build a \"PC -> phone\" table.</b> Each row is one thing in the genre's original (match length, shop, aiming, hotkeys, map). The next column records: kept, shortened, automated or dropped.</li>
<li><b>Test the controls with experiments.</b> Tap a skill quickly when there are two targets at different distances; change the target priority setting and try again. Note who the game picks.</li>
<li><b>Time 5 matches</b> and note when the first full teamfight happens, when the first tower falls, and when the match ends. Compare with what you know of the PC version of the genre.</li>
<li><b>Walk through everything outside the match.</b> List every screen before and after a match: ranking, quests, events, skin shop, credit. Note which screens serve players and which serve revenue.</li>
<li><b>Find rule changes driven by devices and networks.</b> What happens when you disconnect? Is there a low-graphics mode for weak phones? This is the mobile-specific part that PC-style teardowns often miss.</li>
</ol>
<pre>ORIGINAL GENRE: …         MOBILE GAME: …       VERSION / DEVICE: …
THING IN THE ORIGINAL | KEEP / SHORTEN / AUTOMATE / DROP | WHY | COST
match length          | …                                | …   | …
aiming                | …                                | …   | …
CONTROL TEST: … -> RESULT: …
RHYTHM OF 5 MATCHES: first teamfight … / first tower … / end …
CONFIDENCE: seen first-hand / retested / developer source / just a guess</pre>
<p><b>Tip:</b> record the screen with touch points shown (many phones have an option to show touches in the developer settings). Watching the video back, you will see where your fingers go, what they cover, and how many taps missed.</p>
</div>

<h3>Common misconceptions</h3>
<ul>
<li><b>\"A mobile MOBA is an easier PC MOBA.\"</b> It is a redesign for a different body and context; many things are dropped, but teamfights and coordination still demand high skill.</li>
<li><b>\"Auto-targeting removes skill.\"</b> Auto-targeting compensates for the limits of the finger; experts still drag to aim when precision matters.</li>
<li><b>\"Selling skins is enough to survive.\"</b> Skins only have value when the community is large and believes matches are fair; lose trust and you lose both.</li>
<li><b>\"Good design means success.\"</b> Mobile Legends and Lien Quan have similar frames but are strong in different markets: publishing and operations matter just as much.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Built a \"PC -> phone\" table with at least 6 rows</li><li>Ran the auto-target test with two different priority settings</li><li>Timed at least 5 matches and noted the milestones</li><li>Listed out-of-match screens and where money touches them</li><li>The lesson for your game has concrete parameters</li></ul>`,
    takeaways: [
      "Shrinking a genre for phones means keeping the backbone, then shortening, automating or dropping the habits of the old platform",
      "One button with two uses (tap to auto-target, drag to aim) plus a way to cancel serves both newcomers and experts",
      "A match that cannot be paused must be short enough, and needs a credit system to protect the whole team's time",
      "Touch combat needs big buttons, clearer telegraphs, readable auto-targeting and feedback that makes up for flat glass"
    ],
    exercise: "Play 5 matches of Lien Quan Mobile or another mobile MOBA. Build a \"PC -> phone\" table of at least 6 rows, time the milestones of each match, and run the auto-target test. Then write 3 touch-control rules for an action RPG of yours, each with one parameter.",
    quiz: [
      { q: "Why does a skill button allow both tapping to auto-target and dragging to aim?", o: ["Because dragging to aim makes the skill deal extra damage", "Because newcomers tap quickly, experts drag for precision", "Because quick taps reduce the skill's cooldown time", "Because weak phones cannot display the aiming area"], e: "A finger is not as precise as a mouse. One button with two uses serves both newcomers (tap and the skill fires) and experts (drag to aim exactly)." },
      { q: "A full item build costs 15,000 gold. The PC version completes it at minute 30. If you want the phone version to complete it at minute 12, how much gold per minute must players earn on average?", o: ["500 gold per minute", "1,500 gold per minute", "900 gold per minute", "1,250 gold per minute"], e: "15,000 ÷ 12 = 1,250 gold/minute, 2.5 times the PC version (15,000 ÷ 30 = 500)." },
      { q: "What does the credit score system mainly protect?", o: ["The time and matches of everyone else", "The publisher's revenue from selling skins", "The rank of players leading the season", "Matchmaking speed at evening peak hours"], e: "One player quitting ruins the match for 9 others. Credit restricts offenders' access to ranked and gives them a way back when they play well." },
      { q: "When bringing an action RPG to phones, what should change about a boss's heavy attack?", o: ["Remove heavy attacks since players struggle to dodge", "Keep the exact same telegraph time as on PC", "Warn a little longer and more visibly", "Make players invincible while the boss attacks"], e: "The screen is small and the finger covers part of it, so the telegraph should be clearer and a little longer (for example 0.5 -> 0.7 seconds) to keep it feeling fair." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
Object.assign(GD_EN.practice, {
  t9: {
    ex: { title: "Sample first-10-minutes sheet for a one-thumb action game", html: `
<p><b>Game:</b> a portrait action roguelite, first day of play, mid-range phone.</p>
<ul><li>Control at 0:20; fun at 1:10 (first skill pick); first ad at 6:30 (revive offer after dying in the boss room); shop appears at 8:00.</li>
<li><b>The thumb's question:</b> dodge or shoot?</li>
<li><b>Energy:</b> 5 per run, cap 20, refills 1 point every 12 minutes -> without paying, about 4 runs each time you come back.</li></ul>
<p><b>Decision:</b> revive via rewarded ad in the boss room. <b>Instead of:</b> an interstitial ad after every death. <b>Why it works:</b> players choose, right when they want another chance. <b>Cost:</b> if the boss is unusually hard, players suspect the game is forcing them to watch ads. <b>Confidence:</b> seen first-hand, 3 runs.</p>` },
    steps: [
      "Install a one-handed mobile action game and record the first 10 minutes",
      "Note the milestones: getting control, first fun, first ad, first shop",
      "Write the thumb's question in one line and draw the in-run and outer loops",
      "List every ad and purchase placement; mark which are chosen and which forced; calculate runs per day without paying",
      "Redesign the most annoying placement for your game, with numbers"
    ],
    fields: [["Chosen game and first-10-minutes milestones", "", 4], ["The thumb's question, the in-run loop and the outer loop", "", 5], ["Ad and purchase placements and energy rhythm", "", 5], ["Redesign for your game (with numbers)", "", 4]],
    check: ["Milestones have exact times, with version and date of play", "The thumb's question fits in one line", "Each ad placement states whether players choose it or are forced", "Runs per day recalculated from cost, refill speed and cap", "The redesign has reasons tied to the context of playing on a phone"]
  },
  t10: {
    ex: { title: "Sample \"PC -> phone\" table for an action game", html: `
<table><tr><th>Thing in the original</th><th>Decision</th><th>Why</th><th>Cost</th></tr>
<tr><td>6-minute boss fight</td><td>Shortened to 3 minutes</td><td>Fits a short session</td><td>One boss phase removed</td></tr>
<tr><td>Mouse aiming</td><td>Automated: tap to auto-target in a 60° cone, drag to aim manually</td><td>Fingers are imprecise</td><td>Sometimes targets the wrong enemy</td></tr>
<tr><td>Dodge on the Shift key</td><td>Kept, as a large button in the skill arc</td><td>Swipes are easily confused with movement</td><td>Takes one more spot on screen</td></tr>
<tr><td>Inventory opened mid-fight</td><td>Dropped, gear changed only before the fight</td><td>Opening a screen mid-fight means death</td><td>Less improvised tactics</td></tr></table>
<p><b>Auto-target test:</b> two monsters, one near and one low on health; \"nearest\" priority hits the near one, \"lowest health\" priority hits the low-health one (5/5 times). <b>Parameters to bring home:</b> 0.7-second telegraph, 9-frame dodge buffer, minimum button 44 × 44 points.</p>` },
    steps: [
      "Play 5 matches of a mobile MOBA (or a game shrunk from PC)",
      "Build a \"PC -> phone\" table of at least 6 rows: keep, shorten, automate or drop",
      "Run the auto-target test with two different priority settings; time the milestones of 5 matches",
      "List out-of-match screens and note which serve players and which serve revenue",
      "Write 3 touch-control rules for an action RPG of yours, each with one parameter"
    ],
    fields: [["\"PC -> phone\" table (at least 6 rows)", "", 6], ["Auto-target test and the rhythm of 5 matches", "", 4], ["Out-of-match screens and where money touches", "", 4], ["3 touch-control rules for your game (with parameters)", "", 4]],
    check: ["Each table row has a decision, a reason and a cost", "The auto-target test uses at least two settings and records results", "Match rhythm uses real numbers from 5 matches, not estimates", "Each control rule has a concrete number (seconds, frames, degrees, size)"]
  }
});

GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  t9: [
    ["Which game and version did you play? At what minute and second did you get control, have fun, meet an ad, meet the shop?", "A horde survival game, portrait, first day.\nControl: 0:15. Fun: 0:50 (first skill).\nAd: 4:00 (double reward). Shop: 5:30."],
    ["What question does the thumb answer? What steps make up a run? Outside the run, what do players upgrade?", "Question: where to go so I don't get surrounded?\nIn the run: run -> collect experience -> pick skill -> boss.\nOutside the run: gold -> upgrade gear -> harder stage."],
    ["Where and when do ads and purchases appear? Which are chosen, which forced? How many runs a day without paying?", "Revive via ad (chosen); double reward (chosen); offer pack popping up after a loss (forced).\nEnergy: cap 30, 5 per run, refills 1 point every 10 minutes -> 6 runs per full bar."],
    ["Which placement would you change for your game? Why? What is the new number?", "Remove the offer pack after a loss; move it to after the first win of the day. On day one the first 5 runs cost no energy."]
  ],
  t10: [
    ["For each thing in the genre's PC version, does the mobile game keep, shorten, automate or drop it? Why? What is lost?", "Match length: shortened to about 15 minutes -> fits a break -> fewer comebacks.\nShop: automated with a quick-buy button -> eyes stay on the match -> less understanding of why items are chosen."],
    ["Who does the game auto-target when you tap quickly? What changes with a different setting? What milestones did your 5 matches have?", "Nearest priority: hits the near minion instead of the hero (3/5 times). Lowest health priority: always hits the low-health hero.\nFirst teamfight: minute 3-4. First tower down: minute 6-8. End: minute 14-19."],
    ["What screens are there before and after a match? Which are for players' enjoyment, which for selling?", "For players: ranking, match history, practice.\nFor revenue: skin shop, lucky spin, first top-up pack.\nBoth: daily quests, events."],
    ["Which 3 rules will you bring to your action game? What number does each rule have?", "1. Tap to auto-target within a 60° cone, 8 m range.\n2. Boss heavy attack telegraph 0.7 seconds (PC version 0.5).\n3. Dodge button no smaller than 44 × 44 points, 9-frame early input buffer."]
  ]
});

GD_EN.references = GD_EN.references || {};
Object.assign(GD_EN.references, {
  t9: {
    play: ["Archero (one thumb, skill picks, energy, gear between runs)", "Survivor.io (same developer, small rooms turned into a swarming field)", "Vampire Survivors (always auto-attacks, compare the decision in the hand)", "Candy Crush Saga (lives system, compare with energy)"],
    read: ["How Do Users Really Hold Mobile Devices? – Steven Hoober (how people hold phones, the thumb zone)", "Search: hybrid-casual game design (the casual shell, mid-core core idea)", "Search: rewarded ads placement mobile games (how to place rewarded ads)"]
  },
  t10: {
    play: ["Lien Quan Mobile / Arena of Valor (touch controls, credit, ranking)", "Mobile Legends: Bang Bang (same frame, compare controls and markets)", "League of Legends: Wild Rift (Riot shrinking its own PC MOBA)", "League of Legends or Dota 2 on PC (the genre's original, to build the comparison table)"],
    read: ["Human Interface Guidelines – Apple (minimum touch target size)", "How Do Users Really Hold Mobile Devices? – Steven Hoober", "Search: Wild Rift dev diary controls (developer diaries about touch controls)"]
  }
});
