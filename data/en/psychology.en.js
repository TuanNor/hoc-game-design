// English content: Player psychology chapter (ps1–ps3).
window.GD_EN = window.GD_EN || {};
GD_EN.lessons = GD_EN.lessons || {};

Object.assign(GD_EN.lessons, {
  ps1: {
    time: "45 min",
    title: "Perception and attention: what players actually see",
    summary: "Players don't see everything on screen. They only see what they attend to, and attention is a very narrow resource.",
    goals: ["Understand why players miss things right in front of them", "Use principles of perception to make important things stand out", "Know the response-time limits the brain treats as “instant”"],
    body: `
<h3>The phenomenon: “The door is right there, why does nobody see it?”</h3>
<p>In countless playtests, designers sit behind players wanting to shout: the door is in the middle of the screen! The player isn't bad. Their brain is doing its job: <b>filtering out almost everything</b> to focus on the few things that matter for the current goal.</p>

<h3>The psychology</h3>
<ul>
<li><b>Selective attention.</b> In Simons &amp; Chabris's famous experiment (1999), viewers told to count basketball passes often failed to notice a person in a gorilla suit walking through the middle of the scene; about half missed it. This is called <i>inattentional blindness</i>; it has been replicated many times and the evidence is strong.</li>
<li><b>Change blindness.</b> If a change happens during a blink, a scene cut, or a big effect elsewhere, people often don't notice it. A health bar dropping during a large explosion is easily missed.</li>
<li><b>The eye's natural priorities.</b> Motion, light–dark contrast, saturated colour, faces and text grab the eye first. That's why a motionless enemy in a dark corner is nearly invisible.</li>
<li><b>Gestalt principles.</b> The brain groups things that are close together, similar, or moving together. Two buttons placed side by side will be read as “related”, whether you intended it or not.</li>
<li><b>Time limits.</b> According to research on interface response times (Miller 1968, popularised by Nielsen), feedback in under about 0.1 seconds feels instantaneous; slower than that and users start to sense a delay. Adults' reaction time to a visual signal is typically around 0.2–0.3 seconds.</li>
</ul>

<h3>Applying it to design</h3>
<ol>
<li><b>One important thing at a time.</b> If three things flash at once, none stands out.</li>
<li><b>A consistent visual language.</b> One colour or shape for “climbable”, “breakable”, “dangerous”, kept the same throughout the game. Players learn it once and use it forever.</li>
<li><b>Telegraphs must be longer than reaction time.</b> A 0.15-second warning is unfair for most players; 0.5–1 second for a strong attack is a reasonable starting point, then tune it through playtesting.</li>
<li><b>Don't hide important information while the screen is noisy.</b> Low-health warnings should come with sound and rumble, not just visuals.</li>
<li><b>Button feedback under 0.1 seconds.</b> Effects and sounds on a press must appear almost immediately, even if the actual action takes longer.</li>
</ol>

<div class="case"><b>Case study: Team Fortress 2</b><p>Valve designed the 9 classes to be recognisable <b>by silhouette alone</b> from a distance: the bulky Heavy, the slim Scout, the Pyro with a tank on its back. The two team colours (red, blue) are kept clearly distinct, and held weapons are oversized to help identify each class. The team described this approach in the paper “Stylization with a Purpose” (Mitchell, Francke, Eng, 2007). The result: even in a chaotic match, players instantly know who the biggest threat is.</p></div>

<div class="case"><b>Case study: Mirror's Edge</b><p>The world is almost entirely white; objects the player can use to run and climb (pipes, ledges, doors) are painted red. Red here is a consistent visual language: it replaces arrows, and because it stands out against white, the eye catches it even at speed.</p></div>

<h3>Common misconceptions</h3>
<ul>
<li><b>“Make it bigger and players will see it.”</b> Size isn't enough if the thing sits outside the area the player is attending to. Placing it on the eye's path (near the current goal) matters more than making it big.</li>
<li><b>“Only bad players miss things.”</b> Inattentional blindness happens to skilled players too, especially when highly focused. Skilled players sometimes miss more because their focus is narrower.</li>
<li><b>“Just add an indicator.”</b> Every new indicator competes for attention with the old ones. Adding one thing dims another.</li>
</ul>

<h3>Trade-offs</h3>
<p>A very explicit visual language (yellow paint on everything climbable) makes a game easy to read but can damage the sense of discovery and the believability of the world. There's no universal right answer; choose according to the experience you want and verify it through playtesting.</p>`,
    takeaways: ["Players only see what they're attending to", "One important thing at a time, with a consistent visual language", "Telegraphs longer than reaction time; button feedback under 0.1 seconds"],
    exercise: "Take a screenshot of a chaotic moment in an action game. List, in order, what your eye sees in the first second, then compare it with what the player most needs to see at that moment.",
    quiz: [
      { q: "Players don't see a door in the middle of the screen during a fight. The most reasonable explanation?", o: ["The players are bad", "Selective attention: the brain filters out what isn't relevant to the current goal", "The screen is too small", "The door isn't pretty enough"], e: "This is inattentional blindness, and it happens to everyone." },
      { q: "Within what time should button feedback appear to feel instantaneous?", o: ["Under about 0.1 seconds", "About 1 second", "About 2 seconds", "It doesn't matter"], e: "Above about 0.1 seconds users start to feel a delay." },
      { q: "Why did Team Fortress 2 make characters recognisable by silhouette?", o: ["To save on graphics", "So players can read threats from a distance, even in chaotic fights", "Because of engine limits", "To make the game darker"], e: "The brain recognises shapes faster than detail." }
    ],
    practice: {
      ex: { title: "Reading a chaotic frame", html: `<p><b>Scene:</b> a boss fight, 4 players, lots of explosion effects.</p><p><b>What the eye sees in the first second:</b> (1) the big explosion mid-screen, (2) floating damage numbers, (3) the boss.</p><p><b>What most needs to be seen:</b> the red ring underfoot warning of the next attack, covered by the explosion effects.</p><p><b>Fix:</b> dim other players' effects, give the warning ring a bright white outline and its own sound, add a light rumble when the player stands inside it.</p>` },
      steps: ["Pick a chaotic frame from a game", "Write down, in order, what your eye sees in the first second", "Identify what the player most needs to see at that moment", "Propose 2–3 changes to make it stand out, using the principles in this lesson"],
      fields: [["Game and frame", ""], ["What the eye sees in the first second (in order)", ""], ["What the player most needs to see", ""], ["Proposed changes", ""]],
      check: ["A clear order of what the eye sees", "Proposals based on specific perceptual principles (contrast, motion, position…)", "The proposals don't add too many new indicators"]
    }
  },
  ps2: {
    time: "45 min",
    title: "Memory and learning: teaching without overload",
    summary: "Working memory is tiny. Games that teach well split things up, let players act right away, and remind them at the right time.",
    goals: ["Understand the limits of working memory and cognitive load", "Tell “knowing what” apart from “knowing how”", "Design tutorials that don't overwhelm players"],
    body: `
<h3>The phenomenon: read the tutorial, forget it immediately</h3>
<p>The game shows a panel with 6 buttons and explanations. The player reads it all, presses “Got it”, and 30 seconds later can't remember the dodge button. They're not lazy readers. They just poured too much into a very small container.</p>

<h3>The psychology</h3>
<ul>
<li><b>Working memory is very narrow.</b> The figure “7 ± 2” (Miller, 1956) is often quoted, but later research (Cowan, 2001) suggests the real limit is closer to <b>about 4 chunks</b> when information isn't rehearsed. Everything players must hold in mind at once (the goal, buttons, enemies, health) takes up space there.</li>
<li><b>Cognitive load</b> (Sweller, 1988). There are three kinds: <i>intrinsic</i> load (the inherent difficulty of what's being learned), <i>extraneous</i> load (caused by poor presentation: long text, cluttered UI), and <i>germane</i> load (the effort of building new understanding). Designers can't reduce the intrinsic load of a hard mechanic, but they can reduce extraneous load.</li>
<li><b>Two kinds of memory.</b> Knowing “what” (enemy names, the story) and knowing “how” (pulling off a combo, timing a jump). Control skills are learned by doing and repetition, not by reading.</li>
<li><b>The forgetting curve and spaced repetition.</b> From Ebbinghaus's experiments (1885) to today, the result is very stable: what isn't used again fades quickly; reviewing at growing intervals helps memory last longer than cramming once.</li>
<li><b>Three stages of skill learning</b> (Fitts &amp; Posner, 1967): <i>cognitive</i> (thinking through each step, frequent mistakes), <i>associative</i> (fewer mistakes, faster), <i>autonomous</i> (doing it without thinking, freeing attention for other things). Only once a skill is automatic do players have room in their heads for the next one.</li>
</ul>

<h3>Applying it to design</h3>
<ol>
<li><b>One new thing at a time.</b> Wait until the previous skill is nearly automatic before teaching the next.</li>
<li><b>Teach by doing, when it's needed.</b> Show a button right when the player needs it, not on the first screen.</li>
<li><b>Reduce extraneous load.</b> Short text, consistent icons, no more than 2–3 ideas per panel.</li>
<li><b>Spaced reminders.</b> A mechanic learned in level 2 should come back in levels 3, 5 and 9, each time combined with something a little new. This is exactly the “practise – combine – test” step from the difficulty lesson.</li>
<li><b>Provide a reference.</b> Players returning after a week will have forgotten. A controls page or context-sensitive reminders save them from relearning everything.</li>
</ol>

<div class="case"><b>Case study: Portal</b><p>Each early test chamber teaches exactly <b>one idea</b>: this room only has the blue portal, the next lets you fire the second portal, the one after adds the “momentum is conserved through portals” physics. There are no long text panels; the rules are discovered by doing. By the hard final chambers, the early skills have become automatic, so players have room to think about the puzzle.</p></div>

<div class="case"><b>Case study: fighting games and training mode</b><p>Modern fighting games usually have a training mode where you can pause, slow down and repeat a single move. This supports the cognitive and associative stages: players isolate one skill, repeat it until it's automatic, and only then bring it into real matches where working memory is busy with the opponent.</p></div>

<h3>Common misconceptions</h3>
<ul>
<li><b>“Players skip tutorials because they're too lazy to read.”</b> Usually the tutorial arrives at the wrong time: they don't need it yet, so the brain doesn't keep it.</li>
<li><b>“Teach everything up front to be safe.”</b> Cramming overloads working memory; much is forgotten before it's used.</li>
<li><b>“7 ± 2 is the maximum number of HUD elements.”</b> That figure is about short-term memory, not an interface rule; and the real limit during play is even smaller because players are busy controlling the game.</li>
</ul>

<h3>Trade-offs</h3>
<p>Teaching bit by bit makes a game easy to learn but can feel slow to experienced players. Common solutions: let players skip the tutorial, or teach so subtly that skilled players don't notice they're being taught.</p>`,
    takeaways: ["Working memory holds only about 4 chunks; don't pour in more", "Reduce extraneous load: teach one thing at a time, by doing, when it's needed", "Spaced reminders turn skills automatic"],
    exercise: "Pick the first 10 minutes of a game. Count how many new things are taught in each minute and point out the minute where players are most likely to be overloaded.",
    quiz: [
      { q: "According to more recent research, about how many chunks can working memory hold?", o: ["About 4", "About 20", "Unlimited", "Exactly 1"], e: "Cowan (2001) proposed about 4 chunks, smaller than the often-quoted 7 ± 2." },
      { q: "A long, cluttered text panel explaining a simple mechanic creates which kind of load?", o: ["Intrinsic load", "Extraneous load", "Germane load", "No load"], e: "Extraneous load comes from presentation, and designers can reduce it." },
      { q: "Why wait until an old skill is “automatic” before teaching a new one?", o: ["To make the game longer", "Automatic skills don't take up attention, leaving room for something new", "The engine requires it", "No reason"], e: "This is the autonomous stage in Fitts & Posner's model." }
    ],
    practice: {
      ex: { title: "Counting cognitive load in the first 3 minutes", html: `<table><tr><th>Minute</th><th>New things to remember</th><th>Notes</th></tr><tr><td>0–1</td><td>Moving, looking</td><td>Fine</td></tr><tr><td>1–2</td><td>Jump, attack, dodge, switch weapon, map</td><td>Overload: 5 new things</td></tr><tr><td>2–3</td><td>Nothing new</td><td>A rest, but it comes too late</td></tr></table><p><b>Fix:</b> move “switch weapon” and “map” to minutes 3–5, once players are used to attacking and dodging.</p>` },
      steps: ["Play the first 10 minutes of a game, noting each new thing taught and when", "Group them by minute and count the new things", "Mark minutes with 3 or more new things", "Propose ways to move, merge or teach-by-doing for the overloaded minutes"],
      fields: [["Game", ""], ["Table by minute: new things to remember", ""], ["Overloaded minutes and why", ""], ["Proposed fixes", ""]],
      check: ["Counts by minute", "Identifies the overloaded minutes", "Proposals move things or teach by doing, not just “shorter text”"]
    }
  },
  ps3: {
    time: "50 min",
    title: "Motivation: why people play",
    summary: "Players don't play for rewards. They play because games satisfy very human needs. Badly placed rewards can even kill the fun.",
    goals: ["Use Self-Determination Theory (SDT) to explain why a feature is compelling", "Tell intrinsic and extrinsic motivation apart, and recognise rewards that undermine fun", "Choose 1–2 core motivations for a game instead of touching all of them"],
    body: `
<h3>The phenomenon: add rewards and players get more bored</h3>
<p>A building game adds a daily quest: “place 20 wooden blocks, get 50 gold”. Players who already loved building now build for gold, finish the quest and quit. What used to be fun becomes a chore. This isn't rare; it has a name and it has been studied.</p>

<h3>The psychology</h3>
<ul>
<li><b>Self-Determination Theory (Deci &amp; Ryan).</b> People have three core psychological needs: <b>Competence</b> (feeling yourself improve), <b>Autonomy</b> (feeling you get to choose), <b>Relatedness</b> (feeling you belong and are cared about). Ryan, Rigby &amp; Przybylski (2006) found that how well a game satisfies these needs relates to how much players enjoy it and want to keep playing. It's one of the best-supported frameworks in game psychology.</li>
<li><b>Intrinsic and extrinsic.</b> Intrinsic motivation: doing something because it's enjoyable in itself. Extrinsic: doing it for something outside it (money, points, badges).</li>
<li><b>Rewards that undermine fun</b> (overjustification). In Lepper, Greene &amp; Nisbett's experiment (1973), children who liked drawing were promised a reward for drawing; later, without the reward, they drew less than children who had been promised nothing. A meta-analysis (Deci, Koestner &amp; Ryan, 1999) found that tangible rewards <b>promised in advance and tied to the activity</b> tend to reduce intrinsic motivation, while praise and feedback about competence can increase it. The size of the effect is debated, but the general direction is fairly solid.</li>
<li><b>Players differ in motivation.</b> Bartle's model (1996) splits players into 4 types, but it was built from text-based online role-playing games and isn't a measurement study. Quantic Foundry's model (Nick Yee) is based on surveys of very large numbers of players and has 12 motivations in 6 groups: <i>Action</i> (destruction, excitement), <i>Social</i> (competition, community), <i>Mastery</i> (challenge, strategy), <i>Achievement</i> (completion, power), <i>Immersion</i> (fantasy, story), <i>Creativity</i> (design, discovery). A person is usually strong in several motivations, not one single “type”.</li>
</ul>

<h3>Applying it to design</h3>
<ol>
<li><b>Ask of each feature: which need does it feed?</b> If it feeds neither Competence, Autonomy nor Relatedness, it's a candidate to cut.</li>
<li><b>Choose 1–2 core motivations and 1–2 secondary ones.</b> A game that touches all 12 usually doesn't touch any deeply.</li>
<li><b>Reward with information, not bribes.</b> Rewards that say “you've improved” (unlocking a new challenge, feedback on skill) support Competence. Rewards that say “do this to get paid” push players towards extrinsic motivation.</li>
<li><b>Don't attach extrinsic rewards to something that's already fun.</b> If players already love building, don't turn building into a paid quest.</li>
<li><b>Autonomy means meaningful choices, not more choices.</b> Three paths leading to the same result don't create a feeling of autonomy.</li>
</ol>

<div class="case"><b>Case study: Minecraft</b><p>Creative mode has almost no extrinsic rewards: no points, no quests. Players still build for hundreds of hours because building itself satisfies Autonomy (build anything), Competence (ever more complex builds) and Relatedness (sharing, building together). In Quantic Foundry's model, it's a game that pulls strongly on the Creativity group.</p></div>

<div class="case"><b>Case study: achievement systems</b><p>An achievement like “kill 1,000 enemies with the knife” can push skilled players to change how they play (Competence, Challenge). But achievements like “log in for 30 days” or “pick 500 flowers” often turn the game into a to-do list. The same tool has opposite psychological effects depending on how it's tied to actions.</p></div>

<h3>Common misconceptions</h3>
<ul>
<li><b>“More rewards mean more retention.”</b> Extrinsic rewards retain in the short term but can damage the original fun, so when the rewards stop, players stop too.</li>
<li><b>“This player is a Killer, that one is an Explorer.”</b> Everyone has several motivations at different strengths. Labelling people as one type leads to designing for imaginary players.</li>
<li><b>“Autonomy means open world.”</b> A linear game can still offer autonomy through build choices, solutions and play styles.</li>
</ul>

<h3>The dark side</h3>
<p>Understanding motivation helps make better games, but it can also be used to pressure players: daily quests create a sense of obligation, and losing a login streak makes people play out of fear of loss rather than fun. A check question: if you removed all the rewards, would players still want to do this?</p>`,
    takeaways: ["Three core needs: Competence, Autonomy, Relatedness", "Rewards promised in advance and tied to something already fun can kill the fun", "Choose 1–2 core motivations; each player has several motivations, not one “type”"],
    exercise: "Pick a game you like. List 4 features and note for each which SDT need it feeds, which Quantic Foundry motivation, and whether its reward is information or a bribe.",
    quiz: [
      { q: "The three core needs in Self-Determination Theory (SDT) are?", o: ["Competence, Autonomy, Relatedness", "Money, Points, Badges", "Discovery, Destruction, Competition", "Sight, Hearing, Touch"], e: "Deci & Ryan's SDT framework, widely studied in games." },
      { q: "Players who loved building build less once the “build 20 blocks, get 50 gold” quest is gone. What's happening?", o: ["Flow", "Rewards undermining fun (overjustification)", "The IKEA effect", "Loss aversion"], e: "An extrinsic reward turned something fun into paid work." },
      { q: "Why shouldn't Bartle's model be used as a law?", o: ["It's too new", "It was built from text-based role-playing games, isn't a measurement study, and people have several motivations", "It only applies to mobile games", "It's been banned"], e: "Use it as a hint; survey-based models like Quantic Foundry's are more detailed." }
    ],
    practice: {
      ex: { title: "Analysing the motivations of a farming game", html: `<table><tr><th>Feature</th><th>SDT need</th><th>Motivation</th><th>Reward</th></tr><tr><td>Arranging your own farm</td><td>Autonomy</td><td>Creativity (design)</td><td>No reward needed</td></tr><tr><td>New crops unlocked on level-up</td><td>Competence</td><td>Achievement</td><td>Information (you've improved)</td></tr><tr><td>Giving gifts to neighbours</td><td>Relatedness</td><td>Community</td><td>Information</td></tr><tr><td>Daily quest “harvest 30 carrots”</td><td>Unclear</td><td>Completion</td><td>Bribe (gold)</td></tr></table><p><b>Notes:</b> the daily quest risks turning harvesting into a chore. Proposal: turn it into an “order” placed by a character, with a small story (Relatedness), instead of just paying gold.</p>` },
      steps: ["Pick a game you like", "List 4 main features", "Note which SDT need and which motivation each feature feeds", "Classify each reward: information or bribe", "Pick the feature most at risk of killing the fun and propose a fix"],
      fields: [["Game", ""], ["4 features: SDT need · motivation · kind of reward", ""], ["The at-risk feature and proposed fix", ""]],
      check: ["Each feature is tied to a specific need, with an explanation", "Tells information rewards and bribes apart", "The fix keeps the original fun"]
    }
  }
});
