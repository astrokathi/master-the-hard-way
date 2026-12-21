// Weeks 1 to 16: hands and signal, rhythm, harmony and melody.
window.WEEKS = window.WEEKS || [];
(function (W) {

W({ n: 1, t: "Meet the instrument",
  goal: "Every control on the MPK mini does something you can name, and you know where the sound really comes from.",
  idea: "The MPK mini makes no sound. It sends MIDI: short messages that say which note, how hard, and which knob moved. An instrument inside your DAW turns those messages into audio. Once you see that split, every later page makes sense: your hands write the messages, and you choose what reads them.",
  v: [
    { k: 'chain', title: 'Where the sound comes from', steps: [['Your hands', 'keys, pads, knobs'], ['MIDI', 'note, velocity 0–127'], ['DAW track', 'records the messages'], ['Instrument', 'makes the audio'], ['Headphones', 'you hear it']] },
    { k: 'keys', title: 'The white keys', lab: { 0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B', 12: 'C', 14: 'D', 16: 'E', 17: 'F', 19: 'G', 21: 'A', 23: 'B', 24: 'C' }, root: [0, 12, 24], cap: 'C always sits just left of the group of two black keys. Find the three Cs first, then count up from each.' }
  ],
  ex: [
    ["Signal path", "Plug in, open your DAW, load one piano. Press one key as softly as you can, then as hard as you can. Find where your DAW shows the velocity number and watch it change."],
    ["Name the keys", "Say every white-key name out loud going up, then down. Do it daily until there are no pauses. Then point at random keys and name them."],
    ["Octave buttons", "Play the same C in every octave the Octave buttons reach. Write one word for how each register sounds. Return to the middle before you stop."],
    ["Knobs and joystick", "Map knob 1 to the instrument's volume and knob 2 to anything labelled cutoff or tone. Push the joystick sideways for pitch bend and up for modulation. Listen to each."],
    ["Manual and switches", "Read the MPK mini manual once, front to back. Find the arpeggiator, note repeat and full level buttons so you know how to keep them off. Turn off scale and chord modes in the DAW."]
  ],
  make: "A 30-second recording of anything at all. Save the project as Week 01. This is the file you will laugh at in a year.",
  teach: "Explain to a friend why the MPK mini is silent when it is not plugged into a computer.",
  pass: "You can name any white key within two seconds and say what MIDI velocity measures." });

W({ n: 2, t: "Record, listen, repeat",
  goal: "You can record keys and pads to a click, play it back, and judge your own timing.",
  idea: "Recording is your mirror for the whole year. A metronome click gives you a fixed grid, and the recording shows where each hit landed against it. Leave quantize off. The gap between your hit and the grid line is the most useful information you will get all week.",
  v: [
    { k: 'grid', title: 'One bar: a kick on every click', count: '4', rows: [['Click', 'x...x...x...x...'], ['Kick', 'X...X...X...X...']], cap: 'Four beats in a bar. Count 1, 2, 3, 4 out loud and land pad 1 exactly on each number.' },
    { k: 'keys', title: 'Five-finger position, right hand', root: [0], on: [2, 4, 5, 7], lab: { 0: '1', 2: '2', 4: '3', 5: '4', 7: '5' }, cap: 'Thumb is 1, little finger is 5. One finger per key, hand still, fingers curved.' }
  ],
  ex: [
    ["Build the kit", "Load one drum kit and assign bank A as shown on the how-to page: kick, snare, closed hat, open hat, clap, rim, tom, crash. Save it as your template."],
    ["Clap, then tap", "Metronome at 80 BPM. Clap on every click for two minutes. Then tap pad 1 on every click, trying to make the click disappear under your kick."],
    ["Look at the gap", "Record 16 bars of kick on every beat. Zoom in on the notes. Are you mostly early or mostly late? Write it down. That is your tendency."],
    ["Five fingers", "Right hand on C–D–E–F–G, one note per click, up and down, for three minutes. Then the left hand, little finger on C. Keep the wrist loose."],
    ["Five shortcuts", "Learn the keyboard shortcuts for record, stop, undo, loop on/off and save. Use only those all week. The mouse is for emergencies."]
  ],
  make: "One take: 16 bars of five-finger notes on keys, then 16 bars of kick and snare on pads, to a click, without stopping.",
  teach: "Explain what quantize does and why you are leaving it off for now.",
  pass: "Phase 0 exit test. The 32-bar take plays back with no stops and no restarts." });

W({ n: 3, t: "The pulse and the backbeat",
  goal: "You can hold kick on 1 and 3 and snare on 2 and 4 without drifting.",
  idea: "Most music you know has four beats in a bar. The kick marks beats 1 and 3, the snare answers on 2 and 4. That answer is the backbeat, and it is what makes people nod. Before anything clever, you need to place these four hits so evenly that a listener forgets a person is playing them.",
  v: [
    { k: 'grid', title: 'The backbeat', count: '4', rows: [['Snare', '....X.......X...'], ['Kick', 'X.......X.......']], cap: 'Left index on the kick, right index on the snare. Count out loud the whole time.' },
    { k: 'pads', title: 'This week you only need two pads', lab: ['Kick', 'Snare', 'Closed hat', 'Open hat', 'Clap', 'Rim', 'Tom', 'Crash'], on: [1, 2] }
  ],
  ex: [
    ["Three tempos", "Play the backbeat for four minutes each at 70, 90 and 120 BPM. Slow is harder than fast. Stay at 70 until it feels boring, then stay a little longer."],
    ["Click on 2 and 4", "Halve the metronome tempo and hear each click as beat 2 and beat 4. Now you supply beats 1 and 3 yourself. This is the single best timing drill there is."],
    ["Silent bars", "If your DAW can mute the click for a bar, play three bars with it and one without. Do you land together when it returns?"],
    ["Measure the drift", "Record 32 bars at 90 BPM. Zoom in and check ten hits. Note how far off the worst one is. Repeat on day six and compare."],
    ["Find the one", "Put on three songs you love. Tap the backbeat on your leg and say 'one' at the start of every bar. Notice how the song tells you where 1 is."]
  ],
  make: "A 32-bar kick and snare take at 90 BPM, unquantized. Keep it. You will play it again in week 8.",
  teach: "Explain what a bar is and what a backbeat is, using a song your listener knows.",
  pass: "32 bars at 90 BPM with no missed hit and no two pads landing as a smear." });

W({ n: 4, t: "Eighth notes and the hi-hat",
  goal: "Your right hand keeps steady eighths on the hat while your left plays kick and snare.",
  idea: "Split every beat in two and you get eighth notes, counted '1 and 2 and'. The hi-hat usually carries them, which makes it the clock of the beat. The kick is then free to move onto the 'ands', and that is where a pattern starts to have character.",
  v: [
    { k: 'grid', title: 'The basic beat', count: '8', rows: [['Hat', 'x.x.x.x.x.x.x.x.'], ['Snare', '....X.......X...'], ['Kick', 'X.......X.......']] },
    { k: 'grid', title: 'Same beat, one extra kick', count: '8', rows: [['Hat', 'x.x.x.x.x.x.x.x.'], ['Snare', '....X.......X...'], ['Kick', 'X.....x.X.......']], cap: "The new kick lands on the 'and' of 2. Say 'boom, tick, snare, ba-boom' to feel it." }
  ],
  ex: [
    ["Hat alone", "Three minutes of eighths on pad 3 at 80 BPM, alternating index and middle finger. Count '1 and 2 and' out loud. Listen for evenness in volume and in time."],
    ["Two hands", "Right hand keeps the hat going. Left hand adds kick and snare on pads 1 and 2. If the hat stumbles when the kick enters, slow down by 10 BPM."],
    ["Lean on the beat", "Play the hat harder on the numbers and softer on the 'ands'. Then reverse it. Hear how the same notes swing differently."],
    ["Move the kick", "Play the second grid. Then try a kick on the 'and' of 3, then the 'and' of 4. One variation per day, four bars each, no stopping between."],
    ["Transcribe a beat", "Pick a simple song. Work out by ear which eighths the kick lands on. Draw it as a 16-box grid on paper, then play it. No looking it up."]
  ],
  make: "A 16-bar beat where bars 9 to 16 use a different kick pattern from bars 1 to 8.",
  teach: "Explain why moving one kick changes how the whole beat feels, even though the snare never moved.",
  pass: "Two minutes of the basic beat at 90 BPM with the hat never wavering." });

W({ n: 5, t: "Sixteenths: 1 e and a",
  goal: "You can name and hit any of the sixteen positions in a bar.",
  idea: "Split each beat in four and you get sixteenth notes, counted '1 e and a'. This is the grid nearly every drum pattern lives on. A producer who can feel all sixteen slots can write any groove. One who cannot will keep placing notes on the same safe four.",
  v: [
    { k: 'grid', title: 'All sixteen, accents on the beat', count: '16', rows: [['Hat', '9353935393539353']], cap: 'Alternate two fingers. The number is loud, the other three are light.' },
    { k: 'grid', title: 'A syncopated kick', count: '16', rows: [['Hat', 'x.x.x.x.x.x.x.x.'], ['Snare', '....X.......X...'], ['Kick', 'X..x..x...x.....']], cap: "Kick on 1, the 'a' of 1, the 'and' of 2 and the 'and' of 3." }
  ],
  ex: [
    ["Count and tap", "At 60 BPM, tap sixteenths on one pad with alternating hands while saying '1 e and a, 2 e and a'. Five minutes. Your voice and hands must agree."],
    ["Accent shift", "Same thing, but accent only the numbers for four bars, then only the 'ands', then only the 'e', then only the 'a'. The last two are the hard ones."],
    ["One kick, sixteen homes", "Keep the hat and snare going. Place a single kick on step 1 for a bar, then step 2, then 3, through to 16. Feel how each slot pushes or pulls."],
    ["Play the grid", "Learn the syncopated kick above at 70 BPM. Then write your own four-kick pattern on paper before you play it."],
    ["Transcribe", "Work out a busier drum pattern from a track you like, one instrument at a time: kick first, then snare, then hat."]
  ],
  make: "A 16-bar beat using a kick pattern you wrote on paper first.",
  teach: "Explain how to count sixteenths, and what 'the a of 3' means.",
  pass: "Someone names any sixteenth, such as 'the e of 4', and you hit it first try." });

W({ n: 6, t: "Velocity and ghost notes",
  goal: "You control how hard every hit lands, on purpose.",
  idea: "A drum machine hits every note at the same volume. A drummer never does. The difference between a stiff beat and a living one is mostly velocity: loud backbeats, lighter hats between them, and ghost notes, which are very quiet snare taps that fill the gaps. The pads sense how hard you strike them. This week you learn to use that.",
  v: [
    { k: 'grid', title: 'A beat with dynamics', count: '16', rows: [['Hat', '9.5.9.5.9.5.9.5.'], ['Snare', '....9..3.3..9..3'], ['Kick', '9.....6...8.....']], cap: 'The short blocks on the snare row are ghost notes. They should be felt more than heard.' },
    { k: 'grid', title: 'The velocity ladder', rows: [['Pad 2', '1.2.3.4.5.6.7.9.']], cap: 'Eight hits, each a little harder than the last. Aim for an even staircase.' }
  ],
  ex: [
    ["Ladder", "Hit one pad eight times from softest to hardest. Look at the velocities in the piano roll. Are the steps even? Repeat until the staircase is clean, then go down."],
    ["Two levels", "Alternate a soft hit around 40 and a hard hit around 110 for two minutes. Check the numbers. Then try three levels."],
    ["Ghosts", "Play the snare row above on its own at 70 BPM. The ghost notes come from a finger barely dropping onto the pad. Then add kick and hat."],
    ["Flatten it", "Record 8 bars of your best beat. Duplicate it and set every velocity to 100. Listen to both. Write down what died."],
    ["Listen for it", "In one song, focus only on the hi-hat for the whole track. Then only the snare. Notice how much quieter most hits are than you assumed."]
  ],
  make: "A 16-bar beat with at least three clearly different velocity levels on the hat and ghost notes on the snare.",
  teach: "Explain what a ghost note is and what it does to a beat.",
  pass: "An eight-step ladder with eight distinct values, and a recorded beat whose ghost notes sit below velocity 50." });

W({ n: 7, t: "Swing and groove",
  goal: "You can play the same pattern straight or swung and switch between them at will.",
  idea: "Swing delays every second sixteenth, so pairs of notes become long–short instead of even. At full swing the pair lands on the first and third notes of a triplet. Software offers a swing knob. You are going to learn it in your hands instead, because then you can swing the hat and keep the kick straight, or swing more in the chorus.",
  v: [
    { k: 'grid', title: 'Straight, then swung', rows: [['Straight', 'xxxxxxxxxxxxxxxx'], ['Swung', 'xxxxxxxxxxxxxxxx', .64]], cap: 'Bottom row: every second note arrives late. The first of each pair does not move.' },
    { k: 'grid', title: 'Where swing comes from: triplets', count: 'trip', rows: [['All 3', 'xxxxxxxxxxxx'], ['1 and 3', 'x.xx.xx.xx.x']], cap: "Count '1 trip let'. Leave out the middle note and you have full swing." }
  ],
  ex: [
    ["Triplets", "At 70 BPM, tap three even notes per beat saying '1 trip let'. Then drop the middle note but keep saying it silently."],
    ["Switch", "Play hat sixteenths straight for four bars, swung for four bars, and keep alternating for two minutes without stopping."],
    ["Half swing", "Find the place between straight and full swing. Record it and look at where the off notes land. Many great grooves live there."],
    ["Late snare", "Play your backbeat with the snare a hair late on purpose for 16 bars. Then a hair early. Measure both in the recording. Which feels better to you?"],
    ["Compare two records", "Listen to one heavily swung hip-hop beat and one straight techno or rock track. Tap along with each. Describe the difference in your log."]
  ],
  make: "A 16-bar beat with swung hats over a straight kick and snare.",
  teach: "Explain swing without using the word 'feel'.",
  pass: "Two minutes alternating straight and swung every four bars, with a clean change each time." });

W({ n: 8, t: "Fills, phrases and the two-minute take",
  goal: "You can perform a full two-minute beat that marks its own sections.",
  idea: "Music moves in phrases of 4, 8 and 16 bars. A fill is a short break in the pattern at the end of a phrase that tells the listener something new is coming. Leaving the drums out for a beat is also a fill. This week you put six weeks of rhythm into one performance.",
  v: [
    { k: 'arr', title: 'Sixteen bars', sec: [['Groove', 7], ['Fill', 1], ['Groove', 7], ['Fill', 1]], tracks: [['Beat', '1010'], ['Fill', '0202'], ['Crash', '0000']], cap: 'Seven bars of beat, one bar of fill. Hit the crash on beat 1 of the bar after each fill.' },
    { k: 'grid', title: 'A one-bar fill to start from', count: '16', rows: [['Tom', '..........x.x...'], ['Snare', '....X...x.....xx'], ['Kick', 'X.......x.......']], cap: 'The first half is still the beat. The fill only takes over from beat 3.' }
  ],
  ex: [
    ["Count phrases", "Listen to three songs and count bars out loud. Raise a hand every time something changes. Note which bar it was. It will almost always be 4, 8 or 16."],
    ["Three fills", "Write three one-bar fills on paper: one with snare sixteenths, one using the tom, one that is mostly silence. Learn each at 80 BPM."],
    ["Land the one", "Loop bar 8 into bar 9. Practise only the join: fill, then crash and kick together on beat 1. Twenty clean landings."],
    ["Daily run", "Once a day, record the full two minutes at 90 BPM: beat, fill every eight bars, at least two kick variations, dynamics on the hat."],
    ["Then and now", "On day six, play your week 3 take and today's take back to back. Write three things that changed."]
  ],
  make: "The two-minute performance, in one take, unquantized.",
  teach: "Explain what a fill is for and how you know where to put one.",
  pass: "Phase 1 exit test. Two minutes at 90 BPM with a fill every eight bars, and the tempo holds." });

W({ n: 9, t: "The major scale is a pattern",
  goal: "You can build a major scale from any note by counting steps, without memorising it first.",
  idea: "A scale is a set of notes that sound like they belong together. The major scale is always the same pattern of gaps: whole, whole, half, whole, whole, whole, half. A half step is the very next key, black or white. A whole step skips one. Learn the pattern, and you own all twelve major scales.",
  v: [
    { k: 'keys', title: 'C major: all white keys', root: [0, 12], on: [2, 4, 5, 7, 9, 11], names: true, cap: 'Whole, whole, half, whole, whole, whole, half. The half steps fall between E–F and B–C, where there is no black key.' },
    { k: 'keys', title: 'G major: same pattern, new start', root: [7, 19], on: [9, 11, 12, 14, 16, 18], names: true, cap: 'Start on G and apply the same gaps. The pattern forces one black key, F sharp.' }
  ],
  ex: [
    ["C major, right hand", "Fingers 1-2-3, tuck the thumb under, 1-2-3-4-5. Up and down at 60 BPM, one note per click. Then the left hand: 5-4-3-2-1, cross over, 3-2-1."],
    ["Build, do not look up", "Starting on D, write the note names by counting the pattern. Then play it. Do the same from G, F and A. Check by ear: it should sound like 'do re mi'."],
    ["Say the numbers", "Play C major while saying the scale degrees 1 to 7. Then play only 1, 3, 5. Then 1, 4, 5. Numbers will matter more than letters soon."],
    ["Sing it", "Play C, then sing the scale up from memory before playing it. Check each note. Singing badly is fine. Not singing is not."],
    ["Two-octave limit", "Find the highest and lowest place each scale fits on 25 keys. Use the Octave buttons when you need more room, and learn to do it without looking."]
  ],
  make: "An 8-bar melody using only C major notes, over one long C held in the left hand.",
  teach: "Explain why G major needs an F sharp.",
  pass: "You can build a major scale from any white key in under 30 seconds." });

W({ n: 10, t: "All twelve keys",
  goal: "No key is the scary one.",
  idea: "With only 25 keys, staying in C forever is tempting. It is also the fastest way to sound like everyone else who did. The circle of fifths orders the keys so each step adds one sharp or one flat. Neighbours on the circle share six of their seven notes, which is why songs move between them so easily.",
  v: [
    { k: 'circle', title: 'The circle of fifths', root: ['C'], on: ['G', 'F'], cap: 'Clockwise adds a sharp, anticlockwise adds a flat. The outer numbers count them. Each minor key inside shares its notes with the major key next to it.' }
  ],
  ex: [
    ["Two keys a day", "Go round the circle: C and G, D and A, E and B, then F and B flat, E flat and A flat, D flat and G flat. Build each from the pattern before playing."],
    ["One finger first", "Play each new scale with one finger while saying the note names. Only then add proper fingering. Notes first, comfort second."],
    ["Count the black keys", "For each key, say how many sharps or flats it has and which ones. Check against the circle."],
    ["Paper slips", "Write the twelve keys on slips of paper. Draw one, play the scale up and down. Ten draws per session."],
    ["Move your melody", "Take last week's 8-bar melody and play it in G and in F. Think in scale degrees, not letters, and it moves by itself."]
  ],
  make: "Your week 9 melody recorded in three different keys, one after another.",
  teach: "Explain how the circle of fifths tells you the sharps or flats in a key.",
  pass: "Any major scale from a random slip within 20 seconds, with no wrong notes." });

W({ n: 11, t: "Intervals and your ear",
  goal: "You can hear the distance between two notes and name it.",
  idea: "An interval is the distance between two notes, counted in half steps. Every melody and every chord is built from them. Training your ear to recognise a handful of intervals is what lets you play what you hear in your head, which is the whole point of this phase.",
  v: [
    { k: 'keys', title: 'Five intervals to learn first, measured from C', root: [0], on: [3, 4, 5, 7, 12], lab: { 0: 'C', 3: 'm3', 4: 'M3', 5: 'P4', 7: 'P5', 12: '8ve' }, cap: 'Minor third 3 half steps, major third 4, perfect fourth 5, perfect fifth 7, octave 12.' }
  ],
  ex: [
    ["Count them", "From C, play every interval from 1 to 12 half steps and say its name. Then do the same from F sharp, so your eyes cannot cheat."],
    ["Sing, then play", "Play a note. Sing a perfect fifth above it. Check on the keys. Ten rounds each of major third, fourth, fifth and octave, every day."],
    ["Your own anchors", "For each of the five intervals, find a song you know that starts with it. Write your own list. Yours will stick better than anyone else's."],
    ["Blind test", "Record 20 random two-note pairs with gaps between them. The next day, listen back and name each before checking."],
    ["Three tunes by ear", "Pick out three melodies you have known since childhood, starting on C. Then start each on a different note. No sheet music, no videos."]
  ],
  make: "A 16-bar melody that uses at least one fourth, one fifth and one octave leap.",
  teach: "Explain the difference between a major third and a minor third, and play both.",
  pass: "8 out of 10 on your blind test, and a simple tune found by ear in under a minute." });

W({ n: 12, t: "Triads: major and minor",
  goal: "Any major or minor chord, from any note, in three seconds.",
  idea: "A triad is three notes stacked in thirds. Major is a major third with a minor third on top: 4 half steps, then 3. Minor flips it: 3, then 4. Build a triad on each note of a scale using only that scale's notes and you get the seven chords that belong to the key. Those seven are numbered with Roman numerals.",
  v: [
    { k: 'keys', title: 'C major: 4 then 3', root: [0], on: [4, 7], lab: { 0: 'R', 4: '3', 7: '5' } },
    { k: 'keys', title: 'C minor: 3 then 4', root: [0], on: [3, 7], lab: { 0: 'R', 3: '♭3', 7: '5' }, cap: 'Only the middle note moves. One half step changes the mood.' },
    { k: 'roll', title: 'The seven chords of C major', steps: 28, chords: [[0, 'I C'], [4, 'ii Dm'], [8, 'iii Em'], [12, 'IV F'], [16, 'V G'], [20, 'vi Am'], [24, 'vii°']],
      notes: [[0,0,4,1],[4,0,4],[7,0,4],[2,4,4,1],[5,4,4],[9,4,4],[4,8,4,1],[7,8,4],[11,8,4],[5,12,4,1],[9,12,4],[12,12,4],[7,16,4,1],[11,16,4],[14,16,4],[9,20,4,1],[12,20,4],[16,20,4],[11,24,4,1],[14,24,4],[17,24,4]],
      cap: 'Capital numerals are major, small are minor. I, IV and V are major in every major key.' }
  ],
  ex: [
    ["Twelve and twelve", "Build a major triad from all twelve notes by counting 4 then 3. Then minor, 3 then 4. Say the note names as you go."],
    ["Walk the key", "In C, play the seven triads up and down using only white keys. Name each: 'one, major', 'two, minor'. Repeat in G and F."],
    ["Blind major or minor", "Record 20 random triads. Next day, call each one major or minor before you check."],
    ["Two hands", "Left hand plays the root, right hand plays the triad. I–IV–V–I in C, G and F, one chord per bar to a click."],
    ["Find the chords", "Take a simple song. Find its bass notes by ear, then test major and minor triads on each until it sounds right."]
  ],
  make: "8 bars with four chords, two bars each: right hand chords, left hand roots. Hum a melody over it while it loops.",
  teach: "Explain why the chord on the second note of a major scale comes out minor.",
  pass: "Any major or minor triad on request within three seconds." });

W({ n: 13, t: "Inversions and voice leading",
  goal: "Your chord changes move by the smallest possible distance.",
  idea: "A triad can be played with any of its three notes at the bottom. These are inversions. They matter twice over on the MPK mini: jumping whole chords around sounds clumsy, and you run out of keys. Good chord playing keeps the notes two chords share and moves the others by a step. That is voice leading.",
  v: [
    { k: 'roll', title: 'One chord, three shapes', steps: 12, chords: [[0, 'root position'], [4, '1st inversion'], [8, '2nd inversion']], notes: [[0,0,4,1],[4,0,4],[7,0,4],[4,4,4],[7,4,4],[12,4,4,1],[7,8,4],[12,8,4,1],[16,8,4]], cap: 'Always C, E and G. Red is the root, wherever it sits.' },
    { k: 'roll', title: 'I–V–vi–IV, jumping', steps: 16, chords: [[0, 'C'], [4, 'G'], [8, 'Am'], [12, 'F']], notes: [[12,0,4],[16,0,4],[19,0,4],[7,4,4],[11,4,4],[14,4,4],[9,8,4],[12,8,4],[16,8,4],[5,12,4],[9,12,4],[12,12,4]] },
    { k: 'roll', title: 'I–V–vi–IV, voice-led', steps: 16, chords: [[0, 'C'], [4, 'G'], [8, 'Am'], [12, 'F']], notes: [[12,0,4],[16,0,4],[19,0,4],[11,4,4],[14,4,4],[19,4,4],[12,8,4],[16,8,4],[21,8,4],[12,12,4],[17,12,4],[21,12,4]], cap: 'Same four chords. Your hand barely moves, and it sounds like one instrument instead of four.' }
  ],
  ex: [
    ["Inversion ladder", "For C, F, G, Am, Dm and Em: root position, first inversion, second inversion, root an octave up, and back down."],
    ["Closest shape", "Play I–V–vi–IV in C. Before each change, say which note stays. Move only the fingers that must move."],
    ["Three starting points", "Play the same progression starting from each of the three inversions of C. Three different top lines from the same chords."],
    ["Six keys", "Voice-lead I–V–vi–IV in C, G, D, F, A and B flat. One key a day, to a click, left hand adding the root."],
    ["Top-note melody", "Notice the highest note of each chord. That line is a melody. Choose inversions so the top line moves the way you want."]
  ],
  make: "A 16-bar chord part in a key other than C, voice-led, with left-hand roots.",
  teach: "Explain what an inversion is and why it makes chord changes smoother.",
  pass: "I–V–vi–IV in six keys with no hand jump larger than a third." });

W({ n: 14, t: "Minor keys and seventh chords",
  goal: "You can write in a minor key and add a fourth note to your chords.",
  idea: "Every major key has a relative minor that uses the same notes but treats the sixth degree as home. A minor is C major starting from A. Seventh chords stack one more third on a triad. They add colour, and the pull from a V7 chord back to I is the strongest motion in harmony. The ii–V–I progression is built on it.",
  v: [
    { k: 'keys', title: 'A natural minor: the white keys from A', root: [9, 21], on: [11, 12, 14, 16, 17, 19], names: true, cap: 'Same notes as C major, different home. The pattern is whole, half, whole, whole, half, whole, whole.' },
    { k: 'roll', title: 'ii–V–I in C, voice-led', steps: 12, chords: [[0, 'ii  Dm7'], [4, 'V  G7'], [8, 'I  Cmaj7']], notes: [[2,0,4,1],[5,0,4],[9,0,4],[12,0,4],[2,4,4],[5,4,4],[7,4,4,1],[11,4,4],[0,8,4,1],[4,8,4],[7,8,4],[11,8,4]], cap: 'Two notes drop by a step at each change, two stay where they are.' }
  ],
  ex: [
    ["Relative minors", "For each major key you know, find its sixth note and play the natural minor scale from there. Start with A, E and D minor."],
    ["Four sevenths", "From C, F and G build: major 7 (4+3+4), dominant 7 (4+3+3), minor 7 (3+4+3) and half-diminished (3+3+4). Say what each sounds like to you."],
    ["ii–V–I", "Learn the shapes above in C. Then move them to F, B flat, E flat, G and D. One key per day. Left hand plays roots."],
    ["A minor progression", "Play i–VI–III–VII in A minor: Am, F, C, G, voice-led. Notice these are the same four chords as last week, starting somewhere else."],
    ["Blind three-way", "Record 20 random chords: major, minor or dominant 7. Name them the next day."]
  ],
  make: "A 16-bar piece in a minor key using at least two seventh chords.",
  teach: "Explain how A minor and C major can share every note and still sound different.",
  pass: "ii–V–I in six keys, voice-led, to a click." });

W({ n: 15, t: "Bass lines",
  goal: "You can write a bass line that locks to the kick and leads the ear to the next chord.",
  idea: "The bass joins rhythm to harmony. It usually plays the root of the chord on the strong beats, hits together with the kick, and walks towards the next root just before the change. Note length matters as much as pitch: the same line played short and played long are two different grooves.",
  v: [
    { k: 'roll', title: 'Two bars: C, then G', steps: 32, chords: [[0, 'C'], [16, 'G']], notes: [[0,0,3,1],[0,6,2],[0,8,2],[4,12,2],[5,14,2],[7,16,3,1],[7,22,2],[7,24,2],[9,28,2],[11,30,2]], cap: 'Red notes are roots on beat 1. The last two notes of each bar walk up by step into the next root.' },
    { k: 'grid', title: 'The kick it locks to', count: '4', rows: [['Kick', 'X.....x.x.......X.....x.x.......']], cap: 'Where the kick hits, the bass hits. Line them up by ear, then check by eye.' }
  ],
  ex: [
    ["Roots only", "Loop your week 8 beat. With the left hand, play the root of I–V–vi–IV, one long note per bar. Octave down so it sounds like a bass."],
    ["Lock to the kick", "Now play the root only where the kick plays, and nowhere else. Record it and check the two line up."],
    ["Add fifth and octave", "Use only root, fifth and octave of each chord. Find three different rhythms for the same four bars."],
    ["Approach notes", "In the last two eighths of each bar, walk by step into the next root, from below or above. Try both."],
    ["Transcribe a bass line", "Work out 4 to 8 bars of a bass line you love by ear. Slow the track down if you need to. Do not search for the tab."]
  ],
  make: "16 bars of drums, bass and chords, all played in.",
  teach: "Explain the bass's two jobs to someone who has never noticed a bass line.",
  pass: "Your transcribed bass line, played along with the record, fits." });

W({ n: 16, t: "Melody: sing it, find it, write it",
  goal: "A melody goes from your head to the keys in under a minute.",
  idea: "Good melodies move mostly by step with a few leaps, repeat a short idea with small changes, and land on a chord note on the strong beats. They are also singable, which is why you sing first. The five-note pentatonic scale is a safe place to start because none of its notes clash with the chords of the key.",
  v: [
    { k: 'keys', title: 'C major pentatonic', root: [0, 12], on: [2, 4, 7, 9], names: true, cap: 'The major scale without its 4th and 7th notes. Hard to make it sound wrong.' },
    { k: 'roll', title: 'A motif, then its answer', steps: 32, chords: [[0, 'idea'], [16, 'same start, new ending']], notes: [[16,0,2],[19,2,2],[21,4,4],[19,8,2],[16,10,2],[14,12,4],[16,16,2],[19,18,2],[21,20,4],[24,24,2,1],[21,26,2],[19,28,4]], cap: 'Bar 2 repeats the first three notes, then goes up instead of down.' }
  ],
  ex: [
    ["Sing first", "Loop your chords. Sing or hum five ideas into your phone. Pick one. Find it on the keys. Time yourself."],
    ["Five notes, five minutes", "Improvise over I–V–vi–IV using only the pentatonic notes. Leave gaps. A melody needs to breathe as much as a singer does."],
    ["Motif rule", "Write a four-note motif. Play it, repeat it, repeat it with one change, then answer it. Four bars from four notes."],
    ["Target chord tones", "On beat 1 of every bar, land on a note that is in the chord. Anything goes in between."],
    ["Transcribe a hook", "Work out one vocal or lead melody by ear, in its real key. Notice how few notes it uses."]
  ],
  make: "A complete 16-bar piece with drums, bass, chords and melody. Everything played in by hand.",
  teach: "Explain what a motif is, and play one with two variations.",
  pass: "Phase 2 exit test. I–V–vi–IV and ii–V–I in six keys with inversions, then a sung melody found on the keys in under a minute." });

})(w => window.WEEKS.push(w));
