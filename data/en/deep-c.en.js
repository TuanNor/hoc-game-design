// English content: deeper sections for the core lessons (part 3: lessons 16–22).
window.GD_EN = window.GD_EN || {};

GD_EN.deepen("l16", `
<h3>Why game stories reach players: the psychology</h3>
<p>Research on <b>narrative transportation</b> (Green &amp; Brock, 2000) shows that once people are “absorbed” in a story, they look for flaws less and feel more strongly. Games add something books and films lack: <b>the player acts</b>. Stories players help create are remembered and valued more (close to the IKEA effect in the <a href="#/bai/ps6">Biases</a> lesson), and choices with consequences feed the need for Autonomy (the <a href="#/bai/ps3">Motivation</a> lesson).</p>
<p>Environmental storytelling relies on the brain's ability to <b>infer</b>: we see a few objects and fill the gaps into a story ourselves. Stories players infer are remembered longer than stories told outright, because they put in the effort of thinking.</p>
<div class="case"><b>Case study: Gone Home</b><p>Gone Home (2013) has almost no characters on screen. Players walk through an empty house, reading letters and looking at belongings, and piece together a family's story themselves. There's no combat and no branching choice, yet many players retell the story as if they discovered it themselves, precisely because they inferred it.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“A good story needs lots of cutscenes.”</b> Cutscenes take control out of players' hands; the strongest stories usually come from what players do or work out themselves.</li>
<li><b>“A choice only matters if it changes the ending.”</b> Small consequences the world remembers (a character mentioning it later) are enough to create a sense of autonomy.</li>
</ul>
<h3>Trade-offs</h3>
<p>Environmental storytelling respects players but many will miss it; telling it outright guarantees everyone understands but is shallower. Many games do both: a clearly told main thread, with deep details for the curious to find.</p>`,
{ q: "Why are stories players infer from the environment often remembered for a long time?", o: ["Because there's more text", "Because players put in the effort of inferring, like valuing what you made yourself", "Because of the music", "Because they're shorter"], e: "Environmental storytelling relies on the brain's ability to fill gaps." });

GD_EN.deepen("l17", `
<h3>Why both data and designers can be wrong: the psychology</h3>
<p>Players say one thing and do another (the Prototype lesson), so behavioural data is precious. But data has traps too: <b>survivorship bias</b> (measuring only those still playing, forgetting those who left before sending data) and the designer's own <b>confirmation bias</b> (looking for numbers that support what you already believe). Players who know they're being watched may also behave differently; how strongly is debated, but enough to be careful.</p>
<p>Countermeasures: set questions and success criteria <b>before</b> looking at the data, measure those who leave too, and combine numbers (what, where) with observation (why).</p>
<div class="case"><b>Case study: Halo 3's user research lab</b><p>A Wired article (2007) described how Microsoft and Bungie tested Halo 3: thousands of hours of playtesting in a lab, recording where players died, then drawing heatmaps over each level. When an area had too many deaths clustered in one spot, the team reviewed player video to understand why, then changed the layout or the enemies. Numbers pointed to the place; observation explained the reason.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“With data, you don't need observation.”</b> Data shows where players quit, not why.</li>
<li><b>“The A/B test winner is right forever.”</b> A short-term win (more purchases) can cause long-term harm (players leaving).</li>
</ul>
<h3>Trade-offs</h3>
<p>Collecting lots of data gives a fuller picture but costs analysis effort and raises privacy questions. Only log events that answer questions you've set.</p>`,
{ q: "What is “survivorship bias” in game data?", o: ["Only skilled players play games", "Measuring only those still playing, missing those who left before sending data", "Data is always right", "Players lie"], e: "Measure where players drop off too, not just those who stay." });

GD_EN.deepen("l18", `
<h3>Why projects are always late: the psychology</h3>
<p>Kahneman &amp; Tversky called it the <b>planning fallacy</b>: we estimate our own tasks by the smoothest possible scenario, even knowing earlier projects ran late. Buehler, Griffin &amp; Ross (1994) found students predicted their thesis completion times too optimistically, even when asked to think about past delays.</p>
<p>Two more biases when cutting features: <b>sunk cost</b> (we've spent 3 weeks, so it's painful to cut) and the <b>IKEA effect</b> (features you built always seem more valuable than they are) (the <a href="#/bai/ps6">Biases</a> lesson). Countermeasures: estimate from similar finished projects (not gut feeling), add buffers, and decide cuts by remaining value, not effort already spent.</p>
<div class="case"><b>Case study: Stardew Valley</b><p>Eric Barone made Stardew Valley almost entirely alone over about four and a half years before its 2016 release, far longer than first planned. The game's story shows both sides: a large scope is achievable for one person with enough persistence, but the planning fallacy is real, and for a studio with salaries to pay, years of delay are often fatal.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“This time will be different.”</b> That's the planning fallacy itself. Use data from past projects, not feelings.</li>
<li><b>“It's nearly done, so keep it.”</b> Effort spent isn't a reason; only value to players and remaining cost matter.</li>
</ul>
<h3>Trade-offs</h3>
<p>Cutting early protects the deadline and quality but may lose a feature that would have become a highlight. Keeping a small prototype of the cut feature to revisit in a later update is a common balance.</p>`,
{ q: "What is the planning fallacy?", o: ["Planning in too much detail", "Estimating time by the smoothest scenario, even though earlier projects ran late", "Not planning", "Cutting too many features"], e: "Countermeasure: estimate from similar finished projects and add buffers." });

GD_EN.deepen("l19", `
<h3>Why pillars help the whole team: the psychology</h3>
<p>A game team makes thousands of small decisions each week. Nobody can hold the whole vision in working memory (the <a href="#/bai/ps2">Memory and learning</a> lesson). Short, memorable pillars create a <b>shared mental model</b>: everyone can ask “does this serve a pillar?” without waiting for a lead to answer.</p>
<p>Pillars are also a way to state the <b>emotional promise</b> to players: one sentence, “playing this game you'll feel ___”. Every feature that doesn't feed that promise is a candidate to cut, even if it's good.</p>
<div class="case"><b>Case study: DOOM (2016)'s “push-forward combat”</b><p>The DOOM (2016) team talked about the idea of “push-forward combat”: players should charge into fights instead of hiding. The mechanics serve it directly: glory kills drop health, chainsaw kills drop ammo. To survive, you have to push forward. One clear guiding sentence pulled the health, ammo, enemy and level systems toward a single feeling.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“More pillars are more complete.”</b> Past 5, nobody remembers them, and they start to conflict.</li>
<li><b>“Pillars are set once and done.”</b> Pillars can change when prototypes show the real emotion differs from what was planned, but deliberately and with the whole team informed.</li>
</ul>
<h3>Trade-offs</h3>
<p>Tight pillars give a game a clear identity but exclude some players and good ideas. Loose pillars are easy to agree on but don't help decisions.</p>`,
{ q: "Why do short, memorable pillars help the whole team decide?", o: ["They're easy to print", "They create a shared mental model so everyone can check decisions without asking the lead", "They reduce team size", "They replace documentation"], e: "Nobody can remember the whole vision; pillars are a summary everyone can hold." });

GD_EN.deepen("l20", `
<h3>Why live ops slides easily into manipulation: the psychology</h3>
<p>Live ops uses many of the most powerful psychological mechanisms: variable rewards and habits (the <a href="#/bai/ps4">Rewards</a> lesson), loss aversion with login streaks and limited-time items, sunk cost with purchased battle passes (the <a href="#/bai/ps6">Biases</a> lesson). One more: the <b>endowed progress effect</b>. Nunes &amp; Drèze (2006) handed out car-wash loyalty cards: one needing 8 stamps, another needing 10 but with 2 already stamped. The pre-stamped group completed far more often, though the real number of stamps needed was the same. Battle passes that open with a few free levels use exactly this effect.</p>
<p>The ethical line: do these mechanisms help players enjoy the game, or just make them play out of fear of loss and spend under pressure?</p>
<div class="case"><b>Case study: car-wash cards and battle passes</b><p>Nunes &amp; Drèze's experiment shows that feeling “already part of the way there” drives people to continue. Many modern battle passes give the first few levels very quickly or grant progress on purchase: a reasonable use of psychology if the rewards have real value, but it becomes pressure when combined with countdowns and “buy levels to finish before the season ends”.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“High retention means a good game.”</b> Retention through obligation and fear of loss differs from retention because players want to come back.</li>
<li><b>“Players choose to pay, so there's no problem.”</b> When design deliberately exploits biases, especially with minors, that choice isn't fully free.</li>
</ul>
<h3>Trade-offs</h3>
<p>A dense live ops cadence keeps the community lively but burns players out and costs content. A sparser cadence with rest weeks lowers short-term numbers but keeps players longer.</p>`,
{ q: "What does the “endowed progress” effect (Nunes & Drèze, 2006) show?", o: ["People like gifts", "Feeling part of the way there drives people to finish, even when the real amount of work is the same", "Loyalty cards are useless", "Players hate battle passes"], e: "Battle passes that open with a few quick levels use exactly this effect." });

GD_EN.deepen("l21", `
<h3>Why people behave differently online: the psychology</h3>
<p>John Suler (2004) described the <b>online disinhibition effect</b>: anonymity, not seeing the other person, and no immediate consequences lead people to say things they'd never say face to face. On top of that, <b>social comparison</b> (Festinger, 1954) makes ranks and wins touch self-esteem: losing in front of others hurts more than losing alone, and people readily blame teammates (self-serving bias, in the <a href="#/bai/ps6">Biases</a> lesson).</p>
<p>So design shapes behaviour: reduce channels for personal attacks, add useful ways to communicate, and reward good behaviour to feed the need for Relatedness (the <a href="#/bai/ps3">Motivation</a> lesson).</p>
<div class="case"><b>Case study: Apex Legends' pings and Overwatch's endorsements</b><p>Apex Legends (2019) has a ping system for marking enemy positions, items and directions with a single button, voiced by the characters. Players can coordinate without opening a mic, reducing chances for abuse. Overwatch (2018) added endorsements so players can recognise good teammates after a match: a way to reward positive behaviour instead of only punishing negative behaviour.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Toxicity is caused by bad people.”</b> Design (anonymity, rank pressure, open chat) makes bad behaviour more likely even among ordinary people.</li>
<li><b>“Just punish harder.”</b> Punishment is necessary, but rewarding good behaviour and reducing opportunities for harm matter too.</li>
</ul>
<h3>Trade-offs</h3>
<p>Restricting communication reduces toxicity but loses some “people fun”. Many games turn off chat with strangers by default but keep pings and chat for friend groups.</p>`,
{ q: "What does the online disinhibition effect (Suler, 2004) explain?", o: ["Why online games lag", "Why anonymity and not seeing faces make people say things they wouldn't face to face", "Why players like rankings", "Why players buy skins"], e: "Communication design (pings, endorsements) reduces opportunities for this behaviour." });

GD_EN.deepen("l22", `
<h3>Why a great team is more than great people: the psychology</h3>
<p>Amy Edmondson (1999) studied work teams and introduced <b>psychological safety</b>: the belief that you can raise mistakes, weak ideas and “silly” questions without being punished. Google's Project Aristotle (published 2015), looking for what makes teams effective, also ranked psychological safety first. In game development, where constant trial and error is needed, an unsafe team hides problems until it's too late.</p>
<p>Leads are subject to biases like anyone: confirmation bias when reviewing their own designs, the IKEA effect with their own ideas. Good reviews separate opinions from the person who gave them and ask “what will players feel?” instead of “do I like it?”.</p>
<div class="case"><b>Case study: Pixar's Braintrust</b><p>In <i>Creativity, Inc.</i>, Ed Catmull describes the “Braintrust”: regular meetings where a director presents a film in progress and gets candid feedback from experienced filmmakers. The key rule: the Braintrust <b>has no authority to give orders</b>; the director decides what to take on. That keeps feedback frank without becoming a mandate, and presenters don't have to be defensive.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“A good lead is the one with the answers.”</b> A good lead creates an environment where the best answer can emerge, even from newcomers.</li>
<li><b>“Psychological safety means no criticism.”</b> The opposite: safety means being able to criticise the work frankly without fear of personal attack.</li>
</ul>
<h3>Trade-offs</h3>
<p>Open discussion improves ideas, but someone has to make the final call or it never ends. Clearly separating “feedback time” from “decision time” gives you both.</p>`,
{ q: "What is “psychological safety” in a team?", o: ["Nobody is ever criticised", "The belief that you can raise mistakes and ideas without being punished", "High salaries", "Working from home"], e: "It gets problems raised early, vital when making games requires constant trial and error." });
