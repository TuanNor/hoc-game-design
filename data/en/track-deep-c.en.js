// English: deep-dive sections for track lessons UX, Narrative, Quest (pairs with data/track-deep-c.js).
(function (D) {

  // ───── UX1: Screen flows and wireframes ─────
  D("ux1", `
<h3>Deep dive: how an experienced designer looks at screen flows</h3>
<p>Juniors usually start from a nice-looking screen. Seniors start from a table: <b>what the player does, how many times per hour, and how many inputs each time</b>. Multiply frequency by inputs to get an “input cost per hour”, then fix the most expensive task first. This turns the vague feeling that “the menu is a bit clunky” into a number the whole team can see and prioritise.</p>
<ol>
<li><b>Inventory the tasks.</b> List everything the player does in menus, including small things like reading an item description or comparing stats. Take frequencies from playtest data, or estimate them from games in the same genre.</li>
<li><b>Choose a navigation model.</b> Hub and spoke (one main screen that every sub-screen returns to), tabs (moving sideways between screens of the same level), or a radial menu for quick selection. Each fits a different input method.</li>
<li><b>Draw the flow for each input method.</b> A mouse can click a distant button directly; a gamepad has to move the focus step by step; a touch screen needs buttons big enough for a finger. A 3-click mouse flow can become 9 d-pad presses on a gamepad.</li>
<li><b>Build a state matrix.</b> Every screen times every state: empty, full, loading, error, locked, new item. Any cell without a wireframe is missing work.</li>
<li><b>Write the Back-button rules.</b> Where Back goes from each screen, which button has focus when a screen opens, whether returning remembers the previous position. Programmers need an answer for every screen, otherwise they will guess.</li>
<li><b>Hand off.</b> Wireframes with behaviour notes (what is pressed, where it goes, what sound plays), a list of text strings with maximum lengths, and test criteria for QA.</li>
</ol>
<h3>Worked example: redoing the inventory of an action RPG</h3>
<table><tr><th>Task</th><th>Times/hour</th><th>Inputs (before)</th><th>Cost/hour</th><th>Inputs (after)</th><th>Cost/hour</th></tr>
<tr><td>Equip a new item</td><td>6</td><td>5</td><td>30</td><td>3</td><td>18</td></tr>
<tr><td>Sell 8 junk items in one go</td><td>3</td><td>26</td><td>78</td><td>11</td><td>33</td></tr>
<tr><td>Drink a potion via the menu</td><td>10</td><td>3</td><td>30</td><td>1</td><td>10</td></tr>
<tr><td>Compare stats</td><td>6</td><td>2</td><td>12</td><td>0</td><td>0</td></tr>
<tr><td><b>Total</b></td><td></td><td></td><td><b>150</b></td><td></td><td><b>61</b></td></tr></table>
<p>How the selling row is calculated: before, opening the inventory and the sell tab took 2 inputs, then each item took 3 (select, press sell, confirm), so 2 + 8 × 3 = 26. With multi-select: 2 + 8 selections + 1 shared confirmation = 11. Potions move to a quick slot (1 button). The comparison panel appears automatically when the focus rests on an item. Total cost drops from 150 to 61, saving 89 inputs per hour, about 59%.</p>
<p>Priority by inputs saved: selling (45), potions (20), then equipping and comparing (12 each). A senior also writes down <b>the price paid</b>: multi-select raises the risk of selling a valuable item by mistake, so add a lock for favourite items and a “select common items only” filter. No change is pure gain.</p>
<h3>How a senior reviews a junior's wireframes: with questions</h3>
<ul>
<li>How many presses does this flow take on a gamepad, not just how many mouse clicks?</li>
<li>What does this screen show when empty? When full? What if the connection drops halfway?</li>
<li>What happens if the player presses Back while a confirmation dialog is open?</li>
<li>What is the longest string on this button, and after translation?</li>
<li>How long is the screen transition, and does it block input? 0.4 seconds times 30 menu openings per hour is 12 seconds of waiting.</li>
</ul>
<div class="case"><b>Case study: the inventory of Diablo III on consoles</b><p>When Diablo III came to consoles (2013), the team did not carry over the PC version's grid inventory. The console version used a radial menu for equipment slots and item lists by category, with stat comparison shown on selection, because moving a focus across a large grid with an analogue stick is slow. The lesson: same game, same task, but a different input method means redrawing the flow, not just enlarging the buttons.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Designing for the mouse, then “porting” to the gamepad.</b> A flow that works on one device can be bad on another; draw them side by side from the start.</li>
<li><b>Confirmation dialogs for everything.</b> Asking too often makes players press OK by reflex, so when a confirmation really matters it no longer works. Only confirm actions that are hard to undo.</li>
<li><b>Stacking dialogs.</b> Three layers of windows disorient the player and make the Back button unpredictable.</li>
<li><b>Optimising rare tasks.</b> Polishing the key-rebinding flow (done once) while selling (done dozens of times) stays clunky.</li>
<li><b>Forgetting transitional states</b>: loading, saving, waiting for the server. This is where players press repeatedly and cause bugs.</li>
</ul>
<h3>Checklist before sending for review</h3>
<ul><li>A task table with frequency and input cost before/after.</li><li>A separate flow for every input method the game supports.</li><li>No empty cells in the state matrix.</li><li>Back-button rules and default focus for each screen.</li><li>The price of each change and how its risk is reduced.</li></ul>`,
  { q: "Task table: equipping, 6 times/hour, goes from 5 to 3 inputs; drinking a potion, 10 times/hour, from 3 to 1; selling, 3 rounds/hour, from 26 to 11. Which should be fixed first, and how much does it save?",
    o: ["Quick equip, saving 12 inputs per hour", "Quick potion, saving 30 inputs per hour", "Multi-select selling, saves 45 per hour", "Quick potion, saving only 20 inputs per hour"],
    e: "Multiply frequency by inputs saved: equipping 6 × 2 = 12, potion 10 × 2 = 20, selling 3 × 15 = 45. Selling saves the most, so fix it first." });

  // ───── UX2: HUD and in-combat feedback ─────
  D("ux2", `
<h3>Deep dive: the HUD is a budget, not a painting</h3>
<p>Seniors treat the screen like a limited sum of money. Everything permanently shown on the HUD (the information layer over the game view) takes some attention and some area that would otherwise go to the fight. So they do not ask “what should we show”, but “how much space does this information deserve, and when”.</p>
<ol>
<li><b>Split into three display groups.</b> Always on (health, main skills), contextual (quest tracker while exploring, enemy health while fighting), on demand (full map, stats sheet).</li>
<li><b>Set a safe area.</b> TVs can crop the edges of the picture, so the HUD stays inside a margin, usually about 90% of each dimension. On a 1920×1080 screen that area is 1728×972 pixels.</li>
<li><b>Account for viewing distance.</b> Console players sit a few metres from the TV (the so-called “10-foot” interface), so text and icons must be larger than on a PC where the player sits close. Test on a real TV, not only on the work monitor.</li>
<li><b>Write priority rules for simultaneous events.</b> Which event may interrupt, which waits in a queue, which gets merged.</li>
<li><b>Set a latency requirement.</b> Feedback within about 0.1 seconds feels instant (a familiar threshold in interface research, often cited by Jakob Nielsen). At 60 frames per second one frame lasts about 16.7 milliseconds, so 0.1 seconds is about 6 frames.</li>
<li><b>Verify with players.</b> Show a gameplay screenshot for 5 seconds and ask what they remember (the five-second test). Or ask after a fight: “When did you realise you were about to die?”</li>
</ol>
<h3>Worked example: HUD area budget at 1920×1080</h3>
<table><tr><th>Element</th><th>Size (pixels)</th><th>Area</th><th>Exploring</th><th>Fighting</th></tr>
<tr><td>Health + energy</td><td>420 × 60</td><td>25,200</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Skill bar, 4 slots (96 px, 12 px gaps)</td><td>420 × 96</td><td>40,320</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Minimap</td><td>240 × 240</td><td>57,600</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Quest tracker</td><td>360 × 120</td><td>43,200</td><td>Yes</td><td>Hidden</td></tr></table>
<p>The whole screen has 1920 × 1080 = 2,073,600 pixels. While exploring, the HUD takes 166,320, about 8.0%. While fighting, hiding the quest tracker leaves 123,120, about 5.9%. The skill bar is 4 × 96 + 3 × 12 = 420 wide, matching the health bar so the two blocks line up. These numbers let the team argue with evidence: whoever wants a new element must say whose space it takes.</p>
<table><tr><th>Level</th><th>Event</th><th>How it is shown</th></tr>
<tr><td>1</td><td>Health below 25%</td><td>Interrupts everything: red screen edge, heartbeat, controller rumble</td></tr>
<tr><td>2</td><td>Skill off cooldown</td><td>Slot lights up + short “ting”</td></tr>
<tr><td>3</td><td>Material picked up</td><td>Merged over 2 seconds: “+3 Iron” instead of 3 separate lines</td></tr>
<tr><td>4</td><td>Achievement unlocked</td><td>Waits until the fight is over</td></tr></table>
<div class="case"><b>Case study: Dead Space (2008)</b><p>Dead Space almost entirely drops the traditional HUD. The character's health is a vertical light strip along the spine of his suit, the slow-time energy shows on his back, ammo is projected from the weapon, and the inventory is a holographic screen in front of the character, with the game not pausing while it is open. This choice serves the fear: there is never a fully safe moment. The price: the camera must sit behind the character so the spine is always visible, and players need time to learn to read information on the character's body. A different approach is Ghost of Tsushima, which uses the wind in the world to guide the player instead of an on-screen arrow.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Everything is important.</b> When five events flash red at once, the player does not know where to look. Only one level may interrupt.</li>
<li><b>Colour only.</b> If low health is shown only in red, players with red–green colour blindness can miss it; add pulsing, sound or shape.</li>
<li><b>Testing on one screen.</b> A HUD that looks good on a 27-inch monitor may be too small on a distant TV, or cropped on an old TV.</li>
<li><b>Stacked notifications.</b> One line per pickup; ten pickups cover half the screen. Merge them.</li>
<li><b>No show/hide rules.</b> The same HUD while sightseeing and while fighting a boss wastes space in both.</li>
</ul>
<h3>Checklist before sending for review</h3>
<ul><li>Every element has a size, position and display group.</li><li>Total HUD area per context.</li><li>Every element sits inside the safe area.</li><li>An event priority table and merge rules.</li><li>Level-1 events use at least 2 channels, not colour alone.</li></ul>`,
  { q: "On a 1920×1080 screen the HUD must stay inside a safe area of 90% in each dimension. What are the safe area's size and its share of the full screen's area?",
    o: ["1728×972, about 81% of the area", "1728×972, that is about 90% of the area", "1824×1026, about 90% of the area", "1536×864, about 64% of the area"],
    e: "1920 × 0.9 = 1728 and 1080 × 0.9 = 972. The area is 0.9 × 0.9 = 0.81, about 81%, not 90%, because the margin is taken from both dimensions." });

  // ───── UX3: Player research and accessibility ─────
  D("ux3", `
<h3>Deep dive: research starts from a question, not a method</h3>
<p>Juniors often say “let's do a playtest”. Seniors first ask: <b>what do we want to know, and once we know it, what will we decide differently</b>. Different questions need different methods.</p>
<table><tr><th>Question</th><th>Suitable method</th><th>Typical sample size</th></tr>
<tr><td>Can players do task X, and where do they get stuck?</td><td>Usability test, thinking aloud</td><td>5 people per round</td></tr>
<tr><td>Is this section fun, is it too hard?</td><td>Playtest with a post-session questionnaire</td><td>10–20 people</td></tr>
<tr><td>What % quit at level 3?</td><td>In-game measurement (telemetry)</td><td>Hundreds or more</td></tr>
<tr><td>Does the interface break basic principles?</td><td>Heuristic review</td><td>2–3 reviewers</td></tr></table>
<p>During a session a senior keeps three rules: do not explain, do not lead (“do you find this button easy?” is leading; “what would you do next?” is not), and record <b>behaviour</b> before <b>opinion</b>. If a player says “the menu is fine” but takes 70 seconds to rebind a key, trust the 70 seconds.</p>
<h3>Worked example: rating severity after a 5-person round</h3>
<p>Score = number of people affected × impact (1: mildly annoying, 2: noticeably slows down, 3: blocks completely, cannot continue).</p>
<table><tr><th>Issue</th><th>People affected</th><th>Impact</th><th>Score</th></tr>
<tr><td>Key rebinding buried 4 levels deep</td><td>3/5</td><td>3</td><td>9</td></tr>
<tr><td>Multi-select not noticed when selling</td><td>4/5</td><td>2</td><td>8</td></tr>
<tr><td>Subtitles too small when playing on a TV</td><td>2/5</td><td>2</td><td>4</td></tr>
<tr><td>“Poison” and “burn” icons differ only by colour</td><td>1/5</td><td>3</td><td>3</td></tr></table>
<p>Sorted by score, the poison/burn icon comes last. But the person affected was the only one in the group with red–green colour blindness, and for them the issue blocks completely. The condition affects about 1 in 12 men, so among 1,000 male players roughly 80 could be blocked. A senior uses the score to order work, but <b>an issue that completely blocks a group of players is fixed now</b> even with a low score, and the fix (a distinct shape for each icon) is far cheaper than leaving it until the end of the project.</p>
<p>Next plan: 3 rounds × 5 people instead of 1 round of 15. Same 15 people, but after each round the big issues are fixed, so the next round can see the issues that the big ones were hiding.</p>
<h3>Accessibility belongs to the whole process</h3>
<p>Accessibility (letting people with disabilities or temporary limitations still play) falls into 4 groups: motor, vision, hearing, cognitive. The <b>Game Accessibility Guidelines</b> (written by a group of developers and specialists, freely available) sort recommendations into basic, intermediate and advanced; Microsoft also publishes the <b>Xbox Accessibility Guidelines</b>. Seniors put the basic items into requirements from pre-production, because many must exist from the foundation: subtitles with speaker names need speaker data in the dialogue table; full key rebinding needs an input system that supports it from the start.</p>
<div class="case"><b>Case study: The Last of Us Part II and Celeste</b><p>The Last of Us Part II (2020) launched with more than 60 accessibility options, including a high-contrast mode that highlights characters and interactable objects against a grey background, text-to-speech for on-screen text, audio cues to help navigation, and an option to skip puzzles. Celeste (2018) has an “Assist Mode” that lets players slow the game down, get infinite climbing stamina, extra air dashes or invincibility; the game states plainly that this is not the originally intended way to play but respects the player's choice. Two very different games with the same idea: the core challenge remains for those who want it, and there is a way in for those who need it.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Testing only with industry people or friends.</b> They are too used to game conventions and hide newcomers' problems.</li>
<li><b>Writing reports as opinions.</b> “Players don't like the inventory” helps nobody fix anything. Write: “3/5 could not find the sell button, average 48 seconds”.</li>
<li><b>Treating an easy mode as enough accessibility.</b> Difficulty is only one part; deaf players need subtitles and visual cues, not weaker enemies.</li>
<li><b>Leaving accessibility to the end.</b> By then every item becomes an expensive system change, so it is easily cut.</li>
<li><b>Sorting by score only.</b> An issue that fully blocks a small group easily sinks to the bottom of the list.</li>
</ul>
<h3>Checklist</h3>
<ul><li>A research question and the decision that will change with the result.</li><li>A session script without leading questions.</li><li>A report with behaviour, numbers and severity.</li><li>Basic accessibility items in requirements from the start.</li><li>Blocking issues fixed regardless of score.</li></ul>`,
  { q: "After a 5-person round, the issue “poison and burn icons differ only by colour” affected only 1/5 (a colour-blind player) but blocked them completely. What does a senior do?",
    o: ["Put it last, since its score is the lowest in the table", "Wait for the next round to see if more people hit it", "Switching to two easier-to-tell colours is enough", "Fix it now by giving each icon a distinct shape"],
    e: "An issue that fully blocks a group of players (about 1 in 12 men) must be fixed even with a low score. New colours still rely on colour; a distinct shape solves it at the root and is very cheap." });

  // ───── NA1: Story structure for games ─────
  D("na1", `
<h3>Deep dive: the story has a budget too</h3>
<p>Juniors write the story and then ask whether it can be made. Seniors write the story <b>within</b> a budget: how many minutes the player only watches, how many unique locations, how many recorded dialogue lines, how many characters with their own models. Every beat in the beat sheet gets a <b>delivery format</b> and a <b>cost</b>.</p>
<ol>
<li><b>Write the spine</b>: 5–8 beats without which the story breaks. The rest is “flesh”, which can be cut if time runs out.</li>
<li><b>Choose a delivery format for each beat.</b> Hand-made cutscene (cinematic: camera and performance made specially, the most expensive), in-engine dialogue scene (cheaper), walk-and-talk (the player keeps control), environmental storytelling (objects, bodies, notes in the level), and short lines during play.</li>
<li><b>Set a ceiling on watching time.</b> For example, non-interactive time no more than 10% of playtime. The number depends on genre; story-heavy games can go higher.</li>
<li><b>Draw two overlapping curves:</b> story tension and gameplay intensity. Where both peak is the climax; where both stay low for too long is where players quit.</li>
<li><b>Review with the other disciplines.</b> Level designers need to know which beat happens in which location; audio needs the number of recorded lines; the producer needs the total cost.</li>
</ol>
<h3>Worked example: an 8-hour adventure game</h3>
<p>8 hours = 480 minutes. A 10% watching ceiling = 48 minutes. Assume one minute of hand-made cutscene costs 10 person-days, one minute of in-engine scene costs 2 person-days, and one minute of walk-and-talk costs 1 person-day.</p>
<table><tr><th>Format</th><th>Scenes × minutes</th><th>Total minutes</th><th>Counts as watching?</th><th>Person-days</th></tr>
<tr><td>Hand-made cutscene</td><td>6 × 3</td><td>18</td><td>Yes</td><td>180</td></tr>
<tr><td>In-engine dialogue scene</td><td>10 × 2</td><td>20</td><td>Yes</td><td>40</td></tr>
<tr><td>Walk-and-talk</td><td>12 × 1.5</td><td>18</td><td>No</td><td>18</td></tr>
<tr><td><b>Total</b></td><td></td><td>56</td><td><b>38 minutes watching</b></td><td><b>238</b></td></tr></table>
<p>Watching time is 38 minutes, about 7.9% of 480, within the 48-minute ceiling. But the producer only allows 200 person-days, so it is 38 over. A senior does not cut beats but <b>changes the format</b>: move 2 hand-made cutscenes (6 minutes) that are not on the spine to in-engine scenes. That saves 60 days and costs 12 more: 238 − 60 + 12 = 190 person-days, under budget. The spine beats keep their hand-made cutscenes.</p>
<h3>How a senior reviews a junior's beat sheet</h3>
<ul>
<li>If this beat is cut, what information does the player lose? If nothing, the beat is “flesh”.</li>
<li>At the midpoint, what changes in gameplay? If the story turns but the way of playing stays the same, players do not feel the turn.</li>
<li>How long from launching the game until the player first gets control?</li>
<li>Is any required information hidden in skippable side content?</li>
</ul>
<div class="case"><b>Case study: Hades (Supergiant Games, 2020)</b><p>In a roguelike (every run starts over from the beginning), dying is routine. Hades turns death itself into a story beat: each time the character dies and returns home, the characters there have new lines, react to what just happened in the run, and the main story moves forward a little. The story structure is designed to fit the gameplay loop instead of interrupting it. An older example is Half-Life (1998): it almost never takes control away from the player, and the story happens around them inside the level.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Writing the whole novel first, then fitting gameplay in.</b> The result is long cutscenes linking unrelated play sections.</li>
<li><b>Front-loading lore.</b> Ten minutes of world history before the player cares about anyone.</li>
<li><b>A drawn-out third act.</b> The player has mastered every skill; more levels only add fatigue. The final act should be short and intense.</li>
<li><b>No plan for cuts.</b> Without separating spine from flesh, a late project cuts blindly and the story gets holes.</li>
<li><b>Counting minutes but not cost.</b> Two minutes of hand-made cutscene and two minutes of in-engine dialogue cost very different amounts.</li>
</ul>
<h3>Checklist</h3>
<ul><li>A marked spine of 5–8 beats.</li><li>Every beat has a format, minutes and cost.</li><li>Total watching time under the agreed ceiling.</li><li>Overlapping curves for tension and gameplay intensity.</li><li>An option to change format before cutting beats.</li></ul>`,
  { q: "A 10-hour game has a watching ceiling of 8% of playtime. Planned: 5 cutscenes × 4 minutes and 12 in-engine dialogue scenes × 2 minutes. How does that compare to the ceiling?",
    o: ["About 4 minutes over the ceiling", "About 4 minutes to spare", "About 8 minutes still to spare", "About 12 minutes over the ceiling"],
    e: "10 hours = 600 minutes, 8% is 48 minutes. Used: 5 × 4 + 12 × 2 = 20 + 24 = 44 minutes, leaving 4 minutes to spare." });

  // ───── NA2: Writing dialogue and in-game text (with localization) ─────
  D("na2", `
<h3>Deep dive: a game script is a data table</h3>
<p>In a studio, dialogue does not live in a long Word file but in a <b>string table</b>: each line has an ID, speaker, text, context, emotion for the voice actor, maximum length, and whether it is recorded. Seniors write well, but they also write so that this table works for actors, translators, programmers and QA.</p>
<ul>
<li><b>Length limits.</b> Many subtitle standards use about 37–42 characters per line, at most 2 lines. Reading speed is often taken as about 15–17 characters per second, so an 84-character subtitle needs to stay on screen about 84 / 17 ≈ 4.9 seconds.</li>
<li><b>Barks have repetition rules.</b> Besides the number of variants, set cooldowns: the same bark does not replay within 30 seconds, the same character does not speak twice within 5 seconds.</li>
<li><b>Count recorded lines.</b> 3 enemy types × 6 events × 4 variants = 72 lines. If a session records about 60 bark lines per hour, that is about 1.2 hours for each voiced language.</li>
</ul>
<h3>Localization: what only people who have done it know</h3>
<p>Localization means bringing a game into another language and culture, not just translating words. Most of the risk sits in design, not with the translator.</p>
<ol>
<li><b>Text expands.</b> German or French versions are often about 20–35% longer than English; Vietnamese is also often longer than English. Chinese and Japanese are shorter in characters but need a larger font size to read clearly. Text boxes must stretch or leave room.</li>
<li><b>IDs and placeholders.</b> Sentences with numbers or names use variables inside one complete sentence: “You received {amount} gold”, so translators can place the variable themselves. Plurals need handling (English “1 coin / 2 coins”, Russian has several forms), and so does grammatical gender (many languages change words depending on the player's gender).</li>
<li><b>Fonts with every diacritic.</b> The font must contain every character of every language. Vietnamese has letters carrying two stacked marks, such as &#7851;, &#7863;, &#7903;; many fonts only have single marks and show boxes, or marks colliding with the line above. Leave line spacing for stacked marks.</li>
<li><b>Pseudo-localization.</b> Before real translations exist, automatically turn every string into a version 30–40% longer with extra accented characters, to catch overflowing text, clipped text, and strings hard-coded in the code (they do not change under pseudo-localization) early.</li>
<li><b>String freeze.</b> At a milestone, text stops changing so translators can work. Edits after that point cost money and easily put languages out of sync.</li>
<li><b>Context for translators.</b> Include screenshots, who speaks to whom, tone, character limits. The word “Fire” can mean shoot, flames or dismiss depending on context.</li>
<li><b>Cultural review.</b> Symbols, gestures, colours, numbers, historical and religious details can carry other meanings or break laws in other markets. Someone who knows the market should check first.</li>
<li><b>Localization QA (LQA).</b> Testers read the text inside the game, because a translation that is correct in the spreadsheet can still overflow or be wrong in context during play.</li>
</ol>
<h3>Worked example: one button and one string table</h3>
<p>The “Upgrade” button's longest English string is 14 characters (the longest string that can appear on the button). Leave 30% for longer languages: 14 × 1.3 = 18.2, rounded up to 19 characters. The text box is designed to hold 19 characters at the standard size and to shrink by at most 10% if it still overflows.</p>
<table><tr><th>ID</th><th>Text</th><th>Context</th><th>Max</th></tr>
<tr><td>ui_upgrade_btn</td><td>Upgrade</td><td>Button in the weapon details panel</td><td>19</td></tr>
<tr><td>ui_gold_received</td><td>You received {amount} gold.</td><td>Notification; {amount} is a number, has singular/plural forms</td><td>40</td></tr>
<tr><td>smith_greet_02</td><td>You again. What broke this time?</td><td>Blacksmith, gruff but fond of the player; voiced</td><td>42</td></tr></table>
<div class="case"><b>Case study: Bastion's narrator, and a translation famous for being wrong</b><p>Bastion (Supergiant Games, 2011) has a narrator who comments on the player's actions during play: which weapon they pick, falling off the edge of the ground, smashing objects, all have matching lines. It is a bark system written as a character with a distinct voice, with a great many short lines tied to events. On the other side, “All your base are belong to us” from the English version of Zero Wing (the Mega Drive release) became the classic example of translation without context and without testing.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Text hard-coded in code or baked into images.</b> Text painted into an image has to be redrawn for each language.</li>
<li><b>Building sentences from fragments</b> for convenience, then the translation team has to ask for code changes.</li>
<li><b>Editing dialogue after string freeze</b> without telling anyone, putting languages out of sync.</li>
<li><b>Picking a font because it looks good in English</b>, then finding it lacks Vietnamese diacritics or Chinese characters.</li>
<li><b>Writing puns without a note.</b> Translators do not know it is a pun, translate literally, and it is lost.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Every string has an ID, context and maximum length.</li><li>No fragments; variables sit inside complete sentences, plurals handled.</li><li>Pseudo-localization run and overflows fixed.</li><li>Fonts cover every language, including stacked marks.</li><li>A string freeze milestone, a cultural reviewer and LQA.</li></ul>`,
  { q: "The longest string on a button in the English version is 14 characters. The team leaves 30% for longer languages. At minimum, how many characters should the text box hold?",
    o: ["18 characters, dropping the decimal", "17 characters is just enough", "19 characters, rounding up", "28 characters, doubling to be safe"],
    e: "14 × 1.3 = 18.2. Round up to 19, because 18 characters cannot hold the estimated 18.2; doubling wastes space for no reason." });

  // ───── NA3: Branching and state design ─────
  D("na3", `
<h3>Deep dive: branching is a volume problem</h3>
<p>Every choice that creates a new branch doubles the content behind it. Before writing, seniors always calculate three numbers: <b>total lines to write</b>, <b>lines one player sees in one playthrough</b>, and <b>state combinations to test</b>. The ratio of the second to the first tells you how much of the effort players actually get to enjoy.</p>
<h3>Worked example: 3 choices, 40 lines per scene</h3>
<table><tr><th>Structure</th><th>Scenes to write</th><th>Total lines</th><th>Seen in one run</th><th>Share seen</th></tr>
<tr><td>Full branching (each choice splits completely)</td><td>1 + 2 + 4 + 8 = 15</td><td>600</td><td>4 scenes = 160</td><td>about 27%</td></tr>
<tr><td>Branch and bottleneck (4 shared scenes of 40 lines, each choice has 2 branch segments of 20 lines)</td><td>4 shared + 6 branch segments</td><td>160 + 120 = 280</td><td>160 + 3 × 20 = 220</td><td>about 79%</td></tr></table>
<p>The full tree gives 8 different endings, but players see only about a quarter of the effort. Branch and bottleneck writes less than half the lines (280 versus 600) while players see nearly 4/5 of it. Seniors usually mix the two: mostly bottlenecks, plus <b>state variables</b> to scatter small reaction lines through the shared scenes (for example, the final scene adds 8 different lines depending on one variable).</p>
<h3>Three levels of reaction</h3>
<ul>
<li><b>Surface</b>: a different greeting, a detail on a wall. Cheap, so use it a lot.</li>
<li><b>Local</b>: one scene or quest changes outcome. Moderate.</li>
<li><b>Global</b>: switching factions, a different ending, losing a companion. Expensive, so use few and signal to the player that the choice is weighty.</li>
</ul>
<h3>A state variable registry</h3>
<p>When a game has hundreds of variables, the biggest bug is setting a variable in one place and forgetting to read it, or reading a variable nobody sets. Seniors keep a table:</p>
<table><tr><th>Variable</th><th>Type</th><th>Default</th><th>Set at</th><th>Read at</th></tr>
<tr><td>saved_villagers</td><td>True/false</td><td>false</td><td>Chapter 1, burning village</td><td>Ch.1 bottleneck; Ch.4 old woman; ending</td></tr>
<tr><td>forest_faction_rep</td><td>Number (−50 to 50)</td><td>0</td><td>6 side quests</td><td>Shop prices; guards; Ch.3</td></tr>
<tr><td>mentor_attitude</td><td>Enum: trust / suspect / hate</td><td>trust</td><td>3 dialogues in Ch.2</td><td>Ch.5 whether the mentor comes to help</td></tr></table>
<p>A variable with a “Set at” entry but an empty “Read at” is a choice without consequence: either add a place that reads it, or remove the choice. Testing also uses this table: 3 true/false variables give 2 × 2 × 2 = 8 combinations, but you only need to check the places that read the variables, not replay the whole game 8 times.</p>
<h3>Another approach: conditional story pieces</h3>
<p>Instead of drawing a tree, many games write independent story pieces (storylets), each with conditions for appearing based on the player's stats, which change those stats when played. Fallen London by Failbetter Games is a well-known example with its system of “qualities”. This scales well with a lot of content, but makes a tight main storyline harder to guarantee.</p>
<div class="case"><b>Case study: 80 Days (inkle, 2014) and the ink language</b><p>80 Days is a text-based journey around the world, each leg a passage with choices. The prose constantly reacts to state: money, luggage, health and the relationship between the valet and his master. inkle wrote the game in ink, a language they built themselves and later released for free. Ink automatically counts how many times each passage has been read, so writers can use “have we been here before” as a condition without creating a variable for everything.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Fake choices with no compensation.</b> Two choices leading to the same line right after; players notice and stop trusting every other choice. At least one surface reaction is needed.</li>
<li><b>Global consequences without warning.</b> The player loses a companion over an answer they thought was ordinary, and feels cheated rather than regretful.</li>
<li><b>Orphan variables</b>: set but never read, or read but never set.</li>
<li><b>Writing the tree before calculating volume.</b> By the time you calculate, it is too late to change structure.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Total lines, lines seen per run and share seen are calculated.</li><li>Every choice has at least one reaction.</li><li>Global consequences are signalled in advance.</li><li>No orphan variables in the registry.</li><li>A test plan based on where variables are read.</li></ul>`,
  { q: "A story has 4 two-way choices with full branching (each choice splits completely), 30 lines per scene. How many lines must be written, and how many does one playthrough see?",
    o: ["930 lines, one run sees 150", "480 lines, one run sees 150", "930 lines, one run sees 120", "1,050 lines, one run sees 150"],
    e: "Scenes: 1 + 2 + 4 + 8 + 16 = 31, times 30 = 930 lines. One run passes through 5 scenes (root + 4 choices) = 150 lines, only about 16%." });

  // ───── QU1: Anatomy of a quest ─────
  D("qu1", `
<h3>Deep dive: a quest is a small product with a budget</h3>
<p>Juniors write a quest like a short story. Seniors write a <b>quest one-pager</b> that the producer, level designer, writer and audio can all read in two minutes. It answers: what this quest does for the whole game, what the player does with their hands, what it costs, and what it rewards.</p>
<ol>
<li><b>Role in the larger structure.</b> Teach a mechanic, introduce a faction, reveal a secret of the world, or act as a breather after a tense stretch of fights. A quest without a role is easy to cut.</li>
<li><b>Activity mix.</b> What percentage is talking, exploring, fighting, puzzling. Compare with the preceding quests to avoid three fight-only quests in a row.</li>
<li><b>Asset list</b>: new or reused NPCs, new or reused locations, number of dialogue lines, any cutscenes, new items.</li>
<li><b>Rewards matched to the game economy.</b> If the economy expects the player to earn a certain amount of gold per minute of play, quest rewards should sit around that rate; much lower feels like wasted effort, much higher breaks the balance.</li>
<li><b>Target memory.</b> One sentence: what the player will retell about this quest a week later.</li>
</ol>
<h3>Worked example: one-pager for “Herbs for the healer”</h3>
<table><tr><th>Item</th><th>Content</th></tr>
<tr><td>Role</td><td>Introduces the hunters (a faction that matters in chapter 3); teaches wall climbing</td></tr>
<tr><td>Length</td><td>25 minutes: talking 5 (20%), exploring 12 (48%), fighting 8 (32%)</td></tr>
<tr><td>Assets</td><td>3 NPCs (1 new: the hunters' leader), 46 dialogue lines, 1 new location (stream cave), 0 hand-made cutscenes</td></tr>
<tr><td>Reward</td><td>Economy expects 120 gold per 10 minutes → 25 minutes ≈ 300 gold. Split: 180 gold + climbing gloves (worth 120)</td></tr>
<tr><td>Emotional reward</td><td>The healer's daughter recovers, later appears at the market and lowers medicine prices</td></tr>
<tr><td>Target memory</td><td>“I chose to share the medicine with the hunters, and they came back to save me”</td></tr></table>
<p>Quick check: 5 + 12 + 8 = 25 minutes; 300 = 120 × 25 / 10; 180 + 120 = 300. The climbing gloves are both a material reward and tied to the mechanic just learned, so the player uses them immediately instead of selling them.</p>
<h3>How a senior reviews a junior's quest</h3>
<ul>
<li>What does the player do with their hands during these 25 minutes? If the answer is “walk and talk”, the quest has no gameplay yet.</li>
<li>Is the twist set up in advance? A twist with no prior signs makes players feel tricked rather than surprised.</li>
<li>Does the reward suit the play style the player has chosen?</li>
<li>Is the objective line on the HUD clear enough to follow after forgetting the dialogue?</li>
<li>Can existing locations and NPCs be reused?</li>
</ul>
<div class="case"><b>Case study: loyalty missions in Mass Effect 2 (BioWare, 2010)</b><p>Each companion in Mass Effect 2 has a loyalty mission tied to their personal story: a father, a sibling, a past to confront. The hook is a relationship with a character the player already knows; the reward is both a new skill and the companion's loyalty; and the outcome has a delayed consequence: in the game's final mission, companions who are not loyal are more likely to die. A structure that gives side quests the weight of main quests.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>A wall of dialogue when giving the quest.</b> The player accepts the job after 3 minutes of explanation. Keep the hook short; deliver details gradually during play.</li>
<li><b>Cheap twists.</b> “The quest giver was the villain all along”, repeated often, makes players suspicious of every NPC.</li>
<li><b>Rewards unrelated</b> to the character the player is building.</li>
<li><b>Every quest uses the same verbs.</b> Ten quests in a row of “go there – fight – come back”.</li>
<li><b>No role written down.</b> When content must be cut, nobody knows which quest matters.</li>
</ul>
<h3>Checklist</h3>
<ul><li>A role in the larger structure and a target memory.</li><li>An activity mix different from neighbouring quests.</li><li>An asset list and dialogue line count.</li><li>Rewards matched to the economy and play style.</li><li>The twist is set up with prior signs.</li></ul>`,
  { q: "The game economy expects players to earn 90 gold per 10 minutes. A 30-minute quest already rewards an item worth 150 gold. About how much extra gold should it give?",
    o: ["270 more gold, the full 30-minute rate", "150 more gold, to match the item's value", "None, because the item is already enough", "About 120 more gold to match the rate"],
    e: "30 minutes equals 90 × 3 = 270 gold. The item already covers 150, so 270 − 150 = 120 extra gold matches the economy." });

  // ───── QU2: Quest logic and sequence-breaking cases ─────
  D("qu2", `
<h3>Deep dive: write quests like a systems designer</h3>
<p>Quest bugs drive players away more than almost any other bug, because they block progress. Seniors write quest logic so that <b>programmers never have to guess</b> and <b>QA can check every cell</b>. They keep a few principles:</p>
<ul>
<li><b>Separate “facts about the world” from “quest state”.</b> “The player holds the key” is a world fact and can be true before the quest is accepted. The quest only reads that fact; it does not assume it.</li>
<li><b>Every step is safe to run again</b> (idempotent): entering a trigger zone twice does not reward twice, talking to an NPC again does not move the quest backwards.</li>
<li><b>Save the minimum.</b> The save file only needs the state code and a few variables; NPC and enemy positions are rebuilt from the state on load. Saving too much easily saves the bug as well.</li>
<li><b>A dependency graph</b> between quests: which quest locks, unlocks or cancels which. Two quests needing the same NPC is a classic source of bugs.</li>
<li><b>Debug tools</b>: a command to jump to any step, a command to print the state. Without them QA has to replay 40 minutes to check one step.</li>
</ul>
<h3>Worked example: state table for “The messenger's letter”</h3>
<table><tr><th>State</th><th>Transition condition</th><th>Action on transition</th><th>If loaded here</th></tr>
<tr><td>S0 Not accepted</td><td>Talk to the village chief</td><td>Enable marker to the guard post</td><td>—</td></tr>
<tr><td>S1 Find the messenger</td><td>Enter the guard post zone</td><td>Enable messenger NPC; if letter already held → jump to S3</td><td>NPC stands at the guard post</td></tr>
<tr><td>S2 Escort to the village</td><td>NPC reaches the village gate</td><td>Disable escort checkpoints</td><td>NPC appears at the nearest checkpoint</td></tr>
<tr><td>S3 Bring the letter to the chief</td><td>Hand over the letter</td><td>Reward; unlock the next quest</td><td>Letter is in the bag</td></tr>
<tr><td>S4 Completed</td><td>—</td><td>—</td><td>—</td></tr></table>
<p>If the messenger dies in S2, the letter drops from the body and the quest jumps straight to S3, with a different line from the chief. There is no “failed” state because this quest is on the main path.</p>
<p><b>Test matrix</b>: 4 active states (S0–S3) × 5 kinds of sequence break (save and reload, player death, leaving the area, killing the NPC, already holding the item) = 20 cells. Each cell lists the expected result for QA to check.</p>
<p><b>Reading post-launch data</b> (a funnel: how many players remain after each step):</p>
<table><tr><th>Step</th><th>Players</th><th>Lost vs previous step</th></tr>
<tr><td>Accept quest</td><td>10,000</td><td>—</td></tr>
<tr><td>Reach guard post</td><td>9,200</td><td>8%</td></tr>
<tr><td>Start escort</td><td>8,900</td><td>about 3%</td></tr>
<tr><td>Reach the village</td><td>5,300</td><td>about 40%</td></tr>
<tr><td>Complete</td><td>5,100</td><td>about 4%</td></tr></table>
<p>The escort loses 3,600 of 8,900 players, about 40%. That is no longer “players are busy” but a sign of a blocker or excessive difficulty. Next: filter bug reports and state logs at this step, then review the NPC's walking speed and the ambush difficulty.</p>
<div class="case"><b>Case study: how Morrowind and Skyrim handle important NPCs</b><p>Morrowind (Bethesda, 2002) lets you kill even NPCs essential to the main story; the game then shows a message that the thread of prophecy has been severed, and the player can reload a save or carry on in a broken world. Skyrim (2011) chose differently: many important NPCs are marked “essential” and, when their health runs out, they kneel and get back up instead of dying. Two trade-offs: absolute freedom and honesty with the player, or protecting the story at the cost of a less believable world. What both do: never leave the player stuck without knowing why.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>Quests assuming the world.</b> “At this point the player certainly hasn't entered the cave” — until someone enters the cave early.</li>
<li><b>Rewards in a re-triggerable zone</b>, creating a reward duplication bug.</li>
<li><b>Two quests controlling the same NPC</b> without a priority rule.</li>
<li><b>No debug commands</b>, so QA skips checking deep steps.</li>
<li><b>Looking only at final completion rate</b>, not the per-step funnel, so nobody knows where players get stuck.</li>
</ul>
<h3>Checklist</h3>
<ul><li>The state table has an “if loaded here” column.</li><li>The quest reads world facts when accepted.</li><li>Every step is safe to run again.</li><li>A test matrix of states × sequence breaks.</li><li>Step-jump commands and funnel logging points.</li></ul>`,
  { q: "Quest funnel: accepted 10,000 → reached guard post 9,200 → started escort 8,900 → reached village 5,300 → completed 5,100. Which step loses the most players?",
    o: ["Accept → guard post, losing about 8%", "Escort → village, losing about 40%", "Village → complete, losing about 4% of players", "Escort → village, losing about 36%"],
    e: "8,900 − 5,300 = 3,600; 3,600 / 8,900 ≈ 40%. Compare with the players left at the previous step (8,900), not the original 10,000 (which would give 36%)." });

  // ───── QU3: Open-world quests and multiple solutions ─────
  D("qu3", `
<h3>Deep dive: multiple solutions only matter if players can see them</h3>
<p>Juniors put four entrances on the mansion and call it done. Seniors know that a solution players never discover might as well not exist, and that an overpowered solution swallows all the others. So they work with three tools: <b>a solution matrix</b>, <b>guiding clues</b>, and <b>playtest data</b>.</p>
<ol>
<li><b>Start from the game's existing systems.</b> Does the game have fire, disguises, stealth, bribery? Solutions should use what players already know, not invent single-use mechanics.</li>
<li><b>Build a matrix</b>: for each solution, what skill it needs, what risk it carries, how long it takes, what consequence it leaves.</li>
<li><b>Several clues per solution.</b> In tabletop role-playing, Justin Alexander calls this the “three clue rule”: every important conclusion should have at least three clues leading to it, because players will miss some. In a game: two guards chatting, a letter, a visible detail in the level.</li>
<li><b>Keep a fallback</b>: if every clever approach fails, a direct assault still works, so the player is never stuck.</li>
<li><b>A reaction budget.</b> Each solution needs its own reaction from the quest giver, the guards, the rumours. 4 solutions × 3 reactions = 12 pieces of content. If the budget is short, reduce the number of solutions rather than cutting reactions, because a solution without reactions makes the choice meaningless.</li>
<li><b>Sit with the level designer from the start.</b> Rooftops, pipes and shift changes are level layout; the quest writer cannot decide them alone.</li>
</ol>
<h3>Worked example: “Documents in the mansion”</h3>
<table><tr><th>Solution</th><th>Needs</th><th>Time</th><th>Clues</th><th>Consequence</th></tr>
<tr><td>Storm the main gate</td><td>Strong enough gear</td><td>8 minutes</td><td>Obvious</td><td>Extra guards in the city for 1 day</td></tr>
<tr><td>Sneak over the east roof</td><td>Wall climbing</td><td>12 minutes</td><td>Ladder visible from the market; a guard complains about the 22:00 shift change</td><td>Nobody knows</td></tr>
<tr><td>Disguise as the wine delivery</td><td>Buy the outfit</td><td>10 minutes</td><td>The innkeeper grumbles about a wine order</td><td>The innkeeper gets interrogated</td></tr>
<tr><td>Release rats in the kitchen</td><td>Rat cage from the storehouse</td><td>9 minutes</td><td>The steward is afraid of rats (a letter)</td><td>The steward is fired</td></tr></table>
<p>A playtest round of 20 people: 11 stormed (55%), 6 sneaked (30%), 2 disguised (10%), 1 used the rats (5%). In follow-up interviews, of the 17 who did not use the disguise or the rats, 14 said they did not know those options existed. The problem is not that these two options are unattractive but that <b>players cannot see them</b>. Each of the two had only one clue; the senior adds two more clues to each (a guard bark, a visible detail at the kitchen door) and runs another round, instead of weakening the assault or removing the two rarely used options.</p>
<div class="case"><b>Case study: Hitman (IO Interactive, 2016) and Dishonored</b><p>Each Hitman level is a large area with many ways to eliminate the target. To keep new players from being overwhelmed, the game has “Opportunities” (later called Mission Stories): overhearing a conversation can switch on step-by-step guidance towards a staged solution. Experienced players can turn the guidance off and find their own way. It directly tackles the “can't see the solution” problem while letting skilled players keep the feeling of discovery. Dishonored (Arkane, 2012) has the mission “Lady Boyle's Last Party”, where the player must work out which of three identically costumed sisters is the target, and can also resolve it without killing.</p></div>
<h3>Mistakes even mid-level designers make</h3>
<ul>
<li><b>One dominant solution.</b> If storming in is both the fastest and the safest, the other options are decoration.</li>
<li><b>A solution that hangs on a single clue.</b> Miss one letter and the whole solution is gone.</li>
<li><b>Same reward, same reaction.</b> Players feel their choice was not acknowledged.</li>
<li><b>Single-use mechanics</b> for one solution, which players cannot predict and which cost the team extra work.</li>
<li><b>Counting solutions in the document</b>, not in the playtest data.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Each solution uses systems players already know.</li><li>Each solution has at least 2–3 clues in different forms.</li><li>A fallback so the player is never stuck.</li><li>A reaction budget covering every solution.</li><li>Playtest data: no solution dominates too much, and ask why when one is rarely used.</li></ul>`,
  { q: "Playtest of 20: 11 stormed, 6 sneaked, 2 disguised, 1 used the rats. Of the 17 who used neither of the last two, 14 said they did not know they existed. What should come first?",
    o: ["Weaken the assault to push players to change", "Remove the two options since almost nobody picks them", "Add clues for those two, then test again", "Raise rewards for the two rarely used options"],
    e: "Most players did not know those two options existed, so the problem is clues, not appeal. Add clues and test again to learn whether the options are really weak." });

})(GD_EN.trackDeep);
