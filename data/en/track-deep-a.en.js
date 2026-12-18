// English: deep dives for track lessons — Systems, Combat, Economy (pairs with data/track-deep-a.js).
(function (D) {

  // ───── SYSTEMS ─────
  D("sy1", `
<h3>Deep dive: how a senior's spec differs from a junior's</h3>
<p>A junior writes a spec to <b>describe</b> a feature. A senior writes a spec to <b>answer in advance</b> every question that programmers, QA and whoever tunes the numbers later will ask. A common studio process:</p>
<ol>
<li><b>List events first, states second.</b> An event happens in an instant: getting hit, a timer running out, leaving an area. A condition is true over a span of time: standing in water. Mixing the two up is the number one source of bugs.</li>
<li><b>Build a state × event table.</b> 5 states × 6 events = 30 cells. A senior fills all 30; where nothing happens, they write “ignored” so nobody has to guess.</li>
<li><b>Split constants from parameters.</b> Only what designers will tune, or what has several variants, goes into a table. What never changes stays in code.</li>
<li><b>Lock data conventions:</b> IDs, units, default values, valid range (min – max), and who owns the table.</li>
<li><b>Write the processing order</b> for two events landing on the same frame (for example dying and being healed at once).</li>
<li><b>Read it back:</b> ask the programmer to retell the spec in their own words before writing code. Where they retell it wrong, the spec is vague.</li>
</ol>
<p><b>Trade-off:</b> putting everything in tables sounds flexible, but nobody dares to tune an 80-column table. A practical rule: a number goes into a table once it has had to be changed at least twice, or once it has three or more variants.</p>

<h3>Worked example: a damage-over-time system</h3>
<p>Effects like burn, poison and bleed deal damage in ticks. The general rule is written once: “every <code>tick_s</code> seconds deal <code>tick_dmg</code> damage, for <code>duration_s</code> seconds; the first tick happens one interval after the hit, not at the moment of the hit”. Number of ticks = duration ÷ interval.</p>
<table><tr><th>ID</th><th>Damage/tick</th><th>Tick (seconds)</th><th>Duration (seconds)</th><th>Stacking</th><th>Max</th><th>Total per hit</th><th>Max damage/second</th></tr>
<tr><td>fx_burn</td><td>5</td><td>0.5</td><td>4</td><td>refresh duration</td><td>1</td><td>8 ticks × 5 = 40</td><td>10</td></tr>
<tr><td>fx_poison</td><td>3</td><td>1.0</td><td>10</td><td>add a stack, each stack has its own timer</td><td>5</td><td>10 ticks × 3 = 30</td><td>5 × 3 = 15</td></tr>
<tr><td>fx_bleed</td><td>8</td><td>1.0</td><td>3</td><td>independent</td><td>3</td><td>3 ticks × 8 = 24</td><td>3 × 8 = 24</td></tr></table>
<p>The “Stacking” column is the one juniors most often leave blank. With burn set to “refresh duration”: hits at second 0 and second 3 make the fire last until second 7, the tick clock does not reset, so ticks land at 0.5, 1.0, … 7.0 = 14 ticks = 70 damage, not 2 × 40 = 80. The two readings differ by 10 damage per application, enough to skew balance noticeably.</p>
<p>Edge cases to write down: does the effect spread to anyone when the enemy dies mid-way; does a healing potion clear it; what if the enemy becomes fire-immune while burning; if the game is saved while poisoned, how many seconds remain after loading.</p>

<div class="case"><b>Reference: “Game Programming Patterns” (Robert Nystrom)</b><p>The “State” chapter opens with a character driven by several true/false flags (is jumping, is ducking…) and shows how those flags produce bugs such as jumping in mid-air. The fix is a state machine: only one state at a time, and each state decides how it reacts to each input. The chapter also covers hierarchical state machines (sub-states share their parent's reactions) and pushdown automata (remember the previous state to return to it). The “Type Object” chapter of the same book underpins data-driven thinking: monster types are described as data, so adding a new type needs no new code.</p></div>

<h3>Mistakes made at higher levels</h3>
<ul>
<li><b>Flag soup:</b> 4 true/false flags create 2<sup>4</sup> = 16 combinations, most of them meaningless but still reachable.</li>
<li><b>Tables without valid ranges:</b> someone enters a tick of 0 and the game divides by zero.</li>
<li><b>Mixed units:</b> seconds and frames, percentages (20) and multipliers (0.2) in the same table.</li>
<li><b>Changing IDs after save files exist:</b> old saves point to IDs that no longer exist. Treat IDs as permanent.</li>
<li><b>Specs not updated</b> after tuning during production, so the document says one thing and the game does another.</li>
</ul>
<h3>Checklist when reviewing someone else's spec</h3>
<ul><li>The state × event table is complete, no blank cells.</li><li>Every column has units, defaults and a valid range.</li><li>Stacking rules and processing order are defined.</li><li>At least 4 edge cases, including save/load.</li><li>A programmer can retell the spec without further questions.</li></ul>`,
    { q: "Burn deals 5 damage every 0.5 seconds for 4 seconds and stacks by refreshing its duration (the tick clock does not reset). An enemy is hit at second 0 and second 2.5. Total damage?", o: ["80 damage", "40 damage", "65 damage", "130 damage"], e: "The fire lasts until 2.5 + 4 = 6.5. Ticks at 0.5, 1.0, … 6.5 make 13 ticks × 5 = 65. The figure 80 is the independent-stacking reading, a common spec mistake." });

  D("sy2", `
<h3>Deep dive: how a senior designs progression</h3>
<p>A junior picks a neat formula and then sees how many hours it produces. A senior works the other way round: start from the game's <b>time budget</b>, split it into level bands, and only then work out XP. The steps:</p>
<ol>
<li><b>Agree the total length</b> with the producer and content team: how many hours of real content the game has.</li>
<li><b>Split level bands</b> by the desired rhythm: fast levels early to teach the systems, slower in the middle, each late level a milestone.</li>
<li><b>Estimate XP per hour for each band</b>, split by source: quests (finite), killing enemies (infinite), exploration. If side quests provide most of the XP, players who skip them will be under-levelled at the boss.</li>
<li><b>Work back to XP per level</b>, and only then find a formula that approximates that table.</li>
<li><b>Plot the player's power curve</b> next to the enemies' power curve. That is what players actually feel.</li>
<li><b>Add catch-up mechanics</b> for low-playtime players and a plan for after the level cap.</li>
</ol>

<h3>Worked example: working back from time</h3>
<table><tr><th>Level band</th><th>Level-ups</th><th>Target hours</th><th>XP/hour</th><th>Band XP total</th><th>Average XP/level</th><th>Minutes/level</th></tr>
<tr><td>1 → 10</td><td>9</td><td>1</td><td>1,200</td><td>1,200</td><td>≈ 133</td><td>≈ 6.7</td></tr>
<tr><td>10 → 20</td><td>10</td><td>4</td><td>2,400</td><td>9,600</td><td>960</td><td>24</td></tr>
<tr><td>20 → 30</td><td>10</td><td>10</td><td>4,000</td><td>40,000</td><td>4,000</td><td>60</td></tr></table>
<p>15 hours in total to level 30. Time per level grows from about 7 minutes to 60 minutes: that is the curve players feel, and the XP formula is just a compact way of writing this table.</p>
<p><b>Checking the power curve.</b> Suppose player damage grows 8% per level and enemy health grows 10% per level. After 10 levels, time to kill an enemy (TTK) is multiplied by 1.10<sup>10</sup> ÷ 1.08<sup>10</sup> ≈ 2.594 ÷ 2.159 ≈ 1.20. Fights get about 20% longer even though the player “levelled up”. Unless a rising difficulty is intended, gear has to cover that 20%, or enemy health has to grow more slowly.</p>

<div class="case"><b>Case study: rested XP in World of Warcraft</b><p>When players log off, their character builds up (faster if they log off in an inn or a city) a “rested” state; while rested, XP from kills is doubled until the stored amount is used up. As it has been publicly retold, the original idea was to reduce XP after playing too long, and testers felt punished; reframing it as a “bonus for resting” made the same numbers welcome. A double lesson: catch-up mechanics stop low-playtime players falling behind, and how a number is framed matters as much as the number.</p></div>
<p>A counter-example is Oblivion: enemies level with the player, so someone who puts points into non-combat skills can feel weaker relative to the world over time. Level scaling solves “wandering into an area that is too hard”, but it also removes the feeling of growing stronger.</p>

<h3>Mistakes made at higher levels</h3>
<ul>
<li><b>Looking at XP, not hours:</b> the XP table looks fine but one level takes 3 hours because that band's XP sources dry up.</li>
<li><b>Using an exponential curve for a 15–20 hour game:</b> the last levels become a wall nobody wants to climb.</li>
<li><b>Forgetting players who skip side content:</b> also model the “main story only” scenario.</li>
<li><b>Grinding low-level areas:</b> without reducing XP by level difference, players farm easy enemies instead of moving on.</li>
<li><b>Balancing only the XP curve</b> and forgetting the enemy power curve that goes with it.</li>
</ul>
<h3>Checklist when reviewing a progression table</h3>
<ul><li>Total hours and minutes per level for each band.</li><li>XP/hour split by source, with a “skip side quests” scenario.</li><li>Player and enemy power curves on the same chart.</li><li>A catch-up mechanic and a plan for after the level cap.</li></ul>`,
    { q: "The level 20 → 30 band has 10 level-ups, a target of 8 hours of play, and players earn about 3,000 XP/hour. What is the average XP needed per level?", o: ["2,400 XP", "24,000 XP", "300 XP", "3,750 XP"], e: "Band XP = 8 hours × 3,000 = 24,000; divided by 10 level-ups = 2,400 XP per level. 24,000 is the whole band, not yet divided." });

  D("sy3", `
<h3>Deep dive: how a senior builds interconnected systems</h3>
<p>Juniors tend to write rules per <b>pair of objects</b>: “a fire arrow hitting a wooden crate sets the crate on fire”. Seniors write rules per <b>property</b> (also called a tag): “fire touching anything tagged <i>flammable</i> sets it on fire”. Wooden crates, grass and rope bridges just need the tag. The process:</p>
<ol>
<li><b>Few elements, many properties.</b> Three to five acting elements (fire, water, electricity, wind) and a few material properties (flammable, conductive, buoyant).</li>
<li><b>Write rules on properties,</b> not on individual objects.</li>
<li><b>Check feedback loops:</b> any self-amplifying rule (fire spreading) needs something that brakes it (fuel running out, rain).</li>
<li><b>Make rules readable:</b> fire has visuals and sound, burnt grass changes colour. Emergent situations whose cause players can't see look like bugs.</li>
<li><b>Set technical limits</b> with programmers: how many burning tiles at once, which states must be saved.</li>
<li><b>Schedule deliberate “break the game” time</b>: every week, try to find ways to abuse the rules.</li>
</ol>

<h3>Worked example 1: counting rules</h3>
<p>A game has 20 object types and 4 elements. Writing rules per pair needs 20 × 4 = 80 rules, and each new object adds 4 more. Writing per property: 4 elements × 3 properties = 12 rules, plus 20 tagging rows. Object number 21 only needs tags, no new rules, and automatically interacts correctly with everything that already exists.</p>
<h3>Worked example 2: does the fire blow up?</h3>
<p>Borrow the idea of a “reproduction number” from epidemiology: on average, how many other tiles does one burning tile ignite? Above 1, the fire explodes; below 1, it dies out by itself. Suppose grass burns for 3 seconds and each second has probability <i>p</i> of spreading to each neighbouring tile (4 tiles). The chance a neighbour is ignited within 3 seconds is 1 − (1 − p)<sup>3</sup>. (This simple version ignores neighbours that are already burning, so it is an upper bound.)</p>
<table><tr><th>Situation</th><th>p per second</th><th>Burn (seconds)</th><th>Average tiles ignited</th><th>Result</th></tr>
<tr><td>Dry weather</td><td>0.4</td><td>3</td><td>4 × (1 − 0.6<sup>3</sup>) = 4 × 0.784 ≈ 3.14</td><td>Blows up</td></tr>
<tr><td>Rain, only p reduced</td><td>0.1</td><td>3</td><td>4 × (1 − 0.9<sup>3</sup>) = 4 × 0.271 ≈ 1.08</td><td>Still spreads slowly</td></tr>
<tr><td>Rain, burn time also reduced</td><td>0.1</td><td>1</td><td>4 × 0.1 = 0.4</td><td>Dies out</td></tr></table>
<p>If the design intent is “rain puts out fire”, lowering the spread chance alone is not enough: burn time must also drop, or p must go below roughly 0.09. This is the kind of argument a senior brings to a review: not “the fire feels a bit strong”, but which number crosses the threshold of 1.</p>

<div class="case"><b>Case study: The Legend of Zelda: Breath of the Wild</b><p>In the GDC 2017 talk “Change and Constant: Breaking Conventions with The Legend of Zelda: Breath of the Wild”, the developers described a “chemistry engine” alongside the physics system: elements like fire, water, electricity and wind act on materials through general rules. In the game, burning grass creates a hot updraft for the paraglider, metal weapons attract lightning in storms, and fire burns through ropes or grass to open a path. Because rules apply to every object with the same properties, players invent solutions that designers never scripted for each puzzle.</p></div>

<h3>Mistakes made at higher levels</h3>
<ul>
<li><b>Exceptions that break expectations:</b> “only the grass in level 3 doesn't burn” teaches players the rules can't be trusted.</li>
<li><b>Amplifying loops with no brake:</b> fire consumes the whole map, or money breeds money without limit.</li>
<li><b>Unreadable systems:</b> the rules are right but have no signals, so players can't learn them.</li>
<li><b>Forgetting to save system state</b> (which tiles are burning, where water is pooled).</li>
<li><b>Only testing the expected playstyle;</b> nobody tries to break the game before players do.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Rules are written on properties, not on individual objects.</li><li>Every amplifying loop has a brake and a calculated spread number.</li><li>Every rule has a visual and audio signal.</li><li>Technical limits and a list of states to save exist.</li></ul>`,
    { q: "Grass burns for 2 seconds; each second there is a 0.5 chance of spreading to each neighbouring tile, and there are 4 neighbours. Using the lesson's simple model, how many tiles does one burning tile ignite on average?", o: ["About 2 tiles", "About 4 tiles", "About 1.5 tiles", "About 3 tiles"], e: "Chance a neighbour is ignited = 1 − 0.5² = 0.75; times 4 tiles = 3. Well above 1, so the fire will blow up." });

  // ───── COMBAT ─────
  D("cb1", `
<h3>Deep dive: frame data in a senior's hands</h3>
<p>To a senior, the frame data table is a <b>contract</b> between three people: the designer sets the frame counts, the animator makes the poses land exactly on the active frames, and the programmer switches the hitbox on and off on those frames. What a senior does beyond a junior:</p>
<ol>
<li><b>Calculate frame advantage</b>: after an attack hits or is blocked, who can act first, and by how many frames.</li>
<li><b>Calculate “damage per committed frame”</b>: damage ÷ total frames of the move, to compare reward with risk.</li>
<li><b>Set the dodge window</b> (invincibility frames, i-frames) and work out how wide the valid timing is.</li>
<li><b>Lock hitstop</b> (both characters freeze for a few frames on hit) and the <b>input buffer</b> (pressing a few frames early still counts). Cancel windows are counted after hitstop ends.</li>
<li><b>Check at the real frame rate</b>: numbers are written for 60 frames per second; if the game runs at 30, each frame lasts 33 ms and a 3-frame window becomes only 1–2 real frames.</li>
</ol>

<h3>Worked example: reading the table like a reviewer</h3>
<table><tr><th>Move</th><th>S/A/R</th><th>Total frames</th><th>Seconds</th><th>Dmg</th><th>Dmg/frame</th><th>Blockstun</th><th>Advantage on block</th></tr>
<tr><td>Quick slash</td><td>6/3/12</td><td>21</td><td>0.35</td><td>10</td><td>≈ 0.48</td><td>14</td><td>14 − (2 + 12) = 0</td></tr>
<tr><td>Heavy slash</td><td>18/5/28</td><td>51</td><td>0.85</td><td>35</td><td>≈ 0.69</td><td>20</td><td>20 − (4 + 28) = −12</td></tr></table>
<p>The formula when an attack is blocked on its first active frame: <b>advantage = defender's blockstun − (remaining active frames + recovery)</b>. Remaining active frames are active − 1. When the heavy slash is blocked, the attacker is 12 frames behind, so any move with a startup of 12 frames or less (the quick slash is 6) can punish it. That is the price of 0.69 damage per frame compared with 0.48.</p>
<p><b>Dodge window.</b> A roll lasts 24 frames, invincible from frame 4 to frame 15 (12 frames). The enemy attack has 4 active frames. To dodge it fully, all 4 active frames must fall inside the 12 invincible frames, so there are 12 − 4 + 1 = 9 valid press timings, i.e. 9 ÷ 60 = 0.15 seconds. Raising invincibility to 14 frames makes the window 11 frames ≈ 0.18 seconds. A 2-frame change makes the game about 22% easier, enough for players to feel the difference.</p>

<div class="case"><b>Case study: Dark Souls and commitment</b><p>Dark Souls almost never lets you cancel an attack into a roll: once you swing, you take the whole recovery. So every attack press is a risky decision, and frame data is the character. The roll also changes with equipment weight: in the first game, carrying under 25% of your capacity gives a fast roll, under 50% a medium roll, and heavier a slow, short roll. A system number (weight) feeds straight into frame data (the roll's length and invincibility frames), creating a trade-off between heavy armour and good dodging. In fighting games such as Street Fighter, the community even publishes frame data tables so players can work out frame advantage exactly as above.</p></div>

<h3>Mistakes made at higher levels</h3>
<ul>
<li><b>Balancing damage, not time:</b> a heavy attack is stronger per frame yet also safe on block.</li>
<li><b>Hitbox out of sync with the visuals:</b> the animation swings on frame 10 but the hitbox turns on at frame 6, so players feel hit “before” the swing.</li>
<li><b>Forgetting hitstop when counting cancel windows</b>, so combos work in testing but break when hitstop is tuned.</li>
<li><b>An overly long input buffer</b> (above roughly 10 frames) makes the character do things the player already changed their mind about.</li>
<li><b>Designing at 60 frames per second but shipping at 30</b> without re-checking.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Every move has total frames, damage per frame, advantage on hit and on block.</li><li>Moves that are stronger per frame are not also safer on block.</li><li>Dodge windows are stated in frames and in milliseconds.</li><li>Animator and programmer have signed off on the same table.</li></ul>`,
    { q: "A move has startup/active/recovery = 10/4/20, the defender's blockstun is 16 frames, and it is blocked on its first active frame. What is the attacker's frame advantage?", o: ["−4 frames", "−7 frames", "+2 frames", "−10 frames"], e: "Advantage = 16 − ((4 − 1) + 20) = 16 − 23 = −7. The attacker is 7 frames behind, so any move with a startup of 7 frames or less can punish." });

  D("cb2", `
<h3>Deep dive: how a senior designs enemies and bosses</h3>
<p>A junior designs enemies one at a time. A senior designs the <b>whole roster</b> as a set of questions, and designs a boss from a <b>time budget</b>. The process:</p>
<ol>
<li><b>A roster × skill table:</b> rows are enemies, columns are the skills the game teaches (dodge, block, flank, keep distance). A column nobody asks about is a skill that never gets practised; two identical rows mean one enemy is redundant.</li>
<li><b>Design pairs:</b> two enemies together create a new question. A shield soldier in front, an archer behind: flank the shield soldier and the archer shoots you.</li>
<li><b>Manage aggression with “attack tokens”</b>: only N enemies may attack at a time. For example 6 enemies surround the player but there are only 2 tokens; after attacking, an enemy returns its token and waits 1.5 seconds. Players feel surrounded yet can still read each attack.</li>
<li><b>A telegraph table:</b> each attack has a wind-up time, the correct answer, and damage as a percentage of player health.</li>
<li><b>A boss fight budget:</b> pick a target length, work out the share of time the player can attack (uptime), and only then set boss health.</li>
<li><b>Watch playtest videos and classify every death:</b> died because the attack was unreadable (a design bug) or read it but answered wrong (as intended).</li>
</ol>

<h3>Worked example: boss health from time</h3>
<p>Goal: a good attempt lasts about 3 minutes. In every 10-second cycle the boss leaves 2 openings of 1.5 seconds each, so uptime = 3 ÷ 10 = 30%. While attacking, the player deals 60 damage/second, so effective damage = 60 × 0.3 = 18/second. Boss health = 18 × 180 = 3,240.</p>
<table><tr><th>Phase</th><th>Health share</th><th>Health</th><th>Uptime</th><th>Effective dmg/second</th><th>Time</th></tr>
<tr><td>1 (100% → 60%)</td><td>40%</td><td>1,296</td><td>30%</td><td>18</td><td>72 seconds</td></tr>
<tr><td>2 (60% → 25%)</td><td>35%</td><td>1,134</td><td>30%</td><td>18</td><td>63 seconds</td></tr>
<tr><td>3 (25% → 0)</td><td>25%</td><td>810</td><td>20%</td><td>12</td><td>67.5 seconds</td></tr></table>
<p>Total ≈ 202.5 seconds, about 22 seconds over target because phase 3 has shorter openings. That is a deliberate choice: the final phase is tenser and a little longer. To hit exactly 3 minutes, lower health rather than uptime.</p>
<table><tr><th>Attack</th><th>Wind-up</th><th>Answer</th><th>Damage (% of player health)</th></tr>
<tr><td>Horizontal slash</td><td>0.8 seconds</td><td>Roll</td><td>25%</td></tr>
<tr><td>Shield bash</td><td>0.6 seconds</td><td>Block</td><td>15%</td></tr>
<tr><td>Charge</td><td>1.0 seconds</td><td>Sidestep, hit the back</td><td>35%</td></tr></table>
<p>The table's rule: any attack dealing 30% of health or more must wind up for at least 0.8 seconds the first time it is met. The charge (35%) winds up for 1.0 seconds, so it passes.</p>

<div class="case"><b>Case study: Sekiro: Shadows Die Twice</b><p>Sekiro has “perilous” attacks signalled by a red kanji character above the enemy plus a distinct sound. The signal is the same, but the answer depends on the attack type: jump over a sweep, use the Mikiri Counter or dodge a thrust, run away from a grab. The shared signal says “pay attention”; the enemy's pose says “answer with what”. The posture system rewards well-timed deflections rather than just dealing damage, so bosses test exactly the skill the game has taught from the start.</p></div>

<h3>Mistakes made at higher levels</h3>
<ul>
<li><b>Making a boss harder by adding health</b> instead of adding questions: the fight gets longer, not better.</li>
<li><b>Hidden telegraphs:</b> spell effects, a camera tight behind the back, or off-screen enemies swallow the signal.</li>
<li><b>Overusing deliberately delayed attacks</b> until players no longer trust the rhythm.</li>
<li><b>Bosses that summon adds without attack tokens,</b> so players get hit from directions they can't see.</li>
<li><b>Setting boss health from maximum damage</b> instead of effective damage with uptime.</li>
</ul>
<h3>Checklist</h3>
<ul><li>The roster × skill table has no empty columns and no duplicate rows.</li><li>Every heavy attack meets the wind-up threshold.</li><li>Boss health is derived from target length and uptime.</li><li>There is a limit on how many enemies attack at once.</li></ul>`,
    { q: "A boss has 4,000 health. While attacking, the player deals 50 damage/second, but can only attack 25% of the fight. Roughly how long does the fight last?", o: ["80 seconds", "160 seconds", "320 seconds", "1,280 seconds"], e: "Effective damage = 50 × 0.25 = 12.5/second; 4,000 ÷ 12.5 = 320 seconds. 80 seconds forgets uptime; 1,280 divides by 0.25 twice." });

  D("cb3", `
<h3>Deep dive: a senior balances with a model</h3>
<p>A junior tweaks numbers one by one by feel. A senior builds a small <b>simulation sheet</b> and asks: how does this change move TTK, effective health and the best choice? What a senior always does:</p>
<ol>
<li><b>Write down the order of operations.</b> For example: base damage → flat bonuses → percentage multipliers → armour penetration → armour reduction → critical hits. Changing the order changes the result.</li>
<li><b>Think in effective health</b> (effective HP, EHP): the raw damage needed to bring a target down. With the armour formula Armour/(Armour + K): <b>EHP = Health × (Armour + K) ÷ K</b>.</li>
<li><b>Set a stat budget</b>: each item has points by level, each stat has an exchange rate. Any item over budget needs a reason.</li>
<li><b>Look for dominant choices:</b> if one weapon is better or equal in every cell of the weapon × enemy table, the others are useless.</li>
<li><b>Set caps</b> and rounding rules: maximum crit chance, round up or down.</li>
</ol>

<h3>Worked example 1: health or armour?</h3>
<p>A character has 1,000 health, 100 armour, K = 100. Armour reduces 100 ÷ 200 = 50%, so EHP = 1,000 × 200 ÷ 100 = 2,000.</p>
<table><tr><th>Option</th><th>Result</th><th>EHP</th><th>Gain</th></tr>
<tr><td>+100 health</td><td>1,100 health, 100 armour</td><td>1,100 × 2 = 2,200</td><td>+200</td></tr>
<tr><td>+50 armour</td><td>1,000 health, 150 armour</td><td>1,000 × 250 ÷ 100 = 2,500</td><td>+500</td></tr></table>
<p>From the formula: each armour point adds Health ÷ K = 10 EHP; each health point adds (Armour + K) ÷ K = 2 EHP. If the stat budget prices 1 armour = 5 health, then 5 health gives 10 EHP, exactly equal to 1 armour. The two options tie when Health = 5 × (Armour + K), here 1,000 = 5 × 200. A character with more health than that should buy armour; with less, buy health. A rule like this means both stats are worth buying at some point.</p>
<h3>Worked example 2: fixing the hammer with numbers</h3>
<p>In this lesson's practice, the hammer is slower than the sword against an enemy with 500 health and 100 armour (sword TTK ≈ 8.33 seconds, hammer ≈ 10.58 seconds), and the proposed fix is “30% armour penetration”. Check it: armour drops to 70, reduction 70 ÷ 170 ≈ 41.2%; hammer DPS after armour = 94.5 × 100 ÷ 170 ≈ 55.6; TTK = 500 ÷ 55.6 ≈ 9.0 seconds. Still slower than the sword. With 50% penetration: armour 50, reduction 33.3%, DPS = 94.5 × 2 ÷ 3 = 63, TTK ≈ 7.94 seconds, and now the hammer beats the sword against heavily armoured enemies. Against unarmoured enemies the sword still wins (500 ÷ 120 ≈ 4.17 seconds versus 500 ÷ 94.5 ≈ 5.29 seconds). Each weapon has its own ground, and the original proposal was corrected with numbers, not feel.</p>

<div class="case"><b>Case study: League of Legends' armour formula</b><p>League of Legends uses exactly this form of formula with K = 100: incoming damage is multiplied by 100 ÷ (100 + armour). As a result, effective health grows linearly with armour, each 100 armour being worth another full copy of base health, even though the percentage reduction shown looks like it shrinks. Players have therefore grown used to calculating “effective health” when choosing items, and the game itself has percentage and flat armour penetration stats applied in a fixed order. It is a good example of a simple, public formula that lets both designers and players reason clearly.</p></div>

<h3>Mistakes made at higher levels</h3>
<ul>
<li><b>Multiplicative buffs stacking:</b> 5 buffs of +20% multiplied together give 1.2<sup>5</sup> ≈ 2.49 times, added together only 2 times. Always state whether they add or multiply.</li>
<li><b>Balancing at one gear level:</b> balanced at level 10 but broken at level 40 once stats multiply.</li>
<li><b>Ignoring accuracy and uptime:</b> paper DPS ignores time spent dodging or missing.</li>
<li><b>No caps:</b> crit chance above 100% or damage reduction reaching 100%.</li>
<li><b>Changing several stats at once</b> so nobody knows which change worked.</li>
</ul>
<h3>Checklist</h3>
<ul><li>The order of operations is written down and agreed with programmers.</li><li>Comparisons use EHP and effective DPS, not raw numbers.</li><li>The weapon × enemy table has no dominant choice.</li><li>Caps and rounding rules exist.</li></ul>`,
    { q: "A character has 800 health, 60 armour, and reduction = Armour/(Armour + 100). What is their effective health (EHP)?", o: ["1,280 HP", "1,333.3 HP", "860 HP", "1,600 HP"], e: "EHP = 800 × (60 + 100) ÷ 100 = 1,280. 60 armour reduces 60/160 = 37.5%, so 800 ÷ 0.625 = 1,280. The 1,333.3 figure mistakes the reduction for 40%." });

  // ───── ECONOMY ─────
  D("ec1", `
<h3>Deep dive: a senior's economy model</h3>
<p>A junior builds one “average player” column and a final total. A senior builds a model with a <b>time axis</b>, <b>segments</b> and different <b>kinds of components</b>. The five basic components:</p>
<ul>
<li><b>Source</b>: creates resources out of nothing, e.g. enemies dropping gold.</li>
<li><b>Sink</b>: removes resources from the game, e.g. repair fees.</li>
<li><b>Converter</b>: turns one thing into another, e.g. 5 ore into 1 ingot.</li>
<li><b>Pool</b>: where resources accumulate, e.g. the inventory, possibly with a cap.</li>
<li><b>Trade</b>: moves resources between players, neither creating nor removing them.</li>
</ul>
<p>The senior process: (1) list every source and sink, marking each as “per hour”, “per day” or “one-off”; (2) model by day for each segment; (3) model important items too, not just currency; (4) for random parts, run many times and look at the unluckiest 10%; (5) after each test round, replace assumed numbers with measured ones.</p>

<h3>Worked example: three segments, one target item</h3>
<p>Assumptions: killing enemies gives 800 gold/hour; the daily quest gives a fixed 300 gold/day; mandatory sinks (repairs 150 + potions 200) = 350 gold per hour played. Target item: a 15,000 gold sword.</p>
<table><tr><th>Segment</th><th>Hours/day</th><th>Sources/day</th><th>Sinks/day</th><th>Net/day</th><th>Sink/source</th><th>Day the sword is affordable</th></tr>
<tr><td>Light</td><td>0.5</td><td>400 + 300 = 700</td><td>175</td><td>525</td><td>0.25</td><td>29 (525 × 29 = 15,225)</td></tr>
<tr><td>Medium</td><td>1.5</td><td>1,200 + 300 = 1,500</td><td>525</td><td>975</td><td>0.35</td><td>16 (975 × 16 = 15,600)</td></tr>
<tr><td>Heavy</td><td>4</td><td>3,200 + 300 = 3,500</td><td>1,400</td><td>2,100</td><td>0.40</td><td>8 (2,100 × 8 = 16,800)</td></tr></table>
<p>Three things a senior reads from this table. First, all three segments have a sink/source ratio below 0.7, so gold will pile up and attractive voluntary sinks are needed. Second, the daily quest is 300 ÷ 700 ≈ 43% of a light player's income but only 300 ÷ 3,500 ≈ 9% of a heavy player's: <b>fixed daily sources narrow the gap</b> between segments, while per-hour sources widen it. To keep low-playtime players from falling behind, raise the daily part, not the hourly part. Third, heavy players afford the sword on day 8, light players on day 29, about 3.6 times later. Whether that gap is acceptable is a design decision and must be written down.</p>

<div class="case"><b>Reference: “Game Mechanics: Advanced Game Design” (Ernest Adams and Joris Dormans)</b><p>The book introduces Machinations, a way to draw game economies as diagrams of pools, sources, drains, converters, gates and resource flows that can be run as simulations. It describes recurring patterns such as the “engine” (resources producing more resources) and “friction” (something draining resources as the player grows stronger), helping designers spot amplifying loops before they break the economy. You can draw the model as a diagram first and only then put the numbers into a spreadsheet.</p></div>

<h3>Mistakes made at higher levels</h3>
<ul>
<li><b>Treating voluntary sinks as mandatory:</b> the model assumes everyone buys outfits, in reality only a small share do, and gold piles up faster than forecast.</li>
<li><b>No pool caps:</b> players hoard thousands of potions, so a new potion sink has no effect for weeks.</li>
<li><b>Modelling only currency,</b> forgetting items: piled-up rare items also crash market prices.</li>
<li><b>Using averages for random parts,</b> so the unluckiest 10% who get stuck stay invisible.</li>
<li><b>Never updating the model</b> once real measurements exist, so it becomes a dead document.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Every source and sink is marked per hour, per day or one-off.</li><li>At least 3 segments and a daily time axis.</li><li>Sink/source ratio and the day each segment reaches the target item.</li><li>Voluntary sinks kept separate, with an assumed participation rate.</li></ul>`,
    { q: "A player plays 2 hours/day: enemies give 800 gold/hour, the daily quest gives 300 gold, mandatory sinks are 350 gold/hour. Which figure is closest to the daily sink/source ratio?", o: ["0.44", "0.23", "0.175", "0.37"], e: "Sources = 2 × 800 + 300 = 1,900; sinks = 2 × 350 = 700; 700 ÷ 1,900 ≈ 0.37. The 0.44 figure forgets the daily quest (700 ÷ 1,600)." });

  D("ec2", `
<h3>Deep dive: how a senior prices items and picks drop rates</h3>
<p>A junior sets drop rates by feel (“5% sounds reasonable”). A senior asks three questions: how many attempts the <b>average</b> player needs, how many the <b>unluckiest 10%</b> need, and how many minutes each attempt takes. The process:</p>
<ol>
<li><b>Build a price ladder</b> in hours of play for each stage, because income grows too.</li>
<li><b>Calculate probabilities</b>: with chance <i>p</i> per attempt, the average is 1/p attempts; the chance of still not having it after n attempts is (1 − p)<sup>n</sup>.</li>
<li><b>Set a guarantee</b> (pity) so the unluckiest players never exceed an acceptable time.</li>
<li><b>Calculate the expected value</b> of every chest and random reward, and feed it into the economy model.</li>
<li><b>Handle duplicates:</b> duplicate drops must convert into something useful, otherwise the feeling of luck turns into disappointment.</li>
</ol>

<h3>Worked example 1: a 5% drop rate</h3>
<table><tr><th>Question</th><th>Calculation</th><th>Result</th></tr>
<tr><td>How many attempts on average?</td><td>1 ÷ 0.05</td><td>20 attempts</td></tr>
<tr><td>After 20 attempts, how many still don't have it?</td><td>0.95<sup>20</sup></td><td>≈ 0.358, i.e. about 36%</td></tr>
<tr><td>How many attempts for the unluckiest 10%?</td><td>0.95<sup>n</sup> = 0.1 → n = ln 0.1 ÷ ln 0.95</td><td>≈ 45 attempts</td></tr>
<tr><td>With a guarantee on attempt 30: average?</td><td>(1 − 0.95<sup>30</sup>) ÷ 0.05 = (1 − 0.215) ÷ 0.05</td><td>≈ 15.7 attempts</td></tr></table>
<p>If each kill takes 2 minutes: 40 minutes on average, but the unluckiest 10% need about 90 minutes. A guarantee on attempt 30 means nobody waits more than 60 minutes, and the average drops to about 31 minutes. These are the numbers to bring to a review, not “5% sounds fine”.</p>
<h3>Worked example 2: a price ladder and a chest</h3>
<table><tr><th>Sword tier</th><th>Price</th><th>Income at that stage (gold/hour)</th><th>Hours of play</th></tr>
<tr><td>Iron</td><td>1,000</td><td>1,000</td><td>1</td></tr>
<tr><td>Steel</td><td>3,000</td><td>2,000</td><td>1.5</td></tr>
<tr><td>Fine silver</td><td>9,000</td><td>4,000</td><td>2.25</td></tr></table>
<p>Prices triple each tier while income doubles, so each tier takes 50% more time: enough to make the next item feel more valuable, not so much that it becomes a wall. Daily chest: 70% gives 100 gold, 25% gives 500 gold, 5% gives a rare item valued at 3,000 gold. Expected value = 70 + 125 + 150 = 345 gold per chest, and that figure goes into the source model.</p>

<div class="case"><b>Case study: guarantees and published rates in Genshin Impact</b><p>On the event character banner, the published rate for a 5-star item is 0.6% per pull, with a guaranteed 5-star within at most 90 pulls. At 0.6%, an unlucky player could go a very long way without a guarantee; the guarantee puts a concrete ceiling on the worst experience. Since 2017, rules in mainland China have required games to publish the odds of random rewards, and many app stores have similar requirements. For designers the lesson is: odds, the guarantee ceiling and how they are displayed are all design, and must be written down and able to stand up to being made public.</p></div>

<h3>Mistakes made at higher levels</h3>
<ul>
<li><b>Looking at the average, forgetting the unlucky tail:</b> 20 attempts on average sounds fine, but 10% of players need more than 45.</li>
<li><b>Assuming players understand probability:</b> many think “after many misses a hit is due”; without a guarantee that belief leads to disappointment.</li>
<li><b>Randomising essentials:</b> an item required to progress the story should not depend on luck.</li>
<li><b>Rewards inflating across updates,</b> each one added “for fun”, until every older reward is diluted.</li>
<li><b>Anchoring with a fake item</b> just to make another look cheap: players notice and lose trust.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Every drop rate has an average attempt count and one for the unluckiest 10%.</li><li>Items players actively hunt have a guarantee.</li><li>Every chest has an expected value fed into the economy model.</li><li>Duplicates convert into something useful.</li></ul>`,
    { q: "An item has a 10% drop chance per attempt, with no guarantee. After 10 attempts, roughly how many players still don't have it?", o: ["Near 0%, after 10 full tries", "About 35%, i.e. 0.9^10", "Exactly 10%, like each try", "About 65%, nearly two thirds"], e: "The chance of missing all 10 = 0.9¹⁰ ≈ 0.35. Thinking “10 × 10% = 100%” is wrong because attempts are independent; that is why guarantees exist." });

  D("ec3", `
<h3>Deep dive: running a live economy like a senior</h3>
<p>A live economy can't be tuned by feel because players react faster than patches. A senior prepares <b>before launch</b>:</p>
<ol>
<li><b>Tag every transaction:</b> every time gold is created or destroyed, log its source (quests, enemies, selling to NPCs…) or sink (repairs, market tax…). Without tags, when total money spikes nobody knows why.</li>
<li><b>A dashboard</b>: total money supply, sources and sinks by tag, a basket price index, median wealth, the share held by the top 1%.</li>
<li><b>Automatic alerts:</b> compare each metric with the previous 7-day average, e.g. alert when net money growth hits 3 times normal.</li>
<li><b>A written incident process:</b> who may switch features off, who talks to players, when to roll back.</li>
<li><b>A change process:</b> try on a test server, write patch notes explaining why, change one thing at a time and measure for 1–2 weeks.</li>
</ol>

<h3>Worked example 1: reading a gold duplication incident</h3>
<table><tr><th>Flow (million gold/day)</th><th>Normal day</th><th>Incident day</th><th>Difference</th></tr>
<tr><td>Source: quests</td><td>3.0</td><td>3.0</td><td>0</td></tr>
<tr><td>Source: enemy drops</td><td>2.5</td><td>2.6</td><td>+0.1</td></tr>
<tr><td>Source: selling to NPCs</td><td>2.0</td><td>9.5</td><td>+7.5</td></tr>
<tr><td><b>Total sources</b></td><td>7.5</td><td>15.1</td><td>+7.6</td></tr>
<tr><td><b>Total sinks</b> (repairs, market tax, crafting)</td><td>6.0</td><td>6.2</td><td>+0.2</td></tr>
<tr><td><b>Net growth</b></td><td>1.5</td><td>8.9</td><td>+7.4</td></tr></table>
<p>Net growth is about 6 times normal and the alert fires. Thanks to tags, the team sees at once that almost the whole difference comes from “selling to NPCs”. Filtering further by item sold reveals one item with a duplication bug. Order of response: in the first hour, disable selling that item (not the whole shop); within the day, trace the accounts that profited; then claw back the illegitimate gold without touching ordinary players who traded with them; finally, announce publicly what happened.</p>
<h3>Worked example 2: a basket price index</h3>
<table><tr><th>Item</th><th>Quantity</th><th>Week 1 price</th><th>Week 3 price</th><th>Value week 1 → week 3</th></tr>
<tr><td>Ore</td><td>10</td><td>20</td><td>26</td><td>200 → 260</td></tr>
<tr><td>Potion</td><td>4</td><td>50</td><td>55</td><td>200 → 220</td></tr>
<tr><td>Steel sword</td><td>1</td><td>600</td><td>720</td><td>600 → 720</td></tr>
<tr><td><b>Basket</b></td><td></td><td></td><td></td><td>1,000 → 1,200</td></tr></table>
<p>Price index = 1,200 ÷ 1,000 × 100 = 120, i.e. 20% inflation in two weeks. The basket is weighted by the quantities players actually buy, so an expensive item few people buy doesn't skew the index.</p>

<div class="case"><b>Case study: EVE Online and Diablo III</b><p>CCP, the maker of EVE Online, hired an economist (Eyjólfur Guðmundsson) in 2007 and for years published regular economic reports covering money supply, sources and sinks, and price indices. A game with a player-driven market was run much like a real economy. In contrast, Diablo III launched with an auction house, including a real-money one; Blizzard closed the auction house in 2014, because buying the best gear on the market undermined the core loop itself: fighting monsters to find loot. The lesson: healthy economic metrics are not enough, the economy must also serve the play loop.</p></div>

<h3>Mistakes made at higher levels</h3>
<ul>
<li><b>Watching only total money,</b> with no source and sink tags, so the cause can't be found.</li>
<li><b>Overreacting:</b> cutting sources by 50% in one patch, so ordinary players lose more than the exploiters.</li>
<li><b>Broad clawbacks:</b> deleting money from people who merely bought goods from exploiting accounts by chance.</li>
<li><b>Changing many things at once</b> so nobody knows which change worked.</li>
<li><b>Silence:</b> players guess at the cause and rumours spread faster than announcements.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Every transaction has a source or sink tag.</li><li>A basket price index, median wealth and top 1% share exist.</li><li>Alerts compare against the 7-day average.</li><li>The incident process names owners and includes a communication step.</li></ul>`,
    { q: "Basket: 5 ore at 20, 2 potions at 50, 1 sword at 300 (total 500, index 100). Later ore rises to 24, potions stay at 50, the sword rises to 360. New price index?", o: ["120 (up 20%)", "113.3 (up 13.3%)", "116 (up 16%)", "110 (up 10%)"], e: "New basket = 5 × 24 + 2 × 50 + 360 = 120 + 100 + 360 = 580; 580 ÷ 500 × 100 = 116. The 113.3 figure is the plain average of the three items' percentage rises, not weighted by the basket." });

})(GD_EN.trackDeep);
