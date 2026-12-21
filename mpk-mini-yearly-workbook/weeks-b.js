// Weeks 17 to 32: sound design, arrangement.
window.WEEKS = window.WEEKS || [];
(function (W) {

W({ n: 17, t: "Oscillators: where sound starts",
  goal: "You can tell the four basic waveforms apart by ear and choose one on purpose.",
  idea: "A synth sound starts at an oscillator, which repeats one wave shape fast enough to become a pitch. The shape decides the tone. A sine is pure, with no overtones. A saw has all of them and sounds bright and buzzy. A square has every other one and sounds hollow. A triangle is a softer square. Pick one stock synth in your DAW this week and stay with it for the whole phase.",
  v: [
    { k: 'wave', title: 'The four basic shapes', shapes: ['sine', 'triangle', 'saw', 'square'], cap: 'Smoother shape, duller sound. Sharper corners, brighter sound.' },
    { k: 'chain', title: 'The path inside a subtractive synth', steps: [['Oscillator', 'raw tone'], ['Filter', 'removes brightness'], ['Amplifier', 'shapes volume'], ['Effects', 'space and colour']] }
  ],
  ex: [
    ["Init patch", "Find your synth's init or default patch: one oscillator, filter open, no effects. Save it as INIT. Every sound for eight weeks starts here."],
    ["Listen to each wave", "Play a low, a middle and a high C with each waveform. Write three words for each. Your words, not a manual's."],
    ["See the overtones", "Put a spectrum analyser after the synth. Hold a note and switch waveforms. Watch the peaks appear and vanish."],
    ["Two oscillators", "Add a second saw. Detune it by 5 to 15 cents and hear it thicken. Then set it an octave down. Then 7 half steps up."],
    ["Noise", "Turn on the noise oscillator alone. Play high and low keys. Nothing changes, because noise has no pitch. Remember this for week 22."]
  ],
  make: "Three patches using oscillators only: one thin, one thick, one hollow. Play your week 16 melody with each.",
  teach: "Explain why a saw sounds brighter than a sine at the same pitch.",
  pass: "A friend, or a shuffled recording, tests you ten times and you name the waveform nine times." });

W({ n: 18, t: "The filter",
  goal: "You can predict what a filter move will sound like before you turn the knob.",
  idea: "A filter removes part of the sound. A low-pass lets the lows through and cuts above the cutoff frequency, so turning it down makes a sound darker. A high-pass does the opposite. Resonance boosts a narrow band right at the cutoff, which gives the whistling, vocal quality of a filter sweep. Cutoff is the most-played knob in electronic music, so it goes on knob 1.",
  v: [
    { k: 'filter', title: 'Low-pass, without and with resonance', items: [{ name: 'Low-pass', type: 'lp', fc: 800, res: .05 }, { name: 'Resonance up', type: 'lp', fc: 800, res: .6 }], cap: 'Everything right of the red line fades away. Resonance adds a bump just before the drop.' },
    { k: 'filter', title: 'The other two types', items: [{ name: 'High-pass', type: 'hp', fc: 400, res: .05 }, { name: 'Band-pass', type: 'bp', fc: 1000, res: .25 }] }
  ],
  ex: [
    ["Sweep", "Saw wave, low-pass filter. Map cutoff to knob 1. Hold a chord and open the filter slowly over eight bars. Record the knob movement."],
    ["Resonance", "Raise resonance halfway and sweep again. Then all the way. Find where it stops being musical for you."],
    ["Three types", "Play the same note through low-pass, high-pass and band-pass. Then close the book and draw each curve from memory."],
    ["Match a sound", "Find a muffled bass or pad in a track you like. Set your saw wave's cutoff until the brightness matches."],
    ["Play and ride", "Left hand plays your week 15 bass line. Right hand rides the cutoff knob. Record both in one take."]
  ],
  make: "A 16-bar bass part where the filter movement is the main event.",
  teach: "Explain cutoff and resonance using the word 'brightness' and no numbers.",
  pass: "You draw all three filter curves from memory and say what each will do before you turn the knob." });

W({ n: 19, t: "Envelopes: shaping time",
  goal: "Given a description of how a sound starts and ends, you can set its envelope without guessing.",
  idea: "An envelope shapes how something changes over the life of a note. It has four stages. Attack is how long it takes to reach full level after you press a key. Decay is how long it takes to fall to the sustain level. Sustain is the level it holds while the key stays down. Release is how long it takes to fade after you let go. Three of them are times and one is a level.",
  v: [
    { k: 'env', title: 'Short and long', items: [{ name: 'Pluck', a: .03, d: .55, s: 0, r: .25 }, { name: 'Pad', a: .95, d: .45, s: .72, r: 1 }], cap: 'A pluck peaks at once and dies even if you hold the key. A pad fades in, holds and fades out.' },
    { k: 'env', title: 'Two more to build', items: [{ name: 'Organ', a: .02, d: 0, s: 1, r: .04 }, { name: 'Swell', a: 1, d: .15, s: .9, r: .5 }] }
  ],
  ex: [
    ["Four shapes", "Using only the amp envelope, build the pluck, pad, organ and swell above. Save each."],
    ["One stage at a time", "From the organ shape, change only attack from zero to two seconds. Reset. Change only release. Reset. Change only decay with sustain at zero."],
    ["Filter envelope", "Close the filter most of the way. Send a second envelope to cutoff with a short decay and no sustain. That snap is the classic pluck bass."],
    ["Velocity matters again", "Route velocity to volume and to filter envelope amount. Now your week 6 dynamics shape the tone too. Play soft, then hard."],
    ["Describe, then set", "Write six descriptions such as 'slow fade in, stops dead'. Shuffle them. Set each without trial and error, then check by ear."]
  ],
  make: "A pluck bass and a pad, both from INIT. Replay your week 16 piece with them.",
  teach: "Explain the difference between decay and release.",
  pass: "You set an envelope correctly from a spoken description, first try, three times in a row." });

W({ n: 20, t: "LFOs and modulation",
  goal: "You can describe any patch as a list of 'this moves that' sentences.",
  idea: "An LFO is an oscillator too slow to hear. Instead of making sound, it moves another control up and down for you: pitch for vibrato, cutoff for a wobble, volume for tremolo. Modulation in general is one thing moving another. Envelopes, LFOs, velocity and your joystick are sources. Pitch, cutoff, volume and pan are the usual destinations.",
  v: [
    { k: 'chain', title: 'Every modulation has three parts', steps: [['Source', 'LFO, envelope, velocity, joystick'], ['Amount', 'how far it pushes'], ['Destination', 'pitch, cutoff, volume, pan']] },
    { k: 'wave', title: 'LFO shapes: the same waves, a few times a second', shapes: ['sine', 'triangle', 'square', 'saw'], cap: 'Sine and triangle glide. Square jumps between two values. Saw ramps and resets.' }
  ],
  ex: [
    ["Vibrato", "LFO to pitch, tiny amount, around 5 or 6 cycles a second. Then a large amount. You have made a siren."],
    ["Wobble", "LFO to filter cutoff. Sync it to tempo and try quarter, eighth and sixteenth rates over your beat."],
    ["Tremolo and pan", "LFO to volume, then to pan. Listen on headphones for the pan."],
    ["Played, not constant", "Route the joystick's modulation direction to LFO depth, so vibrato appears only when you push. Use it on the long notes of a melody."],
    ["Perform the rate", "Map LFO rate to a knob. Record 16 bars turning it by hand. A machine at a fixed rate cannot do what you just did."]
  ],
  make: "A 16-bar piece where one sound changes character through modulation you perform.",
  teach: "Pick one of your patches and explain it as three 'source moves destination' sentences.",
  pass: "For every patch you saved this phase, you can list its modulations from memory." });

W({ n: 21, t: "The core four: bass, pad, lead, pluck",
  goal: "Four usable sounds from nothing, fast.",
  idea: "Most tracks need the same four jobs done: something low, something wide that holds the harmony, something that sings on top, and something short and rhythmic. You now have every tool to build them. This week is repetition against a clock, until building a sound is as ordinary as choosing a font.",
  v: [
    { k: 'env', title: 'Volume shapes', items: [{ name: 'Bass and pluck', a: .02, d: .5, s: .25, r: .15 }, { name: 'Pad', a: .9, d: .4, s: .75, r: 1 }] },
    { k: 'filter', title: 'Filter starting points', items: [{ name: 'Bass: dark, some bite', type: 'lp', fc: 300, res: .25 }, { name: 'Lead: mostly open', type: 'lp', fc: 4000, res: .1 }], cap: 'Starting points only. Move them by ear, against a track.' }
  ],
  ex: [
    ["Bass", "One saw, plus a sine an octave below. Low-pass between 200 and 400 Hz. Short filter envelope. Set it to play one note at a time."],
    ["Pad", "Two saws detuned against each other. Attack of 400 ms or more, long release. Filter half open, with a slow LFO moving the cutoff slightly."],
    ["Lead", "Square or saw, one note at a time, with a short glide between notes. Vibrato on the joystick. A touch of delay."],
    ["Pluck", "One saw. Filter envelope with fast decay and no sustain. Short volume release. Play chords with it."],
    ["Speed runs", "Each day, build one of the four from INIT against a timer. Target: under eight minutes. Save with the date in the name."]
  ],
  make: "A 16-bar piece using only your four patches and your drum kit.",
  teach: "Explain why the bass plays one note at a time and the pad does not.",
  pass: "All four built from INIT inside 30 minutes." });

W({ n: 22, t: "Synthesise your own drums",
  goal: "Your beats run on a kick, snare and hat you built.",
  idea: "Drum sounds are simple recipes. A kick is a sine wave whose pitch drops very fast, which makes the thump. A snare is a short tone plus a burst of noise. A hi-hat is noise with the lows filtered out and a very short envelope. Once you can make these, sample packs become a choice and stop being a crutch.",
  v: [
    { k: 'env', title: 'The two envelopes of a kick', items: [{ name: 'Pitch: falls in a blink', a: 0, d: .3, s: 0, r: .1 }, { name: 'Volume: a little longer', a: 0, d: .95, s: 0, r: .2 }], cap: 'The pitch drop is the click and punch. The volume tail is the boom.' },
    { k: 'wave', title: 'Raw materials', shapes: ['sine', 'noise'], cap: 'Sine for the body of a kick or snare. Noise for the snap of a snare and for every hat.' }
  ],
  ex: [
    ["Kick", "Sine wave. Pitch envelope starting two or three octaves high and falling in 30 to 60 ms. Volume decay about 300 ms. Then stretch the decay for a long boom."],
    ["Snare", "A triangle around 180 Hz with a short decay, layered with white noise through a high-pass, decay about 150 ms. Balance tone against noise."],
    ["Hats", "White noise, high-pass around 7 kHz. Decay 40 ms for closed, 300 ms for open."],
    ["Onto the pads", "Export each as audio and load them onto pads 1 to 4, in your usual layout."],
    ["Compare", "Switch between your kit and the stock kit on the same beat. Write what yours lacks, then fix one thing."]
  ],
  make: "Your week 8 two-minute beat, replayed on drums you synthesised.",
  teach: "Explain how a sine wave becomes a kick drum.",
  pass: "You built a kick you would choose over the stock one." });

W({ n: 23, t: "Sampling: the room as an instrument",
  goal: "You can turn any recording into something playable from pads and keys.",
  idea: "A sampler plays back a recording when you press a pad or key. Trim it, and a door slam is a snare. Slice a longer recording into pieces, and you can replay them in a new order. Spread one sound across the keys, and it becomes a melodic instrument. This week you sample only what you record yourself, so every sound in your tracks is yours.",
  v: [
    { k: 'slices', title: 'One recording, eight slices, eight pads', n: 8 },
    { k: 'pads', title: 'A found-sound kit on bank B', lab: ['Door thud', 'Hand clap', 'Keys', 'Paper', 'Glass', 'Table', 'Voice', 'Pan lid'], on: [1, 2, 3], cap: 'Look for something low and short, something sharp, and something bright. Those are your kick, snare and hat.' }
  ],
  ex: [
    ["Collect ten sounds", "Record ten sounds on your phone: a door, a glass, keys, a table knock, your voice. Move them to the computer."],
    ["Trim tight", "Cut each so it starts exactly on the hit, with no silence in front. A late sample makes every beat feel late."],
    ["Build the kit", "Put your best eight on bank B. Play your week 5 beat on them."],
    ["Slice and reorder", "Record ten seconds of yourself humming or playing anything. Slice it into eight at the note starts, one per pad. Play the slices in a new order."],
    ["Play it on keys", "Load one sound into a sampler so the keys change its pitch. Play a melody with a glass. Shape it with the envelope you know."]
  ],
  make: "A 16-bar beat made entirely from sounds you recorded.",
  teach: "Explain what slicing is and why the slice point has to sit on the start of a hit.",
  pass: "An eight-pad kit from your own recordings that you can play a groove on." });

W({ n: 24, t: "Effects, and the 30-minute test",
  goal: "You pass the sound design exit test.",
  idea: "Effects are the last stage of a sound. Distortion adds overtones and grit. Chorus thickens and widens. Delay repeats the sound in time with the track. Reverb places it in a room. The order matters: distorting a reverb is very different from adding reverb to a distortion. Then, on the last day, you put the whole phase against a clock.",
  v: [
    { k: 'chain', title: 'A sensible order to start from', steps: ['Oscillator', 'Filter', 'Amplifier', 'Distortion', 'Chorus', 'Delay', 'Reverb'] },
    { k: 'grid', title: 'Delay times against the beat', count: '16', rows: [['Your note', '9...............'], ['1/4', '....6...4...2...'], ['1/8', '..6.5.4.3.2.....'], ['Dotted 1/8', '...6..5..4..3..2']], cap: 'Each echo is quieter than the last. The dotted eighth falls between the beats, which is why it sounds so busy and so good.' }
  ],
  ex: [
    ["One effect a day", "Day 1 distortion, day 2 chorus, day 3 delay, day 4 reverb. Put each on your lead and turn every control to both extremes."],
    ["Swap the order", "Put reverb before distortion, then after. Put delay before chorus, then after. Write what changed."],
    ["Guess sheet", "Pick one sound from a track you love. Before touching the synth, write your guess: waveform, filter, envelope, modulation, effects."],
    ["Rebuild it", "Build that sound from INIT. Switch between yours and the record. Get as close as you can in 40 minutes, then stop."],
    ["The test", "Timer at 30 minutes. From INIT: a bass, a pad, a lead and a kick. Then record yourself explaining every setting out loud."]
  ],
  make: "Your four test patches, saved and dated, plus the recording of your explanation.",
  teach: "The test recording is your teach-back. Listen to it once and note anything you could not explain.",
  pass: "Phase 3 exit test. Four sounds in 30 minutes, each setting explained." });

W({ n: 25, t: "Map a real song",
  goal: "You can see the structure of a track the way you see a pattern on the pads.",
  idea: "An arrangement is a plan for what plays when. Finished tracks are built from sections, usually 8 or 16 bars long, and something enters, leaves or changes at nearly every boundary. Before you arrange your own music, you take three tracks you admire apart on paper. You are copying the skeleton, never the notes.",
  v: [
    { k: 'arr', title: 'A map of one song', sec: [['Intro', 8], ['Verse', 16], ['Chorus', 8], ['Verse', 16], ['Chorus', 8], ['Bridge', 8], ['Chorus', 16], ['Outro', 8]],
      tracks: [['Drums', '01212021'], ['Bass', '01111011'], ['Chords', '10111111'], ['Lead', '00202020'], ['FX', '10101110']], cap: 'Sections across the top, instruments down the side. Red marks the loudest version of a part.' }
  ],
  ex: [
    ["Choose three references", "Pick three tracks in the style you want to make. Import each into an empty project and match the project tempo to it."],
    ["Mark every change", "Drop a marker wherever something changes. Name the sections. Count the bars in each."],
    ["Draw the map", "On paper, sections across, instruments down. Fill in what plays where, like the diagram."],
    ["Compare the three", "How long before the drums enter? Where is the loudest point? How many sections? Write what all three share."],
    ["Borrow one skeleton", "Start track 1 using the exact section lengths of your favourite reference, with your own notes and sounds."]
  ],
  make: "Track 1, finished and exported, built on a borrowed skeleton.",
  teach: "Show someone one of your maps and explain what happens at each boundary.",
  pass: "Three maps on paper and one exported track." });

W({ n: 26, t: "From loop to song: subtract",
  goal: "You can turn an 8-bar loop into three minutes without writing anything new.",
  idea: "Most beginners get stuck with a loop that sounds good and goes nowhere. The way out is to work backwards. Build the fullest 8 bars first, the peak of the track. Copy it across the full length. Then create every other section by taking things away. Arrangement is mostly deciding what the listener does not hear yet.",
  v: [
    { k: 'arr', title: 'Step 1: copy the peak everywhere', sec: [['', 8], ['', 8], ['', 16], ['', 8], ['', 16], ['', 8]], tracks: [['Kick', '111111'], ['Hats', '111111'], ['Bass', '111111'], ['Chords', '111111'], ['Lead', '111111']] },
    { k: 'arr', title: 'Step 2: carve', sec: [['Intro', 8], ['Build', 8], ['Peak', 16], ['Break', 8], ['Peak', 16], ['Outro', 8]], tracks: [['Kick', '011011'], ['Hats', '111110'], ['Bass', '001011'], ['Chords', '101110'], ['Lead', '002020']], cap: 'Nothing was added. Every section is the peak with parts removed.' }
  ],
  ex: [
    ["Peak first", "Write the fullest 8 bars of track 2. Every part playing. Stop when it feels finished at that density."],
    ["Copy it out", "Duplicate the loop to about three minutes. Add section markers using the lengths from one of your maps."],
    ["Carve", "Mute and delete to make an intro, a build, a break and an outro. Do not write a single new note today."],
    ["Eight-bar rule", "Play it through. Every 8 bars, something must enter, leave or change. Mark any place where nothing does, and fix it."],
    ["Listen away from the screen", "Export it and listen on a walk. Note problems with their times. Back at the desk, fix only what is on the list."]
  ],
  make: "Track 2, finished and exported.",
  teach: "Explain why you build the loudest part of a track first.",
  pass: "A three-minute track made from one loop where every 8 bars brings a change." });

W({ n: 27, t: "Energy and tension",
  goal: "You can draw the energy of a track before you write it, then hit that drawing.",
  idea: "Energy is what makes a track feel like it is going somewhere. You have five levers: how many parts play, how high they sit, how loud they are, how bright they are, and how busy the rhythm is. Tension is energy you promise and hold back. A build raises expectation, and a moment of silence before the peak makes it land harder.",
  v: [
    { k: 'arr', title: 'Draw the curve first', sec: [['Intro', 8], ['Verse', 16], ['Build', 8], ['Drop', 16], ['Break', 8], ['Build', 8], ['Drop', 16], ['Outro', 8]], energy: [2, 4, 6, 9, 3, 7, 10, 2], cap: 'The second peak is higher than the first. The break makes room for it.' },
    { k: 'grid', title: 'A two-bar snare build', count: '4', rows: [['Snare', '3...4...4...5...5.6.6.7.77888899']], cap: 'Quarters, then eighths, then sixteenths, getting louder. Then one beat of nothing.' }
  ],
  ex: [
    ["Score a reference", "Give each section of one reference track an energy score from 1 to 10. Draw the curve."],
    ["Draw yours", "Before writing track 3, draw its curve on paper. Pin it where you can see it."],
    ["Five levers", "Take one 8-bar loop. Make five versions, each raising energy with one lever only: add a part, go up an octave, open the filter, double the hats, turn it up."],
    ["Build", "Make an 8-bar build with a filter opening, the snare pattern above, and a riser made from noise through a rising low-pass. Play the snare in."],
    ["The gap", "Cut everything for the last beat before the peak. Compare with and without."]
  ],
  make: "Track 3, following the curve you drew.",
  teach: "Name the five energy levers and play an example of each.",
  pass: "Someone else listens to track 3 and draws its energy curve. It matches yours." });

W({ n: 28, t: "Transitions",
  goal: "Every section change in your track is announced.",
  idea: "A transition is the half-bar to two bars that connects one section to the next. Without it, sections feel pasted together. The tools are few: a fill, a riser, a reversed cymbal, a drop-out, a filter sweep, a crash on the 1, or a melody that starts a beat early. You will build your own set from sounds you already made.",
  v: [
    { k: 'grid', title: 'The last bar before a new section', count: '16', rows: [['Riser', '1122334455667789'], ['Snare', '....9.......5679'], ['Kick', '9.....7.........']], cap: 'The riser swells, the snare rolls into the change, and the kick drops out for the second half to leave space.' },
    { k: 'arr', title: 'Where transitions go', sec: [['Verse', 15], ['', 1], ['Chorus', 15], ['', 1], ['Verse', 15], ['', 1]], tracks: [['Song', '101010'], ['Transition', '020202']] }
  ],
  ex: [
    ["Collect", "List every transition in your three reference tracks with its time. Sort them: fill, riser, reverse, drop-out, sweep, crash, pickup."],
    ["Make a riser", "Noise through a low-pass that opens over two bars, getting louder. Export it. Reverse a copy for a downward version."],
    ["Reverse cymbal and impact", "Reverse your week 22 open hat or crash so it sucks into the 1. Layer a kick with long reverb for an impact."],
    ["Pickup and drop-out", "Start the lead one beat before the new section. Separately, remove kick and bass for the last bar. Try each at a boundary."],
    ["One of each", "In track 4, use a different transition at every boundary. Then remove any that feel like too much."]
  ],
  make: "Track 4, with a deliberate transition at every section change.",
  teach: "Play one boundary with and without its transition and explain the difference.",
  pass: "No section change in track 4 arrives unannounced, and every transition sound is one you made." });

W({ n: 29, t: "Perform the automation",
  goal: "The movement in your track comes from your hands on the knobs and joystick.",
  idea: "Automation is a recorded change to a control over time: a filter opening, a reverb growing, a part fading. You can draw it with a mouse as straight lines. Or you can record it live from the MPK mini's knobs, with the small imperfections that make it sound played. This week it is all performed, and nothing is drawn.",
  v: [
    { k: 'arr', title: 'One knob across a whole track', sec: [['Intro', 8], ['Verse', 16], ['Build', 8], ['Peak', 16], ['Break', 8], ['Peak', 16]], energy: [2, 4, 7, 9, 3, 10], elabel: 'Cutoff', cap: 'Record it in one pass from start to finish, like a take.' },
    { k: 'mpk', title: 'Give every knob a job', cap: 'A layout to try: knobs 1 and 2 for cutoff and resonance, 3 and 4 for reverb and delay sends, 5 to 8 for the volume of your four main parts.' }
  ],
  ex: [
    ["Map all eight", "Assign every knob. Stick a strip of tape under them and write the jobs on it. Keep this mapping for the rest of the year."],
    ["One-take pass", "Play track 5 from the top and ride one knob all the way through. Keep the take unless it is clearly wrong."],
    ["Second pass", "Record a second control on another pass. Then a third. Layer them like overdubs."],
    ["Joystick", "Re-record your lead with pitch bends into important notes and vibrato on the long ones."],
    ["Light edits only", "Fix only the moments that are plainly mistakes. Leave the wobble."]
  ],
  make: "Track 5, with at least three performed automations and no drawn ones.",
  teach: "Explain why a recorded knob movement can sound better than a perfect drawn line.",
  pass: "Track 5 exported, with three or more controls recorded live." });

W({ n: 30, t: "Less: every part needs a job",
  goal: "You can remove a part and make the track better.",
  idea: "A crowded arrangement cannot be fixed later in the mix. Each part should have one job and its own space: a register, a rhythm, or a moment. Kick and bass share the low end and must take turns. Chords fill the middle. The lead sits above. If two parts do the same job in the same place at the same time, one of them goes.",
  v: [
    { k: 'ranges', title: 'Who lives where', rows: [['Kick', 40, 110, 1], ['Bass', 50, 300], ['Chords', 250, 2500], ['Lead', 900, 5000], ['Hats', 5000, 14000]], cap: 'Rough homes on the frequency scale, in hertz. Overlaps are where parts fight, most of all between kick and bass.' }
  ],
  ex: [
    ["Role audit", "For each part in track 6, write its job in three words. Any part without a job gets deleted."],
    ["Solo pairs", "Listen to kick with bass. Then chords with lead. Do they collide in rhythm or register? Move one up an octave or change its rhythm."],
    ["Call and response", "Make the lead rest whenever another part says something. Silence in one part is space for another."],
    ["Contrast", "Make the chorus differ from the verse in at least three of: rhythm, register, density, chords."],
    ["Four-part version", "Make a copy with only four parts. Ask whether it is actually worse."]
  ],
  make: "Track 6, using six parts at most.",
  teach: "Pick any part in track 6 and explain what would be lost without it.",
  pass: "Every part in track 6 has a job you can say in three words." });

W({ n: 31, t: "Beginnings and endings",
  goal: "Your track earns attention in 15 seconds and ends on purpose.",
  idea: "Listeners decide quickly. The first 15 seconds must offer something specific to this track: the hook, a sound, a rhythm. Endings matter less to streaming numbers and more to how the track is remembered. A track that just stops because you ran out of ideas sounds like it. Write several of each and choose.",
  v: [
    { k: 'arr', title: 'A cold start: hook first', sec: [['Hook', 4], ['Verse', 16], ['Chorus', 8], ['Verse', 8], ['Chorus', 16], ['End', 4]], tracks: [['Drums', '011120'], ['Bass', '011120'], ['Chords', '011121'], ['Lead', '202021']], energy: [5, 4, 8, 5, 10, 2], cap: 'The lead plays alone for four bars before anything else. The ending is the last chord left to ring.' }
  ],
  ex: [
    ["Three intros", "For track 7, write three: a cold start with the hook, a slow build from one element, and drums only. Export all three."],
    ["Blind pick", "The next day, listen to the three without looking and choose. Day-old ears are honest."],
    ["Three endings", "A hard stop on the 1, a peel-away that mirrors the intro, and a final chord with a long reverb tail."],
    ["15-second test", "Play the first 15 seconds to someone. Ask one question: would you keep listening?"],
    ["Cut a fifth", "Shorten the track by 20 percent. Remove anything that repeats without changing."]
  ],
  make: "Track 7, with a chosen intro and a chosen ending.",
  teach: "Explain what the first 15 seconds of track 7 tells a listener.",
  pass: "Track 7 exported with an intro and ending you picked from alternatives." });

W({ n: 32, t: "One track in six days",
  goal: "You pass the arrangement exit test.",
  idea: "You have written seven tracks with one new idea each week. This week you use all of them at once, on a schedule. A deadline for each day removes the option to polish one section forever. Finishing is a skill separate from writing, and it only improves by finishing.",
  v: [
    { k: 'chain', title: 'The six days', steps: [['Day 1', 'idea and peak loop'], ['Day 2', 'copy out and carve'], ['Day 3', 'energy and contrast'], ['Day 4', 'transitions'], ['Day 5', 'performed automation'], ['Day 6', 'intro, ending, export']] },
    { k: 'arr', title: 'The shape to finish', sec: [['Intro', 8], ['Build', 8], ['Peak', 16], ['Break', 8], ['Peak', 16], ['End', 8]], energy: [2, 5, 9, 3, 10, 2] }
  ],
  ex: [
    ["Day 1", "Sing an idea, find it, build the fullest 8 bars around it with your own sounds."],
    ["Days 2 and 3", "Copy the peak across three minutes and carve the sections. Draw the energy curve and adjust until the track follows it."],
    ["Days 4 and 5", "Add a transition at every boundary. Record three automation passes from the knobs."],
    ["Day 6", "Choose the intro and ending. Export. No changes after export."],
    ["Review all eight", "Listen to tracks 1 to 8 in order. Rank them. Write what makes your best one the best."]
  ],
  make: "Track 8, finished in six days.",
  teach: "Explain your own process for finishing a track, in six steps, to someone who never finishes theirs.",
  pass: "Phase 4 exit test. Eight exported tracks, each with an intro, a build, a peak and an ending." });

})(w => window.WEEKS.push(w));
