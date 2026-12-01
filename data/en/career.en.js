// English content: getting a job (cr1–cr4) and timed design tests (dt1–dt6).
window.GD_EN = window.GD_EN || {};

GD_EN.career = {
  cr1: {
    time: "50 min",
    title: "A game designer's portfolio and CV",
    summary: "Recruiters read a portfolio in a few minutes. Show them how you think, not just the finished product.",
    goals: ["Choose and order projects for a portfolio", "Write case studies as problem → decision → result", "Write a one-page CV for the role you're applying to"],
    body: `
<h3>What do portfolio readers do?</h3>
<p>Recruiters usually skim very quickly: they look at the front page, open one project and read a few paragraphs. So: <b>put your best project first</b>, and give each project a one-line summary and a clear cover image.</p>
<h3>Choosing projects</h3>
<ul><li>3–5 deep projects matching the role you're applying for. Systems designers need spreadsheets and specs; level designers need playable levels.</li>
<li>Small finished games, mods, game jams and game analyses all count.</li>
<li>For team projects, state clearly <b>which part you did</b>.</li></ul>
<h3>Case study: a 5-part structure</h3>
<ol><li><b>Context</b>: the project, your role, the time, the tools.</li><li><b>Problem</b>: the specific design challenge.</li>
<li><b>Process</b>: the options you tried, diagrams, drafts.</li><li><b>Decision and result</b>: what you chose, why, what you measured.</li><li><b>Lessons</b>: what you'd do differently.</li></ol>
<h3>A one-page CV</h3>
<ul><li>At the top: your name, the role you want, your portfolio link, your email.</li>
<li>Experience and projects: each line starts with a verb + a result (“Designed 12 levels; level 3 completion rose from 60% to 85% after 2 playtest rounds”).</li>
<li>Skills and tools: only list what you can really use.</li>
<li>Rewrite the summary for each role, using the exact keywords from the job ad.</li></ul>
<h3>Common mistakes</h3>
<p>Portfolios full of pretty images with no reasoning; projects that don't state your role; broken links; 10-minute videos without timestamps; CVs listing “hard-working, eager to learn” instead of results.</p>`,
    takeaways: ["Best project first, each with a one-line summary", "Case studies show how you think", "A one-page CV where each line is verb + result"],
    exercise: "Choose 3 portfolio projects for the specialisation you're studying, write one full case study using the 5-part structure, and write a one-page CV for a real game designer job ad you've found.",
    quiz: [
      { q: "Which part of a case study shows most clearly how you think?", o: ["The cover image", "The process and the reasoned decisions", "The project name", "The list of tools"], e: "Recruiters want to see how you weigh and choose." },
      { q: "Which CV line is better?", o: ["Hard-working, eager to learn", "Designed 12 levels; level 3 completion rose from 60% to 85%", "Can use a computer", "Have loved games since childhood"], e: "Verb + a measurable result." }
    ],
    practice: {
      ex: { title: "A project summary on the portfolio front page", html: `<p><b>Abandoned Factory</b> · Level designer (solo) · 3 weeks · Unreal Engine 5</p><p>A 10-minute shooter level that teaches players to use height. After 2 playtest rounds with 8 people, the average time stuck in the main workshop dropped from 90 to 20 seconds thanks to moving the lights and adding a climbing route.</p>` },
      steps: ["List every project you have and choose the 3 most relevant", "Write a one-line summary + role for each project", "Write one full case study using the 5-part structure", "Find a job ad and write a one-page CV for it", "Have someone skim your portfolio for 2 minutes, then describe it back"],
      fields: [["The 3 projects chosen: name · role · one-line summary", ""], ["Case study: context", ""], ["Case study: problem", ""], ["Case study: process", ""], ["Case study: decision and result", ""], ["Case study: lessons", ""], ["One-page CV (paste your draft)", ""], ["What did the 2-minute skimmer remember?", ""]],
      check: ["Every project states your role", "The case study has at least one result figure", "The CV uses the job ad's keywords", "The skimmer remembered the first project"]
    }
  },
  cr2: {
    time: "45 min",
    title: "Game designer interviews",
    summary: "The usual interview rounds, common questions, and how to answer with real examples.",
    goals: ["Know the common hiring rounds", "Answer behavioural questions with STAR", "Analyse a game on the spot in an interview"],
    body: `
<h3>The usual rounds</h3>
<ol><li><b>Screening</b>: CV + portfolio.</li><li><b>A short call</b> with recruiting: expectations, timing, salary.</li>
<li><b>Design test</b>: done at home over a few days or a few hours (see the Getting a job page).</li>
<li><b>Craft interview</b> with designers/leads: discussing the test, analysing games, situational questions.</li>
<li><b>Culture / management interview</b>.</li></ol>
<p>The process varies by studio; ask in advance so you can prepare.</p>
<h3>Behavioural questions: the STAR framework</h3>
<p><b>S</b>ituation → <b>T</b>ask → <b>A</b>ction (what you did) → <b>R</b>esult. Example question: “Tell me about a time your design was challenged.”</p>
<h3>Common craft questions</h3>
<ul><li>What would you change in a game you've played recently? Why?</li><li>Analyse the core loop of our game.</li>
<li>How would you rebalance weapon X?</li><li>How do you know a feature has succeeded?</li>
<li>How do you handle a programmer saying your feature can't be done in time?</li></ul>
<h3>Analysing a game on the spot</h3>
<p>Use the framework you've learned: fantasy → core loop → systems → strengths → one concrete proposal with predicted consequences. Think aloud instead of silently searching for the perfect answer.</p>
<h3>Questions you should ask back</h3>
<p>What scope do designers own here? What does the design review process look like? What's the team's biggest challenge right now? How are newcomers onboarded?</p>`,
    takeaways: ["Ask about the studio's hiring process in advance", "Answer behavioural questions with STAR", "Game analysis: fantasy → loop → systems → proposal"],
    exercise: "Prepare 3 STAR stories from your projects, write answers to 5 common craft questions, and record yourself analysing a game for 5 minutes.",
    quiz: [
      { q: "STAR stands for?", o: ["Start, Try, Act, Repeat", "Situation, Task, Action, Result", "Story, Theme, Art, Rule", "Skill, Team, Aim, Review"], e: "Situation, task, action, result." },
      { q: "When asked “what would you change in game X”, a good answer has?", o: ["Whether you like it or not", "A concrete proposal with reasons and predicted consequences", "A story summary", "A review score"], e: "Interviewers are listening to how you reason." }
    ],
    practice: {
      ex: { title: "A STAR answer", html: `<p><b>S:</b> A 48-hour game jam, a team of 4. <b>T:</b> I owned the final boss design, and the programmer said only 6 hours were left. <b>A:</b> I cut it from 3 phases to 2, reused regular enemy attacks with longer telegraphs, and wrote a stats table in 30 minutes so the programmer could enter it right away. <b>R:</b> The boss was finished an hour early; 9/10 playtesters beat it within 3 attempts.</p>` },
      steps: ["Choose 3 real situations from your projects", "Write each one using STAR", "Write answers to 5 craft questions", "Choose a game, record a 5-minute analysis, listen back", "Write 3 questions you'd ask the employer"],
      fields: [["STAR story 1", ""], ["STAR story 2", ""], ["STAR story 3", ""], ["Answers to 5 craft questions", ""], ["Notes after listening to the recording", ""], ["3 questions for the employer", ""]],
      check: ["Each story has a concrete result", "Craft answers have reasons and consequences", "The 5-minute analysis has no silence longer than 10 seconds"]
    }
  },
  cr3: {
    time: "35 min",
    title: "Finding work and starting your career",
    summary: "Where to find openings, how to read job ads, building a network, and evaluating a job offer.",
    goals: ["Know the job-search channels", "Read job ads to see what studios really need", "Evaluate a job offer yourself"],
    body: `
<h3>Where to find openings</h3>
<ul><li><b>Studio careers pages</b> and popular job boards; filter for “game designer”, “level designer”, “game design intern”.</li>
<li><b>Communities</b>: game dev groups, forums, engine Discords, game jam events. Many roles are filled through referrals.</li>
<li><b>LinkedIn</b>: a profile with your portfolio link, posts about projects you've made.</li>
<li><b>Internships and entry roles</b>: QA, content entry and level builder are common ways in.</li></ul>
<h3>Reading job ads</h3>
<p>Separate three groups: <b>requirements</b> (usually tools, genre experience), <b>nice-to-haves</b>, and the <b>actual job description</b>. If you meet about 60–70% of the requirements, apply anyway. Note the keywords to use in your CV.</p>
<h3>The market</h3>
<p>The games market changes fast: there are hiring booms and periods of layoffs. Mobile, live ops and outsourcing (work-for-hire for foreign studios) often have more entry-level roles. Salaries and requirements vary widely between studios, cities and contract types: check the latest salary surveys and ask people in the job, rather than relying on one number online.</p>
<h3>Networking isn't asking for jobs</h3>
<p>Share your projects, give others feedback, take part in game jams. People recommend those they've seen work.</p>
<h3>Evaluating an offer</h3>
<p>Beyond salary: what you'll learn, who will mentor you, whether the product will ship, working hours, and who owns your personal projects under the contract.</p>`,
    takeaways: ["Many ways in: internships, QA, content entry, game jams", "Meeting 60–70% of the requirements is enough to apply", "Judge offers by learning and mentorship, not just salary"],
    exercise: "Find 5 game designer job ads, analyse the requirements and nice-to-haves, make a list of 10 shared keywords, and plan 30 days to close your biggest gap.",
    quiz: [
      { q: "You meet about 65% of the requirements. You should?", o: ["Not apply", "Apply anyway and highlight your strengths", "Lie to fill the gaps", "Wait 5 years"], e: "Job ads usually describe the ideal candidate." },
      { q: "Evaluating your first offer, what matters besides salary?", o: ["The colour of the company logo", "Learning opportunities, mentorship, whether the product ships", "The number of coffee machines", "Nothing"], e: "Your first job shapes your skills." }
    ],
    practice: {
      ex: { title: "Analysing a job ad", html: `<p><b>Requirements:</b> 1+ years designing mobile games, strong Excel, clear documentation. <b>Nice-to-have:</b> SQL, plays lots of RPGs. <b>Actual job:</b> balancing stats and designing live ops events.</p><p>→ Keywords: live ops, balancing, spreadsheets, events. Gap: no work experience yet → make up for it with an economy simulation project + a season plan in the portfolio.</p>` },
      steps: ["Find 5 job ads", "Split each into requirements / nice-to-haves / actual job", "Make a list of shared keywords", "Identify your biggest gap", "Plan 30 days to close the gap"],
      fields: [["Analysis of 5 job ads", ""], ["10 shared keywords", ""], ["Your biggest gap", ""], ["30-day plan (by week)", ""]],
      check: ["All 5 ads, split into 3 groups", "The plan has a concrete output each week", "The gap is covered by a portfolio project"]
    }
  },
  cr4: {
    time: "40 min",
    title: "How to do a design test",
    summary: "Read the brief, cut the scope, present clearly and submit on time: tests grade how you work, not just your ideas.",
    goals: ["Read and analyse a design test brief", "Budget your time and cut the scope", "Present a submission that's easy to grade"],
    body: `
<h3>What does a design test grade?</h3>
<ul><li>Understanding the brief and answering <b>the right question</b>.</li><li>Thinking: reasoning, weighing options.</li>
<li>Communication: clear documents the grader can read quickly.</li><li>Craft: numbers, edge cases, feasibility.</li><li>Time management: on time, in the right format.</li></ul>
<h3>The process</h3>
<ol><li><b>Read the brief twice</b>, underline the deliverables and limits (page count, format).</li>
<li><b>Write down assumptions</b> where the brief is vague (“I'm assuming a mobile game with 5-minute sessions”).</li>
<li><b>Split your time</b>: 15% understanding the brief, 60% designing, 25% presenting and reviewing.</li>
<li><b>Cut the scope</b>: one idea done in depth beats three done superficially.</li>
<li><b>Presentation</b>: the first page summarises the whole proposal; images and tables instead of text; numbered sections.</li></ol>
<h3>Don't</h3>
<p>Don't exceed the page limit, don't skip parts the brief asks for, don't turn the brief into the game you'd rather make, and don't use the studio's assets for other purposes.</p>
<p>The <a href="#/di-lam">Getting a job</a> page has 6 timed practice briefs.</p>`,
    takeaways: ["Answer the question the brief asks", "State assumptions when the brief is vague", "A summary first page, one idea in depth"],
    exercise: "Do one practice brief on the Getting a job page within its exact time limit. Then grade yourself against its rubric and write down 3 things you'd do differently.",
    quiz: [
      { q: "The brief is vague about the platform. What should you do?", o: ["Ignore it", "State your assumption at the start", "Design for every platform", "Keep asking"], e: "Clear assumptions help graders understand the context of your answer." },
      { q: "The first page of a submission should be?", o: ["A thank-you note", "A summary of the whole proposal", "A long table of contents", "A pretty image"], e: "Graders read the first page most carefully." }
    ],
    practice: {
      ex: { title: "A sample summary page", html: `<p><b>Brief:</b> Design a feature that raises day-7 retention for a farming game.</p><p><b>Assumptions:</b> mobile, players aged 25–40, 5–8-minute sessions.</p><p><b>Proposal:</b> “The Weekend Market” – every Saturday a market opens selling rare seeds, which requires preparing goods from Monday. <b>Why:</b> it creates a week-long goal. <b>Measured by:</b> D7, the Saturday return rate. <b>Risk:</b> players are busy at weekends → the market stays open for 48 hours.</p>` },
      steps: ["Choose a practice brief on the Getting a job page", "Read it twice and underline the deliverables", "Write down assumptions and split your time", "Do it within the time limit", "Grade yourself against the rubric and write 3 things you'd do differently"],
      fields: [["The brief chosen and its deliverables", ""], ["Assumptions", ""], ["Time plan", ""], ["Self-grading against the rubric", ""], ["3 things you'd do differently", ""]],
      check: ["Done within the time limit", "Has a summary page", "Self-graded against the brief's rubric"]
    }
  }
};

GD_EN.designTests = {
  dt1: {
    title: "Add a mechanic to a puzzle game", area: "Systems / Level",
    brief: "A box-pushing grid puzzle game has 40 levels. Players have mastered it by level 20 and are getting bored. Design ONE new mechanic for levels 21–40.",
    deliver: ["The mechanic statement and detailed rules", "4 sample levels teaching the mechanic in 4 steps (draw the grid as text or an image)", "How the mechanic combines with the existing ones", "Risks and how to test them through playtesting"],
    rubric: ["The mechanic is clear and can be written as rules", "It combines with the old mechanics to create new solutions", "The 4 levels follow introduce – practise – combine – test", "Readable presentation with images"]
  },
  dt2: {
    title: "Rebalance 6 weapons", area: "Combat / Systems",
    brief: "Match data shows the Carbine is picked in 55% of matches and the Sniper Rifle in 3%. Stats: Carbine (DMG 22, 6 shots/second, 15 m range), SMG (DMG 14, 10/second, 25 m), Assault Rifle (DMG 30, 5/second, 40 m), Sniper (DMG 100, 0.8/second, 100 m), Shotgun (DMG 8×8 pellets, 1.2/second, 8 m), Pistol (DMG 25, 3/second, 30 m). Players have 100 health. Propose changes.",
    deliver: ["An analysis of why the Carbine is strong and the Sniper weak (with DPS/TTK calculations)", "A new stats table", "The reason for each change", "The metrics you'll track after the update"],
    rubric: ["Uses calculations, not just gut feeling", "Small changes, each with a reason", "Keeps each weapon's identity", "Has a plan to measure after the update"]
  },
  dt3: {
    title: "Block out a 5-minute level", area: "Level",
    brief: "Design a 5-minute level for a third-person action game: the player must get into a radio station on a hill, with 2 groups of enemies and one secret.",
    deliver: ["A scaled top-down map", "The critical path, side paths and the secret", "Enemy positions and how the player can approach them", "The emotional rhythm over time", "How players are guided without arrows"],
    rubric: ["The map is scaled and clearly annotated", "There are several ways to approach the fights", "The rhythm has tension and rest", "Guidance through light, landmarks and layout"]
  },
  dt4: {
    title: "A feature to raise day-7 retention", area: "Monetization / LiveOps",
    brief: "A mobile farming game has D1 45% and D7 9%. Design a feature that raises D7 without selling power.",
    deliver: ["A diagnosis of why D7 is low", "A description of the feature and its loop", "Rewards and pacing", "Metrics and how to A/B test it", "Risks"],
    rubric: ["The diagnosis is based on the data", "The feature targets days 2–7", "No dark patterns", "A concrete A/B test plan"]
  },
  dt5: {
    title: "A side quest with a choice", area: "Narrative / Quest",
    brief: "Write a 15-minute side quest for a fantasy RPG, set in a fishing village. The quest must contain at least one moral choice and one consequence that appears later.",
    deliver: ["A 5-part summary: hook, objective, twist, reward, resolution", "A branch diagram", "8–12 sample dialogue lines with IDs", "The delayed consequence", "Sequence-breaking cases"],
    rubric: ["The hook is tied to a specific character", "The choice is genuinely hard", "Dialogue is short and has a voice", "Handles sequence breaks"]
  },
  dt6: {
    title: "Redesign the inventory screen", area: "UX / UI",
    brief: "Players complain the inventory is hard to use: it takes 6 taps to equip an item, stats can't be compared, and you can't tell which items are newly picked up. Redesign it.",
    deliver: ["The old and new flows (tap counts)", "Wireframes of the main screens", "States: new item, can't equip, inventory full", "How you'd test it with players"],
    rubric: ["A clear reduction in taps", "A visual stat comparison", "All the special states are covered", "A usability test plan"]
  }
};
