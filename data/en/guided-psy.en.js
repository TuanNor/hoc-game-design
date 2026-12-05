// English content: guided exercises and source notes for the Player psychology chapter.
window.GD_EN = window.GD_EN || {};
GD_EN.guided = GD_EN.guided || {};

Object.assign(GD_EN.guided, {
  ps1: {
    ctx: "Example: a 4-player boss fight in an action game. The screen is full of explosion effects. The boss is about to do a sweep attack, telegraphed by a faint red ring on the ground for 0.2 seconds. Many players die without understanding why.",
    qs: [
      { q: "Why do many players miss the red ring even though it's mid-screen?", o: ["The players are bad", "Their attention is pulled to the explosions and the boss; the faint ring isn't salient enough to get through the attention filter", "The screen is too small", "They ignore it on purpose"], e: "Inattentional blindness: the brain filters out what isn't salient, even right in front of you." },
      { q: "What's wrong with a 0.2-second telegraph?", o: ["Nothing", "It's equal to or shorter than most players' reaction time to a visual signal (about 0.2–0.3 seconds)", "It's too long", "It's only a problem on phones"], e: "The attack lands before players can react: it feels unfair." },
      { q: "Which change makes the ring stand out most without adding lots of new things?", o: ["Make the ring twice as big but still faint", "Raise contrast (a bright white outline), add its own sound, dim other players' effects", "Add a big “DANGER” text in the corner", "Add 3 flashing arrows"], e: "Contrast and an audio channel grab attention; reducing surrounding noise lets the important thing rise." },
      { q: "If everything on screen flashes to be “easy to see”, what happens?", o: ["Players see everything", "Nothing stands out any more, because everything competes for attention", "The game looks nicer", "Players react faster"], e: "One important thing at a time." },
      { q: "Which information should you use to verify the fix?", o: ["Ask players “did you see the red ring?”", "Playtest: count the share of players who dodge the sweep before and after the fix", "Ask the artist", "No need to verify"], e: "Measurable behaviour is more reliable than what players say." }
    ]
  },
  ps2: {
    ctx: "Example: in minute 2 of an action game, a tutorial panel shows 6 buttons: jump, attack, dodge, block, switch weapon, open map. The player presses “Got it” and 30 seconds later can't remember the dodge button.",
    qs: [
      { q: "Why did the player forget the dodge button?", o: ["They're lazy readers", "6 new things at once exceed working memory's capacity (about 4 chunks)", "The dodge button is hard to press", "They remembered but didn't want to use it"], e: "Working memory is very narrow; pour in too much and most of it falls out." },
      { q: "A 6-button panel read once, with no practice, mainly creates which kind of load?", o: ["Extraneous load (from the presentation)", "Intrinsic load", "Germane load", "No load"], e: "The same content taught button by button, when needed, creates far less load." },
      { q: "The best way to teach dodging?", o: ["Bold the word “Dodge” in the panel", "The first time an enemy does a slow attack, freeze the frame and show just the dodge button", "A 2-minute video", "A multiple-choice test"], e: "Teach by doing, when it's needed: “how” skills are learned through action." },
      { q: "When should “switch weapon” be taught?", o: ["At the same time as dodging", "Once attacking and dodging are close to reflexes", "On the first screen", "Never"], e: "Automatic skills free attention for new ones (Fitts & Posner)." },
      { q: "A player returns after 2 weeks. What helps them most?", o: ["Forcing the tutorial again from the start", "Context-sensitive button reminders when needed, and a controls page they can look up", "Nothing", "Raising the difficulty"], e: "What isn't used fades; timely reminders help people recall quickly." }
    ]
  },
  ps3: {
    ctx: "Example: a city-building game. Players love arranging their own streets. To raise retention, the team adds a daily quest: “build 10 roads, get 100 gold”.",
    qs: [
      { q: "Arranging your own streets mainly feeds which need?", o: ["Autonomy", "Relatedness", "No need", "Fear of loss"], e: "Players get to decide what their city looks like." },
      { q: "The biggest risk of the “build 10 roads, get 100 gold” quest?", o: ["Players get too rich", "It turns something fun into paid work, reducing intrinsic motivation", "The game runs slowly", "No risk"], e: "This is the overjustification effect: rewards undermining fun." },
      { q: "Which reward is less likely to undermine the fun?", o: ["100 gold for every 10 roads", "When the city reaches a certain size, an interesting new building unlocks (feedback about competence)", "A penalty for not building", "A quest countdown"], e: "A reward that carries the message “you've improved” supports competence instead of bribing." },
      { q: "To add Relatedness to the game, which feature fits best?", o: ["A gold leaderboard", "Visiting friends' cities and leaving them messages", "20 more kinds of road", "Faster building"], e: "Relatedness comes from sharing and being recognised by others." },
      { q: "Which question checks whether a feature relies too much on extrinsic motivation?", o: ["Is it pretty?", "If the reward were removed, would players still want to do this?", "Is it cheap?", "Do competitors do it?"], e: "If the answer is no, the feature lives on bribes." }
    ]
  },
  ps4: {
    ctx: "Example: a loot RPG. Each monster has a 1% chance to drop a legendary weapon. Separately, every 10 quests completed gives a chest guaranteed to contain a rare item.",
    qs: [
      { q: "“A 1% chance of a legendary weapon per monster” is which reward schedule?", o: ["Fixed ratio", "Variable ratio", "Fixed interval", "Not a reward schedule"], e: "You can't predict which one will drop: variable ratio, which creates persistent repetition." },
      { q: "What is “a guaranteed chest every 10 quests”, and what role does it play?", o: ["Fixed ratio: a clear, predictable goal", "Variable ratio: surprise", "Variable interval", "A dark pattern"], e: "Combining fixed (a clear goal) and variable (surprise) is a common, balanced approach." },
      { q: "Which moment usually creates the strongest suspense?", o: ["Reading the item's stats", "When the orange beam of light appears, before you know what it is", "Selling the item", "Opening the menu"], e: "The brain reacts strongly to cues that predict a reward." },
      { q: "At a 1% rate, unlucky players can kill hundreds without a drop. The common fix?", o: ["Lower the rate to 0.5%", "Add pity: a guaranteed drop after N tries without one", "Sell the weapon for real money", "Hide the rate"], e: "Pity gives unlucky players a clear end point." },
      { q: "Which change turns this system into a dark pattern?", o: ["Adding a sound when a rare item drops", "Selling extra “rolls” for real money, with a fake “offer ends in 5 minutes” countdown", "Adding pity", "Publishing the drop rates"], e: "Variable rewards tied to real money plus fake pressure come very close to gambling." }
    ]
  },
  ps5: {
    ctx: "Example: a 25-minute horror level. Monsters appear regularly every 2 minutes, the music is tense throughout, and the level ends when the player walks through an ordinary door.",
    qs: [
      { q: "The biggest problem with “a monster every 2 minutes, tense music throughout”?", o: ["Too few monsters", "There are no rests, so there are no peaks; players' emotions gradually go numb", "The music is too good", "The level is too short"], e: "Constant tension dulls emotion; pacing needs a sawtooth of tension – rest – more tension." },
      { q: "By the peak-end rule, where is investment most worthwhile?", o: ["Evenly across every minute", "One strong peak moment and a memorable ending", "The first minute", "The pause menu"], e: "Players remember the peak and the ending, not much of the middle." },
      { q: "How should the “walk through an ordinary door” ending be fixed?", o: ["Leave it", "End on a meaningful moment: escaping into light, or a surprise that opens the next chapter", "Add 5 more minutes of walking", "End on a defeat screen"], e: "The ending decides much of how the level is remembered." },
      { q: "How do you keep flow for both newcomers and skilled players?", o: ["One difficulty for everyone", "Adjust pacing to players' intensity (like Left 4 Dead's AI Director) or let them choose a difficulty", "Make it very easy", "Make it very hard"], e: "Flow needs challenge matched to each person's skill." },
      { q: "Where does the feeling of “fiero” (per Lazzaro) come from?", o: ["Exploring the world", "Overcoming a hard challenge", "Chatting with friends", "Listening to music"], e: "Fiero is the triumph after effort, part of “hard fun”." }
    ]
  },
  ps6: {
    ctx: "Example: a turn-based strategy game shows hit chances. Players can name their soldiers. When soldiers die, they're gone for good. The defeat screen just says “Defeat”.",
    qs: [
      { q: "A player misses 3 times in a row at 75% and says the game is cheating. This reflects?", o: ["The game really is cheating", "Players don't perceive probability like machines; rare bad streaks still happen and feel unfair", "The player is bad at maths", "The displayed odds are wrong"], e: "About 1.6%, enough to happen after a few dozen matches. Perception differs from maths." },
      { q: "Which fix follows Sid Meier's lesson?", o: ["Keep the maths and explain it to players", "Quietly reduce bad streaks (raise the chance after each miss) on lower difficulties", "Stop showing the odds", "Raise the difficulty"], e: "Design for players' sense of fairness." },
      { q: "Nameable soldiers who die permanently touch which biases?", o: ["Endowment and loss aversion", "Gambler's fallacy", "Framing", "None"], e: "What's “mine” is worth more, and losing it hurts: more attachment and tension." },
      { q: "A defeat screen that only says “Defeat” easily leads to what?", o: ["Players learn more", "Players blame the game (self-serving bias) because they can't see the cause", "Players retry immediately", "No effect"], e: "Make losing informative: show which attack, from where, so players learn instead of getting angry." },
      { q: "Which use of loss aversion is exploitative?", o: ["Soldiers die but their service record can be reread", "The moment a soldier dies, a “revive” offer for real money pops up for 10 seconds", "An option for a mode where soldiers don't die", "A warning before entering a dangerous mission"], e: "Exploiting the sting of loss at its worst moment to sell is a dark pattern." }
    ]
  }
});

GD_EN.sourceCatalog = Object.assign(GD_EN.sourceCatalog || {}, {
  fitts: { t: "Human Performance (book)" },
  ebbinghaus: { t: "Memory: A Contribution to Experimental Psychology (Über das Gedächtnis)" },
  ferster: { t: "Schedules of Reinforcement (book)" },
  chenFlow: { t: "Flow in Games (MFA thesis, USC)" },
  l4d: { t: "The AI Systems of Left 4 Dead (talk)" },
  nearMiss: { by: "Luke Clark et al." },
  simons: { t: "Gorillas in our midst: sustained inattentional blindness for dynamic events (Perception)" }
});

GD_EN.sourceInfo = Object.assign(GD_EN.sourceInfo || {}, {
  ps1: { note: "Inattentional blindness has been replicated many times. The 0.1-second threshold is a practical convention from interface research, not a law." },
  ps2: { note: "Later research revised 7 ± 2 down to about 4 chunks. Cognitive load theory comes from education research; applying it to games is an extrapolation." },
  ps3: { note: "How strongly rewards undermine fun is still debated; the general direction (tangible rewards promised in advance reduce intrinsic motivation) is supported by several reviews." },
  ps4: { note: "Reward prediction error research was done in monkeys; applying it to players is a reasonable but simplified extrapolation. Loot box laws change over time." },
  ps5: { note: "The Yerkes–Dodson law is mentioned as an image; its original evidence is narrow. Left 4 Dead's AI Director is described from Valve's talk." },
  ps6: { note: "The “losses weigh about twice as much” ratio is an estimate and still debated. The World of Warcraft “rested XP” story is a common industry anecdote; we haven't found an original Blizzard source." }
});
