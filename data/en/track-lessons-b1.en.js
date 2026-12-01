// English content: in-depth track lessons (UX/UI, Narrative, Quest).
window.GD_EN = window.GD_EN || {};
GD_EN.trackLessons = GD_EN.trackLessons || {};

Object.assign(GD_EN.trackLessons, {
  ux1: {
    time: "45 min",
    title: "Screen flows and wireframes",
    summary: "Draw the player's path through the screens before drawing a single button.",
    goals: ["Draw a user flow for a task", "Organise the information architecture", "Make low-fidelity, then high-fidelity wireframes"],
    body: `
<h3>User flow first, interface second</h3>
<p>Pick a task (for example: equipping a new weapon) and draw each step: Main screen → Inventory → Select item → Compare → Equip → Back. Count the taps. Every tap you remove is one less annoyance for the player.</p>
<h3>Information architecture</h3>
<p>Group functions the way players think, not the way the system stores them. Players think “this character's gear”, not “the item_slots table”. The most frequent tasks must be the shallowest (fewest steps).</p>
<h3>Wireframe fidelity</h3>
<ul><li><b>Low</b>: boxes, text, arrows. Purpose: the right flow and the right hierarchy.</li>
<li><b>High</b>: real sizes, button states (normal, selected, locked, red notification).</li>
<li><b>Clickable prototype</b> (Figma): let others try it before it's programmed.</li></ul>
<div class="callout">Don't forget the state screens: full inventory, no items yet, loading, network error.</div>`,
    takeaways: ["User flow and tap count come first", "Organise the way players think", "Wireframes cover empty, full and error states"],
    exercise: "Draw the user flow and low-fidelity wireframes for the “upgrade weapon” task in an RPG, including the missing-materials and full-inventory states. Count the taps and find ways to reduce them.",
    quiz: [
      { q: "Where should the most frequent task live?", o: ["Deep in a menu", "As shallow as possible, fewest steps", "In settings", "It doesn't matter"], e: "Reduce the input needed for things players do often." },
      { q: "The purpose of a low-fidelity wireframe is?", o: ["Choosing colours", "Checking the flow and information hierarchy", "Making effects", "Writing code"], e: "Visual detail comes later." }
    ],
    practice: {
      ex: { title: "Shortening the upgrade flow", html: `<p>Original: Main screen → Menu → Blacksmith → Choose weapon → Upgrade → Confirm = 6 taps. Improved: an “Upgrade” button right in the weapon details in the inventory → 3 taps. Missing-materials state: the button is greyed out + shows the missing materials and where to get them.</p>` },
      steps: ["Choose a task and draw the current user flow", "Count the taps", "Draw a low-fidelity wireframe for each screen", "Add state screens and shorten the flow"],
      fields: [["Original user flow and tap count", ""], ["Wireframe for each screen (description or Figma link)", ""], ["Special states and shortened flow", ""]],
      check: ["Counts taps before and after", "Includes empty/missing/error states", "Grouped the way players think"]
    }
  },
  ux2: {
    time: "40 min",
    title: "HUD and in-match feedback",
    summary: "The four kinds of game UI, HUD information hierarchy and the principle of immediate feedback.",
    goals: ["Tell the 4 kinds of game UI apart", "Order HUD information by priority", "Design multi-channel feedback"],
    body: `
<h3>Four kinds of UI</h3>
<ul><li><b>Diegetic</b>: exists in the world, the characters can see it too (a wristwatch, health shown on the armour).</li>
<li><b>Non-diegetic</b>: an overlay only the player sees (a health bar in the screen corner).</li>
<li><b>Spatial</b>: placed in 3D space but the characters can't see it (an outline on interactive objects).</li>
<li><b>Meta</b>: screen effects that convey state (the screen turning red near death).</li></ul>
<h3>HUD hierarchy</h3>
<p>Ask: <b>how often</b> does the player need this information, and <b>for how long</b>? Health, ammo: constantly → near the eye line. Quests: occasionally → in a corner, can be hidden. Rare information: shown only when it changes.</p>
<h3>Multi-channel feedback</h3>
<p>An important event (getting hit) should be signalled through several channels: visual (red flash, direction indicator), audio, controller rumble. A player who misses one channel still gets the other.</p>`,
    takeaways: ["Choose the UI kind by the immersion you want", "Hierarchy by frequency and duration of need", "Important events go through several channels"],
    exercise: "Design the HUD for an action game: list every piece of information, order it by frequency, choose a UI kind for each, and describe multi-channel feedback for 3 important events.",
    quiz: [
      { q: "A health bar shown on the back of the character's armour is which kind of UI?", o: ["Non-diegetic", "Diegetic", "Meta", "Spatial"], e: "It exists inside the game world." },
      { q: "Why should feedback be multi-channel?", o: ["For fun", "So players get it even if they miss one channel", "It's mandatory", "Better performance"], e: "It also helps players who are blind or deaf." }
    ],
    practice: {
      ex: { title: "HUD information table", html: `<table><tr><th>Information</th><th>Frequency</th><th>UI kind</th><th>Position</th></tr><tr><td>Health</td><td>Constant</td><td>Non-diegetic + meta when low</td><td>Bottom left</td></tr><tr><td>Ammo</td><td>Constant</td><td>Diegetic on the gun</td><td>On the gun</td></tr><tr><td>Objective</td><td>Occasional</td><td>Spatial (marker)</td><td>In the world</td></tr></table>` },
      steps: ["List every piece of information players need", "Order it by frequency and duration of need", "Choose a UI kind and position", "Design multi-channel feedback for 3 events"],
      fields: [["HUD information table", ""], ["Multi-channel feedback for 3 events", ""]],
      check: ["Constant information is near the eye line", "At least one UI kind that isn't non-diegetic", "Every important event has ≥ 2 channels"]
    }
  },
  ux3: {
    time: "45 min",
    title: "Player research and accessibility",
    summary: "Usability testing, heuristic evaluation, and the accessibility options every game should have.",
    goals: ["Run a 5-person usability test", "Evaluate an interface against heuristics", "Draw up a list of accessibility options"],
    body: `
<h3>Usability testing</h3>
<p>Give the player a concrete task (“equip the new helmet”), ask them to think aloud, and record: completion time, hesitations, mis-taps.</p>
<p>How many people is enough? Jakob Nielsen's model (2000) suggests about 5 users of the same type find about 85% of problems, assuming each person hits on average about 31% of the problems. Later analyses showed that rare problems (hit by only 10% of people) need about 18 users for an 85% chance of being seen once, and that different player groups need separate tests. In practice: several small rounds of 5, fixing between rounds, rather than one big round.</p>
<h3>Heuristic evaluation</h3>
<ul><li>System status is always visible.</li><li>Consistency: same button, same function on every screen.</li>
<li>Allow undo (cancel a sale).</li><li>Prevent errors before they happen (confirm when selling a rare item).</li><li>Recognition rather than recall (show the button icons).</li></ul>
<h3>Accessibility options to include</h3>
<ul><li>Subtitles with adjustable size, a background and speaker names.</li><li>Full key remapping, hold ↔ toggle modes.</li>
<li>Colour-blind modes, never conveying information by colour alone.</li><li>Reduce shake, flashing and camera motion.</li><li>Difficulty or assist options.</li></ul>`,
    takeaways: ["5 testers with concrete tasks is enough to start", "Heuristic evaluation finds problems fast", "Basic accessibility options don't cost much"],
    exercise: "Run (or simulate) a usability test on a game's menu with 3 tasks, evaluate it against 5 heuristics, and propose a set of accessibility options for that game.",
    quiz: [
      { q: "Asking for confirmation when a player sells a rare item is which heuristic?", o: ["Consistency", "Error prevention", "Aesthetics", "Speed"], e: "It prevents actions that are hard to undo." },
      { q: "Why not convey information through colour alone?", o: ["It uses memory", "Colour-blind players can't tell it apart", "It looks bad", "Engines don't support it"], e: "Add icons, shapes or text alongside." }
    ],
    practice: {
      ex: { title: "Results of a 3-task test", html: `<table><tr><th>Task</th><th>Completed</th><th>Avg. time</th><th>Problem</th></tr><tr><td>Equip a helmet</td><td>5/5</td><td>12 seconds</td><td>—</td></tr><tr><td>Sell 3 items</td><td>3/5</td><td>48 seconds</td><td>Couldn't find multi-select</td></tr><tr><td>Remap jump</td><td>2/5</td><td>70 seconds</td><td>Settings are 4 levels deep</td></tr></table>` },
      steps: ["Choose a game and 3 tasks", "Have players try it, record times and problems", "Evaluate against 5 heuristics", "Propose a set of accessibility options"],
      fields: [["3 tasks and results", ""], ["Heuristic evaluation", ""], ["Proposed accessibility options", ""]],
      check: ["Has time and completion-rate data", "Problems are tied to specific heuristics", "Accessibility options cover visuals, audio and controls"]
    }
  },
  na1: {
    time: "45 min",
    title: "Story structure for games",
    summary: "Break the story into beats and match the storytelling rhythm to the gameplay rhythm.",
    goals: ["Use a 3-act structure for games", "Write a beat sheet", "Match story beats to gameplay beats"],
    body: `
<h3>Three acts in a game</h3>
<ul><li><b>Act 1</b> (~25%): introduce the world, the goal, the inciting incident. Gameplay: teach the mechanics.</li>
<li><b>Act 2</b> (~50%): rising challenges, allies, betrayal, a midpoint twist. Gameplay: expand the systems.</li>
<li><b>Act 3</b> (~25%): crisis, confrontation, resolution. Gameplay: test every skill.</li></ul>
<h3>Beat sheets</h3>
<p>Each beat is a change: the character learns something new, loses something, chooses a direction. Note at the same time: the story beat, the gameplay that goes with it, the player's emotion.</p>
<h3>Matching story and play</h3>
<p>A long cutscene right after a tense boss fight is a good rest. A long cutscene right after the player gains a new skill is a bad one. Players usually want to <b>do</b> more than <b>watch</b>.</p>`,
    takeaways: ["Each act is tied to a gameplay stage", "Each beat is a change", "Put cutscenes in rest moments, not when players want to play"],
    exercise: "Write a 12-beat sheet for an 8-hour adventure game; each beat includes: the story event, the gameplay that goes with it, the intended emotion and whether there's a cutscene.",
    quiz: [
      { q: "What is a story beat?", o: ["A piece of music", "A change in the situation or a character", "A level", "A line of dialogue"], e: "No change, no beat." },
      { q: "When shouldn't you insert a long cutscene?", o: ["After a boss", "Right after the player gets a new skill", "At the end of a chapter", "At the start of the game"], e: "That's when players want to try the skill immediately." }
    ],
    practice: {
      ex: { title: "The first 4 beats", html: `<table><tr><th>#</th><th>Story</th><th>Gameplay</th><th>Emotion</th></tr><tr><td>1</td><td>The village is attacked</td><td>Teach movement, dodging</td><td>Panic</td></tr><tr><td>2</td><td>Meeting the mentor</td><td>Teach combat</td><td>Hope</td></tr><tr><td>3</td><td>The mentor is captured</td><td>First boss</td><td>Anger</td></tr><tr><td>4</td><td>Setting out</td><td>The map opens up</td><td>Freedom</td></tr></table>` },
      steps: ["Write a 3-sentence story summary", "Split it into 12 beats across 3 acts", "Attach gameplay and emotion to each beat", "Mark cutscene positions and check their timing"],
      fields: [["3-sentence summary", ""], ["12-beat table", "#: story · gameplay · emotion · cutscene?"]],
      check: ["Each beat is a change", "Gameplay matches the story beat", "Cutscenes don't block moments when players want to play"]
    }
  },
  na2: {
    time: "40 min",
    title: "Writing dialogue and in-game text",
    summary: "Short, with a voice, readable during play, and ready for translation.",
    goals: ["Write short dialogue with a distinct voice", "Write “barks” for systems", "Write localisation-friendly text"],
    body: `
<h3>Shorter than you think</h3>
<p>Players read while doing something else. A line of dialogue should take fewer than 2 lines on screen. Cut every word that carries no information or emotion.</p>
<h3>Character voice</h3>
<p>Cover the speaker's name and the reader can still guess who's talking: that's a good voice. Give each character 2–3 speech traits (clipped sentences, answers questions with questions, archaic words).</p>
<h3>Barks: system dialogue</h3>
<p>Short lines enemies or allies say on events: spotting the player, reloading, an ally going down. Write 3–5 variants per event so they don't get repetitive.</p>
<h3>Localisation-friendly</h3>
<ul><li>Every line has its own ID (<code>npc_smith_greet_01</code>).</li><li>Don't build sentences from fragments (“You received” + number + “gold”) because grammar differs between languages.</li>
<li>Leave 30% extra length for longer languages.</li><li>Add context notes for translators.</li></ul>`,
    takeaways: ["Fewer than 2 lines on screen per line", "Cover the name and you can still tell who's speaking", "IDs, no sentence fragments, context notes"],
    exercise: "Write an 8-line conversation between 2 characters with distinct voices, and 3 sets of enemy barks (4 variants each), all with IDs and translator notes.",
    quiz: [
      { q: "Why shouldn't you build sentences from fragments?", o: ["It uses memory", "Grammar differs between languages, so translations break", "It's hard to read", "No problem at all"], e: "Word order changes from language to language." },
      { q: "What is a bark?", o: ["A dog's sound", "A short system line played in response to events", "A cutscene", "Background music"], e: "Barks react to what the player does." }
    ],
    practice: {
      ex: { title: "A dialogue table with IDs", html: `<table><tr><th>ID</th><th>Speaker</th><th>Line</th><th>Translator note</th></tr><tr><td>smith_greet_01</td><td>Blacksmith</td><td>Broken again? Hand it over.</td><td>Gruff but fond of the player</td></tr><tr><td>guard_spot_01</td><td>Guard</td><td>Who's there!</td><td>Shouted, on spotting</td></tr><tr><td>guard_spot_02</td><td>Guard</td><td>Intruder!</td><td>Variant</td></tr></table>` },
      steps: ["Give each character 2–3 speech traits", "Write an 8-line conversation", "Write 3 bark sets × 4 variants", "Add IDs and translator notes"],
      fields: [["Voice traits of the 2 characters", ""], ["8-line conversation (ID · speaker · line)", ""], ["3 bark sets", ""]],
      check: ["You can tell the speaker with the name hidden", "Every line is under 2 lines on screen", "Has IDs and translator notes"]
    }
  },
  na3: {
    time: "50 min",
    title: "Designing branches and state",
    summary: "Branch and bottleneck, memory variables, delayed reactions; and the Ink/Twine tools.",
    goals: ["Use the branch-and-bottleneck model", "Design state variables", "Create meaningful delayed consequences"],
    body: `
<h3>The branch-and-bottleneck model</h3>
<p>The story splits at choices, then converges again at bottlenecks (mandatory events). Between bottlenecks, branches have their own content. This keeps the writing workload under control.</p>
<h3>State variables</h3>
<p>Instead of splitting the whole story, record choices in variables: <code>saved_villagers = true</code>, <code>reputation += 10</code>. Then change small details: an NPC greets you differently, prices are cheaper, a character appears in the final scene.</p>
<h3>Delayed consequences</h3>
<p>A choice in chapter 1 that comes back in chapter 4 makes players feel the world “remembers” them. One delayed consequence is worth more than three immediate ones.</p>
<h3>Tools</h3>
<p><b>Twine</b> (drag and drop, exports HTML) and <b>Ink</b> (written like prose, integrates with Unity) are great for quickly trying out branches.</p>`,
    takeaways: ["Branch and bottleneck controls content volume", "State variables create cheap consequences", "Delayed consequences give the world a memory"],
    exercise: "Write a short interactive story (Twine or Ink, or a diagram) with 3 big choices, 2 bottlenecks, at least 3 state variables and 1 delayed consequence.",
    quiz: [
      { q: "The main benefit of a bottleneck?", o: ["More endings", "Branches converge, keeping the writing workload under control", "Removing choices", "Raising difficulty"], e: "Branches meet again at shared events." },
      { q: "An NPC greeting the player differently because they saved the village is an example of?", o: ["Full branching", "A state variable creating a small consequence", "A bark", "A cutscene"], e: "One remembered variable changes a small detail." }
    ],
    practice: {
      ex: { title: "A sample Ink passage", html: `<pre>VAR saved_villagers = false
=== village_burning ===
The village is burning. The enemy is fleeing towards the forest.
* [Save the villagers] ~ saved_villagers = true
  -> bottleneck_1
* [Chase the enemy]
  -> bottleneck_1
=== bottleneck_1 ===
{saved_villagers: The old woman hands you an old map.|The village falls silent as you pass.}</pre>` },
      steps: ["Diagram 3 choices and 2 bottlenecks", "Define at least 3 state variables", "Write the content (Twine/Ink or prose)", "Place 1 delayed consequence at the end"],
      fields: [["Branch-and-bottleneck diagram", ""], ["State variables and where they're used", ""], ["Delayed consequence", ""], ["Twine/Ink link (if any)", ""]],
      check: ["Branches converge at bottlenecks", "Every variable is used again at least once", "The delayed consequence is at least one bottleneck after the choice"]
    }
  },
  qu1: {
    time: "40 min",
    title: "Anatomy of a quest",
    summary: "Hook, objective, twist, reward, resolution: a structure that makes quests more memorable than “kill 10 wolves”.",
    goals: ["Use the 5-part structure", "Classify quests", "Add meaningful twists"],
    body: `
<h3>The five parts of a quest</h3>
<ol><li><b>Hook</b>: the reason players care, tied to a specific character.</li>
<li><b>Objective</b>: clear and measurable.</li><li><b>Twist</b>: a surprise that changes the situation.</li>
<li><b>Reward</b>: material and emotional (story, relationships).</li><li><b>Resolution</b>: a consequence visible in the world.</li></ol>
<h3>Objective types</h3>
<p>Go to, kill, collect, escort, defend, investigate, persuade. Combine 2–3 types in one quest to avoid monotony; limit escorts (they easily annoy).</p>
<h3>Twists turn ordinary quests into memorable ones</h3>
<p>“Kill the wolf stealing chickens” → it turns out the wolf is protecting its cubs, and the real thief is the neighbour. The player has to choose.</p>`,
    takeaways: ["Hook – Objective – Twist – Reward – Resolution", "Combine 2–3 objective types", "Twists create choices and memories"],
    exercise: "Take a boring quest (“collect 10 herbs”) and rewrite it with the 5 parts, including a twist that creates a choice and a resolution with consequences in the world.",
    quiz: [
      { q: "Which part turns an ordinary quest into a memorable one?", o: ["The objective", "The twist", "The gold reward", "The marker"], e: "Surprise creates story and choices." },
      { q: "Which objective type should be limited because it easily annoys?", o: ["Go to", "Escort", "Investigate", "Collect"], e: "Escorts depend on the NPC's AI and speed." }
    ],
    practice: {
      ex: { title: "“Herbs for the healer”", html: `<p><b>Hook:</b> the healer's daughter has a high fever. <b>Objective:</b> pick 5 silverleaf sprigs by the stream. <b>Twist:</b> a group of hunters has fenced off the stream; they need the leaves too, to treat a comrade. <b>Choice:</b> take them all, share, or find another source in the cave. <b>Resolution:</b> the hunters become allies or enemies in a later chapter.</p>` },
      steps: ["Choose a boring quest", "Rewrite it with the 5 parts", "Add a twist that creates a choice", "Write a consequence visible in the world"],
      fields: [["Original quest", ""], ["Hook · Objective", ""], ["Twist and choice", ""], ["Reward and resolution", ""]],
      check: ["The hook is tied to a specific character", "The twist creates at least 2 choices", "The resolution has a visible change"]
    }
  },
  qu2: {
    time: "45 min",
    title: "Quest logic and sequence-breaking cases",
    summary: "Quest states, trigger conditions, and how to prevent soft-locks when players do things out of order.",
    goals: ["Write quest logic as states and conditions", "List sequence-breaking cases", "Design anti-soft-lock mechanisms"],
    body: `
<h3>Quest states</h3>
<p>Not accepted → Accepted → Step 1 → Step 2 → … → Completed / Failed. Each step has a transition condition (enter an area, pick up an item, talk to someone) and an action on transition (enable an NPC, change the marker).</p>
<h3>Players always break the sequence</h3>
<ul><li>Pick up the quest item <b>before</b> accepting the quest.</li><li>Kill an important NPC.</li>
<li>Leave the area halfway through, save and reload.</li><li>Do two conflicting quests at once.</li></ul>
<h3>Preventing soft-locks</h3>
<ul><li>Check conditions on accept: if the item is already held, jump straight to the next step.</li>
<li>Important NPCs are immortal or have a replacement.</li><li>Every step can be recovered after a reload.</li>
<li>Log the state so QA can check it.</li></ul>`,
    takeaways: ["A quest is a state machine", "List how players break the sequence before they do", "Every step must recover after a reload"],
    exercise: "Write the full logic for a 4-step quest (states, conditions, actions), list 5 ways players could break the sequence and how each is handled.",
    quiz: [
      { q: "The player picked up the item before accepting the quest. A good way to handle it?", o: ["Delete the item", "On accept, check and skip to the next step", "Show an error", "Make them pick it up again"], e: "Acknowledge what the player has already done." },
      { q: "Why log quest state?", o: ["For looks", "To help QA find and reproduce soft-locks", "It's mandatory", "To speed up the game"], e: "Quest bugs are hard to reproduce without logs." }
    ],
    practice: {
      ex: { title: "Sequence breaks and handling", html: `<table><tr><th>Sequence break</th><th>Handling</th></tr><tr><td>Has the key before accepting</td><td>Skip the “find the key” step</td></tr><tr><td>Kills the messenger</td><td>The letter drops from the body</td></tr><tr><td>Reloads mid-escort</td><td>The NPC appears at the nearest checkpoint</td></tr></table>` },
      steps: ["Write 4 steps with states, conditions and actions", "List 5 ways to break the sequence", "Write how each is handled", "Note the events to log"],
      fields: [["Logic for 4 steps", "Step · condition · action"], ["5 sequence breaks and handling", ""], ["Events to log", ""]],
      check: ["Each step has a condition and an action", "Handles save/reload", "No step can soft-lock permanently"]
    }
  },
  qu3: {
    time: "45 min",
    title: "Open-world quests with many solutions",
    summary: "Design goals instead of paths, so players find their own way using the game's systems.",
    goals: ["Design goal-based quests", "Provide several solution paths", "React to the way players chose"],
    body: `
<h3>Goals, not paths</h3>
<p>“Get the documents from the mansion” instead of “go through the back door, climb to the second floor”. The designer sets the goal and creates many ways in; the player chooses.</p>
<h3>Common solution axes</h3>
<ul><li><b>Combat</b>: storm in.</li><li><b>Stealth</b>: pipes, rooftops, the guards' shift change.</li>
<li><b>Social</b>: bribery, disguise, persuasion.</li><li><b>Systemic</b>: burn the storehouse as a distraction, poison the water supply.</li></ul>
<h3>Reacting to the solution</h3>
<p>The quest giver comments on how the player did it (“nobody got hurt, impressive”). The world reacts: guards are reinforced if an alarm was raised. This gives choices weight.</p>`,
    takeaways: ["Set the goal, don't draw the path", "At least 3 different solution axes", "The world reacts to how the player solved it"],
    exercise: "Design an infiltration quest with at least 4 solutions along 4 axes, with a map of the location and a different world reaction for each.",
    quiz: [
      { q: "Burning the storehouse so guards leave their posts is a solution on which axis?", o: ["Combat", "Social", "Systemic", "Pure stealth"], e: "It uses system rules (fire, AI reactions) to create an opening." },
      { q: "Why react to the way the player solved it?", o: ["To make it longer", "To give choices weight", "To make programming easier", "It isn't needed"], e: "If every approach leads to the same reaction, choice loses meaning." }
    ],
    practice: {
      ex: { title: "“The documents in the mansion”", html: `<ul><li>Combat: assault the main gate → city guards reinforced for 1 day.</li><li>Stealth: the east rooftop, shift change at 22:00.</li><li>Social: disguise as the wine delivery man (costume must be bought).</li><li>Systemic: release rats into the kitchen; the butler goes to fetch a ratcatcher and the study is left empty.</li></ul>` },
      steps: ["Set the quest goal", "Describe the location and its ways in", "Design 4 solutions along 4 axes", "Write the world's reaction to each"],
      fields: [["Goal and location", ""], ["4 solutions", ""], ["World reactions", ""]],
      check: ["At least 4 different axes", "No approach is mandatory", "Each approach has its own reaction"]
    }
  }
});
