// English content: advanced player psychology on the main path.
// ps7, ps8 (stage 4, required for every specialisation) and ps9, ps10 (stage 6 "Becoming senior").
window.GD_EN = window.GD_EN || {};

GD_EN.lessons = GD_EN.lessons || {};
Object.assign(GD_EN.lessons, {
  // ───────────────────────── ps7 ─────────────────────────
  ps7: {
    time: "50 min",
    title: "Players are not alike: motivation, player types and segments",
    summary: "The Motivation lesson introduced Self-Determination Theory and player type models. This lesson goes further: use the Bartle model where it fits and know its limits, read the Quantic Foundry motivation model, split players by skill and by motivation, then design for several groups without blending them into something bland.",
    goals: [
      "Explain the Bartle model, where it came from and its limits",
      "Read a motivation profile as a set of levels, not a label",
      "Keep the skill axis and the motivation axis separate when analysing players",
      "Choose a way to serve several player groups without watering down the core experience"
    ],
    body: `
<h3>The phenomenon: the average says “fine”, but nobody feels fine</h3>
<p>A team has 200 people playtest an action RPG, then asks “how was the difficulty?” on a 1–5 scale (3 means just right). The average comes out at 3.3: almost just right. The team plans to leave it alone. But split apart, one group scores 2 (too easy, bored) and another scores 4.4 (too hard, giving up). No group feels it is just right. The average describes a player who does not exist.</p>
<p>This is why every designer needs <b>player segmentation</b>: dividing players into groups with different needs to see clearly what each group is experiencing.</p>

<h3>The Bartle model: useful, but an old map</h3>
<p>Richard Bartle (1996) wrote “Hearts, Clubs, Diamonds, Spades” from his experience running MUDs, multiplayer text-based role-playing games. He set out two axes: whether a player prefers <b>acting on</b> or <b>interacting with</b>, and whether they focus on the <b>world</b> or on <b>other players</b>. The four cells give four types:</p>
<table><tr><th></th><th>Focused on the world</th><th>Focused on players</th></tr>
<tr><td><b>Acting on</b></td><td>Achiever: points, levels, rare gear</td><td>Killer: winning, imposing on others</td></tr>
<tr><td><b>Interacting with</b></td><td>Explorer: secrets, how the world works</td><td>Socialiser: conversation, relationships</td></tr></table>
<p>Bartle also described how these types affect each other in the same world: for example, too many Killers drive Socialisers away. This is an idea well worth keeping: a multiplayer game is an <b>ecosystem</b>, and changing one group changes the others. In the book Designing Virtual Worlds (2003) he added another axis (deliberate or instinctive action), making eight types.</p>
<p><b>Limits to remember:</b></p>
<ul>
<li>The model came from MUD players' discussions, not from a measurement survey. Bartle himself has repeatedly pointed out that it was made for MUDs.</li>
<li>Four types implicitly assume each person belongs mainly to one type. Nick Yee's survey (2006) of online role-playing game players found that motivations do not exclude each other: one person can like both achievement and socialising.</li>
<li>There is no skill axis, and no story or creativity axis, which matter a great deal in single-player games.</li>
</ul>

<h3>The Quantic Foundry motivation model</h3>
<p>Quantic Foundry (Nick Yee and colleagues) built its model from online surveys of a very large number of players. The model has <b>12 motivations in 6 groups</b>:</p>
<table><tr><th>Group</th><th>Motivations</th><th>Players want</th></tr>
<tr><td>Action</td><td>Destruction · Excitement</td><td>Explosions, guns, fast pace, surprises</td></tr>
<tr><td>Social</td><td>Competition · Community</td><td>Beating others · playing together, chatting</td></tr>
<tr><td>Mastery</td><td>Challenge · Strategy</td><td>Hard moves, practice · thinking ahead, planning</td></tr>
<tr><td>Achievement</td><td>Completion · Power</td><td>Collecting everything · a character growing stronger</td></tr>
<tr><td>Immersion</td><td>Fantasy · Story</td><td>Being someone else · a good story</td></tr>
<tr><td>Creativity</td><td>Design · Discovery</td><td>Making, decorating · finding something new</td></tr></table>
<p>The most important point: each person's result is <b>a profile of 12 levels</b>, not a label. Two people who both “like challenge” can differ completely in how much they like story. When you use it, compare <b>the profile your game targets</b> with the profiles of real players, instead of asking “what type is this person?”.</p>
<p>Limits: this is self-reported survey data, from people who chose to take a survey. What people say they like does not always match what they do (the Reading players lesson goes deeper into this).</p>

<h3>A Self-Determination Theory recap</h3>
<p>Self-Determination Theory (SDT) says the three needs of Competence, Autonomy and Relatedness belong to <b>everyone</b>. Motivations differ in <b>what each person feeds those needs with</b>. Someone who likes Challenge feeds Competence with a hard boss fight; someone who likes Story may feed Competence by working out a secret of the world. So the right question is not “does the game satisfy Competence?” but “satisfy Competence <b>for which group, and how</b>?”.</p>

<h3>Skill and motivation are two different axes</h3>
<p>The most common mistake in segmentation is mixing two things: <b>how good</b> a player is and <b>what</b> a player wants. A newcomer can love challenge; a very skilled player may just want to see the story.</p>
<table><tr><th></th><th>Likes challenge</th><th>Likes story and atmosphere</th></tr>
<tr><td><b>Steady hands, knows the genre</b></td><td>Wants harder bosses, extra challenge modes</td><td>Rushes through fights to reach the story</td></tr>
<tr><td><b>New to it</b></td><td>Dies a lot but keeps retrying; needs clear feedback on why they lost</td><td>Easily quits at the first boss; needs a way through without losing face</td></tr></table>
<p>The two axes need two different kinds of tools:</p>
<ul>
<li><b>The skill axis</b> is handled with difficulty: difficulty settings, assist valves the player switches on, dynamic difficulty, better teaching.</li>
<li><b>The motivation axis</b> is handled with content and modes: side branches, optional content, separate modes, different kinds of rewards.</li>
</ul>
<p>There is a third axis that is often forgotten: <b>play context</b> (session length, device, alone or with friends). Someone with only 20 minutes each evening needs save points and short goals, whatever motivation group they are in.</p>

<h3>Designing for several groups without a bland blend</h3>
<p>There are five approaches, from light to heavy:</p>
<ol>
<li><b>Pick a main group.</b> The core experience serves one or two groups. Other groups are served in a secondary layer and are not allowed to pull the core towards themselves.</li>
<li><b>Parallel content.</b> Add things for secondary groups where the main group can skip them: story notes scattered through levels, optional super-hard bosses.</li>
<li><b>Valves the player chooses.</b> Elden Ring lets you summon spirit ashes and other players to help; Mario Kart 8 Deluxe has smart steering and auto-accelerate. The core stays the same, and those who need it switch it on.</li>
<li><b>One thing, several layers of reading.</b> A card or a weapon can look powerful and fun right away (for newcomers) and also have a deep use (for skilled players).</li>
<li><b>Separate modes.</b> When two groups genuinely get in each other's way, split them. In 2022 Fortnite added the Zero Build mode (no building) for people who only want to shoot, instead of reducing the role of building in the main mode.</li>
</ol>
<p>What you should not do is <b>average</b>: tune difficulty to the middle so nobody complains too much. The result is usually that skilled players get bored, newcomers still quit, and the game loses its identity.</p>

<div class="case"><b>Case study: Timmy, Johnny and Spike in Magic: The Gathering</b><p>Mark Rosewater, Magic's head designer, describes three player profiles the team uses when making cards: Timmy loves big moments and big cards, Johnny loves discovering clever combinations, Spike loves winning and optimising. The lesson is not in the three names but in how they are used: the team deliberately makes cards for each group within the same set, and accepts that not every card is for everyone. This is “parallel content” and “several layers of reading” at the scale of hundreds of cards.</p></div>

<div class="deep">
<h3>Why the average player does not exist: a deeper look</h3>
<p><b>The cockpit story.</b> Todd Rose (2016) retells a US Air Force study from the early 1950s: 4,063 pilots were measured on 10 body dimensions, and none fell within the middle range on all 10. A cockpit built for the “average pilot” fitted nobody. The fix was adjustable seats and pedals. That is exactly the idea behind “valves the player chooses”.</p>
<p><b>Player type models overlap.</b> Hamari and Tuunanen (2014) reviewed many player type models and found they repeat a few shared dimensions, such as achievement, social, immersion and exploration, even under different names. So the models do not contradict each other; they are different ways of slicing the same territory. Choose a model by the question you need to answer, not by how famous it is.</p>
<p><b>Labels are memorable but misleading.</b> A label like “this player is a Killer” feels like understanding, but throws away most of the information. When a team talks about “our Explorer players”, they are usually talking about an imaginary person. Keep the data as profiles and behaviour, and name groups only after you have seen the data.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Serving more groups sells more.”</b> Each added group costs effort and can water down the core. Memorable games usually serve one or two groups very deeply.</li>
<li><b>“An easier difficulty is enough for newcomers.”</b> Newcomers who like challenge do not want it easier; they want to understand why they lost and see themselves improve.</li>
<li><b>“A motivation survey is enough to know players.”</b> A survey tells you what people think of themselves; it must be checked against in-game behaviour.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Optional valve or dynamic difficulty:</b> an optional valve is transparent but some people are too proud to switch it on; dynamic difficulty is discreet, but if discovered, skilled players may feel their victories are being belittled.</li>
<li><b>Separate modes or one shared mode:</b> splitting makes each group happier but fragments the community, especially in multiplayer games that need enough people for matchmaking.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: segmenting players from a playtest round</h3>
<ol>
<li><b>Write the design question first:</b> for example “does boss 2's difficulty suit our target players?”.</li>
<li><b>Choose two axes</b> related to the question, usually a skill axis (measured by behaviour, such as attempts at the first boss) and a motivation axis (asked in a survey, such as the main reason you keep playing).</li>
<li><b>Split into groups and count people</b> in each. Treat a group under about 10 people as a hint only.</li>
<li><b>Look at metrics per group,</b> not just the overall average: difficulty score, quit rate, play time.</li>
<li><b>Decide the main group,</b> then choose how to serve secondary groups using the five approaches above, from light to heavy.</li>
<li><b>Record it in the GDD:</b> main group, secondary groups, how each is served, metrics to check next round.</li>
</ol>
<h3>Worked example: “The Bronze Bell at the Village Edge”</h3>
<p>Hypothetical game: a top-down horror action RPG whose main group is challenge lovers. 200 playtesters, asked to score boss 2's difficulty (1 = too easy, 3 = just right, 5 = too hard).</p>
<table><tr><th>Group</th><th>People</th><th>Avg difficulty score</th><th>Quit at boss 2</th></tr>
<tr><td>A. Steady hands, likes challenge</td><td>60</td><td>2.0</td><td>3 (5%)</td></tr>
<tr><td>B. Steady hands, likes exploring</td><td>30</td><td>3.0</td><td>3 (10%)</td></tr>
<tr><td>C. New, likes challenge</td><td>40</td><td>3.6</td><td>6 (15%)</td></tr>
<tr><td>D. New, likes atmosphere and story</td><td>70</td><td>4.4</td><td>28 (40%)</td></tr>
<tr><td><b>Total</b></td><td><b>200</b></td><td><b>3.31</b></td><td><b>40 (20%)</b></td></tr></table>
<p><b>How the overall average is calculated:</b> (60 × 2.0 + 30 × 3.0 + 40 × 3.6 + 70 × 4.4) / 200 = (120 + 90 + 144 + 308) / 200 = 662 / 200 = 3.31.</p>
<h3>Teardown: what does 3.31 hide?</h3>
<ul>
<li><b>Reading the average:</b> 3.31 is close to “just right”, with a 20% quit rate. The team easily concludes “fine, leave it”.</li>
<li><b>Reading by group:</b> the main group (A) finds it too easy; group D quits at 28 / 70 = 40% and makes up 28 / 40 = 70% of all quitters. Two groups are unhappy in opposite directions.</li>
<li><b>Decision:</b> raise the core difficulty slightly for group A; add an optional “soul lantern” that costs a rare item and summons a ghost to help, for group D; give group C a defeat screen that clearly shows which attack hit. Do not lower difficulty to the middle.</li>
<li><b>Check next round:</b> group A's score between 2.8 and 3.2; group D's quit rate under 20%.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Reading only the overall average of all playtesters</li><li>Giving each player a Bartle label and designing for the label</li><li>Mixing the skill axis with the motivation axis</li><li>Lowering difficulty to the middle so nobody complains</li><li>Drawing conclusions from a group of just a few people</li></ul>
<h3>Professional checklist</h3>
<ul><li>The game's main player group is written clearly in the GDD</li><li>Playtest data is viewed per group</li><li>Skill measured by behaviour, motivation asked by survey, not mixed</li><li>Each secondary group has a way to be served that does not pull the core off course</li><li>You know the limits of the model you are using</li><li>There are metrics to check next round</li></ul>
</div>`,
    takeaways: [
      "Bartle is useful for thinking about a player ecosystem, but it is not measurement research and motivations do not exclude each other",
      "A motivation profile is many levels at once, not a label",
      "Skill and motivation are two different axes that need two different kinds of tools",
      "Serve secondary groups with a secondary layer, optional valves or separate modes; do not average"
    ],
    exercise: "Choose a game you know well. Draw a 2 × 2 table of skill × motivation, note what the game serves each cell with (or leave it blank), then propose one way to serve the weakest cell without watering down the core.",
    quiz: [
      { q: "What are the two axes of the Bartle model (1996)?", o: ["Acting/interacting; world/players", "Easy/hard; short/long play sessions", "Solo/multiplayer; on PC/on console", "Story/gameplay; new game/familiar game"], e: "Bartle set out the acting / interacting axis and the world / players axis, giving four types: Achiever, Explorer, Socialiser, Killer." },
      { q: "What did Nick Yee's survey (2006) show about the Bartle model?", o: ["Killers make up most of the players", "Motives don't exclude each other", "The four types fit every genre", "Players have exactly one motivation"], e: "Yee found that one person can like both achievement and socialising; motivations do not cancel each other out as the four-type model implicitly assumes." },
      { q: "A group of 60 scores 2.0 and a group of 40 scores 4.5. What is the overall average?", o: ["3.25", "3.50", "3.00", "2.75"], e: "(60 × 2.0 + 40 × 4.5) / 100 = (120 + 180) / 100 = 3.00. This “just right” number hides two groups unhappy in opposite directions." },
      { q: "What does a newcomer who likes challenge need most?", o: ["Lower the difficulty of the whole game", "Remove the hardest boss fights entirely", "Add many more story cutscenes", "Clear feedback on why they lost"], e: "They do not want it easier; they want to understand their mistakes and see themselves improve. That is a skill-axis tool that leaves motivation untouched." },
      { q: "Which way of serving several groups does Fortnite's Zero Build mode show?", o: ["Averaging difficulty for both groups", "Separate modes when groups clash", "An assist valve players switch on", "Parallel content that can be skipped"], e: "People who only want to shoot and people who like building get in each other's way in the same match, so Fortnite split off a separate mode instead of watering down the main one." }
    ]
  },

  // ───────────────────────── ps8 ─────────────────────────
  ps8: {
    time: "50 min",
    title: "Reading players: emotion, behaviour and words",
    summary: "The Methodical playtesting lesson taught how to run a playtest and read metrics. This lesson teaches the skill of sitting next to a player: telling what they say apart from what they do, using the think-aloud method, coding observations, reading body signals with restraint, separating frustration from productive struggle, interviewing without leading, and turning observations into design changes.",
    goals: [
      "Rank signal sources by reliability: behaviour, expression, words",
      "Run a think-aloud session and code observations with timestamps",
      "Tell frustration from productive struggle and know when to step in",
      "Ask non-leading interview questions and turn observations into changes you can check"
    ],
    body: `
<h3>The phenomenon: “It was really fun”, then never opened again</h3>
<p>Playtesters are usually polite. They say “fun”, “nice”, “just a bit hard”, and never come back. Another says “this boss is too hard”, but on the recording the real problem is that they did not know the boss had a weak spot on its back. If you only listen to words, you will fix the wrong thing.</p>
<p>The <b>Methodical playtesting and reading data</b> lesson taught how to run a playtest, funnels, retention and A/B tests. This lesson goes into the harder-to-learn part: <b>reading people</b> during that very session.</p>

<h3>Three signal sources and how reliable they are</h3>
<table><tr><th>Source</th><th>Examples</th><th>Good for knowing</th><th>Trap</th></tr>
<tr><td><b>Behaviour</b> (what they do)</td><td>Circling a room 3 times, dying 5 times to the same attack, opening the map constantly</td><td>Where they get lost, misunderstand, or find it genuinely hard</td><td>Shows “what” but not yet “why”</td></tr>
<tr><td><b>Expression</b> (face, body, voice)</td><td>Sighing, laughing, leaning forward, putting the controller down</td><td>Emotion in the moment, especially frustration and delight</td><td>Easy to misread from a single signal</td></tr>
<tr><td><b>Words</b> (what they say)</td><td>“I thought that door would open”, “nice game”</td><td>How they understand the rules, what they expect</td><td>Politeness, faulty memory, explaining after the fact</td></tr></table>
<p>A working rule: <b>trust behaviour first, use words to understand why</b>. Within words, trust in this order: a description of what just happened (“I didn't see that attack”) is more reliable than an opinion (“the boss is too hard”), and an opinion is more reliable than a suggested fix (“give me more health”). Players are often very good at pointing to where a problem is, but the fix they suggest is rarely the best one.</p>

<h3>Why words drift away from behaviour</h3>
<ul>
<li><b>People do not see all of their own reasons.</b> Nisbett and Wilson (1977) showed that experiment participants often give plausible-sounding reasons for their choices, while the factor that actually influenced them is one they never mention.</li>
<li><b>Remembering is reconstructing.</b> After 30 minutes of play, players remember the peak and the end more clearly than the middle (covered in the Emotion, tension and flow lesson).</li>
<li><b>A game maker is sitting next to them.</b> Players do not want to upset you, so they soften what they say. Say clearly at the start: “I didn't make this part, criticise freely”, even if you did.</li>
</ul>

<h3>Think-aloud</h3>
<p>The player says what they are thinking while they play. Ericsson and Simon (1984) drew a distinction: <b>saying what is currently in mind</b> (“I'm looking for the key”) changes thinking little; <b>asking for explanations</b> (“why did you choose this path?”) forces extra reasoning and can change how people play. So:</p>
<ul>
<li>Neutral prompts when they have been silent a while: “What are you thinking?”, “Keep talking”. Do not ask “why” during play.</li>
<li>Fast action games: thinking aloud makes players slower and die more. Use <b>cued recall</b>: record, then after the session watch the key moments together and ask “what were you thinking here?”.</li>
<li>Let them practise thinking aloud for 2 minutes on a different task before the game; many people are not used to it.</li>
</ul>

<h3>Observation coding</h3>
<p>Free notes (“seems annoyed”) are hard to compare across sessions. Coding means <b>defining in advance</b> a set of short codes, each with a clear condition, then logging them with timestamps.</p>
<table><tr><th>Code</th><th>Meaning</th><th>Log when</th></tr>
<tr><td>L</td><td>Lost</td><td>Circling or returning to the same place for over 30 seconds with no new goal</td></tr>
<tr><td>H</td><td>Misread rule</td><td>Words or actions show an understanding different from the design intent</td></tr>
<tr><td>C</td><td>Death</td><td>Note the cause: which attack, where</td></tr>
<tr><td>B</td><td>Frustrated</td><td>Sighing, swearing, mashing buttons, putting the controller down</td></tr>
<tr><td>T</td><td>Delighted</td><td>Laughing, cheering, “oh, I see”, leaning forward</td></tr>
<tr><td>X</td><td>Wants to quit</td><td>Asking “how much longer?”, looking at their phone, asking to stop</td></tr></table>
<p>Having two observers watch the same session and compare codes is a simple way to tell whether the code set is clear. Where the two log differently is usually where a code's definition is still vague.</p>

<h3>Facial and body signals: read with restraint</h3>
<p>Barrett and colleagues (2019) reviewed many studies and concluded that emotion cannot be reliably inferred from a single facial movement alone: people frown when concentrating and smile when embarrassed. So:</p>
<ul>
<li><b>Read sequences and context,</b> not single moments: death → sigh → retry at once is very different from death → sigh → open the menu looking for settings.</li>
<li><b>Learn each person's baseline</b> in the first 5 minutes: some stay silent throughout, some talk nonstop.</li>
<li><b>Silence comes in two kinds:</b> silent from focus (eyes locked on screen, hands steady) and silent from being lost (eyes wandering around the screen, moving without purpose).</li>
</ul>

<h3>Frustration or productive struggle?</h3>
<p>Not every discomfort is bad. Bjork (1994) called them <b>desirable difficulties</b>: difficulties that slow learning at first but make it last longer. Kapur (2008) described <b>productive failure</b>: struggling with a problem before being shown how can lead to deeper understanding. In games, it is the feeling of “almost there”.</p>
<table><tr><th>Productive struggle</th><th>Unproductive frustration</th></tr>
<tr><td>Knows why they just lost</td><td>Doesn't know what killed them</td></tr>
<tr><td>Tries something different each time</td><td>Repeats exactly the same thing, or tries at random</td></tr>
<tr><td>Sees progress (the boss has less health left)</td><td>Sees no progress</td></tr>
<tr><td>Hits retry immediately</td><td>Hesitates a long time, looks away</td></tr>
<tr><td>Blames themselves (“I dodged too early”)</td><td>Blames the game (“it's bugged”, “it's unfair”)</td></tr></table>
<p>Set an <b>intervention threshold</b> before the session, for example: give a hint only after 5 minutes stuck with no new hypothesis. Helping too early erases the most valuable data of the playtest.</p>

<h3>Interviewing without leading</h3>
<p>Loftus and Palmer (1974) showed people a video of a car accident, then asked about speed using different verbs; the question using “smashed” produced higher speed estimates than the one using “hit”. One word in a question is enough to change the answer.</p>
<table><tr><th>Leading question</th><th>Neutral question</th></tr>
<tr><td>Did you find the boss a bit hard?</td><td>Walk me through the boss fight from when you entered the room.</td></tr>
<tr><td>Did you like the crafting system?</td><td>When did you last open the crafting menu, and what for?</td></tr>
<tr><td>If there were an easy mode, would you keep playing?</td><td>When did you think about stopping?</td></tr></table>
<p>Rob Fitzpatrick (the book The Mom Test, 2013) advises asking about <b>specific things that already happened</b> rather than general opinions or predictions, because people are very bad at predicting what they will do. A good order: open questions → detailed questions about one moment → only at the end, ask for a rating. And learn to <b>stay silent</b> for 3–5 seconds after each answer; the best part often comes after the pause.</p>

<h3>From observation to design change</h3>
<ol>
<li><b>Observation:</b> what you saw, with a timestamp.</li>
<li><b>Repeated pattern:</b> the same thing across several people (for example 4/6).</li>
<li><b>Cause hypothesis:</b> why, noting at least two possibilities.</li>
<li><b>Change:</b> the smallest possible change that tests the hypothesis.</li>
<li><b>Recheck:</b> next round, measure with the same codes.</li>
</ol>

<div class="case"><b>Case study: the Halo 3 test lab</b><p>Clive Thompson's article in Wired (2007) describes how Bungie and Microsoft's user research lab tested Halo 3: players were recorded, death data was plotted onto level maps, and the team used this to find where players died in clusters or got lost. The lesson is the combination: the map tells you where a problem is, the player recordings tell you why.</p></div>

<div class="deep">
<h3>Why good observation is harder than it seems: a deeper look</h3>
<p><b>Observers are biased too.</b> Designers tend to see what they hope to see: whoever built the crafting system notices every time a player opens the crafting menu and forgets the times they ignore it. A pre-defined code set and a second observer are how you fight this confirmation bias.</p>
<p><b>Being watched changes how people play.</b> Players who know they are being observed usually try harder, give up less and read text more carefully than at home. So quit rates in the test room are usually lower than reality; treat them as a floor, not the true number.</p>
<p><b>Five people is not always enough.</b> Nielsen's advice to “test with 5 users” applies to finding problems that are easy to run into. Sauro points out that problems that only affect a few people need more participants to show up. For segmentation questions (previous lesson), you need enough people in each group.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Build whatever players say they want.”</b> A suggested fix is a clue about the problem, not a design.</li>
<li><b>“If a player looks uncomfortable, it must be fixed.”</b> Productive struggle is part of the fun, especially in challenge and puzzle games.</li>
<li><b>“Reading expressions tells you emotions.”</b> A single expression has many meanings; read sequences.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Think aloud during play or recall afterwards:</b> speaking at once has fewer memory errors but slows the player; recalling later is more natural but invites self-explanation.</li>
<li><b>Step in early or late:</b> early lets you see more content; late tells you how stuck players really get. Choose based on the playtest's question.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: a 45-minute observation session</h3>
<ol>
<li><b>Before the session:</b> write 1–2 design questions, the observation codes, an intervention threshold, 4–5 neutral interview questions.</li>
<li><b>First 5 minutes:</b> explain you are testing the game, not the player; practise thinking aloud on another task.</li>
<li><b>25 minutes of play:</b> stay silent, log codes with minutes and seconds; only neutral prompts.</li>
<li><b>10-minute interview:</b> open questions, then questions about 2–3 coded moments, and only at the end a rating.</li>
<li><b>5 minutes after:</b> immediately write down the 3 most notable things before you forget.</li>
<li><b>After the whole round:</b> group codes by location in the level, find repeated patterns, rate severity, write hypotheses and changes.</li>
</ol>
<h3>Worked example: the “Bell Tower” level of a horror puzzle game</h3>
<p>Hypothetical game. 6 playtesters, coded during the start of the level, where the player must pull a bell rope to open a cellar door.</p>
<table><tr><th>Player</th><th>L</th><th>H</th><th>C</th><th>B</th><th>T</th><th>Notable words</th></tr>
<tr><td>1</td><td>2</td><td>1</td><td>0</td><td>1</td><td>1</td><td>“Thought the bell rope was decoration”</td></tr>
<tr><td>2</td><td>0</td><td>0</td><td>1</td><td>0</td><td>2</td><td>—</td></tr>
<tr><td>3</td><td>3</td><td>1</td><td>0</td><td>2</td><td>0</td><td>“This level is too hard”</td></tr>
<tr><td>4</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>“Oh, you can pull it”</td></tr>
<tr><td>5</td><td>0</td><td>0</td><td>2</td><td>1</td><td>1</td><td>—</td></tr>
<tr><td>6</td><td>2</td><td>1</td><td>0</td><td>1</td><td>0</td><td>“No idea what to do”</td></tr>
<tr><td><b>Total</b></td><td><b>8</b></td><td><b>4</b></td><td><b>3</b></td><td><b>6</b></td><td><b>5</b></td><td></td></tr></table>
<h3>Teardown: “too hard” or “couldn't see it”?</h3>
<ul>
<li><b>Repeated pattern:</b> 4/6 players have an H code, and all 4 also have L codes; 8 times lost in total, an average of 2 per player among these 4. Only 3 deaths, none concentrated among the lost players.</li>
<li><b>Reading the words:</b> player 3 said “too hard”, but the codes show they never died; they were lost. The problem is that the bell rope <b>cannot be read</b>, not the difficulty.</li>
<li><b>Severity:</b> frequency 4/6 × high impact (blocks progress) → fix first.</li>
<li><b>Hypotheses:</b> (a) the bell rope looks like decoration; (b) nothing signals that it is interactive. <b>Smallest change:</b> the rope sways slightly and chimes softly when the player approaches.</li>
<li><b>Recheck:</b> next round, aim for at most 1/6 players with an H code in this section.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Fixing what players suggest instead of the cause</li><li>Asking “why” constantly during play</li><li>Helping as soon as the player gets stuck</li><li>Free notes with no codes and no timestamps</li><li>Reading one expression and concluding an emotion</li></ul>
<h3>Professional checklist</h3>
<ul><li>A design question and code set exist before the session</li><li>The intervention threshold is written down</li><li>Interview questions ask about specific things that happened</li><li>Every conclusion rests on a repeated pattern, not one person</li><li>Every change has a way to be rechecked next round</li></ul>
</div>`,
    takeaways: [
      "Trust behaviour first, use words to understand why; a player's suggested fix is only a clue",
      "Think-aloud: neutral prompts, no “why” during play; for fast games use cued recall",
      "Pre-defined codes with timestamps; read expressions as sequences in context",
      "Tell productive struggle from frustration; ask about specific things that happened, without leading"
    ],
    exercise: "Ask someone to playtest any game for 20 minutes. Use the L, H, C, B, T, X codes with minutes and seconds, then interview for 5 minutes with neutral questions. Write one repeated pattern or notable observation, two cause hypotheses and one smallest change to test.",
    quiz: [
      { q: "Which kind of information from playtesters is usually most reliable?", o: ["The player's own suggested fixes", "Their overall opinion of the game", "Behaviour seen during play", "Their score at the end of the session"], e: "Behaviour shows what actually happened. Words help you understand why; suggested fixes are the least reliable." },
      { q: "According to Ericsson and Simon, which kind of prompt changes thinking least?", o: ["“What are you thinking?”", "“Why did you choose that path?”", "“Did you see that door over there?”", "“You should have gone left”"], e: "Asking what is in mind changes thinking little. Asking why forces extra reasoning; the other two are direct hints." },
      { q: "Which sign shows productive struggle, so you should not step in yet?", o: ["The player says the game is broken", "Repeating exactly one approach", "Trying a different approach each time", "Checking their phone, asking how long"], e: "Trying a new approach means they have a new hypothesis and are learning. The other three signs are frustration or wanting to quit." },
      { q: "6 playtesters: 4 have an H code, all 4 also have L codes, 8 L codes in total. How many times on average did each person in that group get lost?", o: ["1.5 times", "1.3 times", "4.0 times", "2.0 times"], e: "8 divided by 4 people = 2 per person. Dividing by 6 (≈ 1.3) divides by the wrong group." },
      { q: "Which interview question is least leading?", o: ["Did you find the boss a bit hard?", "Walk me through the boss fight", "Did you like the crafting system?", "With an easy mode, would you play on?"], e: "Retelling a specific event does not suggest an answer. The other three plant an idea (hard, liked, would keep playing)." }
    ]
  },

  // ───────────────────────── ps9 ─────────────────────────
  ps9: {
    time: "50 min",
    title: "The psychology of money and spending in games",
    summary: "The Pricing and the first purchase lesson mentioned anchoring, decoys and mental accounting. This lesson goes deeper into how players perceive money in games: the pain of paying, virtual currencies hiding the real price, the zero price, loss aversion and sunk cost, why the first purchase changes behaviour, how to view spender groups respectfully, and how to protect vulnerable players.",
    goals: [
      "Explain mental accounting and the pain of paying with in-game examples",
      "Calculate the real price of an item priced in a virtual currency",
      "Explain why the first purchase changes behaviour and design it honestly",
      "Describe spender groups by their reasons for spending, and propose protections for vulnerable players"
    ],
    body: `
<h3>The phenomenon: the first 1 dollar is harder than the next 20</h3>
<p>A player goes three months without paying anything. One day they buy a cheap starter pack. The next month they spend ten times as much. The same person spends 300 gems without hesitation, but if the button says “buy for 3 USD” they stop and think. Money in a game is not perceived like money in a wallet, and designers need to understand why, first of all so as <b>not to abuse it</b>.</p>
<p>This lesson follows on from <b>Pricing and the first purchase</b> (stage 6) and the monetization specialisation lessons such as <b>Game business metrics</b> and <b>Responsible stores and offers</b>.</p>

<h3>Mental accounting</h3>
<p>Thaler (1985) described <b>mental accounting</b>: people split money into imaginary “accounts”, each with its own rules. Salary is spent differently from a bonus; money “for entertainment” is spent differently from money “for food”. In games this has three consequences:</p>
<ul>
<li><b>Virtual currency is a separate account.</b> Once converted into gems, players treat it as “game money” and no longer compare it to a meal or a book.</li>
<li><b>Gifted money feels lighter.</b> Gems received free from events are spent easily; when they run out, the spending habit is already there.</li>
<li><b>Monthly budgets.</b> Many people set themselves a monthly limit for games. This is a healthy self-protection mechanism; design that pushes players past it works against their interests.</li>
</ul>

<h3>The pain of paying</h3>
<p>Prelec and Loewenstein (1998) called the discomfort of handing over money the <b>pain of paying</b>. This feeling helps people weigh their choices. It weakens when:</p>
<ul>
<li><b>Paying is separated from using.</b> Buy gems today, spend them next week: when spending, you no longer see money leaving your wallet.</li>
<li><b>The payment method is abstract.</b> Raghubir and Srivastava (2008) found people are willing to spend more when paying by card or gift certificate than with cash. A saved card and one-tap purchase are more abstract still.</li>
<li><b>The price is stated in a different unit.</b> Knutson and colleagues (2007) observed with brain imaging that prices too high relative to perceived value come with activity in a brain region linked to discomfort, before people decide not to buy. Converting the price into an unfamiliar unit makes comparison harder, so the feeling of “expensive” struggles to appear.</li>
</ul>

<h3>How virtual currencies hide the real price</h3>
<p>Three common techniques, all of which make it hard for players to know how much they are paying:</p>
<ol>
<li><b>Odd exchange rates:</b> 1 USD ≈ 50 gems, but bigger packs give “bonus” gems, so there is no fixed rate to work out in your head.</li>
<li><b>Packs that don't match item prices:</b> an item costs 180 gems, packs come in 100 or 275. Buying the 275 pack leaves 95 over, not enough for any item; the leftover pulls the next top-up.</li>
<li><b>Multiple currency layers:</b> real money → gems → spin tickets → character shards. Each layer adds another conversion, and players can hardly work back to real money.</li>
</ol>
<p>The principles on in-game virtual currencies published in 2024 by the European network of consumer protection authorities (CPC) require, among other points, showing the real-money price alongside the virtual one and not forcing players to buy surplus virtual currency. This is the general trend; see the Ethics of using psychology lesson for details.</p>

<h3>The zero price, anchoring and decoys</h3>
<ul>
<li><b>Zero is a special price.</b> Shampanier, Mazar and Ariely (2007) found that when an item costs 0, people choose it far more than the price difference alone would predict. For free-to-play games, the biggest barrier is not the price of the first pack but the step <b>from 0 to any number at all</b>.</li>
<li><b>Anchoring</b> (Tversky and Kahneman, 1974): the first pack price a player sees, or a crossed-out “original price”, becomes the reference point. An original price that was never actually charged is a false anchor.</li>
<li><b>Decoys</b> (Huber, Payne and Puto, 1982): adding a clearly worse option makes the option next to it look like a better deal. The worked example at the end of the lesson has concrete numbers.</li>
</ul>

<h3>Loss aversion and sunk cost</h3>
<ul>
<li><b>Loss aversion</b> (Kahneman and Tversky, 1979): “offer disappears in 2 hours” makes players fear losing more than they want to gain.</li>
<li><b>Sunk cost</b> (Arkes and Blumer, 1985): people keep putting money into something they have already spent a lot on, even when it is not worth it on recalculation. A “pity” system in gacha spins (guaranteeing a rare item after a set number of spins) is a good tool for capping bad luck, but once a player has done 70 of 90 spins, the feeling of “almost there” pulls them to top up again.</li>
</ul>

<h3>Why the first purchase changes behaviour</h3>
<ol>
<li><b>The technical barrier disappears.</b> The card is linked, the password entered; next time it is one tap.</li>
<li><b>Self-image changes.</b> Freedman and Fraser (1966) described the “foot in the door” technique: someone who has agreed to a small request agrees more easily to a larger one. Cialdini explains it through the need for consistency: “I'm someone who spends on this game”.</li>
<li><b>The endowment effect.</b> Purchased items are valued more highly (Kahneman, Knetsch and Thaler, 1990), making players more attached to the game.</li>
<li><b>The step from 0 to a positive number</b> is done, so next time it is only a comparison between positive numbers.</li>
</ol>
<p>Design consequence: the first purchase must be <b>genuinely worth it</b>, clear and free of traps. A generous, honest starter pack builds trust; a starter pack used to unlock a spiral of time-limited offers is an abuse of the very mechanisms above.</p>

<h3>Spender groups, viewed respectfully</h3>
<p>The industry often calls big spenders “whales”, a word borrowed from casinos. The term has two problems: it turns people into revenue figures, and it hides the fact that <b>some big spenders are struggling</b>, not wealthy people spending for fun. A more useful view is by <b>reason for spending</b>:</p>
<table><tr><th>Reason for spending</th><th>Players buy</th><th>Respectful design</th></tr>
<tr><td>Supporting the developers</td><td>Supporter packs, special editions</td><td>Say clearly where the money goes, thank them sincerely</td></tr>
<tr><td>Saving time</td><td>Speed-ups, skips</td><td>Do not deliberately lengthen play to sell speed-ups</td></tr>
<tr><td>Self-expression</td><td>Outfits, decorations</td><td>Clear prices, not random</td></tr>
<tr><td>Collecting</td><td>Full sets of characters, cards</td><td>Published odds, pity, a way to get a specific item</td></tr>
<tr><td>Competing</td><td>Power, advantages</td><td>Highest risk to fairness; think hard or don't sell it</td></tr></table>

<h3>Vulnerable players</h3>
<ul>
<li><b>Children and teenagers:</b> find it hard to understand the value of money and are susceptible to peer pressure. Many places already have specific laws.</li>
<li><b>People with gambling problems:</b> Zendle and Cairns (2018), surveying over 7,000 players, found that spending on loot boxes was linked to the severity of problem gambling. This is a correlation, not proof of cause, but enough to warrant caution.</li>
<li><b>People who are stressed, lonely or sleep-deprived:</b> spending late at night or right after a loss is often an emotional decision.</li>
</ul>
<p>Concrete measures: show prices in real money; easy-to-view spending history; spending limits players set themselves; no random items sold to minors; published odds; no offers pushed right after a lost fight.</p>

<div class="deep">
<h3>Why money in games feels different: a deeper look</h3>
<p><b>Splitting makes prices feel light.</b> Gourville (1998) showed that stating a price per day (“just pennies a day”) makes the same amount seem smaller than stating it per year. Monthly passes in games use exactly this mechanism; it is not bad as long as players still see the total and can cancel easily.</p>
<p><b>Feelings at purchase differ from feelings in hindsight.</b> In-game purchase decisions often happen at an emotional peak: just after a narrow loss, just after seeing a friend's rare item. Looking back at the end of the month is the clear-headed moment. The gap between these two moments is where regret and refund requests come from.</p>
<p><b>Concentrated revenue creates design pressure.</b> In many free-to-play games, a small share of payers generates most of the revenue. This pushes teams towards optimising for the biggest spenders, and that is where ethics slips most easily.</p>
<div class="case"><b>Case study: Apple and odds disclosure (2017)</b><p>At the end of 2017, Apple updated its app review guidelines to require apps selling random items to disclose the odds of each type before purchase. China had required something similar earlier that year. When odds are visible, the feeling of “almost won” is balanced by a number, and players have the information to decide for themselves.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Players buy voluntarily, so there's no problem.”</b> Voluntary requires enough information and a clear head; layered virtual currencies and countdowns reduce both.</li>
<li><b>“Big spenders are rich.”</b> Some are, but not all; you cannot tell who is who from the amount alone.</li>
<li><b>“The starter pack is for making money.”</b> Its revenue is small; its value is trust, or a trap if designed wrong.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Virtual currency or real prices:</b> a virtual currency helps bundle small transactions and give in-game rewards, but hides prices. Keep it if needed, but always show the real price next to it.</li>
<li><b>Spending limits:</b> reduce short-term revenue from a small group, in exchange for trust, fewer refunds and less legal risk.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: auditing a store's “real prices”</h3>
<ol>
<li><b>List every virtual currency pack</b> and its real-money price, and calculate the price per unit of virtual currency.</li>
<li><b>List popular items</b> and convert them to real money at the pack players buy most.</li>
<li><b>Calculate the leftover</b> when buying one item with the smallest sufficient pack.</li>
<li><b>Check anchors and decoys:</b> was the original price ever actually charged, is there a pack that exists only to make another look cheap?</li>
<li><b>Check when offers appear:</b> right after a lost fight, late at night?</li>
<li><b>Write the proposal</b> with guardrail metrics: refund rate, complaints, 30-day retention.</li>
</ol>
<h3>Worked example: the “Soul Lamp” store</h3>
<p>Hypothetical game, prices in USD as on app stores. An outfit costs 180 gems.</p>
<table><tr><th>Pack</th><th>Price</th><th>Gems</th><th>USD per gem</th><th>Left after 1 outfit</th></tr>
<tr><td>Small</td><td>1.99</td><td>100</td><td>0.0199</td><td>not enough</td></tr>
<tr><td>Medium</td><td>4.99</td><td>275</td><td>0.0181</td><td>95</td></tr>
<tr><td>Large</td><td>9.99</td><td>600</td><td>0.0167</td><td>420</td></tr>
<tr><td>Extra large</td><td>19.99</td><td>1,300</td><td>0.0154</td><td>1,120</td></tr></table>
<p><b>Real price of the outfit:</b> at the Medium pack rate, 180 × 0.0181 ≈ 3.27 USD; but the player actually has to pay 4.99 USD and keeps 95 unusable gems, because 95 &lt; 180. Two Small packs (200 gems, 3.98 USD) leave 20 gems.</p>
<h3>Teardown: the decoy and how to fix it</h3>
<ul>
<li><b>Proposed decoy:</b> the team wants to add a “Medium+” pack at 8.99 USD for 450 gems, i.e. 0.0200 USD per gem, more expensive than even the Small pack. Nobody should buy it; it only sits next to the 9.99 USD Large pack (600 gems) to make the Large pack look like a bargain. This is a pure decoy; recommend dropping it.</li>
<li><b>Deliberate leftovers:</b> no pack matches 180 gems. Proposal: change the outfit price to 275 gems (matching the Medium pack) or sell it directly for 3.99 USD in real money.</li>
<li><b>Show the real price:</b> next to “180 gems” show “≈ 3.3 USD”.</li>
<li><b>Guardrail metrics:</b> revenue may dip in the short term; track refund rate, price complaints and the rate of second purchases.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Showing prices only in virtual currency</li><li>Deliberately making packs that don't match item prices</li><li>Crossed-out original prices that were never charged</li><li>Pushing offers right after a lost fight</li><li>Calling players by revenue nicknames instead of understanding why they spend</li></ul>
<h3>Professional checklist</h3>
<ul><li>Every item has a real-money price shown or easy to work out</li><li>Virtual currency packs match popular item prices</li><li>No absurd decoy packs, no false anchors</li><li>Spending limits and spending history exist</li><li>No random items sold to minors, odds are published</li><li>Guardrail metrics are tracked alongside revenue</li></ul>
</div>`,
    takeaways: [
      "Mental accounting and virtual currencies separate game money from real money; the pain of paying weakens when paying is far from using",
      "Odd rates, mismatched packs and currency layers all hide the real price; always show real-money prices",
      "The first purchase changes behaviour through barriers, self-image and the endowment effect; make it honest",
      "View spenders by their reasons for spending, and have specific protections for vulnerable players"
    ],
    exercise: "Choose a free-to-play game on your phone. Make a table of its virtual currency packs, calculate the price per unit, convert three popular items to real money and their leftovers. Point out one place that hides the price or one decoy pack, then propose a fix with one guardrail metric.",
    quiz: [
      { q: "Why is spending 300 gems often easier than pressing a button showing a real price?", o: ["Gems are always far cheaper than cash", "Virtual currency is a separate account", "Players don't know how to read prices", "The store always forces it to work that way"], e: "Mental accounting and the separation between paying and using weaken the pain of paying." },
      { q: "A 4.99 USD pack gives 275 gems, an item costs 180 gems. How many gems are left after buying one item?", o: ["85 gems", "105 gems", "75 gems", "95 gems"], e: "275 − 180 = 95 gems, not enough for another item; this leftover pulls the next top-up." },
      { q: "What role does a “Medium+” pack at 8.99 USD for 450 gems play next to a 9.99 USD pack for 600 gems?", o: ["A decoy making the big pack look good", "An original-price anchor for the store", "A starter pack meant for new players", "A pity system capping bad luck on spins"], e: "450 gems for 8.99 is 0.02 USD per gem, worse than every other pack; its only effect is to make the 600-gem pack look like a bargain." },
      { q: "Which reason does NOT explain why the first purchase changes behaviour?", o: ["The technical barrier has been removed", "Self-image: I'm someone who spends", "Item prices drop after the purchase", "The step from 0 to a positive is done"], e: "Prices don't drop by themselves. The other three are real psychological and technical mechanisms." },
      { q: "How should Zendle and Cairns' study (2018) be understood?", o: ["Loot boxes definitely cause gambling addiction", "Loot boxes are completely harmless to everyone", "Only children are affected, nobody else", "Correlation, cause not yet established"], e: "The survey found a link between loot box spending and problem gambling, but does not prove which causes which; it is still enough to warrant caution." }
    ]
  },

  // ───────────────────────── ps10 ─────────────────────────
  ps10: {
    time: "50 min",
    title: "The ethics of using psychology: persuasion or manipulation",
    summary: "Every psychological tool in this chapter can be used in two directions. This lesson gives you a way to tell them apart: dark patterns in games and how to classify them, public cases such as the FTC settlement with Epic Games, a persuasion-or-manipulation test, legal trends, how to design ethically while still earning money, and how to speak up within a team.",
    goals: [
      "Tell persuasion from manipulation using clear criteria",
      "Recognise groups of dark patterns in games and name real cases",
      "Score a feature with the six-question test",
      "Speak up within a team using risks, data and alternatives"
    ],
    body: `
<h3>The phenomenon: one tool, two outcomes</h3>
<p>Loss aversion can make a soldier's death in a tactics game memorable, and it can also make players pay because they fear losing a login streak. Variable rewards can make opening chests exciting, and can also turn a game into a slot machine. Tools are not good or bad; <b>how they are used</b> decides.</p>

<h3>Persuasion, manipulation and dark patterns</h3>
<ul>
<li><b>Persuasion</b>: changing behaviour through reasons or experiences that players can see and, if they understood everything, would still agree with.</li>
<li><b>Manipulation</b>: Susser, Roessler and Nissenbaum (2019) describe it as <b>hidden</b> influence that exploits weaknesses in decision-making, so that people do what they would not choose if clear-headed and fully informed.</li>
<li><b>Dark pattern</b>: the term Harry Brignull coined in 2010 for interface design that deliberately tricks or pressures users. Fogg (2003) had written about persuasive technology earlier and addressed its ethical side.</li>
</ul>

<h3>Dark patterns in games: one classification</h3>
<p>Zagal, Björk and Lewis (2013) split dark patterns in games into three groups by what is taken from the player:</p>
<table><tr><th>Group</th><th>Examples</th><th>Player loses</th></tr>
<tr><td><b>Time</b></td><td>Meaningless repetitive grinding to stretch play; playing by appointment (crops die if you don't log in on time)</td><td>Time, rhythm of life</td></tr>
<tr><td><b>Money</b></td><td>Paying to skip discomfort the game itself created; selling content already in the game; paid rivalries</td><td>Money, often without enough information</td></tr>
<tr><td><b>Social capital</b></td><td>Pyramid-style friend invites for rewards; using friends' names to nag</td><td>Reputation and relationships with others</td></tr></table>
<p>From research on dark patterns on the web in general, such as Mathur and colleagues' survey of over 11,000 shopping sites (2019), we get more patterns that also appear in games: <b>fake countdowns</b>, <b>fake scarcity</b> (“only 3 left”), <b>confirmshaming</b> decline buttons (“No, I don't want to be stronger”), <b>hard-to-cancel</b> subscriptions, <b>hidden prices</b> behind layers of virtual currency, and <b>button layouts that invite mistaken taps</b>.</p>

<h3>Public cases</h3>
<div class="case"><b>Case study: the FTC and Epic Games (2022)</b><p>According to the US Federal Trade Commission (FTC) press release of December 2022, Epic Games agreed to pay a total of 520 million USD: a 275 million USD penalty for violating the children's online privacy law (COPPA), and 245 million USD to refund Fortnite players. The refund part concerned dark pattern allegations: button layouts that led players to make unwanted purchases with a single press, children being able to buy without parental consent, and locking the accounts of people who disputed charges with their bank. The lesson for designers: “button layout” and “purchase flow” are design decisions, and they can be treated as deceiving consumers.</p></div>
<div class="case"><b>Case study: the FTC and the publisher of Genshin Impact (2025)</b><p>In January 2025, the FTC announced a settlement with the company that publishes Genshin Impact: a 20 million USD fine and a ban on selling random items to under-16s without parental consent. The FTC alleged the company had misled players about item odds and the real cost when converting through several layers of virtual currency. These are exactly the mechanisms analysed in the Psychology of money lesson.</p></div>
<div class="case"><b>Case study: Middle-earth: Shadow of War removes its store (2018)</b><p>The 2017 release had a store selling loot boxes for real money, criticised by players because it was tied to a grind-heavy endgame. In 2018 Monolith removed the real-money store entirely and reworked the endgame. A costly change, but it shows a studio can step back when it sees it was wrong.</p></div>

<h3>The test: persuasion or manipulation?</h3>
<p>Score each question 0 (no), 1 (partly), 2 (yes). A total under 8 out of 12 is a signal to fix; any question scoring 0 also needs discussion.</p>
<ol>
<li><b>Transparency:</b> would you dare explain this mechanism publicly to players? Thaler and Sunstein (2008) call this the publicity principle.</li>
<li><b>Benefit:</b> if they understood everything, would players still want this?</li>
<li><b>Freedom to decline:</b> is declining easy, and is the cost of declining fair?</li>
<li><b>No targeting of weaknesses:</b> does the mechanism avoid targeting children, vulnerable people, the moment after a loss, late at night?</li>
<li><b>Time to think:</b> do players have enough time and information to weigh it up?</li>
<li><b>Reversible:</b> can players cancel, get a refund or correct a mistake?</li>
</ol>

<h3>Legal trends (changing fast)</h3>
<ul>
<li><b>Disclosing random item odds:</b> China has required it since 2017; Apple and Google added it to their app store rules.</li>
<li><b>Loot boxes and gambling:</b> in 2018 Belgium's gambling regulator treated some paid loot boxes as gambling. The Netherlands made a similar decision, but in 2022 the highest Dutch administrative court ruled in EA's favour in a case involving FIFA. In 2022 the UK chose not to bring loot boxes under gambling law and asked the industry to self-regulate.</li>
<li><b>Dark patterns in general:</b> the European Union's Digital Services Act (2022) bans online platforms from designing interfaces that deceive or manipulate users.</li>
<li><b>Virtual currencies:</b> in 2024 Europe's CPC network published principles on in-game virtual currencies, including showing prices in real money.</li>
<li><b>Enforcement in the US:</b> the FTC uses consumer protection law and children's privacy law, as in the two cases above.</li>
</ul>
<p>Laws differ by country and change constantly. Before launch, ask your legal team or publisher for the latest position in each market; do not rely on this list.</p>

<h3>Ethical and still earning money</h3>
<ul>
<li><b>Sell what players want,</b> not relief from discomfort you created.</li>
<li><b>Clear prices:</b> real-money prices, published odds, pity and a way to get specific items.</li>
<li><b>Respect time:</b> daily rewards that accumulate and are not lost when you miss a day.</li>
<li><b>Limits and control:</b> spending limits, purchase locks for children, easy refunds.</li>
<li><b>Proven models:</b> Path of Exile and Deep Rock Galactic sell mainly cosmetics and conveniences, not power, and have sustained themselves for years.</li>
</ul>

<h3>Speaking up within a team</h3>
<p>Saying “this is unethical” usually shuts a meeting down. Speaking the team's shared language works better:</p>
<ol>
<li><b>Ask the real goal:</b> which metric does this feature need to move? Often the goal is legitimate and only the method is the problem.</li>
<li><b>State specific risks:</b> platform rejection, refunds, chargebacks, bad reviews, legal investigation.</li>
<li><b>Offer an alternative</b> that reaches the same goal.</li>
<li><b>Propose an A/B test with guardrail metrics:</b> measure not just revenue but also refunds, complaints and 30-day retention.</li>
<li><b>Record it in the decision log:</b> who decided, why, when to review.</li>
<li><b>Know when to escalate:</b> if there are signs of breaking the law or targeting children, raise it with senior leadership or the legal team.</li>
</ol>

<div class="deep">
<h3>Why manipulation works short-term but costs long-term: a deeper look</h3>
<p><b>Short measurement, long losses.</b> A/B tests usually measure over a few days, so revenue gains show up immediately. Lost trust, players leaving after a month, bad store reviews and legal risk arrive later and are harder to measure. A team that only looks at this week's numbers will always choose manipulation.</p>
<p><b>Hidden influence is the difference.</b> According to Susser and colleagues, what makes manipulation different from persuasion is not how strong it is but that the person influenced <b>cannot see</b> it. That is why the transparency question is the most important one in the test.</p>
<p><b>Ethics is part of craft.</b> A good designer knows not only which mechanism lifts a metric but also what it costs players. At senior level, you are often the only person in the room who understands psychology well enough to see that risk.</p>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Players choose it themselves.”</b> A choice is only truly free with enough information and time; dark patterns take away both.</li>
<li><b>“Everyone does it.”</b> Common does not mean safe: both FTC cases above involved mechanisms that are fairly common in the industry.</li>
<li><b>“Publishing odds is enough.”</b> Transparency is necessary, but a mechanism can still target vulnerable people.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Short-term revenue or long-term trust:</b> there is not always an option that wins both; when you have to choose, choose with data and record it.</li>
<li><b>Speak up or stay silent:</b> speaking up can create tension; staying silent makes you share responsibility for the outcome.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: an ethics review of a monetization feature</h3>
<ol>
<li><b>Describe the feature</b> in one paragraph: what players see, tap and pay.</li>
<li><b>Check it against the three groups</b> of game dark patterns and the general patterns (countdowns, scarcity, confirmshaming, hard to cancel, hidden prices, mistaken taps).</li>
<li><b>Score the six-question test</b>, noting the reason for each score.</li>
<li><b>Write a fix</b> for each question scoring under 2.</li>
<li><b>Propose an A/B test with guardrail metrics</b> and a long enough measurement window.</li>
<li><b>Record the decision</b> in the project's decision log.</li>
</ol>
<h3>Worked example: a countdown on the new-player pack</h3>
<p>Hypothetical game. The team wants to add an “offer expires in 2 hours” timer, when in fact the offer reappears for every new player. A/B test, 10,000 new players per group, pack price 5 USD.</p>
<table><tr><th>Metric</th><th>A: no countdown</th><th>B: fake countdown</th></tr>
<tr><td>Purchase rate</td><td>2.0% (200 people)</td><td>2.4% (240 people)</td></tr>
<tr><td>Pack revenue</td><td>1,000 USD</td><td>1,200 USD</td></tr>
<tr><td>Refunds</td><td>3 people (15 USD)</td><td>10 people (50 USD)</td></tr>
<tr><td>Net pack revenue</td><td>985 USD</td><td>1,150 USD</td></tr>
<tr><td>Still playing after 30 days</td><td>12% (1,200 people)</td><td>10.5% (1,050 people)</td></tr></table>
<h3>Teardown: B wins this week, loses next month</h3>
<ul>
<li><b>Short-term view:</b> B beats A by 1,150 − 985 = 165 USD.</li>
<li><b>30-day view:</b> B loses 1,200 − 1,050 = 150 players. Assume each remaining player spends an average of 1.5 USD more over the following months: A gets 1,200 × 1.5 = 1,800 USD, B gets 1,050 × 1.5 = 1,575 USD, a difference of 225 USD.</li>
<li><b>Total:</b> A = 985 + 1,800 = 2,785 USD; B = 1,150 + 1,575 = 2,725 USD. A is ahead by 60 USD, before counting the legal risk of a countdown that tells an untruth.</li>
<li><b>Six-question test:</b> Transparency 0 (wouldn't dare say “the offer will come back”), Benefit 1, Declining 2, Weaknesses 1, Time to think 0, Reversible 1 → 5/12.</li>
<li><b>Proposal:</b> keep the new-player pack, drop the fake countdown; if a time limit is needed, use a real one and say so clearly.</li>
</ul>
<h3>Common mistakes</h3>
<ul><li>Measuring only revenue over a few days</li><li>Arguing ethics with emotion rather than risk and data</li><li>Treating “everyone does it” as evidence of safety</li><li>Not recording the decision and its reasons</li><li>Relying on an old list of laws instead of asking legal</li></ul>
<h3>Professional checklist</h3>
<ul><li>Every monetization feature has passed the six-question test</li><li>No fake countdowns, fake scarcity or confirmshaming buttons</li><li>The purchase flow has clear confirmation, is hard to mis-tap, and has a lock for children</li><li>A/B tests have guardrail metrics and run long enough</li><li>Legal has been consulted on each market before launch</li><li>You know how and when to escalate when you see something wrong</li></ul>
</div>`,
    takeaways: [
      "Manipulation is hidden influence that exploits weaknesses; persuasion is something players can see and still agree with",
      "Dark patterns in games take time, money or social capital; purchase flows and button layouts are design decisions that can be acted against",
      "The six-question test: transparency, benefit, freedom to decline, no targeting of weaknesses, time to think, reversibility",
      "Speak up with goals, risks, alternatives and guardrail metrics; laws change fast, always ask legal"
    ],
    exercise: "Choose a monetization or retention feature in a game you play. Check it against the dark pattern groups, score the six-question test, then write a short message to the team proposing a fix: goal, risks, alternative, guardrail metric.",
    quiz: [
      { q: "According to Susser and colleagues, what makes manipulation different from persuasion?", o: ["How strong the influence actually is", "How much money players have to pay", "Hidden influence exploiting weakness", "Whether rewards are used or not"], e: "Manipulation is influence the target cannot see, exploiting weaknesses in decision-making. Strength is not the main criterion." },
      { q: "“Crops die if you don't log in on time” belongs to which group of dark patterns?", o: ["The time group", "The money group", "The social capital group", "The hidden price group"], e: "Playing by appointment belongs to the time group in Zagal, Björk and Lewis's classification (2013)." },
      { q: "In its 2022 settlement with the FTC, how much did Epic Games pay in total?", o: ["275 million USD", "245 million USD", "20 million USD", "520 million USD"], e: "A 275 million USD children's privacy penalty plus 245 million USD in refunds related to dark patterns = 520 million USD." },
      { q: "A: net 985 USD, 1,200 players stay. B: net 1,150 USD, 1,050 players. Each remaining player spends 1.5 USD more. Which is ahead, and by how much?", o: ["B by 165 USD", "A by 60 USD", "A by 225 USD", "B by 60 USD"], e: "A: 985 + 1,200 × 1.5 = 2,785. B: 1,150 + 1,050 × 1.5 = 2,725. A is ahead by 60 USD." },
      { q: "Which way of speaking up usually works best within a team?", o: ["Say plainly that this feature is unethical", "Stay silent and do whatever is assigned", "State risks, alternatives, guardrails", "Refuse to work until moved to another job"], e: "Speaking in terms of goals, risks and data keeps the discussion open and gives the team an alternative to choose." }
    ]
  }
});

// ───────────────────────── Practice ─────────────────────────
GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.ps7 = {
  ex: { title: "Segmenting the playtesters of “The Bronze Bell at the Village Edge”", html: `
<table><tr><th>Group</th><th>People</th><th>Difficulty score</th><th>How to serve them</th></tr>
<tr><td>A. Steady hands, likes challenge (main group)</td><td>60</td><td>2.0</td><td>Raise core difficulty slightly, add an optional boss</td></tr>
<tr><td>B. Steady hands, likes exploring</td><td>30</td><td>3.0</td><td>Keep as is, add secret rooms</td></tr>
<tr><td>C. New, likes challenge</td><td>40</td><td>3.6</td><td>Defeat screen clearly showing which attack hit</td></tr>
<tr><td>D. New, likes atmosphere and story</td><td>70</td><td>4.4</td><td>Optional “soul lantern” that summons a ghost to help</td></tr></table>
<p>The overall average of 662 / 200 = 3.31 hides two groups unhappy in opposite directions.</p>` },
  steps: [
    "Choose a game (yours or one you know well) and write down the main player group",
    "Choose one skill axis measured by behaviour and one motivation axis",
    "Draw a 2 × 2 table and note what the game currently serves each cell with",
    "Pick the weakest cell and one of the five approaches, from light to heavy",
    "Note metrics to check in the next playtest round"
  ],
  fields: [["Game and main player group", "", 2], ["2 × 2 table of skill × motivation, what the game serves each cell with", "", 6], ["Weakest cell and chosen approach (why it doesn't water down the core)", "", 4], ["Metrics to recheck", "", 2]],
  check: ["The skill axis is measured by behaviour, not asked as opinion", "Players are not given a single label", "The approach does not pull the core experience away from the main group", "There are specific metrics to recheck"]
};
GD_EN.practice.ps8 = {
  ex: { title: "Coding the “Bell Tower” section", html: `
<table><tr><th>Time</th><th>Code</th><th>Note</th></tr>
<tr><td>02:10</td><td>L</td><td>Circles the bell tower, first time</td></tr>
<tr><td>03:05</td><td>L, B</td><td>Returns to the cellar door, sighs</td></tr>
<tr><td>03:40</td><td>H</td><td>“Thought the bell rope was decoration”</td></tr>
<tr><td>04:20</td><td>T</td><td>“Oh, you can pull it”, laughs</td></tr></table>
<p><b>Repeated pattern:</b> 4/6 players have H and L codes. <b>Hypothesis:</b> the bell rope can't be read as interactive. <b>Change:</b> the rope sways slightly and chimes softly on approach. <b>Recheck:</b> at most 1/6 players with an H code.</p>` },
  steps: [
    "Write 1–2 design questions and observation codes with clear conditions",
    "Write an intervention threshold and 4–5 neutral interview questions",
    "Observe at least one player, logging codes with minutes and seconds",
    "Interview: open questions, questions about coded moments, rating last",
    "Write a repeated pattern or notable observation, two hypotheses, one smallest change and how to recheck"
  ],
  fields: [["Design question, codes and intervention threshold", "", 4], ["Code log (time · code · note)", "", 6], ["Interview questions used and notable answers", "", 4], ["Pattern · hypotheses · change · how to recheck", "", 4]],
  check: ["Each code has a clear logging condition", "Interview questions ask about specific events, without leading", "Conclusions rest on behaviour, with words used to explain", "At least two cause hypotheses", "The change is the smallest possible and has a way to recheck"]
};
GD_EN.practice.ps9 = {
  ex: { title: "Auditing real prices in the “Soul Lamp” store", html: `
<table><tr><th>Pack</th><th>Price (USD)</th><th>Gems</th><th>USD per gem</th></tr>
<tr><td>Small</td><td>1.99</td><td>100</td><td>0.0199</td></tr>
<tr><td>Medium</td><td>4.99</td><td>275</td><td>0.0181</td></tr>
<tr><td>Large</td><td>9.99</td><td>600</td><td>0.0167</td></tr>
<tr><td>Extra large</td><td>19.99</td><td>1,300</td><td>0.0154</td></tr></table>
<p>The 180-gem outfit ≈ 3.27 USD, but you must pay 4.99 USD and keep 95 leftover gems. Decoy “Medium+” pack at 8.99 USD / 450 gems (0.02 USD per gem) → drop it. Proposal: price the outfit at 275 gems or 3.99 USD in real money; show “≈ 3.3 USD” next to the gem price.</p>` },
  steps: [
    "Choose a free-to-play game and list every virtual currency pack with its real-money price",
    "Calculate the price per unit of virtual currency for each pack",
    "Convert three popular items to real money and calculate the leftovers",
    "Look for false anchors, decoy packs, offers placed after lost fights",
    "Propose a fix with one guardrail metric"
  ],
  fields: [["Virtual currency packs (price · amount · price per unit)", "", 5], ["Three popular items: virtual price · real price · leftover", "", 4], ["Price hiding, anchors or decoys found", "", 3], ["Proposed fix and guardrail metric", "", 3]],
  check: ["Per-unit prices and leftovers are calculated correctly", "Anchors, decoys and deliberate leftovers are told apart", "The proposal shows prices in real money", "At least one guardrail metric beyond revenue"]
};
GD_EN.practice.ps10 = {
  ex: { title: "Ethics review of a countdown on the new-player pack", html: `
<table><tr><th>Question</th><th>Score</th><th>Reason</th></tr>
<tr><td>Transparency</td><td>0</td><td>Wouldn't dare say the offer will come back</td></tr>
<tr><td>Benefit</td><td>1</td><td>Good-value pack, but the timer adds no value</td></tr>
<tr><td>Freedom to decline</td><td>2</td><td>Can be closed, no penalty</td></tr>
<tr><td>No targeting of weaknesses</td><td>1</td><td>Shown in the first session, age unknown</td></tr>
<tr><td>Time to think</td><td>0</td><td>The countdown creates false pressure</td></tr>
<tr><td>Reversible</td><td>1</td><td>Refund via store rules, hard to find</td></tr></table>
<p>Total 5/12. A/B: B is 165 USD ahead in the first week but 60 USD behind after 30 days. Proposal: drop the fake countdown.</p>` },
  steps: [
    "Describe the feature in one paragraph: what players see, tap and pay",
    "Check it against the three groups of game dark patterns and the general patterns",
    "Score the six-question test, noting the reason for each score",
    "Write a fix for each question scoring under 2",
    "Write a message to the team: goal, risks, alternative, guardrail metric"
  ],
  fields: [["Feature description", "", 3], ["Dark patterns matched", "", 3], ["Six-question test (score · reason)", "", 6], ["Message to the team", "", 5]],
  check: ["The dark pattern group is named correctly", "Each score has a specific reason", "Each question under 2 has a fix", "The message uses goals, risks and data, not just emotion", "There is a guardrail metric beyond revenue"]
};

// ───────────────────────── Guided exercises ─────────────────────────
GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.ps7 = {
  ctx: "A small horror action RPG has 200 playtesters. The average difficulty score is 3.3 on a 1 to 5 scale, where 3 is just right. Split apart, the steady-handed challenge lovers (60 people) score 2.0, while the newcomers who like atmosphere and story (70 people) score 4.4 and 40% of them quit at boss 2. The team plans to leave the difficulty unchanged.",
  qs: [
    { q: "Why shouldn't the team leave it unchanged just because the average is 3.3?", o: ["Because 3.3 is too hard for nearly everyone", "Because the average hides two opposite groups", "Because 200 people is too few to conclude anything", "Because self-rated difficulty is never useful"], e: "One group finds it too easy, another too hard; the number in the middle describes a player who does not exist." },
    { q: "Which axis should be measured by behaviour rather than by asking for opinions?", o: ["The players' motivation axis", "The daily play context axis", "The skill axis", "No axis can be measured"], e: "Skill can be measured by behaviour, such as attempts at the first boss; motivation has to be asked." },
    { q: "Which approach serves the story-loving newcomers without watering down the core for the main group?", o: ["Lower the whole game to medium", "Remove boss 2 from the game", "An assist valve players enable", "Extra gold for beating the boss"], e: "An optional valve keeps the core intact for the main group and gives those who need help a way through." },
    { q: "What do newcomers who like challenge need most?", o: ["A defeat screen showing what hit them", "An easy mode switched on from the start", "Many more story cutscenes to watch", "No penalty at all when the hero dies"], e: "They want to understand their mistakes and improve, not to have it easier." },
    { q: "A colleague proposes giving each playtester a Bartle label. What is the most sensible response?", o: ["Agree, Bartle is the industry standard model", "Keep profiles; labels are only hints", "Label new players, skip veteran players", "Drop every kind of player segmentation"], e: "Bartle was made for MUDs and motivations do not exclude each other; a single label throws away a lot of information." },
    { q: "Which metric is best to recheck in the next playtest round?", o: ["The overall average across all 200 players", "How many praised the graphics at the end", "Total hours played across the whole round", "Main-group score and newcomer quit rate"], e: "Per-group metrics, for example a main-group score between 2.8 and 3.2 and a newcomer quit rate under 20%, show whether the change hit the right group." }
  ]
};
GD_EN.guided.ps8 = {
  ctx: "You observe 6 playtesters at the start of the Bell Tower level of a horror puzzle game, where they must pull a bell rope to open a cellar door. 4 people circle around for a long time, one says the level is too hard but never dies, and one says they thought the bell rope was decoration.",
  qs: [
    { q: "The player who said “too hard” never died. What is the real problem most likely to be?", o: ["The enemies here are too strong", "They can't read what to use", "The game's controls are too twitchy", "They don't like this genre of game"], e: "The behaviour (lost, no deaths) shows the problem is readability, not difficulty." },
    { q: "When a player has been silent for a long time, how should you prompt?", o: ["“What are you thinking?”", "“Why haven't you pulled it?”", "“Try looking up there”", "Stay silent the whole session"], e: "A neutral prompt doesn't change thinking and doesn't hint at the answer." },
    { q: "Someone has circled for 2 minutes but is still trying new spots. The threshold is 5 minutes with no new hypothesis. What should you do?", o: ["Give a hint now to save some time", "Stop the playtest session right here", "Don't help yet, keep coding", "Ask why they haven't seen the rope"], e: "They haven't reached the threshold and are still trying new approaches; helping early loses data." },
    { q: "Which interview question is best after the session?", o: ["Did you find the bell rope hard to spot?", "Did you like this level or not, overall?", "With hints, would you have kept playing?", "Tell me about entering the bell tower"], e: "Retelling a specific event does not suggest an answer." },
    { q: "One player frowns throughout this section. What is the most cautious conclusion?", o: ["They're very annoyed, fix the level now", "No conclusion yet; read the sequence", "They're bored and about to give up", "They're happy because they're focused"], e: "A single expression has many meanings; a frown can mean focus. Read the sequence and compare with that person's baseline." },
    { q: "Which smallest change tests the hypothesis “the bell rope looks like decoration”?", o: ["A big tutorial text box mid-screen", "Remove the cellar door from the level", "The rope sways on approach", "Rebuild the whole level from scratch"], e: "A small in-world signal (swaying, a soft chime) tests exactly that hypothesis without changing the whole level." }
  ]
};
GD_EN.guided.ps9 = {
  ctx: "A free-to-play game's store: 1.99 USD buys 100 gems, 4.99 USD buys 275 gems, 9.99 USD buys 600 gems. An outfit costs 180 gems. The team wants to add an 8.99 USD pack for 450 gems and an offer that appears right after a player loses to a boss.",
  qs: [
    { q: "Buying the outfit with the 4.99 USD pack leaves how many gems?", o: ["95 gems", "75 gems", "105 gems", "180 gems"], e: "275 − 180 = 95, not enough for another outfit." },
    { q: "What is the price per gem of the 8.99 USD pack for 450 gems, and what role does it play?", o: ["0.015 USD, the best deal in the store", "0.018 USD, just an ordinary pack", "0.02 USD, a decoy option", "0.01 USD, a pack for new players"], e: "8.99 / 450 ≈ 0.02 USD per gem, the most expensive; it only makes the 600-gem pack look like a bargain." },
    { q: "What does an offer shown right after losing to a boss exploit?", o: ["The endowment effect of owned items", "Decisions made at emotional peaks", "The special pull of a zero price", "Splitting a price into daily amounts"], e: "Right after a loss, players decide emotionally more easily; this targets a weakness." },
    { q: "Which fix reduces price hiding most clearly?", o: ["Add one more intermediate currency layer", "Rename gems to diamonds to feel fancier", "Give more free gems every single day", "Show “≈ 3.3 USD” by the 180-gem price"], e: "Showing the real-money price gives players the information to weigh it up themselves." },
    { q: "Why does the first purchase often make players spend more afterwards?", o: ["Barrier gone; they now feel like spenders", "Item prices drop after the first purchase", "The game forces a second purchase on them", "The purchased gems expire very quickly"], e: "The technical barrier, the need for consistency and the endowment effect act together." },
    { q: "Which guardrail metric should be tracked alongside revenue when changing the store?", o: ["How many people open the store", "Refund rate and price complaints", "How many gems are given out daily", "How many packs are on display"], e: "Refunds and complaints show whether players feel cheated." }
  ]
};
GD_EN.guided.ps10 = {
  ctx: "The team wants to add a 2-hour expiry timer to the 5 USD new-player pack, although the offer actually appears for every new player. A/B test with 10,000 players per group: without the countdown, 200 people buy and 1,200 are still playing after 30 days; with the countdown, 240 buy, refunds are higher, and 1,050 are still playing after 30 days.",
  qs: [
    { q: "Which type of dark pattern is this timer?", o: ["A fake countdown", "A confirmshaming button", "A friend-invite pyramid", "A hard-to-cancel plan"], e: "A time limit that isn't real, used to create pressure to buy." },
    { q: "In the six-question test, which question scores lowest most clearly?", o: ["Freedom to decline the offer", "Reversing the purchase later", "Transparency, time to think", "The real benefit of the pack"], e: "The team wouldn't dare say the offer will come back, and the fake countdown takes away time to weigh it up." },
    { q: "Before refunds, how much more pack revenue does the countdown group make?", o: ["100 USD", "250 USD", "150 USD", "200 USD"], e: "(240 − 200) × 5 = 200 USD." },
    { q: "Why does measuring for only a few days easily lead to the wrong choice?", o: ["Revenue can't be measured in a few days", "Lost trust shows up later than revenue", "Players buy nothing in the first week", "Every A/B test gives the wrong result"], e: "Revenue shows up at once; retention, refunds and legal risk come later." },
    { q: "What is the best way to open in the meeting?", o: ["“This is unethical, I won't build it”", "“Up to you all, I'm fine either way”", "“Just ship it, ask legal afterwards”", "“What's the goal? Risks and options”"], e: "Start from the shared goal, then bring risks, an alternative and guardrail metrics." },
    { q: "Which alternative keeps the goal without manipulating?", o: ["Use a real time limit, stated", "Cut the countdown to 30 minutes", "Add an alarm sound near the end", "Hide the close button for a while"], e: "A real, clearly stated time limit still gives players a reason to decide without deceiving them." }
  ]
};

// ───────────────────────── Further reading ─────────────────────────
GD_EN.references = GD_EN.references || {};
GD_EN.references.ps7 = {
  play: ["Elden Ring (spirit ash and player summons as optional assist valves)", "Mario Kart 8 Deluxe (smart steering, auto-accelerate)", "Fortnite (compare the building mode with Zero Build)", "Magic: The Gathering Arena (find cards for each of Timmy, Johnny and Spike in one set)"],
  read: ["Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs – Richard Bartle (1996)", "The Gamer Motivation Model and the Quantic Foundry blog – Nick Yee", "Timmy, Johnny, and Spike – Mark Rosewater (Making Magic)", "The End of Average – Todd Rose (the average person does not exist)"]
};
GD_EN.references.ps8 = {
  play: ["Play a puzzle game with developer commentary (Half-Life 2 or Portal) and note the places the team says it fixed after playtests", "Watch a video of someone playing a horror game for the first time, mute it, and code L, H, C, B, T, X"],
  read: ["Games User Research – Drachen, Mirza-Babaei, Nacke (eds.)", "The Gamer's Brain – Celia Hodent", "The Mom Test – Rob Fitzpatrick (asking without leading)", "Rocket Surgery Made Easy – Steve Krug (running short, lean tests)"]
};
GD_EN.references.ps9 = {
  play: ["A free-to-play phone game: tabulate its currency packs and calculate the price per unit", "Path of Exile (a store of mostly cosmetics and conveniences)"],
  read: ["Mental Accounting and Consumer Choice – Richard Thaler (1985)", "The Red and the Black – Drazen Prelec, George Loewenstein (1998)", "Predictably Irrational – Dan Ariely (zero price, anchoring, decoys)", "Free-to-Play: Making Money From Games You Give Away – Will Luton"]
};
GD_EN.references.ps10 = {
  play: ["Deep Rock Galactic (earning from cosmetics, not selling power)", "Open the store of a game you play and check it against the dark pattern list in the lesson"],
  read: ["Dark Patterns in the Design of Games – Zagal, Björk, Lewis (2013)", "FTC press release on Epic Games (December 2022)", "Online Manipulation: Hidden Influences in a Digital World – Susser, Roessler, Nissenbaum (2019)", "Persuasive Technology – B. J. Fogg (2003)"]
};

// ───────────────────────── Sources ─────────────────────────
GD_EN.sourceCatalog = Object.assign(GD_EN.sourceCatalog || {}, {
  paBartle03: { t: "Designing Virtual Worlds (book)" },
  paRose: { t: "The End of Average (book)" },
  paEricsson: { t: "Protocol Analysis: Verbal Reports as Data (book)" },
  paMomTest: { t: "The Mom Test (book)" },
  paBarrett: { by: "Lisa Feldman Barrett et al." },
  paBjork: { t: "Memory and metamemory considerations in the training of human beings (in Metacognition: Knowing about Knowing)" },
  paKrug: { t: "Rocket Surgery Made Easy (book)" },
  paKnutson: { by: "Brian Knutson et al." },
  paMathur: { by: "Arunesh Mathur et al." },
  paZagal: { by: "Jose Zagal, Staffan Björk, Chris Lewis" },
  paFtcEpic: { t: "Fortnite Video Game Maker Epic Games to Pay More Than Half a Billion Dollars over FTC Allegations of Privacy Violations and Unwanted Charges (press release)" },
  paFtcHoyo: { t: "Genshin Impact Game Developer Will Be Banned from Selling Lootboxes to Teens Under 16 without Parental Consent, Pay a $20 Million Fine (press release)" },
  paFogg: { t: "Persuasive Technology: Using Computers to Change What We Think and Do (book)" },
  paNudge: { t: "Nudge (book)" },
  paDSA: { t: "Digital Services Act (Regulation (EU) 2022/2065)", by: "European Union" },
  paCPC: { by: "Consumer Protection Cooperation (CPC) Network and European Commission" }
});

GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  ps7: { note: "The list of 12 motivations follows Quantic Foundry's public description; the model is based on self-report surveys. Details about Elden Ring, Mario Kart 8 Deluxe and Fortnite's Zero Build mode (2022) are public information about the games. The numbers for “The Bronze Bell at the Village Edge” are illustrative and have been recalculated." },
  ps8: { note: "Research on facial expressions is still debated; the lesson follows the cautious position of Barrett and colleagues (2019). The 30-second and 5-minute thresholds and the code set are working conventions, not scientific standards. The “Bell Tower” numbers are illustrative." },
  ps9: { note: "Much spending research was done outside games; applying it to virtual currencies is a reasonable extrapolation. Zendle and Cairns' result is a correlation. Rules on virtual currencies and random items change over time and by country. The “Soul Lamp” store prices are illustrative and have been recalculated." },
  ps10: { note: "Amounts and allegations in the two FTC cases follow the FTC's press releases; allegations are not court findings. Laws on loot boxes and dark patterns change fast and differ between countries; check the latest version. The six-question scale is a working tool proposed by this lesson. The A/B test numbers are illustrative and have been recalculated." }
});
