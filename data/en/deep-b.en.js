// English content: deeper sections for the core lessons (part 2: lessons 9–15).
window.GD_EN = window.GD_EN || {};

GD_EN.deepen("l09", `
<h3>Why good documents go unread: the psychology</h3>
<p>Document readers are also “users” with narrow working memory and limited attention (the <a href="#/bai/ps2">Memory and learning</a> lesson). Nielsen Norman Group's eye-tracking research on web pages (2006) found readers often scan in an F-shape: reading the first few lines carefully, then only skimming the start of later lines. Colleagues reading your spec between dozens of other tasks do exactly the same.</p>
<p>Writers also suffer from the curse of knowledge: what's obvious to you (because you've thought about it for weeks) isn't obvious to a programmer reading it for the first time. So: a summary up top, one idea per paragraph, tables instead of paragraphs, and test it by counting the questions readers have to ask back.</p>
<div class="case"><b>Case study: Stone Librande's one-page designs</b><p>In his talk “One-Page Designs” (GDC 2010), Stone Librande (who worked at Maxis on Spore and SimCity) showed how to fit a system's design onto <b>one large, picture-heavy page</b>: diagrams, short labels, arrows, pinned to the wall for the whole team to see. The reasoning: people grasp pictures faster than long text, and everyone reads a single page in full. It's a way of reducing cognitive load for document readers.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Longer documents are more thorough.”</b> A long document nobody reads achieves nothing. Thorough means covering edge cases, not word count.</li>
<li><b>“Once it's written, it's done.”</b> An outdated document is worse than none, because the team will follow wrong information.</li>
</ul>
<h3>Trade-offs</h3>
<p>Short, visual documents are quick to read but can miss details; detailed documents are complete but heavy. A common approach: a picture-heavy one-page overview linking to data tables and detailed sections for those who need them.</p>`,
{ q: "Why put a summary at the top of a document?", o: ["For looks", "Readers often read the beginning carefully, then only skim the rest", "It's a rule", "To make it longer"], e: "F-shaped scanning: the top gets read the most." });

GD_EN.deepen("l10", `
<h3>Why balance isn't just maths: the psychology</h3>
<p>Players don't perceive power through spreadsheets. They perceive it through <b>floating numbers, sound, effects and their last few matches</b>. A weapon balanced on paper but with a weak sound and small effect will be seen as weak. A weapon that just won two lucky matches will be seen as overpowered.</p>
<p>Moreover, reducing the power (nerfing) of something players own touches <b>loss aversion</b> and the <b>endowment effect</b> (the <a href="#/bai/ps6">Biases</a> lesson): losing power hurts far more than the joy of something else being buffed. That's why many teams prefer buffing weak options over nerfing strong ones, when they can.</p>
<div class="case"><b>Case study: Hearthstone's refunds on nerfs</b><p>When Blizzard nerfs a card in Hearthstone, players who own it are usually allowed to disenchant it for its full crafting value for a period of time. It's a way of reducing the feeling of loss: players aren't punished for having invested in a card the developers decided to change.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“If the spreadsheet says it's balanced, players will feel it's balanced.”</b> Perception depends on visual and audio feedback and recent experience.</li>
<li><b>“Balance means every choice is equally strong.”</b> Balance means every choice has a time to be worth picking; the clearer the differences, the better.</li>
</ul>
<h3>Trade-offs</h3>
<p>Tight balance makes a game fair but can make it bland: everything feels the same. Letting a few options be slightly strong for a short time creates a “meta” for players to discover and discuss, but it must be watched so it doesn't become the only choice.</p>`,
{ q: "Why does nerfing something players use usually cause a stronger reaction than buffing something else?", o: ["Players don't like colour changes", "Loss aversion and the endowment effect: losing what's yours hurts more than gaining", "Strong items cost more", "There's no difference"], e: "That's why many teams prefer buffing weak options, or compensate players when they must nerf." });

GD_EN.deepen("l11", `
<h3>Why players find their way: the psychology</h3>
<p>Urban planner Kevin Lynch (<i>The Image of the City</i>, 1960) interviewed residents and found they remember cities through 5 elements: <b>paths</b>, <b>edges</b>, <b>districts</b>, <b>nodes</b> and <b>landmarks</b>. Level designers use exactly these: clear paths, edges that keep players from getting lost, districts with their own identity, landmarks visible from afar.</p>
<p>Prospect–refuge theory (Appleton, 1975) suggests people like places that offer both a view and shelter. In combat games, such spots naturally become where players want to stand; designers can place them deliberately. And because attention is limited (the <a href="#/bai/ps1">Perception</a> lesson), guiding with light, colour and motion works better than arrows.</p>
<div class="case"><b>Case study: Zelda: Breath of the Wild's “triangle rule”</b><p>In a GDC 2017 talk, the developers explained using triangle-shaped terrain (hills, mountains) to <b>hide and then reveal</b>: players have to go around or climb up to see what's behind, creating constant curiosity. Meanwhile, tall towers and glowing shrines are landmarks visible from afar, pulling players forward without arrows.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Open worlds don't need guidance.”</b> Open worlds need strong landmarks even more, because players must orient themselves.</li>
<li><b>“A beautiful level is a good level.”</b> A beautiful level where players get lost still fails; blockout first, beauty later.</li>
</ul>
<h3>Trade-offs</h3>
<p>Clear guidance makes levels flow but reduces the sense of discovery; subtle guidance feels like finding your own way but gets players lost more easily. Verify with heatmaps of where players stop and turn back.</p>`,
{ q: "According to Kevin Lynch, which elements do people remember spaces by?", o: ["Colour, smell, sound", "Paths, edges, districts, nodes, landmarks", "Enemies and rewards", "Number of floors and rooms"], e: "Level designers use these very elements to help players orient themselves." });

GD_EN.deepen("l12", `
<h3>Why players understand or don't: the psychology</h3>
<p>Donald Norman (<i>The Design of Everyday Things</i>) uses two concepts: <b>affordances</b> (what an object allows you to do) and <b>signifiers</b> (signs that tell users what to do where). A door with a pull handle that must be pushed confuses people because the signifier lies. In games, a wall that looks climbable but isn't feels like being tricked.</p>
<p>Players also build a <b>mental model</b> of how the game works from what they've encountered. A consistent interface keeps that model accurate; every exception forces them to relearn. Celia Hodent (<i>The Gamer's Brain</i>) calls this the <b>usability</b> side, alongside the <b>engage-ability</b> side that comes from motivation and emotion.</p>
<div class="case"><b>Case study: Super Mario Bros. World 1-1</b><p>In a 2015 interview, Shigeru Miyamoto explained that the first level was designed for players to teach themselves without text: Mario starts on the left of the screen so players understand they should go right; the first Goomba heads straight at them so they jump (and learn that landing on it defeats it); the flashing “?” blocks invite players to jump and hit them. Each is a signifier placed in the right spot at the right moment.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“UX means making the interface pretty.”</b> UX means helping players understand correctly and do what they want with the least effort.</li>
<li><b>“Skilled players don't need guidance.”</b> Everyone needs clear signifiers; skilled players just learn faster.</li>
</ul>
<h3>Trade-offs</h3>
<p>A minimal interface feels immersive but can leave out information; a full interface is clear but covers the world. Many games let players choose how much HUD to show.</p>`,
{ q: "A wall that looks climbable but can't be climbed violates what?", o: ["The peak-end rule", "Its signifier misrepresents its affordance", "A variable reward schedule", "The IKEA effect"], e: "Signifiers must match what players can actually do." });

GD_EN.deepen("l13", `
<h3>Why game economies are about psychology: the psychology</h3>
<p>Richard Thaler described <b>mental accounting</b>: people sort money into mental “pockets” and spend differently depending on the pocket, even though money is money. In games, gold, gems and event points are different pockets. Premium currency bought with real money also blurs the <b>pain of paying</b> (Prelec &amp; Loewenstein, 1998): spending 500 gems hurts less than spending $5, even if they're worth the same. That's why showing real prices is an ethical issue (the <a href="#/bai/ps4">Rewards</a> lesson).</p>
<p>Inflation is also about perception: when rewards pour in, players <b>get used to them</b> and rewards lose their pull. A healthy economy keeps rewards meaningful to players.</p>
<div class="case"><b>Case study: Diablo III's real-money auction house</b><p>Diablo III launched (2012) with an auction house where items could be traded for real money. Blizzard closed it in 2014, saying it undermined the core loop: when you can buy the best item on the market, killing monsters and collecting loot yourself loses its meaning. It's an example of an economy directly affecting motivation: rewards from playing replaced by rewards from your wallet.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“More currencies make a richer economy.”</b> Each extra currency is another pocket players must track (cognitive load) and can hide real prices.</li>
<li><b>“Handing out lots of rewards makes players happy.”</b> Constant rewards make players get used to them, and rewards lose value.</li>
</ul>
<h3>Trade-offs</h3>
<p>Free player trading creates a lively economy and community, but opens the door to bots and scams and can break the loot loop, as with Diablo III. A closed economy is safer but has fewer surprises.</p>`,
{ q: "Why does premium currency (gems) make spending “hurt” less?", o: ["Because gems are cheap", "Because it separates spending from real money, blurring the pain of paying", "Because gems look nice", "It has no effect"], e: "That's why real prices should be shown alongside." });

GD_EN.deepen("l14", `
<h3>Why players feel randomness isn't random: the psychology</h3>
<p>People expect random sequences to look <b>more even</b> than they really are: true randomness often produces clusters, and we see them as “patterns” or “rigging” (the <a href="#/bai/ps6">Biases</a> lesson). The gambler's fallacy makes players think a hit is “due” after many misses; when the game doesn't oblige, they feel cheated.</p>
<p>That's why many games use <b>pseudo-randomness</b> or <b>bag randomisation</b>: results stay unpredictable but are distributed more evenly, matching intuition. It isn't deceiving players; it's designing for perceived fairness.</p>
<div class="case"><b>Case study: modern Tetris's 7-bag</b><p>Many modern versions of Tetris use a 7-bag system: the seven piece types are shuffled into a bag, and a new bag is shuffled only when the old one runs out. Players never wait too long for the long piece, so losses come from their own play, not from “bad luck with pieces”. Outside games, when many people complained that shuffle play “wasn't random” because they heard several songs by the same artist in a row, Spotify (2014) changed its algorithm to spread results out: less random mathematically, but feeling more random.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Only true randomness is fair.”</b> True randomness creates bad streaks that players feel are unfair.</li>
<li><b>“Quietly adjusting probability is cheating.”</b> If it makes the experience fairer and isn't used to sell, it's design; if it hides the real odds when players pay, it's an ethical and legal problem.</li>
</ul>
<h3>Trade-offs</h3>
<p>Bag randomisation reduces bad luck, but skilled players can count and predict. In competitive games that can be depth; in games of chance it removes surprise.</p>`,
{ q: "Why did Spotify change its shuffle algorithm to spread songs more evenly?", o: ["To save servers", "Users felt true randomness “wasn't random” because of repeated clusters", "Because of the law", "To sell ads"], e: "People expect randomness to look more even than it really is." });

GD_EN.deepen("l15", `
<h3>Why “feel” matters: the psychology</h3>
<p>The brain links an action to a result when they happen <b>close together in time</b>. Feedback under about 0.1 seconds is perceived as caused by yourself (the <a href="#/bai/ps1">Perception</a> lesson). Any slower and the sense of direct control fades; the character feels “sluggish”.</p>
<p>The brain also <b>merges several senses</b> into one impression: the same attack with a deep, powerful sound is judged heavier. That's why “juice” (hit-stop, shake, sound) changes perceived power without changing the numbers. And forgiveness mechanics (coyote time, input buffering) compensate for players' imperfect button timing: they feel they pressed at the right moment, and the game agrees.</p>
<div class="case"><b>Case study: Celeste's forgiveness mechanics</b><p>Celeste's developer once shared a list of forgiveness mechanics hidden in the game: coyote time, early jump input buffering, nudging the character past a corner when their head just clips a ceiling edge, and many other small tweaks. Players don't see them; they only feel the game is “fair” and “responsive”. The game is very hard, yet hardly anyone feels they died because of the controls.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Game feel means adding effects.”</b> Effects can't save sluggish controls; latency and forgiveness come first.</li>
<li><b>“More screen shake feels better.”</b> Too much shake is tiring, hides information and can cause discomfort; offer an option to reduce it.</li>
</ul>
<h3>Trade-offs</h3>
<p>Lots of forgiveness makes a game pleasant, but skilled players may find the controls “slippery” and less precise. Competitive games usually forgive less than single-player games.</p>`,
{ q: "Why can a powerful sound make players feel an attack is heavier even though its damage hasn't changed?", o: ["Because sound increases damage", "Because the brain merges several senses into one impression of power", "Because players mishear", "It can't"], e: "Juice changes perception, not the numbers." });
