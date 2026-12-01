// English content: in-depth track lessons (Content, Technical, Lead).
window.GD_EN = window.GD_EN || {};
GD_EN.trackLessons = GD_EN.trackLessons || {};

Object.assign(GD_EN.trackLessons, {
  ct1: {
    time: "40 min",
    title: "Template-based content design",
    summary: "A good template lets you create hundreds of items, cards and skills that are still varied.",
    goals: ["Build a content template with variation axes", "Set naming rules", "Check variety with a matrix"],
    body: `
<h3>Template = frame + variation axes</h3>
<p>A “weapon” template consists of: type (sword, bow…), element (fire, ice…), rarity, and one special trait. 6 types × 4 elements × 4 rarities = 96 combinations from one template.</p>
<h3>Meaningful variation axes</h3>
<p>Each axis must change <b>how you play</b>, not just the numbers. “Fire” burns over time, “ice” slows: two different choices. “+5% damage” and “+6% damage” are not variants.</p>
<h3>Naming rules</h3>
<p>Names follow a consistent structure (element prefix + type + rarity suffix), but legendary items get their own names and stories. Players can guess the function from the name.</p>
<h3>Variety matrix</h3>
<p>Draw an axis × axis table and mark the cells that already have content. Empty cell = opportunity; an overcrowded cell = duplication.</p>`,
    takeaways: ["Template = frame + variation axes", "Each axis must change how you play", "The matrix shows gaps and duplicates"],
    exercise: "Design a template for an RPG's skills: 3 meaningful variation axes and naming rules, then create 12 skills and check them with a matrix.",
    quiz: [
      { q: "Which variation axis is more meaningful?", o: ["+5% or +6% damage", "Burning or slowing", "Red or dark red", "Long or short names"], e: "It changes how players use the content." },
      { q: "What does a variety matrix help you spot?", o: ["Typos", "Gaps and duplicates", "Performance", "Sell prices"], e: "It gives an overview of the whole content set." }
    ],
    practice: {
      ex: { title: "A skill template", html: `<p>Axes: Shape (single target / area / line) × Effect (damage / control / healing) × Duration (instant / lasting). Name: [Effect] + [Shape] — “Frost Field” (control, area). The 3×3 matrix shows the “healing – line” cell is still empty.</p>` },
      steps: ["Choose 3 meaningful variation axes", "Write the naming rules", "Create 12 pieces of content from the template", "Check them with the matrix"],
      fields: [["3 axes and what they mean for play", ""], ["Naming rules", ""], ["12 pieces of content", ""], ["Matrix: empty and duplicate cells", ""]],
      check: ["Each axis changes how you play", "Names reveal the function", "Draws conclusions from the matrix"]
    }
  },
  ct2: {
    time: "45 min",
    title: "Designing a card set / item set",
    summary: "Theme, archetypes, rarity distribution and the cost curve of the whole set.",
    goals: ["Define the theme and archetypes", "Distribute cost and rarity", "Check the whole set, not just individual cards"],
    body: `
<h3>Start from theme and archetypes</h3>
<p>The theme creates the feeling (a “Deep Sea” set). An archetype is the play style players build around it (“sacrifice deck”, “long-game deck”). Each set should have 3–5 clear archetypes.</p>
<h3>Distribution</h3>
<ul><li><b>Cost curve</b>: many cheap cards, few expensive ones.</li>
<li><b>Rarity</b>: commons are simple and easy to understand; rares are complex and create moments.</li>
<li>Each archetype needs enough cards at every cost.</li></ul>
<h3>“Glue” cards and “key” cards</h3>
<p>Glue cards connect two archetypes (encouraging combinations). Key cards are extremely strong within one archetype (giving a deck-building goal). Careful: a key card that's too strong becomes the only choice.</p>`,
    takeaways: ["Theme creates feeling, archetypes create play styles", "Check cost and rarity distribution across the whole set", "Glue cards connect archetypes, key cards create goals"],
    exercise: "Design a set of 30 cards (or 30 items) with a theme, 3 archetypes, a cost curve and rarity distribution, plus 2 glue cards and 3 key cards.",
    quiz: [
      { q: "What is an archetype?", o: ["An illustration", "The play style players build around a group of cards", "A rarity", "A sell price"], e: "A deck-building strategy with its own identity." },
      { q: "What should commons be like?", o: ["The most complex", "Simple and easy to understand", "The strongest", "Unnecessary"], e: "Players see them the most." }
    ],
    practice: {
      ex: { title: "The “Deep Sea” set (short version)", html: `<p>Archetypes: Sacrifice (send cards to “the depths” for a benefit), Tide (cards grow stronger each turn), Swarm (many small creatures). Costs: 1 (8 cards) · 2 (9) · 3 (7) · 4 (4) · 5+ (2). Glue card: “Alpha Shark” gets stronger when 3 small creatures have been sacrificed.</p>` },
      steps: ["Choose a theme and 3 archetypes", "Build the cost and rarity distribution table", "Design 30 cards (name · cost · effect · archetype)", "Mark glue and key cards and check the whole set"],
      fields: [["Theme and 3 archetypes", ""], ["Cost and rarity distribution", ""], ["30 cards", ""], ["Glue cards, key cards and notes", ""]],
      check: ["Each archetype has cards at every cost", "Commons are simple", "Key cards aren't the only choice"]
    }
  },
  ct3: {
    time: "40 min",
    title: "Producing content at scale",
    summary: "The pipeline from idea to in-game data: templates, automated checks, review and consistency.",
    goals: ["Design a content production pipeline", "Use automated data checks", "Stay consistent when many people work on it"],
    body: `
<h3>The content pipeline</h3>
<ol><li>Idea (proposal sheet)</li><li>Design from a template</li><li>Data entry</li><li>Automated checks</li><li>Playtest</li><li>Review</li><li>Hand-off (art, audio, localisation)</li></ol>
<h3>Automated checks</h3>
<p>Rules in the spreadsheet or tools: no duplicate IDs, values within the allowed range, every reference exists (items in a loot table must exist in the item table), text strings have translations. Catch errors before they reach the game.</p>
<h3>Consistency with many people</h3>
<ul><li>A style guide: voice, naming rules, stat limits.</li>
<li>A reference example for each content type.</li><li>Cross-review: people review each other's content.</li></ul>`,
    takeaways: ["Content goes through a pipeline with checks", "Automated checks catch data errors early", "Style guide + reference examples + cross-review"],
    exercise: "Design the production process for 100 items for an update: the steps, who owns each, 6 automated check rules and a one-page style guide.",
    quiz: [
      { q: "Checking that “every item in the loot table exists” is which kind of check?", o: ["Playtesting", "Automated reference check", "Art review", "Translation"], e: "It catches broken references before they reach the game." },
      { q: "What helps keep a consistent voice across many writers?", o: ["A style guide", "More people", "Writing faster", "Nothing needed"], e: "Shared rules + reference examples." }
    ],
    practice: {
      ex: { title: "6 check rules", html: `<ol><li>Unique IDs, lowercase ASCII letters and underscores only.</li><li>Damage within the range for its rarity.</li><li>Sell price &lt; buy price.</li><li>Every icon_id exists in the art folder.</li><li>A name and description in every language.</li><li>Descriptions ≤ 120 characters.</li></ol>` },
      steps: ["Draw the pipeline and who owns each step", "Write 6 automated check rules", "Write a one-page style guide", "Estimate the time for 100 items"],
      fields: [["Pipeline and owners", ""], ["6 check rules", ""], ["Style guide", ""]],
      check: ["There's a check step before playtesting", "The rules can be checked by a machine", "The style guide has examples"]
    }
  },
  td1: {
    time: "50 min",
    title: "Gameplay scripting for designers",
    summary: "Events, variables, conditions, components: enough concepts to build gameplay yourself in Unity or Unreal.",
    goals: ["Think in event – condition – action", "Understand components and data", "Write small, readable scripts"],
    body: `
<h3>Event – condition – action</h3>
<p>Most gameplay scripts take the form: <b>When</b> (the player enters an area) <b>if</b> (they have the key) <b>then</b> (open the door, play a sound). If you can write that sentence in words, you've written 80% of the script.</p>
<h3>A Unity C# example</h3>
<pre>public class Door : MonoBehaviour {
  public string requiredKey = "key_red";
  void OnTriggerEnter(Collider other) {
    var inv = other.GetComponent&lt;Inventory&gt;();
    if (inv != null &amp;&amp; inv.Has(requiredKey)) Open();
  }
  void Open() { GetComponent&lt;Animator&gt;().SetTrigger("Open"); }
}</pre>
<p>In Unreal, the same logic uses Blueprint: the <i>OnComponentBeginOverlap</i> event → a <i>Branch</i> node → the action.</p>
<h3>Components and data</h3>
<p>Assemble behaviour from many small components (Health, Pickupable, Breakable) instead of one giant script. <code>public</code> variables let designers tune values in the editor.</p>
<h3>Readable scripts</h3>
<p>Meaningful variable names, one job per function, no “magic numbers” (write <code>doorOpenTime</code> instead of 2.5).</p>`,
    takeaways: ["When – if – then is the frame of every script", "Assemble small components instead of giant scripts", "Named variables, no magic numbers"],
    exercise: "Write (in words, then in code or Blueprint) 3 scripts: a door that needs a key, a spike trap that triggers on a cycle, and a switch that opens a bridge after standing on it for 2 seconds.",
    quiz: [
      { q: "The basic frame of a gameplay script?", o: ["An infinite loop", "When – if – then", "Only variables", "Only functions"], e: "Event, condition, action." },
      { q: "What is a “magic number”?", o: ["A random number", "A number written straight into code with no name", "A big number", "A physical constant"], e: "Name it and let designers tune it." }
    ],
    practice: {
      ex: { title: "A cyclic spike trap (in words)", html: `<p>Variables: <code>upTime = 1.0</code>, <code>downTime = 2.0</code>. On start: lower the spikes. Loop: wait downTime → warn (slight shake for 0.3 seconds) → raise the spikes → wait upTime → lower them. When the player touches the spikes while raised: −20 health, knockback.</p>` },
      steps: ["Write 3 scripts in words using when – if – then", "Name the variables designers need to tune", "Build them in an engine (C# or Blueprint)", "Note the bugs you hit and how you fixed them"],
      fields: [["3 scripts in words", ""], ["Tunable variables", ""], ["Code / Blueprint (paste or describe) and bugs hit", ""]],
      check: ["Each script has a full when – if – then", "No magic numbers", "Runs in the engine (or is described well enough to program)"]
    }
  },
  td2: {
    time: "40 min",
    title: "Fast prototyping: something playable in 48 hours",
    summary: "Pick the question, cut the scope, fake the unimportant parts, and know when to throw it away.",
    goals: ["Pick the question a prototype must answer", "Cut scope to the bare minimum", "Know when to stop and throw it away"],
    body: `
<h3>A prototype is a question</h3>
<p>“Is drag-and-release to throw bombs fun?” is a good question. “Make an adventure game” isn't. Everything that doesn't help answer the question gets cut.</p>
<h3>Fake it instead of building it</h3>
<ul><li>Primitive shapes instead of art.</li><li>Debug buttons instead of menus.</li><li>Static enemies instead of AI.</li><li>Free assets and existing plugins.</li></ul>
<h3>A 48-hour schedule</h3>
<p>Hours 0–4: basic controls. Hours 4–20: a working core loop. Hours 20–36: tune feel and parameters. Hours 36–48: let others play, note feedback.</p>
<h3>Throw it away</h3>
<p>Prototype code is usually messy. Once you have the answer, rewrite it cleanly for production; don't “upgrade” the prototype into the real game.</p>`,
    takeaways: ["A prototype answers one question", "Fake everything irrelevant", "Throw away prototype code once you have the answer"],
    exercise: "Plan and (if you can) build a 48-hour prototype: the question, the cut list, an hourly schedule, and the results after 3 people play it.",
    quiz: [
      { q: "A good prototype question is?", o: ["Make an RPG", "Is drag-and-release to throw bombs fun?", "Does the game look good?", "How much will it sell?"], e: "Specific and answerable by playtesting." },
      { q: "Once the prototype has answered its question, the code should?", o: ["Be used for production as is", "Be rewritten cleanly for production", "Have the question deleted", "Be sold"], e: "Prototype code is written fast and isn't durable." }
    ],
    practice: {
      ex: { title: "Plan for “Drag-and-release bombs”", html: `<p>Question: does dragging and releasing to throw bombs along a trajectory feel satisfying? Cut: menus, music, progression, AI. Keep: trajectory, explosions, destructible objects. Results from 3 players: all 3 played &gt; 10 minutes, but found long shots hard to aim → add a trajectory preview line.</p>` },
      steps: ["Write the prototype question", "List what to keep and what to cut", "Make an hourly schedule", "Have 3 people play and record the results"],
      fields: [["Question", ""], ["Keep / cut", ""], ["Hourly schedule", ""], ["Playtest results and the answer", ""]],
      check: ["The question can be answered by playtesting", "The cut list is longer than the keep list", "A clear conclusion: continue, change or drop"]
    }
  },
  td3: {
    time: "45 min",
    title: "Building tools for designers",
    summary: "Editor tools, data tables and automated checks that make the whole design team many times faster.",
    goals: ["Spot repetitive work that needs a tool", "Design user-friendly tools", "Measure a tool's value"],
    body: `
<h3>When do you need a tool?</h3>
<p>When a task repeats many times, is error-prone, or needs a programmer to do it for designers. Examples: placing 200 enemy spawn points, importing spreadsheet data into the engine, checking that a level has a path to every point.</p>
<h3>Common kinds of tools</h3>
<ul><li><b>Data import</b>: reading spreadsheets (CSV/Google Sheets) into the engine.</li>
<li><b>Custom editors</b>: a “create enemy wave” button, a quest editing window.</li>
<li><b>Validation</b>: scanning levels for errors (unreachable chests, missing save points).</li>
<li><b>Debug visualisation</b>: drawing AI sight cones and sound radii in the editor.</li></ul>
<h3>User-friendly</h3>
<p>The users are other designers: clear button names, sensible defaults, never losing data, a short guide. Watch them use it for the first time.</p>
<h3>Measuring value</h3>
<p>Time saved = (old time − new time) × number of uses. A tool that takes 2 days to build, saves 10 minutes per use and is used 100 times pays for itself very quickly.</p>`,
    takeaways: ["Repetitive, error-prone work is a tool candidate", "A tool's users are other designers", "Measure time saved to prioritise"],
    exercise: "Pick a repetitive task in the design workflow. Write a tool spec (inputs, outputs, interface, error cases) and calculate the time saved. If you can, build a first version.",
    quiz: [
      { q: "The best candidate for a tool?", o: ["A one-off task", "A task that repeats often and is error-prone", "A fun task", "An art task"], e: "That's where a tool saves the most." },
      { q: "A 2-day tool saving 10 minutes × 100 uses. Conclusion?", o: ["Not worth it", "Worth it, saves ~16 hours", "Can't be measured", "Break-even"], e: "1,000 minutes ≈ 16.7 hours, nearly double the cost to build." }
    ],
    practice: {
      ex: { title: "Spec: “Import the enemy table from Google Sheets”", html: `<p>Input: a sheet link (ID, health, damage, prefab). Output: a ScriptableObject per enemy. Interface: 1 “Sync” button + a results log. Errors: duplicate ID → red warning, no overwrite; missing prefab → skip that row. Savings: 15 minutes × 3 times/week × 40 weeks = 30 hours.</p>` },
      steps: ["Choose a repetitive task and time it now", "Write the inputs, outputs and interface", "Write the error cases", "Calculate the time saved"],
      fields: [["Repetitive task and current time", ""], ["Tool spec", ""], ["Error cases", ""], ["Time saved", ""]],
      check: ["Never loses data on error", "A minimal interface for designers", "Has a time-saved figure"]
    }
  },
  ld1: {
    time: "45 min",
    title: "Holding the vision during production",
    summary: "One-page vision documents, regular reviews, and how to decide with incomplete information.",
    goals: ["Write a one-page vision document", "Run regular build reviews", "Make decisions within a framework"],
    body: `
<h3>The one-page vision document</h3>
<p>The game in one sentence · the player's emotions · 3–5 pillars · the audience · what the game is <b>not</b>. Pin it where the whole team can see it and reread it at every review.</p>
<h3>Regular build reviews</h3>
<p>The whole team plays the new build every 1–2 weeks. The question: is this build closer to or further from the vision than last week's? Note 3 good things, 3 things to fix, and who owns each.</p>
<h3>Deciding with incomplete information</h3>
<ul><li>Reversible decisions → decide fast, try, measure.</li>
<li>Hard-to-reverse decisions (engine, genre, major scope) → gather more data, prototype.</li>
<li>Record the reasoning behind decisions so they aren't argued again from scratch later.</li></ul>`,
    takeaways: ["The vision fits on one page anyone can read", "Regular build reviews against the vision", "Separate reversible and irreversible decisions"],
    exercise: "Write a one-page vision document for a game, a build review plan for 8 weeks, and record one hard decision with the framework: context, options, decision, reasoning, how to reverse it.",
    quiz: [
      { q: "Switching engines mid-project is which kind of decision?", o: ["Easy to reverse, decide fast", "Hard to reverse, needs data and prototypes", "Unimportant", "One for QA to decide"], e: "The cost of switching back is huge." },
      { q: "Why record the reasoning behind decisions?", o: ["To assign blame", "To avoid re-arguing from scratch and help newcomers understand", "A legal requirement", "It isn't needed"], e: "Decision records are the team's memory." }
    ],
    practice: {
      ex: { title: "Recording a decision", html: `<p><b>Context:</b> online co-op would take 40% of the remaining programming time. <b>Options:</b> keep it / switch to local co-op / cut it. <b>Decision:</b> local co-op. <b>Reasoning:</b> the “play with friends” pillar survives and the cost drops by 70%. <b>Reversal:</b> add online after launch if revenue hits its target.</p>` },
      steps: ["Write a one-page vision document", "Schedule 8 weeks of build reviews", "Choose a hard decision", "Record it using the 5-part framework"],
      fields: [["Vision document", ""], ["Build review plan", ""], ["Decision record", ""]],
      check: ["The vision has an “is not” section", "Build reviews have owners for actions", "The decision has a way to reverse it"]
    }
  },
  ld2: {
    time: "40 min",
    title: "Leading and growing a design team",
    summary: "Delegating, 1-on-1s, feedback that helps people grow, and a safe environment to try and fail.",
    goals: ["Delegate by level of ownership", "Run effective 1-on-1s", "Give feedback that develops people"],
    body: `
<h3>Delegating by level of ownership</h3>
<p>Juniors: give concrete tasks with examples. Designers: give problems and let them propose solutions. Seniors: give goals and let them define the problem. Over-detailed tasks bore strong people; overly open ones panic newcomers.</p>
<h3>1-on-1s</h3>
<p>A regular 30 minutes that belong to <b>the other person</b>: what's blocking them, what they want to learn, how they feel about the project. Don't turn it into a status meeting.</p>
<h3>Feedback that develops people</h3>
<ul><li>Specific: cite an example from recent work.</li><li>Forward-looking: what to try next time.</li>
<li>Praise in public, give criticism in private.</li><li>Ask before telling: “how do you feel about this part?”</li></ul>
<h3>Safe to fail</h3>
<p>If failure is punished, people stop trying new ideas. Leads share their own failures first.</p>`,
    takeaways: ["Delegate according to the person's ability", "A 1-on-1 belongs to the other person", "Feedback that's specific, forward-looking and private"],
    exercise: "Write a development plan for 3 hypothetical designers (junior, mid, senior): how you delegate to each, next month's 1-on-1 topics, and a sample piece of feedback for each.",
    quiz: [
      { q: "What should you hand a Senior Designer?", o: ["A detailed list of steps", "A goal, letting them define the problem", "Data entry", "Nothing"], e: "Strong people need room to define the problem." },
      { q: "A 1-on-1 should focus on?", o: ["Status reports", "The other person's blockers, growth and feelings", "The release schedule", "Salary reviews"], e: "Progress already has other channels." }
    ],
    practice: {
      ex: { title: "Sample feedback", html: `<p>“In last week's crafting system spec, the edge cases were really thorough (for example, the full inventory). The purpose section was still vague, though: it didn't say which pillar the feature serves. Next time, try writing the purpose before the rules, and we'll go over it together.”</p>` },
      steps: ["Describe 3 hypothetical designers", "Write how you'd delegate to each", "Plan next month's 1-on-1 topics", "Write sample feedback following the principles"],
      fields: [["3 designers and how you delegate", ""], ["1-on-1 topics", ""], ["3 pieces of sample feedback", ""]],
      check: ["Clearly different levels of delegation", "Feedback has concrete examples and looks forward", "1-on-1s aren't status reports"]
    }
  },
  ld3: {
    time: "40 min",
    title: "Working with producers, publishers and marketing",
    summary: "Negotiating scope, product roadmaps, and presenting design to people who don't do design.",
    goals: ["Negotiate scope with options", "Build a product roadmap", "Present to people outside the craft"],
    body: `
<h3>Negotiate with options</h3>
<p>Instead of “we can't do it”, offer 2–3 options: do it fully and slip 3 weeks; do a reduced version on time; cut feature X to keep Y. Spell out the trade-off of each. Decision-makers need options, not refusals.</p>
<h3>Product roadmaps</h3>
<p>Split by milestone (prototype, vertical slice, alpha, beta, launch), each with measurable done criteria and the biggest risk to resolve.</p>
<h3>Talking to people outside the craft</h3>
<ul><li>Publishers care about: audience, risk, cost, what's different.</li>
<li>Marketing cares about: shareable moments, visuals, a short description.</li>
<li>Use gameplay video, little jargon, and talk about how players feel.</li></ul>`,
    takeaways: ["Offer options with trade-offs, not just refusals", "Every milestone has measurable criteria", "Speak to what the listener cares about"],
    exercise: "Write a 3-option proposal for this situation: the publisher wants a PvP mode added 2 months before launch. Include a revised roadmap and a 5-line summary for marketing.",
    quiz: [
      { q: "When asked to add a big feature close to a deadline, the best approach?", o: ["Refuse outright", "Offer 2–3 options with trade-offs", "Agree and work overtime", "Stay silent"], e: "Decision-makers need clear options." },
      { q: "What does marketing usually care about most?", o: ["Damage formulas", "Shareable moments and a short description", "Code structure", "Economy spreadsheets"], e: "That's what they use to talk about the game." }
    ],
    practice: {
      ex: { title: "3 options for PvP", html: `<ol><li><b>Full</b>: ranked PvP, launch slips 6 weeks.</li><li><b>Reduced</b>: unranked 1v1 PvP, on time, 2 side levels cut.</li><li><b>Post-launch</b>: PvP in the month-2 update, used as the season 1 launch event.</li></ol>` },
      steps: ["Write 3 options with trade-offs", "Recommend the option you'd choose and why", "Revise the roadmap for that option", "Write a 5-line summary for marketing"],
      fields: [["3 options and trade-offs", ""], ["Chosen option and reasoning", ""], ["Revised roadmap", ""], ["Summary for marketing", ""]],
      check: ["Each option has a cost and a risk", "The recommendation's reasoning ties to the vision", "The summary avoids design jargon"]
    }
  }
});
