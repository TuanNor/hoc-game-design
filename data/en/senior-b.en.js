// English content: Stage 6 "Becoming senior" (part B): working with art and animation (s04), audio and music (s05), programming and technical limits (s06).
window.GD_EN = window.GD_EN || {};

GD_EN.lessons = GD_EN.lessons || {};
Object.assign(GD_EN.lessons, {
  s04: {
    time: "50 min",
    title: "Working with art and animation: making visuals serve gameplay",
    summary: "Designers don't draw, but they decide what the visuals have to do. This lesson covers the path an art asset takes, how to write a request for art, how to match animation timing to gameplay, asset budgets, and how to give feedback so the art team wants to work with you.",
    goals: [
      "Know the 5 steps an art asset goes through and what a change costs at each step",
      "Write an art brief that puts function before look, with measurements and gameplay constraints",
      "Work out startup – active – recovery timing in frames and check players can react in time",
      "Give art feedback in terms of goals, at the right time, separating must-fix items from suggestions"
    ],
    body: `
<h3>The path of an art asset</h3>
<p>A monster, a sword or a room passes through many hands before it appears in the game. That chain of steps is called the <b>art pipeline</b>. Designers don't do any of the steps, but they must know what each step needs from them and where a change becomes expensive.</p>
<table><tr><th>Step</th><th>Who does it</th><th>What the designer must provide</th><th>Cost of a change here</th></tr>
<tr><td>1. Concept</td><td>Concept artist</td><td>Function, feel, required silhouette, scale</td><td>Cheapest: redraw a few sketches</td></tr>
<tr><td>2. Modelling or sprite drawing</td><td>3D / 2D artist</td><td>Real in-game size, which details must read</td><td>Moderate: rebuild the forms, redraw</td></tr>
<tr><td>3. Rigging</td><td>Rigger</td><td>Which parts move, come apart or transform</td><td>Expensive: animation built on the old rig must be fixed too</td></tr>
<tr><td>4. Animation</td><td>Animator</td><td>List of moves, frame counts per phase, root motion or in-place</td><td>Very expensive if the silhouette or scale changes</td></tr>
<tr><td>5. Integration</td><td>Programmers, technical artists, designer</td><td>Hitboxes, effect attachment points, sounds, frame events</td><td>Most expensive: a change here pulls in every earlier step</td></tr></table>
<p>Rule: <b>lock each thing at the earliest step you can</b>. Silhouette and scale must be locked at step 1; attack timing must be locked before final animation. You can still change your mind later, but you must know how many days of other people's work you are spending.</p>

<h3>What a good art brief contains</h3>
<p>An art brief is the page a designer sends so the art team can start. A poor brief only describes the look (“a really cool fire wolf”). A good brief starts from <b>what this thing must do in the gameplay</b>:</p>
<ul>
<li><b>Function before look.</b> What does this enemy teach the player? How is it dangerous (fast lunges, long range, packs)? Players must recognise that by sight alone.</li>
<li><b>Silhouette and readability.</b> Fill it in solid black so only the outline remains: can players still tell it apart from other enemies? Do the dangerous parts (jaws, claws, gun barrel) stand out?</li>
<li><b>Scale relative to the character.</b> Write it in numbers: how many metres tall, how many times the main character, how far it reaches. Scale decides both the hitbox and the camera.</li>
<li><b>Gameplay constraints.</b> It must fit through doors, its reach must match corridor width, and it must be visible from the distance at which players need to dodge.</li>
<li><b>Worst-case conditions.</b> It must still read in the dark, on a screen full of effects, and on a small screen.</li>
<li><b>Fixed parts and free parts.</b> State what must not change (silhouette, scale, where the attack warning glows) and what art decides freely (materials, patterns, secondary colours). Artists do their best work with a clear frame and real room inside it.</li>
<li><b>Annotated reference images.</b> Each image comes with one line saying “take this from it”; don't send a stack of pictures and leave people to guess.</li>
</ul>

<h3>Animation timing and gameplay</h3>
<p>Every attack, by the player or by an enemy, has 3 phases. At 60 frames per second, each frame lasts about 16.7 milliseconds (ms).</p>
<table><tr><th>Phase</th><th>Its job</th><th>If long</th><th>If short</th></tr>
<tr><td>Startup (anticipation)</td><td>Warn that an attack is coming</td><td>Easy to dodge, the attack feels heavy</td><td>Hard to read, easily feels “cheap”</td></tr>
<tr><td>Active</td><td>The window when the hitbox is on</td><td>Hard to dodge, sweeps wide</td><td>Requires precise timing</td></tr>
<tr><td>Recovery</td><td>The opening to be punished</td><td>Many chances to counter</td><td>Safe attack, hard to punish</td></tr></table>
<p>Three decisions the designer must state clearly to the animator:</p>
<ul>
<li><b>Which frames are active.</b> The hitbox in code must switch on exactly when the visual hits the target. Off by 3–4 frames and players feel “it hit me before it touched me”.</li>
<li><b>Root motion or in-place.</b> Root motion means the animation itself moves the character: feet stick to the ground nicely, but changing a lunge from 4 m to 5 m means editing the animation. In-place means the animation stays still and code moves the character: numbers are easy to tune, but feet can slide. Attacks that will be tuned a lot during balancing should be in-place or a mix.</li>
<li><b>Which frames can be cancelled.</b> Can players dodge mid-attack, and from which frame? This is a decision about the commitment of the whole combat system, not an animation detail.</li>
</ul>

<h3>Asset budgets and the cost of late changes</h3>
<p>Each monster isn't just one image. It is a set: model, rig, 10–15 animation clips, effects, sounds. So the number of enemy types, attacks per type and main-character clips are all <b>budget</b>, like money. Good designers know how to save in ways players don't notice:</p>
<ul>
<li><b>Shared rigs:</b> enemies with the same body type share a skeleton, so they can share walk, run and hit-reaction animations.</li>
<li><b>Variants:</b> recolour, add armour, swap one attack to make a new enemy, as long as silhouette and warning colours differ enough for players to tell them apart.</li>
<li><b>Cut attacks before production:</b> every attack needs its own gameplay reason; if two attacks do the same job, drop one.</li>
</ul>

<h3>Giving feedback to art</h3>
<ul>
<li><b>State the problem in terms of the goal, don't dictate the fix.</b> “From 15 m I can't tell this is a lunging enemy” beats “make the tail bigger”. The artist often has a better fix than you.</li>
<li><b>Give feedback at the right time.</b> Silhouette feedback at the sketch stage, timing feedback at the rough animation (blocking) stage; don't wait for the final version.</li>
<li><b>Separate “must fix” from “suggestion”.</b> Must-fix items affect gameplay; suggestions are personal taste, and art may ignore them.</li>
<li><b>Bundle feedback once.</b> Collect notes from the designer, the lead and the sound designer, then send one version, rather than letting art receive five conflicting streams.</li>
<li><b>Praise specifically.</b> “The curve of the back during startup reads really clearly” tells art what to keep while fixing other parts.</li>
</ul>

<div class="deep">
<h3>Why silhouette and startup matter: a perception view</h3>
<p><b>We recognise things by outline.</b> Eyes and brain recognise a familiar object very quickly from its overall shape before noticing detail. In combat, players glance at enemies for a split second, so the outline carries most of the information. However beautiful the surface detail, it is useless if the lunging enemy's outline looks exactly like the ranged enemy's.</p>
<p><b>What stands out is seen first.</b> A spot that differs sharply from its surroundings in colour, brightness or motion “pops out” almost immediately, without active searching. That is why many games use a unique colour or a flash for the moment of warning: not for beauty, but so the eye catches it while busy elsewhere.</p>
<p><b>Reaction time has limits.</b> Simple reaction time to a visual signal in adults is usually around 200–250 ms, and slower when choosing between several responses or when tired or stressed. If an attack's startup is shorter than that plus the time the character needs to begin a dodge, players can only dodge by guessing or memorising.</p>
<p><b>Anticipation is an old animation principle.</b> Among the 12 principles of animation described by Frank Thomas and Ollie Johnston in <i>The Illusion of Life</i> (1981), anticipation is how the audience is told what is about to happen. Games use the same principle with one more layer: anticipation is <b>information players use to make decisions</b>, so its length is a design number, not just an aesthetic choice.</p>
<div class="case"><b>Case study: Team Fortress 2</b><p>In the paper “Stylization with a Purpose” (Mitchell, Francke, Eng, 2007), Valve describes how they made 9 character classes recognisable by silhouette alone: each class has a clearly different body shape and proportions, weapons are held where they are easy to see, and detail is concentrated around the chest and weapon, where eyes look most. The stylised look here isn't pure aesthetic preference but a solution to a gameplay problem: in crowded matches, identifying an opponent's class from afar decides how you respond.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Beautiful art is enough.”</b> Beautiful but unreadable means players lose without knowing why. Readability is something the designer must require, not something art will handle on its own.</li>
<li><b>“Long startups make the game slow.”</b> Long startups give attacks weight and give players decisions. A fast feel comes from short recovery and fluid player combos, not from enemy attacks you can't see coming.</li>
<li><b>“Frame counts are the animator's business.”</b> Frame counts are difficulty balance. The designer must write the desired frame counts and own them.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Realism vs readability:</b> realistic motion often has small, hard-to-read anticipation. Game attacks usually exaggerate startup beyond real life.</li>
<li><b>Root motion vs tunability:</b> root motion looks better, in-place is faster to tune. Choose based on how much the attack still needs balancing.</li>
<li><b>Number of enemy types vs depth per type:</b> on the same budget, 4 enemy types with 4 clear attacks are often worth more than 8 types with 2 near-identical attacks.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: from art brief to in-game sign-off</h3>
<ol>
<li><b>Write a one-page brief:</b> gameplay function, silhouette, scale in numbers, constraints, fixed and free parts, annotated references.</li>
<li><b>Build a grey blockout first</b> (boxes or a placeholder character) to test reach, speed and attack timing in the game. Only order real art once the blockout is fun.</li>
<li><b>Review the silhouette at the sketch stage:</b> fill it black, line it up with other enemies, view it at real on-screen size.</li>
<li><b>Write a frame table</b> (startup, active, recovery, cancel frames) before final animation; review it at the rough animation stage.</li>
<li><b>Sign off in the game, not in the art software:</b> check hitboxes match the frames, check readability in dark scenes and effect-heavy scenes.</li>
<li><b>Record the decision:</b> locked frame counts, the reason, who agreed. Next time someone wants a change, they know the cost.</li>
</ol>
<h3>Worked example: the “Coal Wolf” in the game “Ashwood”</h3>
<p>Hypothetical game: third-person ARPG “Ashwood”, 60 frames per second. The Coal Wolf is a lunging biter that teaches players to dodge on time.</p>
<table><tr><th>Item</th><th>Requirement</th></tr>
<tr><td>Function</td><td>Charges in a straight line; teaches “dodge when it drops low”</td></tr>
<tr><td>Silhouette</td><td>Long, low body; back arches up during startup; clearly different from the ranged enemy (upright)</td></tr>
<tr><td>Scale</td><td>1.1 m tall (0.6 times the 1.8 m character), 4 m lunge reach</td></tr>
<tr><td>Attack warning</td><td>Coal seams on its back glow orange from the first startup frame</td></tr>
<tr><td>Fixed / free</td><td>Fixed: low stance, glow location. Free: fur, burn marks, secondary colours</td></tr></table>
<p><b>Frame table for the lunge bite:</b></p>
<table><tr><th>Phase</th><th>Frames</th><th>Time</th></tr>
<tr><td>Startup</td><td>24</td><td>24 × 16.7 ≈ 400 ms</td></tr>
<tr><td>Active</td><td>6</td><td>≈ 100 ms</td></tr>
<tr><td>Recovery</td><td>30</td><td>500 ms</td></tr>
<tr><td>Total</td><td>60</td><td>1 second</td></tr></table>
<p><b>Can players dodge in time?</b> Reaction of about 250 ms + the character's dodge needs 3 frames to become invincible (≈ 50 ms) = 300 ms. Startup of 400 ms → 100 ms to spare. But if the first 6 startup frames look almost like standing still, the real window is only 400 − 100 = 300 ms: an exact fit, no margin left. So the brief states clearly: the coal seams must glow <b>from the very first frame</b>.</p>
<p><b>Can players punish?</b> The player's light attack hits on frame 8 (≈ 133 ms) and lasts 20 frames (≈ 333 ms). Within 500 ms of recovery, the player lands hits at 133 ms and at 333 + 133 = 466 ms → <b>2 light attacks</b>, matching the intent “punishable but not killable at once”.</p>
<p><b>Cost of one enemy (person-days, illustrative numbers):</b></p>
<table><tr><th>Step</th><th>Person-days</th></tr>
<tr><td>Concept</td><td>2</td></tr>
<tr><td>Modelling</td><td>6</td></tr>
<tr><td>Rigging</td><td>3</td></tr>
<tr><td>Animation: 12 clips × 1.5 days</td><td>18</td></tr>
<tr><td>Integration (hitboxes, effects, sounds)</td><td>3</td></tr>
<tr><td><b>Total</b></td><td><b>32</b></td></tr></table>
<p>The 12 clips are: idle, walk, run, 3 attacks, 2 hit reactions, stagger, death, spawn, turn (1+1+1+3+2+1+1+1+1 = 12).</p>
<p><b>The cost of changing the silhouette late:</b> at concept stage, a redraw takes about 1 day. After animation is done: remodel 6 + rig 3 + fix about 60% of animation (0.6 × 18 = 10.8) + re-integrate 3 = 22.8 ≈ <b>23 person-days, about 23 times more expensive</b>.</p>
<p><b>Saving through sharing:</b> add 2 wolf variants that share the rig and 3 locomotion clips: each saves 3 days of rigging + 3 × 1.5 = 4.5 days of animation = 7.5 days, so two variants save 15 person-days.</p>
<h3>Teardown: player attacks in Dark Souls</h3>
<ul>
<li><b>What happens:</b> once players press attack, they must go through most of the motion before they can dodge; swinging a heavy weapon is a real commitment.</li>
<li><b>Why it works:</b> commitment turns every button press into a risky decision, and heavy animation matches the feeling of a weighty weapon. Here the animation is the rule.</li>
<li><b>The cost:</b> newcomers find the game “slow and stiff”; the game compensates with enemy attacks that have clear startups so players can learn the rhythm.</li>
<li><b>Lesson:</b> when you discuss cancel frames, you are designing the personality of the whole combat system, not just one animation.</li>
</ul>
<h3>Common mistakes</h3>
<ul>
<li>Sending an art brief with only adjectives (“cool, scary”) and a stack of unannotated references.</li>
<li>Producing final art before testing the gameplay with a blockout.</li>
<li>Not writing scale in numbers, so at integration time the monster doesn't fit through doors.</li>
<li>Reviewing animation in the modelling software instead of in the game with the real camera and effects.</li>
<li>Giving feedback by painting over the artist's image without saying what the problem is.</li>
</ul>
<h3>Checklist before sending an art brief</h3>
<ul>
<li>The first sentence states the gameplay function</li>
<li>Scale and reach are in numbers</li>
<li>Tested with a grey blockout in the game</li>
<li>Has a frame table and active frames</li>
<li>Fixed parts and free parts are stated</li>
<li>Has a plan to check readability in worst-case conditions</li>
</ul>
</div>`,
    takeaways: [
      "Lock silhouette and scale at concept stage; changing them after animation can cost dozens of times more",
      "An art brief starts from gameplay function, with measurements, constraints and room for art to decide",
      "Startup frame count is a balance number: it must cover about 250 ms of reaction plus dodge time",
      "Give feedback about problems, at the right time, bundled once, separating must-fix from suggestions"
    ],
    exercise: "Choose an enemy from the game you are designing (or invent one). Write a one-page art brief, a frame table for its main attack, and check whether players can dodge in time and how much they can punish.",
    quiz: [
      { q: "At which step is changing a monster's silhouette cheapest?", o: ["During integration", "During animation", "At concept stage", "During rigging"], e: "At concept stage you only redraw a few sketches. Later on, every step already done on the old shape must be redone." },
      { q: "Which opening line of an art brief is best?", o: ["Charges straight; teaches dodging when it drops low", "A really cool and scary fire wolf, the scariest in the whole game", "Like the wolf in that film we saw the other day", "Red and black, with lots of spikes on its back"], e: "A good brief starts from gameplay function; the look comes after and serves the function." },
      { q: "Game at 60 fps. Enemy startup 21 frames; reaction 250 ms; dodge needs 3 frames to become invincible. How much margin do players have?", o: ["100 ms spare", "150 ms spare", "50 ms short", "50 ms spare"], e: "21 × 16.7 ≈ 350 ms. Needed: 250 + 3 × 16.7 ≈ 300 ms. About 50 ms spare, quite tight; if the first few frames are hard to read, the margin is gone." },
      { q: "Why should an attack that still needs a lot of tuning use in-place animation?", o: ["Because in-place always looks better than root motion in every case", "Because changing lunge distance only means changing a number", "Because the character doesn't need a rig at all", "Because in-place animation never has foot sliding"], e: "With root motion the distance lives inside the animation; changing it means asking the animator. In-place lets code move the character, so tuning is fast, at the cost of possible foot sliding." },
      { q: "Which piece of feedback to art is best?", o: ["Make the tail twice as big and change it to blue", "I don't like it, redo it in a different direction", "From 15 m I can't tell this is a lunging enemy", "The final looks good but let's change the silhouette"], e: "State the problem in terms of the gameplay goal and let the artist find the fix; and give silhouette feedback at the sketch stage, not after the final version." }
    ]
  },

  s05: {
    time: "50 min",
    title: "Working with audio and music: sound is information too",
    summary: "Audio isn't a decorative layer added at the end. It warns of danger, confirms actions and guides emotion. This lesson covers how to write a sound list, design music that changes with the situation, set mixing priorities and bring the sound designer in early.",
    goals: [
      "Tell apart the 3 jobs of audio in gameplay: warning, confirmation, guiding emotion",
      "Write a sound list with events, trigger conditions, priority and number of variations",
      "Design layered music that changes with the state of combat",
      "Work out a budget for simultaneous voices, memory and production time"
    ],
    body: `
<h3>Audio is gameplay information</h3>
<p>Eyes see in one direction; ears hear all around. When players are focused on an enemy in front of them, audio is the only channel telling them what's happening behind their back. So the designer must treat audio as part of the rules, with 3 main jobs:</p>
<table><tr><th>Job</th><th>Example</th><th>If missing</th></tr>
<tr><td>Warning (telegraph)</td><td>A roar before a slam, a gun cocking before a shot</td><td>Players get hit from outside their view and feel it's unfair</td></tr>
<tr><td>Confirmation (feedback)</td><td>Hit sounds, successful parry sounds, out-of-stamina sounds</td><td>Actions feel weightless; players aren't sure they did it right</td></tr>
<tr><td>Guiding emotion and atmosphere</td><td>Music building when hunted, ambient sound cutting out before danger</td><td>The game feels flat; tension can't rise</td></tr></table>
<p>One principle follows: <b>every important piece of information should have at least two channels</b>, usually visual and audio. Audio means players don't have to look everywhere at once; visuals mean players who are deaf or playing muted can still play.</p>

<h3>What a sound list looks like</h3>
<p>A sound list (or audio spec) is a table the designer and sound designer maintain together. Each row is an <b>event</b>, not a file: “monster roar warning” is one event and may contain 4 variation files.</p>
<table><tr><th>Column</th><th>What to write</th></tr>
<tr><td>Event</td><td>Short name with consistent naming: wolf_attack_warn</td></tr>
<tr><td>Trigger condition</td><td>Exactly when it plays, down to the frame or state: “first frame of the lunge startup”</td></tr>
<tr><td>Function</td><td>Warning, confirmation or atmosphere</td></tr>
<tr><td>Priority</td><td>When too many sounds play at once, which ones are kept</td></tr>
<tr><td>Variations</td><td>How many files so it doesn't repeat tiresomely (footsteps and normal slashes often need 4–8)</td></tr>
<tr><td>Positioning</td><td>Played in 3D space (direction can be heard) or straight to the ears (interface)</td></tr>
<tr><td>Feel notes</td><td>“Heavy, dry, short reverb tail”, plus reference games if any</td></tr></table>

<h3>Music that changes with the situation</h3>
<p>Game music doesn't know in advance what players will do, so it is usually made to <b>change with the situation</b> (adaptive or interactive music). Two common approaches, often combined:</p>
<ul>
<li><b>Vertical layering:</b> one piece is split into several instrument layers running in parallel. The tenser it gets, the more layers switch on: only the pad while exploring, add percussion when enemies appear, add brass for the boss.</li>
<li><b>Horizontal re-sequencing:</b> the music is split into sections and the game picks the next section based on state. It switches at musical points (end of a bar or phrase) so it doesn't cut off abruptly.</li>
</ul>
<p>The designer must give the composer a <b>list of states and transition conditions</b>, like a state diagram: which states, when to enter, when to leave, fast or slow transitions. Add one important rule: don't flip back and forth constantly. If enemies keep spotting and losing the player within 2 seconds, music jumping up and down is very annoying; there must be a wait before intensity drops.</p>

<h3>Mixing priorities</h3>
<p>When everything plays at once, nothing is clear. Mixing in games is deciding <b>what gets heard first</b>, and that is a design decision. A common order for action games:</p>
<ol>
<li>Danger warnings and important dialogue</li>
<li>Confirmation of the player's actions</li>
<li>Other enemy and weapon sounds</li>
<li>Music</li>
<li>Ambient sound</li>
</ol>
<p>Two common tools: <b>voice limits</b> (the machine can only play a certain number of channels at once; low-priority sounds are cut first) and <b>ducking</b>: when a warning sound plays, music and ambience automatically drop by a few dB so the warning stands out.</p>

<h3>Audio middleware</h3>
<p>Most game teams use audio middleware such as <b>FMOD</b> or <b>Wwise</b>, sitting between the engine and the sound files. Designers don't need to master it but should understand the main idea: game code only sends an <b>event</b> (“monster roar”) and a few <b>parameters</b> (distance, danger level 0–100). The sound designer decides inside that software which file an event plays, how variations work, how music layers change with parameters. That lets them tune audio without waiting for programmers. The designer's job is to agree on <b>event and parameter names</b> from the start.</p>

<h3>When to bring audio in: as early as possible</h3>
<ul>
<li><b>The very first prototype needs placeholder sounds.</b> A silent sword swing feels completely wrong; you'll tune the wrong numbers because sound is missing.</li>
<li><b>Invite the sound designer to the meeting where mechanics are locked.</b> They often see right away where a sound could warn instead of adding more interface.</li>
<li><b>Budget time for integrating audio into the game</b>, not just for making files. Hooking up, setting volumes and testing in real scenes often takes as long as making the files.</li>
<li><b>Don't lock the length of cutscenes or animations before calling audio.</b> Music and sound effects need to know the timing early to line up.</li>
</ul>

<div class="deep">
<h3>Why audio holds players: a perception view</h3>
<p><b>Ears never sleep.</b> Hearing doesn't require turning your head, so sound is the natural alarm channel for humans. Reaction to sound is usually a little faster than reaction to visuals, so warning sounds give players extra precious time exactly when they need it most.</p>
<p><b>Picking one sound out of many.</b> The “cocktail party” effect was described by Colin Cherry in 1953: among many streams of sound, we can still focus on one, and still jump when we hear our own name. In games this means danger warnings need their “own space” in timbre or pitch, and players must learn them like a name. A warning that blends in with normal slashes will be filtered out by the brain.</p>
<p><b>Learning by association.</b> When a sound always comes before a danger, players gradually react to the sound before they even see the danger. To use this, the sound must be <b>consistent</b>: same danger, same sound, every time. Changing a warning sound midway erases the lesson already taught.</p>
<p><b>Silence creates tension.</b> In horror games, ambient sound suddenly stopping is often scarier than a scream, because players understand “something has changed” and fill the gap with their imagination.</p>
<div class="case"><b>Case study: The Last of Us and Left 4 Dead</b><p>In The Last of Us, the blind enemy type called the Clicker makes a constant clicking noise. The sound is both atmosphere and information: players know where Clickers are without seeing them, and understand the rule “it locates you by sound” without any tutorial panel. In Left 4 Dead, each special infected has its own recognisable sound, such as the Witch's crying, telling the whole team what is coming and how to respond. Both games show the same thing: a good sound is a rule of play taught through the ears.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Audio comes last, when the game is done.”</b> By then it's too late to use audio as information; things that should have been warned by sound have been replaced with cluttered interface.</li>
<li><b>“The more epic the music, the better.”</b> Constantly loud, dense music masks attack warnings and tires players out. Contrast between quiet and dense is what creates climaxes.</li>
<li><b>“One file per action is enough.”</b> The exact same sound on every footstep or slash quickly gets tiresome and feels “fake”.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Realism vs clarity:</b> real-world sounds blend together. Games usually exaggerate important sounds and lower minor ones, even though that is less “real”.</li>
<li><b>Number of variations vs memory:</b> more variations sound more natural but cost memory and production time.</li>
<li><b>Fast-reacting vs seamless music:</b> switching the moment the state changes is accurate information but can sound abrupt; waiting for the end of a phrase is smooth but slow.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: doing the audio for a feature</h3>
<ol>
<li><b>List the information players need</b> in that feature; mark which information needs a sound warning.</li>
<li><b>Write the sound event list:</b> event, trigger condition, function, priority, variations, positioning, feel notes.</li>
<li><b>Agree event and parameter names</b> with programmers and the sound designer.</li>
<li><b>Put placeholder sounds into the prototype</b> from the start, then replace them gradually with real ones.</li>
<li><b>Write the music state diagram:</b> states, entry and exit conditions, wait time before dropping intensity.</li>
<li><b>Test with visuals off and with sound off:</b> close your eyes and listen for 30 seconds to see if you can tell what's happening; mute and see whether any information only exists in sound.</li>
</ol>
<h3>Worked example: the audio for the horror puzzle game “Deep Well”</h3>
<p>Hypothetical game: the player climbs down an abandoned mine shaft, hunted by “the Listener”, a blind creature that finds prey by sound. Each time the player runs or drops something, noise rises; the Listener moves toward the sound.</p>
<p><b>Excerpt from the event list:</b></p>
<table><tr><th>Event</th><th>Trigger condition</th><th>Function</th><th>Priority</th><th>Variations</th></tr>
<tr><td>listener_turn</td><td>The Listener hears a sound and turns toward it, 600 ms before lunging</td><td>Warning</td><td>1</td><td>3</td></tr>
<tr><td>footstep_stone</td><td>Every step on stone; twice as loud when running</td><td>Confirmation and warning of your own noise</td><td>2</td><td>6</td></tr>
<tr><td>water_drip</td><td>Randomly every 4–9 seconds; stops completely when the Listener is within 10 m</td><td>Atmosphere and danger warning through silence</td><td>5</td><td>4</td></tr></table>
<p><b>Music state diagram (vertical layering):</b></p>
<table><tr><th>State</th><th>Entered when</th><th>Layers on</th></tr>
<tr><td>Explore</td><td>The Listener is further than 30 m</td><td>Low pad</td></tr>
<tr><td>Suspicion</td><td>The Listener is within 30 m and searching</td><td>+ high strings, very quiet</td></tr>
<tr><td>Hunted</td><td>The Listener lunges toward the player</td><td>+ percussion, fast rhythm</td></tr>
<tr><td>Aftermath</td><td>Lost track for 8 seconds straight</td><td>Percussion off at phrase end; back to Explore after 20 seconds</td></tr></table>
<p><b>Budget of 32 simultaneous voices:</b> music 4 layers + ambience 6 + player 6 + enemies 10 + interface 2 + dialogue 2 + reserve 2 = <b>32</b>. When exceeded, ambient sounds (priority 5) are cut first.</p>
<p><b>Ducking:</b> when listener_turn plays, music and ambience drop 6 dB for 1 second so the warning stands out.</p>
<p><b>Files and production time (illustrative numbers):</b> 8 creature types × 5 events × 4 variations = <b>160 files</b>. About 20 minutes each to make and tune: 160 × 20 = 3,200 minutes ≈ 53.3 hours ≈ <b>6.7 working days</b> of 8 hours, not counting integration.</p>
<p><b>Memory:</b> each file averages 1.5 seconds, mono, 48,000 samples/second, 2 bytes per sample → 48,000 × 2 × 1.5 = 144,000 bytes. 160 files × 144,000 = 23,040,000 bytes ≈ <b>23 MB</b> uncompressed; compressed about 10 times, that's ≈ 2.3 MB.</p>
<p><b>Reaction check:</b> the turn sound plays 600 ms before the lunge. Players need to recognise it (about 200 ms) and start hiding (about 300 ms) = 500 ms, leaving 100 ms spare. Cutting it to 400 ms for more difficulty means players only escape if they anticipate, so keep 600 ms on normal difficulty.</p>
<h3>Teardown: special infected warnings in Left 4 Dead</h3>
<ul>
<li><b>What happens:</b> each special infected type has its own sound, heard before it is seen.</li>
<li><b>Why it works:</b> all 4 players receive the same information at the same moment without looking in one direction, so they can react as a team.</li>
<li><b>The cost:</b> the sound designer must keep those sounds clearly distinct in timbre, and warnings must always win priority during chaos.</li>
<li><b>Lesson:</b> in multiplayer games, warning sounds are shared team information; design them like a language.</li>
</ul>
<h3>Common mistakes</h3>
<ul>
<li>The sound list lists files, not events and trigger conditions.</li>
<li>Danger warnings share the timbre of normal slashes and get masked.</li>
<li>Music changes state constantly because there is no wait time.</li>
<li>Important information exists only in sound, so muted or deaf players can't play.</li>
<li>Calling the sound designer once content is already locked.</li>
</ul>
<h3>Audio checklist for a feature</h3>
<ul>
<li>Every danger has its own consistent, high-priority warning sound</li>
<li>Every main action has a confirmation sound</li>
<li>Important information also has a visual channel</li>
<li>The event list has trigger conditions, priority and variations</li>
<li>The music state diagram has wait times</li>
<li>Simultaneous voices and memory have been worked out</li>
</ul>
</div>`,
    takeaways: [
      "Audio has 3 jobs: warning, confirmation and guiding emotion; important information should have both visual and audio",
      "A sound list lists events with trigger conditions, priority and variations, not just files",
      "Adaptive music needs a clear state diagram and wait times so it doesn't jump constantly",
      "Put placeholder audio in the first prototype and invite the sound designer when mechanics are locked"
    ],
    exercise: "Choose one fight or stretch of play from your game. Write a list of 8–10 sound events with all columns, a music state diagram with 3–4 states, and work out the budget of simultaneous voices.",
    quiz: [
      { q: "Why are attack warning sounds especially important in action games?", o: ["Because sound is always cheaper than visuals", "Because they warn of danger outside the view", "Because players like loud music", "Because the engine requires every action to have a sound"], e: "Eyes see one direction, ears hear all around. Sound tells players about danger behind them or off-screen." },
      { q: "What should each row in a sound list be?", o: ["One finished sound file", "One background track for a level", "One general note about the feel of the level", "One event with its trigger condition"], e: "One event may contain several variation files; trigger conditions, priority and variations are what's needed to make and hook it up correctly." },
      { q: "Enemies keep spotting and losing the player. What should the music do?", o: ["Wait a while before dropping intensity", "Change state every time track is lost", "Stop the music until the level ends", "Play louder to get the player's attention"], e: "Without a wait time, music jumps up and down constantly, which is very annoying. Wait a few seconds and switch at a musical point." },
      { q: "Budget of 32 voices: music 4, ambience 6, player 6, interface 2, dialogue 2, reserve 2. How many are left for enemies?", o: ["8 voices", "12 voices", "10 voices", "14 voices"], e: "4 + 6 + 6 + 2 + 2 + 2 = 22; 32 − 22 = 10 voices for enemies." },
      { q: "What does middleware like FMOD or Wwise help a game team do?", o: ["Compose music instead of the composer", "Let sound designers tune; code only sends events", "Cut the game's install size in half", "Replace all mixing and volume work inside the game itself"], e: "Code sends events and parameters; the sound designer decides in that software what plays, how variations work and how music changes, without waiting for programmers." }
    ]
  },

  s06: {
    time: "50 min",
    title: "Working with programming: technical limits and the cost of every idea",
    summary: "Every design idea spends part of each frame's time, memory and network bandwidth. This lesson covers the frame budget, which design choices are expensive, how networking affects the sense of fairness, how to write specs programmers can estimate, and technical debt.",
    goals: [
      "Work out the frame budget at 60 and 30 frames per second and split it across systems",
      "Recognise design choices that cost CPU, GPU and memory, and ways to cut cost without players noticing",
      "Explain network latency, server authority, client prediction and rollback, and how they change design",
      "Write specs with numbers, edge cases and acceptance criteria so programmers can estimate them"
    ],
    body: `
<h3>The frame budget</h3>
<p>At 60 frames per second, each frame has only 1000 ÷ 60 ≈ <b>16.7 ms</b>. At 30 frames it has ≈ <b>33.3 ms</b>. In that time the machine must read button presses, run enemy artificial intelligence (AI), compute physics, update animation, play audio and draw the image. Go over budget even slightly and the frame is late; players see stutter.</p>
<p>The machine has three main resources, each running out in its own way:</p>
<table><tr><th>Resource</th><th>Handles</th><th>Designs that make it expensive</th></tr>
<tr><td>CPU (main processor)</td><td>Rules, AI, physics, animation, preparing draw commands</td><td>Many enemies at once, heavy AI computation, many physics objects, ragdolls</td></tr>
<tr><td>GPU (graphics processor)</td><td>Drawing pixels, lighting, shadows, effects</td><td>Many shadow-casting lights, stacked transparent effects, high resolution</td></tr>
<tr><td>Memory</td><td>Holding the images, sounds and maps in use</td><td>Many different enemy types in one scene, large textures, seamless maps with no loading screens</td></tr></table>
<p>Another common number is the <b>draw call</b>: each group of objects with its own material usually needs one draw command, and the CPU must prepare each one. A room with 300 decorative props in different materials can cost more than one very beautiful boss.</p>

<h3>Which designs are expensive, and how to cut the cost</h3>
<ul>
<li><b>Enemy count:</b> each one has AI, animation, collision. How to cut: distant enemies update AI less often and use simpler animation; limit how many can attack at once (the rest circle and wait), which is both lighter on the machine and easier to play.</li>
<li><b>Physics:</b> everything breakable looks great, but each fragment is an object to compute. How to cut: debris disappears after a few seconds; only objects that matter to gameplay get real physics.</li>
<li><b>Draw distance and seamless maps:</b> an open world with no loading screens must stream data from disk before the player arrives. The player's maximum travel speed decides how far ahead it must load.</li>
<li><b>Effects:</b> many layers of transparent effects stacked on the same spot of the screen are the biggest GPU cost in crowded fights.</li>
</ul>
<p>The common thread: <b>players don't see the cost, only the result.</b> Ask programmers “how much does this cost, and is there a cheaper way that feels the same?” before locking it.</p>

<h3>Networked games: latency changes design</h3>
<p>A signal going from the player's machine to the server and back takes a time called <b>round-trip time</b> (ping), usually tens to hundreds of ms. There's no way to remove that latency, only ways to hide it. Four ideas to grasp:</p>
<table><tr><th>Idea</th><th>In plain words</th><th>Effect on design</th></tr>
<tr><td>Server authority</td><td>The final result (hit or miss, who dies) is computed by the server, which doesn't trust players' machines</td><td>Prevents cheating, but everything must wait for the server to confirm</td></tr>
<tr><td>Client prediction</td><td>The player's machine performs their own action immediately, then corrects it if the server disagrees</td><td>Your own character feels instant; occasionally you get “snapped back” when the guess was wrong</td></tr>
<tr><td>Interpolation</td><td>Other players and enemies are drawn slightly delayed so their motion is smooth</td><td>You always see others at a slightly old position</td></tr>
<tr><td>Lag compensation and rollback</td><td>The server rewinds time to check where the target was when you fired; fighting games rewind and recompute a few frames when a late button press arrives</td><td>Shooters feel it's fair; the person shot sometimes feels “I was already in cover and still died”</td></tr></table>
<p>Consequences for designers:</p>
<ul>
<li><b>Who wins when the two sides see different things?</b> Favouring the shooter or the dodger is a design decision about fairness, not just a technical one. Usually the maximum rewind must be capped.</li>
<li><b>Attacks that need ultra-fast reactions are hard to make fair online.</b> A 2–3 frame parry window is fun offline; online at 150 ms it's a lottery. Multiplayer games usually need longer startups and wider windows.</li>
<li><b>Anything that must be synchronised costs bandwidth.</b> Ragdolls, debris, slow projectiles: whatever affects the rules must be synchronised; whatever is just for looks can be computed by each machine on its own.</li>
</ul>

<h3>Writing specs programmers can estimate</h3>
<p>Programmers can't estimate “the character parries smoothly”. They can estimate when a spec has:</p>
<ol>
<li><b>A one-sentence goal:</b> what this feature makes players feel, what problem it solves.</li>
<li><b>Rules in numbers:</b> how many frames in the window, how much damage, how long the cooldown.</li>
<li><b>Edge cases:</b> what if two attacks arrive at once, can you parry while falling, who decides when the network lags.</li>
<li><b>Tuning knobs:</b> the numbers the designer wants to tune without asking a programmer.</li>
<li><b>Dependencies:</b> which animations, which sounds, which systems must come first.</li>
<li><b>Acceptance criteria:</b> how to test it so it counts as done.</li>
<li><b>Out of scope:</b> what is deliberately not done in this version.</li>
</ol>

<h3>Technical debt</h3>
<p><b>Technical debt</b> is shortcuts taken to hit a deadline: hard-coding a number, copying code for a new enemy instead of making it shared. Like money debt, it accrues interest: every later change is slower and more bug-prone. Designers create more debt than they think, for example “just a hack for the demo” that then stays forever. A good way to work: accept debt consciously, write it down, and set aside a share of time with programmers each cycle to pay it back.</p>

<div class="deep">
<h3>Why technical limits affect feel: a perception view</h3>
<p><b>The “instant” threshold.</b> Jakob Nielsen (1993) summarised that a response within about 0.1 seconds makes users feel the system reacts instantly. In action games players are even more sensitive about their own character: the delay between a button press and movement adds up from many places (input reading, processing, rendering, the display), and as that total grows, controls feel “heavy, sluggish”.</p>
<p><b>Steady matters more than fast.</b> Players adapt to a stable rhythm. A game running a steady 30 frames is often more comfortable than one jumping constantly between 40 and 60, because the brain predicts motion from the rhythm and each break is a “stumble”.</p>
<p><b>Players blame the game.</b> When they die because of network latency, players don't think “high ping”, they think “the game cheated me”. Feeling treated unfairly makes people quit faster than simply losing. So deciding who gets priority when two screens disagree is a psychological decision.</p>
<div class="case"><b>Case study: Overwatch and “favour the shooter”</b><p>In the talk “Overwatch Gameplay Architecture and Netcode” (GDC 2017), Timothy Ford described how the game uses client prediction for instant control and server authority for fairness. In a 2016 developer update video on netcode, Blizzard (Timothy Ford and Philip Orwig) explained that Overwatch chose to favour the shooter: if your crosshair is on the target on your screen, the shot counts, even if on the opponent's machine they already reached cover. The result is that the person shot sometimes feels they “died behind a wall”, so the rewind window must be capped. It is a clear example: technical limits force designers to choose who gets to feel the game is fairer.</p></div>
<h3>Common misconceptions</h3>
<ul>
<li><b>“Machines are powerful now, no need to worry.”</b> More powerful machines mean players expect more: higher resolution, more enemies, bigger worlds. The budget is always tight.</li>
<li><b>“Networking is the programmers' job.”</b> Dodge windows, parry windows and who wins when two attacks land together all change with latency. Those are rules.</li>
<li><b>“Bad estimates mean slow programmers.”</b> Most bad estimates come from specs missing edge cases and requirements changing midway.</li>
</ul>
<h3>Trade-offs</h3>
<ul>
<li><b>Quantity vs quality:</b> 60 simple enemies or 15 smart ones. Either can be right, depending on the feel you want.</li>
<li><b>Frame rate vs looks:</b> action games usually prioritise 60 frames; slow narrative games may choose 30 frames to look better.</li>
<li><b>Fairness for the shooter vs the dodger:</b> both can't see things fully correctly; you can only choose and limit the damage.</li>
</ul>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process: putting an idea through a technical check</h3>
<ol>
<li><b>Ask early, before promising anyone:</b> take the rough idea to programmers and ask “which part is most expensive, which is riskiest?”.</li>
<li><b>Write down the maximums:</b> the most enemies, the most effects, the fastest travel speed, in the worst case.</li>
<li><b>Split the frame budget</b> with programmers across systems, keeping a reserve.</li>
<li><b>If networked:</b> lock what the server decides, what the client predicts, who is favoured when they disagree, and the maximum rewind.</li>
<li><b>Write the spec with all 7 parts</b> and break the work down with programmers for estimation.</li>
<li><b>Test the worst case</b> on the weakest supported machine, with simulated network latency.</li>
</ol>
<h3>Worked example: the co-op game “Marsh Hunters”</h3>
<p>Hypothetical game: an ARPG where 4 players hunt large monsters together online, targeting 60 frames per second.</p>
<p><b>Splitting the 16.7 ms CPU budget (illustrative numbers):</b></p>
<table><tr><th>System</th><th>ms</th></tr>
<tr><td>Rules and characters</td><td>3.0</td></tr>
<tr><td>Enemy AI</td><td>2.5</td></tr>
<tr><td>Physics</td><td>2.0</td></tr>
<tr><td>Animation</td><td>2.5</td></tr>
<tr><td>Audio</td><td>1.0</td></tr>
<tr><td>Preparing draw calls</td><td>3.0</td></tr>
<tr><td>Reserve</td><td>2.7</td></tr>
<tr><td><b>Total</b></td><td><b>16.7</b></td></tr></table>
<p><b>The AI problem:</b> each enemy costs 0.05 ms per update. The designer wants 60 of them. Updating all of them every frame: 60 × 0.05 = <b>3.0 ms</b>, over the 2.5 ms budget. The fix: 20 nearby enemies update every frame (20 × 0.05 = 1.0 ms), 40 distant ones update every 4 frames, spread evenly across frames (40 × 0.05 ÷ 4 = 0.5 ms) → <b>1.5 ms</b>, with 1 ms to spare. Distant enemies react about 4 × 16.7 ≈ 67 ms later, which players barely notice.</p>
<p><b>The streaming problem:</b> each map cell is 100 m wide and takes 4 seconds to load. Mounts run at 20 m/second → in 4 seconds they cover 80 m, less than 100 m, so loading keeps up. Add a speed-boost skill to 30 m/second → 120 m, over 100 m, and players will see scenery pop in late. The speed-boost idea must come with faster loading or loading further ahead.</p>
<p><b>The memory problem:</b> one 2048 × 2048 texture at 4 bytes per pixel = 16,777,216 bytes = <b>16 MiB</b> uncompressed. Compressed to 1 byte per pixel it's 4 MiB, plus the smaller copies (mipmaps, about one third more) ≈ 5.3 MiB. Each enemy type has 3 such textures ≈ 16 MiB, so a scene with 12 different enemy types costs about 192 MiB just for enemy textures. That is why the number of enemy types per area is limited.</p>
<p><b>The network problem:</b> round-trip time 120 ms → about 60 ms one way. The server updates 30 times a second (33.3 ms each), and other entities are drawn 2 updates behind for smoothness = 66.7 ms. So the boss you see is about 60 + 66.7 = <b>126.7 ms</b> behind reality. A boss attack with 400 ms startup → the real window is 400 − 126.7 = 273.3 ms, minus 50 ms to start a dodge leaves 223.3 ms, <b>below</b> a reaction of about 250 ms. Two fixes: raise startup to 500 ms online (leaving 323.3 ms), or let the player's machine decide dodges against monsters (favour the dodger, which suits co-op since no human opponent loses out).</p>
<p><b>Spec excerpt “Dodging online”:</b> goal: if a player dodges on their screen, they are not hit · rule: the client reports a successful dodge, the server accepts it if the discrepancy is no more than 150 ms · edge case: if the discrepancy exceeds 150 ms, it counts as a hit and a notice is shown · tuning knob: the 150 ms threshold · acceptance: simulate 200 ms round trip; 10 on-screen correctly timed dodges all avoid the hit.</p>
<h3>Teardown: rollback in fighting games</h3>
<ul>
<li><b>What happens:</b> with rollback (popularised by Tony Cannon's GGPO), your machine reacts immediately to your input and guesses the opponent's; when the real input arrives late, the game rewinds a few frames and recomputes.</li>
<li><b>Why it works:</b> your own controls are always instant, so it feels like playing side by side; only the opponent occasionally “jumps” a little.</li>
<li><b>The cost:</b> the game must recompute several frames within one frame, so the logic must be very light and separate from rendering; attack design must also tolerate the first few frames being rewound.</li>
<li><b>Lesson:</b> one big technical decision can be what makes a whole genre playable online; designers need to know it exists to ask for the right thing.</li>
</ul>
<h3>Common mistakes</h3>
<ul>
<li>Promising the whole team “100 enemies in this fight” before asking programmers.</li>
<li>Adding a speed-boost skill without thinking about map streaming.</li>
<li>Designing a 2-frame parry window for an online game.</li>
<li>A spec with only feelings, no numbers, no edge cases.</li>
<li>Calling every shortcut “temporary” while nobody writes it down to pay back.</li>
</ul>
<h3>Technical checklist for a feature</h3>
<ul>
<li>Asked programmers about cost and risk before locking</li>
<li>Has maximum numbers for the worst case</li>
<li>Has a frame budget with a reserve</li>
<li>If online: clear who decides, who is favoured, maximum rewind</li>
<li>The spec has all 7 parts</li>
<li>Technical debt is recorded with a plan to pay it back</li>
</ul>
</div>`,
    takeaways: [
      "Each frame has only about 16.7 ms at 60 fps (33.3 ms at 30); every idea spends part of that",
      "Many enemies, lots of physics, heavy effects, fast travel through seamless worlds all have a price; ask for a cheaper way that feels the same",
      "Network latency can't be removed, only hidden; choosing who is favoured when two screens disagree is a design decision",
      "Specs with numbers, edge cases, tuning knobs and acceptance criteria are what let programmers estimate correctly"
    ],
    exercise: "Choose a feature in your game. Write down the maximum numbers for the worst case, estimate how many ms it costs given a per-unit cost, and write a spec with all 7 parts. If the game is online, state who decides and who is favoured.",
    quiz: [
      { q: "At 30 frames per second, how much time does each frame have?", o: ["16.7 ms", "60 ms", "8.3 ms", "33.3 ms"], e: "1000 ÷ 30 ≈ 33.3 ms. At 60 frames it's 16.7 ms; at 120 frames it's 8.3 ms." },
      { q: "Each enemy costs 0.05 ms of AI. 20 nearby enemies update every frame, 40 distant ones every 4 frames. What's the average cost per frame?", o: ["3.0 ms", "1.5 ms", "1.0 ms", "2.5 ms"], e: "20 × 0.05 = 1.0 ms; 40 × 0.05 ÷ 4 = 0.5 ms; total 1.5 ms." },
      { q: "What is the cost of “favour the shooter” in an online shooter?", o: ["Shooters feel they miss far more often than before", "The server no longer has to decide anything", "The person shot sometimes dies behind cover", "The game can no longer run at 60 frames"], e: "The server rewinds to judge by the shooter's screen, so the person shot may already have been in cover on their own screen. That's why the rewind must be capped." },
      { q: "Map cells are 100 m and take 4 seconds to load. Which speed makes scenery appear late?", o: ["30 m/second", "20 m/second", "15 m/second", "25 m/second"], e: "30 × 4 = 120 m, over 100 m. 25 × 4 = 100 m is an exact fit; the lower speeds all keep up." },
      { q: "Which spec is easiest for programmers to estimate?", o: ["Parrying must feel really smooth and satisfying", "Parrying should be like that famous game", "Parrying is fast, pretty, with cool effects", "8-frame window, with edge cases listed"], e: "Concrete numbers and edge cases tell programmers exactly what to build; adjectives and vague comparisons can't be estimated." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
Object.assign(GD_EN.practice, {
  s04: {
    ex: { title: "An art brief for the “Coal Wolf” on one page", html: `
<p><b>Function:</b> charges in a straight line, teaches players to dodge when it drops low.</p>
<p><b>Silhouette and scale:</b> long, low body, 1.1 m tall (0.6 times the character), 4 m lunge reach; back arches up during startup.</p>
<p><b>Attack warning:</b> coal seams on its back glow orange from the first startup frame.</p>
<ul><li>Startup 24 frames (≈ 400 ms) · active 6 frames (≈ 100 ms) · recovery 30 frames (500 ms)</li>
<li>Reaction 250 ms + dodge 50 ms = 300 ms, 100 ms spare</li>
<li>Recovery 500 ms: players can punish with 2 light attacks</li>
<li>Cost ≈ 32 person-days; changing the silhouette after animation ≈ 23 person-days</li></ul>` },
    steps: [
      "Write the enemy's gameplay function in one sentence",
      "Note silhouette, scale in numbers, reach, fixed and free parts",
      "Build a frame table for the main attack and check whether players can dodge in time and how many hits they can punish with",
      "Estimate cost per step and work out the cost of a late silhouette change",
      "Write 3 sample feedback notes about goals for the sketch"
    ],
    fields: [["Function and silhouette", "", 3], ["Scale, reach, fixed / free parts", "", 3], ["Frame table and reaction check", "", 5], ["Cost and 3 sample feedback notes", "", 4]],
    check: ["The first sentence states function, not look", "Scale and reach have numbers", "Startup covers about 250 ms of reaction plus dodge time", "Has a cost table and the cost of late changes", "Feedback states problems without dictating fixes"]
  },
  s05: {
    ex: { title: "The audio of “Deep Well” in brief", html: `
<p><b>Information to warn by sound:</b> the Listener has heard me · how much noise I'm making · the Listener is close.</p>
<ul><li>listener_turn · 600 ms before the lunge · warning · priority 1 · 3 variations</li>
<li>footstep_stone · every step, twice as loud when running · confirmation · priority 2 · 6 variations</li>
<li>water_drip · every 4–9 seconds, stops when the Listener is within 10 m · atmosphere · priority 5 · 4 variations</li></ul>
<p><b>Music:</b> Explore → Suspicion (within 30 m) → Hunted (lunging) → Aftermath (lost track for 8 seconds, back to Explore after 20 seconds).</p>
<p><b>Budget:</b> 32 voices = music 4 + ambience 6 + player 6 + enemies 10 + interface 2 + dialogue 2 + reserve 2. 160 files ≈ 6.7 working days, ≈ 23 MB uncompressed.</p>` },
    steps: [
      "List the information players need and mark which needs sound",
      "Write 8–10 sound events with all columns",
      "Draw a music state diagram with 3–4 states and wait times",
      "Split the simultaneous voice budget and work out file count and production time",
      "Test by listening with eyes closed and playing muted; note the information lost"
    ],
    fields: [["Information to warn by sound", "", 3], ["Event list (event · condition · function · priority · variations)", "", 6], ["Music state diagram", "", 4], ["Voice budget, file count, production time", "", 3]],
    check: ["Every danger has its own warning sound with high priority", "The list lists events, with trigger conditions", "Music has a wait time before dropping", "The voice budget adds up to the total", "Important information also has a visual channel"]
  },
  s06: {
    ex: { title: "Technical check for “Marsh Hunters”", html: `
<p><b>CPU budget 16.7 ms:</b> rules 3.0 · AI 2.5 · physics 2.0 · animation 2.5 · audio 1.0 · draw calls 3.0 · reserve 2.7.</p>
<ul><li>AI for 60 enemies: 20 nearby every frame (1.0 ms) + 40 distant every 4 frames (0.5 ms) = 1.5 ms</li>
<li>Streaming: 20 m/second × 4 seconds = 80 m &lt; 100 m, keeps up; at 30 m/second it's 120 m, doesn't</li>
<li>Network: display delay 60 + 66.7 = 126.7 ms; 400 ms startup leaves 223.3 ms after the 50 ms dodge, not enough</li>
<li>Fix: 500 ms startup online, or the client decides dodges (accepting up to 150 ms discrepancy)</li></ul>` },
    steps: [
      "Write down the feature's maximum numbers in the worst case",
      "Split the frame budget and compute the cost; find ways to cut it if over",
      "If online: note who decides, who is favoured, and compute the remaining reaction window",
      "Write a spec with all 7 parts",
      "Record the shortcuts accepted and a plan to pay back the debt"
    ],
    fields: [["Maximum numbers and estimated cost", "", 4], ["Ways to cut cost while keeping the feel", "", 3], ["Network: who decides, who is favoured, remaining window", "", 4], ["7-part spec (summary)", "", 6]],
    check: ["Has maximum numbers and ms calculations", "The total budget doesn't exceed 16.7 ms (or 33.3 ms)", "Display delay and reaction window are worked out if online", "The spec has edge cases and acceptance criteria", "Technical debt is recorded"]
  }
});

GD_EN.fieldHelp = GD_EN.fieldHelp || {};
Object.assign(GD_EN.fieldHelp, {
  s04: [
    ["What does this enemy teach players? Filled in black, how does it differ from other enemies?", "A shield enemy that teaches attacking from behind. Silhouette: a shield bigger than half its body, upright stance, clearly different from the low lunging enemy."],
    ["How tall is it relative to the character? How far does it reach? What can't art change, and what is free?", "2.2 m tall (about 1.2 times the character), shield bash reaches 2 m. Fixed: shield covers the front, back is exposed. Free: shield pattern, armour, secondary colours."],
    ["How many frames for startup, active, recovery? Does 250 ms reaction plus dodge time fit? How many hits can players punish with?", "Shield bash: startup 30 frames (500 ms), active 6 (100 ms), recovery 36 (600 ms). Needs 250 + 50 = 300 ms, 200 ms spare. Recovery of 600 ms allows 2 light attacks (hitting at 133 ms and 466 ms)."],
    ["How many person-days per step? What does a silhouette change after animation cost? Which feedback states the problem instead of dictating?", "Concept 2, modelling 6, rig 3, animation 10 × 1.5 = 15, integration 3 → 29. Late change ≈ 6 + 3 + 9 + 3 = 21. Feedback: “From 10 m I can't see the exposed back”; “In startup, the raised shield arm doesn't show in the first frame”."]
  ],
  s05: [
    ["What do players need to know that they can't always see?", "The boss is about to slam the ground · I just parried successfully · stamina is about to run out · there's a small monster behind me."],
    ["Exactly when does each event play? What priority? How many variations?", "boss_slam_warn · first frame of startup · warning · priority 1 · 2 variations\nparry_success · frame the parry lands · confirmation · priority 2 · 4 variations\nheavy_breath · stamina below 20% · confirmation · priority 3 · 3 variations"],
    ["Which music states are there? When do they start and end? How long to wait before dropping?", "Normal (pad) → Combat (add percussion when enemies are within 15 m) → Boss phase 2 (add brass when boss health is below 50%). Drop only after 6 seconds with no enemies, switching at the end of a phrase."],
    ["How are simultaneous voices split? How many files, how long to make?", "24 voices: music 3, ambience 4, player 5, enemies 8, interface 2, reserve 2 = 24. 5 monster types × 4 events × 3 variations = 60 files × 20 minutes = 1,200 minutes = 20 hours = 2.5 working days."]
  ],
  s06: [
    ["In the worst case, how many things happen at once? What does each cost?", "Boss fight: 1 boss + 12 small monsters + 4 players. AI 0.05 ms each → 13 × 0.05 = 0.65 ms. Effects: at most 30 particle systems at once."],
    ["Is there a cheaper way that players won't notice?", "Small monsters beyond 25 m update AI every 3 frames; debris disappears after 4 seconds; only 3 monsters may attack at once."],
    ["What does the server decide? What does the client predict? Who is favoured on disagreement? How much reaction window is left?", "The server decides damage and boss health. The client predicts movement and decides dodges itself (accepting 150 ms discrepancy). Round trip 100 ms: display delay 50 + 66.7 = 116.7 ms; a 500 ms startup leaves 383.3 ms."],
    ["Goal, rules in numbers, edge cases, tuning knobs, dependencies, acceptance, out of scope?", "Goal: timed parries feel satisfying · rules: 8-frame window, boss stunned 1.5 seconds · edge: two attacks on the same frame, parry the first · knobs: window, stun time · dependencies: parry animation, parry sound · acceptance: 10 parries on the right frame all succeed · out of scope: parrying projectiles."]
  ]
});

GD_EN.references = GD_EN.references || {};
Object.assign(GD_EN.references, {
  s04: {
    play: ["Team Fortress 2 (9 classes readable by silhouette)", "Dark Souls (player attack animation as commitment)", "Hollow Knight (clear boss startups, readable in 2D)"],
    read: ["The Illusion of Life – Frank Thomas, Ollie Johnston (the anticipation principle)", "The Animator's Survival Kit – Richard Williams (timing and frame spacing)", "Stylization with a Purpose: The Illustrative World of Team Fortress 2 – Mitchell, Francke, Eng (NPAR 2007)"]
  },
  s05: {
    play: ["The Last of Us (the Clicker's clicking is a rule)", "Left 4 Dead (each special infected has its own warning sound)", "Inside (sound and silence guide emotion with almost no music)"],
    read: ["Game Sound – Karen Collins (MIT Press, 2008)", "Writing Interactive Music for Video Games – Michael Sweet (2014)", "The official FMOD and Wwise documentation (events, parameters, adaptive music)"]
  },
  s06: {
    play: ["Overwatch (favour the shooter online)", "A fighting game with rollback online play (to feel how latency is hidden)", "An open-world game with fast mounts (watch distant scenery appear while riding fast)"],
    read: ["Game Engine Architecture – Jason Gregory (the game loop, frame budgets)", "Game Programming Patterns – Robert Nystrom (free web edition)", "Latency Compensating Methods in Client/Server In-game Protocol Design and Optimization – Yahn Bernier (GDC 2001)", "Overwatch Gameplay Architecture and Netcode – Timothy Ford (GDC 2017)"]
  }
});
