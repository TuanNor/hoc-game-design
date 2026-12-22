// English content: measuring lesson A - the first 60 minutes of a mobile game (t11), with practice, field help and further reading.
window.GD_EN = window.GD_EN || {};
GD_EN.teardowns = GD_EN.teardowns || {};

Object.assign(GD_EN.teardowns, {
  t11: {
    time: "60 min",
    title: "Measuring the first 60 minutes of a mobile game: rewards, blocks and purchase offers",
    summary: "A hands-on lesson: install any free game, play for exactly 60 minutes with a clock and a log sheet, then turn the sheet into conclusions. You will measure five things: reward rhythm, near-wins, drop rates and storage limits, the first progression block, and the price of time when you grind, watch ads or pay. Includes a blank sheet, one fully filled-in sample and a one-page report template.",
    goals: [
      "Fill in a 60-minute sheet where every remark has a cause and a number",
      "Calculate reward gaps, time per unit of resource and the cost of a block",
      "Explain why a few dozen chest openings are not enough to check a published rate",
      "Write a one-page report from both the business side and the player side, separating observation from hypothesis"
    ],
    body: `
<h3>What you will do tonight</h3>
<p>You play the first 60 minutes of a free game and log as you go. The lesson <a href="#/bai/l06">Analysing games like a designer</a> gave you a four-column log: timestamp, what happened, what I felt, why. This lesson adds <b>number</b> columns to answer a narrower question: <b>what does the game give, where does it block, and exactly when does it offer to sell?</b></p>
<p>Two limits to remember before you start:</p>
<ul>
<li><b>There is no "standard minute".</b> Whether the first block or purchase offer comes early or late depends on the game, the version, and sometimes even the account.</li>
<li><b>Your sheet is a sample of one.</b> It produces hypotheses; it cannot prove what players in general think.</li>
</ul>

<h3>Setup (10 minutes)</h3>
<ul>
<li><b>Fresh install:</b> pick a game you have never played. Do not delete a game you are playing just to reinstall it, because you may lose your save.</li>
<li><b>Screen recording:</b> turn on your phone's built-in recorder. Rewatch afterwards to fill in the numbers.</li>
<li><b>Clock:</b> start timing when you first open the game. Loading time counts too.</li>
<li><b>Do not spend real money:</b> read the price in the shop, then leave. Do not go as far as the payment step, where it is easy to tap by mistake and account details are often shown.</li>
<li><b>Hide personal information:</b> turn on do-not-disturb; cover your name, player ID, email, the chat box and other people's names before sending a screenshot to anyone.</li>
<li><b>Sheet header:</b> game name, version, date, device, online or offline.</li>
</ul>

<h3>Logging rule: no lone adjectives</h3>
<p>Every remark must contain <b>feeling + cause + number</b>.</p>
<table><tr><th>Not usable yet</th><th>Usable</th></tr>
<tr><td>"Long wait"</td><td>"Impatient because loading took 1 minute 40 seconds before I got control"</td></tr>
<tr><td>"The boss is too hard"</td><td>"Frustrated because I lost 3 times; on the best try the boss had 12% health left"</td></tr>
<tr><td>"The game is a cash grab"</td><td>"A 49,000 VND pack appeared 4 seconds after I lost, and again after the next loss"</td></tr></table>

<h3>Blank log sheet</h3>
<p>Copy this into a notebook or spreadsheet. One row per event; skip minutes where nothing happens.</p>
<pre>GAME / VERSION / DATE / DEVICE:
Time | Event | Resource in/out | Offer | Price | What I felt (why, number) | Wanted to quit?
00:00 |      |                 |       |       |                           | yes/no</pre>
<p>An <b>offer</b> can ask for real money, in-game currency or 30 seconds of watching an ad. Fill in the <b>Wanted to quit</b> column on the spot; remembering it later is often wrong.</p>

<h3>Filled-in sample sheet: "Ember Pass"</h3>
<p>This is a mobile action RPG invented for this lesson, and so are its numbers. Ore is used to upgrade the sword. Stamina has a cap of 60, each stage entry costs 5 (the first stage is free), and 1 point refills every 4 minutes. The bag has 30 slots.</p>
<table><tr><th>Time</th><th>Event</th><th>In / out</th><th>Offer, price</th><th>What I felt</th><th>Quit?</th></tr>
<tr><td>00:00</td><td>Open the game, load data</td><td>–</td><td>–</td><td>Impatient: waited 100 seconds</td><td>no</td></tr>
<tr><td>01:40</td><td>Got control; cleared stage 1-1 at 03:30, received the day-one gift</td><td>+500 gold, +100 gems</td><td>–</td><td>Satisfying: the first monster fell in 2 hits</td><td>no</td></tr>
<tr><td>04:30</td><td>Upgrade sword to level 2</td><td>−150 gold</td><td>–</td><td>Clear effect: armoured monsters went from 4 hits to 3</td><td>no</td></tr>
<tr><td>07:40</td><td>Cleared 1-2, unlocked the dash</td><td>+200 gold</td><td>–</td><td>Pleased: dodged my first attack</td><td>no</td></tr>
<tr><td>10:20</td><td>Cleared 1-3, unlocked the shop</td><td>+200 gold, +3 ore</td><td>Starter pack, 25,000 VND</td><td>Indifferent: not short of anything yet</td><td>no</td></tr>
<tr><td>11:30</td><td>Upgrade sword to level 3</td><td>−300 gold, −3 ore</td><td>–</td><td>Happy: exactly enough ore after 1 stage</td><td>no</td></tr>
<tr><td>14:50</td><td>Cleared 1-4, unlocked the rune slot</td><td>+200 gold, +3 ore</td><td>–</td><td>Curious: 3 runes to choose from</td><td>no</td></tr>
<tr><td>18:40</td><td>Beat boss 1-5, unlocked chests</td><td>+400 gold, +6 ore, +100 gems</td><td>–</td><td>Thrilled: won with 20% health left</td><td>no</td></tr>
<tr><td>19:00</td><td>Opened 10 gift chests, then 10 chests bought with gems</td><td>−200 gems, +20 items</td><td>–</td><td>Let down: both rare items need level 10, I am level 6</td><td>no</td></tr>
<tr><td>21:30</td><td>Upgrade sword to level 4</td><td>−500 gold, −9 ore</td><td>–</td><td>A slight sting: all 9 ore gone</td><td>no</td></tr>
<tr><td>25:10</td><td>Cleared 2-1</td><td>+300 gold, +3 ore</td><td>–</td><td>Neutral: same monsters as chapter 1</td><td>no</td></tr>
<tr><td>27:30</td><td>Went down in 2-2 with the pack leader at 8% health; watched an ad to revive, won at 28:50</td><td>+300 gold, +3 ore</td><td>Revive, 30-second ad</td><td>Regret: only 1–2 hits short</td><td>no</td></tr>
<tr><td>31:20</td><td>Lost to boss 2-3, try 1, boss at 34%</td><td>–</td><td>–</td><td>Worried: my power is 720, the game suggests 900</td><td>no</td></tr>
<tr><td>34:00</td><td>Lost, try 2, boss at 12%</td><td>–</td><td>30 ore + 1,000 gold, 49,000 VND</td><td>Frustrated: the pack appeared after 4 seconds</td><td>no</td></tr>
<tr><td>36:50</td><td>Lost, try 3, boss at 21%</td><td>–</td><td>The 49,000 VND pack again</td><td>Discouraged: 9 points worse than the last try</td><td><b>yes</b></td></tr>
<tr><td>38:30</td><td>Ground stage 2-1 three times until 45:40, two runs with an ad that doubles ore</td><td>+900 gold, +15 ore</td><td>Double ore, 30 seconds; offered 3 times, accepted 2</td><td>Bored: the same stage 3 times</td><td>no</td></tr>
<tr><td>45:40</td><td>Bag full at 30/30, dismantled 18 items until 47:10</td><td>+360 gold</td><td>10 more slots, 100 gems</td><td>Annoyed: 90 seconds spent clearing the bag</td><td>no</td></tr>
<tr><td>47:30</td><td>Upgrade sword to level 5</td><td>−1,000 gold, −21 ore</td><td>–</td><td>Relieved: power went from 720 to 910</td><td>no</td></tr>
<tr><td>50:40</td><td>Beat boss 2-3, unlocked the whirl skill</td><td>+500 gold, +6 ore, +50 gems</td><td>–</td><td>Elated: through after being stuck for 21 minutes 10 seconds</td><td>no</td></tr>
<tr><td>53:50</td><td>Cleared 2-4, unlocked daily quests</td><td>+300 gold, +3 ore</td><td>–</td><td>Excited: the whirl cleared 5 monsters</td><td>no</td></tr>
<tr><td>54:30</td><td>2 stamina left, 5 needed</td><td>–</td><td>Full stamina, 50 gems</td><td>Deflated: must wait until 65:30</td><td><b>yes</b></td></tr>
<tr><td>57:00</td><td>Collected the daily quest reward; browsed the inventory until 60:00</td><td>+200 gold, +20 gems</td><td>–</td><td>Flat: 1 gift, 0 stages I could enter</td><td>no</td></tr></table>
<p><b>Balancing the books at the end:</b> 2,410 gold, 9 ore, 70 gems, 14 bag slots used. Compare total in minus total out with the numbers on screen. Ore: 42 in, 33 out, 9 left, it matches.</p>

<h3>Measurement 1: reward and unlock map</h3>
<p>Mark the <b>big milestones</b>: a new way to play, a new feature, or a visible jump in strength. Loose gold does not count. Then measure the distance between neighbouring milestones.</p>
<p>The sample has 10 milestones: 04:30, 07:40, 10:20, 11:30, 14:50, 18:40, 21:30, 47:30, 50:40, 53:50. The eight short gaps average 2 minutes 55 seconds. The remaining gap, from 21:30 to 47:30, lasts <b>26 minutes</b>. The twenty chests at minute 19 do not help fill it either, because none of the items could be used right away.</p>

<h3>Measurement 2: losses and near-wins</h3>
<p>For each loss, log four things: how much was missing, what was missing, what the game offered, and after how many seconds.</p>
<table><tr><th>Time</th><th>Still missing</th><th>What was missing (hypothesis)</th><th>Offered</th></tr>
<tr><td>27:30</td><td>8% monster health</td><td>One dodge</td><td>Revive via ad, immediately</td></tr>
<tr><td>31:20</td><td>34%</td><td>Had not learned the boss's attacks</td><td>Nothing</td></tr>
<tr><td>34:00</td><td>12%</td><td>Damage: 720 against 900</td><td>49,000 VND pack, after 4 seconds</td></tr>
<tr><td>36:50</td><td>21%</td><td>Calm, as I was annoyed and rushing</td><td>The 49,000 VND pack again</td></tr></table>
<p>A near-win in an action game can be real information: you are improving. But one near-win does not prove the game arranged it on purpose. For a well-founded suspicion, replay 5 times and log the remaining percentage of all 5.</p>

<h3>Measurement 3: drop log and storage limits</h3>
<p>Log the number of openings, the number of rare items, the rate published in the game and any guarantee rule. Guaranteed openings must be kept separate, because they do not follow the normal rate.</p>
<p>In the sample, the game publishes a 5% chance of a rare item per chest. I opened 20 chests and got 2 rares, which is <b>10%</b>, double the published rate. Is the game generous to newcomers? Let us calculate, assuming 5% is true and openings are independent:</p>
<ul>
<li>No rare at all: 0.95<sup>20</sup> ≈ 35.8%.</li>
<li>Exactly 1 rare: 20 × 0.05 × 0.95<sup>19</sup> ≈ 37.7%.</li>
<li>2 or more rares: 100 − 35.8 − 37.7 ≈ <b>26.4%</b> (computed from unrounded numbers).</li>
</ul>
<p>So roughly 1 person in 4 gets as lucky as I did, and more than 1/3 of people get nothing, even though the rate is still exactly 5%. To estimate it within about ±2 percentage points (95% confidence) you need around 457 openings. One hour of play is <b>not enough</b> to say whether the published rate is right or wrong; the sheet only records your own experience. The method is in the lesson <a href="#/bai/l14">Probability, randomness and perceived fairness</a>.</p>
<p>A <b>storage limit</b> is also a block. The 30-slot bag filled up at 45:40: 20 items from chests and 10 items from 10 stage clears. Log three numbers: when it filled, how long clearing took (90 seconds), and what expansion costs (100 gems).</p>

<h3>Measurement 4: the first progression block</h3>
<p>A block is the point where playing the same way no longer moves you forward. First find exactly what is missing, then list every way through. At stage 2-3 there was enough gold (1,150 held, 1,000 needed); <b>ore</b> was the shortage: 6 held, 21 needed, 15 missing.</p>
<table><tr><th>Way through</th><th>What it takes</th><th>Measured or calculated result</th></tr>
<tr><td>Skill</td><td>Win with a power of only 720</td><td>0/3 tries, best left 12%; unclear whether it is possible</td></tr>
<tr><td>Time</td><td>5 grinding runs, 25 stamina</td><td>10 minutes of grinding; then stamina runs out and the boss retry waits until 65:30</td></tr>
<tr><td>Ads</td><td>3 runs, 2 ads watched</td><td>7 minutes 10 seconds, 15 stamina</td></tr>
<tr><td>Money</td><td>49,000 VND</td><td>Enough at once, with 15 ore to spare</td></tr></table>
<p>The second row is the most valuable finding: someone who does not watch ads seems to face one block (ore) but actually faces <b>two</b> (ore, then stamina).</p>

<h3>Measurement 5: grinding, watching ads or paying</h3>
<p>Convert every way through into <b>time or money per unit</b> of the missing resource.</p>
<table><tr><th>Method</th><th>Measured</th><th>For 1 ore</th><th>Limit</th></tr>
<tr><td>Grinding</td><td>120 seconds for 3 ore</td><td>40 seconds</td><td>5 stamina per run</td></tr>
<tr><td>Doubling ad</td><td>35 extra seconds (taps included) for 3 extra ore</td><td>about 11.7 seconds</td><td>5 per day, only alongside a run</td></tr>
<tr><td>Grinding with ads</td><td>155 seconds for 6 ore</td><td>about 25.8 seconds</td><td>Both limits above</td></tr>
<tr><td>Paid pack</td><td>49,000 VND for 30 ore</td><td>about 1,633 VND</td><td>Comes with 1,000 gold, not counted here</td></tr></table>
<p>30 ore equals 20 minutes of grinding, so this pack sells an hour of grinding for 147,000 VND. If you only need 15 ore, the same money buys 10 minutes, or 294,000 VND per hour. That lets you compare packs with each other.</p>

<h3>Reading the sheet: three questions</h3>
<ol>
<li><b>Where is the longest reward gap?</b> 21:30 to 47:30. It contains all 4 defeats and the whole grinding stretch.</li>
<li><b>Do offers coincide with frustration?</b> The sheet has 9 offers. Eight came right after a defeat or while stuck: the revive, the 49,000 VND pack (twice), the ore doubling (three times), the bag expansion, the stamina refill. Only the starter pack appeared while things were going well. Counting real money only: 3 offers, 2 of them right after a loss.</li>
<li><b>When did I want to quit?</b> 36:50 and 54:30. Both times there was an offer on screen.</li>
</ol>
<p><b>Do not jump to a conclusion.</b> "The offer made me want to quit" is only a hypothesis. Another explanation: three losses are discouraging enough without any pack. Write down both, with a way to test them: at the 31:20 loss, which had no offer, did I want to quit? (No, but that was only my first loss to the boss.) Playing another game and putting the two side by side is a <b>comparison</b>, not an A/B test; to see why, read <a href="#/bai/da3">A/B testing and drawing the right conclusions</a>.</p>

<h3>Two sides of the same block</h3>
<p>A block has legitimate reasons: it creates a goal, stretches content and funds a free game. It can raise the number of buyers, <b>and it can also</b> drive players away. A hypothetical example for 1,000 people who hit the block, where each person who stays later brings in 8,000 VND on average:</p>
<table><tr><th>Version</th><th>Buy the 49,000 VND pack</th><th>Leave the game</th><th>Total revenue</th></tr>
<tr><td>Hard block</td><td>40 people = 1,960,000 VND</td><td>300; 700 remain × 8,000 = 5,600,000 VND</td><td>7,560,000 VND</td></tr>
<tr><td>Soft block</td><td>30 people = 1,470,000 VND</td><td>200; 800 remain × 8,000 = 6,400,000 VND</td><td>7,870,000 VND</td></tr></table>
<p>The hard block sells more packs yet earns less in total. But if each person who stays is worth only 3,000 VND, the result flips: 4,060,000 VND against 3,870,000 VND. Outsiders cannot see these numbers, so include both possibilities in your report.</p>
<p>From the player's side, ask as well: is the price clear, is it easy to refuse, is there a real free way through, does the offer target the moment after a loss? The full set of questions is in <a href="#/bai/ps10">The ethics of using psychology: persuasion or manipulation</a>; how to build decent packs is in <a href="#/bai/mo3">Responsible shops and offers</a>.</p>
<p><b>Case study: Dungeon Keeper on mobile (EA, 2014).</b> The UK's advertising regulator (ASA) ruled on an email that promoted this game as "free". The ASA found the ad misleading: long and frequent countdown timers, combined with the way the game was monetised, gave non-spenders an experience different from what they could reasonably expect. EA had to make the limits of free play clear. The length and frequency of waiting are exactly what you are measuring.</p>

<div class="deep">
<h3>The psychology behind the sheet</h3>
<ul>
<li><b>Near-wins:</b> a study by Luke Clark and colleagues (2009) on a slot-machine task found that near-misses felt less pleasant yet made people want to play more. Action games involve real skill, so treat this only as a hint.</li>
<li><b>Trusting small samples:</b> Tversky and Kahneman (1971) showed that people tend to believe a small sample represents the whole. "20 chests gave 2 rares" is that trap.</li>
</ul>
</div>

<h3>Common mistakes</h3>
<ul>
<li>Logging only the frustration and forgetting the fun. A skewed sheet gives a skewed conclusion.</li>
<li>Ignoring time outside combat. In the sample, the 21 minutes 10 seconds of being stuck include 4 minutes 40 seconds of reading panels, loading and changing screens.</li>
<li>Writing "the game does it on purpose" when all you know is "the pack appeared after 4 seconds". The team's intent is something you infer.</li>
</ul>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Checklist before you send it</h3>
<ul>
<li>Version, date and device are there; personal information is hidden in screenshots</li>
<li>The resource books match the final numbers on screen</li>
<li>The block lists all four ways through; untried ones are marked "not tried"</li>
<li>There is one line for the business side and one line for the player side</li>
</ul>
</div>

<h3>One-page report template</h3>
<pre>GAME / VERSION / DATE / DEVICE:
SCOPE: first 60 minutes, 1 player, 0 spent
CONCLUSION (one sentence, with "because" and a number):

1. REWARDS: ... big milestones; longest gap ... to ... (... minutes)
2. LOSSES: ... times; closest ...% left; offered ... after ... seconds
3. DROPS: ... items / ... openings = ...%; published ...%; enough data? no / yes
   STORAGE LIMIT: full at ...; clearing took ...; expansion costs ...
4. FIRST BLOCK: at ...; short of ... (have ... / need ...)
   Skill ... | Time ... | Ads ... | Money ...
5. ONE UNIT OF RESOURCE: grinding ... seconds | ads ... seconds | money ...

OFFERS: ... in total, ... of them right after a loss or while stuck
WANTED TO QUIT: at ... because ...
WHAT THE BUSINESS GAINS / WHAT THE PLAYER LOSES:
HYPOTHESES (2) AND HOW TO TEST THEM NEXT:
PROPOSAL FOR MY GAME (one change, with a number):</pre>`,
    takeaways: [
      "Every remark needs a feeling, a cause and a number; a lone adjective helps nobody fix a game",
      "Find the exact resource missing at the block, then compare four ways through: skill, time, ads, money",
      "A few dozen openings cannot verify a published rate; one sheet is a sample of one and only yields hypotheses",
      "A block can raise both the number of buyers and the number of leavers, so always log offers and moments you wanted to quit"
    ],
    exercise: "Tonight, install a free game you have never played, record the screen and log exactly 60 minutes without spending real money. The next day, rewatch the video to fill in the numbers, take the five measurements and write a one-page report using the template. If you meet no block or offer within 60 minutes, write exactly that: it is a result too.",
    quiz: [
      { q: "Which line follows the sheet's logging rule?", o: ["This boss is far too hard and unfair to newer players", "The game is greedy, every loss brings up another pack", "Frustrated: lost 3 times, best try left the boss at 12%", "The middle part is dull because the grinding is so long"], e: "This line has a feeling (frustrated), a cause (lost 3 times) and a number (12%). The other three contain adjectives or guesses but no numbers." },
      { q: "You are short of 24 wood. One grinding run of 90 seconds gives 4 wood; watching a 30-second ad makes that run give 8 wood. How much time do you save by watching an ad on every run compared with only grinding?", o: ["3 minutes", "6 minutes", "9 minutes", "1 minute 30 seconds"], e: "Grinding only: 24 ÷ 4 = 6 runs × 90 seconds = 9 minutes. With ads: 24 ÷ 8 = 3 runs × 120 seconds = 6 minutes. You save 3 minutes." },
      { q: "A game publishes a 5% chance of a rare item. You open 20 chests and get none. Which conclusion is the most reasonable?", o: ["The published rate is wrong, as 20 chests must give 1", "The next chest is now far more likely to give a rare", "The game quietly lowered the rate for non-payers", "It is common, about 36% of people would see this"], e: "0.95 to the power of 20 ≈ 35.8%. An average of 1 rare in 20 chests does not mean everyone gets 1; this sample is far too small to judge the rate." },
      { q: "The sheet shows that both times you wanted to quit, a purchase offer was on screen. What should the report say?", o: ["It is proven that purchase offers make players leave", "Hypothesis: the offer contributed, or the losses did", "The offers are irrelevant, as the sheet has one player", "The team placed the offers there to discourage players"], e: "Two things happening together does not tell you which caused which, and this is a sample of one. Write a hypothesis, name the other explanation and say how to test it next." },
      { q: "1,000 people hit a block. Hard version: 50 people buy a 40,000 VND pack and 600 stay. Soft version: 30 people buy and 750 stay. Each person who stays is worth 6,000 VND. Which version earns more?", o: ["Hard, by 800,000 VND", "Soft, by 100,000 VND", "Soft, by 900,000 VND", "Both earn the same"], e: "Hard: 50 × 40,000 + 600 × 6,000 = 5,600,000 VND. Soft: 30 × 40,000 + 750 × 6,000 = 5,700,000 VND. The soft version earns 100,000 VND more despite selling fewer packs." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
Object.assign(GD_EN.practice, {
  t11: {
    ex: { title: "Sample one-page report for \"Ember Pass\"", html: `
<p><b>Scope:</b> first 60 minutes, one player, 0 spent. The game and its numbers are invented for this lesson.</p>
<p><b>Conclusion:</b> The middle of the first hour runs out of breath because a shortage of 15 ore leaves 26 straight minutes without a big milestone.</p>
<table><tr><th>Measurement</th><th>Result</th></tr>
<tr><td>1. Rewards</td><td>10 big milestones; eight short gaps averaging 2 minutes 55 seconds; longest gap 21:30 to 47:30</td></tr>
<tr><td>2. Losses</td><td>4 defeats; closest 8% left (revive offered); closest boss try 12% left (49,000 VND pack appeared after 4 seconds)</td></tr>
<tr><td>3. Drops and bag</td><td>2 rares / 20 chests = 10%, published 5%, not enough data; bag full at 45:40, 90 seconds to clear</td></tr>
<tr><td>4. Block</td><td>From 29:30 to 50:40 (21 minutes 10 seconds); 6 ore held, 21 needed</td></tr>
<tr><td>5. One ore</td><td>Grinding 40 seconds; extra ad 11.7 seconds; money 1,633 VND</td></tr></table>
<p><b>Offers:</b> 9 in total, 8 right after a defeat or while stuck. <b>Wanted to quit:</b> 36:50 (third loss) and 54:30 (out of stamina).</p>
<p><b>Two sides:</b> the business gets 2 pack offers at the exact moment the player is short; the player meets two blocks in a row if they do not watch ads.</p>
<p><b>Hypotheses:</b> (a) a pack shown right after a loss increases the wish to quit; (b) three losses alone are discouraging enough. <b>Test next:</b> playtest with 5 people and ask about their wish to quit after each loss, before they see any offer.</p>
<p><b>Proposal:</b> boss 2-3 gives 3 ore for each loss, up to 3 times. After three losses the player has 6 + 9 = 15 ore and is 6 short, which is 2 grinding runs (4 minutes) instead of 5 (10 minutes).</p>` },
    steps: [
      "Pick a free game you have never played, note the version, turn on screen recording and do-not-disturb",
      "Play exactly 60 minutes, one row per event, filling in \"wanted to quit\" on the spot; spend no real money",
      "Rewatch the video to fill in the numbers, add up the resource books and compare with the final screen",
      "Take the five measurements; mark any way through you did not try as \"not tried\" instead of guessing",
      "Write a one-page report that separates observation from hypothesis and ends with one proposal with a number"
    ],
    fields: [
      ["Log sheet: at least 12 event rows", "Time | event | in/out | offer, price | felt (why, number) | wanted to quit?", 8],
      ["Reward map, losses and drop log", "Longest gap; what was missing at each loss; items / openings", 5],
      ["First block and the price of one unit of resource", "What is missing; four ways through; seconds or money per unit", 5],
      ["Conclusion, two hypotheses and one proposal with a number", "What the business gains, what the player loses; how to test next", 5]
    ],
    check: [
      "Every remark has a feeling, a cause and a number",
      "Total resources in minus out match the final numbers on screen",
      "The observed rate comes with the number of openings and \"not enough data\" where needed",
      "The block names the exact missing resource and all four ways through",
      "The report covers both the business side and the player side",
      "Screenshots you send have the name, player ID and email hidden"
    ]
  }
});

GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  t11: [
    ["At what minute did you get control, get rewarded, lose, get an offer? What did you feel, why, and with what number?", "02:10 | got control | – | – | impatient after waiting 130 seconds | no\n16:40 | lost level 8, 1 monster left | – | revive, 30-second ad | regret, only 1 shot short | no"],
    ["Which two big milestones are furthest apart? How much was missing at your closest loss? How many openings, how many rares?", "Longest gap: 18:00 to 31:00 (13 minutes).\nLost 3 times, closest had 1 monster left, revive offered.\n1 rare / 12 openings = 8.3%; published 6%; not enough data."],
    ["Which stat or resource are you short of? What does each way through cost: skill, time, ads, money?", "Short of 20 hides (have 4, need 24).\nSkill: 0/2 tries. Grinding: 60 seconds for 2 hides = 30 seconds each, 10 minutes in total.\nAds: none. Money: 29,000 VND for 40 hides = 725 VND each."],
    ["What is your one-sentence conclusion with \"because\"? Is there another explanation? Which number would you change in your own game?", "I wanted to quit at minute 27 because I ground 6 identical runs.\nOther hypothesis: I was tired from playing late at night. Try again in the morning.\nProposal: cut the hides needed from 24 to 16, leaving 12 to find, 6 minutes of grinding."]
  ]
});

GD_EN.references = GD_EN.references || {};
Object.assign(GD_EN.references, {
  t11: {
    play: ["A free action RPG you have never played (your main subject)", "Archero (measure energy and rewarded ads, compare with the teardown in this course)", "Royal Match (measure close losses and offers of extra moves)", "A pay-once mobile game such as Monument Valley (compare the reward rhythm when there are no offers)"],
    read: ["ASA Ruling on Electronic Arts Ltd – Advertising Standards Authority, 2014 (the Dungeon Keeper case)", "Dark Patterns in the Design of Games – Jose Zagal, Staffan Bjork, Chris Lewis", "Belief in the Law of Small Numbers – Amos Tversky, Daniel Kahneman", "Search: rewarded ads placement mobile games (how to place rewarded ads)"]
  }
});
