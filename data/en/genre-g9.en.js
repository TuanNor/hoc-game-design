// English content: genre lesson "Horror games" (g9), with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};
(function () {
  const E = window.GD_EN;
  E.genres = E.genres || {};
  E.genres.g9 = {
    time: "60 min",
    title: "Horror games",
    summary: "Fear in games doesn't come from ugly monsters but from waiting, uncertainty and feeling vulnerable. This lesson teaches how to build the tension–release rhythm, design monsters, use sound and light, and keep fear alive after many deaths.",
    goals: [
      "Tell dread, terror and horror apart, and know why anticipation is stronger than the reveal",
      "Build a tension–release curve for a 10-minute level and split up a scare budget",
      "Design a monster through behaviour states, with a sound cue for each state",
      "Keep fear alive when players die many times, and add options for players who startle easily"
    ],
    body: `
<h3>Three kinds of fear</h3>
<p>Horror designers often split fear into three kinds, each with its own tools:</p>
<table><tr><th>Kind</th><th>Feeling</th><th>Example in a game</th><th>Lasts</th></tr>
<tr><td><b>Dread</b></td><td>Knowing something is coming but not what, or when</td><td>A dark corridor, footsteps on the floor above</td><td>A few minutes to a whole chapter</td></tr>
<tr><td><b>Terror</b> (startle)</td><td>Jolting when a threat appears suddenly</td><td>A monster bursts out of a locker</td><td>A few seconds</td></tr>
<tr><td><b>Horror</b> (disgust)</td><td>Revulsion and unease at seeing the frightening thing clearly</td><td>Seeing the monster's full shape</td><td>Short, wears off fast</td></tr></table>
<p>The most important rule of the genre: <b>anticipation is stronger than the reveal</b>. Once players have seen the monster clearly, their imagination stops working. A door left ajar is scarier than whatever stands behind it. So most of a horror game's time is spent building dread, while terror and horror are just accents.</p>
<p>The novelist Stephen King (Danse Macabre, 1981) ranks three similar levels, from highest to lowest: the creeping feeling when nothing is seen yet (he calls it terror), the shock of seeing the frightening thing (horror), and revulsion. Different writers use different names, but the shared idea is the same: the unseen is stronger than the seen.</p>

<h3>The tension–release rhythm</h3>
<p>Nobody can stay scared forever. Tension that lasts too long turns into fatigue, then numbness. Horror games run in cycles: <b>calm → build → peak → release → calm</b>. The calm isn't wasted rest: it makes the next build stronger, just as a loud voice sounds louder after silence.</p>
<p><b>Example tension curve for a 10-minute level</b> (a made-up game, tension on a 1–10 scale):</p>
<table><tr><th>Minute</th><th>What happens</th><th>Tool</th><th>Tension</th></tr>
<tr><td>0–1</td><td>A lit room with a save point; pick up a tape</td><td>Gentle music, warm light</td><td>2</td></tr>
<tr><td>1–3</td><td>Dark corridor, flickering torch, dripping water</td><td>Ambient sound, narrow vision</td><td>4</td></tr>
<tr><td>3–4</td><td>A dragging sound in the next room, then sudden silence</td><td>Off-screen sound</td><td>6</td></tr>
<tr><td>4–6</td><td>Must go through that room to get a key; nothing there</td><td>Waiting, nothing happens</td><td>7</td></tr>
<tr><td>6–7</td><td>Turning back, the door has shut; the monster appears at the end of the corridor</td><td>A music stinger, a partial reveal</td><td>9</td></tr>
<tr><td>7–8</td><td>Run, hide in a locker, hear it pass by</td><td>Chase, the character's breathing</td><td>10</td></tr>
<tr><td>8–10</td><td>Reach the safe room, the save music plays</td><td>Release: light, soft music, supplies</td><td>2</td></tr></table>
<p>Notice minutes 4–6: <b>nothing happens</b>, yet tension keeps rising. That is dread at work. If the monster jumped out right at minute 3, players would jolt for a second and that would be it.</p>

<h3>Vulnerability and power</h3>
<p>Players are scared when they believe they <b>can lose</b>. The stronger they are, the less afraid they feel. Every horror game picks a spot on the slider:</p>
<ul>
<li><b>No fighting</b> (Amnesia: The Dark Descent, Outlast): only run and hide. The scariest, but it easily becomes “dodge forever, then get bored” if there's nothing else to do.</li>
<li><b>Survival horror</b> (early Resident Evil, Signalis): weapons exist, but <b>ammo is short, medicine is short, the inventory is small</b>. Every bullet is a decision: shoot this one, or go around?</li>
<li><b>Action horror</b> (Dead Space, Resident Evil 4): enough power to fight; fear comes from pressure, swarming enemies and grisly visuals.</li>
</ul>
<p>Scarcity creates fear because it turns every fight into a <b>cost</b>. But too much scarcity traps players in a dead end (out of ammo before a boss, unable to go on). A common approach is “scarce but sufficient”: it always feels about to run out, but the game quietly tops players up when they are genuinely in need.</p>

<h3>Monsters and stalkers</h3>
<p>The scariest monster is often one that <b>can't be defeated</b> and <b>hunts the player</b> (a stalker): Nemesis and Mr. X in Resident Evil, the creature in Alien: Isolation. Design this kind of monster through <b>behaviour states</b>, each with its own cue that players can read:</p>
<table><tr><th>State</th><th>What it does</th><th>Cue for the player</th></tr>
<tr><td>Wandering</td><td>Patrols near the player without knowing where they are</td><td>Steady, distant footsteps</td></tr>
<tr><td>Suspicious</td><td>Hears a noise and goes to check</td><td>A short growl, slower steps</td></tr>
<tr><td>Hunting</td><td>Has seen the player and gives chase</td><td>Chase music, running</td></tr>
<tr><td>Lost track</td><td>Searches around where it last saw the player</td><td>Lockers opening, things overturned, sniffing</td></tr>
<tr><td>Retreating</td><td>Leaves for a while so the player can breathe</td><td>Sound fading away, music off</td></tr></table>
<p>The <b>retreating</b> state matters a lot: without it the stalker turns the whole level into an endless chase, and players end up exhausted rather than afraid. A stalker must also be <b>fair</b>: players who get caught need to understand why (they ran and made noise, they stayed out of hiding too long).</p>

<h3>Sound is the main tool</h3>
<ul>
<li><b>Silence:</b> cutting the music makes players listen harder and imagine noises themselves. Silence right before an event is stronger than building music.</li>
<li><b>Off-screen sound:</b> noises from places players can't see (behind them, upstairs, inside the walls) force them to imagine. Surround sound and echoes tell direction and distance.</li>
<li><b>Music stingers:</b> a short, harsh sound at the reveal. Use them sparingly, or players get used to them and tune them out.</li>
<li><b>Sound that carries information:</b> the character's breathing speeds up as the monster gets close, the torch crackles when the battery is low. Sound both frightens and helps players make decisions.</li>
</ul>

<h3>Light, darkness and vision</h3>
<p>Darkness is scary because it hides information, not because it is black. Limit vision with a narrow torch beam, fog (Silent Hill), fixed camera angles (early Resident Evil) or an over-the-shoulder camera that blocks part of the screen. Turn light into a <b>resource</b>: lamp oil runs out, the torch needs batteries, turning on a light makes you easier for the monster to spot. Players then have to choose between “seeing the way” and “staying safe”. Always keep the main path readable: dark to be scary, not dark to get lost.</p>

<h3>Jump scares: few, and in the right place</h3>
<p>A jump scare is the big drum hit in a piece of music. Hit it constantly and it becomes noise. Three rules: <b>(1) build up first</b>, a jump scare with no dread before it is just a cheap jolt; <b>(2) leave a quiet stretch after</b> so players can recover and laugh at themselves; <b>(3) play with expectations</b>: once players expect the monster to come out of the locker, leave the locker empty and put the noise behind them. A few false scares (a cat, a curtain) lower players' guard, but if every scare is false, players stop believing.</p>

<h3>Psychological horror and the unreliable environment</h3>
<p>Silent Hill 2 and P.T. are frightening because <b>the world doesn't keep its rules</b>: a corridor repeats but each loop is slightly wrong, a room you just walked through has moved, a door that was open is gone. Players lose their last anchor, their understanding of the space. Common techniques: change a small detail while the player's back is turned, repeat a room with subtle differences, give monsters meaning tied to the character's guilt. But break too many rules and players feel “anything can happen” and stop caring: break one rule at a time.</p>

<h3>Safe rooms and death</h3>
<p>A <b>safe room</b> is the release in the rhythm: light, soft music, a place to save. It makes everywhere <i>outside</i> it scarier. Never let monsters into the safe room, except for one deliberately staged moment, and only once.</p>
<p><b>Death kills fear.</b> The first encounter with a monster is scary. Dying for the fifth time in the same spot, players just feel annoyed and memorise the script. Ways to keep the fear:</p>
<ul>
<li>Close save points, short replays.</li>
<li>Monsters run on behaviour states, not rigid scripts, so they take a different path each time.</li>
<li>Scripted jump scares play only once.</li>
<li>After many deaths in the same spot, quietly ease the pressure (the monster patrols further away, more supplies).</li>
</ul>

<h3>Options for players who startle easily</h3>
<p>Worth having: turn off flashing, adjust screen shake, subtitles that include important sounds and their direction (“[footsteps, left]”), an easier stalker mode, content warnings, pause at any time. Good options don't make the game less scary for those who want to be scared; they let more people in.</p>

<div class="deep">
<h3>Why people seek out fear: a psychological view</h3>
<p><b>Uncertainty raises anxiety.</b> Research on anxiety (for example the review by Grupe &amp; Nitschke, 2013) shows that an <i>unpredictable</i> threat causes longer-lasting anxiety than a threat known in advance. This is why dread is stronger than the reveal: once you know where the monster is, the brain switches from “watching” to “dealing with it”.</p>
<p><b>Threat appraisal.</b> According to Lazarus &amp; Folkman (1984), stress depends on two questions: “is this dangerous?” and “can I cope with it?”. Horror games tune the second question: less ammo, less vision, monsters you can't kill. Handing players a powerful gun answers “yes” to that question, and fear drops with it.</p>
<p><b>The startle reflex.</b> The startle reflex is an automatic response to a sudden stimulus, and it is stronger when people are already in a fearful state (Lang, Bradley &amp; Cuthbert, 1990). In other words, a jump scare only really lands when there has been a build-up. The reflex also weakens with repetition, so overused jump scares lose their power.</p>
<p><b>Excitation transfer.</b> Zillmann (1971) described how the body's arousal from one emotion doesn't switch off at once but “spills over” into the next emotion. Leftover fear makes the relief of reaching a safe room stronger. That is the psychological basis of the tension–release rhythm.</p>
<p><b>Enjoying the unpleasant.</b> Rozin and colleagues (2013) called the enjoyment of negative experiences in a safe setting (eating hot chillies, watching sad films, riding roller coasters) “benign masochism”: the body signals danger, but the mind knows there is no real danger, and that gap is enjoyable.</p>
<p><b>Curiosity about the frightening.</b> Scrivner (2021) developed a scale for morbid curiosity: wanting to know about dangerous things such as violence, dangerous people or the paranormal. Clasen (Why Horror Seduces, 2017) argues that horror stories are a safe way to rehearse fear. A haunted-house study (Andersen and colleagues, 2020) found that enjoyment peaked at a <i>moderate</i> level of fear: too little was boring, too much was unpleasant. For designers: the goal isn't “as scary as possible” but keeping players in the zone of just-enough fear.</p>
<div class="case"><b>Teardown: Alien: Isolation (2014)</b><p>The whole game revolves around one monster you can't kill. According to the developers and published analyses, the creature has two layers of control: a “director” layer that always knows where the player is and quietly steers the creature towards that area, and the creature's own behaviour layer, which only knows what it hears and sees. So the creature is always nearby but doesn't cheat when it catches the player. When tension has built up long enough, the director sends the creature back into the vents so the player can breathe. The creature also unlocks new behaviours over time, such as searching the hiding places the player uses most. The craft lesson: a good stalker needs both “always close” and “knows when to back off”, and must be fair so players believe they were caught through their own mistake.</p></div>
</div>

<div class="craft"><div class="craft-tag">Do it like a professional</div>
<h3>Process: designing a horror chapter</h3>
<ol>
<li><b>Choose the central fear:</b> being hunted, being abandoned, losing your mind, the body transforming, the familiar becoming strange. One chapter, one main fear.</li>
<li><b>Choose a spot on the vulnerable–powerful slider</b> and write the resource rules (how much ammo, how much light, how many inventory slots).</li>
<li><b>Draw the tension curve</b> minute by minute for the whole chapter, marking peaks and releases.</li>
<li><b>Set a scare budget:</b> how many big scares, how many false scares, and the minimum gap between them.</li>
<li><b>Design the monster by states</b> with a sound cue for each state.</li>
<li><b>Do sound in several passes:</b> pass 1 ambient sound only, pass 2 adds the monster's sounds and informative sounds, pass 3 adds music and stingers. Playtest after each pass.</li>
<li><b>Test with real people:</b> watch faces and hands (freezing, leaning, letting go of the controller), note when players say “oh” or laugh, measure heart rate with a smartwatch if available, then compare with the curve you drew.</li>
</ol>
<h3>Worked example: “Blackwater Station”</h3>
<p>Hypothetical game: first-person survival horror. The player is a technician sent to an abandoned water-gauging station in the middle of a flood zone. In the water lives “the Wader”: a creature you can't fight, which hunts by hearing. <b>Core rules:</b> wading makes noise, walking on dry floor is silent; a storm lantern helps you see but lets the Wader find you faster. Central fear: being hunted in the very environment you have to cross.</p>
<table><tr><th>Item</th><th>Design</th></tr>
<tr><td>Spot on the vulnerable–powerful slider</td><td>No weapons; flares (at most 2) drive the Wader away for 20 seconds</td></tr>
<tr><td>Scare budget (40-minute chapter)</td><td>3 big scares, 4 false scares, big scares at least 8 minutes apart</td></tr>
<tr><td>States of the Wader</td><td>Wandering (distant ripples) → suspicious (bubbles, silence) → hunting (fast splashing) → lost track (scratching under the floor) → retreating (sound of sinking)</td></tr>
<tr><td>Safe room</td><td>The generator room upstairs: electric light, a radio playing the weather report</td></tr>
<tr><td>After repeated deaths</td><td>After 3 deaths in the same section, the Wader patrols 5 metres further away and 1 extra flare appears</td></tr></table>
<p><b>Checking the numbers:</b> 3 big scares at least 8 minutes apart take at least 16 minutes between the first and the last, leaving 24 minutes for the build at the start and the wind-down at the end: enough room. Wanting 6 big scares would need 40 minutes for the gaps alone, with no room to build: cut.</p>
<p><b>Testing with 5 people:</b> 4 froze when they first heard bubbles followed by silence (exactly where the curve peaks). 2 died 4 times on the jetty and said “I know what's coming, it's not scary any more”: move the save point right next to the jetty and have the Wader approach from a different direction each time.</p>
<h3>Common mistakes</h3>
<ul>
<li>Back-to-back jump scares with no quiet stretch; players are numb after 15 minutes.</li>
<li>A stalker that never retreats; the level becomes an endless chase.</li>
<li>So dark players can't see the way; they get lost instead of scared.</li>
<li>Forcing a long replay after every death; fear turns into frustration.</li>
<li>Monsters catching players who don't understand why: it feels unfair, not scary.</li>
<li>Making players too strong in the second half; the horror game becomes a shooter.</li>
<li>Assuming grosser monsters are scarier: gross is unpleasant, the half-seen is what frightens.</li>
</ul>
<h3>Review questions</h3>
<ul><li>What is this chapter's central fear, in one sentence?</li><li>Where are the releases on the tension curve, and how long are they?</li><li>Does every big scare have a build-up before and a quiet stretch after?</li><li>What do players hear that tells them which state the monster is in?</li><li>On the third death in the same spot, do players feel scared or annoyed?</li><li>Can players who startle easily turn off flashing and get sound subtitles?</li></ul>
</div>`,
    takeaways: [
      "Dread is stronger than the reveal; what isn't clearly seen is always scarier",
      "Tension–release: calm makes the next build stronger; jump scares need a build-up before and a quiet stretch after",
      "Design stalkers by states, each with a sound cue, and they must know how to retreat",
      "Repeated death kills fear: close save points, no rigid monster scripts, jump scares that play only once"
    ],
    exercise: "Pick a horror game you have played, chart the tension curve of its first 10 minutes minute by minute (level 1–10) and mark every jump scare. Then design a 10-minute level for your own game: the central fear, the tension curve, the scare budget, the monster's states with sound cues, and how fear survives when players die.",
    quiz: [
      { q: "Why is dread usually stronger than the moment the monster is revealed?", o: ["Players enjoy seeing the monster", "Imagination fills in the gaps", "Revealing monsters costs more money", "The music hasn't got loud enough yet"], e: "While nothing is clearly seen, players imagine whatever scares them most. Once it is revealed, the brain switches to dealing with it and fear drops." },
      { q: "Each big scare needs 6 minutes of build-up before and 4 minutes of quiet after, with no overlap. At most how many big scares fit in a 40-minute chapter?", o: ["2 scares", "3 scares", "4 scares", "10 scares"], e: "Each scare takes 6 + 4 = 10 minutes. 40 ÷ 10 = 4 scares. In practice use fewer, to leave room for exploration and puzzles." },
      { q: "Missing which state would turn an unbeatable stalker into an endless chase?", o: ["Retreat", "Suspicion", "Wandering", "Searching"], e: "Without a retreat, players never get to breathe; tension becomes exhaustion rather than fear." },
      { q: "A player dies 5 times in the same section and says “it's not scary any more”. Which fix points in the best direction?", o: ["Add a bigger jump scare right there", "Turn the lights fully off in that part", "Restart the whole chapter on death", "Closer saves, varied monster paths"], e: "Repetition lets players memorise the script. Short replays and a monster that doesn't take the same path keep the uncertainty." },
      { q: "According to the idea of “benign masochism” (Rozin and colleagues, 2013), why do people enjoy frightening experiences?", o: ["They truly want to be in real danger", "The body alarms but the mind feels safe", "Horror games are usually short and cheap", "Players never feel any real fear at all"], e: "Benign masochism: the enjoyment comes from the gap between the body's reaction and knowing you are safe." }
    ]
  };

  E.practice = E.practice || {};
  E.practice.g9 = {
    ex: { title: "A 10-minute level of “Blackwater Station”", html: `
<p><b>Central fear:</b> being hunted in the very water you have to wade through.</p>
<p><b>Spot on the vulnerable–powerful slider:</b> no weapons, at most 2 flares (drive the Wader away for 20 seconds).</p>
<ul><li>0–1: generator room, radio, save · level 2</li>
<li>1–3: wade down a knee-deep corridor, dripping water · level 4</li>
<li>3–5: hear bubbles in the pump room, then total silence · level 7</li>
<li>5–6: take the valve from the pump room, nothing happens · level 7</li>
<li>6–8: the Wader surfaces on the way back, run up the dry stairs · level 10</li>
<li>8–10: back in the generator room, the radio plays the report again · level 2</li></ul>
<p><b>Budget:</b> 1 big scare (minute 6), 1 false scare (minute 2: a floating crate bumps into your leg). <b>On death:</b> save point at the foot of the stairs, the Wader approaches from a different direction each time.</p>` },
    steps: [
      "Write the level's central fear in one sentence",
      "Choose a spot on the vulnerable–powerful slider and write the resource rules",
      "Draw the tension curve by minute (level 1–10), marking peaks and releases",
      "Set the scare budget: how many big scares, how many false scares, how far apart",
      "Write the monster's states and the sound cue for each state",
      "Write how fear survives when players die many times"
    ],
    fields: [
      ["Central fear and spot on the vulnerable–powerful slider", "Example: being hunted in the dark · no weapons, the torch battery dies after 5 minutes", 3],
      ["Tension curve by minute (minute · what happens · level 1–10)", "0–1: lit room, save · 2\n1–3: dark corridor, dripping · 4\n…", 7],
      ["Scare budget and the monster's states with cues", "1 big scare, 1 false scare · wandering: distant steps · suspicious: … · hunting: … · retreating: …", 5],
      ["What happens when players die many times?", "Where the save point is, what the monster changes, which scares don't replay", 3]
    ],
    check: [
      "At least one build-up where nothing happens",
      "Every big scare has a build-up before and a quiet stretch after",
      "A clear release (a safe room, or the monster retreating)",
      "Each monster state has a different sound cue",
      "Dying doesn't force a long replay or repeat exactly the same way"
    ]
  };

  E.guided = E.guided || {};
  E.guided.g9 = {
    ctx: "A draft first level for a horror game: the player enters an abandoned hospital. In 10 minutes there are 7 jump scares (a monster bursting from a locker, a body dropping from the ceiling, a sudden scream), building music plays non-stop from start to finish, the whole level is very dark, and the player has a rifle with 200 rounds. At the end an unkillable monster chases the player without pause. Dying restarts the level from the beginning.",
    qs: [
      { q: "7 jump scares in 10 minutes. What is the main problem?", o: ["Too dense, no build-up or quiet", "Too few scares, more are needed", "Scares are placed too near saves", "The scares aren't gross enough yet"], e: "With no build-up before and no quiet after, players get used to them fast and each scare is weaker than the last. Keep 1–2 big scares for a 10-minute level." },
      { q: "Building music plays non-stop. How should it be fixed?", o: ["Raise the volume near the end", "Switch to another building track", "Remove all music, keep the scares", "Let silence and ambience lead"], e: "Music that builds forever becomes background and players stop hearing it. Silence and off-screen sound make them listen; save music for the peaks." },
      { q: "The player has 200 rounds. How does this affect fear?", o: ["No effect, the monsters look gross", "Feeling able to cope lowers fear", "More fear because of more shooting", "Harder game, so players fear more"], e: "When players believe they can cope, their threat appraisal drops. Cut the ammo so every shot is a decision." },
      { q: "The level is very dark. When does darkness become a flaw?", o: ["When it hides the monster at the climax", "When it makes the level look gloomy", "When players can't see the way", "When it is used together with sound"], e: "Dark to be scary, not dark to get lost. The main path must be readable through light, colour or sound." },
      { q: "An unkillable monster chases without pause. What makes it scary without exhausting players?", o: ["Make the monster run even faster", "Retreat and lost-track states", "A health bar for players to shoot", "Add a second monster to the chase"], e: "A stalker needs moments of searching and moments of leaving so players can breathe. The tension–release rhythm keeps fear alive longer than a constant chase." },
      { q: "Dying restarts the 10-minute level. After 3 deaths in the final section, roughly how many minutes has the player replayed?", o: ["About 3 minutes", "About 10 minutes", "About 30 minutes", "Close to a full hour"], e: "3 × nearly 10 minutes = about 30 minutes replaying the same content. By then players know every scare and are only annoyed. Put a save point right before the chase." }
    ]
  };

  E.references = E.references || {};
  E.references.g9 = {
    play: [
      "Alien: Isolation (an unkillable stalker that knows when to back off)",
      "Amnesia: The Dark Descent (no weapons, only hiding and running)",
      "Resident Evil 2019 remake (scarce resources, Mr. X hunting the player)",
      "Silent Hill 2 (fog, psychological horror, monsters with meaning)",
      "Signalis (survival horror with a small inventory, safe rooms)",
      "Darkwood (explore by day, hold out at night: tension–release by the clock)"
    ],
    read: [
      "Why Horror Seduces – Mathias Clasen (why people seek out fear)",
      "Horror Video Games: Essays on the Fusion of Fear and Play – edited by Bernard Perron",
      "Danse Macabre – Stephen King (the three levels of fear)",
      "Game Accessibility Guidelines (options for flashing, sound subtitles)"
    ]
  };
})();

// English titles/authors for sources added with g7 and g9.
GD_EN.sourceCatalog = GD_EN.sourceCatalog || {};
Object.assign(GD_EN.sourceCatalog, {
  juul13: { t: "The Art of Failure: An Essay on the Pain of Playing Video Games (book, MIT Press)" },
  lazarus84: { t: "Stress, Appraisal, and Coping (book)" },
  rozin13: { by: "Paul Rozin et al." },
  clasen17: { t: "Why Horror Seduces (book, Oxford University Press)" },
  andersen20: { by: "Marc Malmdorf Andersen et al." },
  perron09: { t: "Horror Video Games: Essays on the Fusion of Fear and Play (book)", by: "Bernard Perron (ed.)" },
  kingDanse: { t: "Danse Macabre (book)" }
});
GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g7 = Object.assign(GD_EN.sourceInfo.g7 || {}, { note: "Frame counts, stamina, boss health and timings in the lesson are illustrative numbers (recalculated), not taken from any specific game. A visual reaction time of 0.2–0.25 seconds is a commonly used estimate." });
