// English content: the mechanics-writing workshop (w1–w8).
window.GD_EN = window.GD_EN || {};

const SPEC_FIELDS_EN = (hint) => [
  ["Mechanic statement: When the player [verb], [result], so that [purpose]", hint.statement || ""],
  ["Design emotion / purpose", hint.goal || ""],
  ["Detailed rules (numbered, each rule: condition → result)", hint.rules || "1. When … then …"],
  ["States and state transitions", hint.states || "State A → B: when …"],
  ["Parameter table (name · value · unit · notes)", hint.params || "jump_height · 3 · tiles · …"],
  ["Feedback: visuals, audio, rumble, UI", hint.feedback || ""],
  ["Edge cases", hint.edges || "If … then …"],
  ["Interactions with other mechanics", hint.links || ""]
];

GD_EN.workshop = {
  w1: {
    time: "30 min",
    title: "Writing a mechanic in one sentence",
    summary: "Before writing any spec page, be able to write the mechanic as one sentence: verb, result, purpose.",
    goals: ["Separate the player's verb from the system's result", "Write short, verifiable mechanic statements", "Recognise vague mechanic statements"],
    body: `
<h3>The mechanic statement formula</h3>
<div class="callout"><b>When the player</b> [specific verb], <b>then</b> [measurable result], <b>so that</b> [experience purpose].</div>
<p>Example: “When the player <b>holds the jump button</b>, the character <b>jumps up to 50% higher</b>, so that the player <b>controls</b> the jump height <b>precisely</b>.”</p>
<h3>Three parts, three questions</h3>
<ul><li><b>Verb</b>: what does the player press, hold, drag, choose? The verb must be something the player <i>does</i>, not something the character <i>is</i>.</li>
<li><b>Result</b>: what changes in the game, and is there a number?</li>
<li><b>Purpose</b>: which emotion or decision does this mechanic serve?</li></ul>
<h3>Vague versus clear</h3>
<table><tr><th>Vague</th><th>Clear</th></tr>
<tr><td>The character can run fast.</td><td>When the player holds Shift, speed rises from 5 to 8 m/second and costs 10 stamina/second, so that the player trades stamina for speed.</td></tr>
<tr><td>Enemies are smart.</td><td>When an enemy loses more than 50% health, it retreats to the nearest cover within 3 seconds, so that the player has to chase it or throw a grenade.</td></tr>
<tr><td>There's a crafting system.</td><td>When the player combines 2 materials at a crafting bench, it creates 1 item from an unlocked recipe, so that the player turns loot into tools.</td></tr></table>
<p>If you can't write this sentence, the mechanic isn't clear enough to keep writing.</p>`,
    takeaways: ["When [verb] then [result] so that [purpose]", "The verb is the player's action", "The result has a number or a verifiable condition"],
    exercise: "Write mechanic statements for 10 mechanics: jumping, reloading, fishing, lockpicking, cooking, stealth, switching weapons, building walls, taming animals, voting a player out.",
    quiz: [
      { q: "Which is a good mechanic statement?", o: ["The character is very strong", "When the player holds block, incoming damage drops by 70% and stamina drains, so that the player chooses between blocking and dodging", "The game has great combat", "Enemies are varied"], e: "It has a verb, a measurable result and a purpose." },
      { q: "What is “The character is brave” missing?", o: ["The player's verb and a measurable result", "A name", "A colour", "Nothing"], e: "It describes personality, not a mechanic." }
    ],
    practice: {
      ex: { title: "5 sample mechanic statements", html: `<ol><li><b>Reloading:</b> When the player presses R, the character refills the magazine after 1.8 seconds and can't shoot during that time, so that every reload is a risk to weigh.</li><li><b>Fishing:</b> When the player casts, a fish bites after 3–10 seconds; pressing within 0.6 seconds catches it, so that fishing is a gentle reflex challenge.</li><li><b>Stealth:</b> When the player stands still in tall grass, enemies can't detect them unless closer than 2 m, so that the player has a temporary safe spot.</li><li><b>Lockpicking:</b> When the player turns the pin to the vibrating position, the lock opens; 3 wrong turns break the pick, so that lockpicking takes patience and resources.</li><li><b>Voting:</b> When more than half the players choose the same person, that person is eliminated at the end of the round, so that players have to persuade each other.</li></ol>` },
      steps: ["Reread the formula and the vague / clear table", "Write mechanic statements for 10 mechanics", "Underline the verb, circle results with numbers", "Fix any sentence missing one of the three parts"],
      fields: [["Statements 1–5", "Jumping: When the player …"], ["Statements 6–10", ""], ["The hardest one to write and why", ""]],
      check: ["Each statement has a player verb", "At least 7/10 statements have a number or a verifiable condition", "Each statement has an experience purpose"]
    }
  },
  w2: {
    time: "50 min",
    title: "Writing the Jump mechanic for a platformer",
    summary: "Your first full spec: the rules, states, parameters, feedback and edge cases of a jump.",
    goals: ["Write a mechanic spec using the 8-part template", "Turn feelings into parameters", "List edge cases before programmers ask"],
    body: `
<h3>The 8-part mechanic spec template</h3>
<ol><li>Mechanic statement</li><li>Emotion / purpose</li><li>Detailed rules</li><li>States</li><li>Parameter table</li><li>Feedback</li><li>Edge cases</li><li>Interactions with other mechanics</li></ol>
<p>This template is used for every lesson in the workshop. This lesson is the first to fill in all 8 parts.</p>
<h3>Turning feelings into numbers</h3>
<p>“The jump should feel light” can't be built. Ask: how high, how long to rise, does it fall faster or slower than it rises, can you steer in the air? Falling faster than rising (higher gravity on the way down) is a common trick to stop a jump feeling “floaty”.</p>
<h3>How to write rules</h3>
<p>One rule per line, in <b>condition → result</b> form, numbered so others can cite them (“per rule 4…”). Use “must” for mandatory and “may” for optional.</p>
<h3>Edge cases of a jump</h3>
<p>Hitting the ceiling while rising? Jumping on a slope? Getting hit mid-jump? Mashing the jump button? Standing on a moving platform? Every unanswered question is a bug waiting to happen.</p>`,
    takeaways: ["Use the 8-part template for every mechanic", "Feelings must be translated into parameters", "Numbered rules in condition → result form"],
    exercise: "Write a full spec for the jump mechanic of a 2D platformer using the 8-part template, including variable height by hold time, coyote time and an input buffer.",
    quiz: [
      { q: "Why number the rules?", o: ["For looks", "So everyone can cite them precisely when discussing", "It's mandatory", "To make it longer"], e: "“Rule 4 is wrong in case X” is much clearer than “that jump bit”." },
      { q: "The trick to stop a jump feeling “floaty”?", o: ["Jump lower", "Higher gravity when falling than when rising", "Remove the animation", "Run faster"], e: "Falling fast makes the jump crisp." }
    ],
    practice: {
      ex: { title: "Sample spec: Jump (short version)", html: `
<p><b>Mechanic statement:</b> When the player presses Jump while standing on the ground, the character springs up; the longer the button is held, the higher the jump, so that the player controls the arc precisely.</p>
<p><b>Rules:</b></p><ol><li>When on the ground (or within coyote time) and Jump is pressed → launch with velocity <code>jump_velocity</code>.</li><li>When the button is released while rising → upward velocity is multiplied by <code>jump_cut</code> (cutting the jump short).</li><li>When falling → gravity is multiplied by <code>fall_gravity_mult</code>.</li><li>When Jump is pressed in the air and the character lands within <code>buffer_time</code> → jump again automatically on landing.</li><li>In the air, the player steers horizontally with <code>air_control</code> relative to the ground.</li></ol>
<table><tr><th>Parameter</th><th>Value</th><th>Unit</th></tr><tr><td>jump_height_max</td><td>3</td><td>tiles</td></tr><tr><td>time_to_apex</td><td>0.35</td><td>seconds</td></tr><tr><td>jump_cut</td><td>0.5</td><td>multiplier</td></tr><tr><td>fall_gravity_mult</td><td>1.6</td><td>multiplier</td></tr><tr><td>coyote_time</td><td>0.1</td><td>seconds</td></tr><tr><td>buffer_time</td><td>0.12</td><td>seconds</td></tr><tr><td>air_control</td><td>0.8</td><td>multiplier</td></tr></table>
<p><b>Edge cases:</b> hitting the ceiling → upward velocity = 0, start falling immediately. Hit in the air → lose control for 0.2 seconds, gravity unaffected. On a moving platform → add the platform's velocity at launch.</p>` },
      steps: ["Write the mechanic statement", "Write 5–8 numbered rules in condition → result form", "Build a table of at least 6 parameters with units", "Write the feedback (dust, sound, squash and stretch on landing)", "List at least 5 edge cases", "Press “Check my writing” and fix"],
      fields: SPEC_FIELDS_EN({ statement: "When the player presses Jump …", params: "jump_height_max · 3 · tiles\ncoyote_time · 0.1 · seconds", edges: "Hits the ceiling while rising → …\nHit while jumping → …" }),
      check: ["All 8 parts of the template", "Every parameter has a unit", "At least 5 edge cases", "No vague words like “fast”, “high”, “smooth” without a number"]
    }
  },
  w3: {
    time: "50 min",
    title: "Writing the Parry mechanic",
    summary: "A timing-based mechanic: the time window, the reward for success, the cost of failure.",
    goals: ["Write a mechanic in frames", "Balance risk and reward", "Describe feedback clearly enough for players to learn"],
    body: `
<h3>Timing mechanics need three numbers</h3>
<ul><li><b>Success window</b>: how many frames around the moment of impact count as a successful parry.</li>
<li><b>Reward</b>: what happens on success (the opponent staggers, a counterattack, stamina regained).</li>
<li><b>Penalty</b>: what happens on failure (a cooldown, taking a heavier hit).</li></ul>
<h3>Risk must match reward</h3>
<p>A wide window + a big reward = players only parry and abandon the other mechanics. A narrow window + a big penalty = nobody uses it. Write down why you chose each number.</p>
<h3>Write in frames</h3>
<p>Use 60 frames = 1 second. Example: “frames 1–8 after the press are the parry window; frames 9–30 are recovery, no actions possible”. Programmers and animators can both read it.</p>
<h3>Exceptions must be written down</h3>
<p>Which attacks can't be parried (grabs, red attacks)? Can projectiles be parried? What if several attacks land at once?</p>`,
    takeaways: ["Timing mechanics: window, reward, penalty", "Risk matches reward, with reasons written down", "Spell out which attacks are exceptions"],
    exercise: "Write a full spec for the parry mechanic of a melee action game: the window in frames, reward, penalty, exceptions and feedback.",
    quiz: [
      { q: "A wide parry window with a big reward leads to?", o: ["A balanced game", "Players only parrying and abandoning other mechanics", "Nobody parrying", "A harder game"], e: "One choice that's too good dominates." },
      { q: "Why write in frames?", o: ["To look professional", "Programmers and animators read exactly the same number", "It's mandatory", "It's shorter"], e: "A shared unit avoids misunderstandings." }
    ],
    practice: {
      ex: { title: "Sample spec excerpt: Parry", html: `<ol><li>Pressing Parry → enter the <i>Parry</i> state for 30 frames.</li><li>If an enemy attack lands in frames 1–8 → <b>Perfect parry</b>: no health lost, the enemy is staggered for 40 frames, the player regains 15 stamina.</li><li>If it lands in frames 9–30 → <b>Normal block</b>: 70% damage reduction, 20 stamina lost.</li><li>If nothing lands → return to normal after 30 frames, 20-frame cooldown.</li><li>Attacks with a red outline can't be parried and must be dodged.</li></ol><p><b>Perfect parry feedback:</b> white sparks, a high metallic sound, a 6-frame hit-stop, strong controller rumble for 0.1 seconds.</p>` },
      steps: ["Write the mechanic statement and purpose", "Split the states into frames", "Set the reward and penalty, with reasons", "List the exception attacks", "Write separate feedback for perfect parries and normal blocks", "Check my writing"],
      fields: SPEC_FIELDS_EN({ statement: "When the player presses Parry just as an enemy attack lands …", states: "Normal → Parry (frames 1–30) → Cooldown …", params: "parry_window · 8 · frames\nstagger_time · 40 · frames", edges: "Two attacks land at once → …\nParrying a projectile → …" }),
      check: ["Every timing is written in frames or seconds", "There's a reason for the window size", "There's a list of unparryable attacks", "Perfect parry feedback differs from a normal block"]
    }
  },
  w4: {
    time: "45 min",
    title: "Writing the Stamina mechanic",
    summary: "A resource mechanic: spending, regeneration, regen delay, exhaustion, and which actions are allowed when it's empty.",
    goals: ["Write a resource mechanic with spending and regeneration", "Design an exhausted state", "List every action that shares the resource"],
    body: `
<h3>The four questions of every resource</h3>
<ol><li>What <b>spends</b> it, and how much each time?</li><li>How does it <b>regenerate</b>, how much per second, and after how long does regen start?</li>
<li>What happens when it's <b>empty</b>?</li><li>How does the player <b>see</b> it?</li></ol>
<h3>Regen delay</h3>
<p>If stamina regenerates right after use, players spam constantly. A 0.5–1 second regen delay creates a “use – rest” rhythm.</p>
<h3>The exhausted state</h3>
<p>At 0: are all stamina actions blocked until 30% is regained? Is movement slowed? A clear penalty helps players respect the resource.</p>
<h3>The cost table</h3>
<p>List <b>every</b> action that costs stamina in one table: sprinting, dodging, light attacks, heavy attacks, blocking. This table helps balance: if dodging is cheaper than blocking and more effective, nobody blocks.</p>`,
    takeaways: ["Spend – regenerate – empty – display", "Regen delay creates a use-and-rest rhythm", "One table for every action that spends the resource"],
    exercise: "Write a stamina spec for an action game: a cost table for 6 actions, regen rate, regen delay, the exhausted state and how it's displayed.",
    quiz: [
      { q: "What does a stamina regen delay do?", o: ["Slows the game down", "Creates a use – rest rhythm and prevents spamming", "Reduces bugs", "Raises damage"], e: "Players have to stop to recover." },
      { q: "Why have a cost table for every action?", o: ["To fill pages", "To compare costs and balance actions against each other", "Programmers require it", "It isn't needed"], e: "You immediately see which action is too cheap." }
    ],
    practice: {
      ex: { title: "Sample spec excerpt: Stamina", html: `<table><tr><th>Action</th><th>Cost</th></tr><tr><td>Sprint</td><td>12/second</td></tr><tr><td>Dodge</td><td>25/use</td></tr><tr><td>Light attack</td><td>10/use</td></tr><tr><td>Heavy attack</td><td>30/use</td></tr><tr><td>Block (when hit)</td><td>20/use</td></tr></table><p>Maximum 100. Regenerates 35/second after a 0.8-second delay since the last spend. At 0 → <i>Exhausted</i>: −40% speed, no dodging/heavy attacks until it's back to 30. The stamina bar flashes red below 25.</p>` },
      steps: ["List every action that costs stamina", "Set the cost of each action and compare them", "Write the regen and regen delay rules", "Design the exhausted state", "Write how it's displayed and warned", "Check my writing"],
      fields: SPEC_FIELDS_EN({ statement: "When the player dodges, sprints or attacks, stamina drops …", params: "stamina_max · 100 · points\nregen_rate · 35 · points/second\nregen_delay · 0.8 · seconds", edges: "Not enough stamina for a heavy attack → …\nRunning out while sprinting → …" }),
      check: ["A complete cost table", "Has a regen delay", "Exhaustion has clear rules for entering and leaving", "There's a warning before it runs out"]
    }
  },
  w5: {
    time: "50 min",
    title: "Writing the Crafting mechanic",
    summary: "A data-driven mechanic: recipes, recipe unlocks, the interface, and lots of inventory edge cases.",
    goals: ["Separate the general rules from the recipe table", "Write the recipe unlock rules", "Handle inventory edge cases"],
    body: `
<h3>General rules, separate data</h3>
<p>The spec only writes the <b>general rules</b> (“combine materials according to an unlocked recipe at a crafting bench”). The list of 80 recipes lives in a separate <b>data table</b>. The spec just needs to describe the table's columns.</p>
<h3>Unlocking recipes</h3>
<p>Three common ways: finding blueprints; experimenting with combinations (discovery); levelling up. Each creates a different feeling: collecting, curiosity, progress. Choose one and write down why.</p>
<h3>Inventory edge cases</h3>
<ul><li>Inventory full when crafting finishes → drop the item on the ground? Prevent crafting?</li><li>Materials in a chest, not in the bag → can they be used?</li>
<li>Crafting several at once → what's the maximum?</li><li>Cancelling midway → are the materials returned?</li></ul>
<p>Systems with inventories always have the most edge cases. Spend time on this part.</p>`,
    takeaways: ["The spec holds the general rules, recipes live in a table", "The unlock method shapes the feeling", "Inventories are where most edge cases live"],
    exercise: "Write a crafting spec for a survival game: the general rules, the recipe table structure (columns), the unlock method, the interface and at least 6 inventory edge cases.",
    quiz: [
      { q: "Where should 80 crafting recipes live?", o: ["In the spec's paragraphs", "In a separate data table, with the spec describing the columns", "In the code", "Nowhere"], e: "Separate the rules from the data." },
      { q: "Unlocking recipes by experimenting creates which feeling?", o: ["Collecting", "Curiosity, discovery", "Competition", "None"], e: "Players find new things themselves." }
    ],
    practice: {
      ex: { title: "Sample spec excerpt: Recipe table columns", html: `<table><tr><th>Column</th><th>Meaning</th><th>Example</th></tr><tr><td>recipe_id</td><td>Plain ASCII ID</td><td>rcp_torch</td></tr><tr><td>inputs</td><td>List of ID:quantity</td><td>wood:2, cloth:1</td></tr><tr><td>output</td><td>ID:quantity</td><td>torch:1</td></tr><tr><td>station</td><td>Where it's crafted</td><td>hand / bench / forge</td></tr><tr><td>time_sec</td><td>Crafting time</td><td>1.5</td></tr><tr><td>unlock</td><td>How it unlocks</td><td>default / blueprint / discover</td></tr></table><p><b>Edge cases:</b> bag full → the product drops in front of the player with a notification. Materials in chests within ≤ 5 m can be used.</p>` },
      steps: ["Write the mechanic statement and general rules", "Describe the recipe table's columns", "Choose an unlock method and write down why", "Describe the crafting interface", "Write at least 6 inventory edge cases", "Check my writing"],
      fields: SPEC_FIELDS_EN({ statement: "When the player chooses a recipe at a crafting bench and has the materials …", params: "Describe the recipe table's columns, or general parameters (craft_queue_max · 5 · crafts)", edges: "Bag full when crafting finishes → …\nMaterials are in a chest → …" }),
      check: ["General rules are separate from the recipe list", "The recipe table has IDs and units", "At least 6 inventory edge cases", "There's a reason for the unlock method"]
    }
  },
  w6: {
    time: "50 min",
    title: "Writing a co-op Revive mechanic",
    summary: "A multiplayer mechanic: the downed state, the bleed-out timer, the rescue interaction, interruptions, and network sync.",
    goals: ["Write a mechanic involving several players", "Design an intermediate (downed) state", "Think about network cases and players leaving"],
    body: `
<h3>An intermediate state</h3>
<p>Instead of dying immediately, the player enters a <b>Downed</b> state: crawling slowly, able to fire a pistol, with a countdown. Teammates come to the rescue. This state creates tense moments of cooperation.</p>
<h3>Two roles in one mechanic</h3>
<p>Write rules for <b>the downed player</b> (what they can do and see) and <b>the rescuer</b> (how close they must stand, how long to hold the button, whether they can move, what happens if they're hit). Both need their own feedback.</p>
<h3>Interruptions and loss conditions</h3>
<ul><li>The rescuer is hit → does revive progress stop or is it kept?</li><li>The whole team is downed at once → instant loss or is there still time?</li><li>Downed a second time in a short period → a shorter timer?</li></ul>
<h3>Network cases</h3>
<p>A player leaves while downed; two players revive the same person; latency makes the rescuer see it as done when the server hasn't. State clearly that the server decides.</p>`,
    takeaways: ["An intermediate state creates cooperative moments", "Write rules for both roles", "The server decides when there's a conflict"],
    exercise: "Write a revive spec for a 4-player co-op shooter: the downed state, rules for the rescuer, interruptions, repeated downs, the loss condition and network cases.",
    quiz: [
      { q: "What does the “Downed” state do?", o: ["Punishes the player", "Creates a tense cooperative moment before real death", "Adds random difficulty", "Reduces network bugs"], e: "Teammates get a chance to save them." },
      { q: "When two players revive the same person, who decides the outcome?", o: ["Whoever is faster on their own machine", "The server", "Random", "The downed player"], e: "A single source of truth avoids sync bugs." }
    ],
    practice: {
      ex: { title: "Sample spec excerpt: Revive", html: `<ol><li>Health reaches 0 → <i>Downed</i>: speed 1.5 m/second, pistol only, 30-second timer.</li><li>A teammate within ≤ 1.5 m holding Interact for 4 seconds → the downed player gets up with 30% health.</li><li>The rescuer can't move while reviving; if hit → progress pauses but is kept, and continues if they hold again within 2 seconds.</li><li>Downed a 2nd time within 60 seconds → the timer is only 15 seconds.</li><li>Whole team downed → loss after 3 seconds.</li></ol><p><b>Network:</b> a downed player leaves → treated as dead, gear drops on the spot.</p>` },
      steps: ["Write the Downed state rules for the downed player", "Write the rules for the rescuer", "Handle interruptions and repeated downs", "Write the loss condition", "List the network cases", "Check my writing"],
      fields: SPEC_FIELDS_EN({ statement: "When a player's health reaches 0, they enter the Downed state …", states: "Normal → Downed → (revived) Normal / (timer runs out) Dead", params: "bleedout_time · 30 · seconds\nrevive_time · 4 · seconds\nrevive_range · 1.5 · m", edges: "The rescuer is hit → …\nTwo players revive at once → …\nThe downed player leaves → …" }),
      check: ["Rules for both the downed player and the rescuer", "Handles interruptions", "At least 2 network cases", "A clear loss condition"]
    }
  },
  w7: {
    time: "45 min",
    title: "Writing a random chest mechanic with pity",
    summary: "A probability mechanic: the drop table, the pity mechanism, how odds are displayed and transparency requirements.",
    goals: ["Write a drop table that adds up to 100%", "Write precise pity rules", "Write the transparency section for players"],
    body: `
<h3>The drop table</h3>
<p>List every rarity and its rate. The total must be 100%. State clearly whether the rates apply <b>per opening</b> or to a whole bundle.</p>
<h3>Pity must be written precisely</h3>
<p>“Open enough and you'll get something rare” is vague. Write: “The counter increases by 1 every opening that isn't Legendary. When the counter reaches 89, the 90th opening is guaranteed Legendary. The counter resets to 0 on a Legendary.” State whether the counter carries over between events.</p>
<h3>Transparency</h3>
<p>Write the odds shown to players, where the pity counter is displayed, and the opening history. Many markets require odds disclosure; the spec should note “needs legal confirmation”.</p>
<p>Use the probability tool below to check the numbers before writing.</p>`,
    takeaways: ["The drop table adds to 100%, with the unit of application stated", "Pity is written as a counter with reset conditions", "Include a transparency section and a legal note"],
    exercise: "Write a chest spec for a game: a 4-rarity drop table, pity rules as a counter, how odds and history are shown, plus the results checked with the probability tool.",
    quiz: [
      { q: "What must good pity rules state?", o: ["“Open a lot and you'll get it”", "The counter, the threshold and when the counter resets", "Only the rates", "Nothing"], e: "These three are enough to program it precisely." },
      { q: "The rates in a drop table must add up to?", o: ["Anything", "100%", "More than 100%", "50%"], e: "Each opening produces exactly one result." }
    ],
    practice: {
      ex: { title: "Sample spec excerpt: Star Chest", html: `<table><tr><th>Rarity</th><th>Rate per opening</th></tr><tr><td>Common</td><td>79.4%</td></tr><tr><td>Rare</td><td>18%</td></tr><tr><td>Epic</td><td>2%</td></tr><tr><td>Legendary</td><td>0.6%</td></tr></table><p><b>Pity:</b> <code>legend_counter</code> +1 every opening that isn't Legendary; the opening when counter = 89 is guaranteed Legendary; resets to 0 on a Legendary. The counter persists between chests of the same type and doesn't transfer to other types.</p><p><b>Display:</b> an “Odds” button on the opening screen; a line “At most N openings to a Legendary”; 90-day history.</p>` },
      steps: ["Build a 4-rarity drop table and check it adds to 100%", "Use the tool to calculate average openings with and without pity", "Write the pity rules as a counter", "Write the display and history section", "Note the points that need legal confirmation", "Check my writing"],
      fields: SPEC_FIELDS_EN({ statement: "When the player opens a chest, they receive an item according to the odds table …", params: "rate_legend · 0.6 · %\npity_threshold · 90 · openings", edges: "Chest opened while the connection drops → …\nSwitching chest types → the counter …" }),
      check: ["Rates add up to exactly 100%", "Pity has a counter, threshold and reset condition", "Has figures from the probability tool", "Has a transparency section for players"]
    }
  },
  w8: {
    time: "60 min",
    title: "From a vague idea to a complete spec",
    summary: "The capstone: take a big, vague idea, ask questions, cut the scope, then write a mechanic spec of your own.",
    goals: ["Ask questions to clarify an idea", "Cut the idea down to a buildable version", "Write a complete spec for your own mechanic"],
    body: `
<h3>A vague idea is the starting point</h3>
<p>“The player can control time” is a great idea but not yet a mechanic. Clarify it with questions:</p>
<ul><li><b>Verb</b>: rewind, slow down, stop completely? Press or hold?</li><li><b>Scope</b>: does it affect the whole world or one object?</li>
<li><b>Limits</b>: how long, how many times, at what cost?</li><li><b>Purpose</b>: puzzles, combat, or correcting mistakes?</li>
<li><b>Exceptions</b>: what isn't affected (the player themselves?)</li></ul>
<h3>Cut it to the smallest version</h3>
<p>Choose <b>one</b> verb and <b>one</b> purpose. “Hold a button to rewind only your own character's last 5 seconds, at most 3 times per level, to correct a missed jump.” Everything else goes under “out of scope”.</p>
<h3>Write, check, have someone else read it</h3>
<p>Write all 8 parts, use the checker, then give it to someone else to read. Every question they have to ask is a place to fix in the spec.</p>`,
    takeaways: ["Clarify with questions: verb, scope, limits, purpose, exceptions", "Cut it to one verb and one purpose", "Reader questions = places to fix"],
    exercise: "Choose a vague idea of your own (or “controlling time”, “turning into objects”, “talking to monsters”). Write a list of questions, choose the smallest version, write all 8 parts of the spec and note the questions your reader asked.",
    quiz: [
      { q: "The first step with a vague idea?", o: ["Start coding", "Ask questions to clarify the verb, scope, limits and purpose", "Draw concept art", "Drop the idea"], e: "Questions turn an idea into decisions." },
      { q: "The smallest version of a mechanic should have?", o: ["Every possible feature", "One verb and one purpose", "No limits", "Three game modes"], e: "Small enough to build and test early." }
    ],
    practice: {
      ex: { title: "From “controlling time” to a spec", html: `<p><b>Questions answered:</b> rewind (not slow-mo); the character only; at most 5 seconds, 3 times per level; the purpose is correcting jumps; enemies don't rewind.</p><p><b>Mechanic statement:</b> When the player holds Rewind, the character moves backwards along the exact path taken over at most the last 5 seconds, so that they can fix a missed jump without replaying the whole section.</p><p><b>Out of scope:</b> rewinding the whole world, slowing time, rewinding enemies.</p><p><b>Reader's question:</b> “What if I'm hit while rewinding?” → added a rule: no damage is taken while rewinding.</p>` },
      steps: ["Choose a vague idea", "Write the list of questions and answers", "Choose the smallest version and note what's out of scope", "Write all 8 parts of the spec", "Check my writing", "Have someone else read it, note their questions and revise the spec"],
      fields: [
        ["The original vague idea", ""],
        ["Clarifying questions and answers", "Verb: … / Scope: … / Limits: … / Purpose: … / Exceptions: …"],
        ["Out of scope", ""],
        ...SPEC_FIELDS_EN({}),
        ["Questions the reader asked and how you fixed them", ""]
      ],
      check: ["The idea is cut to one verb and one purpose", "All 8 parts of the spec", "The checker shows no major warnings", "Someone else has read it and the spec was revised after their questions"]
    }
  }
};
