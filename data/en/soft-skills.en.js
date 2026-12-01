// English content: professional skills (sk1–sk6).
window.GD_EN = window.GD_EN || {};

GD_EN.softSkills = {
  sk1: {
    time: "60 min",
    title: "Git and GitHub for game designers",
    summary: "Version control for documents, data tables and prototypes; collaborating through branches and pull requests.",
    goals: ["Understand repos, commits, branches and pull requests", "Use GitHub Desktop without the command line", "Handle large files and conflicts"],
    body: `
<h3>Why do designers need Git?</h3>
<p>Studios keep everything in version control: code, data tables, levels, documents. Knowing Git lets you edit game data yourself, go back to an old version when you break something, and work alongside programmers without overwriting each other. A portfolio on GitHub is also how recruiters look at your prototypes.</p>
<h3>Core concepts</h3>
<ul><li><b>Repository (repo)</b>: a project folder with a history of changes.</li>
<li><b>Commit</b>: a “snapshot” of changes, with a message describing them.</li>
<li><b>Branch</b>: a separate line of work that doesn't affect the main version (<code>main</code>).</li>
<li><b>Pull request (PR)</b>: a request to merge your branch into the main version, so others can review and comment.</li>
<li><b>Merge</b>: combining branches. <b>Conflict</b>: two people edited the same place and someone must choose which to keep.</li>
<li><b>Push / Pull</b>: send your changes up to GitHub / bring other people's changes down.</li></ul>
<h3>The daily workflow</h3>
<ol><li>Pull to get the latest version.</li><li>Create a branch: <code>design/balance-weapons</code>.</li><li>Edit, commit often with clear messages: “Reduce fire axe damage 4 → 3”.</li><li>Push and open a pull request explaining why.</li><li>Someone reviews it and merges it into <code>main</code>.</li></ol>
<h3>The minimum commands (if you use the command line)</h3>
<pre>git clone &lt;repo-link&gt;
git checkout -b design/balance-weapons
git add data/weapons.csv
git commit -m "Reduce fire axe damage 4 → 3"
git push -u origin design/balance-weapons</pre>
<p>Not comfortable with the command line? Use <b>GitHub Desktop</b>: every step above is a button.</p>
<h3>Notes specific to games</h3>
<ul><li>Use <b>Git LFS</b> for large files (images, audio, models), or the repo becomes enormous.</li>
<li>Use a template <code>.gitignore</code> for Unity/Unreal so temporary folders (Library, Intermediate) aren't pushed.</li>
<li>Binary level and prefab files are very hard to merge when they conflict: tell the team before editing them (“lock the file”).</li>
<li>Write documents in Markdown (.md) in the repo: line-by-line history is easy to see.</li>
<li>Many large studios use Perforce instead of Git; the concepts are similar (changelist ≈ commit).</li></ul>`,
    takeaways: ["Small commits, with messages that say what changed and why", "Work on branches, merge through pull requests", "Large files go in Git LFS; announce before editing binary files"],
    exercise: "Create a GitHub repo for your design portfolio: add a README introducing yourself and a docs/ folder with a .md document (for example, work downloaded from this site), create a branch that edits the document, open a pull request and merge it yourself.",
    quiz: [
      { q: "What is a pull request for?", o: ["Downloading a game", "Proposing to merge a branch into the main version so others can review it", "Deleting a repo", "Creating an account"], e: "A PR is where changes are discussed and reviewed before merging." },
      { q: "Why do game projects need Git LFS?", o: ["To run faster", "To manage large files such as images, audio and models", "To write code", "It's required for Markdown"], e: "Plain Git stores every version of large files, bloating the repo." }
    ],
    practice: {
      ex: { title: "A good pull request from a designer", html: `<p><b>Title:</b> Melee weapon balance (v0.4)</p><p><b>Description:</b> The fire axe is +1 above the cost curve → damage reduced 4 → 3. The stun hammer is −1.5 below the curve → stun time increased 0.5 → 0.8 seconds. Playtested 3 matches; regular enemy TTK went from 6.2 → 7.0 seconds.</p><p><b>Files:</b> <code>data/weapons.csv</code>, <code>docs/combat-balance.md</code></p>` },
      steps: ["Create a GitHub account and install GitHub Desktop", "Create a portfolio repo with a README", "Add a document to docs/ and commit", "Create a branch, edit the document, open a pull request", "Merge and check the commit history"],
      fields: [["Link to your repo", "https://github.com/…"], ["README content", ""], ["The pull request description you wrote", ""], ["Difficulties you hit and how you solved them", ""]],
      check: ["The repo has a clear README", "Commit messages say what changed", "Completed the full branch → PR → merge cycle"]
    }
  },
  sk2: {
    time: "45 min",
    title: "Communicating in a game team",
    summary: "Write clear messages, run good meetings, give and receive feedback, and say “no” without causing offence.",
    goals: ["Write work messages with enough context", "Give feedback using Situation – Behaviour – Impact", "Handle design disagreements"],
    body: `
<h3>Who are you talking to?</h3>
<ul><li><b>Programmers</b> need: precise rules, edge cases, priority.</li>
<li><b>Artists / animators</b> need: what the player must see, the emotion, visual references.</li>
<li><b>Producers</b> need: scope, risks, time, dependencies.</li>
<li><b>QA</b> needs: what correct behaviour is, so they know what's a bug.</li></ul>
<h3>Work messages: Context – Request – Deadline</h3>
<p>Bad: “Can you take another look at the door?”<br>Good: “The door in level 3 (the storeroom) opens before the player has the red key. By design it should need the key (spec section 4.2). Could you fix it before Friday's build?”</p>
<h3>Effective meetings</h3>
<ul><li>Send the goal and documents before the meeting.</li><li>Open with the question that needs deciding.</li><li>Close with: what was decided, who does it, by when. Send short notes.</li></ul>
<h3>Feedback: Situation – Behaviour – Impact</h3>
<p>“In yesterday's playtest (situation), the boss attacked continuously with no breaks (behaviour), and 4/5 players gave up in phase 2 (impact).” Talk about the work and the data, not the person.</p>
<h3>Receiving feedback and disagreeing</h3>
<ul><li>Ask questions to understand the problem they see; don't defend straight away.</li><li>Argue with pillars and playtest data, not personal taste.</li><li>When you can't agree: propose a small experiment and let the result decide.</li>
<li>Say “no” with options: “We can do it, but feature X would have to slip. Which would you prioritise?”</li></ul>
<h3>Working remotely</h3>
<p>Write more than you talk. Record decisions in documents, not only in chat messages. Use images and short videos instead of long paragraphs.</p>`,
    takeaways: ["Message = context + request + deadline", "Feedback as Situation – Behaviour – Impact", "Resolve disagreements with pillars, data and experiments"],
    exercise: "Rewrite 3 vague messages clearly (to a programmer, an artist, a producer), write one piece of feedback using Situation – Behaviour – Impact, and one “no” answer that offers options.",
    quiz: [
      { q: "What does a good work message need?", o: ["To be very short", "Context, a specific request and a deadline", "Lots of emojis", "To be sent to the whole company"], e: "The recipient can act on it immediately without asking back." },
      { q: "When a design disagreement can't be settled, you should?", o: ["Let the loudest person win", "Propose a small experiment and let the result decide", "Drop the feature", "Tell the boss immediately"], e: "Playtest data is more objective than opinions." }
    ],
    practice: {
      ex: { title: "Rewriting a message to an artist", html: `<p><b>Before:</b> “The boss doesn't look cool enough.”</p><p><b>After:</b> “The Bridge Keeper boss needs to be readable from a distance: players must clearly see the right arm raised 0.8 seconds before the horizontal slash (spec section 2). Right now the arm is hidden by the cloak from the default camera angle. I've attached a screenshot and 2 references. Could it be adjusted before Tuesday's review?”</p>` },
      steps: ["Rewrite 3 vague messages using context – request – deadline", "Write 1 piece of feedback using Situation – Behaviour – Impact", "Write 1 refusal that offers options", "Write sample meeting notes in 5 lines"],
      fields: [["Message to a programmer", ""], ["Message to an artist", ""], ["Message to a producer", ""], ["Feedback using the model", ""], ["A refusal with options", ""], ["Sample meeting notes", "Decision · owner · deadline"]],
      check: ["Each message is enough for the recipient to act on", "Feedback is about behaviour and data, not the person", "The notes have decisions, owners and deadlines"]
    }
  },
  sk3: {
    time: "50 min",
    title: "Writing a GPD: the game pitch document",
    summary: "A 1–3 page Game Pitch Document that convinces others the idea is worth making.",
    goals: ["Know the structure of a GPD", "Write a logline and the unique selling points", "Present risks and scope honestly"],
    body: `
<h3>How is a GPD different from a GDD?</h3>
<p>A <b>GPD (Game Pitch Document)</b> is for <b>selling the idea</b>: short, compelling, answering “why should this game be made”. Readers: publishers, investors, leads, game jam judges. A <b>GDD</b> is for <b>making the game</b>: detailed, for the production team. Write the GPD first; write the GDD once it's approved.</p>
<h3>GPD structure (1–3 pages)</h3>
<ol><li><b>Title + logline</b>: a one-sentence description. “A management game about running a tea house on the back of a giant turtle travelling between worlds.”</li>
<li><b>Quick facts</b>: genre, platforms, audience, length, business model.</li>
<li><b>Fantasy</b>: who the player gets to be, how they feel.</li>
<li><b>Core loop</b>: a 3–5 step diagram.</li>
<li><b>Hooks / USPs</b>: 2–3 things no game has done, or has done this way.</li>
<li><b>Reference games</b>: “X meets Y” and what's different.</li>
<li><b>Visual style</b>: 3–6 reference images or concepts.</li>
<li><b>Scope</b>: team, time, key milestones.</li>
<li><b>Risks and mitigations</b>.</li></ol>
<h3>Writing a logline</h3>
<p>Formula: <i>A [genre] where the player [does what] to [goal], but [twist]</i>. Read it aloud: if the listener asks “and then what?”, that's good; if they ask “what does that mean?”, it isn't clear yet.</p>
<h3>Common mistakes</h3>
<ul><li>A long story synopsis that never says what the player <b>does</b>.</li><li>A long feature list instead of 2–3 differentiators.</li><li>Scope that's unrealistic for a small team.</li><li>Hiding risks: readers will find them and lose trust.</li></ul>`,
    takeaways: ["A GPD sells the idea, a GDD makes the game", "A one-sentence logline that makes listeners want more", "Be honest about scope and risk"],
    exercise: "Write a 1–2 page GPD for your game idea using the 9 sections. Download it, have someone read it for 2 minutes, then ask them to describe the game in one sentence.",
    quiz: [
      { q: "Who is the main reader of a GPD?", o: ["A programmer building a feature", "Publishers, investors and leads deciding whether to make it", "Players", "QA"], e: "A GPD helps decision-makers see the idea's value." },
      { q: "The most common GPD mistake is?", o: ["Being too short", "A long story synopsis without saying what the player does", "Including images", "Listing risks"], e: "Readers need to understand the play experience." }
    ],
    practice: {
      ex: { title: "A short GPD: “Tea House on a Turtle”", html: `<p><b>Logline:</b> A relaxing management game where you run a tea house on the back of a giant turtle, serving guests from each world it passes through, but the guests themselves decide where the turtle goes next.</p><p><b>Facts:</b> management / cozy · PC, Switch · 15–35-year-olds who like gentle games · 10–15 hours · one-time purchase.</p><p><b>Core loop:</b> Welcome guests → brew tea to their taste → hear their stories, receive seeds → grow new ingredients → the turtle reaches a new world.</p><p><b>Hooks:</b> (1) The tea house moves; each world has its own guests and ingredients. (2) The guests' stories decide the route.</p><p><b>Scope:</b> 4 people, 14 months. <b>Risk:</b> world content is expensive → every world shares one framework, swapping only the palette and the guests.</p>` },
      steps: ["Write the logline using the formula and read it aloud to someone", "Fill in the quick facts and the fantasy", "Draw the core loop and pick 2–3 hooks", "Write the scope and risks honestly", "Download it and have someone read it for 2 minutes"],
      fields: [["Title and logline", ""], ["Quick facts (genre · platforms · audience · length · business model)", ""], ["Fantasy", ""], ["Core loop", ""], ["Hooks (2–3)", ""], ["Reference games", ""], ["Visual style (description or image links)", ""], ["Scope: team, time, milestones", ""], ["Risks and mitigations", ""]],
      check: ["A reader can describe the game in one sentence", "It says clearly what the player does", "The scope suits the team", "At least 2 risks with mitigations"]
    }
  },
  sk4: {
    time: "50 min",
    title: "Presenting and making PowerPoint slides",
    summary: "Build a pitch or design presentation: structure, slides, rehearsal and answering questions.",
    goals: ["Build a presentation's structure", "Design slides with one idea each", "Rehearse and handle questions"],
    body: `
<h3>Two kinds of presentation designers often give</h3>
<ul><li><b>Pitch</b>: persuading people to approve an idea (based on the GPD).</li>
<li><b>Design report</b>: presenting a feature, playtest results or proposed changes to the team.</li></ul>
<h3>A 10-slide pitch structure</h3>
<ol><li>Title + logline + your single best image</li><li>Problem / opportunity: why now, and for whom</li><li>Fantasy and emotion</li><li>Core loop (diagram)</li><li>Gameplay: a 15–30-second video or GIF</li><li>What's different</li><li>Visual style</li><li>Market and reference games</li><li>Team, scope, roadmap</li><li>The ask: what you need from the audience</li></ol>
<h3>Slide design principles</h3>
<ul><li><b>One idea per slide.</b> The slide title is a conclusion (“Players quit at level 3 because they can't see the door”), not a label (“Playtest results”).</li>
<li>Little text: about 6 lines at most, font size ≥ 24. Slides are for looking, speech is for listening.</li>
<li>Images, gameplay GIFs and diagrams instead of paragraphs.</li><li>One palette, one typeface, aligned edges.</li>
<li>Make key numbers big, with a comparison (before/after).</li></ul>
<h3>While speaking</h3>
<ul><li>Open with the most compelling thing (a gameplay moment), not “Hello, today I'm going to present…”.</li>
<li>Rehearse out loud at least 3 times, timed. Pitches are usually 5–10 minutes.</li><li>Look at your audience, don't read the slides.</li>
<li>Prepare backup slides for hard questions (economy, risk, cost).</li></ul>
<h3>Answering questions</h3>
<p>Hear the whole question → briefly restate it to make sure you understood → answer briefly → if you don't know, say so and promise to follow up. Hard questions aren't attacks; they're a sign the audience is interested.</p>`,
    takeaways: ["One idea per slide, titles are conclusions", "Images and gameplay instead of text", "Rehearse aloud, time it, prepare backup slides for questions"],
    exercise: "Build a 10-slide outline for a pitch from your GPD (a conclusion title + content + image for each slide), turn it into a PowerPoint/Google Slides file, rehearse a 5-minute talk and record yourself once.",
    quiz: [
      { q: "The best slide title is?", o: ["“Playtest results”", "“Players quit at level 3 because they can't see the door”", "“Slide 5”", "No title needed"], e: "A conclusion title tells the audience the main point at once." },
      { q: "When you don't know the answer, you should?", o: ["Guess", "Say so honestly and promise to follow up", "Change the subject", "Skip the question"], e: "Honesty keeps trust." }
    ],
    practice: {
      ex: { title: "A 4-slide playtest report", html: `<ol><li><b>“40% of players quit at level 3”</b>: a big funnel chart.</li><li><b>“They can't see the door; the level isn't too hard”</b>: a heatmap + a 10-second clip.</li><li><b>“Proposal: move the door and add lighting”</b>: before/after images.</li><li><b>“Needs 2 days of level design, retest next week”</b>: the ask.</li></ol>` },
      steps: ["Write a 10-slide outline with conclusion titles", "Choose an image / GIF for each slide", "Build the file in PowerPoint or Google Slides", "Rehearse 3 times, timed", "Write 3 hard questions and your answers"],
      fields: [["10-slide outline (conclusion title · content · image)", ""], ["Opening (the first 30 seconds)", ""], ["Times of the 3 rehearsals", ""], ["3 hard questions and answers", ""], ["Link to the slide file (if any)", ""]],
      check: ["Each slide has only one idea", "Titles are conclusions", "Total time within 5–10 minutes", "Hard questions are prepared"]
    }
  },
  sk5: {
    time: "60 min",
    title: "Writing a complete GDD",
    summary: "The structure of a living Game Design Document: the overview, the systems, the content, and how to keep it current.",
    goals: ["Build a GDD structure for a whole game", "Write each section for the right reader", "Maintain the GDD as a living document"],
    body: `
<h3>What is a GDD and who is it for?</h3>
<p>A Game Design Document describes <b>how the whole game will be made</b>. Readers: the whole team (programming, art, audio, QA, production). Unlike the <i>Writing design documents</i> lesson (one feature), the GDD is the map of the whole game, linking to detailed specs.</p>
<h3>Suggested structure</h3>
<ol><li><b>Overview</b>: logline, pillars, audience, platforms, reference games (taken from the GPD).</li>
<li><b>Player experience</b>: a typical session from the player's point of view.</li>
<li><b>Core loop and meta loop</b>: diagrams.</li>
<li><b>Controls</b>: a button table for each platform.</li>
<li><b>Systems</b>: a one-page summary per system + links to detailed specs (combat, progression, economy…).</li>
<li><b>World and story</b>: setting, characters, chapter structure.</li>
<li><b>Content</b>: lists of levels, enemies, items (linked data tables).</li>
<li><b>Interface</b>: screen flows, wireframes.</li>
<li><b>Audio and visuals</b>: art direction, a link to the art bible.</li>
<li><b>Monetisation and operations</b> (if any).</li>
<li><b>Scope and milestones</b>: what's in / out of the first release.</li>
<li><b>Change history</b>.</li></ol>
<h3>Write for the reader</h3>
<ul><li>Start each section with a 2–3 line summary for skimmers.</li>
<li>Use tables, diagrams and images instead of long paragraphs.</li>
<li>Use precise words: “must” (mandatory), “should” (preferred), “may” (optional).</li>
<li>Keep numbers in data tables and only link to them from the GDD; avoid one number living in two different places.</li></ul>
<h3>A living document</h3>
<p>Use a wiki (Notion, Confluence, Google Docs with a table of contents, or Markdown in Git). Each section has an owner and an updated date. Keep a change history. An outdated GDD is worse than no GDD, because the team will follow wrong information.</p>`,
    takeaways: ["The GDD is the map of the whole game, linking to detailed specs", "Summaries up top, tables and diagrams instead of text", "Each section has an owner, an updated date and a history"],
    exercise: "Write a short GDD (5–10 pages) for the game in your GPD using the 12 sections. Give each section a 2–3 line summary; pick 1 system and write it up in full detail.",
    quiz: [
      { q: "The main difference between a GDD and a GPD?", o: ["The GDD is shorter", "The GDD is for making the game, the GPD for selling the idea", "They're the same", "The GPD is for programmers"], e: "The two documents serve different readers and purposes." },
      { q: "Why shouldn't the same number appear in several places in a GDD?", o: ["It wastes paper", "When one is changed, the other goes stale and the team doesn't know which to trust", "It's hard to read", "It doesn't matter"], e: "Keep a single source of truth: the data table." }
    ],
    practice: {
      ex: { title: "The “Player experience” section of a GDD", html: `<p><b>Summary:</b> A 20–30-minute session covers 2–3 rounds of guests and one change of world.</p><p>The player opens the game at the tea house early in the morning. The first two guests come from the Mushroom world and like bitter tea. The player brews tea, listens to their stories and is given a lantern-mushroom seed. After planting it in the garden behind the turtle's shell, the player looks at the map: the guests want to go to Misty Valley, and the player picks the direction. The session ends when the turtle arrives, opening a new world.</p>` },
      steps: ["Build a 12-section table of contents", "Write a 2–3 line summary for each section", "Pick 1 system and write it in full detail (use the spec template)", "Add a change history and section owners", "Download it and have someone else read it and question you"],
      fields: [["Overview (logline, pillars, audience, platforms)", ""], ["Player experience: a typical session", ""], ["Core loop and meta loop", ""], ["Controls", ""], ["Systems (a summary of each)", ""], ["The system written in detail", ""], ["World, story, content", ""], ["Interface, audio, visuals", ""], ["Scope, milestones, change history", ""]],
      check: ["Each section has a summary at the top", "At least one system is detailed down to edge cases", "Numbers aren't repeated in several places", "Has a change history"]
    }
  },
  sk6: {
    time: "45 min",
    title: "Using AI tools in design work",
    summary: "AI helps you think faster, draft, review and calculate; but design decisions and responsibility stay with you.",
    goals: ["Know which tasks AI helps with and which it doesn't", "Write prompts with enough context", "Verify results and use AI responsibly"],
    body: `
<h3>What AI helps with</h3>
<ul><li><b>Brainstorming</b>: list 20 variants of a mechanic, then you choose and develop them.</li>
<li><b>Drafting and editing</b>: sample dialogue, item descriptions, reorganising documents for clarity.</li>
<li><b>Reviewing specs</b>: ask “which edge cases is this spec still missing?”.</li>
<li><b>Calculations and spreadsheets</b>: writing formulas, simulating probability, explaining data.</li>
<li><b>Prototypes</b>: writing small pieces of code to try an idea quickly.</li></ul>
<h3>What AI can't do for you</h3>
<ul><li>The feel of <b>playtesting</b>: AI doesn't play your game.</li><li>Decisions based on the team's vision and pillars.</li><li>Understanding real players through observation.</li></ul>
<h3>Writing prompts with enough context</h3>
<p>Template: <b>Role + Context + Task + Constraints + Format</b>. Example: “You are a systems designer. A mobile RPG with 5-minute sessions. Suggest 5 ways to make the crafting system more meaningful. No selling power. Answer as a table: idea · benefit · risk.”</p>
<h3>Verification</h3>
<p>AI can get numbers wrong, invent game or document names, or offer ideas that are already overused. Check the maths, the sources and the originality yourself. You're responsible for everything you submit.</p>
<h3>Responsibility</h3>
<ul><li>Follow your studio's rules on AI tools; many forbid putting internal documents or unreleased source code into external services.</li>
<li>Respect copyright: don't generate content imitating someone else's specific work.</li>
<li>In your portfolio, state which parts had AI assistance.</li></ul>`,
    takeaways: ["AI is good at brainstorming, drafting, reviewing and calculating", "Prompt = role + context + task + constraints + format", "Always verify and follow studio rules"],
    exercise: "Pick a piece of your earlier work. Use an AI tool to (1) find missing edge cases and (2) suggest 10 mechanic variants. Record the prompts you wrote, the results, what you kept, what you dropped and why.",
    quiz: [
      { q: "Which task can AI NOT do for a designer?", o: ["Listing idea variants", "Feeling the game in playtests and deciding according to the team's vision", "Drafting dialogue", "Writing spreadsheet formulas"], e: "Playtesting and decisions are your responsibility." },
      { q: "Before putting work documents into an external AI tool, you need to?", o: ["Nothing", "Check your studio's confidentiality rules", "Translate them into English", "Remove the game's name"], e: "Many studios forbid sharing internal documents externally." }
    ],
    practice: {
      ex: { title: "A good prompt and how to use the result", html: `<p><b>Prompt:</b> “You are a meticulous game designer. Below is my parry mechanic spec (pasted). List up to 10 edge cases I haven't handled, one per line: situation · why it causes a bug · suggested handling.”</p><p><b>Result:</b> 10 cases. Kept 4 (parrying mid-dash, two attacks on the same frame, parrying a teammate's attack in PvP, lost connection). Dropped 6 because they don't apply to a single-player game or are already in the spec.</p>` },
      steps: ["Pick an earlier piece of work", "Write a prompt to find edge cases using the 5-part template", "Write a prompt asking for 10 mechanic variants", "Record the results, marking what you keep and drop with reasons", "Update the original work"],
      fields: [["The work you chose", ""], ["Prompt 1 and result", ""], ["Prompt 2 and result", ""], ["What you kept, what you dropped, and why", ""]],
      check: ["Prompts include role, context, task, constraints and format", "Results were filtered, not used verbatim", "Numbers or names mentioned were verified"]
    }
  }
};
