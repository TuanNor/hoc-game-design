// English content: analysis and teardown as a core skill (part A):
// - Deeper section for l06 "Analysing games like a designer": the teardown method used throughout the app.
// - Core lesson m1 (stage 2): Required teardown 1, one mechanic in Hollow Knight.
window.GD_EN = window.GD_EN || {};
(function () {
  const E = window.GD_EN;

  // ───────────────────────── Deeper l06 ─────────────────────────
  if (E.deepen && !E._teardownCoreA) {
    E._teardownCoreA = true;
    E.deepen("l06", `
<h3>The teardown method used throughout the app</h3>
<p>This section is the <b>shared framework</b> for every “Required teardown” lesson in the path and for the Game teardown course. Learn it once and you can use it for any genre: from a sword swing in an action game to the shop in a mobile game.</p>

<h3>Five levels of analysis</h3>
<p>A game is many loops nested inside each other. A good teardown always says which level it stands on, because the same sentence “this game is gripping” has very different causes at each level.</p>
<table><tr><th>Level</th><th>Time scale</th><th>Main question</th><th>Examples of what to examine</th></tr>
<tr><td>1. Moment-to-moment</td><td>Under 1 second to a few seconds</td><td>How does pressing the button feel? Is the situation easy to read?</td><td>Attack delay, impact sound, invincibility window on a dodge</td></tr>
<tr><td>2. Loop</td><td>A few seconds to a few minutes</td><td>Which chain of actions does the player repeat? What does each loop give?</td><td>Fight – loot – upgrade; one puzzle attempt</td></tr>
<tr><td>3. System</td><td>One play session</td><td>Through which resources do the mechanics connect? Which choices have trade-offs?</td><td>Currency economy, skill tree, equipment loadout</td></tr>
<tr><td>4. Meta</td><td>Many sessions, the whole game</td><td>Why do players come back? What does long-term progression look like?</td><td>New areas opening, replay after the ending, rising difficulty</td></tr>
<tr><td>5. Business</td><td>The product's lifetime</td><td>Who is the game sold to, how does it make money, and how does that change the design?</td><td>One-off purchase or free-to-play, expansions, in-game shop</td></tr></table>
<p>The rule: <b>each teardown picks one main level</b> and only touches the others when needed to explain. “The sword swing of game X” sits at levels 1–2; “why game X holds players for 200 hours” sits at levels 3–4.</p>

<h3>The cycle: observe → hypothesise → verify by replaying</h3>
<ol>
<li><b>Observe:</b> write down what happened, concretely, with a timestamp. “Minute 12: died for the 3rd time in the same place, this time I backed off instead of charging in.”</li>
<li><b>Hypothesise:</b> guess which rule caused that behaviour. “Maybe because healing takes time, I have to make space first.”</li>
<li><b>Verify by replaying:</b> replay exactly that stretch and <b>deliberately do something different</b>. Try healing right next to the enemy: does it get interrupted? How many times out of five tries?</li>
<li><b>Provisional conclusion:</b> the hypothesis holds, is rejected, or needs revising. Write down all three cases, because a rejected hypothesis is knowledge too.</li>
</ol>
<p>Step 3 is what separates a designer from someone writing impressions. The impression writer stops at the hypothesis; the designer turns the game into a laboratory.</p>

<h3>Separating what you felt from why</h3>
<p>Feelings are <b>data</b>, not conclusions. Write them in two separate columns:</p>
<ul>
<li><b>The “I felt” column:</b> “This boss fight is tense but not frustrating.” No explanation needed, just honesty and a timestamp.</li>
<li><b>The “why (hypothesis)” column:</b> “Every time I lose I know exactly what I did wrong; the boss's attacks have half a second of warning.” Each line must point to a rule or a visible detail.</li>
</ul>
<p>Remember the biases lesson: people are very good at inventing plausible reasons for their own feelings. So the second column is always marked as a hypothesis until a replay verifies it.</p>

<h3>Using MDA backwards</h3>
<p>Designers making a game go from mechanics to emotions. The person doing a teardown goes <b>the other way</b>, because the first thing you touch when playing is the emotion:</p>
<ol>
<li><b>Aesthetics (A):</b> name it precisely. Not “fun” but “the thrill of taking a risk”, “the satisfaction of clearing a crowd”, “fear because I don't know where it is”.</li>
<li><b>Dynamics (D):</b> what did I do over and over while feeling that? Back off, wait, charge in, change equipment?</li>
<li><b>Mechanics (M):</b> which rule, which number makes that behaviour sensible? Find the smallest rule whose removal would make the behaviour disappear.</li>
</ol>
<p>The test question: “If I remove rule M, does behaviour D still happen?” If it does, you haven't found the real cause yet.</p>

<h3>Teardown note template</h3>
<pre>GAME / VERSION / PLATFORM:
MAIN LEVEL OF ANALYSIS: (moment / loop / system / meta / business)
SINGLE QUESTION: Why ... ?

LOG (timestamp | what happened | I felt | why - hypothesis)
00:00 |                |              |

MDA BACKWARDS
  Main emotion:
  Repeated behaviour:
  Rule / number causing it:

VERIFICATION (hypothesis | how to test on replay | result x/5)

THESIS (one sentence, containing "because"):
EVIDENCE (3 points, each pointing to the log or a rule):
COST (what the game loses through this choice):
COUNTERFACTUAL (change rule X and how does behaviour Y change):
LESSON FOR MY GAME (when it applies):
WHAT THE DEVELOPERS SAID / WHAT I INFER (keep separate, cite sources):</pre>

<h3>Time-boxing</h3>
<p>A teardown has no natural stopping point, so set the limit in advance. A reference budget for one mechanic, about 3 hours in total:</p>
<ul>
<li>45 minutes of natural play, filling only the feelings column;</li>
<li>60 minutes of deliberate replay, running experiments;</li>
<li>45 minutes writing the thesis, evidence and counterfactual;</li>
<li>30 minutes cutting down and self-checking against the checklist.</li>
</ul>
<p>If time runs out and you still have no thesis, <b>narrow the question</b>; don't extend the time. A question that's too broad is the number one reason teardowns never get finished.</p>

<h3>Presenting a teardown</h3>
<table><tr><th>Format</th><th>When to use it</th><th>Structure</th></tr>
<tr><td>One page</td><td>Sending to a lead, adding to a job application portfolio</td><td>Question → thesis → 3 pieces of evidence → small diagram → cost → counterfactual → lesson</td></tr>
<tr><td>Slides (5–7)</td><td>Team meetings, internal sharing sessions</td><td>One idea per slide; slide 1 is the thesis, the last slide is a proposal for the team's game</td></tr>
<tr><td>Video (3–5 minutes)</td><td>Online portfolio, personal channel</td><td>Gameplay footage illustrating each piece of evidence; state the thesis in the first 20 seconds</td></tr></table>
<p>Every format opens with the thesis, not with an introduction to the game. Your audience is colleagues who already know the game; they need your idea.</p>

<h3>Common mistakes</h3>
<ul>
<li><b>Describing instead of explaining:</b> “The game has a charm system with 40 charms” is description. “Limited slots force players to change charms for each fight, so the system creates repeated decisions” is explanation.</li>
<li><b>Praising:</b> “genius design”, “incredibly subtle” carry no information. Replace them with: what it does, for whom, at what cost.</li>
<li><b>Copying conclusions from reviews or videos:</b> if your conclusion matches a famous video word for word and you have no log of your own as evidence, that's a summary, not a teardown. Read others <b>after</b> writing your own version, then compare.</li>
<li><b>Forgetting the cost:</b> every design choice loses something. A piece with only strengths isn't finished.</li>
<li><b>Mixing levels:</b> talking about control feel and then jumping to monetisation in the same paragraph.</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Checklist before sending a teardown</h3>
<ul>
<li>One question, one main level, game version stated</li>
<li>A timestamped log, with the feelings column and the hypothesis column kept separate</li>
<li>At least one hypothesis verified by replaying, with an x/5 result</li>
<li>A one-sentence thesis containing “because”; three pieces of evidence pointing to rules or the log</li>
<li>A cost and a counterfactual</li>
<li>What the developers said (with sources) clearly separated from what you infer</li>
<li>The lesson to take home has conditions for when it applies, not “we should do the same”</li>
</ul>
<p><b>A professional habit:</b> keep one shared “teardown notebook” for every game you play, one page per entry using the template above. After a year, it's the reference library you open whenever the team asks “has any game already solved this problem?”.</p>
</div>`,
    { q: "When using MDA backwards, in which order should you analyse?", o: ["Mechanics → dynamics → aesthetics", "Aesthetics → dynamics → mechanics", "Dynamics → mechanics → aesthetics", "Mechanics → aesthetics → dynamics"], e: "The analyst touches the emotion first, so go backwards: name the emotion, find the repeated behaviour, then find the smallest rule causing that behaviour." });
  }

  // ───────────────────────── Lesson m1 ─────────────────────────
  E.lessons = E.lessons || {};
  Object.assign(E.lessons, {
    m1: {
      time: "60 min",
      title: "Required teardown 1: one mechanic — the nail strike and Soul healing in Hollow Knight",
      summary: "Apply the method from the Analysing games lesson to exactly one mechanic: the nail strike and healing with Soul in Hollow Knight. The lesson dissects the risk–reward loop it creates, how it teaches players to fight aggressively, how charms change it, and its cost. At the end you tear down a mechanic from a game of your choice.",
      goals: [
        "Use the five levels, MDA backwards and the observe – hypothesise – verify cycle on a real mechanic",
        "Explain why healing with a resource earned by landing hits teaches players to fight aggressively",
        "Identify the cost and write a counterfactual that predicts behaviour",
        "Tear down a mechanic from another game using the note template, with at least one experiment on replay"
      ],
      body: `
<h3>Why start with one mechanic</h3>
<p>Beginners usually want to analyse “the whole game”, and the result is a long list. The first required teardown does the opposite: <b>one mechanic, one question, the moment-to-moment and loop levels</b>. We use exactly the method from the <a href="#/bai/l06">Analysing games like a designer</a> lesson: the five levels, MDA backwards, the observe → hypothesise → verify cycle, and the note template.</p>
<p><b>The lesson's question:</b> Why, in Hollow Knight, do players who are low on health often charge in to attack instead of backing off?</p>

<h3>The game and the mechanic</h3>
<p><b>Hollow Knight</b> (Team Cherry, 2017) is a 2D action exploration game (metroidvania): a small knight descends into the ruined insect kingdom of Hallownest. Health is counted in <b>masks</b>: you start with 5 and collect shards to raise it gradually. Touching an enemy or being hit costs a mask.</p>
<p>The mechanic we're dissecting has two pieces stuck together:</p>
<ul>
<li><b>The nail strike</b> (the sword): short range, slashing sideways, upwards, and, while in the air, downwards. Landing a hit pushes the character back a little. A downward strike that hits an enemy, spikes or certain objects makes the character <b>bounce up</b> (players call it a “pogo”).</li>
<li><b>Soul</b>: landing nail hits on enemies gradually fills the Soul vessel. Hold the <b>Focus</b> button to trade Soul for one mask. While focusing, the character must be on the ground, stand still, and it takes a moment; being hit midway interrupts it. Soul is also the “ammo” for spells such as the Vengeful Spirit fireball.</li>
</ul>
<p>According to figures compiled by players on the community wiki: each nail hit gives 11 Soul, each Focus costs 33 Soul, and the main vessel holds 99. That means <b>about 3 hits buy 1 mask</b> and a full vessel gives 3 heals. The exact numbers matter less than the ratio: healing is “paid for” with attacks.</p>

<h3>Five levels: where this mechanic sits</h3>
<table><tr><th>Level</th><th>Role of the nail strike and Soul</th></tr>
<tr><td>Moment-to-moment</td><td>Short swing range, recoil, the bounce on a downward strike; the moment of standing still while focusing</td></tr>
<tr><td>Loop</td><td>Land hits → build Soul → find an opening → heal or cast a spell → attack again</td></tr>
<tr><td>System</td><td>Charms modify each link of the loop; nail upgrades at the smith raise damage; extra Soul vessels raise capacity</td></tr>
<tr><td>Meta</td><td>Dying leaves a “Shade” and loses all your Geo money until you go back and beat the Shade; meanwhile your Soul capacity is also reduced</td></tr>
<tr><td>Business</td><td>A one-off purchase with no in-game shop: no reason to make healing cost real money. At this level the mechanic is almost “clean”</td></tr></table>
<p>This lesson stands at levels 1–2 and only touches level 3 when discussing charms.</p>

<h3>MDA backwards: from emotion back to rules</h3>
<ol>
<li><b>Emotion:</b> controlled tension, “a risk worth taking”. Beating a boss with one mask left feels like you earned every drop of health yourself.</li>
<li><b>Repeated behaviour:</b> when low on health, players don't retreat and wait to heal; they <b>actively land a few more hits</b> to get Soul, then wait for the moment the boss uses a long attack or knocks them away to Focus.</li>
<li><b>Rules causing it:</b> (a) Soul only comes from landing hits; (b) Focus requires standing still and can be interrupted; (c) the vessel has a cap, and once full, extra hits give nothing.</li>
</ol>
<p><b>The test question:</b> remove rule (a) and let Soul refill over time; does the “charge in when low” behaviour remain? Almost certainly not: players would run in circles waiting for it to fill. So (a) is the main cause.</p>

<h3>The risk–reward loop</h3>
<p>This mechanic turns <b>healing into an investment</b>. To get health, you have to put health on the line:</p>
<ul>
<li><b>The short swing range</b> forces you to stand close to enemies, exactly where you're most likely to be touched and lose a mask.</li>
<li><b>Every hit</b> both deals damage and builds Soul: one action serves two goals, so attacking is always an attractive choice.</li>
<li><b>Standing still to Focus</b> is a dangerous window. Healing isn't a safe button but a decision about reading the fight: what is the boss doing, how far away am I.</li>
<li><b>Interruption</b> punishes greed: healing right in an enemy's face usually fails.</li>
</ul>
<p>The result is a clear rhythm: <b>close in – build – break away – heal – close in</b>. A good player isn't someone who dodges everything, but someone who knows how to create an opening to heal.</p>

<h3>How the mechanic teaches aggressive play</h3>
<p>Hollow Knight has almost no text panels explaining this. It teaches through rules:</p>
<ul>
<li><b>Instant reward:</b> a hit makes the Soul vessel light up immediately. Instant feedback links action to result (the <a href="#/bai/ps4">Rewards</a> lesson).</li>
<li><b>Punishing passivity:</b> stand far away dodging forever and the vessel doesn't fill, health doesn't return. Players conclude on their own: “I have to attack to survive”.</li>
<li><b>The vessel cap prevents hoarding:</b> once it's full, extra hits are wasted. Players learn to spend Soul steadily rather than holding on to it to be safe.</li>
<li><b>The downward bounce</b> uses one move for both platforming and combat: enemies and spikes are both hazards and springboards. Players get used to actively moving towards danger, even when they don't need to fight.</li>
</ul>

<h3>How charms change the mechanic</h3>
<p>The charm system (dissected in the “Work like a pro” section of the <a href="#/bai/l06">Analysing games</a> lesson) lets players <b>adjust each link</b> of the loop above; each charm costs slots and slots are limited:</p>
<table><tr><th>Link</th><th>Charm (examples)</th><th>What it changes</th></tr>
<tr><td>Building Soul</td><td>Soul Catcher, Soul Eater</td><td>Each hit gives more Soul: less risk needed per heal</td></tr>
<tr><td>Healing speed</td><td>Quick Focus</td><td>The standing-still window gets shorter: you can heal in fights dense with attacks</td></tr>
<tr><td>Amount healed</td><td>Deep Focus</td><td>One heal restores 2 masks but is slower: a bigger bet</td></tr>
<tr><td>Standing still</td><td>Shape of Unn</td><td>You can move while focusing (as a slug): removes the standing-still rule entirely, in exchange for moving very slowly</td></tr>
<tr><td>Interruption</td><td>Baldur Shell</td><td>A shell blocks hits while focusing, breaking after a few</td></tr>
<tr><td>Soul source</td><td>Grubsong</td><td>Taking damage also gives Soul: a source besides the nail</td></tr>
<tr><td>Swing range</td><td>Longnail, Mark of Pride</td><td>Longer reach: less risk when closing in</td></tr></table>
<p>The lesson worth learning: charms don't add new mechanics, they <b>turn the dials</b> of the existing one. Players choose how much risk they want, so the same boss fight can be played in many ways (the <a href="#/bai/ps3">Motivation</a> lesson: Autonomy).</p>

<h3>Costs and trade-offs</h3>
<ul>
<li><b>Soul is shared between healing and spells.</b> Every fireball is a heal not used. It's a good trade-off for skilled players, but beginners often spend their Soul on spells and have nothing left to heal.</li>
<li><b>Cautious players are punished twice:</b> dodge a lot and you get no Soul; no Soul means no healing, so you must dodge even more. Players not used to close combat easily fall into this spiral and quit at the early bosses.</li>
<li><b>Bosses with continuous attacks neutralise the mechanic:</b> with no openings, Focus is almost useless; the fight becomes a pure dodging test, and healing only matters with a fast-heal charm.</li>
<li><b>Dying reduces Soul capacity:</b> an extra penalty right when the player is weak, though there's a clear goal (go back and beat the Shade) to recover it.</li>
</ul>

<div class="deep">
<h3>The psychology behind it</h3>
<ul>
<li><b>Losses loom larger than gains</b> (Kahneman and Tversky, prospect theory, 1979): losing a mask hurts more than gaining one. So every successful Focus brings very strong relief, and every interruption leaves a lesson that's hard to forget.</li>
<li><b>Competence</b> (self-determination theory, Ryan, Rigby and Przybylski, 2006): regained health is a direct result of skill, so players clearly see themselves improving.</li>
<li><b>Hard fun</b> (fiero, Nicole Lazzaro): beating a boss on the last mask, earned through your own hits, gives a stronger emotional peak than winning with a ready-made health flask.</li>
<li><b>Flow:</b> the close in – break away – heal rhythm keeps players at a challenge just above their skill; fast-heal charms are a way to lower the difficulty yourself when it's too intense (the <a href="#/bai/ps5">Emotion and flow</a> lesson).</li>
</ul>

<h3>Comparing to see the choice clearly</h3>
<table><tr><th>Healing method</th><th>Example game</th><th>Behaviour it creates</th></tr>
<tr><td>A fixed number of heals, refilled at rest points</td><td>Dark Souls (Estus Flask)</td><td>Saving, planning a whole stretch ahead; attacking doesn't give extra health</td></tr>
<tr><td>Strike back right after being hit to regain health</td><td>Bloodborne (regaining health by counterattacking)</td><td>Charging in right after being hit instead of retreating</td></tr>
<tr><td>Finishing enemies with executions drops health</td><td>Doom (2016)</td><td>When low, push forward instead of taking cover</td></tr>
<tr><td>Heal with a resource earned from hits, standing still to heal</td><td>Hollow Knight</td><td>Attack to build up, then break away to create an opening to heal</td></tr></table>
<p>The last three games all want players to be aggressive, but Hollow Knight adds a “break away” beat the other two don't have. That's the distinctive feature to write into the thesis.</p>
</div>

<h3>Worked example: a counterfactual with numbers</h3>
<p>Suppose a 3-minute boss fight where the player lands 45 hits and loses 7 masks, with 5 maximum health. We compare three healing rules (illustrative numbers set by the lesson, not measured from the game):</p>
<table><tr><th>Rule</th><th>Health that can be healed</th><th>Total usable health</th><th>Result</th></tr>
<tr><td>A. Like Hollow Knight: 3 hits = 1 mask, heal standing still</td><td>45 ÷ 3 = 15 heals (if there are enough openings)</td><td>5 + heals achieved</td><td>Needs at least 3 heals to survive (7 − 5 + 1 = 3). With only 2 openings created, you lose</td></tr>
<tr><td>B. Fixed flask with 3 charges, no attacking needed</td><td>3</td><td>5 + 3 = 8</td><td>Survive on 1 mask whether you attack a lot or a little</td></tr>
<tr><td>C. Soul refills by itself, 1 mask every 30 seconds</td><td>180 ÷ 30 = 6</td><td>5 + 6 = 11</td><td>Survive with 4 masks to spare; running in circles waiting is the best strategy</td></tr></table>
<p><b>Reading the result:</b> under rule A, what decides life or death is <b>the number of openings the player creates</b>, not the number of hits (45 hits are more than enough for 15 heals). Under rule B, the skill of creating openings doesn't matter. Under rule C, the optimal strategy is to dodge and wait: aggressive behaviour disappears. This counterfactual confirms the thesis: <b>Soul coming from hits creates the drive to close in; standing still to Focus creates the break-away beat.</b></p>

<h3>Verifying by replaying</h3>
<p>Three experiments you can run yourself on the first boss (False Knight) or any early boss, 5 times each:</p>
<ol>
<li>Focus right next to the boss: how many times out of 5 are you interrupted?</li>
<li>Focus right after the boss uses a long attack: how many times out of 5 does it succeed?</li>
<li>Only dodge, no attacking for 60 seconds: does the Soul vessel rise? (prediction: no)</li>
</ol>
<p>Record results as x/5. If experiment 2 succeeds clearly more often than experiment 1, the hypothesis “standing still to Focus creates the break-away beat” holds.</p>

<h3>Common mistakes when tearing down this mechanic</h3>
<ul>
<li><b>Stopping at description:</b> “Hitting enemies gives Soul, Soul is used to heal” is the rule, not an explanation. You must say what it makes players <b>do</b> and <b>why</b>.</li>
<li><b>Only praising:</b> ignoring the cautious player's spiral and the bosses with no openings.</li>
<li><b>Mixing up numbers:</b> taking figures from memory or from a video. State the source (community wiki) and the version.</li>
<li><b>A lesson that says “do it like Hollow Knight”:</b> the lesson must be a principle with conditions, for example “heal with a resource earned from attacking when you want players to close in, and only when enemies have readable openings”.</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>A sample one-pager</h3>
<p><b>Question:</b> Why do players low on health charge in to attack?<br>
<b>Thesis:</b> Because health can only be healed with Soul earned from landing nail hits, while healing requires standing still and can be interrupted, Hollow Knight creates a “close in – build – break away – heal” rhythm.<br>
<b>Evidence:</b> (1) the 60-second dodge experiment: the Soul vessel doesn't rise; (2) Focus next to the boss interrupted 4/5, Focus after a long attack succeeded 4/5; (3) the Quick Focus and Shape of Unn charms are popular precisely because they loosen the standing-still rule.<br>
<b>Cost:</b> cautious players fall into a Soul-starved spiral; bosses with continuous attacks make healing almost useless.<br>
<b>Counterfactual:</b> let Soul refill by itself and closing-in behaviour disappears (rule C in the table).<br>
<b>Lesson to take home:</b> to make players aggressive, let the healing resource come from attacking; to create rhythm, give healing a risk window; and always design enemies with readable openings.</p>
<p><i>The x/5 figures above are examples of how to record results; you must fill in your own real results.</i></p>
<h3>Your turn: tear down a mechanic from a game of your choice</h3>
<ol>
<li><b>Pick one mechanic</b> you can state in one sentence: a dodge, a bounce, a parry, a flashlight running out of battery, a door locked with a key…</li>
<li><b>Write a “why” question</b> about a behaviour you notice yourself repeating.</li>
<li><b>Play naturally for 45 minutes,</b> filling the feelings column with timestamps.</li>
<li><b>Do MDA backwards</b> and find the smallest rule causing the behaviour.</li>
<li><b>Run at least 2 experiments,</b> 5 times each, recording x/5.</li>
<li><b>Write a one-pager</b> using the frame above, with a counterfactual table.</li>
</ol>
<h3>Checklist</h3>
<ul><li>One mechanic, one question, levels 1–2</li><li>Numbers have a source and a version</li><li>MDA backwards includes the test “remove the rule: does the behaviour remain?”</li><li>At least 2 experiments with x/5 results</li><li>A cost and a counterfactual with numbers</li><li>The lesson is a principle with conditions</li></ul>
</div>`,
      takeaways: [
        "A good teardown starts narrow: one mechanic, one question, one main level",
        "Healing with a resource earned from landing hits turns health into an investment and teaches players to close in",
        "Healing that requires standing still and can be interrupted creates a break-away beat, so enemies must have readable openings",
        "Charms don't add mechanics; they turn the dials of each link, letting players choose their level of risk",
        "A thesis only holds with replay experiments and a counterfactual"
      ],
      exercise: "Pick a mechanic in a game you're playing. Fill in the full note template from the Analysing games lesson: a 45-minute log, MDA backwards, 2 experiments of 5 tries each, then write a one-pager with a thesis, cost, counterfactual and lesson to take home.",
      quiz: [
        { q: "In Hollow Knight, which rule is the main reason players low on health still charge in to attack?", o: ["Soul only comes from landing nail hits", "The character starts with only 5 masks", "Dying leaves a Shade and loses all money", "Each area's map must be bought from a seller"], e: "The MDA-backwards test: let Soul refill over time and closing-in behaviour disappears. So Soul coming from nail hits is the main cause." },
        { q: "What behaviour does the rule that Focus requires standing still and can be interrupted create?", o: ["Players heal every single time right after being hit", "Players break away, wait for an opening, then heal", "Players only use Soul to cast spells at the boss itself", "Players skip every small enemy they meet along the way"], e: "Healing becomes a risk window, so players learn to read the boss to create openings." },
        { q: "A fight: 45 hits landed, 7 masks lost, 5 maximum health, 3 hits buy 1 mask. At least how many heals are needed to survive?", o: ["2 heals", "15 heals", "3 heals", "7 heals"], e: "Losing 7 with only 5 means you need 7 − 5 + 1 = 3 more masks to survive on 1. The surplus Soul covers 15 heals; the real limit is the number of openings." },
        { q: "Why do the Shape of Unn or Quick Focus charms change the experience so much?", o: ["Because they greatly increase the nail's damage", "Because they open extra new areas on the map", "Because they increase the Geo you pick up each fight", "Because they loosen the standing-still rule"], e: "Charms turn the dials of the existing mechanic. Loosening the standing-still rule lowers the risk of each heal, so it changes the whole rhythm of the fight." },
        { q: "Which lesson to take home is written the way a professional would?", o: ["Make the healing system exactly like Hollow Knight in every action game", "Heal from attacks when you want players to close in, if enemies have openings", "Hollow Knight has a genius healing system that every game should copy", "Every action game should drop flasks and switch to healing by hitting enemies"], e: "A good lesson is a principle with conditions for when it applies, not copying or praise." }
      ]
    }
  });

  // ───────────────────────── Practice ─────────────────────────
  E.practice = E.practice || {};
  E.practice.m1 = {
    ex: { title: "A short sample teardown: the dash in the hypothetical game “Ember Lamp”", html: `
<p><b>Mechanic:</b> a short dash with 0.3 seconds of invincibility, 1-second cooldown; dashing through an enemy attack resets the cooldown to 0.</p>
<p><b>Question:</b> Why do players dash <i>into</i> attacks instead of dashing away?</p>
<table><tr><th>Experiment</th><th>Result</th></tr>
<tr><td>Dash away as the enemy swings</td><td>Avoided 5/5, but had to wait 1 second before dashing again</td></tr>
<tr><td>Dash through the attack at the right moment</td><td>Succeeded 3/5, could dash again immediately all 3 times</td></tr></table>
<p><b>Thesis:</b> because dashing through an attack clears the cooldown, the game rewards rushing into danger at the right moment.<br><b>Cost:</b> beginners fail 2/5 times, so the game feels harder to them.<br><b>Counterfactual:</b> remove the cooldown reset and dashing away is always better; the risky behaviour disappears.</p>` },
    steps: [
      "Pick a mechanic you can state in one sentence and write a “why” question about a behaviour",
      "Play naturally for 45 minutes, keeping a timestamped log with separate feelings and hypothesis columns",
      "Do MDA backwards: emotion → repeated behaviour → smallest rule causing it",
      "Run at least 2 experiments on replay, 5 times each, recording x/5",
      "Write a one-pager: thesis, 3 pieces of evidence, cost, counterfactual with numbers, lesson to take home"
    ],
    fields: [
      ["Game, version, mechanic and “why” question", "", 3],
      ["Short log (timestamp · what happened · I felt · hypothesis)", "", 6],
      ["MDA backwards and experiments (how tested · result x/5)", "", 5],
      ["One-pager: thesis, evidence, cost, counterfactual, lesson", "", 7]
    ],
    check: [
      "Only one mechanic, one question, at the moment-to-moment or loop level",
      "The feelings column and the hypothesis column are kept separate",
      "Includes the test “remove this rule: does the behaviour remain?”",
      "At least 2 experiments with x/5 results",
      "Has a cost, a counterfactual, and the lesson is a principle with conditions"
    ]
  };

  // ───────────────────────── Guided exercise ─────────────────────────
  E.guided = E.guided || {};
  E.guided.m1 = {
    ctx: "You're tearing down a hypothetical 2D action game. The character has 5 health points. Each nail hit on an enemy gives 10 energy; 30 energy buys 1 health point, but healing requires standing still for 1 second and being hit interrupts it. The energy vessel holds at most 90. Energy is also used to cast spells, 30 per cast.",
    qs: [
      { q: "Which sentence is an observation, not yet an explanation?", o: ["Healing while standing still creates a break-away beat in fights", "Minute 8: I healed right next to the boss and got interrupted", "This game clearly wants players to fight aggressively and up close", "The standing-still rule for healing is really good design overall"], e: "An observation records what happened, with a timestamp. Explanation and judgement come later." },
      { q: "To find out whether nail hits are the only source of energy, which experiment fits best?", o: ["Only dodge for 60 seconds, then check the vessel", "Read lots of players' comments online about this question", "Keep playing straight through to the next boss", "Ask a friend who has already finished the game"], e: "Verify by replaying: deliberately do something different and measure. If the vessel doesn't rise, the hypothesis holds." },
      { q: "A player lands 12 hits with an empty vessel and spends nothing. At most how many health points can they then heal?", o: ["2 points", "4 points", "12 points", "3 points"], e: "12 × 10 = 120 but the vessel holds only 90, so 30 energy is wasted; 90 ÷ 30 = 3. Healing midway would have avoided the waste. The vessel cap punishes hoarding." },
      { q: "A player spends all their energy on spells and has nothing left to heal. What is this?", o: ["A programming bug to report to the team", "A random reward built into the game", "The cost of sharing one resource", "A negative feedback loop balancing the fight"], e: "Shared energy creates a trade-off between damage and survival; beginners often pay this price." },
      { q: "If the rule changes to “energy refills over time”, which behaviour is the most reasonable prediction?", o: ["Players close in on the boss much more often than before", "Players dodge and circle, waiting for it to fill", "Players' behaviour doesn't really change at all here", "Players cast far fewer spells than before"], e: "This is a counterfactual: remove energy from attacks and the drive to close in disappears." },
      { q: "Which lesson to take home is written as a principle with conditions?", o: ["Every action game should heal by landing hits on enemies, no matter what", "This mechanic is very clever, our team should copy it right away", "Doing exactly what this game does guarantees our game will succeed", "Heal by hitting when you want closing in, if enemies leave openings"], e: "A good principle says when to use it and what conditions it needs to work." }
    ]
  };

  // ───────────────────────── Further reading ─────────────────────────
  E.references = E.references || {};
  E.references.m1 = {
    play: ["Hollow Knight (False Knight and the first Hornet fight: try Focus next to the boss and after a long attack)", "Bloodborne (regaining health by counterattacking right after being hit)", "Doom 2016 (executing enemies to drop health)", "Dark Souls (the fixed-charge Estus Flask for comparison)"],
    read: ["MDA: A Formal Approach to Game Design and Game Research – Hunicke, LeBlanc, Zubek, 2004 (used backwards)", "Game Feel – Steve Swink, 2008 (the moment-to-moment level)", "Prospect Theory – Kahneman &amp; Tversky, 1979 (losses loom larger than gains)", "Why We Play Games – Nicole Lazzaro, 2004 (hard fun)"]
  };

  // ───────────────────────── Sources ─────────────────────────
  E.sourceCatalog = E.sourceCatalog || {};
  Object.assign(E.sourceCatalog, {
    hkWiki: { t: "Hollow Knight Wiki – Soul, Focus, Charms (community wiki)", by: "player community" }
  });
  E.sourceInfo = E.sourceInfo || {};
  E.sourceInfo.m1 = Object.assign(E.sourceInfo.m1 || {}, { note: "The Soul figures (11 per hit, 33 per heal, a 99 vessel) follow the community wiki and may differ between updates. The three-healing-rules table, the x/5 results and the game “Ember Lamp” are illustrative numbers and examples set by the lesson, recalculated. The thesis about design intent is the lesson's inference, not the developers' words." });
})();
