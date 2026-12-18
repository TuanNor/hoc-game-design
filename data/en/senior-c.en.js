// English content: Stage 6 (Becoming senior), part C: market and Steam page (s07), pricing and the first purchase (s08),
// localization, age ratings and legal (s09), senior thinking (s10). With practice, field hints, further reading and sources.
window.GD_EN = window.GD_EN || {};

GD_EN.lessons = GD_EN.lessons || {};
Object.assign(GD_EN.lessons, {
  /* ───────────────────────── s07 ───────────────────────── */
  s07: {
    time: "50 min",
    title: "Market, positioning and the Steam page",
    summary: "A great game nobody knows about might as well not exist. This lesson teaches how to read the market from public signals, find the hook, write a positioning statement and build a Steam page that makes strangers click “Add to your wishlist”.",
    goals: [
      "Pick 5 comparable games and estimate the market from public signals, knowing the limits of the estimate",
      "Write the hook and the positioning statement for your game",
      "Dissect a Steam page in the order viewers skim it: capsule, first seconds of the trailer, short description, tags",
      "Plan wishlists, a demo and festivals"
    ],
    body: `
<h3>Why does a designer need to understand the market?</h3>
<p>In small studios, the decision “what game do we make” is often made before there is any marketing team. Whoever pitches the idea (often the designer) must be able to answer: <b>who will buy it, what are they playing now, and why would they switch to our game</b>. A senior doesn't need to be a marketing expert, but must read market signals well enough not to bet the whole team on an idea nobody will buy.</p>
<p>Important: the numbers and “rules” in this lesson are <b>practical experience shared by indie developers</b>, not laws. Markets, algorithms and store rules change constantly; check every number again at the time you use it.</p>

<h3>Step 1: pick comparable games</h3>
<p>Comparable games are the games that <b>your own target players</b> would put next to yours when deciding what to buy. Not your favourite games, and not the best sellers of the genre.</p>
<ul>
<li><b>Same experience promise:</b> the same core feeling (slow dread, fast combat, quiet clever puzzles).</li>
<li><b>Same scale:</b> if your team is a few people, don't use a big-budget AAA game as the benchmark.</li>
<li><b>Recent releases:</b> roughly the last 2–4 years; an old market says little about today.</li>
<li><b>Include moderate successes and failures.</b> Looking only at big hits is survivorship bias: you don't see the hundreds of near-identical games nobody bought.</li>
</ul>

<h3>Step 2: estimate from public signals</h3>
<p>Real sales are almost never public. Indie developers often estimate from visible signals:</p>
<table><tr><th>Signal</th><th>What it tells you</th><th>Limits</th></tr>
<tr><td>Number of Steam reviews</td><td>Estimate copies sold by multiplying by a factor (often called the “Boxleiter method”); the factors people use range from about 20 to 60 depending on genre, price and year</td><td>Very large error; cheap games, games with lively communities and games with many Chinese players have different review rates</td></tr>
<tr><td>Share of positive reviews</td><td>Whether buyers were happy with the promise</td><td>Says nothing about volume</td></tr>
<tr><td>Page followers, concurrent players</td><td>Level of interest, retention</td><td>Depends on genre (short games have few concurrent players)</td></tr>
<tr><td>Tags and the “More like this” section</td><td>Which group Steam puts the game in</td><td>The algorithm changes over time</td></tr>
<tr><td>Streamer videos</td><td>Whether the game is “watchable”, which moments get clipped</td><td>Can't be converted into sales</td></tr></table>
<p><b>Genre saturation:</b> count how many games with the same main tag launched in the last 1–2 years, and how many passed a review threshold you set (for example 500). A crowded genre where few games pass the threshold means fierce competition and picky players; a genre with few games where many pass may be a gap, or just a sample too small to conclude anything.</p>

<h3>Step 3: the hook and the positioning statement</h3>
<p>The <b>hook</b> is what makes a stranger stop scrolling within a few seconds. It must be <b>visible in one image or one sentence</b>. “A deep story” is not a hook because nobody sees it in a screenshot. “The lantern is your only weapon, but every time you light it, the thing in the dark comes closer” is.</p>
<p>Test the hook with 3 questions: <b>Is it new</b> (different from the comparables at the core)? <b>Is it instantly understood</b> (no rules explanation needed)? <b>Is it tied to the gameplay loop</b> (players do it all game long, not in one scene)?</p>
<p>The <b>positioning statement</b> says where your game stands compared with the alternatives. The template below is adapted from Geoffrey Moore's product positioning template (Crossing the Chasm):</p>
<pre>For [target players] who enjoy [comparable games],
[game name] is a [genre] that lets them [core experience].
Unlike [the familiar alternative], this game [core difference].</pre>
<p>The positioning statement is an internal tool so the whole team decides consistently (what the trailer shows, which feature to cut), not an ad line to put on the page.</p>

<h3>Step 4: anatomy of a Steam page</h3>
<p>Viewers skim a page in an almost fixed order. Each layer has only a few seconds to pull them to the next:</p>
<ol>
<li><b>Small cover art (capsule):</b> appears in lists, search results and recommendations. It is often very small, so the game's name must be readable and the genre clear from the image alone. Sizes and rules (for example no sale text on the art) are set by the Steamworks documentation and have changed before.</li>
<li><b>The first seconds of the trailer or animated images:</b> show <b>what the player does</b> immediately; don't open with long publisher logos. Viewers decide very quickly.</li>
<li><b>Short description:</b> a few sentences right under the video, with a character limit. State the genre, the hook and the feeling. Avoid empty adjectives (“stunning”, “emotional”).</li>
<li><b>Screenshots:</b> the first 4–5 are seen most; the first should be the most characteristic gameplay moment, with the real interface.</li>
<li><b>Tags:</b> developers choose tags and players add tags too; Steam uses tags to recommend games to the right people. Wrong tags show the game to people who don't like it, the click rate drops, and recommendations get even worse.</li>
<li><b>Long description:</b> for people already interested; use short animated images and headings, not blocks of text.</li>
</ol>

<h3>Step 5: wishlists, demo, festivals</h3>
<ul>
<li><b>Wishlist:</b> when the game launches or goes on sale, Steam notifies people who added it. That's why putting the page up early (often many months before launch) to build up wishlists is common practice.</li>
<li><b>Demo:</b> short, delivers the hook within the first few minutes, ends where players want more, and has a wishlist button at the end.</li>
<li><b>Festivals:</b> Steam Next Fest runs a few times a year and lets upcoming games post demos; there are also many themed festivals (horror, puzzle…). Eligibility rules change, so reread the Steamworks pages.</li>
</ul>

<div class="deep">
<h3>Why strangers stop and click: a psychological view</h3>
<p><b>Social proof.</b> Cialdini (Influence, 1984) describes how people rely on what others do when they're unsure. Review counts, a “Very Positive” label, a streamer playing it are all social proof. That's why new games struggle to take off: nobody has gone first. Demos and festivals help create the first people who “go first”.</p>
<p><b>Too many choices.</b> With so many new games every day, viewers don't compare carefully; they use shortcuts: does the capsule look like something I like, are the tags familiar. Your page is competing to <b>be recognised as the right genre at a glance</b>, not yet to be evaluated.</p>
<p><b>Familiarity breeds liking.</b> The mere exposure effect (Zajonc, 1968): things we see repeatedly tend to be liked more. One reason why meeting a game again at a festival, in a video or in a sale notification makes people more likely to buy than the first time they saw it.</p>
<div class="case"><b>Case study: Vampire Survivors</b><p>The game entered early access at the end of 2021 at a very low price, with simple pixel art. Its hook could be understood from a few seconds of video: the character only walks, weapons fire on their own, and the screen gradually floods with monsters and effects. It was “watchable” for streamers, and after many streamers played it, it spread very fast. Lesson: the hook is tied to the gameplay loop and visible on screen immediately, and a low price lowers the barrier to trying. This is a rare outcome, not a guaranteed formula.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“A good game sells itself.”</b> Quality is necessary. People who haven't seen the game can't know it's good.</li>
<li><b>“A genre with many players is a good market.”</b> Many players usually also means many games. The right question is: what are this genre's players still missing that your game can offer?</li>
<li><b>“The review multiplier gives accurate sales.”</b> It's a rough estimate for relative comparison. Use a range (low, medium, high), not a single number.</li>
<li><b>“Make the Steam page when you're nearly done.”</b> By then it's too late to build wishlists and to test the capsule and the hook.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Distinctive versus easy to understand:</b> the more novel, the more it stands out, but if viewers can't recognise the genre they scroll past. Often best: “familiar frame, new in one point”.</li>
<li><b>Early page versus visual quality:</b> an early page builds up longer, but unpolished visuals can make a weak first impression. You can launch the page early with few images, as long as each one is truly representative.</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: a one-page market read</h3>
<ol>
<li>Write the game's experience promise in one sentence.</li>
<li>Pick 5–10 comparable games using the 4 criteria above; note price, review count, positive share, release year, main tags.</li>
<li>Calculate the estimate range (low, medium, high) and compare it with the development budget to know how many copies you need to break even.</li>
<li>Write the hook, test it with the 3 questions; write the positioning statement.</li>
<li>Sketch the capsule and short description; show them to 5 strangers for 5 seconds and ask: “What game is this? What would you do in it?”.</li>
<li>Schedule: page launch date, festivals to join, demo date, launch date.</li>
</ol>
<h3>Worked example: “Lantern at the Bottom of the Well”</h3>
<p>Hypothetical game: first-person horror puzzle, about 5 hours long, a team of 3, 18 months of development. Hook: <b>the lantern is the only way to see the path and solve puzzles, but the light draws “the thing below the well” closer</b>. The five comparable games below are <b>hypothetical</b>, to illustrate the calculation:</p>
<table><tr><th>Comparable</th><th>Price</th><th>Reviews</th><th>Note</th></tr>
<tr><td>A</td><td>12 USD</td><td>800</td><td>Same feeling, same scale</td></tr>
<tr><td>B</td><td>15 USD</td><td>2,400</td><td>Played by a big streamer</td></tr>
<tr><td>C</td><td>10 USD</td><td>150</td><td>Weak Steam page</td></tr>
<tr><td>D</td><td>20 USD</td><td>5,000</td><td>Big hit, treated as an outlier</td></tr>
<tr><td>E</td><td>14 USD</td><td>600</td><td>Launched the same week as a big game</td></tr></table>
<p>Sorted review counts: 150, 600, 800, 2,400, 5,000. The median is 800. D is left out of the “high” scenario as an outlier; C is “low”, A is “medium”, B is “high”. Using a factor of 40 (middle of the 20–60 range):</p>
<table><tr><th>Scenario</th><th>Reviews</th><th>Copies (× 40)</th><th>Net revenue (× 5.88 USD)</th></tr>
<tr><td>Low</td><td>150</td><td>6,000</td><td>35,280 USD</td></tr>
<tr><td>Medium</td><td>800</td><td>32,000</td><td>188,160 USD</td></tr>
<tr><td>High</td><td>2,400</td><td>96,000</td><td>564,480 USD</td></tr></table>
<p>Why 5.88 USD per copy: list price 14 USD, assuming the average selling price is only 60% of it after seasonal sales and regional pricing → 8.40 USD; the store keeps 30% → 8.40 × 0.7 = 5.88 USD. Taxes and refunds not yet deducted.</p>
<p><b>Break-even:</b> 3 people × 18 months × 1,500 USD/month = 81,000 USD. 81,000 ÷ 5.88 ≈ 13,776 copies, about 344 reviews at a factor of 40. Conclusion for the team: it must do clearly better than C; the “medium” level is enough to survive. The two things C lacked (a weak Steam page) and E ran into (launching the same week as a big game) are risks the team can control.</p>
<p><b>Positioning statement:</b> “For players who enjoy slow horror puzzles like A and B, Lantern at the Bottom of the Well is a horror puzzle game where light is both your tool and your danger. Unlike familiar run-and-hide horror games, every puzzle makes you choose: see more clearly, or stay safer.”</p>
<h3>Common mistakes</h3>
<ul>
<li>Choosing only big hits as comparables.</li>
<li>A beautiful capsule that, at small size, shows neither a readable name nor a guessable genre.</li>
<li>A trailer that opens with 20 seconds of clouds and logos.</li>
<li>Tags chosen by wishful thinking (“RPG”, “open world”) instead of what players actually do.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>5–10 comparables, including moderate successes and failures</li><li>The estimate is a range, with the factor and assumptions stated</li><li>You know how many copies you need to break even</li><li>The hook passes the 3 questions; there is a positioning statement</li><li>5 strangers who see the capsule for 5 seconds name the right genre</li><li>There is a schedule for the page, demo and festivals</li></ul>
</div>`,
    takeaways: [
      "Comparables are the games target players put next to yours, including moderate successes and failures",
      "Estimates from review counts are only a rough range; always state the factor and assumptions",
      "The hook must be visible in one image or one sentence and tied to the gameplay loop",
      "A Steam page is read in layers: capsule, first seconds of video, short description, screenshots, tags"
    ],
    exercise: "Pick 5 comparable games for your game, table their prices and review counts, calculate the low/medium/high estimate and the copies needed to break even. Write the hook, positioning statement and short description and sketch the capsule; test with 5 people for 5 seconds.",
    quiz: [
      { q: "A game has 1,000 Steam reviews. Using a factor range of 20–60, what is the estimated number of copies sold?", o: ["Exactly 40,000 copies, no more and no less", "About 20,000 to 60,000 copies", "About 1,000 to 6,000 copies", "About 200,000 copies or more"], e: "1,000 × 20 = 20,000; 1,000 × 60 = 60,000. It's a rough range, not an exact number." },
      { q: "Why is it wrong to pick only big hits as comparables?", o: ["Because big games usually cost far more than small ones", "Because Steam forbids such comparisons", "Because big games launched too long ago", "Because it ignores similar games that didn't sell"], e: "That's survivorship bias: looking only at winners overestimates your chances." },
      { q: "Which is a good hook for a Steam page?", o: ["A deep story with many layers of meaning to think about", "Stunning graphics and beautiful music", "Light shows the path but draws monsters near", "Over 40 hours of play and many endings"], e: "A good hook is visible, instantly understood and tied to the gameplay loop." },
      { q: "What is the positioning statement mainly for?", o: ["Helping the whole team align its decisions", "Posting word for word as the short description on Steam", "Sending to the age rating board with the game", "Replacing the game design document entirely"], e: "It's an internal tool: what the trailer does and which feature gets cut are checked against it." },
      { q: "According to the in-depth section, why do new games struggle to take off even when good?", o: ["Because Steam favours big publishers' games over small ones", "Because players only buy discounted games", "Because there's no social proof such as reviews yet", "Because the algorithm blocks games under 10 USD"], e: "Viewers rely on what others do when unsure; demos and festivals create the first people who go first." }
    ]
  },

  /* ───────────────────────── s08 ───────────────────────── */
  s08: {
    time: "50 min",
    title: "Pricing and the first purchase",
    summary: "Price is part of design: it says what the game is worth and decides who dares to try it. This lesson teaches pricing a pay-once game, designing the first purchase in a free-to-play game transparently, and keeping players' trust.",
    goals: [
      "Price a pay-once game from comparables, regional pricing, launch discount and bundles",
      "Calculate net revenue after discounts, regional pricing, refunds and the store's share",
      "Design a first-purchase pack in a free-to-play game that is clear, not manipulative",
      "Recognise sales techniques that destroy trust and carry ethical risk"
    ],
    body: `
<h3>Price is design</h3>
<p>Price isn't just a number marketing picks at the last minute. It is a <b>promise of value</b>: players compare the price with length, polish and comparable games, then set expectations. A 5-hour game at the price of a 40-hour game will get “too short for the price” reviews, however good those 5 hours are. Senior designers take part in pricing because it affects content scope, length and the sense of fairness.</p>
<p>Every rule in this lesson is common practice, not law. Store policies, fees and consumer protection laws change over time and by country; reread the official pages before using them.</p>

<h3>Pay-once games (premium)</h3>
<ul>
<li><b>Start from comparables:</b> set the price within the range of 5–10 games your target players would put next to yours. Much higher needs a visible reason; much lower can be read as poor quality.</li>
<li><b>Regional pricing:</b> Steam has a suggested price table for each currency based on living costs. Sensible regional prices let players in lower-income countries buy, but also make the average selling price lower than the list price.</li>
<li><b>Launch discount:</b> many games take about 10–20% off in the first week to reward people who waited. Discounting too deeply right away teaches players “wait and it gets cheaper”.</li>
<li><b>Seasonal sales:</b> for many games most long-term revenue comes from sales. Schedule them so the price steps down gradually rather than plunging.</li>
<li><b>Bundles:</b> sell together with your team's other games or friends' games in the same genre; people who own one get a further discount on the rest.</li>
<li><b>The store's share:</b> Steam keeps 30%, lowered at very large revenue thresholds; other stores' policies differ and can change.</li>
<li><b>Refunds:</b> Steam grants refunds on request within a time and playtime limit (currently within 14 days and under 2 hours played). Games that are very short or whose opening doesn't hold players will see higher refund rates.</li>
</ul>

<h3>Free-to-play (F2P): the first purchase</h3>
<p>In a free game with in-game purchases, the most important business moment is often the <b>first purchase</b>: turning a player from “never paid” into “paid once”. People who have paid once are much more likely to pay again. That's why many games design a <b>starter pack</b>: low price, clear value, purchasable only once.</p>
<table><tr><th>Element</th><th>Done responsibly</th><th>Done manipulatively</th></tr>
<tr><td>Value</td><td>Clearly lists what's inside, how much, what it's for</td><td>Says “1000% value” against a price that never existed</td></tr>
<tr><td>Timing</td><td>Offered after players understand and like the game</td><td>Pops up right after a loss, when players are frustrated</td></tr>
<tr><td>Time limit</td><td>A real deadline, announced, saying whether it returns</td><td>A fake countdown that reappears when it ends</td></tr>
<tr><td>Price</td><td>Shown in real money</td><td>Converted through layers of virtual currency so players don't know what they spend</td></tr>
<tr><td>Buyers</td><td>Spending limits, care with young players</td><td>Targeting people who spend unusually much</td></tr></table>
<p><b>Anchoring</b>: people judge a price by comparing it with the first number they see. Placing a large pack next to a medium one makes the medium one look reasonable. Using it responsibly means <b>every price used for comparison is real</b> and every pack is worth its money on its own.</p>

<h3>Trust is a long-term asset</h3>
<p>Players remember feeling cheated far longer than getting a discount. A single breach of trust (promising and not delivering, selling something that breaks balance, changing the rules after players have paid) can bring bad reviews, mass refunds and a lost community. Some countries have specific rules on loot boxes and odds disclosure; see the lesson on localization and legal matters.</p>

<div class="deep">
<h3>Why prices are perceived this way: a psychological view</h3>
<p><b>Anchoring.</b> Tversky and Kahneman (1974) showed that a number presented first pulls estimates towards it, even when it is arbitrary. In a shop, the first pack players see becomes the reference for every pack after it.</p>
<p><b>The decoy.</b> Huber, Payne and Puto (1982) showed that adding a clearly inferior option can make another option look more attractive. The line is thin: using it to clarify which pack is good value is fine; creating an absurd pack just to push players to the expensive one is manipulation.</p>
<p><b>Mental accounting.</b> Thaler (1985) describes how people sort money into mental “accounts”. In-game currency creates a separate account, making players feel less that they are spending real money. Prelec and Loewenstein (1998) describe this as reducing the “pain of paying”. Understand the mechanism in order to <b>avoid abusing it</b>: always let players see the real-money price.</p>
<p><b>Loss aversion.</b> Losing hurts more than gaining pleases (Kahneman and Tversky, 1979). “Offer ending soon” touches the fear of missing out; a fake deadline exploits that fear.</p>
<div class="case"><b>Case study: Star Wars Battlefront II (2017)</b><p>Before launch, players strongly objected to progression and power being tied to loot boxes purchasable with real money, and to famous characters taking a very long time to unlock. EA temporarily removed real-money purchases just before launch and later reworked the progression system. In late 2017, Belgium's gambling regulator opened an investigation into loot boxes that started with this very game. Lesson: when what you sell directly affects power and the sense of fairness, the backlash can outweigh any projected revenue.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“A lower price always sells more.”</b> A low price lowers the barrier to trying, but can also be read as low quality, and leaves little room for later discounts.</li>
<li><b>“The starter pack is for making money.”</b> Its own revenue is usually small; its value is turning players into people who have paid once.</li>
<li><b>“Players don't read the terms, so it's fine.”</b> Stores, consumer protection agencies and communities all read them.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Revenue today versus trust tomorrow:</b> every sales technique should pass the question “if players understood exactly how it works, would they feel cheated?”.</li>
<li><b>Many paying little versus few paying a lot:</b> a cheap pack gets more first-time payers but each pays less (see the example below).</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: a price proposal backed by numbers</h3>
<ol>
<li>Table the prices of comparable games; note playtime, polish, review score.</li>
<li>Propose a list price and a one-sentence reason from the player's point of view.</li>
<li>Plan the first year of discounts: launch, seasonal sales, bundles.</li>
<li>Calculate net revenue with stated assumptions; add a bad-case scenario.</li>
<li>For free games: write the starter pack and when it's offered, and run it through the “responsible / manipulative” table.</li>
</ol>
<h3>Worked example 1: “Lantern at the Bottom of the Well” at 15 USD</h3>
<p>Assume 20,000 copies sold in the first year (illustrative numbers):</p>
<table><tr><th>Group</th><th>Copies</th><th>Price</th><th>Revenue</th></tr>
<tr><td>Launch week, 15% off</td><td>6,000</td><td>12.75 USD</td><td>76,500 USD</td></tr>
<tr><td>Full price</td><td>8,000</td><td>15.00 USD</td><td>120,000 USD</td></tr>
<tr><td>Seasonal sales, 40% off</td><td>6,000</td><td>9.00 USD</td><td>54,000 USD</td></tr>
<tr><td><b>Total</b></td><td>20,000</td><td>Avg 12.525 USD</td><td>250,500 USD</td></tr></table>
<p>Next, assume 35% of copies sell in regions priced at about half the US price: factor 0.65 × 1 + 0.35 × 0.5 = 0.825 → 250,500 × 0.825 = 206,662.5 USD. Refunds 5% → × 0.95 ≈ 196,329 USD. The store keeps 30% → × 0.7 ≈ 137,431 USD. Average net per copy ≈ 6.87 USD, before taxes and before any publisher split. Compared with the 15 USD list price, the team sees why “price × copies” can't be used for budgeting.</p>
<h3>Worked example 2: two starter pack options</h3>
<p>Hypothetical game: free mobile ARPG “Wind Blade”. Each day 4,500 players finish chapter 1 and are offered the pack (illustrative numbers). Assume 35% of first-time payers buy again within 30 days, 6 USD on average.</p>
<table><tr><th></th><th>Pack A: 1.99 USD</th><th>Pack B: 4.99 USD</th></tr>
<tr><td>Purchase rate</td><td>4% → 180 people</td><td>2% → 90 people</td></tr>
<tr><td>Pack revenue</td><td>180 × 1.99 = 358.20 USD</td><td>90 × 4.99 = 449.10 USD</td></tr>
<tr><td>Repeat purchases within 30 days</td><td>180 × 0.35 × 6 = 378 USD</td><td>90 × 0.35 × 6 = 189 USD</td></tr>
<tr><td>Total</td><td>736.20 USD</td><td>638.10 USD</td></tr></table>
<p>Pack B wins on pack revenue alone; pack A wins once later purchases count, because it creates twice as many payers. These are simplified numbers: in reality the repeat rate may differ between the two groups, so a real A/B test is needed. Both packs list their contents clearly, show the real-money price, and are offered only after chapter 1, never right after a loss.</p>
<h3>Common mistakes</h3>
<ul>
<li>Budgeting with list price times copies.</li>
<li>Discounting 50% in the first month, teaching players to wait.</li>
<li>A pack whose “original value” is a price that was never charged.</li>
<li>Offering a purchase right after a loss or before players understand the game.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Price set against 5–10 comparables, with a player-facing reason</li><li>A first-year discount plan</li><li>Net revenue accounts for discounts, regional pricing, refunds and the store's share</li><li>The first-purchase pack passes the responsible / manipulative table</li><li>Prices always shown in real money; every compared price is real</li><li>Current store policies have been reread</li></ul>
</div>`,
    takeaways: [
      "Price is a promise of value; set it against comparables and playtime",
      "Net revenue is far lower than list price times copies",
      "A starter pack's value is creating people who have paid once, not the pack's own revenue",
      "Every sales technique must pass the question: once they understand it, would players feel cheated?"
    ],
    exercise: "For your game: table the prices of 5 comparables, propose a price and a first-year discount plan, and calculate net revenue. If it's a free game: design a starter pack and check it with the responsible / manipulative table.",
    quiz: [
      { q: "A game costs 20 USD, 10% are refunded and the store keeps 30%. Roughly how much is received per copy (ignoring taxes and regional prices)?", o: ["14.00 USD", "18.00 USD", "12.60 USD", "11.00 USD"], e: "20 × 0.9 = 18; 18 × 0.7 = 12.60 USD." },
      { q: "Why is a starter pack usually cheap?", o: ["To turn people who never paid into payers", "To cover server costs in the first few weeks after launch", "Because stores require one very cheap pack", "So players never need to buy anything else"], e: "People who paid once are more likely to pay again; the pack's own revenue is usually small." },
      { q: "Which use of price anchoring is responsible?", o: ["Show a high original price that was never charged, struck out for players", "Convert through three virtual currencies before the price", "Count down a timer, then repeat the same offer again", "Put a real large pack next to a medium one, both worth it"], e: "Every price used for comparison must be real, and each pack must be worth it on its own." },
      { q: "What does a 50% discount in the first month after launch easily cause?", o: ["Higher review scores on the store page", "Players learning to wait for sales", "The store lowering its fee for the developer next time", "A very sharp rise in the refund rate"], e: "Too deep, too early makes the list price meaningless; step discounts down on a schedule." },
      { q: "According to the in-depth section, how does in-game currency make players feel?", o: ["Less aware they're spending real money", "The game seems pricier than its real value", "More trusting of the game's developer", "More inclined to ask for refunds"], e: "Mental accounting and the pain of paying: virtual currency creates a separate account. So always show the real-money price." }
    ]
  },

  /* ───────────────────────── s09 ───────────────────────── */
  s09: {
    time: "50 min",
    title: "Localization, age ratings and legal matters",
    summary: "Bringing a game to players in other countries isn't just translating text. This lesson teaches a localization process from day one, how age rating systems work, and the legal areas a designer must know so as not to put the whole project at risk by accident.",
    goals: [
      "Design for localization from the start: string tables, string IDs, room for text expansion, fonts with full diacritics",
      "Understand culturalization and calculate a translation budget",
      "Know how ESRB, PEGI and IARC work at a high level and what content affects the rating",
      "Recognise the basic legal areas: loot boxes, intellectual property, asset licences, personal data"
    ],
    body: `
<h3>Localization is design, not the last step</h3>
<p><b>Localization</b> means bringing a game to players of another language and culture so they feel it was made for them. Translating text is only one part. If text is hard-coded, buttons only just fit the original wording and fonts lack diacritics, translating later costs many times more. Designers decide most of these things.</p>

<h3>The localization process</h3>
<ol>
<li><b>String table:</b> all text players see lives in a separate table, never hard-coded or baked into images. Each row has a fixed <b>string ID</b>, for example <code>ui.menu.start</code>, <code>npc.ba_lai.greet_01</code>.</li>
<li><b>Notes for translators:</b> who speaks, to whom, in what situation, the character limit, which words are names not to translate. Missing context is the biggest cause of mistranslation.</li>
<li><b>Don't assemble sentences from fragments:</b> “You got ” + number + “ ” + item name breaks grammar in many languages (word order, plurals, gender). Use whole sentences with variables: “You got {count} {item}”.</li>
<li><b>Leave room for text expansion:</b> a common rule of thumb is to allow about <b>30%</b> extra length over the English source; short text (buttons, labels) can double. For example “Settings” (8 characters) becomes “Einstellungen” (13 characters) in German. Text boxes should stretch or have a way to handle overflow.</li>
<li><b>Fonts with every character:</b> Vietnamese needs stacked diacritics (a vowel can carry both a shape mark and a tone mark); check the font has every character and that line spacing doesn't clip the marks. Chinese, Japanese and Korean need very large separate fonts; Arabic is written right to left.</li>
<li><b>Culturalization:</b> check symbols, colours, gestures, numbers, history, religion and maps that may be misunderstood or offensive in the target market.</li>
<li><b>Localization testing (LQA):</b> native speakers play the translated build to find overflowing text, wrong context and off-voice characters.</li>
</ol>

<h3>Age ratings</h3>
<table><tr><th>System</th><th>Where</th><th>How it works (high level)</th></tr>
<tr><td>ESRB</td><td>North America</td><td>Rates by age group with content descriptors; boxed games usually go through a submission process</td></tr>
<tr><td>PEGI</td><td>Most of Europe</td><td>An age label with content icons (violence, language, fear, gambling, in-game purchases…)</td></tr>
<tr><td>IARC</td><td>Many digital stores</td><td>The developer answers a questionnaire about content; the system returns the matching labels for many regions at once</td></tr></table>
<p>Many countries also have their own systems; Vietnam has rules classifying online games by age group. What designers need to know: <b>which content pushes the age rating up</b> (realistic gore, violence against humans, sexual content, drugs, strong language, simulated gambling) so they can decide deliberately instead of being surprised. For horror games, the level of gore and frightening scenes is usually the main factor. Each system's specific criteria change, so read the official pages.</p>

<h3>Legal basics a designer must know</h3>
<ul>
<li><b>Loot boxes:</b> some countries have placed some forms of loot boxes under gambling law or require odds disclosure; some stores (Apple, Google Play) also require odds disclosure. Laws differ by country and are still changing; when designing a real-money random reward mechanic, ask whoever handles legal matters for each market.</li>
<li><b>Intellectual property:</b> in general, ideas and game rules are hard to protect, but the <b>expression</b> (art, music, text, characters, a distinctive interface) is protected. Don't copy assets from other games, even “just as placeholders”.</li>
<li><b>Contracts:</b> in a studio, contracts usually state that the company owns what employees make. When hiring outsiders (artists, composers), the contract must state who owns the work and where it may be used.</li>
<li><b>Asset licences:</b> every image, sound, font and piece of music you download has a licence. For example: Creative Commons BY allows commercial use but requires credit; licences with NC forbid commercial use; many fonts use the SIL Open Font License, which allows embedding in games. Record each asset's licence in a table.</li>
<li><b>Personal data:</b> if the game collects data (accounts, behaviour analytics, ads), laws such as the GDPR (European Union) and COPPA (United States, children under 13) apply. General principles: collect only what you need, say clearly what you collect, ask for consent where the law requires it, and protect children's data with special care.</li>
</ul>
<p>This lesson is not legal advice. The designer's role is to <b>spot risks early and ask the right people</b>.</p>

<div class="deep">
<h3>Why good localization keeps players: a psychological view</h3>
<p><b>Easy to read, easy to trust.</b> Research on processing fluency shows that information that is easy to read and understand tends to be judged as truer and more pleasant. Clumsy translation, overflowing text and clipped diacritics keep “pulling players out of the game”, and the sense that the game was made with care disappears.</p>
<p><b>Belonging.</b> Players feel more attached when they see their culture respected: names, jokes and forms of address that suit their language. Vietnamese is a clear example: choosing which pronouns characters use for each other (intimate, formal, archaic) is already a character design decision.</p>
<p><b>Cognitive load.</b> Long sentences, rare words and tangled clauses make players carry extra reading work while fighting or solving puzzles. Writing a simple source text helps both original players and translators.</p>
<div class="case"><b>Case study: Zero Wing and the red cross symbol</b><p>The European release of the shoot-'em-up Zero Wing (Mega Drive, 1991) had a very clumsily translated intro; the line “All your base are belong to us” later became a famous internet joke. The game is remembered for its translation error more than its gameplay. Another case: the red cross emblem is protected under the Geneva Conventions, so many games have changed their medkit icons to another colour or shape. Lesson: checking language and symbols is part of making games, not decoration.</p></div>
<div class="case"><b>Case study: Tetris Holding v. Xio Interactive (United States, 2012)</b><p>Xio made a game, Mino, so similar to Tetris that the block shapes, colours, playfield and display were nearly identical. The US court held that although game rules aren't protected, the specific expression was copied too closely and infringed. Lesson: drawing inspiration from mechanics is normal; copying a specific “look and feel” carries real risk.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Machine translation plus a quick fix is enough.”</b> Fine for internal testing; a release needs native translators and testers.</li>
<li><b>“Free assets can be used however you like.”</b> Free doesn't mean unconditional (credit, non-commercial, no modification).</li>
<li><b>“Nobody checks the law for small games.”</b> Stores can remove games; the risk doesn't depend on team size.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Number of languages versus quality:</b> 3 languages done well are usually better than 10 done in a hurry. Choose using player data (wishlists by country, comparables).</li>
<li><b>Voice-over versus subtitles:</b> voice-over is expensive and hard to fix; subtitles are cheaper and easy to fix. Games with little dialogue have a big advantage when localizing.</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: a one-page localization plan and legal review</h3>
<ol>
<li>Set the string ID convention and string table structure from the very first prototype.</li>
<li>Write a voice guide: forms of address, level of formality, a list of names not to translate.</li>
<li>Choose languages from data, calculate the translation and testing budget.</li>
<li>Test the interface with text 30% longer and with the longest expected language.</li>
<li>Table the content that affects the age rating; choose the target rating before making intense scenes.</li>
<li>Build an asset licence table; flag real-money mechanics and personal data to ask whoever handles legal matters.</li>
</ol>
<h3>Worked example: “Lantern at the Bottom of the Well” in 5 languages</h3>
<p>The game has about 40,000 words (dialogue, notes, interface). Assume a translation rate of 0.10 USD per word (illustrative; real rates vary a lot by language and vendor):</p>
<table><tr><th>Item</th><th>Calculation</th><th>Cost</th></tr>
<tr><td>Translation, 1 language</td><td>40,000 × 0.10</td><td>4,000 USD</td></tr>
<tr><td>Translation, 5 languages</td><td>4,000 × 5</td><td>20,000 USD</td></tr>
<tr><td>Localization testing (20%)</td><td>20,000 × 0.2</td><td>4,000 USD</td></tr>
<tr><td><b>Total</b></td><td></td><td>24,000 USD</td></tr></table>
<p>The team realises 24,000 USD is almost 30% of the 81,000 USD budget. Decision: cut words by telling more through images and sound (40,000 → 28,000 words, cost down to 28,000 × 0.10 × 5 × 1.2 = 16,800 USD), and launch with 3 languages first, adding 2 after revenue comes in.</p>
<p><b>Interface:</b> the “Continue” button was designed for the 8-character English source; with 30% room → 8 × 1.3 ≈ 10 characters; the German “Fortsetzen” has 10 characters and fits. The label “Settings” → “Einstellungen” at 13 characters overflows, so the label box was changed to stretch with the text.</p>
<p><b>Age rating:</b> the target is an older-teen rating; so the scenes with “the thing below the well” rely on shadow and sound, not realistic gore. This is a design decision recorded in the document, not a last-minute cut.</p>
<h3>Common mistakes</h3>
<ul>
<li>Text baked into interface images, which must be redrawn for every language.</li>
<li>Sentences assembled from fragments, ungrammatical in other languages.</li>
<li>A beautiful font missing Vietnamese diacritics, discovered after the interface is assembled.</li>
<li>“Temporary” music and art downloaded from the internet and forgotten until release.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>All text is in a string table with IDs and context notes</li><li>No sentences assembled from fragments</li><li>The interface handles text 30% longer; fonts have every character</li><li>There is a budget for translation and native testing</li><li>You know the target age rating and the content that affects it</li><li>There is an asset licence table; legal advice sought on real-money mechanics and data</li></ul>
</div>`,
    takeaways: [
      "Localization starts on day one: string tables, string IDs, no fragment sentences, room for longer text",
      "Translating text is only one part; there's also culture, fonts and native testing",
      "Know which content pushes the age rating up so you decide deliberately",
      "Designers aren't lawyers, but must spot risks early and ask the right people"
    ],
    exercise: "Take 20 lines of text from your game and put them in a string table with IDs and notes. Test 3 screens with text 30% longer. Calculate the translation budget for 3 languages and build a licence table for 10 assets you're using.",
    quiz: [
      { q: "A game has 30,000 words, an assumed rate of 0.10 USD per word, 4 languages, plus 20% for testing. What's the total cost?", o: ["12,000 USD", "15,000 USD", "14,400 USD", "3,600 USD"], e: "30,000 × 0.10 = 3,000 USD per language; × 4 = 12,000; × 1.2 = 14,400 USD." },
      { q: "Why shouldn't you assemble sentences like “You got ” + number + item name?", o: ["Because it makes the game run slower on weak machines", "Because word order and plurals break in other languages", "Because stores do not allow that kind of sentence in games at all", "Because it uses more memory for fonts"], e: "Use whole sentences with variables so translators can arrange them by the target grammar." },
      { q: "How does IARC work at a high level?", o: ["A board plays the whole game build from start to finish", "It only applies to boxed games in the US", "Developers pick whatever age label they like", "Answer a questionnaire, get many regions' labels"], e: "IARC uses a content questionnaire to return matching labels from many systems at once, used by many digital stores." },
      { q: "Can an asset licensed Creative Commons BY-NC be used in a paid game?", o: ["No, NC means no commercial use", "Yes, as long as you credit the author in the end credits", "Yes, if you modify it enough", "Yes, if the game costs under 5 USD"], e: "NC (NonCommercial) forbids commercial use; BY requires credit." },
      { q: "According to the in-depth section, why does clumsy translation hurt the experience?", o: ["Because players read much more slowly than in the original language", "Because it pulls players out of the game and costs trust", "Because stores lower the game's ranking for it", "Because it raises the game's age rating label"], e: "Hard-to-read information is judged less favourably; overflowing text and mistranslations remove the sense of care." }
    ]
  },

  /* ───────────────────────── s10 ───────────────────────── */
  s10: {
    time: "50 min",
    title: "Senior thinking: judgement, trade-offs and influence",
    summary: "Seniors differ from juniors not in how many techniques they know, but in owning outcomes, making trade-offs explicit, persuading without authority to give orders, and helping others get better. This lesson turns those into concrete practices.",
    goals: [
      "Tell the difference between taking tasks and owning outcomes",
      "Write a clear trade-off memo with criteria, weights and a recommendation",
      "Persuade without authority and say “no” with options",
      "Give and receive critique well, mentor newcomers, build taste through deliberate play"
    ],
    body: `
<h3>What is a senior?</h3>
<p>Each studio defines levels differently, but there is a common direction: the higher you go, the wider your scope of influence and the less often you're told exactly what to do.</p>
<table><tr><th>Level</th><th>Scope</th><th>What others expect</th></tr>
<tr><td>Junior</td><td>A task</td><td>Does the assigned work correctly, asks when stuck, learns fast</td></tr>
<tr><td>Mid</td><td>A feature</td><td>Delivers end to end alone, knows when to raise a flag</td></tr>
<tr><td>Senior</td><td>A system or an area of the game</td><td>Owns outcomes, makes trade-offs explicit, works across disciplines, mentors others</td></tr>
<tr><td>Lead / Principal</td><td>Several systems, the whole team</td><td>Sets direction, chooses priorities, grows people or raises the craft bar for the whole studio</td></tr></table>
<p>Becoming senior isn't a reward for years served. It's when others <b>trust you to handle ambiguous work</b> without supervision.</p>

<h3>Owning outcomes, not just taking tasks</h3>
<p>A junior asks: “What's my task?”. A senior asks: “<b>What should players feel, and how will we know we got there?</b>”. Concrete differences:</p>
<ul>
<li>Finishing the crafting system document isn't done; done is when players can use it and playtests show it meets its goal.</li>
<li>Seeing a problem outside their scope (boss fight audio drowned out, hard-to-read tutorial text), a senior doesn't stay silent because “it's not my job”: they tell the right person, with evidence.</li>
<li>When wrong, a senior says so early, states the impact clearly, and brings a fix.</li>
</ul>

<h3>Making trade-offs explicit</h3>
<p>Every design decision trades one thing for another. Juniors usually present one option; seniors present <b>options, criteria, what is gained, what is lost, and a recommendation</b>. This helps the decision-maker see the whole picture and keeps the team from arguing on gut feeling.</p>
<ul>
<li>Write the criteria before scoring the options, so you don't “pick first and find reasons later”.</li>
<li>Link the criteria to the game's agreed design pillars.</li>
<li>Record the decision and its reasons (a decision record), so it doesn't have to be re-argued from scratch later.</li>
</ul>

<h3>Persuading without authority</h3>
<p>Designers are rarely the boss of artists or programmers, yet must get them to follow a direction. How:</p>
<ul>
<li><b>Understand their goals:</b> programmers care about performance and deadlines, artists about a consistent style. A proposal that helps their goals is easier to accept.</li>
<li><b>Use evidence:</b> playtest videos, data and a playable prototype persuade better than words.</li>
<li><b>Ask first, propose after:</b> “Which approach do you think could be done in 3 days?” often works better than “Please do this”.</li>
<li><b>Let others co-own it:</b> people defend ideas they contributed to.</li>
</ul>

<h3>Saying “no” with options</h3>
<p>When asked for extra work on a full schedule, a bare “no” damages relationships and “yes” to everything makes the project late. A senior answers with options: “We can do X if Y slips by a week; or do a smaller version of X now; or leave X for a later update. I recommend option 2, because…”.</p>

<h3>Giving critique, receiving critique and mentoring</h3>
<ul>
<li><b>When giving critique:</b> state what you observed → the impact on players → a suggestion or question. “In room 3, 4 out of 5 players didn't see the exit; they circled for 2 minutes. Could we put light on the door frame?” instead of “room 3 is bad”.</li>
<li><b>When receiving critique:</b> ask questions to clarify, separate opinions about the work from feelings about yourself, say thank you, then decide whether to act and explain why.</li>
<li><b>Mentoring:</b> give work that is slightly hard, let them try first, ask “what would you do?” before giving the answer, praise specifically.</li>
</ul>

<h3>Building taste through deliberate play</h3>
<p>Taste isn't a mysterious gift; it's a library of analysed examples. Deliberate play means playing with a question (“how does this game teach players to dodge?”), writing down observations, then drawing out principles you can reuse. One short note a week beats lots of play with no notes.</p>

<div class="deep">
<h3>Why these habits work: a psychological view</h3>
<p><b>Psychological safety.</b> Edmondson (1999) showed that teams with psychological safety, where people dare to be wrong and ask questions, learn better. Seniors create it by admitting their own mistakes first and critiquing the work, not the person.</p>
<p><b>The planning fallacy.</b> Buehler, Griffin and Ross (1994) showed that people tend to underestimate the time their own tasks need. Seniors compensate by comparing with similar work done before, not relying on feel.</p>
<p><b>Deliberate practice.</b> Ericsson and colleagues (1993) distinguished practice with goals, feedback and a slightly-too-hard level from mere repetition. Deliberate play and regularly asking for critique are how designers apply this idea.</p>
<p><b>Judgement under uncertainty.</b> Good decisions and good outcomes don't always go together. Annie Duke (Thinking in Bets, 2018) suggests judging decisions by the information available at the time, not by the luck of the outcome. Decision records help with this.</p>
<div class="case"><b>Case study: Pixar's Braintrust and Valve's Cabal</b><p>Ed Catmull (Creativity, Inc.) describes the Braintrust: experienced filmmakers who watch unfinished cuts and give candid notes, but have no power to force the director to follow them; the director still decides. Valve described the Cabal when making Half-Life: people from several disciplines designing together and scrutinising playtests together. Both separate “giving notes” from “giving orders”, and put product quality above personal ego.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“The senior is whoever has the most ideas.”</b> The senior knows which ideas to choose, which to drop, and how to get the chosen ones into players' hands.</li>
<li><b>“Saying no is being uncooperative.”</b> Saying no with options protects the project.</li>
<li><b>“Direct critique has to be harsh.”</b> Direct means clear and specific, not harsh.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Doing it yourself versus delegating:</b> doing it yourself is faster in the short term; delegating and mentoring make the team stronger in the long run.</li>
<li><b>Certainty versus speed:</b> waiting for complete data is too late; decide with about 70% of the information, state assumptions, set a review date.</li>
</ul>
</div>
<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: a one-page trade-off memo</h3>
<ol>
<li>State the problem in one sentence and the decision deadline.</li>
<li>Write 3–4 criteria and weights, linked to the design pillars, <b>before</b> scoring.</li>
<li>List 2–4 options, including “don't do it”.</li>
<li>Score each option (1–5), calculate the weighted score, note gains and losses.</li>
<li>Give a recommendation and assumptions; if scores are close, state the tie-breaking criterion.</li>
<li>Record the final decision in the decision record.</li>
</ol>
<h3>Worked example: the chapter 2 final boss of “Wind Blade”</h3>
<p>Hypothetical game: the ARPG “Wind Blade”, 6 weeks before the test build milestone. The chapter 2 final boss was designed with 3 phases, but programming and animation only have about 20 person-days left for content. Design pillars: “memorable bosses”, “readable combat”.</p>
<table><tr><th>Option</th><th>Player value (50%)</th><th>Cost (30%, 5 = cheapest)</th><th>Risk (20%, 5 = safest)</th><th>Score</th></tr>
<tr><td>A. Keep 3 phases (≈ 30 person-days)</td><td>5</td><td>1</td><td>2</td><td>2.5 + 0.3 + 0.4 = 3.2</td></tr>
<tr><td>B. 2 phases, reuse the arena (≈ 15 days)</td><td>4</td><td>3</td><td>3</td><td>2.0 + 0.9 + 0.6 = 3.5</td></tr>
<tr><td>C. Cut the boss, use an elite enemy (≈ 5 days)</td><td>2</td><td>5</td><td>5</td><td>1.0 + 1.5 + 1.0 = 3.5</td></tr></table>
<p>A exceeds the 20 person-days, so it's ruled out despite the highest value. B and C tie; the tie-breaker is the “memorable bosses” pillar, so the recommendation is <b>B</b>. Assumption: reusing the arena doesn't reduce the sense of novelty; to be checked with a 5-person playtest in week 4. If fewer than 3 out of 5 players remember the boss's signature attack, revisit.</p>
<p><b>Saying “no” with options to the lead:</b> “We can't keep 3 phases in this milestone. Option B is done in 15 days, leaving 5 days of buffer; phase 3 is saved for an update if playtests show players want more.”</p>
<h3>Common mistakes</h3>
<ul>
<li>Scoring first, then writing criteria to fit the option you like.</li>
<li>Offering only one option and asking others for yes or no.</li>
<li>Vague critique (“it doesn't feel right”) with no observation.</li>
<li>Keeping all the hard work to yourself, never delegating to newcomers.</li>
</ul>
<h3>Professional checklist</h3>
<ul><li>Every big task has the line “what should players feel, measured how”</li><li>The trade-off memo has criteria written first and a “don't do it” option</li><li>There are assumptions and a review date</li><li>Every “no” comes with at least 2 options</li><li>Critique follows observation → impact → suggestion</li><li>One deliberate-play note a week; mentor someone every month</li></ul>
</div>`,
    takeaways: [
      "Seniors own outcomes for players, not just finished tasks",
      "Make trade-offs explicit: criteria written first, several options, a recommendation, assumptions",
      "Persuade through others' goals and evidence; say no with options",
      "Taste is built through deliberate play and regular critique"
    ],
    exercise: "Pick a decision that's stuck in your project. Write a one-page trade-off memo: problem, weighted criteria, 3 options (including “don't do it”), scores, recommendation, assumptions and a review date. Then write one sentence saying “no” with 2 options to a request for extra work.",
    quiz: [
      { q: "Criteria: value 50%, cost 30%, risk 20%. An option scores 4, 2, 5. What is its weighted score?", o: ["3.6", "3.4", "3.8", "11.0"], e: "4 × 0.5 + 2 × 0.3 + 5 × 0.2 = 2.0 + 0.6 + 1.0 = 3.6." },
      { q: "Which question shows an outcome-owning mindset?", o: ["What exactly is my task in this sprint, please?", "How many pages does this doc need?", "What should players feel, measured how?", "Who will approve this document for me?"], e: "Seniors start from the player experience and how to verify it, not from the task list." },
      { q: "Which way of saying “no” best suits a senior?", o: ["No, the schedule is full, sorry.", "Yes, I'll try to work evenings and weekends.", "Let me ask the boss and get back.", "Yes if Y slips, or a smaller version."], e: "Saying no with options and the cost of each lets the decision-maker choose." },
      { q: "Why write criteria before scoring the options?", o: ["To make the trade-off memo look longer and more thorough to the boss", "To avoid picking first and finding reasons later", "Because leads like reading criteria lists", "To finish the scoring a little bit faster"], e: "Criteria written afterwards are easily bent to fit the option you already like." },
      { q: "According to the in-depth section, what does psychological safety in a team (Edmondson) help with?", o: ["Fewer team meetings each week", "Nobody needs to critique anyone anymore", "Team leads make decisions much faster than they did before", "People dare to be wrong and ask, so they learn better"], e: "Seniors create psychological safety by admitting mistakes first and critiquing the work, not the person." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
Object.assign(GD_EN.practice, {
  s07: {
    ex: { title: "Market read for “Lantern at the Bottom of the Well”", html: `
<p><b>Promise:</b> a slow horror puzzle game where light is both your tool and your danger.</p>
<p><b>Comparables (hypothetical):</b> A 800 reviews · B 2,400 · C 150 · D 5,000 (outlier) · E 600.</p>
<ul><li>Low 150 × 40 = 6,000 copies · Medium 800 × 40 = 32,000 · High 2,400 × 40 = 96,000</li>
<li>Net per copy: 14 × 0.6 × 0.7 = 5.88 USD; break-even 81,000 ÷ 5.88 ≈ 13,776 copies</li></ul>
<p><b>Hook:</b> the lantern shows the path but draws “the thing below the well” closer.</p>
<p><b>Short description:</b> “Descend an ancient well with nothing but a lantern. The light opens the way for you, and for whatever waits in the dark.”</p>` },
    steps: [
      "Write the experience promise in one sentence",
      "Pick 5 comparables, note price and review count, mark outliers",
      "Calculate the low, medium and high range and the copies needed to break even",
      "Write the hook, positioning statement and short description",
      "Show 5 people the sketched capsule for 5 seconds, ask what game it is"
    ],
    fields: [["Comparables (price, reviews, notes)", "", 5], ["Estimate range and break-even copies", "", 3], ["Hook and positioning statement", "", 4], ["Short description and 5-second test results", "", 3]],
    check: ["Includes moderate successes and failures", "The estimate is a range, with factor and assumptions stated", "You know the copies needed to break even", "The hook is visible and tied to the gameplay loop", "Most viewers name the right genre after 5 seconds"]
  },
  s08: {
    ex: { title: "Price proposal for “Lantern at the Bottom of the Well” and the “Wind Blade” starter pack", html: `
<p><b>List price:</b> 15 USD, in the middle of the comparables (10–20 USD) for about 5 hours of play.</p>
<ul><li>Launch, 15% off: 6,000 × 12.75 = 76,500 USD</li><li>Full price: 8,000 × 15 = 120,000 USD</li><li>Seasonal 40% off: 6,000 × 9 = 54,000 USD</li>
<li>Total 250,500 → regional × 0.825 → refunds × 0.95 → store × 0.7 ≈ 137,431 USD (≈ 6.87 USD/copy)</li></ul>
<p><b>“Wind Blade” starter pack:</b> 1.99 USD, contents listed clearly, offered after chapter 1, one purchase only, real-money price shown.</p>` },
    steps: [
      "Table the prices of 5 comparables with playtime",
      "Propose a price and a reason from the player's side",
      "Plan first-year discounts and calculate net revenue",
      "If it's a free game: design a starter pack and when it's offered",
      "Run it through the responsible / manipulative table"
    ],
    fields: [["Proposed price and reason", "", 3], ["First-year discount plan", "", 3], ["Net revenue calculation (state assumptions)", "", 5], ["Starter pack or sales ethics check", "", 4]],
    check: ["Price set against comparables, with a reason", "Regional pricing, refunds and the store's share included", "Calculations rechecked", "Prices always shown in real money, no fake original price", "No purchase offer right after a loss"]
  },
  s09: {
    ex: { title: "Localization plan for “Lantern at the Bottom of the Well”", html: `
<table><tr><th>String ID</th><th>English (source)</th><th>Note</th></tr>
<tr><td>ui.menu.continue</td><td>Continue</td><td>Button, max 10 characters</td></tr>
<tr><td>note.well_03</td><td>The rope is wet. Someone came up recently.</td><td>Found note, anxious tone</td></tr>
<tr><td>item.gain</td><td>You got {count} {item}</td><td>No fragments; {item} is the item name</td></tr></table>
<ul><li>Budget: 28,000 words × 0.10 × 5 languages × 1.2 = 16,800 USD</li><li>Target age rating: older teens, fear through shadow and sound, no realistic gore</li><li>Licences: SIL OFL font, 12 CC0 sound effects, commissioned music with an assignment contract</li></ul>` },
    steps: [
      "Put 20 lines of text into a string table with IDs and notes",
      "Test 3 screens with text 30% longer",
      "Calculate the translation and testing budget for 3 languages",
      "List content that affects the age rating and the target rating",
      "Build a licence table for 10 assets, flag what needs legal advice"
    ],
    fields: [["Sample string table (ID · text · note)", "", 5], ["Translation budget and chosen languages", "", 3], ["Target age rating and content affecting it", "", 3], ["Licence table and legal risks", "", 4]],
    check: ["Fixed string IDs, no assembled sentences", "Context notes for translators", "The interface handles text 30% longer", "The budget calculation is correct", "Every asset has its licence recorded"]
  },
  s10: {
    ex: { title: "Trade-off memo for the “Wind Blade” chapter 2 boss", html: `
<p><b>Problem:</b> a 3-phase boss needs ≈ 30 person-days, only ≈ 20 are left. Decide before the end of this week.</p>
<p><b>Criteria:</b> player value 50% · cost 30% · risk 20%.</p>
<ul><li>A. Keep 3 phases: 3.2 (over the person-day budget)</li><li>B. 2 phases, reuse the arena: 3.5</li><li>C. Replace with an elite enemy: 3.5</li></ul>
<p><b>Recommendation:</b> B, tie broken by the “memorable bosses” pillar. <b>Assumption:</b> reusing the arena doesn't reduce novelty. <b>Review:</b> week 4 playtest, at least 3/5 players must remember the signature attack.</p>` },
    steps: [
      "State the problem and the decision deadline",
      "Write criteria and weights before scoring",
      "List 3 options, including “don't do it”, score them and calculate",
      "Write the recommendation, assumptions and review date",
      "Write one sentence saying “no” with 2 options"
    ],
    fields: [["Problem and deadline", "", 2], ["Criteria, weights, scoring table", "", 5], ["Recommendation, assumptions, review date", "", 3], ["Saying “no” with options", "", 3]],
    check: ["Criteria come before scoring and link to pillars", "There is a “don't do it” or cheap alternative option", "Weighted scores calculated correctly", "Testable assumptions and a review date", "The “no” offers at least 2 options"]
  }
});

GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  s07: [
    ["Which games would target players put next to yours? Are any of them failures?", "A 12 USD, 800 reviews · B 15 USD, 2,400 · C 10 USD, 150 (weak page) · D 20 USD, 5,000 (outlier) · E 14 USD, 600."],
    ["What factor do you multiply reviews by? How many copies to break even?", "Factor 40: low 6,000, medium 32,000, high 96,000 copies. Break-even 81,000 ÷ 5.88 ≈ 13,776 copies."],
    ["Is the hook visible in one image? How does it differ from the comparables?", "The lantern shows the path but draws the monster in. Positioning: a horror puzzle game where every puzzle makes you choose between seeing more and staying safer."],
    ["Does the short description state the genre and hook? What did 5 people say after 5 seconds?", "“Descend an ancient well with nothing but a lantern…”. 4/5 people correctly said horror puzzle game."]
  ],
  s08: [
    ["Where is the price relative to comparables? Why would players find it fair?", "15 USD, in the middle of the comparables' 10–20 USD range, for 5 complete hours with many fresh puzzles."],
    ["How much off in week one? How do later sales go?", "15% off at launch, 25% after 3 months, deepest 40% in the first year."],
    ["Starting from list price, what do you deduct to get net revenue?", "250,500 × 0.825 (regional) × 0.95 (refunds) × 0.7 (store) ≈ 137,431 USD, ≈ 6.87 USD per copy."],
    ["Does the pack list its contents, the real price and a sensible offer moment?", "1.99 USD pack: 300 gems, 1 outfit, 5 materials; offered after chapter 1; one purchase; no fake original price, no fake countdown."]
  ],
  s09: [
    ["Does each line have a fixed ID and a context note? Any assembled sentences?", "ui.menu.continue · Continue · button, max 10 characters. item.gain · You got {count} {item} · no fragments."],
    ["How many words, what rate per word, how many languages, how much for testing?", "28,000 words × 0.10 × 5 × 1.2 = 16,800 USD. Launch 3 languages first, add 2 later."],
    ["Which age rating are you targeting? What content could push it up?", "Older teens. Risk: “the thing below the well” scenes if shown with realistic gore; solution: use shadow and sound."],
    ["What licence does each asset use? Where do you need legal advice?", "SIL OFL font, CC0 sound effects, commissioned music with an assignment contract. Legal advice: analytics data collection in Europe."]
  ],
  s10: [
    ["What's the problem in one sentence? When must it be decided?", "The chapter 2 boss needs 30 person-days, only 20 are left. Decide before Friday this week."],
    ["Which criteria, what weights? Each option's score?", "Value 50%, cost 30%, risk 20%. A 3.2 · B 3.5 · C 3.5."],
    ["What do you recommend, based on which assumptions, reviewed when?", "Choose B by the “memorable bosses” pillar. Assumption: the reused arena still feels new. Review after the week 4 playtest."],
    ["Does the answer state the cost of each option?", "“We can't keep 3 phases. B in 15 days, or C in 5 days; phase 3 saved for an update.”"]
  ]
});

GD_EN.references = GD_EN.references || {};
Object.assign(GD_EN.references, {
  s07: {
    play: ["Vampire Survivors (a hook understood in seconds)", "Browse Steam's “Upcoming” section for 15 minutes and note which capsules made you stop", "Play 3 demos during a Steam Next Fest and see where they end"],
    read: ["Crossing the Chasm – Geoffrey Moore (positioning statement template)", "Influence – Robert Cialdini (social proof)", "Steamworks documentation on store page assets and festivals", "How To Market A Game blog – Chris Zukowski (Steam pages, wishlists)"]
  },
  s08: {
    play: ["Any free game: note the first time you're offered a purchase, when, which pack, what price", "Hollow Knight (a pay-once game with a lot of content for its price)"],
    read: ["Free-to-Play: Making Money From Games You Give Away – Will Luton", "Predictably Irrational – Dan Ariely (anchoring, decoys)", "Steam's refund policy page and the Steamworks pricing documentation"]
  },
  s09: {
    play: ["Play a game you know in another language and note overflowing text and confusing sentences", "Read the PEGI or ESRB labels of 3 horror games and guess why they got them"],
    read: ["The Game Localization Handbook – Heather Maxwell Chandler, Stephanie O'Malley Deming", "Game Localization – Minako O'Hagan, Carmen Mangiron", "The official ESRB, PEGI and IARC sites", "The Creative Commons licence pages and the SIL Open Font License"]
  },
  s10: {
    play: ["Pick a game, play for 1 hour with a single question and write 5 observations", "Revisit an old decision of yours: judge it by the information you had then, not by the outcome"],
    read: ["Creativity, Inc. – Ed Catmull (the Braintrust)", "The Staff Engineer's Path – Tanya Reilly (influence without authority)", "Radical Candor – Kim Scott (direct critique that cares)", "Thinking in Bets – Annie Duke (deciding under uncertainty)"]
  }
});

GD_EN.sourceCatalog = Object.assign(GD_EN.sourceCatalog || {}, {
  moore91: { t: "Crossing the Chasm (book)" },
  cialdini: { t: "Influence: The Psychology of Persuasion (book)" },
  steamworks: { t: "Steamworks documentation (store page assets, pricing, festivals)" },
  ariely: { t: "Predictably Irrational (book)" },
  steamRefund: { t: "Steam refund policy" },
  locHandbook: { t: "The Game Localization Handbook (book, 2nd edition)" },
  ohagan13: { t: "Game Localization: Translating for the Global Digital Entertainment Industry (book)" },
  esrb: { t: "ESRB – age rating system" },
  pegi: { t: "PEGI – age rating system" },
  iarc: { t: "IARC – International Age Rating Coalition" },
  ccLicenses: { t: "Creative Commons licences" },
  duke18: { t: "Thinking in Bets (book)" },
  reilly22: { t: "The Staff Engineer's Path (book)" },
  scott17: { t: "Radical Candor (book)" }
});

GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  s07: { note: "The review multiplier (20–60) is a rule of thumb from the indie community, with large error. The five comparables and all numbers in the example are hypothetical (recalculated). Steam page rules, festivals and the recommendation algorithm change over time." },
  s08: { note: "The store fee (30% on Steam, lower at large revenue thresholds) and the refund policy (14 days, under 2 hours played) were correct at review time and may change. Calculations rechecked: 250,500 × 0.825 × 0.95 × 0.7 ≈ 137,431; pack A 736.20 and pack B 638.10 USD." },
  s09: { note: "This lesson is not legal advice. Laws on loot boxes, personal data and game classification differ by country and are changing. The 30% allowance is a rule of thumb; the 0.10 USD per word rate is illustrative." },
  s10: { note: "The level table is a generalisation; each studio defines it differently. The weighted scores in the example are illustrative (recalculated)." }
});
