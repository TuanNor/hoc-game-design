// English content: hint + sample answer for each practice field (part 2: workshop, genres, skills, career).
window.GD_EN = window.GD_EN || {};
GD_EN.fieldHelp = GD_EN.fieldHelp || {};

(function () {
  const SPEC_HINTS = [
    "What does the player do (verb), what changes (with a number), and why?",
    "What should the player feel, or what decision should they face?",
    "One rule per line, numbered, as “When/If … → …”. With concrete numbers.",
    "What states does the mechanic have? When does it move from one to another?",
    "Each line: parameter_name · value · unit · notes. At least 4–6 lines.",
    "What does the player see, hear and feel (rumble) at each key moment?",
    "Which unusual situations could break the rules? How is each handled?",
    "Which other mechanics does this one affect, or get affected by?"
  ];
  const spec = (samples) => SPEC_HINTS.map((h, i) => [h, samples[i]]);

  Object.assign(GD_EN.fieldHelp, {
    w1: [
      ["Write 5 statements: When the player [verb], [result with a number], so that [purpose].", "Jumping: When the player holds jump, the character jumps up to 50% higher, so that they control the height precisely.\nReloading: When the player presses R, the magazine refills after 1.8 seconds and they can't shoot meanwhile, so that every reload is a risk.\nFishing: …"],
      ["The other 5 statements, same formula.", "Stealth: When standing still in tall grass, enemies can't detect the player unless closer than 2 m, so that they have a temporary safe spot.\nVoting: When more than half the players choose the same person, that person is eliminated at the end of the round, so that players must persuade each other."],
      ["Which was hardest, and which part was missing (verb, number, purpose)?", "Taming animals: hard to put a number on “bond”. I changed it to “feed it 5 times within 2 days”."]
    ],
    w2: spec([
      "When the player presses Jump while on the ground, the character springs up; the longer the button is held, the higher the jump (up to 3 tiles), so that they control the arc precisely.",
      "A crisp, precise jump; players feel their deaths are their own fault, not the controls'.",
      "1. On the ground or in coyote time and Jump is pressed → launch with jump_velocity.\n2. Button released while rising → upward velocity × jump_cut.\n3. Falling → gravity × fall_gravity_mult.\n4. Jump pressed in the air and landing within buffer_time → jump automatically on landing.",
      "Grounded → Rising (Jump pressed) → Falling (upward velocity = 0) → Grounded (on landing)",
      "jump_height_max · 3 · tiles\ntime_to_apex · 0.35 · seconds\njump_cut · 0.5 · multiplier\nfall_gravity_mult · 1.6 · multiplier\ncoyote_time · 0.1 · seconds\nbuffer_time · 0.12 · seconds",
      "Launch: a short “hup” sound, squash for 2 frames. Landing: dust, a thud, stretch for 3 frames; from a height, 0.1-second controller rumble.",
      "Hits the ceiling while rising → upward velocity = 0, start falling.\nHit in the air → lose control for 0.2 seconds.\nOn a moving platform → add the platform's velocity at launch.",
      "Stamina: jumping costs no stamina. Dash: one air dash allowed after jumping."
    ]),
    w3: spec([
      "When the player presses Parry just as an enemy attack lands (within 8 frames), they take no damage and the enemy is staggered for 40 frames, so that players choose between a risky parry and a safe dodge.",
      "A perfect parry must feel great; a missed parry must clearly cost something.",
      "1. Press Parry → Parry state for 30 frames.\n2. Attack lands in frames 1–8 → Perfect parry: no damage, enemy staggered 40 frames, +15 stamina.\n3. Attack lands in frames 9–30 → Normal block: 70% damage reduction, −20 stamina.\n4. No attack → back to normal, 20-frame cooldown.",
      "Normal → Parry (frames 1–30) → Cooldown (20 frames) → Normal",
      "parry_window · 8 · frames\nblock_window · 22 · frames\nstagger_time · 40 · frames\nparry_cooldown · 20 · frames\nblock_reduction · 70 · %",
      "Perfect parry: white sparks, a high metallic sound, 6-frame hit-stop, strong rumble 0.1 seconds. Normal block: small yellow sparks, a low sound.",
      "Red-outlined attacks → can't be parried.\nTwo attacks on the same frame → the first is parried, the second counts as a normal block.\nProjectiles → normal block only.",
      "Stamina: normal blocks cost stamina; with no stamina you can't parry."
    ]),
    w4: spec([
      "When the player dodges, sprints or attacks, stamina drops according to the table; at zero they're slowed, so that every action is a choice with a cost.",
      "An “attack – rest” rhythm; players have to plan ahead, not spam.",
      "1. Each action costs stamina per the table.\n2. No spending for 0.8 seconds → regenerate 35/second.\n3. Stamina reaches 0 → Exhausted.\n4. Exhausted → −40% speed, no dodging/heavy attacks until back to 30.",
      "Normal → Exhausted (at 0) → Normal (when back to 30)",
      "stamina_max · 100 · points\nregen_rate · 35 · points/second\nregen_delay · 0.8 · seconds\ndodge_cost · 25 · points\nsprint_cost · 12 · points/second\nexhaust_recover · 30 · points",
      "The stamina bar flashes red below 25. Exhausted: heavy breathing (sound + animation), blurred screen edges.",
      "Not enough stamina for a heavy attack → no attack, the bar flashes.\nRunning out while sprinting → switch to walking.\nHit while exhausted → takes normal damage.",
      "Parry: a normal block costs 20. Jumping: no stamina cost."
    ]),
    w5: spec([
      "When the player picks an unlocked recipe at a crafting bench and has the materials, the materials are consumed and the item is made after time_sec seconds, so that loot becomes tools.",
      "A feeling of “I made this myself”; curiosity to try combinations and find new recipes.",
      "1. Choose an unlocked recipe with all materials → the Craft button lights up.\n2. Press Craft → deduct materials, count time_sec.\n3. Done → the item goes to the bag.\n4. Combine 2 materials matching a hidden recipe → unlock it (discovery).",
      "Locked → Unlocked (blueprint found or correct combination) · Crafting → Done",
      "Recipe table: recipe_id · inputs · output · station · time_sec · unlock\ncraft_queue_max · 5 · crafts\nchest_range · 5 · m",
      "Crafting: a progress bar + hammering sound. Done: the item flies into the bag, “+1 Torch” text. Missing materials: their names shown in red.",
      "Bag full when crafting finishes → the item drops in front of the player + a notification.\nMaterials in chests within ≤ 5 m → usable.\nCancelled midway → all materials returned.",
      "Inventory: shares the slot limit. Quests: some blueprints are quest rewards."
    ]),
    w6: spec([
      "When a player's health reaches 0, they're Downed for 30 seconds; a teammate holding Interact for 4 seconds nearby revives them, so that tense cooperative moments happen.",
      "Teammates have to take risks for each other; the downed player still has something to do.",
      "1. Health 0 → Downed: 1.5 m/second, pistol only, 30-second timer.\n2. A teammate within ≤ 1.5 m holds Interact 4 seconds → stand up with 30% health.\n3. The rescuer is hit → progress pauses but is kept for 2 seconds.\n4. Downed a 2nd time within 60 seconds → timer is only 15 seconds.\n5. Whole team downed → loss after 3 seconds.",
      "Normal → Downed → (revived) Normal / (timer runs out) Dead",
      "bleedout_time · 30 · seconds\nrevive_time · 4 · seconds\nrevive_range · 1.5 · m\nrevive_health · 30 · %\nrepeat_window · 60 · seconds",
      "Downed player: black-and-white screen, heartbeat. Rescuer: a progress ring above the downed player. Team: a flashing icon on the map.",
      "Two players revive at once → the server counts whoever started first.\nThe downed player leaves → treated as dead, gear drops on the spot.\nLatency: the server decides when it completes.",
      "Healing: potions can't be used while Downed. Enemy AI: prioritises targeting the rescuer."
    ]),
    w7: spec([
      "When the player opens a Star Chest, they get an item by the odds table; after 89 openings without a Legendary, the 90th is guaranteed, so that unlucky players have an end point.",
      "Excitement when opening, without feeling cheated.",
      "1. Each opening → pick a rarity from the odds table.\n2. Not Legendary → legend_counter + 1.\n3. legend_counter = 89 → the next opening is guaranteed Legendary.\n4. Legendary → legend_counter = 0.",
      "Counter 0 → … → 89 → (guaranteed opening) → 0",
      "rate_common · 79.4 · %\nrate_rare · 18 · %\nrate_epic · 2 · %\nrate_legend · 0.6 · %\npity_threshold · 90 · openings",
      "Opening: light in the rarity's colour. An “Odds” button on the opening screen. A line “At most N openings to a Legendary”.",
      "Connection lost while opening → the server decides, the result is saved in the history.\nSwitching chest types → each type keeps its own counter.\nOdds not adding up to 100% → the table can't be published.",
      "Shop: chests are bought with gems; prices shown with real money. Legal: confirm odds disclosure rules."
    ]),
    w8: [
      ["A big, unclear idea you want to make.", "The player can control time."],
      ["Answer 5 questions: verb, scope, limits, purpose, exceptions.", "Verb: hold a button to rewind · Scope: the character only · Limits: at most 5 seconds, 3 times per level · Purpose: fix a missed jump · Exceptions: enemies don't rewind"],
      ["What this version will NOT do.", "Rewinding the whole world, slowing time, rewinding enemies."],
      ...spec([
        "When the player holds Rewind, the character moves backwards along the exact path taken over at most the last 5 seconds, so that they can fix a missed jump without replaying the whole section.",
        "Less frustration when dying from small mistakes; encourages trying risky jumps.",
        "1. Hold Rewind → the character moves back through recorded positions, at most 5 seconds.\n2. Release → play continues from that position.\n3. At most 3 rewinds per level.\n4. No damage is taken while rewinding.",
        "Normal → Rewinding (button held) → Normal (released or 5 seconds used)",
        "rewind_max · 5 · seconds\nrewind_uses · 3 · per level\nrecord_rate · 30 · per second",
        "The screen turns blue, the music plays backwards, the character leaves an afterimage trail. 3 clock icons in the corner.",
        "Rewinding past a checkpoint → stops at the checkpoint.\nRewinding just after entering the level (< 5 seconds) → only back to the start point.\nNo rewinds left → the button greys out.",
        "Checkpoints: reset the number of rewinds to 3."
      ]),
      ["What did your reader ask? How did you fix the spec?", "“What if I'm hit while rewinding?” → added rule 4: no damage is taken while rewinding."]
    ],

    g1: [
      ["What steps make up one run? What do players unlock between runs?", "One run: enter a room → fight → pick 1 of 3 rewards → boss → die/win.\nMeta: unlock new characters and new items in the drop pool."],
      ["12 rewards, each changing how you play.", "Bouncing shots · Piercing shots · Fire · Wind · Thorn shield · Heal on kill · Speed boost · Bomb on dash · Split shots · Stun · Item magnet · Critical hits"],
      ["Which pairs are stronger than the sum of both?", "Bouncing + Piercing: clears corridors\nFire + Wind: fire spreads with the wind\nBomb on dash + Speed boost: more dashes, more explosions"],
      ["How many rooms, branches and bosses in one run?", "3 floors × 6 rooms, each floor with 2 branches (combat / shop), a boss at the end of each floor. A run is ~30 minutes."],
      ["How strong can the meta get while still needing skill?", "It only unlocks new options; permanent stat boosts are capped at +10% health."]
    ],
    g2: [
      ["What does each stat let players do differently?", "Strength: heavy weapons, breaking wooden walls\nDexterity: longer dashes, picking locks\nIntelligence: more spell slots, reading ancient steles"],
      ["3 classes, each a play style.", "Warrior (tank) · Hunter (ranged) · Mage (area control)"],
      ["6 skills per class, each with a trade-off.", "Warrior: Roar (pulls enemies to you, −20% armour) · Whirlwind (area damage, costs lots of stamina) · …"],
      ["How do you stop heavy grinding from making the game too easy?", "Enemies 5+ levels lower give 10% XP; areas have recommended levels."]
    ],
    g3: [
      ["3 resources: how are they gathered, what are they used for?", "Wood (workers chop it, for buildings) · Gold (mines, for troops and research) · Food (farms, for upkeep)"],
      ["6 units: who beats whom?", "Spear > Cavalry > Archers > Spear · Catapult > buildings · Mage > large groups · Scout: fast, reveals the map"],
      ["2 factions that differ in play style, not just stats.", "Forest faction: can build anywhere, weak but numerous troops.\nMountain faction: builds only near mines, few but tough troops."],
      ["What happens in each 5 minutes of a match?", "0–5: building · 5–10: scouting, skirmishes · 10–15: fighting over the middle mine · 15–20: the decisive battle"]
    ],
    g4: [
      ["Does the player tap/hold/drag to do what? Is it playable one-handed?", "Tap to jump, hold for a longer jump. Playable one-handed."],
      ["How do players understand what to do without reading text?", "The character runs automatically, the first rooftops are very close, a hand icon pulses in the middle of the screen."],
      ["How does difficulty rise over the 10 levels?", "Levels 1–3: gaps grow · level 4: sloped roofs · level 7: flying birds · level 10: everything combined"],
      ["What's the daily reason to return (without punishing a missed day)?", "Collecting hats; the daily gift is a gift, and missing a day doesn't break a streak."],
      ["How do you make money without pressure?", "Watch an ad to revive once per level (optional) + an ad-removal pack."]
    ],
    g5: [
      ["What's the win condition, and which components are needed?", "Reach 10 points first. 60 cards, 4 small boards, 20 coins."],
      ["Rules on one page: setup, turns, game end.", "Setup: 5 cards each. Turn: draw – act – clean up. End: someone reaches 10 points, finish the round."],
      ["Which steps make up a turn?", "1. Draw 1 card · 2. Choose 1: build / trade 2 cards / attack the player on your left · 3. Keep at most 6 cards"],
      ["Each playtest: how long, what happened, where was it slow?", "Playtest 1: 35 minutes, the leader ran away with it. Playtest 2: 22 minutes, more balanced."],
      ["Which rule did you change after each playtest, and why?", "Scores stay hidden until the end, so the leader isn't exposed too early."]
    ],
    g6: [
      ["What's the default locomotion, and which comfort options are there?", "Teleport by default; options for smooth movement + vignette; 30° snap turning."],
      ["What do players' hands grab, turn or pull? Is there haptic feedback?", "Turn gears with the wrist · wind the spring · ring the bell; a light rumble on touch."],
      ["Which moment uses size to impress?", "At the end, the player shrinks and stands inside a running clock."],
      ["Where in the world is the interface?", "Tasks written on a sheet of paper pinned to the workbench; the time shown on a wristwatch."],
      ["What could cause sickness, and how do you avoid it?", "While shrinking: fade out instead of flying the camera; never rotate the camera for the player."]
    ],

    sk1: [
      ["Paste your GitHub repo link.", "https://github.com/your-name/game-design-portfolio"],
      ["A README saying who you are, what the repo contains and where to start.", "# Game Design Portfolio\nI'm studying systems design. This repo contains mechanic specs, an economy model and game analyses.\nStart with docs/jump-spec.md"],
      ["Title, what changed, why, how you checked it.", "Title: Revise the jump spec (v0.2)\nAdded 3 edge cases and a parameter table with units, based on feedback from A."],
      ["Which step was hard, and what did you do?", "Didn't know how to create a branch in GitHub Desktop → Branch menu > New branch."]
    ],
    sk2: [
      ["Context – request – deadline, enough for the recipient to act right away.", "The door in level 3 (the storeroom) opens before the player has the red key. By design it should need the key (spec 4.2). Could you fix it before Friday's build?"],
      ["What the player must see, the emotion, with references.", "The boss needs to be readable from afar: the right arm raised 0.8 seconds before the slash. Right now the cloak hides the arm. I've attached a screenshot and 2 references; could it be adjusted before Tuesday?"],
      ["Scope, risk, time, dependencies.", "Crafting needs 3 more days because of the inventory part. To keep the deadline, I propose moving batch crafting to a later version."],
      ["Situation – Behaviour – Impact, about the work.", "In yesterday's playtest, the boss attacked non-stop with no breaks, and 4/5 players gave up in phase 2."],
      ["Say no by offering options.", "We can do it, but parrying would slip to next week. Which would you prioritise?"],
      ["Decision · owner · deadline.", "Reduce phase 2 boss damage by 15% · Minh · Wednesday\nAdd a 2-second pause after combos · Lan · Thursday"]
    ],
    sk3: [
      ["The title + one sentence: genre, what the player does, the goal, the twist.", "Tea House on a Turtle: a relaxing management game about running a tea house on a giant turtle's back, where the guests decide where it goes."],
      ["Genre · platforms · audience · length · business model.", "Management / cozy · PC, Switch · 15–35-year-olds · 10–15 hours · one-time purchase"],
      ["Who does the player get to be, and how do they feel?", "A gentle tea house owner, feeling warm and curious about new worlds."],
      ["3–5 repeating steps.", "Welcome guests → brew tea → hear stories, receive seeds → grow ingredients → the turtle reaches a new world"],
      ["2–3 things no game has done, or done this way.", "1. The tea house moves; each world has its own guests and ingredients.\n2. The guests' stories decide the route."],
      ["“X meets Y” and what's different.", "Spiritfarer meets Stardew Valley, but without a fixed farm."],
      ["Describe or link 3–6 reference images.", "Warm watercolours, hand-drawn lines, afternoon light; children's book illustrations as reference."],
      ["How many people, how long, key milestones?", "4 people, 14 months. Prototype month 2, vertical slice month 5, launch month 14."],
      ["The biggest risk and how to reduce it.", "Content for each world is expensive → share one framework, swapping only the palette and the guests."]
    ],
    sk4: [
      ["Each slide: a conclusion title · content · image.", "1. “Run a tea house on a giant turtle” · logline · best image\n2. “Cozy players lack journey games” · market · chart\n…"],
      ["The first 30 seconds: open with the most compelling thing.", "(Show a GIF of the turtle walking through the mushroom world) “This is the only tea house that walks…”"],
      ["Time your 3 rehearsals.", "8:40 · 7:10 · 6:30"],
      ["Hard questions the audience might ask, with short answers.", "“Is there enough content for 10 hours?” → 6 worlds × 1.5 hours + returning guests, tested with a 2-world prototype."],
      ["Paste the file link if you have one.", "https://docs.google.com/presentation/…"]
    ],
    sk5: [
      ["Logline, 3–5 pillars, audience, platforms.", "Logline: … · Pillars: Relaxation, Curiosity, Connection · 15–35-year-olds · PC, Switch"],
      ["Describe a typical session from the player's point of view.", "The player opens the game early in the morning; two guests from the Mushroom world arrive, liking bitter tea…"],
      ["A diagram of the main loop and the long-term loop.", "Core: welcome guests → brew tea → receive seeds → plant\nMeta: unlock new worlds, upgrade the tea house"],
      ["A button table for each platform.", "Brew tea · left click · A\nOpen map · M · Y"],
      ["A 3-line summary of each system.", "Tea brewing: combine 3 ingredients to the guest's taste.\nGarden: grow seeds guests give you.\nJourney: choose directions on the map."],
      ["Pick 1 system and write it down to edge cases (use the spec template).", "Tea brewing: mechanic statement, 6 rules, a table of 8 parameters, 5 edge cases…"],
      ["Setting, characters, chapter structure, content list.", "6 worlds, each with 5 guests and 4 ingredients."],
      ["Interface, audio and visual direction.", "A minimal interface, handwritten text; acoustic music that changes with each world."],
      ["Milestones, out of scope, change history.", "Out of scope: multiplayer. History: 01/12 created version 0.1."]
    ],
    sk6: [
      ["Which earlier piece of work did you use?", "The parry mechanic spec (Workshop lesson 3)."],
      ["An edge-case prompt (role + context + task + constraints + format) and its result.", "“You are a meticulous game designer. Here is my parry spec… List up to 10 edge cases I haven't handled, one per line: situation · why it breaks · suggestion.” → 10 cases."],
      ["A prompt asking for 10 mechanic variants, and its result.", "“Suggest 10 variants of this parry mechanic for a single-player game, as a table: variant · benefit · risk.”"],
      ["What did you keep, drop, and why; what did you verify?", "Kept 4 edge cases (parrying mid-dash, two attacks on the same frame…). Dropped 6 because they don't apply to a single-player game."]
    ],

    cr1: [
      ["Each project: name · your role · one-line summary.", "Abandoned Factory · level designer (solo) · a 10-minute shooter level teaching players to use height"],
      ["The project, your role, the time, the tools.", "An Unreal Engine 5 level, solo, over 3 weeks."],
      ["What's the specific design challenge?", "Players got stuck in the main workshop for 90 seconds on average because they couldn't see the way up."],
      ["Which options did you try, with images?", "Try 1: added arrows (players complained). Try 2: moved the lights and added a climbing route."],
      ["What did you choose, why, what did you measure?", "Chose lights + a climbing route. After 2 rounds with 8 people, time stuck dropped to 20 seconds."],
      ["What would you do differently?", "Check sight lines from the blockout, before placing enemies."],
      ["Paste your CV draft: each line verb + result.", "Designed 3 levels, cutting time stuck from 90 to 20 seconds after 2 playtest rounds.\nWrote 8 mechanic specs with parameter tables…"],
      ["What did the 2-minute skimmer remember? Did they remember the first project?", "They remembered “the factory level, moved the lights to stop people getting stuck”, not the third project."]
    ],
    cr2: [
      ["Situation – task – action – result (with a number).", "S: a 48-hour game jam, team of 4. T: build the final boss with 6 hours left. A: cut 3 phases to 2, reused existing attacks. R: done an hour early, 9/10 players won within 3 tries."],
      ["Second story: a time you were challenged.", "S: the lead said my crafting spec was too long. T: shorten it. A: moved numbers to a table, added a summary up top. R: the spec went from 9 pages to 3."],
      ["Third story: fixing a design problem with data.", "S: 40% of players quit at level 3. … R: level completion rose to 85%."],
      ["Answer 5 common craft questions, with reasons and consequences.", "“What would you change in game X?” → Add telegraphs to boss 2, because players die without understanding why; I predict fewer players giving up."],
      ["Listen to the recording: where are the long silences, the rambling?", "A 12-second silence when talking about systems. Next time follow the frame: fantasy → loop → systems → proposal."],
      ["3 questions to ask the employer.", "What scope do designers own here? How are designs reviewed? How are newcomers onboarded?"]
    ],
    cr3: [
      ["Each ad: requirements / nice-to-haves / the actual job.", "Ad 1: requires Excel, documentation · nice-to-have SQL · really stat balancing and live ops events"],
      ["Which words repeat most across the ads?", "live ops, balancing, spreadsheets, design documents, data analysis, mobile, events, Unity, collaboration, playtesting"],
      ["What are you most missing compared with the requirements?", "No experience with live ops or data yet."],
      ["Produce one concrete piece each week.", "Week 1: a 60-day economy model · Week 2: an 8-week season plan · Week 3: an analysis of a F2P game's shop · Week 4: update portfolio and CV"]
    ],
    cr4: [
      ["Which brief, and what must be submitted?", "Brief 4: a D7 retention feature. Submit: diagnosis, feature description, rewards, metrics, risks."],
      ["Where is the brief vague, and what do you assume?", "Mobile, players aged 25–40, 5–8-minute sessions."],
      ["Split the time: understanding / designing / presenting.", "120 minutes: 15 understanding · 75 designing · 30 presenting and reviewing."],
      ["Grade each criterion 0–2, with reasons.", "Data-based diagnosis: 2 · targets days 2–7: 2 · no dark patterns: 2 · A/B plan: 1 (missing sample size)"],
      ["What would you do differently next time?", "Write the summary page first; calculate the A/B sample size; cut one page of description."]
    ]
  });
})();
