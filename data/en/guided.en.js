// English content: guided exercises for beginners (stages 1–2).
window.GD_EN = window.GD_EN || {};

GD_EN.guided = {
  l01: {
    ctx: "You've been asked to build the jump for a 2D platformer (Mario-style). Before you start, the team will ask you lots of questions. Pick the right question for each discipline.",
    qs: [
      { q: "Which question does a programmer need you to answer to build the jump?", o: ["Is the jump fun?", "Does holding the button longer make you jump higher, and how many tiles high at most?", "What's the character's name?", "How much will the game cost?"], e: "Programmers need precise rules with numbers. “Is it fun” is a goal, not something you can program." },
      { q: "Which question comes from art / audio?", o: ["How many tiles high is the jump?", "Is a wall jump needed for the first version?", "How many poses does the jump have; is there dust and a sound on landing?", "Can you jump after running off a ledge?"], e: "Art and audio need to know what the player must see and hear." },
      { q: "Which question comes from the producer (who handles time and scope)?", o: ["Is a wall jump needed for the first version, or can it wait?", "Is the landing sound low or high?", "What's the gravity when falling?", "What colour is the character's shirt?"], e: "Producers care about what comes first, what gets cut, and how long it takes." },
      { q: "Which question asks about an edge case (a rare, bug-prone situation)?", o: ["Pressing jump makes the character jump.", "Jumping over a pit.", "What happens if you hit the ceiling while jumping?", "Jumping to grab a coin."], e: "Edge cases are where normal rules meet unusual situations. If nobody asks, they become bugs." },
      { q: "Which is the better way for a designer to ask?", o: ["Is the jump smooth?", "How many seconds from the press to the top of the jump?", "Does the jump look nice?", "Do people like the jump?"], e: "Questions answerable with a number or yes/no let programmers build straight away." }
    ]
  },
  l02: {
    ctx: "Example: a farming game. The player plants seeds, waits for crops to grow, harvests, sells for money, then buys seeds or upgrades.",
    qs: [
      { q: "Which order is this game's core loop?", o: ["Sell → Plant → Harvest → Wait to grow", "Plant → Wait to grow → Harvest → Sell → Buy seeds / upgrade", "Buy a house → Decorate → Invite friends", "Wait to grow → Plant → Sell"], e: "A core loop is closed: the last step (buying seeds) leads back to the first (planting)." },
      { q: "“Tap to water each plot, with a splash sound and effect” belongs to which loop?", o: ["Seconds loop", "Minutes loop", "Meta loop", "No loop"], e: "It happens in a few seconds and defines how the game feels in your hands." },
      { q: "“Expand the land, unlock new crops, decorate the house” belongs to which loop?", o: ["Seconds loop", "Minutes loop", "Meta loop", "Core loop"], e: "This is long-term progression that gives players a reason to come back tomorrow." },
      { q: "“One crop cycle: plant → harvest → sell” belongs to which loop?", o: ["Seconds loop", "Minutes loop", "Meta loop", "Hours loop"], e: "A cycle of a few minutes is the core loop at minute rhythm." },
      { q: "Without the meta loop, planting and harvesting gets boring after 10 minutes. Where should you fix it?", o: ["Add a daily login reward", "Add choices to the minutes loop: which crop is more profitable, how to arrange plots", "Add more crops with the same rules", "Double the sell price"], e: "The minutes loop must be fun on its own. Choices with trade-offs make it interesting; the meta only gives reasons." }
    ]
  },
  l03: {
    ctx: "Example: a survival horror game wants players to feel tense. Ammo is very scarce, monsters hear running, and you can only save in safe rooms.",
    qs: [
      { q: "“Ammo is very scarce” belongs to which MDA layer?", o: ["Mechanics", "Dynamics (behaviour)", "Aesthetics (emotion)", "No layer"], e: "It's a rule and data set by the designer." },
      { q: "“Players creep around, avoid fights and count every bullet” belongs to which layer?", o: ["Mechanics", "Dynamics", "Aesthetics", "Narrative"], e: "It's the behaviour that emerges when players meet the rules above." },
      { q: "“A feeling of fear and tension” belongs to which layer?", o: ["Mechanics", "Dynamics", "Aesthetics", "Prototype"], e: "Emotion is what players experience; designers can't tune it directly." },
      { q: "To create a feeling of “cooperation” between 2 players, which mechanic fits best?", o: ["A personal score leaderboard", "A door that only opens when both players stand on two distant switches", "Separate inventories that can't be shared", "Whoever kills the monster first gets all the loot"], e: "A rule that forces the two to coordinate makes cooperative behaviour emerge on its own." },
      { q: "If monsters in a horror game are too easy to dodge, what is likely to happen?", o: ["Players get more scared", "Players run past everything and the emotion turns into boredom", "Nothing changes", "The game gets harder"], e: "Changing one small rule can change both behaviour and emotion. That's why dynamics must be verified by playtesting." }
    ]
  },
  l04: {
    ctx: "Example: an RPG with a branching skill tree. Every skill point makes the character visibly stronger; there are combat, stealth and team-support branches.",
    qs: [
      { q: "Many branches, each a different play style: which need does it feed?", o: ["Competence", "Autonomy", "Relatedness", "None"], e: "Real choice between play styles = a sense of autonomy." },
      { q: "Every skill point makes the character visibly stronger: which need does it feed?", o: ["Competence", "Autonomy", "Relatedness", "Discovery"], e: "Seeing yourself improve = the need for competence." },
      { q: "A skill that heals teammates feeds which need?", o: ["Competence", "Autonomy", "Relatedness", "Challenge"], e: "Helping others builds connection between players." },
      { q: "A player who wants to unlock the whole skill tree is which player type (Bartle)?", o: ["Achiever", "Explorer", "Socializer", "Killer"], e: "Achievers like achievements, levels and complete collections. Remember it's only a hint; one person has several motivations." },
      { q: "Players quit because it's “too easy, boring”. Following flow, how should you fix it?", o: ["Make it even easier", "Raise the challenge gradually with the player's skill", "Add more story", "Add more colours"], e: "Boredom means skill far exceeds challenge. Challenge must rise with skill, in waves." }
    ]
  },
  l05: {
    ctx: "Example: the paper prototype “Treasure Raid”. 20 cards (treasure 1–5 and traps). Flip 1 card per turn; a second trap of the same kind loses all the treasure you're holding; you can retreat at any time to keep your points.",
    qs: [
      { q: "Which is a good question for this prototype?", o: ["Does the game look nice?", "Is choosing between “grab more treasure” and “retreat safely” tense?", "Will it sell?", "Should there be a 3D version?"], e: "A narrow question you can answer after one playtest session." },
      { q: "During the playtest a player asks “what do I do now?”. You should?", o: ["Explain immediately", "Note where they got stuck and let them figure it out", "Stop the session", "Change the rules at the table"], e: "Where players get stuck is valuable data; explaining hides the problem with the written rules." },
      { q: "Which note is a behavioural observation (the most valuable kind)?", o: ["The player said the game is great", "All 3 players retreated right after the first trap card", "The player liked the card colours", "The player said there should be dragons"], e: "Behaviour shows what the rules are causing. Listen to opinions, but don't trust them fully." },
      { q: "Players retreat too early because there are too many traps. A sensible fix?", o: ["Remove the retreat rule", "Reduce traps from 8 to 5 cards, or add a “torch” card that lets you peek at the next card", "Add 10 kinds of treasure", "Force players to flip at least 10 cards"], e: "The change targets the observed cause: risk is too high compared with the reward." },
      { q: "How many rules should you change per playtest round?", o: ["As many as possible", "One (or very few), so you know which change caused the result", "None", "The whole game"], e: "If you change many things at once, you can't tell which one worked." }
    ]
  },
  l06: {
    ctx: "Example: analysing regenerating health in a shooter: health refills if you aren't shot for a few seconds.",
    qs: [
      { q: "Which is a good analytical claim?", o: ["This game is great", "Regenerating health turns taking cover into a deliberate rest beat, giving fights a tension–rest wave", "The game has nice graphics", "I've played this game for 50 hours"], e: "A claim names a specific cause for an experience, and can be proven." },
      { q: "Which piece of evidence can be observed in the game?", o: ["The developers probably wanted it that way", "Players fall back behind walls when the screen turns red", "The game sold well", "My friends like the game"], e: "Good evidence is something anyone playing can see." },
      { q: "What should NOT be in an analysis of a system?", o: ["A claim", "Evidence from gameplay", "Retelling the whole story of chapter 1", "A proposed change and its consequences"], e: "Retelling isn't analysis. Analysis explains why." },
      { q: "If it switched to health packs scattered on the map, which prediction is most reasonable?", o: ["Nothing would change", "Players would push forward to find health; the pace gets faster but they get “stuck” when low", "It becomes a puzzle game", "Players would take cover more"], e: "A proposal always comes with a prediction of the new behaviour, including both upsides and risks." },
      { q: "The right way to play for analysis?", o: ["Only read reviews online", "Play naturally the first time, then replay a section and take notes", "Watch a sped-up video", "Rush through it"], e: "The first time is for feeling; the second is for asking why you felt that way." }
    ]
  },
  l07: {
    ctx: "Example: a 5v5 MOBA. Killing opponents earns gold, gold buys items, items make killing opponents easier.",
    qs: [
      { q: "The chain “kills → gold → items → easier kills” is which kind of loop?", o: ["Positive feedback loop (+)", "Negative feedback loop (−)", "Meta loop", "Not a loop"], e: "Winning makes winning easier: it amplifies itself." },
      { q: "A player on a kill streak carries a big bounty. This is?", o: ["A positive loop", "A negative loop", "The core loop", "A design mistake"], e: "The leader becomes a juicy target, pulling the match back towards balance." },
      { q: "Defensive towers near the base are stronger than outer ones. The effect?", o: ["Helps the winning team win faster", "Helps the losing team defend more easily (a negative loop)", "No effect", "Makes matches shorter"], e: "The further you're pushed back, the easier it is to defend, creating comeback chances." },
      { q: "The main risk when the positive loop is too strong?", o: ["Matches never end", "The leading team runs away with it and the losing team gives up early", "Players can't level up", "No risk"], e: "The snowball effect decides the match far too early." },
      { q: "Which proposal reduces “lose early, lose for good” while still rewarding good play?", o: ["More gold per kill for everyone", "The losing team gets extra gold when it takes a big objective or kills a player on a streak", "Remove all items", "Give the winning team more health"], e: "A conditional negative loop: the losing team must do something hard to be compensated." }
    ]
  },
  l08: {
    ctx: "Example: you need to teach the skill “dashing past traps” across 4 consecutive rooms: introduce, practise, combine, test.",
    qs: [
      { q: "How should room 1 (introduce) be designed?", o: ["A corridor of 10 fast traps", "One slow trap; touching it only pushes you back, no damage", "A boss with traps", "Invisible traps"], e: "Introduce it in a safe space so players can try it without fear of punishment." },
      { q: "What should room 2 (practise) be like?", o: ["3 traps getting faster, small damage, a healing point right after", "No traps", "Instant-death traps", "Exactly like room 1"], e: "Practise at low risk, with difficulty rising slightly." },
      { q: "What should room 3 (combine) be like?", o: ["Add an entirely new, untaught mechanic", "Dash past a trap, then immediately jump over a pit (an existing skill)", "Remove the traps, only pits", "Stand still and wait"], e: "Combine the new skill with one players already know." },
      { q: "Where should the checkpoint for room 4 (test) go?", o: ["At the start of the level", "Right at the start of the trap corridor", "No checkpoint", "In the middle of the corridor"], e: "If you die, you retry the hard part immediately instead of walking a long way back." },
      { q: "A “fair” death is one where?", o: ["Nobody understands why", "The player understands why they died and what to do next time", "It happens at random", "It happens in the first level"], e: "The player learns a lesson, so they want to try again." }
    ]
  },
  l09: {
    ctx: "Example: writing a spec for a “Locked treasure chest” feature in an adventure game: see a glowing chest, walk up, use a key to open it, items burst out.",
    qs: [
      { q: "What should the spec's “Purpose” section say?", o: ["The chest is yellow", "Reward players for exploring side paths", "The chest weighs 20 kg", "The programmer will take 2 days"], e: "The purpose says which experience or goal the feature serves." },
      { q: "Which one is an edge case?", o: ["The player opens the chest and gets items", "The inventory is full when the chest is opened", "The chest glows", "The player walks to the chest"], e: "Everyone thinks of the normal flow; edge cases are where bugs hide." },
      { q: "What belongs in the “Out of scope” section?", o: ["How the chest opens", "Trapped chests, unlocking via a mini-game (not in this version)", "The rewards in the chest", "The opening time"], e: "Stating what won't be built keeps the team from doing extra work." },
      { q: "Which rule is well written?", o: ["Opening the chest must feel great", "Needs 1 bronze key; the key is consumed on opening; an opened chest doesn't close again", "The chest opens fast", "Opening depends on the situation"], e: "Good rules are clear and verifiable, with no vague words." },
      { q: "Where should the number “opening time 0.8 seconds” go?", o: ["Scattered through the paragraphs", "In the data / tunable parameter table", "Nowhere", "Just say it out loud"], e: "Keeping numbers in a table means they can be tuned quickly without editing the text." }
    ]
  },
  l10: {
    ctx: "Example: by convention 1 damage = 1 point of value, 1 health = 0.5 points. Each point of cost must buy exactly 1 point of value.",
    qs: [
      { q: "Wooden sword: 2 damage, 0 health. What is its value?", o: ["1", "2", "3", "4"], e: "2 × 1 + 0 × 0.5 = 2." },
      { q: "Iron shield: 0 damage, 6 health. What is its value?", o: ["6", "3", "2", "12"], e: "6 × 0.5 = 3." },
      { q: "The fire axe costs 3 and gives 4 damage. Verdict?", o: ["Balanced", "1 point stronger than allowed", "1 point weaker", "Can't be calculated"], e: "Value 4 − cost 3 = +1: it sits above the cost curve, too strong." },
      { q: "Which change would NOT fix the fire axe?", o: ["Raise the cost to 4", "Lower damage to 3", "Add a weakness (slow attacks)", "Raise damage to 5"], e: "Raising damage pushes the axe even further off (+2)." },
      { q: "An item below the cost curve means?", o: ["Too strong", "Too weak for its cost", "Balanced", "Nobody can buy it"], e: "It gives less value than it costs: players will skip it." }
    ]
  },
  l11: {
    ctx: "Example: the 10-minute level “Abandoned Factory”: gate → warehouse yard → narrow corridor → main workshop → rooftop.",
    qs: [
      { q: "The factory chimney visible from afar right at the gate is?", o: ["A choke point", "A landmark that helps orientation and sparks curiosity", "A checkpoint", "A trap"], e: "Showing players the goal early motivates them to move forward." },
      { q: "A narrow, dark corridor with red lights leading the way creates which emotion?", o: ["Relaxation", "Tension", "Joy", "Boredom"], e: "Narrow, dark spaces create tension, building up to the climax." },
      { q: "After the main fight in the workshop, the next area should be?", o: ["An even bigger fight right away", "The rooftop: a reward, a view over everything, release", "Another dark corridor", "An abrupt ending"], e: "After a climax, players need a rest to enjoy what they've done." },
      { q: "Which way of guiding needs no arrows?", o: ["Text saying “this way” on screen", "Red lights along the corridor drawing the eye forward", "A map that keeps popping up", "A voice reminding you every 5 seconds"], e: "Light, colour and landmarks guide players naturally." },
      { q: "Why build a blockout (grey boxes) before making art?", o: ["For looks", "To fix the flow while changes are still cheap", "The engine requires it", "To save electricity"], e: "Changing grey boxes is far cheaper than changing finished environments." }
    ]
  },
  l12: {
    ctx: "Example: the first 10 minutes of a game show 4 text panels of instructions before the player is allowed to move.",
    qs: [
      { q: "The best fix for the opening?", o: ["Add a fifth text panel", "Let players move right away; show the key icon when they stand still for 3 seconds", "Make them read a manual", "Remove all guidance"], e: "Do first, explain later, right when it's needed." },
      { q: "The best way to teach attacking?", o: ["A text panel explaining the buttons", "A training dummy standing in the path that must be hit to get past", "A 2-minute video", "Don't teach it"], e: "Learning by doing in context sticks better than reading." },
      { q: "When should the inventory be explained?", o: ["On the very first screen", "When the player picks up their first item", "At the end of the game", "In the settings"], e: "Teach one thing, right when the player needs it." },
      { q: "Allies are blue, enemies are red. What should you add?", o: ["Nothing", "Different shapes or icons so colour-blind players can tell them apart", "Switch to green and red", "Add long text"], e: "Never convey information through colour alone." },
      { q: "An important goal of the first-time user experience (FTUE)?", o: ["Teach every feature", "Shorten the time to the first fun moment", "Show a long story", "Force account creation"], e: "Players decide whether to keep a game very early." }
    ]
  }
};
