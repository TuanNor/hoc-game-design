// English content: genre lesson g26 "Digital card games", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g26: {
    time: "50 min",
    title: "Digital card games",
    summary: "Every card is a small rule, and the whole deck is a machine players assemble themselves. This lesson takes apart card game niches, resource curves, card advantage, keywords, rarity, the health of the popular strategies (the meta) and set rotation.",
    goals: [
      "Tell card game niches apart by how players get cards and how the deck changes",
      "Price cards with a stat budget and check the resource curve of a deck",
      "Calculate card advantage and the chance of drawing the card you need",
      "Set criteria for tracking meta health and a set rotation plan"
    ],
    body: `
<h3>Niche map</h3>
<p>Every card game shares one idea: the rules live on each card, and players choose which cards to use. They differ in <b>how players get cards</b> and <b>when the deck changes</b>.</p>
<table><tr><th>Niche</th><th>Core difference</th><th>Reference games</th></tr>
<tr><td>Competitive collectible card game (CCG/TCG)</td><td>Collect cards outside matches (random packs), build a fixed deck before the match, play against people</td><td>Magic: The Gathering Arena, Hearthstone</td></tr>
<tr><td>Fixed-pool model (LCG-like)</td><td>Cards come without random packs: bought or unlocked directly; competition comes from deckbuilding, not luck in pack opening</td><td>Legends of Runeterra, Android: Netrunner (paper)</td></tr>
<tr><td>Short-match card game</td><td>Few turns, few cards, compressed decisions; matches of a few minutes</td><td>Marvel Snap</td></tr>
<tr><td>In-match deckbuilder</td><td>Everyone starts with the same weak deck and buys cards during the match</td><td>Dominion (digital), Ascension</td></tr>
<tr><td>Roguelike deckbuilder</td><td>Build a deck gradually over a single-player run, start over on death; see the Roguelike lesson (g1)</td><td>Slay the Spire, Monster Train, Balatro</td></tr>
<tr><td>Card and auto-chess hybrid</td><td>Buy units as cards from a shop, place them on the board, the fight plays itself</td><td>Hearthstone Battlegrounds</td></tr>
<tr><td>Card game mixed with story or puzzles</td><td>Card rules form the base for a story or puzzle, and the rules are gradually broken</td><td>Inscryption</td></tr></table>

<h3>The core loop</h3>
<p><b>In a match:</b> draw → gain resources → play cards → trade on the board → end turn. <b>Outside matches:</b> play → earn rewards → get new cards → adjust the deck → play again. The outer loop is where players express themselves: the deck is their “work”.</p>

<h3>Five rules that make the genre work</h3>
<p><b>1. The resource curve.</b> The resource for playing cards (mana) usually grows by 1 each turn. Hearthstone goes from 1 up to a cap of 10. A good deck has a <b>curve</b> (mana curve): enough cheap cards so early turns aren't wasted, enough expensive cards so the late game has weight. Any turn that doesn't spend all resources is a turn of lost tempo.</p>
<p><b>2. Card advantage.</b> One card trading for two of the opponent's (a 2-for-1) is a one-card gain. Running out of cards in hand means running out of options. Extra draws, one spell that kills several units, units that leave a token when they die are all ways to gain card advantage. Opposite it is <b>tempo</b>: using resources efficiently each turn to pressure the opponent. Fast decks (aggro) trade card advantage for tempo, control decks do the reverse.</p>
<p><b>3. Stat budgets and keywords.</b> Each card has a “price”, and its total power must match the price. A common approach: set a <b>baseline</b> (vanilla, a card with no abilities), for example a unit costing N has attack + health = 2N + 1; each added ability subtracts stats. <b>Keywords</b> such as “Guard” or “Charge” compress a long rule into one word; keep few core keywords so newcomers can read them.</p>
<p><b>4. Rarity should measure complexity more than power.</b> In a competitive game, rare cards that clearly beat common ones turn the game into “pay to win”. Rare cards should be stranger, more complex and scarcer; common cards are simple, the backbone of every deck.</p>
<p><b>5. Meta health and rotation.</b> The meta is the set of decks being played most. A meta is healthy when many decks have a chance and counter each other in a circle. As the card pool grows, powerful combinations multiply and newcomers struggle to catch up; so many games have a <b>rotating standard format</b> (rotation): only recent card sets are used in the main mode, and old sets move to a separate mode.</p>

<div class="case"><b>Teardown: Hearthstone (2014)</b><p>Decks of 30 cards, at most 2 copies of each card, 1 copy of a legendary. Mana grows by 1 each turn up to 10, so the curve is the main deckbuilding problem. The player going second gets an extra card, “The Coin”, which gives 1 extra mana once, offsetting the disadvantage of going second. Each class has a hero power costing 2 mana: both a place to spend spare mana and a personality for each class. In 2016 the game split into Standard mode, using only recent sets, and Wild mode, using every card. When a card is weakened, the game refunds the full crafting material to people who own it. <b>Craft lesson:</b> every small rule (the coin, the hero power, refunds on nerfs) solves one specific problem: turn order, spare mana, fear of the collection losing value.</p></div>

<div class="deep">
<h3>Why players love card games</h3>
<p><b>Three player types.</b> Mark Rosewater, head designer of Magic: The Gathering, describes three types (Timmy, Johnny, Spike): those who want big moments and spectacular cards, those who want to express themselves through unusual combos, and those who want to win. A good set has cards for all three.</p>
<p><b>Autonomy and competence.</b> According to self-determination theory (Ryan, Rigby and Przybylski, 2006), games appeal when players feel free to choose and feel themselves improving. Deckbuilding is choice at its deepest; winning with a deck you built yourself is the clearest feeling of skill.</p>
<p><b>Things you made.</b> The IKEA effect (Norton, Mochon and Ariely, 2012): we value what we make ourselves more. A self-built deck is worth more than a preset one, even when it is weaker.</p>
<p><b>Unpredictable rewards.</b> Opening packs is a variable reward schedule (Ferster and Skinner, 1957); the brain reacts strongly to rewards that differ from expectations (Schultz, Dayan and Montague, 1997). This pull is also why pack opening needs transparent odds and limits.</p>
<p><b>Fear of losing value.</b> The endowment effect (Kahneman, Knetsch and Thaler, 1990) explains why weakening or rotating a card makes players angry: they feel something of theirs is being taken. Refunding materials softens that pain.</p>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process for making a new card set</h3>
<ol>
<li><b>Lock the theme and new mechanics</b> of the set (1–2 mechanics), and which decks will benefit.</li>
<li><b>Write the budget table</b>: the stat baseline by cost, the price of each keyword.</li>
<li><b>Design from a skeleton</b> (set skeleton): number of cards by rarity, by cost, by faction, before thinking of specific cards.</li>
<li><b>Make a paper version or spreadsheet</b>, playtest hundreds of internal matches, record win rates by deck.</li>
<li><b>Launch, then track</b>: play rate and win rate of each deck, which cards appear in too many decks.</li>
</ol>
<h3>Worked example: the hypothetical game “Rising Water”</h3>
<p>A competitive card game whose resource is <b>water</b>, rising by 1 each turn up to a cap of 10. Decks of 30 cards. Baseline: a unit costing N has attack + health = 2N + 1. The keyword “Guard” (enemies must attack this unit first) costs 1 stat point, “Charge” (attacks the turn it is played) costs 2 points.</p>
<table><tr><th>Card</th><th>Cost</th><th>Budget</th><th>Stats</th><th>Check</th></tr>
<tr><td>Dike Soldier</td><td>2</td><td>5</td><td>2/3</td><td>5 = 5, on baseline</td></tr>
<tr><td>Wharf Guard Turtle</td><td>3</td><td>7</td><td>1/5 + Guard</td><td>6 + 1 = 7, correct</td></tr>
<tr><td>Darting Orca</td><td>4</td><td>9</td><td>4/3 + Charge</td><td>7 + 2 = 9, correct</td></tr></table>
<p><b>Curve of a sample deck:</b> 4 cards at cost 1, 7 at cost 2, 6 at cost 3, 5 at cost 4, 4 at cost 5, 3 at cost 6, 1 at cost 7 (total 30). Average cost = (4 + 14 + 18 + 20 + 20 + 18 + 7) ÷ 30 = 101 ÷ 30 ≈ 3.4.</p>
<p><b>Chance of having a 2-cost card on turn 2:</b> going first, by turn 2 you have seen 5 cards. 23 cards are not 2-cost. The chance of none = C(23,5) ÷ C(30,5) = 33,649 ÷ 142,506 ≈ 0.24. So about 76% have a 2-cost card (not counting the opening mulligan).</p>
<p><b>Meta health criteria</b> (set before launch): no deck above 15% of matches at high ranks; every popular deck has a win rate within 45–55%; each faction has at least 2 playable decks. <b>Rotation:</b> 3 sets a year, the standard format keeps the 6 most recent sets.</p>
<h3>Common mistakes</h3>
<ul>
<li>Card draw that is too cheap: card advantage loses its price and every match looks alike.</li>
<li>Too many new keywords per set: newcomers can't read the board.</li>
<li>Rare cards clearly stronger than common ones: a pay-to-win feeling.</li>
<li>A neutral card so good it appears in every deck: every faction looks the same.</li>
<li>Nerfing with no refund: players lose trust in their collection.</li>
</ul>
<h3>Checklist</h3>
<ul><li>There is a stat baseline and a price for each keyword</li><li>The sample deck's curve doesn't waste early turns</li><li>Rarity measures complexity, not raw power</li><li>Meta health criteria are set in numbers</li><li>There is a rotation plan and a refund policy for nerfs</li></ul>
</div>`,
    takeaways: [
      "Card game niches differ in how cards are obtained and when the deck changes",
      "The resource curve and card advantage are the two axes of every in-match decision",
      "Use a stat baseline and keyword prices to cost cards; rarity measures complexity",
      "Set meta health criteria in numbers, and rotate so the card pool doesn't grow forever"
    ],
    exercise: "Design 6 cards for a card game of yours: set a stat baseline, prices for 2 keywords, check each card against the budget, then lay out the curve of a 30-card deck and calculate the chance of having a 2-cost card on turn 2.",
    quiz: [
      { q: "How does the “in-match deckbuilder” niche (Dominion-style) differ from a CCG?", o: ["There are no rare cards or legendary cards", "Everyone starts the same and buys cards in the match", "Each match lasts exactly six turns of play", "All cards are drawn from one deck shared by the table"], e: "In a deckbuilder the deck is built during the match from a shared starting point; in a CCG it is built before the match from the collection." },
      { q: "You use 1 spell to kill 2 of the opponent's units. What is the card advantage?", o: ["Up 2 cards on the opponent", "Even, no cards gained", "Up 1 card on the opponent", "Down 1 card to the opponent"], e: "You lose 1 card, the opponent loses 2: a 2-for-1, up one card." },
      { q: "The baseline is attack + health = 2N + 1. What is the total stat line for a 5-cost unit with “Guard” (minus 1)?", o: ["Total stats of 11", "Total stats of 9", "Total stats of 12", "Total stats of 10"], e: "Budget 2 × 5 + 1 = 11; minus 1 for Guard leaves 10, for example 3/7 or 4/6." },
      { q: "In a competitive game, what should rarity mainly measure?", o: ["How complex and unusual a card is", "The raw power of each individual card", "The highest mana cost of each card", "The number of words in the card text"], e: "Rare cards clearly stronger than commons create a pay-to-win feeling; rarity should measure complexity." },
      { q: "Why do many card games have a rotating standard format?", o: ["So servers must store less card data in total overall", "To stop the pool growing and keep the meta fresh", "So players no longer need to build decks", "To remove old rare cards from the game"], e: "A growing pool multiplies powerful combinations and newcomers struggle to catch up; rotation keeps the main pool manageable and the meta changing." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g26 = {
  ex: { title: "The first set of “Rising Water” on one page", html: `
<p><b>Resource:</b> water, rising 1 per turn to 10. <b>Baseline:</b> attack + health = 2N + 1. <b>Keywords:</b> Guard −1, Charge −2.</p>
<ul><li>Dike Soldier · cost 2 · 2/3 · on baseline</li><li>Wharf Guard Turtle · cost 3 · 1/5 + Guard · 6 + 1 = 7</li><li>Darting Orca · cost 4 · 4/3 + Charge · 7 + 2 = 9</li></ul>
<p><b>Curve:</b> 4/7/6/5/4/3/1 cards for costs 1 to 7, average cost ≈ 3.4. <b>2-cost card on turn 2:</b> about 76%.</p>
<p><b>Healthy meta:</b> no deck above 15% of high-rank matches; win rates 45–55%. <b>Rotation:</b> 3 sets a year, standard keeps the 6 most recent sets; nerfs come with a full refund.</p>` },
  steps: [
    "Choose a niche and a resource, write the rule for how the resource grows each turn",
    "Set a stat baseline and prices for 2–3 keywords",
    "Design 6 cards and check each against the budget",
    "Lay out the curve of a sample deck, calculate the average cost and the chance of an early cheap card",
    "Write meta health criteria and a rotation plan"
  ],
  fields: [
    ["Niche, resource and resource growth rule", "For example: CCG; water rises 1 per turn to 10", 2],
    ["Baseline and keyword prices", "For example: attack + health = 2N + 1; Guard −1; Charge −2", 3],
    ["6 cards and budget check", "For example: Dike Soldier · cost 2 · 2/3 · on baseline", 6],
    ["Curve, probability, meta criteria, rotation", "For example: 4/7/6/5/4/3/1; 76% have a 2-cost card; no deck above 15%", 4]
  ],
  check: [
    "Every card fits the budget or has a clear reason to deviate",
    "The curve has enough cheap cards for early turns",
    "No neutral card fits every deck",
    "Meta health criteria are set in numbers",
    "There is a policy for nerfs and for rotation"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g26 = {
  ctx: "A draft competitive card game: decks of 30 cards, mana rises by 1 each turn up to 10. The baseline is attack plus health equals 2 times cost plus 1. There is a 2-cost neutral card that draws 2 cards, present in 90% of decks. Legendary cards have stats 3 points above the baseline. The new set adds 9 new keywords. After a month, one deck makes up 40% of high-rank matches with a 58% win rate.",
  qs: [
    { q: "What does a 2-cost draw-2 card in 90% of decks show?", o: ["The card is designed at exactly the right price point", "It is too cheap for the card advantage it gives", "The set has too few neutral cards in it", "Players don't yet understand deckbuilding"], e: "A card present in almost every deck is too strong for its cost; cheap card advantage makes every deck look alike." },
    { q: "A 6-cost legendary unit 3 points above baseline has what total stats?", o: ["Total stats of 13", "Total stats of 15", "Total stats of 16", "Total stats of 18"], e: "Baseline 2 × 6 + 1 = 13; plus 3 is 16. Raw power on rare cards like this creates a pay-to-win feeling." },
    { q: "How should the legendary card be fixed?", o: ["Keep stats on baseline, add an odd effect", "Add even more stats so it really stands out", "Lower its cost so it can be played earlier", "Allow up to 3 copies of it in one single deck"], e: "Rarity should measure complexity and strangeness, not raw power." },
    { q: "What problem do 9 new keywords in one set cause?", o: ["Veteran players find it far too easy", "Cards lack room for their illustrations", "Newcomers can hardly read the board", "Servers must process far too many rules"], e: "Keywords compress rules, but each must be learned; a set should add only 1–2 new mechanics." },
    { q: "One deck has 40% of matches and a 58% win rate. Against the criteria “no more than 15%, win rate 45–55%”, what is the verdict?", o: ["Healthy meta, nothing to do yet", "Only win rate is over, play rate fine", "Only play rate is over, win rate fine", "Over on both, review that deck"], e: "40% > 15% and 58% > 55%: this deck dominates the meta. Weaken a core card or strengthen the decks that counter it." },
    { q: "When weakening that deck's core card, what else should be done?", o: ["Refund materials to people who own the card", "Delete the card from everyone's collection", "Say nothing to avoid making players angry", "Sell the card again at a lower price than before"], e: "Refunding materials softens the fear of the collection losing value (the endowment effect) and keeps trust." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g26 = {
  play: ["Hearthstone (mana curve, the coin for the second player, Standard and Wild modes)", "Magic: The Gathering Arena (card advantage, multiple colour factions)", "Marvel Snap (short 6-turn matches, compressed decisions)", "Legends of Runeterra (cards without paid packs)", "Slay the Spire (roguelike deckbuilder, see lesson g1)", "Inscryption (card game mixed with story and puzzles)"],
  read: ["Making Magic column archive – Mark Rosewater (set design, player types)", "Twenty Years, Twenty Lessons Learned – Mark Rosewater (GDC 2016 talk)", "Game Balance – Ian Schreiber, Brenda Romero (baselines and costing)", "Characteristics of Games – George Skaff Elias, Richard Garfield, K. Robert Gutschera (book)"]
};

GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g26 = Object.assign(GD_EN.sourceInfo.g26 || {}, { note: "The 2N + 1 baseline, keyword prices, the sample deck curve and the meta criteria are illustrative numbers (recalculated). Rules and policies of Hearthstone and other card games change over time." });
