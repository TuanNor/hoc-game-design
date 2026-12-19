// English content: deeper sections for the 6 Player psychology lessons (ps1–ps6).
// Uses GD_EN.deepen (defined in data/en/deep-a.en.js). Guided sets are unchanged.
// The English quiz question for each lesson lives in data/psy-deep.js (pushed together with the
// Vietnamese one, like data/quiz-add.js) so VI and EN quiz order always match whatever the load order.
window.GD_EN = window.GD_EN || {};
(function () {
  if (!GD_EN.deepen) return;
  const pend = (window.GD && GD.psyDeepEnQ) || {};
  Object.keys(pend).forEach(function (id) {
    const el = GD_EN.lessons && GD_EN.lessons[id];
    if (el && el.quiz && !pend[id].done) { el.quiz.push(pend[id].q); pend[id].done = true; }
  });

  GD_EN.deepen("ps1", `
<h3>Going deeper into the research: what attention picks and what it drops</h3>
<p><b>What "pops out" of the screen.</b> Treisman &amp; Gelade (1980) asked people to find one item among many distractors. When the target differed from the rest by <b>a single unique feature</b> (the only red one among green ones), people found it almost instantly, whether there were 5 or 50 distractors. When the target differed only by <b>a combination</b> of features (a red circle among green circles and red squares), search time grew with the number of distractors: the eye had to check them one by one. The lesson for games: a danger signal only stands out when it owns a feature that <b>nothing else on screen uses</b>.</p>
<p><b>What gets missed.</b> In the gorilla experiment, Simons &amp; Chabris also found that noticing depended on whether viewers were tracking the white team or the black team: the more the unexpected object resembled what was being tracked, the more likely it was seen. Later studies (Most and colleagues, 2001) confirmed this. Change blindness has also been measured carefully: in the "flicker" experiments of Rensink, O'Regan &amp; Clark (1997), a single blank frame between two images was enough to make viewers take a long time to spot that a large detail had changed.</p>
<p><b>Two kinds of attention.</b> Posner (1980) separated attention that is <i>pulled</i> (a flash, a strange noise) from attention the player <i>directs</i> (looking for a key). Pulled attention is fast but easy to abuse; directed attention lasts longer but only goes to things that fit the current goal.</p>
<p><b>Limits.</b> Most experiments use passive viewers and a single unexpected object. Game players are active, have expectations, and gradually learn the game's visual language. So the "half didn't see it" figure doesn't transfer straight into games; it only says that <i>not seeing is normal</i>.</p>
<p><b>How it gets misused.</b> (1) "Players are blind, so add more arrows" ignores that every new arrow blurs the old signals. (2) The 0.1-second rule is about how interface feedback feels, not about how fast a player can react to an attack. (3) The F-shaped reading pattern from web research gets applied to game HUDs, while players' eyes actually stay around the character and the centre of the screen.</p>

<div class="case"><b>Teardown: Sekiro: Shadows Die Twice and the "peril" symbol</b><p><b>What the player experiences:</b> in the middle of a chain of blockable sword strikes, a red character appears above the enemy with its own sound, warning of an attack that can't be blocked (thrust, sweep, grab). <b>Mechanism:</b> the red symbol is the only feature of its kind on screen, so it pops out even among sparks from clashing blades; the sound gives a second channel while the eyes are fixed on the posture bar. <b>Why it works:</b> one shared signal for three kinds of attack, then the player reads the enemy's stance to choose the answer (jump, stomp, dodge). The signal says "danger", the stance-reading skill decides "what danger". This splits the work between pulled and directed attention.</p></div>
<div class="case"><b>Teardown: DOOM (2016) and the glowing staggered demon</b><p><b>What the player experiences:</b> after enough shots, a demon staggers and flashes blue, turning orange once you get close enough; rush in and a finishing move drops health. <b>Mechanism:</b> flashing is motion plus saturated colour, the two things the eye catches fastest, against the dark earthy tones of hell. <b>Why it works:</b> the signal appears exactly when the player is looking for the next target (it fits the goal), so it isn't missed even in a chaotic scene, and it pulls the player forward, which is the play style the game wants.</p></div>

<h3>How to apply it when designing</h3>
<ol>
<li><b>List the signals</b> in one frame: everything that glows, flashes or makes a sound.</li>
<li><b>Rank them by need</b>: what must be seen in the next 0.5 seconds to avoid dying.</li>
<li><b>Give the top-ranked signal an exclusive feature</b> (colour, shape, sound) and forbid every other effect from using it.</li>
<li><b>Calculate the minimum warning time</b> = reaction + decision + start-up time of the response action + a safety margin.</li>
<li><b>Add a second channel</b> (sound, rumble) for top-ranked signals; don't rely on colour alone, since about 8% of men have trouble telling some colours apart.</li>
<li><b>Check with playtests</b>: ask after the fight what players saw, and compare with their causes of death.</li>
</ol>

<h3>Worked example: the "Rust Smith" boss (an invented game)</h3>
<p>A top-down Action RPG. The character's dodge takes 0.1 seconds to start. With 0.25 seconds of reaction, 0.1 of decision and a 0.15 margin: minimum warning time = 0.25 + 0.1 + 0.1 + 0.15 = <b>0.6 seconds</b>.</p>
<table><tr><th>Attack</th><th>First version</th><th>Problem</th><th>Revised version</th></tr>
<tr><td>Hammer slam</td><td>0.4 s warning, hammer raised</td><td>Below the 0.6 minimum</td><td>0.7 s warning, raised pose held</td></tr>
<tr><td>Fire sweep</td><td>0.3 s warning, hammer glows orange</td><td>Orange matches the forge and the hit effects</td><td>0.9 s warning, blue-white flame (an exclusive colour) and a rising whistle</td></tr>
<tr><td>Grab (can't be blocked)</td><td>Animation only</td><td>Kills the most; players don't know why</td><td>1.0 s warning, red symbol overhead, its own sound, light controller rumble</td></tr></table>
<p>Expected result to verify in playtests: fewer deaths from "Grab", and when asked, players can name the attack that killed them.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using the same colour for "danger", "hit" and "rare item".</li>
<li>The player's own effects (explosions, slashes) are brighter than the enemy's warning signals.</li>
<li>Warning times set by the feel of the designer, who already knows every attack by heart.</li>
<li>Warning only with visuals when the camera can turn away.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>Every top-ranked signal has a feature nothing else uses.</li>
<li>Each attack's warning time is calculated, not guessed.</li>
<li>Important signals use at least two channels.</li>
<li>The frame has been checked in a colour-blindness simulation and at low brightness.</li>
<li>Deaths per attack have been collected from playtests.</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<p><b>The squint test.</b> A senior takes a screenshot of the busiest scene, blurs it or shrinks it to stamp size, and asks: is what's still clearly visible the most important thing? It takes one minute and catches most "effects drowning the signal" problems before money is spent on playtests.</p>
<p><b>Don't hint before asking.</b> In playtests they don't ask "did you see the red ring?" (that question points at the answer). They ask "what killed you in that fight?" and compare with the log.</p>
<p><b>A "who may use which colour" table.</b> In reviews, the senior has the VFX and UI teams keep one shared table of reserved colours; anyone who wants the danger colour for a new effect has to ask, just like asking to reuse a button that already has a function.</p>
</div>`);

  GD_EN.deepen("ps2", `
<h3>Going deeper into the research: what lasting learning needs</h3>
<p><b>Chunking is why experts "remember more".</b> Chase &amp; Simon (1973) showed chess players a board for a few seconds and asked them to rebuild it. Strong players placed far more pieces correctly than beginners for real game positions, but did about as well as beginners when pieces were placed at random. They don't have a bigger memory; they group many pieces into one familiar pattern. Designers are experts in their own game: a screen they see as "only 3 things" may be 9 separate things to a newcomer.</p>
<p><b>Recalling beats rereading.</b> Roediger &amp; Karpicke (2006): a group that studied and then took a recall test kept the material better after a week than a group that reread it several times, even though the rereading group <i>felt</i> they remembered better. This is called the testing effect. In a game, a situation that makes the player use a skill again without any hint is exactly a recall test.</p>
<p><b>Spacing and interleaving.</b> The review by Cepeda and colleagues (2006) across hundreds of experiments confirmed that spaced practice beats massed practice. Kornell &amp; Bjork (2008) showed that studying several kinds mixed together (many painters shuffled) helps people tell them apart better than studying one kind per block, even though learners believe the opposite.</p>
<p><b>Support can backfire.</b> The "expertise reversal effect" (Kalyuga and colleagues, 2003): detailed guidance helps beginners but slows down and annoys people who already know, because they have to process extra, redundant information.</p>
<p><b>Limits.</b> Most of this research uses verbal knowledge (vocabulary, facts). Hand skills in games have a motor component these experiments don't measure directly. The general direction still applies, but the exact spacing must be found through playtests.</p>
<p><b>How it gets misused.</b> (1) "Players have visual, auditory or hands-on learning styles": the review by Pashler and colleagues (2008) found no evidence that teaching to each person's "learning style" improves learning. (2) "Tutorials are bad, just let them discover": completely unguided discovery usually does worse than guided discovery. (3) "If the player feels it's easy, they've learned it": that smooth feeling when rereading is a false signal.</p>

<div class="case"><b>Teardown: Super Mario Bros., World 1-1</b><p><b>What the player experiences:</b> standing on the left, open space to the right, a question block floating above, then a Goomba walking straight at you. <b>Mechanism:</b> no text; each object is placed so there's only one sensible way to react. The mushroom that pops out slides right, hits a pipe and bounces back towards the player, so it's very hard to avoid. <b>Why it works:</b> players work out the rules themselves (jump on its head to defeat it, hit blocks to get items) by doing, which is recalling rather than reading. Pipes, pits and blocks then come back in new combinations: interleaved practice inside the very first level.</p></div>
<div class="case"><b>Teardown: The Legend of Zelda: Breath of the Wild, the Great Plateau</b><p><b>What the player experiences:</b> an enclosed area with four shrines, each giving exactly one ability (bombs, magnet, time freeze, ice block). <b>Mechanism:</b> one new skill per shrine, taught in a room built only around that skill; outside, the plateau is full of situations to use it again (magnet to pull metal crates, bombs to break rocks). <b>Why it works:</b> by the time players leave the plateau they've used each ability many times in different contexts, and the open world afterwards is a natural chain of spaced practice with no reminder panels.</p></div>

<h3>How to apply it when designing</h3>
<ol>
<li><b>List everything to be learned</b> (buttons, rules, symbols, enemy types) as a numbered list.</li>
<li><b>Schedule introductions</b>: at most one new thing per stretch of play.</li>
<li><b>Plan expanding reviews</b> for each item: meet it again after 1, then 2, then 3–4 stretches.</li>
<li><b>Place recall checkpoints</b>: situations needing the skill with no hint shown; the hint appears only after a few failures.</li>
<li><b>Mix</b>: once players know 2–3 things, create situations where they must choose the right skill.</li>
<li><b>Give skilled players a shortcut</b>: teaching that is subtle or skippable.</li>
</ol>

<h3>Worked example: the horror puzzle game "Oil Lamp" (an invented game)</h3>
<p>Four mechanics: A = the lamp reveals hidden symbols, B = oil is limited, C = statues only move while in darkness, D = mirrors reflect the lamp's light. Ten rooms:</p>
<table><tr><th>Room</th><th>New</th><th>Reused</th><th>Notes</th></tr>
<tr><td>1</td><td>A</td><td>–</td><td>Only one wall has a symbol</td></tr>
<tr><td>2</td><td>–</td><td>A</td><td>Practice, symbol in a harder-to-see spot</td></tr>
<tr><td>3</td><td>B</td><td>–</td><td>Long corridor, oil running low</td></tr>
<tr><td>4</td><td>–</td><td>A, B</td><td>Must choose where to shine to have enough oil</td></tr>
<tr><td>5</td><td>C</td><td>B</td><td>Turning the lamp off to save oil lets statues approach</td></tr>
<tr><td>6</td><td>–</td><td>B, C</td><td>Mixed, no A</td></tr>
<tr><td>7</td><td>–</td><td>A, C</td><td>Recall check for A: no hint, hint after 3 mistakes</td></tr>
<tr><td>8</td><td>D</td><td>A</td><td>A mirror bounces lamplight onto a symbol on the ceiling</td></tr>
<tr><td>9</td><td>–</td><td>B, C, D</td><td>Three mechanics mixed</td></tr>
<tr><td>10</td><td>–</td><td>A, B, C, D</td><td>Summary room</td></tr></table>
<p>Schedule check: at most one new thing per room. A appears in rooms 1, 2, 4, 7, 10: gaps of 1, 2, 3, 3, expanding. No room introduces something new at the same time as a hard mixed room.</p>

<h3>Common mistakes</h3>
<ul>
<li>Teaching a mechanic, then forgetting it until the final boss.</li>
<li>Hints always visible, so players never have to recall on their own.</li>
<li>Measuring teaching by asking "do you understand?" instead of whether they can do it.</li>
<li>Making returning players relearn everything from scratch, or not helping them at all.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>There's a list of everything to learn and an introduction schedule.</li>
<li>Each item is met again at least three times, with expanding gaps.</li>
<li>Each key skill has at least one hint-free recall checkpoint.</li>
<li>There are mixed situations that force choosing the right skill.</li>
<li>Skilled players can skip or breeze through the teaching.</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<p><b>Measure by first correct attempt.</b> A senior doesn't ask players whether they understood. At each teaching beat they measure how many people succeed on the first try and how long it takes. A teaching beat that many people fail at first is broken, even if testers say "it's easy".</p>
<p><b>The return playtest.</b> Invite the same testers back after about a week, let them continue from their old save, and remind them of nothing. Whatever skills they've forgotten haven't been reviewed enough.</p>
<p><b>Read the teaching schedule like a spreadsheet.</b> In level reviews they ask for a table like the "Oil Lamp" one for the whole game. Two new mechanics back to back, or a mechanic that disappears for too long, show up right on the table before anyone has to play.</p>
</div>`);

  GD_EN.deepen("ps3", `
<h3>Going deeper into the research: rewards aren't bad, how you give them decides</h3>
<p><b>What the original experiments said.</b> Deci (1971) had students solve block puzzles; a group paid during the middle phase spent less free time continuing to play once the money stopped than a group that was never paid. Lepper, Greene &amp; Nisbett's (1973) drawing experiment also had a third group: children who received an <b>unexpected</b> reward, not promised in advance. This group did <b>not</b> lose interest. So what does harm isn't the reward itself but a reward promised in advance as the condition for doing the activity.</p>
<p><b>Information or control.</b> Cognitive Evaluation Theory, a branch of SDT, explains that the same reward can be read as <i>information</i> ("you got good") or as <i>control</i> ("do it to get paid"). Which reading happens depends on how it's presented.</p>
<p><b>There aren't only two kinds of motivation.</b> SDT describes a range from external to intrinsic: doing it for outside rewards and punishments; doing it out of <i>guilt or fear of losing something</i> ("introjected" motivation, such as fearing a broken login streak); doing it because you see its value to you; and finally doing it because the activity itself is fun. The "guilt" level does keep players, but often comes with stress.</p>
<p><b>In games.</b> Ryan, Rigby &amp; Przybylski (2006) and Przybylski, Rigby &amp; Ryan (2010) measured satisfaction of the three needs with the PENS questionnaire and found it predicted enjoyment and intention to keep playing better than simply asking "is the game fun". Rigby &amp; Ryan rewrote this for game makers in the book "Glued to Games" (2011).</p>
<p><b>Limits.</b> Cameron &amp; Pierce (1994) reviewed the studies and argued the harm from rewards is very small; Deci, Koestner &amp; Ryan (1999) reanalysed and disputed this. The debate shows the harm is conditional: clearest for material rewards, promised in advance, tied to an activity that was already fun. Most game data is self-reported through questionnaires.</p>
<p><b>How it gets misused.</b> (1) "Intrinsic good, extrinsic bad": every game has points, levels, loot; the issue is what they tell the player. (2) "Autonomy means more choices": ten meaningless choices are worth less than two with real trade-offs. (3) Using SDT as a label stuck on after a feature is built, instead of a question asked before building it.</p>

<div class="case"><b>Teardown: Monster Hunter: World</b><p><b>What the player experiences:</b> choosing one of 14 weapon types, each like its own play style; hunting the same monster many times until every move can be read; firing an SOS flare so strangers join to help. <b>Mechanism:</b> Autonomy comes from choosing a weapon and how to prepare; Competence comes from each hunt being faster with fewer hits taken, clearly visible in hunt times; Relatedness comes from hunting together. <b>Why it works:</b> gear made from monster parts is an informational reward: it proves you beat that monster and helps you hunt a stronger one. The reward feeds Competence instead of replacing the joy of the hunt.</p></div>
<div class="case"><b>Teardown: Animal Crossing: New Horizons</b><p><b>What the player experiences:</b> decorating the island freely, chatting with villagers, visiting friends' islands; alongside that, Nook Miles points for many small activities. <b>Mechanism:</b> the extrinsic layer (Nook Miles) is spread across a great many different activities, so it suggests things to try rather than forcing one action to be repeated. The intrinsic layer (arranging, creating, relationships with villagers) is the centre. <b>Why it works:</b> the game rarely punishes absence heavily, so "guilt" motivation is much weaker than with login streaks that wipe out completely. Players come back because they want to, not out of fear.</p></div>

<h3>How to apply it when designing</h3>
<ol>
<li><b>Write why players would do this if every reward were removed.</b> If you can't, the problem is the activity, not the reward.</li>
<li><b>Score each feature</b> on Competence, Autonomy and Relatedness, 0–2 each.</li>
<li><b>Read the reward</b>: does it say "you got good" or "do this to get paid"?</li>
<li><b>Check the guilt level</b>: does the player lose anything by taking a few days off?</li>
<li><b>Fix low-scoring features</b> by turning the reward into information, adding choices with trade-offs, or adding a social reason. If it can't be fixed, cut it.</li>
</ol>

<h3>Worked example: the Action RPG "Mist Sword" (an invented game)</h3>
<table><tr><th>Feature</th><th>Competence</th><th>Autonomy</th><th>Relatedness</th><th>Total</th></tr>
<tr><td>Daily quest "defeat 50 wolves, get 200 gold"</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>Weapon trial: beat an elite using only parries, unlock a technique</td><td>2</td><td>1</td><td>0</td><td>3</td></tr>
<tr><td>Three self-combined sword stances</td><td>1</td><td>2</td><td>0</td><td>3</td></tr>
<tr><td>Co-op hunts with the guild</td><td>1</td><td>1</td><td>2</td><td>4</td></tr></table>
<p><b>Fixing the daily quest:</b> turn it into "Village requests": each day three requests to pick one from, each tied to a villager and a kind of challenge (fast kill, no hits taken, use an unusual stance). The reward is a clue to a new technique, not gold. Skipping it costs nothing. Rescored: Competence 1, Autonomy 2, Relatedness 1, total 4.</p>

<h3>Common mistakes</h3>
<ul>
<li>Attaching currency to the core activity that is already fun.</li>
<li>Using all-or-nothing login streaks as the main retention tool.</li>
<li>Adding choices where every choice leads to the same result.</li>
<li>Thinking Relatedness only exists in multiplayer games; a well-written companion can feed it too.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>Every feature has a reason to exist without its reward.</li>
<li>The three needs have been scored for every major feature.</li>
<li>The main rewards carry information about competence.</li>
<li>Taking a few days off isn't heavily punished.</li>
<li>The game has 1–2 main motivations written clearly in the design document.</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<p><b>Ask questions that reveal needs.</b> After a playtest, a senior asks open questions: "When did you feel yourself getting better?", "Was there a moment you felt forced to do something?", "Is there a part you'd want to tell someone about?". The three questions match the three needs, without using the jargon.</p>
<p><b>See where players quit.</b> If most sessions end right after the daily reward is claimed, that's a sign players come for the reward, not the game. The senior brings this figure into reviews as a warning, not an achievement.</p>
<p><b>The question before approving a reward feature:</b> "If we switched this reward off tomorrow, would players still do the activity?". A "no" doesn't mean cut it immediately; it means you must know what you're buying retention with.</p>
</div>`);

  GD_EN.deepen("ps4", `
<h3>Going deeper into the research: wanting is not liking</h3>
<p><b>Wanting and liking are two different systems.</b> Berridge &amp; Robinson (1998) showed in rats that depleting dopamine made animals stop actively seeking a reward, yet they still showed signs of liking sweetness when it was placed in their mouths. They called dopamine's role <i>incentive salience</i>: it makes reward cues attractive. The consequence for games: a system can make players <b>want</b> to keep pressing without making them <b>like</b> it more.</p>
<p><b>Speeding up near the goal.</b> Kivetz, Urminsky &amp; Zheng (2006) found that customers with a coffee loyalty card bought more often as they got close to the reward. Nunes &amp; Drèze (2006) handed out car-wash cards: one needing 8 stamps, or one needing 10 stamps with 2 already given. The number of visits left was the same, but the head-start group completed noticeably more often (about 34% versus 19%). Progress bars and "you already have 2/10" use both effects.</p>
<p><b>Intermittent rewards make behaviour hard to switch off.</b> Behaviour rewarded irregularly lasts longer after the reward stops for good than behaviour rewarded every time. That's why players keep farming a monster after a patch has removed the item they were hunting.</p>
<p><b>How long a habit takes.</b> Lally and colleagues (2010) followed people practising a new daily habit: the time until the behaviour became automatic had a median of about 66 days, with a very wide range from 18 to 254 days. "21 days to form a habit" has no basis.</p>
<p><b>Limits.</b> Reward schedules were measured on hungry animals in experiment boxes. Players have many overlapping sources of reward, their own goals, and know they're playing a game. Calling every game with rewards a "Skinner box" oversimplifies.</p>
<p><b>How it gets misused.</b> (1) The "dopamine hit" as a dose of pleasure: dopamine is tied to drive and learning. (2) "Variable rewards are always better": without a fixed part, unlucky players lose direction. (3) "More rewards means more fun": players quickly get used to a new reward level.</p>

<div class="case"><b>Teardown: Vampire Survivors and the chest</b><p><b>What the player experiences:</b> defeat a big enemy, a chest drops; opening it plays an animation lasting a few seconds with gold coins spraying out and music building, before revealing 1, 3 or 5 upgrades. <b>Mechanism:</b> the number of items is variable; the wait is stretched and "amplified" with sound and light. Exactly what the prediction-error research says: the excitement lives in the wait. <b>Why it works:</b> the reward truly changes the play style (weapon upgrades, evolutions), so the wait means something and isn't just flashing lights. The game is a one-off purchase that doesn't sell chests, so the mechanism never touches real money.</p></div>
<div class="case"><b>Teardown: Genshin Impact and pity on character wishes</b><p><b>What the player experiences:</b> the chance of a 5-star character per wish is very low, but under the game's published rules a 5-star is guaranteed within at most 90 wishes; the community has observed the rate rising sharply from around wish 74. <b>Mechanism:</b> a variable ratio combined with a fixed end point; the wish counter creates the near-goal effect. <b>Why it works, and why it's controversial:</b> pity caps the bad-luck streak, so players feel there's "an end". But the same near-goal effect pushes someone at wish 70 to spend more money so as not to "waste" the wishes already made. One mechanism, two faces.</p></div>

<h3>How to apply it when designing</h3>
<ol>
<li><b>Draw a reward timeline</b>: in the first 30 minutes, which rewards arrive at which minute.</li>
<li><b>Separate the layers</b>: a fixed layer (sure goals), a variable layer (surprises), a pity layer (a cap on bad luck).</li>
<li><b>Compute the distribution, not just the average</b>: what percentage of players will be unluckier than acceptable.</li>
<li><b>Design the waiting moment</b> to match rarity, and make rewards change the way you play.</li>
<li><b>Ethics check</b>: is the variable layer tied to real money, are there fake countdowns, are the odds published.</li>
</ol>

<h3>Worked example: legendary drop rate (an invented game)</h3>
<p>An Action RPG where each elite enemy has a 1% chance to drop a legendary weapon. On average it takes 100 kills. But the median is only about 69 kills, and the chance of still having nothing after 200 kills is 0.99<sup>200</sup> ≈ <b>13.4%</b>: roughly one player in every 7–8 is that unlucky.</p>
<table><tr><th>Option</th><th>Who benefits</th><th>Risk</th></tr>
<tr><td>Keep 1%</td><td>Pure surprise</td><td>13.4% of players empty-handed after 200 kills</td></tr>
<tr><td>Hard pity at kill 150</td><td>Nobody goes past 150 kills</td><td>0.99<sup>149</sup> ≈ 22.4% of players will reach this cap</td></tr>
<tr><td>Hard pity at 150 + a "legendary shards" bar showing the count</td><td>Adds the near-goal effect; unlucky players still see progress</td><td>Must check it doesn't become mandatory grinding</td></tr></table>
<p>Choose option 3, because the game is a one-off purchase with no real money in this loop.</p>

<h3>Common mistakes</h3>
<ul>
<li>Looking only at the average rate and ignoring the bad-luck tail.</li>
<li>The same waiting time for every rarity, so players get bored of waiting.</li>
<li>Rewards that are only small stats and don't change how you play.</li>
<li>Putting a goal very early in the game and then no goals after it.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>There's a reward timeline for the first 30 minutes and for a typical session.</li>
<li>Every variable layer has its bad-luck tail computed and a pity rule.</li>
<li>The waiting moment grows with rarity.</li>
<li>No variable layer is tied directly to real money without published odds.</li>
<li>The question has been answered: would players still enjoy it knowing exactly how it works?</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<p><b>Simulate before arguing.</b> A senior doesn't argue about whether "1% is a lot or a little". They simulate ten thousand players in a spreadsheet, see how many kills the unluckiest 10% need, and put the question to the team: how long are we willing to make those people wait.</p>
<p><b>Measure time to the first meaningful reward.</b> In playtests they note the minute the player gets the first item that changes their play style, and compare it with the minute the player starts to look bored.</p>
<p><b>A separate ethics review.</b> For every system with randomness and money, they require the document to state clearly: where the odds are published, what level the pity is at, whether there's a spending limit. Writing it down makes the worrying parts hard to skim past.</p>
</div>`);

  GD_EN.deepen("ps5", `
<h3>Going deeper into the research: how flow, peaks and endings are measured</h3>
<p><b>How flow is measured.</b> Csikszentmihalyi used the experience sampling method: participants carried pagers, and whenever one beeped at a random moment they wrote down what they were doing, how challenge and skill felt, and their mood. That's where the "high challenge, high skill means flow" map comes from. Later research groups (such as Massimini and Carli) divided the map into 4 or 8 zones: anxiety, boredom, relaxation, apathy… The key point: it's <b>perceived</b> challenge and skill, not actual numbers.</p>
<p><b>Peaks and endings.</b> In the cold-water experiment by Kahneman and colleagues (1993), participants held a hand in cold water for 60 seconds; in another trial, the same 60 seconds plus 30 more seconds while the water warmed slightly. When asked which to repeat, most chose the <b>longer</b> one, because it ended more pleasantly. Duration was almost ignored when remembering.</p>
<p><b>Waiting is often stronger than the event.</b> For horror games this is very practical: the stretch when players <i>know</i> something is coming but not when usually creates tension for longer than the scare itself. A scare gives a short peak; anticipation stretches intensity without tiring the player through constant combat. Overuse scares and players learn the rhythm and start predicting it, just as the response shifts to the warning cue in the Rewards lesson.</p>
<p><b>Limits.</b> Later studies found the peak-end rule is strong for short, continuous experiences; for long, multi-part experiences (a 40-hour game), the overall trend (getting better or worse) and memorable moments in the middle also matter. Flow is mostly measured by self-report, so it's hard to separate from "simply enjoying it".</p>
<p><b>How it gets misused.</b> (1) Drawing the inverted-U Yerkes–Dodson curve as a law: the original 1908 experiment was done on mice with electric shocks, very narrow. (2) "Flow means you need automatic difficulty": flow can also come from players choosing their own challenge. (3) "Peak-end means only the ending matters": a bland middle still makes players quit before reaching the end.</p>

<div class="case"><b>Teardown: Resident Evil 2 (2019) and Mr. X</b><p><b>What the player experiences:</b> partway through, a giant in a trench coat starts following you around the police station; his heavy footsteps echo through the walls before you see him. Save rooms are places he won't enter. <b>Mechanism:</b> the footsteps keep the player at a high, sustained tension without constant fighting; save rooms are guaranteed rest. <b>Why it works:</b> the tension-rest rhythm is handed to players themselves: they choose when to leave the safe room. Tension doesn't fade into numbness, because there's always a place to breathe before stepping out again by choice.</p></div>
<div class="case"><b>Teardown: Shadow of the Colossus</b><p><b>What the player experiences:</b> riding a horse across wide, empty lands with almost no music and no enemies, sometimes for minutes at a time; then meeting a colossus, the music swells, a breathless climbing fight. <b>Mechanism:</b> very long, quiet rests create contrast for the peaks. The game has only 16 main fights, each a peak. <b>Why it works:</b> the rest isn't "dead time" but where loneliness and a moral question are built; when the fight starts, the intensity feels much higher than if the game were full of small enemies in between.</p></div>

<h3>How to apply it when designing</h3>
<ol>
<li><b>Write the target emotion</b> for the level and for each section.</li>
<li><b>Draw the planned intensity line</b> (1–10) by minute before building the level.</li>
<li><b>Cap the time at high intensity</b>: usually no more than about a third of the level at 7 or above.</li>
<li><b>Place the peak and ending on purpose</b>: the peak not too early; the ending a pleasant or revealing moment, not a walk back.</li>
<li><b>Design rests with content</b>: rewards, story, views.</li>
<li><b>Compare the planned line with the real one</b> from playtests.</li>
</ol>

<h3>Worked example: the "Dry Well" dungeon (an invented game)</h3>
<p>An Action RPG with a 20-minute level. First version: non-stop fighting, 14 minutes at 7 or above (70%), boss at minute 11, then a 5-minute walk back to the gate. Revised version:</p>
<table><tr><th>Minute</th><th>Section</th><th>Intensity</th></tr>
<tr><td>0–3</td><td>Entering the dungeon, exploring, torchlight</td><td>3</td></tr>
<tr><td>3–6</td><td>First enemy group</td><td>6</td></tr>
<tr><td>6–8</td><td>Mural room, the boss revealed (rest)</td><td>2</td></tr>
<tr><td>8–11</td><td>Trap corridor and elite enemy</td><td>7</td></tr>
<tr><td>11–13</td><td>Opening a shortcut, save point (rest)</td><td>3</td></tr>
<tr><td>13–17</td><td>Two-phase boss</td><td>9 (peak)</td></tr>
<tr><td>17–20</td><td>An ancient lift goes straight to the surface, revealing the reward and the view</td><td>6 (ending)</td></tr></table>
<p>Time at 7 or above: 3 + 4 = 7 minutes out of 20, or 35%. The 5-minute walk back is replaced by a lift, so the session ends right after the peak with a pleasant moment.</p>

<h3>Common mistakes</h3>
<ul>
<li>The peak sits in the middle of the level, and the rest is flat to the end.</li>
<li>A long walk or clean-up after the boss.</li>
<li>Empty rests with nothing to see or do.</li>
<li>Tense music all the way through, so there's nothing left to "raise" at the peak.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>There's a planned intensity line by minute.</li>
<li>Time at high intensity is computed and capped.</li>
<li>Each level has a clear peak and a pleasant ending.</li>
<li>Rests have content.</li>
<li>The planned line has been compared with the real one from playtests.</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<p><b>The retelling test.</b> A day after a playtest, the senior messages testers: "Tell me the three moments you remember most". What gets told are the real peaks; if they don't match the peaks the team planned, the level needs work, even if completion numbers look good.</p>
<p><b>Overlay the two lines.</b> An observer notes, by minute: deaths, pauses, what the player says, whether they lean back or lean in. This becomes the real intensity line, placed beside the planned line in the review.</p>
<p><b>Ask about the ending separately.</b> In level reviews they always ask one question: "What are the last ten seconds before the player can switch the game off?". This catches a lot of forgotten endings.</p>
</div>`);

  GD_EN.deepen("ps6", `
<h3>Going deeper into the research: how the brain weighs odds and mistakes</h3>
<p><b>Probabilities get distorted.</b> The 1992 version of prospect theory (Tversky &amp; Kahneman) describes people <b>overweighting small probabilities</b> and <b>underweighting large but uncertain ones</b>. So a 1% rare drop "feels" more likely than it is, while 90% to hit "feels" certain, and a miss gets seen as cheating.</p>
<p><b>Everything compared with a reference point.</b> Gains and losses are judged against what the player expects, not against zero. A player used to getting 3 items per chest will feel a 2-item chest as "losing one".</p>
<p><b>Debates worth knowing.</b> Gal &amp; Rucker (2018) argued loss aversion has been overstated and doesn't always appear. Plott &amp; Zeiler (2005) found the endowment effect varies a lot with how the experiment is run. Gilovich, Vallone &amp; Tversky (1985) concluded the basketball "hot hand" is an illusion; Miller &amp; Sanjurjo (2018) reanalysed and found signs of a real hot hand. The lesson: use these effects as tendencies, not constants.</p>
<p><b>Fairness lies in how players explain the outcome.</b> Weiner's attribution theory looks at three dimensions: whether the cause is inside or outside oneself, stable or changeable, controllable or not. Losing for a cause that is <i>controllable and changeable</i> ("I dodged late") makes people want to try again. Losing for a cause that is <i>outside and uncontrollable</i> ("the game is rigged") makes people quit.</p>
<p><b>How it gets misused.</b> (1) "Losses hurt 2.25 times more than gains" used as a constant to calculate rewards; it's an average estimate from gambling experiments, not a game parameter. (2) Turning the list of biases into a list of sales tricks. (3) Thinking "true" randomness is the fairest: players don't feel it that way.</p>

<div class="case"><b>Teardown: Dota 2 and "pseudo" randomness</b><p><b>What the player experiences:</b> an ability with a 25% critical chance procs fairly evenly, rarely going empty for too long or critting many times in a row. <b>Mechanism:</b> many effects use a pseudo-random distribution: the first chance is lower than the displayed number, each miss adds to it, and a hit resets it to the low value. The long-run average is still 25%. <b>Why it works:</b> long bad streaks and long lucky streaks are both cut. In a multiplayer competitive game, an opponent's long lucky streak feels just as unfair as your own bad streak. Players mainly remember the feeling of "consistency".</p></div>
<div class="case"><b>Teardown: Tetris and the "seven-piece bag"</b><p><b>What the player experiences:</b> in modern Tetris games that follow the shared standard, you rarely wait too long for the long bar. <b>Mechanism:</b> the seven piece types go into a "bag", get shuffled, are all drawn out, and only then is a new bag made. Every seven pieces always contain all seven types. <b>Why it works:</b> losing is now almost always due to the player stacking badly, not the machine "withholding the long bar". The outcome is attributed to a controllable cause, so players want to play again instead of getting angry.</p></div>

<h3>How to apply it when designing</h3>
<ol>
<li><b>List every place with randomness or loss</b>: hits, crits, drops, death penalties.</li>
<li><b>Compute bad streaks</b>: the chance of N empty results in a row at a length players will notice.</li>
<li><b>Choose a way to control randomness</b>: increase after each miss, a shuffled bag, or pity.</li>
<li><b>Check attribution</b>: when the player loses, does the screen show a cause they can control?</li>
<li><b>Frame the loss</b>: what is lost, can it be recovered, is it warned about in advance.</li>
<li><b>The line</b>: hidden help for the player is fine; controlling randomness to sell things is not.</li>
</ol>

<h3>Worked example: a 25% crit (an invented game)</h3>
<p>An Action RPG sword with a 25% critical chance. Testers complain "I hit forever and nothing procs". Computing 8 hits in a row without a crit:</p>
<table><tr><th>Method</th><th>No crit in 8 hits in a row</th><th>Longest possible miss streak</th></tr>
<tr><td>Independent 25% randomness</td><td>0.75<sup>8</sup> ≈ 10%</td><td>Unlimited</td></tr>
<tr><td>Increasing: the n-th hit after the last crit has an n × 8.47% chance</td><td>≈ 1.4%</td><td>12 hits (the 12th is guaranteed)</td></tr></table>
<p>Both have a long-run average of 25%. A boss fight has about 80 hits, so with independent randomness almost every fight contains at least one noticeably long bad streak. Choose the increasing method, keep the displayed 25%, and write it down clearly in the design document.</p>

<h3>Common mistakes</h3>
<ul>
<li>Computing the average without computing streaks.</li>
<li>A defeat screen that only says "Defeat", so players blame the game.</li>
<li>Permanent loss penalties with no warning.</li>
<li>Hidden assistance in player-versus-player modes giving one side a secret advantage.</li>
</ul>

<h3>Checklist</h3>
<ul>
<li>Every random element has its bad streaks and lucky streaks computed.</li>
<li>The method for controlling randomness has been chosen and documented.</li>
<li>Every defeat shows a cause the player can fix.</li>
<li>Losses are warned about and have a way back, unless intended otherwise and stated clearly.</li>
<li>No hidden assistance is tied to real-money spending.</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<p><b>Write down what players say when they lose.</b> A senior sorts each remark: "my fault" or "the game's fault". A high share of "the game's fault" in one section signals it's unreadable or its randomness is too harsh, even if the difficulty data looks fine.</p>
<p><b>Review the deaths.</b> They ask the programmers for a tool that replays the few seconds before death. In reviews, the whole team watches together and asks: did the player have enough information to avoid it? If not, it's a design bug, not a player error.</p>
<p><b>Write hidden assistance into the document.</b> Every quiet adjustment to randomness is written down: where it applies, why, in which mode. If it isn't written, after a few patches nobody remembers it, and it can end up used in the wrong place.</p>
</div>`);
})();
