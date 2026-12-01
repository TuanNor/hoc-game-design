// English content: hint + sample answer for each practice field (part 1: core lessons 13–22 and track lessons).
window.GD_EN = window.GD_EN || {};
GD_EN.fieldHelp = GD_EN.fieldHelp || {};

Object.assign(GD_EN.fieldHelp, {
  l13: [
    ["Where does money come from, and how much per hour? Where does it go, and how much per hour?", "Sources: selling crops 120 coins/hour, daily quests 50 coins/day.\nSinks: seeds 40 coins/hour, barn upgrades 200 coins (+25% each time)."],
    ["Open the simulator: on which day does the “Nothing left to buy” column change colour for each player type?", "Light: no inflation within 30 days.\nAverage: day 21.\nHeavy: day 12."],
    ["What would players want to spend on even though it isn't required? Is it limited?", "Expensive home decorations with no quantity limit. Heavy players like showing off their homes, so they spend surplus money willingly."]
  ],
  l14: [
    ["List 4 rarities and their rates; do they add up to 100%?", "Common 70% · Rare 25% · Epic 4.5% · Legendary 0.5% (total 100%)."],
    ["Enter the rarest item's rate in the tool with pity = 0. How many tries on average? How many do the unluckiest 10% need?", "Legendary 0.5%: 200 tries on average; the unluckiest 10% still don't have it after ~460 tries."],
    ["At which try do you set pity? What's the new average?", "Pity at try 100: ~79 tries on average, nobody has to go past 100."],
    ["Why is that number neither too short (item loses value) nor too long (discouraging)?", "100 tries ≈ 2 weeks of steady play: rare enough that the item stays special, but unlucky players still have a clear end point."]
  ],
  l15: [
    ["Which engine do you use, and how is the character built?", "Godot 4, CharacterBody2D, the character is a square."],
    ["After adding acceleration, how does the character feel compared with before? Include numbers.", "Reaches top speed in 0.1 seconds: less jerky, feels like running rather than sliding."],
    ["Are there still moments where you press jump and nothing happens?", "Coyote 6 frames: no more “I pressed it but didn't jump” when leaving a ledge."],
    ["Is a jump pressed just before landing still swallowed?", "Buffer 8 frames: chained jumps feel smooth, no need to hit the exact landing frame."],
    ["Which effect did you add, and how did the sense of weight change?", "0.15-second screen shake on landing from a height + dust: falls feel heavy."],
    ["Compare the first and last versions: which layer changed the feel most?", "Coyote time: the least visible, but it clearly makes the game feel less “unfair”."]
  ],
  l16: [
    ["What happened in the room? (players will never read this sentence)", "A family had to leave home in a hurry during the night because something broke in."],
    ["Each object answers: what happened, who, why? Where is it placed?", "Dinner table set for 3, food untouched (middle of the room)\nA chair toppled backwards\nA half-packed suitcase, children's clothes spilling out\nA calendar with one day circled in red\nA broken window, glass fallen inside\nA teddy bear right by the exit"],
    ["Give the list to someone and note what they guess. Is it roughly right?", "They guessed: “someone broke in, the family ran, the child dropped the teddy”. Roughly right; nobody noticed the calendar."]
  ],
  l17: [
    ["What do you want to learn about players? Each question should be answerable by observation or data.", "1. Do players understand how to heal?\n2. Do they find the way to the village?\n3. Do they want to keep playing after 20 minutes?"],
    ["Which events would answer those 3 questions?", "Deaths (location, cause) · time to reach the village · times the map is opened · first potion use · the moment they quit"],
    ["Open questions, not leading ones (don't ask “was it fun?”).", "When did you feel most confused?\nDescribe the game to a friend in one sentence.\nWhat would you do if you kept playing?"],
    ["Which number counts as success for each question?", "≥ 80% use a potion before their 2nd death · ≥ 70% reach the village within 10 minutes · ≥ 60% say they want to continue."]
  ],
  l18: [
    ["List features and score value (to the experience) and cost (effort) from 1–5.", "Basic combat · 5 · 3\nCrafting · 3 · 4\nOnline co-op · 4 · 5\n3 bosses · 5 · 3\n…"],
    ["Which features are enough for a complete core loop in 3 months?", "Basic combat, 3 bosses, 5 levels, simple weapon upgrades, a main menu."],
    ["What do you cut, and why (low value, high cost, doesn't serve a pillar)?", "Crafting: value 3, cost 4.\nOnline co-op: cost 5, save it for a later update."]
  ],
  l19: [
    ["One short sentence; what it means and doesn't mean; one feature that fits and one tempting feature that violates it.", "The storm is the main opponent.\nMeans: weather changes the route. Doesn't mean: no enemies at all.\nFits: a storm blocks the bridge. Violates: a giant humanoid boss."],
    ["The second pillar, with the same 4 points.", "Every trip lasts 20 minutes.\nFits: short journeys with a return point. Violates: a 2-hour dungeon."],
    ["The third pillar. Does it rule any idea out?", "Preparation matters more than reflexes.\nFits: choosing gear before a trip. Violates: complex combat combos."]
  ],
  l20: [
    ["What's the season about, and how long does it last?", "“Lantern Festival”, 8 weeks."],
    ["How many levels? What does the free track get, and the paid track?", "50 levels. Free: a gift every 5 levels. Paid: outfits and effects (no selling power)."],
    ["3 events with different rules, in which weeks?", "Week 2: lantern release (co-op) · Week 5: boat race (competitive) · Week 7: lantern puzzles (solo)."],
    ["Check against the lesson's dark pattern list: does anything violate it?", "No selling power ✓ · prices shown in real money ✓ · no fake countdowns ✓ · not targeting children ✓."]
  ],
  l21: [
    ["How is the hidden matchmaking score calculated?", "An Elo-style score, used only for matchmaking, invisible to players."],
    ["What ranks are there, and how many points for a win/loss?", "Bronze → Silver → Gold → Diamond, 100 points per tier. Win +20, loss −15."],
    ["What penalty does a leaver get? What about the remaining teammates?", "The leaver gets −30 and a 10-minute lockout; the remaining teammates lose only −5."],
    ["What end-of-season reward doesn't affect power?", "A profile frame based on the highest rank reached that season."]
  ],
  l22: [
    ["What's the specific problem? Is there data?", "40% of players quit at level 3."],
    ["What did you do to find the cause?", "Looked at heatmaps, observed 5 playtesters."],
    ["What did you decide to change, and why?", "Moved the door and added guiding light, because players couldn't see the door."],
    ["What numbers did the change bring?", "Level 3 completion rose from 60% to 85%."],
    ["What would you do differently next time?", "“Hard” often means “not understood”: check visibility before lowering difficulty."]
  ],

  sy1: [
    ["What states does the shop have? For each arrow: what condition, what happens?", "Fully stocked → Partly bought: when an item is bought\nPartly bought → Sold out: when the last item is bought\nSold out → Restocking: immediately, timer starts\nRestocking → Fully stocked: after restock_seconds"],
    ["One item per row, plain IDs, units in the column names.", "potion_small · Small potion · 10 · 600 seconds · 50\narrow_bundle · Arrow bundle · 20 · 300 seconds · 30\n…"],
    ["What happens when offline, when two players buy the last item at once…?", "Offline: time counts by server time.\nTwo players buy the last item at once: the server decides; the second gets a sold-out message."]
  ],
  sy2: [
    ["Which formula do you choose, and why?", "XP needed = 35 × level^1.5: slows down moderately without becoming a “wall” at high levels."],
    ["How much XP/hour do players earn early, mid and late game? How many hours in total?", "Early 1,500 · mid 2,500 · late 4,000 XP/hour. Total ≈ 66,000 XP ≈ 21 hours."],
    ["What's new every few levels? Is there any gap longer than 3 levels?", "Level 2: second skill · Level 5: the forest · Level 8: crafting · Level 10: mounts · … · Level 30: the final dungeon"]
  ],
  sy3: [
    ["Rows are materials, columns are elements; each cell is a rule.", "Grass × Fire: spreads · Wood × Water: no change · Metal × Electricity: conducts · Water × Ice: freezes into a path · …"],
    ["Which situations would players invent from the rules, without them being scripted?", "Set the grass on fire so it spreads downwind to the enemy camp.\nPour water, then fire an electric arrow to stun a whole group.\nFreeze a lake to walk across it."],
    ["Which way of “breaking the game” makes it boring? Which root rule do you fix?", "Constantly burning the grass around yourself so enemies can't approach → burnt grass takes 10 minutes to grow back."]
  ],
  cb1: [
    ["What kind of character, and how do you want players to fight?", "A melee swordsman, probing then punishing opponents when they leave an opening."],
    ["Each attack: startup/active/recovery (frames), damage, role.", "Quick slash 6/3/12 · 10 · probing\nHeavy slash 18/5/28 · 35 · punishing\nLong thrust 12/4/20 · 18 · keeping distance\nSpin slash 14/10/30 · 25 · escaping"],
    ["Which attack chains into which, in which frames?", "Quick slash → Heavy slash: cancel the quick slash's recovery in frames 8–12."]
  ],
  cb2: [
    ["Which skills has this chapter taught the player?", "Dodge rolling, parrying, hitting from behind."],
    ["What question does each enemy “ask” the player? No duplicates.", "Shield soldier: can you get behind me?\nArcher: can you close in or find cover?\nSuicide bomber: can you keep your distance?"],
    ["At which health thresholds are the boss's 3 phases, and how is each dangerous attack telegraphed?", "Phase 1: horizontal slash (arm raised 0.8 seconds), shield bash\nPhase 2 (60%): adds a lunge, back exposed 1.5 seconds\nPhase 3 (25%): double slash + lunge, the bridge collapses"]
  ],
  cb3: [
    ["Choose K in armour/(armour + K). What happens if K is large or small?", "K = 100: 100 armour reduces damage by 50%. A larger K makes armour less effective."],
    ["Each cell: the weapon's TTK against that armour (using expected damage).", "Sword vs light armour 5.2 s · vs heavy 8.3 s\nHammer vs light 7.9 s · vs heavy 10.6 s\n…"],
    ["What do you change so each weapon is best in at least one situation? Explain with numbers.", "Hammer gets 30% armour penetration: 7.4 s vs heavy armour, now the best against heavy armour."]
  ],
  ec1: [
    ["Split players into at least 3 groups by playtime and behaviour.", "Light: 0.5 hours/day · Average: 2 hours/day · Heavy: 5 hours/day, grinding quests."],
    ["Each source/sink: amount per hour or per action.", "Sources: gold drops 300/hour, daily quests 500/day…\nSinks: repairs 80/hour, upgrades 1,000 each…"],
    ["Change each parameter ±20%: how does the inflation day move? Which assumption is most sensitive?", "Gold drops +20%: inflation moves from day 24 to day 17 → the most sensitive, watch it first."]
  ],
  ec2: [
    ["How much does an average player earn per hour? What's the assumption based on?", "1,000 gold/hour, from quests + drops in the mid-game area."],
    ["Each item: price · how many hours of play · why it's worth it.", "Health potion · 50 · 3 minutes · used often\nSteel sword · 3,000 · 3 hours · a clear upgrade\nRare cloak · 12,000 · 12 hours · a week-long goal"],
    ["What's the fixed part, what's the variable part, is there a guarantee?", "Fixed 200 gold/day + a 10% chance of a gem, guaranteed within 7 days."]
  ],
  ec3: [
    ["Which 6 metrics show whether the economy is healthy? What are the alert thresholds?", "Sink/source < 0.6 for 7 days · median wealth up > 30%/week · ore price down > 40% in 3 days · top 1% holds > 30% of all money · …"],
    ["What do you do when each threshold is crossed?", "Low sink/source → open a limited decoration event.\nOre price crash → check for bots in the mining area."],
    ["Write the announcement as if for real: what changes, why, when.", "From Monday, repair fees rise 10% to keep gold valuable. We're also opening a new decoration shop. Thanks to everyone who reported unusual market prices."]
  ],
  mo1: [
    ["Calculate monthly revenue and ARPDAU, with units.", "50,000 × 3% = 1,500 payers; × $8 = $12,000/month.\nARPDAU = $12,000 / (50,000 × 30) ≈ $0.008."],
    ["Which metric is weakest, and which part of the design does it point to?", "D30 is only 8%: the meta loop and reasons to return after the first week are weak."],
    ["Each proposal with the metric you'll track.", "1. Weekly events with collectible rewards → track D30.\n2. A long-term goal (a base) → track average active days."]
  ],
  mo2: [
    ["What game, who are the players, how long do they play per day?", "A mobile farming game, players aged 25–40, 2–3 short sessions a day."],
    ["Each week: event · heavy/light · reused content.", "Week 1: lantern collection · light · old map\nWeek 2: limited boss · heavy · old boss + new rules\nWeek 3: rest (login gifts) · very light\n…"],
    ["Which metric measures each event?", "Event participation ≥ 40% of DAU; D7 of new players in event weeks."]
  ],
  mo3: [
    ["Real price · amount of currency for 5 bundles. Do item prices divide evenly?", "$1 · 100 · $5 · 550 · $10 · 1,200 · $20 · 2,500 · $50 · 6,500"],
    ["Starter pack: price, contents, how many purchases? What are the 3 featured items?", "Starter pack $1: 300 gems + an outfit, once only.\nFeatured: seasonal outfit, slash effect, profile frame."],
    ["Is the real price shown? Any forced leftovers? Which regulations to ask legal about?", "Real price next to gems ✓ · item prices are multiples of 100 ✓ · ask: odds disclosure rules in the launch markets."]
  ],
  lv1: [
    ["The parameters: character height, jump height/distance, speed, doors, corridors, cover.", "Height 1.8 m · jump height 1.2 m · jump distance 4 m · run 6 m/second · door 1.5 × 2.5 m · corridor ≥ 3 m · low cover 1 m / high 2 m"],
    ["Where are the critical path, side path and secret, and which colours do they use?", "Critical path (green) diagonally across the yard, 70 m · side path over the roofs (yellow) · secret behind the water tower, a 3.5 m gap."],
    ["At run speed, how long does each path take?", "Critical path 70 m ≈ 12 seconds · rooftop path ≈ 20 seconds."]
  ],
  lv2: [
    ["How does the player loop round from the start?", "Gate → tunnels (narrow, dark) → bell tower → down the stairs → back to the gate."],
    ["Where are the compression (narrow, dark) and release (opening up) stretches? What does the player see?", "Out of the tunnels and up the bell tower: a view of the whole valley and the target castle."],
    ["When is the locked door seen, where is the key, how much does the shortcut save?", "The iron door is visible right at the gate; the key is in the tower; opening it from inside makes a shortcut back to the gate."]
  ],
  lv3: [
    ["A 3-lane map: which weapon style suits each lane?", "Left lane narrow with corners (close combat) · middle open with long sight lines (sniping) · right lane with lots of height."],
    ["Where are the choke points, and which flanking routes get past them?", "The middle bridge is a choke point; flanking routes go under the bridge and through the building on the right."],
    ["How long from spawn to each zone for each team? Is the difference ≤ 2 seconds?", "Left A 9 / B 10 · Middle 12 / 12 · Right A 10 / B 9 seconds."]
  ],
  en1: [
    ["Each enemy: role · budget points · behaviour.", "Grunt · 1 · rushes in numbers · Ranged · 2 · shoots from afar · Tank · 3 · blocks the way · Support · 3 · heals allies · Harasser · 2 · ambushes · Elite · 6"],
    ["4 encounters with the same budget of 10; what does each force players to do?", "Tank + 2 ranged + 3 grunts → flank\nSupport + 7 grunts → find and prioritise\n…"],
    ["Which encounters force the same behaviour? How do you change them?", "Encounters 1 and 4 both force flanking → change encounter 4 to 2 harassers + 2 tanks to force keeping distance."]
  ],
  en2: [
    ["How far does the guard see, how wide is its view, what's its hearing radius?", "Sees 15 m, 90° view, hears running within 8 m, walking within 3 m."],
    ["Write the tree in priority order: survival first, then detection, then investigation, then patrol.", "Selector\n├ Sequence: [Health < 25%] → [Run to an ally]\n├ Sequence: [Sees player] → [Alarm] → [Request token] → [Attack]\n├ Sequence: [Hears noise] → [Go there] → [Search 5 seconds]\n└ [Patrol]"],
    ["2 fairness rules + run the tree yourself through 3 situations.", "Rules: at most 2 guards attack at once; always shout before attacking.\nSituation: the player throws a stone → the guard goes to the noise → searches 5 seconds → returns to patrol."]
  ],
  en3: [
    ["Every 30 seconds: what's the intensity (active budget)?", "0:00–0:30: 4 · 0:30–1:30: 8 · 1:30–2:30: 14 (climax) · 2:30–3:00: 2 (release)"],
    ["Each wave: who, where they spawn (with a signal), when it starts?", "Wave 2: tank + ranged from the tower, when wave 1 has ≤ 2 left, signalled by a bell."],
    ["What does the AI director read, and what does it do?", "Player health < 30% → delay the next wave by 10 seconds and drop 1 potion."]
  ],
  ux1: [
    ["List each screen the player goes through and count the taps.", "Main screen → Menu → Blacksmith → Choose weapon → Upgrade → Confirm = 6 taps."],
    ["What's on each screen, what's the priority (a text description is fine)?", "Weapon details: big image left, stats right, “Upgrade” button at the bottom, required materials right under the button."],
    ["What shows when materials are missing, the inventory is full, or it's loading? How many taps in the new flow?", "Missing materials: greyed-out button + the missing items and where to get them. New flow: Inventory → Weapon → Upgrade = 3 taps."]
  ],
  ux2: [
    ["Each piece of information: how often it's needed · UI kind · position.", "Health · constant · non-diegetic + meta when low · bottom left\nAmmo · constant · diegetic on the gun\nObjective · occasional · spatial"],
    ["Which 2+ channels signal each important event?", "Getting hit: red flash + direction indicator + impact sound + controller rumble."]
  ],
  ux3: [
    ["Each task: how many completed it, average time, problems hit.", "Equip helmet 5/5 · 12 seconds\nSell 3 items 3/5 · 48 seconds · couldn't find multi-select\nRemap jump 2/5 · 70 seconds · settings 4 levels deep"],
    ["Which heuristic does each problem violate?", "Couldn't find multi-select → “recognition rather than recall”.\nSelling a rare item without confirmation → “error prevention”."],
    ["Options for visuals, audio and controls.", "Adjustable subtitles with a background · key remapping, hold ↔ toggle · colour-blind modes · reduced screen shake."]
  ],
  na1: [
    ["Who, wants what, what stands in the way, how does it end?", "A young apprentice loses her mentor to invaders. She crosses three lands to rescue him. In the end she must choose between saving her mentor and saving her village."],
    ["Each beat: what changes in the story · the gameplay with it · the emotion · cutscene or not.", "1: The village is attacked · teach movement · panic · yes\n2: Meeting the mentor · teach combat · hope · no\n3: The mentor is captured · first boss · anger · yes\n…"]
  ],
  na2: [
    ["2–3 speech traits for each character.", "Blacksmith: clipped sentences, grumbles, fond of the player.\nApprentice: answers questions with questions, uses youthful words."],
    ["ID · speaker · line; each line under 2 lines on screen.", "smith_greet_01 · Blacksmith · Broken again? Hand it over.\napp_reply_01 · Apprentice · This time it wasn't my fault, okay?\n…"],
    ["3 events × 4 variants, with IDs.", "guard_spot_01–04: Who's there! / Intruder! / Stop right there! / Alarm!"]
  ],
  na3: [
    ["Where do the 3 big choices branch, and at which bottlenecks do they converge?", "Choice 1 (save villagers / chase the enemy) → bottleneck 1: arriving in the city\nChoices 2, 3 → bottleneck 2: the final battle"],
    ["Which variables remember choices, and where are they used again?", "saved_villagers: the old woman gives you a map at bottleneck 1\nreputation: shop prices in the city"],
    ["Which choice comes back later, and where?", "Saving the villagers in chapter 1 → the villagers show up to help in the final battle."],
    ["Paste a link if you made it in Twine/Ink.", "https://… (or leave it empty if written as prose)"]
  ],
  qu1: [
    ["What's the boring original quest?", "Collect 10 herbs."],
    ["Why do players care (tied to whom)? What's the measurable objective?", "Hook: the healer's daughter has a high fever. Objective: pick 5 silverleaf sprigs by the stream."],
    ["What surprise happens, and what do players choose between?", "Hunters have fenced off the stream; they need the leaves too. Choose: take them all, share, or find another source in the cave."],
    ["What's the reward (material and emotional), and how does the world change?", "Potions + a healer discount. The hunters become allies or enemies in a later chapter."]
  ],
  qu2: [
    ["Each step: state · transition condition · action on transition.", "Accepted → Find the key: when talking to the guard · enable the warehouse marker\nFind the key → Open the door: when the key is picked up · change the marker\n…"],
    ["How can players break the sequence? How is each handled?", "Has the key before accepting → skip the find-the-key step.\nKills the messenger → the letter drops from the body.\nReloads midway → the NPC appears at the nearest checkpoint."],
    ["Which events do you log so QA can find soft-locks?", "Every quest state change (old step → new step, time, player position)."]
  ],
  qu3: [
    ["What must players achieve (not which path), and where?", "Get the documents from the second-floor study of a mansion with 8 guards."],
    ["4 approaches along 4 axes: combat, stealth, social, systemic.", "Combat: storm the main gate\nStealth: the east rooftop at the 22:00 shift change\nSocial: disguise as the wine delivery man\nSystemic: release rats in the kitchen so the butler leaves the room"],
    ["How does the world react differently to each approach?", "Combat → guards reinforced for 1 day · Stealth → the quest giver praises “nobody got hurt” · …"]
  ],
  ct1: [
    ["3 variation axes; how does each change the way you play?", "Shape (single / area / line): changes aiming.\nEffect (damage / control / healing): changes role.\nDuration (instant / lasting): changes rhythm."],
    ["What name structure lets players guess the function?", "[Effect] + [Shape]: “Frost Field” = control + area."],
    ["12 pieces of content made from the template.", "Frost Field · Fire Bolt · Wind Line · Healing Circle · …"],
    ["Which cells are empty, which are overcrowded?", "The “healing – line” cell is empty; “damage – single target” has 4 skills, duplicated."]
  ],
  ct2: [
    ["What theme? Which 3 play styles (archetypes)?", "“Deep Sea”: Sacrifice, Tide, Swarm."],
    ["How many cards at each cost? How many commons/rares?", "Cost 1: 8 · 2: 9 · 3: 7 · 4: 4 · 5+: 2. Commons 18 · rares 9 · legendaries 3."],
    ["Each card: name · cost · effect · archetype.", "Bait Fish · 1 · when sacrificed, draw 1 card · Sacrifice\nGreat Wave · 3 · +1 power each turn · Tide\n…"],
    ["Which card links 2 archetypes, which is a build-around goal? Is any too strong?", "Glue: Alpha Shark (Swarm + Sacrifice). Key: Tide King. Check: no card is always picked."]
  ],
  ct3: [
    ["The steps from idea to game, and who owns each?", "Proposal (designer) → Design (designer) → Data entry (content) → Automated checks (tool) → Playtest (QA) → Review (lead) → Hand-off to art/localisation"],
    ["Which rules can a machine check?", "Unique IDs · damage within the range for its rarity · sell price < buy price · icon exists · has translations · description ≤ 120 characters"],
    ["Voice, naming, stat limits, with reference examples.", "Voice: short, a little funny. Names: [material] + [type]. Reference: “Bronze Sword – Cheap, sturdy, unimpressive.”"]
  ],
  td1: [
    ["Write each script as: When … if … then …", "When the player enters the door zone, if they have the red key, then open the door and play a creak.\nWhen standing on the switch for 2 seconds, then lower the bridge."],
    ["Which variables do designers need to tune in the editor (no magic numbers)?", "requiredKey = key_red · upTime = 1.0 · downTime = 2.0 · holdTime = 2.0"],
    ["Paste the code/Blueprint or describe it; what bugs did you hit, and how did you fix them?", "Bug: the door opened twice when 2 characters entered at once → added an isOpen check first."]
  ],
  td2: [
    ["What single question must the prototype answer?", "Does dragging and releasing to throw bombs along a trajectory feel satisfying?"],
    ["What do you keep to answer it, and what do you cut?", "Keep: trajectory, explosions, destructible objects. Cut: menus, music, progression, AI."],
    ["Split the 48 hours into milestones.", "0–4: controls · 4–20: throwing + explosions working · 20–36: tune feel · 36–48: playtests"],
    ["How did 3 people play? Conclusion: continue, change or drop?", "All 3 played > 10 minutes, long shots were hard to aim → add a trajectory preview. Conclusion: continue."]
  ],
  td3: [
    ["What task do you repeat, and how long does it take each time?", "Copying the enemy table from Google Sheets into Unity: 15 minutes each time, 3 times/week."],
    ["The tool's inputs, outputs and interface.", "Input: a sheet link (ID, health, damage, prefab). Output: one ScriptableObject per enemy. Interface: a “Sync” button + log."],
    ["What does the tool do when the data is wrong (without losing data)?", "Duplicate ID → red warning, no overwrite. Missing prefab → skip that row."],
    ["(Old time − new time) × number of uses.", "15 minutes × 3 times/week × 40 weeks = 30 hours."]
  ],
  ld1: [
    ["One-line description · emotions · pillars · audience · what the game is NOT.", "A tea house on a turtle's back travelling between worlds · relaxed, curious · 3 pillars · 15–35-year-olds who like gentle games · not a combat game, no losing."],
    ["How often do you review, who joins, what gets recorded?", "Every 2 weeks, the whole team plays the build for 30 minutes. Record 3 good things, 3 things to fix, and owners."],
    ["Context · options · decision · reasoning · how to reverse.", "Online co-op costs 40% of the time → choose local co-op (keeps the pillar, 70% cheaper) → add online later if revenue hits target."]
  ],
  ld2: [
    ["Each person: experience level and how you delegate.", "Junior: concrete tasks with examples\nMid: problems, they propose solutions\nSenior: goals, they define the problem"],
    ["What does each person want to learn, what's blocking them?", "Junior: writing edge cases · Mid: presenting to leads · Senior: mentoring others"],
    ["Specific feedback (cite an example), looking ahead.", "“Last week's crafting spec had very thorough edge cases. The purpose section was still vague. Next time, try writing the purpose before the rules.”"]
  ],
  ld3: [
    ["Each option: what it involves, what it costs, what the risk is.", "Full: ranked PvP, 6 weeks late.\nReduced: unranked 1v1 PvP, on time, 2 side levels cut.\nPost-launch: PvP in the month-2 update."],
    ["Which option do you pick, and why (tied to the vision)?", "Post-launch: protects the quality of the first release, and PvP becomes the season 1 launch event."],
    ["Which milestones change?", "Beta unchanged · launch on time · month 2: PvP beta · month 3: ranked PvP."],
    ["5 lines, no design jargon.", "The game launches on time. In month two, a mode to play against others arrives with a launch event. Early players get a special outfit."]
  ]
});
