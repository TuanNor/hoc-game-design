// English content: design by genre (g1–g6).
window.GD_EN = window.GD_EN || {};

GD_EN.genres = {
  g1: {
    time: "45 min",
    title: "Roguelike / roguelite",
    summary: "Death means starting over, but every run is different and players keep getting better.",
    goals: ["Understand the run loop and the meta loop", "Design build choices within a run", "Balance randomness with skill"],
    body: `
<h3>Two loops</h3>
<ul><li><b>The run loop</b>: enter a room → fight → choose a reward → get stronger → boss → die or win.</li>
<li><b>The meta loop</b> (roguelite): unlock characters and new items, small permanent upgrades.</li></ul>
<h3>Depth comes from build choices</h3>
<p>Each reward is a 1-of-3 choice. Choices are interesting when items <b>combine with each other</b> (synergy): “bouncing shots” + “piercing shots” is stronger than the two separately. Players start a run with a plan and adapt to what drops.</p>
<h3>Random input, skill decides</h3>
<p>Randomness should sit in <b>what the player receives</b> (rewards, the map) rather than in whether attacks land. Losing players should think “I chose badly”, not “I was unlucky”.</p>
<h3>Common mistakes</h3>
<ul><li>Permanent upgrades that are too strong: the game is won by grinding, not skill.</li><li>One build that is always best.</li><li>Runs that are too long: losing at minute 50 is crushing. Runs of 20–40 minutes are common.</li></ul>
<p class="muted small">Reference games: Hades, Slay the Spire, Dead Cells, The Binding of Isaac, Vampire Survivors.</p>`,
    takeaways: ["A run loop + a meta loop", "Depth from choices that combine", "Random input, losses come from decisions"],
    exercise: "Design a small roguelite: the run loop, 12 rewards with at least 3 synergy pairs, the map structure of a run, and a meta system that doesn't undermine skill.",
    quiz: [
      { q: "A roguelike's main depth usually comes from?", o: ["Graphics", "Reward choices that combine with each other (synergy)", "A long story", "Strong permanent upgrades"], e: "Each run is a different building puzzle." },
      { q: "Permanent upgrades that are too strong lead to?", o: ["A fairer game", "Winning through grinding instead of skill", "Shorter runs", "No effect"], e: "Players only need to play long enough." }
    ],
    practice: {
      ex: { title: "12 rewards, 3 synergy pairs", html: `<p>Bouncing shots · Piercing shots · Fire · Wind · Thorn shield · Heal on kill · Speed boost · Bomb on dash · Split shots · Stun · Item magnet · Critical hits.</p><p>Synergies: <b>Bouncing + Piercing shots</b> (clears corridors), <b>Fire + Wind</b> (fire spreads with the wind), <b>Bomb on dash + Speed boost</b> (more dashes, more explosions).</p>` },
      steps: ["Write the run loop and the meta loop", "Design 12 rewards", "Mark at least 3 synergy pairs", "Describe the map structure of a run (rooms, branches, bosses)", "Check: does the meta undermine skill?"],
      fields: [["Run loop and meta loop", ""], ["12 rewards", ""], ["3 synergy pairs", ""], ["Map structure of a run", ""], ["Meta system and its limits", ""]],
      check: ["At least 3 clear synergies", "No reward is always the best choice", "The meta has a power limit"]
    }
  },
  g2: {
    time: "45 min",
    title: "Role-playing games (RPG)",
    summary: "Characters grow according to the player's choices: stats, skills, gear, story.",
    goals: ["Design a stat system and character classes", "Balance character progression against difficulty", "Tie build choices to play styles"],
    body: `
<h3>The RPG loop</h3>
<div class="loop"><span>Explore / quests</span><span>Combat</span><span>XP & loot</span><span>Level up the character</span></div>
<h3>Stat systems</h3>
<p>A few stats that each change how you play beat many stats that only change numbers. Each stat should answer: if you raise it, what can the player <b>do differently</b>?</p>
<h3>Classes and builds</h3>
<p>Classes (warrior, mage…) are the starting point; skill trees and gear create variations. Good choices involve <b>trade-offs</b>: health or damage, ranged or melee.</p>
<h3>The difficulty curve</h3>
<p>Enemies get stronger by area; players get stronger through levels and gear. If players can grind too much, later content becomes easy. Use levelled areas and reduced rewards for fighting low-level enemies.</p>
<h3>Common mistakes</h3>
<ul><li>Useless stats (nobody raises them).</li><li>One build that outclasses every situation.</li><li>New gear that's only “+2%” and changes nothing.</li></ul>
<p class="muted small">Reference games: Divinity: Original Sin 2, The Witcher 3, Final Fantasy, Diablo, Baldur's Gate 3.</p>`,
    takeaways: ["Each stat should change how you play", "Good builds involve trade-offs", "Control grinding to protect difficulty"],
    exercise: "Design the character system for an RPG: 4–5 stats, 3 classes with 6 skills each with clear trade-offs, and how difficulty is preserved when players grind a lot.",
    quiz: [
      { q: "The test question for a good stat?", o: ["Whether the name sounds good", "What the player can do differently when it's raised", "Whether it has a nice colour", "Whether it has lots of decimals"], e: "Stats should open up play styles." },
      { q: "How do you preserve difficulty when players grind too much?", o: ["Do nothing", "Reduced rewards for low-level enemies, levelled areas", "Delete the character", "Raise item prices"], e: "It reduces the incentive to grind in easy areas." }
    ],
    practice: {
      ex: { title: "Three stats that change how you play", html: `<ul><li><b>Strength:</b> unlocks heavy weapons, breaks wooden walls.</li><li><b>Dexterity:</b> longer dashes, picking locks by hand.</li><li><b>Intelligence:</b> extra spell slots, reading ancient steles (unlocks hidden quests).</li></ul>` },
      steps: ["Design 4–5 stats and note how each changes play", "Design 3 character classes", "6 skills per class, noting the trade-offs", "Write rules that preserve difficulty when grinding"],
      fields: [["Stats and their effects", ""], ["3 character classes", ""], ["Skills for each class (6 × 3)", ""], ["Rules that preserve difficulty", ""]],
      check: ["Each stat changes how you play", "Skills have trade-offs", "There are rules stopping grinding from making the game too easy"]
    }
  },
  g3: {
    time: "45 min",
    title: "Strategy and management",
    summary: "Economy, armies, maps and information: players win through long-term decisions.",
    goals: ["Design the economy–military loop", "Use asymmetry and counters", "Manage information and match pacing"],
    body: `
<h3>The strategy loop</h3>
<div class="loop"><span>Gather resources</span><span>Build / research</span><span>Train units</span><span>Take the map</span></div>
<h3>The economy vs. military trade-off</h3>
<p>Every unit of resource goes to the economy (a long-term investment) or the military (short-term safety). The tension between the two is the heart of the genre.</p>
<h3>Counters and asymmetry</h3>
<p>Units counter each other in a cycle; different factions have different strengths. There's no “best” unit, only the right unit at the right time.</p>
<h3>Information</h3>
<p>Fog of war creates guesswork and scouting. Too little information → luck; too much → dry puzzle-solving.</p>
<h3>Match pacing</h3>
<p>Early game: building; mid game: skirmishes; late game: the decisive battle. Use negative feedback (high army upkeep) so matches don't end too early.</p>
<p class="muted small">Reference games: StarCraft II, Age of Empires II, Civilization VI, XCOM 2, Into the Breach.</p>`,
    takeaways: ["The economy–military tension is the heart", "Cyclic counters, no best unit", "Just enough information for guesswork"],
    exercise: "Design a small strategy game: 3 resources, 6 units in a counter cycle, 2 asymmetric factions, and a description of the pacing of a 20-minute match.",
    quiz: [
      { q: "The core tension of a real-time strategy game?", o: ["Graphics and sound", "Long-term economic investment or short-term military", "The story", "Network speed"], e: "Every spending decision is a trade-off." },
      { q: "Too much information in a strategy game leads to?", o: ["More suspense", "Dry puzzle-solving, little guesswork", "More luck", "No effect"], e: "Fog of war creates guesswork." }
    ],
    practice: {
      ex: { title: "A counter cycle of 6 units", html: `<p>Spearmen &gt; Cavalry &gt; Archers &gt; Spearmen. Catapults &gt; buildings, weak against Cavalry. Mages &gt; large groups, weak against Archers. Scouts: fast, weak, reveal the map.</p>` },
      steps: ["Design 3 resources and how they're gathered", "Design 6 units and draw the counter cycle", "Design 2 factions with different strengths", "Describe the pacing of a 20-minute match in 5-minute steps"],
      fields: [["3 resources", ""], ["6 units and the counter cycle", ""], ["2 asymmetric factions", ""], ["Pacing of a 20-minute match", ""]],
      check: ["No unit always wins", "The two factions differ in play style, not just stats", "The match has building – skirmishes – a decisive phase"]
    }
  },
  g4: {
    time: "40 min",
    title: "Casual mobile games",
    summary: "Short sessions, one-touch controls, learnable in seconds, with a reason to come back every day.",
    goals: ["Design 1–5 minute sessions", "Clear one-touch controls", "A meta loop and retention without pressure"],
    body: `
<h3>Mobile constraints</h3>
<ul><li>Played one-handed, on the bus, and can be interrupted at any moment.</li>
<li>Small screens: little text, big buttons, fingers covering the screen.</li>
<li>Players decide whether to keep or delete the game in the first few minutes.</li></ul>
<h3>The first three seconds</h3>
<p>Players must understand what to do without reading text: tap to jump, drag to aim. The first level can't be lost.</p>
<h3>The meta loop</h3>
<p>Short sessions need a reason to come back: decorating, collecting, new levels, daily events. Daily rewards should be a gift, not a punishment for missing a day.</p>
<h3>Monetisation in casual games</h3>
<p>Rewarded ads (players choose to watch for a reward), ad-removal packs, cosmetics. Forced ads between levels hurt retention; measure carefully with A/B tests.</p>
<p class="muted small">Reference games: Candy Crush Saga, Alto's Odyssey, Monument Valley, Subway Surfers, Two Dots.</p>`,
    takeaways: ["One hand, short sessions, interruption-proof", "Understood in 3 seconds without text", "Daily rewards are gifts, not punishments"],
    exercise: "Design a one-touch casual game: the mechanic, the first 3 seconds, the first 10 levels (difficulty curve), the meta loop and monetisation without pressure.",
    quiz: [
      { q: "The first level of a casual game should?", o: ["Be hard to challenge players", "Be impossible to lose and understandable without reading", "Have ads", "Last 10 minutes"], e: "Players decide whether to keep the game very early." },
      { q: "A rewarded ad is?", o: ["A forced pop-up ad", "One the player chooses to watch for a reward", "A paid pack", "A dark pattern"], e: "The player has the choice." }
    ],
    practice: {
      ex: { title: "One-touch “Rooftop Hop”", html: `<p>Tap to jump, hold for a longer jump. First 3 seconds: the character runs automatically, the first rooftops are very close together, a hand icon pulses. 10 levels: gaps grow gradually, level 4 adds sloped roofs, level 7 adds flying birds. Meta: collecting hats. Money: watch an ad to revive once per level, an ad-removal pack.</p>` },
      steps: ["Design the one-touch mechanic", "Design the first 3 seconds without text", "Plan the curve of the first 10 levels", "Design the meta loop", "Choose the monetisation and check for dark patterns"],
      fields: [["One-touch mechanic", ""], ["The first 3 seconds", ""], ["The first 10 levels", ""], ["Meta loop", ""], ["Monetisation", ""]],
      check: ["Playable one-handed", "The first level can't be lost", "No forced ads between every level"]
    }
  },
  g5: {
    time: "45 min",
    title: "Board games and tabletop card games",
    summary: "No computer to do the maths: rules must be short, clear and understood by every player.",
    goals: ["Write short, unambiguous rules", "Design interaction between players", "Playtest and revise rules quickly"],
    body: `
<h3>The rules are the interface</h3>
<p>In board games, players enforce the rules themselves. Long rules with exceptions slow the game down and cause arguments. Goal: teachable in 5–10 minutes.</p>
<h3>Turn order</h3>
<p>Spell out the steps of a turn (draw – act – clean up). Use a small reference card for each player.</p>
<h3>Interaction</h3>
<ul><li><b>Direct</b>: attacking, stealing.</li><li><b>Indirect</b>: taking what others need, blocking spaces.</li><li><b>Cooperative</b>: playing together against the game.</li></ul>
<p>Choose the level of interaction that suits your target group.</p>
<h3>Downtime</h3>
<p>When it isn't their turn, do players have anything to do? Short turns, simultaneous actions, or reactions during other players' turns reduce waiting.</p>
<h3>The “runaway leader” problem</h3>
<p>Use negative feedback: the leader gets targeted, scores stay hidden until the end, bonus points for those behind.</p>
<p class="muted small">Reference games: Catan, Ticket to Ride, Pandemic, Codenames, Splendor.</p>`,
    takeaways: ["Rules teachable in 5–10 minutes", "Choose the interaction level for your group", "Reduce waiting when it isn't your turn"],
    exercise: "Design a 2–4 player board game that plays in 20 minutes, with rules on one A4 page and a turn reference card. Make a paper version and playtest it at least twice.",
    quiz: [
      { q: "Why do board game rules need to be short?", o: ["To save paper", "Players enforce the rules themselves; long rules cause slowness and arguments", "For looks", "They don't"], e: "There's no computer doing the work." },
      { q: "How do you reduce waiting between turns?", o: ["Longer turns", "Short turns, simultaneous actions, reactions in others' turns", "More players", "Remove rules"], e: "It keeps everyone involved." }
    ],
    practice: {
      ex: { title: "A turn reference card", html: `<ol><li><b>Draw</b> 1 card from the shared deck.</li><li><b>Act</b> (choose 1): build 1 building / trade 2 cards with the market / attack the player on your left.</li><li><b>Clean up</b>: keep at most 6 cards in hand.</li></ol><p>The game ends when someone reaches 10 points; everyone finishes that round.</p>` },
      steps: ["Write the goal and components (cards, dice, board)", "Write the rules on one page", "Make a turn reference card", "Make a paper version and playtest twice", "Note the problems and revise the rules"],
      fields: [["Goal and components", ""], ["One-page rules", ""], ["Turn reference card", ""], ["Results of playtests 1 and 2", ""], ["Rule changes", ""]],
      check: ["The rules fit on one page", "Teachable in 10 minutes", "Playtested at least twice and revised"]
    }
  },
  g6: {
    time: "40 min",
    title: "Virtual reality (VR)",
    summary: "The player's body is the controller: design around comfort, scale and hand interaction.",
    goals: ["Know the anti-motion-sickness principles", "Design hand interactions", "Use scale and presence"],
    body: `
<h3>Comfort comes first</h3>
<p>VR sickness happens when the eyes see motion the body doesn't feel. Principles:</p>
<ul><li>Never move the camera for the player (no shake, no sudden rotation).</li>
<li>Offer several locomotion options: teleport, smooth movement with a vignette, snap turning.</li>
<li>Keep the frame rate stable.</li></ul>
<h3>Hand interaction</h3>
<p>Players want to grab, throw and push everything. Interactive objects need to look grabbable. Haptic feedback on touch helps hands “feel” objects.</p>
<h3>Scale and presence</h3>
<p>Standing next to a 20 m dragon in VR is completely different from seeing it on a screen. Design moments that use scale: looking up, crouching down, glancing behind.</p>
<h3>Practical constraints</h3>
<p>Small play spaces, cables, arm fatigue from holding them up. Sessions are usually shorter than screen games. Put the interface in the world (on the wrist, on a desk) instead of stuck to the eyes.</p>
<p class="muted small">Reference games: Beat Saber, Half-Life: Alyx, Superhot VR, Job Simulator, Moss.</p>`,
    takeaways: ["Never control the camera for the player", "Hand interaction needs feedback", "Use scale and keep sessions short"],
    exercise: "Design a 10-minute VR experience: locomotion (with comfort options), 3 hand interactions, a moment that uses scale, and where the interface goes.",
    quiz: [
      { q: "What most easily causes VR sickness?", o: ["Colours", "The camera moving or shaking without the player controlling it", "Sound", "Small text"], e: "The eyes and the body perceive different things." },
      { q: "Where should a VR interface go?", o: ["Fixed in front of the eyes", "In the world: the wrist, a desk, objects", "No interface", "The screen corner"], e: "It's natural and causes less discomfort." }
    ],
    practice: {
      ex: { title: "“The Clockmaker's Workshop”, 10 minutes", html: `<p>Locomotion: teleport by default, with an option for smooth movement + vignette. Interactions: turning gears with the wrist, winding the spring, ringing the bell. Scale: at the end the player shrinks and stands inside a running clock. Interface: tasks shown on a sheet of paper pinned to the workbench.</p>` },
      steps: ["Choose the locomotion and comfort options", "Design 3 hand interactions", "Design a moment that uses scale", "Place the interface in the world", "Check for anything that could cause sickness"],
      fields: [["Locomotion and options", ""], ["3 hand interactions", ""], ["The scale moment", ""], ["Interface", ""], ["Possible sickness triggers and how to avoid them", ""]],
      check: ["At least 2 locomotion options", "No unintended camera motion", "Interactions have feedback"]
    }
  }
};
