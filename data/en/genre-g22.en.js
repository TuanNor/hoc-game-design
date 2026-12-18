// English content: genre lesson g22 "Rhythm and music", with practice, guided exercise and further reading.
window.GD_EN = window.GD_EN || {};

GD_EN.genres = GD_EN.genres || {};
Object.assign(GD_EN.genres, {
  g22: {
    time: "50 min",
    title: "Rhythm and music",
    summary: "Rhythm games make players press exactly when the music calls. This lesson walks through the niches from note highways to rhythm combat, how to set judgement windows in milliseconds, calibrate audio latency, chart notes, split difficulty tiers, and what to know about music licensing.",
    goals: [
      "Tell apart the niches of rhythm games and the core rule of each",
      "Set judgement windows (perfect, great, good) in milliseconds and check they don't overlap",
      "Design a latency calibration step and chart notes for 3–4 difficulty tiers",
      "Name the licensing risks of using existing music"
    ],
    body: `
<h3>Niche map</h3>
<p>A rhythm game is a game where <b>when</b> you press matters more than where you press: the music is the clock and the player is the musician. This family has niches that differ at the root:</p>
<table><tr><th>Niche</th><th>What is different (loop, rule)</th><th>Reference games</th></tr>
<tr><td>Note highway</td><td>Notes travel down lanes to a hit line; press the right key at the right moment; score and combo</td><td>Guitar Hero, Beatmania IIDX</td></tr>
<tr><td>On-screen tap targets</td><td>Notes appear anywhere and must be aimed at and clicked; moving the hand is part of the difficulty</td><td>osu!</td></tr>
<tr><td>Body rhythm and VR</td><td>The whole body is the controller: slash, dodge, dance to the music</td><td>Beat Saber, Just Dance, Dance Dance Revolution</td></tr>
<tr><td>Rhythm minigames</td><td>Each stage has one short rule, learned by ear more than by eye</td><td>Rhythm Heaven, Rhythm Doctor</td></tr>
<tr><td>Rhythm combat</td><td>A normal action game, but hitting on the beat earns a bonus</td><td>Hi-Fi Rush, Metal: Hellsinger</td></tr>
<tr><td>Rhythm roguelike</td><td>Every step is a beat; missing a beat costs your turn or your multiplier</td><td>Crypt of the NecroDancer</td></tr>
<tr><td>Music runner</td><td>The track and obstacles are built from the song; dodging is the core</td><td>Thumper, Geometry Dash, Sayonara Wild Hearts</td></tr>
<tr><td>Rhythm commands</td><td>Drum sequences on the beat to command an army</td><td>Patapon</td></tr></table>
<p>Two big branches: <b>pure rhythm</b> (the song is the level, score is the goal) and <b>rhythm hybrids</b> (another genre borrows the beat as a secondary rule). Hybrids are harder because both games have to stay fun at once.</p>

<h3>The core loop</h3>
<ol>
<li><b>Listen and read:</b> the music suggests the beat, the screen shows the next notes.</li>
<li><b>Press:</b> act on the beat.</li>
<li><b>Judge:</b> the game compares when you pressed with when you should have, and instantly says “perfect”, “great”, “miss”.</li>
<li><b>Replay:</b> at the end of the song you see a score and rank, and want to retry for a better rank or unlock a harder tier.</li>
</ol>
<p>The short loop lasts a few hundred milliseconds, the middle loop is a 2–4 minute song, the long loop is the whole song list and its tiers. Music is both content and reward: play well and you hear the song in full, play badly and the music stumbles (Guitar Hero mutes the guitar track when the player misses a note).</p>

<h3>Five rules that make this family work</h3>
<p><b>1. Judgement windows are measured in milliseconds.</b> Each grade is an allowed offset around the exact moment. At 120 BPM (beats per minute), one beat lasts 60,000 ÷ 120 = 500 ms, an eighth note 250 ms, a sixteenth note 125 ms. An illustrative set:</p>
<table><tr><th>Grade</th><th>Allowed offset</th><th>Points</th><th>Keeps combo?</th></tr>
<tr><td>Perfect</td><td>±30 ms</td><td>300</td><td>Yes</td></tr>
<tr><td>Great</td><td>±60 ms</td><td>200</td><td>Yes</td></tr>
<tr><td>Good</td><td>±100 ms</td><td>100</td><td>Yes</td></tr>
<tr><td>Miss</td><td>beyond ±100 ms</td><td>0</td><td>Breaks combo</td></tr></table>
<p>A key check: the outer windows of two close notes <b>must not overlap</b>. Two notes a sixteenth apart (125 ms) with a ±100 ms “good” window overlap by 75 ms, and the game can't tell which note a press belongs to. Fixes: tighten windows in dense sections, or always judge the earliest unhit note.</p>
<p><b>2. Latency calibration is mandatory.</b> Sound through a Bluetooth speaker can lag more than 150 ms, and TVs add their own display lag. Without calibration, good players still get judged as missing. Calibration should separate <b>audio offset</b> (tap along to a click) from <b>video offset</b> (tap when the marker reaches the line), saved per device. In code, note times must follow the audio player's clock, not the frame count, because frame rate fluctuates.</p>
<p><b>3. The chart must be “audible”.</b> Charting is placing notes on a song. The golden rule: every note follows a real sound you can hear (a drum, a guitar, a voice). A note placed in silence makes players feel the game is wrong, even if the numbers are right.</p>
<p><b>4. A difficulty tier is a different chart, not a different speed.</b> Easy follows only the main beats; Normal adds eighth notes; Hard adds syncopation (notes falling between beats); Expert adds sixteenth notes and independent hands. Measure it by notes per second and the length of the densest section.</p>
<p><b>5. Soft or hard failure.</b> Pure rhythm games often have a life bar: miss too much and the song ends early. Hybrids usually choose a soft penalty: missing a beat only costs a multiplier or bonus damage, because players came to fight, not to sit a music exam. Hi-Fi Rush still lets you attack off the beat; hitting on the beat is simply stronger and flashier.</p>

<h3>Hybrids: rhythm combat and rhythm roguelikes</h3>
<ul>
<li><b>Lock to the beat or reward the beat:</b> locking (every action waits for the next beat) is easy to learn but feels sluggish; rewarding (act at once, on-beat is stronger) keeps the sense of control.</li>
<li><b>Enemies follow the beat too:</b> they attack on the beat with 1–2 beats of warning. Players read the music the way they read an attack pose (see the Action RPG and soulslike lesson).</li>
<li><b>Tempo rises with tension:</b> deeper floors mean higher BPM, denser music, busier hands.</li>
</ul>

<h3>Music licensing: know this before picking songs</h3>
<p>Using an existing song usually needs two rights: rights to the <b>composition</b> (melody and lyrics, held by the songwriter or publisher) and rights to the <b>recording</b> (held by the label). Licences often expire: when they do, songs may have to be pulled from the store. Streamers can get muted or flagged. That is why many small studios commission original music, buy music with full rights, or add a “streamer mode” that swaps out risky tracks. This is general knowledge; for a real project, ask someone with legal expertise.</p>

<div class="deep">
<h3>Why players love rhythm</h3>
<p><b>Predicting and being right.</b> Huron (2006) argues that musical pleasure comes from <b>prediction</b>: the brain guesses the next sound, and guessing right feels good. Rhythm games turn that prediction into action and score every guess.</p>
<p><b>Reward before the climax.</b> Salimpoor and colleagues (2011) measured dopamine release at two moments: while waiting for the peak and when it arrives. Good charts put the densest part just before the climax, so the chorus is both hard and thrilling.</p>
<p><b>The beat pulls the body.</b> Grahn and Brett (2007) found that hearing music with a clear beat activates motor areas of the brain. Janata and colleagues (2012) describe “groove”: the urge to move with the music. Rhythm games give the body an outlet for that urge.</p>
<p><b>Sync is a measurable skill.</b> Repp (2005) reviewed research on tapping to a beat: people tend to tap a few tens of milliseconds ahead of the beat, and variability grows at slow tempos. So windows should not be too tight, and playtests should record whether players run early or late.</p>
<p><b>Flow.</b> Clear goals, instant feedback, fitting challenge: all three conditions of flow (Csikszentmihalyi, 1990).</p>
<div class="case"><b>Teardown: Crypt of the NecroDancer (Brace Yourself Games, 2015)</b><p>A grid-based roguelike where every step must land on the beat. Enemies move on the beat too, each species with its own repeating pattern, so players listen to the music while reading enemy patterns. Moving on the beat in a row raises a coin multiplier; missing a beat loses it. Each floor's song has a limited length, and when it ends you are dropped to the next floor, so the music is both rhythm and clock. The game has latency calibration, and a playable character who does not need to follow the beat, for people not yet used to rhythm. <b>Craft lesson:</b> one simple rhythm rule (one action per beat) plus patterned enemies is enough to make an old genre new.</p></div>
</div>

<div class="craft"><div class="craft-tag">Work like a pro</div>
<h3>Process for one song</h3>
<ol>
<li><b>Pick the song and measure it:</b> BPM, where the first beat is (offset from the file start), any tempo changes.</li>
<li><b>Chart Expert first</b> following every sound worth hitting, then strip down to Hard, Normal, Easy.</li>
<li><b>Measure density:</b> average notes per second and the densest section for each tier.</li>
<li><b>Check the windows:</b> the shortest gap between two notes must be larger than twice the “good” window.</li>
<li><b>Playtest on several devices</b> (speakers, Bluetooth headphones, TV) after calibration.</li>
<li><b>Record data:</b> perfect rate, where players miss most, average offset (early or late).</li>
</ol>
<h3>Worked example: “Bronze Drum Echo” (hypothetical game)</h3>
<p>A rhythm combat roguelike: the player is a village drummer, each floor is a festival drum song, and enemies attack on the beat. Floor 1's song is 2 minutes at 120 BPM, i.e. 240 beats.</p>
<table><tr><th>Tier</th><th>Smallest note</th><th>Average density</th><th>Notes (120 s)</th></tr>
<tr><td>Easy</td><td>Beat (500 ms)</td><td>1 note/s</td><td>120</td></tr>
<tr><td>Normal</td><td>Eighth (250 ms)</td><td>2 notes/s</td><td>240</td></tr>
<tr><td>Hard</td><td>Eighth, syncopated</td><td>3 notes/s</td><td>360</td></tr>
<tr><td>Expert</td><td>Sixteenth (125 ms)</td><td>5 notes/s</td><td>600</td></tr></table>
<p>Maximum Expert score: 600 × 300 = 180,000. Window check: in Easy, Normal and Hard the closest notes are 250 ms apart, twice the “good” window is 200 ms, no overlap. In Expert, sixteenth notes are only 125 ms apart, so in sixteenth sections the “good” window shrinks to ±60 ms (120 ms total, under 125 ms). Hybrid rule: a “perfect” hit deals double damage; a “miss” is not locked out but loses the multiplier.</p>
<h3>Common mistakes</h3>
<ul>
<li>Timing by frames instead of the audio clock: notes drift after a few minutes.</li>
<li>No calibration step, or audio and video offset merged into one.</li>
<li>Placing notes where there is no sound “to make it harder”.</li>
<li>Easy is just Expert played slower.</li>
<li>A hybrid that punishes missed beats too hard, ruining the rest of the game.</li>
<li>Picking licensed music without accounting for licence terms and streamers.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Judgement windows written in milliseconds, no overlap in the densest section</li><li>Separate audio and video calibration, saved per device</li><li>Every note follows an audible sound</li><li>Each tier has its density and densest section measured</li><li>Soft or hard penalty chosen, with a reason</li><li>The rights for each track have been checked</li></ul>
</div>`,
    takeaways: [
      "The music is the clock: when you press matters more than where",
      "Judgement windows are in milliseconds and must not overlap in dense sections",
      "Separate audio and video calibration is mandatory; timing follows the audio clock",
      "A difficulty tier is a different chart; every note must follow a sound players can hear"
    ],
    exercise: "Pick a 30-second piece of music you like. Measure its BPM, chart it for 2 difficulty tiers (note the notes per second), set judgement windows and prove they don't overlap in the densest section.",
    quiz: [
      { q: "At 150 BPM, how many milliseconds is one beat?", o: ["About 250 milliseconds", "About 600 milliseconds", "About 400 milliseconds", "About 150 milliseconds"], e: "60,000 ÷ 150 = 400 ms." },
      { q: "Two notes are 125 ms apart and the “good” window is ±100 ms. What happens?", o: ["The two windows overlap by 75 ms", "The two windows are 25 ms apart", "The windows fit exactly, no overlap", "The two windows overlap by 25 ms"], e: "The back half of the first note's window (100 ms) plus the front half of the second (100 ms) is 200 ms, more than 125 ms, so they overlap by 75 ms." },
      { q: "Why should note times follow the audio player's clock?", o: ["Because the music clock makes visuals prettier", "Frame rate fluctuates, so notes drift over time", "Because weak machines can't count frames at all", "Because the audio player charts notes on its own"], e: "Frames per second go up and down; summed over a few minutes, notes drift away from the music." },
      { q: "What is the most professional way to make the Easy tier?", o: ["Keep the chart, slow the song down", "Keep the chart, widen the windows", "Drop the music, just show the notes", "Chart a sparser track on the beats"], e: "A tier is a different chart: Easy follows the main beats; higher tiers add eighths, syncopation, sixteenths." },
      { q: "In a rhythm combat game, what does a soft penalty for missing a beat mean?", o: ["Missing a beat kills the character instantly", "Missing a beat only costs the extra bonus", "Missing a beat stops the song and restarts it", "Missing a beat fully heals the enemy at once"], e: "Players came to fight; a missed beat only costs a multiplier or bonus damage so it doesn't break the rest of the game." }
    ]
  }
});

GD_EN.practice = GD_EN.practice || {};
GD_EN.practice.g22 = {
  ex: { title: "Floor 1 of “Bronze Drum Echo” on one page", html: `
<p><b>Song:</b> festival drums, 120 BPM, 2 minutes (240 beats). <b>Hybrid rule:</b> perfect deals double damage; a missed beat loses the multiplier, no lockout.</p>
<p><b>Judgement windows:</b> perfect ±30 ms · great ±60 ms · good ±100 ms; in sixteenth sections “good” shrinks to ±60 ms.</p>
<ul><li>Easy: on the beat, 1 note/s, 120 notes</li><li>Normal: eighths, 2 notes/s, 240 notes</li><li>Hard: syncopation, 3 notes/s, 360 notes</li><li>Expert: sixteenths, 5 notes/s, 600 notes, max 180,000 points</li></ul>
<p><b>Calibration:</b> step 1 tap along to a click (audio offset), step 2 tap when the marker hits the line (video offset), saved per device.</p>` },
  steps: [
    "Pick a niche and write the main rhythm rule in one sentence",
    "Measure the BPM; work out beat, eighth and sixteenth lengths in milliseconds",
    "Set judgement windows and check they don't overlap in the densest section",
    "Build the tier table: smallest note, density, note count",
    "Design the calibration step and check the rights to the track"
  ],
  fields: [
    ["Niche, main rhythm rule and penalty type (soft or hard)", "For example: rhythm roguelike, one step per beat; a missed beat loses the multiplier", 2],
    ["Track: BPM, length, beat, eighth, sixteenth (ms)", "For example: 120 BPM, 2 min, beat 500 ms, eighth 250, sixteenth 125", 3],
    ["Judgement windows and the no-overlap check", "For example: ±30/±60/±100 ms; closest notes 250 ms > 200 ms", 4],
    ["Tier table and calibration step", "Each tier: smallest note, notes/s, note count; separate audio and video calibration", 5]
  ],
  check: [
    "Judgement windows are written in milliseconds",
    "Twice the outer window is smaller than the shortest note gap",
    "Tiers differ by chart, not only by speed",
    "Audio and video offsets are calibrated separately",
    "Where the track comes from and how it may be used is written down"
  ]
};

GD_EN.guided = GD_EN.guided || {};
GD_EN.guided.g22 = {
  ctx: "A draft rhythm combat game: the track is 140 BPM, and every player attack is locked until the next beat. The “good” window is ±120 ms, and the hardest section has sixteenth notes. Missing three beats in a row costs half the character's health. Note times are counted in frames. There is no latency calibration. Easy is the Expert chart played at 70% speed. The track is a famous song, and the team has not asked for the rights.",
  qs: [
    { q: "At 140 BPM, how far apart are sixteenth notes?", o: ["About 214 milliseconds", "About 107 milliseconds", "About 429 milliseconds", "About 140 milliseconds"], e: "Beat = 60,000 ÷ 140 ≈ 429 ms; sixteenth = a quarter of a beat ≈ 107 ms." },
    { q: "What is wrong with a ±120 ms “good” window in the sixteenth section?", o: ["Nothing, a wide window helps new players", "The window is too tight, so good players miss", "The two windows overlap by about 133 ms", "It only affects score, not the game rules"], e: "The two halves add up to 240 ms while notes are only ≈ 107 ms apart: ≈ 133 ms overlap, so the game can't tell which note a press belongs to." },
    { q: "What feeling does locking attacks until the next beat tend to create?", o: ["Sluggish control, press and then wait", "Too easy, since you always hit the beat", "Too hard, because windows get narrower", "The music sounds better and clearer"], e: "Locking to the beat is easy to learn but adds delay between pressing and seeing; rewarding the beat keeps the sense of control." },
    { q: "Losing half your health after three missed beats is which penalty, and does it fit?", o: ["Soft penalty, suits rhythm hybrids", "Not a penalty, only some feedback", "Hard penalty, suits all rhythm games", "Hard penalty, can break the combat"], e: "For hybrids, a soft penalty (losing a multiplier or bonus damage) usually fits better because players came to fight." },
    { q: "Which two technical problems should be fixed first?", o: ["Counting frames and no calibration step", "The song is too fast and has too many notes", "Note colours too dark and the line too thin", "No leaderboard and no achievements at all"], e: "Counting frames makes notes drift; no calibration means good players still get judged as missing on Bluetooth speakers or TVs." },
    { q: "What should be done about Easy and the famous song?", o: ["Keep both, players like familiar songs", "Chart a sparse Easy, check the rights", "Drop Easy, keep the song as it's known", "Slow it to 50%, keep the same old song"], e: "A tier is a different chart; an existing song needs rights to both composition and recording, which expire and affect streamers." }
  ]
};

GD_EN.references = GD_EN.references || {};
GD_EN.references.g22 = {
  play: ["Crypt of the NecroDancer (rhythm roguelike, patterned enemies)", "Hi-Fi Rush (combat that rewards the beat, no lockout)", "Beat Saber (VR rhythm, the whole body as controller)", "Rhythm Heaven (minigames learned by ear)", "osu! (community-made charts, many tiers)", "Thumper (music runner, sense of speed)"],
  read: ["Sweet Anticipation – David Huron (music and prediction)", "Review of tapping to a beat – Bruno Repp (2005)", "Game Feel – Steve Swink (instant feedback)", "Game Accessibility Guidelines (timing, latency and subtitle options)"]
};

GD_EN.sourceCatalog = GD_EN.sourceCatalog || {};
Object.assign(GD_EN.sourceCatalog, {
  huron06: { t: "Sweet Anticipation: Music and the Psychology of Expectation (book, MIT Press)" },
  salimpoor11: { by: "Valorie Salimpoor et al." }
});
GD_EN.sourceInfo = GD_EN.sourceInfo || {};
GD_EN.sourceInfo.g22 = Object.assign(GD_EN.sourceInfo.g22 || {}, { note: "Judgement windows, note densities and scores in the lesson are illustrative numbers (recalculated), not taken from any specific game. The music licensing section is general knowledge, not legal advice." });
