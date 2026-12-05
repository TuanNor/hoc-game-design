// English content: deeper sections for the core lessons (part 1: lessons 1–8).
window.GD_EN = window.GD_EN || {};
GD_EN.deepen = function (id, html, q) {
  const l = GD_EN.lessons && GD_EN.lessons[id];
  if (!l) return;
  l.body += `<div class="deep">${html}</div>`;
  if (q) l.quiz.push(q);
};

GD_EN.deepen("l01", `
<h3>Why it's hard: the psychology</h3>
<p>A designer's biggest difficulty isn't coming up with ideas but <b>seeing the game through the eyes of someone who knows nothing</b>. Psychology calls this the <i>curse of knowledge</i>: once you know something, it's very hard to imagine not knowing it. In a famous experiment (Newton, 1990), people tapping out a well-known song guessed about half of listeners would recognise it; in reality only about 1 in 40 did. A designer who has worked on a game for months is always the one tapping.</p>
<p>That's why a designer's real work revolves around <b>verification</b>: writing clearly so others understand (the Documents lesson), letting others play and watching (the Playtest lesson), and understanding how players see, remember and feel (the <a href="#/bai/ps1">Player psychology</a> chapter).</p>
<div class="case"><b>Case study: Valve's “Cabal” on Half-Life</b><p>According to Ken Birdwell's 1999 article on how Half-Life was made, Valve formed small cross-discipline groups to design each part of the game together, wrote shared documents, and had outsiders playtest constantly. Designers had to sit silently watching players get stuck, without explaining. It's an active defence against the curse of knowledge: replacing the designer's feelings with real players' behaviour.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“The designer is the person with the best ideas on the team.”</b> Ideas come from everyone; the designer is responsible for turning ideas into an experience that works and is right.</li>
<li><b>“Making a game you like is enough.”</b> Your taste is a good starting point, but target players may differ from you a lot in skill, time and motivation.</li>
</ul>
<h3>Trade-offs</h3>
<p>Listen to players too much and the game loses its identity; too little and it's only great for the team. Good designers hold the vision (the Pillars lesson) but use playtest data to check whether that vision actually reaches players.</p>`,
{ q: "How does the “curse of knowledge” affect designers?", o: ["Designers forget their own game", "Designers know the game so well they struggle to see where newcomers get confused", "Designers can't program", "Designers have too many ideas"], e: "That's why you let others play and observe, instead of judging it yourself." });

GD_EN.deepen("l02", `
<h3>Why core loops keep players: the psychology</h3>
<p>A good loop is a quickly repeating chain of <b>action → feedback → progress</b>. Each loop gives a little sense of <b>Competence</b> (seeing yourself improve, per SDT in the <a href="#/bai/ps3">Motivation</a> lesson), and each new loop opens a small <b>expectation</b> of the next reward (the <a href="#/bai/ps4">Rewards</a> lesson). When the loop repeats often enough in the same context, it becomes a habit: players start the next loop almost without deciding to.</p>
<p>The seconds loop decides how the controls feel (the Game feel lesson), the minutes loop decides whether choices matter, the meta loop gives reasons to come back. Without a sense of competence in the seconds loop, no meta loop can save the game.</p>
<div class="case"><b>Case study: Tetris</b><p>Classic Tetris has almost no meta loop: no unlocks, no gear, no story. People still play for hours because the seconds loop (rotate, drop a piece) and the minutes loop (stacking, clearing lines, rising speed) are compelling on their own: clear goals, immediate feedback, challenge rising with skill. It's a textbook core loop that creates flow without external rewards.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“The meta loop retains players in place of a fun core loop.”</b> The meta only gives reasons; if the minutes loop itself isn't fun, players leave once those reasons run out.</li>
<li><b>“More steps make a core loop deeper.”</b> Depth comes from choices with trade-offs within the loop, not from the number of steps.</li>
</ul>
<h3>Trade-offs</h3>
<p>Short, fast loops are easy to understand and return to, but risk monotony. Long loops feel like a journey, but each failure costs more. Choose the length to fit your target players' session time.</p>`,
{ q: "Why is classic Tetris compelling despite having almost no meta loop?", o: ["Because of great graphics", "Because the core loop creates flow on its own: clear goals, immediate feedback, challenge rising with skill", "Because of the story", "Because of daily rewards"], e: "The core loop must be fun on its own." });

GD_EN.deepen("l03", `
<h3>Why the same mechanic creates different emotions: the psychology</h3>
<p>MDA says designers tune mechanics and players feel aesthetics. But emotions depend not only on mechanics but on the <b>player</b>. Take the same “lose your gear on death” mechanic: a player who loves Challenge finds it thrilling; a player who loves Fantasy finds it annoying because it pulls them out of the story (the 12 motivations in the <a href="#/bai/ps3">Motivation</a> lesson). That's why dynamics must be verified with the right target players, not with the team itself.</p>
<p>MDA has also been criticised for looking at games mainly through mechanics. The DDE framework (Walk, Görlich &amp; Barrett, 2017) proposes also looking from the experience side: visuals, sound and story are also things designers tune to create emotions. Use MDA as a lens, not the full picture.</p>
<div class="case"><b>Case study: Papers, Please</b><p>The mechanics are dry: check documents, compare stamps, approve or deny, under a time limit with pay per case processed. But the character's family needs money for food, heating and medicine. Time and money pressure create “work fast, ask little” behaviour, and when someone begs to be let through for humanitarian reasons, players must choose between conscience and family. Heavy moral emotion emerges entirely from the mechanics, with no cutscenes needed.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Mechanic X always creates emotion Y.”</b> Emotion depends on the player, the context and the surrounding mechanics.</li>
<li><b>“For emotion, add cutscenes.”</b> The strongest emotions in games often come from choices players make themselves, as in Papers, Please.</li>
</ul>
<h3>Trade-offs</h3>
<p>The more strongly a mechanic creates emotion, the more selective its audience. Papers, Please is remembered precisely because it doesn't try to please everyone.</p>`,
{ q: "Why can the same mechanic create different emotions in two players?", o: ["Because their computers differ", "Because emotion also depends on each player's motivations and expectations", "Because the mechanic is buggy", "It can't happen"], e: "Verify dynamics with the right target players." });

GD_EN.deepen("l05", `
<h3>Why you must observe behaviour: the psychology</h3>
<p>People aren't good at explaining themselves. Nisbett &amp; Wilson's classic review (1977) showed that people often give plausible-sounding reasons for their actions that aren't the real causes. A player says “this part is a bit hard” when really they couldn't see the door (the <a href="#/bai/ps1">Perception</a> lesson). Hence the golden rule of playtesting: <b>trust behaviour over words</b>, and use words to understand behaviour.</p>
<p>Players also want to please whoever is asking: ask “this part is fun, right?” and you'll hear “yes”. Open questions and the <i>think-aloud</i> method (players say what they're thinking as they play) reveal the thought process instead of a polished verdict.</p>
<div class="case"><b>Case study: Hades, developed with its players</b><p>Supergiant Games put Hades into early access from late 2018 until its full release in 2020, shipping major updates in waves and watching how the community played. Rather than asking players what they wanted, the team watched what players actually did with each update, then adjusted. A prototype doesn't have to be paper; what matters is a short “build – let people play – observe – fix” loop.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“If players say they like it, they like it.”</b> Praise in a playtest is often politeness; behaviour (do they replay, where do they stop) is the data.</li>
<li><b>“You need lots of people to playtest.”</b> A few people observed carefully are enough to reveal the big problems; repeated small rounds beat one big round.</li>
</ul>
<h3>Trade-offs</h3>
<p>The rougher the prototype, the cheaper it is and the more frankly players give feedback, but some things (control feel, atmosphere) can only be tested once fairly polished. Pick the level of polish according to the question the prototype must answer.</p>`,
{ q: "According to Nisbett & Wilson (1977), why shouldn't you fully trust players' explanations?", o: ["Because players often lie", "Because people often give plausible reasons that aren't the real cause of their actions", "Because players can't talk", "Because explanations are always right"], e: "Trust behaviour over words; use words to understand behaviour." });

GD_EN.deepen("l06", `
<h3>Why self-analysis goes wrong: the psychology</h3>
<p>When you analyse a game you know by heart, you bring everything you've learned: you no longer remember the confusion of the first minutes. That's the curse of knowledge again (the What does a game designer do lesson). On top of that, memories of a game are dominated by the <b>peak and the end</b> (the <a href="#/bai/ps5">Emotion</a> lesson): you remember the boss fight and the ending, and forget the middle, where most of the playtime happens.</p>
<p>Good analysis therefore draws on three sources: <b>replaying with notes</b> (not relying on memory), <b>watching someone else play for the first time</b> (recovering the newcomer's view), and <b>naming the psychological mechanism</b> behind what you feel (which motivation, which bias, what tension–rest rhythm).</p>
<div class="case"><b>Case study: the Great Plateau in Zelda: Breath of the Wild</b><p>The opening is a plateau surrounded by cliffs; players can't leave until they get the paraglider. Four shrines on the plateau teach four core abilities; the systems (fire, temperature, cooking, climbing) appear naturally through exploration. Good analysis doesn't stop at “great opening”, but points out: the enclosed space reduces newcomers' anxiety, each shrine teaches exactly one thing (the <a href="#/bai/ps2">Memory and learning</a> lesson), and the tall tower is a landmark that pulls players along.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“I've played a lot, so my analysis is right.”</b> Experience makes you miss the newcomer's experience.</li>
<li><b>“Analysis means listing strengths and weaknesses.”</b> Analysis explains causes and proposes changes with predictions.</li>
</ul>
<h3>Trade-offs</h3>
<p>Analysing one system in depth takes longer than skimming a whole game, but teaches you more. When you're starting out, one deep analysis beats ten general reviews.</p>`,
{ q: "Why watch someone play for the first time when analysing a game you know well?", o: ["To save time", "Because you no longer remember what it felt like to be new (the curse of knowledge)", "To have someone to talk to", "It isn't necessary"], e: "Notes while replaying and watching newcomers compensate for biased memory." });

GD_EN.deepen("l07", `
<h3>Why feedback loops affect emotion: the psychology</h3>
<p>A strong positive loop creates a feeling of <b>helplessness</b> in the losing player: however hard they try, they can't turn it around. When effort no longer relates to outcome, people tend to give up (the phenomenon of <i>learned helplessness</i>, studied by Seligman and colleagues from the late 1960s). Conversely, a negative loop gives the losing player <b>hope</b>, but if it's too blatant, the winning player feels punished for playing well, touching their sense of fairness (the <a href="#/bai/ps6">Biases</a> lesson).</p>
<p>Because of self-serving bias, players who win thanks to a negative loop think they're skilled, while those who lose because of one feel cheated. Good design makes negative loops <b>conditional, with a visible reason</b>.</p>
<div class="case"><b>Case study: Mario Kart's blue shell</b><p>The blue shell (since Mario Kart 64) targets the leader directly, and powerful items tend to go to those at the back. It's a very strong negative loop: it keeps a group of friends in contention until the final lap, which suits family and friends play. But it's also one of the items skilled players complain about most, exactly as perceived fairness predicts. Nintendo accepts that trade-off for its target audience.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Negative loops are always good because they keep matches tense.”</b> Too strong a negative loop makes skill meaningless, and skilled players leave.</li>
<li><b>“Competitive games shouldn't have negative loops.”</b> Most competitive games have subtle negative loops so matches don't end too early.</li>
</ul>
<h3>Trade-offs</h3>
<p>Strong negative loops suit games played with family at different skill levels; mild ones suit competitive games where skill must decide. Choose by target players, not a universal rule.</p>`,
{ q: "A too-strong positive feedback loop can lead to which psychological state in the losing player?", o: ["Flow", "Helplessness: feeling effort no longer relates to outcome, so they give up", "The IKEA effect", "Excitement"], e: "That's why reasonable comeback chances are needed." });

GD_EN.deepen("l08", `
<h3>Why the right difficulty is fun: the psychology</h3>
<p>The right difficulty keeps players in <b>flow</b>: challenge just beyond skill (the <a href="#/bai/ps5">Emotion and flow</a> lesson). The four steps introduce – practise – combine – test match how people learn skills: from thinking through each step to doing it automatically (the <a href="#/bai/ps2">Memory and learning</a> lesson).</p>
<p>What decides whether players retry or quit is <b>how they explain failure</b>. Failure understood as “I didn't do it right yet, I can next time” drives retrying. Failure understood as “the game is unfair, out of my control” leads to quitting. That's why a fair death must have a clear cause and be learnable.</p>
<div class="case"><b>Case study: Celeste and Assist Mode</b><p>Celeste is a very hard platformer, but its Assist Mode lets players slow the game down, add dashes, or become invincible. The game says plainly that this is a valid choice and doesn't penalise using it. At the same time, levels are split into short screens and death means retrying within seconds: failure is cheap, its cause is clear. Players die thousands of times and still feel they're improving.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Hard games are good games.”</b> Hard games that are fair, with cheap and learnable failure, are good; hard games with vague rules or too-short telegraphs are just frustrating.</li>
<li><b>“An easy mode cheapens the game.”</b> It depends on the design: an assist mode opens the game to more people without forcing those who want the challenge to use it.</li>
</ul>
<h3>Trade-offs</h3>
<p>A single difficulty for everyone creates a shared experience to discuss and be proud of, but excludes some players. Multiple difficulties widen the audience but make the sense of conquest differ from person to person. It's a choice of vision, with no universal right answer.</p>`,
{ q: "What decides whether players retry or quit after failing?", o: ["The number of deaths", "How they explain the failure: their own mistake (learnable) or an unfair game", "The colour of the defeat screen", "The length of the level"], e: "Failure with a clear cause, and cheap to retry, drives players to try again." });
