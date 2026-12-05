// English content: Player psychology chapter (ps4–ps6).
window.GD_EN = window.GD_EN || {};
GD_EN.lessons = GD_EN.lessons || {};

Object.assign(GD_EN.lessons, {
  ps4: {
    time: "50 min",
    title: "Rewards, expectation and habit",
    summary: "The thrill lies in waiting for the reward, not in receiving it. This is a game's most powerful tool, and the easiest to abuse.",
    goals: ["Tell reward schedules apart and know their effects on behaviour", "Understand why unexpected rewards are more compelling than predictable ones", "Recognise when reward design shifts from engaging to coercive"],
    body: `
<h3>The phenomenon: “just one more run”</h3>
<p>Players of Diablo-style loot games know most drops are useless. They still kill one more monster, then another. What keeps them there isn't the item, but the <b>possibility</b> that the next one will be good.</p>

<h3>The psychology</h3>
<ul>
<li><b>Learning from consequences</b> (operant conditioning). Rewarded behaviour tends to be repeated. Ferster &amp; Skinner (1957) described <b>reward schedules</b>: <i>fixed ratio</i> (a reward every N actions), <i>variable ratio</i> (N on average, unpredictable), <i>fixed interval</i> (every X minutes), <i>variable interval</i>. Variable-ratio schedules produce high, steady rates of action that are the hardest to stop. This is very robust in animal research and has been seen again in people.</li>
<li><b>Reward prediction error.</b> Schultz, Dayan &amp; Montague (1997) reported in monkeys: dopamine neurons respond strongly to <i>unexpected</i> rewards; once a reward becomes predictable, the response shifts to the <i>cue that predicts it</i>; when an expected reward fails to arrive, the response dips. Put simply: the brain reacts to the gap between expectation and reality. Note: “dopamine = pleasure” is a common misunderstanding; dopamine is more about learning and drive.</li>
<li><b>Waiting versus receiving.</b> A practical consequence: the moment of suspense (a chest opening, a wheel spinning) is often stronger than the moment of receiving.</li>
<li><b>Habit.</b> When a chain of “cue → action → reward” repeats often enough in the same context, the action gradually runs on autopilot with little decision-making. Logging in for a gift every morning is an example.</li>
</ul>

<h3>Applying it to design</h3>
<ol>
<li><b>Combine fixed and variable.</b> The fixed part gives a clear goal (finish 10 matches, get a chest). The variable part gives surprise (a chance of a rare drop). Add <b>pity</b> so unlucky players have an end point.</li>
<li><b>Design the moment of waiting.</b> Sound and light by rarity as a chest opens; effects that build before the result is revealed.</li>
<li><b>Rewards that matter to play.</b> Items that change how you play are remembered more than “+2% damage”.</li>
<li><b>Don't let the reward system replace the core fun</b> (see the Motivation lesson). Rewards should make the loop more fun, not be the only reason to do it.</li>
</ol>

<div class="case"><b>Case study: Diablo and rarity colours</b><p>The Diablo series colours item names by rarity (white, blue, yellow, orange…) and gives rare drops their own effects and sounds. Players learn the predictive cue: an orange beam of light creates suspense before they read the stats. This is exactly what prediction-error research describes: the response gradually shifts to the cue.</p></div>

<div class="case"><b>Case study: loot boxes and the law</b><p>When a variable-ratio schedule is tied to real money, it comes very close to gambling. In 2018 the Belgian Gaming Commission concluded that paid loot boxes were illegal gambling; Apple (2017) and Google Play (2019) required odds to be disclosed. It's a clear example of a powerful psychological mechanism needing ethical limits.</p></div>

<h3>Common misconceptions</h3>
<ul>
<li><b>“The bigger the reward, the better.”</b> Big but predictable rewards quickly lose their pull. Surprise and meaning matter more than size.</li>
<li><b>“Dopamine is the pleasure hormone.”</b> It relates more to expectation, learning and the drive to seek.</li>
<li><b>“Daily quests always raise retention.”</b> They raise how often the game is opened, but can make players feel obligated and burn out.</li>
</ul>

<h3>The dark side</h3>
<p>Variable rewards tied to real money, near-misses staged to sell, fake countdowns, losing a streak after one missed day: all use the right psychological mechanisms in harmful ways. A check question: would players still enjoy this if they understood exactly how it works?</p>`,
    takeaways: ["Variable-ratio schedules create the most persistent behaviour, and are the easiest to abuse", "The brain reacts to the gap between expectation and reality; the moment of waiting matters", "Combine fixed rewards, variable rewards and pity; keep ethical limits"],
    exercise: "Pick a game with rewards. Map the reward schedules it uses (fixed, variable, time-based), describe the moment of waiting for its biggest reward, and judge whether any part becomes coercive.",
    quiz: [
      { q: "Which reward schedule creates the most persistent, hardest-to-stop behaviour?", o: ["Fixed ratio", "Variable ratio", "No reward", "Fixed interval"], e: "You can't predict the next reward, so you keep going." },
      { q: "According to reward prediction error research, once a reward becomes predictable, where does the brain's response shift?", o: ["It stops responding at all", "To the cue that predicts the reward", "To a bigger reward", "To the moment the game is closed"], e: "That's why moments of waiting (a beam of light, a shaking chest) are so compelling." },
      { q: "The ethical check question for a reward system?", o: ["Does it raise revenue?", "Would players still enjoy it if they understood exactly how it works?", "Is it pretty?", "Do competitors do it?"], e: "Transparency is the line between engaging and manipulative." }
    ],
    practice: {
      ex: { title: "Analysing the rewards of a looter shooter", html: `<ul><li><b>Fixed:</b> finishing the weekly quest gives 1 guaranteed rare item.</li><li><b>Variable:</b> every enemy has a chance to drop rare loot.</li><li><b>Time-based:</b> the shop restocks weekly.</li><li><b>Moment of waiting:</b> rare drops get a coloured beam and their own sound before the stats are read.</li><li><b>At-risk part:</b> the weekly shop has items “only 2 hours left” to push real-money purchases → proposal: show the restock schedule clearly, no red countdown.</li></ul>` },
      steps: ["Pick a game with rewards", "List the reward schedules it uses", "Describe the moment of waiting for the biggest reward", "Find where the system becomes coercive or manipulative", "Propose a fix that keeps the appeal"],
      fields: [["Game", ""], ["Reward schedules (fixed / variable / time-based)", ""], ["The moment of waiting for the biggest reward", ""], ["At-risk part and proposed fix", ""]],
      check: ["Classifies the reward schedules correctly", "Describes the moment of waiting concretely (visuals, sound, timing)", "The ethical judgement has reasons and a concrete fix"]
    }
  },
  ps5: {
    time: "50 min",
    title: "Emotion, tension pacing and flow",
    summary: "Players remember emotions, not mechanics. They remember the peak and the ending more than anything in between.",
    goals: ["Understand the conditions for flow", "Use tension–rest pacing to shape emotion", "Apply the peak-end rule to levels and play sessions"],
    body: `
<h3>The phenomenon: a good level nobody remembers</h3>
<p>A 30-minute level where every part is “fine”. Ask players a week later and they remember nothing. Another level has one breathless boss fight and a surprising ending, and players tell their friends about it. Emotions aren't remembered by adding them up.</p>

<h3>The psychology</h3>
<ul>
<li><b>Flow</b> (Csikszentmihalyi, 1990). The state of deep absorption, losing track of time, appears when there are: <b>clear goals</b>, <b>immediate feedback</b>, and <b>challenge matched to skill</b>. Challenge above skill → anxiety; below → boredom. Jenova Chen brought this idea into games through his thesis “Flow in Games” (2006) and the game flOw, where players adjust difficulty themselves by diving deeper or surfacing.</li>
<li><b>Arousal.</b> Strong emotions (fear, excitement) come with high bodily arousal. Constant high arousal is tiring and dulls perception; hence the need for rests. (The Yerkes–Dodson law, “performance peaks at moderate arousal”, is often quoted, but the original evidence is narrow; use it as an image, not a formula.)</li>
<li><b>The peak-end rule.</b> Kahneman and colleagues (1993) and Redelmeier &amp; Kahneman (1996) showed that people judge an experience mainly by its <b>most intense moment</b> and its <b>ending</b>, with little regard for duration. The evidence is fairly solid across many contexts.</li>
<li><b>Kinds of fun.</b> Nicole Lazzaro (2004) observed players and identified 4 sources of emotion: <i>hard fun</i> (overcoming challenge, the triumph of “fiero”), <i>easy fun</i> (curiosity, exploration), <i>serious fun</i> (changing your own state: relaxing, focusing), <i>people fun</i> (friends). LeBlanc and colleagues listed 8 aesthetics in MDA. Both frameworks help name the target emotion.</li>
</ul>

<h3>Applying it to design</h3>
<ol>
<li><b>Write the target emotion before the mechanics.</b> “In this level players must feel hunted”, then choose the enemies, lighting and pacing.</li>
<li><b>Sawtooth pacing.</b> Tension → rest → more tension. Rests let players recover and enjoy their new power.</li>
<li><b>Invest in the peak and the ending.</b> Every level has one moment worth retelling; every session ends somewhere pleasant (just won, just unlocked something), not in the middle of a failure.</li>
<li><b>Keep flow with difficulty adjustment</b> or let players choose their difficulty, but keep feedback clear so they know they're improving.</li>
</ol>

<div class="case"><b>Case study: Left 4 Dead and the “AI Director”</b><p>According to Michael Booth's (Valve) talk on the AI systems of Left 4 Dead, the game estimates each player's “intensity” (damage taken, nearby enemies…) and drives pacing in a cycle: <b>build up</b> → <b>sustain the peak</b> briefly → <b>peak fade</b> → <b>relax</b> (few enemies appear). Every playthrough is different, yet the tension–rest rhythm holds.</p></div>

<div class="case"><b>Case study: Journey</b><p>thatgamecompany's Journey is built around a clear emotional curve: loneliness, curiosity, bonding with a stranger, hardship in the snow, then an emotional peak at the ending. The game is short (about 2 hours), yet many people remember it for a long time: exactly what the peak-end rule predicts.</p></div>

<h3>Common misconceptions</h3>
<ul>
<li><b>“Constant tension is gripping.”</b> Constant tension numbs players' emotions; without rests there are no peaks.</li>
<li><b>“Longer games are worth more.”</b> By the peak-end rule, stretching a bland middle can make the experience worse.</li>
<li><b>“Flow means easy.”</b> Flow needs challenge just beyond skill; too easy is boring.</li>
</ul>

<h3>Trade-offs</h3>
<p>Automatic difficulty adjustment keeps flow, but if players notice it, their wins can feel “not real”. Many games adjust subtly (fewer enemies, extra health drops) instead of visibly reducing damage.</p>`,
    takeaways: ["Flow needs clear goals, immediate feedback, and challenge matched to skill", "Sawtooth pacing: tension – rest – more tension", "Players remember the peak and the ending: invest in those two places"],
    exercise: "Draw the emotional curve of a level you remember (a time axis and an intensity axis). Mark the peak, the ending and the rests, then explain why you remember it.",
    quiz: [
      { q: "Which is NOT one of the conditions for flow?", o: ["Clear goals", "Immediate feedback", "Challenge matched to skill", "Real-money rewards"], e: "Flow comes from the activity itself, without external rewards." },
      { q: "According to the peak-end rule, players judge an experience mainly by?", o: ["Its total length", "Its most intense moment and its ending", "Its opening", "The number of rewards"], e: "Duration has very little effect on memory." },
      { q: "What does Left 4 Dead's AI Director do when players have been tense for too long?", o: ["Add more enemies", "Move into a fade and relax phase", "End the game", "Nothing"], e: "The build up – peak – fade – relax rhythm keeps emotions from going numb." }
    ],
    practice: {
      ex: { title: "The emotional curve of a horror level", html: `<table><tr><th>Minute</th><th>Event</th><th>Intensity (1–10)</th></tr><tr><td>0–3</td><td>Exploring the house, quiet music</td><td>3</td></tr><tr><td>3–6</td><td>Hearing noises upstairs</td><td>5</td></tr><tr><td>6–7</td><td>Chased by a monster down a corridor</td><td>9 (peak)</td></tr><tr><td>7–10</td><td>Hiding in a safe room, saving</td><td>2 (rest)</td></tr><tr><td>10–12</td><td>Opening the basement door, light reveals an exit</td><td>7 (ending)</td></tr></table><p><b>Why it's memorable:</b> the chase peak is very short but intense, there's a rest right after, and the ending reveals hope.</p>` },
      steps: ["Pick a level you remember clearly", "Split it into segments over time", "Score the emotional intensity 1–10 for each segment", "Mark the peak, the rests and the ending", "Explain why you remember this level using the concepts in this lesson"],
      fields: [["Game and level", ""], ["Table: time · event · intensity", ""], ["Peak, rests, ending", ""], ["Why you remember this level", ""]],
      check: ["The curve has both tension and rest", "Identifies the peak and the ending", "The explanation uses flow, pacing or the peak-end rule"]
    }
  },
  ps6: {
    time: "50 min",
    title: "Biases and perceived fairness",
    summary: "Players don't calculate probabilities or weigh gains and losses like machines. A game feels fair when it's designed for how brains really think.",
    goals: ["Recognise common cognitive biases in players", "Design probability, losses and rewards that feel fair", "Tell using biases to help players apart from using them to exploit"],
    body: `
<h3>The phenomenon: “75% to hit and I missed 3 times in a row, the game is cheating!”</h3>
<p>Mathematically, missing 3 times in a row at a 75% hit chance has a probability of about 1.6%, meaning it happens once every few dozen matches. Players don't feel it that way. To them, the game is playing dirty. A designer can be right about the maths and still fail at the experience.</p>

<h3>The psychology</h3>
<ul>
<li><b>Loss aversion.</b> According to Kahneman &amp; Tversky's prospect theory (1979; 1992), losing something feels stronger than gaining something of equal value, often estimated at about twice as strong. The exact size is debated, but the general direction has been seen many times.</li>
<li><b>Framing.</b> The same outcome feels different when described as a “bonus” or as a “penalty”.</li>
<li><b>The endowment effect.</b> Kahneman, Knetsch &amp; Thaler (1990): people asked a higher price to sell a mug they'd just been given than they were willing to pay to buy the same mug. What's “mine” becomes more valuable.</li>
<li><b>The IKEA effect</b> (Norton, Mochon &amp; Ariely, 2012): people value things they've made themselves more highly.</li>
<li><b>The gambler's fallacy:</b> believing that after many misses a hit is “due”, even though each try is independent.</li>
<li><b>Self-serving bias:</b> winning is down to my skill, losing is down to bad luck or the game.</li>
<li><b>Sunk cost:</b> carrying on because of the effort already invested, even when it's no longer fun.</li>
<li><b>Near-misses:</b> almost winning makes you want to try again right away. Gambling research (for example Clark and colleagues, 2009) shows near-misses increase the desire to keep playing even though they're still losses.</li>
</ul>

<h3>Applying it to design</h3>
<ol>
<li><b>Design for perception, not just maths.</b> Many games show one number but quietly reduce bad streaks (raising the chance after each miss, pity).</li>
<li><b>Frame things as bonuses.</b> A bonus for resting feels better than a penalty for playing too long, even with the same numbers.</li>
<li><b>Losses must be learnable and recoverable.</b> Death penalties create tension, but players must understand why and have a way to win things back.</li>
<li><b>Use ownership and making things for good.</b> Let players name, customise and build: they bond more with what's theirs.</li>
<li><b>Make losing informative.</b> Because of self-serving bias, players readily blame the game. A defeat screen that shows the cause clearly (which attack, from where) helps them learn instead of getting angry.</li>
</ol>

<div class="case"><b>Case study: Sid Meier and win odds</b><p>In his talk “The Psychology of Game Design” (GDC 2010), Sid Meier described playtesting Civilization Revolution: players with 3:1 odds who lost felt the game was cheating, even though losing was mathematically possible. The team adjusted the calculation so big advantages almost always win, because that's what players believe is fair. The lesson: players' sense of fairness matters more than the accuracy of the displayed probability.</p></div>

<div class="case"><b>Case study: Dark Souls and recoverable losses</b><p>On death, players drop all their “souls” (currency) where they died; reaching that spot recovers them, and dying again on the way loses them for good. Loss aversion creates very strong tension on the way back, but because recovery is possible, it feels like a challenge rather than an unreasonable punishment.</p></div>

<div class="case"><b>Case study: World of Warcraft's “rested XP”</b><p>A story often told in the industry: during testing, characters who played too long earned reduced experience, and players disliked it. The system was reframed: normal play is 100%, and resting earns <b>bonus</b> experience. The numbers are roughly equivalent, but the feeling changes from “being punished” to “being rewarded”.</p></div>

<h3>Common misconceptions</h3>
<ul>
<li><b>“Showing the correct odds is fair enough.”</b> Players don't perceive probability like machines; genuine bad streaks still feel like cheating.</li>
<li><b>“Harsh penalties make players more careful.”</b> Harsh, unrecoverable penalties usually make players quit instead of learn.</li>
<li><b>“Biases are player weaknesses to exploit.”</b> Understanding biases is about designing for real humans, not trapping them.</li>
</ul>

<h3>The dark side</h3>
<p>Sunk cost (“I've spent so much, I can't quit”), staged near-misses on spinning wheels, price anchoring to hide real prices, fear of losing a login streak: these turn biases into tools of exploitation. A responsible designer uses biases to reduce feelings of unfairness, not to raise spending at any cost.</p>`,
    takeaways: ["Losses feel stronger than gains: design penalties that are learnable and recoverable", "Design probability for perceived fairness, not just maths", "Use biases to help players, not to exploit them"],
    exercise: "Pick a game with randomness or a penalty for losing. Find 3 biases the design touches, judge whether each helps or exploits players, and propose one change.",
    quiz: [
      { q: "Why does “a bonus for resting” feel better than “a penalty for playing too long” with equivalent numbers?", o: ["Because the game looks nicer", "Framing and loss aversion: penalties feel heavier than gains", "Because the bonus is bigger", "There's no difference"], e: "Same outcome, but the framing decides how it feels." },
      { q: "Players with 3:1 odds who lose feel the game is cheating. Sid Meier's lesson?", o: ["Players are wrong, keep the maths", "Design for players' sense of fairness", "Remove all randomness", "Hide the odds"], e: "Perceived fairness matters more than the accuracy of the displayed number." },
      { q: "Which mechanic uses loss aversion in a good way?", o: ["Permanently losing all gear on death, with no warning", "Dropping currency on death but being able to go back for it", "Selling a “save your gear” pack for real money right on death", "Fake countdowns to push purchases"], e: "The loss creates tension but stays learnable and recoverable." }
    ],
    practice: {
      ex: { title: "Three biases in a turn-based strategy game", html: `<table><tr><th>Design</th><th>Bias</th><th>Helps or exploits</th></tr><tr><td>90% hit chance still misses repeatedly</td><td>Gambler's fallacy, self-serving bias</td><td>Feels unfair</td></tr><tr><td>Soldiers can be named, death is permanent</td><td>Endowment, loss aversion</td><td>Helps: more attachment and tension</td></tr><tr><td>The defeat screen doesn't say why</td><td>Self-serving bias</td><td>Players blame the game</td></tr></table><p><b>Proposal:</b> quietly raise the hit chance after each miss on lower difficulties; the defeat screen shows the attack and direction that caused the loss.</p>` },
      steps: ["Pick a game with randomness or penalties", "Find 3 places where the design touches a bias", "Name the bias and explain how it works", "Judge each: helps players or exploits them", "Propose one concrete change"],
      fields: [["Game", ""], ["3 designs · bias · helps or exploits", ""], ["Proposed change and reasoning", ""]],
      check: ["Names the bias correctly and explains it", "The ethical judgement has reasons", "The proposal improves perceived fairness"]
    }
  }
});
